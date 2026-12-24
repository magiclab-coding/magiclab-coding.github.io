(()=>{var wm=Object.create;var Ul=Object.defineProperty;var Sm=Object.getOwnPropertyDescriptor;var Em=Object.getOwnPropertyNames;var Am=Object.getPrototypeOf,Tm=Object.prototype.hasOwnProperty;var Cm=(n,e,t)=>e in n?Ul(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Rm=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var ds=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Pm=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Em(e))!Tm.call(n,r)&&r!==t&&Ul(n,r,{get:()=>e[r],enumerable:!(i=Sm(e,r))||i.enumerable});return n};var Th=(n,e,t)=>(t=n!=null?wm(Am(n)):{},Pm(e||!n||!n.__esModule?Ul(t,"default",{value:n,enumerable:!0}):t,n));var Ch=(n,e,t)=>Cm(n,typeof e!="symbol"?e+"":e,t);var Hl=ds(dr=>{"use strict";Object.defineProperty(dr,"__esModule",{value:!0});dr.loop=dr.conditional=dr.parse=void 0;var Zm=function n(e,t){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:i;if(Array.isArray(t))t.forEach(function(a){return n(e,a,i,r)});else if(typeof t=="function")t(e,i,r,n);else{var s=Object.keys(t)[0];Array.isArray(t[s])?(r[s]={},n(e,t[s],i,r[s])):r[s]=t[s](e,i,r,n)}return i};dr.parse=Zm;var Jm=function(e,t){return function(i,r,s,a){t(i,r,s)&&a(i,e,r,s)}};dr.conditional=Jm;var Km=function(e,t){return function(i,r,s,a){for(var o=[],c=i.pos;t(i,r,s);){var l={};if(a(i,e,r,l),i.pos===c)break;c=i.pos,o.push(l)}return o}};dr.loop=Km});var Gl=ds(dn=>{"use strict";Object.defineProperty(dn,"__esModule",{value:!0});dn.readBits=dn.readArray=dn.readUnsigned=dn.readString=dn.peekBytes=dn.readBytes=dn.peekByte=dn.readByte=dn.buildStream=void 0;var Qm=function(e){return{data:e,pos:0}};dn.buildStream=Qm;var qh=function(){return function(e){return e.data[e.pos++]}};dn.readByte=qh;var eg=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return function(t){return t.data[t.pos+e]}};dn.peekByte=eg;var Ka=function(e){return function(t){return t.data.subarray(t.pos,t.pos+=e)}};dn.readBytes=Ka;var tg=function(e){return function(t){return t.data.subarray(t.pos,t.pos+e)}};dn.peekBytes=tg;var ng=function(e){return function(t){return Array.from(Ka(e)(t)).map(function(i){return String.fromCharCode(i)}).join("")}};dn.readString=ng;var ig=function(e){return function(t){var i=Ka(2)(t);return e?(i[1]<<8)+i[0]:(i[0]<<8)+i[1]}};dn.readUnsigned=ig;var rg=function(e,t){return function(i,r,s){for(var a=typeof t=="function"?t(i,r,s):t,o=Ka(e),c=new Array(a),l=0;l<a;l++)c[l]=o(i);return c}};dn.readArray=rg;var sg=function(e,t,i){for(var r=0,s=0;s<i;s++)r+=e[t+s]&&Math.pow(2,i-s-1);return r},ag=function(e){return function(t){for(var i=qh()(t),r=new Array(8),s=0;s<8;s++)r[7-s]=!!(i&1<<s);return Object.keys(e).reduce(function(a,o){var c=e[o];return c.length?a[o]=sg(r,c.index,c.length):a[o]=r[c.index],a},{})}};dn.readBits=ag});var Xh=ds(eo=>{"use strict";Object.defineProperty(eo,"__esModule",{value:!0});eo.default=void 0;var fr=Hl(),Ct=Gl(),Qa={blocks:function(e){for(var t=0,i=[],r=e.data.length,s=0,a=(0,Ct.readByte)()(e);a!==t&&a;a=(0,Ct.readByte)()(e)){if(e.pos+a>=r){var o=r-e.pos;i.push((0,Ct.readBytes)(o)(e)),s+=o;break}i.push((0,Ct.readBytes)(a)(e)),s+=a}for(var c=new Uint8Array(s),l=0,u=0;u<i.length;u++)c.set(i[u],l),l+=i[u].length;return c}},og=(0,fr.conditional)({gce:[{codes:(0,Ct.readBytes)(2)},{byteSize:(0,Ct.readByte)()},{extras:(0,Ct.readBits)({future:{index:0,length:3},disposal:{index:3,length:3},userInput:{index:6},transparentColorGiven:{index:7}})},{delay:(0,Ct.readUnsigned)(!0)},{transparentColorIndex:(0,Ct.readByte)()},{terminator:(0,Ct.readByte)()}]},function(n){var e=(0,Ct.peekBytes)(2)(n);return e[0]===33&&e[1]===249}),lg=(0,fr.conditional)({image:[{code:(0,Ct.readByte)()},{descriptor:[{left:(0,Ct.readUnsigned)(!0)},{top:(0,Ct.readUnsigned)(!0)},{width:(0,Ct.readUnsigned)(!0)},{height:(0,Ct.readUnsigned)(!0)},{lct:(0,Ct.readBits)({exists:{index:0},interlaced:{index:1},sort:{index:2},future:{index:3,length:2},size:{index:5,length:3}})}]},(0,fr.conditional)({lct:(0,Ct.readArray)(3,function(n,e,t){return Math.pow(2,t.descriptor.lct.size+1)})},function(n,e,t){return t.descriptor.lct.exists}),{data:[{minCodeSize:(0,Ct.readByte)()},Qa]}]},function(n){return(0,Ct.peekByte)()(n)===44}),cg=(0,fr.conditional)({text:[{codes:(0,Ct.readBytes)(2)},{blockSize:(0,Ct.readByte)()},{preData:function(e,t,i){return(0,Ct.readBytes)(i.text.blockSize)(e)}},Qa]},function(n){var e=(0,Ct.peekBytes)(2)(n);return e[0]===33&&e[1]===1}),ug=(0,fr.conditional)({application:[{codes:(0,Ct.readBytes)(2)},{blockSize:(0,Ct.readByte)()},{id:function(e,t,i){return(0,Ct.readString)(i.blockSize)(e)}},Qa]},function(n){var e=(0,Ct.peekBytes)(2)(n);return e[0]===33&&e[1]===255}),hg=(0,fr.conditional)({comment:[{codes:(0,Ct.readBytes)(2)},Qa]},function(n){var e=(0,Ct.peekBytes)(2)(n);return e[0]===33&&e[1]===254}),dg=[{header:[{signature:(0,Ct.readString)(3)},{version:(0,Ct.readString)(3)}]},{lsd:[{width:(0,Ct.readUnsigned)(!0)},{height:(0,Ct.readUnsigned)(!0)},{gct:(0,Ct.readBits)({exists:{index:0},resolution:{index:1,length:3},sort:{index:4},size:{index:5,length:3}})},{backgroundColorIndex:(0,Ct.readByte)()},{pixelAspectRatio:(0,Ct.readByte)()}]},(0,fr.conditional)({gct:(0,Ct.readArray)(3,function(n,e){return Math.pow(2,e.lsd.gct.size+1)})},function(n,e){return e.lsd.gct.exists}),{frames:(0,fr.loop)([og,ug,hg,lg,cg],function(n){var e=(0,Ct.peekByte)()(n);return e===33||e===44})}],fg=dg;eo.default=fg});var jh=ds(to=>{"use strict";Object.defineProperty(to,"__esModule",{value:!0});to.deinterlace=void 0;var pg=function(e,t){for(var i=new Array(e.length),r=e.length/t,s=function(d,g){var x=e.slice(g*t,(g+1)*t);i.splice.apply(i,[d*t,t].concat(x))},a=[0,4,2,1],o=[8,8,4,2],c=0,l=0;l<4;l++)for(var u=a[l];u<r;u+=o[l])s(u,c),c++;return i};to.deinterlace=pg});var Yh=ds(no=>{"use strict";Object.defineProperty(no,"__esModule",{value:!0});no.lzw=void 0;var mg=function(e,t,i){var r=4096,s=-1,a=i,o,c,l,u,h,d,g,I,x,v,D,f,N,B,S,b,p=new Array(i),w=new Array(r),M=new Array(r),E=new Array(r+1);for(f=e,c=1<<f,h=c+1,o=c+2,g=s,u=f+1,l=(1<<u)-1,x=0;x<c;x++)w[x]=0,M[x]=x;var D,I,P,N,B,b,S;for(D=I=P=N=B=b=S=0,v=0;v<a;){if(B===0){if(I<u){D+=t[S]<<I,I+=8,S++;continue}if(x=D&l,D>>=u,I-=u,x>o||x==h)break;if(x==c){u=f+1,l=(1<<u)-1,o=c+2,g=s;continue}if(g==s){E[B++]=M[x],g=x,N=x;continue}for(d=x,x==o&&(E[B++]=N,x=g);x>c;)E[B++]=M[x],x=w[x];N=M[x]&255,E[B++]=N,o<r&&(w[o]=g,M[o]=N,o++,(o&l)===0&&o<r&&(u++,l+=o)),g=d}B--,p[b++]=E[B],v++}for(v=b;v<a;v++)p[v]=0;return p};no.lzw=mg});var Zh=ds(pr=>{"use strict";Object.defineProperty(pr,"__esModule",{value:!0});pr.decompressFrames=pr.decompressFrame=pr.parseGIF=void 0;var gg=bg(Xh()),vg=Hl(),xg=Gl(),yg=jh(),_g=Yh();function bg(n){return n&&n.__esModule?n:{default:n}}var Mg=function(e){var t=new Uint8Array(e);return(0,vg.parse)((0,xg.buildStream)(t),gg.default)};pr.parseGIF=Mg;var wg=function(e){for(var t=e.pixels.length,i=new Uint8ClampedArray(t*4),r=0;r<t;r++){var s=r*4,a=e.pixels[r],o=e.colorTable[a]||[0,0,0];i[s]=o[0],i[s+1]=o[1],i[s+2]=o[2],i[s+3]=a!==e.transparentIndex?255:0}return i},$h=function(e,t,i){if(!e.image){console.warn("gif frame does not have associated image.");return}var r=e.image,s=r.descriptor.width*r.descriptor.height,a=(0,_g.lzw)(r.data.minCodeSize,r.data.blocks,s);r.descriptor.lct.interlaced&&(a=(0,yg.deinterlace)(a,r.descriptor.width));var o={pixels:a,dims:{top:e.image.descriptor.top,left:e.image.descriptor.left,width:e.image.descriptor.width,height:e.image.descriptor.height}};return r.descriptor.lct&&r.descriptor.lct.exists?o.colorTable=r.lct:o.colorTable=t,e.gce&&(o.delay=(e.gce.delay||10)*10,o.disposalType=e.gce.extras.disposal,e.gce.extras.transparentColorGiven&&(o.transparentIndex=e.gce.transparentColorIndex)),i&&(o.patch=wg(o)),o};pr.decompressFrame=$h;var Sg=function(e,t){return e.frames.filter(function(i){return i.image}).map(function(i){return $h(i,e.gct,t)})};pr.decompressFrames=Sg});var Im={0:"75557",1:"26227",2:"71747",3:"71717",4:"55711",5:"74717",6:"74757",7:"71111",8:"75757",9:"75717",A:"25755",B:"65656",C:"34443",D:"65556",E:"74647",F:"74644",G:"34553",H:"55755",I:"72227",J:"11152",K:"55655",L:"44447",M:"57755",N:"57775",\u00D1:"72575",O:"25552",P:"65644",Q:"25573",R:"65655",S:"34216",T:"72222",U:"55557",V:"55552",W:"55775",X:"55255",Y:"55222",Z:"71247"," ":"00000",".":"00002",",":"00024","-":"00700","+":"02720","/":"11244","?":"61202","!":"22202","\xBF":"20243","\xA1":"20222","'":"22000","\xB0":"25200","%":"51245",";":"02024","=":"07070",_:"00007",\u00C1:"12755",\u00C9:"13747",\u00CD:"13227",\u00D3:"12552",\u00DA:"15557",\u00DC:"50557"},Lm={M:[17,27,21,17,17],W:[17,17,21,21,10],N:[17,25,21,19,17],\u00D1:[14,17,25,21,19],Q:[14,17,17,21,15]};function Nl(n,e=!1){let i=Array.from(n.normalize("NFC").toUpperCase()||" ").map(r=>{if(r===":")return[[0],[1],[0],[1],[0]];let s=e&&Lm[r],a=s?5:3,o=s||Im[r];if(!o)throw Error("La fuente de p\xEDxel no incluye \xAB"+r+"\xBB. Cambia de fuente o de car\xE1cter.");return Array.from(o,c=>Array.from({length:a},(l,u)=>+c>>a-u-1&1))});return Array.from({length:5},(r,s)=>i.flatMap(a=>[...a[s],0]).slice(0,-1))}function Rh(n,e,t){let i=Math.floor((e-n[0].length)/2),r=Math.floor((t-n.length)/2);return Array.from({length:t},(s,a)=>Array.from({length:e},(o,c)=>n[a-r]?.[c-i]||0))}function Dm(n,e,t){let i=n.axial-n.slot,r=n.pitch-n.width,s=Math.min(n.slot,n.width),a=[],o=u=>u.toFixed(3)+" mm";i<e-1e-8&&a.push("Tabique axial "+o(i)),r<e-1e-8&&a.push("Tabique transversal "+o(r)),s<t-1e-8&&a.push("Abertura peque\xF1a "+o(s));let c=0,l=0;for(let u of n.columns)if(!(u.cuts.length<2))for(let h=1;h<=16;h++){let d=n.radius*h/17,g=Math.sqrt(n.radius**2-d**2),x=u.cuts.filter(v=>Math.abs((v.axialSlope||0)*d)<=n.slot/2).map(v=>v.z+d*v.slope).filter(v=>Math.abs(v)<g+n.width/2).sort((v,f)=>v-f);for(let v=1;v<x.length;v++){let f=x[v]-x[v-1]-n.width;f>1e-6&&(l++,f<e-1e-8&&c++)}}return c&&a.push("Secciones interiores bajo el l\xEDmite en "+c+" de "+l+" separaciones muestreadas"),n.directions?.some(u=>Math.abs(u[0]/u[1])*n.radius>n.slot/2)&&a.push("Canales oblicuos entre columnas. Revisar cortes laterales"),n.columns.some(u=>u.cuts.length)||a.push("Matriz sin perforaciones"),{messages:a,thin:c,axial:i,transverse:r,detail:s}}function Ph(n){n("machine").querySelector("summary").insertAdjacentHTML("afterend",'<label>Proceso de matriz<select id="process"><option value="resin">Resina opaca</option><option value="filament">Filamento \xB7 boquilla 0,4</option><option value="own">Personalizado</option></select></label><div class="pair"><label>Pared m\xEDnima \xB7 mm<input id="wallLimit" type="number" step="any" min=".01" max="10" value=".4" required></label><label>Detalle m\xEDnimo \xB7 mm<input id="detailLimit" type="number" step="any" min=".01" max="10" value=".35" required></label></div><small>Valores orientativos. Mide una probeta con tu material, orientaci\xF3n y acabado. Estos l\xEDmites avisan sin cambiar las piezas.</small>'),n("process").onchange=()=>{let t={resin:[.4,.35],filament:[.8,.8]}[n("process").value];t&&([n("wallLimit").value,n("detailLimit").value]=t)};for(let t of["wallLimit","detailLimit"])n(t).onchange=()=>n("process").value="own";n("machine").insertAdjacentHTML("beforeend",'<details open id="buildReport"><summary id="risk"></summary><p id="buildAdvice"></p><button id="reviewLimits">Revisar l\xEDmites</button></details>'),n("reviewLimits").onclick=()=>{n("machine").open=!0,n("process").focus()},n("exportKit").before(Object.assign(document.createElement("p"),{id:"exportAdvice"}))}function Ih(n,e){let t=+n("wallLimit").value,i=+n("detailLimit").value,{messages:r,axial:s,transverse:a}=Dm(e,t,i),o=r.length?"\u26A0 Revisar fabricaci\xF3n \xB7 "+r.length+(r.length===1?" aviso":" avisos"):"Fabricaci\xF3n \xB7 sin alertas en el muestreo";n("risk").textContent=o,n("buildReport").classList.toggle("warning",!!r.length);let c=r.join(". ")+(r.length?". ":"")+"L\xEDmites de pared y detalle "+t+" / "+i+" mm. Salida "+e.slot.toFixed(2)+" \xD7 "+e.width.toFixed(2)+" mm. Paredes "+s.toFixed(3)+" / "+a.toFixed(3)+" mm. Muestreo en 16 profundidades por columna. No cubre todas las uniones ni sustituye una probeta.";n("buildAdvice").textContent=c,n("exportAdvice").textContent=o+". "+c}var Ii={magic:"0.14.1",dial:"0.4.1",digital:"0.10.0",video:"0.7.1",picture:"0.7.1",poem:"0.7.1",calendar:"0.7.1",ring:"0.9.1",engine:"0.6.0",custom:"0.7.1",planar:"0.10.0",shadow:"0.4.1"};var Tt=(n,e=!0)=>"<path"+(e?' class="moving"':"")+' stroke="#edc489" stroke-width="3" d="'+n+'"/>',wt=n=>'<path d="'+n+'"/>',aa=(n,e,t=4)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" fill="#edc489" stroke="none"/>',hn={place:wt("M96 50a38 38 0 1 0 76 0a38 38 0 1 0-76 0M134 12V88M96 50H172M103 30H165M103 70H165M134 12q-26 38 0 76M134 12q26 38 0 76")+aa(146,34,5)+Tt("M214 14L156 31"),hours:wt("M44 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M74 24V30M74 70V76M48 50H54M94 50H100M164 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M194 24V30M194 70V76M168 50H174M214 50H220M116 50H150M144 44L150 50 144 56")+Tt("M74 50V33",!1)+Tt("M194 50L208 38"),file:wt("M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108")+Tt("M148 50H196M184 38L196 50 184 62"),library:wt("M60 20H112V48H60ZM68 58H120V86H68ZM60 34H112M68 72H120")+Tt("M136 50H186M174 38L186 50 174 62")+wt("M200 26V74"),matrix:wt("M92 20q42 22 84 0V80q-42 22-84 0ZM92 20q42-22 84 0")+Tt("M106 44H122M130 47H146M154 44H166M106 62H122M130 65H146M154 62H166",!1),planar:wt("M52 78L96 18H172L128 78ZM96 88L140 28H216L172 88Z")+Tt("M66 10L122 50 178 90"),sequence:wt("M34 30H86V70H34ZM108 30H160V70H108ZM182 30H234V70H182ZM92 50H102M166 50H176")+Tt("M60 40V60M126 40H142V60H126M200 40H216V50H202M216 50V60H200",!1),compare:wt("M50 22H106V78H50ZM69 22V78M87 22V78M50 41H106M50 60H106M162 22H218V78H162ZM181 22V78M199 22V78M162 41H218M162 60H218M118 45H150M118 55H150")+Tt("M55 27H64V36H55ZM74 46H82V55H74ZM167 27H176V36H167Z",!1)+'<path class="moving" stroke="#e9826b" stroke-width="3" d="M204 65H213V73H204Z"/>',diagnosis:wt("M38 80H230M38 80V16")+Tt("M46 74Q74 72 88 34T126 24T160 64T222 72")+'<path stroke-dasharray="5 5" d="M38 46H230"/>',receiver:wt("M74 84a60 60 0 0 1 120 0M126 84a8 8 0 0 1 16 0ZM126 82L78 72M142 82L190 72")+Tt("M134 6V68M134 24L118 40M134 24L150 40",!1),engrave:wt("M40 18H228V82H40ZM40 34H52M40 50H58M40 66H52M228 34H216M228 50H210M228 66H216")+Tt("M84 66Q134 20 184 66")+wt("M116 74H152"),mechanics:wt("M58 34H122V66H58ZM146 40H206V60H146ZM206 28V72H218V28Z")+Tt("M142 50H70M80 42L70 50 80 58"),channel:wt("M80 10V36M80 62V90M80 36L188 36M80 62H188M188 10V36M188 62V90")+Tt("M40 34L82 45 186 55 228 66"),warning:wt("M88 14H122V86H88ZM132 14H166V86H132Z")+Tt("M60 50H88M166 50H194M80 43L88 50 80 57M174 43L166 50 174 57"),ring:wt("M94 54a40 34 0 1 0 80 0a40 34 0 1 0-80 0M106 54a28 23 0 1 0 56 0a28 23 0 1 0-56 0M126 20V12H142V20")+Tt("M94 96H174M102 91L94 96M166 91L174 96",!1),aperture:wt("M94 14V42M94 58V86M106 14V46M106 54V86M202 14V86")+Tt("M36 34L98 48M98 50L202 62M98 52L202 74"),heart:wt("M98 50a36 36 0 1 0 72 0a36 36 0 1 0-72 0")+Tt("M134 28V14M134 72V86M112 50H98M156 50H170M118 34L108 24M150 34L160 24M118 66L108 76M150 66L160 76")+aa(134,50,8),axis:wt("M50 84H218M134 84L190 18M134 84V22")+Tt("M134 40A44 44 0 0 1 162 51"),balance:wt("M64 26H116V74H64ZM152 26H204V74H152Z")+'<path fill="#edc489" fill-opacity=".85" stroke="none" d="M70 32H110V68H70ZM158 32H198V68H158Z"/>'+Tt("M134 18V82"),grating:wt("M70 14V86M84 14V86M98 14V86M112 14V86M170 14V86M184 14V86M198 14V86M212 14V86")+Tt("M40 30L77 40 177 66 232 80"),hanging:wt("M134 4V24M129 24a5 5 0 1 0 10 0a5 5 0 1 0-10 0M106 58a28 30 0 1 0 56 0a28 30 0 1 0-56 0")+Tt("M104 62Q134 78 164 54"),spindle:wt("M134 4V18M134 82V96M134 18C122 34 150 44 144 58C140 70 128 72 134 82M134 18C146 34 158 44 152 58C148 70 140 72 134 82")+Tt("M60 26L128 50"),prism:wt("M102 16H166L196 84H72Z")+Tt("M96 2L134 16 126 84"),ticks:wt("M34 66H234M34 66V34M84 66V34M134 66V34M184 66V34M234 66V34M44 66V54M54 66V54M64 66V54M74 66V54M94 66V54M104 66V54M114 66V54M124 66V54M144 66V54M154 66V54M164 66V54M174 66V54M194 66V54M204 66V54M214 66V54M224 66V54")+Tt("M112 14L120 48"),band:wt("M60 22Q134 82 208 22V58Q134 118 208 58M60 22V58Q134 100 208 58")+Tt("M134 58V80M128 64L134 58 140 64M128 74L134 80 140 74"),sphere:wt("M60 10L208 90")+aa(134,50,12)+Tt("M92 34L112 44M156 56L176 66",!1),style:wt("M60 12H208V88H60ZM74 80L120 30M100 82L122 30M134 84L126 30M168 82L130 30M194 78L134 30")+Tt("M126 28L150 56"),dome:wt("M62 82a72 72 0 0 1 144 0M72 82a62 62 0 0 1 124 0")+Tt("M190 24L134 82 86 44"),height:wt("M92 20H176V80H92Z")+Tt("M196 22V78M189 30L196 22 203 30M189 70L196 78 203 70"),map:wt("M56 20Q134 2 212 20V80Q134 62 56 80ZM56 50Q134 32 212 50M108 12V72M160 12V72")+Tt("M74 38q14-14 26 0t26-4M150 44q14 12 34-2"),seasons:wt("M56 12V88H216")+Tt("M64 26Q134 58 208 26M64 52H208M64 80Q134 58 208 80"),finish:wt("M104 18H164V82H104Z")+Tt("M114 74L154 26M114 54L138 26M130 74L154 46"),plaque:wt("M54 30H214V70H54ZM64 50h.1M204 50h.1")+Tt("M88 50H180"),silhouette:wt("M24 14H94V86H24ZM36 72Q38 22 58 40T84 30V72ZM150 16Q116 54 146 74T180 32ZM222 26Q178 66 222 82T252 52Z")+Tt("M100 50H124M116 43L124 50 116 57"),lamp:wt("M236 10V90M124 28Q88 56 132 72L146 36Z")+aa(20,50,8)+Tt("M32 48L232 14M32 52L232 86"),pieces:wt("M134 90V10M76 56H192M112 36Q142 12 162 46T116 72Z")+Tt("M90 30Q146 4 188 42L177 41M188 42L187 31"),suspend:wt("M40 8H236M88 8V42M186 8V42")+wt("M50 66a38 20 0 1 0 76 0a38 20 0 1 0-76 0M150 66a36 20 0 1 0 72 0a36 20 0 1 0-72 0")+Tt("M128 66H148"),about:wt("M42 84H226M134 84V36")+aa(70,22,9)+Tt("M134 36L200 84")},Nm=n=>[...n.querySelectorAll("label")].filter(e=>!e.closest("[hidden]")).map(e=>e.firstChild?.textContent.trim()||"").filter(Boolean),Lh=(n,e)=>{let t=Nm(e);return n.filter(([i,,r])=>r||t.some(s=>s.startsWith(i))).map(i=>i.slice(0,2))},Dh={title:"Sol y ubicaci\xF3n",art:hn.place,lead:"Un reloj de sol solo acierta en el lugar para el que se calcul\xF3. Dile d\xF3nde lo vas a usar.",rows:[["Localidad","Escribe tu ciudad o toca el mapa. Rellena las coordenadas por ti."],["Latitud","Decide la inclinaci\xF3n del reloj. Es el dato que m\xE1s conviene acertar."],["Longitud","Cada grado son cuatro minutos de diferencia con el reloj de pulsera. Al oeste es negativa."],["Altitud","Queda anotada en el proyecto."],["Zona horaria","Convierte la hora solar en la oficial, con el cambio de verano incluido. Rev\xEDsala si vives cerca de una frontera."],["UTC","Diferencia con la hora universal. En la Espa\xF1a peninsular es +1 en invierno y +2 en verano."]]},Fm=[[/^Secuenciador/,{art:hn.sequence,lead:"Aqu\xED decides qu\xE9 dibuja la luz y a qu\xE9 hora. Cada fotograma es un estado del reloj: el Sol va pasando de uno a otro sin motores.",rows:[["Distribuci\xF3n","Secuencia reparte los fotogramas a intervalos iguales. Puntual da a cada uno su propia fecha y hora."],["Contenido","Reloj escribe las horas. Personalizado te deja dibujar, escribir o importar."],["Fecha de dise\xF1o","El d\xEDa en que la lectura ser\xE1 m\xE1s n\xEDtida."],["Preconfiguraci\xF3n","Recorridos ya preparados: ma\xF1ana, centro del d\xEDa, tarde o el d\xEDa completo."],["Hora central","El momento que queda en el medio de la secuencia."],["Intervalo","Tiempo entre dos fotogramas. Si se mezclan dos cifras, aum\xE9ntalo."],["Estados","Cu\xE1ntos fotogramas caben. M\xE1s estados alargan el recorrido y estrechan los tabiques."],["Tipograf\xEDa","Forma de las cifras. Las sencillas se leen mejor de lejos."],["Texto o versos","Una l\xEDnea por fotograma."],["Im\xE1genes","Las convierte en puntos blancos y negros. Funcionan mejor las muy contrastadas."],["Biblioteca","Ejemplos listos para partir de algo."],["Aplicar","Hasta que no lo pulsas, la pieza no cambia.",!0]]}],[/^Biblioteca/,{art:hn.library,lead:"Guarda tus secuencias para reutilizarlas. Contienen los dibujos y sus horas, no las medidas del reloj.",rows:[["Guardar","La deja en este navegador.",!0],["Exportar JSON","La descarga para compartirla o llevarla a otro ordenador.",!0]]}],[/^Comparar/,{art:hn.compare,lead:"Pon frente a frente lo que quer\xEDas dibujar y lo que la luz dibuja de verdad.",rows:[["Mapa anual","Muestra en qu\xE9 d\xEDas y horas se lee bien. Las zonas flojas suelen ser los extremos del d\xEDa.",!0],["Capturar dise\xF1o","Guarda una foto del estado actual para compararla despu\xE9s de un cambio.",!0]]}],[/^Receptor/,{art:hn.receiver,lead:"Es la pantalla donde se posa la luz. Su forma y su distancia deciden el tama\xF1o de las cifras y su nitidez.",rows:[["Geometr\xEDa","La conc\xE9ntrica envuelve al gnomon y la lectura se mantiene a la misma distancia todo el d\xEDa. Tambi\xE9n puedes proyectar sobre una pared, una esfera o la mesa."],["Tama\xF1o de la pantalla","Di\xE1metro respecto al gnomon. M\xE1s grande luce m\xE1s y difumina un poco los bordes, porque el Sol no es un punto."],["Radio o distancia","Separaci\xF3n hasta el centro del gnomon."],["Apertura","Cu\xE1nto rodea al gnomon. Las primeras y las \xFAltimas horas necesitan un arco amplio."],["Espesor","Grosor de la pared. No afecta a la lectura, s\xED a la rigidez y al peso."],["Giro","Gira la pantalla alrededor del eje."],["X norte","Mueve la pantalla respecto al gnomon. Con todo a cero queda centrada."],["Material","El blanco refleja m\xE1s luz y se lee mejor de d\xEDa. El negro da m\xE1s contraste en interiores."],["Acabado","El mate evita reflejos. El transl\xFAcido solo cambia el aspecto en el visor."],["Sujeci\xF3n del receptor","Las pantallas conc\xE9ntricas van unidas al gnomon con dos abrazaderas. Las paredes llevan dos pies atornillados."],["Optimizar receptor","Prueba varias formas y elige la que recoge m\xE1s luz.",!0]]}],[/^Inscripciones/,{art:hn.engrave,lead:"L\xEDneas, textos y marcas que se graban en la pantalla. Aqu\xED el reloj se vuelve tuyo.",rows:[["Escala de referencia","A\xF1ade una regla en el borde."],["Trayectorias","Dibuja por d\xF3nde pasa la luz en cada estaci\xF3n o cada mes."],["Intervalo","Separaci\xF3n entre las horas dibujadas."],["Cuadr\xEDcula","Una trama de apoyo para medir."],["Filete","Marco del borde."],["Firma y serie","Tu nombre, una fecha o una dedicatoria."],["Coordenadas","Escribe la latitud y la longitud."],["Trazo","Grosor de las l\xEDneas. Comprueba el m\xEDnimo de tu l\xE1ser o tu fresa."],["Texto","Altura de las letras."],["Franja libre","Zona sin grabar para que nada tape las cifras."],["X \xB7 mm","Posici\xF3n de la firma."],["Tinta","Color en el visor."],["Importar l\xEDneas","Trae tu propio dibujo en SVG."],["Aplicar en 3D","Lleva los cambios a la pantalla. Rep\xEDtelo si mueves el montaje.",!0]]}],[/^Mecánica/,{art:hn.mechanics,lead:"Todo lo que convierte el dibujo en un objeto: base, ejes, tornillos y el margen para que encajen.",rows:[["Proceso","Con qu\xE9 vas a fabricar la matriz. Rellena los dos l\xEDmites siguientes."],["Pared m\xEDnima","Lo m\xE1s fino que resiste tu material. Por debajo, el taller te avisa."],["Detalle m\xEDnimo","La ranura m\xE1s estrecha que tu m\xE1quina deja limpia."],["Colecci\xF3n","Cinco presentaciones de la misma mec\xE1nica."],["Juego radial","Holgura entre piezas que encajan. Si entran forzadas, aum\xE9ntala."],["Pedestal","Altura de la columna."],["Graduaci\xF3n","Separaci\xF3n entre las marcas del limbo."],["Calcular despiece","Crea las piezas, comprueba que no chocan y estima si el conjunto se mantiene en pie.",!0],["Probeta","Un trozo peque\xF1o de la zona m\xE1s densa. Impr\xEDmelo antes que la pieza entera.",!0]]}],[/Revisar/,{art:hn.warning,lead:"Avisa de lo que tu m\xE1quina podr\xEDa no resolver, como paredes o ranuras demasiado finas. No cambia nada por su cuenta.",rows:[["Si aparece un aviso","Aumenta el di\xE1metro, quita filas o reduce estados. Despu\xE9s comprueba que las cifras se siguen leyendo.",!0]]}],[/^Secuencia$|dibujo/i,{art:hn.sequence,lead:"Edita el fotograma elegido punto a punto. Un punto encendido abre un canal para la luz.",rows:[["Tocar un punto","Lo enciende o lo apaga.",!0],["Aplicar","Vuelve a perforar la matriz con tu dibujo.",!0]]}],[/^Sol y ubicación|^Lugar/,Dh],[/^Inspección/,{art:hn.channel,lead:"Mira dentro de un solo canal y sigue el rayo desde que entra hasta que sale.",rows:[["Columna","Posici\xF3n a lo largo del reloj."],["Fila","Posici\xF3n a lo alto de la cifra."],["Cegar p\xEDxel","Tapa ese canal en la simulaci\xF3n. As\xED ves qu\xE9 punto de la imagen depend\xEDa de \xE9l.",!0]]}],[/^Diagnóstico/,{art:hn.diagnosis,lead:"Recorre todas las horas del programa y te dice cu\xE1les se leen bien y cu\xE1les no.",rows:[["Se\xF1al","Luz que llega a los puntos encendidos. Cuanta m\xE1s, mejor.",!0],["Rojo","Luz que se cuela donde no debe. Se corrige con tabiques m\xE1s gruesos o menos estados.",!0],["Naranja","Un punto que deber\xEDa brillar y se queda corto. Prueba con una ranura m\xE1s ancha.",!0]]}]],Om={art:hn.matrix,lead:"El cuerpo del reloj es un cilindro atravesado por canales. Cada punto de la cifra necesita el suyo, as\xED que aqu\xED se reparte el espacio.",rows:[["Di\xE1metro","Un cuerpo mayor deja paredes m\xE1s gruesas y cabe m\xE1s detalle."],["Ranura","Ancho de cada canal. M\xE1s ancho da m\xE1s luz, pero puede mezclar dos horas."],["Tabique m\xEDnimo","Grosor de la pared entre canales. Con 0 se usa el reparto original."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto. M\xE1s filas dejan menos sitio a cada una."],["Paso axial","Qu\xE9 parte de cada paso queda abierta a lo largo del eje."],["Longitud","Largo de la zona con cifras."],["Candados","Fijan una medida para que Optimizar no la cambie.",!0]]},km={art:hn.planar,lead:"Dos l\xE1minas perforadas hacen el trabajo. La luz pasa solo cuando un agujero de la primera queda alineado con otro de la segunda.",rows:[["Abertura","Tama\xF1o de cada ventana. M\xE1s grande da m\xE1s luz y tambi\xE9n m\xE1s fugas."],["Separaci\xF3n","Distancia entre l\xE1minas. Al separarlas, las horas se distinguen mejor."],["Espesor","Grosor de cada l\xE1mina. Si es alto, tapa los rayos inclinados."],["Tabique m\xEDnimo","Material que queda entre dos ventanas."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto."]]},Bm={art:hn.axis,lead:"Mueve el reloj como lo har\xEDas con las manos. El eje apunta al polo y el resto se ajusta a la fecha.",rows:[["Inclinaci\xF3n estacional","Inclina el gnomon para seguir la altura del Sol en cada \xE9poca."],["Giro polar","Gira el gnomon sobre su eje. Un grado son cuatro minutos."],["Elevaci\xF3n","Sube el conjunto sobre la mesa."],["Autom\xE1tico","Busca la posici\xF3n correcta para la fecha elegida.",!0]]},zm=[[/^Sol y aro/,{art:hn.heart,lead:"El adorno que rodea al orificio. Es la parte m\xE1s personal del anillo y no cambia la lectura.",rows:[["Motivo","Elige un sol o trae tu propio dibujo."],["Rayos","Cu\xE1ntas puntas lleva."],["Trazo","Grosor de las l\xEDneas."],["\xD8 aro","Tama\xF1o del c\xEDrculo que rodea al orificio."],["Radio final","Hasta d\xF3nde llegan los rayos."],["Lado","Tama\xF1o de tu dibujo."],["Orientaci\xF3n","Gira el adorno."]]}],[/^Medidas/,{art:hn.ring,lead:"Aqu\xED decides el tama\xF1o del anillo y sus metales. Un anillo m\xE1s grande separa las horas y se lee mejor.",rows:[["\xD8 exterior","Di\xE1metro del anillo. Si lo vas a llevar puesto, empieza por aqu\xED."],["Ancho","Deja sitio a los meses y al grabado."],["Pared total","M\xE1s gruesa resiste mejor y pesa m\xE1s."],["Colgante","La forma del asa por la que pasa el cord\xF3n."],["Cuerpo","Metal de la pieza principal."],["Collar","Metal de la banda que gira. En otro tono se distingue mejor."]]}],[/^Óptica/,{art:hn.aperture,lead:"Un orificio diminuto deja pasar un hilo de luz, y ese punto se\xF1ala la hora en el interior.",rows:[["Juego radial","Holgura del collar giratorio. Con poca se atasca y con mucha baila."],["\xC1ngulo base","Altura del orificio respecto al colgante. Depende de tu latitud."],["Abertura","Tama\xF1o del orificio. M\xE1s grande se encuentra antes, m\xE1s peque\xF1o lee m\xE1s fino."],["Perforaci\xF3n","Forma del orificio, y por tanto del punto de luz."],["Diafragma","El c\xF3nico tapa menos los rayos inclinados."],["Espesor \xF3ptico","Grosor del metal junto al orificio. Cuanto m\xE1s fino, m\xE1s horas entra el Sol."]]}],[/^Lugar|^Sol y ubicación/,Dh]];function Fl(n,e,t){return e==="ring"?zm.find(([i])=>i.test(n))?.[1]:/^Posición/.test(n)?Bm:/^Instrumento/.test(n)?t?km:Om:Fm.find(([i])=>i.test(n))?.[1]}var X1={title:"Simulaci\xF3n solar",art:hn.hours,lead:"Elige un d\xEDa y una hora, y el Sol se coloca en su sitio.",rows:[["Hora civil","La de tu reloj de pulsera en el lugar elegido.",!0],["Hora solar","La que marca la sombra. Se diferencian por la longitud, el horario de verano y la ecuaci\xF3n del tiempo.",!0],["Simular","Pone el Sol en marcha. Elige la velocidad junto al bot\xF3n y p\xE1ralo cuando quieras mirar con calma.",!0]]},j1={title:"Equilibrio",art:hn.balance,lead:"Libra no se\xF1ala la hora con una sombra. La encuentra cuando las dos ventanas brillan igual.",rows:[["Qu\xE9 hacer","Gira el cabezal hasta centrar la l\xEDnea de luz entre las marcas. Despu\xE9s iguala A y B.",!0],["El porcentaje","Diferencia de brillo entre las dos ventanas. Cero es el equilibrio.",!0],["Cuidado","Las ventanas tambi\xE9n se igualan en posiciones falsas. Solo vale la que tiene la rendija centrada.",!0]]},Y1={title:"\xD3ptica y fabricaci\xF3n",art:hn.grating,lead:"Dos tramas de l\xEDneas muy finas convierten un giro min\xFAsculo en un cambio de brillo que se ve a simple vista.",rows:[["Separaci\xF3n","Distancia entre las tramas. Al aumentarla, el ajuste es m\xE1s sensible."],["Paso","Distancia entre l\xEDneas. M\xE1s fino es m\xE1s sensible y m\xE1s dif\xEDcil de imprimir."],["Imprimir","Usa pel\xEDcula de alta opacidad al 100 %. Si la impresora ajusta el tama\xF1o, el reloj deja de funcionar.",!0]]};var Vm={planar:"Dos m\xE1scaras independientes con diagn\xF3stico de fugas y corte SVG.",custom:"Editor libre de fotogramas.",magic:"Paneles ajustables, ayuda ilustrada, gu\xEDas imprimibles y control de versiones.",digital:"Reloj editable y tipograf\xEDa global. Programas AM, central, PM, doble y Full Day.",video:"Secuencias de v\xEDdeo, GIF e im\xE1genes con previsualizaci\xF3n independiente.",picture:"Importaci\xF3n de im\xE1genes, edici\xF3n por p\xEDxeles y exposici\xF3n puntual.",poem:"Un verso por estado, con texto y motivos combinables.",calendar:"Fechas y horas solares independientes con control de coincidencias.",ring:"Desplazamiento, panel ajustable, ayuda contextual y cuaderno PDF.",engine:"Conductos con dos pendientes y trazado entre columnas para fechas diferentes."},ke=n=>document.getElementById(n),Hm={digital:"SunClock",custom:"Personalizado",magic:"SunMagic",engine:"SunEngine",ring:"SunRing"},Uh=n=>Hm[n]||"Sun"+n[0].toUpperCase()+n.slice(1),Gm=`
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
`;function Wm(n,e,t){n.classList.add("adjust");function i(r){let s=document.createElement("div"),a=r?"side":"height",o="solar.layout."+a;s.className=r?"splitter":"sizer",s.role="separator",s.tabIndex=0,s.setAttribute("aria-label",r?"Ancho de par\xE1metros":"Altura del visor"),s.setAttribute("aria-orientation",r?"vertical":"horizontal"),r?(n.querySelector("aside").before(s),s.innerHTML='<button title="Mostrar u ocultar controles">\u203A</button>',s.firstChild.onclick=()=>{s.firstChild.textContent=n.classList.toggle("fold")?"\u2039":"\u203A"}):(e.after(s),s.textContent="\u2501\u2501");let c=()=>r?n.querySelector("aside").offsetWidth:t.offsetHeight;function l(h,d=!0){let g=Math.round(Math.max(r?310:240,Math.min(h,r?Math.max(310,n.clientWidth-390):innerHeight*1.6)));r?n.style.setProperty("--side",g+"px"):t.style.setProperty("height",g+"px","important"),s.setAttribute("aria-valuenow",g),d&&localStorage.setItem(o,g)}let u=()=>{+localStorage.getItem(o)&&l(+localStorage.getItem(o),!1)};u(),window.addEventListener("resize",u),s.onpointerdown=h=>{if(h.target!==s)return;h.preventDefault(),s.setPointerCapture(h.pointerId);let d=c(),g=r?h.clientX:h.clientY;s.onpointermove=x=>l(d+(r?g-x.clientX:x.clientY-g)),s.onlostpointercapture=()=>s.onpointermove=null},s.onkeydown=h=>{h.key.startsWith("Arrow")&&(h.preventDefault(),l(c()+(/Left|Down/.test(h.key)?16:-16)))},s.ondblclick=()=>{localStorage.removeItem(o),r?n.style.removeProperty("--side"):t.style.removeProperty("height")}}i(!0),i(!1)}function Ol(n,e,t,i){let r=n==="ring",s=ke(r?"stage":"viewport"),a=ke(r?"canvas":"scene");document.head.append(Object.assign(document.createElement("style"),{textContent:Gm})),Wm(document.querySelector(r?".workspace":"main"),s,r?s:a),ke("minus").insertAdjacentHTML("afterend",'<button id="pan" title="Desplazar vista" aria-label="Desplazar vista" aria-pressed="false"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 12V5a1.6 1.6 0 0 1 3.2 0v5M10.7 5V3.5a1.6 1.6 0 0 1 3.2 0V10M13.9 5a1.6 1.6 0 0 1 3.2 0v6M17.1 8a1.6 1.6 0 0 1 3.2 0v6.2c0 5-2.6 7.8-7.1 7.8-3.1 0-5.3-1.6-7-4l-3.3-5.1c-1.1-1.9 1.1-3.5 2.6-1.9l2 2.2V12"/></svg></button>');function o(){ke("follow")?.getAttribute("aria-pressed")==="true"&&ke("follow").click()}ke("pan").onclick=()=>{let L=ke("pan").getAttribute("aria-pressed")!=="true";ke("pan").setAttribute("aria-pressed",L),a.style.cursor=L?"move":"grab",ke("pan").title=L?"Volver a girar":"Desplazar vista",L&&(o(),r&&ke("turn")?.getAttribute("aria-pressed")==="true"&&ke("turn").click())},a.addEventListener("panning",o),document.body.insertAdjacentHTML("beforeend",'<dialog id="infobox"></dialog><div id="working" role="status" hidden><span></span><progress></progress><button>Cancelar</button></div>');let c=ke("infobox"),l=ke("working");l.querySelector("button").onclick=t;function u(L,F){c.innerHTML='<button style="float:right" aria-label="Cerrar">\xD7</button><h2></h2>'+F,c.querySelector("h2").textContent=L,c.querySelector("button").onclick=()=>c.close(),c.showModal()}let h=r?"guia.html":new URL("guia.html?instrument="+n,e).href,d=L=>L.textContent.trim().replace(/^⚠\s*/,""),g=L=>L.parentNode.parentNode.closest("details");function x(){for(let L of document.querySelectorAll("aside summary,#orn summary,#axes summary")){if(L.querySelector(".infoBtn")||g(L))continue;let F=L.textContent.trim();L.append(SunIdentity.infoButton(F,()=>{let Y=L.textContent.trim(),K=document.body.dataset.family==="planar",ye=Fl(Y,n,K),fe=[...L.parentNode.querySelectorAll("details:not([hidden])>summary")].filter(xe=>xe!==L&&!xe.parentNode.parentNode.closest("[hidden]")).map(xe=>({title:d(xe),...Fl(xe.textContent.trim(),n,K)})).filter(xe=>xe.lead);ye&&SunIdentity.help({title:d(L),...ye,rows:Lh(ye.rows,L.parentNode),more:fe,link:["Manual de "+(K?"SunPlanar":Uh(n)),h]})}))}}x(),new MutationObserver(x).observe(document.querySelector("aside"),{subtree:!0,childList:!0}),document.addEventListener("change",L=>L.target.classList.add("modified"));let v=document.createElement("div");v.id="history",(r?document.querySelector(".left"):ke("render").parentElement).append(v);function f(L){v.replaceChildren();for(let F of["magic",...L?["planar"]:[],n,...r?[]:["engine"]]){let Y=document.createElement("button"),K="read."+F,ye=Uh(F)+" "+Ii[F];Y.textContent=ye+(localStorage.getItem(K)===Ii[F]?"":" \u2022"),Y.onclick=()=>{localStorage.setItem(K,Ii[F]),Y.textContent=ye,u(ye,"<p>"+(Ii[F]==="0.6.0"?"Cartucho semicil\xEDndrico, pedestal lastrado, p\xEDxeles de 3 \xD7 5 y probeta de fabricaci\xF3n. ":"")+Vm[F]+"</p><a href='"+new URL("changelog.html#"+F,e)+"'>Historial completo</a>")},v.append(Y)}}f(!1),fetch(new URL("version.json",e),{cache:"no-store"}).then(L=>L.json()).then(L=>{if(L[n]!==Ii[n]){let F=document.createElement("button");F.textContent="Actualizar a "+L[n],F.onclick=()=>location.reload(),v.append(F)}}).catch(()=>{});let p=document.createElement("a");if(p.textContent="Cuaderno de uso \xB7 PDF",p.href=h+"#pdf",r?ke("outputs").before(p):ke("files").append(p),r)return;let w=L=>ke(L).closest("label");for(let L of["finish","lockD","lockW","tracking","trim","offset","lift"])w(L).hidden=!0;ke("dial").hidden=!0;let M=document.createElement("div");M.className="pair",ke("matrix").querySelector("summary").after(M),M.append(...["diam","width","webMin","resolution","mx","my","ratio"].map(w)),M.insertAdjacentHTML("beforeend",'<label>Longitud \xB7 mm<input type="number" step="any" id="lengthMm" min="1"></label>');let E=!1,D=!1,I=1;function P(L,F){let Y=document.createElement("button");Y.className="lock",Y.type="button";function K(){let ye=F?ke(F).value==="yes":L==="lengthMm"?E:D;Y.title=(ye?"Desbloquear ":"Bloquear ")+(L==="mx"?"proporciones":w(L).firstChild.textContent),Y.setAttribute("aria-label",Y.title),Y.setAttribute("aria-pressed",ye);let fe=L==="mx"?"M9 10L6 13a4 4 0 006 6l3-3M15 14l3-3a4 4 0 00-6-6l-3 3"+(ye?"M8 16l8-8":"M4 4l3 3M17 17l3 3"):ye?"M5 10H19V21H5ZM8 10V7a4 4 0 018 0v3M12 14v3":"M3 10H17V21H3ZM12 10V6a4 4 0 018 0v1M10 14v3";Y.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"><path d="'+fe+'"/></svg>'}return Y.onclick=ye=>{ye.preventDefault(),F?ke(F).value=ke(F).value==="yes"?"no":"yes":L==="lengthMm"?E=!E:(D=!D,I=+ke("mx").value/+ke("my").value),K(),F&&ke(F).dispatchEvent(new Event("change",{bubbles:!0}))},ke(L).before(Y),K(),K}let N=[P("diam","lockD"),P("width","lockW"),P("lengthMm"),P("mx")];for(let L of["mx","my"])ke(L).addEventListener("change",()=>{D&&(L==="mx"?ke("my").value=Math.round(ke("mx").value/I):ke("mx").value=Math.round(ke("my").value*I))},!0);ke("lengthMm").onchange=()=>{E=!0,N[2]()},ke("ratio").step="any",ke("trim").disabled=!1;let B=ke("align").parentElement;ke("matrix").append(B);for(let[L,F]of[["align","\u2600"],["auto","\u2194"],["fit","\u2699"]]){let Y=ke(L);Y.hidden=!1,Y.title=Y.textContent,Y.setAttribute("aria-label",Y.title),Y.textContent=F}s.insertAdjacentHTML("beforeend",'<details id="axes"><summary>Posici\xF3n del instrumento</summary><button id="axisReset">Restaurar posici\xF3n</button><svg viewBox="0 0 170 49" stroke="currentColor" fill="none"><path d="M25 42A60 60 0 01145 42M85 42V1M55 8l4 8M115 8l-4 8"/><path id="needle" d="M85 42V3" stroke-width="3"/></svg><button id="tiltAuto">Autom\xE1tico</button><small id="dims"></small></details>');let b=document.createElement("div");b.className="axisActions",ke("axes").querySelector("summary").after(b),b.append(ke("axisReset"),ke("tiltAuto"));function S(){ke("needle").setAttribute("transform","rotate("+ke("trim").value+" 85 42)"),ke("tiltAuto").setAttribute("aria-pressed",ke("tracking").value==="auto");for(let L of["trim","offset","lift"]){let F=ke(L).value;ke(L+"Range").value=F,ke(L+"Num").textContent=F+(L==="lift"?" mm":"\xB0")+(L==="offset"?" \xB7 "+(+F*4).toFixed(1)+" min":"")}}for(let[L,F]of[["trim","Inclinaci\xF3n estacional"],["offset","Giro polar"],["lift","Elevaci\xF3n"]]){let Y=ke(L);ke("axes").insertAdjacentHTML("beforeend","<label>"+F+' <b id="'+L+'Num"></b><input type="range" min="'+Y.min+'" max="'+Y.max+'" step="'+(L==="lift"?1:.1)+'" id="'+L+'Range"></label>');let K=ke(L+"Range");K.oninput=()=>{Y.value=K.value,L==="trim"&&(ke("tracking").value="manual"),S(),i()},K.onchange=()=>Y.dispatchEvent(new Event("change",{bubbles:!0}))}ke("axes").querySelector("svg").setAttribute("viewBox","0 -24 170 78");let q=document.createElement("div");q.className="axisGrid",q.append(...ke("axes").querySelectorAll("label")),ke("axes").append(q),s.after(ke("axes")),ke("axisReset").onclick=()=>{for(let L of["trim","offset","lift"])ke(L).value=ke(L).defaultValue;ke("tracking").value="auto",S(),ke("reset").click(),ke("align").click()},ke("tiltAuto").title="Ajustar la inclinaci\xF3n a la fecha",ke("tiltAuto").onclick=()=>ke("align").click(),document.querySelector("aside").prepend(ke("matrix"),ke("sequence"));let z=[ke("matrix"),ke("panel"),document.querySelector("#matrix")];z[2]=[...document.querySelectorAll("aside details")].find(L=>/Mecánica/.test(L.querySelector("summary")?.textContent))||z[0],z.forEach((L,F)=>{for(let Y of["pointerenter","pointerleave"])L.addEventListener(Y,()=>a.dispatchEvent(new CustomEvent("part",{detail:Y==="pointerenter"?F:-1})))}),a.addEventListener("pick",L=>{let F=z[L.detail];F.open=!0,F.scrollIntoView({block:"nearest"}),F.classList.add("lit"),setTimeout(()=>F.classList.remove("lit"),1300)});let j;return{profile(L,F){n=L,h=new URL("guia.html?instrument="+n+(F?"&family=planar":""),e).href,p.href=h+"#pdf",f(F),D=E=!1;for(let Y of["diam","ratio","lengthMm"])w(Y).hidden=F;w("width").querySelector("button").hidden=F;for(let Y of["coupon","fit","auto","reviewLimits"])ke(Y).hidden=F;ke("plates").hidden=!F},dimensions(L){if(E){let F=+ke("diam").value,Y=(ke("lengthMm").value-.22*F)*100*L.length/(L[0].length*F*.68*.96);if(Y<45||Y>140)throw Error("Longitud fija incompatible con el paso axial (45\u2013140 %).");ke("ratio").value=Y}},sync(L){N.forEach(F=>F()),S(),ke("resolution").value==="native"&&(ke("mx").value=L.cols,ke("my").value=L.rows),ke("lengthMm").value=L.length.toFixed(5),ke("dims").textContent=(L.planar?L.height.toFixed(1):" \xD8 "+L.radius*2)+" \xD7 "+L.length.toFixed(1)+" mm",ke("dimensions").textContent+=" \xB7 Paso "+L.axial.toFixed(3)+" mm \xB7 Tabique transversal "+(L.pitch-L.width).toFixed(3)+" mm"},busy(L,F=!0){l.querySelector("button").hidden=!F,clearInterval(j);let Y=performance.now();l.hidden=!1;function K(){l.firstChild.textContent=L+" \xB7 "+((performance.now()-Y)/1e3).toFixed(1)+" s"}K(),j=setInterval(K,200)},idle(){clearInterval(j),l.hidden=!0}}}if(ke("stage")&&ke("canvas")){let n=document.createElement("script");n.src="/sunmagic/lessons.js?v=0141",document.head.append(n);let e=ke("tools");if(e&&!e.querySelector('a[href="/sunmagic/dial/"]')){let t=document.createElement("a");t.href="/sunmagic/dial/",t.target="_top",t.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M5 8h6v8H5zM13 8h6v8h-6zM12 2v3m0 14v3"/></svg><span>SunDial</span>',e.append(t);let i=document.createElement("style");i.textContent="nav#tools{grid-template-columns:repeat(5,minmax(0,1fr))}@media(max-width:600px){nav#tools a{font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}",document.head.append(i)}Ol("ring",new URL("/sunmagic/",location.href))}var qm=Math.PI/180,{sin:oa,cos:la,tan:Q1,atan2:eb,asin:tb,max:nb,min:ib,abs:rb}=Math;function Kt(n){let e=Date.parse(n+"T12:00Z"),t=new Date(e).getUTCFullYear(),i=Date.UTC(t,0,1,12),r=2*Math.PI*(e-i)/(Date.UTC(t+1,0,1,12)-i);return(.006918-.399912*la(r)+.070257*oa(r)-.006758*la(2*r)+907e-6*oa(2*r)-.002697*la(3*r)+.00148*oa(3*r))/qm}function ca(n,e,t,i){let r=Number(n.slice(0,4)),s=Date.UTC(r,0,1),a=Date.parse(n+"T00:00Z"),o=2*Math.PI*(a-s)/(Date.UTC(r+1,0,1)-s),c=229.18*(75e-6+.001868*la(o)-.032077*oa(o)-.014615*la(2*o)-.040849*oa(2*o)),l=new Date(a+Math.round(e-4*t-c)*6e4);return new Intl.DateTimeFormat("es-ES",{timeZone:i,day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(l)}var ur=Math.PI/180,{sin:ua,cos:ha,tan:Xm,sqrt:Nh,abs:kl,min:da,max:kr}=Math;function Ya(n,e,t){let i=t*ur,r=ha(i),s=ua(i),a=(e+1)%3,o=(e+2)%3,c=[...n];return c[a]=r*n[a]-s*n[o],c[o]=s*n[a]+r*n[o],c}function Br(n,e,t,i,r,s=!1,a=0){let o=(t-720)/4,c=e*ur,l=Ya(Ya([ua(c),ha(c),0],0,-o),2,n),u=[[1,s?90:0],[2,-r],[0,-(i-720)/4+a],[2,n]],h=g=>u.reduce((x,[v,f])=>Ya(x,v,f),g),d=g=>u.reduceRight((x,[v,f])=>Ya(x,v,-f),g);return{world:l,forward:h,inverse:d,local:d(l),alt:Math.asin(da(1,kr(-1,l[1])))/ur}}function Bl(n,e,t,i,r=!1,s=-1){let a=n[0].length,o=n[0][0].length;if(!(e>0&&t>0&&i>0)||n.some(x=>x.length!==a||x.some(v=>v.length!==o)))throw Error("Matriz o cotas inv\xE1lidas");let c=e*1.36/a,l=c*.96,u=l*.85,h=o*l+e*.44,d=Array.from({length:o},(x,v)=>({x:(v-(o-1)/2)*l,cuts:[]})),g=[];for(let x=0;x<a;x++)for(let v=0;v<o;v++){let f=d[v],p=(x-(a-1)/2)*c,w=x*o+v;g.push({id:w,x:f.x,z:p,col:v}),w!==s&&n.forEach((M,E)=>{M[x][v]&&f.cuts.push({z:p,slope:Xm((E-(n.length-1)/2)*(r?23.44:-i/4)*ur),id:w,k:E})})}return{rows:a,cols:o,columns:d,cells:g,radius:e,width:t,slot:u,length:h,pitch:c,axial:l,frames:n,block:s}}function fa(n,e,t,i=0,r=0){if(t[1]<=0)return{open:!1,end:0};let s=t[0]/t[1],a=t[2]/t[1],o=e.z+r,c=(Nh((1+a*a)*n.radius*n.radius-o*o)-a*o)/(1+a*a);if(n.directions)return jm(n,e.x+i,o,s,a,c);let l=kl(s)<1e-10?1/0:(n.slot/2-Math.sign(s)*i)/kl(s),u=0,h=[];for(let g of n.columns[e.col].cuts){let x=a-g.slope,v=g.z-o-n.width/2,f=v+n.width;if(kl(x)<1e-10){v<=0&&f>=0&&h.push([0,c]);continue}let p=da(v/x,f/x),w=kr(v/x,f/x);w>=0&&p<=c&&h.push([p,w])}h.sort((g,x)=>g[0]-x[0]);for(let[g,x]of h)if(g>u+1e-8||(u=kr(u,x),u>=c))break;let d=da(c,l,u);return{open:d>=c-1e-8,end:d}}function jm(n,e,t,i,r,s){let a=[];for(let c of n.columns)for(let l of c.cuts){let u=0,h=s,d=i-l.axialSlope,g=r-l.slope,x=c.x-e,v=l.z-t;if(Math.abs(d)<1e-10){if(Math.abs(x)>n.slot/2)continue}else{let f=x/d,p=n.slot/2/Math.abs(d);if(u=kr(u,f-p),h=da(h,f+p),u>h)continue}if(Math.abs(g)<1e-10){if(Math.abs(v)>n.width/2)continue}else{let f=v/g,p=n.width/2/Math.abs(g);if(u=kr(u,f-p),h=da(h,f+p),u>h)continue}if(u===0&&h>=s)return{open:!0,end:s};a.push([u,h])}a.sort((c,l)=>c[0]-l[0]);let o=0;for(let[c,l]of a){if(c>o+1e-8)break;o=kr(o,l)}return{open:o>=s-1e-8,end:o}}function Fh(n,e){if(e.length!==n.frames.length)throw Error("Faltan direcciones solares");for(let[t,i,r]of e)if(!(i>.015&&Number.isFinite(t/i)&&Number.isFinite(r/i)))throw Error("Incidencia rasante o posterior. Ajusta la orientaci\xF3n o la hora.");for(let t of n.columns)for(let i of t.cuts){let[r,s,a]=e[i.k];i.slope=a/s,i.axialSlope=r/s}return n.directions=e,n}function zr(n,e=7){let[t,i,r]=n,s=Math.hypot(i,r)||1,a=[0,r/s,-i/s],o=[-s,t*i/s,t*r/s];return Array.from({length:e},(c,l)=>{let u=2.39996323*l,h=Math.tan(.266*ur)*Nh(l/e);return n.map((d,g)=>d+h*(a[g]*ha(u)+o[g]*ua(u)))})}function Oh(n,e,t,i=!0){let r=zr(e.local,i?7:1),s=i?[[0,0],[.32,.32],[-.32,.32],[.32,-.32],[-.32,-.32]]:[[0,0]],a=0,o=0,c=0,l=0,u=0,h=n.frames[t]?.flat()??[];return{flux:n.cells.map(g=>{let x=0;if(e.alt>0)for(let f of r)for(let[p,w]of s)fa(n,g,f,p*n.slot,w*n.width).open&&x++;let v=x/(r.length*s.length);return h[g.id]?(a++,o+=v,v<.25&&l++):(c=kr(c,v),v>=.25&&u++),v}),signal:o/(a||1),leak:c,ghosts:u,lost:l}}function kh(n,e){let t=n*ur,i=e*ur,r=ua(t)*ua(i),s=ha(t)*ha(i);if(r+s<=1e-12)return{start:0,end:1439,kind:"night"};if(r-s>=-1e-12)return{start:0,end:1439,kind:"day"};let a=Math.acos(-r/s)/ur*4;return{start:Math.max(0,Math.round(720-a)),end:Math.min(1439,Math.round(720+a)),kind:"normal"}}function hr(n,e,t){return n.alt<=0?"night":e.ghosts?"ghost":!t||!e.signal&&!e.leak?"blank":e.lost||e.signal<.6||e.signal-e.leak<.45?"weak":"clear"}function Vr(n,e){let t=Math.PI/180,i=Math.atan(Math.tan(n*t)/Math.cos(e*t/4))/t;return Math.min(30,Math.max(-30,(n+i)*.5))}function zl(n,e,t){let i=(n.frames.length-1)/2,r=Vr(e,i*t),s=n.frames.map((a,o)=>{let[c,l,u]=Br(0,e,720+(o-i)*t,720,r).local;return u/l});for(let a of n.columns)for(let o of a.cuts)o.slope=s[o.k];return n}var Ym={ES:"Europe/Madrid",GB:"Europe/London",DE:"Europe/Berlin",FR:"Europe/Paris",IT:"Europe/Rome",JP:"Asia/Tokyo",CN:"Asia/Shanghai",AR:"America/Argentina/Buenos_Aires",EC:"America/Guayaquil",PT:"Europe/Lisbon",IN:"Asia/Kolkata",NL:"Europe/Amsterdam"};function $m(n,e,t){return e==="ES"&&t<-13?"Atlantic/Canary":{"New York":"America/New_York",Sydney:"Australia/Sydney",S\u00EDdney:"Australia/Sydney","Ciudad de M\xE9xico":"America/Mexico_City","Los Angeles":"America/Los_Angeles"}[n]||Ym[e]||""}var Bh=[["Zaragoza","ES",41.65,-.89],["Madrid","ES",40.42,-3.7],["Quito","EC",-.18,-78.47],["Buenos Aires","AR",-34.6,-58.38],["S\xEDdney","AU",-33.87,151.21]],zh=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");function Vh({root:n,lat:e,lon:t,name:i,elev:r,zone:s,select:a,commit:o}){n.classList.add("sunPlace");let c=n.querySelector("#atlas"),l=n.querySelector("#matches"),u=document.createElement("small");u.setAttribute("role","status"),c.after(u);let h,d=()=>h?.setAttribute("transform","translate("+(180+Number(t.value))+" "+(90-Number(e.value))+")");for(let v of[e,t])v.addEventListener("input",d),v.addEventListener("change",()=>{v.value&&v.checkValidity()&&(i.value="",a.value="Personalizada",u.textContent="Verifica el huso de las coordenadas.")});function g([v,f,p,w]){if(p<Number(e.min)){u.textContent="Libra requiere una latitud del hemisferio norte.",a.value="Personalizada";return}i.value=v,e.value=(+p).toFixed(4),t.value=(+w).toFixed(4),a.value="Personalizada",r.value=0,l.replaceChildren();let M=$m(v,f,+w);M&&(s.value=M),u.textContent=M?"Comprueba la altitud del lugar.":"Verifica el huso y la altitud del punto elegido.",d(),o()}if(!a.options.length)for(let v of[...Bh.map(f=>f[0]),"Personalizada"])a.add(new Option(v,v));a.value="Personalizada",a.onchange=v=>{v.stopPropagation();let f=Bh[a.selectedIndex];f&&g(f)};function x(){c.innerHTML='<svg class="world" viewBox="0 0 360 180" aria-label="Elige un punto o introduce las coordenadas debajo"><path fill="#557575" fill-rule="evenodd" d="'+coast+'"/><path stroke="#b2d8d5" opacity=".32" d="M0 90H360M180 0V180"/><circle r="4" fill="#ffbf64" stroke="#151b1e" stroke-width="2"/></svg>';let v=c.firstChild;h=v.lastChild,d(),v.onclick=f=>{let p=new DOMPoint(f.clientX,f.clientY).matrixTransform(v.getScreenCTM().inverse());g(["","",Math.max(-90,Math.min(90,90-p.y)),Math.max(-180,Math.min(180,p.x-180))])},i.oninput=()=>{let f=zh(i.value.trim());if(l.replaceChildren(),f.length<2)return;let p={London:"londres",Lisbon:"lisboa",Tokyo:"tokio",Beijing:"pekin","New York":"nueva york",Sydney:"sidney"};for(let w of cities.filter(M=>zh(M[0]).startsWith(f)||p[M[0]]?.startsWith(f)).slice(0,6)){let M=document.createElement("button");M.type="button",M.textContent=w[0]+" \xB7 "+w[1],M.onclick=()=>g(w),l.append(M)}}}if(typeof coast<"u"&&typeof cities<"u")x();else{let v=document.createElement("script");v.src="/sunring-design/atlas.js",v.onload=()=>{x(),document.dispatchEvent(new Event("solar-atlas"))},v.onerror=()=>u.textContent="Mapa no disponible. Puedes introducir las coordenadas.",document.head.append(v)}return d}function Vl(n,e,t){let i=[],r=[],s=new Map,a=new Map;function o(d,g){let x=d+","+g;return s.has(x)||(s.set(x,i.length),i.push([d,g,0],[d,g,t])),s.get(x)}let c=n[e],l=(d,g)=>d-g,u=[...new Set([0,n.height,...c.flatMap(d=>[d.y,d.y+d.h])])].sort(l),h=u.map(d=>[0,...c.filter(g=>g.y===d||g.y+g.h===d).flatMap(g=>[g.x,g.x+g.w]),n.length].sort(l));for(let d=1;d<u.length;d++){let g=u[d-1],x=u[d],v=[0,...c.filter(f=>f.y<=g&&f.y+f.h>=x).flatMap(f=>[f.x,f.x+f.w]),n.length].sort(l);for(let f=0;f<v.length;f+=2){let p=v[f],w=v[f+1],M=I=>h[I].filter(P=>P>=p&&P<=w).map(P=>o(P,u[I])),E=[...M(d-1),...M(d).reverse()],D=o((p+w)/2,(g+x)/2);E.forEach((I,P)=>{let N=E[(P+1)%E.length];r.push([N,I,D],[I+1,N+1,D+1]),a.delete(N+","+I)||a.set(I+","+N,[I,N])})}}for(let[d,g]of a.values())r.push([d,g,g+1],[d,g+1,d+1]);return{vertices:i,faces:r}}function Li({vertices:n,faces:e}){let t=new ArrayBuffer(84+50*e.length),i=new DataView(t);i.setUint32(80,e.length,!0);let r=84;for(let s of e){let[a,o,c]=s.map(g=>n[g]),l=o.map((g,x)=>g-a[x]),u=c.map((g,x)=>g-a[x]),h=[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]],d=Math.hypot(...h);if(!d)throw Error("Tri\xE1ngulo degenerado");for(let g of[...h.map(x=>x/d),...a,...o,...c])i.setFloat32(r,g,!0),r+=4;r+=2}return t}function Hr({vertices:n,faces:e}){let t=[];function i(E){let D="#"+(t.length+1);return t.push(D+"="+E+";"),D}let r=n.map(E=>i("CARTESIAN_POINT('',("+E.map(D=>D.toFixed(8)).join(",")+"))")),s=e.map(E=>{let D=i("POLY_LOOP('',("+E.map(F=>r[F]).join(",")+"))"),I=i("FACE_OUTER_BOUND('',"+D+",.T.)"),[P,N,B]=E.map(F=>n[F]),b=N.map((F,Y)=>F-P[Y]),S=B.map((F,Y)=>F-P[Y]),q=[b[1]*S[2]-b[2]*S[1],b[2]*S[0]-b[0]*S[2],b[0]*S[1]-b[1]*S[0]],z=F=>i("DIRECTION('',("+F.map(Y=>(Y/Math.hypot(...F)).toFixed(10)).join(",")+"))"),j=i("AXIS2_PLACEMENT_3D('',"+r[E[0]]+","+z(q)+","+z(b)+")"),L=i("PLANE('',"+j+")");return i("FACE_SURFACE('',("+I+"),"+L+",.T.)")}),a=i("CLOSED_SHELL('',("+s.join(",")+"))"),o=i("FACETED_BREP('SunMagic',"+a+")"),c=i("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),l=i("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),u=i("(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())"),h=i("(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNIT_ASSIGNED_CONTEXT(("+[c,l,u].join(",")+"))REPRESENTATION_CONTEXT('','3D'))"),d=i("FACETED_BREP_SHAPE_REPRESENTATION('',("+o+"),"+h+")"),g=i("APPLICATION_CONTEXT('automotive design')");i("APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,"+g+")");let x=i("PRODUCT_CONTEXT('',"+g+",'mechanical')"),v=i("PRODUCT('Mask','Mask','',("+x+"))"),f=i("PRODUCT_DEFINITION_FORMATION('','',"+v+")"),p=i("PRODUCT_DEFINITION_CONTEXT('part definition',"+g+",'design')"),w=i("PRODUCT_DEFINITION('','',"+f+","+p+")"),M=i("PRODUCT_DEFINITION_SHAPE('','',"+w+")");return i("SHAPE_DEFINITION_REPRESENTATION("+M+","+d+")"),`ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('Mask'),'2;1');
FILE_NAME('mask.step','`+new Date().toISOString()+`',('SunMagic'),('SunMagic'),'SunMagic','SunMagic','');
FILE_SCHEMA(('AUTOMOTIVE_DESIGN'));
ENDSEC;
DATA;
`+t.join(`
`)+`
ENDSEC;
END-ISO-10303-21;`}function Hh(n,e,t,i,r){if(!(t>i&&i>0))throw Error("La separaci\xF3n debe superar el espesor de una l\xE1mina.");if(n.cells.length>2400)throw Error("Para dos l\xE1minas utiliza como m\xE1ximo 2400 celdas.");let s=e.vectors.map(({local:[f,p,w]},M)=>{if(p<=.05)throw Error("Incidencia rasante. Reduce la ventana horaria.");if(Math.tan((e.slots[M].duration||0)*Math.PI/1440)*t>n.width/2)throw Error("Reduce la duraci\xF3n o ampl\xEDa la ranura.");return[f/p,w/p]}),a=n.width/2,o=Math.max(.4,r),c=f=>2*(a+Math.max(...s.map(p=>Math.abs(p[f])))*(t+i))+o,l=c(0),u=c(1),h=n.rows*u+4,d=n.cols*l+4;if(Math.max(d,h)>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz o intervalo.");let g=[],x=[];Object.assign(n,{planar:!0,axial:l,pitch:u,length:d,height:h,radius:h/2,slot:n.width,separation:t,thickness:i,front:g,back:x,merged:0,web:o});let v=(f,p,w,M)=>({x:f+d/2,y:p+h/2,w,h:M});for(let f of n.cells){let p=f.x=(f.col-(n.cols-1)/2)*l,w=f.z=(Math.floor(f.id/n.cols)-(n.rows-1)/2)*u;if(n.columns[f.col].x=p,f.windows=[],n.block===f.id)continue;let M=Math.floor(f.id/n.cols);for(let[E,[D,I]]of s.entries()){if(!n.frames[E][M][f.col])continue;let P=t+i/2,N=p+P*D-a-Math.abs(D)*i/2,B=p+P*D+a+Math.abs(D)*i/2,b=w+P*I-a-Math.abs(I)*i/2,S=w+P*I+a+Math.abs(I)*i/2;for(let q=0;q<f.windows.length;){let z=f.windows[q];if(z.l>B+1e-6||N>z.r+1e-6||z.lo>S+1e-6||b>z.hi+1e-6){q++;continue}N=Math.min(N,z.l),B=Math.max(B,z.r),b=Math.min(b,z.lo),S=Math.max(S,z.hi),f.windows.splice(q,1),n.merged++,q=0}f.windows.push({l:N,r:B,lo:b,hi:S})}if(f.windows.length){g.push(v(p-a,w-a,n.width,n.width));for(let E of f.windows){x.push(v(E.l,E.lo,E.r-E.l,E.hi-E.lo));for(let D of f.windows)E!==D&&(n.web=Math.min(n.web,Math.hypot(Math.max(0,E.l-D.r,D.l-E.r),Math.max(0,E.lo-D.hi,D.lo-E.hi))))}}}if(!g.length)throw Error("No hay puntos encendidos. Edita un fotograma.");if(x.length>4500)throw Error("Demasiadas ventanas. Reduce la resoluci\xF3n o el n\xFAmero de estados.");return n}function fs(n,e,t,i=0,r=0){if(!n.planar)return fa(n,e,t,i,r);let[s,a,o]=t,c=n.thickness,l=n.separation;if(a<=0||!e.windows.length)return{open:!1,end:0};let u=s/a,h=o/a;if(Math.max(Math.abs(i),Math.abs(r),Math.abs(i+u*c),Math.abs(r+h*c))>n.width/2)return{open:!1,end:0};let d=e.x+i+u*l,g=e.z+r+h*l,x=Math.round(d/n.axial+(n.cols-1)/2),v=Math.round(g/n.pitch+(n.rows-1)/2),f=x<0||x>=n.cols?[]:n.cells[v*n.cols+x]?.windows||[];for(let p of f)if(d>=p.l&&d<=p.r&&g>=p.lo&&g<=p.hi&&d+c*u>=p.l&&d+c*u<=p.r&&g+c*h>=p.lo&&g+c*h<=p.hi)return{open:!0,end:l+c};return{open:!1,end:l}}function ti(n,e,t,i=!0){if(!n.planar)return Oh(n,e,t,i);let r=zr(e.local,i?7:1),s=n.width*.32,a=i?[[0,0],[s,s],[-s,s],[s,-s],[-s,-s]]:[[0,0]],o=n.frames[t]?.flat()||[],c=0,l=0,u=0,h=0,d=0;return{flux:n.cells.map(x=>{let v=0;if(e.alt>0)for(let p of r)for(let[w,M]of a)fs(n,x,p,w,M).open&&v++;let f=v/(r.length*a.length);return o[x.id]?(c++,l+=f,f<.25&&d++):(u=Math.max(u,f),f>=.25&&h++),f}),signal:l/(c||1),leak:u,ghosts:h,lost:d}}function $a(n,e){return'<svg xmlns="http://www.w3.org/2000/svg" width="'+n.length+'mm" height="'+n.height+'mm" viewBox="0 0 '+n.length+" "+n.height+'"><g fill="none" stroke="black" stroke-width=".01"><rect width="'+n.length+'" height="'+n.height+'"/>'+n[e].map(t=>'<rect x="'+t.x+'" y="'+(n.height-t.y-t.h)+'" width="'+t.w+'" height="'+t.h+'"/>').join("")+"</g></svg>"}var Ve=n=>document.getElementById(n),yt=n=>Ve(n).value,cn=n=>+yt(n),pa=(n,e,t)=>"<label>"+e+'<select autocomplete="off" id="'+n+'">'+t.map(([i,r])=>'<option value="'+i+'">'+r+"</option>").join("")+"</select></label>",ci=(n,e,t,i,r,s="any")=>"<label>"+e+'<input autocomplete="off" type="number" step="'+s+'" required id="'+n+'" value="'+t+'" min="'+i+'" max="'+r+'"></label>',Za=[`Una luz
en el agua
se queda`,`Cruza el sol
mi ventana
y te escribe`,`Reloj sin voz
tu sombra
me nombra`,`Vivo sin alas
vuelo a diario
\xBFQui\xE9n soy?`,`Haz de tu d\xEDa
una luz
para otro`];function Ja(n,e,t){let i=2*Math.PI*t;return Array.from({length:16},(r,s)=>Array.from({length:24},(a,o)=>{let c=(o-11.5)/8,l=(7.5-s)/8,u=Math.hypot(c,l),h=c+.85-1.7*t;return n==="video"?+[Math.abs(l-Math.abs(h)*Math.cos(i))<.13&&Math.abs(h)<.55,u<(.42+.35*t)*(.75+.25*Math.cos(6*Math.atan2(l,c))),(c*c+l*l-.26-.09*Math.sin(i))**3<c*c*l*l*l,u<.75&&Math.hypot(h,l)>.62,u<.23||Math.hypot(c-Math.cos(i),l-.7*Math.sin(i))<.19][e]:+[Math.abs(l-(.67-Math.min(Math.abs(c-.42),Math.abs(c+.6))*1.6-.2*t))<.14||Math.hypot(h,l-.56)<.18,[[-.35,.7],[.32,.56],[-.65,-.67],[.42,-.58],[-.2,.06],[0,0],[.2,-.06]].some(([d,g])=>Math.hypot(c-d,l-g)<.1+.05*t),(u<.61||Math.abs(c)>.28&&Math.abs(c)<.57&&l<.85&&l>0&&l<Math.abs(c)*1.6)&&Math.hypot(Math.abs(c)-.27,l-.12)>.12,u<.74&&Math.hypot(c-1.8*t,l)>.65,Math.abs(c)<(.9-l)*(.35+.1*t)&&l>-.5||Math.abs(c)<.1&&l<0][e]}))}function Gh(){let n=(e,t)=>Ve(e).insertAdjacentHTML("beforebegin",t);n("city",'<label>Localidad<input id="locality" autocomplete="off" placeholder="Buscar ciudad" value="Zaragoza"></label><div id="matches"></div><div id="atlas"></div>'+ci("elev","Altitud \xB7 m",200,-430,6e3)+"<small>GeoNames \xB7 Natural Earth. Revisa la zona horaria al cambiar de pa\xEDs.</small>"),n("panel",'<details id="matrix"><summary>Matriz y edici\xF3n</summary>'+pa("resolution","Resoluci\xF3n",[["native","Original"],...["8\xD78","16\xD716","24\xD716","32\xD724","48\xD732","64\xD764","Personalizada"].map(e=>[e,e])])+'<div class="pair">'+ci("mx","Columnas",24,2,128,1)+ci("my","Filas",16,2,64,1)+"</div></details>"),n("designLabel",pa("program","Programa solar",[["custom","Personalizado"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 giro de 90\xB0"],["full","Full Day \xB7 fijo experimental"]])+'<small id="programHint"></small>'),Ve("trim").closest("label").insertAdjacentHTML("afterend",pa("tracking","Inclinaci\xF3n",[["auto","Ajustar a la fecha"],["manual","Manual"]])+'<canvas id="dial" width="480" height="132"></canvas>'),n("panel",'<details><summary>Comparar y evaluar</summary><button id="scan">Mapa anual</button><canvas id="yearMap" width="540" height="300"></canvas><small>Enero arriba \xB7 diciembre abajo. Verde indica lectura clara, \xE1mbar transici\xF3n, rojo fallo y gris ausencia de Sol. D\xEDa 15 con soporte fijo. Una columna por estado.</small><button id="compare">Capturar dise\xF1o</button><div id="compareRows"></div></details>')}function Wh(n,e){Ve("resolution").onchange=()=>{yt("resolution").includes("\xD7")&&([Ve("mx").value,Ve("my").value]=yt("resolution").split("\xD7")),t()};function t(){document.body.dataset.family==="planar"||yt("lockW")==="yes"||yt("resolution")!=="native"&&(Ve("width").value=Math.max(.05,Math.min(cn("width"),cn("diam")*.42/cn("my"))).toFixed(3))}for(let i of["mx","my"])Ve(i).onchange=()=>{Ve("resolution").value="Personalizada",t()};return Ve("trim").onchange=()=>Ve("tracking").value="manual",Ve("scan").onclick=async()=>{let{m:i,times:r,position:s,target:a}=n(),o=Ve("yearMap").getContext("2d"),c=yt("date").slice(0,4);if(!i)return;let l=i.seasonal?[720]:r;o.fillStyle="#132422",o.fillRect(0,0,540,300),o.font="15px system-ui";for(let u=0;u<12;u++){if(n().m!==i)return;let h=Kt(c+"-"+String(u+1).padStart(2,"0")+"-15");o.fillStyle="#ecd5ae",o.fillText(u+1,3,18+u*25),l.forEach((d,g)=>{let x=s(d,h),v=a(d,h),f=hr(x,ti(i,x,v,!1),!0);o.fillStyle=x.alt<=0?"#445255":f==="clear"?"#56be94":f==="weak"?"#e8b769":"#d66954",o.fillRect(32+505*g/l.length,u*25,505/l.length-1,23)}),await new Promise(requestAnimationFrame)}},Ve("compare").onclick=()=>{let{m:i,mesh:r,position:s,times:a,target:o}=n();if(!i)return;let c=0,l=0,u=Kt(yt("date")),h=i.seasonal?[720]:a;for(let g of h){let x=s(g,u),v=ti(i,x,o(g,u),!1);l+=v.signal-v.leak,c+=hr(x,v,!0)==="clear"}let d=document.createElement("p");d.textContent=yt("date")+(i.planar?" \xB7 SunPlanar ":" \xB7 \xD8")+2*i.radius+" \xD7 "+i.length.toFixed(1)+" mm \xB7 "+(r.volume/1e3).toFixed(2)+" cm\xB3 \xB7 "+c+"/"+h.length+" claras \xB7 contraste medio "+Math.round(l*100/h.length)+" %",Ve("compareRows").prepend(d),Ve("compareRows").children.length>2&&Ve("compareRows").lastChild.remove()},Vh({root:Ve("city").closest("details"),lat:Ve("lat"),lon:Ve("lon"),name:Ve("locality"),elev:Ve("elev"),zone:Ve("zone"),select:Ve("city"),commit:()=>e(!1)}),()=>{Ve("lat").dispatchEvent(new Event("input")),Ve("programHint").textContent=yt("program")==="full"?"06:20\u201317:40 \xB7 canales extremos experimentales. El Sol rasante limita la lectura.":""}}var ro=Th(Zh(),1),vt=n=>document.getElementById(n),Di=n=>JSON.parse(JSON.stringify(n)),ma=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),io=n=>{let[e,t]=n.split(":").map(Number);return e*60+t},Kh=(n,e,t)=>Array.from({length:t},(i,r)=>Array.from({length:e},(s,a)=>+!!n[Math.floor((r+.5)*n.length/t)][Math.floor((a+.5)*n[0].length/e)]));function Wi(n){if(n.kind==="point"){if(!n.points.length||n.points.length>97)throw Error("Elige entre 1 y 97 fechas.");return n.points.map(r=>{if(!/^\d{4}-\d\d-\d\d$/.test(r.date)||!Number.isFinite(Date.parse(r.date))||!/^([01]\d|2[0-3]):[0-5]\d$/.test(r.hour)||!(r.duration>=0&&r.duration<=120))throw Error("Completa cada fecha, hora y duraci\xF3n (0\u2013120 min).");return{...r,t:io(r.hour),delta:Kt(r.date)}})}let e=+n.n,t=io(n.center);if(!/^\d{4}-\d\d-\d\d$/.test(n.date)||!Number.isFinite(Date.parse(n.date)))throw Error("Elige la fecha de dise\xF1o.");if(!Number.isInteger(e)||e<1||e>97||!Number.isInteger(t)||![5,10,15,20,30,60].includes(+n.step))throw Error("Revisa la hora, intervalo y estados (1\u201397).");let i=t-(e-1)*n.step/2;if(!Number.isInteger(i)||i<0||t*2-i>=1440)throw Error("Usa horas dentro del d\xEDa y estados centrados en minutos completos.");return Array.from({length:e},(r,s)=>({t:i+s*n.step,date:n.date,delta:Kt(n.date)}))}function so(n,e){let t=Wi(n),i=n.kind==="point",r=i?Math.round((Math.min(...t.map(c=>c.t))+Math.max(...t.map(c=>c.t)))/2):io(n.center),s=i&&t.length>1&&t.every(c=>c.t===r),a=s?0:i?t.reduce((c,l)=>c+l.delta,0)/t.length:Vr(t[0].delta,(n.n-1)*n.step/2),o=t.map(({t:c,delta:l})=>Br(e,l,c,r,a,s));return{slots:t,point:i,calendar:s,center:r,tilt:a,vectors:o}}function Qh(n,e,t){let i=1/0,r=-1;return n.slots.forEach((s,a)=>{let o=Math.hypot((s.t-e)/4,s.delta-t);o<i&&Math.abs(e-s.t)<=Math.max(.5,s.duration/2)&&Math.abs(s.delta-t)<.35&&(r=a,i=o)}),r}function ed(n,e){Fh(n,e.vectors.map(t=>t.local));for(let t of n.columns)for(let i of t.cuts){let r=e.slots[i.k];if(r.duration>0&&Math.tan(r.duration*Math.PI/1440)*n.radius>n.width/2)throw Error("La duraci\xF3n solicitada supera la abertura de la ranura. Acorta la duraci\xF3n o ampl\xEDa la ranura.")}}var Jh=n=>n.map(([e,t])=>'<option value="'+e+'">'+t+"</option>").join("");function td(n,e,t,i,r,s){let a=vt("editorTitle").closest("details");a.hidden=!0;let o=document.createElement("details");o.id="sequence",o.open=!0,a.before(o),o.innerHTML=`<summary>Secuenciador</summary>
 <div class="pair"><label>Distribuci\xF3n<select id="distribution"><option value="series">Secuencia</option><option value="point">Puntual</option></select></label>
 <label>Contenido<select id="contentKind"><option value="custom">Personalizado</option><option value="clock">Reloj</option></select></label></div>
 <div id="seriesFields">
 <label>Fecha de dise\xF1o<input id="seqDate" type="date"></label>
 <label>Preconfiguraci\xF3n<select id="preset">${Jh([["custom","Libre"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 AM y PM"],["full","Full Day \xB7 fijo"]])}</select></label>
 <div class="pair"><label>Hora central<input type="time" id="seqCenter"></label><label>Intervalo<select id="seqStep">${Jh([5,10,15,20,30,60].map(J=>[J,J+" min"]))}</select></label><label>Estados<input type="number" id="seqCount" min="1" max="97"></label></div></div>
 <div id="points"></div><button id="addPoint">\uFF0B A\xF1adir fotograma</button>
 <label>Tipograf\xEDa<select id="seqFont">${vt("font").innerHTML}</select></label>
 <small id="rangeInfo"></small><h3>Fotogramas</h3>
 <div class="row"><button id="prev" aria-label="Anterior">\u2039</button><button id="previewPlay">\u25B6 Vista previa</button><button id="next" aria-label="Siguiente">\u203A</button><button id="grow" title="Ampliar miniaturas">\uFF0B</button><button id="shrink" title="Reducir miniaturas">\u2212</button></div>
 <div id="timeline"></div><small id="frameLabel"></small>
 <canvas id="frame" width="600" height="340" tabindex="0" role="button" aria-label="Editar fotograma"></canvas>
 <div id="paintTools" hidden>${["L\xE1piz","Borrar","Invertir","Limpiar","Copiar","Pegar","Deshacer","Rehacer","Listo"].map((J,Z)=>'<button data-pen="'+Z+'">'+J+"</button>").join("")}</div>
 <label>Texto o versos<textarea id="caption" rows="2" placeholder="Una l\xEDnea por fotograma"></textarea></label><button id="putText">Insertar desde aqu\xED</button>
 <label>Im\xE1genes, GIF o v\xEDdeo<input type="file" id="importMedia" accept="image/*,video/*" multiple></label>
 <label>Biblioteca<select id="examples"><option value="">Elegir ejemplo\u2026</option>${["Vuelo","Flor","Latido","Eclipse","\xD3rbita","Sierra","Ori\xF3n","Gato","Lunas","Pino","Agua","Ventana","Reloj","Acertijo","Luz"].map((J,Z)=>'<option value="'+Z+'">'+J+"</option>").join("")}</select></label>
 <p id="pending" role="status"></p><button id="generate" class="primary">Aplicar y generar cavidades</button> <button id="discard">Descartar</button>
 <details><summary>Biblioteca de secuencias</summary><button id="storeSeq">Guardar</button><button id="downloadSeq">Exportar JSON</button><input id="loadSeq" type="file" accept=".json"><div id="stored"></div></details>`;let c={distribution:"kind",contentKind:"type",seqDate:"date",seqCenter:"center",seqStep:"step",seqCount:"n",preset:"preset",seqFont:"font"},l,u=0,h,d=[],g=new Set,x=60,v,f=[],p=[],w=1,M=!1,E="sunmagic.sequences",D=0,I="sunmagic.draft."+n;function P(J){vt("pending").textContent=J}function N(){M=!0;try{sessionStorage.setItem(I,JSON.stringify(l))}catch{}P("Cambios pendientes de aplicar")}function B(){for(let[Z,G]of Object.entries(c))vt(Z).value=l[G];let J=l.kind==="point";vt("seriesFields").hidden=J,vt("points").hidden=vt("addPoint").hidden=!J,vt("contentKind").closest("label").hidden=J,vt("preset").closest("label").hidden=l.type!=="clock",vt("points").replaceChildren(),J&&l.points.forEach((Z,G)=>{let $=document.createElement("div");$.className="eventRow",$.innerHTML='<button title="Seleccionar">'+(G+1)+'</button><input type="date" aria-label="Fecha"><input type="time" aria-label="Hora solar"><input type="number" min="0" max="120" title="Duraci\xF3n en minutos" aria-label="Duraci\xF3n en minutos"><button title="Duplicar">\u29C9</button><button title="Eliminar">\xD7</button>';let[ae,ue,Ee]=$.querySelectorAll("button");ae.onclick=()=>q(G),$.querySelectorAll("input").forEach((Pe,je)=>{let Ye=["date","hour","duration"][je];Pe.value=Z[Ye],Pe.onchange=()=>{Z[Ye]=je===2?+Pe.value:Pe.value,u=G,N(),z()}});function Te(Pe){if(!Pe&&l.points.length===1||Pe===2&&l.points.length>=97)return;let je=l.points.map((V,Mt)=>l.texts?.[Mt]);je.splice(G,1,...Array(Pe).fill(je[G])),l.texts=Object.fromEntries(je.map((V,Mt)=>[Mt,V]).filter(V=>V[1]));let Ye=l.points.map((V,Mt)=>l.art[Mt]||d[Mt]);Ye.splice(G,1,...Array(Pe).fill(Ye[G])),l.points.splice(G,1,...Array.from({length:Pe},()=>Di(Z))),l.art=Object.fromEntries(Ye.map((V,Mt)=>[Mt,V]).filter(V=>V[1])),N(),B(),z()}ue.onclick=()=>Te(2),Ee.onclick=()=>Te(0),vt("points").append($)}),J&&vt("points").insertAdjacentHTML("beforeend","<small>Fecha \xB7 hora solar \xB7 duraci\xF3n solicitada (min)</small>")}function b(J,Z){let G=J.getContext("2d");G.fillStyle="#101b20",G.fillRect(0,0,J.width,J.height),G.fillStyle="#f1c783";let $=J.width/Z[0].length,ae=J.height/Z.length;Z.forEach((ue,Ee)=>ue.forEach((Te,Pe)=>{G.fillStyle=Te?"#f1c783":"#213537",G.fillRect($*Pe,ae*Ee,$*.92,ae*.92)}))}function S(){if(!d.length)return;let J=d[u],Z=Wi(l)[u];b(vt("frame"),J),vt("frameLabel").textContent=u+1+" / "+d.length+" \xB7 "+Z.date+" \xB7 "+ma(Z.t)+" \xB7 "+J[0].length+" \xD7 "+J.length+" \xB7 Declinaci\xF3n de dise\xF1o "+Z.delta.toFixed(2)+"\xB0",[...vt("timeline").children].forEach((G,$)=>{if(G.setAttribute("aria-pressed",$===u||g.has($)),$===u){b(G.firstChild,J);let ae=vt("timeline");ae.scrollLeft+=G.getBoundingClientRect().left-ae.getBoundingClientRect().left-(ae.clientWidth-G.offsetWidth)/2}})}function q(J,Z=!0){d.length&&(u=(J+d.length)%d.length,S(),Z&&i(Wi(l)[u]))}function z(){try{let{slots:J,vectors:Z}=so(l,+vt("lat").value);d=e(l),u=Math.min(u,d.length-1),vt("rangeInfo").textContent=ma(J[0].t)+" \u2013 "+ma(J[J.length-1].t)+" \xB7 "+J.length+" estados"+(l.kind==="series"?" \xB7 "+l.step/4+"\xB0 entre lecturas":""),Z.some(G=>G.alt<=0)&&(vt("rangeInfo").textContent+=" \xB7 Hay estados con el Sol bajo el horizonte"),l.kind==="point"&&J.some((G,$)=>J.slice(0,$).some(ae=>Math.hypot(G.delta-ae.delta,(G.t-ae.t)/4)<.53))&&(vt("rangeInfo").textContent+=" \xB7 Direcciones indistinguibles dentro del disco solar"),vt("timeline").replaceChildren(),d.forEach((G,$)=>{let ae=document.createElement("button"),ue=document.createElement("canvas");ue.width=100,ue.height=64,b(ue,G),ae.append(ue,ma(J[$].t)),ae.onclick=Ee=>{Ee.ctrlKey||Ee.shiftKey||Ee.metaKey?g.has($)?g.delete($):g.add($):g.clear(),q($)},vt("timeline").append(ae)}),S()}catch(J){d=[],P(J.message)}}function j(J,Z=!1){if(L(),l=Di(J),M=!1,f=[],p=[],g.clear(),u=0,Z||sessionStorage.removeItem(I),Z)try{let G=sessionStorage.getItem(I);G&&(l=JSON.parse(G),M=!0)}catch{}B(),P(M?"Borrador recuperado \xB7 pendiente de aplicar":"Toca la imagen para editar."),z()}o.addEventListener("change",J=>J.stopPropagation());for(let[J,Z]of Object.entries(c))vt(J).onchange=()=>{if(l[Z]=["step","n"].includes(Z)?+vt(J).value:vt(J).value,Z==="font")try{let G={...l.art};for(let[$,ae]of Object.entries(l.texts||{}))G[$]=s(ae,l.font);l.art=G}catch(G){P(G.message);return}["step","center","n","kind","type"].includes(Z)&&(l.preset="custom"),Z==="preset"&&l.preset!=="custom"&&(l.center=["am","dual"].includes(l.preset)?"09:00":l.preset==="pm"?"15:00":"12:00",l.step=20,l.n=l.preset==="full"?35:19),Z==="kind"&&l.kind==="point"&&(l.type==="clock"&&(l.base=Di(d)),l.type="custom"),N(),B(),z()};vt("addPoint").onclick=()=>{if(l.points.length>=97)return;let J=l.points[l.points.length-1];l.points.push({...J,hour:ma((io(J.hour)+20)%1440)}),u=l.points.length-1,N(),B(),z()},vt("prev").onclick=()=>q(u-1),vt("next").onclick=()=>q(u+1);function L(){clearInterval(h),h=null,vt("previewPlay").textContent="\u25B6 Vista previa"}vt("previewPlay").onclick=()=>{if(h)return L();h=setInterval(()=>q(u+1,!1),420),vt("previewPlay").textContent="\u2161 Pausa"};for(let J of["grow","shrink"])vt(J).onclick=()=>{vt("timeline").style.setProperty("--thumb",(x=Math.min(150,Math.max(46,x+(J==="grow"?14:-14))))+"px")};function F(){f.push(Di([l.art,l.texts||{}])),f.length>24&&f.shift(),p=[]}let Y=vt("frame"),K=vt("paintTools");Y.onkeydown=J=>{J.key==="Enter"&&(K.hidden=!1)},Y.onpointerdown=J=>{if(!d.length)return;if(L(),K.hidden){K.hidden=!1;return}Y.setPointerCapture(J.pointerId),F(),l.texts&&delete l.texts[u];let Z=l.art[u]=Di(d[u]);d[u]=Z;let G=$=>{let ae=Y.getBoundingClientRect(),ue=Math.floor(Z[0].length*($.clientX-ae.left)/ae.width),Ee=Math.floor(Z.length*($.clientY-ae.top)/ae.height);Z[Ee]?.[ue]!=null&&(Z[Ee][ue]=w,S(),N())};Y.onpointermove=G,Y.onlostpointercapture=()=>Y.onpointermove=null,G(J)},K.onclick=J=>{if(!J.target.dataset.pen||!d.length)return;let Z=+J.target.dataset.pen;if(Z<2){w=1-Z;for(let G of K.children)G.setAttribute("aria-pressed",G===J.target);return}if(Z===8){K.hidden=!0;return}if(Z===4){v=Di(d[u]);return}if(Z===6||Z===7){let G=Z===6?f:p,$=Z===6?p:f;if(!G.length)return;$.push(Di([l.art,l.texts||{}])),[l.art,l.texts]=G.pop()}else{F();for(let G of new Set([u,...g]))d[G]&&(l.texts&&delete l.texts[G],l.art[G]=Z===5&&v?Di(v):d[G].map($=>$.map(ae=>Z===2?1-ae:Z===3?0:ae)))}N(),z()};function ye(J,Z){!d.length||!J.length||(F(),J.slice(0,d.length-u).forEach((G,$)=>{l.art[u+$]=G,l.texts??(l.texts={}),Z?l.texts[u+$]=Z[$]:delete l.texts[u+$]}),N(),z(),J.length>d.length-u&&P("Se insertaron "+(d.length-u)+" fotogramas. Ampl\xEDa la secuencia para incluir el resto."))}vt("putText").onclick=()=>{try{let J=vt("caption").value.split(`
`);ye(J.map(Z=>s(Z,l.font)),J)}catch(J){P(J.message)}},vt("examples").onchange=J=>{if(!J.target.value)return;let Z=+J.target.value;Z>=10?(vt("caption").value=Za[Z-10],vt("putText").click()):ye(Array.from({length:Z<5?d.length-u:1},(G,$)=>Ja(Z<5?"video":"picture",Z%5,$/Math.max(1,d.length-u-1)))),J.target.value=""},vt("importMedia").onchange=async J=>{let Z=D,G=[...J.target.files];J.target.value="";let $=document.createElement("canvas"),ae=$.getContext("2d",{willReadFrequently:!0}),ue=[];if(!d.length)return;$.width=d[0][0].length,$.height=d[0].length;function Ee(Pe){if(Z!==D)throw Error();ae.fillStyle="#000",ae.fillRect(0,0,$.width,$.height),ae.drawImage(Pe,0,0,$.width,$.height);let je=ae.getImageData(0,0,$.width,$.height).data;ue.push(d[0].map((Ye,V)=>Ye.map((Mt,ft)=>{let dt=4*(ft+V*$.width);return+(je[dt]*.3+je[dt+1]*.59+je[dt+2]*.11>127)})))}let Te=d.length-u;try{P("Leyendo archivos\u2026");for(let Pe of G){if(ue.length>=Te)break;if(Pe.type==="image/gif"){let je=(0,ro.parseGIF)(await Pe.arrayBuffer()),Ye=document.createElement("canvas"),V=Ye.getContext("2d");if(Ye.width=je.lsd.width,Ye.height=je.lsd.height,Ye.width*Ye.height*je.frames.length>35e6)throw Error("Reduce el tama\xF1o del GIF antes de importar.");for(let Mt of(0,ro.decompressFrames)(je,!0)){let{left:ft,top:dt,width:me,height:Ie}=Mt.dims,we=document.createElement("canvas");we.width=me,we.height=Ie,we.getContext("2d").putImageData(new ImageData(Mt.patch,me,Ie),0,0);let T=Mt.disposalType===3?V.getImageData(0,0,Ye.width,Ye.height):null;if(V.drawImage(we,ft,dt),Ee(Ye),ue.length>=Te)break;Mt.disposalType===2&&V.clearRect(ft,dt,me,Ie),T&&V.putImageData(T,0,0)}}else if(Pe.type.startsWith("video")){let je=document.createElement("video"),Ye=URL.createObjectURL(Pe);try{await new Promise((Mt,ft)=>{je.onloadeddata=Mt,je.onerror=ft,je.src=Ye});let V=Te-ue.length;for(let Mt=0;Mt<V;Mt++)await new Promise((ft,dt)=>{je.onseeked=ft,je.onerror=dt,je.currentTime=je.duration*(Mt+.5)/V}),Ee(je)}finally{URL.revokeObjectURL(Ye)}}else{let je=await createImageBitmap(Pe);Ee(je),je.close()}}Z===D&&ye(ue)}catch(Pe){Z===D&&P(Pe.message||"No se pudo leer el archivo.")}};function fe(J){if(Wi(J),!["series","point"].includes(J.kind)||!["clock","custom"].includes(J.type)||!Array.isArray(J.points)||!J.points.length||J.points.length>97)throw Error();if(e(J),!Array.isArray(J.points)||!J.art||!Array.isArray(J.base)||!J.base.length)throw Error("Formato incompatible");j(J),N()}function xe(){let J=JSON.parse(localStorage.getItem(E)||"[]");return vt("stored").replaceChildren(),J.forEach((Z,G)=>{let $=document.createElement("button");$.textContent=Z.name,$.onclick=()=>fe(Z.data),vt("stored").append($)}),J}vt("storeSeq").onclick=()=>{let J=prompt("Nombre de la secuencia");if(J)try{localStorage.setItem(E,JSON.stringify([{name:J,data:l},...xe().filter(Z=>Z.name!==J)])),xe()}catch{P("Sin espacio. Exporta el JSON.")}},vt("downloadSeq").onclick=()=>{let J=document.createElement("a");J.href=URL.createObjectURL(new Blob([JSON.stringify(l)],{type:"application/json"})),J.download="secuencia-solar.json",J.click(),setTimeout(()=>URL.revokeObjectURL(J.href),3e3)},vt("loadSeq").onchange=async J=>{try{fe(JSON.parse(await J.target.files[0].text()))}catch{P("Secuencia incompatible.")}J.target.value=""};try{xe()}catch{}return vt("discard").onclick=()=>{L(),sessionStorage.removeItem(I),j(r())},vt("generate").onclick=async()=>{L();let J=D;try{Wi(l);let Z=JSON.stringify(l);P("Calculando geometr\xEDa\u2026");let G=await t(Di(l));if(J!==D)return;G&&JSON.stringify(l)===Z?(M=!1,sessionStorage.removeItem(I),P("Modelo actualizado.")):P("Revisa los cambios pendientes.")}catch(Z){P(Z.message)}},{recover:j,refresh:z,pause:L,loadDraft:fe,snapshot(){return Wi(l),e(l),Di(l)},profile(J){D++,L(),I="sunmagic.draft."+J,v=null,K.hidden=!0}}}var ps=n=>hr({alt:1},n,!0)==="clear";function nd(n,e,t,i,r,s,a){let o=.68/n,c=o*.96*i/100;if(r>0){let l=Math.max((r+.05)/o,(r+.05)/c);if(e=Math.max(e,a?(t+r)/o:0,l),e>100)throw Error("La matriz necesita \xD8 "+e.toFixed(2)+" mm o m\xE1s. Reduce las filas o el tabique.");a||(t=Math.min(t,e*o-r))}return{d:e,w:t}}function id(n,e,t,i){let r=document.getElementById("comparison"),s=r.getContext("2d");r.height=Math.round(50+Math.min(460,294*n.rows/n.cols));let a=294/n.cols,o=(r.height-48)/n.rows;s.fillStyle="#10191c",s.fillRect(0,0,620,r.height),s.fillStyle="#f1d499",s.font="bold 22px system-ui",s.fillText("Objetivo",10,29),s.fillText("Luz calculada",319,29);let c=n.frames[e]?.flat()||[];t.flux.forEach((l,u)=>{let h=10+u%n.cols*a,d=40+Math.floor(u/n.cols)*o;s.fillStyle=c[u]?"#f5da99":"#283537",s.fillRect(h,d,a*.92,o*.92),s.fillStyle=c[u]?l<.25?"#eb995e":"#72d9c3":l>=.25?"#ff6576":"#283537",s.fillRect(h+309,d,a*.92,o*.92)}),r.onclick=l=>{let u=r.getBoundingClientRect(),h=Math.floor(((l.clientX-u.left)*620/u.width%309-10)/a),d=Math.floor(((l.clientY-u.top)*r.height/u.height-40)/o);if(h<0||d<0||h>=n.cols||d>=n.rows)return;let g=document.getElementById("col");g.value=h+1,document.getElementById("row").value=d+1,g.closest("details").open=!0,i(),g.scrollIntoView({block:"center"})}}function rd(n){let e=n("matrix"),t=n("diam").closest("details");e.querySelector("summary").textContent="Instrumento y matriz",t.querySelector("summary").remove(),e.querySelector("summary").after(...t.children),t.remove(),n("dimensions").insertAdjacentHTML("beforebegin",'<div class="pair"><label>Di\xE1metro<select id="lockD"><option value="yes">Fijo</option><option value="no">Ampliable</option></select></label><label>Ranura<select id="lockW"><option value="no">Ajustable</option><option value="yes">Fija</option></select></label></div><label>Tabique m\xEDnimo de salida \xB7 mm<input id="webMin" type="number" step=".01" min="0" max="4" value="0" required></label><small>0 conserva el paso original. Al definir un m\xEDnimo, se ajusta la abertura axial y, si lo permites, el di\xE1metro o la ranura.</small>'),n("audit").before(Object.assign(document.createElement("canvas"),{id:"comparison",width:620,height:210,title:"Selecciona un punto para inspeccionar el canal"})),n("audit").insertAdjacentHTML("beforebegin","<p>Verde \xB7 luz correcta. Naranja \xB7 falta luz. Rojo \xB7 luz indebida. Toca una celda para ver el conducto.</p>"),n("audit").closest("details").querySelector("summary").textContent="Diagn\xF3stico de lectura",n("scene").insertAdjacentHTML("beforebegin",'<div id="viewport"><div id="lens"></div><div id="motion"></div></div>'),n("viewport").prepend(n("scene"));for(let a of["plus","minus","reset"])n("lens").append(n(a));for(let a of["spin","rays","explode"])n("motion").append(n(a));n("marking").closest("label").firstChild.textContent="Escala de referencia";let i=n("lines").closest("details");i.querySelector("summary").textContent="Inscripciones y trazado",i.querySelector("summary").after(n("marking").closest("label")),n("panel").append(i);let r=()=>{i.hidden=n("receiver").value==="off",n("aperture").closest("label").hidden=["flat","axial","screen"].includes(n("receiver").value)};n("panel").addEventListener("change",r),new MutationObserver(r).observe(n("controls"),{attributes:!0,attributeFilter:["hidden"]}),r();function s(){document.documentElement.style.setProperty("--top",Math.ceil(document.querySelector("main").getBoundingClientRect().top)+"px")}new ResizeObserver(s).observe(document.querySelector("header")),window.addEventListener("resize",s),s()}var Eg=0,sd=1,Ag=2;var hf=1,Tg=2,Zi=3,Sr=0,On=1,Fn=2,Mr=0,Ps=1,ad=2,od=3,ld=4,Cg=5,Zr=100,Rg=101,Pg=102,Ig=103,Lg=104,Dg=200,Ug=201,Ng=202,Fg=203,Sc=204,Ec=205,Og=206,kg=207,Bg=208,zg=209,Vg=210,Hg=211,Gg=212,Wg=213,qg=214,Ac=0,Tc=1,Cc=2,Us=3,Rc=4,Pc=5,Ic=6,Lc=7,df=0,Xg=1,jg=2,wr=0,Yg=1,$g=2,Zg=3,Vu=4,Jg=5,Kg=6,Qg=7;var ff=300,Ns=301,Fs=302,Dc=303,Uc=304,al=306,Nc=1e3,Qi=1001,Fc=1002,hi=1003,e0=1004;var ao=1005;var Mi=1006,Wl=1007;var Kr=1008;var nr=1009,pf=1010,mf=1011,Aa=1012,Hu=1013,Qr=1014,er=1015,Ua=1016,Gu=1017,Wu=1018,Os=1020,gf=35902,vf=1021,xf=1022,wi=1023,yf=1024,_f=1025,Is=1026,ks=1027,bf=1028,qu=1029,Mf=1030,Xu=1031;var ju=1033,Lo=33776,Do=33777,Uo=33778,No=33779,Oc=35840,kc=35841,Bc=35842,zc=35843,Vc=36196,Hc=37492,Gc=37496,Wc=37808,qc=37809,Xc=37810,jc=37811,Yc=37812,$c=37813,Zc=37814,Jc=37815,Kc=37816,Qc=37817,eu=37818,tu=37819,nu=37820,iu=37821,Fo=36492,ru=36494,su=36495,wf=36283,au=36284,ou=36285,lu=36286;var ko=2300,cu=2301,ql=2302,cd=2400,ud=2401,hd=2402;var t0=3200,n0=3201;var Sf=0,i0=1,br="",ri="srgb",Cr="srgb-linear",Yu="display-p3",ol="display-p3-linear",Bo="linear",Qt="srgb",zo="rec709",Vo="p3";var ms=7680;var dd=519,r0=512,s0=513,a0=514,Ef=515,o0=516,l0=517,c0=518,u0=519,fd=35044;var pd="300 es",tr=2e3,Ho=2001,Er=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xl=Math.PI/180,uu=180/Math.PI;function Na(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]).toLowerCase()}function $n(n,e,t){return Math.max(e,Math.min(t,n))}function h0(n,e){return(n%e+e)%e}function jl(n,e,t){return(1-t)*n+t*e}function ga(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Yn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Nt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($n(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Et=class n{constructor(e,t,i,r,s,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],d=i[2],g=i[5],x=i[8],v=r[0],f=r[3],p=r[6],w=r[1],M=r[4],E=r[7],D=r[2],I=r[5],P=r[8];return s[0]=a*v+o*w+c*D,s[3]=a*f+o*M+c*I,s[6]=a*p+o*E+c*P,s[1]=l*v+u*w+h*D,s[4]=l*f+u*M+h*I,s[7]=l*p+u*E+h*P,s[2]=d*v+g*w+x*D,s[5]=d*f+g*M+x*I,s[8]=d*p+g*E+x*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*s*u+i*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*s,g=l*s-a*c,x=t*h+i*d+r*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=h*v,e[1]=(r*l-u*i)*v,e[2]=(o*i-r*a)*v,e[3]=d*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-o*t)*v,e[6]=g*v,e[7]=(i*c-l*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Yl.makeScale(e,t)),this}rotate(e){return this.premultiply(Yl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yl=new Et;function Af(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Go(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function d0(){let n=Go("canvas");return n.style.display="block",n}var md={};function Oo(n){n in md||(md[n]=!0,console.warn(n))}function f0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function p0(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function m0(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var gd=new Et().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),vd=new Et().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),va={[Cr]:{transfer:Bo,primaries:zo,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[ri]:{transfer:Qt,primaries:zo,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[ol]:{transfer:Bo,primaries:Vo,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(vd),fromReference:n=>n.applyMatrix3(gd)},[Yu]:{transfer:Qt,primaries:Vo,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(vd),fromReference:n=>n.applyMatrix3(gd).convertLinearToSRGB()}},g0=new Set([Cr,ol]),Wt={enabled:!0,_workingColorSpace:Cr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!g0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=va[e].toReference,r=va[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return va[n].primaries},getTransfer:function(n){return n===br?Bo:va[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(va[e].luminanceCoefficients)}};function Ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $l(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gs,hu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{gs===void 0&&(gs=Go("canvas")),gs.width=e.width,gs.height=e.height;let i=gs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=gs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Go("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ls(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ls(t[i]/255)*255):t[i]=Ls(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},v0=0,Wo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=Na(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Zl(r[a].image)):s.push(Zl(r[a]))}else s=Zl(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Zl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var x0=0,si=class n extends Er{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Qi,r=Qi,s=Mi,a=Kr,o=wi,c=nr,l=n.DEFAULT_ANISOTROPY,u=br){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Na(),this.name="",this.source=new Wo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ff)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nc:e.x=e.x-Math.floor(e.x);break;case Qi:e.x=e.x<0?0:1;break;case Fc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nc:e.y=e.y-Math.floor(e.y);break;case Qi:e.y=e.y<0?0:1;break;case Fc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};si.DEFAULT_IMAGE=null;si.DEFAULT_MAPPING=ff;si.DEFAULT_ANISOTROPY=1;var Yt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],g=c[5],x=c[9],v=c[2],f=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(x-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(x+f)<.1&&Math.abs(l+g+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,E=(g+1)/2,D=(p+1)/2,I=(u+d)/4,P=(h+v)/4,N=(x+f)/4;return M>E&&M>D?M<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(M),r=I/i,s=P/i):E>D?E<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),i=I/r,s=N/r):D<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(D),i=P/s,r=N/s),this.set(i,r,s,t),this}let w=Math.sqrt((f-x)*(f-x)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(w)<.001&&(w=1),this.x=(f-x)/w,this.y=(h-v)/w,this.z=(d-u)/w,this.w=Math.acos((l+g+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},du=class extends Er{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new si(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Wo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ir=class extends du{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},qo=class extends si{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=hi,this.minFilter=hi,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fu=class extends si{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=hi,this.minFilter=hi,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ar=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3],d=s[a+0],g=s[a+1],x=s[a+2],v=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=g,e[t+2]=x,e[t+3]=v;return}if(h!==v||c!==d||l!==g||u!==x){let f=1-o,p=c*d+l*g+u*x+h*v,w=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let D=Math.sqrt(M),I=Math.atan2(D,p*w);f=Math.sin(f*I)/D,o=Math.sin(o*I)/D}let E=o*w;if(c=c*f+d*E,l=l*f+g*E,u=u*f+x*E,h=h*f+v*E,f===1-o){let D=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=D,l*=D,u*=D,h*=D}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[a],d=s[a+1],g=s[a+2],x=s[a+3];return e[t]=o*x+u*h+c*g-l*d,e[t+1]=c*x+u*d+l*h-o*g,e[t+2]=l*x+u*g+o*d-c*h,e[t+3]=u*x-o*h-c*d-l*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(r/2),h=o(s/2),d=c(i/2),g=c(r/2),x=c(s/2);switch(a){case"XYZ":this._x=d*u*h+l*g*x,this._y=l*g*h-d*u*x,this._z=l*u*x+d*g*h,this._w=l*u*h-d*g*x;break;case"YXZ":this._x=d*u*h+l*g*x,this._y=l*g*h-d*u*x,this._z=l*u*x-d*g*h,this._w=l*u*h+d*g*x;break;case"ZXY":this._x=d*u*h-l*g*x,this._y=l*g*h+d*u*x,this._z=l*u*x+d*g*h,this._w=l*u*h-d*g*x;break;case"ZYX":this._x=d*u*h-l*g*x,this._y=l*g*h+d*u*x,this._z=l*u*x-d*g*h,this._w=l*u*h+d*g*x;break;case"YZX":this._x=d*u*h+l*g*x,this._y=l*g*h+d*u*x,this._z=l*u*x-d*g*h,this._w=l*u*h-d*g*x;break;case"XZY":this._x=d*u*h-l*g*x,this._y=l*g*h-d*u*x,this._z=l*u*x+d*g*h,this._w=l*u*h+d*g*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(u-c)*g,this._y=(s-l)*g,this._z=(a-r)*g}else if(i>o&&i>h){let g=2*Math.sqrt(1+i-o-h);this._w=(u-c)/g,this._x=.25*g,this._y=(r+a)/g,this._z=(s+l)/g}else if(o>h){let g=2*Math.sqrt(1+o-i-h);this._w=(s-l)/g,this._x=(r+a)/g,this._y=.25*g,this._z=(c+u)/g}else{let g=2*Math.sqrt(1+h-i-o);this._w=(a-r)/g,this._x=(s+l)/g,this._y=(c+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($n(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-i*l,this._z=s*u+a*l+i*c-r*o,this._w=a*u-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let g=1-t;return this._w=g*a+t*this._w,this._x=g*i+t*this._x,this._y=g*r+t*this._y,this._z=g*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=a*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),u=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+c*l+a*h-o*u,this.y=i+c*u+o*l-s*h,this.z=r+c*h+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Jl.copy(this).projectOnVector(e),this.sub(Jl)}reflect(e){return this.sub(Jl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos($n(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jl=new Q,xd=new Ar,di=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,yi):yi.fromBufferAttribute(s,a),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oo.copy(i.boundingBox)),oo.applyMatrix4(e.matrixWorld),this.union(oo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xa),lo.subVectors(this.max,xa),vs.subVectors(e.a,xa),xs.subVectors(e.b,xa),ys.subVectors(e.c,xa),mr.subVectors(xs,vs),gr.subVectors(ys,xs),Gr.subVectors(vs,ys);let t=[0,-mr.z,mr.y,0,-gr.z,gr.y,0,-Gr.z,Gr.y,mr.z,0,-mr.x,gr.z,0,-gr.x,Gr.z,0,-Gr.x,-mr.y,mr.x,0,-gr.y,gr.x,0,-Gr.y,Gr.x,0];return!Kl(t,vs,xs,ys,lo)||(t=[1,0,0,0,1,0,0,0,1],!Kl(t,vs,xs,ys,lo))?!1:(co.crossVectors(mr,gr),t=[co.x,co.y,co.z],Kl(t,vs,xs,ys,lo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},qi=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],yi=new Q,oo=new di,vs=new Q,xs=new Q,ys=new Q,mr=new Q,gr=new Q,Gr=new Q,xa=new Q,lo=new Q,co=new Q,Wr=new Q;function Kl(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Wr.fromArray(n,s);let o=r.x*Math.abs(Wr.x)+r.y*Math.abs(Wr.y)+r.z*Math.abs(Wr.z),c=e.dot(Wr),l=t.dot(Wr),u=i.dot(Wr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var y0=new di,ya=new Q,Ql=new Q,Bs=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):y0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ya.subVectors(e,this.center);let t=ya.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ya,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ya.copy(e.center).add(Ql)),this.expandByPoint(ya.copy(e.center).sub(Ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Xi=new Q,ec=new Q,uo=new Q,vr=new Q,tc=new Q,ho=new Q,nc=new Q,Ta=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xi.copy(this.origin).addScaledVector(this.direction,t),Xi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ec.copy(e).add(t).multiplyScalar(.5),uo.copy(t).sub(e).normalize(),vr.copy(this.origin).sub(ec);let s=e.distanceTo(t)*.5,a=-this.direction.dot(uo),o=vr.dot(this.direction),c=-vr.dot(uo),l=vr.lengthSq(),u=Math.abs(1-a*a),h,d,g,x;if(u>0)if(h=a*c-o,d=a*o-c,x=s*u,h>=0)if(d>=-x)if(d<=x){let v=1/u;h*=v,d*=v,g=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=s,h=Math.max(0,-(a*d+o)),g=-h*h+d*(d+2*c)+l;else d=-s,h=Math.max(0,-(a*d+o)),g=-h*h+d*(d+2*c)+l;else d<=-x?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-c),s),g=-h*h+d*(d+2*c)+l):d<=x?(h=0,d=Math.min(Math.max(-s,-c),s),g=d*(d+2*c)+l):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-c),s),g=-h*h+d*(d+2*c)+l);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),g=-h*h+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ec).addScaledVector(uo,d),g}intersectSphere(e,t){Xi.subVectors(e.center,this.origin);let i=Xi.dot(this.direction),r=Xi.dot(Xi)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Xi)!==null}intersectTriangle(e,t,i,r,s){tc.subVectors(t,e),ho.subVectors(i,e),nc.crossVectors(tc,ho);let a=this.direction.dot(nc),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;vr.subVectors(this.origin,e);let c=o*this.direction.dot(ho.crossVectors(vr,ho));if(c<0)return null;let l=o*this.direction.dot(tc.cross(vr));if(l<0||c+l>a)return null;let u=-o*vr.dot(nc);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class n{constructor(e,t,i,r,s,a,o,c,l,u,h,d,g,x,v,f){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,u,h,d,g,x,v,f)}set(e,t,i,r,s,a,o,c,l,u,h,d,g,x,v,f){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=g,p[7]=x,p[11]=v,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/_s.setFromMatrixColumn(e,0).length(),s=1/_s.setFromMatrixColumn(e,1).length(),a=1/_s.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=a*u,g=a*h,x=o*u,v=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=g+x*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=x+g*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,g=c*h,x=l*u,v=l*h;t[0]=d+v*o,t[4]=x*o-g,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=g*o-x,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,g=c*h,x=l*u,v=l*h;t[0]=d-v*o,t[4]=-a*h,t[8]=x+g*o,t[1]=g+x*o,t[5]=a*u,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,g=a*h,x=o*u,v=o*h;t[0]=c*u,t[4]=x*l-g,t[8]=d*l+v,t[1]=c*h,t[5]=v*l+d,t[9]=g*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,g=a*l,x=o*c,v=o*l;t[0]=c*u,t[4]=v-d*h,t[8]=x*h+g,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=g*h+x,t[10]=d-v*h}else if(e.order==="XZY"){let d=a*c,g=a*l,x=o*c,v=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+v,t[5]=a*u,t[9]=g*h-x,t[2]=x*h-g,t[6]=o*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_0,e,b0)}lookAt(e,t,i){let r=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),xr.crossVectors(i,ni),xr.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),xr.crossVectors(i,ni)),xr.normalize(),fo.crossVectors(ni,xr),r[0]=xr.x,r[4]=fo.x,r[8]=ni.x,r[1]=xr.y,r[5]=fo.y,r[9]=ni.y,r[2]=xr.z,r[6]=fo.z,r[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],d=i[9],g=i[13],x=i[2],v=i[6],f=i[10],p=i[14],w=i[3],M=i[7],E=i[11],D=i[15],I=r[0],P=r[4],N=r[8],B=r[12],b=r[1],S=r[5],q=r[9],z=r[13],j=r[2],L=r[6],F=r[10],Y=r[14],K=r[3],ye=r[7],fe=r[11],xe=r[15];return s[0]=a*I+o*b+c*j+l*K,s[4]=a*P+o*S+c*L+l*ye,s[8]=a*N+o*q+c*F+l*fe,s[12]=a*B+o*z+c*Y+l*xe,s[1]=u*I+h*b+d*j+g*K,s[5]=u*P+h*S+d*L+g*ye,s[9]=u*N+h*q+d*F+g*fe,s[13]=u*B+h*z+d*Y+g*xe,s[2]=x*I+v*b+f*j+p*K,s[6]=x*P+v*S+f*L+p*ye,s[10]=x*N+v*q+f*F+p*fe,s[14]=x*B+v*z+f*Y+p*xe,s[3]=w*I+M*b+E*j+D*K,s[7]=w*P+M*S+E*L+D*ye,s[11]=w*N+M*q+E*F+D*fe,s[15]=w*B+M*z+E*Y+D*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],g=e[14],x=e[3],v=e[7],f=e[11],p=e[15];return x*(+s*c*h-r*l*h-s*o*d+i*l*d+r*o*g-i*c*g)+v*(+t*c*g-t*l*d+s*a*d-r*a*g+r*l*u-s*c*u)+f*(+t*l*h-t*o*g-s*a*h+i*a*g+s*o*u-i*l*u)+p*(-r*o*u-t*c*h+t*o*d+r*a*h-i*a*d+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],g=e[11],x=e[12],v=e[13],f=e[14],p=e[15],w=h*f*l-v*d*l+v*c*g-o*f*g-h*c*p+o*d*p,M=x*d*l-u*f*l-x*c*g+a*f*g+u*c*p-a*d*p,E=u*v*l-x*h*l+x*o*g-a*v*g-u*o*p+a*h*p,D=x*h*c-u*v*c-x*o*d+a*v*d+u*o*f-a*h*f,I=t*w+i*M+r*E+s*D;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/I;return e[0]=w*P,e[1]=(v*d*s-h*f*s-v*r*g+i*f*g+h*r*p-i*d*p)*P,e[2]=(o*f*s-v*c*s+v*r*l-i*f*l-o*r*p+i*c*p)*P,e[3]=(h*c*s-o*d*s-h*r*l+i*d*l+o*r*g-i*c*g)*P,e[4]=M*P,e[5]=(u*f*s-x*d*s+x*r*g-t*f*g-u*r*p+t*d*p)*P,e[6]=(x*c*s-a*f*s-x*r*l+t*f*l+a*r*p-t*c*p)*P,e[7]=(a*d*s-u*c*s+u*r*l-t*d*l-a*r*g+t*c*g)*P,e[8]=E*P,e[9]=(x*h*s-u*v*s-x*i*g+t*v*g+u*i*p-t*h*p)*P,e[10]=(a*v*s-x*o*s+x*i*l-t*v*l-a*i*p+t*o*p)*P,e[11]=(u*o*s-a*h*s-u*i*l+t*h*l+a*i*g-t*o*g)*P,e[12]=D*P,e[13]=(u*v*r-x*h*r+x*i*d-t*v*d-u*i*f+t*h*f)*P,e[14]=(x*o*r-a*v*r-x*i*c+t*v*c+a*i*f-t*o*f)*P,e[15]=(a*h*r-u*o*r+u*i*c-t*h*c-a*i*d+t*o*d)*P,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+i,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,h=o+o,d=s*l,g=s*u,x=s*h,v=a*u,f=a*h,p=o*h,w=c*l,M=c*u,E=c*h,D=i.x,I=i.y,P=i.z;return r[0]=(1-(v+p))*D,r[1]=(g+E)*D,r[2]=(x-M)*D,r[3]=0,r[4]=(g-E)*I,r[5]=(1-(d+p))*I,r[6]=(f+w)*I,r[7]=0,r[8]=(x+M)*P,r[9]=(f-w)*P,r[10]=(1-(d+v))*P,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=_s.set(r[0],r[1],r[2]).length(),a=_s.set(r[4],r[5],r[6]).length(),o=_s.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],_i.copy(this);let l=1/s,u=1/a,h=1/o;return _i.elements[0]*=l,_i.elements[1]*=l,_i.elements[2]*=l,_i.elements[4]*=u,_i.elements[5]*=u,_i.elements[6]*=u,_i.elements[8]*=h,_i.elements[9]*=h,_i.elements[10]*=h,t.setFromRotationMatrix(_i),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=tr){let c=this.elements,l=2*s/(t-e),u=2*s/(i-r),h=(t+e)/(t-e),d=(i+r)/(i-r),g,x;if(o===tr)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Ho)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=tr){let c=this.elements,l=1/(t-e),u=1/(i-r),h=1/(a-s),d=(t+e)*l,g=(i+r)*u,x,v;if(o===tr)x=(a+s)*h,v=-2*h;else if(o===Ho)x=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-g,c[2]=0,c[6]=0,c[10]=v,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},_s=new Q,_i=new Jt,_0=new Q(0,0,0),b0=new Q(1,1,1),xr=new Q,fo=new Q,ni=new Q,yd=new Jt,_d=new Ar,Fi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],h=r[2],d=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin($n(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$n(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin($n(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-$n(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin($n(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-$n(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _d.setFromEuler(this),this.setFromQuaternion(_d,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var Ca=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},M0=0,bd=new Q,bs=new Ar,ji=new Jt,po=new Q,_a=new Q,w0=new Q,S0=new Ar,Md=new Q(1,0,0),wd=new Q(0,1,0),Sd=new Q(0,0,1),Ed={type:"added"},E0={type:"removed"},Ms={type:"childadded",child:null},ic={type:"childremoved",child:null},kn=class n extends Er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=Na(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Q,t=new Fi,i=new Ar,r=new Q(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Et}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,t){return bs.setFromAxisAngle(e,t),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(Md,e)}rotateY(e){return this.rotateOnAxis(wd,e)}rotateZ(e){return this.rotateOnAxis(Sd,e)}translateOnAxis(e,t){return bd.copy(e).applyQuaternion(this.quaternion),this.position.add(bd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Md,e)}translateY(e){return this.translateOnAxis(wd,e)}translateZ(e){return this.translateOnAxis(Sd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?po.copy(e):po.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(_a,po,this.up):ji.lookAt(po,_a,this.up),this.quaternion.setFromRotationMatrix(ji),r&&(ji.extractRotation(r.matrixWorld),bs.setFromRotationMatrix(ji),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ed),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(E0),ic.child=e,this.dispatchEvent(ic),ic.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ed),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,e,w0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,S0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),g=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),x.length>0&&(i.nodes=x)}return i.object=r,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};kn.DEFAULT_UP=new Q(0,1,0);kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bi=new Q,Yi=new Q,rc=new Q,$i=new Q,ws=new Q,Ss=new Q,Ad=new Q,sc=new Q,ac=new Q,oc=new Q,lc=new Yt,cc=new Yt,uc=new Yt,Ki=class n{constructor(e=new Q,t=new Q,i=new Q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),bi.subVectors(e,t),r.cross(bi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){bi.subVectors(r,t),Yi.subVectors(i,t),rc.subVectors(e,t);let a=bi.dot(bi),o=bi.dot(Yi),c=bi.dot(rc),l=Yi.dot(Yi),u=Yi.dot(rc),h=a*l-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,g=(l*c-o*u)*d,x=(a*u-o*c)*d;return s.set(1-g-x,x,g)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,$i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,$i.x),c.addScaledVector(a,$i.y),c.addScaledVector(o,$i.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return lc.setScalar(0),cc.setScalar(0),uc.setScalar(0),lc.fromBufferAttribute(e,t),cc.fromBufferAttribute(e,i),uc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(lc,s.x),a.addScaledVector(cc,s.y),a.addScaledVector(uc,s.z),a}static isFrontFacing(e,t,i,r){return bi.subVectors(i,t),Yi.subVectors(e,t),bi.cross(Yi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),bi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;ws.subVectors(r,i),Ss.subVectors(s,i),sc.subVectors(e,i);let c=ws.dot(sc),l=Ss.dot(sc);if(c<=0&&l<=0)return t.copy(i);ac.subVectors(e,r);let u=ws.dot(ac),h=Ss.dot(ac);if(u>=0&&h<=u)return t.copy(r);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(ws,a);oc.subVectors(e,s);let g=ws.dot(oc),x=Ss.dot(oc);if(x>=0&&g<=x)return t.copy(s);let v=g*l-c*x;if(v<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(i).addScaledVector(Ss,o);let f=u*x-g*h;if(f<=0&&h-u>=0&&g-x>=0)return Ad.subVectors(s,r),o=(h-u)/(h-u+(g-x)),t.copy(r).addScaledVector(Ad,o);let p=1/(f+v+d);return a=v*p,o=d*p,t.copy(i).addScaledVector(ws,a).addScaledVector(Ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yr={h:0,s:0,l:0},mo={h:0,s:0,l:0};function hc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Rt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ri){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Wt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Wt.workingColorSpace){if(e=h0(e,1),t=$n(t,0,1),i=$n(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=hc(a,s,e+1/3),this.g=hc(a,s,e),this.b=hc(a,s,e-1/3)}return Wt.toWorkingColorSpace(this,r),this}setStyle(e,t=ri){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ri){let i=Tf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}copyLinearToSRGB(e){return this.r=$l(e.r),this.g=$l(e.g),this.b=$l(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ri){return Wt.fromWorkingColorSpace(Nn.copy(this),e),Math.round($n(Nn.r*255,0,255))*65536+Math.round($n(Nn.g*255,0,255))*256+Math.round($n(Nn.b*255,0,255))}getHexString(e=ri){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.fromWorkingColorSpace(Nn.copy(this),t);let i=Nn.r,r=Nn.g,s=Nn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Wt.workingColorSpace){return Wt.fromWorkingColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=ri){Wt.fromWorkingColorSpace(Nn.copy(this),e);let t=Nn.r,i=Nn.g,r=Nn.b;return e!==ri?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(yr),this.setHSL(yr.h+e,yr.s+t,yr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(yr),e.getHSL(mo);let i=jl(yr.h,mo.h,t),r=jl(yr.s,mo.s,t),s=jl(yr.l,mo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new Rt;Rt.NAMES=Tf;var A0=0,Tr=class extends Er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Na(),this.name="",this.type="Material",this.blending=Ps,this.side=Sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sc,this.blendDst=Ec,this.blendEquation=Zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(i.blending=this.blending),this.side!==Sr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sc&&(i.blendSrc=this.blendSrc),this.blendDst!==Ec&&(i.blendDst=this.blendDst),this.blendEquation!==Zr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Us&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ai=class extends Tr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=df,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var fn=new Q,go=new Nt,Rn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=fd,this.updateRanges=[],this.gpuType=er,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)go.fromBufferAttribute(this,t),go.applyMatrix3(e),this.setXY(t,go.x,go.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ga(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Yn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ga(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ga(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ga(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ga(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Yn(t,this.array),i=Yn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Yn(t,this.array),i=Yn(i,this.array),r=Yn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Yn(t,this.array),i=Yn(i,this.array),r=Yn(r,this.array),s=Yn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fd&&(e.usage=this.usage),e}};var Xo=class extends Rn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var jo=class extends Rn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var pn=class extends Rn{constructor(e,t,i){super(new Float32Array(e),t,i)}},T0=0,ui=new Jt,dc=new kn,Es=new Q,ii=new di,ba=new di,wn=new Q,Bn=class n extends Er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Na(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Af(e)?jo:Xo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Et().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,i){return ui.makeTranslation(e,t,i),this.applyMatrix4(ui),this}scale(e,t,i){return ui.makeScale(e,t,i),this.applyMatrix4(ui),this}lookAt(e){return dc.lookAt(e),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new pn(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ii.setFromBufferAttribute(s),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){let i=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ba.setFromBufferAttribute(o),this.morphTargetsRelative?(wn.addVectors(ii.min,ba.min),ii.expandByPoint(wn),wn.addVectors(ii.max,ba.max),ii.expandByPoint(wn)):(ii.expandByPoint(ba.min),ii.expandByPoint(ba.max))}ii.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)wn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(wn));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)wn.fromBufferAttribute(o,l),c&&(Es.fromBufferAttribute(e,l),wn.add(Es)),r=Math.max(r,i.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Rn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let N=0;N<i.count;N++)o[N]=new Q,c[N]=new Q;let l=new Q,u=new Q,h=new Q,d=new Nt,g=new Nt,x=new Nt,v=new Q,f=new Q;function p(N,B,b){l.fromBufferAttribute(i,N),u.fromBufferAttribute(i,B),h.fromBufferAttribute(i,b),d.fromBufferAttribute(s,N),g.fromBufferAttribute(s,B),x.fromBufferAttribute(s,b),u.sub(l),h.sub(l),g.sub(d),x.sub(d);let S=1/(g.x*x.y-x.x*g.y);isFinite(S)&&(v.copy(u).multiplyScalar(x.y).addScaledVector(h,-g.y).multiplyScalar(S),f.copy(h).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(S),o[N].add(v),o[B].add(v),o[b].add(v),c[N].add(f),c[B].add(f),c[b].add(f))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let N=0,B=w.length;N<B;++N){let b=w[N],S=b.start,q=b.count;for(let z=S,j=S+q;z<j;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let M=new Q,E=new Q,D=new Q,I=new Q;function P(N){D.fromBufferAttribute(r,N),I.copy(D);let B=o[N];M.copy(B),M.sub(D.multiplyScalar(D.dot(B))).normalize(),E.crossVectors(I,B);let S=E.dot(c[N])<0?-1:1;a.setXYZW(N,M.x,M.y,M.z,S)}for(let N=0,B=w.length;N<B;++N){let b=w[N],S=b.start,q=b.count;for(let z=S,j=S+q;z<j;z+=3)P(e.getX(z+0)),P(e.getX(z+1)),P(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Rn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);let r=new Q,s=new Q,a=new Q,o=new Q,c=new Q,l=new Q,u=new Q,h=new Q;if(e)for(let d=0,g=e.count;d<g;d+=3){let x=e.getX(d+0),v=e.getX(d+1),f=e.getX(d+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,f),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,f),o.add(u),c.add(u),l.add(u),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let d=0,g=t.count;d<g;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),g=0,x=0;for(let v=0,f=c.length;v<f;v++){o.isInterleavedBufferAttribute?g=c[v]*o.data.stride+o.offset:g=c[v]*u;for(let p=0;p<u;p++)d[x++]=l[g++]}return new Rn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],g=e(d,i);c.push(g)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let g=l[h];u.push(g.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let d=0,g=h.length;d<g;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Td=new Jt,qr=new Ta,vo=new Bs,Cd=new Q,xo=new Q,yo=new Q,_o=new Q,fc=new Q,bo=new Q,Rd=new Q,Mo=new Q,qt=class extends kn{constructor(e=new Bn,t=new ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){bo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=o[c],h=s[c];u!==0&&(fc.fromBufferAttribute(h,e),a?bo.addScaledVector(fc,u):bo.addScaledVector(fc.sub(t),u))}t.add(bo)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vo.copy(i.boundingSphere),vo.applyMatrix4(s),qr.copy(e.ray).recast(e.near),!(vo.containsPoint(qr.origin)===!1&&(qr.intersectSphere(vo,Cd)===null||qr.origin.distanceToSquared(Cd)>(e.far-e.near)**2))&&(Td.copy(s).invert(),qr.copy(e.ray).applyMatrix4(Td),!(i.boundingBox!==null&&qr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,qr)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,g=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let f=d[x],p=a[f.materialIndex],w=Math.max(f.start,g.start),M=Math.min(o.count,Math.min(f.start+f.count,g.start+g.count));for(let E=w,D=M;E<D;E+=3){let I=o.getX(E),P=o.getX(E+1),N=o.getX(E+2);r=wo(this,p,e,i,l,u,h,I,P,N),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=f.materialIndex,t.push(r))}}else{let x=Math.max(0,g.start),v=Math.min(o.count,g.start+g.count);for(let f=x,p=v;f<p;f+=3){let w=o.getX(f),M=o.getX(f+1),E=o.getX(f+2);r=wo(this,a,e,i,l,u,h,w,M,E),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let f=d[x],p=a[f.materialIndex],w=Math.max(f.start,g.start),M=Math.min(c.count,Math.min(f.start+f.count,g.start+g.count));for(let E=w,D=M;E<D;E+=3){let I=E,P=E+1,N=E+2;r=wo(this,p,e,i,l,u,h,I,P,N),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=f.materialIndex,t.push(r))}}else{let x=Math.max(0,g.start),v=Math.min(c.count,g.start+g.count);for(let f=x,p=v;f<p;f+=3){let w=f,M=f+1,E=f+2;r=wo(this,a,e,i,l,u,h,w,M,E),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}}};function C0(n,e,t,i,r,s,a,o){let c;if(e.side===On?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===Sr,o),c===null)return null;Mo.copy(o),Mo.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Mo);return l<t.near||l>t.far?null:{distance:l,point:Mo.clone(),object:n}}function wo(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,xo),n.getVertexPosition(c,yo),n.getVertexPosition(l,_o);let u=C0(n,e,t,i,xo,yo,_o,Rd);if(u){let h=new Q;Ki.getBarycoord(Rd,xo,yo,_o,h),r&&(u.uv=Ki.getInterpolatedAttribute(r,o,c,l,h,new Nt)),s&&(u.uv1=Ki.getInterpolatedAttribute(s,o,c,l,h,new Nt)),a&&(u.normal=Ki.getInterpolatedAttribute(a,o,c,l,h,new Q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new Q,materialIndex:0};Ki.getNormal(xo,yo,_o,d.normal),u.face=d,u.barycoord=h}return u}var es=class n extends Bn{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,g=0;x("z","y","x",-1,-1,i,t,e,a,s,0),x("z","y","x",1,-1,i,t,-e,a,s,1),x("x","z","y",1,1,e,i,t,r,a,2),x("x","z","y",1,-1,e,i,-t,r,a,3),x("x","y","z",1,-1,e,t,i,r,s,4),x("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new pn(l,3)),this.setAttribute("normal",new pn(u,3)),this.setAttribute("uv",new pn(h,2));function x(v,f,p,w,M,E,D,I,P,N,B){let b=E/P,S=D/N,q=E/2,z=D/2,j=I/2,L=P+1,F=N+1,Y=0,K=0,ye=new Q;for(let fe=0;fe<F;fe++){let xe=fe*S-z;for(let J=0;J<L;J++){let Z=J*b-q;ye[v]=Z*w,ye[f]=xe*M,ye[p]=j,l.push(ye.x,ye.y,ye.z),ye[v]=0,ye[f]=0,ye[p]=I>0?1:-1,u.push(ye.x,ye.y,ye.z),h.push(J/P),h.push(1-fe/N),Y+=1}}for(let fe=0;fe<N;fe++)for(let xe=0;xe<P;xe++){let J=d+xe+L*fe,Z=d+xe+L*(fe+1),G=d+(xe+1)+L*(fe+1),$=d+(xe+1)+L*fe;c.push(J,Z,$),c.push(Z,G,$),K+=6}o.addGroup(g,K,B),g+=K,d+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function zs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Gn(n){let e={};for(let t=0;t<n.length;t++){let i=zs(n[t]);for(let r in i)e[r]=i[r]}return e}function R0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Cf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Wt.workingColorSpace}var P0={clone:zs,merge:Gn},I0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oi=class extends Tr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I0,this.fragmentShader=L0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zs(e.uniforms),this.uniformsGroups=R0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Yo=class extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=tr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_r=new Q,Pd=new Nt,Id=new Nt,Zn=class extends Yo{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=uu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uu*2*Math.atan(Math.tan(Xl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_r.x,_r.y).multiplyScalar(-e/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_r.x,_r.y).multiplyScalar(-e/_r.z)}getViewSize(e,t){return this.getViewBounds(e,Pd,Id),t.subVectors(Id,Pd)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xl*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},As=-90,Ts=1,pu=class extends kn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Zn(As,Ts,e,t);r.layers=this.layers,this.add(r);let s=new Zn(As,Ts,e,t);s.layers=this.layers,this.add(s);let a=new Zn(As,Ts,e,t);a.layers=this.layers,this.add(a);let o=new Zn(As,Ts,e,t);o.layers=this.layers,this.add(o);let c=new Zn(As,Ts,e,t);c.layers=this.layers,this.add(c);let l=new Zn(As,Ts,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===tr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ho)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,d,g),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},$o=class extends si{constructor(e,t,i,r,s,a,o,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Ns,super(e,t,i,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mu=class extends ir{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new $o(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new es(5,5,5),s=new Oi({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:On,blending:Mr});s.uniforms.tEquirect.value=t;let a=new qt(r,s),o=t.minFilter;return t.minFilter===Kr&&(t.minFilter=Mi),new pu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},pc=new Q,D0=new Q,U0=new Et,Ji=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=pc.subVectors(i,t).cross(D0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(pc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||U0.getNormalMatrix(e),r=this.coplanarPoint(pc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xr=new Bs,So=new Q,Ra=class{constructor(e=new Ji,t=new Ji,i=new Ji,r=new Ji,s=new Ji,a=new Ji){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=tr){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],c=r[3],l=r[4],u=r[5],h=r[6],d=r[7],g=r[8],x=r[9],v=r[10],f=r[11],p=r[12],w=r[13],M=r[14],E=r[15];if(i[0].setComponents(c-s,d-l,f-g,E-p).normalize(),i[1].setComponents(c+s,d+l,f+g,E+p).normalize(),i[2].setComponents(c+a,d+u,f+x,E+w).normalize(),i[3].setComponents(c-a,d-u,f-x,E-w).normalize(),i[4].setComponents(c-o,d-h,f-v,E-M).normalize(),t===tr)i[5].setComponents(c+o,d+h,f+v,E+M).normalize();else if(t===Ho)i[5].setComponents(o,h,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xr)}intersectsSprite(e){return Xr.center.set(0,0,0),Xr.radius=.7071067811865476,Xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(So.x=r.normal.x>0?e.max.x:e.min.x,So.y=r.normal.y>0?e.max.y:e.min.y,So.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(So)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Rf(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function N0(n){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,h=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),o.onUploadCallback();let g;if(l instanceof Float32Array)g=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=n.SHORT;else if(l instanceof Uint32Array)g=n.UNSIGNED_INT;else if(l instanceof Int32Array)g=n.INT;else if(l instanceof Int8Array)g=n.BYTE;else if(l instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,u);else{h.sort((g,x)=>g.start-x.start);let d=0;for(let g=1;g<h.length;g++){let x=h[d],v=h[g];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++d,h[d]=v)}h.length=d+1;for(let g=0,x=h.length;g<x;g++){let v=h[g];n.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var Vs=class n extends Bn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,u=c+1,h=e/o,d=t/c,g=[],x=[],v=[],f=[];for(let p=0;p<u;p++){let w=p*d-a;for(let M=0;M<l;M++){let E=M*h-s;x.push(E,-w,0),v.push(0,0,1),f.push(M/o),f.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<o;w++){let M=w+l*p,E=w+l*(p+1),D=w+1+l*(p+1),I=w+1+l*p;g.push(M,E,I),g.push(E,D,I)}this.setIndex(g),this.setAttribute("position",new pn(x,3)),this.setAttribute("normal",new pn(v,3)),this.setAttribute("uv",new pn(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},F0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O0=`#ifdef USE_ALPHAHASH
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
#endif`,k0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,B0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,V0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H0=`#ifdef USE_AOMAP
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
#endif`,G0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,W0=`#ifdef USE_BATCHING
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
#endif`,q0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$0=`#ifdef USE_IRIDESCENCE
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
#endif`,Z0=`#ifdef USE_BUMPMAP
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,iv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sv=`#define PI 3.141592653589793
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
} // validated`,av=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ov=`vec3 transformedNormal = objectNormal;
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
#endif`,lv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dv="gl_FragColor = linearToOutputTexel( gl_FragColor );",fv=`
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
}`,pv=`#ifdef USE_ENVMAP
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
#endif`,mv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gv=`#ifdef USE_ENVMAP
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
#endif`,vv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xv=`#ifdef USE_ENVMAP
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
#endif`,yv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_v=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wv=`#ifdef USE_GRADIENTMAP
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
}`,Sv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ev=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tv=`uniform bool receiveShadow;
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
#endif`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Rv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Iv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dv=`PhysicalMaterial material;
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
#endif`,Uv=`struct PhysicalMaterial {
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
}`,Nv=`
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
#endif`,Fv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ov=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qv=`#if defined( USE_POINTS_UV )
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
#endif`,Xv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$v=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jv=`#ifdef USE_MORPHTARGETS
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
#endif`,Kv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ex=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ix=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rx=`#ifdef USE_NORMALMAP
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
#endif`,sx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ax=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ox=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ux=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,px=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_x=`float getShadowMask() {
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
}`,bx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,wx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sx=`#ifdef USE_SKINNING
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
#endif`,Ex=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rx=`#ifdef USE_TRANSMISSION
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
#endif`,Px=`#ifdef USE_TRANSMISSION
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fx=`uniform sampler2D t2D;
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vx=`#include <common>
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
}`,Hx=`#if DEPTH_PACKING == 3200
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
}`,Gx=`#define DISTANCE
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
}`,Wx=`#define DISTANCE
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
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`uniform float scale;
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
}`,Yx=`uniform vec3 diffuse;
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
}`,$x=`#include <common>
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Jx=`#define LAMBERT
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
}`,Kx=`#define LAMBERT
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
}`,Qx=`#define MATCAP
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
}`,ey=`#define MATCAP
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
}`,ty=`#define NORMAL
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
}`,ny=`#define NORMAL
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
}`,iy=`#define PHONG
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
}`,ry=`#define PHONG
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
}`,sy=`#define STANDARD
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
}`,ay=`#define STANDARD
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
}`,ly=`#define TOON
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
}`,cy=`uniform float size;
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
}`,uy=`uniform vec3 diffuse;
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
}`,hy=`#include <common>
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
}`,dy=`uniform vec3 color;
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
}`,fy=`uniform float rotation;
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
}`,py=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:F0,alphahash_pars_fragment:O0,alphamap_fragment:k0,alphamap_pars_fragment:B0,alphatest_fragment:z0,alphatest_pars_fragment:V0,aomap_fragment:H0,aomap_pars_fragment:G0,batching_pars_vertex:W0,batching_vertex:q0,begin_vertex:X0,beginnormal_vertex:j0,bsdfs:Y0,iridescence_fragment:$0,bumpmap_pars_fragment:Z0,clipping_planes_fragment:J0,clipping_planes_pars_fragment:K0,clipping_planes_pars_vertex:Q0,clipping_planes_vertex:ev,color_fragment:tv,color_pars_fragment:nv,color_pars_vertex:iv,color_vertex:rv,common:sv,cube_uv_reflection_fragment:av,defaultnormal_vertex:ov,displacementmap_pars_vertex:lv,displacementmap_vertex:cv,emissivemap_fragment:uv,emissivemap_pars_fragment:hv,colorspace_fragment:dv,colorspace_pars_fragment:fv,envmap_fragment:pv,envmap_common_pars_fragment:mv,envmap_pars_fragment:gv,envmap_pars_vertex:vv,envmap_physical_pars_fragment:Cv,envmap_vertex:xv,fog_vertex:yv,fog_pars_vertex:_v,fog_fragment:bv,fog_pars_fragment:Mv,gradientmap_pars_fragment:wv,lightmap_pars_fragment:Sv,lights_lambert_fragment:Ev,lights_lambert_pars_fragment:Av,lights_pars_begin:Tv,lights_toon_fragment:Rv,lights_toon_pars_fragment:Pv,lights_phong_fragment:Iv,lights_phong_pars_fragment:Lv,lights_physical_fragment:Dv,lights_physical_pars_fragment:Uv,lights_fragment_begin:Nv,lights_fragment_maps:Fv,lights_fragment_end:Ov,logdepthbuf_fragment:kv,logdepthbuf_pars_fragment:Bv,logdepthbuf_pars_vertex:zv,logdepthbuf_vertex:Vv,map_fragment:Hv,map_pars_fragment:Gv,map_particle_fragment:Wv,map_particle_pars_fragment:qv,metalnessmap_fragment:Xv,metalnessmap_pars_fragment:jv,morphinstance_vertex:Yv,morphcolor_vertex:$v,morphnormal_vertex:Zv,morphtarget_pars_vertex:Jv,morphtarget_vertex:Kv,normal_fragment_begin:Qv,normal_fragment_maps:ex,normal_pars_fragment:tx,normal_pars_vertex:nx,normal_vertex:ix,normalmap_pars_fragment:rx,clearcoat_normal_fragment_begin:sx,clearcoat_normal_fragment_maps:ax,clearcoat_pars_fragment:ox,iridescence_pars_fragment:lx,opaque_fragment:cx,packing:ux,premultiplied_alpha_fragment:hx,project_vertex:dx,dithering_fragment:fx,dithering_pars_fragment:px,roughnessmap_fragment:mx,roughnessmap_pars_fragment:gx,shadowmap_pars_fragment:vx,shadowmap_pars_vertex:xx,shadowmap_vertex:yx,shadowmask_pars_fragment:_x,skinbase_vertex:bx,skinning_pars_vertex:Mx,skinning_vertex:wx,skinnormal_vertex:Sx,specularmap_fragment:Ex,specularmap_pars_fragment:Ax,tonemapping_fragment:Tx,tonemapping_pars_fragment:Cx,transmission_fragment:Rx,transmission_pars_fragment:Px,uv_pars_fragment:Ix,uv_pars_vertex:Lx,uv_vertex:Dx,worldpos_vertex:Ux,background_vert:Nx,background_frag:Fx,backgroundCube_vert:Ox,backgroundCube_frag:kx,cube_vert:Bx,cube_frag:zx,depth_vert:Vx,depth_frag:Hx,distanceRGBA_vert:Gx,distanceRGBA_frag:Wx,equirect_vert:qx,equirect_frag:Xx,linedashed_vert:jx,linedashed_frag:Yx,meshbasic_vert:$x,meshbasic_frag:Zx,meshlambert_vert:Jx,meshlambert_frag:Kx,meshmatcap_vert:Qx,meshmatcap_frag:ey,meshnormal_vert:ty,meshnormal_frag:ny,meshphong_vert:iy,meshphong_frag:ry,meshphysical_vert:sy,meshphysical_frag:ay,meshtoon_vert:oy,meshtoon_frag:ly,points_vert:cy,points_frag:uy,shadow_vert:hy,shadow_frag:dy,sprite_vert:fy,sprite_frag:py},We={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},envMapRotation:{value:new Et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},Ui={basic:{uniforms:Gn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:Gn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Rt(0)}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:Gn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:Gn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:Gn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new Rt(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:Gn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:Gn([We.points,We.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:Gn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:Gn([We.common,We.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:Gn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:Gn([We.sprite,We.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Et}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distanceRGBA:{uniforms:Gn([We.common,We.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distanceRGBA_vert,fragmentShader:St.distanceRGBA_frag},shadow:{uniforms:Gn([We.lights,We.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Ui.physical={uniforms:Gn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var Eo={r:0,b:0,g:0},jr=new Fi,my=new Jt;function gy(n,e,t,i,r,s,a){let o=new Rt(0),c=s===!0?0:1,l,u,h=null,d=0,g=null;function x(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?t:e).get(M)),M}function v(w){let M=!1,E=x(w);E===null?p(o,c):E&&E.isColor&&(p(E,1),M=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function f(w,M){let E=x(M);E&&(E.isCubeTexture||E.mapping===al)?(u===void 0&&(u=new qt(new es(1,1,1),new Oi({name:"BackgroundCubeMaterial",uniforms:zs(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),jr.copy(M.backgroundRotation),jr.x*=-1,jr.y*=-1,jr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(jr.y*=-1,jr.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(my.makeRotationFromEuler(jr)),u.material.toneMapped=Wt.getTransfer(E.colorSpace)!==Qt,(h!==E||d!==E.version||g!==n.toneMapping)&&(u.material.needsUpdate=!0,h=E,d=E.version,g=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new qt(new Vs(2,2),new Oi({name:"BackgroundMaterial",uniforms:zs(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Sr,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(E.colorSpace)!==Qt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||d!==E.version||g!==n.toneMapping)&&(l.material.needsUpdate=!0,h=E,d=E.version,g=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,M){w.getRGB(Eo,Cf(n)),i.buffers.color.setClear(Eo.r,Eo.g,Eo.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(w,M=1){o.set(w),c=M,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,p(o,c)},render:v,addToRenderList:f}}function vy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,a=!1;function o(b,S,q,z,j){let L=!1,F=h(z,q,S);s!==F&&(s=F,l(s.object)),L=g(b,z,q,j),L&&x(b,z,q,j),j!==null&&e.update(j,n.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,E(b,S,q,z),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function h(b,S,q){let z=q.wireframe===!0,j=i[b.id];j===void 0&&(j={},i[b.id]=j);let L=j[S.id];L===void 0&&(L={},j[S.id]=L);let F=L[z];return F===void 0&&(F=d(c()),L[z]=F),F}function d(b){let S=[],q=[],z=[];for(let j=0;j<t;j++)S[j]=0,q[j]=0,z[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:q,attributeDivisors:z,object:b,attributes:{},index:null}}function g(b,S,q,z){let j=s.attributes,L=S.attributes,F=0,Y=q.getAttributes();for(let K in Y)if(Y[K].location>=0){let fe=j[K],xe=L[K];if(xe===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(xe=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(xe=b.instanceColor)),fe===void 0||fe.attribute!==xe||xe&&fe.data!==xe.data)return!0;F++}return s.attributesNum!==F||s.index!==z}function x(b,S,q,z){let j={},L=S.attributes,F=0,Y=q.getAttributes();for(let K in Y)if(Y[K].location>=0){let fe=L[K];fe===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(fe=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(fe=b.instanceColor));let xe={};xe.attribute=fe,fe&&fe.data&&(xe.data=fe.data),j[K]=xe,F++}s.attributes=j,s.attributesNum=F,s.index=z}function v(){let b=s.newAttributes;for(let S=0,q=b.length;S<q;S++)b[S]=0}function f(b){p(b,0)}function p(b,S){let q=s.newAttributes,z=s.enabledAttributes,j=s.attributeDivisors;q[b]=1,z[b]===0&&(n.enableVertexAttribArray(b),z[b]=1),j[b]!==S&&(n.vertexAttribDivisor(b,S),j[b]=S)}function w(){let b=s.newAttributes,S=s.enabledAttributes;for(let q=0,z=S.length;q<z;q++)S[q]!==b[q]&&(n.disableVertexAttribArray(q),S[q]=0)}function M(b,S,q,z,j,L,F){F===!0?n.vertexAttribIPointer(b,S,q,j,L):n.vertexAttribPointer(b,S,q,z,j,L)}function E(b,S,q,z){v();let j=z.attributes,L=q.getAttributes(),F=S.defaultAttributeValues;for(let Y in L){let K=L[Y];if(K.location>=0){let ye=j[Y];if(ye===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(ye=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(ye=b.instanceColor)),ye!==void 0){let fe=ye.normalized,xe=ye.itemSize,J=e.get(ye);if(J===void 0)continue;let Z=J.buffer,G=J.type,$=J.bytesPerElement,ae=G===n.INT||G===n.UNSIGNED_INT||ye.gpuType===Hu;if(ye.isInterleavedBufferAttribute){let ue=ye.data,Ee=ue.stride,Te=ye.offset;if(ue.isInstancedInterleavedBuffer){for(let Pe=0;Pe<K.locationSize;Pe++)p(K.location+Pe,ue.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Pe=0;Pe<K.locationSize;Pe++)f(K.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Pe=0;Pe<K.locationSize;Pe++)M(K.location+Pe,xe/K.locationSize,G,fe,Ee*$,(Te+xe/K.locationSize*Pe)*$,ae)}else{if(ye.isInstancedBufferAttribute){for(let ue=0;ue<K.locationSize;ue++)p(K.location+ue,ye.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let ue=0;ue<K.locationSize;ue++)f(K.location+ue);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ue=0;ue<K.locationSize;ue++)M(K.location+ue,xe/K.locationSize,G,fe,xe*$,xe/K.locationSize*ue*$,ae)}}else if(F!==void 0){let fe=F[Y];if(fe!==void 0)switch(fe.length){case 2:n.vertexAttrib2fv(K.location,fe);break;case 3:n.vertexAttrib3fv(K.location,fe);break;case 4:n.vertexAttrib4fv(K.location,fe);break;default:n.vertexAttrib1fv(K.location,fe)}}}}w()}function D(){N();for(let b in i){let S=i[b];for(let q in S){let z=S[q];for(let j in z)u(z[j].object),delete z[j];delete S[q]}delete i[b]}}function I(b){if(i[b.id]===void 0)return;let S=i[b.id];for(let q in S){let z=S[q];for(let j in z)u(z[j].object),delete z[j];delete S[q]}delete i[b.id]}function P(b){for(let S in i){let q=i[S];if(q[b.id]===void 0)continue;let z=q[b.id];for(let j in z)u(z[j].object),delete z[j];delete q[b.id]}}function N(){B(),a=!0,s!==r&&(s=r,l(s.object))}function B(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:N,resetDefaultState:B,dispose:D,releaseStatesOfGeometry:I,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:f,disableUnusedAttributes:w}}function xy(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function a(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function o(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x];t.update(g,i,1)}function c(l,u,h,d){if(h===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<l.length;x++)a(l[x],u[x],d[x]);else{g.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,h);let x=0;for(let v=0;v<h;v++)x+=u[v];for(let v=0;v<d.length;v++)t.update(x,i,d[v])}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function yy(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(P){return!(P!==wi&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let N=P===Ua&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==nr&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==er&&!N)}function c(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(d===!0){let P=e.get("EXT_clip_control");P.clipControlEXT(P.LOWER_LEFT_EXT,P.ZERO_TO_ONE_EXT)}let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=x>0,I=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:g,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:E,vertexTextures:D,maxSamples:I}}function _y(n){let e=this,t=null,i=0,r=!1,s=!1,a=new Ji,o=new Et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let g=h.length!==0||d||i!==0||r;return r=d,i=h.length,g},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,g){let x=h.clippingPlanes,v=h.clipIntersection,f=h.clipShadows,p=n.get(h);if(!r||x===null||x.length===0||s&&!f)s?u(null):l();else{let w=s?0:i,M=w*4,E=p.clippingState||null;c.value=E,E=u(x,d,M,g);for(let D=0;D!==M;++D)E[D]=t[D];p.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,g,x){let v=h!==null?h.length:0,f=null;if(v!==0){if(f=c.value,x!==!0||f===null){let p=g+v*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(f===null||f.length<p)&&(f=new Float32Array(p));for(let M=0,E=g;M!==v;++M,E+=4)a.copy(h[M]).applyMatrix4(w,o),a.normal.toArray(f,E),f[E+3]=a.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,f}}function by(n){let e=new WeakMap;function t(a,o){return o===Dc?a.mapping=Ns:o===Uc&&(a.mapping=Fs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Dc||o===Uc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new mu(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Hs=class extends Yo{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rs=4,Ld=[.125,.215,.35,.446,.526,.582],Jr=20,mc=new Hs,Dd=new Rt,gc=null,vc=0,xc=0,yc=!1,$r=(1+Math.sqrt(5))/2,Cs=1/$r,Ud=[new Q(-$r,Cs,0),new Q($r,Cs,0),new Q(-Cs,0,$r),new Q(Cs,0,$r),new Q(0,$r,-Cs),new Q(0,$r,Cs),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],Gs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){gc=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Od(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gc,vc,xc),this._renderer.xr.enabled=yc,e.scissorTest=!1,Ao(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ns||e.mapping===Fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gc=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),xc=this._renderer.getActiveMipmapLevel(),yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mi,minFilter:Mi,generateMipmaps:!1,type:Ua,format:wi,colorSpace:Cr,depthBuffer:!1},r=Nd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nd(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=My(s)),this._blurMaterial=wy(s,e,t)}return r}_compileMaterial(e){let t=new qt(this._lodPlanes[0],e);this._renderer.compile(t,mc)}_sceneToCubeUV(e,t,i,r){let o=new Zn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Dd),u.toneMapping=wr,u.autoClear=!1;let g=new ai({name:"PMREM.Background",side:On,depthWrite:!1,depthTest:!1}),x=new qt(new es,g),v=!1,f=e.background;f?f.isColor&&(g.color.copy(f),e.background=null,v=!0):(g.color.copy(Dd),v=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):w===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let M=this._cubeSize;Ao(r,w*M,p>2?M:0,M,M),u.setRenderTarget(r),v&&u.render(x,o),u.render(e,o)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=f}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ns||e.mapping===Fs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Od()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fd());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new qt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;Ao(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,mc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Ud[(r-s-1)%Ud.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new qt(this._lodPlanes[r],l),d=l.uniforms,g=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*Jr-1),v=s/x,f=isFinite(s)?1+Math.floor(u*v):Jr;f>Jr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Jr}`);let p=[],w=0;for(let P=0;P<Jr;++P){let N=P/v,B=Math.exp(-N*N/2);p.push(B),P===0?w+=B:P<f&&(w+=2*B)}for(let P=0;P<p.length;P++)p[P]=p[P]/w;d.envMap.value=e.texture,d.samples.value=f,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=x,d.mipInt.value=M-i;let E=this._sizeLods[r],D=3*E*(r>M-Rs?r-M+Rs:0),I=4*(this._cubeSize-E);Ao(t,D,I,3*E,2*E),c.setRenderTarget(t),c.render(h,mc)}};function My(n){let e=[],t=[],i=[],r=n,s=n-Rs+1+Ld.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>n-Rs?c=Ld[a-n+Rs-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],g=6,x=6,v=3,f=2,p=1,w=new Float32Array(v*x*g),M=new Float32Array(f*x*g),E=new Float32Array(p*x*g);for(let I=0;I<g;I++){let P=I%3*2/3-1,N=I>2?0:-1,B=[P,N,0,P+2/3,N,0,P+2/3,N+1,0,P,N,0,P+2/3,N+1,0,P,N+1,0];w.set(B,v*x*I),M.set(d,f*x*I);let b=[I,I,I,I,I,I];E.set(b,p*x*I)}let D=new Bn;D.setAttribute("position",new Rn(w,v)),D.setAttribute("uv",new Rn(M,f)),D.setAttribute("faceIndex",new Rn(E,p)),e.push(D),r>Rs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Nd(n,e,t){let i=new ir(n,e,t);return i.texture.mapping=al,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ao(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function wy(n,e,t){let i=new Float32Array(Jr),r=new Q(0,1,0);return new Oi({name:"SphericalGaussianBlur",defines:{n:Jr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:$u(),fragmentShader:`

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
		`,blending:Mr,depthTest:!1,depthWrite:!1})}function Fd(){return new Oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$u(),fragmentShader:`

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
		`,blending:Mr,depthTest:!1,depthWrite:!1})}function Od(){return new Oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$u(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mr,depthTest:!1,depthWrite:!1})}function $u(){return`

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
	`}function Sy(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===Dc||c===Uc,u=c===Ns||c===Fs;if(l||u){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Gs(n)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let g=o.image;return l&&g&&g.height>0||u&&g&&r(g)?(t===null&&(t=new Gs(n)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Ey(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Oo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Ay(n,e,t,i){let r={},s=new WeakMap;function a(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);for(let x in d.morphAttributes){let v=d.morphAttributes[x];for(let f=0,p=v.length;f<p;f++)e.remove(v[f])}d.removeEventListener("dispose",a),delete r[d.id];let g=s.get(d);g&&(e.remove(g),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let x in d)e.update(d[x],n.ARRAY_BUFFER);let g=h.morphAttributes;for(let x in g){let v=g[x];for(let f=0,p=v.length;f<p;f++)e.update(v[f],n.ARRAY_BUFFER)}}function l(h){let d=[],g=h.index,x=h.attributes.position,v=0;if(g!==null){let w=g.array;v=g.version;for(let M=0,E=w.length;M<E;M+=3){let D=w[M+0],I=w[M+1],P=w[M+2];d.push(D,I,I,P,P,D)}}else if(x!==void 0){let w=x.array;v=x.version;for(let M=0,E=w.length/3-1;M<E;M+=3){let D=M+0,I=M+1,P=M+2;d.push(D,I,I,P,P,D)}}else return;let f=new(Af(d)?jo:Xo)(d,1);f.version=v;let p=s.get(h);p&&e.remove(p),s.set(h,f)}function u(h){let d=s.get(h);if(d){let g=h.index;g!==null&&d.version<g.version&&l(h)}else l(h);return s.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function Ty(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,g){n.drawElements(i,g,s,d*a),t.update(g,i,1)}function l(d,g,x){x!==0&&(n.drawElementsInstanced(i,g,s,d*a,x),t.update(g,i,x))}function u(d,g,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,s,d,0,x);let f=0;for(let p=0;p<x;p++)f+=g[p];t.update(f,i,1)}function h(d,g,x,v){if(x===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<d.length;p++)l(d[p]/a,g[p],v[p]);else{f.multiDrawElementsInstancedWEBGL(i,g,0,s,d,0,v,0,x);let p=0;for(let w=0;w<x;w++)p+=g[w];for(let w=0;w<v.length;w++)t.update(p,i,v[w])}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Cy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Ry(n,e,t){let i=new WeakMap,r=new Yt;function s(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let B=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",B)};d!==void 0&&d.texture.dispose();let g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],M=0;g===!0&&(M=1),x===!0&&(M=2),v===!0&&(M=3);let E=o.attributes.position.count*M,D=1;E>e.maxTextureSize&&(D=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let I=new Float32Array(E*D*4*h),P=new qo(I,E,D,h);P.type=er,P.needsUpdate=!0;let N=M*4;for(let b=0;b<h;b++){let S=f[b],q=p[b],z=w[b],j=E*D*4*b;for(let L=0;L<S.count;L++){let F=L*N;g===!0&&(r.fromBufferAttribute(S,L),I[j+F+0]=r.x,I[j+F+1]=r.y,I[j+F+2]=r.z,I[j+F+3]=0),x===!0&&(r.fromBufferAttribute(q,L),I[j+F+4]=r.x,I[j+F+5]=r.y,I[j+F+6]=r.z,I[j+F+7]=0),v===!0&&(r.fromBufferAttribute(z,L),I[j+F+8]=r.x,I[j+F+9]=r.y,I[j+F+10]=r.z,I[j+F+11]=z.itemSize===4?r.w:1)}}d={count:h,texture:P,size:new Nt(E,D)},i.set(o,d),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let v=0;v<l.length;v++)g+=l[v];let x=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Py(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return h}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var Zo=class extends si{constructor(e,t,i,r,s,a,o,c,l,u=Is){if(u!==Is&&u!==ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Is&&(i=Qr),i===void 0&&u===ks&&(i=Os),super(null,r,s,a,o,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:hi,this.minFilter=c!==void 0?c:hi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Pf=new si,kd=new Zo(1,1),If=new qo,Lf=new fu,Df=new $o,Bd=[],zd=[],Vd=new Float32Array(16),Hd=new Float32Array(9),Gd=new Float32Array(4);function js(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Bd[r];if(s===void 0&&(s=new Float32Array(r),Bd[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function _n(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function bn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ll(n,e){let t=zd[e];t===void 0&&(t=new Int32Array(e),zd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Iy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2fv(this.addr,e),bn(t,e)}}function Dy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;n.uniform3fv(this.addr,e),bn(t,e)}}function Uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4fv(this.addr,e),bn(t,e)}}function Ny(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(_n(t,i))return;Gd.set(i),n.uniformMatrix2fv(this.addr,!1,Gd),bn(t,i)}}function Fy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(_n(t,i))return;Hd.set(i),n.uniformMatrix3fv(this.addr,!1,Hd),bn(t,i)}}function Oy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(_n(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(_n(t,i))return;Vd.set(i),n.uniformMatrix4fv(this.addr,!1,Vd),bn(t,i)}}function ky(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function By(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2iv(this.addr,e),bn(t,e)}}function zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;n.uniform3iv(this.addr,e),bn(t,e)}}function Vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4iv(this.addr,e),bn(t,e)}}function Hy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;n.uniform2uiv(this.addr,e),bn(t,e)}}function Wy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;n.uniform3uiv(this.addr,e),bn(t,e)}}function qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;n.uniform4uiv(this.addr,e),bn(t,e)}}function Xy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(kd.compareFunction=Ef,s=kd):s=Pf,t.setTexture2D(e||s,r)}function jy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Lf,r)}function Yy(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Df,r)}function $y(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||If,r)}function Zy(n){switch(n){case 5126:return Iy;case 35664:return Ly;case 35665:return Dy;case 35666:return Uy;case 35674:return Ny;case 35675:return Fy;case 35676:return Oy;case 5124:case 35670:return ky;case 35667:case 35671:return By;case 35668:case 35672:return zy;case 35669:case 35673:return Vy;case 5125:return Hy;case 36294:return Gy;case 36295:return Wy;case 36296:return qy;case 35678:case 36198:case 36298:case 36306:case 35682:return Xy;case 35679:case 36299:case 36307:return jy;case 35680:case 36300:case 36308:case 36293:return Yy;case 36289:case 36303:case 36311:case 36292:return $y}}function Jy(n,e){n.uniform1fv(this.addr,e)}function Ky(n,e){let t=js(e,this.size,2);n.uniform2fv(this.addr,t)}function Qy(n,e){let t=js(e,this.size,3);n.uniform3fv(this.addr,t)}function e_(n,e){let t=js(e,this.size,4);n.uniform4fv(this.addr,t)}function t_(n,e){let t=js(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function n_(n,e){let t=js(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function i_(n,e){let t=js(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function r_(n,e){n.uniform1iv(this.addr,e)}function s_(n,e){n.uniform2iv(this.addr,e)}function a_(n,e){n.uniform3iv(this.addr,e)}function o_(n,e){n.uniform4iv(this.addr,e)}function l_(n,e){n.uniform1uiv(this.addr,e)}function c_(n,e){n.uniform2uiv(this.addr,e)}function u_(n,e){n.uniform3uiv(this.addr,e)}function h_(n,e){n.uniform4uiv(this.addr,e)}function d_(n,e,t){let i=this.cache,r=e.length,s=ll(t,r);_n(i,s)||(n.uniform1iv(this.addr,s),bn(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Pf,s[a])}function f_(n,e,t){let i=this.cache,r=e.length,s=ll(t,r);_n(i,s)||(n.uniform1iv(this.addr,s),bn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Lf,s[a])}function p_(n,e,t){let i=this.cache,r=e.length,s=ll(t,r);_n(i,s)||(n.uniform1iv(this.addr,s),bn(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Df,s[a])}function m_(n,e,t){let i=this.cache,r=e.length,s=ll(t,r);_n(i,s)||(n.uniform1iv(this.addr,s),bn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||If,s[a])}function g_(n){switch(n){case 5126:return Jy;case 35664:return Ky;case 35665:return Qy;case 35666:return e_;case 35674:return t_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return r_;case 35667:case 35671:return s_;case 35668:case 35672:return a_;case 35669:case 35673:return o_;case 5125:return l_;case 36294:return c_;case 36295:return u_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}var gu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Zy(t.type)}},vu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g_(t.type)}},xu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},_c=/(\w+)(\])?(\[|\.)?/g;function Wd(n,e){n.seq.push(e),n.map[e.id]=e}function v_(n,e,t){let i=n.name,r=i.length;for(_c.lastIndex=0;;){let s=_c.exec(i),a=_c.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Wd(t,l===void 0?new gu(o,n,e):new vu(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new xu(o),Wd(t,h)),t=h}}}var Ds=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);v_(s,a,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function qd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var x_=37297,y_=0;function __(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function b_(n){let e=Wt.getPrimaries(Wt.workingColorSpace),t=Wt.getPrimaries(n),i;switch(e===t?i="":e===Vo&&t===zo?i="LinearDisplayP3ToLinearSRGB":e===zo&&t===Vo&&(i="LinearSRGBToLinearDisplayP3"),n){case Cr:case ol:return[i,"LinearTransferOETF"];case ri:case Yu:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Xd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+__(n.getShaderSource(e),a)}else return r}function M_(n,e){let t=b_(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function w_(n,e){let t;switch(e){case Yg:t="Linear";break;case $g:t="Reinhard";break;case Zg:t="Cineon";break;case Vu:t="ACESFilmic";break;case Kg:t="AgX";break;case Qg:t="Neutral";break;case Jg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var To=new Q;function S_(){Wt.getLuminanceCoefficients(To);let n=To.x.toFixed(4),e=To.y.toFixed(4),t=To.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)}function A_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function T_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Sa(n){return n!==""}function jd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var C_=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(n){return n.replace(C_,P_)}var R_=new Map;function P_(n,e){let t=St[e];if(t===void 0){let i=R_.get(e);if(i!==void 0)t=St[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return yu(t)}var I_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $d(n){return n.replace(I_,L_)}function L_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Zd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function D_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===hf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Tg?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Zi&&(e="SHADOWMAP_TYPE_VSM"),e}function U_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ns:case Fs:e="ENVMAP_TYPE_CUBE";break;case al:e="ENVMAP_TYPE_CUBE_UV";break}return e}function N_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Fs&&(e="ENVMAP_MODE_REFRACTION"),e}function F_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case df:e="ENVMAP_BLENDING_MULTIPLY";break;case Xg:e="ENVMAP_BLENDING_MIX";break;case jg:e="ENVMAP_BLENDING_ADD";break}return e}function O_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function k_(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=D_(t),l=U_(t),u=N_(t),h=F_(t),d=O_(t),g=E_(t),x=A_(s),v=r.createProgram(),f,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Sa).join(`
`),f.length>0&&(f+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Sa).join(`
`),p.length>0&&(p+=`
`)):(f=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),p=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wr?"#define TONE_MAPPING":"",t.toneMapping!==wr?St.tonemapping_pars_fragment:"",t.toneMapping!==wr?w_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,M_("linearToOutputTexel",t.outputColorSpace),S_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sa).join(`
`)),a=yu(a),a=jd(a,t),a=Yd(a,t),o=yu(o),o=jd(o,t),o=Yd(o,t),a=$d(a),o=$d(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,f=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",t.glslVersion===pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=w+f+a,E=w+p+o,D=qd(r,r.VERTEX_SHADER,M),I=qd(r,r.FRAGMENT_SHADER,E);r.attachShader(v,D),r.attachShader(v,I),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function P(S){if(n.debug.checkShaderErrors){let q=r.getProgramInfoLog(v).trim(),z=r.getShaderInfoLog(D).trim(),j=r.getShaderInfoLog(I).trim(),L=!0,F=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,D,I);else{let Y=Xd(r,D,"vertex"),K=Xd(r,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+q+`
`+Y+`
`+K)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(z===""||j==="")&&(F=!1);F&&(S.diagnostics={runnable:L,programLog:q,vertexShader:{log:z,prefix:f},fragmentShader:{log:j,prefix:p}})}r.deleteShader(D),r.deleteShader(I),N=new Ds(r,v),B=T_(r,v)}let N;this.getUniforms=function(){return N===void 0&&P(this),N};let B;this.getAttributes=function(){return B===void 0&&P(this),B};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(v,x_)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=y_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=I,this}var B_=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new bu(e),t.set(e,i)),i}},bu=class{constructor(e){this.id=B_++,this.code=e,this.usedTimes=0}};function z_(n,e,t,i,r,s,a){let o=new Ca,c=new _u,l=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.reverseDepthBuffer,g=r.vertexTextures,x=r.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,S,q,z,j){let L=z.fog,F=j.geometry,Y=b.isMeshStandardMaterial?z.environment:null,K=(b.isMeshStandardMaterial?t:e).get(b.envMap||Y),ye=K&&K.mapping===al?K.image.height:null,fe=v[b.type];b.precision!==null&&(x=r.getMaxPrecision(b.precision),x!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",x,"instead."));let xe=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,J=xe!==void 0?xe.length:0,Z=0;F.morphAttributes.position!==void 0&&(Z=1),F.morphAttributes.normal!==void 0&&(Z=2),F.morphAttributes.color!==void 0&&(Z=3);let G,$,ae,ue;if(fe){let Lt=Ui[fe];G=Lt.vertexShader,$=Lt.fragmentShader}else G=b.vertexShader,$=b.fragmentShader,c.update(b),ae=c.getVertexShaderID(b),ue=c.getFragmentShaderID(b);let Ee=n.getRenderTarget(),Te=j.isInstancedMesh===!0,Pe=j.isBatchedMesh===!0,je=!!b.map,Ye=!!b.matcap,V=!!K,Mt=!!b.aoMap,ft=!!b.lightMap,dt=!!b.bumpMap,me=!!b.normalMap,Ie=!!b.displacementMap,we=!!b.emissiveMap,T=!!b.metalnessMap,A=!!b.roughnessMap,se=b.anisotropy>0,de=b.clearcoat>0,be=b.dispersion>0,ve=b.iridescence>0,Oe=b.sheen>0,Ne=b.transmission>0,Be=se&&!!b.anisotropyMap,lt=de&&!!b.clearcoatMap,Ae=de&&!!b.clearcoatNormalMap,He=de&&!!b.clearcoatRoughnessMap,at=ve&&!!b.iridescenceMap,Ze=ve&&!!b.iridescenceThicknessMap,De=Oe&&!!b.sheenColorMap,pt=Oe&&!!b.sheenRoughnessMap,Ge=!!b.specularMap,At=!!b.specularColorMap,W=!!b.specularIntensityMap,qe=Ne&&!!b.transmissionMap,le=Ne&&!!b.thicknessMap,_e=!!b.gradientMap,he=!!b.alphaMap,Me=b.alphaTest>0,ze=!!b.alphaHash,ct=!!b.extensions,xt=wr;b.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(xt=n.toneMapping);let Qe={shaderID:fe,shaderType:b.type,shaderName:b.name,vertexShader:G,fragmentShader:$,defines:b.defines,customVertexShaderID:ae,customFragmentShaderID:ue,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:x,batching:Pe,batchingColor:Pe&&j._colorsTexture!==null,instancing:Te,instancingColor:Te&&j.instanceColor!==null,instancingMorph:Te&&j.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:Ee===null?n.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:Cr,alphaToCoverage:!!b.alphaToCoverage,map:je,matcap:Ye,envMap:V,envMapMode:V&&K.mapping,envMapCubeUVHeight:ye,aoMap:Mt,lightMap:ft,bumpMap:dt,normalMap:me,displacementMap:g&&Ie,emissiveMap:we,normalMapObjectSpace:me&&b.normalMapType===i0,normalMapTangentSpace:me&&b.normalMapType===Sf,metalnessMap:T,roughnessMap:A,anisotropy:se,anisotropyMap:Be,clearcoat:de,clearcoatMap:lt,clearcoatNormalMap:Ae,clearcoatRoughnessMap:He,dispersion:be,iridescence:ve,iridescenceMap:at,iridescenceThicknessMap:Ze,sheen:Oe,sheenColorMap:De,sheenRoughnessMap:pt,specularMap:Ge,specularColorMap:At,specularIntensityMap:W,transmission:Ne,transmissionMap:qe,thicknessMap:le,gradientMap:_e,opaque:b.transparent===!1&&b.blending===Ps&&b.alphaToCoverage===!1,alphaMap:he,alphaTest:Me,alphaHash:ze,combine:b.combine,mapUv:je&&f(b.map.channel),aoMapUv:Mt&&f(b.aoMap.channel),lightMapUv:ft&&f(b.lightMap.channel),bumpMapUv:dt&&f(b.bumpMap.channel),normalMapUv:me&&f(b.normalMap.channel),displacementMapUv:Ie&&f(b.displacementMap.channel),emissiveMapUv:we&&f(b.emissiveMap.channel),metalnessMapUv:T&&f(b.metalnessMap.channel),roughnessMapUv:A&&f(b.roughnessMap.channel),anisotropyMapUv:Be&&f(b.anisotropyMap.channel),clearcoatMapUv:lt&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:He&&f(b.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ze&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:De&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:pt&&f(b.sheenRoughnessMap.channel),specularMapUv:Ge&&f(b.specularMap.channel),specularColorMapUv:At&&f(b.specularColorMap.channel),specularIntensityMapUv:W&&f(b.specularIntensityMap.channel),transmissionMapUv:qe&&f(b.transmissionMap.channel),thicknessMapUv:le&&f(b.thicknessMap.channel),alphaMapUv:he&&f(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(me||se),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!F.attributes.uv&&(je||he),fog:!!L,useFog:b.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:d,skinning:j.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:Z,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&q.length>0,shadowMapType:n.shadowMap.type,toneMapping:xt,decodeVideoTexture:je&&b.map.isVideoTexture===!0&&Wt.getTransfer(b.map.colorSpace)===Qt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Fn,flipSided:b.side===On,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ct&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&b.extensions.multiDraw===!0||Pe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function w(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let q in b.defines)S.push(q),S.push(b.defines[q]);return b.isRawShaderMaterial===!1&&(M(S,b),E(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function M(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function E(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.alphaToCoverage&&o.enable(20),b.push(o.mask)}function D(b){let S=v[b.type],q;if(S){let z=Ui[S];q=P0.clone(z.uniforms)}else q=b.uniforms;return q}function I(b,S){let q;for(let z=0,j=u.length;z<j;z++){let L=u[z];if(L.cacheKey===S){q=L,++q.usedTimes;break}}return q===void 0&&(q=new k_(n,S,b,s),u.push(q)),q}function P(b){if(--b.usedTimes===0){let S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function N(b){c.remove(b)}function B(){c.dispose()}return{getParameters:p,getProgramCacheKey:w,getUniforms:D,acquireProgram:I,releaseProgram:P,releaseShaderCache:N,programs:u,dispose:B}}function V_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function H_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Jd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Kd(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h,d,g,x,v,f){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:g,groupOrder:x,renderOrder:h.renderOrder,z:v,group:f},n[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=g,p.groupOrder=x,p.renderOrder=h.renderOrder,p.z=v,p.group=f),e++,p}function o(h,d,g,x,v,f){let p=a(h,d,g,x,v,f);g.transmission>0?i.push(p):g.transparent===!0?r.push(p):t.push(p)}function c(h,d,g,x,v,f){let p=a(h,d,g,x,v,f);g.transmission>0?i.unshift(p):g.transparent===!0?r.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||H_),i.length>1&&i.sort(d||Jd),r.length>1&&r.sort(d||Jd)}function u(){for(let h=e,d=n.length;h<d;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:u,sort:l}}function G_(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new Kd,n.set(i,[a])):r>=s.length?(a=new Kd,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function W_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Q,color:new Rt};break;case"SpotLight":t={position:new Q,direction:new Q,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":t={color:new Rt,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return n[e.id]=t,t}}}function q_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var X_=0;function j_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Y_(n){let e=new W_,t=q_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new Q);let r=new Q,s=new Jt,a=new Jt;function o(l){let u=0,h=0,d=0;for(let B=0;B<9;B++)i.probe[B].set(0,0,0);let g=0,x=0,v=0,f=0,p=0,w=0,M=0,E=0,D=0,I=0,P=0;l.sort(j_);for(let B=0,b=l.length;B<b;B++){let S=l[B],q=S.color,z=S.intensity,j=S.distance,L=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)u+=q.r*z,h+=q.g*z,d+=q.b*z;else if(S.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(S.sh.coefficients[F],z);P++}else if(S.isDirectionalLight){let F=e.get(S);if(F.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let Y=S.shadow,K=t.get(S);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,i.directionalShadow[g]=K,i.directionalShadowMap[g]=L,i.directionalShadowMatrix[g]=S.shadow.matrix,w++}i.directional[g]=F,g++}else if(S.isSpotLight){let F=e.get(S);F.position.setFromMatrixPosition(S.matrixWorld),F.color.copy(q).multiplyScalar(z),F.distance=j,F.coneCos=Math.cos(S.angle),F.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),F.decay=S.decay,i.spot[v]=F;let Y=S.shadow;if(S.map&&(i.spotLightMap[D]=S.map,D++,Y.updateMatrices(S),S.castShadow&&I++),i.spotLightMatrix[v]=Y.matrix,S.castShadow){let K=t.get(S);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,i.spotShadow[v]=K,i.spotShadowMap[v]=L,E++}v++}else if(S.isRectAreaLight){let F=e.get(S);F.color.copy(q).multiplyScalar(z),F.halfWidth.set(S.width*.5,0,0),F.halfHeight.set(0,S.height*.5,0),i.rectArea[f]=F,f++}else if(S.isPointLight){let F=e.get(S);if(F.color.copy(S.color).multiplyScalar(S.intensity),F.distance=S.distance,F.decay=S.decay,S.castShadow){let Y=S.shadow,K=t.get(S);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,K.shadowCameraNear=Y.camera.near,K.shadowCameraFar=Y.camera.far,i.pointShadow[x]=K,i.pointShadowMap[x]=L,i.pointShadowMatrix[x]=S.shadow.matrix,M++}i.point[x]=F,x++}else if(S.isHemisphereLight){let F=e.get(S);F.skyColor.copy(S.color).multiplyScalar(z),F.groundColor.copy(S.groundColor).multiplyScalar(z),i.hemi[p]=F,p++}}f>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=We.LTC_FLOAT_1,i.rectAreaLTC2=We.LTC_FLOAT_2):(i.rectAreaLTC1=We.LTC_HALF_1,i.rectAreaLTC2=We.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let N=i.hash;(N.directionalLength!==g||N.pointLength!==x||N.spotLength!==v||N.rectAreaLength!==f||N.hemiLength!==p||N.numDirectionalShadows!==w||N.numPointShadows!==M||N.numSpotShadows!==E||N.numSpotMaps!==D||N.numLightProbes!==P)&&(i.directional.length=g,i.spot.length=v,i.rectArea.length=f,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=E+D-I,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=P,N.directionalLength=g,N.pointLength=x,N.spotLength=v,N.rectAreaLength=f,N.hemiLength=p,N.numDirectionalShadows=w,N.numPointShadows=M,N.numSpotShadows=E,N.numSpotMaps=D,N.numLightProbes=P,i.version=X_++)}function c(l,u){let h=0,d=0,g=0,x=0,v=0,f=u.matrixWorldInverse;for(let p=0,w=l.length;p<w;p++){let M=l[p];if(M.isDirectionalLight){let E=i.directional[h];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),h++}else if(M.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),g++}else if(M.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),a.identity(),s.copy(M.matrixWorld),s.premultiply(f),a.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),d++}else if(M.isHemisphereLight){let E=i.hemi[v];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(f),v++}}}return{setup:o,setupView:c,state:i}}function Qd(n){let e=new Y_(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function $_(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Qd(n),e.set(r,[o])):s>=a.length?(o=new Qd(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Mu=class extends Tr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=t0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wu=class extends Tr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J_=`uniform sampler2D shadow_pass;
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
}`;function K_(n,e,t){let i=new Ra,r=new Nt,s=new Nt,a=new Yt,o=new Mu({depthPacking:n0}),c=new wu,l={},u=t.maxTextureSize,h={[Sr]:On,[On]:Sr,[Fn]:Fn},d=new Oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:Z_,fragmentShader:J_}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let x=new Bn;x.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new qt(x,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hf;let p=this.type;this.render=function(I,P,N){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||I.length===0)return;let B=n.getRenderTarget(),b=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),q=n.state;q.setBlending(Mr),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let z=p!==Zi&&this.type===Zi,j=p===Zi&&this.type!==Zi;for(let L=0,F=I.length;L<F;L++){let Y=I[L],K=Y.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;r.copy(K.mapSize);let ye=K.getFrameExtents();if(r.multiply(ye),s.copy(K.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ye.x),r.x=s.x*ye.x,K.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ye.y),r.y=s.y*ye.y,K.mapSize.y=s.y)),K.map===null||z===!0||j===!0){let xe=this.type!==Zi?{minFilter:hi,magFilter:hi}:{};K.map!==null&&K.map.dispose(),K.map=new ir(r.x,r.y,xe),K.map.texture.name=Y.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();let fe=K.getViewportCount();for(let xe=0;xe<fe;xe++){let J=K.getViewport(xe);a.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),q.viewport(a),K.updateMatrices(Y,xe),i=K.getFrustum(),E(P,N,K.camera,Y,this.type)}K.isPointLightShadow!==!0&&this.type===Zi&&w(K,N),K.needsUpdate=!1}p=this.type,f.needsUpdate=!1,n.setRenderTarget(B,b,S)};function w(I,P){let N=e.update(v);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,g.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new ir(r.x,r.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(P,null,N,d,v,null),g.uniforms.shadow_pass.value=I.mapPass.texture,g.uniforms.resolution.value=I.mapSize,g.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(P,null,N,g,v,null)}function M(I,P,N,B){let b=null,S=N.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(S!==void 0)b=S;else if(b=N.isPointLight===!0?c:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let q=b.uuid,z=P.uuid,j=l[q];j===void 0&&(j={},l[q]=j);let L=j[z];L===void 0&&(L=b.clone(),j[z]=L,P.addEventListener("dispose",D)),b=L}if(b.visible=P.visible,b.wireframe=P.wireframe,B===Zi?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:h[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,N.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let q=n.properties.get(b);q.light=N}return b}function E(I,P,N,B,b){if(I.visible===!1)return;if(I.layers.test(P.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&b===Zi)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,I.matrixWorld);let z=e.update(I),j=I.material;if(Array.isArray(j)){let L=z.groups;for(let F=0,Y=L.length;F<Y;F++){let K=L[F],ye=j[K.materialIndex];if(ye&&ye.visible){let fe=M(I,ye,B,b);I.onBeforeShadow(n,I,P,N,z,fe,K),n.renderBufferDirect(N,null,z,fe,I,K),I.onAfterShadow(n,I,P,N,z,fe,K)}}}else if(j.visible){let L=M(I,j,B,b);I.onBeforeShadow(n,I,P,N,z,L,null),n.renderBufferDirect(N,null,z,L,I,null),I.onAfterShadow(n,I,P,N,z,L,null)}}let q=I.children;for(let z=0,j=q.length;z<j;z++)E(q[z],P,N,B,b)}function D(I){I.target.removeEventListener("dispose",D);for(let N in l){let B=l[N],b=I.target.uuid;b in B&&(B[b].dispose(),delete B[b])}}}var Q_={[Ac]:Tc,[Cc]:Ic,[Rc]:Lc,[Us]:Pc,[Tc]:Ac,[Ic]:Cc,[Lc]:Rc,[Pc]:Us};function e1(n){function e(){let W=!1,qe=new Yt,le=null,_e=new Yt(0,0,0,0);return{setMask:function(he){le!==he&&!W&&(n.colorMask(he,he,he,he),le=he)},setLocked:function(he){W=he},setClear:function(he,Me,ze,ct,xt){xt===!0&&(he*=ct,Me*=ct,ze*=ct),qe.set(he,Me,ze,ct),_e.equals(qe)===!1&&(n.clearColor(he,Me,ze,ct),_e.copy(qe))},reset:function(){W=!1,le=null,_e.set(-1,0,0,0)}}}function t(){let W=!1,qe=!1,le=null,_e=null,he=null;return{setReversed:function(Me){qe=Me},setTest:function(Me){Me?ae(n.DEPTH_TEST):ue(n.DEPTH_TEST)},setMask:function(Me){le!==Me&&!W&&(n.depthMask(Me),le=Me)},setFunc:function(Me){if(qe&&(Me=Q_[Me]),_e!==Me){switch(Me){case Ac:n.depthFunc(n.NEVER);break;case Tc:n.depthFunc(n.ALWAYS);break;case Cc:n.depthFunc(n.LESS);break;case Us:n.depthFunc(n.LEQUAL);break;case Rc:n.depthFunc(n.EQUAL);break;case Pc:n.depthFunc(n.GEQUAL);break;case Ic:n.depthFunc(n.GREATER);break;case Lc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_e=Me}},setLocked:function(Me){W=Me},setClear:function(Me){he!==Me&&(n.clearDepth(Me),he=Me)},reset:function(){W=!1,le=null,_e=null,he=null}}}function i(){let W=!1,qe=null,le=null,_e=null,he=null,Me=null,ze=null,ct=null,xt=null;return{setTest:function(Qe){W||(Qe?ae(n.STENCIL_TEST):ue(n.STENCIL_TEST))},setMask:function(Qe){qe!==Qe&&!W&&(n.stencilMask(Qe),qe=Qe)},setFunc:function(Qe,Lt,zt){(le!==Qe||_e!==Lt||he!==zt)&&(n.stencilFunc(Qe,Lt,zt),le=Qe,_e=Lt,he=zt)},setOp:function(Qe,Lt,zt){(Me!==Qe||ze!==Lt||ct!==zt)&&(n.stencilOp(Qe,Lt,zt),Me=Qe,ze=Lt,ct=zt)},setLocked:function(Qe){W=Qe},setClear:function(Qe){xt!==Qe&&(n.clearStencil(Qe),xt=Qe)},reset:function(){W=!1,qe=null,le=null,_e=null,he=null,Me=null,ze=null,ct=null,xt=null}}}let r=new e,s=new t,a=new i,o=new WeakMap,c=new WeakMap,l={},u={},h=new WeakMap,d=[],g=null,x=!1,v=null,f=null,p=null,w=null,M=null,E=null,D=null,I=new Rt(0,0,0),P=0,N=!1,B=null,b=null,S=null,q=null,z=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,F=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(Y)[1]),L=F>=1):Y.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),L=F>=2);let K=null,ye={},fe=n.getParameter(n.SCISSOR_BOX),xe=n.getParameter(n.VIEWPORT),J=new Yt().fromArray(fe),Z=new Yt().fromArray(xe);function G(W,qe,le,_e){let he=new Uint8Array(4),Me=n.createTexture();n.bindTexture(W,Me),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<le;ze++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(qe,0,n.RGBA,1,1,_e,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(qe+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return Me}let $={};$[n.TEXTURE_2D]=G(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=G(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=G(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=G(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),ae(n.DEPTH_TEST),s.setFunc(Us),ft(!1),dt(sd),ae(n.CULL_FACE),V(Mr);function ae(W){l[W]!==!0&&(n.enable(W),l[W]=!0)}function ue(W){l[W]!==!1&&(n.disable(W),l[W]=!1)}function Ee(W,qe){return u[W]!==qe?(n.bindFramebuffer(W,qe),u[W]=qe,W===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=qe),W===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=qe),!0):!1}function Te(W,qe){let le=d,_e=!1;if(W){le=h.get(qe),le===void 0&&(le=[],h.set(qe,le));let he=W.textures;if(le.length!==he.length||le[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,ze=he.length;Me<ze;Me++)le[Me]=n.COLOR_ATTACHMENT0+Me;le.length=he.length,_e=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,_e=!0);_e&&n.drawBuffers(le)}function Pe(W){return g!==W?(n.useProgram(W),g=W,!0):!1}let je={[Zr]:n.FUNC_ADD,[Rg]:n.FUNC_SUBTRACT,[Pg]:n.FUNC_REVERSE_SUBTRACT};je[Ig]=n.MIN,je[Lg]=n.MAX;let Ye={[Dg]:n.ZERO,[Ug]:n.ONE,[Ng]:n.SRC_COLOR,[Sc]:n.SRC_ALPHA,[Vg]:n.SRC_ALPHA_SATURATE,[Bg]:n.DST_COLOR,[Og]:n.DST_ALPHA,[Fg]:n.ONE_MINUS_SRC_COLOR,[Ec]:n.ONE_MINUS_SRC_ALPHA,[zg]:n.ONE_MINUS_DST_COLOR,[kg]:n.ONE_MINUS_DST_ALPHA,[Hg]:n.CONSTANT_COLOR,[Gg]:n.ONE_MINUS_CONSTANT_COLOR,[Wg]:n.CONSTANT_ALPHA,[qg]:n.ONE_MINUS_CONSTANT_ALPHA};function V(W,qe,le,_e,he,Me,ze,ct,xt,Qe){if(W===Mr){x===!0&&(ue(n.BLEND),x=!1);return}if(x===!1&&(ae(n.BLEND),x=!0),W!==Cg){if(W!==v||Qe!==N){if((f!==Zr||M!==Zr)&&(n.blendEquation(n.FUNC_ADD),f=Zr,M=Zr),Qe)switch(W){case Ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ad:n.blendFunc(n.ONE,n.ONE);break;case od:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ld:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ad:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case od:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ld:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}p=null,w=null,E=null,D=null,I.set(0,0,0),P=0,v=W,N=Qe}return}he=he||qe,Me=Me||le,ze=ze||_e,(qe!==f||he!==M)&&(n.blendEquationSeparate(je[qe],je[he]),f=qe,M=he),(le!==p||_e!==w||Me!==E||ze!==D)&&(n.blendFuncSeparate(Ye[le],Ye[_e],Ye[Me],Ye[ze]),p=le,w=_e,E=Me,D=ze),(ct.equals(I)===!1||xt!==P)&&(n.blendColor(ct.r,ct.g,ct.b,xt),I.copy(ct),P=xt),v=W,N=!1}function Mt(W,qe){W.side===Fn?ue(n.CULL_FACE):ae(n.CULL_FACE);let le=W.side===On;qe&&(le=!le),ft(le),W.blending===Ps&&W.transparent===!1?V(Mr):V(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),s.setFunc(W.depthFunc),s.setTest(W.depthTest),s.setMask(W.depthWrite),r.setMask(W.colorWrite);let _e=W.stencilWrite;a.setTest(_e),_e&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Ie(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function ft(W){B!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),B=W)}function dt(W){W!==Eg?(ae(n.CULL_FACE),W!==b&&(W===sd?n.cullFace(n.BACK):W===Ag?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ue(n.CULL_FACE),b=W}function me(W){W!==S&&(L&&n.lineWidth(W),S=W)}function Ie(W,qe,le){W?(ae(n.POLYGON_OFFSET_FILL),(q!==qe||z!==le)&&(n.polygonOffset(qe,le),q=qe,z=le)):ue(n.POLYGON_OFFSET_FILL)}function we(W){W?ae(n.SCISSOR_TEST):ue(n.SCISSOR_TEST)}function T(W){W===void 0&&(W=n.TEXTURE0+j-1),K!==W&&(n.activeTexture(W),K=W)}function A(W,qe,le){le===void 0&&(K===null?le=n.TEXTURE0+j-1:le=K);let _e=ye[le];_e===void 0&&(_e={type:void 0,texture:void 0},ye[le]=_e),(_e.type!==W||_e.texture!==qe)&&(K!==le&&(n.activeTexture(le),K=le),n.bindTexture(W,qe||$[W]),_e.type=W,_e.texture=qe)}function se(){let W=ye[K];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function de(){try{n.compressedTexImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function be(){try{n.compressedTexImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ve(){try{n.texSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Oe(){try{n.texSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ne(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Be(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function lt(){try{n.texStorage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ae(){try{n.texStorage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function He(){try{n.texImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function at(){try{n.texImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ze(W){J.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),J.copy(W))}function De(W){Z.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),Z.copy(W))}function pt(W,qe){let le=c.get(qe);le===void 0&&(le=new WeakMap,c.set(qe,le));let _e=le.get(W);_e===void 0&&(_e=n.getUniformBlockIndex(qe,W.name),le.set(W,_e))}function Ge(W,qe){let _e=c.get(qe).get(W);o.get(qe)!==_e&&(n.uniformBlockBinding(qe,_e,W.__bindingPointIndex),o.set(qe,_e))}function At(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},K=null,ye={},u={},h=new WeakMap,d=[],g=null,x=!1,v=null,f=null,p=null,w=null,M=null,E=null,D=null,I=new Rt(0,0,0),P=0,N=!1,B=null,b=null,S=null,q=null,z=null,J.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),a.reset()}return{buffers:{color:r,depth:s,stencil:a},enable:ae,disable:ue,bindFramebuffer:Ee,drawBuffers:Te,useProgram:Pe,setBlending:V,setMaterial:Mt,setFlipSided:ft,setCullFace:dt,setLineWidth:me,setPolygonOffset:Ie,setScissorTest:we,activeTexture:T,bindTexture:A,unbindTexture:se,compressedTexImage2D:de,compressedTexImage3D:be,texImage2D:He,texImage3D:at,updateUBOMapping:pt,uniformBlockBinding:Ge,texStorage2D:lt,texStorage3D:Ae,texSubImage2D:ve,texSubImage3D:Oe,compressedTexSubImage2D:Ne,compressedTexSubImage3D:Be,scissor:Ze,viewport:De,reset:At}}function ef(n,e,t,i){let r=t1(i);switch(t){case vf:return n*e;case yf:return n*e;case _f:return n*e*2;case bf:return n*e/r.components*r.byteLength;case qu:return n*e/r.components*r.byteLength;case Mf:return n*e*2/r.components*r.byteLength;case Xu:return n*e*2/r.components*r.byteLength;case xf:return n*e*3/r.components*r.byteLength;case wi:return n*e*4/r.components*r.byteLength;case ju:return n*e*4/r.components*r.byteLength;case Lo:case Do:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Uo:case No:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kc:case zc:return Math.max(n,16)*Math.max(e,8)/4;case Oc:case Bc:return Math.max(n,8)*Math.max(e,8)/2;case Vc:case Hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case jc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case $c:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case eu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case tu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case nu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case iu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Fo:case ru:case su:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wf:case au:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ou:case lu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function t1(n){switch(n){case nr:case pf:return{byteLength:1,components:1};case Aa:case mf:case Ua:return{byteLength:2,components:1};case Gu:case Wu:return{byteLength:2,components:4};case Qr:case Hu:case er:return{byteLength:4,components:1};case gf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function n1(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Nt,u=new WeakMap,h,d=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,A){return g?new OffscreenCanvas(T,A):Go("canvas")}function v(T,A,se){let de=1,be=we(T);if((be.width>se||be.height>se)&&(de=se/Math.max(be.width,be.height)),de<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ve=Math.floor(de*be.width),Oe=Math.floor(de*be.height);h===void 0&&(h=x(ve,Oe));let Ne=A?x(ve,Oe):h;return Ne.width=ve,Ne.height=Oe,Ne.getContext("2d").drawImage(T,0,0,ve,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+be.width+"x"+be.height+") to ("+ve+"x"+Oe+")."),Ne}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+be.width+"x"+be.height+")."),T;return T}function f(T){return T.generateMipmaps&&T.minFilter!==hi&&T.minFilter!==Mi}function p(T){n.generateMipmap(T)}function w(T,A,se,de,be=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ve=A;if(A===n.RED&&(se===n.FLOAT&&(ve=n.R32F),se===n.HALF_FLOAT&&(ve=n.R16F),se===n.UNSIGNED_BYTE&&(ve=n.R8)),A===n.RED_INTEGER&&(se===n.UNSIGNED_BYTE&&(ve=n.R8UI),se===n.UNSIGNED_SHORT&&(ve=n.R16UI),se===n.UNSIGNED_INT&&(ve=n.R32UI),se===n.BYTE&&(ve=n.R8I),se===n.SHORT&&(ve=n.R16I),se===n.INT&&(ve=n.R32I)),A===n.RG&&(se===n.FLOAT&&(ve=n.RG32F),se===n.HALF_FLOAT&&(ve=n.RG16F),se===n.UNSIGNED_BYTE&&(ve=n.RG8)),A===n.RG_INTEGER&&(se===n.UNSIGNED_BYTE&&(ve=n.RG8UI),se===n.UNSIGNED_SHORT&&(ve=n.RG16UI),se===n.UNSIGNED_INT&&(ve=n.RG32UI),se===n.BYTE&&(ve=n.RG8I),se===n.SHORT&&(ve=n.RG16I),se===n.INT&&(ve=n.RG32I)),A===n.RGB_INTEGER&&(se===n.UNSIGNED_BYTE&&(ve=n.RGB8UI),se===n.UNSIGNED_SHORT&&(ve=n.RGB16UI),se===n.UNSIGNED_INT&&(ve=n.RGB32UI),se===n.BYTE&&(ve=n.RGB8I),se===n.SHORT&&(ve=n.RGB16I),se===n.INT&&(ve=n.RGB32I)),A===n.RGBA_INTEGER&&(se===n.UNSIGNED_BYTE&&(ve=n.RGBA8UI),se===n.UNSIGNED_SHORT&&(ve=n.RGBA16UI),se===n.UNSIGNED_INT&&(ve=n.RGBA32UI),se===n.BYTE&&(ve=n.RGBA8I),se===n.SHORT&&(ve=n.RGBA16I),se===n.INT&&(ve=n.RGBA32I)),A===n.RGB&&se===n.UNSIGNED_INT_5_9_9_9_REV&&(ve=n.RGB9_E5),A===n.RGBA){let Oe=be?Bo:Wt.getTransfer(de);se===n.FLOAT&&(ve=n.RGBA32F),se===n.HALF_FLOAT&&(ve=n.RGBA16F),se===n.UNSIGNED_BYTE&&(ve=Oe===Qt?n.SRGB8_ALPHA8:n.RGBA8),se===n.UNSIGNED_SHORT_4_4_4_4&&(ve=n.RGBA4),se===n.UNSIGNED_SHORT_5_5_5_1&&(ve=n.RGB5_A1)}return(ve===n.R16F||ve===n.R32F||ve===n.RG16F||ve===n.RG32F||ve===n.RGBA16F||ve===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function M(T,A){let se;return T?A===null||A===Qr||A===Os?se=n.DEPTH24_STENCIL8:A===er?se=n.DEPTH32F_STENCIL8:A===Aa&&(se=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Qr||A===Os?se=n.DEPTH_COMPONENT24:A===er?se=n.DEPTH_COMPONENT32F:A===Aa&&(se=n.DEPTH_COMPONENT16),se}function E(T,A){return f(T)===!0||T.isFramebufferTexture&&T.minFilter!==hi&&T.minFilter!==Mi?Math.log2(Math.max(A.width,A.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?A.mipmaps.length:1}function D(T){let A=T.target;A.removeEventListener("dispose",D),P(A),A.isVideoTexture&&u.delete(A)}function I(T){let A=T.target;A.removeEventListener("dispose",I),B(A)}function P(T){let A=i.get(T);if(A.__webglInit===void 0)return;let se=T.source,de=d.get(se);if(de){let be=de[A.__cacheKey];be.usedTimes--,be.usedTimes===0&&N(T),Object.keys(de).length===0&&d.delete(se)}i.remove(T)}function N(T){let A=i.get(T);n.deleteTexture(A.__webglTexture);let se=T.source,de=d.get(se);delete de[A.__cacheKey],a.memory.textures--}function B(T){let A=i.get(T);if(T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(A.__webglFramebuffer[de]))for(let be=0;be<A.__webglFramebuffer[de].length;be++)n.deleteFramebuffer(A.__webglFramebuffer[de][be]);else n.deleteFramebuffer(A.__webglFramebuffer[de]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[de])}else{if(Array.isArray(A.__webglFramebuffer))for(let de=0;de<A.__webglFramebuffer.length;de++)n.deleteFramebuffer(A.__webglFramebuffer[de]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let de=0;de<A.__webglColorRenderbuffer.length;de++)A.__webglColorRenderbuffer[de]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[de]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let se=T.textures;for(let de=0,be=se.length;de<be;de++){let ve=i.get(se[de]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),a.memory.textures--),i.remove(se[de])}i.remove(T)}let b=0;function S(){b=0}function q(){let T=b;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),b+=1,T}function z(T){let A=[];return A.push(T.wrapS),A.push(T.wrapT),A.push(T.wrapR||0),A.push(T.magFilter),A.push(T.minFilter),A.push(T.anisotropy),A.push(T.internalFormat),A.push(T.format),A.push(T.type),A.push(T.generateMipmaps),A.push(T.premultiplyAlpha),A.push(T.flipY),A.push(T.unpackAlignment),A.push(T.colorSpace),A.join()}function j(T,A){let se=i.get(T);if(T.isVideoTexture&&me(T),T.isRenderTargetTexture===!1&&T.version>0&&se.__version!==T.version){let de=T.image;if(de===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(se,T,A);return}}t.bindTexture(n.TEXTURE_2D,se.__webglTexture,n.TEXTURE0+A)}function L(T,A){let se=i.get(T);if(T.version>0&&se.__version!==T.version){Z(se,T,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,se.__webglTexture,n.TEXTURE0+A)}function F(T,A){let se=i.get(T);if(T.version>0&&se.__version!==T.version){Z(se,T,A);return}t.bindTexture(n.TEXTURE_3D,se.__webglTexture,n.TEXTURE0+A)}function Y(T,A){let se=i.get(T);if(T.version>0&&se.__version!==T.version){G(se,T,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture,n.TEXTURE0+A)}let K={[Nc]:n.REPEAT,[Qi]:n.CLAMP_TO_EDGE,[Fc]:n.MIRRORED_REPEAT},ye={[hi]:n.NEAREST,[e0]:n.NEAREST_MIPMAP_NEAREST,[ao]:n.NEAREST_MIPMAP_LINEAR,[Mi]:n.LINEAR,[Wl]:n.LINEAR_MIPMAP_NEAREST,[Kr]:n.LINEAR_MIPMAP_LINEAR},fe={[r0]:n.NEVER,[u0]:n.ALWAYS,[s0]:n.LESS,[Ef]:n.LEQUAL,[a0]:n.EQUAL,[c0]:n.GEQUAL,[o0]:n.GREATER,[l0]:n.NOTEQUAL};function xe(T,A){if(A.type===er&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Mi||A.magFilter===Wl||A.magFilter===ao||A.magFilter===Kr||A.minFilter===Mi||A.minFilter===Wl||A.minFilter===ao||A.minFilter===Kr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,K[A.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,K[A.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,K[A.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,ye[A.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,ye[A.minFilter]),A.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,fe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===hi||A.minFilter!==ao&&A.minFilter!==Kr||A.type===er&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let se=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function J(T,A){let se=!1;T.__webglInit===void 0&&(T.__webglInit=!0,A.addEventListener("dispose",D));let de=A.source,be=d.get(de);be===void 0&&(be={},d.set(de,be));let ve=z(A);if(ve!==T.__cacheKey){be[ve]===void 0&&(be[ve]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,se=!0),be[ve].usedTimes++;let Oe=be[T.__cacheKey];Oe!==void 0&&(be[T.__cacheKey].usedTimes--,Oe.usedTimes===0&&N(A)),T.__cacheKey=ve,T.__webglTexture=be[ve].texture}return se}function Z(T,A,se){let de=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(de=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(de=n.TEXTURE_3D);let be=J(T,A),ve=A.source;t.bindTexture(de,T.__webglTexture,n.TEXTURE0+se);let Oe=i.get(ve);if(ve.version!==Oe.__version||be===!0){t.activeTexture(n.TEXTURE0+se);let Ne=Wt.getPrimaries(Wt.workingColorSpace),Be=A.colorSpace===br?null:Wt.getPrimaries(A.colorSpace),lt=A.colorSpace===br||Ne===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Ae=v(A.image,!1,r.maxTextureSize);Ae=Ie(A,Ae);let He=s.convert(A.format,A.colorSpace),at=s.convert(A.type),Ze=w(A.internalFormat,He,at,A.colorSpace,A.isVideoTexture);xe(de,A);let De,pt=A.mipmaps,Ge=A.isVideoTexture!==!0,At=Oe.__version===void 0||be===!0,W=ve.dataReady,qe=E(A,Ae);if(A.isDepthTexture)Ze=M(A.format===ks,A.type),At&&(Ge?t.texStorage2D(n.TEXTURE_2D,1,Ze,Ae.width,Ae.height):t.texImage2D(n.TEXTURE_2D,0,Ze,Ae.width,Ae.height,0,He,at,null));else if(A.isDataTexture)if(pt.length>0){Ge&&At&&t.texStorage2D(n.TEXTURE_2D,qe,Ze,pt[0].width,pt[0].height);for(let le=0,_e=pt.length;le<_e;le++)De=pt[le],Ge?W&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,De.width,De.height,He,at,De.data):t.texImage2D(n.TEXTURE_2D,le,Ze,De.width,De.height,0,He,at,De.data);A.generateMipmaps=!1}else Ge?(At&&t.texStorage2D(n.TEXTURE_2D,qe,Ze,Ae.width,Ae.height),W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae.width,Ae.height,He,at,Ae.data)):t.texImage2D(n.TEXTURE_2D,0,Ze,Ae.width,Ae.height,0,He,at,Ae.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ge&&At&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,Ze,pt[0].width,pt[0].height,Ae.depth);for(let le=0,_e=pt.length;le<_e;le++)if(De=pt[le],A.format!==wi)if(He!==null)if(Ge){if(W)if(A.layerUpdates.size>0){let he=ef(De.width,De.height,A.format,A.type);for(let Me of A.layerUpdates){let ze=De.data.subarray(Me*he/De.data.BYTES_PER_ELEMENT,(Me+1)*he/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,Me,De.width,De.height,1,He,ze,0,0)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,De.width,De.height,Ae.depth,He,De.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,Ze,De.width,De.height,Ae.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?W&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,De.width,De.height,Ae.depth,He,at,De.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,Ze,De.width,De.height,Ae.depth,0,He,at,De.data)}else{Ge&&At&&t.texStorage2D(n.TEXTURE_2D,qe,Ze,pt[0].width,pt[0].height);for(let le=0,_e=pt.length;le<_e;le++)De=pt[le],A.format!==wi?He!==null?Ge?W&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,De.width,De.height,He,De.data):t.compressedTexImage2D(n.TEXTURE_2D,le,Ze,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?W&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,De.width,De.height,He,at,De.data):t.texImage2D(n.TEXTURE_2D,le,Ze,De.width,De.height,0,He,at,De.data)}else if(A.isDataArrayTexture)if(Ge){if(At&&t.texStorage3D(n.TEXTURE_2D_ARRAY,qe,Ze,Ae.width,Ae.height,Ae.depth),W)if(A.layerUpdates.size>0){let le=ef(Ae.width,Ae.height,A.format,A.type);for(let _e of A.layerUpdates){let he=Ae.data.subarray(_e*le/Ae.data.BYTES_PER_ELEMENT,(_e+1)*le/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_e,Ae.width,Ae.height,1,He,at,he)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,He,at,Ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ze,Ae.width,Ae.height,Ae.depth,0,He,at,Ae.data);else if(A.isData3DTexture)Ge?(At&&t.texStorage3D(n.TEXTURE_3D,qe,Ze,Ae.width,Ae.height,Ae.depth),W&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,He,at,Ae.data)):t.texImage3D(n.TEXTURE_3D,0,Ze,Ae.width,Ae.height,Ae.depth,0,He,at,Ae.data);else if(A.isFramebufferTexture){if(At)if(Ge)t.texStorage2D(n.TEXTURE_2D,qe,Ze,Ae.width,Ae.height);else{let le=Ae.width,_e=Ae.height;for(let he=0;he<qe;he++)t.texImage2D(n.TEXTURE_2D,he,Ze,le,_e,0,He,at,null),le>>=1,_e>>=1}}else if(pt.length>0){if(Ge&&At){let le=we(pt[0]);t.texStorage2D(n.TEXTURE_2D,qe,Ze,le.width,le.height)}for(let le=0,_e=pt.length;le<_e;le++)De=pt[le],Ge?W&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,He,at,De):t.texImage2D(n.TEXTURE_2D,le,Ze,He,at,De);A.generateMipmaps=!1}else if(Ge){if(At){let le=we(Ae);t.texStorage2D(n.TEXTURE_2D,qe,Ze,le.width,le.height)}W&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,He,at,Ae)}else t.texImage2D(n.TEXTURE_2D,0,Ze,He,at,Ae);f(A)&&p(de),Oe.__version=ve.version,A.onUpdate&&A.onUpdate(A)}T.__version=A.version}function G(T,A,se){if(A.image.length!==6)return;let de=J(T,A),be=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+se);let ve=i.get(be);if(be.version!==ve.__version||de===!0){t.activeTexture(n.TEXTURE0+se);let Oe=Wt.getPrimaries(Wt.workingColorSpace),Ne=A.colorSpace===br?null:Wt.getPrimaries(A.colorSpace),Be=A.colorSpace===br||Oe===Ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let lt=A.isCompressedTexture||A.image[0].isCompressedTexture,Ae=A.image[0]&&A.image[0].isDataTexture,He=[];for(let _e=0;_e<6;_e++)!lt&&!Ae?He[_e]=v(A.image[_e],!0,r.maxCubemapSize):He[_e]=Ae?A.image[_e].image:A.image[_e],He[_e]=Ie(A,He[_e]);let at=He[0],Ze=s.convert(A.format,A.colorSpace),De=s.convert(A.type),pt=w(A.internalFormat,Ze,De,A.colorSpace),Ge=A.isVideoTexture!==!0,At=ve.__version===void 0||de===!0,W=be.dataReady,qe=E(A,at);xe(n.TEXTURE_CUBE_MAP,A);let le;if(lt){Ge&&At&&t.texStorage2D(n.TEXTURE_CUBE_MAP,qe,pt,at.width,at.height);for(let _e=0;_e<6;_e++){le=He[_e].mipmaps;for(let he=0;he<le.length;he++){let Me=le[he];A.format!==wi?Ze!==null?Ge?W&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,he,0,0,Me.width,Me.height,Ze,Me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,he,pt,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,he,0,0,Me.width,Me.height,Ze,De,Me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,he,pt,Me.width,Me.height,0,Ze,De,Me.data)}}}else{if(le=A.mipmaps,Ge&&At){le.length>0&&qe++;let _e=we(He[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,qe,pt,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Ae){Ge?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,He[_e].width,He[_e].height,Ze,De,He[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,pt,He[_e].width,He[_e].height,0,Ze,De,He[_e].data);for(let he=0;he<le.length;he++){let ze=le[he].image[_e].image;Ge?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,he+1,0,0,ze.width,ze.height,Ze,De,ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,he+1,pt,ze.width,ze.height,0,Ze,De,ze.data)}}else{Ge?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Ze,De,He[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,pt,Ze,De,He[_e]);for(let he=0;he<le.length;he++){let Me=le[he];Ge?W&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,he+1,0,0,Ze,De,Me.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,he+1,pt,Ze,De,Me.image[_e])}}}f(A)&&p(n.TEXTURE_CUBE_MAP),ve.__version=be.version,A.onUpdate&&A.onUpdate(A)}T.__version=A.version}function $(T,A,se,de,be,ve){let Oe=s.convert(se.format,se.colorSpace),Ne=s.convert(se.type),Be=w(se.internalFormat,Oe,Ne,se.colorSpace);if(!i.get(A).__hasExternalTextures){let Ae=Math.max(1,A.width>>ve),He=Math.max(1,A.height>>ve);be===n.TEXTURE_3D||be===n.TEXTURE_2D_ARRAY?t.texImage3D(be,ve,Be,Ae,He,A.depth,0,Oe,Ne,null):t.texImage2D(be,ve,Be,Ae,He,0,Oe,Ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),dt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,de,be,i.get(se).__webglTexture,0,ft(A)):(be===n.TEXTURE_2D||be>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&be<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,de,be,i.get(se).__webglTexture,ve),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(T,A,se){if(n.bindRenderbuffer(n.RENDERBUFFER,T),A.depthBuffer){let de=A.depthTexture,be=de&&de.isDepthTexture?de.type:null,ve=M(A.stencilBuffer,be),Oe=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=ft(A);dt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ne,ve,A.width,A.height):se?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,ve,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ve,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Oe,n.RENDERBUFFER,T)}else{let de=A.textures;for(let be=0;be<de.length;be++){let ve=de[be],Oe=s.convert(ve.format,ve.colorSpace),Ne=s.convert(ve.type),Be=w(ve.internalFormat,Oe,Ne,ve.colorSpace),lt=ft(A);se&&dt(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,Be,A.width,A.height):dt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,Be,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Be,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ue(T,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),j(A.depthTexture,0);let de=i.get(A.depthTexture).__webglTexture,be=ft(A);if(A.depthTexture.format===Is)dt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0,be):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0);else if(A.depthTexture.format===ks)dt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0,be):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function Ee(T){let A=i.get(T),se=T.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==T.depthTexture){let de=T.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),de){let be=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,de.removeEventListener("dispose",be)};de.addEventListener("dispose",be),A.__depthDisposeCallback=be}A.__boundDepthTexture=de}if(T.depthTexture&&!A.__autoAllocateDepthBuffer){if(se)throw new Error("target.depthTexture not supported in Cube render targets");ue(A.__webglFramebuffer,T)}else if(se){A.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[de]),A.__webglDepthbuffer[de]===void 0)A.__webglDepthbuffer[de]=n.createRenderbuffer(),ae(A.__webglDepthbuffer[de],T,!1);else{let be=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=A.__webglDepthbuffer[de];n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,be,n.RENDERBUFFER,ve)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ae(A.__webglDepthbuffer,T,!1);else{let de=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,be),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,be)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(T,A,se){let de=i.get(T);A!==void 0&&$(de.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),se!==void 0&&Ee(T)}function Pe(T){let A=T.texture,se=i.get(T),de=i.get(A);T.addEventListener("dispose",I);let be=T.textures,ve=T.isWebGLCubeRenderTarget===!0,Oe=be.length>1;if(Oe||(de.__webglTexture===void 0&&(de.__webglTexture=n.createTexture()),de.__version=A.version,a.memory.textures++),ve){se.__webglFramebuffer=[];for(let Ne=0;Ne<6;Ne++)if(A.mipmaps&&A.mipmaps.length>0){se.__webglFramebuffer[Ne]=[];for(let Be=0;Be<A.mipmaps.length;Be++)se.__webglFramebuffer[Ne][Be]=n.createFramebuffer()}else se.__webglFramebuffer[Ne]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){se.__webglFramebuffer=[];for(let Ne=0;Ne<A.mipmaps.length;Ne++)se.__webglFramebuffer[Ne]=n.createFramebuffer()}else se.__webglFramebuffer=n.createFramebuffer();if(Oe)for(let Ne=0,Be=be.length;Ne<Be;Ne++){let lt=i.get(be[Ne]);lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&dt(T)===!1){se.__webglMultisampledFramebuffer=n.createFramebuffer(),se.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let Ne=0;Ne<be.length;Ne++){let Be=be[Ne];se.__webglColorRenderbuffer[Ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,se.__webglColorRenderbuffer[Ne]);let lt=s.convert(Be.format,Be.colorSpace),Ae=s.convert(Be.type),He=w(Be.internalFormat,lt,Ae,Be.colorSpace,T.isXRRenderTarget===!0),at=ft(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,at,He,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,se.__webglColorRenderbuffer[Ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(se.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(se.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ve){t.bindTexture(n.TEXTURE_CUBE_MAP,de.__webglTexture),xe(n.TEXTURE_CUBE_MAP,A);for(let Ne=0;Ne<6;Ne++)if(A.mipmaps&&A.mipmaps.length>0)for(let Be=0;Be<A.mipmaps.length;Be++)$(se.__webglFramebuffer[Ne][Be],T,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,Be);else $(se.__webglFramebuffer[Ne],T,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0);f(A)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let Ne=0,Be=be.length;Ne<Be;Ne++){let lt=be[Ne],Ae=i.get(lt);t.bindTexture(n.TEXTURE_2D,Ae.__webglTexture),xe(n.TEXTURE_2D,lt),$(se.__webglFramebuffer,T,lt,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,0),f(lt)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let Ne=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Ne=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ne,de.__webglTexture),xe(Ne,A),A.mipmaps&&A.mipmaps.length>0)for(let Be=0;Be<A.mipmaps.length;Be++)$(se.__webglFramebuffer[Be],T,A,n.COLOR_ATTACHMENT0,Ne,Be);else $(se.__webglFramebuffer,T,A,n.COLOR_ATTACHMENT0,Ne,0);f(A)&&p(Ne),t.unbindTexture()}T.depthBuffer&&Ee(T)}function je(T){let A=T.textures;for(let se=0,de=A.length;se<de;se++){let be=A[se];if(f(be)){let ve=T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Oe=i.get(be).__webglTexture;t.bindTexture(ve,Oe),p(ve),t.unbindTexture()}}}let Ye=[],V=[];function Mt(T){if(T.samples>0){if(dt(T)===!1){let A=T.textures,se=T.width,de=T.height,be=n.COLOR_BUFFER_BIT,ve=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Oe=i.get(T),Ne=A.length>1;if(Ne)for(let Be=0;Be<A.length;Be++)t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Be=0;Be<A.length;Be++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(be|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(be|=n.STENCIL_BUFFER_BIT)),Ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[Be]);let lt=i.get(A[Be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,se,de,0,0,se,de,be,n.NEAREST),c===!0&&(Ye.length=0,V.length=0,Ye.push(n.COLOR_ATTACHMENT0+Be),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Ye.push(ve),V.push(ve),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,V)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ye))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ne)for(let Be=0;Be<A.length;Be++){t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[Be]);let lt=i.get(A[Be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Be,n.TEXTURE_2D,lt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let A=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function ft(T){return Math.min(r.maxSamples,T.samples)}function dt(T){let A=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function me(T){let A=a.render.frame;u.get(T)!==A&&(u.set(T,A),T.update())}function Ie(T,A){let se=T.colorSpace,de=T.format,be=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||se!==Cr&&se!==br&&(Wt.getTransfer(se)===Qt?(de!==wi||be!==nr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",se)),A}function we(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=q,this.resetTextureUnits=S,this.setTexture2D=j,this.setTexture2DArray=L,this.setTexture3D=F,this.setTextureCube=Y,this.rebindTextures=Te,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=$,this.useMultisampledRTT=dt}function i1(n,e){function t(i,r=br){let s,a=Wt.getTransfer(r);if(i===nr)return n.UNSIGNED_BYTE;if(i===Gu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===pf)return n.BYTE;if(i===mf)return n.SHORT;if(i===Aa)return n.UNSIGNED_SHORT;if(i===Hu)return n.INT;if(i===Qr)return n.UNSIGNED_INT;if(i===er)return n.FLOAT;if(i===Ua)return n.HALF_FLOAT;if(i===vf)return n.ALPHA;if(i===xf)return n.RGB;if(i===wi)return n.RGBA;if(i===yf)return n.LUMINANCE;if(i===_f)return n.LUMINANCE_ALPHA;if(i===Is)return n.DEPTH_COMPONENT;if(i===ks)return n.DEPTH_STENCIL;if(i===bf)return n.RED;if(i===qu)return n.RED_INTEGER;if(i===Mf)return n.RG;if(i===Xu)return n.RG_INTEGER;if(i===ju)return n.RGBA_INTEGER;if(i===Lo||i===Do||i===Uo||i===No)if(a===Qt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Lo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Do)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===No)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Lo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Do)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Uo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===No)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oc||i===kc||i===Bc||i===zc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Oc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vc||i===Hc||i===Gc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Vc||i===Hc)return a===Qt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Gc)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Wc||i===qc||i===Xc||i===jc||i===Yc||i===$c||i===Zc||i===Jc||i===Kc||i===Qc||i===eu||i===tu||i===nu||i===iu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Wc)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qc)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xc)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jc)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yc)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$c)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zc)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jc)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kc)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qc)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===eu)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tu)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nu)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===iu)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fo||i===ru||i===su)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Fo)return a===Qt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ru)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===su)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wf||i===au||i===ou||i===lu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Fo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===au)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ou)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Su=class extends Zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ni=class extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}},r1={type:"move"},Ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,i),p=this._getHandJoint(l,v);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),g=.02,x=.005;l.inputState.pinching&&d>g+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=g-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(r1)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ni;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},s1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a1=`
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

}`,Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new si,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Oi({vertexShader:s1,fragmentShader:a1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qt(new Vs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Au=class extends Er{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,g=null,x=null,v=new Eu,f=t.getContextAttributes(),p=null,w=null,M=[],E=[],D=new Nt,I=null,P=new Zn;P.layers.enable(1),P.viewport=new Yt;let N=new Zn;N.layers.enable(2),N.viewport=new Yt;let B=[P,N],b=new Su;b.layers.enable(1),b.layers.enable(2);let S=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let $=M[G];return $===void 0&&($=new Ea,M[G]=$),$.getTargetRaySpace()},this.getControllerGrip=function(G){let $=M[G];return $===void 0&&($=new Ea,M[G]=$),$.getGripSpace()},this.getHand=function(G){let $=M[G];return $===void 0&&($=new Ea,M[G]=$),$.getHandSpace()};function z(G){let $=E.indexOf(G.inputSource);if($===-1)return;let ae=M[$];ae!==void 0&&(ae.update(G.inputSource,G.frame,l||a),ae.dispatchEvent({type:G.type,data:G.inputSource}))}function j(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",L);for(let G=0;G<M.length;G++){let $=E[G];$!==null&&(E[G]=null,M[G].disconnect($))}S=null,q=null,v.reset(),e.setRenderTarget(p),g=null,d=null,h=null,r=null,w=null,Z.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",j),r.addEventListener("inputsourceschange",L),f.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(D),r.renderState.layers===void 0){let $={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,t,$),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),w=new ir(g.framebufferWidth,g.framebufferHeight,{format:wi,type:nr,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}else{let $=null,ae=null,ue=null;f.depth&&(ue=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=f.stencil?ks:Is,ae=f.stencil?Os:Qr);let Ee={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};h=new XRWebGLBinding(r,t),d=h.createProjectionLayer(Ee),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new ir(d.textureWidth,d.textureHeight,{format:wi,type:nr,depthTexture:new Zo(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Z.setContext(r),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function L(G){for(let $=0;$<G.removed.length;$++){let ae=G.removed[$],ue=E.indexOf(ae);ue>=0&&(E[ue]=null,M[ue].disconnect(ae))}for(let $=0;$<G.added.length;$++){let ae=G.added[$],ue=E.indexOf(ae);if(ue===-1){for(let Te=0;Te<M.length;Te++)if(Te>=E.length){E.push(ae),ue=Te;break}else if(E[Te]===null){E[Te]=ae,ue=Te;break}if(ue===-1)break}let Ee=M[ue];Ee&&Ee.connect(ae)}}let F=new Q,Y=new Q;function K(G,$,ae){F.setFromMatrixPosition($.matrixWorld),Y.setFromMatrixPosition(ae.matrixWorld);let ue=F.distanceTo(Y),Ee=$.projectionMatrix.elements,Te=ae.projectionMatrix.elements,Pe=Ee[14]/(Ee[10]-1),je=Ee[14]/(Ee[10]+1),Ye=(Ee[9]+1)/Ee[5],V=(Ee[9]-1)/Ee[5],Mt=(Ee[8]-1)/Ee[0],ft=(Te[8]+1)/Te[0],dt=Pe*Mt,me=Pe*ft,Ie=ue/(-Mt+ft),we=Ie*-Mt;if($.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(we),G.translateZ(Ie),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Ee[10]===-1)G.projectionMatrix.copy($.projectionMatrix),G.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let T=Pe+Ie,A=je+Ie,se=dt-we,de=me+(ue-we),be=Ye*je/A*T,ve=V*je/A*T;G.projectionMatrix.makePerspective(se,de,be,ve,T,A),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function ye(G,$){$===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices($.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let $=G.near,ae=G.far;v.texture!==null&&(v.depthNear>0&&($=v.depthNear),v.depthFar>0&&(ae=v.depthFar)),b.near=N.near=P.near=$,b.far=N.far=P.far=ae,(S!==b.near||q!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),S=b.near,q=b.far);let ue=G.parent,Ee=b.cameras;ye(b,ue);for(let Te=0;Te<Ee.length;Te++)ye(Ee[Te],ue);Ee.length===2?K(b,P,N):b.projectionMatrix.copy(P.projectionMatrix),fe(G,b,ue)};function fe(G,$,ae){ae===null?G.matrix.copy($.matrixWorld):(G.matrix.copy(ae.matrixWorld),G.matrix.invert(),G.matrix.multiply($.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy($.projectionMatrix),G.projectionMatrixInverse.copy($.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=uu*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&g===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=G)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let xe=null;function J(G,$){if(u=$.getViewerPose(l||a),x=$,u!==null){let ae=u.views;g!==null&&(e.setRenderTargetFramebuffer(w,g.framebuffer),e.setRenderTarget(w));let ue=!1;ae.length!==b.cameras.length&&(b.cameras.length=0,ue=!0);for(let Te=0;Te<ae.length;Te++){let Pe=ae[Te],je=null;if(g!==null)je=g.getViewport(Pe);else{let V=h.getViewSubImage(d,Pe);je=V.viewport,Te===0&&(e.setRenderTargetTextures(w,V.colorTexture,d.ignoreDepthValues?void 0:V.depthStencilTexture),e.setRenderTarget(w))}let Ye=B[Te];Ye===void 0&&(Ye=new Zn,Ye.layers.enable(Te),Ye.viewport=new Yt,B[Te]=Ye),Ye.matrix.fromArray(Pe.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(Pe.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(je.x,je.y,je.width,je.height),Te===0&&(b.matrix.copy(Ye.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ue===!0&&b.cameras.push(Ye)}let Ee=r.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")){let Te=h.getDepthInformation(ae[0]);Te&&Te.isValid&&Te.texture&&v.init(e,Te,r.renderState)}}for(let ae=0;ae<M.length;ae++){let ue=E[ae],Ee=M[ae];ue!==null&&Ee!==void 0&&Ee.update(ue,$,l||a)}xe&&xe(G,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),x=null}let Z=new Rf;Z.setAnimationLoop(J),this.setAnimationLoop=function(G){xe=G},this.dispose=function(){}}},Yr=new Fi,o1=new Jt;function l1(n,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function i(f,p){p.color.getRGB(f.fogColor.value,Cf(n)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function r(f,p,w,M,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(f,p):p.isMeshToonMaterial?(s(f,p),h(f,p)):p.isMeshPhongMaterial?(s(f,p),u(f,p)):p.isMeshStandardMaterial?(s(f,p),d(f,p),p.isMeshPhysicalMaterial&&g(f,p,E)):p.isMeshMatcapMaterial?(s(f,p),x(f,p)):p.isMeshDepthMaterial?s(f,p):p.isMeshDistanceMaterial?(s(f,p),v(f,p)):p.isMeshNormalMaterial?s(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?c(f,p,w,M):p.isSpriteMaterial?l(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===On&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===On&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let w=e.get(p),M=w.envMap,E=w.envMapRotation;M&&(f.envMap.value=M,Yr.copy(E),Yr.x*=-1,Yr.y*=-1,Yr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Yr.y*=-1,Yr.z*=-1),f.envMapRotation.value.setFromMatrix4(o1.makeRotationFromEuler(Yr)),f.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function c(f,p,w,M){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*w,f.scale.value=M*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function l(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function u(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function h(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function g(f,p,w){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===On&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=w.texture,f.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,p){p.matcap&&(f.matcap.value=p.matcap)}function v(f,p){let w=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(w.matrixWorld),f.nearDistance.value=w.shadow.camera.near,f.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function c1(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,M){let E=M.program;i.uniformBlockBinding(w,E)}function l(w,M){let E=r[w.id];E===void 0&&(x(w),E=u(w),r[w.id]=E,w.addEventListener("dispose",f));let D=M.program;i.updateUBOMapping(w,D);let I=e.render.frame;s[w.id]!==I&&(d(w),s[w.id]=I)}function u(w){let M=h();w.__bindingPointIndex=M;let E=n.createBuffer(),D=w.__size,I=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,D,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,E),E}function h(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let M=r[w.id],E=w.uniforms,D=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let I=0,P=E.length;I<P;I++){let N=Array.isArray(E[I])?E[I]:[E[I]];for(let B=0,b=N.length;B<b;B++){let S=N[B];if(g(S,I,B,D)===!0){let q=S.__offset,z=Array.isArray(S.value)?S.value:[S.value],j=0;for(let L=0;L<z.length;L++){let F=z[L],Y=v(F);typeof F=="number"||typeof F=="boolean"?(S.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,q+j,S.__data)):F.isMatrix3?(S.__data[0]=F.elements[0],S.__data[1]=F.elements[1],S.__data[2]=F.elements[2],S.__data[3]=0,S.__data[4]=F.elements[3],S.__data[5]=F.elements[4],S.__data[6]=F.elements[5],S.__data[7]=0,S.__data[8]=F.elements[6],S.__data[9]=F.elements[7],S.__data[10]=F.elements[8],S.__data[11]=0):(F.toArray(S.__data,j),j+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,q,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(w,M,E,D){let I=w.value,P=M+"_"+E;if(D[P]===void 0)return typeof I=="number"||typeof I=="boolean"?D[P]=I:D[P]=I.clone(),!0;{let N=D[P];if(typeof I=="number"||typeof I=="boolean"){if(N!==I)return D[P]=I,!0}else if(N.equals(I)===!1)return N.copy(I),!0}return!1}function x(w){let M=w.uniforms,E=0,D=16;for(let P=0,N=M.length;P<N;P++){let B=Array.isArray(M[P])?M[P]:[M[P]];for(let b=0,S=B.length;b<S;b++){let q=B[b],z=Array.isArray(q.value)?q.value:[q.value];for(let j=0,L=z.length;j<L;j++){let F=z[j],Y=v(F),K=E%D,ye=K%Y.boundary,fe=K+ye;E+=ye,fe!==0&&D-fe<Y.storage&&(E+=D-fe),q.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=E,E+=Y.storage}}}let I=E%D;return I>0&&(E+=D-I),w.__size=E,w.__cache={},this}function v(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function f(w){let M=w.target;M.removeEventListener("dispose",f);let E=a.indexOf(M.__bindingPointIndex);a.splice(E,1),n.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(let w in r)n.deleteBuffer(r[w]);a=[],r={},s={}}return{bind:c,update:l,dispose:p}}var Jo=class{constructor(e={}){let{canvas:t=d0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),x=new Int32Array(4),v=null,f=null,p=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ri,this.toneMapping=wr,this.toneMappingExposure=1;let M=this,E=!1,D=0,I=0,P=null,N=-1,B=null,b=new Yt,S=new Yt,q=null,z=new Rt(0),j=0,L=t.width,F=t.height,Y=1,K=null,ye=null,fe=new Yt(0,0,L,F),xe=new Yt(0,0,L,F),J=!1,Z=new Ra,G=!1,$=!1,ae=new Jt,ue=new Jt,Ee=new Q,Te=new Yt,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function Ye(){return P===null?Y:1}let V=i;function Mt(R,ee){return t.getContext(R,ee)}try{let R={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",Me,!1),V===null){let ee="webgl2";if(V=Mt(ee,R),V===null)throw Mt(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ft,dt,me,Ie,we,T,A,se,de,be,ve,Oe,Ne,Be,lt,Ae,He,at,Ze,De,pt,Ge,At,W;function qe(){ft=new Ey(V),ft.init(),Ge=new i1(V,ft),dt=new yy(V,ft,e,Ge),me=new e1(V),dt.reverseDepthBuffer&&me.buffers.depth.setReversed(!0),Ie=new Cy(V),we=new V_,T=new n1(V,ft,me,we,dt,Ge,Ie),A=new by(M),se=new Sy(M),de=new N0(V),At=new vy(V,de),be=new Ay(V,de,Ie,At),ve=new Py(V,be,de,Ie),Ze=new Ry(V,dt,T),Ae=new _y(we),Oe=new z_(M,A,se,ft,dt,At,Ae),Ne=new l1(M,we),Be=new G_,lt=new $_(ft),at=new gy(M,A,se,me,ve,d,c),He=new K_(M,ve,dt),W=new c1(V,Ie,dt,me),De=new xy(V,ft,Ie),pt=new Ty(V,ft,Ie),Ie.programs=Oe.programs,M.capabilities=dt,M.extensions=ft,M.properties=we,M.renderLists=Be,M.shadowMap=He,M.state=me,M.info=Ie}qe();let le=new Au(M,V);this.xr=le,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let R=ft.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ft.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(R){R!==void 0&&(Y=R,this.setSize(L,F,!1))},this.getSize=function(R){return R.set(L,F)},this.setSize=function(R,ee,oe=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=R,F=ee,t.width=Math.floor(R*Y),t.height=Math.floor(ee*Y),oe===!0&&(t.style.width=R+"px",t.style.height=ee+"px"),this.setViewport(0,0,R,ee)},this.getDrawingBufferSize=function(R){return R.set(L*Y,F*Y).floor()},this.setDrawingBufferSize=function(R,ee,oe){L=R,F=ee,Y=oe,t.width=Math.floor(R*oe),t.height=Math.floor(ee*oe),this.setViewport(0,0,R,ee)},this.getCurrentViewport=function(R){return R.copy(b)},this.getViewport=function(R){return R.copy(fe)},this.setViewport=function(R,ee,oe,ce){R.isVector4?fe.set(R.x,R.y,R.z,R.w):fe.set(R,ee,oe,ce),me.viewport(b.copy(fe).multiplyScalar(Y).round())},this.getScissor=function(R){return R.copy(xe)},this.setScissor=function(R,ee,oe,ce){R.isVector4?xe.set(R.x,R.y,R.z,R.w):xe.set(R,ee,oe,ce),me.scissor(S.copy(xe).multiplyScalar(Y).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(R){me.setScissorTest(J=R)},this.setOpaqueSort=function(R){K=R},this.setTransparentSort=function(R){ye=R},this.getClearColor=function(R){return R.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor.apply(at,arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha.apply(at,arguments)},this.clear=function(R=!0,ee=!0,oe=!0){let ce=0;if(R){let ie=!1;if(P!==null){let Ue=P.texture.format;ie=Ue===ju||Ue===Xu||Ue===qu}if(ie){let Ue=P.texture.type,$e=Ue===nr||Ue===Qr||Ue===Aa||Ue===Os||Ue===Gu||Ue===Wu,tt=at.getClearColor(),it=at.getClearAlpha(),ht=tt.r,gt=tt.g,st=tt.b;$e?(g[0]=ht,g[1]=gt,g[2]=st,g[3]=it,V.clearBufferuiv(V.COLOR,0,g)):(x[0]=ht,x[1]=gt,x[2]=st,x[3]=it,V.clearBufferiv(V.COLOR,0,x))}else ce|=V.COLOR_BUFFER_BIT}ee&&(ce|=V.DEPTH_BUFFER_BIT,V.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),oe&&(ce|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Be.dispose(),lt.dispose(),we.dispose(),A.dispose(),se.dispose(),ve.dispose(),At.dispose(),W.dispose(),Oe.dispose(),le.dispose(),le.removeEventListener("sessionstart",ln),le.removeEventListener("sessionend",li),En.stop()};function _e(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let R=Ie.autoReset,ee=He.enabled,oe=He.autoUpdate,ce=He.needsUpdate,ie=He.type;qe(),Ie.autoReset=R,He.enabled=ee,He.autoUpdate=oe,He.needsUpdate=ce,He.type=ie}function Me(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ze(R){let ee=R.target;ee.removeEventListener("dispose",ze),ct(ee)}function ct(R){xt(R),we.remove(R)}function xt(R){let ee=we.get(R).programs;ee!==void 0&&(ee.forEach(function(oe){Oe.releaseProgram(oe)}),R.isShaderMaterial&&Oe.releaseShaderCache(R))}this.renderBufferDirect=function(R,ee,oe,ce,ie,Ue){ee===null&&(ee=Pe);let $e=ie.isMesh&&ie.matrixWorld.determinant()<0,tt=Sl(R,ee,oe,ce,ie);me.setMaterial(ce,$e);let it=oe.index,ht=1;if(ce.wireframe===!0){if(it=be.getWireframeAttribute(oe),it===void 0)return;ht=2}let gt=oe.drawRange,st=oe.attributes.position,Ut=gt.start*ht,jt=(gt.start+gt.count)*ht;Ue!==null&&(Ut=Math.max(Ut,Ue.start*ht),jt=Math.min(jt,(Ue.start+Ue.count)*ht)),it!==null?(Ut=Math.max(Ut,0),jt=Math.min(jt,it.count)):st!=null&&(Ut=Math.max(Ut,0),jt=Math.min(jt,st.count));let $t=jt-Ut;if($t<0||$t===1/0)return;At.setup(ie,ce,tt,oe,it);let Hn,kt=De;if(it!==null&&(Hn=de.get(it),kt=pt,kt.setIndex(Hn)),ie.isMesh)ce.wireframe===!0?(me.setLineWidth(ce.wireframeLinewidth*Ye()),kt.setMode(V.LINES)):kt.setMode(V.TRIANGLES);else if(ie.isLine){let Ke=ce.linewidth;Ke===void 0&&(Ke=1),me.setLineWidth(Ke*Ye()),ie.isLineSegments?kt.setMode(V.LINES):ie.isLineLoop?kt.setMode(V.LINE_LOOP):kt.setMode(V.LINE_STRIP)}else ie.isPoints?kt.setMode(V.POINTS):ie.isSprite&&kt.setMode(V.TRIANGLES);if(ie.isBatchedMesh)if(ie._multiDrawInstances!==null)kt.renderMultiDrawInstances(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount,ie._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))kt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let Ke=ie._multiDrawStarts,xn=ie._multiDrawCounts,Ot=ie._multiDrawCount,Dn=it?de.get(it).bytesPerElement:1,cr=we.get(ce).currentProgram.getUniforms();for(let An=0;An<Ot;An++)cr.setValue(V,"_gl_DrawID",An),kt.render(Ke[An]/Dn,xn[An])}else if(ie.isInstancedMesh)kt.renderInstances(Ut,$t,ie.count);else if(oe.isInstancedBufferGeometry){let Ke=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,xn=Math.min(oe.instanceCount,Ke);kt.renderInstances(Ut,$t,xn)}else kt.render(Ut,$t)};function Qe(R,ee,oe){R.transparent===!0&&R.side===Fn&&R.forceSinglePass===!1?(R.side=On,R.needsUpdate=!0,Ri(R,ee,oe),R.side=Sr,R.needsUpdate=!0,Ri(R,ee,oe),R.side=Fn):Ri(R,ee,oe)}this.compile=function(R,ee,oe=null){oe===null&&(oe=R),f=lt.get(oe),f.init(ee),w.push(f),oe.traverseVisible(function(ie){ie.isLight&&ie.layers.test(ee.layers)&&(f.pushLight(ie),ie.castShadow&&f.pushShadow(ie))}),R!==oe&&R.traverseVisible(function(ie){ie.isLight&&ie.layers.test(ee.layers)&&(f.pushLight(ie),ie.castShadow&&f.pushShadow(ie))}),f.setupLights();let ce=new Set;return R.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Ue=ie.material;if(Ue)if(Array.isArray(Ue))for(let $e=0;$e<Ue.length;$e++){let tt=Ue[$e];Qe(tt,oe,ie),ce.add(tt)}else Qe(Ue,oe,ie),ce.add(Ue)}),w.pop(),f=null,ce},this.compileAsync=function(R,ee,oe=null){let ce=this.compile(R,ee,oe);return new Promise(ie=>{function Ue(){if(ce.forEach(function($e){we.get($e).currentProgram.isReady()&&ce.delete($e)}),ce.size===0){ie(R);return}setTimeout(Ue,10)}ft.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Lt=null;function zt(R){Lt&&Lt(R)}function ln(){En.stop()}function li(){En.start()}let En=new Rf;En.setAnimationLoop(zt),typeof self<"u"&&En.setContext(self),this.setAnimationLoop=function(R){Lt=R,le.setAnimationLoop(R),R===null?En.stop():En.start()},le.addEventListener("sessionstart",ln),le.addEventListener("sessionend",li),this.render=function(R,ee){if(ee!==void 0&&ee.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(ee),ee=le.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,ee,P),f=lt.get(R,w.length),f.init(ee),w.push(f),ue.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),Z.setFromProjectionMatrix(ue),$=this.localClippingEnabled,G=Ae.init(this.clippingPlanes,$),v=Be.get(R,p.length),v.init(),p.push(v),le.enabled===!0&&le.isPresenting===!0){let Ue=M.xr.getDepthSensingMesh();Ue!==null&&gi(Ue,ee,-1/0,M.sortObjects)}gi(R,ee,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(K,ye),je=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,je&&at.addToRenderList(v,R),this.info.render.frame++,G===!0&&Ae.beginShadows();let oe=f.state.shadowsArray;He.render(oe,R,ee),G===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let ce=v.opaque,ie=v.transmissive;if(f.setupLights(),ee.isArrayCamera){let Ue=ee.cameras;if(ie.length>0)for(let $e=0,tt=Ue.length;$e<tt;$e++){let it=Ue[$e];xi(ce,ie,R,it)}je&&at.render(R);for(let $e=0,tt=Ue.length;$e<tt;$e++){let it=Ue[$e];vi(v,R,it,it.viewport)}}else ie.length>0&&xi(ce,ie,R,ee),je&&at.render(R),vi(v,R,ee);P!==null&&(T.updateMultisampleRenderTarget(P),T.updateRenderTargetMipmap(P)),R.isScene===!0&&R.onAfterRender(M,R,ee),At.resetDefaultState(),N=-1,B=null,w.pop(),w.length>0?(f=w[w.length-1],G===!0&&Ae.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function gi(R,ee,oe,ce){if(R.visible===!1)return;if(R.layers.test(ee.layers)){if(R.isGroup)oe=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(ee);else if(R.isLight)f.pushLight(R),R.castShadow&&f.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Z.intersectsSprite(R)){ce&&Te.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ue);let $e=ve.update(R),tt=R.material;tt.visible&&v.push(R,$e,tt,oe,Te.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Z.intersectsObject(R))){let $e=ve.update(R),tt=R.material;if(ce&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Te.copy(R.boundingSphere.center)):($e.boundingSphere===null&&$e.computeBoundingSphere(),Te.copy($e.boundingSphere.center)),Te.applyMatrix4(R.matrixWorld).applyMatrix4(ue)),Array.isArray(tt)){let it=$e.groups;for(let ht=0,gt=it.length;ht<gt;ht++){let st=it[ht],Ut=tt[st.materialIndex];Ut&&Ut.visible&&v.push(R,$e,Ut,oe,Te.z,st)}}else tt.visible&&v.push(R,$e,tt,oe,Te.z,null)}}let Ue=R.children;for(let $e=0,tt=Ue.length;$e<tt;$e++)gi(Ue[$e],ee,oe,ce)}function vi(R,ee,oe,ce){let ie=R.opaque,Ue=R.transmissive,$e=R.transparent;f.setupLightsView(oe),G===!0&&Ae.setGlobalState(M.clippingPlanes,oe),ce&&me.viewport(b.copy(ce)),ie.length>0&&vn(ie,ee,oe),Ue.length>0&&vn(Ue,ee,oe),$e.length>0&&vn($e,ee,oe),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function xi(R,ee,oe,ce){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ce.id]===void 0&&(f.state.transmissionRenderTarget[ce.id]=new ir(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?Ua:nr,minFilter:Kr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));let Ue=f.state.transmissionRenderTarget[ce.id],$e=ce.viewport||b;Ue.setSize($e.z,$e.w);let tt=M.getRenderTarget();M.setRenderTarget(Ue),M.getClearColor(z),j=M.getClearAlpha(),j<1&&M.setClearColor(16777215,.5),M.clear(),je&&at.render(oe);let it=M.toneMapping;M.toneMapping=wr;let ht=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),f.setupLightsView(ce),G===!0&&Ae.setGlobalState(M.clippingPlanes,ce),vn(R,oe,ce),T.updateMultisampleRenderTarget(Ue),T.updateRenderTargetMipmap(Ue),ft.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let st=0,Ut=ee.length;st<Ut;st++){let jt=ee[st],$t=jt.object,Hn=jt.geometry,kt=jt.material,Ke=jt.group;if(kt.side===Fn&&$t.layers.test(ce.layers)){let xn=kt.side;kt.side=On,kt.needsUpdate=!0,or($t,oe,ce,Hn,kt,Ke),kt.side=xn,kt.needsUpdate=!0,gt=!0}}gt===!0&&(T.updateMultisampleRenderTarget(Ue),T.updateRenderTargetMipmap(Ue))}M.setRenderTarget(tt),M.setClearColor(z,j),ht!==void 0&&(ce.viewport=ht),M.toneMapping=it}function vn(R,ee,oe){let ce=ee.isScene===!0?ee.overrideMaterial:null;for(let ie=0,Ue=R.length;ie<Ue;ie++){let $e=R[ie],tt=$e.object,it=$e.geometry,ht=ce===null?$e.material:ce,gt=$e.group;tt.layers.test(oe.layers)&&or(tt,ee,oe,it,ht,gt)}}function or(R,ee,oe,ce,ie,Ue){R.onBeforeRender(M,ee,oe,ce,ie,Ue),R.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ie.onBeforeRender(M,ee,oe,ce,R,Ue),ie.transparent===!0&&ie.side===Fn&&ie.forceSinglePass===!1?(ie.side=On,ie.needsUpdate=!0,M.renderBufferDirect(oe,ee,ce,ie,R,Ue),ie.side=Sr,ie.needsUpdate=!0,M.renderBufferDirect(oe,ee,ce,ie,R,Ue),ie.side=Fn):M.renderBufferDirect(oe,ee,ce,ie,R,Ue),R.onAfterRender(M,ee,oe,ce,ie,Ue)}function Ri(R,ee,oe){ee.isScene!==!0&&(ee=Pe);let ce=we.get(R),ie=f.state.lights,Ue=f.state.shadowsArray,$e=ie.state.version,tt=Oe.getParameters(R,ie.state,Ue,ee,oe),it=Oe.getProgramCacheKey(tt),ht=ce.programs;ce.environment=R.isMeshStandardMaterial?ee.environment:null,ce.fog=ee.fog,ce.envMap=(R.isMeshStandardMaterial?se:A).get(R.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&R.envMap===null?ee.environmentRotation:R.envMapRotation,ht===void 0&&(R.addEventListener("dispose",ze),ht=new Map,ce.programs=ht);let gt=ht.get(it);if(gt!==void 0){if(ce.currentProgram===gt&&ce.lightsStateVersion===$e)return qa(R,tt),gt}else tt.uniforms=Oe.getUniforms(R),R.onBeforeCompile(tt,M),gt=Oe.acquireProgram(tt,it),ht.set(it,gt),ce.uniforms=tt.uniforms;let st=ce.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(st.clippingPlanes=Ae.uniform),qa(R,tt),ce.needsLights=Al(R),ce.lightsStateVersion=$e,ce.needsLights&&(st.ambientLightColor.value=ie.state.ambient,st.lightProbe.value=ie.state.probe,st.directionalLights.value=ie.state.directional,st.directionalLightShadows.value=ie.state.directionalShadow,st.spotLights.value=ie.state.spot,st.spotLightShadows.value=ie.state.spotShadow,st.rectAreaLights.value=ie.state.rectArea,st.ltc_1.value=ie.state.rectAreaLTC1,st.ltc_2.value=ie.state.rectAreaLTC2,st.pointLights.value=ie.state.point,st.pointLightShadows.value=ie.state.pointShadow,st.hemisphereLights.value=ie.state.hemi,st.directionalShadowMap.value=ie.state.directionalShadowMap,st.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,st.spotShadowMap.value=ie.state.spotShadowMap,st.spotLightMatrix.value=ie.state.spotLightMatrix,st.spotLightMap.value=ie.state.spotLightMap,st.pointShadowMap.value=ie.state.pointShadowMap,st.pointShadowMatrix.value=ie.state.pointShadowMatrix),ce.currentProgram=gt,ce.uniformsList=null,gt}function lr(R){if(R.uniformsList===null){let ee=R.currentProgram.getUniforms();R.uniformsList=Ds.seqWithValue(ee.seq,R.uniforms)}return R.uniformsList}function qa(R,ee){let oe=we.get(R);oe.outputColorSpace=ee.outputColorSpace,oe.batching=ee.batching,oe.batchingColor=ee.batchingColor,oe.instancing=ee.instancing,oe.instancingColor=ee.instancingColor,oe.instancingMorph=ee.instancingMorph,oe.skinning=ee.skinning,oe.morphTargets=ee.morphTargets,oe.morphNormals=ee.morphNormals,oe.morphColors=ee.morphColors,oe.morphTargetsCount=ee.morphTargetsCount,oe.numClippingPlanes=ee.numClippingPlanes,oe.numIntersection=ee.numClipIntersection,oe.vertexAlphas=ee.vertexAlphas,oe.vertexTangents=ee.vertexTangents,oe.toneMapping=ee.toneMapping}function Sl(R,ee,oe,ce,ie){ee.isScene!==!0&&(ee=Pe),T.resetTextureUnits();let Ue=ee.fog,$e=ce.isMeshStandardMaterial?ee.environment:null,tt=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Cr,it=(ce.isMeshStandardMaterial?se:A).get(ce.envMap||$e),ht=ce.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,gt=!!oe.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),st=!!oe.morphAttributes.position,Ut=!!oe.morphAttributes.normal,jt=!!oe.morphAttributes.color,$t=wr;ce.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&($t=M.toneMapping);let Hn=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,kt=Hn!==void 0?Hn.length:0,Ke=we.get(ce),xn=f.state.lights;if(G===!0&&($===!0||R!==B)){let Xn=R===B&&ce.id===N;Ae.setState(ce,R,Xn)}let Ot=!1;ce.version===Ke.__version?(Ke.needsLights&&Ke.lightsStateVersion!==xn.state.version||Ke.outputColorSpace!==tt||ie.isBatchedMesh&&Ke.batching===!1||!ie.isBatchedMesh&&Ke.batching===!0||ie.isBatchedMesh&&Ke.batchingColor===!0&&ie.colorTexture===null||ie.isBatchedMesh&&Ke.batchingColor===!1&&ie.colorTexture!==null||ie.isInstancedMesh&&Ke.instancing===!1||!ie.isInstancedMesh&&Ke.instancing===!0||ie.isSkinnedMesh&&Ke.skinning===!1||!ie.isSkinnedMesh&&Ke.skinning===!0||ie.isInstancedMesh&&Ke.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Ke.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Ke.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Ke.instancingMorph===!1&&ie.morphTexture!==null||Ke.envMap!==it||ce.fog===!0&&Ke.fog!==Ue||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==Ae.numPlanes||Ke.numIntersection!==Ae.numIntersection)||Ke.vertexAlphas!==ht||Ke.vertexTangents!==gt||Ke.morphTargets!==st||Ke.morphNormals!==Ut||Ke.morphColors!==jt||Ke.toneMapping!==$t||Ke.morphTargetsCount!==kt)&&(Ot=!0):(Ot=!0,Ke.__version=ce.version);let Dn=Ke.currentProgram;Ot===!0&&(Dn=Ri(ce,ee,ie));let cr=!1,An=!1,na=!1,rn=Dn.getUniforms(),Pi=Ke.uniforms;if(me.useProgram(Dn.program)&&(cr=!0,An=!0,na=!0),ce.id!==N&&(N=ce.id,An=!0),cr||B!==R){dt.reverseDepthBuffer?(ae.copy(R.projectionMatrix),p0(ae),m0(ae),rn.setValue(V,"projectionMatrix",ae)):rn.setValue(V,"projectionMatrix",R.projectionMatrix),rn.setValue(V,"viewMatrix",R.matrixWorldInverse);let Xn=rn.map.cameraPosition;Xn!==void 0&&Xn.setValue(V,Ee.setFromMatrixPosition(R.matrixWorld)),dt.logarithmicDepthBuffer&&rn.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&rn.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),B!==R&&(B=R,An=!0,na=!0)}if(ie.isSkinnedMesh){rn.setOptional(V,ie,"bindMatrix"),rn.setOptional(V,ie,"bindMatrixInverse");let Xn=ie.skeleton;Xn&&(Xn.boneTexture===null&&Xn.computeBoneTexture(),rn.setValue(V,"boneTexture",Xn.boneTexture,T))}ie.isBatchedMesh&&(rn.setOptional(V,ie,"batchingTexture"),rn.setValue(V,"batchingTexture",ie._matricesTexture,T),rn.setOptional(V,ie,"batchingIdTexture"),rn.setValue(V,"batchingIdTexture",ie._indirectTexture,T),rn.setOptional(V,ie,"batchingColorTexture"),ie._colorsTexture!==null&&rn.setValue(V,"batchingColorTexture",ie._colorsTexture,T));let Ur=oe.morphAttributes;if((Ur.position!==void 0||Ur.normal!==void 0||Ur.color!==void 0)&&Ze.update(ie,oe,Dn),(An||Ke.receiveShadow!==ie.receiveShadow)&&(Ke.receiveShadow=ie.receiveShadow,rn.setValue(V,"receiveShadow",ie.receiveShadow)),ce.isMeshGouraudMaterial&&ce.envMap!==null&&(Pi.envMap.value=it,Pi.flipEnvMap.value=it.isCubeTexture&&it.isRenderTargetTexture===!1?-1:1),ce.isMeshStandardMaterial&&ce.envMap===null&&ee.environment!==null&&(Pi.envMapIntensity.value=ee.environmentIntensity),An&&(rn.setValue(V,"toneMappingExposure",M.toneMappingExposure),Ke.needsLights&&El(Pi,na),Ue&&ce.fog===!0&&Ne.refreshFogUniforms(Pi,Ue),Ne.refreshMaterialUniforms(Pi,ce,Y,F,f.state.transmissionRenderTarget[R.id]),Ds.upload(V,lr(Ke),Pi,T)),ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(Ds.upload(V,lr(Ke),Pi,T),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&rn.setValue(V,"center",ie.center),rn.setValue(V,"modelViewMatrix",ie.modelViewMatrix),rn.setValue(V,"normalMatrix",ie.normalMatrix),rn.setValue(V,"modelMatrix",ie.matrixWorld),ce.isShaderMaterial||ce.isRawShaderMaterial){let Xn=ce.uniformsGroups;for(let hs=0,Tl=Xn.length;hs<Tl;hs++){let Xa=Xn[hs];W.update(Xa,Dn),W.bind(Xa,Dn)}}return Dn}function El(R,ee){R.ambientLightColor.needsUpdate=ee,R.lightProbe.needsUpdate=ee,R.directionalLights.needsUpdate=ee,R.directionalLightShadows.needsUpdate=ee,R.pointLights.needsUpdate=ee,R.pointLightShadows.needsUpdate=ee,R.spotLights.needsUpdate=ee,R.spotLightShadows.needsUpdate=ee,R.rectAreaLights.needsUpdate=ee,R.hemisphereLights.needsUpdate=ee}function Al(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(R,ee,oe){we.get(R.texture).__webglTexture=ee,we.get(R.depthTexture).__webglTexture=oe;let ce=we.get(R);ce.__hasExternalTextures=!0,ce.__autoAllocateDepthBuffer=oe===void 0,ce.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ce.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,ee){let oe=we.get(R);oe.__webglFramebuffer=ee,oe.__useDefaultFramebuffer=ee===void 0},this.setRenderTarget=function(R,ee=0,oe=0){P=R,D=ee,I=oe;let ce=!0,ie=null,Ue=!1,$e=!1;if(R){let it=we.get(R);if(it.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(V.FRAMEBUFFER,null),ce=!1;else if(it.__webglFramebuffer===void 0)T.setupRenderTarget(R);else if(it.__hasExternalTextures)T.rebindTextures(R,we.get(R.texture).__webglTexture,we.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let st=R.depthTexture;if(it.__boundDepthTexture!==st){if(st!==null&&we.has(st)&&(R.width!==st.image.width||R.height!==st.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(R)}}let ht=R.texture;(ht.isData3DTexture||ht.isDataArrayTexture||ht.isCompressedArrayTexture)&&($e=!0);let gt=we.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(gt[ee])?ie=gt[ee][oe]:ie=gt[ee],Ue=!0):R.samples>0&&T.useMultisampledRTT(R)===!1?ie=we.get(R).__webglMultisampledFramebuffer:Array.isArray(gt)?ie=gt[oe]:ie=gt,b.copy(R.viewport),S.copy(R.scissor),q=R.scissorTest}else b.copy(fe).multiplyScalar(Y).floor(),S.copy(xe).multiplyScalar(Y).floor(),q=J;if(me.bindFramebuffer(V.FRAMEBUFFER,ie)&&ce&&me.drawBuffers(R,ie),me.viewport(b),me.scissor(S),me.setScissorTest(q),Ue){let it=we.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+ee,it.__webglTexture,oe)}else if($e){let it=we.get(R.texture),ht=ee||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,it.__webglTexture,oe||0,ht)}N=-1},this.readRenderTargetPixels=function(R,ee,oe,ce,ie,Ue,$e){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&$e!==void 0&&(tt=tt[$e]),tt){me.bindFramebuffer(V.FRAMEBUFFER,tt);try{let it=R.texture,ht=it.format,gt=it.type;if(!dt.textureFormatReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!dt.textureTypeReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=R.width-ce&&oe>=0&&oe<=R.height-ie&&V.readPixels(ee,oe,ce,ie,Ge.convert(ht),Ge.convert(gt),Ue)}finally{let it=P!==null?we.get(P).__webglFramebuffer:null;me.bindFramebuffer(V.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(R,ee,oe,ce,ie,Ue,$e){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let tt=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&$e!==void 0&&(tt=tt[$e]),tt){let it=R.texture,ht=it.format,gt=it.type;if(!dt.textureFormatReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!dt.textureTypeReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ee>=0&&ee<=R.width-ce&&oe>=0&&oe<=R.height-ie){me.bindFramebuffer(V.FRAMEBUFFER,tt);let st=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,st),V.bufferData(V.PIXEL_PACK_BUFFER,Ue.byteLength,V.STREAM_READ),V.readPixels(ee,oe,ce,ie,Ge.convert(ht),Ge.convert(gt),0);let Ut=P!==null?we.get(P).__webglFramebuffer:null;me.bindFramebuffer(V.FRAMEBUFFER,Ut);let jt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await f0(V,jt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,st),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ue),V.deleteBuffer(st),V.deleteSync(jt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,ee=null,oe=0){R.isTexture!==!0&&(Oo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ee=arguments[0]||null,R=arguments[1]);let ce=Math.pow(2,-oe),ie=Math.floor(R.image.width*ce),Ue=Math.floor(R.image.height*ce),$e=ee!==null?ee.x:0,tt=ee!==null?ee.y:0;T.setTexture2D(R,0),V.copyTexSubImage2D(V.TEXTURE_2D,oe,0,0,$e,tt,ie,Ue),me.unbindTexture()},this.copyTextureToTexture=function(R,ee,oe=null,ce=null,ie=0){R.isTexture!==!0&&(Oo("WebGLRenderer: copyTextureToTexture function signature has changed."),ce=arguments[0]||null,R=arguments[1],ee=arguments[2],ie=arguments[3]||0,oe=null);let Ue,$e,tt,it,ht,gt;oe!==null?(Ue=oe.max.x-oe.min.x,$e=oe.max.y-oe.min.y,tt=oe.min.x,it=oe.min.y):(Ue=R.image.width,$e=R.image.height,tt=0,it=0),ce!==null?(ht=ce.x,gt=ce.y):(ht=0,gt=0);let st=Ge.convert(ee.format),Ut=Ge.convert(ee.type);T.setTexture2D(ee,0),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,ee.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,ee.unpackAlignment);let jt=V.getParameter(V.UNPACK_ROW_LENGTH),$t=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Hn=V.getParameter(V.UNPACK_SKIP_PIXELS),kt=V.getParameter(V.UNPACK_SKIP_ROWS),Ke=V.getParameter(V.UNPACK_SKIP_IMAGES),xn=R.isCompressedTexture?R.mipmaps[ie]:R.image;V.pixelStorei(V.UNPACK_ROW_LENGTH,xn.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,xn.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,tt),V.pixelStorei(V.UNPACK_SKIP_ROWS,it),R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,ie,ht,gt,Ue,$e,st,Ut,xn.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,ie,ht,gt,xn.width,xn.height,st,xn.data):V.texSubImage2D(V.TEXTURE_2D,ie,ht,gt,Ue,$e,st,Ut,xn),V.pixelStorei(V.UNPACK_ROW_LENGTH,jt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,$t),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Hn),V.pixelStorei(V.UNPACK_SKIP_ROWS,kt),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ke),ie===0&&ee.generateMipmaps&&V.generateMipmap(V.TEXTURE_2D),me.unbindTexture()},this.copyTextureToTexture3D=function(R,ee,oe=null,ce=null,ie=0){R.isTexture!==!0&&(Oo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),oe=arguments[0]||null,ce=arguments[1]||null,R=arguments[2],ee=arguments[3],ie=arguments[4]||0);let Ue,$e,tt,it,ht,gt,st,Ut,jt,$t=R.isCompressedTexture?R.mipmaps[ie]:R.image;oe!==null?(Ue=oe.max.x-oe.min.x,$e=oe.max.y-oe.min.y,tt=oe.max.z-oe.min.z,it=oe.min.x,ht=oe.min.y,gt=oe.min.z):(Ue=$t.width,$e=$t.height,tt=$t.depth,it=0,ht=0,gt=0),ce!==null?(st=ce.x,Ut=ce.y,jt=ce.z):(st=0,Ut=0,jt=0);let Hn=Ge.convert(ee.format),kt=Ge.convert(ee.type),Ke;if(ee.isData3DTexture)T.setTexture3D(ee,0),Ke=V.TEXTURE_3D;else if(ee.isDataArrayTexture||ee.isCompressedArrayTexture)T.setTexture2DArray(ee,0),Ke=V.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,ee.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,ee.unpackAlignment);let xn=V.getParameter(V.UNPACK_ROW_LENGTH),Ot=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Dn=V.getParameter(V.UNPACK_SKIP_PIXELS),cr=V.getParameter(V.UNPACK_SKIP_ROWS),An=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,$t.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,$t.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,it),V.pixelStorei(V.UNPACK_SKIP_ROWS,ht),V.pixelStorei(V.UNPACK_SKIP_IMAGES,gt),R.isDataTexture||R.isData3DTexture?V.texSubImage3D(Ke,ie,st,Ut,jt,Ue,$e,tt,Hn,kt,$t.data):ee.isCompressedArrayTexture?V.compressedTexSubImage3D(Ke,ie,st,Ut,jt,Ue,$e,tt,Hn,$t.data):V.texSubImage3D(Ke,ie,st,Ut,jt,Ue,$e,tt,Hn,kt,$t),V.pixelStorei(V.UNPACK_ROW_LENGTH,xn),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ot),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Dn),V.pixelStorei(V.UNPACK_SKIP_ROWS,cr),V.pixelStorei(V.UNPACK_SKIP_IMAGES,An),ie===0&&ee.generateMipmaps&&V.generateMipmap(Ke),me.unbindTexture()},this.initRenderTarget=function(R){we.get(R).__webglFramebuffer===void 0&&T.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?T.setTextureCube(R,0):R.isData3DTexture?T.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?T.setTexture2DArray(R,0):T.setTexture2D(R,0),me.unbindTexture()},this.resetState=function(){D=0,I=0,P=null,me.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Yu?"display-p3":"srgb",t.unpackColorSpace=Wt.workingColorSpace===ol?"display-p3":"srgb"}};var Ws=class extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var qs=class extends Tr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ko=new Q,Qo=new Q,tf=new Jt,Ma=new Ta,Co=new Bs,bc=new Q,nf=new Q,Pa=class extends kn{constructor(e=new Bn,t=new qs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Ko.fromBufferAttribute(t,r-1),Qo.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Ko.distanceTo(Qo);e.setAttribute("lineDistance",new pn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Co.copy(i.boundingSphere),Co.applyMatrix4(r),Co.radius+=s,e.ray.intersectsSphere(Co)===!1)return;tf.copy(r).invert(),Ma.copy(e.ray).applyMatrix4(tf);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let g=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let v=g,f=x-1;v<f;v+=l){let p=u.getX(v),w=u.getX(v+1),M=Ro(this,e,Ma,c,p,w);M&&t.push(M)}if(this.isLineLoop){let v=u.getX(x-1),f=u.getX(g),p=Ro(this,e,Ma,c,v,f);p&&t.push(p)}}else{let g=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let v=g,f=x-1;v<f;v+=l){let p=Ro(this,e,Ma,c,v,v+1);p&&t.push(p)}if(this.isLineLoop){let v=Ro(this,e,Ma,c,x-1,g);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Ro(n,e,t,i,r,s){let a=n.geometry.attributes.position;if(Ko.fromBufferAttribute(a,r),Qo.fromBufferAttribute(a,s),t.distanceSqToSegment(Ko,Qo,bc,nf)>i)return;bc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(bc);if(!(c<e.near||c>e.far))return{distance:c,point:nf.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var rf=new Q,sf=new Q,Tu=class extends Pa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)rf.fromBufferAttribute(t,r),sf.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+rf.distanceTo(sf);e.setAttribute("lineDistance",new pn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ia=class extends si{constructor(e,t,i,r,s,a,o,c,l){super(e,t,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var el=class n extends Bn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new Q,d=new Q,g=[],x=[],v=[],f=[];for(let p=0;p<=i;p++){let w=[],M=p/i,E=0;p===0&&a===0?E=.5/t:p===i&&c===Math.PI&&(E=-.5/t);for(let D=0;D<=t;D++){let I=D/t;h.x=-e*Math.cos(r+I*s)*Math.sin(a+M*o),h.y=e*Math.cos(a+M*o),h.z=e*Math.sin(r+I*s)*Math.sin(a+M*o),x.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),f.push(I+E,1-M),w.push(l++)}u.push(w)}for(let p=0;p<i;p++)for(let w=0;w<t;w++){let M=u[p][w+1],E=u[p][w],D=u[p+1][w],I=u[p+1][w+1];(p!==0||a>0)&&g.push(M,E,I),(p!==i-1||c<Math.PI)&&g.push(E,D,I)}this.setIndex(g),this.setAttribute("position",new pn(x,3)),this.setAttribute("normal",new pn(v,3)),this.setAttribute("uv",new pn(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ts=class extends Tr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sf,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Po(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function u1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Xs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Cu=class extends Xs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cd,endingEnd:cd}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ud:s=e,o=2*t-i;break;case hd:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case ud:a=e,c=2*i-t;break;case hd:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,g=this._weightNext,x=(i-t)/(r-t),v=x*x,f=v*x,p=-d*f+2*d*v-d*x,w=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*x+1,M=(-1-g)*f+(1.5+g)*v+.5*x,E=g*f-g*v;for(let D=0;D!==o;++D)s[D]=p*a[u+D]+w*a[l+D]+M*a[c+D]+E*a[h+D];return s}},Ru=class extends Xs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(r-t),h=1-u;for(let d=0;d!==o;++d)s[d]=a[l+d]*h+a[c+d]*u;return s}},Pu=class extends Xs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Si=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Po(t,this.TimeBufferType),this.values=Po(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Po(e.times,Array),values:Po(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Pu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ru(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ko:t=this.InterpolantFactoryMethodDiscrete;break;case cu:t=this.InterpolantFactoryMethodLinear;break;case ql:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ko;case this.InterpolantFactoryMethodLinear:return cu;case this.InterpolantFactoryMethodSmooth:return ql}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&u1(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ql,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)c=!0;else{let h=o*i,d=h-i,g=h+i;for(let x=0;x!==i;++x){let v=t[h+x];if(v!==t[d+x]||v!==t[g+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let g=0;g!==i;++g)t[d+g]=t[h+g]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Si.prototype.TimeBufferType=Float32Array;Si.prototype.ValueBufferType=Float32Array;Si.prototype.DefaultInterpolation=cu;var ns=class extends Si{constructor(e,t,i){super(e,t,i)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=ko;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Iu=class extends Si{};Iu.prototype.ValueTypeName="color";var Lu=class extends Si{};Lu.prototype.ValueTypeName="number";var Du=class extends Xs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let u=l+o;l!==u;l+=4)Ar.slerpFlat(s,0,a,l-o,a,l,c);return s}},tl=class extends Si{InterpolantFactoryMethodLinear(e){return new Du(this.times,this.values,this.getValueSize(),e)}};tl.prototype.ValueTypeName="quaternion";tl.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Si{constructor(e,t,i){super(e,t,i)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=ko;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Uu=class extends Si{};Uu.prototype.ValueTypeName="vector";var Nu=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let g=l[h],x=l[h+1];if(g.global&&(g.lastIndex=0),g.test(u))return x}return null}}},h1=new Nu,Fu=class{constructor(e){this.manager=e!==void 0?e:h1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Fu.DEFAULT_MATERIAL_NAME="__DEFAULT";var La=class extends kn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},nl=class extends La{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Mc=new Jt,af=new Q,of=new Q,il=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ra,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;af.setFromMatrixPosition(e.matrixWorld),t.position.copy(af),of.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(of),t.updateMatrixWorld(),Mc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Mc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var lf=new Jt,wa=new Q,wc=new Q,Ou=class extends il{constructor(){super(new Zn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Nt(4,2),this._viewportCount=6,this._viewports=[new Yt(2,1,1,1),new Yt(0,1,1,1),new Yt(3,1,1,1),new Yt(1,1,1,1),new Yt(3,0,1,1),new Yt(1,0,1,1)],this._cubeDirections=[new Q(1,0,0),new Q(-1,0,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,1,0),new Q(0,-1,0)],this._cubeUps=[new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,0,1),new Q(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),wa.setFromMatrixPosition(e.matrixWorld),i.position.copy(wa),wc.copy(i.position),wc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(wc),i.updateMatrixWorld(),r.makeTranslation(-wa.x,-wa.y,-wa.z),lf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lf)}},rl=class extends La{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Ou}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ku=class extends il{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Da=class extends La{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.target=new kn,this.shadow=new ku}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Zu="\\[\\]\\.:\\/",d1=new RegExp("["+Zu+"]","g"),Ju="[^"+Zu+"]",f1="[^"+Zu.replace("\\.","")+"]",p1=/((?:WC+[\/:])*)/.source.replace("WC",Ju),m1=/(WCOD+)?/.source.replace("WCOD",f1),g1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ju),v1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ju),x1=new RegExp("^"+p1+m1+g1+v1+"$"),y1=["material","materials","bones","map"],Bu=class{constructor(e,t,i){let r=i||tn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},tn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(d1,"")}static parseTrackName(e){let t=x1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);y1.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=Bu;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lb=new Float32Array(1);var cf=new Jt,rs=class{constructor(e,t,i=0,r=1/0){this.ray=new Ta(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ca,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cf),this}intersectObject(e,t=!0,i=[]){return zu(e,this,i,t),i.sort(uf),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)zu(e[r],this,i,t);return i.sort(uf),i}};function uf(n,e){return n.distance-e.distance}function zu(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)zu(s[a],e,t,!0)}}var Io=new di,sl=class extends Tu{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),s=new Bn;s.setIndex(new Rn(i,1)),s.setAttribute("position",new Rn(r,3)),super(s,new qs({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&Io.setFromObject(this.object),Io.isEmpty())return;let t=Io.min,i=Io.max,r=this.geometry.attributes.position,s=r.array;s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=t.x,s[4]=i.y,s[5]=i.z,s[6]=t.x,s[7]=t.y,s[8]=i.z,s[9]=i.x,s[10]=t.y,s[11]=i.z,s[12]=i.x,s[13]=i.y,s[14]=t.z,s[15]=t.x,s[16]=i.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=i.x,s[22]=t.y,s[23]=t.z,r.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var Ys=(n,e,t)=>pa(n,e,Object.entries(t)),rr=Math.PI/180,ki=n=>+n.toFixed(3),_1=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),ss=(n,e,t)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+n+'mm" height="'+e+'mm" viewBox="0 0 '+n+" "+e+'">'+t+"</svg>";function Ku(){let n=yt("date"),e=Date.parse(yt("fromDay")),t=Date.parse(yt("toDay"));if(yt("period")==="day")return[n];if(yt("period")==="range"){if(!(e<=t))throw Error("Revisa las fechas del intervalo.");return Array.from({length:13},(i,r)=>new Date(e+(t-e)*r/12).toISOString().slice(0,10))}return Array.from({length:12},(i,r)=>n.slice(0,4)+"-"+String(r+1).padStart(2,"0")+"-21")}function Qu(n,e,t,i){let[r,s,a]=n.local,o=s*s+a*a;if(o<1e-8||n.alt<=0||s<=0)return null;let c=(i*a+Math.sqrt(Math.max(0,i*i*a*a+o*(e*e-i*i))))/o;return[t-r*c,Math.atan2(i-a*c,s*c)/rr]}function b1({m:n,times:e,position:t,mode:i}){let r=Math.max(cn("radius"),Math.ceil(n.radius+3)),s=cn("margin"),a=[],o=i==="calendar"?[720]:e;for(let h of Ku())for(let d of o){let g=t(d,Kt(h));for(let x of[-1,1])for(let v=-6;v<=6;v++){let f=Qu(g,r,x*(n.cols*n.axial/2),v/6*n.rows*n.pitch/2);f&&a.push(f)}}if(!a.length)throw Error("No hay proyecci\xF3n frontal en las muestras elegidas.");let c=Math.min(354,Math.ceil(a.reduce((h,d)=>Math.max(h,Math.abs(d[1])*2),15)+2*s/r/rr)),l=Array.from({length:41},(h,d)=>{let g=(d/40-.5)*c,x=a.filter(p=>Math.abs(g-p[1])<c/40+8+s/r/rr);x.length||(x=[a.reduce((p,w)=>Math.abs(p[1]-g)<Math.abs(w[1]-g)?p:w)]);let v=x.reduce((p,w)=>Math.min(p,w[0]),1/0)-s,f=x.reduce((p,w)=>Math.max(p,w[0]),-1/0)+s;return[ki((v+f)/2),ki(Math.max(n.length*.55,f-v))]}),u=Math.max(...l.map(([h,d])=>2*Math.abs(h)+d));if(u>cn("maxSpan"))throw Error("La envolvente necesita "+Math.ceil(u)+" mm. Ampl\xEDa el l\xEDmite, reduce el radio o acorta el horario.");Ve("radius").value=r,Ve("aperture").value=c;for(let h of["rx","ry","rz","tilt"])Ve(h).value=0;return["orbit","sella","petal","double"].includes(yt("receiver"))||(Ve("receiver").value="orbit"),Ve("envelope").value=JSON.stringify({rows:l,width:u}),a.length+" puntos \xB7 "+Ku().length+" fechas \xB7 extensi\xF3n axial de referencia "+u.toFixed(1)+" mm."}function Nf({m:n,marks:e,scale:t,titles:i,color:r="#26363a"}){let s=Math.min(400,Math.ceil(Math.max(n.radius*t,n.length*.14*t))),a=14,o=n.planar?n.height/2:n.radius,c=[];for(let{s:p}of e.filter(w=>w.program))for(let w of[-1,1])for(let M of[-1,1]){let E=Qu(p,s,w*n.length/2,M*o);E&&Math.abs(E[1])<150&&c.push(E)}if(!c.length)return null;let l=Math.min(300,Math.max(180,Math.ceil(2*Math.max(...c.map(p=>Math.abs(p[1])))+22/s/rr))),u=Math.min(...c.map(p=>p[0]))-a,h=Math.max(...c.map(p=>p[0]))+a,d=ki(h-u),g=s*l*rr,x={hours:[],frame:[],signature:[]},v=3.6;x.frame.push([[1,1],[d-1,1],[d-1,g-1],[1,g-1],[1,1]]);let f=[];for(let{s:p,label:w,major:M}of e){let E=Qu(p,s,0,0);if(!E)continue;let D=ki((E[1]/l+.5)*g);if(D<9||D>g-9)continue;let I=M?3.4:1.7;x.hours.push([[1,D],[1+I,D]],[[d-1-I,D],[d-1,D]]),M&&w&&f.every(P=>Math.abs(P-D)>v*1.25)&&f.push(D)&&x.signature.push({x:5.4,y:D+v*.35,t:w,f:v},{x:d-5.4,y:D+v*.35,t:w,f:v,a:"end"})}return x.signature.push({x:d/2,y:6,t:i[0],f:v*.86,a:"middle"},{x:d/2,y:g-4,t:i[1],f:v*.86,a:"middle"}),{r:s,arc:l,profile:{rows:[[ki((u+h)/2),d],[ki((u+h)/2),d]],width:d},art:{layers:x,w:d,h:g,stroke:.3,font:v,exclusion:0,color:r}}}function eh(n,{position:e}){let t=n.width,i=n.height,r=yt("date").slice(0,4),s=yt("date"),a={grid:[],hours:[],tracks:[],analemmas:[],frame:[],signature:[]},o=(v,f,p)=>a.signature.push({x:v,y:f,t:p}),c=(v,f)=>{f.length>1&&a[v].push(f)};function l(v,f){let p=e(v,Kt(f));if(p.alt<=0)return null;let w=n.trace(new Q,new Q(...p.world).negate());return w?.face.materialIndex===0?[ki(w.uv.x*t),ki((1-w.uv.y)*i)]:null}function u(v,f){let p=[];for(let w of f)(!w||p.length&&Math.abs(p.at(-1)[1]-w[1])>i*.55)&&(c(v,p),p=[]),w&&p.push(w);c(v,p)}let h=Math.max(1,cn("spacing"));if(yt("grid")==="polar"){for(let v=0;v<360;v+=30)c("grid",[[t/2,i/2],[t/2+Math.min(t,i)*.47*Math.cos(v*rr),i/2+Math.min(t,i)*.47*Math.sin(v*rr)]]);for(let v=h;v<Math.min(t,i)/2;v+=h)c("grid",Array.from({length:73},(f,p)=>[t/2+v*Math.cos(p*5*rr),i/2+v*Math.sin(p*5*rr)]))}else if(yt("grid")!=="off"){for(let v=h;v<t;v+=h)c("grid",[[v,0],[v,i]]);for(let v=h;v<i;v+=h)c("grid",[[0,v],[t,v]])}let d=Array.from({length:12},(v,f)=>r+"-"+String(f+1).padStart(2,"0")+"-21"),g=[r+"-12-21",r+"-03-20",r+"-06-21"];if(yt("lines")!=="off"){for(let v of yt("lines")==="monthly"?d:[s,...g])u("tracks",Array.from({length:73},(f,p)=>l(360+p*10,v)));for(let v=360;v<=1080;v+=Math.max(1,cn("hourStep")))u("hours",Array.from({length:13},(f,p)=>l(v,new Date(Date.UTC(+r,5,21+p*15)).toISOString().slice(0,10)))),v%60===0&&yt("lines")==="monthly"&&u("analemmas",[...d,d[0]].map(f=>{let p=ca(f,v,cn("lon"),yt("zone")).match(/(\d\d):(\d\d)/);if(!p)return null;let w=60*+p[1]+ +p[2]-v;return w-=1440*Math.round(w/1440),l(v-w,f)}))}if(yt("border")!=="off")for(let v of yt("border")==="two"?[.6,1.2]:[.6])c("frame",[[v,v],[t-v,v],[t-v,i-v],[v,i-v],[v,v]]);let x=n.o.kind==="screen"&&yt("marks")?JSON.parse(yt("marks")):null;return x&&(a.hours.push(...x.layers.hours),a.signature.push(...x.layers.signature),yt("border")==="off"&&a.frame.push(...x.layers.frame)),yt("importArt")&&(a.external=JSON.parse(yt("importArt")).map(v=>v.map(([f,p])=>[f*t,p*i]))),yt("legendText")&&!x&&o(cn("tx"),cn("ty"),yt("legendText")),yt("coords")==="yes"&&o(2,i-2,yt("lat")+"\xB0  "+yt("lon")+"\xB0  "+yt("elev")+" m"),{layers:a,w:t,h:i,stroke:cn("stroke"),font:cn("letterSize"),exclusion:cn("reserve"),color:x&&yt("inkColor")==="#885627"?x.color:yt("inkColor")}}function Fa(n,e,t){let{w:i,h:r,layers:s,color:a,font:o,stroke:c,exclusion:l}=n;if(!/^#[a-f0-9]{6}$/i.test(a)||![i,r,c,o,l].every(Number.isFinite))throw Error("Datos SVG incorrectos.");let u='<defs><clipPath id="safe"><path clip-rule="evenodd" d="M0 0H'+i+"V"+r+"H0Z M"+(i-l)/2+" 0h"+l+"v"+r+"h-"+l+'Z"/></clipPath></defs>';e&&(e.save(),e.scale(e.canvas.width/i,e.canvas.height/r),e.beginPath(),e.rect(0,0,i,r),e.rect((i-l)/2,0,l,r),e.clip("evenodd"),e.strokeStyle=e.fillStyle=a,e.lineWidth=c,e.font=o+"px Georgia");for(let[h,d]of Object.entries(s))if(!(!/^[a-z]+$/.test(h)||t&&t!==h)){u+='<g id="'+h+'" clip-path="url(#safe)" stroke="'+a+'" stroke-width="'+c+'" fill="none">';for(let g of d){if(g.t!=null){if(![g.x,g.y].every(Number.isFinite))continue;let v=Number.isFinite(g.f)?g.f:o,f=["middle","end"].includes(g.a)?g.a:"start";e&&(e.font=v+"px Georgia",e.textAlign=f==="middle"?"center":f,e.fillText(g.t,g.x,g.y)),u+='<text x="'+g.x+'" y="'+g.y+'" font-size="'+v+'" text-anchor="'+f+'" font-family="Georgia" stroke="none" fill="'+a+'">'+_1(g.t)+"</text>";continue}let x="M"+g.map(v=>v.map(ki).join(" ")).join("L");e&&e.stroke(new Path2D(x)),u+='<path d="'+x+'"/>'}u+="</g>"}return e&&e.restore(),ss(i,r,u)}function Ff(){for(let[n,e]of Object.entries({orbit:"\xD3rbita",sella:"Sella",petal:"P\xE9talo",double:"Infinito"}))Ve("receiver").add(new Option(e,n));Ve("panel").insertAdjacentHTML("beforeend",'<input type="hidden" id="envelope"><input type="hidden" id="art"><input type="hidden" id="marks">'+Ys("period","Envolvente",{day:"Fecha actual",range:"Intervalo",year:"A\xF1o \xB7 12 muestras"})+'<div class="pair"><label>Desde<input id="fromDay" type="date"></label><label>Hasta<input id="toDay" type="date"></label></div><div class="pair">'+ci("margin","Margen \xB7 mm",3,0,25)+ci("maxSpan","M\xE1ximo axial \xB7 mm",160,20,600)+'</div><button id="adapt">Adaptar a la sombra</button><p id="adaptInfo"></p><canvas id="cover" width="480" height="180" hidden></canvas><small>La adaptaci\xF3n usa un cilindro de referencia. Repite al cambiar matriz, horario o fecha. Cada columna muestra un estado y cada fila una fecha. Verde completo, \xE1mbar parcial, rojo perdido y gris sin emisi\xF3n.</small>'),Ve("panel").insertAdjacentHTML("afterend","<details><summary>Inscripciones \xB7 receptor</summary>"+Ys("lines","Trayectorias",{off:"Sin l\xEDneas",seasons:"Fecha y estaciones",monthly:"Mensuales y analemas civiles"})+Ys("hourStep","Intervalo \xB7 min",{60:"60",30:"30",15:"15"})+Ys("grid","Cuadr\xEDcula",{off:"Ninguna",uv:"Superficie",polar:"Polar"})+Ys("border","Filete",{off:"Ninguno",one:"Simple",two:"Doble"})+'<label>Firma y serie<input id="legendText" maxlength="80" value="SunMagic \xB7 01"></label>'+Ys("coords","Coordenadas",{no:"Ocultas",yes:"Visibles"})+'<div class="pair">'+ci("spacing","Paso \xB7 mm",5,1,50)+ci("stroke","Trazo \xB7 mm",.12,.02,1)+ci("letterSize","Texto \xB7 mm",2,.5,8)+ci("reserve","Franja libre \xB7 mm",0,0,100)+ci("tx","X \xB7 mm",2,0,600)+ci("ty","Y \xB7 mm",4,0,600)+'</div><label>Tinta<input id="inkColor" type="color" value="#885627"></label><button id="applyArt">Aplicar en 3D</button> <button id="clearArt">Quitar</button> <button id="svgArt">SVG</button><input id="importArt" type="hidden"><label>Importar l\xEDneas SVG<input type="file" id="importLines" accept=".svg"></label><button id="emptyLines">Retirar l\xEDneas importadas</button><p id="artInfo">Proyecci\xF3n del centro \xF3ptico. El mapa UV solo conserva las cotas sobre desarrollos planos y cil\xEDndricos regulares. Vuelve a aplicar tras cambiar el montaje.</p></details>')}function Of(n,e,t,i){Ve("emptyLines").onclick=()=>{Ve("importArt").value="",Ve("applyArt").click()},Ve("importLines").onchange=async s=>{try{let a=s.target.files[0];if(!a||a.size>15e5)throw Error("Selecciona un SVG de hasta 1,5 MB.");let o=new DOMParser().parseFromString(await a.text(),"image/svg+xml"),c=o.documentElement.getAttribute("viewBox")?.trim().split(/[ ,]+/).map(Number);if(!c||c.length!==4||!c.every(Number.isFinite)||c[2]<=0||c[3]<=0||o.querySelector("[transform],parsererror"))throw Error("Usa viewBox y aplana las transformaciones.");let l=[];for(let u of o.querySelectorAll("path,polyline,polygon,line")){if(u.closest("defs")||u.getAttribute("data-layer")==="CUT")continue;let h=u.localName==="line"?["x1","y1","x2","y2"].map(d=>u.getAttribute(d)).join(" "):u.getAttribute("points")||u.getAttribute("d");if(!h||/[^0-9ML., +\s-]/.test(h))throw Error("Solo l\xEDneas absolutas M/L y polil\xEDneas. Convierte curvas a segmentos.");for(let d of h.split("M").filter(Boolean)){let g=d.trim().split(/[ ,L\s]+/).map(Number);if(g.length<4||g.length%2||!g.every(Number.isFinite))throw Error("Coordenadas de l\xEDnea inv\xE1lidas.");l.push(Array.from({length:g.length/2},(x,v)=>[(g[2*v]-c[0])/c[2],(g[2*v+1]-c[1])/c[3]]))}}if(!l.length)throw Error("No hay trayectorias lineales.");Ve("importArt").value=JSON.stringify(l),Ve("applyArt").click()}catch(a){Ve("artInfo").textContent=a.message}finally{s.target.value=""}},Ve("adapt").onclick=async()=>{let s=Ve("adaptInfo");try{let a=b1(n());Ve("art").value="",e(!1);let{m:o,viewer:c,times:l,position:u,mode:h}=n(),d=c.receiver,g=h==="calendar"?[720]:l,x=Ku(),v=Ve("cover"),f=v.getContext("2d");v.hidden=!1,f.clearRect(0,0,480,180);let p=0,w=0;for(let[M,E]of x.entries()){if(c.receiver!==d)return;for(let[D,I]of g.entries()){let P=i(d,o,u(I,Kt(E)));f.fillStyle=P.open?P.hits===P.open?"#479f83":P.hits?"#d19a41":"#c55043":"#566465",f.fillRect(480*D/g.length,180*M/x.length,480/g.length-1,180/x.length-1),p+=P.open,w+=P.hits}s.textContent=a+" "+w+"/"+p+" rayos centrales captados.",await new Promise(requestAnimationFrame)}}catch(a){s.textContent=a.message}};function r(){let s=n().viewer.receiver;if(!s){Ve("artInfo").textContent="Activa primero un receptor.";return}return eh(s,n())}Ve("applyArt").onclick=()=>{let s=r();s&&(Ve("art").value=JSON.stringify(s),e(!1),Ve("artInfo").textContent="Grabado simulado \xB7 "+s.w.toFixed(1)+" \xD7 "+s.h.toFixed(1)+" mm nominales.")},Ve("clearArt").onclick=()=>{Ve("art").value="",e(!1)},Ve("svgArt").onclick=()=>{let s=r();s&&t("svg",Fa(s),"inscripciones")}}function kf(n,e,t,i,r){let s=t.B+i.length+2+t.foot+30,a=t.H+i.radius+55,o=t.foot+15,c=i.radius+25,l=ki,u='<g fill="none" stroke="#1b4341" stroke-width=".2">',h=(j,L,F,Y)=>u+='<rect x="'+j+'" y="'+L+'" width="'+F+'" height="'+Y+'"/>';h(o+t.B,c-i.radius*.58,i.length,i.radius),h(o-5,c+18,10,r),h(o-t.foot,c+t.H,2*t.foot,7),h(o-6,c-6,12,24),h(o+4,c-3,t.B-5,6),u+='<circle cx="'+o+'" cy="'+c+'" r="2"/><path stroke-dasharray="1 .6" d="M'+o+" 4V"+(c+t.H+12)+"M6 "+c+"H"+(s-6)+'"/></g>';let d=(j,L,F)=>'<text x="'+j+'" y="'+L+'" font-family="sans-serif" font-size="2.8" fill="#192525">'+F+"</text>";u+=d(4,5,"SunMagic   /   Alzado nominal a 0\xB0   /   mm")+d(o+t.B,c-i.radius*.58-3,"L "+l(i.length)+" \xD7 R "+i.radius)+d(o+8,c+18,"Eje \xD84 \xB7 Z")+d(o+8,c+20+r/2,"\xD810 \xD7 "+r)+d(o-t.foot,c+t.H+13,"\xD8"+l(2*t.foot)+" \xD7 7 \xB7 altura del eje "+(t.H+8));let g={"planos/alzado.svg":ss(s,a,u)};if(!n)return g;g["receptor/completo.svg"]=Fa(e);for(let j of Object.keys(e.layers))g["receptor/"+j+".svg"]=Fa(e,null,j);let{o:x,width:v,height:f}=n,p=["screen","orbit","petal","double"].includes(x.kind),w=Array.from({length:121},(j,L)=>p?n.section(L/120):[0,v]),M=Math.min(...w.map(([j,L])=>j-L/2)),E=Math.max(...w.map(([j,L])=>j+L/2));function D([j,L]){let[F,Y]=p?n.section(Math.max(0,Math.min(1,L/f))):[0,v];return[l(F-M+(j/v-.5)*Y),l(L)]}let I=[...w.map((j,L)=>D([0,f*L/120])),...w.map((j,L)=>D([v,f*L/120])).reverse()],P=["sphere","sella","spiral"].includes(x.kind),N=P?"receptor/mapa-uv":"receptor/desarrollo-interior";I.push(I[0]);let B=[[P?"UV":"CUT",I]];for(let[j,L]of Object.entries(e.layers))for(let F of L)if(Array.isArray(F)){let Y=[];for(let K=1;K<F.length;K++){let[ye,fe]=F[K-1],[xe,J]=F[K],Z=Math.min(240,Math.max(1,Math.ceil(Math.hypot(xe-ye,J-fe))));for(let G=0;G<=Z;G++){let $=[ye+(xe-ye)*G/Z,fe+(J-fe)*G/Z];e.exclusion>0&&Math.abs($[0]-v/2)<e.exclusion/2?(Y.length>1&&B.push([j,Y]),Y=[]):Y.push(D($))}}Y.length>1&&B.push([j,Y])}let b=B.map(([j,L])=>'<polyline data-layer="'+j+'" stroke="'+(j==="CUT"?"#d02824":"#175791")+'" points="'+L.map(F=>F.join(",")).join(" ")+'"/>'),S=j=>ss(l(E-M),l(f),'<g fill="none" stroke-width="'+e.stroke+'">'+j+"</g>");g[N+".svg"]=S(b.join("")),g[N+"-contorno.svg"]=S(b[0]);let q=["0","SECTION","2","ENTITIES"];for(let[j,L]of B)for(let F=1;F<L.length;F++){let[Y,K]=L[F-1],[ye,fe]=L[F];(Y!==ye||K!==fe)&&q.push(0,"LINE",8,j,10,l(Y),20,l(f-K),30,0,11,l(ye),21,l(f-fe),31,0)}g[N+".dxf"]=q.concat(0,"ENDSEC",0,"EOF","").join(`
`);let z=["v;ancho nominal mm;longitud 3D mm;diferencia mm"];for(let j=0;j<=12;j++){let L=0;for(let Y=0;Y<80;Y++)L+=n.point(Y/80,j/12).distanceTo(n.point((Y+1)/80,j/12));let F=w[j*10][1];z.push([l(j/12),l(F),l(L),l(L-F)].join(";"))}return g["receptor/deformacion.csv"]=z.join(`
`),g}var Bf={magic:"0.14.1",dial:"0.4.1",digital:"0.10.0",video:"0.7.1",picture:"0.7.1",poem:"0.7.1",calendar:"0.7.1",ring:"0.9.1",engine:"0.6.0",custom:"0.7.1",planar:"0.10.0",shadow:"0.4.1"};var zf=Math.PI/180,ka=n=>!["off","flat","cylinder"].includes(n),Bi=(n,e,t=1)=>n.map((i,r)=>i+e[r]*t);function w1(n,e){return n.planar?{lo:-Oa.cover,hi:n.separation+n.thickness+Oa.cover,half:n.height/2+e+Oa.wall}:{lo:-1,hi:n.radius+e+1,half:n.radius+e+1}}var Oa={wall:2.4,cover:1.4,lip:1};function Vf({lib:n,m:e,s:t,kit:i,rec:r}){let s=n.Manifold,a=[],o=w=>(a.push(w),w),c=(w,M,E,D,I,P)=>o(o(s.cube([M-w,D-E,P-I])).translate([w,E,I])),l=(w,M,E)=>{let D=Bi(E,M,-1),I=Math.hypot(...D);return o(o(o(s.cylinder(I,w,w,40)).rotate([0,Math.acos(D[2]/I)/zf,Math.atan2(D[1],D[0])/zf])).translate(M))},u=(w,M,E)=>t.inverse(r.point(w,M,E).toArray()),h=.1,d=3.2,g=Math.max(3,Math.min(5,r.o.r*.07)),x=Math.max(5,g*1.8),v=w1(e,i.gap),f=[],p={mounts:[],error:""};try{let w=o(new s(new n.Mesh({numProp:3,vertProperties:new Float32Array(r.mesh.vertices.flatMap(I=>t.inverse(I))),triVerts:new Uint32Array(r.mesh.faces.flat())})));if(w.status()!=="NoError"||Math.abs(w.volume())<1)throw Error("Orientaci\xF3n del receptor no v\xE1lida");let M=r.o.arc,D=r.o.kind==="axial"?.4:Math.max(.15,Math.min(.5-9/r.height,95/M));for(let I of[-1,1]){let P=I*e.length/2,N=Math.min(P-I*1.2,P+I*5),B=Math.max(P-I*1.2,P+I*5),b;if(e.planar)b=o(s.difference([c(N,B,v.lo-h-d,v.hi+h+d,-v.half-h-d,v.half+h+d),c(N-1,B+1,v.lo-h,v.hi+h,-v.half-h,v.half+h)]));else{let fe=G=>o(o(o(s.cylinder(B-N+(G>v.half+1?0:2),G,G,96)).rotate([0,90,0])).translate([N-(G>v.half+1?0:1),0,0])),xe=c(N-2,B+2,v.lo-h,v.hi+20,-v.half-20,v.half+20),J=o(s.union([o(s.intersection([fe(v.half+h+d),xe])),c(N,B,v.lo-h-d,v.lo-h+.01,-v.half-h-d,v.half+h+d)])),Z=o(s.intersection([fe(v.half+h),c(N-2,B+2,v.lo-h,v.hi+20,-v.half-20,v.half+20)]));b=o(s.difference([J,Z]))}let S=[],q=[],z=(N+B)/2;for(let fe of[-1,1]){let xe=.5+fe*D,J;for(let Te=6;Te<=94;Te++){let Pe=u(Te/100,xe,0);(!J||Math.abs(Pe[0]-z)<Math.abs(J.p[0]-z))&&(J={u:Te/100,p:Pe})}let Z=J.p,G=u(J.u,xe,r.o.thick),$=Bi(G,Z,-1).map(Te=>Te/r.o.thick),ae=fe*(v.half+h+d/2),ue=l(g,Bi(Z,$,-x),Bi(Z,$,Math.min(.8,r.o.thick*.5))),Ee=l(g*.62,Bi(Z,$,-x),Bi(Z,$,-x*.7));S.push(o(s.hull([c(N+.6,B-.6,Math.max(v.lo+.5,-1),Math.max(v.lo+.5,-1)+6,Math.min(ae-1.4,ae+1.4),Math.max(ae-1.4,ae+1.4)),Ee])),ue),q.push(l(1.25,Bi(Z,$,-x-1),Bi(Z,$,3))),p.mounts.push(Bi(t.forward(Z),i.center))}e.planar?q.push(l(1.25,[z,v.hi-.2,0],[z,v.hi+d+3,0])):q.push(l(1.25,[z,v.hi-2,0],[z,v.hi+d+3,0]));let j=e.planar?c(N-1,B+1,v.lo-h,v.hi+h,-v.half-h,v.half+h):o(s.intersection([o(o(o(s.cylinder(B-N+2,v.half+h,v.half+h,96)).rotate([0,90,0])).translate([N-1,0,0])),c(N-2,B+2,v.lo-h,v.hi+20,-v.half-20,v.half+20)])),F=o(s.difference([o(s.union([b,...S])),j,w,...q])).decompose().map(o).sort((fe,xe)=>xe.volume()-fe.volume())[0];if(!F||F.status()!=="NoError")throw Error("No se pudo cerrar la abrazadera");let Y=F.getMesh(),K=[],ye=[];for(let fe=0;fe<Y.vertProperties.length;fe+=Y.numProp)K.push(Bi(t.forward(Array.from(Y.vertProperties.slice(fe,fe+3))),i.center));for(let fe=0;fe<Y.triVerts.length;fe+=3)ye.push(Array.from(Y.triVerts.slice(fe,fe+3)));f.push({name:(I<0?"16":"17")+"-abrazadera-"+(I<0?"trasera":"delantera"),material:r.o.material==="Blanco mate"?"Blanco mate":"Aluminio",dir:t.forward([I,0,0]),volume:+F.volume().toFixed(3),mesh:{vertices:K,faces:ye},note:"Desliza el aro sobre el extremo y f\xEDjalo con un prisionero M3 \xD7 5. Dos brazos hasta la pantalla con asiento a medida. Taladros piloto \xD82,5 para roscar M3 \xD7 0,5. Usa los taladros como gu\xEDa para abrir \xD83,4 en la pantalla y pon dos M3 \xD7 8"})}}catch(w){p.error=w.message,p.mounts=[]}finally{a.reverse().forEach(w=>w.delete())}return{...p,parts:f}}function Hf(n){let e=new TextEncoder,t=[],i=[],r=(...o)=>{let c=new Uint8Array(o.reduce((h,d)=>h+(Array.isArray(d)?4:2),0)),l=new DataView(c.buffer),u=0;for(let h of o)Array.isArray(h)?(l.setUint32(u,h[0],!0),u+=4):(l.setUint16(u,h,!0),u+=2);return c},s=0,a=0;for(let[o,c]of Object.entries(n)){let l=e.encode(o),u=typeof c=="string"?e.encode(c):new Uint8Array(c),h=-1;for(let v of u){h^=v;for(let f=0;f<8;f++)h=h>>>1^(h&1?3988292384:0)}let d=[20,2048,0,0,33,[~h],[u.length],[u.length],l.length,0],g=r([67324752],...d),x=r([33639248],20,...d,0,0,0,[0],[s]);t.push(g,l,u),i.push(x,l),s+=g.length+l.length+u.length,a+=x.length+l.length}return new Blob([...t,...i,r([101010256],0,0,i.length/2,i.length/2,[a],[s],0)],{type:"application/zip"})}var Xt=n=>+n.toFixed(3),Ei=Math.PI/180;function fi(n){return Array.from({length:n.length/3},(e,t)=>[n[t*3],n[t*3+1],n[t*3+2]])}function th(n,e,t,i,r,s=0,a=!0,o=0,c=0){let l=n.Manifold,u=[],h=b=>(u.push(b),b),d=(b,S,q,z)=>h(b.translate([S,q,z])),g=(b,S,q,z,j,L)=>d(h(l.cube([z,j,L],!0)),b,S,q),x=(b,S,q=0,z=0,j=0,L=2,F=72)=>{let Y=h(l.cylinder(S,b,b,F,!0));return L!==2&&(Y=h(Y.rotate(L===0?[0,90,0]:[-90,0,0]))),d(Y,q,z,j)},v=(...b)=>h(l.difference(b)),f=(...b)=>h(l.union(b)),p=e.radius,w=e.length,M=19+p*.67,E=i+18,D=Math.max(32,p*1.54+6)+c,I=Math.min(3.2,p*.185),P=[],N=[];function B(b,S,q,z,j,L=!1){if(q.status()!=="NoError"||q.volume()<=0)throw Error("S\xF3lido inv\xE1lido \xB7 "+b);let F=L?h(q.rotate([0,0,r])):q,Y=F.getMesh(),K={vertices:fi(Y.vertProperties),faces:fi(Y.triVerts)};return P.push({name:b,material:S,mesh:K,note:z,dir:j,volume:Xt(F.volume())}),q}try{let F=function(me,Ie){let we=(me+Ie)/2,T=Ie-me;return v(g(we,S+b/2,0,T,b+2*z,2*(p+t+q)),g(M+w/2,S+b/2,0,w-2*j,b+20,2*(p-j)),...L())},Y=function(me,Ie){let we=me+Ie*(I-2)/2,T=v(x(p+t+1,I+2,we,S,0,0),g(we,S-p-2,0,I+4,2*p+2,2*p+8)),A=x(p+t,I+1,me+Ie*(I+1)/2,S,0,0);return v(T,A,g(me+Ie*(I+1)/2,S-p,0,I+1,2*p,2*p+6))},b=e.planar?e.separation+e.thickness:0,S=e.planar?-b/2:-p*.42,{wall:q,cover:z,lip:j}=Oa,L=()=>[0,e.separation].map(me=>g(M+w/2,S+me+e.thickness/2,0,w+2*t,e.thickness+2*Math.min(t,.1),2*(p+t))),K=h(l.hull([g(14,0,0,1,6,9),e.planar?g(M-2,0,0,1.3,b+2*z,p*1.35):g(M-1.6,0,0,1.3,Math.max(3,p*.65),p*1.35)])),ye=v(f(x(5.8,11.8),g(8,0,0,13,6,9),K,e.planar?F(M-2.4,M+w-1.4):Y(M,1)),x(3.025,14)),fe=e.planar?null:d(h(h(l.sphere(p,64)).scale([.68,1,1])),M+w+1,S,0),xe=e.planar?null:h(l.intersection([fe,g(M+w+1+p/2,S+p/2,0,p,p,2*p+2)])),J=e.planar?F(M+w-1.4,M+w+2.4):f(Y(M+w,-1),xe);B("01-portacartucho","Aluminio",ye,(e.planar?"Marco con dos ranuras de "+Xt(e.thickness+2*Math.min(t,.1))+" mm":"Cajera R"+Xt(p+t)+" \xB7 fondo 2")+" \xB7 alojamiento \xD86,05",[-1,0,0],!0),B(e.planar?"02-cierre":"02-nariz","Resina opaca",J,e.planar?"Testero del marco. Se pega cuando las dos l\xE1minas est\xE1n dentro":"Cajera R"+Xt(p+t)+" \xB7 fondo 2 \xB7 labio "+Xt(I),[2,0,0],!0);let Z=v(f(g(-9,-15.9,0,9,4.2,12),g(-13,-7,0,5,17,12),x(4,27,-24.5,0,0,0),...[-1,1].map(me=>f(g(0,-7,me*7.8,12,14,3.6),x(6,3.6,0,0,me*7.8))),g(0,-15.9,0,12,4.2,19.2)),x(2.15,24),x(1.05,12,-27,0,0,2),x(1.05,12,-27,0,0,1));B("03-horquilla","Aluminio",Z,"Interior 12 \xB7 \xD84,3 \xB7 mu\xF1\xF3n polar \xD88 \xB7 dos taladros \xD82,10 a 90\xB0 a 11 mm del extremo",[0,-1,0]);let G=v(x(3,11.7),x(2.05,14));B("04-casquillo","Bronce",G,"\xD86 \xD7 11,7 \xB7 interior \xD84,10 \xB7 retenci\xF3n con adhesivo",[0,0,1]);let $=(me,Ie,we,T)=>d(h(h(l.cylinder(we,me,Ie,96,!0)).rotate([-90,0,0])),0,T+we/2,0),ae=D*.88,ue=i-12,Ee=f($(ae,ae,3,-E),$(ae,ae*.95,ue*.49,-E+2),$(ae*.95,10,ue*.51+1,-E+2+ue*.49),$(10,8,7,-27.5),x(6,4,0,-20,0,1)),Te=v($(ae-3,6,ue,-E-.1),x(6,i+1,0,-E+i/2,0,1)),Pe=v(Ee,Te,x(1.65,14,0,-24,0,1),x(1.65,14,0,-E+6,0,1));B("05-pedestal","Aluminio",Pe,"Campana \xD8"+Xt(2*ae)+" \xD7 "+i+" \xB7 taladros piloto \xD83,3 \xB7 roscar M4 \xD7 0,7 en ambos extremos, \xFAtil 10",[0,-2,0]);let je=v(f(x(D,5,0,-E-4.5,0,1),$(D,D-2,2,-E-2)),x(2.2,10,0,-E-3,0,1),x(4,5,0,-E-5.3,0,1));B("06-base","Lat\xF3n",je,"\xD8"+Xt(2*D)+" \xD7 7 \xB7 cajeado inferior \xD88 profundidad 4,2",[0,-3,0]),B("07-apoyo","Elast\xF3mero",v(x(D-1,1,0,-E-7.5,0,1),x(5,3,0,-E-7.5,0,1)),"Adhesivo \xB7 espesor 1 mm",[0,-4,0]);let Ye=v(x(13,.8,0,0,-10),x(2.25,2,0,0,-10));B("08-limbo","Lat\xF3n",Ye,"\xD826 \xD7 0,8 \xB7 \xD84,5 \xB7 fijar a cara exterior izquierda",[0,0,-2]),B("09-eje","Acero",f(x(2,25,0,0,2.1),x(3.5,4,0,0,-12.4)),"Referencia comercial M4 \xD7 25 \xB7 rosca y hex\xE1gono omitidos",[0,0,-3]),B("10-tuerca","Acero",v(x(4.04,3.2,0,0,11.2,2,6),x(2,5,0,0,11.2)),"Referencia M4 \xB7 entre caras 7 \xB7 rosca omitida",[0,0,3]);let V=(me,Ie,we)=>f(x(3.5,we,0,me+Ie*we/2,0,1),x(1.63,12.1,0,me-Ie*5.95,0,1));B("11-fijacion-superior","Acero",x(1.63,16,0,-18,0,1),"Esp\xE1rrago M4 \xD7 16 \xB7 8 mm por cara \xB7 fijador de rosca",[0,1,0]),B("12-fijacion-inferior","Acero",V(-E-2.8,-1,4),"M4 \xD7 12 \xB7 \xD87 m\xE1x. \xB7 penetraci\xF3n nominal 9,2",[0,-5,0]);let Mt=h(x(4.075,65,0,0,0,0).rotate([0,0,s])),ft=(me,Ie)=>h(h(x(me,Ie).rotate([o,0,0])).rotate([0,0,s])),dt=v(f(h(x(9,18,0,0,0,0).rotate([0,0,s])),x(5,15,0,-10.5,0,1)),Mt,ft(1.1,28),x(1.65,10,0,-14,0,1));B("14-cojinete-polar","Bronce",dt,"Alesar \xD88,15 \xB7 latitud "+s+"\xB0 \xB7 roscar base M4 profundidad 8 \xB7 verificar pared residual",[0,-1,0]),B("15-pasador","Acero",ft(1,24),"Pasador extra\xEDble \xD82 \xD7 24 \xB7 retirar antes de girar. Calar cojinete a "+Xt(o)+"\xB0 \xB7 \xD82,20",[0,0,4]);for(let me of a?[...new Set([...Array.from({length:61},(Ie,we)=>we-30),r])]:[]){let Ie=h(ye.rotate([0,0,me])),we=h(l.intersection([Ie,Z])).volume();N.push([me,Xt(we)])}return{parts:P,tests:N,B:M,H:E,y:S,angle:r,foot:D,gap:t}}finally{u.reverse().forEach(b=>b.delete())}}function qf(n){let[e,t,i]=n.forward([1,0,0]),r=Math.asin(Math.max(-1,Math.min(1,t)))/Ei,s=Math.atan2(-i,e)/Ei,a=h=>{let d=Math.cos(s*Ei),g=Math.sin(s*Ei);return[h[0]*d-h[2]*g,h[1],h[0]*g+h[2]*d]},[o,c,l]=a(n.forward([0,1,0])),u=-o*Math.sin(r*Ei)+c*Math.cos(r*Ei);return{lat:Xt(r),turn:s,index:Xt(Math.atan2(l,u)/Ei)}}function Xf(n,e,t,i,r,s=0){let a=i.forward([-27,0,0]),o=a.map(l=>-l),c=(l,u)=>l.map((h,d)=>h+u[d]);n.center=c(t.forward([n.B+e.length/2,n.y,0]),o);for(let l of n.parts){let u=parseInt(l.name),h=u<=2?t.forward:[3,4,8,9,10].includes(u)?i.forward:null;if((u===14||u===15)&&s){let d=Math.cos(s*Ei),g=Math.sin(s*Ei);l.mesh.vertices=l.mesh.vertices.map(([x,v,f])=>[x*d+f*g,v,-x*g+f*d])}h&&(l.mesh.vertices=l.mesh.vertices.map(d=>c(h(d),o)),l.dir=h(l.dir))}return n.lat=r,n}function cl(n,e){return new n.Manifold(new n.Mesh({numProp:3,vertProperties:new Float32Array(e.vertices.flat()),triVerts:new Uint32Array(e.faces.flat())}))}function jf(n,e,t,i,r,s,a){let o=i&&ka(i.o.kind),c=0,l=0,u=s(0,0),h=()=>({name:"13-receptor",material:i.o.material,mesh:{vertices:i.mesh.vertices.map(x=>x.map((v,f)=>v+u.center[f])),faces:i.mesh.faces}});if(o){let x=12-(u.center[1]+u.H+8+i.minY);x>0&&(u=s(c=Math.ceil(x),0));let v=()=>Yf(n,[...u.parts.filter(f=>/^(05|06|07|14)-/.test(f.name)),h()]).some(f=>f.includes("13-receptor"));for(let f=0;f<10&&v();f++)u=s(c+=15,l)}let d=()=>{if(i&&a)try{S1(n,e,t,u,i)}catch(x){u.mountError=x.message}};d();let g={name:"00",material:"Resina opaca",mesh:{vertices:fi(r.points).map(x=>t.forward(x).map((v,f)=>v+u.center[f])),faces:fi(r.indices)}};for(let x=0;x<6;x++){let{weight:v,X:f,Z:p}=$f([g,...u.parts,...o?[h()]:[]]),w=u.foot-1-Math.hypot(f,p)/v;if(w>=10)break;u=s(c,l+=Math.ceil((13-w)/2.4)),d()}return u}function S1(n,e,t,i,r){if(!ka(r.o.kind))return E1(n,i,r);let s=Vf({lib:n,m:e,s:t,kit:i,rec:r});i.parts.push(...s.parts),i.mounts=[],i.arms=s.mounts,i.mountError=s.error}function E1(n,e,t){let i=n.Manifold,r=[],s=o=>(r.push(o),o),a=-e.H-8;try{let o=s(cl(n,t.mesh)),c=s(o.translate(e.center));if(c.volume()<=0)throw Error("Orientaci\xF3n del receptor no v\xE1lida");let l=[.22,.78,.5,.38,.62].flatMap(d=>Array.from({length:15},(g,x)=>t.point(d,.15+.05*x,t.o.thick).toArray().map((v,f)=>v+e.center[f]))).sort((d,g)=>d[1]-g[1]),u=[],h=0;for(let[d,g,x]of l){if(g-a<12||Math.hypot(d,x)<e.foot+8||u.some(P=>Math.hypot(P[0]-d,P[1]-x)<18))continue;if(++h>24)break;let v=(P,N,B)=>s(s(i.cylinder(N,P,P,32)).rotate([-90,0,0])).translate([d,B,x]),f=s(v(2.5,g-a+10,a)),p=s(v(7,3,a)),w=s(v(1.25,10,a-1)),D=s(i.difference([s(i.union([f,p])),w,c])).decompose().map(s).find(P=>P.boundingBox().min[1]<a+.01);if(!D||D.boundingBox().max[1]>g+9.99)continue;let I=D.getMesh();if(e.parts.push({name:16+u.length+"-apoyo-receptor",material:"Aluminio",dir:[0,-2,0],volume:D.volume(),mesh:{vertices:fi(I.vertProperties),faces:fi(I.triVerts)},note:"Pie \xD814 \xD7 3 \xB7 fuste \xD85 \xB7 roscar M3 \xD7 0,5 \xFAtil 6 desde la base. Asiento conformado para uni\xF3n adhesiva. Taladro en tablero \xD83,4 en X "+Xt(d)+" Z "+Xt(x)+" mm. Tornillo M3 de longitud espesor del tablero + 5 mm."}),u.push([d,x]),u.length===2)break}e.mounts=u}finally{r.reverse().forEach(o=>o.delete())}}function Yf(n,e){let t=[],i=["A;B;Volumen com\xFAn mm3"];try{for(let r of e){let s=cl(n,r.mesh);t.push(s);let{min:a,max:o}=s.boundingBox();for(let c=0;c<t.length-1;c++){let l=t[c],u=l.boundingBox();if(a.some((d,g)=>d>=u.max[g]-1e-5||o[g]<=u.min[g]+1e-5))continue;let h=n.Manifold.intersection([s,l]);try{if(h.status()!=="NoError")throw Error("Intersecci\xF3n indeterminada");let d=h.volume();d>1e-4&&i.push([e[c].name,r.name,d.toFixed(5)].join(";"))}finally{h.delete()}}}return i}finally{t.forEach(r=>r.delete())}}function Gf(n,e,t,i){let r=(c,l)=>[Xt(13+l*Math.sin(c*Ei)),Xt(13-l*Math.cos(c*Ei))],s='<circle cx="13" cy="13" r="12.95"/><circle cx="13" cy="13" r="2.25"/>',a="";function o(c,l,u){let[h,d]=r(c,12-l),[g,x]=r(c,12);if(s+='<path d="M'+h+" "+d+"L"+g+" "+x+'"/>',u!=null){let[v,f]=r(c,9.3);a+='<text x="'+v+'" y="'+f+'" text-anchor="middle" dominant-baseline="middle">'+u+"</text>"}}if(n==="calendar")for(let c=1;c<=12;c++){let l=Kt(yt("date").slice(0,4)+"-"+String(c).padStart(2,"0")+"-21"),u=t==="digital"?Vr(l,Math.min(330,i)):l,h=r(u,12),d=c<7?1.8:24.2,g=5+(c-1)%6*3;s+='<path d="M'+h.join(" ")+"L"+d+" "+g+'"/>',a+='<text x="'+(d-1)+'" y="'+g+'">'+c+"</text>"}else if(n==="vernier")for(let c=0;c<=10;c++)o(c*.9,c%5?1:2,c%5?null:c);else for(let c=-90;c<=90;c+=e)o(c,c%10===0?2:c%5===0?1.4:.75,c%10?null:c);return ss(26,26,'<g fill="none" stroke="#181818" stroke-width=".055">'+s+'</g><g font-family="sans-serif" font-size=".83">'+a+"</g>")}function Wf({lib:n,m:e,mesh:t}){let i=Math.min(e.cols,3),r=0,s=-1;for(let h=0;h<=e.cols-i;h++){let d=e.columns.slice(h,h+i).reduce((g,x)=>g+x.cuts.length,0);d>s&&(s=d,r=h)}let a=(e.columns[r].x+e.columns[r+i-1].x)/2,o=cl(n,{vertices:fi(t.points),faces:fi(t.indices)}),c=n.Manifold.cube([i*e.axial,2*e.radius+2,2*e.radius+2],!0),l=c.translate([a,0,0]),u=n.Manifold.intersection([o,l]);try{if(u.status()!=="NoError"||u.volume()<=0)throw Error("No se pudo cortar la probeta");let h=u.getMesh();return{first:r+1,count:i,mesh:{vertices:fi(h.vertProperties).map(([d,g,x])=>[d-a,-x,g]),faces:fi(h.triVerts)}}}finally{for(let h of[u,l,c,o])h.delete()}}var A1={Cer\u00E1mica:2.35,Madera:.65,Lat\u00F3n:8.5,Bronce:8.8,Aluminio:2.7,Acero:7.85,Elast\u00F3mero:1.1,"Blanco mate":1.24,"Negro de proyecci\xF3n":1.24,"Filamento opaco":1.24,"Material personalizado":1.2,"Resina opaca":1.2};function $f(n){let e=0,t=0,i=0,r=[];for(let{name:s,material:a,mesh:{vertices:o,faces:c}}of n){let l=0,u=0,h=0;for(let[f,p,w]of c){let[M,E,D]=o[f],[I,P,N]=o[p],[B,b,S]=o[w],q=M*(P*S-N*b)-E*(I*S-N*B)+D*(I*b-P*B);l+=q,u+=q*(M+I+B),h+=q*(D+N+S)}if(Math.abs(l)<1e-8)throw Error("Volumen nulo \xB7 "+s);let d=A1[a]||1,g=d*Math.abs(l)/6e3,x=u/(4*l),v=h/(4*l);r.push([s,d,Xt(g),Xt(x),Xt(v)].join(";")),e+=g,t+=g*x,i+=g*v}return{weight:e,X:t,Z:i,rows:r}}function Zf(){Ve("panel").insertAdjacentHTML("afterend",'<details id="machine"><summary>Mec\xE1nica y fabricaci\xF3n</summary><label>Colecci\xF3n<select id="collection"><option>Helios</option><option>Selene</option><option>Kepler</option><option>Gaia</option><option>Eclipse</option></select></label><div class="pair"><label>Juego radial \xB7 mm<input id="clearance" type="number" step=".01" min=".02" max=".5" value=".12" required></label><label>Pedestal \xB7 mm<input type="number" id="post" min="30" max="200" value="32" required></label></div><label>Graduaci\xF3n \xB7 \xB0<select id="tick"><option>1</option><option>5</option><option>10</option></select></label><button id="inspect">Calcular despiece</button><button id="coupon">Probeta de matriz \xB7 STL</button><p id="measures">Activa Despiece en la vista 3D. Calcula las interferencias antes de exportar.</p><div id="parts"></div><button id="package">Expediente ZIP</button><button id="scale">Escala SVG</button></details>'),Ve("files").querySelector("form").insertAdjacentHTML("afterend",'<button id="exportKit">Expediente por piezas \xB7 ZIP</button>')}function Jf(n,e){let t;function i(){let{m:s,mesh:a,lib:o,valid:c,viewer:l}=n();if(!c)throw Error("Corrige el dise\xF1o \xF3ptico antes de fabricar.");let u={...l.kit,parts:[...l.kit.parts]};u.tests=th(o,s,u.gap,u.H-18,-cn("trim"),cn("lat")).tests;let h={vertices:fi(a.points).map(([D,I,P])=>n().sun.forward([D,I,P]).map((N,B)=>N+u.center[B])),faces:fi(a.indices)};u.parts.unshift({name:s.planar?"00-laminas":"00-matriz",mesh:h,volume:a.volume,material:yt("process")==="filament"?"Filamento opaco":yt("process")==="own"?"Material personalizado":"Resina opaca",note:s.planar?"Dos l\xE1minas de "+s.thickness+" mm. Corta los SVG de l\xE1minas y desliza cada una en su ranura":"Impresi\xF3n \xB7 retirar residuos de los canales",dir:[1,0,0]}),t=[...u.parts],l.receiver&&t.push({name:"13-receptor",mesh:{vertices:l.receiver.mesh.vertices.map(D=>D.map((I,P)=>I+u.center[P])),faces:l.receiver.mesh.faces},material:yt("surface"),note:"Alinear en el marco com\xFAn del conjunto",dir:[0,0,0]}),u.clashes=Yf(o,t);let d=u.tests.some(D=>D[1]>1e-4),g=s.axial-s.slot,x=h.vertices.reduce((D,I)=>Math.min(D,I[1]),1/0)+u.H+8;Ve("measures").textContent="Barrido terminal / horquilla \xB7 "+(d?"INTERFERENCIA":"sin solape en "+u.tests.length+" \xE1ngulos")+" \xB7 juego axial 0,20 mm \xB7 pared axial "+Xt(g)+" mm"+(g<.35?" \xB7 verificar resoluci\xF3n":"")+" \xB7 altura m\xEDnima de matriz "+Xt(x)+" mm"+(x<0?" \xB7 COLISI\xD3N CON MESA":"")+" \xB7 casquillo \xD86 / alojamiento \xD86,05. Verificar rigidez, equilibrio, apriete y soporte del receptor en prototipo.";let{weight:v,X:f,Z:p,rows:w}=$f(t);u.mass=["Pieza;Densidad supuesta g/cm3;Masa g;X mm;Z mm",...w];let M=u.foot-1-Math.hypot(f,p)/v;u.balance="Masa estimada "+Xt(v)+" g \xB7 margen est\xE1tico "+Xt(M)+" mm sobre el apoyo. "+(M<=0?"RIESGO DE VUELCO. ":"")+"Estimaci\xF3n sin contar anclajes externos, empujes ni viento.",Ve("measures").textContent+=" "+u.balance+(l.receiver?(u.arms?" \xB7 Brazos hasta la pantalla "+u.arms.length+"/4. ":" \xB7 Apoyos conformados "+(u.mounts?.length||0)+"/2. ")+(u.mountError||""):"")+" \xB7 Solapes en el montaje actual: "+(u.clashes.slice(1).join(" / ")||"ninguno");let E=Ve("parts");E.replaceChildren();for(let D of t){let I=document.createElement("button");I.textContent=D.name+" \xB7 STL",I.onclick=()=>e("stl",Li(D.mesh),D.name);let P=document.createElement("p");P.textContent=D.note,E.append(I,P)}return u}function r(s){try{s()}catch(a){Ve("measures").textContent=a.message,console.error(a)}}return Ve("coupon").onclick=()=>r(()=>{let s=n();if(!s.valid)throw Error("Aplica la matriz primero");let a=Wf(s);e("stl",Li(a.mesh),"probeta-"+a.first+"-"+(a.first+a.count-1))}),Ve("inspect").onclick=()=>r(i),Ve("collection").onchange=()=>{let[s,a,o,c]=[["#354442","Lat\xF3n","Satinado","#603813"],["#a6b0ae","Cer\xE1mica","Mate","#b58736"],["#a6b0ae","Aluminio","Satinado","#182528"],["#722f24","Madera","Mate","#542d18"],["#354442","Aluminio","Mate","#1b2527"]][Ve("collection").selectedIndex];Ve("finish").value=s,Ve("surface").value=a,Ve("sheen").value=o,Ve("inkColor").value=c},Ve("scale").onclick=()=>e("svg",Gf("angular",cn("tick")),"limbo"),Ve("exportKit").onclick=()=>{Ve("files").close(),Ve("machine").open=!0,Ve("machine").scrollIntoView(),Ve("package").click()},Ve("package").onclick=()=>r(()=>{let s=i(),a=n(),o=a.viewer.receiver,c={"versiones.json":JSON.stringify({instrumento:a.mode,versiones:Bf},null,2)},l=["Pieza;Cantidad;Material propuesto;Control"],u=[];for(let[h,d]of t.entries()){let g=(h===0||d.name.startsWith("02-")||m.planar&&h===1?"aditiva/":h===7?"corte/":h>=9&&h<=12?"comerciales/":d.name.startsWith("13-")?"receptor/":d.name.startsWith("15-")?"comerciales/":"cnc/")+d.name;c[g+".stl"]=Li(d.mesh),d.mesh.faces.length<=35e3&&(c[g+".step"]=Hr(d.mesh)),l.push([d.name,1,d.material,d.note].join(";")),u.push('color("'+(h===0?"DimGray":h%2?"Goldenrod":"Silver")+'") import("'+g+'.stl");')}if(o&&!s.arms?.length){let h=(s.mounts||[]).map(([d,g])=>'<circle cx="'+Xt(d+300)+'" cy="'+Xt(g+300)+'" r="1.7"/>').join("");c["planos/anclajes.svg"]=ss(600,600,'<g stroke="#112f36" stroke-width=".15" fill="none"><circle cx="300" cy="300" r="'+s.foot+'"/><path d="M296 300h8M300 296v8"/>'+h+"</g>"),c["receptor/anclaje.txt"]="Origen en eje de la columna. X y Z en mm. Verificar los dos apoyos, disponibilidad de herramienta y retenci\xF3n antes de fabricar. Apoyos generados "+(s.mounts?.length||0)+"/2. "+(s.mountError||"")}if(a.m.planar)for(let[h,d]of[["front","salida"],["back","entrada"]])c["laminas/"+d+".svg"]=$a(a.m,h);else try{let h=Wf(a);c["control/probeta.stl"]=Li(h.mesh),c["control/probeta.txt"]="Columnas "+h.first+" a "+(h.first+h.count-1)+". Recorte de la zona con m\xE1s conductos. La cara de salida est\xE1 en Z=0. Conserva orientaci\xF3n de impresi\xF3n, material y curado de la pieza final. Comprueba limpieza y separaci\xF3n a contraluz. Los bordes de corte pueden abrir canales oblicuos."}catch(h){c["control/probeta.txt"]=h.message}c["solapes.csv"]=s.clashes.join(`
`),c["ajustes.csv"]=`Par;Macho mm;Hembra mm;Juego diametral nominal mm;Control propuesto
Eje polar;8;8.15;0.15;Objetivo eje 7.98\u20138.00 y alesado 8.13\u20138.17. Comprobar movimiento tras acabado
Giro estacional;4;4.10;0.10;Objetivo eje 3.98\u20134.00 y casquillo 4.08\u20134.12. Medir tramo liso
Indexado;2;2.10;0.10;Comprobar a 0 y 90 grados
Casquillo;6;6.05;0.05;Retener con adhesivo`,c["masas.csv"]=s.mass.join(`
`),c["equilibrio.txt"]=s.balance,c["limites-de-fabricacion.txt"]=Ve("buildAdvice").textContent+`
`+Ve("measures").textContent,c["origen.txt"]="Referencia de proporciones y principio \xF3ptico: Digital Sundial, Mojoptix, https://www.thingiverse.com/thing:1068443 \xB7 Creative Commons Attribution. Geometr\xEDa param\xE9trica nueva, cartucho, articulaci\xF3n y base propios de SunMagic.",c["bom.csv"]=l.join(`
`),c["montaje.scad"]=u.join(`
`),c["inspeccion.csv"]=`Inclinaci\xF3n grados;Solape terminal horquilla mm3
`+s.tests.map(h=>h.join(";")).join(`
`),c["montaje.txt"]=[a.m.planar?"SUNPLANAR \xB7 MONTAJE":"SUNDIGITAL \xB7 MONTAJE","Medidas en mil\xEDmetros. Prueba cada uni\xF3n en seco antes de pegar.","",a.m.planar?"1. L\xE1minas. Desliza las dos en las ranuras del marco, con los bordes alineados y la entrada hacia el Sol. Pega el testero 02 por los largueros, sin tocar las aberturas.":"1. Cartucho. Mide el di\xE1metro impreso. El juego radial es de "+s.gap+" mm. Pega el portacartucho y la nariz por los labios, sin manchar los canales.","2. Cojinete. Repasa el alojamiento del casquillo a 6,05 mm. Pega el casquillo centrado y comprueba que el eje M4 pasa sin roce. En el cojinete debe quedar un tramo de eje sin rosca.","3. Base. Rosca el pedestal a M4 por los dos extremos. Atornilla la base desde abajo y el cojinete con un esp\xE1rrago desde arriba. Pega el apoyo al final.","4. Cabezal. Pega el limbo, centra el terminal, introduce el eje y aprieta la tuerca. El cabezal debe girar con la mano y quedarse quieto al soltarlo.","5. Giro de 90\xB0. Introduce el mu\xF1\xF3n en el cojinete y suj\xE9talo con el pasador. Para cambiar de posici\xF3n, retira el pasador, gira y vuelve a colocarlo. A\xF1ade un tope para bloquear el \xE1ngulo.",s.arms?.length?"6. Pantalla. Desliza las dos abrazaderas sobre los extremos y presenta la pantalla en sus brazos. Marca los cuatro taladros, \xE1brelos a 3,4 mm y atornilla con M3 \xD7 8. Aprieta los prisioneros. Sujeta el conjunto hasta comprobar que no vuelca.":"6. Receptor. F\xEDjalo y comprueba que el conjunto no vuelca antes de soltarlo.","","Para cambiar de programa retira la tuerca y el eje M4, y saca el cartucho completo.","","ARCHIVOS","bom.csv contiene la lista de piezas y roscas. Las roscas no tienen h\xE9lice en el s\xF3lido. La torniller\xEDa se representa por su n\xFAcleo.","inspeccion.csv recoge los choques entre terminal y horquilla seg\xFAn la inclinaci\xF3n.","Los desarrollos no compensan el plegado. Los mapas UV no son contornos de corte. Los DXF no llevan texto.","Los STEP son facetados, hasta 35 000 caras.","","Dise\xF1o sin validaci\xF3n f\xEDsica ni certificaci\xF3n de tolerancias o resistencia."].join(`
`);for(let h of["angular","calendar","vernier"])c["escalas/"+h+".svg"]=Gf(h,cn("tick"),a.mode,(cn("count")-1)*a.step/2);Object.assign(c,kf(o,o?eh(o,a):null,s,a.m,s.H-18)),c["planos/alzado.svg"]=T1(a.lib,t),e("zip",Hf(c),"fabricacion")}),()=>{Ve("parts").replaceChildren(),Ve("measures").textContent="Actualiza el despiece para comprobar las piezas. Usa Despiece en el visor."}}function T1(n,e){let t=1/0,i=-1/0,r=1/0,s=-1/0,a=[];for(let l of e){let u=cl(n,l.mesh);try{let h=u.project();try{let d="";for(let g of h.toPolygons()){for(let[x,[v,f]]of g.entries())t=Math.min(t,v),i=Math.max(i,v),r=Math.min(r,f),s=Math.max(s,f),d+=(x?"L":"M")+Xt(v)+" "+Xt(-f);d+="Z"}a.push('<path id="p-'+l.name+'" d="'+d+'"/>')}finally{h.delete()}}finally{u.delete()}}let o=Xt(i-t),c=Xt(s-r);return ss(Math.max(110,o+16),c+26,'<g transform="translate('+Xt(8-t)+" "+Xt(8+s)+')" fill="none" stroke="#154745" stroke-width=".15">'+a.join("")+'</g><text x="5" y="'+(c+17)+'" font-size="3">Alzado XY \xB7 '+o+" \xD7 "+c+" mm \xB7 1:1</text>")}var nh=Math.PI/180,Pn=(...n)=>new Q(...n),as="Negro de proyecci\xF3n",Zs="Blanco mate",Rr={shadow:[9,12,13],direct:[36,41,43],table:[27,32,33],signal:[255,221,150]};function Qf(n){return{profile:JSON.parse(n("envelope")||"null"),art:n("art")||(n("receiver")==="screen"?n("marks"):""),kind:n("receiver"),r:+n("radius"),arc:+n("aperture"),thick:+n("wall"),tilt:+n("tilt"),x:+n("rx"),y:+n("ry"),z:+n("rz"),material:n("surface"),finish:n("sheen"),engrave:n("marking")}}function ul(n,e,t){let{kind:i,r,arc:s,thick:a}=n;if(i==="off")return null;let o=i==="flat"||i==="axial",c=i==="sphere",l=i==="spiral",u=["screen","orbit","sella","petal","double"].includes(i),h=u?n.profile:null,d=s*nh,g=h?.width||e.length+6,x=Math.min(2.6,g/r),[v,f,p]=i==="cylinder"||i==="flat"?[Pn(0,1,0),Pn(-1,0,0),Pn(0,0,1)]:[Pn(...t.forward([1,0,0])),Pn(...t.forward([0,1,0])),Pn(...t.forward([0,0,1]))];f.applyAxisAngle(v,n.tilt*nh),p.applyAxisAngle(v,n.tilt*nh);let w=Pn(n.x,n.y,n.z),M=s===360&&!o&&!l,E=c?32:i==="sella"?12:1,D=o?1:Math.max(8,Math.ceil(s/3)),I=c?r*x:g,P=o?g:r*d*(l?1.2:1);function N($){let ae=h?.rows.length-1,ue=Math.floor($*ae),Ee=$*ae-ue,[Te,Pe]=h?h.rows[ue].map((Ye,V)=>Ye*(1-Ee)+h.rows[Math.min(ue+1,ae)][V]*Ee):[0,g],je=i==="double"?1+.15*Math.sin(2*Math.PI*$)**2:i==="petal"?1+.12*Math.sin(Math.PI*$):1;return[Te,Pe*je]}function B($,ae,ue=0){let Ee=(ae-.5)*d,Te=($-.5)*x,Pe=r*(l?1+.4*ae:i==="sella"?1+.12*((2*$-1)**2-Math.sin(Math.PI*ae)**2):1)+ue,je=Pe*(c?Math.cos(Te):1),[Ye,V]=N(ae);return w.clone().addScaledVector(v,c?Pe*Math.sin(Te):Ye+($-.5)*V).addScaledVector(f,o?-Pe:-je*Math.cos(Ee)).addScaledVector(p,o?(ae-.5)*g:je*Math.sin(Ee))}let b=[],S=[],q=[],z=[],j=[];for(let $=0;$<2;$++)for(let ae=0;ae<=D;ae++)for(let ue=0;ue<=E;ue++)b.push(B(ue/E,ae/D,$*a).toArray()),q.push(ue/E,1-ae/D);let L=(E+1)*(D+1);function F($,ae,ue,Ee,Te){$.push([ae,ue,Ee],[ae,Ee,Te])}for(let $=0;$<D;$++)for(let ae=0;ae<E;ae++){let ue=$*(E+1)+ae,Ee=ue+1,Te=Ee+E+1,Pe=Te-1;F(z,ue,Pe,Te,Ee),F(j,ue+L,Ee+L,Te+L,Pe+L),ae===0&&F(j,ue,ue+L,Pe+L,Pe),ae===E-1&&F(j,Ee,Te,Te+L,Ee+L),!M&&$===0&&F(j,ue,Ee,Ee+L,ue+L),!M&&$===D-1&&F(j,Pe,Pe+L,Te+L,Te)}let Y=new Map,K=[],ye=b.map(($,ae)=>{let ue=M&&ae%L>=L-(E+1)?ae-D*(E+1):ae;return Y.has(ue)||(Y.set(ue,K.length),K.push(b[ue])),Y.get(ue)});for(let $ of[...z,...j])S.push($.map(ae=>ye[ae]));let fe=new Bn;fe.setAttribute("position",new pn(b.flat(),3)),fe.setAttribute("uv",new pn(q,2)),fe.setIndex([...z,...j].flat()),fe.addGroup(0,z.length*3,0),fe.addGroup(z.length*3,j.length*3,1),fe.computeVertexNormals();let xe=new ai({side:Fn}),J=new qt(fe,[xe,xe]),Z=Math.min(...b.map($=>$[1]));function G($,ae){return new rs($,ae,.001).intersectObject(J,!1)[0]}return{point:B,section:N,width:I,height:P,minY:Z,g:fe,trace:G,inner:z,vertices:b,mesh:{vertices:K,faces:S},o:n,dispose(){fe.dispose(),xe.dispose()}}}function Kf(n,e,t,i,r){let s=Pn(...e).normalize(),a=Pn(0,1,0).cross(s);a.lengthSq()<1e-8&&a.set(1,0,0),a.normalize().multiplyScalar(r/i);let o=s.clone().cross(a),c=r/2-t.dot(a),l=r/2-t.dot(o),u=new Float32Array(r*r).fill(-1/0);for(let{points:h,indices:d}of n){let g=new Float32Array(h.length),x=Pn();for(let v=0;v<h.length;v+=3)x.fromArray(h,v),g[v]=x.dot(a)+c,g[v+1]=x.dot(o)+l,g[v+2]=x.dot(s);for(let v=0;v<d.length;v+=3){let f=3*d[v],p=3*d[v+1],w=3*d[v+2];g[f+1]>g[p+1]&&([f,p]=[p,f]),g[p+1]>g[w+1]&&([p,w]=[w,p]),g[f+1]>g[p+1]&&([f,p]=[p,f]);let M=g[f+1],E=g[p+1],D=g[w+1];for(let I=Math.max(0,Math.ceil(M-.5));I<Math.min(r,D-.5);I++){let P=I+.5,N=P<E?f:p,B=P<E?p:w,b=(P-M)/(D-M),S=(P-g[N+1])/(g[B+1]-g[N+1]),q=g[f]+(g[w]-g[f])*b,z=g[N]+(g[B]-g[N])*S,j=g[f+2]+(g[w+2]-g[f+2])*b,L=g[N+2]+(g[B+2]-g[N+2])*S;q>z&&([q,z]=[z,q],[j,L]=[L,j]);let F=(L-j)/(z-q);for(let Y=Math.max(0,Math.ceil(q-.5));Y<Math.min(r,z-.5);Y++){let K=I*r+Y;u[K]=Math.max(u[K],j+(Y+.5-q)*F)}}}}return(h,d)=>{let g=Math.floor(h.dot(a)+c),x=Math.floor(h.dot(o)+l);return g>=0&&g<r&&x>=0&&x<r&&u[x*r+g]>h.dot(s)+d}}function ih(n,e,t){let i=n.length/2,r=n.planar?n.height/2:n.radius,s=[[-i,-r],[i,-r],[i,r],[-i,r]].flatMap(([a,o])=>Pn(...e.forward([a,0,o])).add(t).toArray());return{points:new Float32Array(s),indices:[0,1,2,0,2,3],fine:n.planar}}var $s;function ep(n,e,t,i,r,s,a){let o=r,c=o.getContext("2d");$s??($s=document.createElement("canvas"));let l=$s.width=s?o.width/2:o.width,u=$s.height=s?o.height/2:o.height,h=$s.getContext("2d"),d=h.createImageData(l,u),g=d.data,x=2.1*Math.max(...n.vertices.map(B=>Pn(...B).length())),v=a?.fine&&!s?2048:1024,f=zr(t.world,s?1:7),p=new Uint8Array(l*u),w=new Uint8Array(l*u),M=Pn();if(n.coords?.length!==l*u*3){let B=n.coords=new Float32Array(l*u*3);for(let b=0;b<u;b++)for(let S=0;S<l;S++)n.point((S+.5)/l,(b+.5)/u).toArray(B,3*(b*l+S))}if(n.facing?.length!==l*u*3){let B=n.facing=new Float32Array(l*u*3),b=Pn();for(let S=0;S<u;S++)for(let q=0;q<l;q++){let z=(q+.5)/l,j=(S+.5)/u;b.copy(n.point(z,j,0)).sub(n.point(z,j,1)).normalize().toArray(B,3*(S*l+q))}}let E=Pn(...t.world).normalize();if(t.alt>0)for(let B of f){if(B[1]<=0)continue;let b=Kf(e,B,i,x,v),S=a&&Kf([a],B,i,x,v);for(let q=0;q<p.length;q++)b(M.fromArray(n.coords,3*q).add(i),x/v*1.6)||(p[q]++,S?.(M,x/v*1.6)&&w[q]++)}let D={Cer\u00E1mica:[247,229,193],Lat\u00F3n:[226,167,73],Madera:[198,134,91],Aluminio:[207,225,230],[Zs]:[250,249,245]}[n.o.material],I=n.o.material===as,P=f.length,N=B=>Math.max(0,Math.min(1,M.fromArray(n.facing,3*B).dot(E)*1.6));for(let B=0;B<p.length;B++){if(I){let S=N(B),q=S*(p[B]-w[B])/P,z=S*(w[B]/P)**(a?.fine?.5:.8);for(let j=0;j<3;j++)g[4*B+j]=Rr.shadow[j]*Math.max(0,1-q-z)+Rr.direct[j]*q+Rr.signal[j]*z;g[4*B+3]=255;continue}let b=.17+.83*N(B)*((p[B]-w[B])/P+(w[B]/P)**(a?.fine?.5:.8));for(let S=0;S<3;S++)g[4*B+S]=D[S]*b;g[4*B+3]=255}if(h.putImageData(d,0,0),c.imageSmoothingEnabled=!0,c.drawImage($s,0,0,o.width,o.height),n.o.art&&Fa(JSON.parse(n.o.art),c),n.o.engrave!=="Ninguno"){let{width:B,height:b}=o;c.fillStyle=I?"#e9d9b4":n.o.material===Zs?"#26363a":"#765235";for(let S=0;S<=20;S++)c.fillRect(0,S*(b-2)/20,S%5?7:15,2);n.o.engrave==="Escala y nombre"&&(c.font="bold 14px Georgia",c.fillText("SunMagic",20,18))}}function Js(n,e,t,i=!1){let r=0,s=0,a=0,o=0,c=Pn(...t.world).normalize(),l=c.clone().negate();if(t.alt>0)for(let u of e.cells){if(!fa(e,u,t.local).open)continue;r++;let h=Pn(...t.forward([u.x,0,u.z])),d=n.trace(h,l);if(!(!d||d.face.materialIndex!==0)){if(n.trace(h,c)){a++;continue}s++,o+=1-Math.abs(d.face.normal.dot(c))}}return{open:r,hits:s,blocked:a,stretch:s?o/s:1}}(()=>{let n={dial:"Dial",shadow:"Shadow",planar:"Planar",custom:"Personalizado",digital:"Digital",video:"Video",poem:"Poem",picture:"Picture",calendar:"Calendar",ring:"Ring"},e={dial:'<circle cx="5" cy="5" r="2.4"/><path d="M12 18V7" stroke-width="2.4"/><path d="M12 18l8.5-3"/><ellipse cx="12" cy="18" rx="10" ry="4"/>',shadow:'<circle cx="6" cy="5" r="3"/><path d="M3 11 8 21h14L12 6M7 15l6-6 4 6-7 3z" /><path d="m8 21 9-6 5 6" fill="currentColor"/>',planar:'<path d="m2 8 13-5 7 4-13 5Zm0 4 7 4 13-5M2 16l7 4 13-5M7 8l7-3m-4 4 7-3"/>',custom:'<path d="M3 4h8M3 4v17h17v-8M7 16l1-4L18 2l4 4-10 10-5 1ZM15 5l4 4"/>',magic:'<circle cx="12" cy="12" r="10" stroke-dasharray="1 2.14" stroke-width="3"/><circle cx="12" cy="12" r="7"/><path d="M5 15 18 7 11 19Z" fill="currentColor"/>',digital:'<g transform="rotate(22 12 12)"><path d="M6 5q6-6 12 0v13q-6 6-12 0Z M6 5q6 5 12 0 M9 10v7m3-7v8m3-8v7" stroke-dasharray="65 0"/><path d="M8 12h8m-8 3h8" stroke="#151e21"/></g>',video:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 8h18M3 16h18M7 5v3m5-3v3m5-3v3M7 16v3m5-3v3m5-3v3M10 10l4 2-4 2z"/>',poem:'<path d="M3 21 16 8M6 18Q5 5 21 3q0 6-3 9l-5 1 3 1q-3 4-10 4ZM12 21h9"/>',picture:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 17 6-6 5 5 3-3 5 5"/><circle cx="16" cy="9" r="2"/>',calendar:'<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="11" ry="7" transform="rotate(-36 12 12)"/><circle cx="18" cy="4" r="2" fill="currentColor"/>',ring:'<g transform="rotate(28 12 12)"><ellipse cx="12" cy="13" rx="7" ry="9"/><ellipse cx="13" cy="13" rx="5" ry="8"/><path d="M10 4V2h4v2M2 7l15 10"/><circle cx="17" cy="17" r="1" fill="currentColor"/></g>',lab:'<path d="M3 19 12 3l9 16ZM1 11h10l10 4m-10-4 11-2m-11 2 11 1"/>'},t=x=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+e[x]+"</svg>",i=["digital","planar","shadow","ring","dial"],r=["digital","video","poem","picture","calendar","custom"],s={fijo:"Fijo",movil1:"M\xF3vil",movil2:"Doble"},a=x=>x==="custom"?n[x]:"Sun"+n[x],o=x=>x==="digital"?"SunClock":a(x);function c(x){try{return localStorage.getItem("solar.nav."+x)}catch{}}function l(x,v){try{localStorage.setItem("solar.nav."+x,v)}catch{}}function u(x){let v=c(x);return r.includes(v)?v:"digital"}function h(x,v){return"#"+(x==="ring"?"ring":(x==="planar"?"planar/":"")+v)}function d(){let x=location.hash.slice(1)||new URLSearchParams(location.search).get("mode")||c("last")||"digital",[v,f]=x.split("/"),p=v==="planar"||v==="lab"?"planar":v==="ring"?"ring":"digital",w=p==="planar"||f&&v==="digital"?f:v;return{family:p,mode:r.includes(w)?w:u(p)}}function g(x,v=!1,f=!1){let p=L=>document.querySelector(L),w=v?"lab":x,M=document.createElement("style");M.textContent=`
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
`,document.head.append(M);let E=document.createElement("button"),D=matchMedia("(prefers-color-scheme: light)");E.id="tone",p("#help").before(E);let I="auto";try{I=localStorage.getItem("solar.theme")||I}catch{}function P(){document.documentElement.dataset.theme=I==="auto"?D.matches?"light":"dark":I;let L=Y=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;pointer-events:none" aria-hidden="true">'+Y+"</svg>";E.innerHTML=L({auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',dark:'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>'}[I]);let F=p("button#reset[aria-label*=Restablecer]");F&&(F.innerHTML=L('<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>')),E.title="Tema \xB7 "+{auto:"Autom\xE1tico",light:"Claro",dark:"Oscuro"}[I]+" \xB7 Cambiar",E.setAttribute("aria-label",E.title)}E.onclick=()=>{I={auto:"light",light:"dark",dark:"auto"}[I];try{localStorage.setItem("solar.theme",I)}catch{}P()},D.addListener(P),P(),document.addEventListener("DOMContentLoaded",P),addEventListener("storage",L=>{L.key==="solar.theme"&&(I=L.newValue||"auto",P())}),p("header").id="bar",p("#brand").href="/sunmagic/",p("#brand").innerHTML=t("magic")+"<span>SunMagic</span>",p("#help").textContent=f?"Taller":"Manual";let N=p("nav");N.id="tools",N.setAttribute("aria-label","Instrumentos");let B=p("h1");B.className=f?"guideTitle":"instrument",M.textContent+=`
#tools a{font:500 clamp(13px,3vw,15px) system-ui;gap:6px;min-height:44px}
.instrument{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:transparent!important}
.instrument select{font:500 15px system-ui;min-height:40px;margin:0;padding:5px 10px;width:auto;max-width:100%;border-radius:9px}
.instrument label{display:flex;align-items:center;gap:8px;margin:0}
.instrument .caption{font:14px/1.45 system-ui;color:var(--muted);max-width:75ch}
#forms .model .tabs,#forms .model h1,#forms .model .eyebrow{display:none}
#bar #brand{cursor:pointer}
@media(max-width:600px){.instrument .caption{display:none}#tools a{flex-direction:row;gap:3px;font-size:12px}#tools a svg{width:18px}}
@media(max-width:600px){#tools a{flex-direction:column;font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}
`;let b=location.pathname.startsWith("/sunring-design/")&&window.parent!==window,S={};for(let L of i){let F=S[L]=document.createElement("a");F.innerHTML=t(L)+"<span>"+a(L)+"</span>",F.onclick=Y=>{Y.ctrlKey||Y.metaKey||Y.shiftKey||Y.altKey||(L==="shadow"||L==="dial")&&x!==L||(b&&L!=="ring"?(Y.preventDefault(),parent.postMessage({sunFamily:L},location.origin)):!f&&F.hasAttribute("aria-current")&&Y.preventDefault())},N.append(F)}let q=p("link[rel=icon]")||document.createElement("link");q.rel="icon",document.head.append(q);function z(L,F,Y=""){let K=L==="ring";!f&&L!=="shadow"&&L!=="dial"&&(l("last",h(L,F).slice(1)),K||l(L,F));for(let fe of i){let xe=S[fe];xe.removeAttribute("aria-current"),fe===L&&xe.setAttribute("aria-current","page"),xe.href=fe==="dial"||fe==="shadow"?"/sunmagic/"+fe+"/":(f||K||x==="shadow"||x==="dial"?"/sunmagic/":"")+h(fe,u(fe)),b&&(xe.target="_top")}B.innerHTML="";let ye=K?"ring":F;if(f)B.innerHTML=t(ye)+"Manual \xB7 "+(L==="planar"?"SunPlanar \xB7 ":"")+o(ye);else if(L==="dial"){B.innerHTML="";let fe=document.createElement("span");fe.className="caption",fe.textContent=Y,B.append(fe)}else{let fe=document.createElement("label"),xe=document.createElement("select");fe.innerHTML=t(ye),xe.id="variant",xe.setAttribute("aria-label","Modo de "+a(L));for(let Z of K?Object.keys(s):r)xe.add(new Option(K?s[Z]:o(Z),Z));xe.value=F,xe.onchange=()=>{K?p('#forms [data-mode="'+xe.value+'"]')?.click():location.hash=h(L,xe.value)},fe.append(xe),B.append(fe);let J=document.createElement("span");J.className="caption",J.textContent=Y,B.append(J)}q.href="data:image/svg+xml,"+encodeURIComponent(t(L).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" color="#e5ac55" '))}SunIdentity.refresh=z,z(x==="dial"?"dial":x==="shadow"?"shadow":x==="ring"?"ring":v?"planar":"digital",x==="ring"?"movil1":x),p("#brand").href="/sunmagic/changelog.html#magic",p("#brand").title="Versiones e historial de SunMagic",f&&b&&(p("#help").href="./")}globalThis.SunIdentity={mount:g,icon:t,route:d,last:u,hash:h,label:a,program:o}})();(()=>{let n={Silueta:["Una luz re\xFAne las sombras de las piezas en una figura.","M5 10L45 22 5 35M32 9V35M55 6V39"],Anamorfosis:["Alinea los fragmentos para ver la imagen desde el foco puntual.","M3 22L57 4M3 22L57 40M21 18V26M39 10V30M56 5V39"],Multisombra:["De dos a cuatro luces alternas proyectan figuras distintas con las mismas piezas.","M3 5L54 37M3 37L54 5M30 13V31M55 4V38"],Articulado:["Gira cada pieza sobre su centro y observa c\xF3mo cambia la sombra.","M8 32L29 21 51 9M24 21a5 5 0 1 0 10 0a5 5 0 1 0-10 0"],Puzle:["Recupera la figura girando los fragmentos. Soluci\xF3n restablece la orientaci\xF3n.","M5 7H25V19H35V34H5ZM38 9H55V26H42"],Solar:["Elige latitud, fecha y hora solar para proyectar sobre el plano.","M4 35Q30 -18 56 35M4 36H58M30 8L42 35"],digital:["Proyecta las horas mediante canales orientados hacia el Sol.","M8 9V34M20 9V34M32 9V34M44 9V34M6 4L54 39"],video:["Convierte el movimiento de un v\xEDdeo en fotogramas solares.","M14 5L47 22 14 39Z"],picture:["Alterna im\xE1genes de alto contraste a distintas horas.","M4 5H55V37H4ZM5 32L21 15 34 29 44 20 55 31"],poem:["Asigna un verso a cada posici\xF3n del Sol.","M7 9H50M7 18H39M7 27H55M7 36H30"],calendar:["Usa la declinaci\xF3n solar para distinguir estaciones.","M4 34Q30 -19 56 34M4 34Q30 5 56 34M4 34H56"],custom:["Dibuja o importa matrices para definir tu secuencia.","M8 6H49V37H8ZM21 6V37M35 6V37M8 21H49"],fijo:["Orificio fijo y escalas interiores para leer cada mes.","M29 4a18 18 0 1 0 .1 0M14 12L43 32"],movil1:["Gira el collar hasta la fecha de uso para leer la hora.","M30 4a18 18 0 1 0 .1 0M4 22H56"],libra:["Centra la rendija e iguala la luz de dos ventanas.","M8 6L27 11V34L8 29ZM33 11L52 6V29L33 34ZM13 15V25M18 16V26M22 17V27"],cielo:["Aros cruzados y una esfera que se\xF1ala la fecha.","M30 4a18 18 0 1 0 .1 0M12 24Q30 34 48 19M20 38L40 6"],chronos:["Escala uniforme en un semicilindro.","M8 12Q12 38 52 30M8 20Q14 46 52 38M8 12V20M52 30V38M23 38L27 31M38 11L42 4M27 31C22 22 29 12 38 11C43 20 36 30 27 31Z"],subsolaris:["Un espejo proyecta el Sol sobre una c\xFApula.","M5 27C9 3 45 -1 56 22C42 10 19 12 5 27ZM25 31H35M30 31V40M21 40H39M50 27L30 31 25 11"],polaris:["Disco ecuatorial con un mapa en cada cara.","M30 8a22 13 0 1 0 .1 0M30 2V40M8 21H52M15 12L45 30M45 12L15 30"],vetro:["Horas y estaciones sobre una pared.","M8 5H52V39H8ZM30 11L14 34M30 11L24 35M30 11L36 35M30 11L46 34"],orbis:["Un rayo refractado cruza un bloque transparente.","M23 8H37L52 34H8ZM18 2L30 8 36 34"],patio:["Tu propia sombra da la hora en el suelo.","M30 5a3 3 0 1 0 .1 0M30 12V24M30 24L25 33M30 24L35 33M24 17H36M30 22a24 9 0 1 0 .1 0"],movil2:["Dos caras de lectura para dos ubicaciones. Elige la cara que corresponde.","M30 4a18 18 0 1 0 .1 0M5 16H55M5 27H55"]},e=document.createElement("style");e.textContent=`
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
`,document.head.append(e);let t=a=>'<svg aria-hidden="true" viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+n[a][1]+'"/></svg>';SunIdentity.glyph=t,SunIdentity.about=a=>n[a]?.[0]||"",SunIdentity.help=function({title:a,art:o,lead:c,rows:l=[],more:u=[],link:h}){let d=document.getElementById("helpBox"),g=(w,M)=>{let E=document.createElement(w);return M&&(E.textContent=M),E};d||(d=g("dialog"),d.id="helpBox",d.onclick=w=>{w.target===d&&d.close()},document.body.append(d));let x=g("div"),v=g("button","\xD7"),f=g("div");if(x.className="helpBar",v.type="button",v.setAttribute("aria-label","Cerrar"),v.onclick=()=>d.close(),x.append(g("h2",a),v),f.className="helpText",o){let w=g("figure");w.innerHTML='<svg aria-hidden="true" viewBox="0 0 268 100" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+o+"</svg>",f.append(w)}for(let w of[c].flat().filter(Boolean))f.append(g("p",w));let p=w=>{let M=g("dl");for(let[E,D]of w)M.append(g("dt",E),g("dd",D));f.append(M)};l.length&&p(l);for(let w of u)f.append(g("h3",w.title),g("p",w.lead)),w.rows?.length&&p(w.rows);if(h){let w=g("a",h[0]);w.href=h[1],f.append(w)}d.setAttribute("aria-label",a),d.replaceChildren(x,f),d.showModal(),d.scrollTop=0},SunIdentity.infoButton=function(a,o){let c=document.createElement("button");return c.type="button",c.className="infoBtn",c.setAttribute("aria-label","Informaci\xF3n \xB7 "+a),c.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.5"/></svg>',c.onclick=l=>{l.preventDefault(),l.stopPropagation(),o()},c};let i="solar.open";SunIdentity.owner=function(a){if(!a||typeof a!="object")return null;if(typeof a.type=="string"&&a.type.startsWith("sundial-")){let o=a.model||"libra";return/^[a-z]+$/.test(o)?{family:"dial",mode:o,url:"/sunmagic/dial/#"+o}:null}if(a.type==="sunshadow-1"||a.state?.parts&&Array.isArray(a.solution))return{family:"shadow",mode:"shadow",url:"/sunmagic/shadow/"};if(a.type==="sunring-1")return{family:"ring",mode:"ring",url:"/sunmagic/#ring"};if(typeof a.mode=="string"&&a.values&&typeof a.values=="object"){let o=a.planar?"planar":"digital";return["digital","video","poem","picture","calendar","custom"].includes(a.mode)?{family:o,mode:a.mode,url:"/sunmagic/"+SunIdentity.hash(o,a.mode)}:null}return null},SunIdentity.project=function({panel:a,here:o,save:c,open:l,restore:u,inset:h=!1}){let d=(N,B,b)=>{let S=document.createElement(N);return B&&!document.getElementById(B)&&(S.id=B),b&&(S.textContent=b),S},g=d("summary","","Proyecto"),x=d("div"),v=d("p","projectNote"),f=d("small","","Este navegador recuerda tu \xFAltimo dise\xF1o. El archivo sirve para conservar varios o llevarlos a otro dispositivo."),p=d("button","save","Guardar archivo"),w=d("button","open","Abrir archivo"),M=d("button","","Restaurar modelo"),E=d("input","load");for(let N of[p,w,M])N.type="button";x.className="projectActions",v.setAttribute("role","status"),E.type="file",E.accept=".json,application/json",E.hidden=!0,E.setAttribute("aria-label","Archivo de proyecto");let D=d("div");D.className=h?"projectInset":"",x.append(p,w,M),D.append(x,E,v,f),a.append(g,D);let I=N=>v.textContent=N;g.append(SunIdentity.infoButton("Proyecto",()=>SunIdentity.help({title:"Proyecto",art:'<path d="M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108"/><path class="moving" stroke="#edc489" stroke-width="3" d="M148 50H196M184 38L196 50 184 62"/>',lead:"Tu dise\xF1o cabe en un archivo peque\xF1o. Gu\xE1rdalo antes de hacer pruebas y podr\xE1s volver a este punto.",rows:[["Guardar archivo","Descarga el dise\xF1o completo. Sirve para seguir otro d\xEDa o en otro ordenador."],["Abrir archivo","Recupera un dise\xF1o guardado. Si es de otro instrumento de SunMagic, te lleva a \xE9l."],["Restaurar modelo","Vuelve a las medidas de partida. Guarda antes si quieres conservar lo que tienes."]]}))),p.onclick=()=>{try{let N=o(),B=c(),b=document.createElement("a"),S=new Date,q=z=>String(z).padStart(2,"0");b.href=URL.createObjectURL(new Blob([JSON.stringify(B,null,1)],{type:"application/json"})),b.download="sun"+N.family+(N.mode===N.family?"":"-"+N.mode)+"-"+S.getFullYear()+q(S.getMonth()+1)+q(S.getDate())+".json",b.click(),setTimeout(()=>URL.revokeObjectURL(b.href),3e4),I("Proyecto guardado en "+b.download+".")}catch(N){I("No se pudo guardar el proyecto."),console.error(N)}},w.onclick=()=>E.click(),M.onclick=()=>{u(),I("Modelo restaurado.")};async function P(N){try{await l(N),I("Proyecto abierto.")}catch(B){I("No se pudo abrir. Se conserva el dise\xF1o que ten\xEDas."),console.warn(B)}}return E.onchange=async()=>{let N=E.files[0];if(N)try{if(N.size>3e7)throw Error("tama\xF1o");let B=JSON.parse(await N.text()),b=SunIdentity.owner(B),S=o();if(!b)throw Error("tipo");if(b.family===S.family&&(b.mode===S.mode||!["digital","planar"].includes(b.family)))return await P(B);try{sessionStorage.setItem(i,JSON.stringify(B))}catch{return I("Este proyecto es de Sun"+b.family[0].toUpperCase()+b.family.slice(1)+". \xC1brelo desde ese taller.")}let q=window.top,z=new URL(b.url,location.origin).pathname===q.location.pathname;q.location.href=b.url,z&&q.location.reload()}catch(B){I("El archivo no es un proyecto de SunMagic."),console.warn(B)}finally{E.value=""}},{say:I,resume(){let N;try{N=JSON.parse(sessionStorage.getItem(i))}catch{}let B=SunIdentity.owner(N),b=o();return!B||B.family!==b.family||["digital","planar"].includes(B.family)&&B.mode!==b.mode?!1:(sessionStorage.removeItem(i),a.open=!0,P(N),!0)}}},SunIdentity.chooser=function(a,o,c){let l=document.createElement("dialog");l.className="modeMenu",l.setAttribute("aria-label",a);let u=document.createElement("div"),h=document.createElement("strong"),d=document.createElement("button"),g=document.createElement("div");return u.className="menuBar",h.textContent=a,d.type="button",d.textContent="\xD7",d.setAttribute("aria-label","Cerrar"),d.onclick=()=>l.close(),u.append(h,d),g.className="menuGrid",l.append(u,g),document.body.append(l),l.onclick=x=>{x.target===l&&l.close()},l.fill=x=>{g.replaceChildren();for(let v of o()){let f=document.createElement("button"),p=document.createElement("span"),w=document.createElement("strong"),M=document.createElement("small"),E=document.createElement("i");f.type="button",f.dataset.model=v.key,E.innerHTML=t(v.key),w.textContent=v.name,M.textContent=v.text||n[v.key][0],p.append(w,M),f.append(E,p),f.setAttribute("aria-pressed",String(v.key===x)),f.onclick=()=>{l.close(),v.key!==x&&c(v.key)},g.append(f)}},l.show_=x=>{l.fill(x),l.showModal(),l.querySelector("[aria-pressed=true]")?.focus()},l},SunIdentity.face=(a,o,c)=>{a.innerHTML=t(o)+'<span></span><em aria-hidden="true">\u25BE</em>',a.children[1].textContent=c};function r(a){let o=document.createElement("button");o.type="button",o.className="modeOpen",o.setAttribute("aria-haspopup","dialog");let c=document.querySelector("#tools [aria-current]")?.textContent.trim()||"SunMagic",l=SunIdentity.chooser(c+" \xB7 Elige modalidad",()=>[...a.options].map(d=>({key:d.value,name:d.text})),d=>{a.value=d,a.dispatchEvent(new Event("change",{bubbles:!0}))});a.after(o),a.classList.add("enhanced"),a.tabIndex=-1,a.setAttribute("aria-hidden","true");function u(){let d=a.selectedOptions[0];!d||!n[d.value]||(SunIdentity.face(o,d.value,d.text),o.setAttribute("aria-label","Modo \xB7 "+d.text))}a.addEventListener("change",()=>queueMicrotask(u)),a.syncMenu=u,u(),o.onclick=d=>{d.preventDefault(),l.show_(a.value)};let h=new MutationObserver(()=>{a.isConnected||(l.remove(),h.disconnect())});h.observe(a.closest("h1")||a.parentNode,{childList:!0,subtree:!0})}function s(){for(let a of document.querySelectorAll("select#variant:not(.enhanced),select#mode:not(.enhanced)"))a.options.length&&[...a.options].every(o=>n[o.value])&&r(a)}addEventListener("DOMContentLoaded",()=>{s(),new MutationObserver(s).observe(document.body,{childList:!0,subtree:!0})})})();var nn=n=>document.getElementById(n),rh=()=>Qf(n=>nn(n).value);function tp({receptor:n,height:e,check:t},i){nn("scene").hidden=i,nn("unfold").hidden=!i,nn("surfaceInfo").hidden=!n,nn("controls").hidden=nn("flat").hidden=nn("wallFormats").hidden=!n,nn("shadow").hidden=!!n,nn("aperture").closest("label").hidden=["axial","flat","screen"].includes(n?.o.kind);let r=n?.o.kind==="screen";for(let s of["radius","tilt","rx","ry","rz"])nn(s).closest("label").hidden=r;nn("screenSize").closest("label").hidden=!r,nn("wallInfo").textContent="Eje central a "+e.toFixed(1)+" mm de la mesa."+(n?" La elevaci\xF3n extra se suma a la holgura autom\xE1tica.":" Elige la geometr\xEDa del receptor."),n&&(nn("mounts").options[0].text=ka(n.o.kind)?document.body.dataset.family==="planar"?"Unida a las l\xE1minas":"Unida al gnomon":"Dos pies atornillados",nn("unfold").style.width=Math.min(100,100*n.width/n.height)+"%",nn("surfaceInfo").textContent=[i?"Mapa de superficie \xB7 "+n.width.toFixed(1)+" \xD7 "+n.height.toFixed(1)+" mm nominales":"",t?t.hits+" de "+t.open+" rayos centrales interceptados \xB7 "+t.blocked+" bloqueados por la pared":"Vista r\xE1pida",n.o.finish==="Transl\xFAcido"?"Translucidez visual. C\xE1lculo opaco.":"",n.warning||""].filter(Boolean).join(" \xB7 "))}function np({refresh:n,save:e,viewer:t,get:i,stop:r}){nn("wallFormats").onclick=s=>{if(s.target.tagName!=="BUTTON")return;let a=t.receiver;if(!a)return;let o=s.target.textContent.toLowerCase(),c=a.width,l=a.height,u=a.o.engrave==="Ninguno"?"":Array.from({length:21},(d,g)=>'<path d="M0 '+g*l/20+"h"+(g%5?7:15)*c/512+'"/>').join(""),h='<svg xmlns="http://www.w3.org/2000/svg" width="'+c+'mm" height="'+l+'mm" viewBox="0 0 '+c+" "+l+'"><g fill="none" stroke="black" stroke-width=".08"><rect id="contorno" width="'+c+'" height="'+l+'"/>'+u+"</g>"+(a.o.engrave==="Escala y nombre"?'<text x="'+20*c/512+'" y="'+18*l/512+'" font-size="'+14*l/512+'">SunMagic</text>':"")+"</svg>";e(o,o==="svg"?h:o==="step"?Hr(a.mesh):Li(a.mesh),"receptor")},nn("searchWall").onclick=async()=>{let{m:s,times:a,position:o,token:c}=i();if(!s)return;r();let l,u=nn("searchResult");nn("searchWall").disabled=!0;try{let h=a.filter((d,g)=>g%Math.ceil(a.length/7)===0);for(let d of["coax","cylinder","sphere","spiral","flat"])for(let g of[1.6,2.1,2.7].map(x=>Math.ceil(x*s.radius))){let x={...rh(),kind:d,r:g,arc:d==="cylinder"?155:135,x:0,y:0,z:0,tilt:0};if(g<10||g>180)continue;let v=ul(x,s,o(a[0])),f=0,p=0,w=0;for(let M of h){let E=Js(v,s,o(M));p+=E.hits,w+=E.open,f+=(E.hits*(1-.35*E.stretch)-E.blocked)/(E.open||1)}if(f=f/h.length-8e-4*(2*g+Math.max(0,-v.minY)),v.dispose(),w&&p&&(!l||l.score<f)&&(l={o:x,score:f,hits:p,total:w}),u.textContent="Comparando "+d+" \xB7 "+g+" mm\u2026",await new Promise(M=>setTimeout(M,0)),c!==i().token){u.textContent="B\xFAsqueda cancelada al cambiar el dise\xF1o.";return}}if(!l){u.textContent="Sin luz captada. Revisa estaci\xF3n y orientaci\xF3n.";return}nn("receiver").value=l.o.kind,nn("radius").value=l.o.r,nn("aperture").value=l.o.arc;for(let d of["rx","ry","rz","tilt"])nn(d).value=0;n(),u.textContent=l.hits+"/"+l.total+" rayos sobre "+h.length+" estados muestreados. Se penalizan la oblicuidad, la obstrucci\xF3n y el tama\xF1o. Verifica el montaje."}finally{nn("searchWall").disabled=!1}}}async function C1(n={}){var e,t=n,i=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){let{createRequire:y}=await import("node:module");var a=y(document.currentScript.src)}var o=!1;t.setup=function(){if(o)return;o=!0,t.initTBB();function y(O,X,pe=(Re=>Re)){if(X)for(let Re of X)O.push_back(pe(Re));return O}function _(O=0){return typeof O!="object"&&(O={segments:O}),{...t._DefaultCircularQuality(),...O}}t.segmentsFor=function(O,X){return t._SegmentsFor(_(X),O)},t.forDivisions=function(O,X){return t._ForDivisions(O,X)};function C(O,X=(pe=>pe)){let pe=[],Re=O.size();for(let Fe=0;Fe<Re;Fe++)pe.push(X(O.get(Fe)));return pe}function U(O,X,pe){let Re={failed:!1,failure:void 0},Fe=Sh(O(Re),X),rt;try{rt=pe(Fe)}finally{Eh(Fe)}if(Re.failed)throw rt.delete(),Re.failure;return rt}function H(O){return O._IsEmpty()?O.status():"NoError"}function te(O){let X=H(O);if(X!=="NoError")throw new t.ManifoldError(X)}function re(O){for(let X of O){let pe=H(X);if(pe!=="NoError"){for(let Re of O)Re.delete();throw new t.ManifoldError(pe)}}return O}function ne(O){return re([O])[0]}function ge(O){return typeof O?.[0]=="number"||typeof O?.x=="number"}function Se(O){let X=Array.isArray(O)?O:[...O];if(X.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};ge(X[0])&&(X=[X]);let pe=X.length,Re=0,Fe=X!==O;for(let on=0;on<pe;on++){let ei=X[on];Array.isArray(ei)||(Fe||(X=X.slice(),Fe=!0),ei=[...ei],X[on]=ei),Re+=ei.length}let rt=new Float64Array(Re*2),Vt=new Uint32Array(pe+1),bt=0,Zt=0;for(let on=0;on<pe;on++){let ei=X[on],en=ei.length;for(let ra=0;ra<en;ra++){let sa=ei[ra];Array.isArray(sa)?(rt[bt++]=sa[0],rt[bt++]=sa[1]):(rt[bt++]=sa.x,rt[bt++]=sa.y)}Zt+=en,Vt[on+1]=Zt}return{points:rt,offsets:Vt}}function Ce(O){return O[0]instanceof Array?{x:O[0][0],y:O[0][1]}:typeof O[0]=="number"?{x:O[0],y:O[1]??0}:O[0]}function Le(O){return O[0]instanceof Array?{x:O[0][0],y:O[0][1],z:O[0][2]}:typeof O[0]=="number"?{x:O[0],y:O[1]??0,z:O[2]??0}:O[0]}function Xe(O){if(O==="Square")return 0;if(O==="Round")return 1;if(O==="Miter")return 2;if(O==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function Je(O,X){if(O.length!==X)throw new TypeError(`Expected matrix with ${X} elements`)}let nt=t.CrossSection;function ot(O,X){if(O instanceof nt)return X(O);let pe=new t.CrossSection(O);try{return X(pe)}finally{pe.delete()}}t.CrossSection.prototype.translate=function(...O){return this._Translate(Ce(O))},t.CrossSection.prototype.scale=function(O){return typeof O=="number"?this._Scale({x:O,y:O}):this._Scale(Ce([O]))},t.CrossSection.prototype.transform=function(O){return Je(O,9),this._Transform(O)},t.CrossSection.prototype.mirror=function(O){return this._Mirror(Ce([O]))},t.CrossSection.prototype.warp=function(O){return U(X=>function(pe){if(!X.failed)try{let Re=Ie(pe,"double"),Fe=Ie(pe+8,"double"),rt=[Re,Fe];O(rt),T(pe,rt[0],"double"),T(pe+8,rt[1],"double")}catch(Re){X.failed=!0,X.failure=Re}},"vi",X=>this._Warp(X))},t.CrossSection.prototype.warpBatch=function(O){return U(X=>function(pe,Re){if(!X.failed)try{let Fe=t.HEAPF64??L;if(!Fe)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let rt=new Float64Array(Fe.buffer,pe,Re*2).slice();O(rt,Re);let Vt=t.HEAPF64??L;new Float64Array(Vt.buffer,pe,Re*2).set(rt)}catch(Fe){X.failed=!0,X.failure=Fe}},"vii",X=>this._WarpBatch(X))},t.CrossSection.prototype.decompose=function(){let O=this._Decompose(),X=C(O);return O.delete(),X},t.CrossSection.prototype.bounds=function(){let O=this._Bounds();return{min:["x","y"].map(X=>O.min[X]),max:["x","y"].map(X=>O.max[X])}},t.CrossSection.prototype.windingNumber=function(O){let X=new t.Vector_vec2;for(let Fe of O)X.push_back(Ce([Fe]));let pe=this._WindingNumber(X);X.delete();let Re=C(pe);return pe.delete(),Re},t.CrossSection.prototype.offset=function(O,X="Round",pe=2,Re=0){return this._Offset(O,Xe(X),pe,_(Re))},t.CrossSection.prototype.simplify=function(O=0){return this._Simplify(O)},t.CrossSection.prototype.extrude=function(O,X=0,pe=0,Re=[1,1],Fe=!1){typeof Re=="number"&&(Re=[Re,Re]),Re=Ce([Re]);let rt=this._ToPolygons(),Vt=t._Extrude(rt,O,X,pe,Re);rt.delete();let bt=ne(Vt);if(!Fe)return bt;let Zt=bt._Translate({x:0,y:0,z:-O/2});return bt.delete(),Zt},t.CrossSection.prototype.revolve=function(O=0,X=360){let pe=this._ToPolygons(),Re=t._Revolve(pe,_(O),X);return pe.delete(),ne(Re)},t.CrossSection.prototype.add=function(O){return ot(O,X=>this._add(X))},t.CrossSection.prototype.subtract=function(O){return ot(O,X=>this._subtract(X))},t.CrossSection.prototype.intersect=function(O){return ot(O,X=>this._intersect(X))},t.CrossSection.prototype.toPolygons=function(){let{points:O,offsets:X}=this._ToPolygonsPacked(),pe=X.length-1,Re=new Array(pe);for(let Fe=0;Fe<pe;Fe++){let rt=X[Fe],Vt=X[Fe+1],bt=new Array(Vt-rt);for(let Zt=rt,on=0;Zt<Vt;Zt++,on++)bt[on]=[O[Zt*2],O[Zt*2+1]];Re[Fe]=bt}return Re},t.Manifold.prototype.warp=function(O){let X=U(pe=>function(Re){if(!pe.failed)try{let Fe=Ie(Re,"double"),rt=Ie(Re+8,"double"),Vt=Ie(Re+16,"double"),bt=[Fe,rt,Vt];O(bt),T(Re,bt[0],"double"),T(Re+8,bt[1],"double"),T(Re+16,bt[2],"double")}catch(Fe){pe.failed=!0,pe.failure=Fe}},"vi",pe=>this._Warp(pe));return ne(X)},t.Manifold.prototype.warpBatch=function(O){let X=U(pe=>function(Re,Fe){if(!pe.failed)try{let rt=t.HEAPF64??L;if(!rt)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let Vt=new Float64Array(rt.buffer,Re,Fe*3).slice();O(Vt,Fe);let bt=t.HEAPF64??L;new Float64Array(bt.buffer,Re,Fe*3).set(Vt)}catch(rt){pe.failed=!0,pe.failure=rt}},"vii",pe=>this._WarpBatch(pe));return ne(X)};for(let O of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){let X=t.Manifold.prototype["_"+O[0].toUpperCase()+O.slice(1)];t.Manifold.prototype[O]=function(...pe){return ne(X.apply(this,pe))}}t.Manifold.prototype.asOriginal=function(O=-1){return ne(this._AsOriginal(O))};for(let O of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){let X=t.Manifold.prototype["_"+O[0].toUpperCase()+O.slice(1)];t.Manifold.prototype[O]=function(...pe){return te(this),X.apply(this,pe)}}t.Manifold.prototype.getPrecision=function(){let O=this._GetPrecision();return te(this),O},t.Manifold.prototype.minGap=function(O,X){return te(this),te(O),this._MinGap(O,X)},t.Manifold.prototype.calculateNormals=function(O=52.5){return ne(this._CalculateNormals(O))},t.Manifold.prototype.smoothByNormals=function(){return ne(this._SmoothByNormals())},t.Manifold.prototype.setProperties=function(O,X){let pe=this._NumProp(),Re=U(Fe=>function(rt,Vt,bt){if(!Fe.failed)try{let Zt=[];for(let en=0;en<O;++en)Zt[en]=Ie(rt+8*en,"double");let on=[];for(let en=0;en<3;++en)on[en]=Ie(Vt+8*en,"double");let ei=[];for(let en=0;en<pe;++en)ei[en]=Ie(bt+8*en,"double");X(Zt,on,ei);for(let en=0;en<O;++en)T(rt+8*en,Zt[en],"double")}catch(Zt){Fe.failed=!0,Fe.failure=Zt}},"viii",Fe=>this._SetProperties(O,Fe));return ne(Re)},t.Manifold.prototype.translate=function(...O){return this._Translate(Le(O))},t.Manifold.prototype.rotate=function(O,X,pe){return Array.isArray(O)?this._Rotate(...O):this._Rotate(O,X??0,pe??0)},t.Manifold.prototype.scale=function(O){return typeof O=="number"?this._Scale({x:O,y:O,z:O}):this._Scale(Le([O]))},t.Manifold.prototype.transform=function(O){return Je(O,16),this._Transform(O)},t.Manifold.prototype.mirror=function(O){return this._Mirror(Le([O]))},t.Manifold.prototype.trimByPlane=function(O,X=0){return this._TrimByPlane(Le([O]),X)},t.Manifold.prototype.slice=function(O=0){te(this);let X=this._Slice(O),pe=new nt(X);return X.delete(),pe},t.Manifold.prototype.project=function(){te(this);let O=this._Project(),X=new nt(O);return O.delete(),X},t.Manifold.prototype.windingNumber=function(O){te(this);let X=new t.Vector_vec3;for(let Fe of O)X.push_back(Le([Fe]));let pe=this._WindingNumber(X);X.delete();let Re=C(pe);return pe.delete(),Re},t.Manifold.prototype.rayCast=function(O,X){te(this);let pe=this._RayCast(Le([O]),Le([X])),Re=C(pe,Fe=>({originalID:Fe.originalID,faceID:Fe.faceID,distance:Fe.distance,position:["x","y","z"].map(rt=>Fe.position[rt]),normal:["x","y","z"].map(rt=>Fe.normal[rt]),crossing:Fe.crossing}));return pe.delete(),Re},t.Manifold.prototype.split=function(O){let X=this._Split(O),pe=C(X);return X.delete(),re(pe)},t.Manifold.prototype.splitByPlane=function(O,X=0){let pe=this._SplitByPlane(Le([O]),X),Re=C(pe);return pe.delete(),re(Re)},t.Manifold.prototype.decompose=function(){let O=this._Decompose(),X=C(O);return O.delete(),re(X)},t.Manifold.prototype.boundingBox=function(){te(this);let O=this._boundingBox();return{min:["x","y","z"].map(X=>O.min[X]),max:["x","y","z"].map(X=>O.max[X])}},t.Manifold.prototype.simplify=function(O=0){return ne(this._Simplify(O))};class mt{constructor(X,{numProp:pe=3,triVerts:Re=new Uint32Array,vertProperties:Fe=new X,mergeFromVert:rt=new Uint32Array,mergeToVert:Vt=new Uint32Array,runIndex:bt=new Uint32Array,runOriginalID:Zt=new Uint32Array,faceID:on=new Uint32Array,halfedgeTangent:ei=new X,runTransform:en=new X,runFlags:ra=new Uint8Array}={}){this.numProp=pe,this.triVerts=Re,this.vertProperties=Fe,this.mergeFromVert=rt,this.mergeToVert=Vt,this.runIndex=bt,this.runOriginalID=Zt,this.faceID=on,this.halfedgeTangent=ei,this.runTransform=en,this.runFlags=ra}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(X){return this.triVerts.subarray(3*X,3*(X+1))}position(X){return this.vertProperties.subarray(this.numProp*X,this.numProp*X+3)}extras(X){return this.vertProperties.subarray(this.numProp*X+3,this.numProp*(X+1))}tangent(X){return this.halfedgeTangent.subarray(4*X,4*(X+1))}transform(X){let pe=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(X>=0&&12*(X+1)<=(this.runTransform?.length??0)))return pe;for(let Re of[0,1,2,3])for(let Fe of[0,1,2])pe[4*Re+Fe]=this.runTransform[12*X+3*Re+Fe];return pe}backside(X){return this.runFlags!=null&&X<this.runFlags.length&&(this.runFlags[X]&1)!==0}hasNormals(X){return this.runFlags!=null&&X<this.runFlags.length&&(this.runFlags[X]&2)!==0}}class _t extends mt{constructor(X){super(Float32Array,X)}merge(X=0){return new _t(t._Merge(this,X))}}class Ht extends mt{constructor(X){super(Float64Array,X)}merge(X=0){return new Ht(t._Merge64(this,X))}}let Gt=Symbol.for("manifold-3d.Mesh64");Ht.prototype[Gt]=!0,t.Mesh=_t,t.Mesh64=Ht,t.Manifold.prototype.getMesh=function(){return te(this),new _t(this._GetMeshJS())},t.Manifold.prototype.getMesh64=function(){return te(this),new Ht(this._GetMesh64JS())},t.ManifoldError=function(X,...pe){let Re=t._ErrorMessage(t.status[X]?.value??-1),Fe=Error.apply(this,[Re,...pe]);Fe.name=this.name="ManifoldError",this.message=Fe.message,this.stack=Fe.stack,this.code=X},t.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:t.ManifoldError,writable:!0,configurable:!0}}),t.CrossSection=function(O){let{points:X,offsets:pe}=Se(O);return t._OfPolygonsPacked(X,pe)},t.CrossSection.evenOdd=function(O){let{points:X,offsets:pe}=Se(O);return t._EvenOdd(X,pe)},t.CrossSection.nonZero=function(O){let{points:X,offsets:pe}=Se(O);return t._NonZero(X,pe)},t.CrossSection.square=function(...O){let X;O.length==0?X={x:1,y:1}:typeof O[0]=="number"?X={x:O[0],y:O[0]}:X=Ce(O);let pe=O[1]||!1;return t._Square(X,pe)},t.CrossSection.circle=function(O,X=0){return t._Circle(O,_(X))};function Mn(O){return function(...X){X.length==1&&(X=X[0]);let pe=new t.Vector_crossSection;for(let Fe of X)ot(Fe,rt=>pe.push_back(rt));let Re=t["_crossSection"+O](pe);return pe.delete(),Re}}t.CrossSection.union=Mn("UnionN"),t.CrossSection.difference=Mn("DifferenceN"),t.CrossSection.intersection=Mn("IntersectionN");function yn(O,X){y(O,X,pe=>pe instanceof Array?{x:pe[0],y:pe[1]}:pe)}t.CrossSection.hull=function(...O){O.length==1&&(O=O[0]);let X=new t.Vector_vec2;for(let Re of O)if(Re instanceof nt)t._crossSectionCollectVertices(X,Re);else if(ge(Re))yn(X,[Re]);else{let Fe=ge(Re[0])?[Re]:Re;for(let rt of Fe)yn(X,rt)}let pe=t._crossSectionHullPoints(X);return X.delete(),pe},t.CrossSection.prototype=Object.create(nt.prototype),Object.defineProperty(t.CrossSection,Symbol.hasInstance,{get:()=>O=>O instanceof nt});let Tn=t.Manifold;t.Manifold=function(O){return ne(O?.[Gt]?t._FromMesh64(O):t._FromMesh(O))},t.Manifold.tetrahedron=function(){return ne(t._Tetrahedron())},t.Manifold.cube=function(...O){let X;O.length==0?X={x:1,y:1,z:1}:typeof O[0]=="number"?X={x:O[0],y:O[0],z:O[0]}:X=Le(O);let pe=O[1]||!1;return ne(t._Cube(X,pe))},t.Manifold.cylinder=function(O,X,pe=-1,Re=0,Fe=!1){return ne(t._Cylinder(O,X,pe,_(Re),Fe))},t.Manifold.sphere=function(O,X=0){return ne(t._Sphere(O,_(X)))},t.Manifold.extrude=function(O,X,pe=0,Re=0,Fe=[1,1],rt=!1){return ot(O,Vt=>Vt.extrude(X,pe,Re,Fe,rt))},t.Manifold.revolve=function(O,X=0,pe=360){return ot(O,Re=>Re.revolve(X,pe))},t.Manifold.reserveIDs=function(O){return t._ReserveIDs(O)};function Cn(O){return function(...X){X.length==1&&(X=X[0]);let pe=new t.Vector_manifold;for(let Fe of X)pe.push_back(Fe);let Re=t["_manifold"+O+"N"](pe);return pe.delete(),Re}}t.Manifold.union=Cn("Union"),t.Manifold.difference=Cn("Difference"),t.Manifold.intersection=Cn("Intersection");function jn(O,X,pe){return U(Re=>function(Fe){if(Re.failed)return X-1;try{let rt=Ie(Fe,"double"),Vt=Ie(Fe+8,"double"),bt=Ie(Fe+16,"double");return O([rt,Vt,bt])}catch(rt){return Re.failed=!0,Re.failure=rt,X-1}},"di",pe)}t.Manifold.levelSet=function(O,X,pe,Re=0,Fe=-1){let rt={min:{x:X.min[0],y:X.min[1],z:X.min[2]},max:{x:X.max[0],y:X.max[1],z:X.max[2]}};return ne(jn(O,Re,Vt=>t._LevelSet(Vt,rt,pe,Re,Fe)))},t.ExecutionContext.prototype.fromMesh=function(O){return ne(O?.[Gt]?this._FromMesh64(O):this._FromMesh(O))},t.ExecutionContext.prototype.levelSet=function(O,X,pe,Re=0,Fe=-1){let rt={min:{x:X.min[0],y:X.min[1],z:X.min[2]},max:{x:X.max[0],y:X.max[1],z:X.max[2]}};return ne(jn(O,Re,Vt=>this._LevelSet(Vt,rt,pe,Re,Fe)))};function Qn(O,X){y(O,X,pe=>pe instanceof Array?{x:pe[0],y:pe[1],z:pe[2]}:pe)}t.Manifold.hull=function(...O){O.length==1&&(O=O[0]);let X=[],pe=new t.Vector_vec3;for(let bt of O)bt instanceof Tn?X.push(bt):ge(bt)?Qn(pe,[bt]):Qn(pe,bt);if(pe.size()==0){let bt=new t.Vector_manifold;y(bt,X),pe.delete();let Zt=t._manifoldHull(bt);return bt.delete(),ne(Zt)}let Re=1/0;for(let bt of X){let Zt=H(bt);if(Zt!=="NoError")throw pe.delete(),new t.ManifoldError(Zt);t._manifoldCollectVertices(pe,bt),bt._IsEmpty()||(Re=Math.min(Re,bt._GetPrecision()))}let Fe=t._manifoldHullPoints(pe);if(pe.delete(),!isFinite(Re)||Re==Fe._GetPrecision())return ne(Fe);let rt=Fe._WithPrecision(Re);Fe.delete();let Vt=rt._Hull();return rt.delete(),ne(Vt)},t.Manifold.prototype=Object.create(Tn.prototype),Object.defineProperty(t.Manifold,Symbol.hasInstance,{get:()=>O=>O instanceof Tn}),t.triangulate=function(O,X=-1,pe=!0){let{points:Re,offsets:Fe}=Se(O),rt=t._Triangulate(Re,Fe,X,pe),Vt=rt.length/3,bt=new Array(Vt);for(let Zt=0,on=0;Zt<Vt;Zt++,on+=3)bt[Zt]=[rt[on],rt[on+1],rt[on+2]];return bt},t.version=function(){let O=t._Version();return[O[0],O[1],O[2]]}};var c=[],l="./this.program",u=(y,_)=>{throw _},h=document.currentScript.src,d="";function g(y){return t.locateFile?t.locateFile(y,d):d+y}var x,v;if(s){var f=a("node:fs");h.startsWith("file:")&&(d=a("node:path").dirname(a("node:url").fileURLToPath(h))+"/"),v=y=>{y=D(y)?new URL(y):y;var _=f.readFileSync(y);return _},x=async(y,_=!0)=>{y=D(y)?new URL(y):y;var C=f.readFileSync(y,_?void 0:"utf8");return C},process.argv.length>1&&(l=process.argv[1].replace(/\\/g,"/")),c=process.argv.slice(2),u=(y,_)=>{throw process.exitCode=y,_}}else if(i||r){try{d=new URL(".",h).href}catch{}r&&(v=y=>{var _=new XMLHttpRequest;return _.open("GET",y,!1),_.responseType="arraybuffer",_.send(null),new Uint8Array(_.response)}),x=async y=>{if(D(y))return new Promise((C,U)=>{var H=new XMLHttpRequest;H.open("GET",y,!0),H.responseType="arraybuffer",H.onload=()=>{if(H.status==200||H.status==0&&H.response){C(H.response);return}U(H.status)},H.onerror=U,H.send(null)});var _=await fetch(y,{credentials:"same-origin"});if(_.ok)return _.arrayBuffer();throw new Error(_.status+" : "+_.url)}}var p=console.log.bind(console),w=console.error.bind(console),M,E=!1,D=y=>y.startsWith("file://"),I,P,N,B,b,S,q,z,j,L,F,Y,K=!1;function ye(){var y=ja.buffer;N=new Int8Array(y),b=new Int16Array(y),B=new Uint8Array(y),S=new Uint16Array(y),q=new Int32Array(y),z=new Uint32Array(y),j=new Float32Array(y),L=new Float64Array(y),F=new BigInt64Array(y),Y=new BigUint64Array(y)}function fe(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)me(t.preRun.shift());V(dt)}function xe(){K=!0,Or.K()}function J(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)ft(t.postRun.shift());V(Mt)}function Z(y){t.onAbort?.(y),y="Aborted("+y+")",w(y),E=!0,y+=". Build with -sASSERTIONS for more info.";var _=new WebAssembly.RuntimeError(y);throw P?.(_),_}var G;function $(){return t.locateFile?g("manifold.wasm"):new URL("manifold.wasm",document.currentScript.src).href}function ae(y){if(y==G&&M)return new Uint8Array(M);if(v)return v(y);throw"both async and sync fetching of the wasm failed"}async function ue(y){if(!M)try{var _=await x(y);return new Uint8Array(_)}catch{}return ae(y)}async function Ee(y,_){try{var C=await ue(y),U=await WebAssembly.instantiate(C,_);return U}catch(H){w(`failed to asynchronously prepare wasm: ${H}`),Z(H)}}async function Te(y,_,C){if(!y&&!D(_)&&!s)try{var U=fetch(_,{credentials:"same-origin"}),H=await WebAssembly.instantiateStreaming(U,C);return H}catch(te){w(`wasm streaming compile failed: ${te}`),w("falling back to ArrayBuffer instantiation")}return Ee(_,C)}function Pe(){var y={a:_m};return y}async function je(){function y(te,re){return Or=te.exports,Or=bm(Or),ym(Or),ye(),Or}function _(te){return y(te.instance)}var C=Pe();if(t.instantiateWasm)return new Promise((te,re)=>{t.instantiateWasm(C,(ne,ge)=>{te(y(ne,ge))})});G??(G=$());var U=await Te(M,G,C),H=_(U);return H}class Ye{constructor(_){Ch(this,"name","ExitStatus");this.message=`Program terminated with exit(${_})`,this.status=_}}var V=y=>{for(;y.length>0;)y.shift()(t)},Mt=[],ft=y=>Mt.push(y),dt=[],me=y=>dt.push(y);function Ie(y,_="i8"){switch(_.endsWith("*")&&(_="*"),_){case"i1":return N[y>>>0];case"i8":return N[y>>>0];case"i16":return b[y>>>1>>>0];case"i32":return q[y>>>2>>>0];case"i64":return F[y>>>3>>>0];case"float":return j[y>>>2>>>0];case"double":return L[y>>>3>>>0];case"*":return z[y>>>2>>>0];default:Z(`invalid type for getValue: ${_}`)}}var we=!0;function T(y,_,C="i8"){switch(C.endsWith("*")&&(C="*"),C){case"i1":N[y>>>0]=_;break;case"i8":N[y>>>0]=_;break;case"i16":b[y>>>1>>>0]=_;break;case"i32":q[y>>>2>>>0]=_;break;case"i64":F[y>>>3>>>0]=BigInt(_);break;case"float":j[y>>>2>>>0]=_;break;case"double":L[y>>>3>>>0]=_;break;case"*":z[y>>>2>>>0]=_;break;default:Z(`invalid type for setValue: ${C}`)}}class A{constructor(_){this.excPtr=_,this.ptr=_-24}set_type(_){z[this.ptr+4>>>2>>>0]=_}get_type(){return z[this.ptr+4>>>2>>>0]}set_destructor(_){z[this.ptr+8>>>2>>>0]=_}get_destructor(){return z[this.ptr+8>>>2>>>0]}set_caught(_){_=_?1:0,N[this.ptr+12>>>0]=_}get_caught(){return N[this.ptr+12>>>0]!=0}set_rethrown(_){_=_?1:0,N[this.ptr+13>>>0]=_}get_rethrown(){return N[this.ptr+13>>>0]!=0}init(_,C){this.set_adjusted_ptr(0),this.set_type(_),this.set_destructor(C)}set_adjusted_ptr(_){z[this.ptr+16>>>2>>>0]=_}get_adjusted_ptr(){return z[this.ptr+16>>>2>>>0]}}var se=0,de=0;function be(y,_,C){y>>>=0,_>>>=0,C>>>=0;var U=new A(y);throw U.init(_,C),se=y,de++,se}var ve=()=>Z(""),Oe={},Ne=y=>{for(;y.length;){var _=y.pop(),C=y.pop();C(_)}};function Be(y){return this.fromWireType(z[y>>>2>>>0])}var lt={},Ae={},He={},at=class extends Error{constructor(_){super(_),this.name="InternalError"}},Ze=y=>{throw new at(y)},De=(y,_,C)=>{y.forEach(ne=>He[ne]=_);function U(ne){var ge=C(ne);ge.length!==y.length&&Ze("Mismatched type converter count");for(var Se=0;Se<y.length;++Se)le(y[Se],ge[Se])}var H=new Array(_.length),te=[],re=0;for(let[ne,ge]of _.entries())Ae.hasOwnProperty(ge)?H[ne]=Ae[ge]:(te.push(ge),lt.hasOwnProperty(ge)||(lt[ge]=[]),lt[ge].push(()=>{H[ne]=Ae[ge],++re,re===te.length&&U(H)}));te.length===0&&U(H)},pt=function(y){y>>>=0;var _=Oe[y];delete Oe[y];var C=_.rawConstructor,U=_.rawDestructor,H=_.fields,te=H.map(re=>re.getterReturnType).concat(H.map(re=>re.setterArgumentType));De([y],te,re=>{var ne={};for(var[ge,Se]of H.entries()){let Ce=re[ge],Le=Se.getter,Xe=Se.getterContext,Je=re[ge+H.length],nt=Se.setter,ot=Se.setterContext;ne[Se.fieldName]={read:mt=>Ce.fromWireType(Le(Xe,mt)),write:(mt,_t)=>{var Ht=[];nt(ot,mt,Je.toWireType(Ht,_t)),Ne(Ht)},optional:Ce.optional}}return[{name:_.name,fromWireType:Ce=>{var Le={};for(var Xe in ne)Le[Xe]=ne[Xe].read(Ce);return U(Ce),Le},toWireType:(Ce,Le)=>{for(var Xe in ne)if(!(Xe in Le)&&!ne[Xe].optional)throw new TypeError(`Missing field: "${Xe}"`);var Je=C();for(Xe in ne)ne[Xe].write(Je,Le[Xe]);return Ce!==null&&Ce.push(U,Je),Je},readValueFromPointer:Be,destructorFunction:U}]})},Ge=y=>{y>>>=0;for(var _="";;){var C=B[y++>>>0];if(!C)return _;_+=String.fromCharCode(C)}},At=class extends Error{constructor(_){super(_),this.name="BindingError"}},W=y=>{throw new At(y)};function qe(y,_,C={}){var U=_.name;if(y||W(`type "${U}" must have a positive integer typeid pointer`),Ae.hasOwnProperty(y)){if(C.ignoreDuplicateRegistrations)return;W(`Cannot register type '${U}' twice`)}if(Ae[y]=_,delete He[y],lt.hasOwnProperty(y)){var H=lt[y];delete lt[y],H.forEach(te=>te())}}function le(y,_,C={}){return qe(y,_,C)}var _e=(y,_,C)=>{switch(_){case 1:return C?U=>N[U>>>0]:U=>B[U>>>0];case 2:return C?U=>b[U>>>1>>>0]:U=>S[U>>>1>>>0];case 4:return C?U=>q[U>>>2>>>0]:U=>z[U>>>2>>>0];case 8:return C?U=>F[U>>>3>>>0]:U=>Y[U>>>3>>>0];default:throw new TypeError(`invalid integer width (${_}): ${y}`)}},he=function(y,_,C,U,H){y>>>=0,_>>>=0,C>>>=0,_=Ge(_);let te=U===0n,re=ne=>ne;if(te){let ne=C*8;re=ge=>BigInt.asUintN(ne,ge),H=re(H)}le(y,{name:_,fromWireType:re,toWireType:(ne,ge)=>(typeof ge=="number"&&(ge=BigInt(ge)),ge),readValueFromPointer:_e(_,C,!te),destructorFunction:null})};function Me(y,_,C,U){y>>>=0,_>>>=0,_=Ge(_),le(y,{name:_,fromWireType:function(H){return!!H},toWireType:function(H,te){return te?C:U},readValueFromPointer:function(H){return this.fromWireType(B[H>>>0])},destructorFunction:null})}var ze=y=>({count:y.count,deleteScheduled:y.deleteScheduled,preservePointerOnDelete:y.preservePointerOnDelete,ptr:y.ptr,ptrType:y.ptrType,smartPtr:y.smartPtr,smartPtrType:y.smartPtrType}),ct=y=>{function _(C){return C.$$.ptrType.registeredClass.name}W(_(y)+" instance already deleted")},xt=!1,Qe=y=>{},Lt=y=>{y.smartPtr?y.smartPtrType.rawDestructor(y.smartPtr):y.ptrType.registeredClass.rawDestructor(y.ptr)},zt=y=>{y.count.value-=1;var _=y.count.value===0;_&&Lt(y)},ln=y=>globalThis.FinalizationRegistry?(xt=new FinalizationRegistry(_=>{zt(_.$$)}),ln=_=>{var C=_.$$,U=!!C.smartPtr;if(U){var H={$$:C};xt.register(_,H,_)}return _},Qe=_=>xt.unregister(_),ln(y)):(ln=_=>_,y),li=[],En=()=>{for(;li.length;){var y=li.pop();y.$$.deleteScheduled=!1,y.delete()}},gi,vi=()=>{let y=xi.prototype;Object.assign(y,{isAliasOf(C){if(!(this instanceof xi)||!(C instanceof xi))return!1;var U=this.$$.ptrType.registeredClass,H=this.$$.ptr;C.$$=C.$$;for(var te=C.$$.ptrType.registeredClass,re=C.$$.ptr;U.baseClass;)H=U.upcast(H),U=U.baseClass;for(;te.baseClass;)re=te.upcast(re),te=te.baseClass;return U===te&&H===re},clone(){if(this.$$.ptr||ct(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var C=ln(Object.create(Object.getPrototypeOf(this),{$$:{value:ze(this.$$)}}));return C.$$.count.value+=1,C.$$.deleteScheduled=!1,C},delete(){this.$$.ptr||ct(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&W("Object already scheduled for deletion"),Qe(this),zt(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||ct(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&W("Object already scheduled for deletion"),li.push(this),li.length===1&&gi&&gi(En),this.$$.deleteScheduled=!0,this}});let _=Symbol.dispose;_&&(y[_]=y.delete)};function xi(){}var vn=(y,_)=>Object.defineProperty(_,"name",{value:y}),or={},Ri=(y,_,C)=>{if(y[_].overloadTable===void 0){var U=y[_];y[_]=function(...H){return y[_].overloadTable.hasOwnProperty(H.length)||W(`Function '${C}' called with an invalid number of arguments (${H.length}) - expects one of (${y[_].overloadTable})!`),y[_].overloadTable[H.length].apply(this,H)},y[_].overloadTable=[],y[_].overloadTable[U.argCount]=U}},lr=(y,_,C)=>{t.hasOwnProperty(y)?((C===void 0||t[y].overloadTable!==void 0&&t[y].overloadTable[C]!==void 0)&&W(`Cannot register public name '${y}' twice`),Ri(t,y,y),t[y].overloadTable.hasOwnProperty(C)&&W(`Cannot register multiple overloads of a function with the same number of arguments (${C})!`),t[y].overloadTable[C]=_):(t[y]=_,t[y].argCount=C)},qa=48,Sl=57,El=y=>{y=y.replace(/[^a-zA-Z0-9_]/g,"$");var _=y.charCodeAt(0);return _>=qa&&_<=Sl?`_${y}`:y};function Al(y,_,C,U,H,te,re,ne){this.name=y,this.constructor=_,this.instancePrototype=C,this.rawDestructor=U,this.baseClass=H,this.getActualType=te,this.upcast=re,this.downcast=ne,this.pureVirtualFunctions=[]}var R=(y,_,C)=>{for(;_!==C;)_.upcast||W(`Expected null or instance of ${C.name}, got an instance of ${_.name}`),y=_.upcast(y),_=_.baseClass;return y},ee=y=>{if(y===null)return"null";var _=typeof y;return _==="object"||_==="array"||_==="function"?y.toString():""+y};function oe(y,_){if(_===null)return this.isReference&&W(`null is not a valid ${this.name}`),0;_.$$||W(`Cannot pass "${ee(_)}" as a ${this.name}`),_.$$.ptr||W(`Cannot pass deleted object as a pointer of type ${this.name}`);var C=_.$$.ptrType.registeredClass,U=R(_.$$.ptr,C,this.registeredClass);return U}function ce(y,_){var C;if(_===null)return this.isReference&&W(`null is not a valid ${this.name}`),this.isSmartPointer?(C=this.rawConstructor(),y!==null&&y.push(this.rawDestructor,C),C):0;(!_||!_.$$)&&W(`Cannot pass "${ee(_)}" as a ${this.name}`),_.$$.ptr||W(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&_.$$.ptrType.isConst&&W(`Cannot convert argument of type ${_.$$.smartPtrType?_.$$.smartPtrType.name:_.$$.ptrType.name} to parameter type ${this.name}`);var U=_.$$.ptrType.registeredClass;if(C=R(_.$$.ptr,U,this.registeredClass),this.isSmartPointer)switch(_.$$.smartPtr===void 0&&W("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:_.$$.smartPtrType===this?C=_.$$.smartPtr:W(`Cannot convert argument of type ${_.$$.smartPtrType?_.$$.smartPtrType.name:_.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:C=_.$$.smartPtr;break;case 2:if(_.$$.smartPtrType===this)C=_.$$.smartPtr;else{var H=_.clone();C=this.rawShare(C,un.toHandle(()=>H.delete())),y!==null&&y.push(this.rawDestructor,C)}break;default:W("Unsupported sharing policy")}return C}function ie(y,_){if(_===null)return this.isReference&&W(`null is not a valid ${this.name}`),0;_.$$||W(`Cannot pass "${ee(_)}" as a ${this.name}`),_.$$.ptr||W(`Cannot pass deleted object as a pointer of type ${this.name}`),_.$$.ptrType.isConst&&W(`Cannot convert argument of type ${_.$$.ptrType.name} to parameter type ${this.name}`);var C=_.$$.ptrType.registeredClass,U=R(_.$$.ptr,C,this.registeredClass);return U}var Ue=(y,_,C)=>{if(_===C)return y;if(C.baseClass===void 0)return null;var U=Ue(y,_,C.baseClass);return U===null?null:C.downcast(U)},$e={},tt=(y,_)=>{for(_===void 0&&W("ptr should not be undefined");y.baseClass;)_=y.upcast(_),y=y.baseClass;return _},it=(y,_)=>(_=tt(y,_),$e[_]),ht=(y,_)=>{(!_.ptrType||!_.ptr)&&Ze("makeClassHandle requires ptr and ptrType");var C=!!_.smartPtrType,U=!!_.smartPtr;return C!==U&&Ze("Both smartPtrType and smartPtr must be specified"),_.count={value:1},ln(Object.create(y,{$$:{value:_,writable:!0}}))};function gt(y){var _=this.getPointee(y);if(!_)return this.destructor(y),null;var C=it(this.registeredClass,_);if(C!==void 0){if(C.$$.count.value===0)return C.$$.ptr=_,C.$$.smartPtr=y,C.clone();var U=C.clone();return this.destructor(y),U}function H(){return this.isSmartPointer?ht(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:_,smartPtrType:this,smartPtr:y}):ht(this.registeredClass.instancePrototype,{ptrType:this,ptr:y})}var te=this.registeredClass.getActualType(_),re=or[te];if(!re)return H.call(this);var ne;this.isConst?ne=re.constPointerType:ne=re.pointerType;var ge=Ue(_,this.registeredClass,ne.registeredClass);return ge===null?H.call(this):this.isSmartPointer?ht(ne.registeredClass.instancePrototype,{ptrType:ne,ptr:ge,smartPtrType:this,smartPtr:y}):ht(ne.registeredClass.instancePrototype,{ptrType:ne,ptr:ge})}var st=()=>{Object.assign(Ut.prototype,{getPointee(y){return this.rawGetPointee&&(y=this.rawGetPointee(y)),y},destructor(y){this.rawDestructor?.(y)},readValueFromPointer:Be,fromWireType:gt})};function Ut(y,_,C,U,H,te,re,ne,ge,Se,Ce){this.name=y,this.registeredClass=_,this.isReference=C,this.isConst=U,this.isSmartPointer=H,this.pointeeType=te,this.sharingPolicy=re,this.rawGetPointee=ne,this.rawConstructor=ge,this.rawShare=Se,this.rawDestructor=Ce,!H&&_.baseClass===void 0?U?(this.toWireType=oe,this.destructorFunction=null):(this.toWireType=ie,this.destructorFunction=null):this.toWireType=ce}var jt=(y,_,C)=>{t.hasOwnProperty(y)||Ze("Replacing nonexistent public symbol"),t[y].overloadTable!==void 0&&C!==void 0?t[y].overloadTable[C]=_:(t[y]=_,t[y].argCount=C)},$t=y=>ia.get(y),Hn=(y,_,C=[],U=!1)=>{var H=$t(_),te=H(...C);function re(ne){return y[0]=="p"?ne>>>0:ne}return re(te)},kt=(y,_,C=!1)=>(...U)=>Hn(y,_,U,C),Ke=(y,_,C=!1)=>{y=Ge(y);function U(){if(y.includes("p"))return kt(y,_,C);var te=$t(_);return te}var H=U();return typeof H!="function"&&W(`unknown function pointer with signature ${y}: ${_}`),H};class xn extends Error{}var Ot=y=>{var _=Ah(y),C=Ge(_);return Gi(_),C},Dn=(y,_)=>{var C=[],U={};function H(te){if(!U[te]&&!Ae[te]){if(He[te]){He[te].forEach(H);return}C.push(te),U[te]=!0}}throw _.forEach(H),new xn(`${y}: `+C.map(Ot).join([", "]))};function cr(y,_,C,U,H,te,re,ne,ge,Se,Ce,Le,Xe){y>>>=0,_>>>=0,C>>>=0,U>>>=0,H>>>=0,te>>>=0,re>>>=0,ne>>>=0,ge>>>=0,Se>>>=0,Ce>>>=0,Le>>>=0,Xe>>>=0,Ce=Ge(Ce),te=Ke(H,te),ne&&(ne=Ke(re,ne)),Se&&(Se=Ke(ge,Se)),Xe=Ke(Le,Xe);var Je=El(Ce);lr(Je,function(){Dn(`Cannot construct ${Ce} due to unbound types`,[U])}),De([y,_,C],U?[U]:[],nt=>{var Cn;nt=nt[0];var ot,mt;U?(ot=nt.registeredClass,mt=ot.instancePrototype):mt=xi.prototype;var _t=vn(Ce,function(...jn){if(Object.getPrototypeOf(this)!==Ht)throw new At(`Use 'new' to construct ${Ce}`);if(Gt.constructor_body===void 0)throw new At(`${Ce} has no accessible constructor`);var Qn=Gt.constructor_body[jn.length];if(Qn===void 0)throw new At(`Tried to invoke ctor of ${Ce} with invalid number of parameters (${jn.length}) - expected (${Object.keys(Gt.constructor_body).toString()}) parameters instead!`);return Qn.apply(this,jn)}),Ht=Object.create(mt,{constructor:{value:_t}});_t.prototype=Ht;var Gt=new Al(Ce,_t,Ht,Xe,ot,te,ne,Se);Gt.baseClass&&((Cn=Gt.baseClass).__derivedClasses??(Cn.__derivedClasses=[]),Gt.baseClass.__derivedClasses.push(Gt));var Mn=new Ut(Ce,Gt,!0,!1,!1),yn=new Ut(Ce+"*",Gt,!1,!1,!1),Tn=new Ut(Ce+" const*",Gt,!1,!0,!1);return or[y]={pointerType:yn,constPointerType:Tn},jt(Je,_t),[Mn,yn,Tn]})}var An=(y,_)=>{for(var C=[],U=0;U<y;U++)C.push(z[_+U*4>>>2>>>0]);return C};function na(y){for(var _=1;_<y.length;++_)if(y[_]!==null&&y[_].destructorFunction===void 0)return!0;return!1}var rn={ftfn:function(_,C,U,H,te,re,ne,ge){return function(Se){var Ce=ge(null,Se),Le=U(H,Ce),Xe=re(Le);return Xe}},ftf:function(_,C,U,H,te,re,ne){return function(){var ge=U(H),Se=re(ge);return Se}},tffn:function(_,C,U,H,te,re,ne){return function(){var ge=ne(null,this);U(H,ge)}},ttfn:function(_,C,U,H,te,re,ne){return function(){var ge=ne(null,this),Se=U(H,ge),Ce=re(Se);return Ce}},ttfnn:function(_,C,U,H,te,re,ne,ge){return function(Se){var Ce=ne(null,this),Le=ge(null,Se),Xe=U(H,Ce,Le),Je=re(Xe);return Je}},ttfnntnnn:function(_,C,U,H,te,re,ne,ge,Se,Ce,Le,Xe,Je){return function(nt,ot,mt,_t,Ht){var Gt=ne(null,this),Mn=ge(null,nt),yn=Se(null,ot),Tn=Ce(null,mt),Cn=Le(null,_t),jn=Xe(null,Ht),Qn=U(H,Gt,Mn,yn,Tn,Cn,jn);Je(yn);var O=re(Qn);return O}},tffnt:function(_,C,U,H,te,re,ne,ge,Se){return function(Ce){var Le=ne(null,this),Xe=ge(null,Ce);U(H,Le,Xe),Se(Xe)}},tffnnt:function(_,C,U,H,te,re,ne,ge,Se,Ce){return function(Le,Xe){var Je=ne(null,this),nt=ge(null,Le),ot=Se(null,Xe);U(H,Je,nt,ot),Ce(ot)}},ttfnnt:function(_,C,U,H,te,re,ne,ge,Se,Ce){return function(Le,Xe){var Je=ne(null,this),nt=ge(null,Le),ot=Se(null,Xe),mt=U(H,Je,nt,ot);Ce(ot);var _t=re(mt);return _t}},tffnn:function(_,C,U,H,te,re,ne,ge){return function(Se){var Ce=ne(null,this),Le=ge(null,Se);U(H,Ce,Le)}},tffnnn:function(_,C,U,H,te,re,ne,ge,Se){return function(Ce,Le){var Xe=ne(null,this),Je=ge(null,Ce),nt=Se(null,Le);U(H,Xe,Je,nt)}},ttfnnn:function(_,C,U,H,te,re,ne,ge,Se){return function(Ce,Le){var Xe=ne(null,this),Je=ge(null,Ce),nt=Se(null,Le),ot=U(H,Xe,Je,nt),mt=re(ot);return mt}},ttfnt:function(_,C,U,H,te,re,ne,ge,Se){return function(Ce){var Le=ne(null,this),Xe=ge(null,Ce),Je=U(H,Le,Xe);Se(Xe);var nt=re(Je);return nt}},ttfnnnnt:function(_,C,U,H,te,re,ne,ge,Se,Ce,Le,Xe){return function(Je,nt,ot,mt){var _t=ne(null,this),Ht=ge(null,Je),Gt=Se(null,nt),Mn=Ce(null,ot),yn=Le(null,mt),Tn=U(H,_t,Ht,Gt,Mn,yn);Xe(yn);var Cn=re(Tn);return Cn}},ftfnn:function(_,C,U,H,te,re,ne,ge,Se){return function(Ce,Le){var Xe=ge(null,Ce),Je=Se(null,Le),nt=U(H,Xe,Je),ot=re(nt);return ot}},ftftn:function(_,C,U,H,te,re,ne,ge,Se,Ce){return function(Le,Xe){var Je=ge(null,Le),nt=Se(null,Xe),ot=U(H,Je,nt);Ce(Je);var mt=re(ot);return mt}},ftfnt:function(_,C,U,H,te,re,ne,ge,Se,Ce){return function(Le,Xe){var Je=ge(null,Le),nt=Se(null,Xe),ot=U(H,Je,nt);Ce(nt);var mt=re(ot);return mt}},fffnn:function(_,C,U,H,te,re,ne,ge,Se){return function(Ce,Le){var Xe=ge(null,Ce),Je=Se(null,Le);U(H,Xe,Je)}},ttfntn:function(_,C,U,H,te,re,ne,ge,Se,Ce){return function(Le,Xe){var Je=ne(null,this),nt=ge(null,Le),ot=Se(null,Xe),mt=U(H,Je,nt,ot);Ce(nt);var _t=re(mt);return _t}},ttfnnnn:function(_,C,U,H,te,re,ne,ge,Se,Ce){return function(Le,Xe,Je){var nt=ne(null,this),ot=ge(null,Le),mt=Se(null,Xe),_t=Ce(null,Je),Ht=U(H,nt,ot,mt,_t),Gt=re(Ht);return Gt}},ttfntt:function(_,C,U,H,te,re,ne,ge,Se,Ce,Le){return function(Xe,Je){var nt=ne(null,this),ot=ge(null,Xe),mt=Se(null,Je),_t=U(H,nt,ot,mt);Ce(ot),Le(mt);var Ht=re(_t);return Ht}},ftfnnntn:function(_,C,U,H,te,re,ne,ge,Se,Ce,Le,Xe,Je){return function(nt,ot,mt,_t,Ht){var Gt=ge(null,nt),Mn=Se(null,ot),yn=Ce(null,mt),Tn=Le(null,_t),Cn=Xe(null,Ht),jn=U(H,Gt,Mn,yn,Tn,Cn);Je(Tn);var Qn=re(jn);return Qn}},ftfnnnnt:function(_,C,U,H,te,re,ne,ge,Se,Ce,Le,Xe,Je){return function(nt,ot,mt,_t,Ht){var Gt=ge(null,nt),Mn=Se(null,ot),yn=Ce(null,mt),Tn=Le(null,_t),Cn=Xe(null,Ht),jn=U(H,Gt,Mn,yn,Tn,Cn);Je(Cn);var Qn=re(jn);return Qn}},ftfnnnn:function(_,C,U,H,te,re,ne,ge,Se,Ce,Le){return function(Xe,Je,nt,ot){var mt=ge(null,Xe),_t=Se(null,Je),Ht=Ce(null,nt),Gt=Le(null,ot),Mn=U(H,mt,_t,Ht,Gt),yn=re(Mn);return yn}},ftfntn:function(_,C,U,H,te,re,ne,ge,Se,Ce,Le){return function(Xe,Je,nt){var ot=ge(null,Xe),mt=Se(null,Je),_t=Ce(null,nt),Ht=U(H,ot,mt,_t);Le(mt);var Gt=re(Ht);return Gt}},ftfntnnn:function(_,C,U,H,te,re,ne,ge,Se,Ce,Le,Xe,Je){return function(nt,ot,mt,_t,Ht){var Gt=ge(null,nt),Mn=Se(null,ot),yn=Ce(null,mt),Tn=Le(null,_t),Cn=Xe(null,Ht),jn=U(H,Gt,Mn,yn,Tn,Cn);Je(Mn);var Qn=re(jn);return Qn}},fff:function(_,C,U,H,te,re,ne){return function(){U(H)}}};function Pi(y,_,C,U){let H=[_?"t":"f",C?"t":"f",U?"t":"f"];for(let te=_?1:2;te<y.length;++te){let re=y[te],ne="";re.destructorFunction===void 0?ne="u":re.destructorFunction===null?ne="n":ne="t",H.push(ne)}return H.join("")}function Ur(y,_,C,U,H,te){var re=_.length;re<2&&W("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var ne=_[1]!==null&&C!==null,ge=na(_),Se=!_[0].isVoid,Ce=_[0],Le=_[1],Xe=[y,W,U,H,Ne,Ce.fromWireType.bind(Ce),Le?.toWireType.bind(Le)],Je=2;Je<re;++Je){var nt=_[Je];Xe.push(nt.toWireType.bind(nt))}if(!ge)for(var Je=ne?1:2;Je<_.length;++Je)_[Je].destructorFunction!==null&&Xe.push(_[Je].destructorFunction);var ot=Pi(_,ne,Se,te),mt=rn[ot](...Xe);return vn(y,mt)}var Xn=function(y,_,C,U,H,te){y>>>=0,C>>>=0,U>>>=0,H>>>=0,te>>>=0;var re=An(_,C);H=Ke(U,H),De([],[y],ne=>{ne=ne[0];var ge=`constructor ${ne.name}`;if(ne.registeredClass.constructor_body===void 0&&(ne.registeredClass.constructor_body=[]),ne.registeredClass.constructor_body[_-1]!==void 0)throw new At(`Cannot register multiple constructors with identical number of parameters (${_-1}) for class '${ne.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return ne.registeredClass.constructor_body[_-1]=()=>{Dn(`Cannot construct ${ne.name} due to unbound types`,re)},De([],re,Se=>(Se.splice(1,0,null),ne.registeredClass.constructor_body[_-1]=Ur(ge,Se,null,H,te),[])),[]})},hs=y=>{y=y.trim();let _=y.indexOf("(");return _===-1?y:y.slice(0,_)},Tl=function(y,_,C,U,H,te,re,ne,ge,Se){y>>>=0,_>>>=0,U>>>=0,H>>>=0,te>>>=0,re>>>=0;var Ce=An(C,U);_=Ge(_),_=hs(_),te=Ke(H,te,ge),De([],[y],Le=>{Le=Le[0];var Xe=`${Le.name}.${_}`;_.startsWith("@@")&&(_=Symbol[_.substring(2)]),ne&&Le.registeredClass.pureVirtualFunctions.push(_);function Je(){Dn(`Cannot call ${Xe} due to unbound types`,Ce)}var nt=Le.registeredClass.instancePrototype,ot=nt[_];return ot===void 0||ot.overloadTable===void 0&&ot.className!==Le.name&&ot.argCount===C-2?(Je.argCount=C-2,Je.className=Le.name,nt[_]=Je):(Ri(nt,_,Xe),nt[_].overloadTable[C-2]=Je),De([],Ce,mt=>{var _t=Ur(Xe,mt,Le,te,re,ge);return nt[_].overloadTable===void 0?(_t.argCount=C-2,nt[_]=_t):nt[_].overloadTable[C-2]=_t,[]}),[]})},Xa=function(y,_,C){y>>>=0,_>>>=0,y=Ge(y),De([],[_],U=>(U=U[0],t[y]=U.fromWireType(C),[]))},mh=[],Nr=[0,1,,1,null,1,!0,1,!1,1];function Cl(y){y>>>=0,y>9&&--Nr[y+1]===0&&(Nr[y]=void 0,mh.push(y))}var un={toValue:y=>(y||W(`Cannot use deleted val. handle = ${y}`),Nr[y]),toHandle:y=>{switch(y){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let _=mh.pop()||Nr.length;return Nr[_]=y,Nr[_+1]=1,_}}}},gh={name:"emscripten::val",fromWireType:y=>{var _=un.toValue(y);return Cl(y),_},toWireType:(y,_)=>un.toHandle(_),readValueFromPointer:Be,destructorFunction:null};function yp(y){return y>>>=0,le(y,gh)}var Rl=(y,_,C)=>{switch(_){case 1:return C?function(U){return this.fromWireType(N[U>>>0])}:function(U){return this.fromWireType(B[U>>>0])};case 2:return C?function(U){return this.fromWireType(b[U>>>1>>>0])}:function(U){return this.fromWireType(S[U>>>1>>>0])};case 4:return C?function(U){return this.fromWireType(q[U>>>2>>>0])}:function(U){return this.fromWireType(z[U>>>2>>>0])};default:throw new TypeError(`invalid integer width (${_}): ${y}`)}};function _p(y){return y===0?"object":y===1?"number":"string"}function bp(y,_,C,U,H){y>>>=0,_>>>=0,C>>>=0,_=Ge(_);let te=_p(H);switch(te){case"object":{let Se=function(){};Se.values={},le(y,{name:_,constructor:Se,valueType:te,fromWireType:function(Ce){return this.constructor.values[Ce]},toWireType:(Ce,Le)=>Le.value,readValueFromPointer:Rl(_,C,U),destructorFunction:null}),lr(_,Se);break}case"number":{var re={};le(y,{name:_,keysMap:re,valueType:te,fromWireType:Se=>Se,toWireType:(Se,Ce)=>Ce,readValueFromPointer:Rl(_,C,U),destructorFunction:null}),lr(_,re),delete t[_].argCount;break}case"string":{var ne={},ge={},re={};le(y,{name:_,valuesMap:ne,reverseMap:ge,keysMap:re,valueType:te,fromWireType:function(Ce){return this.reverseMap[Ce]},toWireType:function(Ce,Le){return this.valuesMap[Le]},readValueFromPointer:Rl(_,C,U),destructorFunction:null}),lr(_,re),delete t[_].argCount;break}}}var vh=(y,_)=>{var C=Ae[y];return C===void 0&&W(`${_} has unknown type ${Ot(y)}`),C};function Mp(y,_,C){y>>>=0,_>>>=0;var U=vh(y,"enum");switch(_=Ge(_),U.valueType){case"object":{var H=U.constructor,te=Object.create(U.constructor.prototype,{value:{value:C},constructor:{value:vn(`${U.name}_${_}`,function(){})}});H.values[C]=te,H[_]=te;break}case"number":{U.keysMap[_]=C;break}case"string":{U.valuesMap[_]=C,U.reverseMap[C]=_,U.keysMap[_]=_;break}}}var wp=(y,_)=>{switch(_){case 4:return function(C){return this.fromWireType(j[C>>>2>>>0])};case 8:return function(C){return this.fromWireType(L[C>>>3>>>0])};default:throw new TypeError(`invalid float width (${_}): ${y}`)}},Sp=function(y,_,C){y>>>=0,_>>>=0,C>>>=0,_=Ge(_),le(y,{name:_,fromWireType:U=>U,toWireType:(U,H)=>H,readValueFromPointer:wp(_,C),destructorFunction:null})};function Ep(y,_,C,U,H,te,re,ne){y>>>=0,C>>>=0,U>>>=0,H>>>=0,te>>>=0;var ge=An(_,C);y=Ge(y),y=hs(y),H=Ke(U,H,re),lr(y,function(){Dn(`Cannot call ${y} due to unbound types`,ge)},_-1),De([],ge,Se=>{var Ce=[Se[0],null].concat(Se.slice(1));return jt(y,Ur(y,Ce,null,H,te,re),_-1),[]})}var Ap=function(y,_,C,U,H){y>>>=0,_>>>=0,C>>>=0,_=Ge(_);let te=U===0,re=ge=>ge;if(te){var ne=32-8*C;re=ge=>ge<<ne>>>ne,H=re(H)}le(y,{name:_,fromWireType:re,toWireType:(ge,Se)=>Se,readValueFromPointer:_e(_,C,U!==0),destructorFunction:null})},Tp=(y,_,C)=>{let U=(H,te)=>{let re=0;return{next(){if(re>=H)return{done:!0};let ne=re;return re++,{value:te(ne),done:!1}},[Symbol.iterator](){return this}}};y[Symbol.iterator]||(y[Symbol.iterator]=function(){let H=this[_]();return U(H,te=>this[C](te))})},Cp=function(y,_,C,U){y>>>=0,_>>>=0,C>>>=0,U>>>=0,C=Ge(C),U=Ge(U),De([],[y,_],H=>{let te=H[0];return Tp(te.registeredClass.instancePrototype,C,U),[]})};function Rp(y,_,C){y>>>=0,C>>>=0;var U=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],H=U[_];function te(re){var ne=z[re>>>2>>>0],ge=z[re+4>>>2>>>0];return new H(N.buffer,ge,ne)}C=Ge(C),le(y,{name:C,fromWireType:te,readValueFromPointer:te},{ignoreDuplicateRegistrations:!0})}var Pp=Object.assign({optional:!0},gh);function Ip(y,_){y>>>=0,_>>>=0,le(y,Pp)}var Lp=(y,_,C,U)=>{if(C>>>=0,!(U>0))return 0;for(var H=C,te=C+U-1,re=0;re<y.length;++re){var ne=y.codePointAt(re);if(ne<=127){if(C>=te)break;_[C++>>>0]=ne}else if(ne<=2047){if(C+1>=te)break;_[C++>>>0]=192|ne>>6,_[C++>>>0]=128|ne&63}else if(ne<=65535){if(C+2>=te)break;_[C++>>>0]=224|ne>>12,_[C++>>>0]=128|ne>>6&63,_[C++>>>0]=128|ne&63}else{if(C+3>=te)break;_[C++>>>0]=240|ne>>18,_[C++>>>0]=128|ne>>12&63,_[C++>>>0]=128|ne>>6&63,_[C++>>>0]=128|ne&63,re++}}return _[C>>>0]=0,C-H},Dp=(y,_,C)=>Lp(y,B,_,C),Up=y=>{for(var _=0,C=0;C<y.length;++C){var U=y.charCodeAt(C);U<=127?_++:U<=2047?_+=2:U>=55296&&U<=57343?(_+=4,++C):_+=3}return _},xh=globalThis.TextDecoder&&new TextDecoder,yh=(y,_,C,U)=>{var H=_+C;if(U)return H;for(;y[_]&&!(_>=H);)++_;return _},Np=(y,_=0,C,U)=>{_>>>=0;var H=yh(y,_,C,U);if(H-_>16&&y.buffer&&xh)return xh.decode(y.subarray(_,H));for(var te="";_<H;){var re=y[_++];if(!(re&128)){te+=String.fromCharCode(re);continue}var ne=y[_++]&63;if((re&224)==192){te+=String.fromCharCode((re&31)<<6|ne);continue}var ge=y[_++]&63;if((re&240)==224?re=(re&15)<<12|ne<<6|ge:re=(re&7)<<18|ne<<12|ge<<6|y[_++]&63,re<65536)te+=String.fromCharCode(re);else{var Se=re-65536;te+=String.fromCharCode(55296|Se>>10,56320|Se&1023)}}return te},Fp=(y,_,C)=>(y>>>=0,y?Np(B,y,_,C):"");function Op(y,_){y>>>=0,_>>>=0,_=Ge(_);var C=!0;le(y,{name:_,fromWireType(U){var H=z[U>>>2>>>0],te=U+4,re;if(C)re=Fp(te,H,!0);else{re="";for(var ne=0;ne<H;++ne)re+=String.fromCharCode(B[te+ne>>>0])}return Gi(U),re},toWireType(U,H){H instanceof ArrayBuffer&&(H=new Uint8Array(H));var te,re=typeof H=="string";re||ArrayBuffer.isView(H)&&H.BYTES_PER_ELEMENT==1||W("Cannot pass non-string to std::string"),C&&re?te=Up(H):te=H.length;var ne=Dl(4+te+1),ge=ne+4;if(z[ne>>>2>>>0]=te,re)if(C)Dp(H,ge,te+1);else for(var Se=0;Se<te;++Se){var Ce=H.charCodeAt(Se);Ce>255&&(Gi(ne),W("String has UTF-16 code units that do not fit in 8 bits")),B[ge+Se>>>0]=Ce}else B.set(H,ge>>>0);return U!==null&&U.push(Gi,ne),ne},readValueFromPointer:Be,destructorFunction(U){Gi(U)}})}var _h=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,kp=(y,_,C)=>{var U=y>>>1,H=yh(S,U,_/2,C);if(H-U>16&&_h)return _h.decode(S.subarray(U>>>0,H>>>0));for(var te="",re=U;re<H;++re){var ne=S[re>>>0];te+=String.fromCharCode(ne)}return te},Bp=(y,_,C)=>{if(C??(C=2147483647),C<2)return 0;C-=2;for(var U=_,H=C<y.length*2?C/2:y.length,te=0;te<H;++te){var re=y.charCodeAt(te);b[_>>>1>>>0]=re,_+=2}return b[_>>>1>>>0]=0,_-U},zp=y=>y.length*2,Vp=(y,_,C)=>{for(var U="",H=y>>>2,te=0;!(te>=_/4);te++){var re=z[H+te>>>0];if(!re&&!C)break;U+=String.fromCodePoint(re)}return U},Hp=(y,_,C)=>{if(_>>>=0,C??(C=2147483647),C<4)return 0;for(var U=_,H=U+C-4,te=0;te<y.length;++te){var re=y.codePointAt(te);if(re>65535&&te++,q[_>>>2>>>0]=re,_+=4,_+4>H)break}return q[_>>>2>>>0]=0,_-U},Gp=y=>{for(var _=0,C=0;C<y.length;++C){var U=y.codePointAt(C);U>65535&&C++,_+=4}return _};function Wp(y,_,C){y>>>=0,_>>>=0,C>>>=0,C=Ge(C);var U,H,te;_===2?(U=kp,H=Bp,te=zp):(U=Vp,H=Hp,te=Gp),le(y,{name:C,fromWireType:re=>{var ne=z[re>>>2>>>0],ge=U(re+4,ne*_,!0);return Gi(re),ge},toWireType:(re,ne)=>{typeof ne!="string"&&W(`Cannot pass non-string to C++ string type ${C}`);var ge=te(ne),Se=Dl(4+ge+_);return z[Se>>>2>>>0]=ge/_,H(ne,Se+4,ge+_),re!==null&&re.push(Gi,Se),Se},readValueFromPointer:Be,destructorFunction(re){Gi(re)}})}function qp(y,_,C,U,H,te){y>>>=0,_>>>=0,C>>>=0,U>>>=0,H>>>=0,te>>>=0,Oe[y]={name:Ge(_),rawConstructor:Ke(C,U),rawDestructor:Ke(H,te),fields:[]}}function Xp(y,_,C,U,H,te,re,ne,ge,Se){y>>>=0,_>>>=0,C>>>=0,U>>>=0,H>>>=0,te>>>=0,re>>>=0,ne>>>=0,ge>>>=0,Se>>>=0,Oe[y].fields.push({fieldName:Ge(_),getterReturnType:C,getter:Ke(U,H),getterContext:te,setterArgumentType:re,setter:Ke(ne,ge),setterContext:Se})}var jp=function(y,_){y>>>=0,_>>>=0,_=Ge(_),le(y,{isVoid:!0,name:_,fromWireType:()=>{},toWireType:(C,U)=>{}})};function Yp(y,_){y>>>=0,_>>>=0,y=un.toValue(y),_=un.toValue(_),y.set(_)}var Pl=[],$p=y=>{var _=Pl.length;return Pl.push(y),_},Zp=(y,_)=>{for(var C=new Array(y),U=0;U<y;++U)C[U]=vh(z[_+U*4>>>2>>>0],`parameter ${U}`);return C},Jp=(y,_,C)=>{var U=[],H=y(U,C);return U.length&&(z[_>>>2>>>0]=un.toHandle(U)),H},Kp={},bh=y=>{var _=Kp[y];return _===void 0?Ge(y):_},Qp=function(y,_,C){_>>>=0;var U=8,[H,...te]=Zp(y,_),re=H.toWireType.bind(H),ne=te.map(Le=>Le.readValueFromPointer.bind(Le));y--;var ge=new Array(y),Se=(Le,Xe,Je,nt)=>{for(var ot=0,mt=0;mt<y;++mt)ge[mt]=ne[mt](nt+ot),ot+=U;var _t;switch(C){case 0:_t=un.toValue(Le).apply(null,ge);break;case 2:_t=Reflect.construct(un.toValue(Le),ge);break;case 3:_t=ge[0];break;case 1:_t=un.toValue(Le)[bh(Xe)](...ge);break}return Jp(re,Je,_t)},Ce=`methodCaller<(${te.map(Le=>Le.name)}) => ${H.name}>`;return $p(vn(Ce,Se))};function em(y,_){return y>>>=0,_>>>=0,y=un.toValue(y),_=un.toValue(_),y==_}function tm(y,_){return y>>>=0,_>>>=0,y=un.toValue(y),_=un.toValue(_),un.toHandle(y[_])}function nm(y){y>>>=0,y>9&&(Nr[y+1]+=1)}function im(y,_,C,U,H){return y>>>=0,_>>>=0,C>>>=0,U>>>=0,H>>>=0,Pl[y](_,C,U,H)}function rm(y){return y>>>=0,un.toHandle(bh(y))}function sm(){return un.toHandle({})}function am(y){y>>>=0;var _=un.toValue(y);Ne(_),Cl(y)}function om(y,_,C){y>>>=0,_>>>=0,C>>>=0,y=un.toValue(y),_=un.toValue(_),C=un.toValue(C),y[_]=C}var lm=()=>4294901760,cm=(y,_)=>Math.ceil(y/_)*_,um=y=>{var _=ja.buffer.byteLength,C=(y-_+65535)/65536|0;try{return ja.grow(C),ye(),1}catch{}};function hm(y){y>>>=0;var _=B.length,C=lm();if(y>C)return!1;for(var U=1;U<=4;U*=2){var H=_*(1+.2/U);H=Math.min(H,y+100663296);var te=Math.min(C,cm(Math.max(y,H),65536)),re=um(te);if(re)return!0}return!1}var dm=(y,_)=>{if(Fr)for(var C=y;C<y+_;C++){var U=$t(C);U&&Fr.set(U,C)}},Fr,fm=y=>(Fr||(Fr=new WeakMap,dm(0,ia.length)),Fr.get(y)||0),Il=[],pm=()=>Il.length?Il.pop():ia.grow(1),Ll=(y,_)=>ia.set(y,_),Mh=y=>{let _=y.length;return[_%128|128,_>>7,...y]},mm={i:127,p:127,j:126,f:125,d:124,e:111},wh=y=>Mh(Array.from(y,_=>{var C=mm[_];return C})),gm=(y,_)=>{var C=Uint8Array.of(0,97,115,109,1,0,0,0,1,...Mh([1,96,...wh(_.slice(1)),...wh(_[0]==="v"?"":_[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),U=new WebAssembly.Module(C),H=new WebAssembly.Instance(U,{e:{f:y}}),te=H.exports.f;return te},Sh=(y,_)=>{var C=fm(y);if(C)return C;var U=pm();try{Ll(U,y)}catch(te){if(!(te instanceof TypeError))throw te;var H=gm(y,_);Ll(U,H)}return Fr.set(y,U),U},Eh=y=>{Fr.delete($t(y)),Ll(y,null),Il.push(y)};if(vi(),st(),t.noExitRuntime&&(we=t.noExitRuntime),t.print&&(p=t.print),t.printErr&&(w=t.printErr),t.wasmBinary&&(M=t.wasmBinary),t.arguments&&(c=t.arguments),t.thisProgram&&(l=t.thisProgram),t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();t.addFunction=Sh,t.removeFunction=Eh;var Ah,Dl,Gi,vm,xm,ja,ia;function ym(y){Ah=y.L,Dl=y.N,Gi=y.O,vm=ja=y.J,xm=ia=y.M}var _m={q:be,C:ve,l:pt,x:he,F:Me,i:cr,k:Xn,a:Tl,I:Xa,D:yp,A:bp,z:Mp,w:Sp,c:Ep,j:Ap,n:Cp,d:Rp,o:Ip,E:Op,s:Wp,m:qp,h:Xp,G:jp,r:Yp,g:Qp,b:Cl,p:em,H:tm,y:nm,f:im,t:rm,u:sm,e:am,v:om,B:hm};function bm(y){y=Object.assign({},y);var _=U=>H=>U(H)>>>0,C=U=>()=>U()>>>0;return y.L=_(y.L),y.N=_(y.N),y._emscripten_stack_alloc=_(y._emscripten_stack_alloc),y.emscripten_stack_get_current=C(y.emscripten_stack_get_current),y}function Mm(){fe();function y(){t.calledRun=!0,!E&&(xe(),I?.(t),t.onRuntimeInitialized?.(),J())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),y()},1)):y()}var Or;return Or=await je(),Mm(),K?e=t:e=new Promise((y,_)=>{I=y,P=_}),e}var ip=C1;var hl=class extends Ws{constructor(){super();let e=new es;e.deleteAttribute("uv");let t=new ts({side:On}),i=new ts,r=new rl(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new qt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new qt(e,i);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new qt(e,i);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let c=new qt(e,i);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new qt(e,i);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let u=new qt(e,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let h=new qt(e,i);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let d=new qt(e,Ks(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let g=new qt(e,Ks(50));g.position.set(-16.109,18.021,-8.207),g.scale.set(.1,2.425,2.751),this.add(g);let x=new qt(e,Ks(17));x.position.set(14.904,12.198,-1.832),x.scale.set(.15,4.265,6.331),this.add(x);let v=new qt(e,Ks(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let f=new qt(e,Ks(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let p=new qt(e,Ks(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ks(n){let e=new ai;return e.color.setScalar(n),e}globalThis.solarTouch=function(n){if(n.dataset.gestures)return;n.dataset.gestures="ready",n.style.touchAction="pan-y",n.style.webkitTouchCallout="none";let e=new Map,t,i=!1,r=!1,s;function a(l,u){n.dispatchEvent(new PointerEvent(l,{pointerId:u.pointerId,pointerType:"touch",clientX:u.clientX,clientY:u.clientY,buttons:l==="pointerdown"?1:0,bubbles:!0}))}function o(){if(clearTimeout(t),!(r||!e.size||!n.isConnected)){i||(s=n.style.outline,n.style.outline="3px solid #d79a45",n.style.outlineOffset="-3px",i=!0);for(let l of e.values())l.sent||(l.sent=!0,a("pointerdown",l.start))}}function c(l){if(l.pointerType!=="touch"||!l.isTrusted)return;let u=l.pointerId,h=e.get(u);if(l.type==="pointerdown"){l.stopImmediatePropagation(),e.set(u,{start:l}),e.size===1?(n.classList.add("touchPending"),t=setTimeout(o,350)):e.size===2&&o();return}if((!h||!h.sent)&&l.stopImmediatePropagation(),!!h){if(l.type==="pointermove"){if(!i&&Math.hypot(l.clientX-h.start.clientX,l.clientY-h.start.clientY)>7){if(!r&&Math.abs(l.clientX-h.start.clientX)>1.4*Math.abs(l.clientY-h.start.clientY)){o();return}clearTimeout(t),n.classList.remove("touchPending"),r=!0}return}clearTimeout(t),!i&&!r&&l.type==="pointerup"&&(a("pointerdown",h.start),a("pointerup",l)),e.delete(u),e.size||(n.classList.remove("touchPending"),i&&(n.style.outline=s),i=r=!1)}}for(let l of["pointerdown","pointermove","pointerup","pointercancel"])n.addEventListener(l,c,!0);n.addEventListener("touchmove",l=>{i&&l.cancelable&&l.preventDefault()},{passive:!1}),n.addEventListener("contextmenu",l=>l.preventDefault()),window.addEventListener("blur",()=>{clearTimeout(t);for(let l of e.values())l.sent&&a("pointercancel",l.start);e.clear(),i&&(n.style.outline=s),n.classList.remove("touchPending"),i=r=!1})};globalThis.solarFrame=function(n,e,t,i,r=1.12){return Math.max(1,i,t*e/Math.max(1,n))*r};globalThis.solarCamera=function(n,e,t,{min:i=.32,max:r=8,low:s=-1.5,high:a=1.5,joint:o,home:c,begin:l,drag:u,finish:h,interrupt:d,pan:g=!0,anchor:x,direction:v=1}={}){let f=(Z,G,$)=>Math.max(G,Math.min(Z,$)),p=e.active,w=!1,M,E,D,I=0,P=0,N,B=()=>document.getElementById("pan")?.getAttribute("aria-pressed")==="true",b=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function S(){I||(I=requestAnimationFrame(()=>{I=0,t()}))}function q(Z,G){if(!g)return;let $=n.clientWidth,ae=n.clientHeight;e.panX=f(e.panX+Z,-$*.95,$*.95),e.panY=f(e.panY+G,-ae*.95,ae*.95)}function z(Z,G,$){let ae=n.getBoundingClientRect(),ue=f(Z,i,r),Ee=ue/e.magnify,[Te,Pe]=x?.()||[ae.width/2,ae.height/2];q((G-ae.left-Te-e.panX)*(1-Ee),($-ae.top-Pe-e.panY)*(1-Ee)),e.magnify=ue}function j(){clearTimeout(N),cancelAnimationFrame(P),P=0,e.wheeling=!1}e.cancelCamera=j;function L(){let[Z,G]=p.values();return{x:(Z.x+G.x)/2,y:(Z.y+G.y)/2,d:Math.hypot(Z.x-G.x,Z.y-G.y)}}function F(){D!=null&&h?.(D),D=null}function Y(){j(),F(),w=!1,p.clear(),E=M=null,n.style.cursor=B()?"move":"grab",S()}globalThis.solarTouch(n),n.style.cursor="grab",n.addEventListener("pointerdown",Z=>{if(!(Z.button===2||p.size>=2)){if(j(),d?.(),Z.pointerType!=="touch"&&n.setPointerCapture(Z.pointerId),p.set(Z.pointerId,{x:Z.clientX,y:Z.clientY}),n.style.cursor="grabbing",p.size===2){w=!0,M=E=null,F(),n.dispatchEvent(new Event("panning"));return}M={x:Z.clientX,y:Z.clientY,t:Z.timeStamp,button:Z.button},!B()&&Z.button===0&&(D=l?.(Z))}}),n.addEventListener("pointermove",Z=>{let G=p.get(Z.pointerId);if(!G)return;let $=p.size===2?L():null,ae=Z.clientX,ue=Z.clientY,Ee=ae-G.x,Te=ue-G.y;if(p.set(Z.pointerId,{x:ae,y:ue}),w){if(!$)return;let Pe=L();q(Pe.x-$.x,Pe.y-$.y),$.d>=10&&Pe.d>=10&&z(e.magnify*Pe.d/$.d,Pe.x,Pe.y)}else{if(!M)return;Math.hypot(ae-M.x,ue-M.y)>5&&(M.moved=!0,E=null);let Pe=B()||M.button===1,je=Pe?null:o?.();if(D!=null&&!Pe){u?.(D,Ee,Te,Z);return}if(je&&je!=="camera"){let Ye=document.querySelector('[data-joint="'+je+'"]');Ye&&(Ye.value=String(+Ye.value+(Ee-Te)*.5),Ye.dispatchEvent(new Event("input",{bubbles:!0})))}else if(g&&(Pe||Z.shiftKey||e.fixed))n.dispatchEvent(new Event("panning")),q(Ee,Te);else{let Ye=2*Math.PI/Math.max(240,n.clientHeight);e.yaw-=v*Ee*Ye,e.pitch=f(e.pitch+Te*Ye,s,a)}}S()});function K(Z){p.delete(Z.pointerId)&&(!w&&M&&!M.moved&&M.button===0&&Z.type==="pointerup"&&Z.timeStamp-M.t<260&&Math.hypot(Z.clientX-M.x,Z.clientY-M.y)<7?E&&Z.timeStamp-E.t<320&&Math.hypot(M.x-E.x,M.y-E.y)<24?(c?.(),E=null):E=M:E=null,M=null,F(),p.size||(w=!1,n.style.cursor=B()?"move":"grab"),S())}for(let Z of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(Z,K);window.addEventListener("blur",Y);let ye,fe,xe;function J(){let Z=Math.log(ye/e.magnify),G=b()||Math.abs(Z)<.002;z(G?ye:e.magnify*Math.exp(.46*Z),fe,xe),P=G?0:requestAnimationFrame(J),t()}return n.addEventListener("wheel",Z=>{if(Z.preventDefault(),p.size)return;d?.();let G=Z.deltaY*(Z.deltaMode===1?16:Z.deltaMode===2?n.clientHeight:1);ye=f((P?ye:e.magnify)*Math.exp(-f(G,-300,300)*.0015),i,r),fe=Z.clientX,xe=Z.clientY,P||(P=requestAnimationFrame(J)),e.wheeling=!0,clearTimeout(N),N=setTimeout(()=>{e.wheeling=!1,S()},160)},{passive:!1}),window.ResizeObserver?(e.observer=new ResizeObserver(S),e.observer.observe(n)):window.addEventListener("resize",S),e};function rp(n,e){let t={active:new Map,pending:0};function i(){t.pending||(t.pending=requestAnimationFrame(()=>{t.pending=0,e(t)}))}return t.home=()=>{t.cancelCamera?.(),Object.assign(t,{auto:!0,yaw:-1,pitch:1,magnify:1,panX:0,panY:0}),i()},t.home(),n.addEventListener("pointerdown",()=>t.auto=!1),globalThis.solarCamera(n,t,i,{low:.18,high:1.55,min:.32,max:8,pan:!0,home:t.home,anchor:()=>[(n.clientWidth-Math.min(48,n.clientWidth*.15))/2,n.clientHeight/2]}),n.addEventListener("keydown",r=>{r.key==="0"&&t.home(),["+","-"].includes(r.key)&&(t.magnify=Math.max(.32,Math.min(8,t.magnify*(r.key==="+"?1.2:.83)))),i()}),t}var Jn=n=>new Q(...n),_M=new Q(0,1,0),bM=2*Math.PI,dl=(n,e,t)=>Math.max(e,Math.min(n,t));function sp(n,e,t,i,r,s,a){let o=zr(e,a),c=new Uint8Array(t*t),l=new Uint8Array(t*t),u=t/i;for(let[h,d,g]of o){if(d<=0){for(let x=0;x<c.length;x++)c[x]++;continue}l.fill(0);for(let{points:x,indices:v}of n){let f=new Float32Array(x.length);for(let p=0;p<x.length;p+=3)f[p]=(x[p]-x[p+1]*h/d-r)*u+t/2,f[p+1]=(x[p+2]-x[p+1]*g/d-s)*u+t/2;for(let p=0;p<v.length;p+=3){let w=3*v[p],M=3*v[p+1],E=3*v[p+2];f[w+1]>f[M+1]&&([w,M]=[M,w]),f[M+1]>f[E+1]&&([M,E]=[E,M]),f[w+1]>f[M+1]&&([w,M]=[M,w]);let D=f[w+1],I=f[M+1],P=f[E+1];if(!(P<=0||D>=t||D===P))for(let N=Math.max(0,Math.ceil(D-.5));N<Math.min(t,P-.5);N++){let B=N+.5,b=B<I?w:M,S=B<I?M:E,q=f[w]+(B-D)*(f[E]-f[w])/(P-D),z=f[b]+(B-f[b+1])*(f[S]-f[b])/(f[S+1]-f[b+1]),j=Math.max(0,Math.ceil(Math.min(q,z)-.5)),L=Math.min(t,Math.ceil(Math.max(q,z)-.5));j<L&&l.fill(1,N*t+j,N*t+L)}}}for(let x=0;x<c.length;x++)c[x]+=l[x]}return c}function sh(n,e=.34,t=.76){return new ts({color:n,roughness:e,metalness:t,side:Fn})}function ah(n){for(let e of[...n.children])e.geometry?.dispose(),e.material?.dispose(),n.remove(e)}function fl(n,e,t,i){let r=new qt(e,t);return r.position.copy(Jn(i)),n.add(r),r}function R1(n){let e=n.geometry,t=e.attributes.position.clone().applyMatrix4(n.matrixWorld).array;return{points:t,indices:e.index?.array||Uint32Array.from({length:t.length/3},(i,r)=>r),color:n.material.color}}function ap(n){let e=new Ws,t=new Hs(-1,1,1,-1,.01,1e4),i,r;if(n.getContext("webgl2",{antialias:!0,preserveDrawingBuffer:!0})){i=new Jo({canvas:n,antialias:!0,preserveDrawingBuffer:!0});let me=new hl,Ie=new Gs(i);e.environment=Ie.fromScene(me,.04).texture,me.dispose(),Ie.dispose(),e.environmentIntensity=.75,i.toneMapping=Vu,i.toneMappingExposure=1.04}else r=n.getContext("2d");let s=new nl(16775404,9008482,.9),a=new Da(16770747,3),o=new Da(13891327,2.4);o.position.set(-1,1,-2);let c=new Ni,l=new Ni,u=new Ni;e.add(c,l,u,s,a,o);let h=document.createElement("canvas");h.width=h.height=1024;let d=new Ia(h);d.colorSpace=ri;let g=new ai({map:d,side:Fn,toneMapped:!1});d.anisotropy=8;let x=sh(8873025),v=new ai({map:d,side:Fn,toneMapped:!1,color:13816530}),f,p,w,M=0,E=!1,D=document.createElement("canvas"),I=D.getContext("2d"),P=n.clientWidth<500?1152:1536,N=P;D.width=D.height=N;let B=new Ia(D);B.colorSpace=ri,B.anisotropy=4;let b=fl(e,new Vs(1,1),new ai({map:B,toneMapped:!1,side:Fn}),[0,0,0]);b.rotation.x=-Math.PI/2,e.background=new Rt(1449504);let S=rp(n,dt),q=new sl(c,14920258);q.visible=!1,e.add(q);let z=-1,j=-1;function L(me){if(me===j)return;j=me;let Ie=[c,p,l][me];q.visible=!!Ie,Ie&&q.setFromObject(Ie),dt()}n.addEventListener("part",me=>L(me.detail<0?z:me.detail)),n.addEventListener("pick",me=>{z=me.detail,L(z)}),n.addEventListener("pointerleave",()=>L(z)),n.addEventListener("pointermove",me=>{if(me.buttons||me.pointerType!=="mouse")return;let Ie=n.getBoundingClientRect(),we=new rs;we.setFromCamera(new Nt(2*(me.clientX-Ie.left)/Ie.width-1,1-2*(me.clientY-Ie.top)/Ie.height),t);let T=we.intersectObjects([c,p,l].filter(A=>A?.visible),!0)[0]?.object;for(;T&&![c,p,l].includes(T);)T=T.parent;L(T?[c,p,l].indexOf(T):z)});let F;n.addEventListener("pointerdown",me=>F=S.active.size>1?null:[me.clientX,me.clientY]),n.addEventListener("pointerup",me=>{if(!F||Math.hypot(me.clientX-F[0],me.clientY-F[1])>4||document.getElementById("pan")?.getAttribute("aria-pressed")==="true")return;let Ie=n.getBoundingClientRect(),we=new rs;we.setFromCamera(new Nt(2*(me.clientX-Ie.left)/Ie.width-1,1-2*(me.clientY-Ie.top)/Ie.height),t);let T=we.intersectObjects([c,p,l].filter(A=>A?.visible),!0)[0];T&&n.dispatchEvent(new CustomEvent("pick",{detail:T.object===p?1:T.object.parent===c?0:2}))});let Y,K,ye,fe,xe,J="scene",Z=[],G=new Q,$=150,ae,ue,Ee,Te,Pe=!1,je,Ye=12683846,V=1516327;function Mt(me,Ie,we){ye=me,fe=Ie,je=we,ah(c);let T=new Bn;T.setAttribute("position",new Rn(Ie.points,3)),T.setIndex(new Rn(Ie.indices,1));let A=T.toNonIndexed();A.computeVertexNormals(),T.dispose();let se=new Rt(we),de=[],be=A.attributes.position;for(let Oe=0;Oe<be.count;Oe+=3){let Ne=me.planar||[Oe,Oe+1,Oe+2].every(lt=>Math.hypot(be.getY(lt),be.getZ(lt))>me.radius*.998)||[Oe,Oe+1,Oe+2].every(lt=>Math.abs(be.getX(lt))>me.length/2-.001)||[Oe,Oe+1,Oe+2].every(lt=>be.getY(lt)<.001),Be=se.clone().multiplyScalar(Ne?1.38:.055);for(let lt=0;lt<3;lt++)de.push(Be.r,Be.g,Be.b)}A.setAttribute("color",new pn(de,3));let ve=sh(16777215,.34,.54);ve.vertexColors=!0,ve.envMapIntensity=.48,fl(c,A,ve,[0,0,0]),me.planar&&(A.userData.assembled=be.array.slice())}function ft(me,Ie,we,T){(Ie!==fe||je!==T.finish)&&Mt(me,Ie,T.finish),xe=we,xe.references=T.references,J=T.view,S.fixed=J==="shadow"||J==="sun",Pe=T.explode,ah(u);let A=me.radius,se=me.length,de=[[1,0,0],[0,1,0],[0,0,1]].map(he=>Jn(we.forward(he)));c.quaternion.setFromRotationMatrix(new Jt().makeBasis(...de));let be=de[0].y>=0?-1:1,ve=Math.min(...[0,1].map(he=>he*de[1].y))-Math.abs(de[2].y),Oe=JSON.stringify([T.receiver,de,se]);if(E=T.follow,w!==Oe&&(p&&e.remove(p),f?.dispose(),p=null,f=ul(T.receiver,me,we),w=Oe,f)){let he=ze=>we.inverse(ze);(f.vertices.some(ze=>{let[ct,xt,Qe]=he(ze);return Math.abs(ct)<se/2&&xt>=0&&Math.hypot(xt,Qe)<A})||T.receiver.r<=A&&["coax","spiral"].includes(T.receiver.kind))&&(f.warning="Posible intersecci\xF3n con el cuerpo. Revisa las holguras."),p=new qt(f.g,[g,T.receiver.material===as?v:x]),e.add(p),x.color.set({Cer\u00E1mica:15851448,[Zs]:16184558,Lat\u00F3n:12158786,Madera:7815977,Aluminio:8426388,[as]:1317146}[T.receiver.material]),x.transparent=g.transparent=T.receiver.finish==="Transl\xFAcido",x.opacity=g.opacity=x.transparent?.65:1,x.roughness=T.receiver.finish==="Mate"?.84:.32,x.metalness=["Cer\xE1mica",Zs].includes(T.receiver.material)?.05:.52}let Ne=JSON.stringify([me.planar,me.separation,de,se,A,T.post,T.gap,T.lift,T.lat,T.polar.forward([1,0,0]),T.polar.forward([0,1,0]),T.receiver,T.mounts,T.indexAngle,Pe]);if(Ne!==K){ah(l);let he=qf(T.polar),Me=(ze,ct)=>Xf(th(T.lib,me,T.gap,T.post+T.lift+ze,0,he.lat,!1,he.index,ct),me,we,T.polar,he.lat,he.turn);Y=jf(T.lib,me,we,f,fe,Me,T.mounts),f&&T.mounts&&(Y.arms?Y.arms.length!==4:Y.mounts?.length!==2)&&(f.warning="Sujeci\xF3n incompleta. Ajusta la posici\xF3n o la elevaci\xF3n antes de fabricar.");for(let ze of Y.parts){let ct=new Bn;ct.setAttribute("position",new pn(ze.mesh.vertices.flat(),3)),ct.setIndex(ze.mesh.faces.flat());let xt=ct.toNonIndexed();xt.computeVertexNormals(),ct.dispose();let Qe={Lat\u00F3n:Ye,Aluminio:2372408,"Resina opaca":2372408,[Zs]:16184558,Bronce:11959875,Acero:11188412}[ze.material]||V;fl(l,xt,sh(Qe),ze.dir.map(Lt=>Pe?Lt*9:0))}K=Ne}let Be=Jn([0,Y.H+8,0]);l.position.copy(Be),ue=Be.clone().add(Jn(Y.center));let lt=ue.y;if(c.position.copy(ue),p&&(p.position.copy(ue),Pe&&(p.position.z+=A*2)),me.planar){let he=c.children[0].geometry,Me=he.attributes.position;if(he.userData.expanded!==Pe){let ze=he.userData.assembled;for(let ct=1;ct<ze.length;ct+=3)Me.array[ct]=ze[ct]+(Pe&&ze[ct]>me.separation/2+me.thickness/2?A*.7:0);Me.needsUpdate=!0,he.computeBoundingSphere(),he.userData.expanded=Pe}}else Pe&&c.position.addScaledVector(de[0],10);if(a.position.copy(Jn(we.world)).multiplyScalar(200),a.intensity=we.alt>0?3.5:0,e.updateMatrixWorld(!0),Z=[...c.children,...l.children].map(R1),p){let he=p.geometry.attributes.position.clone().applyMatrix4(p.matrixWorld).array;Z.push({points:he,indices:p.geometry.index.array,color:x.color,wall:!0}),ep(f,Z,we,ue,h,T.fast,ih(me,we,ue)),d.needsUpdate=!0}if(p&&E&&S.auto&&J==="scene"&&we.alt>0&&!me.seasonal){let he=Jn(we.world).addScaledVector(de[0],-Jn(we.world).dot(de[0])).normalize(),Me=we.world[2]>0?-1:1;M=T.fast&&M?dl(Me,M-.12,M+.12):Me;let ze=he.applyAxisAngle(de[0],48*M*Math.PI/180);ze.y+=.35,ze.normalize(),S.yaw=Math.atan2(ze.x,ze.z),S.pitch=dl(Math.asin(ze.y),.3,1.3)}let Ae=Jn(we.world),He=he=>he.clone().addScaledVector(Ae,-he.y/Ae.y);ae=we.alt>.5?He(ue):new Q;let at=new di;for(let he of[ue,ae,new Q,Be])at.expandByPoint(he);let Ze=new di;for(let he of[-se/2,se/2])for(let Me of[-A,A]){let ze=ue.clone().addScaledVector(de[0],he).addScaledVector(de[2],Me);at.expandByPoint(ze),at.expandByPoint(ze.clone().addScaledVector(de[1],A)),we.alt>2&&Ze.expandByPoint(He(ze))}we.alt>2&&at.union(Ze),G=at.getCenter(new Q);let De=at.getSize(new Q);if($=Math.max(De.x,De.z,De.y,se)*1.09,J==="detail"&&(G=ue.clone().addScaledVector(de[1],A*.4),$=se*1.1),J==="shadow"&&we.alt>2){G=ae.clone();let he=Ze.getSize(new Q);$=Math.max(he.x,he.z,A*2)*1.12}if(Te=G.clone(),Te.y=0,Ee=$*2.45,J==="scene"&&(G=ue.clone().multiplyScalar(.5),$=Math.max(se*2,lt*2),Te=G.clone(),Te.y=0,Ee=Math.max($*3.2,...we.references.filter(he=>he.alt>=12).map(he=>2.35*(lt+se/2+A)/he.world[1]))),J==="scene"&&E&&!p&&we.alt>0&&(Te.copy(ae).multiplyScalar(.5),Te.y=0,Ee=Math.max(Ee,2.4*ae.length()+se*2),$=Math.max($,ae.length())),J==="scene"&&p&&(Ee=Math.max(Ee,Math.max(...f.vertices.map(he=>Jn(he).length()))*3)),T.rays&&we.alt>0&&!Pe){let he=0,Me=0;for(let ze of me.cells){let ct=fs(me,ze,we.local);if(ct.open?he>=16:Me>=5)continue;ct.open?he++:Me++;let xt=ue.clone().add(Jn(we.forward([ze.x,0,ze.z]))),Qe=ct.open&&f?.trace(xt.clone().sub(ue),Ae.clone().negate()),Lt=Qe?Qe.point.clone().add(ue):ct.open?He(xt):xt,zt=xt.clone().addScaledVector(Ae,ct.open?A*2.35:ct.end/Math.max(.001,we.local[1])),ln=new Pa(new Bn().setFromPoints([zt,Lt]),new qs({color:ct.open?16760392:16736328,transparent:!0,opacity:.8,depthTest:!1}));ln.renderOrder=5,u.add(ln),ct.open&&fl(u,new el(.31,8,6),new ai({color:16757557}),Lt)}}let pt=T.fast;N=pt?Math.round(P*2/3):P,D.width!==N&&(B.dispose(),D.width=D.height=N);let Ge=pt?1:7,At=we.alt>0?sp(Z,we.world,N,Ee,Te.x,Te.z,Ge):null,W=we.alt>0&&!p?sp([ih(me,we,ue)],we.world,N,Ee,Te.x,Te.z,1):null,qe=I.createImageData(N,N),le=qe.data,_e=327;for(let he=0;he<N*N;he++){let Me=he%N/N-.5,ze=Math.floor(he/N)/N-.5;_e=_e*16807%2147483647;let ct=(_e/2147483647*7-3.5)*dl((.5-Math.max(Math.abs(Me),Math.abs(ze)))*22,0,1),xt=At?1-At[he]/Ge:0,Qe=(At?1:0)+dl((.5-Math.max(Math.abs(Me),Math.abs(ze)))*22,0,1)*(xt-(At?1:0)+.012*Math.sin(75*Me+12*ze)),Lt=W?.[he]?Rr.signal:Rr.table;for(let zt=0;zt<3;zt++)le[4*he+zt]=Rr.shadow[zt]+(Lt[zt]-Rr.shadow[zt])*Qe+ct*.35;le[4*he+3]=255}return I.putImageData(qe,0,0),B.wrapS=B.wrapT=Qi,b.position.copy(Te),b.scale.set(Ee,Ee,1),e.background.set(we.alt>0?1777697:790545),B.needsUpdate=!0,dt(),{receptor:f,height:lt,check:f&&!T.fast?Js(f,me,we):null}}function dt(){if(q.visible&&[c,p,l][j]&&q.setFromObject([c,p,l][j]),!ye||!n.clientWidth||!n.clientHeight)return;if(J==="flat"&&f){let Ze=document.getElementById("unfold");Ze.width=h.width,Ze.height=h.height,Ze.getContext("2d").drawImage(h,0,0),Ze.style.aspectRatio=f.width+"/"+f.height;return}let me=n.clientWidth,Ie=n.clientHeight,we=me/Ie,{yaw:T,pitch:A}=S,se=new Q(Math.sin(T)*Math.cos(A),Math.sin(A),Math.cos(T)*Math.cos(A));J==="shadow"&&se.set(0,1,1e-5),J==="sun"&&(se=Jn(xe.world)),b.visible=J!=="sun",t.up.set(0,1,0),J==="shadow"&&t.up.set(...ye.seasonal?[-1,0,0]:[0,0,-1]),t.position.copy(G).addScaledVector(se,$*3),t.lookAt(G),t.updateMatrixWorld();let de=new di,be=new Q,ve=Jn(xe.world),Oe=Ze=>de.expandByPoint(Ze.clone().applyMatrix4(t.matrixWorldInverse));for(let Ze of Z.slice(0,J==="detail"||J==="shadow"?1:Z.length)){let De=Ze.points;for(let pt=0;pt<De.length;pt+=3)be.fromArray(De,pt),J!=="shadow"&&Oe(be),J==="scene"&&E&&!p&&xe.alt>2&&Oe(be.clone().addScaledVector(ve,-be.y/ve.y)),J==="shadow"&&xe.alt>2&&Oe(be.addScaledVector(ve,-be.y/ve.y))}if(J==="scene"&&!p)for(let Ze of E?[xe]:xe.references.slice(0,1)){if(Ze.alt<=(E?0:12))continue;let De=Jn(Ze.world),pt=Z[0].points;for(let Ge=0;Ge<pt.length;Ge+=3)be.fromArray(pt,Ge),Oe(be.addScaledVector(De,-be.y/Math.max(De.y,.045)))}de.isEmpty()&&Oe(G);let Ne=de.getSize(new Q),Be=de.getCenter(new Q),lt=Math.min(48,me*.15),Ae=globalThis.solarFrame(me-lt,Ie,Ne.x,Math.max(ye.radius*1.6,Ne.y),1.12)/S.magnify,He=Be.x-(S.panX-lt/2)*Ae/Ie,at=Be.y+S.panY*Ae/Ie;if(Object.assign(t,{left:He-Ae*we/2,right:He+Ae*we/2,top:at+Ae/2,bottom:at-Ae/2}),t.updateProjectionMatrix(),t.updateMatrixWorld(),p&&(p.visible=J!=="shadow"),c.visible=l.visible=J!=="shadow",u.visible=J==="scene",i)i.setPixelRatio(S.active.size?1:Math.min(devicePixelRatio,2)),i.setSize(me,Ie,!1),i.render(e,t);else{n.width=me,n.height=Ie;let Ze=he=>{let Me=he.project(t);return[(1+Me.x)*me/2,(1-Me.y)*Ie/2,Me.z]},De=(he,Me)=>Ze(Te.clone().add(new Q(he,0,Me))),[pt,Ge]=De(-Ee/2,-Ee/2),[At,W]=De(Ee/2,-Ee/2),[qe,le]=De(-Ee/2,Ee/2);if(r.fillStyle=xe.alt>0?"#1b2021":"#0c1011",r.fillRect(0,0,me,Ie),r.save(),r.setTransform(At-pt,W-Ge,qe-pt,le-Ge,pt,Ge),b.visible&&r.drawImage(D,0,0,1,1),r.restore(),J==="shadow")return;let _e=[];for(let{points:he,indices:Me,color:ze,wall:ct}of Z){let xt=[];for(let Qe=0;Qe<he.length;Qe+=3)xt.push(Ze(new Q().fromArray(he,Qe)));for(let Qe=0;Qe<Me.length;Qe+=3){let[Lt,zt,ln]=[xt[Me[Qe]],xt[Me[Qe+1]],xt[Me[Qe+2]]];if((zt[0]-Lt[0])*(ln[1]-Lt[1])>(ln[0]-Lt[0])*(zt[1]-Lt[1]))continue;let li=new Ki(...[0,1,2].map(En=>new Q().fromArray(he,Me[Qe+En]*3))).getNormal(new Q);if(ct&&Qe<f.inner.length*3){let En=f.g.attributes.uv,gi=[Me[Qe],Me[Qe+1],Me[Qe+2]].map(vi=>[En.getX(vi)*h.width,(1-En.getY(vi))*h.height]);_e.push([Lt,zt,ln,Lt[2]+zt[2]+ln[2],gi]);continue}_e.push([Lt,zt,ln,Lt[2]+zt[2]+ln[2],(he===Z[0].points?new Rt(je):ze.clone()).multiplyScalar(.45+Math.max(0,li.dot(Jn(xe.world)))).getStyle()])}}for(let[he,Me,ze,,ct]of _e.sort((xt,Qe)=>Qe[3]-xt[3])){if(Array.isArray(ct)){let gi=function(vn){let or=((Me[vn]-he[vn])*(li-Qe)-(ze[vn]-he[vn])*(zt-Qe))/En,Ri=((ze[vn]-he[vn])*(Lt-xt)-(Me[vn]-he[vn])*(ln-xt))/En;return[or,Ri,he[vn]-or*xt-Ri*Qe]},[[xt,Qe],[Lt,zt],[ln,li]]=ct,En=(Lt-xt)*(li-Qe)-(ln-xt)*(zt-Qe),vi=gi(0),xi=gi(1);r.save(),r.beginPath(),r.moveTo(he[0],he[1]),r.lineTo(Me[0],Me[1]),r.lineTo(ze[0],ze[1]),r.closePath(),r.clip(),r.setTransform(vi[0],xi[0],vi[1],xi[1],vi[2],xi[2]),r.drawImage(h,0,0),r.restore();continue}r.fillStyle=r.strokeStyle=ct,r.lineWidth=.55,r.beginPath(),r.moveTo(...he.slice(0,2)),r.lineTo(...Me.slice(0,2)),r.lineTo(...ze.slice(0,2)),r.closePath(),r.fill(),r.stroke()}if(u.visible)for(let he of u.children.filter(Me=>Me.isLine)){let Me=he.geometry.attributes.position;r.strokeStyle=he.material.color.getStyle(),r.beginPath();for(let ze=0;ze<2;ze++)r.lineTo(...Ze(new Q().fromBufferAttribute(Me,ze)).slice(0,2));r.stroke()}}}return{update:ft,state:S,draw:dt,webgl:!!i,get kit(){return Y},get receiver(){return f},surface:h}}var pl,op,k=n=>document.getElementById(n),up=n=>document.querySelector(n),zn=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),lp=n=>Math.round(n*100)+" %",P1=["75557","26227","71747","71717","55711","74717","74757","71111","75757","75717","01010"];function I1(n){return Array.from({length:5},(e,t)=>Array.from(n).flatMap(i=>{let r=P1[i===":"?10:+i][t];return i===":"?[+r,0]:[r>>2,r>>1&1,r&1,0]}).slice(0,-1))}function L1(n){let e=[[14,17,19,21,25,17,14],[4,12,4,4,4,4,14],[14,17,1,2,4,8,31],[30,1,1,14,1,1,30],[2,6,10,18,31,2,7],[31,16,30,1,1,17,14],[6,8,16,30,17,17,14],[31,17,2,4,8,8,8],[14,17,17,14,17,17,14],[14,17,17,15,1,2,12],[0,4,4,0,4,4,0]];return Array.from({length:7},(t,i)=>Array.from(n).flatMap(r=>{let s=e[r===":"?10:+r][i];return[4,3,2,1,0].map(a=>s>>a&1).concat(0)}).slice(0,-1))}function ml(n,e,t,i){if(i?.startsWith("Micro"))return Nl(n,i==="MicroPlus");let r=document.createElement("canvas");r.width=e,r.height=t;let s=r.getContext("2d");s.font="bold "+(t-1)+"px "+(i==="Serif"?"Georgia":i==="Typewriter"?"monospace":"Arial"),s.textAlign="center",s.textBaseline="middle",s.fillText(n,e/2,t/2,e-1);let a=s.getImageData(0,0,e,t).data;return Array.from({length:t},(o,c)=>Array.from({length:e},(l,u)=>+(a[4*(c*e+u)+3]>85)))}var uh=n=>n.map(e=>k("font").value==="Digital"?I1(zn(e)):k("font").value==="Typewriter"?L1(zn(e)):ml(zn(e),31,13,k("font").value)),Ci=SunIdentity,gl=Ci.route(),Pt=gl.family==="ring"?Ci.last("digital"):gl.mode,It=gl.family==="planar",Qs=!1,ut=n=>Number(k(n).value),wl=new URL(".",document.currentScript.src);Ci.mount(Pt,It);k("date").value=new Date().toISOString().slice(0,10);Gh();Ff();Zf();rd(k);Ph(k);k("matrix").insertAdjacentHTML("beforeend",'<div id="plates" class="pair"><label>Separaci\xF3n \xB7 mm<input id="separation" type="number" step="any" min=".2" max="40" value="4" required></label><label>Espesor \xB7 mm<input id="foil" type="number" step="any" min=".025" max="3" value=".1" required></label><small>Distancia entre caras hom\xF3logas. El hueco libre es la separaci\xF3n menos un espesor.</small></div>');k("matrix").insertAdjacentHTML("beforeend",'<input type="hidden" id="sequenceData">');var vl=[...document.querySelectorAll("input:not([type=file]):not([type=range]),select,textarea")].filter(n=>n.id&&n.id!=="variant"),us=()=>Object.fromEntries(vl.map(n=>[n.id,n.value])),cp=us(),xl,hh;function Vi(n){for(let e of vl)typeof n?.[e.id]=="string"&&(e.value=n[e.id])}var D1=["lat","lon","city","zone","date","locality","elev"],hp=()=>(It?"planar.":"")+Pt;function dp(n){if(!(n&&("screenSize"in n?["3.4","2.6","2"].includes(n.screenSize):n.receiver==="off")))return n;let t=["screenSize","mounts",..."screenSize"in n?n.surface===as?["surface"]:[]:["receiver","surface","sheen"]];return Object.fromEntries(Object.entries(n).filter(([i])=>!t.includes(i)))}function fp(){xl=(It?"sunmagic.planar.3.":"sunmagic.3.")+Pt;let n=Pt==="digital";Vi(cp),k("font").value=Pt==="poem"?"MicroPlus":It||Pt==="custom"?"Micro":"Digital",k("count").value=n?19:Pt==="video"?7:3,k("center").value=n?"13:00":"12:00",k("width").value=It?.24:n?.66:Pt==="calendar"?.64:.52,k("webMin").value=n&&!It?cp.webMin:.4,k("program").value="custom",hh=us();try{let i=JSON.parse(localStorage.getItem(xl));Vi(dp(i)),Vi(JSON.parse(localStorage.getItem("solar.place.3")))}catch{}document.body.dataset.family=It?"planar":"digital";let e={digital:"Dise\xF1a un reloj de luz y comprueba la separaci\xF3n entre cifras.",video:"Convierte el movimiento en una secuencia de luz.",picture:"Proyecta im\xE1genes de alto contraste a distintas horas.",poem:"Escribe un verso para cada posici\xF3n del Sol.",calendar:"Compara las proyecciones en los solsticios y equinoccios.",custom:"Edita la matriz o importa tus propios fotogramas."},t=k("defaults");Ci.refresh(document.body.dataset.family,Pt,e[Pt]),t.textContent="Restaurar modelo",k("variant").parentElement.after(t),document.title=(It?"SunPlanar \xB7 ":"")+Ci.program(Pt)+" \xB7 Taller solar"}fp();function pp(){try{let n=JSON.parse(localStorage.getItem(xl))?.blocked;return Number.isInteger(n)?n:-1}catch{return-1}}var mn=ap(k("scene"));k("render").textContent=mn.webgl?"WebGL 2":"Canvas 3D";var Bt,za=0,dh=[],Va,et,mi,sr,Ti,Ft,zi,Ln,yl,_l,gn=!1,sn=pp(),Ai="scene",an=0,oh="",In,Ha,ls=n=>k(n).getAttribute("aria-pressed")==="true",Wn=(n,e)=>k(n).setAttribute("aria-pressed",String(e));function Vn(){clearTimeout(yl),yl=null,k("play").textContent="\u25B6 Simular"}function ta(){cancelAnimationFrame(_l),_l=null,Wn("spin",!1)}function Ga(n){gn=!1,za++,Vn(),k("status").hidden=!1,k("status").textContent=n,k("scene").hidden=!mi,mi&&(k("status").textContent+=" \xB7 Vista del \xFAltimo dise\xF1o v\xE1lido. Exportaci\xF3n suspendida."),k("fit").disabled=!0,k("strip").replaceChildren();for(let e of["play","export","audit","block","save","auto","minute"])k(e).disabled=!0}var Hi=()=>k("program")?.value==="dual",Lr=()=>({m:et,mesh:mi,frames:sr,times:Hi()&&Ft?[...Ft.slice(0,-1),...Ft.map(n=>n+360)]:Ft,position:qn,target:ea,lib:Va,sun:In,viewer:mn,valid:gn,minute:Ln,mode:Pt,center:Ti,step:zi});Of(Lr,Sn,Pr,Js);var U1=Jf(Lr,Pr),N1=Wh(Lr,Sn),Dt,ar,cs;function os(){if(k("sequenceData").value)return JSON.parse(k("sequenceData").value);let n=k("date").value,e=n.slice(0,4),t=ut("count"),i=parseInt(k("interval").value),r=Array.from({length:t},(a,o)=>k("center").valueAsNumber/6e4+(o-(t-1)/2)*i),s=Pt==="digital"?uh(r):Pt==="poem"?Za[0].split(`
`).map(a=>ml(a,48,14,"MicroPlus")):Pt==="calendar"?["-23","0","+23"].map(a=>ml(a,17,5,"Micro")):Pt==="custom"?[Nl("SOL",!1)]:r.map((a,o)=>Ja(Pt,0,o/Math.max(1,t-1)));return{date:n,n:t,step:i,center:k("center").value,kind:Pt==="calendar"?"point":"series",type:Pt==="digital"?"clock":"custom",preset:k("program").value,font:k("font").value,base:s,art:{},points:Pt==="calendar"?["12-21","03-20","06-21"].map(a=>({date:e+"-"+a,hour:"12:00",duration:0})):[{date:n,hour:k("center").value,duration:0}]}}function lh(n,e=0){let t=Wi(n),i=k("font").value;k("font").value=n.font;let r=n.type==="clock"?uh(t.map(u=>u.t+e)):n.base;k("font").value=i;let s=t.map((u,h)=>!e&&n.art[h]||r[h%r.length]),a=n.font.startsWith("Micro")&&Object.keys(n.texts||{}).length,o=k("resolution").value==="native",c=o?Math.max(...s.map(u=>u[0].length)):ut("mx"),l=o?Math.max(...s.map(u=>u.length)):ut("my");if(!(c>=2&&c<=256&&l>=2&&l<=64))throw Error("Revisa la resoluci\xF3n");if(a&&s.some((u,h)=>n.texts[h]!=null&&(u.length>l||u[0].length>c)))throw Error("La matriz recorta letras. Elige resoluci\xF3n Original o aumenta columnas y filas.");return s.map((u,h)=>o||a&&n.texts[h]!=null?Rh(u,c,l):Kh(u,c,l))}function fh(n){let e=so(n,ut("lat"));k("sequenceData").value=JSON.stringify(n),k("program").value=e.point?"custom":n.preset,k("font").value=n.font,k("center").value=zn(e.center),k("count").value=e.slots.length,k("interval").value=n.step+" min",k("designDelta").value=e.slots[0].delta.toFixed(3)}function mp(n){gn&&(Vn(),n.date!==k("date").value?(k("date").value=n.date,Ln=n.t,Sn(!1)):Kn(n.t))}var Ir=td(hp(),lh,async n=>{let e=us(),t=sn;fh(n),k("date").value=Wi(n)[0].date,sn=-1;let i=an+1;if(await Sn(),an!==i)return!1;if(!gn){let r=k("status").textContent;throw Vi(e),sn=t,await Sn(!1),Error(r.split(" \xB7 Vista")[0])}return!0},mp,os,(n,e)=>ml(n,Math.min(128,Math.max(32,n.length*7)),14,e==="Digital"?"Sans":e));function Wa(n=!1){let e=os();fh(e),Ir.recover(e,n)}Wa(!0);function ph(){ar?.terminate(),ar=null,cs?.(Error("C\xE1lculo cancelado")),cs=null}var oi=Ol(Pt,wl,()=>{++an,ph(),Sn(!1,!0)},()=>{gn&&Kn(Ln)});function F1(n){return new Promise((e,t)=>{ar??(ar=new Worker(new URL("worker.js?v=070",wl))),cs=t,ar.onmessage=({data:i})=>{cs=null,i.error?t(Error(i.error)):e(i.mesh)},ar.onerror=i=>{cs=null,ar.terminate(),ar=null,t(Error(i.message||"Motor no disponible"))},ar.postMessage(n)})}async function Sn(n=!0,e=!1){if(!Va)return;k("fit").disabled=!1;let t=++an;if(cs&&ph(),oi.idle(),e){if(!pl){Ga("C\xE1lculo cancelado. Pulsa Aplicar para reintentar."),k("generate").disabled=!1;return}Vi(pl),sn=op}Vn(),clearTimeout(Ha),k("report").textContent="";try{for(let u of vl)u.removeAttribute("aria-invalid");let i=vl.find(u=>!u.closest("[hidden]")&&!["col","row"].includes(u.id)&&!u.checkValidity());if(i){i.setAttribute("aria-invalid","true");for(let u=i.parentElement;u;u=u.parentElement)u.tagName==="DETAILS"&&(u.open=!0);throw Error((i.labels?.[0]?.firstChild.textContent.trim()||i.id)+" \xB7 "+(i.value||"vac\xEDo")+" \xB7 "+(i.min&&i.max?"Admite "+i.min+" a "+i.max+". "+i.validationMessage:i.validationMessage))}let r=os();Dt=so(r,ut("lat")),Ti=Dt.center,Qs=Dt.calendar,zi=+r.step,Ft=Dt.slots.map(u=>u.t);let s=Ft.length;if(!Dt.point&&(s-1)*zi>=720)throw Error("La ventana debe ser inferior a doce horas para recibir luz frontal.");if(Dt.point&&Dt.slots.some((u,h)=>Dt.slots.slice(0,h).some(d=>Math.hypot(u.delta-d.delta,(u.t-d.t)/4)<.01)))throw Error("Dos fotogramas tienen la misma direcci\xF3n solar.");if(k("tracking").value==="auto"&&(k("trim").value=(Dt.point?Dt.tilt:Vr(Kt(k("date").value),(s-1)*zi/2)).toFixed(2)),ca(k("date").value,Ti,ut("lon"),k("zone").value),sr=lh(r),Hi()){let u=lh(r,360);sr=sr.map((h,d)=>h.map((g,x)=>[...g,0,0,...u[d][x]]))}oi.dimensions(sr[0]);let a=ut("webMin"),o=k("lockD").value==="yes",c=It?{d:ut("diam"),w:ut("width")}:nd(sr[0].length,ut("diam"),ut("width"),ut("ratio"),a,o,k("lockW").value==="yes");if(o&&c.d>ut("diam")+1e-8)throw Error("Di\xE1metro fijo insuficiente. Usa al menos "+Math.ceil(c.d*100)/100+" mm o reduce filas.");o||(k("diam").value=Math.ceil(c.d*1e4)/1e4),k("width").value=Math.max(.05,c.w),oi.dimensions(sr[0]);let l=JSON.stringify([a,sr,Dt.slots,Dt.point,It,ut("separation"),ut("foil"),ut("diam"),ut("width"),zi,sn,ut("ratio"),ut("designDelta")]);if(l!==oh){let u=Bl(sr,ut("diam")/2,ut("width"),zi,Qs,sn);if(It)Hh(u,Dt,ut("separation"),ut("foil"),a);else{Dt.point?ed(u,Dt):zl(u,Dt.slots[0].delta,zi),u.seasonal=Qs;let d=ut("ratio")/100;u.axial*=d,u.slot=Math.min(u.slot*d,u.axial-a),u.length=u.cols*u.axial+u.radius*.44;for(let g of u.columns)g.x*=d;for(let g of u.cells)g.x*=d;if(u.width>=u.pitch*.96)throw Error("Las ranuras se unen en la salida. Reduce su anchura o aumenta el di\xE1metro.")}if(u.columns.reduce((d,g)=>d+g.cuts.length,0)>8500)throw Error("M\xE1s de 8500 conductos. Reduce los estados o la resoluci\xF3n.");gn=!1;for(let d of["play","save","export","generate","fit","auto","audit","minute"])k(d).disabled=!0;oi.busy(It?"Calculando las dos l\xE1minas":"Generando "+u.columns.reduce((d,g)=>d+g.cuts.length,0)+" conductos");let h=await F1(u);if(t!==an)return;mi=h,et=u,oh=l}O1();for(let[u,h]of[["col",et.cols],["row",et.rows]])k(u).max=h,k(u).value=Math.max(1,Math.min(h,Math.round(ut(u))||1));Bt=kh(ut("lat"),Kt(k("date").value)),k("minute").min=Bt.start,k("minute").max=Bt.end,k("rise").textContent=Bt.kind==="normal"?"\u2191 "+zn(Bt.start):Bt.kind==="day"?"D\xEDa polar":"Noche polar",k("set").textContent=(Bt.kind==="normal"?"\u2193 ":"")+zn(Bt.end),k("minute").disabled=k("play").disabled=!1,k("strip").replaceChildren();for(let[u,h]of Lr().times.entries()){let d=document.createElement("button");d.textContent=(Dt.point?Dt.slots[u].date.slice(5)+" \xB7 ":"")+zn(h),d.disabled=!Dt.point&&(h<Bt.start||h>Bt.end||Bt.kind==="night"),d.onclick=()=>{Vn(),Dt.point?mp(Dt.slots[u]):Kn(h)},k("strip").append(d)}k("span").textContent=et.cols+" \xD7 "+et.rows+" celdas \xB7 "+zn(Ft[0])+" \u2013 "+zn(Ft[s-1]+(Hi()?360:0)),k("size").textContent=k("dimensions").textContent=et.length.toFixed(1)+" \xD7 "+(2*et.radius).toFixed(1)+" \xD7 "+(It?et.separation+et.thickness:et.radius).toFixed(2)+" mm \xB7 Tabique "+(It?et.web:et.axial-et.slot).toFixed(2)+" mm \xB7 "+(mi.volume/1e3).toFixed(1)+" cm\xB3",k("status").textContent="",k("status").hidden=!0,k("scene").hidden=!1;for(let u of["play","export","audit","block","save","auto","minute"])k(u).disabled=!1;if(gn=!0,N1(),Ir.refresh(),oi.sync(et),It){let u=[et.web<ut("wallLimit")?"tabique fino":"",et.width<ut("detailLimit")?"abertura peque\xF1a":"",et.merged?et.merged+" ventanas unidas":""].filter(Boolean);k("risk").textContent=u.length?"\u26A0 Revisar \xB7 "+u.join(" \xB7 "):"L\xE1minas \xB7 revisar tolerancias",k("buildAdvice").textContent=k("exportAdvice").textContent="Dos l\xE1minas de "+et.thickness+" mm. Hueco libre "+(et.separation-et.thickness).toFixed(3)+" mm. Abertura "+et.width+" mm. Tabique m\xEDnimo de dise\xF1o "+et.web.toFixed(3)+" mm. Comprueba el ancho de corte y las fugas antes de fabricar."}else Ih(k,et);U1(),dh=[],V1(++za),Kn(n?Ft[Dt.point?0:Math.floor(s/2)]:Ln??Ti),pl=us(),op=sn;try{localStorage.setItem(xl,JSON.stringify({...us(),blocked:sn})),localStorage.setItem("solar.place.3",JSON.stringify(Object.fromEntries(D1.map(u=>[u,k(u).value]))))}catch{}}catch(i){if(t!==an)return;Ga(i instanceof RangeError?"Revisa fecha y zona horaria.":i.message)}finally{t===an&&(oi.idle(),k("generate").disabled=!1,k("fit").disabled=!gn)}}var qn=(n,e)=>Br(ut("lat"),e,n,Ti+(Hi()&&n>=720?360:0),ut("trim"),Qs,ut("offset"));function O1(){if(k("receiver").value!=="screen")return;let n=Kt(k("date").value),e=[];if(Dt.point)for(let i of Dt.slots)e.push({s:qn(i.t,i.delta),label:i.date.slice(8)+"/"+i.date.slice(5,7),major:!0,program:!0});else{for(let i of Ft)e.push({s:qn(i,n),label:zn(i),major:i%60===0||Ft.length<8,program:!0});for(let i=Math.ceil(Ft[0]/60)*60;i<=Ft.at(-1);i+=60)Ft.includes(i)||e.push({s:qn(i,n),label:zn(i),major:!0})}let t=Nf({m:et,marks:e,scale:ut("screenSize"),color:k("surface").value===as?"#e9d9b4":void 0,titles:[Dt.point?"D\xCDA / MES":"HORA SOLAR","LATITUD "+ut("lat").toFixed(1).replace(".",",")+"\xB0"]});if(t){k("radius").value=t.r,k("aperture").value=t.arc,k("envelope").value=JSON.stringify(t.profile),k("marks").value=JSON.stringify(t.art);for(let i of["rx","ry","rz","tilt"])k(i).value=0}}var ea=(n,e)=>Dt.point?Qh(Dt,n,e):Qs?e<-11.72?0:e>11.72?2:1:Math.round((n-(Hi()&&n>=720?360:0)-Ft[0])/zi);function k1(n=!1){if(gn){Ai==="shadow"&&k("receiver").value!=="off"&&(Ai="flat",Wn("shadow",!1),Wn("flat",!0)),Ai==="flat"&&k("receiver").value==="off"&&(Ai="scene",Wn("flat",!1),Wn("sceneView",!0)),k("scene").hidden=!1;let e=mn.update(et,mi,In,{receiver:rh(),indexAngle:-(Ti-720)/4+ut("offset"),mounts:k("mounts").value==="yes",lib:Va,lat:ut("lat"),post:ut("post"),gap:ut("clearance"),polar:Qs?In:Br(ut("lat"),0,720,Ti+(Hi()&&Ln>=720?360:0),0,!1,ut("offset")),follow:ls("follow"),view:Ai,references:[720,Ti].map(t=>qn(t,Kt(k("date").value))),fast:n,rays:ls("rays"),explode:ls("explode"),lift:ut("lift"),finish:k("finish").value});tp(e,Ai==="flat")}}function Kn(n,e=!1){if(!gn)return;Ln=n=Math.min(Bt.end,Math.max(Bt.start,Math.round(n))),k("minute").value=n;let t=k("date").value,i=Kt(t);In=qn(n,i);let r=gp(n,i),s=ti(et,In,r,!e);id(et,r,s,ch),k("state").textContent=z1[hr(In,s,r>=0)],Ml(),up("output").textContent=zn(n),Hi()&&(k("programHint").textContent=n<720?"Lee el banco AM a la izquierda. Se proyectan ambas escalas.":"Giro polar de 90\xB0 aplicado. Lee el banco PM a la derecha. Se proyectan ambas escalas."),k("civil").textContent=ca(t,n,ut("lon"),k("zone").value),k("metrics").innerHTML=["Altura "+In.alt.toFixed(1)+"\xB0","Se\xF1al "+lp(s.signal),"Fuga "+lp(s.leak),s.ghosts+" puntos de m\xE1s",s.lost+" puntos perdidos","\u03B4 "+i.toFixed(1)+"\xB0"].map(o=>"<span>"+o+"</span>").join(""),k("notice").textContent=[mn.kit&&mn.receiver&&mn.kit.center[1]+mn.kit.H+8+mn.receiver.minY<0?"El receptor cruza la mesa. Eleva la columna.":"",r<0?"Fuera del horario del dise\xF1o":"",In.alt<=0?"Sol bajo el horizonte":In.alt<=2?"Incidencia rasante. La sombra puede salir del receptor.":s.lost||s.ghosts?"Lectura incompleta o mezclada":"",et.axial-et.slot<.35?"Tabiques menores de 0,35 mm":"",ls("explode")?"Despiece de fabricaci\xF3n. Vuelve al montaje para medir la sombra.":"",sn>=0?"P\xEDxel cegado":"",e?"Vista r\xE1pida \xB7 rayo central":""].filter(Boolean).join(" \xB7 "),Array.from(k("strip").children).forEach((o,c)=>o.setAttribute("aria-pressed",String(Lr().times[c]===n&&(!Dt.point||c===r))));let a=k("strip").querySelector('[aria-pressed="true"]');if(a){let o=k("strip");o.scrollLeft+=a.getBoundingClientRect().left-o.getBoundingClientRect().left-(o.clientWidth-a.offsetWidth)/2}k1(e),ch()}var bl=()=>et.cells[(ut("row")-1)*et.cols+ut("col")-1];function ch(){if(!gn||!bl())return;let n=k("cut").getContext("2d"),e=bl(),t=et.radius,i=275/t;if(n.setTransform(1,0,0,1,0,0),n.fillStyle="#efe5cd",n.fillRect(0,0,600,340),It){let s=fs(et,e,In.local);n.fillStyle="#223535";let a=560/et.pitch;for(let[o,c]of[[265,et.front],[60,et.back]]){n.fillRect(20,o,560,12),n.save(),n.fillStyle="#efe5cd";for(let l of c)e.x+et.length/2>=l.x&&e.x+et.length/2<=l.x+l.w&&Math.abs(l.y+l.h/2-et.height/2-e.z)<et.pitch/2&&n.fillRect(300+a*(l.y-et.height/2-e.z),o,l.h*a,12);n.restore()}n.beginPath(),n.moveTo(300,277),n.lineTo(300+a*s.end*In.local[2]/Math.max(1e-4,In.local[1]),277-217*s.end/et.separation),n.lineWidth=4,n.strokeStyle=s.open?"#168459":"#b65229",n.stroke(),k("probe").textContent=(In.alt<=0?"Noche":s.open?"Paso libre":"Bloqueado")+" \xB7 Secci\xF3n central Z\u2013Y \xB7 "+et.separation+" mm",k("block").textContent=sn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel";return}n.translate(300,307),n.scale(i,-i),n.lineWidth=1,n.beginPath(),n.arc(0,0,t,0,Math.PI),n.closePath(),n.fillStyle="#263437",n.fill(),n.save(),n.clip(),n.fillStyle="#efe5cd";for(let{z:s,slope:a}of et.columns[e.col].cuts)n.beginPath(),n.moveTo(s-et.width/2,0),n.lineTo(s+et.width/2,0),n.lineTo(s+et.width/2+a*t,t),n.lineTo(s-et.width/2+a*t,t),n.fill();n.restore();let r=fs(et,e,In.local);n.lineWidth=3/i,n.strokeStyle=r.open?"#c06a00":"#fa5132",n.beginPath(),n.moveTo(e.z,0),n.lineTo(e.z+r.end*In.local[2]/Math.max(In.local[1],1e-8),r.end),n.stroke(),n.beginPath(),n.arc(e.z,0,5/i,0,Math.PI*2),n.fillStyle=n.strokeStyle,n.fill(),k("probe").textContent=In.alt<=0?"Noche":(r.open?"Paso libre":"Bloqueado")+" \xB7 Profundidad Y "+r.end.toFixed(2)+" mm",k("block").textContent=sn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}k("block").onclick=()=>{bl()&&(sn=sn>=0?-1:bl().id,Sn(!1))};k("date").onchange=()=>Sn(!1);up("aside").onchange=n=>{if(!["azimuth","spread","locality"].includes(n.target.id)&&n.target.type!=="file"){if(n.target.id==="interval"&&Pt==="digital"){let e=(ut("count")-1)*zi/2;k("count").value=1+2*Math.max(1,Math.min(48,Math.floor(e/parseInt(k("interval").value))))}if(["lat","lon","zone"].includes(n.target.id)&&(k("city").value="Personalizada"),["row","col"].includes(n.target.id))return ch();["count","center","interval","font"].includes(n.target.id)&&(sn=-1),Sn(["count","center","interval","program"].includes(n.target.id))}};k("align").onclick=()=>{k("tracking").value="auto",Sn(!1)};k("auto").onclick=async()=>{if(Vn(),k("lockW").value==="yes"){k("notice").textContent="Libera la ranura para optimizar.";return}let n=++an,e=Kt(k("date").value),t=Math.min(6,et.pitch*.89,et.pitch-ut("webMin"),et.radius*Math.tan(zi*Math.PI/720)*1.32),i=-1/0,r=et.width;k("auto").disabled=!0,k("audit").disabled=!0,k("fit").disabled=!0;let s=Math.max(1,Math.ceil((Ft[Ft.length-1]-Ft[0])*et.cells.length*Ft.length/18e4));for(let a=4;a<=13;a++){if(k("notice").textContent="Evaluando ranura "+(a-3)+" de 10\u2026",await new Promise(h=>setTimeout(h,0)),n!==an)return;let o={...et,width:Math.max(.05,a*t/13)},c=0,l=new Set(Lr().times);for(let h=Ft[0];h<=Ft[Ft.length-1];h+=s)l.add(h);let u=Dt.point?Dt.slots:[...l].map(h=>({t:h,delta:e}));for(let{t:h,delta:d}of u){let g=ti(o,qn(h,d),ea(h,d),!0);c+=(Ft.includes(h)?3:1)*((ps(g)?1:0)+g.signal*.1-g.leak*.25)}c>i&&(i=c,r=o.width)}k("width").value=r.toFixed(3),await Sn(!1),!(!gn||an!==n+1)&&(k("notice").textContent+=" \xB7 Ranura elegida "+r.toFixed(3)+" mm entre diez opciones. Paso de prueba "+s+" min.")};k("minute").oninput=n=>{Vn(),Kn(+n.target.value,!0),clearTimeout(Ha),Ha=setTimeout(()=>Kn(Ln),160)};k("play").onclick=()=>{if(Wn("explode",!1),clearTimeout(Ha),yl){Vn(),Kn(Ln);return}Ln>=Bt.end&&Kn(Bt.start,!0),k("play").textContent="\u2161 Pausa";let n=performance.now(),e=Ln>=Bt.end?Bt.start:Ln;function t(){let i=performance.now();if(e+=Math.min(1,(i-n)/1e3)*ut("speed"),n=i,e>=Bt.end){Vn(),Kn(Bt.end);return}Math.floor(e)!==Ln&&Kn(Math.floor(e),!0),yl=setTimeout(t,32)}t()};k("scene").addEventListener("pointerdown",ta);document.addEventListener("visibilitychange",()=>{document.hidden&&(Vn(),ta())});function Dr(n){Ai=n;for(let e of["sceneView","shadow","sun","detail","flat"])Wn(e,(e==="sceneView"?"scene":e)===Ai);n!=="scene"&&(ta(),Wn("explode",!1),Wn("rays",!1)),mn.state.home(),Kn(Ln)}k("flat").onclick=()=>Dr("flat");k("follow").onclick=()=>{Wn("follow",!ls("follow")),mn.state.auto=!0,Kn(Ln)};k("sceneView").onclick=()=>Dr("scene");k("detail").onclick=()=>Dr("detail");k("shadow").onclick=()=>Dr("shadow");k("sun").onclick=()=>Dr("sun");for(let n of["rays","explode"])k(n).onclick=()=>{Vn();let e=ls(n);Ai!=="scene"&&Dr("scene"),Wn(n,!e),Wn(n==="rays"?"explode":"rays",!1),Kn(Ln)};k("spin").onclick=()=>{if(_l)return ta();Ai!=="scene"&&Dr("scene"),Wn("spin",!0);function n(){mn.state.auto=!1,mn.state.yaw+=.009,mn.draw(),_l=requestAnimationFrame(n)}n()};k("reset").onclick=()=>{ta(),Wn("explode",!1),Wn("rays",!1),Dr("scene")};for(let n of["minus","plus"])k(n).onclick=()=>{mn.state.cancelCamera(),mn.state.magnify=Math.max(.32,Math.min(8,mn.state.magnify*(n==="plus"?1.25:.8))),mn.draw()};k("audit").onclick=async()=>{if(Dt.point){let h=0,d=++an;for(let[g,x]of Dt.slots.entries()){if(await new Promise(f=>setTimeout(f,0)),an!==d)return;let v=qn(x.t,x.delta);v.alt>0&&ps(ti(et,v,g,!0))&&h++}k("report").textContent=h+" de "+Dt.slots.length+" fechas con lectura clara";return}let n=++an,e=+k("date").value.slice(0,4),t=(Date.UTC(e+1,0,1)-Date.UTC(e,0,1))/864e5,i=ps,r=Lr().times,s=[],a=0,o=0,c=0;k("audit").disabled=!0,k("auto").disabled=!0,k("fit").disabled=!0;let l=()=>new Promise(h=>setTimeout(h,0));for(let h=0;h<t;h++){if(h%8===0&&(k("report").textContent="D\xEDa "+(h+1)+" de "+t,await l(),n!==an))return;let d=Kt(new Date(Date.UTC(e,0,h+1)).toISOString().slice(0,10));i(ti(et,qn(Ti,d),ea(Ti,d),!1))&&a++}let u=Kt(k("date").value);for(let h=r[0];h<=r[r.length-1];h++){if(h%5===0&&(k("report").textContent="Comprobando "+zn(h),await l(),n!==an))return;let d=i(ti(et,qn(h,u),ea(h,u),!0));d||o++,r.includes(h)&&(d?c++:s.push(zn(h)))}k("report").textContent=a+" de "+t+` d\xEDas con paso central correcto (rayo central, ajuste fijo).
`+c+" de "+r.length+" lecturas claras. "+o+" minutos d\xE9biles de "+(r[r.length-1]-r[0]+1)+" incluyendo transiciones. Horas fallidas \xB7 "+(s.join(", ")||"ninguna")+". En cada celda se prueban 35 rayos. Se exige se\xF1al media \u226560 %, contraste \u226545 puntos y ning\xFAn punto perdido o indebido al corte del 25 %.",k("audit").disabled=!1,k("auto").disabled=!1,k("fit").disabled=!1};function Pr(n,e,t="gnomon"){if(!gn)return;n==="svg"&&typeof e=="string"&&(e=e.replace(/<svg\b[^>]*>/,r=>r+"<metadata>"+JSON.stringify({mode:Pt,planar:It,releases:Ii})+"</metadata>"));let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e])),i.download=(It?"sunplanar-":"sun")+Pt+"-"+t+"."+n,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),3e4)}k("help").onclick=()=>{Vn(),location.href=new URL("guia.html?instrument="+Pt+(It?"&family=planar":""),wl)};k("export").onclick=()=>k("files").showModal();k("formats").onclick=n=>{if(n.target.tagName!=="BUTTON"||!gn)return;let e=n.target.textContent.toLowerCase();if(e==="json")return k("save").click();if(e==="png")return mn.draw(),(Ai==="flat"?mn.surface:k("scene")).toBlob(r=>Pr(e,r));if(It&&["stl","step","svg"].includes(e)){let r=k("sheet").value,s=r==="front"?"salida":"entrada";if(e==="svg")return Pr(e,$a(et,r),s);let a=Vl(et,r,et.thickness);return e==="step"&&a.faces.length>32e3?alert("Malla extensa. Utiliza STL o reduce los estados."):Pr(e,(e==="step"?Hr:Li)(a),s)}if(e==="step"&&mi.indices.length>95e3)return alert("Malla extensa. Utiliza STL o reduce los estados.");let t=[],i=[];for(let r=0;r<mi.points.length;r+=3)t.push(Array.from(mi.points.subarray(r,r+3)));for(let r=0;r<mi.indices.length;r+=3)i.push(Array.from(mi.indices.subarray(r,r+3)));if(e==="openscad")return Pr("scad","polyhedron(points="+JSON.stringify(t)+",faces="+JSON.stringify(i.map(r=>r.reverse()))+",convexity=30);");Pr(e,(e==="step"?Hr:Li)({vertices:t,faces:i}))};var B1=Ci.project({panel:k("project"),here:()=>({family:It?"planar":"digital",mode:Pt}),save:()=>({mode:Pt,planar:It,version:3,releases:Ii,values:us(),blocked:sn}),restore:()=>k("defaults").click(),async open(n){let e=us(),t=sn;try{if(n.mode!==Pt||n.version!==2&&!!n.planar!==It||![2,3].includes(n.version))throw Error("Proyecto incompatible");if(Vi(hh),n.version===2&&(It?(n.values.gap&&(n.values.separation=n.values.gap),n.values.slit&&(n.values.width=n.values.slit),n.values.thickness&&(n.values.foil=n.values.thickness)):delete n.values.width),n.values.designDelta||(k("designDelta").value=0),Vi(dp(n.values)),sn=Number.isInteger(n.blocked)?n.blocked:-1,Wa(),await Sn(),!gn)throw Error("Geometr\xEDa no v\xE1lida")}catch(i){throw Vi(e),sn=t,Wa(),await Sn(),i}}});k("defaults").onclick=()=>{Vn(),Ir.pause(),oi.profile(Pt,It);let n=Object.fromEntries(["date","lat","lon","elev","locality","city","zone"].filter(e=>k(e)).map(e=>[e,k(e).value]));Vi(hh),Vi(n),ls("pan")&&k("pan").click(),sn=-1,Wa(),Sn(),k("reset").click()};k("tone").addEventListener("click",()=>{gn&&Ml()});var z1={clear:"Clara",weak:"Transici\xF3n",blank:"Sin lectura",night:"Sin Sol",ghost:"Intrusos"},gp=(n,e)=>Dt.point?ea(n,e):n<Ft[0]||n>Ft[Ft.length-1]+(Hi()?360:0)?-1:ea(n,e);function Ml(){let n=k("curve"),e=Math.max(500,Math.round(n.clientWidth*1.8));n.width!==e&&(n.width=e);let t=n.getContext("2d"),i=n.width,r=n.height,s=c=>i*(c-Bt.start)/Math.max(1,Bt.end-Bt.start),a=document.documentElement.dataset.theme==="light";t.fillStyle=a?"#eaece6":"#10181b",t.fillRect(0,0,i,r),t.fillStyle=a?"#dce4dc":"#243134",t.fillRect(s(Ft[0]),0,s(Ft[Ft.length-1]+(Hi()?360:0))-s(Ft[0]),r);let o={clear:"#81d6bc",weak:"#edc489",ghost:"#ff857c",night:"#283133",blank:"#566467"};for(let[c,l,u,h,d]of dh)t.fillStyle=o[h],t.fillRect(s(c),109,Math.ceil(s(c+d)-s(c)),10),t.fillStyle="#81d6bc",t.fillRect(s(c),104-l*96,Math.ceil(s(c+d)-s(c)),l*96),t.fillStyle="#ff857c",u&&t.fillRect(s(c),104-u*96,Math.ceil(s(c+d)-s(c)),4);t.fillStyle=a?"#182f28":"#c7d0cf",t.font="19px system-ui",t.textAlign="center";for(let c=0;c<1440;c+=120)s(c)>29&&s(c)<i-29&&t.fillText(zn(c),s(c),145);Number.isFinite(Ln)&&(t.fillStyle="#fff",t.fillRect(Math.min(i-3,s(Ln)),0,3,118))}async function V1(n){let e=Kt(k("date").value),t=Math.max(1,Math.ceil((Bt.end-Bt.start)/350));k("summary").textContent="Calculando el d\xEDa\u2026";let i=[...new Set([...Lr().times.filter(o=>o>=Bt.start&&o<=Bt.end),Bt.end])];for(let o=Bt.start;o<Bt.end;o+=t)i.push(o);let r=[...new Set(i)].sort((o,c)=>o-c),s=0,a=performance.now();for(let[o,c]of r.entries()){if(n!==za)return;let l=qn(c,e),u=gp(c,e),h=ti(et,l,u,!1),d=hr(l,h,u>=0);dh.push([c,h.signal,h.leak,d,(r[o+1]??c+1)-c]),d==="clear"&&s++,performance.now()-a>14&&(Ml(),await new Promise(g=>setTimeout(g,10)),a=performance.now())}n===za&&(Ml(),k("summary").textContent=s+" de "+r.length+" muestras claras \xB7 cada "+t+" min y en los estados. Estimaci\xF3n central. Verde indica se\xF1al y rojo, fuga. Toca la gr\xE1fica para inspeccionar.")}k("curve").onclick=n=>{if(!gn)return;Vn();let e=n.target.getBoundingClientRect();Kn(Bt.start+(Bt.end-Bt.start)*(n.clientX-e.left)/e.width)};k("six").hidden=Pt!=="digital";k("six").onclick=()=>{k("program").value="custom",k("center").value="13:00",k("count").value=1+360/parseInt(k("interval").value),sn=-1,k("lockW").value!=="yes"&&(k("width").value=(.66*ut("diam")/30).toFixed(3)),k("designDelta").value=Kt(k("date").value).toFixed(2),k("align").click()};k("fit").onclick=async()=>{if(!gn)return;if(Dt.point||os().type!=="clock"||Object.keys(os().art).length||k("lockW").value==="yes"){k("notice").textContent="Requiere reloj sin retoques y ranura ajustable.";return}if(Hi()||k("resolution").value!=="native"||ut("webMin")){k("notice").textContent="Usa Optimizar ranura para conservar esta matriz y sus restricciones.";return}Vn();let n=++an,e=Kt(k("date").value),t=(Ft[Ft.length-1]-Ft[0])/2,i=[5,10,15,20,30,60].filter(a=>t%a===0&&t/a<=48),r,s=[];k("fit").disabled=!0,k("auto").disabled=k("audit").disabled=!0;try{for(let a of i){let o=Array.from({length:1+2*t/a},(l,u)=>Ti-t+u*a),c=uh(o);if(!(c.flat(2).reduce((l,u)=>l+u,0)>8500))for(let l of[...new Set(k("lockD").value==="yes"?[ut("diam")]:[18,24,30,40,ut("diam")])]){let u=Bl(c,l/2,.5,a,!1,sn);zl(u,ut("designDelta"),a);let h=ut("ratio")/100;if(u.slot*=h,u.axial*=h,!(u.axial-u.slot<.35)){for(let d of k("lockW").value==="yes"?[ut("width")]:[.32,.48,.66,.72,1.05]){if(d>=u.pitch*.9)continue;u.width=d;let g=0,x=0,v=Math.ceil(o.length/13),f=0;for(let p=0;p<o.length;p+=v){let w=ti(u,qn(o[p],e),p,!1),M=ps(w);if(M&&x++,g+=Number(M)+w.signal*.3-w.leak*.45,f++,p+1<o.length){let E=ti(u,qn(o[p]+a*.35,e),p,!1);g+=.2*E.signal-.15*E.leak}}g=g/f-.003*l-.003*a,s.push({score:g,diameter:l,width:d,interval:a,count:o.length,clear:x,n:f,base:{...u},seq:o})}if(k("notice").textContent="Comparando \xD8 "+l+" mm \xB7 "+a+" min\u2026",await new Promise(d=>setTimeout(d,0)),n!==an)return}}}for(let a of s.sort((o,c)=>c.score-o.score).slice(0,4)){let o=0;for(let[l,u]of a.seq.entries()){let h=ti(a.base,qn(u,e),l,!0);if(ps(h)&&o++,l%3===0&&(k("notice").textContent="Validando finalistas \xB7 "+zn(u),await new Promise(d=>setTimeout(d,0)),n!==an))return}let c=a.score+2*o/a.count;(!r||c>r.score)&&(r={...a,score:c,clear:o,n:a.count})}if(!r){k("notice").textContent="Ning\xFAn candidato conserva el horario y tabiques de 0,35 mm.";return}k("diam").value=r.diameter,k("width").value=r.width,k("count").value=r.count,k("interval").value=r.interval+" min",fh({...os(),n:r.count,step:r.interval,preset:"custom"}),Ir.recover(os()),await Sn(!1),k("notice").textContent+=" \xB7 \xD8 "+r.diameter+" mm \xB7 ranura "+r.width+" mm \xB7 "+r.interval+" min \xB7 "+r.clear+"/"+r.n+" estados correctos con 35 muestras por celda."}finally{gn&&(k("fit").disabled=k("audit").disabled=k("auto").disabled=!1)}};np({refresh:()=>Sn(!1),save:Pr,viewer:mn,get:()=>({m:et,times:Ft,position:n=>qn(n,Kt(k("date").value)),token:an}),stop:Vn});for(let n of["coupon","inspect","package","formats","exportKit"]){let e=k(n),t=e?.onclick;t&&(e.onclick=async i=>{let r=an;oi.busy("Preparando "+(i.target.textContent||"archivo"),!1),await new Promise(s=>setTimeout(s,60));try{r===an&&await t(i)}finally{r===an&&oi.idle()}})}for(let n of["fit","auto","audit","scan"]){let e=k(n).onclick;e&&(k(n).onclick=async t=>{oi.busy(k(n).title||k(n).textContent);try{await e(t)}finally{cs||oi.idle()}})}k("formats").insertAdjacentHTML("beforebegin",'<label id="sheetLabel">L\xE1mina<select id="sheet"><option value="front">Salida \xB7 matriz</option><option value="back">Entrada \xB7 orientada al Sol</option></select></label>');k("formats").insertAdjacentHTML("beforeend",'<button id="laser">SVG</button>');k("discard").insertAdjacentHTML("afterend",'<button id="transfer"></button>');function vp(){oi.profile(Pt,It),k("sheetLabel").hidden=k("laser").hidden=!It,k("files").querySelector("h2").textContent=It?"Exportar SunPlanar":"Exportar gnomon",k("sheetLabel").previousElementSibling.textContent=It?"L\xE1minas independientes":"Gnomon",k("formats").nextElementSibling.hidden=It,k("transfer").textContent="Copiar a "+(It?"SunDigital":"SunPlanar"),k("generate").textContent=It?"Aplicar y generar l\xE1minas":"Aplicar y generar cavidades",k("width").closest("label").firstChild.textContent=It?"Abertura \xB7 mm":"Ranura \xB7 mm",k("six").hidden=It||Pt!=="digital"}var Ba,pi;k("transfer").onclick=()=>{try{let n=It?"digital":"planar",e=(It?"":"planar.")+Pt,t=Ir.snapshot();if(sessionStorage.getItem("sunmagic.draft."+e)&&!confirm("Hay un borrador en el destino. \xBFSustituirlo por esta copia?"))return;Ba={dest:n,mode:Pt,draft:t},location.hash=Ci.hash(n,Pt)}catch(n){k("pending").textContent=n.message}};function xp(){let n=Ci.route();++an,++za,Vn(),ta(),Ir.pause(),clearTimeout(Ha),ph(),oi.idle();for(let e of document.querySelectorAll("dialog[open]"))e.close();if(n.family==="ring"){if(pi)return;pi=document.createElement("iframe"),pi.title="SunRing",pi.style.cssText="position:fixed;inset:0;width:100%;height:100%;border:none;z-index:9999;background:var(--paper)";for(let e of document.querySelectorAll("body>header,body>main,body>nav,body>h1"))e.inert=!0;document.body.style.overflow="hidden",document.title="SunRing \xB7 Taller solar",pi.src="/sunring-design/?v="+encodeURIComponent(Ii.ring),document.body.append(pi);return}if(pi){pi.remove(),pi=null,document.body.style.overflow="";for(let e of document.querySelectorAll("body>[inert]"))e.inert=!1;dispatchEvent(new Event("resize"))}if(Pt=n.mode,It=n.family==="planar",sn=-1,pl=null,oh="",mi=null,et=null,gn=!1,fp(),sn=pp(),vp(),Ir.profile(hp()),Wa(!0),Ba?.dest===n.family&&Ba.mode===Pt)try{Ir.loadDraft(Ba.draft),k("sequence").open=!0,k("pending").textContent="Secuencia copiada \xB7 pendiente de aplicar"}catch(e){k("pending").textContent=e.message}Ba=null,k("reset").click(),Ga("Preparando "+Ci.label(n.family)+"\u2026"),Sn()}addEventListener("message",n=>{if(n.origin!==location.origin||!pi||n.source!==pi.contentWindow)return;let e=n.data?.sunFamily;["digital","planar"].includes(e)&&(location.hash=Ci.hash(e,Ci.last(e)))});addEventListener("hashchange",xp);vp();gl.family==="ring"&&(history.replaceState(null,"","#ring"),xp());Ga("Preparando geometr\xEDa\u2026");ip({locateFile:()=>new URL("geometry.wasm",wl).href}).then(n=>{Va=n,Va.setup(),pi||Promise.resolve(Sn()).then(()=>B1.resume())}).catch(n=>{Ga("No se pudo iniciar el motor 3D. Recarga la p\xE1gina."),console.error(n)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
