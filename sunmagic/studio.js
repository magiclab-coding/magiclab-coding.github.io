(()=>{var jm=Object.create;var Wl=Object.defineProperty;var Ym=Object.getOwnPropertyDescriptor;var $m=Object.getOwnPropertyNames;var Zm=Object.getPrototypeOf,Jm=Object.prototype.hasOwnProperty;var Km=(n,e,t)=>e in n?Wl(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Qm=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var _s=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var eg=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of $m(e))!Jm.call(n,r)&&r!==t&&Wl(n,r,{get:()=>e[r],enumerable:!(i=Ym(e,r))||i.enumerable});return n};var Wd=(n,e,t)=>(t=n!=null?jm(Zm(n)):{},eg(e||!n||!n.__esModule?Wl(t,"default",{value:n,enumerable:!0}):t,n));var qd=(n,e,t)=>Km(n,typeof e!="symbol"?e+"":e,t);var ic=_s(vr=>{"use strict";Object.defineProperty(vr,"__esModule",{value:!0});vr.loop=vr.conditional=vr.parse=void 0;var wg=function n(e,t){var i=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},r=arguments.length>3&&arguments[3]!==void 0?arguments[3]:i;if(Array.isArray(t))t.forEach(function(a){return n(e,a,i,r)});else if(typeof t=="function")t(e,i,r,n);else{var s=Object.keys(t)[0];Array.isArray(t[s])?(r[s]={},n(e,t[s],i,r[s])):r[s]=t[s](e,i,r,n)}return i};vr.parse=wg;var Sg=function(e,t){return function(i,r,s,a){t(i,r,s)&&a(i,e,r,s)}};vr.conditional=Sg;var Eg=function(e,t){return function(i,r,s,a){for(var o=[],c=i.pos;t(i,r,s);){var l={};if(a(i,e,r,l),i.pos===c)break;c=i.pos,o.push(l)}return o}};vr.loop=Eg});var rc=_s(fn=>{"use strict";Object.defineProperty(fn,"__esModule",{value:!0});fn.readBits=fn.readArray=fn.readUnsigned=fn.readString=fn.peekBytes=fn.readBytes=fn.peekByte=fn.readByte=fn.buildStream=void 0;var Ag=function(e){return{data:e,pos:0}};fn.buildStream=Ag;var mh=function(){return function(e){return e.data[e.pos++]}};fn.readByte=mh;var Tg=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:0;return function(t){return t.data[t.pos+e]}};fn.peekByte=Tg;var lo=function(e){return function(t){return t.data.subarray(t.pos,t.pos+=e)}};fn.readBytes=lo;var Cg=function(e){return function(t){return t.data.subarray(t.pos,t.pos+e)}};fn.peekBytes=Cg;var Rg=function(e){return function(t){return Array.from(lo(e)(t)).map(function(i){return String.fromCharCode(i)}).join("")}};fn.readString=Rg;var Pg=function(e){return function(t){var i=lo(2)(t);return e?(i[1]<<8)+i[0]:(i[0]<<8)+i[1]}};fn.readUnsigned=Pg;var Ig=function(e,t){return function(i,r,s){for(var a=typeof t=="function"?t(i,r,s):t,o=lo(e),c=new Array(a),l=0;l<a;l++)c[l]=o(i);return c}};fn.readArray=Ig;var Lg=function(e,t,i){for(var r=0,s=0;s<i;s++)r+=e[t+s]&&Math.pow(2,i-s-1);return r},Dg=function(e){return function(t){for(var i=mh()(t),r=new Array(8),s=0;s<8;s++)r[7-s]=!!(i&1<<s);return Object.keys(e).reduce(function(a,o){var c=e[o];return c.length?a[o]=Lg(r,c.index,c.length):a[o]=r[c.index],a},{})}};fn.readBits=Dg});var gh=_s(uo=>{"use strict";Object.defineProperty(uo,"__esModule",{value:!0});uo.default=void 0;var xr=ic(),Ct=rc(),co={blocks:function(e){for(var t=0,i=[],r=e.data.length,s=0,a=(0,Ct.readByte)()(e);a!==t&&a;a=(0,Ct.readByte)()(e)){if(e.pos+a>=r){var o=r-e.pos;i.push((0,Ct.readBytes)(o)(e)),s+=o;break}i.push((0,Ct.readBytes)(a)(e)),s+=a}for(var c=new Uint8Array(s),l=0,u=0;u<i.length;u++)c.set(i[u],l),l+=i[u].length;return c}},Ug=(0,xr.conditional)({gce:[{codes:(0,Ct.readBytes)(2)},{byteSize:(0,Ct.readByte)()},{extras:(0,Ct.readBits)({future:{index:0,length:3},disposal:{index:3,length:3},userInput:{index:6},transparentColorGiven:{index:7}})},{delay:(0,Ct.readUnsigned)(!0)},{transparentColorIndex:(0,Ct.readByte)()},{terminator:(0,Ct.readByte)()}]},function(n){var e=(0,Ct.peekBytes)(2)(n);return e[0]===33&&e[1]===249}),Ng=(0,xr.conditional)({image:[{code:(0,Ct.readByte)()},{descriptor:[{left:(0,Ct.readUnsigned)(!0)},{top:(0,Ct.readUnsigned)(!0)},{width:(0,Ct.readUnsigned)(!0)},{height:(0,Ct.readUnsigned)(!0)},{lct:(0,Ct.readBits)({exists:{index:0},interlaced:{index:1},sort:{index:2},future:{index:3,length:2},size:{index:5,length:3}})}]},(0,xr.conditional)({lct:(0,Ct.readArray)(3,function(n,e,t){return Math.pow(2,t.descriptor.lct.size+1)})},function(n,e,t){return t.descriptor.lct.exists}),{data:[{minCodeSize:(0,Ct.readByte)()},co]}]},function(n){return(0,Ct.peekByte)()(n)===44}),Fg=(0,xr.conditional)({text:[{codes:(0,Ct.readBytes)(2)},{blockSize:(0,Ct.readByte)()},{preData:function(e,t,i){return(0,Ct.readBytes)(i.text.blockSize)(e)}},co]},function(n){var e=(0,Ct.peekBytes)(2)(n);return e[0]===33&&e[1]===1}),Og=(0,xr.conditional)({application:[{codes:(0,Ct.readBytes)(2)},{blockSize:(0,Ct.readByte)()},{id:function(e,t,i){return(0,Ct.readString)(i.blockSize)(e)}},co]},function(n){var e=(0,Ct.peekBytes)(2)(n);return e[0]===33&&e[1]===255}),kg=(0,xr.conditional)({comment:[{codes:(0,Ct.readBytes)(2)},co]},function(n){var e=(0,Ct.peekBytes)(2)(n);return e[0]===33&&e[1]===254}),Bg=[{header:[{signature:(0,Ct.readString)(3)},{version:(0,Ct.readString)(3)}]},{lsd:[{width:(0,Ct.readUnsigned)(!0)},{height:(0,Ct.readUnsigned)(!0)},{gct:(0,Ct.readBits)({exists:{index:0},resolution:{index:1,length:3},sort:{index:4},size:{index:5,length:3}})},{backgroundColorIndex:(0,Ct.readByte)()},{pixelAspectRatio:(0,Ct.readByte)()}]},(0,xr.conditional)({gct:(0,Ct.readArray)(3,function(n,e){return Math.pow(2,e.lsd.gct.size+1)})},function(n,e){return e.lsd.gct.exists}),{frames:(0,xr.loop)([Ug,Og,kg,Ng,Fg],function(n){var e=(0,Ct.peekByte)()(n);return e===33||e===44})}],zg=Bg;uo.default=zg});var vh=_s(ho=>{"use strict";Object.defineProperty(ho,"__esModule",{value:!0});ho.deinterlace=void 0;var Vg=function(e,t){for(var i=new Array(e.length),r=e.length/t,s=function(h,p){var v=e.slice(p*t,(p+1)*t);i.splice.apply(i,[h*t,t].concat(v))},a=[0,4,2,1],o=[8,8,4,2],c=0,l=0;l<4;l++)for(var u=a[l];u<r;u+=o[l])s(u,c),c++;return i};ho.deinterlace=Vg});var xh=_s(fo=>{"use strict";Object.defineProperty(fo,"__esModule",{value:!0});fo.lzw=void 0;var Hg=function(e,t,i){var r=4096,s=-1,a=i,o,c,l,u,d,h,p,C,v,x,D,g,U,k,S,b,f=new Array(i),M=new Array(r),w=new Array(r),E=new Array(r+1);for(g=e,c=1<<g,d=c+1,o=c+2,p=s,u=g+1,l=(1<<u)-1,v=0;v<c;v++)M[v]=0,w[v]=v;var D,C,R,U,k,b,S;for(D=C=R=U=k=b=S=0,x=0;x<a;){if(k===0){if(C<u){D+=t[S]<<C,C+=8,S++;continue}if(v=D&l,D>>=u,C-=u,v>o||v==d)break;if(v==c){u=g+1,l=(1<<u)-1,o=c+2,p=s;continue}if(p==s){E[k++]=w[v],p=v,U=v;continue}for(h=v,v==o&&(E[k++]=U,v=p);v>c;)E[k++]=w[v],v=M[v];U=w[v]&255,E[k++]=U,o<r&&(M[o]=p,w[o]=U,o++,(o&l)===0&&o<r&&(u++,l+=o)),p=h}k--,f[b++]=E[k],x++}for(x=b;x<a;x++)f[x]=0;return f};fo.lzw=Hg});var _h=_s(yr=>{"use strict";Object.defineProperty(yr,"__esModule",{value:!0});yr.decompressFrames=yr.decompressFrame=yr.parseGIF=void 0;var Gg=Yg(gh()),Wg=ic(),qg=rc(),Xg=vh(),jg=xh();function Yg(n){return n&&n.__esModule?n:{default:n}}var $g=function(e){var t=new Uint8Array(e);return(0,Wg.parse)((0,qg.buildStream)(t),Gg.default)};yr.parseGIF=$g;var Zg=function(e){for(var t=e.pixels.length,i=new Uint8ClampedArray(t*4),r=0;r<t;r++){var s=r*4,a=e.pixels[r],o=e.colorTable[a]||[0,0,0];i[s]=o[0],i[s+1]=o[1],i[s+2]=o[2],i[s+3]=a!==e.transparentIndex?255:0}return i},yh=function(e,t,i){if(!e.image){console.warn("gif frame does not have associated image.");return}var r=e.image,s=r.descriptor.width*r.descriptor.height,a=(0,jg.lzw)(r.data.minCodeSize,r.data.blocks,s);r.descriptor.lct.interlaced&&(a=(0,Xg.deinterlace)(a,r.descriptor.width));var o={pixels:a,dims:{top:e.image.descriptor.top,left:e.image.descriptor.left,width:e.image.descriptor.width,height:e.image.descriptor.height}};return r.descriptor.lct&&r.descriptor.lct.exists?o.colorTable=r.lct:o.colorTable=t,e.gce&&(o.delay=(e.gce.delay||10)*10,o.disposalType=e.gce.extras.disposal,e.gce.extras.transparentColorGiven&&(o.transparentIndex=e.gce.transparentColorIndex)),i&&(o.patch=Zg(o)),o};yr.decompressFrame=yh;var Jg=function(e,t){return e.frames.filter(function(i){return i.image}).map(function(i){return yh(i,e.gct,t)})};yr.decompressFrames=Jg});var tg={0:"75557",1:"26227",2:"71747",3:"71717",4:"55711",5:"74717",6:"74757",7:"71111",8:"75757",9:"75717",A:"25755",B:"65656",C:"34443",D:"65556",E:"74647",F:"74644",G:"34553",H:"55755",I:"72227",J:"11152",K:"55655",L:"44447",M:"57755",N:"57775",\u00D1:"72575",O:"25552",P:"65644",Q:"25573",R:"65655",S:"34216",T:"72222",U:"55557",V:"55552",W:"55775",X:"55255",Y:"55222",Z:"71247"," ":"00000",".":"00002",",":"00024","-":"00700","+":"02720","/":"11244","?":"61202","!":"22202","\xBF":"20243","\xA1":"20222","'":"22000","\xB0":"25200","%":"51245",";":"02024","=":"07070",_:"00007",\u00C1:"12755",\u00C9:"13747",\u00CD:"13227",\u00D3:"12552",\u00DA:"15557",\u00DC:"50557"},ng={M:[17,27,21,17,17],W:[17,17,21,21,10],N:[17,25,21,19,17],\u00D1:[14,17,25,21,19],Q:[14,17,17,21,15]};function ql(n,e=!1){let i=Array.from(n.normalize("NFC").toUpperCase()||" ").map(r=>{if(r===":")return[[0],[1],[0],[1],[0]];let s=e&&ng[r],a=s?5:3,o=s||tg[r];if(!o)throw Error("La fuente de p\xEDxel no incluye \xAB"+r+"\xBB. Cambia de fuente o de car\xE1cter.");return Array.from(o,c=>Array.from({length:a},(l,u)=>+c>>a-u-1&1))});return Array.from({length:5},(r,s)=>i.flatMap(a=>[...a[s],0]).slice(0,-1))}function Xd(n,e,t){let i=Math.floor((e-n[0].length)/2),r=Math.floor((t-n.length)/2);return Array.from({length:t},(s,a)=>Array.from({length:e},(o,c)=>n[a-r]?.[c-i]||0))}function ig(n,e,t){let i=n.axial-n.slot,r=n.pitch-n.width,s=Math.min(n.slot,n.width),a=[],o=u=>u.toFixed(3)+" mm";i<e-1e-8&&a.push("Tabique axial "+o(i)),r<e-1e-8&&a.push("Tabique transversal "+o(r)),s<t-1e-8&&a.push("Abertura peque\xF1a "+o(s));let c=0,l=0;for(let u of n.columns)if(!(u.cuts.length<2))for(let d=1;d<=16;d++){let h=n.radius*d/17,p=Math.sqrt(n.radius**2-h**2),v=u.cuts.filter(x=>Math.abs((x.axialSlope||0)*h)<=n.slot/2).map(x=>x.z+h*x.slope).filter(x=>Math.abs(x)<p+n.width/2).sort((x,g)=>x-g);for(let x=1;x<v.length;x++){let g=v[x]-v[x-1]-n.width;g>1e-6&&(l++,g<e-1e-8&&c++)}}return c&&a.push("Secciones interiores bajo el l\xEDmite en "+c+" de "+l+" separaciones muestreadas"),n.directions?.some(u=>Math.abs(u[0]/u[1])*n.radius>n.slot/2)&&a.push("Canales oblicuos entre columnas. Revisar cortes laterales"),n.columns.some(u=>u.cuts.length)||a.push("Matriz sin perforaciones"),{messages:a,thin:c,axial:i,transverse:r,detail:s}}function jd(n){n("machine").querySelector("summary").insertAdjacentHTML("afterend",'<label>Proceso de matriz<select id="process"><option value="resin">Resina opaca</option><option value="filament">Filamento \xB7 boquilla 0,4</option><option value="own">Personalizado</option></select></label><div class="pair"><label>Pared m\xEDnima \xB7 mm<input id="wallLimit" type="number" step="any" min=".01" max="10" value=".4" required></label><label>Detalle m\xEDnimo \xB7 mm<input id="detailLimit" type="number" step="any" min=".01" max="10" value=".35" required></label></div><small>Valores orientativos. Mide una probeta con tu material, orientaci\xF3n y acabado. Estos l\xEDmites avisan sin cambiar las piezas.</small>'),n("process").onchange=()=>{let t={resin:[.4,.35],filament:[.8,.8]}[n("process").value];t&&([n("wallLimit").value,n("detailLimit").value]=t)};for(let t of["wallLimit","detailLimit"])n(t).onchange=()=>n("process").value="own";n("machine").insertAdjacentHTML("beforeend",'<details open id="buildReport"><summary id="risk"></summary><p id="buildAdvice"></p><button id="reviewLimits">Revisar l\xEDmites</button></details>'),n("reviewLimits").onclick=()=>{n("machine").open=!0,n("process").focus()},n("exportKit").before(Object.assign(document.createElement("p"),{id:"exportAdvice"}))}function Yd(n,e){let t=+n("wallLimit").value,i=+n("detailLimit").value,{messages:r,axial:s,transverse:a}=ig(e,t,i),o=r.length?"\u26A0 Revisar fabricaci\xF3n \xB7 "+r.length+(r.length===1?" aviso":" avisos"):"Fabricaci\xF3n \xB7 sin alertas en el muestreo";n("risk").textContent=o,n("buildReport").classList.toggle("warning",!!r.length);let c=r.join(". ")+(r.length?". ":"")+"L\xEDmites de pared y detalle "+t+" / "+i+" mm. Salida "+e.slot.toFixed(2)+" \xD7 "+e.width.toFixed(2)+" mm. Paredes "+s.toFixed(3)+" / "+a.toFixed(3)+" mm. Muestreo en 16 profundidades por columna. No cubre todas las uniones ni sustituye una probeta.";n("buildAdvice").textContent=c,n("exportAdvice").textContent=o+". "+c}var Ni={magic:"0.14.2",dial:"0.4.1",digital:"0.10.0",video:"0.7.1",picture:"0.7.1",poem:"0.7.1",calendar:"0.7.1",ring:"0.9.1",engine:"0.6.0",custom:"0.7.1",planar:"0.11.0",shadow:"0.4.1"};var Tt=(n,e=!0)=>"<path"+(e?' class="moving"':"")+' stroke="#edc489" stroke-width="3" d="'+n+'"/>',wt=n=>'<path d="'+n+'"/>',fa=(n,e,t=4)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" fill="#edc489" stroke="none"/>',dn={place:wt("M96 50a38 38 0 1 0 76 0a38 38 0 1 0-76 0M134 12V88M96 50H172M103 30H165M103 70H165M134 12q-26 38 0 76M134 12q26 38 0 76")+fa(146,34,5)+Tt("M214 14L156 31"),hours:wt("M44 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M74 24V30M74 70V76M48 50H54M94 50H100M164 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M194 24V30M194 70V76M168 50H174M214 50H220M116 50H150M144 44L150 50 144 56")+Tt("M74 50V33",!1)+Tt("M194 50L208 38"),file:wt("M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108")+Tt("M148 50H196M184 38L196 50 184 62"),library:wt("M60 20H112V48H60ZM68 58H120V86H68ZM60 34H112M68 72H120")+Tt("M136 50H186M174 38L186 50 174 62")+wt("M200 26V74"),matrix:wt("M92 20q42 22 84 0V80q-42 22-84 0ZM92 20q42-22 84 0")+Tt("M106 44H122M130 47H146M154 44H166M106 62H122M130 65H146M154 62H166",!1),planar:wt("M52 78L96 18H172L128 78ZM96 88L140 28H216L172 88Z")+Tt("M66 10L122 50 178 90"),sequence:wt("M34 30H86V70H34ZM108 30H160V70H108ZM182 30H234V70H182ZM92 50H102M166 50H176")+Tt("M60 40V60M126 40H142V60H126M200 40H216V50H202M216 50V60H200",!1),compare:wt("M50 22H106V78H50ZM69 22V78M87 22V78M50 41H106M50 60H106M162 22H218V78H162ZM181 22V78M199 22V78M162 41H218M162 60H218M118 45H150M118 55H150")+Tt("M55 27H64V36H55ZM74 46H82V55H74ZM167 27H176V36H167Z",!1)+'<path class="moving" stroke="#e9826b" stroke-width="3" d="M204 65H213V73H204Z"/>',diagnosis:wt("M38 80H230M38 80V16")+Tt("M46 74Q74 72 88 34T126 24T160 64T222 72")+'<path stroke-dasharray="5 5" d="M38 46H230"/>',receiver:wt("M74 84a60 60 0 0 1 120 0M126 84a8 8 0 0 1 16 0ZM126 82L78 72M142 82L190 72")+Tt("M134 6V68M134 24L118 40M134 24L150 40",!1),engrave:wt("M40 18H228V82H40ZM40 34H52M40 50H58M40 66H52M228 34H216M228 50H210M228 66H216")+Tt("M84 66Q134 20 184 66")+wt("M116 74H152"),mechanics:wt("M58 34H122V66H58ZM146 40H206V60H146ZM206 28V72H218V28Z")+Tt("M142 50H70M80 42L70 50 80 58"),channel:wt("M80 10V36M80 62V90M80 36L188 36M80 62H188M188 10V36M188 62V90")+Tt("M40 34L82 45 186 55 228 66"),warning:wt("M88 14H122V86H88ZM132 14H166V86H132Z")+Tt("M60 50H88M166 50H194M80 43L88 50 80 57M174 43L166 50 174 57"),ring:wt("M94 54a40 34 0 1 0 80 0a40 34 0 1 0-80 0M106 54a28 23 0 1 0 56 0a28 23 0 1 0-56 0M126 20V12H142V20")+Tt("M94 96H174M102 91L94 96M166 91L174 96",!1),aperture:wt("M94 14V42M94 58V86M106 14V46M106 54V86M202 14V86")+Tt("M36 34L98 48M98 50L202 62M98 52L202 74"),heart:wt("M98 50a36 36 0 1 0 72 0a36 36 0 1 0-72 0")+Tt("M134 28V14M134 72V86M112 50H98M156 50H170M118 34L108 24M150 34L160 24M118 66L108 76M150 66L160 76")+fa(134,50,8),axis:wt("M50 84H218M134 84L190 18M134 84V22")+Tt("M134 40A44 44 0 0 1 162 51"),balance:wt("M64 26H116V74H64ZM152 26H204V74H152Z")+'<path fill="#edc489" fill-opacity=".85" stroke="none" d="M70 32H110V68H70ZM158 32H198V68H158Z"/>'+Tt("M134 18V82"),grating:wt("M70 14V86M84 14V86M98 14V86M112 14V86M170 14V86M184 14V86M198 14V86M212 14V86")+Tt("M40 30L77 40 177 66 232 80"),hanging:wt("M134 4V24M129 24a5 5 0 1 0 10 0a5 5 0 1 0-10 0M106 58a28 30 0 1 0 56 0a28 30 0 1 0-56 0")+Tt("M104 62Q134 78 164 54"),spindle:wt("M134 4V18M134 82V96M134 18C122 34 150 44 144 58C140 70 128 72 134 82M134 18C146 34 158 44 152 58C148 70 140 72 134 82")+Tt("M60 26L128 50"),prism:wt("M102 16H166L196 84H72Z")+Tt("M96 2L134 16 126 84"),ticks:wt("M34 66H234M34 66V34M84 66V34M134 66V34M184 66V34M234 66V34M44 66V54M54 66V54M64 66V54M74 66V54M94 66V54M104 66V54M114 66V54M124 66V54M144 66V54M154 66V54M164 66V54M174 66V54M194 66V54M204 66V54M214 66V54M224 66V54")+Tt("M112 14L120 48"),band:wt("M60 22Q134 82 208 22V58Q134 118 208 58M60 22V58Q134 100 208 58")+Tt("M134 58V80M128 64L134 58 140 64M128 74L134 80 140 74"),sphere:wt("M60 10L208 90")+fa(134,50,12)+Tt("M92 34L112 44M156 56L176 66",!1),style:wt("M60 12H208V88H60ZM74 80L120 30M100 82L122 30M134 84L126 30M168 82L130 30M194 78L134 30")+Tt("M126 28L150 56"),dome:wt("M62 82a72 72 0 0 1 144 0M72 82a62 62 0 0 1 124 0")+Tt("M190 24L134 82 86 44"),height:wt("M92 20H176V80H92Z")+Tt("M196 22V78M189 30L196 22 203 30M189 70L196 78 203 70"),map:wt("M56 20Q134 2 212 20V80Q134 62 56 80ZM56 50Q134 32 212 50M108 12V72M160 12V72")+Tt("M74 38q14-14 26 0t26-4M150 44q14 12 34-2"),seasons:wt("M56 12V88H216")+Tt("M64 26Q134 58 208 26M64 52H208M64 80Q134 58 208 80"),finish:wt("M104 18H164V82H104Z")+Tt("M114 74L154 26M114 54L138 26M130 74L154 46"),plaque:wt("M54 30H214V70H54ZM64 50h.1M204 50h.1")+Tt("M88 50H180"),silhouette:wt("M24 14H94V86H24ZM36 72Q38 22 58 40T84 30V72ZM150 16Q116 54 146 74T180 32ZM222 26Q178 66 222 82T252 52Z")+Tt("M100 50H124M116 43L124 50 116 57"),lamp:wt("M236 10V90M124 28Q88 56 132 72L146 36Z")+fa(20,50,8)+Tt("M32 48L232 14M32 52L232 86"),pieces:wt("M134 90V10M76 56H192M112 36Q142 12 162 46T116 72Z")+Tt("M90 30Q146 4 188 42L177 41M188 42L187 31"),suspend:wt("M40 8H236M88 8V42M186 8V42")+wt("M50 66a38 20 0 1 0 76 0a38 20 0 1 0-76 0M150 66a36 20 0 1 0 72 0a36 20 0 1 0-72 0")+Tt("M128 66H148"),about:wt("M42 84H226M134 84V36")+fa(70,22,9)+Tt("M134 36L200 84")},sg=n=>[...n.querySelectorAll("label")].filter(e=>!e.closest("[hidden]")).map(e=>e.firstChild?.textContent.trim()||"").filter(Boolean),$d=(n,e)=>{let t=sg(e);return n.filter(([i,,r])=>r||t.some(s=>s.startsWith(i))).map(i=>i.slice(0,2))},Zd={title:"Sol y ubicaci\xF3n",art:dn.place,lead:"Un reloj de sol solo acierta en el lugar para el que se calcul\xF3. Dile d\xF3nde lo vas a usar.",rows:[["Localidad","Escribe tu ciudad o toca el mapa. Rellena las coordenadas por ti."],["Latitud","Decide la inclinaci\xF3n del reloj. Es el dato que m\xE1s conviene acertar."],["Longitud","Cada grado son cuatro minutos de diferencia con el reloj de pulsera. Al oeste es negativa."],["Altitud","Queda anotada en el proyecto."],["Zona horaria","Convierte la hora solar en la oficial, con el cambio de verano incluido. Rev\xEDsala si vives cerca de una frontera."],["UTC","Diferencia con la hora universal. En la Espa\xF1a peninsular es +1 en invierno y +2 en verano."]]},ag=[[/^Secuenciador/,{art:dn.sequence,lead:"Aqu\xED decides qu\xE9 dibuja la luz y a qu\xE9 hora. Cada fotograma es un estado del reloj: el Sol va pasando de uno a otro sin motores.",rows:[["Distribuci\xF3n","Secuencia reparte los fotogramas a intervalos iguales. Puntual da a cada uno su propia fecha y hora."],["Contenido","Reloj escribe las horas. Personalizado te deja dibujar, escribir o importar."],["Fecha de dise\xF1o","El d\xEDa en que la lectura ser\xE1 m\xE1s n\xEDtida."],["Preconfiguraci\xF3n","Recorridos ya preparados: ma\xF1ana, centro del d\xEDa, tarde o el d\xEDa completo."],["Hora central","El momento que queda en el medio de la secuencia."],["Intervalo","Tiempo entre dos fotogramas. Si se mezclan dos cifras, aum\xE9ntalo."],["Estados","Cu\xE1ntos fotogramas caben. M\xE1s estados alargan el recorrido y estrechan los tabiques."],["Tipograf\xEDa","Forma de las cifras. Las sencillas se leen mejor de lejos."],["Texto o versos","Una l\xEDnea por fotograma."],["Im\xE1genes","Las convierte en puntos blancos y negros. Funcionan mejor las muy contrastadas."],["Biblioteca","Ejemplos listos para partir de algo."],["Aplicar","Hasta que no lo pulsas, la pieza no cambia.",!0]]}],[/^Biblioteca/,{art:dn.library,lead:"Guarda tus secuencias para reutilizarlas. Contienen los dibujos y sus horas, no las medidas del reloj.",rows:[["Guardar","La deja en este navegador.",!0],["Exportar JSON","La descarga para compartirla o llevarla a otro ordenador.",!0]]}],[/^Comparar/,{art:dn.compare,lead:"Pon frente a frente lo que quer\xEDas dibujar y lo que la luz dibuja de verdad.",rows:[["Mapa anual","Muestra en qu\xE9 d\xEDas y horas se lee bien. Las zonas flojas suelen ser los extremos del d\xEDa.",!0],["Capturar dise\xF1o","Guarda una foto del estado actual para compararla despu\xE9s de un cambio.",!0]]}],[/^Receptor/,{art:dn.receiver,lead:"Es la pantalla donde se posa la luz. Su forma y su distancia deciden el tama\xF1o de las cifras y su nitidez.",rows:[["Geometr\xEDa","La conc\xE9ntrica envuelve al gnomon y la lectura se mantiene a la misma distancia todo el d\xEDa. Tambi\xE9n puedes proyectar sobre una pared, una esfera o la mesa."],["Tama\xF1o de la pantalla","Di\xE1metro respecto al gnomon. M\xE1s grande luce m\xE1s y difumina un poco los bordes, porque el Sol no es un punto."],["Radio o distancia","Separaci\xF3n hasta el centro del gnomon."],["Apertura","Cu\xE1nto rodea al gnomon. Las primeras y las \xFAltimas horas necesitan un arco amplio."],["Espesor","Grosor de la pared. No afecta a la lectura, s\xED a la rigidez y al peso."],["Giro","Gira la pantalla alrededor del eje."],["X norte","Mueve la pantalla respecto al gnomon. Con todo a cero queda centrada."],["Material","El blanco refleja m\xE1s luz y se lee mejor de d\xEDa. El negro da m\xE1s contraste en interiores."],["Acabado","El mate evita reflejos. El transl\xFAcido solo cambia el aspecto en el visor."],["Sujeci\xF3n del receptor","Las pantallas conc\xE9ntricas van unidas al gnomon con dos abrazaderas. Las paredes llevan dos pies atornillados."],["Optimizar receptor","Prueba varias formas y elige la que recoge m\xE1s luz.",!0]]}],[/^Inscripciones/,{art:dn.engrave,lead:"L\xEDneas, textos y marcas que se graban en la pantalla. Aqu\xED el reloj se vuelve tuyo.",rows:[["Escala de referencia","A\xF1ade una regla en el borde."],["Trayectorias","Dibuja por d\xF3nde pasa la luz en cada estaci\xF3n o cada mes."],["Intervalo","Separaci\xF3n entre las horas dibujadas."],["Cuadr\xEDcula","Una trama de apoyo para medir."],["Filete","Marco del borde."],["Firma y serie","Tu nombre, una fecha o una dedicatoria."],["Coordenadas","Escribe la latitud y la longitud."],["Trazo","Grosor de las l\xEDneas. Comprueba el m\xEDnimo de tu l\xE1ser o tu fresa."],["Texto","Altura de las letras."],["Franja libre","Zona sin grabar para que nada tape las cifras."],["X \xB7 mm","Posici\xF3n de la firma."],["Tinta","Color en el visor."],["Importar l\xEDneas","Trae tu propio dibujo en SVG."],["Aplicar en 3D","Lleva los cambios a la pantalla. Rep\xEDtelo si mueves el montaje.",!0]]}],[/^Mecánica/,{art:dn.mechanics,lead:"Todo lo que convierte el dibujo en un objeto: base, ejes, tornillos y el margen para que encajen.",rows:[["Proceso","Con qu\xE9 vas a fabricar la matriz. Rellena los dos l\xEDmites siguientes."],["Pared m\xEDnima","Lo m\xE1s fino que resiste tu material. Por debajo, el taller te avisa."],["Detalle m\xEDnimo","La ranura m\xE1s estrecha que tu m\xE1quina deja limpia."],["Colecci\xF3n","Cinco presentaciones de la misma mec\xE1nica."],["Juego radial","Holgura entre piezas que encajan. Si entran forzadas, aum\xE9ntala."],["Pedestal","Altura de la columna."],["Graduaci\xF3n","Separaci\xF3n entre las marcas del limbo."],["Calcular despiece","Crea las piezas, comprueba que no chocan y estima si el conjunto se mantiene en pie.",!0],["Probeta","Un trozo peque\xF1o de la zona m\xE1s densa. Impr\xEDmelo antes que la pieza entera.",!0]]}],[/Revisar/,{art:dn.warning,lead:"Avisa de lo que tu m\xE1quina podr\xEDa no resolver, como paredes o ranuras demasiado finas. No cambia nada por su cuenta.",rows:[["Si aparece un aviso","Aumenta el di\xE1metro, quita filas o reduce estados. Despu\xE9s comprueba que las cifras se siguen leyendo.",!0]]}],[/^Secuencia$|dibujo/i,{art:dn.sequence,lead:"Edita el fotograma elegido punto a punto. Un punto encendido abre un canal para la luz.",rows:[["Tocar un punto","Lo enciende o lo apaga.",!0],["Aplicar","Vuelve a perforar la matriz con tu dibujo.",!0]]}],[/^Sol y ubicación|^Lugar/,Zd],[/^Inspección/,{art:dn.channel,lead:"Mira dentro de un solo canal y sigue el rayo desde que entra hasta que sale.",rows:[["Columna","Posici\xF3n a lo largo del reloj."],["Fila","Posici\xF3n a lo alto de la cifra."],["Cegar p\xEDxel","Tapa ese canal en la simulaci\xF3n. As\xED ves qu\xE9 punto de la imagen depend\xEDa de \xE9l.",!0]]}],[/^Diagnóstico/,{art:dn.diagnosis,lead:"Recorre todas las horas del programa y te dice cu\xE1les se leen bien y cu\xE1les no.",rows:[["Se\xF1al","Luz que llega a los puntos encendidos. Cuanta m\xE1s, mejor.",!0],["Rojo","Luz que se cuela donde no debe. Se corrige con tabiques m\xE1s gruesos o menos estados.",!0],["Naranja","Un punto que deber\xEDa brillar y se queda corto. Prueba con una ranura m\xE1s ancha.",!0]]}]],og={art:dn.matrix,lead:"El cuerpo del reloj es un cilindro atravesado por canales. Cada punto de la cifra necesita el suyo, as\xED que aqu\xED se reparte el espacio.",rows:[["Di\xE1metro","Un cuerpo mayor deja paredes m\xE1s gruesas y cabe m\xE1s detalle."],["Ranura","Ancho de cada canal. M\xE1s ancho da m\xE1s luz, pero puede mezclar dos horas."],["Tabique m\xEDnimo","Grosor de la pared entre canales. Con 0 se usa el reparto original."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto. M\xE1s filas dejan menos sitio a cada una."],["Paso axial","Qu\xE9 parte de cada paso queda abierta a lo largo del eje."],["Longitud","Largo de la zona con cifras."],["Candados","Fijan una medida para que Optimizar no la cambie.",!0]]},lg={art:dn.planar,lead:"Dos l\xE1minas perforadas hacen el trabajo. La luz pasa solo cuando un agujero de la primera queda alineado con otro de la segunda.",rows:[["Forma de las l\xE1minas","Planas, o curvas como dos trozos de tubo, uno dentro del otro. En las curvas la parte abombada mira al Sol."],["Arco","Cu\xE1nto se curvan. Autom\xE1tico usa el arco m\xE1s cerrado que conserva todas las horas."],["Abertura","Tama\xF1o de cada ventana. M\xE1s grande da m\xE1s luz y tambi\xE9n m\xE1s fugas."],["Separaci\xF3n","Distancia entre l\xE1minas. Al separarlas, las horas se distinguen mejor."],["Espesor","Grosor de cada l\xE1mina. Si es alto, tapa los rayos inclinados."],["Tabique m\xEDnimo","Material que queda entre dos ventanas."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto."]]},cg={art:dn.axis,lead:"Mueve el reloj como lo har\xEDas con las manos. El eje apunta al polo y el resto se ajusta a la fecha.",rows:[["Inclinaci\xF3n estacional","Inclina el gnomon para seguir la altura del Sol en cada \xE9poca."],["Giro polar","Gira el gnomon sobre su eje. Un grado son cuatro minutos."],["Elevaci\xF3n","Sube el conjunto sobre la mesa."],["Autom\xE1tico","Busca la posici\xF3n correcta para la fecha elegida.",!0]]},ug=[[/^Sol y aro/,{art:dn.heart,lead:"El adorno que rodea al orificio. Es la parte m\xE1s personal del anillo y no cambia la lectura.",rows:[["Motivo","Elige un sol o trae tu propio dibujo."],["Rayos","Cu\xE1ntas puntas lleva."],["Trazo","Grosor de las l\xEDneas."],["\xD8 aro","Tama\xF1o del c\xEDrculo que rodea al orificio."],["Radio final","Hasta d\xF3nde llegan los rayos."],["Lado","Tama\xF1o de tu dibujo."],["Orientaci\xF3n","Gira el adorno."]]}],[/^Medidas/,{art:dn.ring,lead:"Aqu\xED decides el tama\xF1o del anillo y sus metales. Un anillo m\xE1s grande separa las horas y se lee mejor.",rows:[["\xD8 exterior","Di\xE1metro del anillo. Si lo vas a llevar puesto, empieza por aqu\xED."],["Ancho","Deja sitio a los meses y al grabado."],["Pared total","M\xE1s gruesa resiste mejor y pesa m\xE1s."],["Colgante","La forma del asa por la que pasa el cord\xF3n."],["Cuerpo","Metal de la pieza principal."],["Collar","Metal de la banda que gira. En otro tono se distingue mejor."]]}],[/^Óptica/,{art:dn.aperture,lead:"Un orificio diminuto deja pasar un hilo de luz, y ese punto se\xF1ala la hora en el interior.",rows:[["Juego radial","Holgura del collar giratorio. Con poca se atasca y con mucha baila."],["\xC1ngulo base","Altura del orificio respecto al colgante. Depende de tu latitud."],["Abertura","Tama\xF1o del orificio. M\xE1s grande se encuentra antes, m\xE1s peque\xF1o lee m\xE1s fino."],["Perforaci\xF3n","Forma del orificio, y por tanto del punto de luz."],["Diafragma","El c\xF3nico tapa menos los rayos inclinados."],["Espesor \xF3ptico","Grosor del metal junto al orificio. Cuanto m\xE1s fino, m\xE1s horas entra el Sol."]]}],[/^Lugar|^Sol y ubicación/,Zd]];function Xl(n,e,t){return e==="ring"?ug.find(([i])=>i.test(n))?.[1]:/^Posición/.test(n)?cg:/^Instrumento/.test(n)?t?lg:og:ag.find(([i])=>i.test(n))?.[1]}var _b={title:"Simulaci\xF3n solar",art:dn.hours,lead:"Elige un d\xEDa y una hora, y el Sol se coloca en su sitio.",rows:[["Hora civil","La de tu reloj de pulsera en el lugar elegido.",!0],["Hora solar","La que marca la sombra. Se diferencian por la longitud, el horario de verano y la ecuaci\xF3n del tiempo.",!0],["Simular","Pone el Sol en marcha. Elige la velocidad junto al bot\xF3n y p\xE1ralo cuando quieras mirar con calma.",!0]]},bb={title:"Equilibrio",art:dn.balance,lead:"Libra no se\xF1ala la hora con una sombra. La encuentra cuando las dos ventanas brillan igual.",rows:[["Qu\xE9 hacer","Gira el cabezal hasta centrar la l\xEDnea de luz entre las marcas. Despu\xE9s iguala A y B.",!0],["El porcentaje","Diferencia de brillo entre las dos ventanas. Cero es el equilibrio.",!0],["Cuidado","Las ventanas tambi\xE9n se igualan en posiciones falsas. Solo vale la que tiene la rendija centrada.",!0]]},Mb={title:"\xD3ptica y fabricaci\xF3n",art:dn.grating,lead:"Dos tramas de l\xEDneas muy finas convierten un giro min\xFAsculo en un cambio de brillo que se ve a simple vista.",rows:[["Separaci\xF3n","Distancia entre las tramas. Al aumentarla, el ajuste es m\xE1s sensible."],["Paso","Distancia entre l\xEDneas. M\xE1s fino es m\xE1s sensible y m\xE1s dif\xEDcil de imprimir."],["Imprimir","Usa pel\xEDcula de alta opacidad al 100 %. Si la impresora ajusta el tama\xF1o, el reloj deja de funcionar.",!0]]};var dg={planar:"Dos l\xE1minas, planas o curvas, con diagn\xF3stico de fugas y corte SVG.",custom:"Editor libre de fotogramas.",magic:"Paneles ajustables, ayuda ilustrada, gu\xEDas imprimibles y control de versiones.",digital:"Reloj editable y tipograf\xEDa global. Programas AM, central, PM, doble y Full Day.",video:"Secuencias de v\xEDdeo, GIF e im\xE1genes con previsualizaci\xF3n independiente.",picture:"Importaci\xF3n de im\xE1genes, edici\xF3n por p\xEDxeles y exposici\xF3n puntual.",poem:"Un verso por estado, con texto y motivos combinables.",calendar:"Fechas y horas solares independientes con control de coincidencias.",ring:"Desplazamiento, panel ajustable, ayuda contextual y cuaderno PDF.",engine:"Conductos con dos pendientes y trazado entre columnas para fechas diferentes."},Be=n=>document.getElementById(n),hg={digital:"SunClock",custom:"Personalizado",magic:"SunMagic",engine:"SunEngine",ring:"SunRing"},Jd=n=>hg[n]||"Sun"+n[0].toUpperCase()+n.slice(1),fg=`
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
`;function pg(n,e,t){n.classList.add("adjust");function i(r){let s=document.createElement("div"),a=r?"side":"height",o="solar.layout."+a;s.className=r?"splitter":"sizer",s.role="separator",s.tabIndex=0,s.setAttribute("aria-label",r?"Ancho de par\xE1metros":"Altura del visor"),s.setAttribute("aria-orientation",r?"vertical":"horizontal"),r?(n.querySelector("aside").before(s),s.innerHTML='<button title="Mostrar u ocultar controles">\u203A</button>',s.firstChild.onclick=()=>{s.firstChild.textContent=n.classList.toggle("fold")?"\u2039":"\u203A"}):(e.after(s),s.textContent="\u2501\u2501");let c=()=>r?n.querySelector("aside").offsetWidth:t.offsetHeight;function l(d,h=!0){let p=Math.round(Math.max(r?310:240,Math.min(d,r?Math.max(310,n.clientWidth-390):innerHeight*1.6)));r?n.style.setProperty("--side",p+"px"):t.style.setProperty("height",p+"px","important"),s.setAttribute("aria-valuenow",p),h&&localStorage.setItem(o,p)}let u=()=>{+localStorage.getItem(o)&&l(+localStorage.getItem(o),!1)};u(),window.addEventListener("resize",u),s.onpointerdown=d=>{if(d.target!==s)return;d.preventDefault(),s.setPointerCapture(d.pointerId);let h=c(),p=r?d.clientX:d.clientY;s.onpointermove=v=>l(h+(r?p-v.clientX:v.clientY-p)),s.onlostpointercapture=()=>s.onpointermove=null},s.onkeydown=d=>{d.key.startsWith("Arrow")&&(d.preventDefault(),l(c()+(/Left|Down/.test(d.key)?16:-16)))},s.ondblclick=()=>{localStorage.removeItem(o),r?n.style.removeProperty("--side"):t.style.removeProperty("height")}}i(!0),i(!1)}function jl(n,e,t,i){let r=n==="ring",s=Be(r?"stage":"viewport"),a=Be(r?"canvas":"scene");document.head.append(Object.assign(document.createElement("style"),{textContent:fg})),pg(document.querySelector(r?".workspace":"main"),s,r?s:a),Be("minus").insertAdjacentHTML("afterend",'<button id="pan" title="Desplazar vista" aria-label="Desplazar vista" aria-pressed="false"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 12V5a1.6 1.6 0 0 1 3.2 0v5M10.7 5V3.5a1.6 1.6 0 0 1 3.2 0V10M13.9 5a1.6 1.6 0 0 1 3.2 0v6M17.1 8a1.6 1.6 0 0 1 3.2 0v6.2c0 5-2.6 7.8-7.1 7.8-3.1 0-5.3-1.6-7-4l-3.3-5.1c-1.1-1.9 1.1-3.5 2.6-1.9l2 2.2V12"/></svg></button>');function o(){Be("follow")?.getAttribute("aria-pressed")==="true"&&Be("follow").click()}Be("pan").onclick=()=>{let L=Be("pan").getAttribute("aria-pressed")!=="true";Be("pan").setAttribute("aria-pressed",L),a.style.cursor=L?"move":"grab",Be("pan").title=L?"Volver a girar":"Desplazar vista",L&&(o(),r&&Be("turn")?.getAttribute("aria-pressed")==="true"&&Be("turn").click())},a.addEventListener("panning",o),document.body.insertAdjacentHTML("beforeend",'<dialog id="infobox"></dialog><div id="working" role="status" hidden><span></span><progress></progress><button>Cancelar</button></div>');let c=Be("infobox"),l=Be("working");l.querySelector("button").onclick=t;function u(L,F){c.innerHTML='<button style="float:right" aria-label="Cerrar">\xD7</button><h2></h2>'+F,c.querySelector("h2").textContent=L,c.querySelector("button").onclick=()=>c.close(),c.showModal()}let d=r?"guia.html":new URL("guia.html?instrument="+n,e).href,h=L=>L.textContent.trim().replace(/^⚠\s*/,""),p=L=>L.parentNode.parentNode.closest("details");function v(){for(let L of document.querySelectorAll("aside summary,#orn summary,#axes summary")){if(L.querySelector(".infoBtn")||p(L))continue;let F=L.textContent.trim();L.append(SunIdentity.infoButton(F,()=>{let j=L.textContent.trim(),Z=document.body.dataset.family==="planar",xe=Xl(j,n,Z),de=[...L.parentNode.querySelectorAll("details:not([hidden])>summary")].filter(ve=>ve!==L&&!ve.parentNode.parentNode.closest("[hidden]")).map(ve=>({title:h(ve),...Xl(ve.textContent.trim(),n,Z)})).filter(ve=>ve.lead);xe&&SunIdentity.help({title:h(L),...xe,rows:$d(xe.rows,L.parentNode),more:de,link:["Manual de "+(Z?"SunPlanar":Jd(n)),d]})}))}}v(),new MutationObserver(v).observe(document.querySelector("aside"),{subtree:!0,childList:!0}),document.addEventListener("change",L=>L.target.classList.add("modified"));let x=document.createElement("div");x.id="history",(r?document.querySelector(".left"):Be("render").parentElement).append(x);function g(L){x.replaceChildren();for(let F of["magic",...L?["planar"]:[],n,...r?[]:["engine"]]){let j=document.createElement("button"),Z="read."+F,xe=Jd(F)+" "+Ni[F];j.textContent=xe+(localStorage.getItem(Z)===Ni[F]?"":" \u2022"),j.onclick=()=>{localStorage.setItem(Z,Ni[F]),j.textContent=xe,u(xe,"<p>"+(Ni[F]==="0.6.0"?"Cartucho semicil\xEDndrico, pedestal lastrado, p\xEDxeles de 3 \xD7 5 y probeta de fabricaci\xF3n. ":"")+dg[F]+"</p><a href='"+new URL("changelog.html#"+F,e)+"'>Historial completo</a>")},x.append(j)}}g(!1),fetch(new URL("version.json",e),{cache:"no-store"}).then(L=>L.json()).then(L=>{if(L[n]!==Ni[n]){let F=document.createElement("button");F.textContent="Actualizar a "+L[n],F.onclick=()=>location.reload(),x.append(F)}}).catch(()=>{});let f=document.createElement("a");if(f.textContent="Cuaderno de uso \xB7 PDF",f.href=d+"#pdf",r?Be("outputs").before(f):Be("files").append(f),r)return;let M=L=>Be(L).closest("label");for(let L of["finish","lockD","lockW","tracking","trim","offset","lift"])M(L).hidden=!0;Be("dial").hidden=!0;let w=document.createElement("div");w.className="pair",Be("matrix").querySelector("summary").after(w),w.append(...["diam","width","webMin","resolution","mx","my","ratio"].map(M)),w.insertAdjacentHTML("beforeend",'<label>Longitud \xB7 mm<input type="number" step="any" id="lengthMm" min="1"></label>');let E=!1,D=!1,C=1;function R(L,F){let j=document.createElement("button");j.className="lock",j.type="button";function Z(){let xe=F?Be(F).value==="yes":L==="lengthMm"?E:D;j.title=(xe?"Desbloquear ":"Bloquear ")+(L==="mx"?"proporciones":M(L).firstChild.textContent),j.setAttribute("aria-label",j.title),j.setAttribute("aria-pressed",xe);let de=L==="mx"?"M9 10L6 13a4 4 0 006 6l3-3M15 14l3-3a4 4 0 00-6-6l-3 3"+(xe?"M8 16l8-8":"M4 4l3 3M17 17l3 3"):xe?"M5 10H19V21H5ZM8 10V7a4 4 0 018 0v3M12 14v3":"M3 10H17V21H3ZM12 10V6a4 4 0 018 0v1M10 14v3";j.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"><path d="'+de+'"/></svg>'}return j.onclick=xe=>{xe.preventDefault(),F?Be(F).value=Be(F).value==="yes"?"no":"yes":L==="lengthMm"?E=!E:(D=!D,C=+Be("mx").value/+Be("my").value),Z(),F&&Be(F).dispatchEvent(new Event("change",{bubbles:!0}))},Be(L).before(j),Z(),Z}let U=[R("diam","lockD"),R("width","lockW"),R("lengthMm"),R("mx")];for(let L of["mx","my"])Be(L).addEventListener("change",()=>{D&&(L==="mx"?Be("my").value=Math.round(Be("mx").value/C):Be("mx").value=Math.round(Be("my").value*C))},!0);Be("lengthMm").onchange=()=>{E=!0,U[2]()},Be("ratio").step="any",Be("trim").disabled=!1;let k=Be("align").parentElement;Be("matrix").append(k);for(let[L,F]of[["align","\u2600"],["auto","\u2194"],["fit","\u2699"]]){let j=Be(L);j.hidden=!1,j.title=j.textContent,j.setAttribute("aria-label",j.title),j.textContent=F}s.insertAdjacentHTML("beforeend",'<details id="axes"><summary>Posici\xF3n del instrumento</summary><button id="axisReset">Restaurar posici\xF3n</button><svg viewBox="0 0 170 49" stroke="currentColor" fill="none"><path d="M25 42A60 60 0 01145 42M85 42V1M55 8l4 8M115 8l-4 8"/><path id="needle" d="M85 42V3" stroke-width="3"/></svg><button id="tiltAuto">Autom\xE1tico</button><small id="dims"></small></details>');let b=document.createElement("div");b.className="axisActions",Be("axes").querySelector("summary").after(b),b.append(Be("axisReset"),Be("tiltAuto"));function S(){Be("needle").setAttribute("transform","rotate("+Be("trim").value+" 85 42)"),Be("tiltAuto").setAttribute("aria-pressed",Be("tracking").value==="auto");for(let L of["trim","offset","lift"]){let F=Be(L).value;Be(L+"Range").value=F,Be(L+"Num").textContent=F+(L==="lift"?" mm":"\xB0")+(L==="offset"?" \xB7 "+(+F*4).toFixed(1)+" min":"")}}for(let[L,F]of[["trim","Inclinaci\xF3n estacional"],["offset","Giro polar"],["lift","Elevaci\xF3n"]]){let j=Be(L);Be("axes").insertAdjacentHTML("beforeend","<label>"+F+' <b id="'+L+'Num"></b><input type="range" min="'+j.min+'" max="'+j.max+'" step="'+(L==="lift"?1:.1)+'" id="'+L+'Range"></label>');let Z=Be(L+"Range");Z.oninput=()=>{j.value=Z.value,L==="trim"&&(Be("tracking").value="manual"),S(),i()},Z.onchange=()=>j.dispatchEvent(new Event("change",{bubbles:!0}))}Be("axes").querySelector("svg").setAttribute("viewBox","0 -24 170 78");let V=document.createElement("div");V.className="axisGrid",V.append(...Be("axes").querySelectorAll("label")),Be("axes").append(V),s.after(Be("axes")),Be("axisReset").onclick=()=>{for(let L of["trim","offset","lift"])Be(L).value=Be(L).defaultValue;Be("tracking").value="auto",S(),Be("reset").click(),Be("align").click()},Be("tiltAuto").title="Ajustar la inclinaci\xF3n a la fecha",Be("tiltAuto").onclick=()=>Be("align").click(),document.querySelector("aside").prepend(Be("matrix"),Be("sequence"));let z=[Be("matrix"),Be("panel"),document.querySelector("#matrix")];z[2]=[...document.querySelectorAll("aside details")].find(L=>/Mecánica/.test(L.querySelector("summary")?.textContent))||z[0],z.forEach((L,F)=>{for(let j of["pointerenter","pointerleave"])L.addEventListener(j,()=>a.dispatchEvent(new CustomEvent("part",{detail:j==="pointerenter"?F:-1})))}),a.addEventListener("pick",L=>{let F=z[L.detail];F.open=!0,F.scrollIntoView({block:"nearest"}),F.classList.add("lit"),setTimeout(()=>F.classList.remove("lit"),1300)});let H;return{profile(L,F){n=L,d=new URL("guia.html?instrument="+n+(F?"&family=planar":""),e).href,f.href=d+"#pdf",g(F),D=E=!1;for(let j of["diam","ratio","lengthMm"])M(j).hidden=F;M("width").querySelector("button").hidden=F;for(let j of["coupon","fit","auto","reviewLimits"])Be(j).hidden=F;Be("plates").hidden=!F},dimensions(L){if(E){let F=+Be("diam").value,j=(Be("lengthMm").value-.22*F)*100*L.length/(L[0].length*F*.68*.96);if(j<45||j>140)throw Error("Longitud fija incompatible con el paso axial (45\u2013140 %).");Be("ratio").value=j}},sync(L){U.forEach(F=>F()),S(),Be("resolution").value==="native"&&(Be("mx").value=L.cols,Be("my").value=L.rows),Be("lengthMm").value=L.length.toFixed(5),Be("dims").textContent=(L.planar?L.height.toFixed(1):" \xD8 "+L.radius*2)+" \xD7 "+L.length.toFixed(1)+" mm",Be("dimensions").textContent+=" \xB7 Paso "+L.axial.toFixed(3)+" mm \xB7 Tabique transversal "+(L.pitch-L.width).toFixed(3)+" mm"},busy(L,F=!0){l.querySelector("button").hidden=!F,clearInterval(H);let j=performance.now();l.hidden=!1;function Z(){l.firstChild.textContent=L+" \xB7 "+((performance.now()-j)/1e3).toFixed(1)+" s"}Z(),H=setInterval(Z,200)},idle(){clearInterval(H),l.hidden=!0}}}if(Be("stage")&&Be("canvas")){let n=document.createElement("script");n.src="/sunmagic/lessons.js?v=0142",document.head.append(n);let e=Be("tools");if(e&&!e.querySelector('a[href="/sunmagic/dial/"]')){let t=document.createElement("a");t.href="/sunmagic/dial/",t.target="_top",t.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M5 8h6v8H5zM13 8h6v8h-6zM12 2v3m0 14v3"/></svg><span>SunDial</span>',e.append(t);let i=document.createElement("style");i.textContent="nav#tools{grid-template-columns:repeat(5,minmax(0,1fr))}@media(max-width:600px){nav#tools a{font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}",document.head.append(i)}jl("ring",new URL("/sunmagic/",location.href))}var mg=Math.PI/180,{sin:pa,cos:ma,tan:Tb,atan2:Cb,asin:Rb,max:Pb,min:Ib,abs:Lb}=Math;function Kt(n){let e=Date.parse(n+"T12:00Z"),t=new Date(e).getUTCFullYear(),i=Date.UTC(t,0,1,12),r=2*Math.PI*(e-i)/(Date.UTC(t+1,0,1,12)-i);return(.006918-.399912*ma(r)+.070257*pa(r)-.006758*ma(2*r)+907e-6*pa(2*r)-.002697*ma(3*r)+.00148*pa(3*r))/mg}function ga(n,e,t,i){let r=Number(n.slice(0,4)),s=Date.UTC(r,0,1),a=Date.parse(n+"T00:00Z"),o=2*Math.PI*(a-s)/(Date.UTC(r+1,0,1)-s),c=229.18*(75e-6+.001868*ma(o)-.032077*pa(o)-.014615*ma(2*o)-.040849*pa(2*o)),l=new Date(a+Math.round(e-4*t-c)*6e4);return new Intl.DateTimeFormat("es-ES",{timeZone:i,day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(l)}var pr=Math.PI/180,{sin:va,cos:xa,tan:gg,sqrt:Kd,abs:Yl,min:ya,max:Gr}=Math;function Qa(n,e,t){let i=t*pr,r=xa(i),s=va(i),a=(e+1)%3,o=(e+2)%3,c=[...n];return c[a]=r*n[a]-s*n[o],c[o]=s*n[a]+r*n[o],c}function Wr(n,e,t,i,r,s=!1,a=0){let o=(t-720)/4,c=e*pr,l=Qa(Qa([va(c),xa(c),0],0,-o),2,n),u=[[1,s?90:0],[2,-r],[0,-(i-720)/4+a],[2,n]],d=p=>u.reduce((v,[x,g])=>Qa(v,x,g),p),h=p=>u.reduceRight((v,[x,g])=>Qa(v,x,-g),p);return{world:l,forward:d,inverse:h,local:h(l),alt:Math.asin(ya(1,Gr(-1,l[1])))/pr}}function $l(n,e,t,i,r=!1,s=-1){let a=n[0].length,o=n[0][0].length;if(!(e>0&&t>0&&i>0)||n.some(v=>v.length!==a||v.some(x=>x.length!==o)))throw Error("Matriz o cotas inv\xE1lidas");let c=e*1.36/a,l=c*.96,u=l*.85,d=o*l+e*.44,h=Array.from({length:o},(v,x)=>({x:(x-(o-1)/2)*l,cuts:[]})),p=[];for(let v=0;v<a;v++)for(let x=0;x<o;x++){let g=h[x],f=(v-(a-1)/2)*c,M=v*o+x;p.push({id:M,x:g.x,z:f,col:x}),M!==s&&n.forEach((w,E)=>{w[v][x]&&g.cuts.push({z:f,slope:gg((E-(n.length-1)/2)*(r?23.44:-i/4)*pr),id:M,k:E})})}return{rows:a,cols:o,columns:h,cells:p,radius:e,width:t,slot:u,length:d,pitch:c,axial:l,frames:n,block:s}}function Zl(n,e,t,i=0,r=0){if(t[1]<=0)return{open:!1,end:0};let s=t[0]/t[1],a=t[2]/t[1],o=e.z+r,c=(Kd((1+a*a)*n.radius*n.radius-o*o)-a*o)/(1+a*a);if(n.directions)return vg(n,e.x+i,o,s,a,c);let l=Yl(s)<1e-10?1/0:(n.slot/2-Math.sign(s)*i)/Yl(s),u=0,d=[];for(let p of n.columns[e.col].cuts){let v=a-p.slope,x=p.z-o-n.width/2,g=x+n.width;if(Yl(v)<1e-10){x<=0&&g>=0&&d.push([0,c]);continue}let f=ya(x/v,g/v),M=Gr(x/v,g/v);M>=0&&f<=c&&d.push([f,M])}d.sort((p,v)=>p[0]-v[0]);for(let[p,v]of d)if(p>u+1e-8||(u=Gr(u,v),u>=c))break;let h=ya(c,l,u);return{open:h>=c-1e-8,end:h}}function vg(n,e,t,i,r,s){let a=[];for(let c of n.columns)for(let l of c.cuts){let u=0,d=s,h=i-l.axialSlope,p=r-l.slope,v=c.x-e,x=l.z-t;if(Math.abs(h)<1e-10){if(Math.abs(v)>n.slot/2)continue}else{let g=v/h,f=n.slot/2/Math.abs(h);if(u=Gr(u,g-f),d=ya(d,g+f),u>d)continue}if(Math.abs(p)<1e-10){if(Math.abs(x)>n.width/2)continue}else{let g=x/p,f=n.width/2/Math.abs(p);if(u=Gr(u,g-f),d=ya(d,g+f),u>d)continue}if(u===0&&d>=s)return{open:!0,end:s};a.push([u,d])}a.sort((c,l)=>c[0]-l[0]);let o=0;for(let[c,l]of a){if(c>o+1e-8)break;o=Gr(o,l)}return{open:o>=s-1e-8,end:o}}function Qd(n,e){if(e.length!==n.frames.length)throw Error("Faltan direcciones solares");for(let[t,i,r]of e)if(!(i>.015&&Number.isFinite(t/i)&&Number.isFinite(r/i)))throw Error("Incidencia rasante o posterior. Ajusta la orientaci\xF3n o la hora.");for(let t of n.columns)for(let i of t.cuts){let[r,s,a]=e[i.k];i.slope=a/s,i.axialSlope=r/s}return n.directions=e,n}function qr(n,e=7){let[t,i,r]=n,s=Math.hypot(i,r)||1,a=[0,r/s,-i/s],o=[-s,t*i/s,t*r/s];return Array.from({length:e},(c,l)=>{let u=2.39996323*l,d=Math.tan(.266*pr)*Kd(l/e);return n.map((h,p)=>h+d*(a[p]*xa(u)+o[p]*va(u)))})}function eh(n,e,t,i=!0){let r=qr(e.local,i?7:1),s=i?[[0,0],[.32,.32],[-.32,.32],[.32,-.32],[-.32,-.32]]:[[0,0]],a=0,o=0,c=0,l=0,u=0,d=n.frames[t]?.flat()??[];return{flux:n.cells.map(p=>{let v=0;if(e.alt>0)for(let g of r)for(let[f,M]of s)Zl(n,p,g,f*n.slot,M*n.width).open&&v++;let x=v/(r.length*s.length);return d[p.id]?(a++,o+=x,x<.25&&l++):(c=Gr(c,x),x>=.25&&u++),x}),signal:o/(a||1),leak:c,ghosts:u,lost:l}}function th(n,e){let t=n*pr,i=e*pr,r=va(t)*va(i),s=xa(t)*xa(i);if(r+s<=1e-12)return{start:0,end:1439,kind:"night"};if(r-s>=-1e-12)return{start:0,end:1439,kind:"day"};let a=Math.acos(-r/s)/pr*4;return{start:Math.max(0,Math.round(720-a)),end:Math.min(1439,Math.round(720+a)),kind:"normal"}}function mr(n,e,t){return n.alt<=0?"night":e.ghosts?"ghost":!t||!e.signal&&!e.leak?"blank":e.lost||e.signal<.6||e.signal-e.leak<.45?"weak":"clear"}function Xr(n,e){let t=Math.PI/180,i=Math.atan(Math.tan(n*t)/Math.cos(e*t/4))/t;return Math.min(30,Math.max(-30,(n+i)*.5))}function Jl(n,e,t){let i=(n.frames.length-1)/2,r=Xr(e,i*t),s=n.frames.map((a,o)=>{let[c,l,u]=Wr(0,e,720+(o-i)*t,720,r).local;return u/l});for(let a of n.columns)for(let o of a.cuts)o.slope=s[o.k];return n}var xg={ES:"Europe/Madrid",GB:"Europe/London",DE:"Europe/Berlin",FR:"Europe/Paris",IT:"Europe/Rome",JP:"Asia/Tokyo",CN:"Asia/Shanghai",AR:"America/Argentina/Buenos_Aires",EC:"America/Guayaquil",PT:"Europe/Lisbon",IN:"Asia/Kolkata",NL:"Europe/Amsterdam"};function yg(n,e,t){return e==="ES"&&t<-13?"Atlantic/Canary":{"New York":"America/New_York",Sydney:"Australia/Sydney",S\u00EDdney:"Australia/Sydney","Ciudad de M\xE9xico":"America/Mexico_City","Los Angeles":"America/Los_Angeles"}[n]||xg[e]||""}var nh=[["Zaragoza","ES",41.65,-.89],["Madrid","ES",40.42,-3.7],["Quito","EC",-.18,-78.47],["Buenos Aires","AR",-34.6,-58.38],["S\xEDdney","AU",-33.87,151.21]],ih=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");function rh({root:n,lat:e,lon:t,name:i,elev:r,zone:s,select:a,commit:o}){n.classList.add("sunPlace");let c=n.querySelector("#atlas"),l=n.querySelector("#matches"),u=document.createElement("small");u.setAttribute("role","status"),c.after(u);let d,h=()=>d?.setAttribute("transform","translate("+(180+Number(t.value))+" "+(90-Number(e.value))+")");for(let x of[e,t])x.addEventListener("input",h),x.addEventListener("change",()=>{x.value&&x.checkValidity()&&(i.value="",a.value="Personalizada",u.textContent="Verifica el huso de las coordenadas.")});function p([x,g,f,M]){if(f<Number(e.min)){u.textContent="Libra requiere una latitud del hemisferio norte.",a.value="Personalizada";return}i.value=x,e.value=(+f).toFixed(4),t.value=(+M).toFixed(4),a.value="Personalizada",r.value=0,l.replaceChildren();let w=yg(x,g,+M);w&&(s.value=w),u.textContent=w?"Comprueba la altitud del lugar.":"Verifica el huso y la altitud del punto elegido.",h(),o()}if(!a.options.length)for(let x of[...nh.map(g=>g[0]),"Personalizada"])a.add(new Option(x,x));a.value="Personalizada",a.onchange=x=>{x.stopPropagation();let g=nh[a.selectedIndex];g&&p(g)};function v(){c.innerHTML='<svg class="world" viewBox="0 0 360 180" aria-label="Elige un punto o introduce las coordenadas debajo"><path fill="#557575" fill-rule="evenodd" d="'+coast+'"/><path stroke="#b2d8d5" opacity=".32" d="M0 90H360M180 0V180"/><circle r="4" fill="#ffbf64" stroke="#151b1e" stroke-width="2"/></svg>';let x=c.firstChild;d=x.lastChild,h(),x.onclick=g=>{let f=new DOMPoint(g.clientX,g.clientY).matrixTransform(x.getScreenCTM().inverse());p(["","",Math.max(-90,Math.min(90,90-f.y)),Math.max(-180,Math.min(180,f.x-180))])},i.oninput=()=>{let g=ih(i.value.trim());if(l.replaceChildren(),g.length<2)return;let f={London:"londres",Lisbon:"lisboa",Tokyo:"tokio",Beijing:"pekin","New York":"nueva york",Sydney:"sidney"};for(let M of cities.filter(w=>ih(w[0]).startsWith(g)||f[w[0]]?.startsWith(g)).slice(0,6)){let w=document.createElement("button");w.type="button",w.textContent=M[0]+" \xB7 "+M[1],w.onclick=()=>p(M),l.append(w)}}}if(typeof coast<"u"&&typeof cities<"u")v();else{let x=document.createElement("script");x.src="/sunring-design/atlas.js",x.onload=()=>{v(),document.dispatchEvent(new Event("solar-atlas"))},x.onerror=()=>u.textContent="Mapa no disponible. Puedes introducir las coordenadas.",document.head.append(x)}return h}function Kl(n,e,t,i=[]){let r=[],s=[],a=new Map,o=new Map;function c(p,v){let x=p+","+v;return a.has(x)||(a.set(x,r.length),r.push([p,v,0],[p,v,t])),a.get(x)}let l=n[e],u=(p,v)=>p-v,d=[...new Set([0,n.height,...l.flatMap(p=>[p.y,p.y+p.h]),...i])].sort(u),h=d.map(p=>[0,...l.filter(v=>v.y<=p&&v.y+v.h>=p).flatMap(v=>[v.x,v.x+v.w]),n.length].sort(u));for(let p=1;p<d.length;p++){let v=d[p-1],x=d[p],g=[0,...l.filter(f=>f.y<=v&&f.y+f.h>=x).flatMap(f=>[f.x,f.x+f.w]),n.length].sort(u);for(let f=0;f<g.length;f+=2){let M=g[f],w=g[f+1],E=R=>h[R].filter(U=>U>=M&&U<=w).map(U=>c(U,d[R])),D=[...E(p-1),...E(p).reverse()],C=c((M+w)/2,(v+x)/2);D.forEach((R,U)=>{let k=D[(U+1)%D.length];s.push([k,R,C],[R+1,k+1,C+1]),o.delete(k+","+R)||o.set(R+","+k,[R,k])})}}for(let[p,v]of o.values())s.push([p,v,v+1],[p,v+1,p+1]);return{vertices:r,faces:s}}function Mi({vertices:n,faces:e}){let t=new ArrayBuffer(84+50*e.length),i=new DataView(t);i.setUint32(80,e.length,!0);let r=84;for(let s of e){let[a,o,c]=s.map(p=>n[p]),l=o.map((p,v)=>p-a[v]),u=c.map((p,v)=>p-a[v]),d=[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]],h=Math.hypot(...d);if(!h)throw Error("Tri\xE1ngulo degenerado");for(let p of[...d.map(v=>v/h),...a,...o,...c])i.setFloat32(r,p,!0),r+=4;r+=2}return t}function jr({vertices:n,faces:e}){let t=[];function i(E){let D="#"+(t.length+1);return t.push(D+"="+E+";"),D}let r=n.map(E=>i("CARTESIAN_POINT('',("+E.map(D=>D.toFixed(8)).join(",")+"))")),s=e.map(E=>{let D=i("POLY_LOOP('',("+E.map(F=>r[F]).join(",")+"))"),C=i("FACE_OUTER_BOUND('',"+D+",.T.)"),[R,U,k]=E.map(F=>n[F]),b=U.map((F,j)=>F-R[j]),S=k.map((F,j)=>F-R[j]),V=[b[1]*S[2]-b[2]*S[1],b[2]*S[0]-b[0]*S[2],b[0]*S[1]-b[1]*S[0]],z=F=>i("DIRECTION('',("+F.map(j=>(j/Math.hypot(...F)).toFixed(10)).join(",")+"))"),H=i("AXIS2_PLACEMENT_3D('',"+r[E[0]]+","+z(V)+","+z(b)+")"),L=i("PLANE('',"+H+")");return i("FACE_SURFACE('',("+C+"),"+L+",.T.)")}),a=i("CLOSED_SHELL('',("+s.join(",")+"))"),o=i("FACETED_BREP('SunMagic',"+a+")"),c=i("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),l=i("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),u=i("(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())"),d=i("(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNIT_ASSIGNED_CONTEXT(("+[c,l,u].join(",")+"))REPRESENTATION_CONTEXT('','3D'))"),h=i("FACETED_BREP_SHAPE_REPRESENTATION('',("+o+"),"+d+")"),p=i("APPLICATION_CONTEXT('automotive design')");i("APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,"+p+")");let v=i("PRODUCT_CONTEXT('',"+p+",'mechanical')"),x=i("PRODUCT('Mask','Mask','',("+v+"))"),g=i("PRODUCT_DEFINITION_FORMATION('','',"+x+")"),f=i("PRODUCT_DEFINITION_CONTEXT('part definition',"+p+",'design')"),M=i("PRODUCT_DEFINITION('','',"+g+","+f+")"),w=i("PRODUCT_DEFINITION_SHAPE('','',"+M+")");return i("SHAPE_DEFINITION_REPRESENTATION("+w+","+h+")"),`ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('Mask'),'2;1');
FILE_NAME('mask.step','`+new Date().toISOString()+`',('SunMagic'),('SunMagic'),'SunMagic','SunMagic','');
FILE_SCHEMA(('AUTOMOTIVE_DESIGN'));
ENDSEC;
DATA;
`+t.join(`
`)+`
ENDSEC;
END-ISO-10303-21;`}var{sin:$r,cos:Zr,asin:eo,atan2:_g,hypot:Ql,sqrt:Yr,abs:Fi,min:ui,max:hn,PI:ec}=Math,tc=ec/180,ah=80*tc,wi={wall:2.4,cover:1.4,lip:1},oh=([,n,e])=>_g(e,n),to=n=>eo(hn(-1,ui(1,n)));function sh(n,e,t,i,r){let s=oh(e),a=e[0]/Ql(e[1],e[2]),o=[t,t+r].map(v=>[v*$r(n.lo-s),v*$r(n.hi-s)]),c=hn(...o.map(v=>v[0])),l=ui(...o.map(v=>v[1])),u=l-c;if(Zr(n.phi-s)<Zr(ah)||hn(Fi(c),Fi(l))>=t)return{clear:0};let d=(v,x)=>.0047*(Yr(x*x-v*v)-Yr(t*t-v*v))/Yr(x*x-v*v),h=[],p=[];for(let v of[c,l])for(let x of[t+i,t+i+r]){h.push(s+to(v/x)-d(v,x),s+to(v/x)+d(v,x));for(let g of[t,t+r])p.push(a*(Yr(x*x-v*v)-Yr(g*g-v*v)))}for(let v of[c,l])for(let x of[t-wi.cover,t+i+r+wi.cover])h.push(s+to(v/x));return{rail:hn(...h.map(Fi)),clear:hn(0,u)/ui(...o.map(v=>v[1]-v[0])),lo:ui(...h.slice(0,8)),hi:hn(...h.slice(0,8)),l:ui(...p),r:hn(...p)}}function bg(n,e,t,i,r,s,a){let o=n.width/2,c=n.rows*a/2,l=c/$r(s/2*tc),u=Array.from({length:n.rows},(v,x)=>{let g=(x-(n.rows-1)/2)*a,f={z:g,phi:eo(g/l)},M=o;for(let w=0;w<4;w++){f.lo=eo((g-M)/l),f.hi=eo((g+M)/l);let E=e.vectors.map(C=>sh(f,C.local,l,t,i)).filter(C=>C.clear>0).sort((C,R)=>C.lo-R.lo),D=0;for(let C=1;C<E.length;C++){let[R,U]=[E[C-1],E[C]];(U.lo-R.lo)*(l+t)>n.width/2&&(D=hn(D,n.width/3-(U.lo-R.hi)*(l+t)))}if(D<1e-4||M<=o*.6)break;M=hn(o*.6,M-D/2*Zr(f.phi))}return f}),d=1/0,h=0,p=0;for(let[v,x]of u.entries()){x.beams=e.vectors.map((f,M)=>{let w=sh(x,f.local,l,t,i);return w.lost=w.clear<.5,w.lit=n.frames[M][v].some(Boolean),w});let g=x.beams.filter(f=>f.clear>0);if(x.from=ui(x.phi,...g.map(f=>f.lo)),x.to=hn(x.phi,...g.map(f=>f.hi)),p=hn(p,...g.map(f=>hn(Fi(f.l),Fi(f.r)))),h=hn(h,Fi(x.lo),Fi(x.hi),...g.map(f=>f.rail)),v){let f=u[v-1];d=ui(d,(x.from-f.to)*(l+t),(x.lo-f.hi)*l)}}return{R:l,rows:u,room:d,side:p,edge:h+(wi.lip+r)/l}}var no=[90,80,70,60,50,40,30,20];function Mg(n,e,t,i,r){let s;for(let a of no)try{let o=nc({...n,columns:n.columns.map(c=>({...c})),cells:n.cells.map(c=>({...c}))},e,t,i,r,a);if(a===no.at(-1)||!o.missed.length)return Object.assign(n,o)}catch(o){s=o}throw s}function nc(n,e,t,i,r,s){if(s==="auto")return Mg(n,e,t,i,r);let a=+s,o=hn(.4,r),c=n.width/2;if(!(a>=10&&a<=120))throw Error("El arco admite de 10\xB0 a 120\xB0.");for(let{local:[,b]}of e.vectors)if(b<=.05)throw Error("Incidencia rasante. Reduce la ventana horaria.");for(let b of e.slots)if(Math.tan((b.duration||0)*ec/1440)*t>c)throw Error("Reduce la duraci\xF3n o ampl\xEDa la ranura.");let l=b=>bg(n,e,t,i,o,a,b),u=n.width+o,d=u;for(;l(d).room<o;)if(u=d,d*=1.3,d*n.rows>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz, arco o intervalo.");if(d>u)for(let b=0;b<24;b++){let S=(u+d)/2;l(S).room<o?u=S:d=S}let h=d,{R:p,rows:v,side:x,edge:g}=l(h);if(g>ah)throw Error("Las l\xE1minas se cierran demasiado. Reduce el arco o la separaci\xF3n.");let f=2*(c+x)+o,M=n.cols*f+4,w={front:p+i/2,back:p+t+i/2},E={front:2*g*w.front,back:2*g*w.back},D=2*(p+t+i)*$r(g);if(hn(M,...Object.values(E))>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz, arco o intervalo.");let C=[],R=[],U=new Map;Object.assign(n,{planar:!0,curved:!0,arc:a,bend:p,edge:g,rowsAt:v,fold:w,spans:E,axial:f,pitch:h,length:M,height:D,radius:D/2,slot:n.width,separation:t,thickness:i,front:C,back:R,merged:0,web:o});let k=(b,S,V,z,H)=>({x:S+M/2,y:(V+g)*w[b],w:z,h:(H-V)*w[b]});for(let b of n.cells){let S=Math.floor(b.id/n.cols),V=v[S],z=b.x=(b.col-(n.cols-1)/2)*f;if(b.z=V.z,b.phi=V.phi,b.y=p*(Zr(V.phi)-1),n.columns[b.col].x=z,b.windows=[],n.block!==b.id){for(let[H,L]of V.beams.entries()){if(!n.frames[H][S][b.col])continue;if(L.lost){U.set(H,(U.get(H)||0)+1);continue}let F=z+L.l-c,j=z+L.r+c,{lo:Z,hi:xe}=L;for(let de=0;de<b.windows.length;){let ve=b.windows[de];if(ve.l>j+1e-6||F>ve.r+1e-6||ve.lo>xe+1e-8||Z>ve.hi+1e-8){de++;continue}F=ui(F,ve.l),j=hn(j,ve.r),Z=ui(Z,ve.lo),xe=hn(xe,ve.hi),b.windows.splice(de,1),n.merged++,de=0}b.windows.push({l:F,r:j,lo:Z,hi:xe})}if(b.windows.length){C.push(k("front",z-c,V.lo,n.width,V.hi));for(let H of b.windows){R.push(k("back",H.l,H.lo,H.r-H.l,H.hi));for(let L of b.windows)H!==L&&(n.web=ui(n.web,Ql(hn(0,H.l-L.r,L.l-H.r),hn(0,H.lo-L.hi,L.lo-H.hi)*(p+t))))}}}}if(n.reach=ui(...v.flatMap(b=>b.beams.filter(S=>S.lit).map(S=>S.clear))),n.missed=[...U].map(([b,S])=>({k:b,cells:S})).sort((b,S)=>b.k-S.k),!C.length)throw Error(U.size?"Ninguna hora llega a las l\xE1minas. Reduce el arco.":"No hay puntos encendidos. Edita un fotograma.");if(R.length>4500)throw Error("Demasiadas ventanas. Reduce la resoluci\xF3n o el n\xFAmero de estados.");return n}function lh(n,e,t,i=0,r=0){if(t[1]<=0||!e.windows.length)return{open:!1,end:0};let s=n.bend,a=n.separation,o=n.thickness,c=n.width/2,l=n.rowsAt[Math.floor(e.id/n.cols)];if(hn(Fi(i),Fi(r))>c)return{open:!1,end:0};let u=oh(t),d=Ql(t[1],t[2]),h=(l.lo+l.hi)/2,p=h+(l.hi-l.lo)/2*r/c;if(Zr(p-u)<=0)return{open:!1,end:0};let v=s*$r(p-u),x=Yr(s*s-v*v),g=D=>{let C=Yr(D*D-v*v)-x;return{phi:u+to(v/D),x:e.x+i+C*t[0]/d,end:C*t[1]/d}},f=g(s+o);if(f.phi<l.lo-1e-12||f.phi>l.hi+1e-12||Fi(f.x-e.x)>c)return{open:!1,end:0};let M=g(s+a),w=g(s+a+o),E=Math.round(M.x/n.axial+(n.cols-1)/2);if(E>=0&&E<n.cols){for(let D=0;D<n.rows;D++)if(!(M.phi<n.rowsAt[D].from-.2||M.phi>n.rowsAt[D].to+.2)){for(let C of n.cells[D*n.cols+E].windows)if([M,w].every(R=>R.x>=C.l-1e-9&&R.x<=C.r+1e-9&&R.phi>=C.lo-1e-12&&R.phi<=C.hi+1e-12))return{open:!0,end:w.end}}}return{open:!1,end:M.end}}var ch=(n,e)=>{let t=Math.ceil(2*n.edge/(1.5*tc));return Array.from({length:t-1},(i,r)=>n.spans[e]*(r+1)/t)};function uh(n,e,[t,i,r]){let s=i/n.fold[e]-n.edge,a=n.bend+(e==="back"?n.separation:0)+r;return[t-n.length/2,a*Zr(s)-n.bend,a*$r(s)]}function io(n,e,{wall:t,cover:i}){let r=n.bend-i,s=n.bend+n.separation+n.thickness+i,a=ui(ec/2,n.edge+(e+t)/n.bend);return{inner:r,outer:s,angle:a,lo:r*Zr(a)-n.bend,hi:s-n.bend,half:s*$r(a)}}function dh(n,e,t,i,r,s="flat",a="auto"){if(!(t>i&&i>0))throw Error("La separaci\xF3n debe superar el espesor de una l\xE1mina.");if(n.cells.length>2400)throw Error("Para dos l\xE1minas utiliza como m\xE1ximo 2400 celdas.");if(s==="curved")return nc(n,e,t,i,r,a);let o=e.vectors.map(({local:[M,w,E]},D)=>{if(w<=.05)throw Error("Incidencia rasante. Reduce la ventana horaria.");if(Math.tan((e.slots[D].duration||0)*Math.PI/1440)*t>n.width/2)throw Error("Reduce la duraci\xF3n o ampl\xEDa la ranura.");return[M/w,E/w]}),c=n.width/2,l=Math.max(.4,r),u=M=>2*(c+Math.max(...o.map(w=>Math.abs(w[M])))*(t+i))+l,d=u(0),h=u(1),p=n.rows*h+4,v=n.cols*d+4;if(Math.max(v,p)>900)throw Error("Las l\xE1minas superar\xEDan 900 mm. Reduce separaci\xF3n, matriz o intervalo.");let x=[],g=[];Object.assign(n,{planar:!0,axial:d,pitch:h,length:v,height:p,radius:p/2,slot:n.width,separation:t,thickness:i,front:x,back:g,merged:0,web:l});let f=(M,w,E,D)=>({x:M+v/2,y:w+p/2,w:E,h:D});for(let M of n.cells){let w=M.x=(M.col-(n.cols-1)/2)*d,E=M.z=(Math.floor(M.id/n.cols)-(n.rows-1)/2)*h;if(n.columns[M.col].x=w,M.windows=[],n.block===M.id)continue;let D=Math.floor(M.id/n.cols);for(let[C,[R,U]]of o.entries()){if(!n.frames[C][D][M.col])continue;let k=t+i/2,b=w+k*R-c-Math.abs(R)*i/2,S=w+k*R+c+Math.abs(R)*i/2,V=E+k*U-c-Math.abs(U)*i/2,z=E+k*U+c+Math.abs(U)*i/2;for(let H=0;H<M.windows.length;){let L=M.windows[H];if(L.l>S+1e-6||b>L.r+1e-6||L.lo>z+1e-6||V>L.hi+1e-6){H++;continue}b=Math.min(b,L.l),S=Math.max(S,L.r),V=Math.min(V,L.lo),z=Math.max(z,L.hi),M.windows.splice(H,1),n.merged++,H=0}M.windows.push({l:b,r:S,lo:V,hi:z})}if(M.windows.length){x.push(f(w-c,E-c,n.width,n.width));for(let C of M.windows){g.push(f(C.l,C.lo,C.r-C.l,C.hi-C.lo));for(let R of M.windows)C!==R&&(n.web=Math.min(n.web,Math.hypot(Math.max(0,C.l-R.r,R.l-C.r),Math.max(0,C.lo-R.hi,R.lo-C.hi))))}}}if(!x.length)throw Error("No hay puntos encendidos. Edita un fotograma.");if(g.length>4500)throw Error("Demasiadas ventanas. Reduce la resoluci\xF3n o el n\xFAmero de estados.");return n}function gr(n,e,t,i=0,r=0){if(!n.planar)return Zl(n,e,t,i,r);if(n.curved)return lh(n,e,t,i,r);let[s,a,o]=t,c=n.thickness,l=n.separation;if(a<=0||!e.windows.length)return{open:!1,end:0};let u=s/a,d=o/a;if(Math.max(Math.abs(i),Math.abs(r),Math.abs(i+u*c),Math.abs(r+d*c))>n.width/2)return{open:!1,end:0};let h=e.x+i+u*l,p=e.z+r+d*l,v=Math.round(h/n.axial+(n.cols-1)/2),x=Math.round(p/n.pitch+(n.rows-1)/2),g=v<0||v>=n.cols?[]:n.cells[x*n.cols+v]?.windows||[];for(let f of g)if(h>=f.l&&h<=f.r&&p>=f.lo&&p<=f.hi&&h+c*u>=f.l&&h+c*u<=f.r&&p+c*d>=f.lo&&p+c*d<=f.hi)return{open:!0,end:l+c};return{open:!1,end:l}}function ni(n,e,t,i=!0){if(!n.planar)return eh(n,e,t,i);let r=qr(e.local,i?7:1),s=n.width*.32,a=i?[[0,0],[s,s],[-s,s],[s,-s],[-s,-s]]:[[0,0]],o=n.frames[t]?.flat()||[],c=0,l=0,u=0,d=0,h=0;return{flux:n.cells.map(v=>{let x=0;if(e.alt>0)for(let f of r)for(let[M,w]of a)gr(n,v,f,M,w).open&&x++;let g=x/(r.length*a.length);return o[v.id]?(c++,l+=g,g<.25&&h++):(u=Math.max(u,g),g>=.25&&d++),g}),signal:l/(c||1),leak:u,ghosts:d,lost:h}}var hh=(n,e)=>({length:n.length,height:n.curved?n.spans[e]:n.height,[e]:n[e]});function ro(n,e){if(!n.curved)return Kl(n,e,n.thickness);let t=Kl(hh(n,e),e,n.thickness,ch(n,e));return{faces:t.faces,vertices:t.vertices.map(i=>{let[r,s,a]=uh(n,e,i);return[a,s,r+n.length/2]})}}function so(n,e){let t=hh(n,e);return'<svg xmlns="http://www.w3.org/2000/svg" width="'+t.length+'mm" height="'+t.height+'mm" viewBox="0 0 '+t.length+" "+t.height+'"><g fill="none" stroke="black" stroke-width=".01"><rect width="'+t.length+'" height="'+t.height+'"/>'+t[e].map(i=>'<rect x="'+i.x+'" y="'+(t.height-i.y-i.h)+'" width="'+i.w+'" height="'+i.h+'"/>').join("")+"</g></svg>"}var Ve=n=>document.getElementById(n),yt=n=>Ve(n).value,cn=n=>+yt(n),_a=(n,e,t)=>"<label>"+e+'<select autocomplete="off" id="'+n+'">'+t.map(([i,r])=>'<option value="'+i+'">'+r+"</option>").join("")+"</select></label>",di=(n,e,t,i,r,s="any")=>"<label>"+e+'<input autocomplete="off" type="number" step="'+s+'" required id="'+n+'" value="'+t+'" min="'+i+'" max="'+r+'"></label>',ao=[`Una luz
en el agua
se queda`,`Cruza el sol
mi ventana
y te escribe`,`Reloj sin voz
tu sombra
me nombra`,`Vivo sin alas
vuelo a diario
\xBFQui\xE9n soy?`,`Haz de tu d\xEDa
una luz
para otro`];function oo(n,e,t){let i=2*Math.PI*t;return Array.from({length:16},(r,s)=>Array.from({length:24},(a,o)=>{let c=(o-11.5)/8,l=(7.5-s)/8,u=Math.hypot(c,l),d=c+.85-1.7*t;return n==="video"?+[Math.abs(l-Math.abs(d)*Math.cos(i))<.13&&Math.abs(d)<.55,u<(.42+.35*t)*(.75+.25*Math.cos(6*Math.atan2(l,c))),(c*c+l*l-.26-.09*Math.sin(i))**3<c*c*l*l*l,u<.75&&Math.hypot(d,l)>.62,u<.23||Math.hypot(c-Math.cos(i),l-.7*Math.sin(i))<.19][e]:+[Math.abs(l-(.67-Math.min(Math.abs(c-.42),Math.abs(c+.6))*1.6-.2*t))<.14||Math.hypot(d,l-.56)<.18,[[-.35,.7],[.32,.56],[-.65,-.67],[.42,-.58],[-.2,.06],[0,0],[.2,-.06]].some(([h,p])=>Math.hypot(c-h,l-p)<.1+.05*t),(u<.61||Math.abs(c)>.28&&Math.abs(c)<.57&&l<.85&&l>0&&l<Math.abs(c)*1.6)&&Math.hypot(Math.abs(c)-.27,l-.12)>.12,u<.74&&Math.hypot(c-1.8*t,l)>.65,Math.abs(c)<(.9-l)*(.35+.1*t)&&l>-.5||Math.abs(c)<.1&&l<0][e]}))}function fh(){let n=(e,t)=>Ve(e).insertAdjacentHTML("beforebegin",t);n("city",'<label>Localidad<input id="locality" autocomplete="off" placeholder="Buscar ciudad" value="Zaragoza"></label><div id="matches"></div><div id="atlas"></div>'+di("elev","Altitud \xB7 m",200,-430,6e3)+"<small>GeoNames \xB7 Natural Earth. Revisa la zona horaria al cambiar de pa\xEDs.</small>"),n("panel",'<details id="matrix"><summary>Matriz y edici\xF3n</summary>'+_a("resolution","Resoluci\xF3n",[["native","Original"],...["8\xD78","16\xD716","24\xD716","32\xD724","48\xD732","64\xD764","Personalizada"].map(e=>[e,e])])+'<div class="pair">'+di("mx","Columnas",24,2,128,1)+di("my","Filas",16,2,64,1)+"</div></details>"),n("designLabel",_a("program","Programa solar",[["custom","Personalizado"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 giro de 90\xB0"],["full","Full Day \xB7 fijo experimental"]])+'<small id="programHint"></small>'),Ve("trim").closest("label").insertAdjacentHTML("afterend",_a("tracking","Inclinaci\xF3n",[["auto","Ajustar a la fecha"],["manual","Manual"]])+'<canvas id="dial" width="480" height="132"></canvas>'),n("panel",'<details><summary>Comparar y evaluar</summary><button id="scan">Mapa anual</button><canvas id="yearMap" width="540" height="300"></canvas><small>Enero arriba \xB7 diciembre abajo. Verde indica lectura clara, \xE1mbar transici\xF3n, rojo fallo y gris ausencia de Sol. D\xEDa 15 con soporte fijo. Una columna por estado.</small><button id="compare">Capturar dise\xF1o</button><div id="compareRows"></div></details>')}function ph(n,e){Ve("resolution").onchange=()=>{yt("resolution").includes("\xD7")&&([Ve("mx").value,Ve("my").value]=yt("resolution").split("\xD7")),t()};function t(){document.body.dataset.family==="planar"||yt("lockW")==="yes"||yt("resolution")!=="native"&&(Ve("width").value=Math.max(.05,Math.min(cn("width"),cn("diam")*.42/cn("my"))).toFixed(3))}for(let i of["mx","my"])Ve(i).onchange=()=>{Ve("resolution").value="Personalizada",t()};return Ve("trim").onchange=()=>Ve("tracking").value="manual",Ve("scan").onclick=async()=>{let{m:i,times:r,position:s,target:a}=n(),o=Ve("yearMap").getContext("2d"),c=yt("date").slice(0,4);if(!i)return;let l=i.seasonal?[720]:r;o.fillStyle="#132422",o.fillRect(0,0,540,300),o.font="15px system-ui";for(let u=0;u<12;u++){if(n().m!==i)return;let d=Kt(c+"-"+String(u+1).padStart(2,"0")+"-15");o.fillStyle="#ecd5ae",o.fillText(u+1,3,18+u*25),l.forEach((h,p)=>{let v=s(h,d),x=a(h,d),g=mr(v,ni(i,v,x,!1),!0);o.fillStyle=v.alt<=0?"#445255":g==="clear"?"#56be94":g==="weak"?"#e8b769":"#d66954",o.fillRect(32+505*p/l.length,u*25,505/l.length-1,23)}),await new Promise(requestAnimationFrame)}},Ve("compare").onclick=()=>{let{m:i,mesh:r,position:s,times:a,target:o}=n();if(!i)return;let c=0,l=0,u=Kt(yt("date")),d=i.seasonal?[720]:a;for(let p of d){let v=s(p,u),x=ni(i,v,o(p,u),!1);l+=x.signal-x.leak,c+=mr(v,x,!0)==="clear"}let h=document.createElement("p");h.textContent=yt("date")+(i.planar?" \xB7 SunPlanar ":" \xB7 \xD8")+2*i.radius+" \xD7 "+i.length.toFixed(1)+" mm \xB7 "+(r.volume/1e3).toFixed(2)+" cm\xB3 \xB7 "+c+"/"+d.length+" claras \xB7 contraste medio "+Math.round(l*100/d.length)+" %",Ve("compareRows").prepend(h),Ve("compareRows").children.length>2&&Ve("compareRows").lastChild.remove()},rh({root:Ve("city").closest("details"),lat:Ve("lat"),lon:Ve("lon"),name:Ve("locality"),elev:Ve("elev"),zone:Ve("zone"),select:Ve("city"),commit:()=>e(!1)}),()=>{Ve("lat").dispatchEvent(new Event("input")),Ve("programHint").textContent=yt("program")==="full"?"06:20\u201317:40 \xB7 canales extremos experimentales. El Sol rasante limita la lectura.":""}}var mo=Wd(_h(),1),vt=n=>document.getElementById(n),Oi=n=>JSON.parse(JSON.stringify(n)),ba=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),po=n=>{let[e,t]=n.split(":").map(Number);return e*60+t},Mh=(n,e,t)=>Array.from({length:t},(i,r)=>Array.from({length:e},(s,a)=>+!!n[Math.floor((r+.5)*n.length/t)][Math.floor((a+.5)*n[0].length/e)]));function Yi(n){if(n.kind==="point"){if(!n.points.length||n.points.length>97)throw Error("Elige entre 1 y 97 fechas.");return n.points.map(r=>{if(!/^\d{4}-\d\d-\d\d$/.test(r.date)||!Number.isFinite(Date.parse(r.date))||!/^([01]\d|2[0-3]):[0-5]\d$/.test(r.hour)||!(r.duration>=0&&r.duration<=120))throw Error("Completa cada fecha, hora y duraci\xF3n (0\u2013120 min).");return{...r,t:po(r.hour),delta:Kt(r.date)}})}let e=+n.n,t=po(n.center);if(!/^\d{4}-\d\d-\d\d$/.test(n.date)||!Number.isFinite(Date.parse(n.date)))throw Error("Elige la fecha de dise\xF1o.");if(!Number.isInteger(e)||e<1||e>97||!Number.isInteger(t)||![5,10,15,20,30,60].includes(+n.step))throw Error("Revisa la hora, intervalo y estados (1\u201397).");let i=t-(e-1)*n.step/2;if(!Number.isInteger(i)||i<0||t*2-i>=1440)throw Error("Usa horas dentro del d\xEDa y estados centrados en minutos completos.");return Array.from({length:e},(r,s)=>({t:i+s*n.step,date:n.date,delta:Kt(n.date)}))}function go(n,e){let t=Yi(n),i=n.kind==="point",r=i?Math.round((Math.min(...t.map(c=>c.t))+Math.max(...t.map(c=>c.t)))/2):po(n.center),s=i&&t.length>1&&t.every(c=>c.t===r),a=s?0:i?t.reduce((c,l)=>c+l.delta,0)/t.length:Xr(t[0].delta,(n.n-1)*n.step/2),o=t.map(({t:c,delta:l})=>Wr(e,l,c,r,a,s));return{slots:t,point:i,calendar:s,center:r,tilt:a,vectors:o}}function wh(n,e,t){let i=1/0,r=-1;return n.slots.forEach((s,a)=>{let o=Math.hypot((s.t-e)/4,s.delta-t);o<i&&Math.abs(e-s.t)<=Math.max(.5,s.duration/2)&&Math.abs(s.delta-t)<.35&&(r=a,i=o)}),r}function Sh(n,e){Qd(n,e.vectors.map(t=>t.local));for(let t of n.columns)for(let i of t.cuts){let r=e.slots[i.k];if(r.duration>0&&Math.tan(r.duration*Math.PI/1440)*n.radius>n.width/2)throw Error("La duraci\xF3n solicitada supera la abertura de la ranura. Acorta la duraci\xF3n o ampl\xEDa la ranura.")}}var bh=n=>n.map(([e,t])=>'<option value="'+e+'">'+t+"</option>").join("");function Eh(n,e,t,i,r,s){let a=vt("editorTitle").closest("details");a.hidden=!0;let o=document.createElement("details");o.id="sequence",o.open=!0,a.before(o),o.innerHTML=`<summary>Secuenciador</summary>
 <div class="pair"><label>Distribuci\xF3n<select id="distribution"><option value="series">Secuencia</option><option value="point">Puntual</option></select></label>
 <label>Contenido<select id="contentKind"><option value="custom">Personalizado</option><option value="clock">Reloj</option></select></label></div>
 <div id="seriesFields">
 <label>Fecha de dise\xF1o<input id="seqDate" type="date"></label>
 <label>Preconfiguraci\xF3n<select id="preset">${bh([["custom","Libre"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],["dual","Doble \xB7 AM y PM"],["full","Full Day \xB7 fijo"]])}</select></label>
 <div class="pair"><label>Hora central<input type="time" id="seqCenter"></label><label>Intervalo<select id="seqStep">${bh([5,10,15,20,30,60].map(K=>[K,K+" min"]))}</select></label><label>Estados<input type="number" id="seqCount" min="1" max="97"></label></div></div>
 <div id="points"></div><button id="addPoint">\uFF0B A\xF1adir fotograma</button>
 <label>Tipograf\xEDa<select id="seqFont">${vt("font").innerHTML}</select></label>
 <small id="rangeInfo"></small><h3>Fotogramas</h3>
 <div class="row"><button id="prev" aria-label="Anterior">\u2039</button><button id="previewPlay">\u25B6 Vista previa</button><button id="next" aria-label="Siguiente">\u203A</button><button id="grow" title="Ampliar miniaturas">\uFF0B</button><button id="shrink" title="Reducir miniaturas">\u2212</button></div>
 <div id="timeline"></div><small id="frameLabel"></small>
 <canvas id="frame" width="600" height="340" tabindex="0" role="button" aria-label="Editar fotograma"></canvas>
 <div id="paintTools" hidden>${["L\xE1piz","Borrar","Invertir","Limpiar","Copiar","Pegar","Deshacer","Rehacer","Listo"].map((K,J)=>'<button data-pen="'+J+'">'+K+"</button>").join("")}</div>
 <label>Texto o versos<textarea id="caption" rows="2" placeholder="Una l\xEDnea por fotograma"></textarea></label><button id="putText">Insertar desde aqu\xED</button>
 <label>Im\xE1genes, GIF o v\xEDdeo<input type="file" id="importMedia" accept="image/*,video/*" multiple></label>
 <label>Biblioteca<select id="examples"><option value="">Elegir ejemplo\u2026</option>${["Vuelo","Flor","Latido","Eclipse","\xD3rbita","Sierra","Ori\xF3n","Gato","Lunas","Pino","Agua","Ventana","Reloj","Acertijo","Luz"].map((K,J)=>'<option value="'+J+'">'+K+"</option>").join("")}</select></label>
 <p id="pending" role="status"></p><button id="generate" class="primary">Aplicar y generar cavidades</button> <button id="discard">Descartar</button>
 <details><summary>Biblioteca de secuencias</summary><button id="storeSeq">Guardar</button><button id="downloadSeq">Exportar JSON</button><input id="loadSeq" type="file" accept=".json"><div id="stored"></div></details>`;let c={distribution:"kind",contentKind:"type",seqDate:"date",seqCenter:"center",seqStep:"step",seqCount:"n",preset:"preset",seqFont:"font"},l,u=0,d,h=[],p=new Set,v=60,x,g=[],f=[],M=1,w=!1,E="sunmagic.sequences",D=0,C="sunmagic.draft."+n;function R(K){vt("pending").textContent=K}function U(){w=!0;try{sessionStorage.setItem(C,JSON.stringify(l))}catch{}R("Cambios pendientes de aplicar")}function k(){for(let[J,q]of Object.entries(c))vt(J).value=l[q];let K=l.kind==="point";vt("seriesFields").hidden=K,vt("points").hidden=vt("addPoint").hidden=!K,vt("contentKind").closest("label").hidden=K,vt("preset").closest("label").hidden=l.type!=="clock",vt("points").replaceChildren(),K&&l.points.forEach((J,q)=>{let $=document.createElement("div");$.className="eventRow",$.innerHTML='<button title="Seleccionar">'+(q+1)+'</button><input type="date" aria-label="Fecha"><input type="time" aria-label="Hora solar"><input type="number" min="0" max="120" title="Duraci\xF3n en minutos" aria-label="Duraci\xF3n en minutos"><button title="Duplicar">\u29C9</button><button title="Eliminar">\xD7</button>';let[ae,fe,we]=$.querySelectorAll("button");ae.onclick=()=>V(q),$.querySelectorAll("input").forEach((Ce,Ye)=>{let $e=["date","hour","duration"][Ye];Ce.value=J[$e],Ce.onchange=()=>{J[$e]=Ye===2?+Ce.value:Ce.value,u=q,U(),z()}});function Ae(Ce){if(!Ce&&l.points.length===1||Ce===2&&l.points.length>=97)return;let Ye=l.points.map((G,Mt)=>l.texts?.[Mt]);Ye.splice(q,1,...Array(Ce).fill(Ye[q])),l.texts=Object.fromEntries(Ye.map((G,Mt)=>[Mt,G]).filter(G=>G[1]));let $e=l.points.map((G,Mt)=>l.art[Mt]||h[Mt]);$e.splice(q,1,...Array(Ce).fill($e[q])),l.points.splice(q,1,...Array.from({length:Ce},()=>Oi(J))),l.art=Object.fromEntries($e.map((G,Mt)=>[Mt,G]).filter(G=>G[1])),U(),k(),z()}fe.onclick=()=>Ae(2),we.onclick=()=>Ae(0),vt("points").append($)}),K&&vt("points").insertAdjacentHTML("beforeend","<small>Fecha \xB7 hora solar \xB7 duraci\xF3n solicitada (min)</small>")}function b(K,J){let q=K.getContext("2d");q.fillStyle="#101b20",q.fillRect(0,0,K.width,K.height),q.fillStyle="#f1c783";let $=K.width/J[0].length,ae=K.height/J.length;J.forEach((fe,we)=>fe.forEach((Ae,Ce)=>{q.fillStyle=Ae?"#f1c783":"#213537",q.fillRect($*Ce,ae*we,$*.92,ae*.92)}))}function S(){if(!h.length)return;let K=h[u],J=Yi(l)[u];b(vt("frame"),K),vt("frameLabel").textContent=u+1+" / "+h.length+" \xB7 "+J.date+" \xB7 "+ba(J.t)+" \xB7 "+K[0].length+" \xD7 "+K.length+" \xB7 Declinaci\xF3n de dise\xF1o "+J.delta.toFixed(2)+"\xB0",[...vt("timeline").children].forEach((q,$)=>{if(q.setAttribute("aria-pressed",$===u||p.has($)),$===u){b(q.firstChild,K);let ae=vt("timeline");ae.scrollLeft+=q.getBoundingClientRect().left-ae.getBoundingClientRect().left-(ae.clientWidth-q.offsetWidth)/2}})}function V(K,J=!0){h.length&&(u=(K+h.length)%h.length,S(),J&&i(Yi(l)[u]))}function z(){try{let{slots:K,vectors:J}=go(l,+vt("lat").value);h=e(l),u=Math.min(u,h.length-1),vt("rangeInfo").textContent=ba(K[0].t)+" \u2013 "+ba(K[K.length-1].t)+" \xB7 "+K.length+" estados"+(l.kind==="series"?" \xB7 "+l.step/4+"\xB0 entre lecturas":""),J.some(q=>q.alt<=0)&&(vt("rangeInfo").textContent+=" \xB7 Hay estados con el Sol bajo el horizonte"),l.kind==="point"&&K.some((q,$)=>K.slice(0,$).some(ae=>Math.hypot(q.delta-ae.delta,(q.t-ae.t)/4)<.53))&&(vt("rangeInfo").textContent+=" \xB7 Direcciones indistinguibles dentro del disco solar"),vt("timeline").replaceChildren(),h.forEach((q,$)=>{let ae=document.createElement("button"),fe=document.createElement("canvas");fe.width=100,fe.height=64,b(fe,q),ae.append(fe,ba(K[$].t)),ae.onclick=we=>{we.ctrlKey||we.shiftKey||we.metaKey?p.has($)?p.delete($):p.add($):p.clear(),V($)},vt("timeline").append(ae)}),S()}catch(K){h=[],R(K.message)}}function H(K,J=!1){if(L(),l=Oi(K),w=!1,g=[],f=[],p.clear(),u=0,J||sessionStorage.removeItem(C),J)try{let q=sessionStorage.getItem(C);q&&(l=JSON.parse(q),w=!0)}catch{}k(),R(w?"Borrador recuperado \xB7 pendiente de aplicar":"Toca la imagen para editar."),z()}o.addEventListener("change",K=>K.stopPropagation());for(let[K,J]of Object.entries(c))vt(K).onchange=()=>{if(l[J]=["step","n"].includes(J)?+vt(K).value:vt(K).value,J==="font")try{let q={...l.art};for(let[$,ae]of Object.entries(l.texts||{}))q[$]=s(ae,l.font);l.art=q}catch(q){R(q.message);return}["step","center","n","kind","type"].includes(J)&&(l.preset="custom"),J==="preset"&&l.preset!=="custom"&&(l.center=["am","dual"].includes(l.preset)?"09:00":l.preset==="pm"?"15:00":"12:00",l.step=20,l.n=l.preset==="full"?35:19),J==="kind"&&l.kind==="point"&&(l.type==="clock"&&(l.base=Oi(h)),l.type="custom"),U(),k(),z()};vt("addPoint").onclick=()=>{if(l.points.length>=97)return;let K=l.points[l.points.length-1];l.points.push({...K,hour:ba((po(K.hour)+20)%1440)}),u=l.points.length-1,U(),k(),z()},vt("prev").onclick=()=>V(u-1),vt("next").onclick=()=>V(u+1);function L(){clearInterval(d),d=null,vt("previewPlay").textContent="\u25B6 Vista previa"}vt("previewPlay").onclick=()=>{if(d)return L();d=setInterval(()=>V(u+1,!1),420),vt("previewPlay").textContent="\u2161 Pausa"};for(let K of["grow","shrink"])vt(K).onclick=()=>{vt("timeline").style.setProperty("--thumb",(v=Math.min(150,Math.max(46,v+(K==="grow"?14:-14))))+"px")};function F(){g.push(Oi([l.art,l.texts||{}])),g.length>24&&g.shift(),f=[]}let j=vt("frame"),Z=vt("paintTools");j.onkeydown=K=>{K.key==="Enter"&&(Z.hidden=!1)},j.onpointerdown=K=>{if(!h.length)return;if(L(),Z.hidden){Z.hidden=!1;return}j.setPointerCapture(K.pointerId),F(),l.texts&&delete l.texts[u];let J=l.art[u]=Oi(h[u]);h[u]=J;let q=$=>{let ae=j.getBoundingClientRect(),fe=Math.floor(J[0].length*($.clientX-ae.left)/ae.width),we=Math.floor(J.length*($.clientY-ae.top)/ae.height);J[we]?.[fe]!=null&&(J[we][fe]=M,S(),U())};j.onpointermove=q,j.onlostpointercapture=()=>j.onpointermove=null,q(K)},Z.onclick=K=>{if(!K.target.dataset.pen||!h.length)return;let J=+K.target.dataset.pen;if(J<2){M=1-J;for(let q of Z.children)q.setAttribute("aria-pressed",q===K.target);return}if(J===8){Z.hidden=!0;return}if(J===4){x=Oi(h[u]);return}if(J===6||J===7){let q=J===6?g:f,$=J===6?f:g;if(!q.length)return;$.push(Oi([l.art,l.texts||{}])),[l.art,l.texts]=q.pop()}else{F();for(let q of new Set([u,...p]))h[q]&&(l.texts&&delete l.texts[q],l.art[q]=J===5&&x?Oi(x):h[q].map($=>$.map(ae=>J===2?1-ae:J===3?0:ae)))}U(),z()};function xe(K,J){!h.length||!K.length||(F(),K.slice(0,h.length-u).forEach((q,$)=>{l.art[u+$]=q,l.texts??(l.texts={}),J?l.texts[u+$]=J[$]:delete l.texts[u+$]}),U(),z(),K.length>h.length-u&&R("Se insertaron "+(h.length-u)+" fotogramas. Ampl\xEDa la secuencia para incluir el resto."))}vt("putText").onclick=()=>{try{let K=vt("caption").value.split(`
`);xe(K.map(J=>s(J,l.font)),K)}catch(K){R(K.message)}},vt("examples").onchange=K=>{if(!K.target.value)return;let J=+K.target.value;J>=10?(vt("caption").value=ao[J-10],vt("putText").click()):xe(Array.from({length:J<5?h.length-u:1},(q,$)=>oo(J<5?"video":"picture",J%5,$/Math.max(1,h.length-u-1)))),K.target.value=""},vt("importMedia").onchange=async K=>{let J=D,q=[...K.target.files];K.target.value="";let $=document.createElement("canvas"),ae=$.getContext("2d",{willReadFrequently:!0}),fe=[];if(!h.length)return;$.width=h[0][0].length,$.height=h[0].length;function we(Ce){if(J!==D)throw Error();ae.fillStyle="#000",ae.fillRect(0,0,$.width,$.height),ae.drawImage(Ce,0,0,$.width,$.height);let Ye=ae.getImageData(0,0,$.width,$.height).data;fe.push(h[0].map(($e,G)=>$e.map((Mt,pt)=>{let ht=4*(pt+G*$.width);return+(Ye[ht]*.3+Ye[ht+1]*.59+Ye[ht+2]*.11>127)})))}let Ae=h.length-u;try{R("Leyendo archivos\u2026");for(let Ce of q){if(fe.length>=Ae)break;if(Ce.type==="image/gif"){let Ye=(0,mo.parseGIF)(await Ce.arrayBuffer()),$e=document.createElement("canvas"),G=$e.getContext("2d");if($e.width=Ye.lsd.width,$e.height=Ye.lsd.height,$e.width*$e.height*Ye.frames.length>35e6)throw Error("Reduce el tama\xF1o del GIF antes de importar.");for(let Mt of(0,mo.decompressFrames)(Ye,!0)){let{left:pt,top:ht,width:be,height:Ge}=Mt.dims,Ie=document.createElement("canvas");Ie.width=be,Ie.height=Ge,Ie.getContext("2d").putImageData(new ImageData(Mt.patch,be,Ge),0,0);let T=Mt.disposalType===3?G.getImageData(0,0,$e.width,$e.height):null;if(G.drawImage(Ie,pt,ht),we($e),fe.length>=Ae)break;Mt.disposalType===2&&G.clearRect(pt,ht,be,Ge),T&&G.putImageData(T,0,0)}}else if(Ce.type.startsWith("video")){let Ye=document.createElement("video"),$e=URL.createObjectURL(Ce);try{await new Promise((Mt,pt)=>{Ye.onloadeddata=Mt,Ye.onerror=pt,Ye.src=$e});let G=Ae-fe.length;for(let Mt=0;Mt<G;Mt++)await new Promise((pt,ht)=>{Ye.onseeked=pt,Ye.onerror=ht,Ye.currentTime=Ye.duration*(Mt+.5)/G}),we(Ye)}finally{URL.revokeObjectURL($e)}}else{let Ye=await createImageBitmap(Ce);we(Ye),Ye.close()}}J===D&&xe(fe)}catch(Ce){J===D&&R(Ce.message||"No se pudo leer el archivo.")}};function de(K){if(Yi(K),!["series","point"].includes(K.kind)||!["clock","custom"].includes(K.type)||!Array.isArray(K.points)||!K.points.length||K.points.length>97)throw Error();if(e(K),!Array.isArray(K.points)||!K.art||!Array.isArray(K.base)||!K.base.length)throw Error("Formato incompatible");H(K),U()}function ve(){let K=JSON.parse(localStorage.getItem(E)||"[]");return vt("stored").replaceChildren(),K.forEach((J,q)=>{let $=document.createElement("button");$.textContent=J.name,$.onclick=()=>de(J.data),vt("stored").append($)}),K}vt("storeSeq").onclick=()=>{let K=prompt("Nombre de la secuencia");if(K)try{localStorage.setItem(E,JSON.stringify([{name:K,data:l},...ve().filter(J=>J.name!==K)])),ve()}catch{R("Sin espacio. Exporta el JSON.")}},vt("downloadSeq").onclick=()=>{let K=document.createElement("a");K.href=URL.createObjectURL(new Blob([JSON.stringify(l)],{type:"application/json"})),K.download="secuencia-solar.json",K.click(),setTimeout(()=>URL.revokeObjectURL(K.href),3e3)},vt("loadSeq").onchange=async K=>{try{de(JSON.parse(await K.target.files[0].text()))}catch{R("Secuencia incompatible.")}K.target.value=""};try{ve()}catch{}return vt("discard").onclick=()=>{L(),sessionStorage.removeItem(C),H(r())},vt("generate").onclick=async()=>{L();let K=D;try{Yi(l);let J=JSON.stringify(l);R("Calculando geometr\xEDa\u2026");let q=await t(Oi(l));if(K!==D)return;q&&JSON.stringify(l)===J?(w=!1,sessionStorage.removeItem(C),R("Modelo actualizado.")):R("Revisa los cambios pendientes.")}catch(J){R(J.message)}},{recover:H,refresh:z,pause:L,loadDraft:de,snapshot(){return Yi(l),e(l),Oi(l)},profile(K){D++,L(),C="sunmagic.draft."+K,x=null,Z.hidden=!0}}}var bs=n=>mr({alt:1},n,!0)==="clear";function Ah(n,e,t,i,r,s,a){let o=.68/n,c=o*.96*i/100;if(r>0){let l=Math.max((r+.05)/o,(r+.05)/c);if(e=Math.max(e,a?(t+r)/o:0,l),e>100)throw Error("La matriz necesita \xD8 "+e.toFixed(2)+" mm o m\xE1s. Reduce las filas o el tabique.");a||(t=Math.min(t,e*o-r))}return{d:e,w:t}}function Th(n,e,t,i){let r=document.getElementById("comparison"),s=r.getContext("2d");r.height=Math.round(50+Math.min(460,294*n.rows/n.cols));let a=294/n.cols,o=(r.height-48)/n.rows;s.fillStyle="#10191c",s.fillRect(0,0,620,r.height),s.fillStyle="#f1d499",s.font="bold 22px system-ui",s.fillText("Objetivo",10,29),s.fillText("Luz calculada",319,29);let c=n.frames[e]?.flat()||[];t.flux.forEach((l,u)=>{let d=10+u%n.cols*a,h=40+Math.floor(u/n.cols)*o;s.fillStyle=c[u]?"#f5da99":"#283537",s.fillRect(d,h,a*.92,o*.92),s.fillStyle=c[u]?l<.25?"#eb995e":"#72d9c3":l>=.25?"#ff6576":"#283537",s.fillRect(d+309,h,a*.92,o*.92)}),r.onclick=l=>{let u=r.getBoundingClientRect(),d=Math.floor(((l.clientX-u.left)*620/u.width%309-10)/a),h=Math.floor(((l.clientY-u.top)*r.height/u.height-40)/o);if(d<0||h<0||d>=n.cols||h>=n.rows)return;let p=document.getElementById("col");p.value=d+1,document.getElementById("row").value=h+1,p.closest("details").open=!0,i(),p.scrollIntoView({block:"center"})}}function Ch(n){let e=n("matrix"),t=n("diam").closest("details");e.querySelector("summary").textContent="Instrumento y matriz",t.querySelector("summary").remove(),e.querySelector("summary").after(...t.children),t.remove(),n("dimensions").insertAdjacentHTML("beforebegin",'<div class="pair"><label>Di\xE1metro<select id="lockD"><option value="yes">Fijo</option><option value="no">Ampliable</option></select></label><label>Ranura<select id="lockW"><option value="no">Ajustable</option><option value="yes">Fija</option></select></label></div><label>Tabique m\xEDnimo de salida \xB7 mm<input id="webMin" type="number" step=".01" min="0" max="4" value="0" required></label><small>0 conserva el paso original. Al definir un m\xEDnimo, se ajusta la abertura axial y, si lo permites, el di\xE1metro o la ranura.</small>'),n("audit").before(Object.assign(document.createElement("canvas"),{id:"comparison",width:620,height:210,title:"Selecciona un punto para inspeccionar el canal"})),n("audit").insertAdjacentHTML("beforebegin","<p>Verde \xB7 luz correcta. Naranja \xB7 falta luz. Rojo \xB7 luz indebida. Toca una celda para ver el conducto.</p>"),n("audit").closest("details").querySelector("summary").textContent="Diagn\xF3stico de lectura",n("scene").insertAdjacentHTML("beforebegin",'<div id="viewport"><div id="lens"></div><div id="motion"></div></div>'),n("viewport").prepend(n("scene"));for(let a of["plus","minus","reset"])n("lens").append(n(a));for(let a of["spin","rays","explode"])n("motion").append(n(a));n("marking").closest("label").firstChild.textContent="Escala de referencia";let i=n("lines").closest("details");i.querySelector("summary").textContent="Inscripciones y trazado",i.querySelector("summary").after(n("marking").closest("label")),n("panel").append(i);let r=()=>{i.hidden=n("receiver").value==="off",n("aperture").closest("label").hidden=["flat","axial","screen"].includes(n("receiver").value)};n("panel").addEventListener("change",r),new MutationObserver(r).observe(n("controls"),{attributes:!0,attributeFilter:["hidden"]}),r();function s(){document.documentElement.style.setProperty("--top",Math.ceil(document.querySelector("main").getBoundingClientRect().top)+"px")}new ResizeObserver(s).observe(document.querySelector("header")),window.addEventListener("resize",s),s()}var Kg=0,Rh=1,Qg=2;var Nf=1,e0=2,er=3,Rr=0,Bn=1,kn=2,Tr=0,Os=1,Ph=2,Ih=3,Lh=4,t0=5,rs=100,n0=101,i0=102,r0=103,s0=104,a0=200,o0=201,l0=202,c0=203,Bc=204,zc=205,u0=206,d0=207,h0=208,f0=209,p0=210,m0=211,g0=212,v0=213,x0=214,Vc=0,Hc=1,Gc=2,Vs=3,Wc=4,qc=5,Xc=6,jc=7,Ff=0,y0=1,_0=2,Cr=0,b0=1,M0=2,w0=3,nd=4,S0=5,E0=6,A0=7;var Of=300,Hs=301,Gs=302,Yc=303,$c=304,gl=306,Zc=1e3,ir=1001,Jc=1002,fi=1003,T0=1004;var vo=1005;var Ti=1006,sc=1007;var as=1008;var ar=1009,kf=1010,Bf=1011,La=1012,id=1013,os=1014,rr=1015,za=1016,rd=1017,sd=1018,Ws=1020,zf=35902,Vf=1021,Hf=1022,Ci=1023,Gf=1024,Wf=1025,ks=1026,qs=1027,qf=1028,ad=1029,Xf=1030,od=1031;var ld=1033,Ho=33776,Go=33777,Wo=33778,qo=33779,Kc=35840,Qc=35841,eu=35842,tu=35843,nu=36196,iu=37492,ru=37496,su=37808,au=37809,ou=37810,lu=37811,cu=37812,uu=37813,du=37814,hu=37815,fu=37816,pu=37817,mu=37818,gu=37819,vu=37820,xu=37821,Xo=36492,yu=36494,_u=36495,jf=36283,bu=36284,Mu=36285,wu=36286;var Yo=2300,Su=2301,ac=2302,Dh=2400,Uh=2401,Nh=2402;var C0=3200,R0=3201;var Yf=0,P0=1,Ar="",si="srgb",Dr="srgb-linear",cd="display-p3",vl="display-p3-linear",$o="linear",Qt="srgb",Zo="rec709",Jo="p3";var Ms=7680;var Fh=519,I0=512,L0=513,D0=514,$f=515,U0=516,N0=517,F0=518,O0=519,Oh=35044;var kh="300 es",sr=2e3,Ko=2001,Pr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oc=Math.PI/180,Eu=180/Math.PI;function Va(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[t&63|128]+Fn[t>>8&255]+"-"+Fn[t>>16&255]+Fn[t>>24&255]+Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]).toLowerCase()}function Zn(n,e,t){return Math.max(e,Math.min(t,n))}function k0(n,e){return(n%e+e)%e}function lc(n,e,t){return(1-t)*n+t*e}function Ma(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function $n(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Nt=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Zn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Et=class n{constructor(e,t,i,r,s,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],d=i[7],h=i[2],p=i[5],v=i[8],x=r[0],g=r[3],f=r[6],M=r[1],w=r[4],E=r[7],D=r[2],C=r[5],R=r[8];return s[0]=a*x+o*M+c*D,s[3]=a*g+o*w+c*C,s[6]=a*f+o*E+c*R,s[1]=l*x+u*M+d*D,s[4]=l*g+u*w+d*C,s[7]=l*f+u*E+d*R,s[2]=h*x+p*M+v*D,s[5]=h*g+p*w+v*C,s[8]=h*f+p*E+v*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*s*u+i*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*c-u*s,p=l*s-a*c,v=t*d+i*h+r*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return e[0]=d*x,e[1]=(r*l-u*i)*x,e[2]=(o*i-r*a)*x,e[3]=h*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(i*c-l*t)*x,e[8]=(a*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(cc.makeScale(e,t)),this}rotate(e){return this.premultiply(cc.makeRotation(-e)),this}translate(e,t){return this.premultiply(cc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cc=new Et;function Zf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Qo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function B0(){let n=Qo("canvas");return n.style.display="block",n}var Bh={};function jo(n){n in Bh||(Bh[n]=!0,console.warn(n))}function z0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function V0(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function H0(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var zh=new Et().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Vh=new Et().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),wa={[Dr]:{transfer:$o,primaries:Zo,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[si]:{transfer:Qt,primaries:Zo,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[vl]:{transfer:$o,primaries:Jo,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Vh),fromReference:n=>n.applyMatrix3(zh)},[cd]:{transfer:Qt,primaries:Jo,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Vh),fromReference:n=>n.applyMatrix3(zh).convertLinearToSRGB()}},G0=new Set([Dr,vl]),qt={enabled:!0,_workingColorSpace:Dr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!G0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=wa[e].toReference,r=wa[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return wa[n].primaries},getTransfer:function(n){return n===Ar?$o:wa[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(wa[e].luminanceCoefficients)}};function Bs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function uc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ws,Au=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ws===void 0&&(ws=Qo("canvas")),ws.width=e.width,ws.height=e.height;let i=ws.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ws}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Bs(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Bs(t[i]/255)*255):t[i]=Bs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},W0=0,el=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Va(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(dc(r[a].image)):s.push(dc(r[a]))}else s=dc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function dc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Au.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var q0=0,ai=class n extends Pr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ir,r=ir,s=Ti,a=as,o=Ci,c=ar,l=n.DEFAULT_ANISOTROPY,u=Ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=Va(),this.name="",this.source=new el(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Of)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zc:e.x=e.x-Math.floor(e.x);break;case ir:e.x=e.x<0?0:1;break;case Jc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zc:e.y=e.y-Math.floor(e.y);break;case ir:e.y=e.y<0?0:1;break;case Jc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=Of;ai.DEFAULT_ANISOTROPY=1;var Yt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],p=c[5],v=c[9],x=c[2],g=c[6],f=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(v+g)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,E=(p+1)/2,D=(f+1)/2,C=(u+h)/4,R=(d+x)/4,U=(v+g)/4;return w>E&&w>D?w<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(w),r=C/i,s=R/i):E>D?E<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),i=C/r,s=U/r):D<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(D),i=R/s,r=U/s),this.set(i,r,s,t),this}let M=Math.sqrt((g-v)*(g-v)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(g-v)/M,this.y=(d-x)/M,this.z=(h-u)/M,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tu=class extends Pr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new ai(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new el(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},or=class extends Tu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},tl=class extends ai{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=fi,this.minFilter=fi,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cu=class extends ai{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=fi,this.minFilter=fi,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ir=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],u=i[r+2],d=i[r+3],h=s[a+0],p=s[a+1],v=s[a+2],x=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=p,e[t+2]=v,e[t+3]=x;return}if(d!==x||c!==h||l!==p||u!==v){let g=1-o,f=c*h+l*p+u*v+d*x,M=f>=0?1:-1,w=1-f*f;if(w>Number.EPSILON){let D=Math.sqrt(w),C=Math.atan2(D,f*M);g=Math.sin(g*C)/D,o=Math.sin(o*C)/D}let E=o*M;if(c=c*g+h*E,l=l*g+p*E,u=u*g+v*E,d=d*g+x*E,g===1-o){let D=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=D,l*=D,u*=D,d*=D}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],c=i[r+1],l=i[r+2],u=i[r+3],d=s[a],h=s[a+1],p=s[a+2],v=s[a+3];return e[t]=o*v+u*d+c*p-l*h,e[t+1]=c*v+u*h+l*d-o*p,e[t+2]=l*v+u*p+o*h-c*d,e[t+3]=u*v-o*d-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(r/2),d=o(s/2),h=c(i/2),p=c(r/2),v=c(s/2);switch(a){case"XYZ":this._x=h*u*d+l*p*v,this._y=l*p*d-h*u*v,this._z=l*u*v+h*p*d,this._w=l*u*d-h*p*v;break;case"YXZ":this._x=h*u*d+l*p*v,this._y=l*p*d-h*u*v,this._z=l*u*v-h*p*d,this._w=l*u*d+h*p*v;break;case"ZXY":this._x=h*u*d-l*p*v,this._y=l*p*d+h*u*v,this._z=l*u*v+h*p*d,this._w=l*u*d-h*p*v;break;case"ZYX":this._x=h*u*d-l*p*v,this._y=l*p*d+h*u*v,this._z=l*u*v-h*p*d,this._w=l*u*d+h*p*v;break;case"YZX":this._x=h*u*d+l*p*v,this._y=l*p*d+h*u*v,this._z=l*u*v-h*p*d,this._w=l*u*d-h*p*v;break;case"XZY":this._x=h*u*d-l*p*v,this._y=l*p*d-h*u*v,this._z=l*u*v+h*p*d,this._w=l*u*d+h*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(u-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Zn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-i*l,this._z=s*u+a*l+i*c-r*o,this._w=a*u-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),d=Math.sin((1-t)*u)/l,h=Math.sin(t*u)/l;return this._w=a*d+this._w*h,this._x=i*d+this._x*h,this._y=r*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ee=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),u=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+c*l+a*d-o*u,this.y=i+c*u+o*l-s*d,this.z=r+c*d+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return hc.copy(this).projectOnVector(e),this.sub(hc)}reflect(e){return this.sub(hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Zn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hc=new ee,Hh=new Ir,pi=class{constructor(e=new ee(1/0,1/0,1/0),t=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Si):Si.fromBufferAttribute(s,a),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xo.copy(i.boundingBox)),xo.applyMatrix4(e.matrixWorld),this.union(xo)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sa),yo.subVectors(this.max,Sa),Ss.subVectors(e.a,Sa),Es.subVectors(e.b,Sa),As.subVectors(e.c,Sa),_r.subVectors(Es,Ss),br.subVectors(As,Es),Jr.subVectors(Ss,As);let t=[0,-_r.z,_r.y,0,-br.z,br.y,0,-Jr.z,Jr.y,_r.z,0,-_r.x,br.z,0,-br.x,Jr.z,0,-Jr.x,-_r.y,_r.x,0,-br.y,br.x,0,-Jr.y,Jr.x,0];return!fc(t,Ss,Es,As,yo)||(t=[1,0,0,0,1,0,0,0,1],!fc(t,Ss,Es,As,yo))?!1:(_o.crossVectors(_r,br),t=[_o.x,_o.y,_o.z],fc(t,Ss,Es,As,yo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},$i=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],Si=new ee,xo=new pi,Ss=new ee,Es=new ee,As=new ee,_r=new ee,br=new ee,Jr=new ee,Sa=new ee,yo=new ee,_o=new ee,Kr=new ee;function fc(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Kr.fromArray(n,s);let o=r.x*Math.abs(Kr.x)+r.y*Math.abs(Kr.y)+r.z*Math.abs(Kr.z),c=e.dot(Kr),l=t.dot(Kr),u=i.dot(Kr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var X0=new pi,Ea=new ee,pc=new ee,Xs=class{constructor(e=new ee,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):X0.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ea.subVectors(e,this.center);let t=Ea.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ea,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ea.copy(e.center).add(pc)),this.expandByPoint(Ea.copy(e.center).sub(pc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Zi=new ee,mc=new ee,bo=new ee,Mr=new ee,gc=new ee,Mo=new ee,vc=new ee,Da=class{constructor(e=new ee,t=new ee(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){mc.copy(e).add(t).multiplyScalar(.5),bo.copy(t).sub(e).normalize(),Mr.copy(this.origin).sub(mc);let s=e.distanceTo(t)*.5,a=-this.direction.dot(bo),o=Mr.dot(this.direction),c=-Mr.dot(bo),l=Mr.lengthSq(),u=Math.abs(1-a*a),d,h,p,v;if(u>0)if(d=a*c-o,h=a*o-c,v=s*u,d>=0)if(h>=-v)if(h<=v){let x=1/u;d*=x,h*=x,p=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+l;else h=-s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+l;else h<=-v?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+h*(h+2*c)+l):h<=v?(d=0,h=Math.min(Math.max(-s,-c),s),p=h*(h+2*c)+l):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+h*(h+2*c)+l);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(mc).addScaledVector(bo,h),p}intersectSphere(e,t){Zi.subVectors(e.center,this.origin);let i=Zi.dot(this.direction),r=Zi.dot(Zi)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,i,r,s){gc.subVectors(t,e),Mo.subVectors(i,e),vc.crossVectors(gc,Mo);let a=this.direction.dot(vc),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Mr.subVectors(this.origin,e);let c=o*this.direction.dot(Mo.crossVectors(Mr,Mo));if(c<0)return null;let l=o*this.direction.dot(gc.cross(Mr));if(l<0||c+l>a)return null;let u=-o*Mr.dot(vc);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class n{constructor(e,t,i,r,s,a,o,c,l,u,d,h,p,v,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,u,d,h,p,v,x,g)}set(e,t,i,r,s,a,o,c,l,u,d,h,p,v,x,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=v,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Ts.setFromMatrixColumn(e,0).length(),s=1/Ts.setFromMatrixColumn(e,1).length(),a=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=a*u,p=a*d,v=o*u,x=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=p+v*l,t[5]=h-x*l,t[9]=-o*c,t[2]=x-h*l,t[6]=v+p*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,p=c*d,v=l*u,x=l*d;t[0]=h+x*o,t[4]=v*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-v,t[6]=x+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,p=c*d,v=l*u,x=l*d;t[0]=h-x*o,t[4]=-a*d,t[8]=v+p*o,t[1]=p+v*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,p=a*d,v=o*u,x=o*d;t[0]=c*u,t[4]=v*l-p,t[8]=h*l+x,t[1]=c*d,t[5]=x*l+h,t[9]=p*l-v,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,p=a*l,v=o*c,x=o*l;t[0]=c*u,t[4]=x-h*d,t[8]=v*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*d+v,t[10]=h-x*d}else if(e.order==="XZY"){let h=a*c,p=a*l,v=o*c,x=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+x,t[5]=a*u,t[9]=p*d-v,t[2]=v*d-p,t[6]=o*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(j0,e,Y0)}lookAt(e,t,i){let r=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),wr.crossVectors(i,ii),wr.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),wr.crossVectors(i,ii)),wr.normalize(),wo.crossVectors(ii,wr),r[0]=wr.x,r[4]=wo.x,r[8]=ii.x,r[1]=wr.y,r[5]=wo.y,r[9]=ii.y,r[2]=wr.z,r[6]=wo.z,r[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],d=i[5],h=i[9],p=i[13],v=i[2],x=i[6],g=i[10],f=i[14],M=i[3],w=i[7],E=i[11],D=i[15],C=r[0],R=r[4],U=r[8],k=r[12],b=r[1],S=r[5],V=r[9],z=r[13],H=r[2],L=r[6],F=r[10],j=r[14],Z=r[3],xe=r[7],de=r[11],ve=r[15];return s[0]=a*C+o*b+c*H+l*Z,s[4]=a*R+o*S+c*L+l*xe,s[8]=a*U+o*V+c*F+l*de,s[12]=a*k+o*z+c*j+l*ve,s[1]=u*C+d*b+h*H+p*Z,s[5]=u*R+d*S+h*L+p*xe,s[9]=u*U+d*V+h*F+p*de,s[13]=u*k+d*z+h*j+p*ve,s[2]=v*C+x*b+g*H+f*Z,s[6]=v*R+x*S+g*L+f*xe,s[10]=v*U+x*V+g*F+f*de,s[14]=v*k+x*z+g*j+f*ve,s[3]=M*C+w*b+E*H+D*Z,s[7]=M*R+w*S+E*L+D*xe,s[11]=M*U+w*V+E*F+D*de,s[15]=M*k+w*z+E*j+D*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],p=e[14],v=e[3],x=e[7],g=e[11],f=e[15];return v*(+s*c*d-r*l*d-s*o*h+i*l*h+r*o*p-i*c*p)+x*(+t*c*p-t*l*h+s*a*h-r*a*p+r*l*u-s*c*u)+g*(+t*l*d-t*o*p-s*a*d+i*a*p+s*o*u-i*l*u)+f*(-r*o*u-t*c*d+t*o*h+r*a*d-i*a*h+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],p=e[11],v=e[12],x=e[13],g=e[14],f=e[15],M=d*g*l-x*h*l+x*c*p-o*g*p-d*c*f+o*h*f,w=v*h*l-u*g*l-v*c*p+a*g*p+u*c*f-a*h*f,E=u*x*l-v*d*l+v*o*p-a*x*p-u*o*f+a*d*f,D=v*d*c-u*x*c-v*o*h+a*x*h+u*o*g-a*d*g,C=t*M+i*w+r*E+s*D;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=M*R,e[1]=(x*h*s-d*g*s-x*r*p+i*g*p+d*r*f-i*h*f)*R,e[2]=(o*g*s-x*c*s+x*r*l-i*g*l-o*r*f+i*c*f)*R,e[3]=(d*c*s-o*h*s-d*r*l+i*h*l+o*r*p-i*c*p)*R,e[4]=w*R,e[5]=(u*g*s-v*h*s+v*r*p-t*g*p-u*r*f+t*h*f)*R,e[6]=(v*c*s-a*g*s-v*r*l+t*g*l+a*r*f-t*c*f)*R,e[7]=(a*h*s-u*c*s+u*r*l-t*h*l-a*r*p+t*c*p)*R,e[8]=E*R,e[9]=(v*d*s-u*x*s-v*i*p+t*x*p+u*i*f-t*d*f)*R,e[10]=(a*x*s-v*o*s+v*i*l-t*x*l-a*i*f+t*o*f)*R,e[11]=(u*o*s-a*d*s-u*i*l+t*d*l+a*i*p-t*o*p)*R,e[12]=D*R,e[13]=(u*x*r-v*d*r+v*i*h-t*x*h-u*i*g+t*d*g)*R,e[14]=(v*o*r-a*x*r-v*i*c+t*x*c+a*i*g-t*o*g)*R,e[15]=(a*d*r-u*o*r+u*i*c-t*d*c-a*i*h+t*o*h)*R,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+i,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,d=o+o,h=s*l,p=s*u,v=s*d,x=a*u,g=a*d,f=o*d,M=c*l,w=c*u,E=c*d,D=i.x,C=i.y,R=i.z;return r[0]=(1-(x+f))*D,r[1]=(p+E)*D,r[2]=(v-w)*D,r[3]=0,r[4]=(p-E)*C,r[5]=(1-(h+f))*C,r[6]=(g+M)*C,r[7]=0,r[8]=(v+w)*R,r[9]=(g-M)*R,r[10]=(1-(h+x))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Ts.set(r[0],r[1],r[2]).length(),a=Ts.set(r[4],r[5],r[6]).length(),o=Ts.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ei.copy(this);let l=1/s,u=1/a,d=1/o;return Ei.elements[0]*=l,Ei.elements[1]*=l,Ei.elements[2]*=l,Ei.elements[4]*=u,Ei.elements[5]*=u,Ei.elements[6]*=u,Ei.elements[8]*=d,Ei.elements[9]*=d,Ei.elements[10]*=d,t.setFromRotationMatrix(Ei),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=sr){let c=this.elements,l=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),h=(i+r)/(i-r),p,v;if(o===sr)p=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===Ko)p=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=sr){let c=this.elements,l=1/(t-e),u=1/(i-r),d=1/(a-s),h=(t+e)*l,p=(i+r)*u,v,x;if(o===sr)v=(a+s)*d,x=-2*d;else if(o===Ko)v=s*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ts=new ee,Ei=new Jt,j0=new ee(0,0,0),Y0=new ee(1,1,1),wr=new ee,wo=new ee,ii=new ee,Gh=new Jt,Wh=new Ir,zi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],d=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Zn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Zn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Zn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Zn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Zn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Gh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zi.DEFAULT_ORDER="XYZ";var Ua=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$0=0,qh=new ee,Cs=new Ir,Ji=new Jt,So=new ee,Aa=new ee,Z0=new ee,J0=new Ir,Xh=new ee(1,0,0),jh=new ee(0,1,0),Yh=new ee(0,0,1),$h={type:"added"},K0={type:"removed"},Rs={type:"childadded",child:null},xc={type:"childremoved",child:null},zn=class n extends Pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Va(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new ee,t=new zi,i=new Ir,r=new ee(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Et}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.premultiply(Cs),this}rotateX(e){return this.rotateOnAxis(Xh,e)}rotateY(e){return this.rotateOnAxis(jh,e)}rotateZ(e){return this.rotateOnAxis(Yh,e)}translateOnAxis(e,t){return qh.copy(e).applyQuaternion(this.quaternion),this.position.add(qh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xh,e)}translateY(e){return this.translateOnAxis(jh,e)}translateZ(e){return this.translateOnAxis(Yh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?So.copy(e):So.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Aa,So,this.up):Ji.lookAt(So,Aa,this.up),this.quaternion.setFromRotationMatrix(Ji),r&&(Ji.extractRotation(r.matrixWorld),Cs.setFromRotationMatrix(Ji),this.quaternion.premultiply(Cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($h),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(K0),xc.child=e,this.dispatchEvent(xc),xc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($h),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,e,Z0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Aa,J0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),p=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=r,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};zn.DEFAULT_UP=new ee(0,1,0);zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ai=new ee,Ki=new ee,yc=new ee,Qi=new ee,Ps=new ee,Is=new ee,Zh=new ee,_c=new ee,bc=new ee,Mc=new ee,wc=new Yt,Sc=new Yt,Ec=new Yt,nr=class n{constructor(e=new ee,t=new ee,i=new ee){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ai.subVectors(e,t),r.cross(Ai);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ai.subVectors(r,t),Ki.subVectors(i,t),yc.subVectors(e,t);let a=Ai.dot(Ai),o=Ai.dot(Ki),c=Ai.dot(yc),l=Ki.dot(Ki),u=Ki.dot(yc),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;let h=1/d,p=(l*c-o*u)*h,v=(a*u-o*c)*h;return s.set(1-p-v,v,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,Qi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Qi.x),c.addScaledVector(a,Qi.y),c.addScaledVector(o,Qi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return wc.setScalar(0),Sc.setScalar(0),Ec.setScalar(0),wc.fromBufferAttribute(e,t),Sc.fromBufferAttribute(e,i),Ec.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(wc,s.x),a.addScaledVector(Sc,s.y),a.addScaledVector(Ec,s.z),a}static isFrontFacing(e,t,i,r){return Ai.subVectors(i,t),Ki.subVectors(e,t),Ai.cross(Ki).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),Ai.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Ps.subVectors(r,i),Is.subVectors(s,i),_c.subVectors(e,i);let c=Ps.dot(_c),l=Is.dot(_c);if(c<=0&&l<=0)return t.copy(i);bc.subVectors(e,r);let u=Ps.dot(bc),d=Is.dot(bc);if(u>=0&&d<=u)return t.copy(r);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(Ps,a);Mc.subVectors(e,s);let p=Ps.dot(Mc),v=Is.dot(Mc);if(v>=0&&p<=v)return t.copy(s);let x=p*l-c*v;if(x<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(i).addScaledVector(Is,o);let g=u*v-p*d;if(g<=0&&d-u>=0&&p-v>=0)return Zh.subVectors(s,r),o=(d-u)/(d-u+(p-v)),t.copy(r).addScaledVector(Zh,o);let f=1/(g+x+h);return a=x*f,o=h*f,t.copy(i).addScaledVector(Ps,a).addScaledVector(Is,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},Eo={h:0,s:0,l:0};function Ac(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Rt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=qt.workingColorSpace){return this.r=e,this.g=t,this.b=i,qt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=qt.workingColorSpace){if(e=k0(e,1),t=Zn(t,0,1),i=Zn(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Ac(a,s,e+1/3),this.g=Ac(a,s,e),this.b=Ac(a,s,e-1/3)}return qt.toWorkingColorSpace(this,r),this}setStyle(e,t=si){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=si){let i=Jf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bs(e.r),this.g=Bs(e.g),this.b=Bs(e.b),this}copyLinearToSRGB(e){return this.r=uc(e.r),this.g=uc(e.g),this.b=uc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=si){return qt.fromWorkingColorSpace(On.copy(this),e),Math.round(Zn(On.r*255,0,255))*65536+Math.round(Zn(On.g*255,0,255))*256+Math.round(Zn(On.b*255,0,255))}getHexString(e=si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qt.workingColorSpace){qt.fromWorkingColorSpace(On.copy(this),t);let i=On.r,r=On.g,s=On.b,a=Math.max(i,r,s),o=Math.min(i,r,s),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=qt.workingColorSpace){return qt.fromWorkingColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=si){qt.fromWorkingColorSpace(On.copy(this),e);let t=On.r,i=On.g,r=On.b;return e!==si?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+t,Sr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Sr),e.getHSL(Eo);let i=lc(Sr.h,Eo.h,t),r=lc(Sr.s,Eo.s,t),s=lc(Sr.l,Eo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new Rt;Rt.NAMES=Jf;var Q0=0,Lr=class extends Pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Va(),this.name="",this.type="Material",this.blending=Os,this.side=Rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bc,this.blendDst=zc,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(i.blending=this.blending),this.side!==Rr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Bc&&(i.blendSrc=this.blendSrc),this.blendDst!==zc&&(i.blendDst=this.blendDst),this.blendEquation!==rs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},oi=class extends Lr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Ff,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var pn=new ee,Ao=new Nt,Ln=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Oh,this.updateRanges=[],this.gpuType=rr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ao.fromBufferAttribute(this,t),Ao.applyMatrix3(e),this.setXY(t,Ao.x,Ao.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ma(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=$n(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ma(t,this.array)),t}setX(e,t){return this.normalized&&(t=$n(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ma(t,this.array)),t}setY(e,t){return this.normalized&&(t=$n(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ma(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$n(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ma(t,this.array)),t}setW(e,t){return this.normalized&&(t=$n(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=$n(t,this.array),i=$n(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=$n(t,this.array),i=$n(i,this.array),r=$n(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=$n(t,this.array),i=$n(i,this.array),r=$n(r,this.array),s=$n(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oh&&(e.usage=this.usage),e}};var nl=class extends Ln{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var il=class extends Ln{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var mn=class extends Ln{constructor(e,t,i){super(new Float32Array(e),t,i)}},ev=0,hi=new Jt,Tc=new zn,Ls=new ee,ri=new pi,Ta=new pi,En=new ee,Vn=class n extends Pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=Va(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zf(e)?il:nl)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Et().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,i){return hi.makeTranslation(e,t,i),this.applyMatrix4(hi),this}scale(e,t,i){return hi.makeScale(e,t,i),this.applyMatrix4(hi),this}lookAt(e){return Tc.lookAt(e),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new mn(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ri.setFromBufferAttribute(s),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ee,1/0);return}if(e){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ta.setFromBufferAttribute(o),this.morphTargetsRelative?(En.addVectors(ri.min,Ta.min),ri.expandByPoint(En),En.addVectors(ri.max,Ta.max),ri.expandByPoint(En)):(ri.expandByPoint(Ta.min),ri.expandByPoint(Ta.max))}ri.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)En.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(En));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)En.fromBufferAttribute(o,l),c&&(Ls.fromBufferAttribute(e,l),En.add(Ls)),r=Math.max(r,i.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ln(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let U=0;U<i.count;U++)o[U]=new ee,c[U]=new ee;let l=new ee,u=new ee,d=new ee,h=new Nt,p=new Nt,v=new Nt,x=new ee,g=new ee;function f(U,k,b){l.fromBufferAttribute(i,U),u.fromBufferAttribute(i,k),d.fromBufferAttribute(i,b),h.fromBufferAttribute(s,U),p.fromBufferAttribute(s,k),v.fromBufferAttribute(s,b),u.sub(l),d.sub(l),p.sub(h),v.sub(h);let S=1/(p.x*v.y-v.x*p.y);isFinite(S)&&(x.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(S),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(S),o[U].add(x),o[k].add(x),o[b].add(x),c[U].add(g),c[k].add(g),c[b].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let U=0,k=M.length;U<k;++U){let b=M[U],S=b.start,V=b.count;for(let z=S,H=S+V;z<H;z+=3)f(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let w=new ee,E=new ee,D=new ee,C=new ee;function R(U){D.fromBufferAttribute(r,U),C.copy(D);let k=o[U];w.copy(k),w.sub(D.multiplyScalar(D.dot(k))).normalize(),E.crossVectors(C,k);let S=E.dot(c[U])<0?-1:1;a.setXYZW(U,w.x,w.y,w.z,S)}for(let U=0,k=M.length;U<k;++U){let b=M[U],S=b.start,V=b.count;for(let z=S,H=S+V;z<H;z+=3)R(e.getX(z+0)),R(e.getX(z+1)),R(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ln(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let r=new ee,s=new ee,a=new ee,o=new ee,c=new ee,l=new ee,u=new ee,d=new ee;if(e)for(let h=0,p=e.count;h<p;h+=3){let v=e.getX(h+0),x=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(i,v),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),o.add(u),c.add(u),l.add(u),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)En.fromBufferAttribute(e,t),En.normalize(),e.setXYZ(t,En.x,En.y,En.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u),p=0,v=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*u;for(let f=0;f<u;f++)h[v++]=l[p++]}return new Ln(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,i);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let u=0,d=l.length;u<d;u++){let h=l[u],p=e(h,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let p=l[d];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],d=s[l];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jh=new Jt,Qr=new Da,To=new Xs,Kh=new ee,Co=new ee,Ro=new ee,Po=new ee,Cc=new ee,Io=new ee,Qh=new ee,Lo=new ee,Xt=class extends zn{constructor(e=new Vn,t=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Io.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=o[c],d=s[c];u!==0&&(Cc.fromBufferAttribute(d,e),a?Io.addScaledVector(Cc,u):Io.addScaledVector(Cc.sub(t),u))}t.add(Io)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(s),Qr.copy(e.ray).recast(e.near),!(To.containsPoint(Qr.origin)===!1&&(Qr.intersectSphere(To,Kh)===null||Qr.origin.distanceToSquared(Kh)>(e.far-e.near)**2))&&(Jh.copy(s).invert(),Qr.copy(e.ray).applyMatrix4(Jh),!(i.boundingBox!==null&&Qr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qr)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,x=h.length;v<x;v++){let g=h[v],f=a[g.materialIndex],M=Math.max(g.start,p.start),w=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let E=M,D=w;E<D;E+=3){let C=o.getX(E),R=o.getX(E+1),U=o.getX(E+2);r=Do(this,f,e,i,l,u,d,C,R,U),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let v=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=v,f=x;g<f;g+=3){let M=o.getX(g),w=o.getX(g+1),E=o.getX(g+2);r=Do(this,a,e,i,l,u,d,M,w,E),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,x=h.length;v<x;v++){let g=h[v],f=a[g.materialIndex],M=Math.max(g.start,p.start),w=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let E=M,D=w;E<D;E+=3){let C=E,R=E+1,U=E+2;r=Do(this,f,e,i,l,u,d,C,R,U),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let v=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let g=v,f=x;g<f;g+=3){let M=g,w=g+1,E=g+2;r=Do(this,a,e,i,l,u,d,M,w,E),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function tv(n,e,t,i,r,s,a,o){let c;if(e.side===Bn?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===Rr,o),c===null)return null;Lo.copy(o),Lo.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Lo);return l<t.near||l>t.far?null:{distance:l,point:Lo.clone(),object:n}}function Do(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,Co),n.getVertexPosition(c,Ro),n.getVertexPosition(l,Po);let u=tv(n,e,t,i,Co,Ro,Po,Qh);if(u){let d=new ee;nr.getBarycoord(Qh,Co,Ro,Po,d),r&&(u.uv=nr.getInterpolatedAttribute(r,o,c,l,d,new Nt)),s&&(u.uv1=nr.getInterpolatedAttribute(s,o,c,l,d,new Nt)),a&&(u.normal=nr.getInterpolatedAttribute(a,o,c,l,d,new ee),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new ee,materialIndex:0};nr.getNormal(Co,Ro,Po,h.normal),u.face=h,u.barycoord=d}return u}var ls=class n extends Vn{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],u=[],d=[],h=0,p=0;v("z","y","x",-1,-1,i,t,e,a,s,0),v("z","y","x",1,-1,i,t,-e,a,s,1),v("x","z","y",1,1,e,i,t,r,a,2),v("x","z","y",1,-1,e,i,-t,r,a,3),v("x","y","z",1,-1,e,t,i,r,s,4),v("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new mn(l,3)),this.setAttribute("normal",new mn(u,3)),this.setAttribute("uv",new mn(d,2));function v(x,g,f,M,w,E,D,C,R,U,k){let b=E/R,S=D/U,V=E/2,z=D/2,H=C/2,L=R+1,F=U+1,j=0,Z=0,xe=new ee;for(let de=0;de<F;de++){let ve=de*S-z;for(let K=0;K<L;K++){let J=K*b-V;xe[x]=J*M,xe[g]=ve*w,xe[f]=H,l.push(xe.x,xe.y,xe.z),xe[x]=0,xe[g]=0,xe[f]=C>0?1:-1,u.push(xe.x,xe.y,xe.z),d.push(K/R),d.push(1-de/U),j+=1}}for(let de=0;de<U;de++)for(let ve=0;ve<R;ve++){let K=h+ve+L*de,J=h+ve+L*(de+1),q=h+(ve+1)+L*(de+1),$=h+(ve+1)+L*de;c.push(K,J,$),c.push(J,q,$),Z+=6}o.addGroup(p,Z,k),p+=Z,h+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function js(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Wn(n){let e={};for(let t=0;t<n.length;t++){let i=js(n[t]);for(let r in i)e[r]=i[r]}return e}function nv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Kf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qt.workingColorSpace}var iv={clone:js,merge:Wn},rv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vi=class extends Lr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rv,this.fragmentShader=sv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=nv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},rl=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=sr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Er=new ee,ef=new Nt,tf=new Nt,Jn=class extends rl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Eu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Eu*2*Math.atan(Math.tan(oc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Er.x,Er.y).multiplyScalar(-e/Er.z),Er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Er.x,Er.y).multiplyScalar(-e/Er.z)}getViewSize(e,t){return this.getViewBounds(e,ef,tf),t.subVectors(tf,ef)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ds=-90,Us=1,Ru=class extends zn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Jn(Ds,Us,e,t);r.layers=this.layers,this.add(r);let s=new Jn(Ds,Us,e,t);s.layers=this.layers,this.add(s);let a=new Jn(Ds,Us,e,t);a.layers=this.layers,this.add(a);let o=new Jn(Ds,Us,e,t);o.layers=this.layers,this.add(o);let c=new Jn(Ds,Us,e,t);c.layers=this.layers,this.add(c);let l=new Jn(Ds,Us,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===sr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ko)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},sl=class extends ai{constructor(e,t,i,r,s,a,o,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Hs,super(e,t,i,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pu=class extends or{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new sl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ti}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ls(5,5,5),s=new Vi({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bn,blending:Tr});s.uniforms.tEquirect.value=t;let a=new Xt(r,s),o=t.minFilter;return t.minFilter===as&&(t.minFilter=Ti),new Ru(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},Rc=new ee,av=new ee,ov=new Et,tr=class{constructor(e=new ee(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Rc.subVectors(i,t).cross(av.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Rc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ov.getNormalMatrix(e),r=this.coplanarPoint(Rc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},es=new Xs,Uo=new ee,Na=class{constructor(e=new tr,t=new tr,i=new tr,r=new tr,s=new tr,a=new tr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=sr){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],c=r[3],l=r[4],u=r[5],d=r[6],h=r[7],p=r[8],v=r[9],x=r[10],g=r[11],f=r[12],M=r[13],w=r[14],E=r[15];if(i[0].setComponents(c-s,h-l,g-p,E-f).normalize(),i[1].setComponents(c+s,h+l,g+p,E+f).normalize(),i[2].setComponents(c+a,h+u,g+v,E+M).normalize(),i[3].setComponents(c-a,h-u,g-v,E-M).normalize(),i[4].setComponents(c-o,h-d,g-x,E-w).normalize(),t===sr)i[5].setComponents(c+o,h+d,g+x,E+w).normalize();else if(t===Ko)i[5].setComponents(o,d,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){return es.center.set(0,0,0),es.radius=.7071067811865476,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Uo.x=r.normal.x>0?e.max.x:e.min.x,Uo.y=r.normal.y>0?e.max.y:e.min.y,Uo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Qf(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function lv(n){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,d=l.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let u=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,u);else{d.sort((p,v)=>p.start-v.start);let h=0;for(let p=1;p<d.length;p++){let v=d[h],x=d[p];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++h,d[h]=x)}d.length=h+1;for(let p=0,v=d.length;p<v;p++){let x=d[p];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var Ys=class n extends Vn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,u=c+1,d=e/o,h=t/c,p=[],v=[],x=[],g=[];for(let f=0;f<u;f++){let M=f*h-a;for(let w=0;w<l;w++){let E=w*d-s;v.push(E,-M,0),x.push(0,0,1),g.push(w/o),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let M=0;M<o;M++){let w=M+l*f,E=M+l*(f+1),D=M+1+l*(f+1),C=M+1+l*f;p.push(w,E,C),p.push(E,D,C)}this.setIndex(p),this.setAttribute("position",new mn(v,3)),this.setAttribute("normal",new mn(x,3)),this.setAttribute("uv",new mn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},cv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uv=`#ifdef USE_ALPHAHASH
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
#endif`,dv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mv=`#ifdef USE_AOMAP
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
#endif`,gv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vv=`#ifdef USE_BATCHING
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
#endif`,xv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_v=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mv=`#ifdef USE_IRIDESCENCE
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
#endif`,wv=`#ifdef USE_BUMPMAP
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
#endif`,Sv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Av=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Iv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lv=`#define PI 3.141592653589793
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
} // validated`,Dv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Uv=`vec3 transformedNormal = objectNormal;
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
#endif`,Nv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ov=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bv="gl_FragColor = linearToOutputTexel( gl_FragColor );",zv=`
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
}`,Vv=`#ifdef USE_ENVMAP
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
#endif`,Hv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gv=`#ifdef USE_ENVMAP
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
#endif`,Wv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qv=`#ifdef USE_ENVMAP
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
#endif`,Xv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$v=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zv=`#ifdef USE_GRADIENTMAP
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
}`,Jv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ex=`uniform bool receiveShadow;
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
#endif`,tx=`#ifdef USE_ENVMAP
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
#endif`,nx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ax=`PhysicalMaterial material;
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
#endif`,ox=`struct PhysicalMaterial {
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
}`,lx=`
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
#endif`,cx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ux=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,px=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xx=`#if defined( USE_POINTS_UV )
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
#endif`,yx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ex=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ax=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Px=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ix=`#ifdef USE_NORMALMAP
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
#endif`,Lx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ux=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ox=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jx=`float getShadowMask() {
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
}`,Yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$x=`#ifdef USE_SKINNING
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
#endif`,Zx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jx=`#ifdef USE_SKINNING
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
#endif`,Kx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ey=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ty=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ny=`#ifdef USE_TRANSMISSION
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
#endif`,iy=`#ifdef USE_TRANSMISSION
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
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ly=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cy=`uniform sampler2D t2D;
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
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,py=`#include <common>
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
}`,my=`#if DEPTH_PACKING == 3200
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
}`,gy=`#define DISTANCE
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
}`,vy=`#define DISTANCE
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
}`,xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_y=`uniform float scale;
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
}`,by=`uniform vec3 diffuse;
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
}`,My=`#include <common>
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
}`,wy=`uniform vec3 diffuse;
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
}`,Sy=`#define LAMBERT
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
}`,Ey=`#define LAMBERT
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
}`,Ay=`#define MATCAP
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
}`,Ty=`#define MATCAP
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
}`,Cy=`#define NORMAL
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
}`,Ry=`#define NORMAL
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
}`,Py=`#define PHONG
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
}`,Iy=`#define PHONG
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
}`,Ly=`#define STANDARD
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
}`,Dy=`#define STANDARD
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
}`,Uy=`#define TOON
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
}`,Ny=`#define TOON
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
}`,Fy=`uniform float size;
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
}`,Oy=`uniform vec3 diffuse;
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
}`,ky=`#include <common>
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
}`,By=`uniform vec3 color;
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
}`,zy=`uniform float rotation;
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
}`,Vy=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:cv,alphahash_pars_fragment:uv,alphamap_fragment:dv,alphamap_pars_fragment:hv,alphatest_fragment:fv,alphatest_pars_fragment:pv,aomap_fragment:mv,aomap_pars_fragment:gv,batching_pars_vertex:vv,batching_vertex:xv,begin_vertex:yv,beginnormal_vertex:_v,bsdfs:bv,iridescence_fragment:Mv,bumpmap_pars_fragment:wv,clipping_planes_fragment:Sv,clipping_planes_pars_fragment:Ev,clipping_planes_pars_vertex:Av,clipping_planes_vertex:Tv,color_fragment:Cv,color_pars_fragment:Rv,color_pars_vertex:Pv,color_vertex:Iv,common:Lv,cube_uv_reflection_fragment:Dv,defaultnormal_vertex:Uv,displacementmap_pars_vertex:Nv,displacementmap_vertex:Fv,emissivemap_fragment:Ov,emissivemap_pars_fragment:kv,colorspace_fragment:Bv,colorspace_pars_fragment:zv,envmap_fragment:Vv,envmap_common_pars_fragment:Hv,envmap_pars_fragment:Gv,envmap_pars_vertex:Wv,envmap_physical_pars_fragment:tx,envmap_vertex:qv,fog_vertex:Xv,fog_pars_vertex:jv,fog_fragment:Yv,fog_pars_fragment:$v,gradientmap_pars_fragment:Zv,lightmap_pars_fragment:Jv,lights_lambert_fragment:Kv,lights_lambert_pars_fragment:Qv,lights_pars_begin:ex,lights_toon_fragment:nx,lights_toon_pars_fragment:ix,lights_phong_fragment:rx,lights_phong_pars_fragment:sx,lights_physical_fragment:ax,lights_physical_pars_fragment:ox,lights_fragment_begin:lx,lights_fragment_maps:cx,lights_fragment_end:ux,logdepthbuf_fragment:dx,logdepthbuf_pars_fragment:hx,logdepthbuf_pars_vertex:fx,logdepthbuf_vertex:px,map_fragment:mx,map_pars_fragment:gx,map_particle_fragment:vx,map_particle_pars_fragment:xx,metalnessmap_fragment:yx,metalnessmap_pars_fragment:_x,morphinstance_vertex:bx,morphcolor_vertex:Mx,morphnormal_vertex:wx,morphtarget_pars_vertex:Sx,morphtarget_vertex:Ex,normal_fragment_begin:Ax,normal_fragment_maps:Tx,normal_pars_fragment:Cx,normal_pars_vertex:Rx,normal_vertex:Px,normalmap_pars_fragment:Ix,clearcoat_normal_fragment_begin:Lx,clearcoat_normal_fragment_maps:Dx,clearcoat_pars_fragment:Ux,iridescence_pars_fragment:Nx,opaque_fragment:Fx,packing:Ox,premultiplied_alpha_fragment:kx,project_vertex:Bx,dithering_fragment:zx,dithering_pars_fragment:Vx,roughnessmap_fragment:Hx,roughnessmap_pars_fragment:Gx,shadowmap_pars_fragment:Wx,shadowmap_pars_vertex:qx,shadowmap_vertex:Xx,shadowmask_pars_fragment:jx,skinbase_vertex:Yx,skinning_pars_vertex:$x,skinning_vertex:Zx,skinnormal_vertex:Jx,specularmap_fragment:Kx,specularmap_pars_fragment:Qx,tonemapping_fragment:ey,tonemapping_pars_fragment:ty,transmission_fragment:ny,transmission_pars_fragment:iy,uv_pars_fragment:ry,uv_pars_vertex:sy,uv_vertex:ay,worldpos_vertex:oy,background_vert:ly,background_frag:cy,backgroundCube_vert:uy,backgroundCube_frag:dy,cube_vert:hy,cube_frag:fy,depth_vert:py,depth_frag:my,distanceRGBA_vert:gy,distanceRGBA_frag:vy,equirect_vert:xy,equirect_frag:yy,linedashed_vert:_y,linedashed_frag:by,meshbasic_vert:My,meshbasic_frag:wy,meshlambert_vert:Sy,meshlambert_frag:Ey,meshmatcap_vert:Ay,meshmatcap_frag:Ty,meshnormal_vert:Cy,meshnormal_frag:Ry,meshphong_vert:Py,meshphong_frag:Iy,meshphysical_vert:Ly,meshphysical_frag:Dy,meshtoon_vert:Uy,meshtoon_frag:Ny,points_vert:Fy,points_frag:Oy,shadow_vert:ky,shadow_frag:By,sprite_vert:zy,sprite_frag:Vy},qe={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},envMapRotation:{value:new Et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},ki={basic:{uniforms:Wn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:Wn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Rt(0)}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:Wn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:Wn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:Wn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Rt(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:Wn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:Wn([qe.points,qe.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:Wn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:Wn([qe.common,qe.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:Wn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:Wn([qe.sprite,qe.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Et}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distanceRGBA:{uniforms:Wn([qe.common,qe.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distanceRGBA_vert,fragmentShader:St.distanceRGBA_frag},shadow:{uniforms:Wn([qe.lights,qe.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};ki.physical={uniforms:Wn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var No={r:0,b:0,g:0},ts=new zi,Hy=new Jt;function Gy(n,e,t,i,r,s,a){let o=new Rt(0),c=s===!0?0:1,l,u,d=null,h=0,p=null;function v(M){let w=M.isScene===!0?M.background:null;return w&&w.isTexture&&(w=(M.backgroundBlurriness>0?t:e).get(w)),w}function x(M){let w=!1,E=v(M);E===null?f(o,c):E&&E.isColor&&(f(E,1),w=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,w){let E=v(w);E&&(E.isCubeTexture||E.mapping===gl)?(u===void 0&&(u=new Xt(new ls(1,1,1),new Vi({name:"BackgroundCubeMaterial",uniforms:js(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ts.copy(w.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Hy.makeRotationFromEuler(ts)),u.material.toneMapped=qt.getTransfer(E.colorSpace)!==Qt,(d!==E||h!==E.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,d=E,h=E.version,p=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Xt(new Ys(2,2),new Vi({name:"BackgroundMaterial",uniforms:js(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Rr,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=qt.getTransfer(E.colorSpace)!==Qt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||h!==E.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,d=E,h=E.version,p=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function f(M,w){M.getRGB(No,Kf(n)),i.buffers.color.setClear(No.r,No.g,No.b,w,a)}return{getClearColor:function(){return o},setClearColor:function(M,w=1){o.set(M),c=w,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,f(o,c)},render:x,addToRenderList:g}}function Wy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,a=!1;function o(b,S,V,z,H){let L=!1,F=d(z,V,S);s!==F&&(s=F,l(s.object)),L=p(b,z,V,H),L&&v(b,z,V,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,E(b,S,V,z),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function d(b,S,V){let z=V.wireframe===!0,H=i[b.id];H===void 0&&(H={},i[b.id]=H);let L=H[S.id];L===void 0&&(L={},H[S.id]=L);let F=L[z];return F===void 0&&(F=h(c()),L[z]=F),F}function h(b){let S=[],V=[],z=[];for(let H=0;H<t;H++)S[H]=0,V[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:V,attributeDivisors:z,object:b,attributes:{},index:null}}function p(b,S,V,z){let H=s.attributes,L=S.attributes,F=0,j=V.getAttributes();for(let Z in j)if(j[Z].location>=0){let de=H[Z],ve=L[Z];if(ve===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(ve=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(ve=b.instanceColor)),de===void 0||de.attribute!==ve||ve&&de.data!==ve.data)return!0;F++}return s.attributesNum!==F||s.index!==z}function v(b,S,V,z){let H={},L=S.attributes,F=0,j=V.getAttributes();for(let Z in j)if(j[Z].location>=0){let de=L[Z];de===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(de=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(de=b.instanceColor));let ve={};ve.attribute=de,de&&de.data&&(ve.data=de.data),H[Z]=ve,F++}s.attributes=H,s.attributesNum=F,s.index=z}function x(){let b=s.newAttributes;for(let S=0,V=b.length;S<V;S++)b[S]=0}function g(b){f(b,0)}function f(b,S){let V=s.newAttributes,z=s.enabledAttributes,H=s.attributeDivisors;V[b]=1,z[b]===0&&(n.enableVertexAttribArray(b),z[b]=1),H[b]!==S&&(n.vertexAttribDivisor(b,S),H[b]=S)}function M(){let b=s.newAttributes,S=s.enabledAttributes;for(let V=0,z=S.length;V<z;V++)S[V]!==b[V]&&(n.disableVertexAttribArray(V),S[V]=0)}function w(b,S,V,z,H,L,F){F===!0?n.vertexAttribIPointer(b,S,V,H,L):n.vertexAttribPointer(b,S,V,z,H,L)}function E(b,S,V,z){x();let H=z.attributes,L=V.getAttributes(),F=S.defaultAttributeValues;for(let j in L){let Z=L[j];if(Z.location>=0){let xe=H[j];if(xe===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(xe=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(xe=b.instanceColor)),xe!==void 0){let de=xe.normalized,ve=xe.itemSize,K=e.get(xe);if(K===void 0)continue;let J=K.buffer,q=K.type,$=K.bytesPerElement,ae=q===n.INT||q===n.UNSIGNED_INT||xe.gpuType===id;if(xe.isInterleavedBufferAttribute){let fe=xe.data,we=fe.stride,Ae=xe.offset;if(fe.isInstancedInterleavedBuffer){for(let Ce=0;Ce<Z.locationSize;Ce++)f(Z.location+Ce,fe.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ce=0;Ce<Z.locationSize;Ce++)g(Z.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Ce=0;Ce<Z.locationSize;Ce++)w(Z.location+Ce,ve/Z.locationSize,q,de,we*$,(Ae+ve/Z.locationSize*Ce)*$,ae)}else{if(xe.isInstancedBufferAttribute){for(let fe=0;fe<Z.locationSize;fe++)f(Z.location+fe,xe.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let fe=0;fe<Z.locationSize;fe++)g(Z.location+fe);n.bindBuffer(n.ARRAY_BUFFER,J);for(let fe=0;fe<Z.locationSize;fe++)w(Z.location+fe,ve/Z.locationSize,q,de,ve*$,ve/Z.locationSize*fe*$,ae)}}else if(F!==void 0){let de=F[j];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(Z.location,de);break;case 3:n.vertexAttrib3fv(Z.location,de);break;case 4:n.vertexAttrib4fv(Z.location,de);break;default:n.vertexAttrib1fv(Z.location,de)}}}}M()}function D(){U();for(let b in i){let S=i[b];for(let V in S){let z=S[V];for(let H in z)u(z[H].object),delete z[H];delete S[V]}delete i[b]}}function C(b){if(i[b.id]===void 0)return;let S=i[b.id];for(let V in S){let z=S[V];for(let H in z)u(z[H].object),delete z[H];delete S[V]}delete i[b.id]}function R(b){for(let S in i){let V=i[S];if(V[b.id]===void 0)continue;let z=V[b.id];for(let H in z)u(z[H].object),delete z[H];delete V[b.id]}}function U(){k(),a=!0,s!==r&&(s=r,l(s.object))}function k(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:U,resetDefaultState:k,dispose:D,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function qy(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function a(l,u,d){d!==0&&(n.drawArraysInstanced(i,l,u,d),t.update(u,i,d))}function o(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let p=0;for(let v=0;v<d;v++)p+=u[v];t.update(p,i,1)}function c(l,u,d,h){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<l.length;v++)a(l[v],u[v],h[v]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,u,0,h,0,d);let v=0;for(let x=0;x<d;x++)v+=u[x];for(let x=0;x<h.length;x++)t.update(v,i,h[x])}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Xy(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==Ci&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let U=R===za&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ar&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==rr&&!U)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(h===!0){let R=e.get("EXT_clip_control");R.clipControlEXT(R.LOWER_LEFT_EXT,R.ZERO_TO_ONE_EXT)}let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=v>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:E,vertexTextures:D,maxSamples:C}}function jy(n){let e=this,t=null,i=0,r=!1,s=!1,a=new tr,o=new Et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||i!==0||r;return r=h,i=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){let v=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,f=n.get(d);if(!r||v===null||v.length===0||s&&!g)s?u(null):l();else{let M=s?0:i,w=M*4,E=f.clippingState||null;c.value=E,E=u(v,h,w,p);for(let D=0;D!==w;++D)E[D]=t[D];f.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,p,v){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,v!==!0||g===null){let f=p+x*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<f)&&(g=new Float32Array(f));for(let w=0,E=p;w!==x;++w,E+=4)a.copy(d[w]).applyMatrix4(M,o),a.normal.toArray(g,E),g[E+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Yy(n){let e=new WeakMap;function t(a,o){return o===Yc?a.mapping=Hs:o===$c&&(a.mapping=Gs),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Yc||o===$c)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Pu(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var $s=class extends rl{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fs=4,nf=[.125,.215,.35,.446,.526,.582],ss=20,Pc=new $s,rf=new Rt,Ic=null,Lc=0,Dc=0,Uc=!1,is=(1+Math.sqrt(5))/2,Ns=1/is,sf=[new ee(-is,Ns,0),new ee(is,Ns,0),new ee(-Ns,0,is),new ee(Ns,0,is),new ee(0,is,-Ns),new ee(0,is,Ns),new ee(-1,1,-1),new ee(1,1,-1),new ee(-1,1,1),new ee(1,1,1)],Zs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Ic=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ic,Lc,Dc),this._renderer.xr.enabled=Uc,e.scissorTest=!1,Fo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hs||e.mapping===Gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ic=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ti,minFilter:Ti,generateMipmaps:!1,type:za,format:Ci,colorSpace:Dr,depthBuffer:!1},r=af(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=af(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$y(s)),this._blurMaterial=Zy(s,e,t)}return r}_compileMaterial(e){let t=new Xt(this._lodPlanes[0],e);this._renderer.compile(t,Pc)}_sceneToCubeUV(e,t,i,r){let o=new Jn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(rf),u.toneMapping=Cr,u.autoClear=!1;let p=new oi({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1}),v=new Xt(new ls,p),x=!1,g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,x=!0):(p.color.copy(rf),x=!0);for(let f=0;f<6;f++){let M=f%3;M===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):M===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let w=this._cubeSize;Fo(r,M*w,f>2?w:0,w,w),u.setRenderTarget(r),x&&u.render(v,o),u.render(e,o)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Hs||e.mapping===Gs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=of());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Xt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;Fo(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Pc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=sf[(r-s-1)%sf.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Xt(this._lodPlanes[r],l),h=l.uniforms,p=this._sizeLods[i]-1,v=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ss-1),x=s/v,g=isFinite(s)?1+Math.floor(u*x):ss;g>ss&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ss}`);let f=[],M=0;for(let R=0;R<ss;++R){let U=R/x,k=Math.exp(-U*U/2);f.push(k),R===0?M+=k:R<g&&(M+=2*k)}for(let R=0;R<f.length;R++)f[R]=f[R]/M;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:w}=this;h.dTheta.value=v,h.mipInt.value=w-i;let E=this._sizeLods[r],D=3*E*(r>w-Fs?r-w+Fs:0),C=4*(this._cubeSize-E);Fo(t,D,C,3*E,2*E),c.setRenderTarget(t),c.render(d,Pc)}};function $y(n){let e=[],t=[],i=[],r=n,s=n-Fs+1+nf.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>n-Fs?c=nf[a-n+Fs-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,v=6,x=3,g=2,f=1,M=new Float32Array(x*v*p),w=new Float32Array(g*v*p),E=new Float32Array(f*v*p);for(let C=0;C<p;C++){let R=C%3*2/3-1,U=C>2?0:-1,k=[R,U,0,R+2/3,U,0,R+2/3,U+1,0,R,U,0,R+2/3,U+1,0,R,U+1,0];M.set(k,x*v*C),w.set(h,g*v*C);let b=[C,C,C,C,C,C];E.set(b,f*v*C)}let D=new Vn;D.setAttribute("position",new Ln(M,x)),D.setAttribute("uv",new Ln(w,g)),D.setAttribute("faceIndex",new Ln(E,f)),e.push(D),r>Fs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function af(n,e,t){let i=new or(n,e,t);return i.texture.mapping=gl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fo(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Zy(n,e,t){let i=new Float32Array(ss),r=new ee(0,1,0);return new Vi({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ud(),fragmentShader:`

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
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function of(){return new Vi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ud(),fragmentShader:`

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
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function lf(){return new Vi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ud(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function ud(){return`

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
	`}function Jy(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===Yc||c===$c,u=c===Hs||c===Gs;if(l||u){let d=e.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Zs(n)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return l&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new Zs(n)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function r(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Ky(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&jo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Qy(n,e,t,i){let r={},s=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let v in h.attributes)e.remove(h.attributes[v]);for(let v in h.morphAttributes){let x=h.morphAttributes[v];for(let g=0,f=x.length;g<f;g++)e.remove(x[g])}h.removeEventListener("dispose",a),delete r[h.id];let p=s.get(h);p&&(e.remove(p),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function c(d){let h=d.attributes;for(let v in h)e.update(h[v],n.ARRAY_BUFFER);let p=d.morphAttributes;for(let v in p){let x=p[v];for(let g=0,f=x.length;g<f;g++)e.update(x[g],n.ARRAY_BUFFER)}}function l(d){let h=[],p=d.index,v=d.attributes.position,x=0;if(p!==null){let M=p.array;x=p.version;for(let w=0,E=M.length;w<E;w+=3){let D=M[w+0],C=M[w+1],R=M[w+2];h.push(D,C,C,R,R,D)}}else if(v!==void 0){let M=v.array;x=v.version;for(let w=0,E=M.length/3-1;w<E;w+=3){let D=w+0,C=w+1,R=w+2;h.push(D,C,C,R,R,D)}}else return;let g=new(Zf(h)?il:nl)(h,1);g.version=x;let f=s.get(d);f&&e.remove(f),s.set(d,g)}function u(d){let h=s.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&l(d)}else l(d);return s.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function e_(n,e,t){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function c(h,p){n.drawElements(i,p,s,h*a),t.update(p,i,1)}function l(h,p,v){v!==0&&(n.drawElementsInstanced(i,p,s,h*a,v),t.update(p,i,v))}function u(h,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,h,0,v);let g=0;for(let f=0;f<v;f++)g+=p[f];t.update(g,i,1)}function d(h,p,v,x){if(v===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<h.length;f++)l(h[f]/a,p[f],x[f]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,s,h,0,x,0,v);let f=0;for(let M=0;M<v;M++)f+=p[M];for(let M=0;M<x.length;M++)t.update(f,i,x[M])}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function t_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function n_(n,e,t){let i=new WeakMap,r=new Yt;function s(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let k=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",k)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],w=0;p===!0&&(w=1),v===!0&&(w=2),x===!0&&(w=3);let E=o.attributes.position.count*w,D=1;E>e.maxTextureSize&&(D=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let C=new Float32Array(E*D*4*d),R=new tl(C,E,D,d);R.type=rr,R.needsUpdate=!0;let U=w*4;for(let b=0;b<d;b++){let S=g[b],V=f[b],z=M[b],H=E*D*4*b;for(let L=0;L<S.count;L++){let F=L*U;p===!0&&(r.fromBufferAttribute(S,L),C[H+F+0]=r.x,C[H+F+1]=r.y,C[H+F+2]=r.z,C[H+F+3]=0),v===!0&&(r.fromBufferAttribute(V,L),C[H+F+4]=r.x,C[H+F+5]=r.y,C[H+F+6]=r.z,C[H+F+7]=0),x===!0&&(r.fromBufferAttribute(z,L),C[H+F+8]=r.x,C[H+F+9]=r.y,C[H+F+10]=r.z,C[H+F+11]=z.itemSize===4?r.w:1)}}h={count:d,texture:R,size:new Nt(E,D)},i.set(o,h),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let v=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function i_(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==l&&(e.update(d),r.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==l&&(h.update(),r.set(h,l))}return d}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var al=class extends ai{constructor(e,t,i,r,s,a,o,c,l,u=ks){if(u!==ks&&u!==qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===ks&&(i=os),i===void 0&&u===qs&&(i=Ws),super(null,r,s,a,o,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:fi,this.minFilter=c!==void 0?c:fi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ep=new ai,cf=new al(1,1),tp=new tl,np=new Cu,ip=new sl,uf=[],df=[],hf=new Float32Array(16),ff=new Float32Array(9),pf=new Float32Array(4);function ea(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=uf[r];if(s===void 0&&(s=new Float32Array(r),uf[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function bn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function xl(n,e){let t=df[e];t===void 0&&(t=new Int32Array(e),df[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function r_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function s_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2fv(this.addr,e),Mn(t,e)}}function a_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;n.uniform3fv(this.addr,e),Mn(t,e)}}function o_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4fv(this.addr,e),Mn(t,e)}}function l_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Mn(t,e)}else{if(bn(t,i))return;pf.set(i),n.uniformMatrix2fv(this.addr,!1,pf),Mn(t,i)}}function c_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Mn(t,e)}else{if(bn(t,i))return;ff.set(i),n.uniformMatrix3fv(this.addr,!1,ff),Mn(t,i)}}function u_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(bn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Mn(t,e)}else{if(bn(t,i))return;hf.set(i),n.uniformMatrix4fv(this.addr,!1,hf),Mn(t,i)}}function d_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function h_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2iv(this.addr,e),Mn(t,e)}}function f_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3iv(this.addr,e),Mn(t,e)}}function p_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4iv(this.addr,e),Mn(t,e)}}function m_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function g_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;n.uniform2uiv(this.addr,e),Mn(t,e)}}function v_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;n.uniform3uiv(this.addr,e),Mn(t,e)}}function x_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;n.uniform4uiv(this.addr,e),Mn(t,e)}}function y_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(cf.compareFunction=$f,s=cf):s=ep,t.setTexture2D(e||s,r)}function __(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||np,r)}function b_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||ip,r)}function M_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||tp,r)}function w_(n){switch(n){case 5126:return r_;case 35664:return s_;case 35665:return a_;case 35666:return o_;case 35674:return l_;case 35675:return c_;case 35676:return u_;case 5124:case 35670:return d_;case 35667:case 35671:return h_;case 35668:case 35672:return f_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return v_;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return M_}}function S_(n,e){n.uniform1fv(this.addr,e)}function E_(n,e){let t=ea(e,this.size,2);n.uniform2fv(this.addr,t)}function A_(n,e){let t=ea(e,this.size,3);n.uniform3fv(this.addr,t)}function T_(n,e){let t=ea(e,this.size,4);n.uniform4fv(this.addr,t)}function C_(n,e){let t=ea(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function R_(n,e){let t=ea(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function P_(n,e){let t=ea(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function I_(n,e){n.uniform1iv(this.addr,e)}function L_(n,e){n.uniform2iv(this.addr,e)}function D_(n,e){n.uniform3iv(this.addr,e)}function U_(n,e){n.uniform4iv(this.addr,e)}function N_(n,e){n.uniform1uiv(this.addr,e)}function F_(n,e){n.uniform2uiv(this.addr,e)}function O_(n,e){n.uniform3uiv(this.addr,e)}function k_(n,e){n.uniform4uiv(this.addr,e)}function B_(n,e,t){let i=this.cache,r=e.length,s=xl(t,r);bn(i,s)||(n.uniform1iv(this.addr,s),Mn(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||ep,s[a])}function z_(n,e,t){let i=this.cache,r=e.length,s=xl(t,r);bn(i,s)||(n.uniform1iv(this.addr,s),Mn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||np,s[a])}function V_(n,e,t){let i=this.cache,r=e.length,s=xl(t,r);bn(i,s)||(n.uniform1iv(this.addr,s),Mn(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||ip,s[a])}function H_(n,e,t){let i=this.cache,r=e.length,s=xl(t,r);bn(i,s)||(n.uniform1iv(this.addr,s),Mn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||tp,s[a])}function G_(n){switch(n){case 5126:return S_;case 35664:return E_;case 35665:return A_;case 35666:return T_;case 35674:return C_;case 35675:return R_;case 35676:return P_;case 5124:case 35670:return I_;case 35667:case 35671:return L_;case 35668:case 35672:return D_;case 35669:case 35673:return U_;case 5125:return N_;case 36294:return F_;case 36295:return O_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return z_;case 35680:case 36300:case 36308:case 36293:return V_;case 36289:case 36303:case 36311:case 36292:return H_}}var Iu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=w_(t.type)}},Lu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=G_(t.type)}},Du=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},Nc=/(\w+)(\])?(\[|\.)?/g;function mf(n,e){n.seq.push(e),n.map[e.id]=e}function W_(n,e,t){let i=n.name,r=i.length;for(Nc.lastIndex=0;;){let s=Nc.exec(i),a=Nc.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){mf(t,l===void 0?new Iu(o,n,e):new Lu(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Du(o),mf(t,d)),t=d}}}var zs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);W_(s,a,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function gf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var q_=37297,X_=0;function j_(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function Y_(n){let e=qt.getPrimaries(qt.workingColorSpace),t=qt.getPrimaries(n),i;switch(e===t?i="":e===Jo&&t===Zo?i="LinearDisplayP3ToLinearSRGB":e===Zo&&t===Jo&&(i="LinearSRGBToLinearDisplayP3"),n){case Dr:case vl:return[i,"LinearTransferOETF"];case si:case cd:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function vf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+j_(n.getShaderSource(e),a)}else return r}function $_(n,e){let t=Y_(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Z_(n,e){let t;switch(e){case b0:t="Linear";break;case M0:t="Reinhard";break;case w0:t="Cineon";break;case nd:t="ACESFilmic";break;case E0:t="AgX";break;case A0:t="Neutral";break;case S0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Oo=new ee;function J_(){qt.getLuminanceCoefficients(Oo);let n=Oo.x.toFixed(4),e=Oo.y.toFixed(4),t=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function Q_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function e1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Pa(n){return n!==""}function xf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var t1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uu(n){return n.replace(t1,i1)}var n1=new Map;function i1(n,e){let t=St[e];if(t===void 0){let i=n1.get(e);if(i!==void 0)t=St[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Uu(t)}var r1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _f(n){return n.replace(r1,s1)}function s1(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function bf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function a1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Nf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===e0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===er&&(e="SHADOWMAP_TYPE_VSM"),e}function o1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Hs:case Gs:e="ENVMAP_TYPE_CUBE";break;case gl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function l1(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Gs&&(e="ENVMAP_MODE_REFRACTION"),e}function c1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ff:e="ENVMAP_BLENDING_MULTIPLY";break;case y0:e="ENVMAP_BLENDING_MIX";break;case _0:e="ENVMAP_BLENDING_ADD";break}return e}function u1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function d1(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=a1(t),l=o1(t),u=l1(t),d=c1(t),h=u1(t),p=K_(t),v=Q_(s),x=r.createProgram(),g,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Pa).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Pa).join(`
`),f.length>0&&(f+=`
`)):(g=[bf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),f=[bf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cr?"#define TONE_MAPPING":"",t.toneMapping!==Cr?St.tonemapping_pars_fragment:"",t.toneMapping!==Cr?Z_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,$_("linearToOutputTexel",t.outputColorSpace),J_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pa).join(`
`)),a=Uu(a),a=xf(a,t),a=yf(a,t),o=Uu(o),o=xf(o,t),o=yf(o,t),a=_f(a),o=_f(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let w=M+g+a,E=M+f+o,D=gf(r,r.VERTEX_SHADER,w),C=gf(r,r.FRAGMENT_SHADER,E);r.attachShader(x,D),r.attachShader(x,C),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(S){if(n.debug.checkShaderErrors){let V=r.getProgramInfoLog(x).trim(),z=r.getShaderInfoLog(D).trim(),H=r.getShaderInfoLog(C).trim(),L=!0,F=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,D,C);else{let j=vf(r,D,"vertex"),Z=vf(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+V+`
`+j+`
`+Z)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(z===""||H==="")&&(F=!1);F&&(S.diagnostics={runnable:L,programLog:V,vertexShader:{log:z,prefix:g},fragmentShader:{log:H,prefix:f}})}r.deleteShader(D),r.deleteShader(C),U=new zs(r,x),k=e1(r,x)}let U;this.getUniforms=function(){return U===void 0&&R(this),U};let k;this.getAttributes=function(){return k===void 0&&R(this),k};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,q_)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=X_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=D,this.fragmentShader=C,this}var h1=0,Nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Fu(e),t.set(e,i)),i}},Fu=class{constructor(e){this.id=h1++,this.code=e,this.usedTimes=0}};function f1(n,e,t,i,r,s,a){let o=new Ua,c=new Nu,l=new Set,u=[],d=r.logarithmicDepthBuffer,h=r.reverseDepthBuffer,p=r.vertexTextures,v=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return l.add(b),b===0?"uv":`uv${b}`}function f(b,S,V,z,H){let L=z.fog,F=H.geometry,j=b.isMeshStandardMaterial?z.environment:null,Z=(b.isMeshStandardMaterial?t:e).get(b.envMap||j),xe=Z&&Z.mapping===gl?Z.image.height:null,de=x[b.type];b.precision!==null&&(v=r.getMaxPrecision(b.precision),v!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",v,"instead."));let ve=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,K=ve!==void 0?ve.length:0,J=0;F.morphAttributes.position!==void 0&&(J=1),F.morphAttributes.normal!==void 0&&(J=2),F.morphAttributes.color!==void 0&&(J=3);let q,$,ae,fe;if(de){let Dt=ki[de];q=Dt.vertexShader,$=Dt.fragmentShader}else q=b.vertexShader,$=b.fragmentShader,c.update(b),ae=c.getVertexShaderID(b),fe=c.getFragmentShaderID(b);let we=n.getRenderTarget(),Ae=H.isInstancedMesh===!0,Ce=H.isBatchedMesh===!0,Ye=!!b.map,$e=!!b.matcap,G=!!Z,Mt=!!b.aoMap,pt=!!b.lightMap,ht=!!b.bumpMap,be=!!b.normalMap,Ge=!!b.displacementMap,Ie=!!b.emissiveMap,T=!!b.metalnessMap,A=!!b.roughnessMap,Q=b.anisotropy>0,le=b.clearcoat>0,ye=b.dispersion>0,ge=b.iridescence>0,De=b.sheen>0,Fe=b.transmission>0,Oe=Q&&!!b.anisotropyMap,st=le&&!!b.clearcoatMap,Se=le&&!!b.clearcoatNormalMap,He=le&&!!b.clearcoatRoughnessMap,ot=ge&&!!b.iridescenceMap,Je=ge&&!!b.iridescenceThicknessMap,Ue=De&&!!b.sheenColorMap,ft=De&&!!b.sheenRoughnessMap,We=!!b.specularMap,At=!!b.specularColorMap,X=!!b.specularIntensityMap,Xe=Fe&&!!b.transmissionMap,ce=Fe&&!!b.thicknessMap,_e=!!b.gradientMap,he=!!b.alphaMap,Me=b.alphaTest>0,ze=!!b.alphaHash,ct=!!b.extensions,xt=Cr;b.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(xt=n.toneMapping);let et={shaderID:de,shaderType:b.type,shaderName:b.name,vertexShader:q,fragmentShader:$,defines:b.defines,customVertexShaderID:ae,customFragmentShaderID:fe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:v,batching:Ce,batchingColor:Ce&&H._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&H.instanceColor!==null,instancingMorph:Ae&&H.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:we===null?n.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:Dr,alphaToCoverage:!!b.alphaToCoverage,map:Ye,matcap:$e,envMap:G,envMapMode:G&&Z.mapping,envMapCubeUVHeight:xe,aoMap:Mt,lightMap:pt,bumpMap:ht,normalMap:be,displacementMap:p&&Ge,emissiveMap:Ie,normalMapObjectSpace:be&&b.normalMapType===P0,normalMapTangentSpace:be&&b.normalMapType===Yf,metalnessMap:T,roughnessMap:A,anisotropy:Q,anisotropyMap:Oe,clearcoat:le,clearcoatMap:st,clearcoatNormalMap:Se,clearcoatRoughnessMap:He,dispersion:ye,iridescence:ge,iridescenceMap:ot,iridescenceThicknessMap:Je,sheen:De,sheenColorMap:Ue,sheenRoughnessMap:ft,specularMap:We,specularColorMap:At,specularIntensityMap:X,transmission:Fe,transmissionMap:Xe,thicknessMap:ce,gradientMap:_e,opaque:b.transparent===!1&&b.blending===Os&&b.alphaToCoverage===!1,alphaMap:he,alphaTest:Me,alphaHash:ze,combine:b.combine,mapUv:Ye&&g(b.map.channel),aoMapUv:Mt&&g(b.aoMap.channel),lightMapUv:pt&&g(b.lightMap.channel),bumpMapUv:ht&&g(b.bumpMap.channel),normalMapUv:be&&g(b.normalMap.channel),displacementMapUv:Ge&&g(b.displacementMap.channel),emissiveMapUv:Ie&&g(b.emissiveMap.channel),metalnessMapUv:T&&g(b.metalnessMap.channel),roughnessMapUv:A&&g(b.roughnessMap.channel),anisotropyMapUv:Oe&&g(b.anisotropyMap.channel),clearcoatMapUv:st&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:Se&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:He&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ot&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:Je&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:ft&&g(b.sheenRoughnessMap.channel),specularMapUv:We&&g(b.specularMap.channel),specularColorMapUv:At&&g(b.specularColorMap.channel),specularIntensityMapUv:X&&g(b.specularIntensityMap.channel),transmissionMapUv:Xe&&g(b.transmissionMap.channel),thicknessMapUv:ce&&g(b.thicknessMap.channel),alphaMapUv:he&&g(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(be||Q),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!F.attributes.uv&&(Ye||he),fog:!!L,useFog:b.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:h,skinning:H.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:J,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&V.length>0,shadowMapType:n.shadowMap.type,toneMapping:xt,decodeVideoTexture:Ye&&b.map.isVideoTexture===!0&&qt.getTransfer(b.map.colorSpace)===Qt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===kn,flipSided:b.side===Bn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ct&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&b.extensions.multiDraw===!0||Ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function M(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let V in b.defines)S.push(V),S.push(b.defines[V]);return b.isRawShaderMaterial===!1&&(w(S,b),E(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function w(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function E(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.alphaToCoverage&&o.enable(20),b.push(o.mask)}function D(b){let S=x[b.type],V;if(S){let z=ki[S];V=iv.clone(z.uniforms)}else V=b.uniforms;return V}function C(b,S){let V;for(let z=0,H=u.length;z<H;z++){let L=u[z];if(L.cacheKey===S){V=L,++V.usedTimes;break}}return V===void 0&&(V=new d1(n,S,b,s),u.push(V)),V}function R(b){if(--b.usedTimes===0){let S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function U(b){c.remove(b)}function k(){c.dispose()}return{getParameters:f,getProgramCacheKey:M,getUniforms:D,acquireProgram:C,releaseProgram:R,releaseShaderCache:U,programs:u,dispose:k}}function p1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function m1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Mf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wf(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(d,h,p,v,x,g){let f=n[e];return f===void 0?(f={id:d.id,object:d,geometry:h,material:p,groupOrder:v,renderOrder:d.renderOrder,z:x,group:g},n[e]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=p,f.groupOrder=v,f.renderOrder=d.renderOrder,f.z=x,f.group=g),e++,f}function o(d,h,p,v,x,g){let f=a(d,h,p,v,x,g);p.transmission>0?i.push(f):p.transparent===!0?r.push(f):t.push(f)}function c(d,h,p,v,x,g){let f=a(d,h,p,v,x,g);p.transmission>0?i.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function l(d,h){t.length>1&&t.sort(d||m1),i.length>1&&i.sort(h||Mf),r.length>1&&r.sort(h||Mf)}function u(){for(let d=e,h=n.length;d<h;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:u,sort:l}}function g1(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new wf,n.set(i,[a])):r>=s.length?(a=new wf,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function v1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ee,color:new Rt};break;case"SpotLight":t={position:new ee,direction:new ee,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ee,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ee,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":t={color:new Rt,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return n[e.id]=t,t}}}function x1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var y1=0;function _1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function b1(n){let e=new v1,t=x1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new ee);let r=new ee,s=new Jt,a=new Jt;function o(l){let u=0,d=0,h=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let p=0,v=0,x=0,g=0,f=0,M=0,w=0,E=0,D=0,C=0,R=0;l.sort(_1);for(let k=0,b=l.length;k<b;k++){let S=l[k],V=S.color,z=S.intensity,H=S.distance,L=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)u+=V.r*z,d+=V.g*z,h+=V.b*z;else if(S.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(S.sh.coefficients[F],z);R++}else if(S.isDirectionalLight){let F=e.get(S);if(F.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let j=S.shadow,Z=t.get(S);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,i.directionalShadow[p]=Z,i.directionalShadowMap[p]=L,i.directionalShadowMatrix[p]=S.shadow.matrix,M++}i.directional[p]=F,p++}else if(S.isSpotLight){let F=e.get(S);F.position.setFromMatrixPosition(S.matrixWorld),F.color.copy(V).multiplyScalar(z),F.distance=H,F.coneCos=Math.cos(S.angle),F.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),F.decay=S.decay,i.spot[x]=F;let j=S.shadow;if(S.map&&(i.spotLightMap[D]=S.map,D++,j.updateMatrices(S),S.castShadow&&C++),i.spotLightMatrix[x]=j.matrix,S.castShadow){let Z=t.get(S);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,i.spotShadow[x]=Z,i.spotShadowMap[x]=L,E++}x++}else if(S.isRectAreaLight){let F=e.get(S);F.color.copy(V).multiplyScalar(z),F.halfWidth.set(S.width*.5,0,0),F.halfHeight.set(0,S.height*.5,0),i.rectArea[g]=F,g++}else if(S.isPointLight){let F=e.get(S);if(F.color.copy(S.color).multiplyScalar(S.intensity),F.distance=S.distance,F.decay=S.decay,S.castShadow){let j=S.shadow,Z=t.get(S);Z.shadowIntensity=j.intensity,Z.shadowBias=j.bias,Z.shadowNormalBias=j.normalBias,Z.shadowRadius=j.radius,Z.shadowMapSize=j.mapSize,Z.shadowCameraNear=j.camera.near,Z.shadowCameraFar=j.camera.far,i.pointShadow[v]=Z,i.pointShadowMap[v]=L,i.pointShadowMatrix[v]=S.shadow.matrix,w++}i.point[v]=F,v++}else if(S.isHemisphereLight){let F=e.get(S);F.skyColor.copy(S.color).multiplyScalar(z),F.groundColor.copy(S.groundColor).multiplyScalar(z),i.hemi[f]=F,f++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=qe.LTC_FLOAT_1,i.rectAreaLTC2=qe.LTC_FLOAT_2):(i.rectAreaLTC1=qe.LTC_HALF_1,i.rectAreaLTC2=qe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let U=i.hash;(U.directionalLength!==p||U.pointLength!==v||U.spotLength!==x||U.rectAreaLength!==g||U.hemiLength!==f||U.numDirectionalShadows!==M||U.numPointShadows!==w||U.numSpotShadows!==E||U.numSpotMaps!==D||U.numLightProbes!==R)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=g,i.point.length=v,i.hemi.length=f,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=E+D-C,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,U.directionalLength=p,U.pointLength=v,U.spotLength=x,U.rectAreaLength=g,U.hemiLength=f,U.numDirectionalShadows=M,U.numPointShadows=w,U.numSpotShadows=E,U.numSpotMaps=D,U.numLightProbes=R,i.version=y1++)}function c(l,u){let d=0,h=0,p=0,v=0,x=0,g=u.matrixWorldInverse;for(let f=0,M=l.length;f<M;f++){let w=l[f];if(w.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),d++}else if(w.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),p++}else if(w.isRectAreaLight){let E=i.rectArea[v];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(g),a.identity(),s.copy(w.matrixWorld),s.premultiply(g),a.extractRotation(s),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(w.isPointLight){let E=i.point[h];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(g),h++}else if(w.isHemisphereLight){let E=i.hemi[x];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:i}}function Sf(n){let e=new b1(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function M1(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Sf(n),e.set(r,[o])):s>=a.length?(o=new Sf(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ou=class extends Lr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=C0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ku=class extends Lr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},w1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S1=`uniform sampler2D shadow_pass;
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
}`;function E1(n,e,t){let i=new Na,r=new Nt,s=new Nt,a=new Yt,o=new Ou({depthPacking:R0}),c=new ku,l={},u=t.maxTextureSize,d={[Rr]:Bn,[Bn]:Rr,[kn]:kn},h=new Vi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:w1,fragmentShader:S1}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let v=new Vn;v.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xt(v,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nf;let f=this.type;this.render=function(C,R,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let k=n.getRenderTarget(),b=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Tr),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let z=f!==er&&this.type===er,H=f===er&&this.type!==er;for(let L=0,F=C.length;L<F;L++){let j=C[L],Z=j.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;r.copy(Z.mapSize);let xe=Z.getFrameExtents();if(r.multiply(xe),s.copy(Z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/xe.x),r.x=s.x*xe.x,Z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/xe.y),r.y=s.y*xe.y,Z.mapSize.y=s.y)),Z.map===null||z===!0||H===!0){let ve=this.type!==er?{minFilter:fi,magFilter:fi}:{};Z.map!==null&&Z.map.dispose(),Z.map=new or(r.x,r.y,ve),Z.map.texture.name=j.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();let de=Z.getViewportCount();for(let ve=0;ve<de;ve++){let K=Z.getViewport(ve);a.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),V.viewport(a),Z.updateMatrices(j,ve),i=Z.getFrustum(),E(R,U,Z.camera,j,this.type)}Z.isPointLightShadow!==!0&&this.type===er&&M(Z,U),Z.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(k,b,S)};function M(C,R){let U=e.update(x);h.defines.VSM_SAMPLES!==C.blurSamples&&(h.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new or(r.x,r.y)),h.uniforms.shadow_pass.value=C.map.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(R,null,U,h,x,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(R,null,U,p,x,null)}function w(C,R,U,k){let b=null,S=U.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(S!==void 0)b=S;else if(b=U.isPointLight===!0?c:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let V=b.uuid,z=R.uuid,H=l[V];H===void 0&&(H={},l[V]=H);let L=H[z];L===void 0&&(L=b.clone(),H[z]=L,R.addEventListener("dispose",D)),b=L}if(b.visible=R.visible,b.wireframe=R.wireframe,k===er?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:d[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,U.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let V=n.properties.get(b);V.light=U}return b}function E(C,R,U,k,b){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===er)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,C.matrixWorld);let z=e.update(C),H=C.material;if(Array.isArray(H)){let L=z.groups;for(let F=0,j=L.length;F<j;F++){let Z=L[F],xe=H[Z.materialIndex];if(xe&&xe.visible){let de=w(C,xe,k,b);C.onBeforeShadow(n,C,R,U,z,de,Z),n.renderBufferDirect(U,null,z,de,C,Z),C.onAfterShadow(n,C,R,U,z,de,Z)}}}else if(H.visible){let L=w(C,H,k,b);C.onBeforeShadow(n,C,R,U,z,L,null),n.renderBufferDirect(U,null,z,L,C,null),C.onAfterShadow(n,C,R,U,z,L,null)}}let V=C.children;for(let z=0,H=V.length;z<H;z++)E(V[z],R,U,k,b)}function D(C){C.target.removeEventListener("dispose",D);for(let U in l){let k=l[U],b=C.target.uuid;b in k&&(k[b].dispose(),delete k[b])}}}var A1={[Vc]:Hc,[Gc]:Xc,[Wc]:jc,[Vs]:qc,[Hc]:Vc,[Xc]:Gc,[jc]:Wc,[qc]:Vs};function T1(n){function e(){let X=!1,Xe=new Yt,ce=null,_e=new Yt(0,0,0,0);return{setMask:function(he){ce!==he&&!X&&(n.colorMask(he,he,he,he),ce=he)},setLocked:function(he){X=he},setClear:function(he,Me,ze,ct,xt){xt===!0&&(he*=ct,Me*=ct,ze*=ct),Xe.set(he,Me,ze,ct),_e.equals(Xe)===!1&&(n.clearColor(he,Me,ze,ct),_e.copy(Xe))},reset:function(){X=!1,ce=null,_e.set(-1,0,0,0)}}}function t(){let X=!1,Xe=!1,ce=null,_e=null,he=null;return{setReversed:function(Me){Xe=Me},setTest:function(Me){Me?ae(n.DEPTH_TEST):fe(n.DEPTH_TEST)},setMask:function(Me){ce!==Me&&!X&&(n.depthMask(Me),ce=Me)},setFunc:function(Me){if(Xe&&(Me=A1[Me]),_e!==Me){switch(Me){case Vc:n.depthFunc(n.NEVER);break;case Hc:n.depthFunc(n.ALWAYS);break;case Gc:n.depthFunc(n.LESS);break;case Vs:n.depthFunc(n.LEQUAL);break;case Wc:n.depthFunc(n.EQUAL);break;case qc:n.depthFunc(n.GEQUAL);break;case Xc:n.depthFunc(n.GREATER);break;case jc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_e=Me}},setLocked:function(Me){X=Me},setClear:function(Me){he!==Me&&(n.clearDepth(Me),he=Me)},reset:function(){X=!1,ce=null,_e=null,he=null}}}function i(){let X=!1,Xe=null,ce=null,_e=null,he=null,Me=null,ze=null,ct=null,xt=null;return{setTest:function(et){X||(et?ae(n.STENCIL_TEST):fe(n.STENCIL_TEST))},setMask:function(et){Xe!==et&&!X&&(n.stencilMask(et),Xe=et)},setFunc:function(et,Dt,zt){(ce!==et||_e!==Dt||he!==zt)&&(n.stencilFunc(et,Dt,zt),ce=et,_e=Dt,he=zt)},setOp:function(et,Dt,zt){(Me!==et||ze!==Dt||ct!==zt)&&(n.stencilOp(et,Dt,zt),Me=et,ze=Dt,ct=zt)},setLocked:function(et){X=et},setClear:function(et){xt!==et&&(n.clearStencil(et),xt=et)},reset:function(){X=!1,Xe=null,ce=null,_e=null,he=null,Me=null,ze=null,ct=null,xt=null}}}let r=new e,s=new t,a=new i,o=new WeakMap,c=new WeakMap,l={},u={},d=new WeakMap,h=[],p=null,v=!1,x=null,g=null,f=null,M=null,w=null,E=null,D=null,C=new Rt(0,0,0),R=0,U=!1,k=null,b=null,S=null,V=null,z=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,F=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(j)[1]),L=F>=1):j.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),L=F>=2);let Z=null,xe={},de=n.getParameter(n.SCISSOR_BOX),ve=n.getParameter(n.VIEWPORT),K=new Yt().fromArray(de),J=new Yt().fromArray(ve);function q(X,Xe,ce,_e){let he=new Uint8Array(4),Me=n.createTexture();n.bindTexture(X,Me),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<ce;ze++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(Xe,0,n.RGBA,1,1,_e,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(Xe+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return Me}let $={};$[n.TEXTURE_2D]=q(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),ae(n.DEPTH_TEST),s.setFunc(Vs),pt(!1),ht(Rh),ae(n.CULL_FACE),G(Tr);function ae(X){l[X]!==!0&&(n.enable(X),l[X]=!0)}function fe(X){l[X]!==!1&&(n.disable(X),l[X]=!1)}function we(X,Xe){return u[X]!==Xe?(n.bindFramebuffer(X,Xe),u[X]=Xe,X===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Xe),X===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Xe),!0):!1}function Ae(X,Xe){let ce=h,_e=!1;if(X){ce=d.get(Xe),ce===void 0&&(ce=[],d.set(Xe,ce));let he=X.textures;if(ce.length!==he.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,ze=he.length;Me<ze;Me++)ce[Me]=n.COLOR_ATTACHMENT0+Me;ce.length=he.length,_e=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,_e=!0);_e&&n.drawBuffers(ce)}function Ce(X){return p!==X?(n.useProgram(X),p=X,!0):!1}let Ye={[rs]:n.FUNC_ADD,[n0]:n.FUNC_SUBTRACT,[i0]:n.FUNC_REVERSE_SUBTRACT};Ye[r0]=n.MIN,Ye[s0]=n.MAX;let $e={[a0]:n.ZERO,[o0]:n.ONE,[l0]:n.SRC_COLOR,[Bc]:n.SRC_ALPHA,[p0]:n.SRC_ALPHA_SATURATE,[h0]:n.DST_COLOR,[u0]:n.DST_ALPHA,[c0]:n.ONE_MINUS_SRC_COLOR,[zc]:n.ONE_MINUS_SRC_ALPHA,[f0]:n.ONE_MINUS_DST_COLOR,[d0]:n.ONE_MINUS_DST_ALPHA,[m0]:n.CONSTANT_COLOR,[g0]:n.ONE_MINUS_CONSTANT_COLOR,[v0]:n.CONSTANT_ALPHA,[x0]:n.ONE_MINUS_CONSTANT_ALPHA};function G(X,Xe,ce,_e,he,Me,ze,ct,xt,et){if(X===Tr){v===!0&&(fe(n.BLEND),v=!1);return}if(v===!1&&(ae(n.BLEND),v=!0),X!==t0){if(X!==x||et!==U){if((g!==rs||w!==rs)&&(n.blendEquation(n.FUNC_ADD),g=rs,w=rs),et)switch(X){case Os:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ph:n.blendFunc(n.ONE,n.ONE);break;case Ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ph:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ih:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}f=null,M=null,E=null,D=null,C.set(0,0,0),R=0,x=X,U=et}return}he=he||Xe,Me=Me||ce,ze=ze||_e,(Xe!==g||he!==w)&&(n.blendEquationSeparate(Ye[Xe],Ye[he]),g=Xe,w=he),(ce!==f||_e!==M||Me!==E||ze!==D)&&(n.blendFuncSeparate($e[ce],$e[_e],$e[Me],$e[ze]),f=ce,M=_e,E=Me,D=ze),(ct.equals(C)===!1||xt!==R)&&(n.blendColor(ct.r,ct.g,ct.b,xt),C.copy(ct),R=xt),x=X,U=!1}function Mt(X,Xe){X.side===kn?fe(n.CULL_FACE):ae(n.CULL_FACE);let ce=X.side===Bn;Xe&&(ce=!ce),pt(ce),X.blending===Os&&X.transparent===!1?G(Tr):G(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),s.setFunc(X.depthFunc),s.setTest(X.depthTest),s.setMask(X.depthWrite),r.setMask(X.colorWrite);let _e=X.stencilWrite;a.setTest(_e),_e&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ge(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function pt(X){k!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),k=X)}function ht(X){X!==Kg?(ae(n.CULL_FACE),X!==b&&(X===Rh?n.cullFace(n.BACK):X===Qg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):fe(n.CULL_FACE),b=X}function be(X){X!==S&&(L&&n.lineWidth(X),S=X)}function Ge(X,Xe,ce){X?(ae(n.POLYGON_OFFSET_FILL),(V!==Xe||z!==ce)&&(n.polygonOffset(Xe,ce),V=Xe,z=ce)):fe(n.POLYGON_OFFSET_FILL)}function Ie(X){X?ae(n.SCISSOR_TEST):fe(n.SCISSOR_TEST)}function T(X){X===void 0&&(X=n.TEXTURE0+H-1),Z!==X&&(n.activeTexture(X),Z=X)}function A(X,Xe,ce){ce===void 0&&(Z===null?ce=n.TEXTURE0+H-1:ce=Z);let _e=xe[ce];_e===void 0&&(_e={type:void 0,texture:void 0},xe[ce]=_e),(_e.type!==X||_e.texture!==Xe)&&(Z!==ce&&(n.activeTexture(ce),Z=ce),n.bindTexture(X,Xe||$[X]),_e.type=X,_e.texture=Xe)}function Q(){let X=xe[Z];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function le(){try{n.compressedTexImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ye(){try{n.compressedTexImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ge(){try{n.texSubImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function De(){try{n.texSubImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Fe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Oe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function st(){try{n.texStorage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Se(){try{n.texStorage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function He(){try{n.texImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ot(){try{n.texImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Je(X){K.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),K.copy(X))}function Ue(X){J.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),J.copy(X))}function ft(X,Xe){let ce=c.get(Xe);ce===void 0&&(ce=new WeakMap,c.set(Xe,ce));let _e=ce.get(X);_e===void 0&&(_e=n.getUniformBlockIndex(Xe,X.name),ce.set(X,_e))}function We(X,Xe){let _e=c.get(Xe).get(X);o.get(Xe)!==_e&&(n.uniformBlockBinding(Xe,_e,X.__bindingPointIndex),o.set(Xe,_e))}function At(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},Z=null,xe={},u={},d=new WeakMap,h=[],p=null,v=!1,x=null,g=null,f=null,M=null,w=null,E=null,D=null,C=new Rt(0,0,0),R=0,U=!1,k=null,b=null,S=null,V=null,z=null,K.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),a.reset()}return{buffers:{color:r,depth:s,stencil:a},enable:ae,disable:fe,bindFramebuffer:we,drawBuffers:Ae,useProgram:Ce,setBlending:G,setMaterial:Mt,setFlipSided:pt,setCullFace:ht,setLineWidth:be,setPolygonOffset:Ge,setScissorTest:Ie,activeTexture:T,bindTexture:A,unbindTexture:Q,compressedTexImage2D:le,compressedTexImage3D:ye,texImage2D:He,texImage3D:ot,updateUBOMapping:ft,uniformBlockBinding:We,texStorage2D:st,texStorage3D:Se,texSubImage2D:ge,texSubImage3D:De,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Oe,scissor:Je,viewport:Ue,reset:At}}function Ef(n,e,t,i){let r=C1(i);switch(t){case Vf:return n*e;case Gf:return n*e;case Wf:return n*e*2;case qf:return n*e/r.components*r.byteLength;case ad:return n*e/r.components*r.byteLength;case Xf:return n*e*2/r.components*r.byteLength;case od:return n*e*2/r.components*r.byteLength;case Hf:return n*e*3/r.components*r.byteLength;case Ci:return n*e*4/r.components*r.byteLength;case ld:return n*e*4/r.components*r.byteLength;case Ho:case Go:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wo:case qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Qc:case tu:return Math.max(n,16)*Math.max(e,8)/4;case Kc:case eu:return Math.max(n,8)*Math.max(e,8)/2;case nu:case iu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ru:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case su:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case au:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ou:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case lu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case cu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case uu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case du:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case hu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case fu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case pu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case mu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case gu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case vu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case xu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Xo:case yu:case _u:return Math.ceil(n/4)*Math.ceil(e/4)*16;case jf:case bu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Mu:case wu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function C1(n){switch(n){case ar:case kf:return{byteLength:1,components:1};case La:case Bf:case za:return{byteLength:2,components:1};case rd:case sd:return{byteLength:2,components:4};case os:case id:case rr:return{byteLength:4,components:1};case zf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function R1(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Nt,u=new WeakMap,d,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(T,A){return p?new OffscreenCanvas(T,A):Qo("canvas")}function x(T,A,Q){let le=1,ye=Ie(T);if((ye.width>Q||ye.height>Q)&&(le=Q/Math.max(ye.width,ye.height)),le<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let ge=Math.floor(le*ye.width),De=Math.floor(le*ye.height);d===void 0&&(d=v(ge,De));let Fe=A?v(ge,De):d;return Fe.width=ge,Fe.height=De,Fe.getContext("2d").drawImage(T,0,0,ge,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+ge+"x"+De+")."),Fe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),T;return T}function g(T){return T.generateMipmaps&&T.minFilter!==fi&&T.minFilter!==Ti}function f(T){n.generateMipmap(T)}function M(T,A,Q,le,ye=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ge=A;if(A===n.RED&&(Q===n.FLOAT&&(ge=n.R32F),Q===n.HALF_FLOAT&&(ge=n.R16F),Q===n.UNSIGNED_BYTE&&(ge=n.R8)),A===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ge=n.R8UI),Q===n.UNSIGNED_SHORT&&(ge=n.R16UI),Q===n.UNSIGNED_INT&&(ge=n.R32UI),Q===n.BYTE&&(ge=n.R8I),Q===n.SHORT&&(ge=n.R16I),Q===n.INT&&(ge=n.R32I)),A===n.RG&&(Q===n.FLOAT&&(ge=n.RG32F),Q===n.HALF_FLOAT&&(ge=n.RG16F),Q===n.UNSIGNED_BYTE&&(ge=n.RG8)),A===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ge=n.RG8UI),Q===n.UNSIGNED_SHORT&&(ge=n.RG16UI),Q===n.UNSIGNED_INT&&(ge=n.RG32UI),Q===n.BYTE&&(ge=n.RG8I),Q===n.SHORT&&(ge=n.RG16I),Q===n.INT&&(ge=n.RG32I)),A===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ge=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(ge=n.RGB16UI),Q===n.UNSIGNED_INT&&(ge=n.RGB32UI),Q===n.BYTE&&(ge=n.RGB8I),Q===n.SHORT&&(ge=n.RGB16I),Q===n.INT&&(ge=n.RGB32I)),A===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ge=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(ge=n.RGBA16UI),Q===n.UNSIGNED_INT&&(ge=n.RGBA32UI),Q===n.BYTE&&(ge=n.RGBA8I),Q===n.SHORT&&(ge=n.RGBA16I),Q===n.INT&&(ge=n.RGBA32I)),A===n.RGB&&Q===n.UNSIGNED_INT_5_9_9_9_REV&&(ge=n.RGB9_E5),A===n.RGBA){let De=ye?$o:qt.getTransfer(le);Q===n.FLOAT&&(ge=n.RGBA32F),Q===n.HALF_FLOAT&&(ge=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(ge=De===Qt?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT_4_4_4_4&&(ge=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(ge=n.RGB5_A1)}return(ge===n.R16F||ge===n.R32F||ge===n.RG16F||ge===n.RG32F||ge===n.RGBA16F||ge===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function w(T,A){let Q;return T?A===null||A===os||A===Ws?Q=n.DEPTH24_STENCIL8:A===rr?Q=n.DEPTH32F_STENCIL8:A===La&&(Q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===os||A===Ws?Q=n.DEPTH_COMPONENT24:A===rr?Q=n.DEPTH_COMPONENT32F:A===La&&(Q=n.DEPTH_COMPONENT16),Q}function E(T,A){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==fi&&T.minFilter!==Ti?Math.log2(Math.max(A.width,A.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?A.mipmaps.length:1}function D(T){let A=T.target;A.removeEventListener("dispose",D),R(A),A.isVideoTexture&&u.delete(A)}function C(T){let A=T.target;A.removeEventListener("dispose",C),k(A)}function R(T){let A=i.get(T);if(A.__webglInit===void 0)return;let Q=T.source,le=h.get(Q);if(le){let ye=le[A.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&U(T),Object.keys(le).length===0&&h.delete(Q)}i.remove(T)}function U(T){let A=i.get(T);n.deleteTexture(A.__webglTexture);let Q=T.source,le=h.get(Q);delete le[A.__cacheKey],a.memory.textures--}function k(T){let A=i.get(T);if(T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(A.__webglFramebuffer[le]))for(let ye=0;ye<A.__webglFramebuffer[le].length;ye++)n.deleteFramebuffer(A.__webglFramebuffer[le][ye]);else n.deleteFramebuffer(A.__webglFramebuffer[le]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[le])}else{if(Array.isArray(A.__webglFramebuffer))for(let le=0;le<A.__webglFramebuffer.length;le++)n.deleteFramebuffer(A.__webglFramebuffer[le]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let le=0;le<A.__webglColorRenderbuffer.length;le++)A.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[le]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Q=T.textures;for(let le=0,ye=Q.length;le<ye;le++){let ge=i.get(Q[le]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),a.memory.textures--),i.remove(Q[le])}i.remove(T)}let b=0;function S(){b=0}function V(){let T=b;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),b+=1,T}function z(T){let A=[];return A.push(T.wrapS),A.push(T.wrapT),A.push(T.wrapR||0),A.push(T.magFilter),A.push(T.minFilter),A.push(T.anisotropy),A.push(T.internalFormat),A.push(T.format),A.push(T.type),A.push(T.generateMipmaps),A.push(T.premultiplyAlpha),A.push(T.flipY),A.push(T.unpackAlignment),A.push(T.colorSpace),A.join()}function H(T,A){let Q=i.get(T);if(T.isVideoTexture&&be(T),T.isRenderTargetTexture===!1&&T.version>0&&Q.__version!==T.version){let le=T.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(Q,T,A);return}}t.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+A)}function L(T,A){let Q=i.get(T);if(T.version>0&&Q.__version!==T.version){J(Q,T,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+A)}function F(T,A){let Q=i.get(T);if(T.version>0&&Q.__version!==T.version){J(Q,T,A);return}t.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+A)}function j(T,A){let Q=i.get(T);if(T.version>0&&Q.__version!==T.version){q(Q,T,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+A)}let Z={[Zc]:n.REPEAT,[ir]:n.CLAMP_TO_EDGE,[Jc]:n.MIRRORED_REPEAT},xe={[fi]:n.NEAREST,[T0]:n.NEAREST_MIPMAP_NEAREST,[vo]:n.NEAREST_MIPMAP_LINEAR,[Ti]:n.LINEAR,[sc]:n.LINEAR_MIPMAP_NEAREST,[as]:n.LINEAR_MIPMAP_LINEAR},de={[I0]:n.NEVER,[O0]:n.ALWAYS,[L0]:n.LESS,[$f]:n.LEQUAL,[D0]:n.EQUAL,[F0]:n.GEQUAL,[U0]:n.GREATER,[N0]:n.NOTEQUAL};function ve(T,A){if(A.type===rr&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Ti||A.magFilter===sc||A.magFilter===vo||A.magFilter===as||A.minFilter===Ti||A.minFilter===sc||A.minFilter===vo||A.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,Z[A.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,Z[A.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,Z[A.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,xe[A.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,xe[A.minFilter]),A.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,de[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===fi||A.minFilter!==vo&&A.minFilter!==as||A.type===rr&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function K(T,A){let Q=!1;T.__webglInit===void 0&&(T.__webglInit=!0,A.addEventListener("dispose",D));let le=A.source,ye=h.get(le);ye===void 0&&(ye={},h.set(le,ye));let ge=z(A);if(ge!==T.__cacheKey){ye[ge]===void 0&&(ye[ge]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),ye[ge].usedTimes++;let De=ye[T.__cacheKey];De!==void 0&&(ye[T.__cacheKey].usedTimes--,De.usedTimes===0&&U(A)),T.__cacheKey=ge,T.__webglTexture=ye[ge].texture}return Q}function J(T,A,Q){let le=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(le=n.TEXTURE_3D);let ye=K(T,A),ge=A.source;t.bindTexture(le,T.__webglTexture,n.TEXTURE0+Q);let De=i.get(ge);if(ge.version!==De.__version||ye===!0){t.activeTexture(n.TEXTURE0+Q);let Fe=qt.getPrimaries(qt.workingColorSpace),Oe=A.colorSpace===Ar?null:qt.getPrimaries(A.colorSpace),st=A.colorSpace===Ar||Fe===Oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Se=x(A.image,!1,r.maxTextureSize);Se=Ge(A,Se);let He=s.convert(A.format,A.colorSpace),ot=s.convert(A.type),Je=M(A.internalFormat,He,ot,A.colorSpace,A.isVideoTexture);ve(le,A);let Ue,ft=A.mipmaps,We=A.isVideoTexture!==!0,At=De.__version===void 0||ye===!0,X=ge.dataReady,Xe=E(A,Se);if(A.isDepthTexture)Je=w(A.format===qs,A.type),At&&(We?t.texStorage2D(n.TEXTURE_2D,1,Je,Se.width,Se.height):t.texImage2D(n.TEXTURE_2D,0,Je,Se.width,Se.height,0,He,ot,null));else if(A.isDataTexture)if(ft.length>0){We&&At&&t.texStorage2D(n.TEXTURE_2D,Xe,Je,ft[0].width,ft[0].height);for(let ce=0,_e=ft.length;ce<_e;ce++)Ue=ft[ce],We?X&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Ue.width,Ue.height,He,ot,Ue.data):t.texImage2D(n.TEXTURE_2D,ce,Je,Ue.width,Ue.height,0,He,ot,Ue.data);A.generateMipmaps=!1}else We?(At&&t.texStorage2D(n.TEXTURE_2D,Xe,Je,Se.width,Se.height),X&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se.width,Se.height,He,ot,Se.data)):t.texImage2D(n.TEXTURE_2D,0,Je,Se.width,Se.height,0,He,ot,Se.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){We&&At&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,Je,ft[0].width,ft[0].height,Se.depth);for(let ce=0,_e=ft.length;ce<_e;ce++)if(Ue=ft[ce],A.format!==Ci)if(He!==null)if(We){if(X)if(A.layerUpdates.size>0){let he=Ef(Ue.width,Ue.height,A.format,A.type);for(let Me of A.layerUpdates){let ze=Ue.data.subarray(Me*he/Ue.data.BYTES_PER_ELEMENT,(Me+1)*he/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,Me,Ue.width,Ue.height,1,He,ze,0,0)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Ue.width,Ue.height,Se.depth,He,Ue.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,Je,Ue.width,Ue.height,Se.depth,0,Ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?X&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,Ue.width,Ue.height,Se.depth,He,ot,Ue.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,Je,Ue.width,Ue.height,Se.depth,0,He,ot,Ue.data)}else{We&&At&&t.texStorage2D(n.TEXTURE_2D,Xe,Je,ft[0].width,ft[0].height);for(let ce=0,_e=ft.length;ce<_e;ce++)Ue=ft[ce],A.format!==Ci?He!==null?We?X&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,Ue.width,Ue.height,He,Ue.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,Je,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?X&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,Ue.width,Ue.height,He,ot,Ue.data):t.texImage2D(n.TEXTURE_2D,ce,Je,Ue.width,Ue.height,0,He,ot,Ue.data)}else if(A.isDataArrayTexture)if(We){if(At&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,Je,Se.width,Se.height,Se.depth),X)if(A.layerUpdates.size>0){let ce=Ef(Se.width,Se.height,A.format,A.type);for(let _e of A.layerUpdates){let he=Se.data.subarray(_e*ce/Se.data.BYTES_PER_ELEMENT,(_e+1)*ce/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_e,Se.width,Se.height,1,He,ot,he)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,He,ot,Se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Je,Se.width,Se.height,Se.depth,0,He,ot,Se.data);else if(A.isData3DTexture)We?(At&&t.texStorage3D(n.TEXTURE_3D,Xe,Je,Se.width,Se.height,Se.depth),X&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,He,ot,Se.data)):t.texImage3D(n.TEXTURE_3D,0,Je,Se.width,Se.height,Se.depth,0,He,ot,Se.data);else if(A.isFramebufferTexture){if(At)if(We)t.texStorage2D(n.TEXTURE_2D,Xe,Je,Se.width,Se.height);else{let ce=Se.width,_e=Se.height;for(let he=0;he<Xe;he++)t.texImage2D(n.TEXTURE_2D,he,Je,ce,_e,0,He,ot,null),ce>>=1,_e>>=1}}else if(ft.length>0){if(We&&At){let ce=Ie(ft[0]);t.texStorage2D(n.TEXTURE_2D,Xe,Je,ce.width,ce.height)}for(let ce=0,_e=ft.length;ce<_e;ce++)Ue=ft[ce],We?X&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,He,ot,Ue):t.texImage2D(n.TEXTURE_2D,ce,Je,He,ot,Ue);A.generateMipmaps=!1}else if(We){if(At){let ce=Ie(Se);t.texStorage2D(n.TEXTURE_2D,Xe,Je,ce.width,ce.height)}X&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,He,ot,Se)}else t.texImage2D(n.TEXTURE_2D,0,Je,He,ot,Se);g(A)&&f(le),De.__version=ge.version,A.onUpdate&&A.onUpdate(A)}T.__version=A.version}function q(T,A,Q){if(A.image.length!==6)return;let le=K(T,A),ye=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+Q);let ge=i.get(ye);if(ye.version!==ge.__version||le===!0){t.activeTexture(n.TEXTURE0+Q);let De=qt.getPrimaries(qt.workingColorSpace),Fe=A.colorSpace===Ar?null:qt.getPrimaries(A.colorSpace),Oe=A.colorSpace===Ar||De===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let st=A.isCompressedTexture||A.image[0].isCompressedTexture,Se=A.image[0]&&A.image[0].isDataTexture,He=[];for(let _e=0;_e<6;_e++)!st&&!Se?He[_e]=x(A.image[_e],!0,r.maxCubemapSize):He[_e]=Se?A.image[_e].image:A.image[_e],He[_e]=Ge(A,He[_e]);let ot=He[0],Je=s.convert(A.format,A.colorSpace),Ue=s.convert(A.type),ft=M(A.internalFormat,Je,Ue,A.colorSpace),We=A.isVideoTexture!==!0,At=ge.__version===void 0||le===!0,X=ye.dataReady,Xe=E(A,ot);ve(n.TEXTURE_CUBE_MAP,A);let ce;if(st){We&&At&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,ft,ot.width,ot.height);for(let _e=0;_e<6;_e++){ce=He[_e].mipmaps;for(let he=0;he<ce.length;he++){let Me=ce[he];A.format!==Ci?Je!==null?We?X&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,he,0,0,Me.width,Me.height,Je,Me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,he,ft,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,he,0,0,Me.width,Me.height,Je,Ue,Me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,he,ft,Me.width,Me.height,0,Je,Ue,Me.data)}}}else{if(ce=A.mipmaps,We&&At){ce.length>0&&Xe++;let _e=Ie(He[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,ft,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Se){We?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,He[_e].width,He[_e].height,Je,Ue,He[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ft,He[_e].width,He[_e].height,0,Je,Ue,He[_e].data);for(let he=0;he<ce.length;he++){let ze=ce[he].image[_e].image;We?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,he+1,0,0,ze.width,ze.height,Je,Ue,ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,he+1,ft,ze.width,ze.height,0,Je,Ue,ze.data)}}else{We?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Je,Ue,He[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ft,Je,Ue,He[_e]);for(let he=0;he<ce.length;he++){let Me=ce[he];We?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,he+1,0,0,Je,Ue,Me.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,he+1,ft,Je,Ue,Me.image[_e])}}}g(A)&&f(n.TEXTURE_CUBE_MAP),ge.__version=ye.version,A.onUpdate&&A.onUpdate(A)}T.__version=A.version}function $(T,A,Q,le,ye,ge){let De=s.convert(Q.format,Q.colorSpace),Fe=s.convert(Q.type),Oe=M(Q.internalFormat,De,Fe,Q.colorSpace);if(!i.get(A).__hasExternalTextures){let Se=Math.max(1,A.width>>ge),He=Math.max(1,A.height>>ge);ye===n.TEXTURE_3D||ye===n.TEXTURE_2D_ARRAY?t.texImage3D(ye,ge,Oe,Se,He,A.depth,0,De,Fe,null):t.texImage2D(ye,ge,Oe,Se,He,0,De,Fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),ht(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,ye,i.get(Q).__webglTexture,0,pt(A)):(ye===n.TEXTURE_2D||ye>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,ye,i.get(Q).__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(T,A,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,T),A.depthBuffer){let le=A.depthTexture,ye=le&&le.isDepthTexture?le.type:null,ge=w(A.stencilBuffer,ye),De=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Fe=pt(A);ht(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Fe,ge,A.width,A.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,ge,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ge,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,De,n.RENDERBUFFER,T)}else{let le=A.textures;for(let ye=0;ye<le.length;ye++){let ge=le[ye],De=s.convert(ge.format,ge.colorSpace),Fe=s.convert(ge.type),Oe=M(ge.internalFormat,De,Fe,ge.colorSpace),st=pt(A);Q&&ht(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,Oe,A.width,A.height):ht(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,Oe,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Oe,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function fe(T,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),H(A.depthTexture,0);let le=i.get(A.depthTexture).__webglTexture,ye=pt(A);if(A.depthTexture.format===ks)ht(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0,ye):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0);else if(A.depthTexture.format===qs)ht(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0,ye):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function we(T){let A=i.get(T),Q=T.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==T.depthTexture){let le=T.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),le){let ye=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,le.removeEventListener("dispose",ye)};le.addEventListener("dispose",ye),A.__depthDisposeCallback=ye}A.__boundDepthTexture=le}if(T.depthTexture&&!A.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");fe(A.__webglFramebuffer,T)}else if(Q){A.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[le]),A.__webglDepthbuffer[le]===void 0)A.__webglDepthbuffer[le]=n.createRenderbuffer(),ae(A.__webglDepthbuffer[le],T,!1);else{let ye=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=A.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,ge)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ae(A.__webglDepthbuffer,T,!1);else{let le=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,ye)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(T,A,Q){let le=i.get(T);A!==void 0&&$(le.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&we(T)}function Ce(T){let A=T.texture,Q=i.get(T),le=i.get(A);T.addEventListener("dispose",C);let ye=T.textures,ge=T.isWebGLCubeRenderTarget===!0,De=ye.length>1;if(De||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=A.version,a.memory.textures++),ge){Q.__webglFramebuffer=[];for(let Fe=0;Fe<6;Fe++)if(A.mipmaps&&A.mipmaps.length>0){Q.__webglFramebuffer[Fe]=[];for(let Oe=0;Oe<A.mipmaps.length;Oe++)Q.__webglFramebuffer[Fe][Oe]=n.createFramebuffer()}else Q.__webglFramebuffer[Fe]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Fe=0;Fe<A.mipmaps.length;Fe++)Q.__webglFramebuffer[Fe]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(De)for(let Fe=0,Oe=ye.length;Fe<Oe;Fe++){let st=i.get(ye[Fe]);st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&ht(T)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Fe=0;Fe<ye.length;Fe++){let Oe=ye[Fe];Q.__webglColorRenderbuffer[Fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[Fe]);let st=s.convert(Oe.format,Oe.colorSpace),Se=s.convert(Oe.type),He=M(Oe.internalFormat,st,Se,Oe.colorSpace,T.isXRRenderTarget===!0),ot=pt(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,He,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,Q.__webglColorRenderbuffer[Fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(Q.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),ve(n.TEXTURE_CUBE_MAP,A);for(let Fe=0;Fe<6;Fe++)if(A.mipmaps&&A.mipmaps.length>0)for(let Oe=0;Oe<A.mipmaps.length;Oe++)$(Q.__webglFramebuffer[Fe][Oe],T,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Oe);else $(Q.__webglFramebuffer[Fe],T,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0);g(A)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let Fe=0,Oe=ye.length;Fe<Oe;Fe++){let st=ye[Fe],Se=i.get(st);t.bindTexture(n.TEXTURE_2D,Se.__webglTexture),ve(n.TEXTURE_2D,st),$(Q.__webglFramebuffer,T,st,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,0),g(st)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let Fe=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Fe=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Fe,le.__webglTexture),ve(Fe,A),A.mipmaps&&A.mipmaps.length>0)for(let Oe=0;Oe<A.mipmaps.length;Oe++)$(Q.__webglFramebuffer[Oe],T,A,n.COLOR_ATTACHMENT0,Fe,Oe);else $(Q.__webglFramebuffer,T,A,n.COLOR_ATTACHMENT0,Fe,0);g(A)&&f(Fe),t.unbindTexture()}T.depthBuffer&&we(T)}function Ye(T){let A=T.textures;for(let Q=0,le=A.length;Q<le;Q++){let ye=A[Q];if(g(ye)){let ge=T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,De=i.get(ye).__webglTexture;t.bindTexture(ge,De),f(ge),t.unbindTexture()}}}let $e=[],G=[];function Mt(T){if(T.samples>0){if(ht(T)===!1){let A=T.textures,Q=T.width,le=T.height,ye=n.COLOR_BUFFER_BIT,ge=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,De=i.get(T),Fe=A.length>1;if(Fe)for(let Oe=0;Oe<A.length;Oe++)t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Oe=0;Oe<A.length;Oe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ye|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ye|=n.STENCIL_BUFFER_BIT)),Fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,De.__webglColorRenderbuffer[Oe]);let st=i.get(A[Oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,Q,le,0,0,Q,le,ye,n.NEAREST),c===!0&&($e.length=0,G.length=0,$e.push(n.COLOR_ATTACHMENT0+Oe),T.depthBuffer&&T.resolveDepthBuffer===!1&&($e.push(ge),G.push(ge),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,G)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$e))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Fe)for(let Oe=0;Oe<A.length;Oe++){t.bindFramebuffer(n.FRAMEBUFFER,De.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,De.__webglColorRenderbuffer[Oe]);let st=i.get(A[Oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,De.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,st,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let A=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function pt(T){return Math.min(r.maxSamples,T.samples)}function ht(T){let A=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function be(T){let A=a.render.frame;u.get(T)!==A&&(u.set(T,A),T.update())}function Ge(T,A){let Q=T.colorSpace,le=T.format,ye=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||Q!==Dr&&Q!==Ar&&(qt.getTransfer(Q)===Qt?(le!==Ci||ye!==ar)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),A}function Ie(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=S,this.setTexture2D=H,this.setTexture2DArray=L,this.setTexture3D=F,this.setTextureCube=j,this.rebindTextures=Ae,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=$,this.useMultisampledRTT=ht}function P1(n,e){function t(i,r=Ar){let s,a=qt.getTransfer(r);if(i===ar)return n.UNSIGNED_BYTE;if(i===rd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===sd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===kf)return n.BYTE;if(i===Bf)return n.SHORT;if(i===La)return n.UNSIGNED_SHORT;if(i===id)return n.INT;if(i===os)return n.UNSIGNED_INT;if(i===rr)return n.FLOAT;if(i===za)return n.HALF_FLOAT;if(i===Vf)return n.ALPHA;if(i===Hf)return n.RGB;if(i===Ci)return n.RGBA;if(i===Gf)return n.LUMINANCE;if(i===Wf)return n.LUMINANCE_ALPHA;if(i===ks)return n.DEPTH_COMPONENT;if(i===qs)return n.DEPTH_STENCIL;if(i===qf)return n.RED;if(i===ad)return n.RED_INTEGER;if(i===Xf)return n.RG;if(i===od)return n.RG_INTEGER;if(i===ld)return n.RGBA_INTEGER;if(i===Ho||i===Go||i===Wo||i===qo)if(a===Qt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ho)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Go)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ho)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Go)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Kc||i===Qc||i===eu||i===tu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Kc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===eu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===tu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nu||i===iu||i===ru)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===nu||i===iu)return a===Qt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ru)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===su||i===au||i===ou||i===lu||i===cu||i===uu||i===du||i===hu||i===fu||i===pu||i===mu||i===gu||i===vu||i===xu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===su)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===au)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ou)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lu)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cu)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uu)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===du)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hu)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fu)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pu)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mu)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gu)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vu)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xu)return a===Qt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xo||i===yu||i===_u)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Xo)return a===Qt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_u)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jf||i===bu||i===Mu||i===wu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Xo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===bu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ws?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Bu=class extends Jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Bi=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},I1={type:"move"},Ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),f=this._getHandJoint(l,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,v=.005;l.inputState.pinching&&h>p+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(I1)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Bi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},L1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,D1=`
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

}`,zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new ai,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Vi({vertexShader:L1,fragmentShader:D1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new Ys(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vu=class extends Pr{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,p=null,v=null,x=new zu,g=t.getContextAttributes(),f=null,M=null,w=[],E=[],D=new Nt,C=null,R=new Jn;R.layers.enable(1),R.viewport=new Yt;let U=new Jn;U.layers.enable(2),U.viewport=new Yt;let k=[R,U],b=new Bu;b.layers.enable(1),b.layers.enable(2);let S=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let $=w[q];return $===void 0&&($=new Ia,w[q]=$),$.getTargetRaySpace()},this.getControllerGrip=function(q){let $=w[q];return $===void 0&&($=new Ia,w[q]=$),$.getGripSpace()},this.getHand=function(q){let $=w[q];return $===void 0&&($=new Ia,w[q]=$),$.getHandSpace()};function z(q){let $=E.indexOf(q.inputSource);if($===-1)return;let ae=w[$];ae!==void 0&&(ae.update(q.inputSource,q.frame,l||a),ae.dispatchEvent({type:q.type,data:q.inputSource}))}function H(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",L);for(let q=0;q<w.length;q++){let $=E[q];$!==null&&(E[q]=null,w[q].disconnect($))}S=null,V=null,x.reset(),e.setRenderTarget(f),p=null,h=null,d=null,r=null,M=null,J.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",H),r.addEventListener("inputsourceschange",L),g.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(D),r.renderState.layers===void 0){let $={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,$),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new or(p.framebufferWidth,p.framebufferHeight,{format:Ci,type:ar,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let $=null,ae=null,fe=null;g.depth&&(fe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=g.stencil?qs:ks,ae=g.stencil?Ws:os);let we={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};d=new XRWebGLBinding(r,t),h=d.createProjectionLayer(we),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new or(h.textureWidth,h.textureHeight,{format:Ci,type:ar,depthTexture:new al(h.textureWidth,h.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),J.setContext(r),J.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function L(q){for(let $=0;$<q.removed.length;$++){let ae=q.removed[$],fe=E.indexOf(ae);fe>=0&&(E[fe]=null,w[fe].disconnect(ae))}for(let $=0;$<q.added.length;$++){let ae=q.added[$],fe=E.indexOf(ae);if(fe===-1){for(let Ae=0;Ae<w.length;Ae++)if(Ae>=E.length){E.push(ae),fe=Ae;break}else if(E[Ae]===null){E[Ae]=ae,fe=Ae;break}if(fe===-1)break}let we=w[fe];we&&we.connect(ae)}}let F=new ee,j=new ee;function Z(q,$,ae){F.setFromMatrixPosition($.matrixWorld),j.setFromMatrixPosition(ae.matrixWorld);let fe=F.distanceTo(j),we=$.projectionMatrix.elements,Ae=ae.projectionMatrix.elements,Ce=we[14]/(we[10]-1),Ye=we[14]/(we[10]+1),$e=(we[9]+1)/we[5],G=(we[9]-1)/we[5],Mt=(we[8]-1)/we[0],pt=(Ae[8]+1)/Ae[0],ht=Ce*Mt,be=Ce*pt,Ge=fe/(-Mt+pt),Ie=Ge*-Mt;if($.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ie),q.translateZ(Ge),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),we[10]===-1)q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let T=Ce+Ge,A=Ye+Ge,Q=ht-Ie,le=be+(fe-Ie),ye=$e*Ye/A*T,ge=G*Ye/A*T;q.projectionMatrix.makePerspective(Q,le,ye,ge,T,A),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function xe(q,$){$===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices($.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let $=q.near,ae=q.far;x.texture!==null&&(x.depthNear>0&&($=x.depthNear),x.depthFar>0&&(ae=x.depthFar)),b.near=U.near=R.near=$,b.far=U.far=R.far=ae,(S!==b.near||V!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),S=b.near,V=b.far);let fe=q.parent,we=b.cameras;xe(b,fe);for(let Ae=0;Ae<we.length;Ae++)xe(we[Ae],fe);we.length===2?Z(b,R,U):b.projectionMatrix.copy(R.projectionMatrix),de(q,b,fe)};function de(q,$,ae){ae===null?q.matrix.copy($.matrixWorld):(q.matrix.copy(ae.matrixWorld),q.matrix.invert(),q.matrix.multiply($.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy($.projectionMatrix),q.projectionMatrixInverse.copy($.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Eu*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(q){c=q,h!==null&&(h.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let ve=null;function K(q,$){if(u=$.getViewerPose(l||a),v=$,u!==null){let ae=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let fe=!1;ae.length!==b.cameras.length&&(b.cameras.length=0,fe=!0);for(let Ae=0;Ae<ae.length;Ae++){let Ce=ae[Ae],Ye=null;if(p!==null)Ye=p.getViewport(Ce);else{let G=d.getViewSubImage(h,Ce);Ye=G.viewport,Ae===0&&(e.setRenderTargetTextures(M,G.colorTexture,h.ignoreDepthValues?void 0:G.depthStencilTexture),e.setRenderTarget(M))}let $e=k[Ae];$e===void 0&&($e=new Jn,$e.layers.enable(Ae),$e.viewport=new Yt,k[Ae]=$e),$e.matrix.fromArray(Ce.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(Ce.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),Ae===0&&(b.matrix.copy($e.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),fe===!0&&b.cameras.push($e)}let we=r.enabledFeatures;if(we&&we.includes("depth-sensing")){let Ae=d.getDepthInformation(ae[0]);Ae&&Ae.isValid&&Ae.texture&&x.init(e,Ae,r.renderState)}}for(let ae=0;ae<w.length;ae++){let fe=E[ae],we=w[ae];fe!==null&&we!==void 0&&we.update(fe,$,l||a)}ve&&ve(q,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),v=null}let J=new Qf;J.setAnimationLoop(K),this.setAnimationLoop=function(q){ve=q},this.dispose=function(){}}},ns=new zi,U1=new Jt;function N1(n,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,Kf(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function r(g,f,M,w,E){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(g,f):f.isMeshToonMaterial?(s(g,f),d(g,f)):f.isMeshPhongMaterial?(s(g,f),u(g,f)):f.isMeshStandardMaterial?(s(g,f),h(g,f),f.isMeshPhysicalMaterial&&p(g,f,E)):f.isMeshMatcapMaterial?(s(g,f),v(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),x(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?c(g,f,M,w):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Bn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Bn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let M=e.get(f),w=M.envMap,E=M.envMapRotation;w&&(g.envMap.value=w,ns.copy(E),ns.x*=-1,ns.y*=-1,ns.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),g.envMapRotation.value.setFromMatrix4(U1.makeRotationFromEuler(ns)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,M,w){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*M,g.scale.value=w*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function h(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,M){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Bn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){let M=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function F1(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,w){let E=w.program;i.uniformBlockBinding(M,E)}function l(M,w){let E=r[M.id];E===void 0&&(v(M),E=u(M),r[M.id]=E,M.addEventListener("dispose",g));let D=w.program;i.updateUBOMapping(M,D);let C=e.render.frame;s[M.id]!==C&&(h(M),s[M.id]=C)}function u(M){let w=d();M.__bindingPointIndex=w;let E=n.createBuffer(),D=M.__size,C=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,D,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,E),E}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){let w=r[M.id],E=M.uniforms,D=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let C=0,R=E.length;C<R;C++){let U=Array.isArray(E[C])?E[C]:[E[C]];for(let k=0,b=U.length;k<b;k++){let S=U[k];if(p(S,C,k,D)===!0){let V=S.__offset,z=Array.isArray(S.value)?S.value:[S.value],H=0;for(let L=0;L<z.length;L++){let F=z[L],j=x(F);typeof F=="number"||typeof F=="boolean"?(S.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,V+H,S.__data)):F.isMatrix3?(S.__data[0]=F.elements[0],S.__data[1]=F.elements[1],S.__data[2]=F.elements[2],S.__data[3]=0,S.__data[4]=F.elements[3],S.__data[5]=F.elements[4],S.__data[6]=F.elements[5],S.__data[7]=0,S.__data[8]=F.elements[6],S.__data[9]=F.elements[7],S.__data[10]=F.elements[8],S.__data[11]=0):(F.toArray(S.__data,H),H+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(M,w,E,D){let C=M.value,R=w+"_"+E;if(D[R]===void 0)return typeof C=="number"||typeof C=="boolean"?D[R]=C:D[R]=C.clone(),!0;{let U=D[R];if(typeof C=="number"||typeof C=="boolean"){if(U!==C)return D[R]=C,!0}else if(U.equals(C)===!1)return U.copy(C),!0}return!1}function v(M){let w=M.uniforms,E=0,D=16;for(let R=0,U=w.length;R<U;R++){let k=Array.isArray(w[R])?w[R]:[w[R]];for(let b=0,S=k.length;b<S;b++){let V=k[b],z=Array.isArray(V.value)?V.value:[V.value];for(let H=0,L=z.length;H<L;H++){let F=z[H],j=x(F),Z=E%D,xe=Z%j.boundary,de=Z+xe;E+=xe,de!==0&&D-de<j.storage&&(E+=D-de),V.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=E,E+=j.storage}}}let C=E%D;return C>0&&(E+=D-C),M.__size=E,M.__cache={},this}function x(M){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=48,w.storage=48):M.isMatrix4?(w.boundary=64,w.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),w}function g(M){let w=M.target;w.removeEventListener("dispose",g);let E=a.indexOf(w.__bindingPointIndex);a.splice(E,1),n.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function f(){for(let M in r)n.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:c,update:l,dispose:f}}var ol=class{constructor(e={}){let{canvas:t=B0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=a;let p=new Uint32Array(4),v=new Int32Array(4),x=null,g=null,f=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=si,this.toneMapping=Cr,this.toneMappingExposure=1;let w=this,E=!1,D=0,C=0,R=null,U=-1,k=null,b=new Yt,S=new Yt,V=null,z=new Rt(0),H=0,L=t.width,F=t.height,j=1,Z=null,xe=null,de=new Yt(0,0,L,F),ve=new Yt(0,0,L,F),K=!1,J=new Na,q=!1,$=!1,ae=new Jt,fe=new Jt,we=new ee,Ae=new Yt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function $e(){return R===null?j:1}let G=i;function Mt(I,te){return t.getContext(I,te)}try{let I={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",Me,!1),G===null){let te="webgl2";if(G=Mt(te,I),G===null)throw Mt(te)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let pt,ht,be,Ge,Ie,T,A,Q,le,ye,ge,De,Fe,Oe,st,Se,He,ot,Je,Ue,ft,We,At,X;function Xe(){pt=new Ky(G),pt.init(),We=new P1(G,pt),ht=new Xy(G,pt,e,We),be=new T1(G),ht.reverseDepthBuffer&&be.buffers.depth.setReversed(!0),Ge=new t_(G),Ie=new p1,T=new R1(G,pt,be,Ie,ht,We,Ge),A=new Yy(w),Q=new Jy(w),le=new lv(G),At=new Wy(G,le),ye=new Qy(G,le,Ge,At),ge=new i_(G,ye,le,Ge),Je=new n_(G,ht,T),Se=new jy(Ie),De=new f1(w,A,Q,pt,ht,At,Se),Fe=new N1(w,Ie),Oe=new g1,st=new M1(pt),ot=new Gy(w,A,Q,be,ge,h,c),He=new E1(w,ge,ht),X=new F1(G,Ge,ht,be),Ue=new qy(G,pt,Ge),ft=new e_(G,pt,Ge),Ge.programs=De.programs,w.capabilities=ht,w.extensions=pt,w.properties=Ie,w.renderLists=Oe,w.shadowMap=He,w.state=be,w.info=Ge}Xe();let ce=new Vu(w,G);this.xr=ce,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let I=pt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=pt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(I){I!==void 0&&(j=I,this.setSize(L,F,!1))},this.getSize=function(I){return I.set(L,F)},this.setSize=function(I,te,oe=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=I,F=te,t.width=Math.floor(I*j),t.height=Math.floor(te*j),oe===!0&&(t.style.width=I+"px",t.style.height=te+"px"),this.setViewport(0,0,I,te)},this.getDrawingBufferSize=function(I){return I.set(L*j,F*j).floor()},this.setDrawingBufferSize=function(I,te,oe){L=I,F=te,j=oe,t.width=Math.floor(I*oe),t.height=Math.floor(te*oe),this.setViewport(0,0,I,te)},this.getCurrentViewport=function(I){return I.copy(b)},this.getViewport=function(I){return I.copy(de)},this.setViewport=function(I,te,oe,ue){I.isVector4?de.set(I.x,I.y,I.z,I.w):de.set(I,te,oe,ue),be.viewport(b.copy(de).multiplyScalar(j).round())},this.getScissor=function(I){return I.copy(ve)},this.setScissor=function(I,te,oe,ue){I.isVector4?ve.set(I.x,I.y,I.z,I.w):ve.set(I,te,oe,ue),be.scissor(S.copy(ve).multiplyScalar(j).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(I){be.setScissorTest(K=I)},this.setOpaqueSort=function(I){Z=I},this.setTransparentSort=function(I){xe=I},this.getClearColor=function(I){return I.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor.apply(ot,arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha.apply(ot,arguments)},this.clear=function(I=!0,te=!0,oe=!0){let ue=0;if(I){let re=!1;if(R!==null){let Ne=R.texture.format;re=Ne===ld||Ne===od||Ne===ad}if(re){let Ne=R.texture.type,Ze=Ne===ar||Ne===os||Ne===La||Ne===Ws||Ne===rd||Ne===sd,tt=ot.getClearColor(),it=ot.getClearAlpha(),dt=tt.r,gt=tt.g,at=tt.b;Ze?(p[0]=dt,p[1]=gt,p[2]=at,p[3]=it,G.clearBufferuiv(G.COLOR,0,p)):(v[0]=dt,v[1]=gt,v[2]=at,v[3]=it,G.clearBufferiv(G.COLOR,0,v))}else ue|=G.COLOR_BUFFER_BIT}te&&(ue|=G.DEPTH_BUFFER_BIT,G.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),oe&&(ue|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Oe.dispose(),st.dispose(),Ie.dispose(),A.dispose(),Q.dispose(),ge.dispose(),At.dispose(),X.dispose(),De.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",ln),ce.removeEventListener("sessionend",ci),Cn.stop()};function _e(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let I=Ge.autoReset,te=He.enabled,oe=He.autoUpdate,ue=He.needsUpdate,re=He.type;Xe(),Ge.autoReset=I,He.enabled=te,He.autoUpdate=oe,He.needsUpdate=ue,He.type=re}function Me(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ze(I){let te=I.target;te.removeEventListener("dispose",ze),ct(te)}function ct(I){xt(I),Ie.remove(I)}function xt(I){let te=Ie.get(I).programs;te!==void 0&&(te.forEach(function(oe){De.releaseProgram(oe)}),I.isShaderMaterial&&De.releaseShaderCache(I))}this.renderBufferDirect=function(I,te,oe,ue,re,Ne){te===null&&(te=Ce);let Ze=re.isMesh&&re.matrixWorld.determinant()<0,tt=Ul(I,te,oe,ue,re);be.setMaterial(ue,Ze);let it=oe.index,dt=1;if(ue.wireframe===!0){if(it=ye.getWireframeAttribute(oe),it===void 0)return;dt=2}let gt=oe.drawRange,at=oe.attributes.position,Ut=gt.start*dt,jt=(gt.start+gt.count)*dt;Ne!==null&&(Ut=Math.max(Ut,Ne.start*dt),jt=Math.min(jt,(Ne.start+Ne.count)*dt)),it!==null?(Ut=Math.max(Ut,0),jt=Math.min(jt,it.count)):at!=null&&(Ut=Math.max(Ut,0),jt=Math.min(jt,at.count));let $t=jt-Ut;if($t<0||$t===1/0)return;At.setup(re,ue,tt,oe,it);let Gn,kt=Ue;if(it!==null&&(Gn=le.get(it),kt=ft,kt.setIndex(Gn)),re.isMesh)ue.wireframe===!0?(be.setLineWidth(ue.wireframeLinewidth*$e()),kt.setMode(G.LINES)):kt.setMode(G.TRIANGLES);else if(re.isLine){let Qe=ue.linewidth;Qe===void 0&&(Qe=1),be.setLineWidth(Qe*$e()),re.isLineSegments?kt.setMode(G.LINES):re.isLineLoop?kt.setMode(G.LINE_LOOP):kt.setMode(G.LINE_STRIP)}else re.isPoints?kt.setMode(G.POINTS):re.isSprite&&kt.setMode(G.TRIANGLES);if(re.isBatchedMesh)if(re._multiDrawInstances!==null)kt.renderMultiDrawInstances(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount,re._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))kt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let Qe=re._multiDrawStarts,yn=re._multiDrawCounts,Ot=re._multiDrawCount,Nn=it?le.get(it).bytesPerElement:1,fr=Ie.get(ue).currentProgram.getUniforms();for(let Rn=0;Rn<Ot;Rn++)fr.setValue(G,"_gl_DrawID",Rn),kt.render(Qe[Rn]/Nn,yn[Rn])}else if(re.isInstancedMesh)kt.renderInstances(Ut,$t,re.count);else if(oe.isInstancedBufferGeometry){let Qe=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,yn=Math.min(oe.instanceCount,Qe);kt.renderInstances(Ut,$t,yn)}else kt.render(Ut,$t)};function et(I,te,oe){I.transparent===!0&&I.side===kn&&I.forceSinglePass===!1?(I.side=Bn,I.needsUpdate=!0,Di(I,te,oe),I.side=Rr,I.needsUpdate=!0,Di(I,te,oe),I.side=kn):Di(I,te,oe)}this.compile=function(I,te,oe=null){oe===null&&(oe=I),g=st.get(oe),g.init(te),M.push(g),oe.traverseVisible(function(re){re.isLight&&re.layers.test(te.layers)&&(g.pushLight(re),re.castShadow&&g.pushShadow(re))}),I!==oe&&I.traverseVisible(function(re){re.isLight&&re.layers.test(te.layers)&&(g.pushLight(re),re.castShadow&&g.pushShadow(re))}),g.setupLights();let ue=new Set;return I.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Ne=re.material;if(Ne)if(Array.isArray(Ne))for(let Ze=0;Ze<Ne.length;Ze++){let tt=Ne[Ze];et(tt,oe,re),ue.add(tt)}else et(Ne,oe,re),ue.add(Ne)}),M.pop(),g=null,ue},this.compileAsync=function(I,te,oe=null){let ue=this.compile(I,te,oe);return new Promise(re=>{function Ne(){if(ue.forEach(function(Ze){Ie.get(Ze).currentProgram.isReady()&&ue.delete(Ze)}),ue.size===0){re(I);return}setTimeout(Ne,10)}pt.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Dt=null;function zt(I){Dt&&Dt(I)}function ln(){Cn.stop()}function ci(){Cn.start()}let Cn=new Qf;Cn.setAnimationLoop(zt),typeof self<"u"&&Cn.setContext(self),this.setAnimationLoop=function(I){Dt=I,ce.setAnimationLoop(I),I===null?Cn.stop():Cn.start()},ce.addEventListener("sessionstart",ln),ce.addEventListener("sessionend",ci),this.render=function(I,te){if(te!==void 0&&te.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(te),te=ce.getCamera()),I.isScene===!0&&I.onBeforeRender(w,I,te,R),g=st.get(I,M.length),g.init(te),M.push(g),fe.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),J.setFromProjectionMatrix(fe),$=this.localClippingEnabled,q=Se.init(this.clippingPlanes,$),x=Oe.get(I,f.length),x.init(),f.push(x),ce.enabled===!0&&ce.isPresenting===!0){let Ne=w.xr.getDepthSensingMesh();Ne!==null&&yi(Ne,te,-1/0,w.sortObjects)}yi(I,te,0,w.sortObjects),x.finish(),w.sortObjects===!0&&x.sort(Z,xe),Ye=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Ye&&ot.addToRenderList(x,I),this.info.render.frame++,q===!0&&Se.beginShadows();let oe=g.state.shadowsArray;He.render(oe,I,te),q===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();let ue=x.opaque,re=x.transmissive;if(g.setupLights(),te.isArrayCamera){let Ne=te.cameras;if(re.length>0)for(let Ze=0,tt=Ne.length;Ze<tt;Ze++){let it=Ne[Ze];bi(ue,re,I,it)}Ye&&ot.render(I);for(let Ze=0,tt=Ne.length;Ze<tt;Ze++){let it=Ne[Ze];_i(x,I,it,it.viewport)}}else re.length>0&&bi(ue,re,I,te),Ye&&ot.render(I),_i(x,I,te);R!==null&&(T.updateMultisampleRenderTarget(R),T.updateRenderTargetMipmap(R)),I.isScene===!0&&I.onAfterRender(w,I,te),At.resetDefaultState(),U=-1,k=null,M.pop(),M.length>0?(g=M[M.length-1],q===!0&&Se.setGlobalState(w.clippingPlanes,g.state.camera)):g=null,f.pop(),f.length>0?x=f[f.length-1]:x=null};function yi(I,te,oe,ue){if(I.visible===!1)return;if(I.layers.test(te.layers)){if(I.isGroup)oe=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(te);else if(I.isLight)g.pushLight(I),I.castShadow&&g.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||J.intersectsSprite(I)){ue&&Ae.setFromMatrixPosition(I.matrixWorld).applyMatrix4(fe);let Ze=ge.update(I),tt=I.material;tt.visible&&x.push(I,Ze,tt,oe,Ae.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||J.intersectsObject(I))){let Ze=ge.update(I),tt=I.material;if(ue&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ae.copy(I.boundingSphere.center)):(Ze.boundingSphere===null&&Ze.computeBoundingSphere(),Ae.copy(Ze.boundingSphere.center)),Ae.applyMatrix4(I.matrixWorld).applyMatrix4(fe)),Array.isArray(tt)){let it=Ze.groups;for(let dt=0,gt=it.length;dt<gt;dt++){let at=it[dt],Ut=tt[at.materialIndex];Ut&&Ut.visible&&x.push(I,Ze,Ut,oe,Ae.z,at)}}else tt.visible&&x.push(I,Ze,tt,oe,Ae.z,null)}}let Ne=I.children;for(let Ze=0,tt=Ne.length;Ze<tt;Ze++)yi(Ne[Ze],te,oe,ue)}function _i(I,te,oe,ue){let re=I.opaque,Ne=I.transmissive,Ze=I.transparent;g.setupLightsView(oe),q===!0&&Se.setGlobalState(w.clippingPlanes,oe),ue&&be.viewport(b.copy(ue)),re.length>0&&xn(re,te,oe),Ne.length>0&&xn(Ne,te,oe),Ze.length>0&&xn(Ze,te,oe),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function bi(I,te,oe,ue){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ue.id]===void 0&&(g.state.transmissionRenderTarget[ue.id]=new or(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?za:ar,minFilter:as,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace}));let Ne=g.state.transmissionRenderTarget[ue.id],Ze=ue.viewport||b;Ne.setSize(Ze.z,Ze.w);let tt=w.getRenderTarget();w.setRenderTarget(Ne),w.getClearColor(z),H=w.getClearAlpha(),H<1&&w.setClearColor(16777215,.5),w.clear(),Ye&&ot.render(oe);let it=w.toneMapping;w.toneMapping=Cr;let dt=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),g.setupLightsView(ue),q===!0&&Se.setGlobalState(w.clippingPlanes,ue),xn(I,oe,ue),T.updateMultisampleRenderTarget(Ne),T.updateRenderTargetMipmap(Ne),pt.has("WEBGL_multisampled_render_to_texture")===!1){let gt=!1;for(let at=0,Ut=te.length;at<Ut;at++){let jt=te[at],$t=jt.object,Gn=jt.geometry,kt=jt.material,Qe=jt.group;if(kt.side===kn&&$t.layers.test(ue.layers)){let yn=kt.side;kt.side=Bn,kt.needsUpdate=!0,dr($t,oe,ue,Gn,kt,Qe),kt.side=yn,kt.needsUpdate=!0,gt=!0}}gt===!0&&(T.updateMultisampleRenderTarget(Ne),T.updateRenderTargetMipmap(Ne))}w.setRenderTarget(tt),w.setClearColor(z,H),dt!==void 0&&(ue.viewport=dt),w.toneMapping=it}function xn(I,te,oe){let ue=te.isScene===!0?te.overrideMaterial:null;for(let re=0,Ne=I.length;re<Ne;re++){let Ze=I[re],tt=Ze.object,it=Ze.geometry,dt=ue===null?Ze.material:ue,gt=Ze.group;tt.layers.test(oe.layers)&&dr(tt,te,oe,it,dt,gt)}}function dr(I,te,oe,ue,re,Ne){I.onBeforeRender(w,te,oe,ue,re,Ne),I.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),re.onBeforeRender(w,te,oe,ue,I,Ne),re.transparent===!0&&re.side===kn&&re.forceSinglePass===!1?(re.side=Bn,re.needsUpdate=!0,w.renderBufferDirect(oe,te,ue,re,I,Ne),re.side=Rr,re.needsUpdate=!0,w.renderBufferDirect(oe,te,ue,re,I,Ne),re.side=kn):w.renderBufferDirect(oe,te,ue,re,I,Ne),I.onAfterRender(w,te,oe,ue,re,Ne)}function Di(I,te,oe){te.isScene!==!0&&(te=Ce);let ue=Ie.get(I),re=g.state.lights,Ne=g.state.shadowsArray,Ze=re.state.version,tt=De.getParameters(I,re.state,Ne,te,oe),it=De.getProgramCacheKey(tt),dt=ue.programs;ue.environment=I.isMeshStandardMaterial?te.environment:null,ue.fog=te.fog,ue.envMap=(I.isMeshStandardMaterial?Q:A).get(I.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&I.envMap===null?te.environmentRotation:I.envMapRotation,dt===void 0&&(I.addEventListener("dispose",ze),dt=new Map,ue.programs=dt);let gt=dt.get(it);if(gt!==void 0){if(ue.currentProgram===gt&&ue.lightsStateVersion===Ze)return Za(I,tt),gt}else tt.uniforms=De.getUniforms(I),I.onBeforeCompile(tt,w),gt=De.acquireProgram(tt,it),dt.set(it,gt),ue.uniforms=tt.uniforms;let at=ue.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(at.clippingPlanes=Se.uniform),Za(I,tt),ue.needsLights=Fl(I),ue.lightsStateVersion=Ze,ue.needsLights&&(at.ambientLightColor.value=re.state.ambient,at.lightProbe.value=re.state.probe,at.directionalLights.value=re.state.directional,at.directionalLightShadows.value=re.state.directionalShadow,at.spotLights.value=re.state.spot,at.spotLightShadows.value=re.state.spotShadow,at.rectAreaLights.value=re.state.rectArea,at.ltc_1.value=re.state.rectAreaLTC1,at.ltc_2.value=re.state.rectAreaLTC2,at.pointLights.value=re.state.point,at.pointLightShadows.value=re.state.pointShadow,at.hemisphereLights.value=re.state.hemi,at.directionalShadowMap.value=re.state.directionalShadowMap,at.directionalShadowMatrix.value=re.state.directionalShadowMatrix,at.spotShadowMap.value=re.state.spotShadowMap,at.spotLightMatrix.value=re.state.spotLightMatrix,at.spotLightMap.value=re.state.spotLightMap,at.pointShadowMap.value=re.state.pointShadowMap,at.pointShadowMatrix.value=re.state.pointShadowMatrix),ue.currentProgram=gt,ue.uniformsList=null,gt}function hr(I){if(I.uniformsList===null){let te=I.currentProgram.getUniforms();I.uniformsList=zs.seqWithValue(te.seq,I.uniforms)}return I.uniformsList}function Za(I,te){let oe=Ie.get(I);oe.outputColorSpace=te.outputColorSpace,oe.batching=te.batching,oe.batchingColor=te.batchingColor,oe.instancing=te.instancing,oe.instancingColor=te.instancingColor,oe.instancingMorph=te.instancingMorph,oe.skinning=te.skinning,oe.morphTargets=te.morphTargets,oe.morphNormals=te.morphNormals,oe.morphColors=te.morphColors,oe.morphTargetsCount=te.morphTargetsCount,oe.numClippingPlanes=te.numClippingPlanes,oe.numIntersection=te.numClipIntersection,oe.vertexAlphas=te.vertexAlphas,oe.vertexTangents=te.vertexTangents,oe.toneMapping=te.toneMapping}function Ul(I,te,oe,ue,re){te.isScene!==!0&&(te=Ce),T.resetTextureUnits();let Ne=te.fog,Ze=ue.isMeshStandardMaterial?te.environment:null,tt=R===null?w.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Dr,it=(ue.isMeshStandardMaterial?Q:A).get(ue.envMap||Ze),dt=ue.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,gt=!!oe.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),at=!!oe.morphAttributes.position,Ut=!!oe.morphAttributes.normal,jt=!!oe.morphAttributes.color,$t=Cr;ue.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&($t=w.toneMapping);let Gn=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,kt=Gn!==void 0?Gn.length:0,Qe=Ie.get(ue),yn=g.state.lights;if(q===!0&&($===!0||I!==k)){let jn=I===k&&ue.id===U;Se.setState(ue,I,jn)}let Ot=!1;ue.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==yn.state.version||Qe.outputColorSpace!==tt||re.isBatchedMesh&&Qe.batching===!1||!re.isBatchedMesh&&Qe.batching===!0||re.isBatchedMesh&&Qe.batchingColor===!0&&re.colorTexture===null||re.isBatchedMesh&&Qe.batchingColor===!1&&re.colorTexture!==null||re.isInstancedMesh&&Qe.instancing===!1||!re.isInstancedMesh&&Qe.instancing===!0||re.isSkinnedMesh&&Qe.skinning===!1||!re.isSkinnedMesh&&Qe.skinning===!0||re.isInstancedMesh&&Qe.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&Qe.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&Qe.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&Qe.instancingMorph===!1&&re.morphTexture!==null||Qe.envMap!==it||ue.fog===!0&&Qe.fog!==Ne||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==Se.numPlanes||Qe.numIntersection!==Se.numIntersection)||Qe.vertexAlphas!==dt||Qe.vertexTangents!==gt||Qe.morphTargets!==at||Qe.morphNormals!==Ut||Qe.morphColors!==jt||Qe.toneMapping!==$t||Qe.morphTargetsCount!==kt)&&(Ot=!0):(Ot=!0,Qe.__version=ue.version);let Nn=Qe.currentProgram;Ot===!0&&(Nn=Di(ue,te,re));let fr=!1,Rn=!1,ca=!1,sn=Nn.getUniforms(),Ui=Qe.uniforms;if(be.useProgram(Nn.program)&&(fr=!0,Rn=!0,ca=!0),ue.id!==U&&(U=ue.id,Rn=!0),fr||k!==I){ht.reverseDepthBuffer?(ae.copy(I.projectionMatrix),V0(ae),H0(ae),sn.setValue(G,"projectionMatrix",ae)):sn.setValue(G,"projectionMatrix",I.projectionMatrix),sn.setValue(G,"viewMatrix",I.matrixWorldInverse);let jn=sn.map.cameraPosition;jn!==void 0&&jn.setValue(G,we.setFromMatrixPosition(I.matrixWorld)),ht.logarithmicDepthBuffer&&sn.setValue(G,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&sn.setValue(G,"isOrthographic",I.isOrthographicCamera===!0),k!==I&&(k=I,Rn=!0,ca=!0)}if(re.isSkinnedMesh){sn.setOptional(G,re,"bindMatrix"),sn.setOptional(G,re,"bindMatrixInverse");let jn=re.skeleton;jn&&(jn.boneTexture===null&&jn.computeBoneTexture(),sn.setValue(G,"boneTexture",jn.boneTexture,T))}re.isBatchedMesh&&(sn.setOptional(G,re,"batchingTexture"),sn.setValue(G,"batchingTexture",re._matricesTexture,T),sn.setOptional(G,re,"batchingIdTexture"),sn.setValue(G,"batchingIdTexture",re._indirectTexture,T),sn.setOptional(G,re,"batchingColorTexture"),re._colorsTexture!==null&&sn.setValue(G,"batchingColorTexture",re._colorsTexture,T));let Br=oe.morphAttributes;if((Br.position!==void 0||Br.normal!==void 0||Br.color!==void 0)&&Je.update(re,oe,Nn),(Rn||Qe.receiveShadow!==re.receiveShadow)&&(Qe.receiveShadow=re.receiveShadow,sn.setValue(G,"receiveShadow",re.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(Ui.envMap.value=it,Ui.flipEnvMap.value=it.isCubeTexture&&it.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&te.environment!==null&&(Ui.envMapIntensity.value=te.environmentIntensity),Rn&&(sn.setValue(G,"toneMappingExposure",w.toneMappingExposure),Qe.needsLights&&Nl(Ui,ca),Ne&&ue.fog===!0&&Fe.refreshFogUniforms(Ui,Ne),Fe.refreshMaterialUniforms(Ui,ue,j,F,g.state.transmissionRenderTarget[I.id]),zs.upload(G,hr(Qe),Ui,T)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(zs.upload(G,hr(Qe),Ui,T),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&sn.setValue(G,"center",re.center),sn.setValue(G,"modelViewMatrix",re.modelViewMatrix),sn.setValue(G,"normalMatrix",re.normalMatrix),sn.setValue(G,"modelMatrix",re.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let jn=ue.uniformsGroups;for(let ys=0,Ol=jn.length;ys<Ol;ys++){let Ja=jn[ys];X.update(Ja,Nn),X.bind(Ja,Nn)}}return Nn}function Nl(I,te){I.ambientLightColor.needsUpdate=te,I.lightProbe.needsUpdate=te,I.directionalLights.needsUpdate=te,I.directionalLightShadows.needsUpdate=te,I.pointLights.needsUpdate=te,I.pointLightShadows.needsUpdate=te,I.spotLights.needsUpdate=te,I.spotLightShadows.needsUpdate=te,I.rectAreaLights.needsUpdate=te,I.hemisphereLights.needsUpdate=te}function Fl(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(I,te,oe){Ie.get(I.texture).__webglTexture=te,Ie.get(I.depthTexture).__webglTexture=oe;let ue=Ie.get(I);ue.__hasExternalTextures=!0,ue.__autoAllocateDepthBuffer=oe===void 0,ue.__autoAllocateDepthBuffer||pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ue.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,te){let oe=Ie.get(I);oe.__webglFramebuffer=te,oe.__useDefaultFramebuffer=te===void 0},this.setRenderTarget=function(I,te=0,oe=0){R=I,D=te,C=oe;let ue=!0,re=null,Ne=!1,Ze=!1;if(I){let it=Ie.get(I);if(it.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(G.FRAMEBUFFER,null),ue=!1;else if(it.__webglFramebuffer===void 0)T.setupRenderTarget(I);else if(it.__hasExternalTextures)T.rebindTextures(I,Ie.get(I.texture).__webglTexture,Ie.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let at=I.depthTexture;if(it.__boundDepthTexture!==at){if(at!==null&&Ie.has(at)&&(I.width!==at.image.width||I.height!==at.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(I)}}let dt=I.texture;(dt.isData3DTexture||dt.isDataArrayTexture||dt.isCompressedArrayTexture)&&(Ze=!0);let gt=Ie.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(gt[te])?re=gt[te][oe]:re=gt[te],Ne=!0):I.samples>0&&T.useMultisampledRTT(I)===!1?re=Ie.get(I).__webglMultisampledFramebuffer:Array.isArray(gt)?re=gt[oe]:re=gt,b.copy(I.viewport),S.copy(I.scissor),V=I.scissorTest}else b.copy(de).multiplyScalar(j).floor(),S.copy(ve).multiplyScalar(j).floor(),V=K;if(be.bindFramebuffer(G.FRAMEBUFFER,re)&&ue&&be.drawBuffers(I,re),be.viewport(b),be.scissor(S),be.setScissorTest(V),Ne){let it=Ie.get(I.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+te,it.__webglTexture,oe)}else if(Ze){let it=Ie.get(I.texture),dt=te||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,it.__webglTexture,oe||0,dt)}U=-1},this.readRenderTargetPixels=function(I,te,oe,ue,re,Ne,Ze){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let tt=Ie.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ze!==void 0&&(tt=tt[Ze]),tt){be.bindFramebuffer(G.FRAMEBUFFER,tt);try{let it=I.texture,dt=it.format,gt=it.type;if(!ht.textureFormatReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=I.width-ue&&oe>=0&&oe<=I.height-re&&G.readPixels(te,oe,ue,re,We.convert(dt),We.convert(gt),Ne)}finally{let it=R!==null?Ie.get(R).__webglFramebuffer:null;be.bindFramebuffer(G.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(I,te,oe,ue,re,Ne,Ze){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let tt=Ie.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ze!==void 0&&(tt=tt[Ze]),tt){let it=I.texture,dt=it.format,gt=it.type;if(!ht.textureFormatReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(te>=0&&te<=I.width-ue&&oe>=0&&oe<=I.height-re){be.bindFramebuffer(G.FRAMEBUFFER,tt);let at=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,at),G.bufferData(G.PIXEL_PACK_BUFFER,Ne.byteLength,G.STREAM_READ),G.readPixels(te,oe,ue,re,We.convert(dt),We.convert(gt),0);let Ut=R!==null?Ie.get(R).__webglFramebuffer:null;be.bindFramebuffer(G.FRAMEBUFFER,Ut);let jt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await z0(G,jt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,at),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ne),G.deleteBuffer(at),G.deleteSync(jt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,te=null,oe=0){I.isTexture!==!0&&(jo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),te=arguments[0]||null,I=arguments[1]);let ue=Math.pow(2,-oe),re=Math.floor(I.image.width*ue),Ne=Math.floor(I.image.height*ue),Ze=te!==null?te.x:0,tt=te!==null?te.y:0;T.setTexture2D(I,0),G.copyTexSubImage2D(G.TEXTURE_2D,oe,0,0,Ze,tt,re,Ne),be.unbindTexture()},this.copyTextureToTexture=function(I,te,oe=null,ue=null,re=0){I.isTexture!==!0&&(jo("WebGLRenderer: copyTextureToTexture function signature has changed."),ue=arguments[0]||null,I=arguments[1],te=arguments[2],re=arguments[3]||0,oe=null);let Ne,Ze,tt,it,dt,gt;oe!==null?(Ne=oe.max.x-oe.min.x,Ze=oe.max.y-oe.min.y,tt=oe.min.x,it=oe.min.y):(Ne=I.image.width,Ze=I.image.height,tt=0,it=0),ue!==null?(dt=ue.x,gt=ue.y):(dt=0,gt=0);let at=We.convert(te.format),Ut=We.convert(te.type);T.setTexture2D(te,0),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,te.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,te.unpackAlignment);let jt=G.getParameter(G.UNPACK_ROW_LENGTH),$t=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Gn=G.getParameter(G.UNPACK_SKIP_PIXELS),kt=G.getParameter(G.UNPACK_SKIP_ROWS),Qe=G.getParameter(G.UNPACK_SKIP_IMAGES),yn=I.isCompressedTexture?I.mipmaps[re]:I.image;G.pixelStorei(G.UNPACK_ROW_LENGTH,yn.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,yn.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,tt),G.pixelStorei(G.UNPACK_SKIP_ROWS,it),I.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,re,dt,gt,Ne,Ze,at,Ut,yn.data):I.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,re,dt,gt,yn.width,yn.height,at,yn.data):G.texSubImage2D(G.TEXTURE_2D,re,dt,gt,Ne,Ze,at,Ut,yn),G.pixelStorei(G.UNPACK_ROW_LENGTH,jt),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,$t),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Gn),G.pixelStorei(G.UNPACK_SKIP_ROWS,kt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Qe),re===0&&te.generateMipmaps&&G.generateMipmap(G.TEXTURE_2D),be.unbindTexture()},this.copyTextureToTexture3D=function(I,te,oe=null,ue=null,re=0){I.isTexture!==!0&&(jo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),oe=arguments[0]||null,ue=arguments[1]||null,I=arguments[2],te=arguments[3],re=arguments[4]||0);let Ne,Ze,tt,it,dt,gt,at,Ut,jt,$t=I.isCompressedTexture?I.mipmaps[re]:I.image;oe!==null?(Ne=oe.max.x-oe.min.x,Ze=oe.max.y-oe.min.y,tt=oe.max.z-oe.min.z,it=oe.min.x,dt=oe.min.y,gt=oe.min.z):(Ne=$t.width,Ze=$t.height,tt=$t.depth,it=0,dt=0,gt=0),ue!==null?(at=ue.x,Ut=ue.y,jt=ue.z):(at=0,Ut=0,jt=0);let Gn=We.convert(te.format),kt=We.convert(te.type),Qe;if(te.isData3DTexture)T.setTexture3D(te,0),Qe=G.TEXTURE_3D;else if(te.isDataArrayTexture||te.isCompressedArrayTexture)T.setTexture2DArray(te,0),Qe=G.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,te.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,te.unpackAlignment);let yn=G.getParameter(G.UNPACK_ROW_LENGTH),Ot=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Nn=G.getParameter(G.UNPACK_SKIP_PIXELS),fr=G.getParameter(G.UNPACK_SKIP_ROWS),Rn=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,$t.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,$t.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,it),G.pixelStorei(G.UNPACK_SKIP_ROWS,dt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,gt),I.isDataTexture||I.isData3DTexture?G.texSubImage3D(Qe,re,at,Ut,jt,Ne,Ze,tt,Gn,kt,$t.data):te.isCompressedArrayTexture?G.compressedTexSubImage3D(Qe,re,at,Ut,jt,Ne,Ze,tt,Gn,$t.data):G.texSubImage3D(Qe,re,at,Ut,jt,Ne,Ze,tt,Gn,kt,$t),G.pixelStorei(G.UNPACK_ROW_LENGTH,yn),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ot),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Nn),G.pixelStorei(G.UNPACK_SKIP_ROWS,fr),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Rn),re===0&&te.generateMipmaps&&G.generateMipmap(Qe),be.unbindTexture()},this.initRenderTarget=function(I){Ie.get(I).__webglFramebuffer===void 0&&T.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?T.setTextureCube(I,0):I.isData3DTexture?T.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?T.setTexture2DArray(I,0):T.setTexture2D(I,0),be.unbindTexture()},this.resetState=function(){D=0,C=0,R=null,be.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===cd?"display-p3":"srgb",t.unpackColorSpace=qt.workingColorSpace===vl?"display-p3":"srgb"}};var Js=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ks=class extends Lr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ll=new ee,cl=new ee,Af=new Jt,Ca=new Da,ko=new Xs,Fc=new ee,Tf=new ee,Fa=class extends zn{constructor(e=new Vn,t=new Ks){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)ll.fromBufferAttribute(t,r-1),cl.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ll.distanceTo(cl);e.setAttribute("lineDistance",new mn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ko.copy(i.boundingSphere),ko.applyMatrix4(r),ko.radius+=s,e.ray.intersectsSphere(ko)===!1)return;Af.copy(r).invert(),Ca.copy(e.ray).applyMatrix4(Af);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let p=Math.max(0,a.start),v=Math.min(u.count,a.start+a.count);for(let x=p,g=v-1;x<g;x+=l){let f=u.getX(x),M=u.getX(x+1),w=Bo(this,e,Ca,c,f,M);w&&t.push(w)}if(this.isLineLoop){let x=u.getX(v-1),g=u.getX(p),f=Bo(this,e,Ca,c,x,g);f&&t.push(f)}}else{let p=Math.max(0,a.start),v=Math.min(h.count,a.start+a.count);for(let x=p,g=v-1;x<g;x+=l){let f=Bo(this,e,Ca,c,x,x+1);f&&t.push(f)}if(this.isLineLoop){let x=Bo(this,e,Ca,c,v-1,p);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Bo(n,e,t,i,r,s){let a=n.geometry.attributes.position;if(ll.fromBufferAttribute(a,r),cl.fromBufferAttribute(a,s),t.distanceSqToSegment(ll,cl,Fc,Tf)>i)return;Fc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Fc);if(!(c<e.near||c>e.far))return{distance:c,point:Tf.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var Cf=new ee,Rf=new ee,Hu=class extends Fa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Cf.fromBufferAttribute(t,r),Rf.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Cf.distanceTo(Rf);e.setAttribute("lineDistance",new mn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Oa=class extends ai{constructor(e,t,i,r,s,a,o,c,l){super(e,t,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ul=class n extends Vn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new ee,h=new ee,p=[],v=[],x=[],g=[];for(let f=0;f<=i;f++){let M=[],w=f/i,E=0;f===0&&a===0?E=.5/t:f===i&&c===Math.PI&&(E=-.5/t);for(let D=0;D<=t;D++){let C=D/t;d.x=-e*Math.cos(r+C*s)*Math.sin(a+w*o),d.y=e*Math.cos(a+w*o),d.z=e*Math.sin(r+C*s)*Math.sin(a+w*o),v.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),g.push(C+E,1-w),M.push(l++)}u.push(M)}for(let f=0;f<i;f++)for(let M=0;M<t;M++){let w=u[f][M+1],E=u[f][M],D=u[f+1][M],C=u[f+1][M+1];(f!==0||a>0)&&p.push(w,E,C),(f!==i-1||c<Math.PI)&&p.push(E,D,C)}this.setIndex(p),this.setAttribute("position",new mn(v,3)),this.setAttribute("normal",new mn(x,3)),this.setAttribute("uv",new mn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var cs=class extends Lr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yf,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function zo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function O1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Qs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gu=class extends Qs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uh:s=e,o=2*t-i;break;case Nh:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Uh:a=e,c=2*i-t;break;case Nh:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,v=(i-t)/(r-t),x=v*v,g=x*v,f=-h*g+2*h*x-h*v,M=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*v+1,w=(-1-p)*g+(1.5+p)*x+.5*v,E=p*g-p*x;for(let D=0;D!==o;++D)s[D]=f*a[u+D]+M*a[l+D]+w*a[c+D]+E*a[d+D];return s}},Wu=class extends Qs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(r-t),d=1-u;for(let h=0;h!==o;++h)s[h]=a[l+h]*d+a[c+h]*u;return s}},qu=class extends Qs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ri=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zo(t,this.TimeBufferType),this.values=zo(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:zo(e.times,Array),values:zo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new qu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Yo:t=this.InterpolantFactoryMethodDiscrete;break;case Su:t=this.InterpolantFactoryMethodLinear;break;case ac:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return Su;case this.InterpolantFactoryMethodSmooth:return ac}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&O1(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ac,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)c=!0;else{let d=o*i,h=d-i,p=d+i;for(let v=0;v!==i;++v){let x=t[d+v];if(x!==t[h+v]||x!==t[p+v]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*i,h=a*i;for(let p=0;p!==i;++p)t[h+p]=t[d+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Ri.prototype.TimeBufferType=Float32Array;Ri.prototype.ValueBufferType=Float32Array;Ri.prototype.DefaultInterpolation=Su;var us=class extends Ri{constructor(e,t,i){super(e,t,i)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Yo;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Xu=class extends Ri{};Xu.prototype.ValueTypeName="color";var ju=class extends Ri{};ju.prototype.ValueTypeName="number";var Yu=class extends Qs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),l=e*o;for(let u=l+o;l!==u;l+=4)Ir.slerpFlat(s,0,a,l-o,a,l,c);return s}},dl=class extends Ri{InterpolantFactoryMethodLinear(e){return new Yu(this.times,this.values,this.getValueSize(),e)}};dl.prototype.ValueTypeName="quaternion";dl.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Ri{constructor(e,t,i){super(e,t,i)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Yo;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var $u=class extends Ri{};$u.prototype.ValueTypeName="vector";var Zu=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let p=l[d],v=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return v}return null}}},k1=new Zu,Ju=class{constructor(e){this.manager=e!==void 0?e:k1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ju.DEFAULT_MATERIAL_NAME="__DEFAULT";var ka=class extends zn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},hl=class extends ka{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Oc=new Jt,Pf=new ee,If=new ee,fl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Na,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new Yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Pf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pf),If.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(If),t.updateMatrixWorld(),Oc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Oc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Lf=new Jt,Ra=new ee,kc=new ee,Ku=class extends fl{constructor(){super(new Jn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Nt(4,2),this._viewportCount=6,this._viewports=[new Yt(2,1,1,1),new Yt(0,1,1,1),new Yt(3,1,1,1),new Yt(1,1,1,1),new Yt(3,0,1,1),new Yt(1,0,1,1)],this._cubeDirections=[new ee(1,0,0),new ee(-1,0,0),new ee(0,0,1),new ee(0,0,-1),new ee(0,1,0),new ee(0,-1,0)],this._cubeUps=[new ee(0,1,0),new ee(0,1,0),new ee(0,1,0),new ee(0,1,0),new ee(0,0,1),new ee(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ra.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ra),kc.copy(i.position),kc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(kc),i.updateMatrixWorld(),r.makeTranslation(-Ra.x,-Ra.y,-Ra.z),Lf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lf)}},pl=class extends ka{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Ku}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Qu=class extends fl{constructor(){super(new $s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ba=class extends ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new Qu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var dd="\\[\\]\\.:\\/",B1=new RegExp("["+dd+"]","g"),hd="[^"+dd+"]",z1="[^"+dd.replace("\\.","")+"]",V1=/((?:WC+[\/:])*)/.source.replace("WC",hd),H1=/(WCOD+)?/.source.replace("WCOD",z1),G1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hd),W1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hd),q1=new RegExp("^"+V1+H1+G1+W1+"$"),X1=["material","materials","bones","map"],ed=class{constructor(e,t,i){let r=i||tn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},tn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(B1,"")}static parseTrackName(e){let t=q1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);X1.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=ed;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lM=new Float32Array(1);var Df=new Jt,hs=class{constructor(e,t,i=0,r=1/0){this.ray=new Da(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ua,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Df.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Df),this}intersectObject(e,t=!0,i=[]){return td(e,this,i,t),i.sort(Uf),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)td(e[r],this,i,t);return i.sort(Uf),i}};function Uf(n,e){return n.distance-e.distance}function td(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)td(s[a],e,t,!0)}}var Vo=new pi,ml=class extends Hu{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),s=new Vn;s.setIndex(new Ln(i,1)),s.setAttribute("position",new Ln(r,3)),super(s,new Ks({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&Vo.setFromObject(this.object),Vo.isEmpty())return;let t=Vo.min,i=Vo.max,r=this.geometry.attributes.position,s=r.array;s[0]=i.x,s[1]=i.y,s[2]=i.z,s[3]=t.x,s[4]=i.y,s[5]=i.z,s[6]=t.x,s[7]=t.y,s[8]=i.z,s[9]=i.x,s[10]=t.y,s[11]=i.z,s[12]=i.x,s[13]=i.y,s[14]=t.z,s[15]=t.x,s[16]=i.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=i.x,s[22]=t.y,s[23]=t.z,r.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var ta=(n,e,t)=>_a(n,e,Object.entries(t)),lr=Math.PI/180,Hi=n=>+n.toFixed(3),j1=n=>String(n).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),fs=(n,e,t)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+n+'mm" height="'+e+'mm" viewBox="0 0 '+n+" "+e+'">'+t+"</svg>";function fd(){let n=yt("date"),e=Date.parse(yt("fromDay")),t=Date.parse(yt("toDay"));if(yt("period")==="day")return[n];if(yt("period")==="range"){if(!(e<=t))throw Error("Revisa las fechas del intervalo.");return Array.from({length:13},(i,r)=>new Date(e+(t-e)*r/12).toISOString().slice(0,10))}return Array.from({length:12},(i,r)=>n.slice(0,4)+"-"+String(r+1).padStart(2,"0")+"-21")}function pd(n,e,t,i){let[r,s,a]=n.local,o=s*s+a*a;if(o<1e-8||n.alt<=0||s<=0)return null;let c=(i*a+Math.sqrt(Math.max(0,i*i*a*a+o*(e*e-i*i))))/o;return[t-r*c,Math.atan2(i-a*c,s*c)/lr]}function Y1({m:n,times:e,position:t,mode:i}){let r=Math.max(cn("radius"),Math.ceil(n.radius+3)),s=cn("margin"),a=[],o=i==="calendar"?[720]:e;for(let d of fd())for(let h of o){let p=t(h,Kt(d));for(let v of[-1,1])for(let x=-6;x<=6;x++){let g=pd(p,r,v*(n.cols*n.axial/2),x/6*n.rows*n.pitch/2);g&&a.push(g)}}if(!a.length)throw Error("No hay proyecci\xF3n frontal en las muestras elegidas.");let c=Math.min(354,Math.ceil(a.reduce((d,h)=>Math.max(d,Math.abs(h[1])*2),15)+2*s/r/lr)),l=Array.from({length:41},(d,h)=>{let p=(h/40-.5)*c,v=a.filter(f=>Math.abs(p-f[1])<c/40+8+s/r/lr);v.length||(v=[a.reduce((f,M)=>Math.abs(f[1]-p)<Math.abs(M[1]-p)?f:M)]);let x=v.reduce((f,M)=>Math.min(f,M[0]),1/0)-s,g=v.reduce((f,M)=>Math.max(f,M[0]),-1/0)+s;return[Hi((x+g)/2),Hi(Math.max(n.length*.55,g-x))]}),u=Math.max(...l.map(([d,h])=>2*Math.abs(d)+h));if(u>cn("maxSpan"))throw Error("La envolvente necesita "+Math.ceil(u)+" mm. Ampl\xEDa el l\xEDmite, reduce el radio o acorta el horario.");Ve("radius").value=r,Ve("aperture").value=c;for(let d of["rx","ry","rz","tilt"])Ve(d).value=0;return["orbit","sella","petal","double"].includes(yt("receiver"))||(Ve("receiver").value="orbit"),Ve("envelope").value=JSON.stringify({rows:l,width:u}),a.length+" puntos \xB7 "+fd().length+" fechas \xB7 extensi\xF3n axial de referencia "+u.toFixed(1)+" mm."}function sp({m:n,marks:e,scale:t,titles:i,color:r="#26363a"}){let s=Math.min(400,Math.ceil(Math.max(n.radius*t,n.length*.14*t))),a=14,o=n.planar?n.height/2:n.radius,c=[];for(let{s:f}of e.filter(M=>M.program))for(let M of[-1,1])for(let w of[-1,1]){let E=pd(f,s,M*n.length/2,w*o);E&&Math.abs(E[1])<150&&c.push(E)}if(!c.length)return null;let l=Math.min(300,Math.max(180,Math.ceil(2*Math.max(...c.map(f=>Math.abs(f[1])))+22/s/lr))),u=Math.min(...c.map(f=>f[0]))-a,d=Math.max(...c.map(f=>f[0]))+a,h=Hi(d-u),p=s*l*lr,v={hours:[],frame:[],signature:[]},x=3.6;v.frame.push([[1,1],[h-1,1],[h-1,p-1],[1,p-1],[1,1]]);let g=[];for(let{s:f,label:M,major:w}of e){let E=pd(f,s,0,0);if(!E)continue;let D=Hi((E[1]/l+.5)*p);if(D<9||D>p-9)continue;let C=w?3.4:1.7;v.hours.push([[1,D],[1+C,D]],[[h-1-C,D],[h-1,D]]),w&&M&&g.every(R=>Math.abs(R-D)>x*1.25)&&g.push(D)&&v.signature.push({x:5.4,y:D+x*.35,t:M,f:x},{x:h-5.4,y:D+x*.35,t:M,f:x,a:"end"})}return v.signature.push({x:h/2,y:6,t:i[0],f:x*.86,a:"middle"},{x:h/2,y:p-4,t:i[1],f:x*.86,a:"middle"}),{r:s,arc:l,profile:{rows:[[Hi((u+d)/2),h],[Hi((u+d)/2),h]],width:h},art:{layers:v,w:h,h:p,stroke:.3,font:x,exclusion:0,color:r}}}function md(n,{position:e}){let t=n.width,i=n.height,r=yt("date").slice(0,4),s=yt("date"),a={grid:[],hours:[],tracks:[],analemmas:[],frame:[],signature:[]},o=(x,g,f)=>a.signature.push({x,y:g,t:f}),c=(x,g)=>{g.length>1&&a[x].push(g)};function l(x,g){let f=e(x,Kt(g));if(f.alt<=0)return null;let M=n.trace(new ee,new ee(...f.world).negate());return M?.face.materialIndex===0?[Hi(M.uv.x*t),Hi((1-M.uv.y)*i)]:null}function u(x,g){let f=[];for(let M of g)(!M||f.length&&Math.abs(f.at(-1)[1]-M[1])>i*.55)&&(c(x,f),f=[]),M&&f.push(M);c(x,f)}let d=Math.max(1,cn("spacing"));if(yt("grid")==="polar"){for(let x=0;x<360;x+=30)c("grid",[[t/2,i/2],[t/2+Math.min(t,i)*.47*Math.cos(x*lr),i/2+Math.min(t,i)*.47*Math.sin(x*lr)]]);for(let x=d;x<Math.min(t,i)/2;x+=d)c("grid",Array.from({length:73},(g,f)=>[t/2+x*Math.cos(f*5*lr),i/2+x*Math.sin(f*5*lr)]))}else if(yt("grid")!=="off"){for(let x=d;x<t;x+=d)c("grid",[[x,0],[x,i]]);for(let x=d;x<i;x+=d)c("grid",[[0,x],[t,x]])}let h=Array.from({length:12},(x,g)=>r+"-"+String(g+1).padStart(2,"0")+"-21"),p=[r+"-12-21",r+"-03-20",r+"-06-21"];if(yt("lines")!=="off"){for(let x of yt("lines")==="monthly"?h:[s,...p])u("tracks",Array.from({length:73},(g,f)=>l(360+f*10,x)));for(let x=360;x<=1080;x+=Math.max(1,cn("hourStep")))u("hours",Array.from({length:13},(g,f)=>l(x,new Date(Date.UTC(+r,5,21+f*15)).toISOString().slice(0,10)))),x%60===0&&yt("lines")==="monthly"&&u("analemmas",[...h,h[0]].map(g=>{let f=ga(g,x,cn("lon"),yt("zone")).match(/(\d\d):(\d\d)/);if(!f)return null;let M=60*+f[1]+ +f[2]-x;return M-=1440*Math.round(M/1440),l(x-M,g)}))}if(yt("border")!=="off")for(let x of yt("border")==="two"?[.6,1.2]:[.6])c("frame",[[x,x],[t-x,x],[t-x,i-x],[x,i-x],[x,x]]);let v=n.o.kind==="screen"&&yt("marks")?JSON.parse(yt("marks")):null;return v&&(a.hours.push(...v.layers.hours),a.signature.push(...v.layers.signature),yt("border")==="off"&&a.frame.push(...v.layers.frame)),yt("importArt")&&(a.external=JSON.parse(yt("importArt")).map(x=>x.map(([g,f])=>[g*t,f*i]))),yt("legendText")&&!v&&o(cn("tx"),cn("ty"),yt("legendText")),yt("coords")==="yes"&&o(2,i-2,yt("lat")+"\xB0  "+yt("lon")+"\xB0  "+yt("elev")+" m"),{layers:a,w:t,h:i,stroke:cn("stroke"),font:cn("letterSize"),exclusion:cn("reserve"),color:v&&yt("inkColor")==="#885627"?v.color:yt("inkColor")}}function Ha(n,e,t){let{w:i,h:r,layers:s,color:a,font:o,stroke:c,exclusion:l}=n;if(!/^#[a-f0-9]{6}$/i.test(a)||![i,r,c,o,l].every(Number.isFinite))throw Error("Datos SVG incorrectos.");let u='<defs><clipPath id="safe"><path clip-rule="evenodd" d="M0 0H'+i+"V"+r+"H0Z M"+(i-l)/2+" 0h"+l+"v"+r+"h-"+l+'Z"/></clipPath></defs>';e&&(e.save(),e.scale(e.canvas.width/i,e.canvas.height/r),e.beginPath(),e.rect(0,0,i,r),e.rect((i-l)/2,0,l,r),e.clip("evenodd"),e.strokeStyle=e.fillStyle=a,e.lineWidth=c,e.font=o+"px Georgia");for(let[d,h]of Object.entries(s))if(!(!/^[a-z]+$/.test(d)||t&&t!==d)){u+='<g id="'+d+'" clip-path="url(#safe)" stroke="'+a+'" stroke-width="'+c+'" fill="none">';for(let p of h){if(p.t!=null){if(![p.x,p.y].every(Number.isFinite))continue;let x=Number.isFinite(p.f)?p.f:o,g=["middle","end"].includes(p.a)?p.a:"start";e&&(e.font=x+"px Georgia",e.textAlign=g==="middle"?"center":g,e.fillText(p.t,p.x,p.y)),u+='<text x="'+p.x+'" y="'+p.y+'" font-size="'+x+'" text-anchor="'+g+'" font-family="Georgia" stroke="none" fill="'+a+'">'+j1(p.t)+"</text>";continue}let v="M"+p.map(x=>x.map(Hi).join(" ")).join("L");e&&e.stroke(new Path2D(v)),u+='<path d="'+v+'"/>'}u+="</g>"}return e&&e.restore(),fs(i,r,u)}function ap(){for(let[n,e]of Object.entries({orbit:"\xD3rbita",sella:"Sella",petal:"P\xE9talo",double:"Infinito"}))Ve("receiver").add(new Option(e,n));Ve("panel").insertAdjacentHTML("beforeend",'<input type="hidden" id="envelope"><input type="hidden" id="art"><input type="hidden" id="marks">'+ta("period","Envolvente",{day:"Fecha actual",range:"Intervalo",year:"A\xF1o \xB7 12 muestras"})+'<div class="pair"><label>Desde<input id="fromDay" type="date"></label><label>Hasta<input id="toDay" type="date"></label></div><div class="pair">'+di("margin","Margen \xB7 mm",3,0,25)+di("maxSpan","M\xE1ximo axial \xB7 mm",160,20,600)+'</div><button id="adapt">Adaptar a la sombra</button><p id="adaptInfo"></p><canvas id="cover" width="480" height="180" hidden></canvas><small>La adaptaci\xF3n usa un cilindro de referencia. Repite al cambiar matriz, horario o fecha. Cada columna muestra un estado y cada fila una fecha. Verde completo, \xE1mbar parcial, rojo perdido y gris sin emisi\xF3n.</small>'),Ve("panel").insertAdjacentHTML("afterend","<details><summary>Inscripciones \xB7 receptor</summary>"+ta("lines","Trayectorias",{off:"Sin l\xEDneas",seasons:"Fecha y estaciones",monthly:"Mensuales y analemas civiles"})+ta("hourStep","Intervalo \xB7 min",{60:"60",30:"30",15:"15"})+ta("grid","Cuadr\xEDcula",{off:"Ninguna",uv:"Superficie",polar:"Polar"})+ta("border","Filete",{off:"Ninguno",one:"Simple",two:"Doble"})+'<label>Firma y serie<input id="legendText" maxlength="80" value="SunMagic \xB7 01"></label>'+ta("coords","Coordenadas",{no:"Ocultas",yes:"Visibles"})+'<div class="pair">'+di("spacing","Paso \xB7 mm",5,1,50)+di("stroke","Trazo \xB7 mm",.12,.02,1)+di("letterSize","Texto \xB7 mm",2,.5,8)+di("reserve","Franja libre \xB7 mm",0,0,100)+di("tx","X \xB7 mm",2,0,600)+di("ty","Y \xB7 mm",4,0,600)+'</div><label>Tinta<input id="inkColor" type="color" value="#885627"></label><button id="applyArt">Aplicar en 3D</button> <button id="clearArt">Quitar</button> <button id="svgArt">SVG</button><input id="importArt" type="hidden"><label>Importar l\xEDneas SVG<input type="file" id="importLines" accept=".svg"></label><button id="emptyLines">Retirar l\xEDneas importadas</button><p id="artInfo">Proyecci\xF3n del centro \xF3ptico. El mapa UV solo conserva las cotas sobre desarrollos planos y cil\xEDndricos regulares. Vuelve a aplicar tras cambiar el montaje.</p></details>')}function op(n,e,t,i){Ve("emptyLines").onclick=()=>{Ve("importArt").value="",Ve("applyArt").click()},Ve("importLines").onchange=async s=>{try{let a=s.target.files[0];if(!a||a.size>15e5)throw Error("Selecciona un SVG de hasta 1,5 MB.");let o=new DOMParser().parseFromString(await a.text(),"image/svg+xml"),c=o.documentElement.getAttribute("viewBox")?.trim().split(/[ ,]+/).map(Number);if(!c||c.length!==4||!c.every(Number.isFinite)||c[2]<=0||c[3]<=0||o.querySelector("[transform],parsererror"))throw Error("Usa viewBox y aplana las transformaciones.");let l=[];for(let u of o.querySelectorAll("path,polyline,polygon,line")){if(u.closest("defs")||u.getAttribute("data-layer")==="CUT")continue;let d=u.localName==="line"?["x1","y1","x2","y2"].map(h=>u.getAttribute(h)).join(" "):u.getAttribute("points")||u.getAttribute("d");if(!d||/[^0-9ML., +\s-]/.test(d))throw Error("Solo l\xEDneas absolutas M/L y polil\xEDneas. Convierte curvas a segmentos.");for(let h of d.split("M").filter(Boolean)){let p=h.trim().split(/[ ,L\s]+/).map(Number);if(p.length<4||p.length%2||!p.every(Number.isFinite))throw Error("Coordenadas de l\xEDnea inv\xE1lidas.");l.push(Array.from({length:p.length/2},(v,x)=>[(p[2*x]-c[0])/c[2],(p[2*x+1]-c[1])/c[3]]))}}if(!l.length)throw Error("No hay trayectorias lineales.");Ve("importArt").value=JSON.stringify(l),Ve("applyArt").click()}catch(a){Ve("artInfo").textContent=a.message}finally{s.target.value=""}},Ve("adapt").onclick=async()=>{let s=Ve("adaptInfo");try{let a=Y1(n());Ve("art").value="",e(!1);let{m:o,viewer:c,times:l,position:u,mode:d}=n(),h=c.receiver,p=d==="calendar"?[720]:l,v=fd(),x=Ve("cover"),g=x.getContext("2d");x.hidden=!1,g.clearRect(0,0,480,180);let f=0,M=0;for(let[w,E]of v.entries()){if(c.receiver!==h)return;for(let[D,C]of p.entries()){let R=i(h,o,u(C,Kt(E)));g.fillStyle=R.open?R.hits===R.open?"#479f83":R.hits?"#d19a41":"#c55043":"#566465",g.fillRect(480*D/p.length,180*w/v.length,480/p.length-1,180/v.length-1),f+=R.open,M+=R.hits}s.textContent=a+" "+M+"/"+f+" rayos centrales captados.",await new Promise(requestAnimationFrame)}}catch(a){s.textContent=a.message}};function r(){let s=n().viewer.receiver;if(!s){Ve("artInfo").textContent="Activa primero un receptor.";return}return md(s,n())}Ve("applyArt").onclick=()=>{let s=r();s&&(Ve("art").value=JSON.stringify(s),e(!1),Ve("artInfo").textContent="Grabado simulado \xB7 "+s.w.toFixed(1)+" \xD7 "+s.h.toFixed(1)+" mm nominales.")},Ve("clearArt").onclick=()=>{Ve("art").value="",e(!1)},Ve("svgArt").onclick=()=>{let s=r();s&&t("svg",Ha(s),"inscripciones")}}function lp(n,e,t,i,r){let s=t.B+i.length+2+t.foot+30,a=t.H+i.radius+55,o=t.foot+15,c=i.radius+25,l=Hi,u='<g fill="none" stroke="#1b4341" stroke-width=".2">',d=(H,L,F,j)=>u+='<rect x="'+H+'" y="'+L+'" width="'+F+'" height="'+j+'"/>';d(o+t.B,c-i.radius*.58,i.length,i.radius),d(o-5,c+18,10,r),d(o-t.foot,c+t.H,2*t.foot,7),d(o-6,c-6,12,24),d(o+4,c-3,t.B-5,6),u+='<circle cx="'+o+'" cy="'+c+'" r="2"/><path stroke-dasharray="1 .6" d="M'+o+" 4V"+(c+t.H+12)+"M6 "+c+"H"+(s-6)+'"/></g>';let h=(H,L,F)=>'<text x="'+H+'" y="'+L+'" font-family="sans-serif" font-size="2.8" fill="#192525">'+F+"</text>";u+=h(4,5,"SunMagic   /   Alzado nominal a 0\xB0   /   mm")+h(o+t.B,c-i.radius*.58-3,"L "+l(i.length)+" \xD7 R "+i.radius)+h(o+8,c+18,"Eje \xD84 \xB7 Z")+h(o+8,c+20+r/2,"\xD810 \xD7 "+r)+h(o-t.foot,c+t.H+13,"\xD8"+l(2*t.foot)+" \xD7 7 \xB7 altura del eje "+(t.H+8));let p={"planos/alzado.svg":fs(s,a,u)};if(!n)return p;p["receptor/completo.svg"]=Ha(e);for(let H of Object.keys(e.layers))p["receptor/"+H+".svg"]=Ha(e,null,H);let{o:v,width:x,height:g}=n,f=["screen","orbit","petal","double"].includes(v.kind),M=Array.from({length:121},(H,L)=>f?n.section(L/120):[0,x]),w=Math.min(...M.map(([H,L])=>H-L/2)),E=Math.max(...M.map(([H,L])=>H+L/2));function D([H,L]){let[F,j]=f?n.section(Math.max(0,Math.min(1,L/g))):[0,x];return[l(F-w+(H/x-.5)*j),l(L)]}let C=[...M.map((H,L)=>D([0,g*L/120])),...M.map((H,L)=>D([x,g*L/120])).reverse()],R=["sphere","sella","spiral"].includes(v.kind),U=R?"receptor/mapa-uv":"receptor/desarrollo-interior";C.push(C[0]);let k=[[R?"UV":"CUT",C]];for(let[H,L]of Object.entries(e.layers))for(let F of L)if(Array.isArray(F)){let j=[];for(let Z=1;Z<F.length;Z++){let[xe,de]=F[Z-1],[ve,K]=F[Z],J=Math.min(240,Math.max(1,Math.ceil(Math.hypot(ve-xe,K-de))));for(let q=0;q<=J;q++){let $=[xe+(ve-xe)*q/J,de+(K-de)*q/J];e.exclusion>0&&Math.abs($[0]-x/2)<e.exclusion/2?(j.length>1&&k.push([H,j]),j=[]):j.push(D($))}}j.length>1&&k.push([H,j])}let b=k.map(([H,L])=>'<polyline data-layer="'+H+'" stroke="'+(H==="CUT"?"#d02824":"#175791")+'" points="'+L.map(F=>F.join(",")).join(" ")+'"/>'),S=H=>fs(l(E-w),l(g),'<g fill="none" stroke-width="'+e.stroke+'">'+H+"</g>");p[U+".svg"]=S(b.join("")),p[U+"-contorno.svg"]=S(b[0]);let V=["0","SECTION","2","ENTITIES"];for(let[H,L]of k)for(let F=1;F<L.length;F++){let[j,Z]=L[F-1],[xe,de]=L[F];(j!==xe||Z!==de)&&V.push(0,"LINE",8,H,10,l(j),20,l(g-Z),30,0,11,l(xe),21,l(g-de),31,0)}p[U+".dxf"]=V.concat(0,"ENDSEC",0,"EOF","").join(`
`);let z=["v;ancho nominal mm;longitud 3D mm;diferencia mm"];for(let H=0;H<=12;H++){let L=0;for(let j=0;j<80;j++)L+=n.point(j/80,H/12).distanceTo(n.point((j+1)/80,H/12));let F=M[H*10][1];z.push([l(H/12),l(F),l(L),l(L-F)].join(";"))}return p["receptor/deformacion.csv"]=z.join(`
`),p}var cp={magic:"0.14.2",dial:"0.4.1",digital:"0.10.0",video:"0.7.1",picture:"0.7.1",poem:"0.7.1",calendar:"0.7.1",ring:"0.9.1",engine:"0.6.0",custom:"0.7.1",planar:"0.11.0",shadow:"0.4.1"};var up=Math.PI/180,Ga=n=>!["off","flat","cylinder"].includes(n),Gi=(n,e,t=1)=>n.map((i,r)=>i+e[r]*t);function Z1(n,e){return n.curved?io(n,e,wi):n.planar?{lo:-wi.cover,hi:n.separation+n.thickness+wi.cover,half:n.height/2+e+wi.wall}:{lo:-1,hi:n.radius+e+1,half:n.radius+e+1}}function dp({lib:n,m:e,s:t,kit:i,rec:r}){let s=n.Manifold,a=[],o=M=>(a.push(M),M),c=(M,w,E,D,C,R)=>o(o(s.cube([w-M,D-E,R-C])).translate([M,E,C])),l=(M,w,E)=>{let D=Gi(E,w,-1),C=Math.hypot(...D);return o(o(o(s.cylinder(C,M,M,40)).rotate([0,Math.acos(D[2]/C)/up,Math.atan2(D[1],D[0])/up])).translate(w))},u=(M,w,E)=>t.inverse(r.point(M,w,E).toArray()),d=.1,h=3.2,p=Math.max(3,Math.min(5,r.o.r*.07)),v=Math.max(5,p*1.8),x=Z1(e,i.gap),g=[],f={mounts:[],error:""};try{let M=o(new s(new n.Mesh({numProp:3,vertProperties:new Float32Array(r.mesh.vertices.flatMap(C=>t.inverse(C))),triVerts:new Uint32Array(r.mesh.faces.flat())})));if(M.status()!=="NoError"||Math.abs(M.volume())<1)throw Error("Orientaci\xF3n del receptor no v\xE1lida");let w=r.o.arc,D=r.o.kind==="axial"?.4:Math.max(.15,Math.min(.5-9/r.height,95/w));for(let C of[-1,1]){let R=C*e.length/2,U=Math.min(R-C*1.2,R+C*5),k=Math.max(R-C*1.2,R+C*5),b;if(e.planar)b=o(s.difference([c(U,k,x.lo-d-h,x.hi+d+h,-x.half-d-h,x.half+d+h),c(U-1,k+1,x.lo-d,x.hi+d,-x.half-d,x.half+d)]));else{let de=q=>o(o(o(s.cylinder(k-U+(q>x.half+1?0:2),q,q,96)).rotate([0,90,0])).translate([U-(q>x.half+1?0:1),0,0])),ve=c(U-2,k+2,x.lo-d,x.hi+20,-x.half-20,x.half+20),K=o(s.union([o(s.intersection([de(x.half+d+h),ve])),c(U,k,x.lo-d-h,x.lo-d+.01,-x.half-d-h,x.half+d+h)])),J=o(s.intersection([de(x.half+d),c(U-2,k+2,x.lo-d,x.hi+20,-x.half-20,x.half+20)]));b=o(s.difference([K,J]))}let S=[],V=[],z=(U+k)/2;for(let de of[-1,1]){let ve=.5+de*D,K;for(let Ae=6;Ae<=94;Ae++){let Ce=u(Ae/100,ve,0);(!K||Math.abs(Ce[0]-z)<Math.abs(K.p[0]-z))&&(K={u:Ae/100,p:Ce})}let J=K.p,q=u(K.u,ve,r.o.thick),$=Gi(q,J,-1).map(Ae=>Ae/r.o.thick),ae=de*(x.half+d+h/2),fe=l(p,Gi(J,$,-v),Gi(J,$,Math.min(.8,r.o.thick*.5))),we=l(p*.62,Gi(J,$,-v),Gi(J,$,-v*.7));S.push(o(s.hull([c(U+.6,k-.6,Math.max(x.lo+.5,-1),Math.max(x.lo+.5,-1)+6,Math.min(ae-1.4,ae+1.4),Math.max(ae-1.4,ae+1.4)),we])),fe),V.push(l(1.25,Gi(J,$,-v-1),Gi(J,$,3))),f.mounts.push(Gi(t.forward(J),i.center))}e.planar?V.push(l(1.25,[z,x.hi-.2,0],[z,x.hi+h+3,0])):V.push(l(1.25,[z,x.hi-2,0],[z,x.hi+h+3,0]));let H=e.planar?c(U-1,k+1,x.lo-d,x.hi+d,-x.half-d,x.half+d):o(s.intersection([o(o(o(s.cylinder(k-U+2,x.half+d,x.half+d,96)).rotate([0,90,0])).translate([U-1,0,0])),c(U-2,k+2,x.lo-d,x.hi+20,-x.half-20,x.half+20)])),F=o(s.difference([o(s.union([b,...S])),H,M,...V])).decompose().map(o).sort((de,ve)=>ve.volume()-de.volume())[0];if(!F||F.status()!=="NoError")throw Error("No se pudo cerrar la abrazadera");let j=F.getMesh(),Z=[],xe=[];for(let de=0;de<j.vertProperties.length;de+=j.numProp)Z.push(Gi(t.forward(Array.from(j.vertProperties.slice(de,de+3))),i.center));for(let de=0;de<j.triVerts.length;de+=3)xe.push(Array.from(j.triVerts.slice(de,de+3)));g.push({name:(C<0?"16":"17")+"-abrazadera-"+(C<0?"trasera":"delantera"),material:r.o.material==="Blanco mate"?"Blanco mate":"Aluminio",dir:t.forward([C,0,0]),volume:+F.volume().toFixed(3),mesh:{vertices:Z,faces:xe},note:"Desliza el aro sobre el extremo y f\xEDjalo con un prisionero M3 \xD7 5. Dos brazos hasta la pantalla con asiento a medida. Taladros piloto \xD82,5 para roscar M3 \xD7 0,5. Usa los taladros como gu\xEDa para abrir \xD83,4 en la pantalla y pon dos M3 \xD7 8"})}}catch(M){f.error=M.message,f.mounts=[]}finally{a.reverse().forEach(M=>M.delete())}return{...f,parts:g}}function hp(n){let e=new TextEncoder,t=[],i=[],r=(...o)=>{let c=new Uint8Array(o.reduce((d,h)=>d+(Array.isArray(h)?4:2),0)),l=new DataView(c.buffer),u=0;for(let d of o)Array.isArray(d)?(l.setUint32(u,d[0],!0),u+=4):(l.setUint16(u,d,!0),u+=2);return c},s=0,a=0;for(let[o,c]of Object.entries(n)){let l=e.encode(o),u=typeof c=="string"?e.encode(c):new Uint8Array(c),d=-1;for(let x of u){d^=x;for(let g=0;g<8;g++)d=d>>>1^(d&1?3988292384:0)}let h=[20,2048,0,0,33,[~d],[u.length],[u.length],l.length,0],p=r([67324752],...h),v=r([33639248],20,...h,0,0,0,[0],[s]);t.push(p,l,u),i.push(v,l),s+=p.length+l.length+u.length,a+=v.length+l.length}return new Blob([...t,...i,r([101010256],0,0,i.length/2,i.length/2,[a],[s],0)],{type:"application/zip"})}var Ht=n=>+n.toFixed(3),mi=Math.PI/180;function gi(n){return Array.from({length:n.length/3},(e,t)=>[n[t*3],n[t*3+1],n[t*3+2]])}function gd(n,e,t,i,r,s=0,a=!0,o=0,c=0){let l=n.Manifold,u=[],d=b=>(u.push(b),b),h=(b,S,V,z)=>d(b.translate([S,V,z])),p=(b,S,V,z,H,L)=>h(d(l.cube([z,H,L],!0)),b,S,V),v=(b,S,V=0,z=0,H=0,L=2,F=72)=>{let j=d(l.cylinder(S,b,b,F,!0));return L!==2&&(j=d(j.rotate(L===0?[0,90,0]:[-90,0,0]))),h(j,V,z,H)},x=(...b)=>d(l.difference(b)),g=(...b)=>d(l.union(b)),f=e.radius,M=e.length,w=19+f*.67,E=i+18,D=Math.max(32,f*1.54+6)+c,C=Math.min(3.2,f*.185),R=[],U=[];function k(b,S,V,z,H,L=!1){if(V.status()!=="NoError"||V.volume()<=0)throw Error("S\xF3lido inv\xE1lido \xB7 "+b);let F=L?d(V.rotate([0,0,r])):V,j=F.getMesh(),Z={vertices:gi(j.vertProperties),faces:gi(j.triVerts)};return R.push({name:b,material:S,mesh:Z,note:z,dir:H,volume:Ht(F.volume())}),V}try{let j=function(T,A,Q,le,ye){let ge=Math.max(8,Math.ceil(Q/mi)),De=[];for(let[Oe,st]of[[T,1],[A,-1]])for(let Se=0;Se<=ge;Se++){let He=st*Q*(2*Se/ge-1);De.push([Oe*Math.sin(He),Oe*Math.cos(He)-e.bend])}let Fe=d(new n.CrossSection([De]));return h(d(d(Fe.extrude(ye-le)).rotate([0,90,0])),le,V,0)},Z=function(T,A){let{inner:Q,outer:le,angle:ye}=S,ge=Math.min(t,.1);return x(j(Q,le,ye,T,A),j(Math.max(.1,Q-9),le+9,e.edge-L/e.bend,w+L,w+M-L),...[0,e.separation].map(De=>j(e.bend+De-ge,e.bend+De+e.thickness+ge,e.edge+t/e.bend,w-t,w+M+t)))},xe=function(T,A){if(S)return Z(T,A);let Q=(T+A)/2,le=A-T;return x(p(Q,V+b/2,0,le,b+2*H,2*(f+t+z)),p(w+M/2,V+b/2,0,M-2*L,b+20,2*(f-L)),...F())},de=function(T,A){let Q=T+A*(C-2)/2,le=x(v(f+t+1,C+2,Q,V,0,0),p(Q,V-f-2,0,C+4,2*f+2,2*f+8)),ye=v(f+t,C+1,T+A*(C+1)/2,V,0,0);return x(le,ye,p(T+A*(C+1)/2,V-f,0,C+1,2*f,2*f+6))},b=e.planar?e.separation+e.thickness:0,S=e.curved?io(e,t,wi):null,V=S?-(S.lo+S.hi)/2:e.planar?-b/2:-f*.42,{wall:z,cover:H,lip:L}=wi,F=()=>[0,e.separation].map(T=>p(w+M/2,V+T+e.thickness/2,0,M+2*t,e.thickness+2*Math.min(t,.1),2*(f+t))),ve=d(l.hull([p(14,0,0,1,6,9),S?j(S.inner,S.outer,S.angle*.7,w-2.4,w-1.3):e.planar?p(w-2,0,0,1.3,b+2*H,f*1.35):p(w-1.6,0,0,1.3,Math.max(3,f*.65),f*1.35)])),K=x(g(v(5.8,11.8),p(8,0,0,13,6,9),ve,e.planar?xe(w-2.4,w+M-1.4):de(w,1)),v(3.025,14)),J=e.planar?null:h(d(d(l.sphere(f,64)).scale([.68,1,1])),w+M+1,V,0),q=e.planar?null:d(l.intersection([J,p(w+M+1+f/2,V+f/2,0,f,f,2*f+2)])),$=e.planar?xe(w+M-1.4,w+M+2.4):g(de(w+M,-1),q);k("01-portacartucho","Aluminio",K,(e.planar?(S?"Marco curvo de radio interior "+Ht(e.bend)+" mm con dos ranuras de ":"Marco con dos ranuras de ")+Ht(e.thickness+2*Math.min(t,.1))+" mm":"Cajera R"+Ht(f+t)+" \xB7 fondo 2")+" \xB7 alojamiento \xD86,05",[-1,0,0],!0),k(e.planar?"02-cierre":"02-nariz","Resina opaca",$,e.planar?"Testero del marco. Se pega cuando las dos l\xE1minas est\xE1n dentro":"Cajera R"+Ht(f+t)+" \xB7 fondo 2 \xB7 labio "+Ht(C),[2,0,0],!0);let ae=x(g(p(-9,-15.9,0,9,4.2,12),p(-13,-7,0,5,17,12),v(4,27,-24.5,0,0,0),...[-1,1].map(T=>g(p(0,-7,T*7.8,12,14,3.6),v(6,3.6,0,0,T*7.8))),p(0,-15.9,0,12,4.2,19.2)),v(2.15,24),v(1.05,12,-27,0,0,2),v(1.05,12,-27,0,0,1));k("03-horquilla","Aluminio",ae,"Interior 12 \xB7 \xD84,3 \xB7 mu\xF1\xF3n polar \xD88 \xB7 dos taladros \xD82,10 a 90\xB0 a 11 mm del extremo",[0,-1,0]);let fe=x(v(3,11.7),v(2.05,14));k("04-casquillo","Bronce",fe,"\xD86 \xD7 11,7 \xB7 interior \xD84,10 \xB7 retenci\xF3n con adhesivo",[0,0,1]);let we=(T,A,Q,le)=>h(d(d(l.cylinder(Q,T,A,96,!0)).rotate([-90,0,0])),0,le+Q/2,0),Ae=D*.88,Ce=i-12,Ye=g(we(Ae,Ae,3,-E),we(Ae,Ae*.95,Ce*.49,-E+2),we(Ae*.95,10,Ce*.51+1,-E+2+Ce*.49),we(10,8,7,-27.5),v(6,4,0,-20,0,1)),$e=x(we(Ae-3,6,Ce,-E-.1),v(6,i+1,0,-E+i/2,0,1)),G=x(Ye,$e,v(1.65,14,0,-24,0,1),v(1.65,14,0,-E+6,0,1));k("05-pedestal","Aluminio",G,"Campana \xD8"+Ht(2*Ae)+" \xD7 "+i+" \xB7 taladros piloto \xD83,3 \xB7 roscar M4 \xD7 0,7 en ambos extremos, \xFAtil 10",[0,-2,0]);let Mt=x(g(v(D,5,0,-E-4.5,0,1),we(D,D-2,2,-E-2)),v(2.2,10,0,-E-3,0,1),v(4,5,0,-E-5.3,0,1));k("06-base","Lat\xF3n",Mt,"\xD8"+Ht(2*D)+" \xD7 7 \xB7 cajeado inferior \xD88 profundidad 4,2",[0,-3,0]),k("07-apoyo","Elast\xF3mero",x(v(D-1,1,0,-E-7.5,0,1),v(5,3,0,-E-7.5,0,1)),"Adhesivo \xB7 espesor 1 mm",[0,-4,0]);let pt=x(v(13,.8,0,0,-10),v(2.25,2,0,0,-10));k("08-limbo","Lat\xF3n",pt,"\xD826 \xD7 0,8 \xB7 \xD84,5 \xB7 fijar a cara exterior izquierda",[0,0,-2]),k("09-eje","Acero",g(v(2,25,0,0,2.1),v(3.5,4,0,0,-12.4)),"Referencia comercial M4 \xD7 25 \xB7 rosca y hex\xE1gono omitidos",[0,0,-3]),k("10-tuerca","Acero",x(v(4.04,3.2,0,0,11.2,2,6),v(2,5,0,0,11.2)),"Referencia M4 \xB7 entre caras 7 \xB7 rosca omitida",[0,0,3]);let ht=(T,A,Q)=>g(v(3.5,Q,0,T+A*Q/2,0,1),v(1.63,12.1,0,T-A*5.95,0,1));k("11-fijacion-superior","Acero",v(1.63,16,0,-18,0,1),"Esp\xE1rrago M4 \xD7 16 \xB7 8 mm por cara \xB7 fijador de rosca",[0,1,0]),k("12-fijacion-inferior","Acero",ht(-E-2.8,-1,4),"M4 \xD7 12 \xB7 \xD87 m\xE1x. \xB7 penetraci\xF3n nominal 9,2",[0,-5,0]);let be=d(v(4.075,65,0,0,0,0).rotate([0,0,s])),Ge=(T,A)=>d(d(v(T,A).rotate([o,0,0])).rotate([0,0,s])),Ie=x(g(d(v(9,18,0,0,0,0).rotate([0,0,s])),v(5,15,0,-10.5,0,1)),be,Ge(1.1,28),v(1.65,10,0,-14,0,1));k("14-cojinete-polar","Bronce",Ie,"Alesar \xD88,15 \xB7 latitud "+s+"\xB0 \xB7 roscar base M4 profundidad 8 \xB7 verificar pared residual",[0,-1,0]),k("15-pasador","Acero",Ge(1,24),"Pasador extra\xEDble \xD82 \xD7 24 \xB7 retirar antes de girar. Calar cojinete a "+Ht(o)+"\xB0 \xB7 \xD82,20",[0,0,4]);for(let T of a?[...new Set([...Array.from({length:61},(A,Q)=>Q-30),r])]:[]){let A=d(K.rotate([0,0,T])),Q=d(l.intersection([A,ae])).volume();U.push([T,Ht(Q)])}return{parts:R,tests:U,B:w,H:E,y:V,angle:r,foot:D,gap:t}}finally{u.reverse().forEach(b=>b.delete())}}function mp(n){let[e,t,i]=n.forward([1,0,0]),r=Math.asin(Math.max(-1,Math.min(1,t)))/mi,s=Math.atan2(-i,e)/mi,a=d=>{let h=Math.cos(s*mi),p=Math.sin(s*mi);return[d[0]*h-d[2]*p,d[1],d[0]*p+d[2]*h]},[o,c,l]=a(n.forward([0,1,0])),u=-o*Math.sin(r*mi)+c*Math.cos(r*mi);return{lat:Ht(r),turn:s,index:Ht(Math.atan2(l,u)/mi)}}function gp(n,e,t,i,r,s=0){let a=i.forward([-27,0,0]),o=a.map(l=>-l),c=(l,u)=>l.map((d,h)=>d+u[h]);n.center=c(t.forward([n.B+e.length/2,n.y,0]),o);for(let l of n.parts){let u=parseInt(l.name),d=u<=2?t.forward:[3,4,8,9,10].includes(u)?i.forward:null;if((u===14||u===15)&&s){let h=Math.cos(s*mi),p=Math.sin(s*mi);l.mesh.vertices=l.mesh.vertices.map(([v,x,g])=>[v*h+g*p,x,-v*p+g*h])}d&&(l.mesh.vertices=l.mesh.vertices.map(h=>c(d(h),o)),l.dir=d(l.dir))}return n.lat=r,n}function yl(n,e){return new n.Manifold(new n.Mesh({numProp:3,vertProperties:new Float32Array(e.vertices.flat()),triVerts:new Uint32Array(e.faces.flat())}))}function vp(n,e,t,i,r,s,a){let o=i&&Ga(i.o.kind),c=0,l=0,u=s(0,0),d=()=>({name:"13-receptor",material:i.o.material,mesh:{vertices:i.mesh.vertices.map(v=>v.map((x,g)=>x+u.center[g])),faces:i.mesh.faces}});if(o){let v=12-(u.center[1]+u.H+8+i.minY);v>0&&(u=s(c=Math.ceil(v),0));let x=()=>xp(n,[...u.parts.filter(g=>/^(05|06|07|14)-/.test(g.name)),d()]).some(g=>g.includes("13-receptor"));for(let g=0;g<10&&x();g++)u=s(c+=15,l)}let h=()=>{if(i&&a)try{J1(n,e,t,u,i)}catch(v){u.mountError=v.message}};h();let p={name:"00",material:"Resina opaca",mesh:{vertices:gi(r.points).map(v=>t.forward(v).map((x,g)=>x+u.center[g])),faces:gi(r.indices)}};for(let v=0;v<6;v++){let{weight:x,X:g,Z:f}=yp([p,...u.parts,...o?[d()]:[]]),M=u.foot-1-Math.hypot(g,f)/x;if(M>=10)break;u=s(c,l+=Math.ceil((13-M)/2.4)),h()}return u}function J1(n,e,t,i,r){if(!Ga(r.o.kind))return K1(n,i,r);let s=dp({lib:n,m:e,s:t,kit:i,rec:r});i.parts.push(...s.parts),i.mounts=[],i.arms=s.mounts,i.mountError=s.error}function K1(n,e,t){let i=n.Manifold,r=[],s=o=>(r.push(o),o),a=-e.H-8;try{let o=s(yl(n,t.mesh)),c=s(o.translate(e.center));if(c.volume()<=0)throw Error("Orientaci\xF3n del receptor no v\xE1lida");let l=[.22,.78,.5,.38,.62].flatMap(h=>Array.from({length:15},(p,v)=>t.point(h,.15+.05*v,t.o.thick).toArray().map((x,g)=>x+e.center[g]))).sort((h,p)=>h[1]-p[1]),u=[],d=0;for(let[h,p,v]of l){if(p-a<12||Math.hypot(h,v)<e.foot+8||u.some(R=>Math.hypot(R[0]-h,R[1]-v)<18))continue;if(++d>24)break;let x=(R,U,k)=>s(s(i.cylinder(U,R,R,32)).rotate([-90,0,0])).translate([h,k,v]),g=s(x(2.5,p-a+10,a)),f=s(x(7,3,a)),M=s(x(1.25,10,a-1)),D=s(i.difference([s(i.union([g,f])),M,c])).decompose().map(s).find(R=>R.boundingBox().min[1]<a+.01);if(!D||D.boundingBox().max[1]>p+9.99)continue;let C=D.getMesh();if(e.parts.push({name:16+u.length+"-apoyo-receptor",material:"Aluminio",dir:[0,-2,0],volume:D.volume(),mesh:{vertices:gi(C.vertProperties),faces:gi(C.triVerts)},note:"Pie \xD814 \xD7 3 \xB7 fuste \xD85 \xB7 roscar M3 \xD7 0,5 \xFAtil 6 desde la base. Asiento conformado para uni\xF3n adhesiva. Taladro en tablero \xD83,4 en X "+Ht(h)+" Z "+Ht(v)+" mm. Tornillo M3 de longitud espesor del tablero + 5 mm."}),u.push([h,v]),u.length===2)break}e.mounts=u}finally{r.reverse().forEach(o=>o.delete())}}function xp(n,e){let t=[],i=["A;B;Volumen com\xFAn mm3"];try{for(let r of e){let s=yl(n,r.mesh);t.push(s);let{min:a,max:o}=s.boundingBox();for(let c=0;c<t.length-1;c++){let l=t[c],u=l.boundingBox();if(a.some((h,p)=>h>=u.max[p]-1e-5||o[p]<=u.min[p]+1e-5))continue;let d=n.Manifold.intersection([s,l]);try{if(d.status()!=="NoError")throw Error("Intersecci\xF3n indeterminada");let h=d.volume();h>1e-4&&i.push([e[c].name,r.name,h.toFixed(5)].join(";"))}finally{d.delete()}}}return i}finally{t.forEach(r=>r.delete())}}function fp(n,e,t,i){let r=(c,l)=>[Ht(13+l*Math.sin(c*mi)),Ht(13-l*Math.cos(c*mi))],s='<circle cx="13" cy="13" r="12.95"/><circle cx="13" cy="13" r="2.25"/>',a="";function o(c,l,u){let[d,h]=r(c,12-l),[p,v]=r(c,12);if(s+='<path d="M'+d+" "+h+"L"+p+" "+v+'"/>',u!=null){let[x,g]=r(c,9.3);a+='<text x="'+x+'" y="'+g+'" text-anchor="middle" dominant-baseline="middle">'+u+"</text>"}}if(n==="calendar")for(let c=1;c<=12;c++){let l=Kt(yt("date").slice(0,4)+"-"+String(c).padStart(2,"0")+"-21"),u=t==="digital"?Xr(l,Math.min(330,i)):l,d=r(u,12),h=c<7?1.8:24.2,p=5+(c-1)%6*3;s+='<path d="M'+d.join(" ")+"L"+h+" "+p+'"/>',a+='<text x="'+(h-1)+'" y="'+p+'">'+c+"</text>"}else if(n==="vernier")for(let c=0;c<=10;c++)o(c*.9,c%5?1:2,c%5?null:c);else for(let c=-90;c<=90;c+=e)o(c,c%10===0?2:c%5===0?1.4:.75,c%10?null:c);return fs(26,26,'<g fill="none" stroke="#181818" stroke-width=".055">'+s+'</g><g font-family="sans-serif" font-size=".83">'+a+"</g>")}function pp({lib:n,m:e,mesh:t}){let i=Math.min(e.cols,3),r=0,s=-1;for(let d=0;d<=e.cols-i;d++){let h=e.columns.slice(d,d+i).reduce((p,v)=>p+v.cuts.length,0);h>s&&(s=h,r=d)}let a=(e.columns[r].x+e.columns[r+i-1].x)/2,o=yl(n,{vertices:gi(t.points),faces:gi(t.indices)}),c=n.Manifold.cube([i*e.axial,2*e.radius+2,2*e.radius+2],!0),l=c.translate([a,0,0]),u=n.Manifold.intersection([o,l]);try{if(u.status()!=="NoError"||u.volume()<=0)throw Error("No se pudo cortar la probeta");let d=u.getMesh();return{first:r+1,count:i,mesh:{vertices:gi(d.vertProperties).map(([h,p,v])=>[h-a,-v,p]),faces:gi(d.triVerts)}}}finally{for(let d of[u,l,c,o])d.delete()}}var Q1={Cer\u00E1mica:2.35,Madera:.65,Lat\u00F3n:8.5,Bronce:8.8,Aluminio:2.7,Acero:7.85,Elast\u00F3mero:1.1,"Blanco mate":1.24,"Negro de proyecci\xF3n":1.24,"Filamento opaco":1.24,"Material personalizado":1.2,"Resina opaca":1.2};function yp(n){let e=0,t=0,i=0,r=[];for(let{name:s,material:a,mesh:{vertices:o,faces:c}}of n){let l=0,u=0,d=0;for(let[g,f,M]of c){let[w,E,D]=o[g],[C,R,U]=o[f],[k,b,S]=o[M],V=w*(R*S-U*b)-E*(C*S-U*k)+D*(C*b-R*k);l+=V,u+=V*(w+C+k),d+=V*(D+U+S)}if(Math.abs(l)<1e-8)throw Error("Volumen nulo \xB7 "+s);let h=Q1[a]||1,p=h*Math.abs(l)/6e3,v=u/(4*l),x=d/(4*l);r.push([s,h,Ht(p),Ht(v),Ht(x)].join(";")),e+=p,t+=p*v,i+=p*x}return{weight:e,X:t,Z:i,rows:r}}function _p(){Ve("panel").insertAdjacentHTML("afterend",'<details id="machine"><summary>Mec\xE1nica y fabricaci\xF3n</summary><label>Colecci\xF3n<select id="collection"><option>Helios</option><option>Selene</option><option>Kepler</option><option>Gaia</option><option>Eclipse</option></select></label><div class="pair"><label>Juego radial \xB7 mm<input id="clearance" type="number" step=".01" min=".02" max=".5" value=".12" required></label><label>Pedestal \xB7 mm<input type="number" id="post" min="30" max="200" value="32" required></label></div><label>Graduaci\xF3n \xB7 \xB0<select id="tick"><option>1</option><option>5</option><option>10</option></select></label><button id="inspect">Calcular despiece</button><button id="coupon">Probeta de matriz \xB7 STL</button><p id="measures">Activa Despiece en la vista 3D. Calcula las interferencias antes de exportar.</p><div id="parts"></div><button id="package">Expediente ZIP</button><button id="scale">Escala SVG</button></details>'),Ve("files").querySelector("form").insertAdjacentHTML("afterend",'<button id="exportKit">Expediente por piezas \xB7 ZIP</button>')}function bp(n,e){let t;function i(){let{m:s,mesh:a,lib:o,valid:c,viewer:l}=n();if(!c)throw Error("Corrige el dise\xF1o \xF3ptico antes de fabricar.");let u={...l.kit,parts:[...l.kit.parts]};u.tests=gd(o,s,u.gap,u.H-18,-cn("trim"),cn("lat")).tests;let d={vertices:gi(a.points).map(([D,C,R])=>n().sun.forward([D,C,R]).map((U,k)=>U+u.center[k])),faces:gi(a.indices)};u.parts.unshift({name:s.planar?"00-laminas":"00-matriz",mesh:d,volume:a.volume,material:yt("process")==="filament"?"Filamento opaco":yt("process")==="own"?"Material personalizado":"Resina opaca",note:s.planar?"Dos l\xE1minas de "+s.thickness+" mm. Corta los SVG de l\xE1minas y desliza cada una en su ranura"+(s.curved?". Se curvan al entrar":""):"Impresi\xF3n \xB7 retirar residuos de los canales",dir:[1,0,0]}),t=[...u.parts],l.receiver&&t.push({name:"13-receptor",mesh:{vertices:l.receiver.mesh.vertices.map(D=>D.map((C,R)=>C+u.center[R])),faces:l.receiver.mesh.faces},material:yt("surface"),note:"Alinear en el marco com\xFAn del conjunto",dir:[0,0,0]}),u.clashes=xp(o,t);let h=u.tests.some(D=>D[1]>1e-4),p=s.axial-s.slot,v=d.vertices.reduce((D,C)=>Math.min(D,C[1]),1/0)+u.H+8;Ve("measures").textContent="Barrido terminal / horquilla \xB7 "+(h?"INTERFERENCIA":"sin solape en "+u.tests.length+" \xE1ngulos")+" \xB7 juego axial 0,20 mm \xB7 pared axial "+Ht(p)+" mm"+(p<.35?" \xB7 verificar resoluci\xF3n":"")+" \xB7 altura m\xEDnima de matriz "+Ht(v)+" mm"+(v<0?" \xB7 COLISI\xD3N CON MESA":"")+" \xB7 casquillo \xD86 / alojamiento \xD86,05. Verificar rigidez, equilibrio, apriete y soporte del receptor en prototipo.";let{weight:x,X:g,Z:f,rows:M}=yp(t);u.mass=["Pieza;Densidad supuesta g/cm3;Masa g;X mm;Z mm",...M];let w=u.foot-1-Math.hypot(g,f)/x;u.balance="Masa estimada "+Ht(x)+" g \xB7 margen est\xE1tico "+Ht(w)+" mm sobre el apoyo. "+(w<=0?"RIESGO DE VUELCO. ":"")+"Estimaci\xF3n sin contar anclajes externos, empujes ni viento.",Ve("measures").textContent+=" "+u.balance+(l.receiver?(u.arms?" \xB7 Brazos hasta la pantalla "+u.arms.length+"/4. ":" \xB7 Apoyos conformados "+(u.mounts?.length||0)+"/2. ")+(u.mountError||""):"")+" \xB7 Solapes en el montaje actual: "+(u.clashes.slice(1).join(" / ")||"ninguno");let E=Ve("parts");E.replaceChildren();for(let D of t){let C=document.createElement("button");C.textContent=D.name+" \xB7 STL",C.onclick=()=>e("stl",Mi(D.mesh),D.name);let R=document.createElement("p");R.textContent=D.note,E.append(C,R)}return u}function r(s){try{s()}catch(a){Ve("measures").textContent=a.message,console.error(a)}}return Ve("coupon").onclick=()=>r(()=>{let s=n();if(!s.valid)throw Error("Aplica la matriz primero");let a=pp(s);e("stl",Mi(a.mesh),"probeta-"+a.first+"-"+(a.first+a.count-1))}),Ve("inspect").onclick=()=>r(i),Ve("collection").onchange=()=>{let[s,a,o,c]=[["#354442","Lat\xF3n","Satinado","#603813"],["#a6b0ae","Cer\xE1mica","Mate","#b58736"],["#a6b0ae","Aluminio","Satinado","#182528"],["#722f24","Madera","Mate","#542d18"],["#354442","Aluminio","Mate","#1b2527"]][Ve("collection").selectedIndex];Ve("finish").value=s,Ve("surface").value=a,Ve("sheen").value=o,Ve("inkColor").value=c},Ve("scale").onclick=()=>e("svg",fp("angular",cn("tick")),"limbo"),Ve("exportKit").onclick=()=>{Ve("files").close(),Ve("machine").open=!0,Ve("machine").scrollIntoView(),Ve("package").click()},Ve("package").onclick=()=>r(()=>{let s=i(),a=n(),o=a.viewer.receiver,c={"versiones.json":JSON.stringify({instrumento:a.mode,versiones:cp},null,2)},l=["Pieza;Cantidad;Material propuesto;Control"],u=[];for(let[d,h]of t.entries()){let p=(d===0||h.name.startsWith("02-")||m.planar&&d===1?"aditiva/":d===7?"corte/":d>=9&&d<=12?"comerciales/":h.name.startsWith("13-")?"receptor/":h.name.startsWith("15-")?"comerciales/":"cnc/")+h.name;c[p+".stl"]=Mi(h.mesh),h.mesh.faces.length<=35e3&&(c[p+".step"]=jr(h.mesh)),l.push([h.name,1,h.material,h.note].join(";")),u.push('color("'+(d===0?"DimGray":d%2?"Goldenrod":"Silver")+'") import("'+p+'.stl");')}if(o&&!s.arms?.length){let d=(s.mounts||[]).map(([h,p])=>'<circle cx="'+Ht(h+300)+'" cy="'+Ht(p+300)+'" r="1.7"/>').join("");c["planos/anclajes.svg"]=fs(600,600,'<g stroke="#112f36" stroke-width=".15" fill="none"><circle cx="300" cy="300" r="'+s.foot+'"/><path d="M296 300h8M300 296v8"/>'+d+"</g>"),c["receptor/anclaje.txt"]="Origen en eje de la columna. X y Z en mm. Verificar los dos apoyos, disponibilidad de herramienta y retenci\xF3n antes de fabricar. Apoyos generados "+(s.mounts?.length||0)+"/2. "+(s.mountError||"")}if(a.m.planar)for(let[d,h]of[["front","salida"],["back","entrada"]])c["laminas/"+h+".svg"]=so(a.m,d),a.m.curved&&(c["laminas/"+h+"-curva.stl"]=Mi(ro(a.m,d)));else try{let d=pp(a);c["control/probeta.stl"]=Mi(d.mesh),c["control/probeta.txt"]="Columnas "+d.first+" a "+(d.first+d.count-1)+". Recorte de la zona con m\xE1s conductos. La cara de salida est\xE1 en Z=0. Conserva orientaci\xF3n de impresi\xF3n, material y curado de la pieza final. Comprueba limpieza y separaci\xF3n a contraluz. Los bordes de corte pueden abrir canales oblicuos."}catch(d){c["control/probeta.txt"]=d.message}c["solapes.csv"]=s.clashes.join(`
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
`),c["montaje.txt"]=[a.m.planar?"SUNPLANAR \xB7 MONTAJE":"SUNDIGITAL \xB7 MONTAJE","Medidas en mil\xEDmetros. Prueba cada uni\xF3n en seco antes de pegar.","",a.m.curved?"1. L\xE1minas. Corta los dos SVG en plano. La entrada es m\xE1s larga que la salida. Curva cada una con la mano, sin marcar pliegues, y desl\xEDzala por el extremo en su ranura, con la entrada en la exterior y hacia el Sol. Tambi\xE9n puedes imprimir los STL curvos de la carpeta laminas. Pega el testero 02 por los largueros, sin tocar las aberturas.":a.m.planar?"1. L\xE1minas. Desliza las dos en las ranuras del marco, con los bordes alineados y la entrada hacia el Sol. Pega el testero 02 por los largueros, sin tocar las aberturas.":"1. Cartucho. Mide el di\xE1metro impreso. El juego radial es de "+s.gap+" mm. Pega el portacartucho y la nariz por los labios, sin manchar los canales.","2. Cojinete. Repasa el alojamiento del casquillo a 6,05 mm. Pega el casquillo centrado y comprueba que el eje M4 pasa sin roce. En el cojinete debe quedar un tramo de eje sin rosca.","3. Base. Rosca el pedestal a M4 por los dos extremos. Atornilla la base desde abajo y el cojinete con un esp\xE1rrago desde arriba. Pega el apoyo al final.","4. Cabezal. Pega el limbo, centra el terminal, introduce el eje y aprieta la tuerca. El cabezal debe girar con la mano y quedarse quieto al soltarlo.","5. Giro de 90\xB0. Introduce el mu\xF1\xF3n en el cojinete y suj\xE9talo con el pasador. Para cambiar de posici\xF3n, retira el pasador, gira y vuelve a colocarlo. A\xF1ade un tope para bloquear el \xE1ngulo.",s.arms?.length?"6. Pantalla. Desliza las dos abrazaderas sobre los extremos y presenta la pantalla en sus brazos. Marca los cuatro taladros, \xE1brelos a 3,4 mm y atornilla con M3 \xD7 8. Aprieta los prisioneros. Sujeta el conjunto hasta comprobar que no vuelca.":"6. Receptor. F\xEDjalo y comprueba que el conjunto no vuelca antes de soltarlo.","","Para cambiar de programa retira la tuerca y el eje M4, y saca el cartucho completo.","","ARCHIVOS","bom.csv contiene la lista de piezas y roscas. Las roscas no tienen h\xE9lice en el s\xF3lido. La torniller\xEDa se representa por su n\xFAcleo.","inspeccion.csv recoge los choques entre terminal y horquilla seg\xFAn la inclinaci\xF3n.","Los desarrollos no compensan el plegado. Los mapas UV no son contornos de corte. Los DXF no llevan texto.","Los STEP son facetados, hasta 35 000 caras.","","Dise\xF1o sin validaci\xF3n f\xEDsica ni certificaci\xF3n de tolerancias o resistencia."].join(`
`);for(let d of["angular","calendar","vernier"])c["escalas/"+d+".svg"]=fp(d,cn("tick"),a.mode,(cn("count")-1)*a.step/2);Object.assign(c,lp(o,o?md(o,a):null,s,a.m,s.H-18)),c["planos/alzado.svg"]=eb(a.lib,t),e("zip",hp(c),"fabricacion")}),()=>{Ve("parts").replaceChildren(),Ve("measures").textContent="Actualiza el despiece para comprobar las piezas. Usa Despiece en el visor."}}function eb(n,e){let t=1/0,i=-1/0,r=1/0,s=-1/0,a=[];for(let l of e){let u=yl(n,l.mesh);try{let d=u.project();try{let h="";for(let p of d.toPolygons()){for(let[v,[x,g]]of p.entries())t=Math.min(t,x),i=Math.max(i,x),r=Math.min(r,g),s=Math.max(s,g),h+=(v?"L":"M")+Ht(x)+" "+Ht(-g);h+="Z"}a.push('<path id="p-'+l.name+'" d="'+h+'"/>')}finally{d.delete()}}finally{u.delete()}}let o=Ht(i-t),c=Ht(s-r);return fs(Math.max(110,o+16),c+26,'<g transform="translate('+Ht(8-t)+" "+Ht(8+s)+')" fill="none" stroke="#154745" stroke-width=".15">'+a.join("")+'</g><text x="5" y="'+(c+17)+'" font-size="3">Alzado XY \xB7 '+o+" \xD7 "+c+" mm \xB7 1:1</text>")}var vd=Math.PI/180,An=(...n)=>new ee(...n),ps="Negro de proyecci\xF3n",ia="Blanco mate",Ur={shadow:[9,12,13],direct:[36,41,43],table:[27,32,33],signal:[255,221,150]};function wp(n){return{profile:JSON.parse(n("envelope")||"null"),art:n("art")||(n("receiver")==="screen"?n("marks"):""),kind:n("receiver"),r:+n("radius"),arc:+n("aperture"),thick:+n("wall"),tilt:+n("tilt"),x:+n("rx"),y:+n("ry"),z:+n("rz"),material:n("surface"),finish:n("sheen"),engrave:n("marking")}}function _l(n,e,t){let{kind:i,r,arc:s,thick:a}=n;if(i==="off")return null;let o=i==="flat"||i==="axial",c=i==="sphere",l=i==="spiral",u=["screen","orbit","sella","petal","double"].includes(i),d=u?n.profile:null,h=s*vd,p=d?.width||e.length+6,v=Math.min(2.6,p/r),[x,g,f]=i==="cylinder"||i==="flat"?[An(0,1,0),An(-1,0,0),An(0,0,1)]:[An(...t.forward([1,0,0])),An(...t.forward([0,1,0])),An(...t.forward([0,0,1]))];g.applyAxisAngle(x,n.tilt*vd),f.applyAxisAngle(x,n.tilt*vd);let M=An(n.x,n.y,n.z),w=s===360&&!o&&!l,E=c?32:i==="sella"?12:1,D=o?1:Math.max(8,Math.ceil(s/3)),C=c?r*v:p,R=o?p:r*h*(l?1.2:1);function U($){let ae=d?.rows.length-1,fe=Math.floor($*ae),we=$*ae-fe,[Ae,Ce]=d?d.rows[fe].map(($e,G)=>$e*(1-we)+d.rows[Math.min(fe+1,ae)][G]*we):[0,p],Ye=i==="double"?1+.15*Math.sin(2*Math.PI*$)**2:i==="petal"?1+.12*Math.sin(Math.PI*$):1;return[Ae,Ce*Ye]}function k($,ae,fe=0){let we=(ae-.5)*h,Ae=($-.5)*v,Ce=r*(l?1+.4*ae:i==="sella"?1+.12*((2*$-1)**2-Math.sin(Math.PI*ae)**2):1)+fe,Ye=Ce*(c?Math.cos(Ae):1),[$e,G]=U(ae);return M.clone().addScaledVector(x,c?Ce*Math.sin(Ae):$e+($-.5)*G).addScaledVector(g,o?-Ce:-Ye*Math.cos(we)).addScaledVector(f,o?(ae-.5)*p:Ye*Math.sin(we))}let b=[],S=[],V=[],z=[],H=[];for(let $=0;$<2;$++)for(let ae=0;ae<=D;ae++)for(let fe=0;fe<=E;fe++)b.push(k(fe/E,ae/D,$*a).toArray()),V.push(fe/E,1-ae/D);let L=(E+1)*(D+1);function F($,ae,fe,we,Ae){$.push([ae,fe,we],[ae,we,Ae])}for(let $=0;$<D;$++)for(let ae=0;ae<E;ae++){let fe=$*(E+1)+ae,we=fe+1,Ae=we+E+1,Ce=Ae-1;F(z,fe,Ce,Ae,we),F(H,fe+L,we+L,Ae+L,Ce+L),ae===0&&F(H,fe,fe+L,Ce+L,Ce),ae===E-1&&F(H,we,Ae,Ae+L,we+L),!w&&$===0&&F(H,fe,we,we+L,fe+L),!w&&$===D-1&&F(H,Ce,Ce+L,Ae+L,Ae)}let j=new Map,Z=[],xe=b.map(($,ae)=>{let fe=w&&ae%L>=L-(E+1)?ae-D*(E+1):ae;return j.has(fe)||(j.set(fe,Z.length),Z.push(b[fe])),j.get(fe)});for(let $ of[...z,...H])S.push($.map(ae=>xe[ae]));let de=new Vn;de.setAttribute("position",new mn(b.flat(),3)),de.setAttribute("uv",new mn(V,2)),de.setIndex([...z,...H].flat()),de.addGroup(0,z.length*3,0),de.addGroup(z.length*3,H.length*3,1),de.computeVertexNormals();let ve=new oi({side:kn}),K=new Xt(de,[ve,ve]),J=Math.min(...b.map($=>$[1]));function q($,ae){return new hs($,ae,.001).intersectObject(K,!1)[0]}return{point:k,section:U,width:C,height:R,minY:J,g:de,trace:q,inner:z,vertices:b,mesh:{vertices:Z,faces:S},o:n,dispose(){de.dispose(),ve.dispose()}}}function Mp(n,e,t,i,r){let s=An(...e).normalize(),a=An(0,1,0).cross(s);a.lengthSq()<1e-8&&a.set(1,0,0),a.normalize().multiplyScalar(r/i);let o=s.clone().cross(a),c=r/2-t.dot(a),l=r/2-t.dot(o),u=new Float32Array(r*r).fill(-1/0);for(let{points:d,indices:h}of n){let p=new Float32Array(d.length),v=An();for(let x=0;x<d.length;x+=3)v.fromArray(d,x),p[x]=v.dot(a)+c,p[x+1]=v.dot(o)+l,p[x+2]=v.dot(s);for(let x=0;x<h.length;x+=3){let g=3*h[x],f=3*h[x+1],M=3*h[x+2];p[g+1]>p[f+1]&&([g,f]=[f,g]),p[f+1]>p[M+1]&&([f,M]=[M,f]),p[g+1]>p[f+1]&&([g,f]=[f,g]);let w=p[g+1],E=p[f+1],D=p[M+1];for(let C=Math.max(0,Math.ceil(w-.5));C<Math.min(r,D-.5);C++){let R=C+.5,U=R<E?g:f,k=R<E?f:M,b=(R-w)/(D-w),S=(R-p[U+1])/(p[k+1]-p[U+1]),V=p[g]+(p[M]-p[g])*b,z=p[U]+(p[k]-p[U])*S,H=p[g+2]+(p[M+2]-p[g+2])*b,L=p[U+2]+(p[k+2]-p[U+2])*S;V>z&&([V,z]=[z,V],[H,L]=[L,H]);let F=(L-H)/(z-V);for(let j=Math.max(0,Math.ceil(V-.5));j<Math.min(r,z-.5);j++){let Z=C*r+j;u[Z]=Math.max(u[Z],H+(j+.5-V)*F)}}}}return(d,h)=>{let p=Math.floor(d.dot(a)+c),v=Math.floor(d.dot(o)+l);return p>=0&&p<r&&v>=0&&v<r&&u[v*r+p]>d.dot(s)+h}}function xd(n,e,t){let i=n.length/2,r=n.planar?n.height/2:n.radius;if(n.curved){let a=Math.ceil(n.edge*60),o=[],c=[];for(let l=0;l<=a;l++){let u=n.edge*(2*l/a-1);for(let d of[-i,i])o.push(...An(...e.forward([d,n.bend*(Math.cos(u)-1),n.bend*Math.sin(u)])).add(t).toArray());l&&c.push(2*l-2,2*l-1,2*l,2*l-1,2*l+1,2*l)}return{points:new Float32Array(o),indices:c,fine:!0}}let s=[[-i,-r],[i,-r],[i,r],[-i,r]].flatMap(([a,o])=>An(...e.forward([a,0,o])).add(t).toArray());return{points:new Float32Array(s),indices:[0,1,2,0,2,3],fine:n.planar}}var na;function Sp(n,e,t,i,r,s,a){let o=r,c=o.getContext("2d");na??(na=document.createElement("canvas"));let l=na.width=s?o.width/2:o.width,u=na.height=s?o.height/2:o.height,d=na.getContext("2d"),h=d.createImageData(l,u),p=h.data,v=2.1*Math.max(...n.vertices.map(k=>An(...k).length())),x=a?.fine&&!s?2048:1024,g=qr(t.world,s?1:7),f=new Uint8Array(l*u),M=new Uint8Array(l*u),w=An();if(n.coords?.length!==l*u*3){let k=n.coords=new Float32Array(l*u*3);for(let b=0;b<u;b++)for(let S=0;S<l;S++)n.point((S+.5)/l,(b+.5)/u).toArray(k,3*(b*l+S))}if(n.facing?.length!==l*u*3){let k=n.facing=new Float32Array(l*u*3),b=An();for(let S=0;S<u;S++)for(let V=0;V<l;V++){let z=(V+.5)/l,H=(S+.5)/u;b.copy(n.point(z,H,0)).sub(n.point(z,H,1)).normalize().toArray(k,3*(S*l+V))}}let E=An(...t.world).normalize();if(t.alt>0)for(let k of g){if(k[1]<=0)continue;let b=Mp(e,k,i,v,x),S=a&&Mp([a],k,i,v,x);for(let V=0;V<f.length;V++)b(w.fromArray(n.coords,3*V).add(i),v/x*1.6)||(f[V]++,S?.(w,v/x*1.6)&&M[V]++)}let D={Cer\u00E1mica:[247,229,193],Lat\u00F3n:[226,167,73],Madera:[198,134,91],Aluminio:[207,225,230],[ia]:[250,249,245]}[n.o.material],C=n.o.material===ps,R=g.length,U=k=>Math.max(0,Math.min(1,w.fromArray(n.facing,3*k).dot(E)*1.6));for(let k=0;k<f.length;k++){if(C){let S=U(k),V=S*(f[k]-M[k])/R,z=S*(M[k]/R)**(a?.fine?.5:.8);for(let H=0;H<3;H++)p[4*k+H]=Ur.shadow[H]*Math.max(0,1-V-z)+Ur.direct[H]*V+Ur.signal[H]*z;p[4*k+3]=255;continue}let b=.17+.83*U(k)*((f[k]-M[k])/R+(M[k]/R)**(a?.fine?.5:.8));for(let S=0;S<3;S++)p[4*k+S]=D[S]*b;p[4*k+3]=255}if(d.putImageData(h,0,0),c.imageSmoothingEnabled=!0,c.drawImage(na,0,0,o.width,o.height),n.o.art&&Ha(JSON.parse(n.o.art),c),n.o.engrave!=="Ninguno"){let{width:k,height:b}=o;c.fillStyle=C?"#e9d9b4":n.o.material===ia?"#26363a":"#765235";for(let S=0;S<=20;S++)c.fillRect(0,S*(b-2)/20,S%5?7:15,2);n.o.engrave==="Escala y nombre"&&(c.font="bold 14px Georgia",c.fillText("SunMagic",20,18))}}function ra(n,e,t,i=!1){let r=0,s=0,a=0,o=0,c=An(...t.world).normalize(),l=c.clone().negate();if(t.alt>0)for(let u of e.cells){if(!gr(e,u,t.local).open)continue;r++;let d=An(...t.forward([u.x,u.y||0,u.z])),h=n.trace(d,l);if(!(!h||h.face.materialIndex!==0)){if(n.trace(d,c)){a++;continue}s++,o+=1-Math.abs(h.face.normal.dot(c))}}return{open:r,hits:s,blocked:a,stretch:s?o/s:1}}(()=>{let n={dial:"Dial",shadow:"Shadow",planar:"Planar",custom:"Personalizado",digital:"Digital",video:"Video",poem:"Poem",picture:"Picture",calendar:"Calendar",ring:"Ring"},e={dial:'<circle cx="5" cy="5" r="2.4"/><path d="M12 18V7" stroke-width="2.4"/><path d="M12 18l8.5-3"/><ellipse cx="12" cy="18" rx="10" ry="4"/>',shadow:'<circle cx="6" cy="5" r="3"/><path d="M3 11 8 21h14L12 6M7 15l6-6 4 6-7 3z" /><path d="m8 21 9-6 5 6" fill="currentColor"/>',planar:'<path d="m2 8 13-5 7 4-13 5Zm0 4 7 4 13-5M2 16l7 4 13-5M7 8l7-3m-4 4 7-3"/>',custom:'<path d="M3 4h8M3 4v17h17v-8M7 16l1-4L18 2l4 4-10 10-5 1ZM15 5l4 4"/>',magic:'<circle cx="12" cy="12" r="10" stroke-dasharray="1 2.14" stroke-width="3"/><circle cx="12" cy="12" r="7"/><path d="M5 15 18 7 11 19Z" fill="currentColor"/>',digital:'<g transform="rotate(22 12 12)"><path d="M6 5q6-6 12 0v13q-6 6-12 0Z M6 5q6 5 12 0 M9 10v7m3-7v8m3-8v7" stroke-dasharray="65 0"/><path d="M8 12h8m-8 3h8" stroke="#151e21"/></g>',video:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 8h18M3 16h18M7 5v3m5-3v3m5-3v3M7 16v3m5-3v3m5-3v3M10 10l4 2-4 2z"/>',poem:'<path d="M3 21 16 8M6 18Q5 5 21 3q0 6-3 9l-5 1 3 1q-3 4-10 4ZM12 21h9"/>',picture:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 17 6-6 5 5 3-3 5 5"/><circle cx="16" cy="9" r="2"/>',calendar:'<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="11" ry="7" transform="rotate(-36 12 12)"/><circle cx="18" cy="4" r="2" fill="currentColor"/>',ring:'<g transform="rotate(28 12 12)"><ellipse cx="12" cy="13" rx="7" ry="9"/><ellipse cx="13" cy="13" rx="5" ry="8"/><path d="M10 4V2h4v2M2 7l15 10"/><circle cx="17" cy="17" r="1" fill="currentColor"/></g>',lab:'<path d="M3 19 12 3l9 16ZM1 11h10l10 4m-10-4 11-2m-11 2 11 1"/>'},t=v=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+e[v]+"</svg>",i=["digital","planar","shadow","ring","dial"],r=["digital","video","poem","picture","calendar","custom"],s={fijo:"Fijo",movil1:"M\xF3vil",movil2:"Doble"},a=v=>v==="custom"?n[v]:"Sun"+n[v],o=v=>v==="digital"?"SunClock":a(v);function c(v){try{return localStorage.getItem("solar.nav."+v)}catch{}}function l(v,x){try{localStorage.setItem("solar.nav."+v,x)}catch{}}function u(v){let x=c(v);return r.includes(x)?x:"digital"}function d(v,x){return"#"+(v==="ring"?"ring":(v==="planar"?"planar/":"")+x)}function h(){let v=location.hash.slice(1)||new URLSearchParams(location.search).get("mode")||c("last")||"digital",[x,g]=v.split("/"),f=x==="planar"||x==="lab"?"planar":x==="ring"?"ring":"digital",M=f==="planar"||g&&x==="digital"?g:x;return{family:f,mode:r.includes(M)?M:u(f)}}function p(v,x=!1,g=!1){let f=L=>document.querySelector(L),M=x?"lab":v,w=document.createElement("style");w.textContent=`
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
`,document.head.append(w);let E=document.createElement("button"),D=matchMedia("(prefers-color-scheme: light)");E.id="tone",f("#help").before(E);let C="auto";try{C=localStorage.getItem("solar.theme")||C}catch{}function R(){document.documentElement.dataset.theme=C==="auto"?D.matches?"light":"dark":C;let L=j=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;pointer-events:none" aria-hidden="true">'+j+"</svg>";E.innerHTML=L({auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',dark:'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>'}[C]);let F=f("button#reset[aria-label*=Restablecer]");F&&(F.innerHTML=L('<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>')),E.title="Tema \xB7 "+{auto:"Autom\xE1tico",light:"Claro",dark:"Oscuro"}[C]+" \xB7 Cambiar",E.setAttribute("aria-label",E.title)}E.onclick=()=>{C={auto:"light",light:"dark",dark:"auto"}[C];try{localStorage.setItem("solar.theme",C)}catch{}R()},D.addListener(R),R(),document.addEventListener("DOMContentLoaded",R),addEventListener("storage",L=>{L.key==="solar.theme"&&(C=L.newValue||"auto",R())}),f("header").id="bar",f("#brand").href="/sunmagic/",f("#brand").innerHTML=t("magic")+"<span>SunMagic</span>",f("#help").textContent=g?"Taller":"Manual";let U=f("nav");U.id="tools",U.setAttribute("aria-label","Instrumentos");let k=f("h1");k.className=g?"guideTitle":"instrument",w.textContent+=`
#tools a{font:500 clamp(13px,3vw,15px) system-ui;gap:6px;min-height:44px}
.instrument{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:transparent!important}
.instrument select{font:500 15px system-ui;min-height:40px;margin:0;padding:5px 10px;width:auto;max-width:100%;border-radius:9px}
.instrument label{display:flex;align-items:center;gap:8px;margin:0}
.instrument .caption{font:14px/1.45 system-ui;color:var(--muted);max-width:75ch}
#forms .model .tabs,#forms .model h1,#forms .model .eyebrow{display:none}
#bar #brand{cursor:pointer}
@media(max-width:600px){.instrument .caption{display:none}#tools a{flex-direction:row;gap:3px;font-size:12px}#tools a svg{width:18px}}
@media(max-width:600px){#tools a{flex-direction:column;font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}
`;let b=location.pathname.startsWith("/sunring-design/")&&window.parent!==window,S={};for(let L of i){let F=S[L]=document.createElement("a");F.innerHTML=t(L)+"<span>"+a(L)+"</span>",F.onclick=j=>{j.ctrlKey||j.metaKey||j.shiftKey||j.altKey||(L==="shadow"||L==="dial")&&v!==L||(b&&L!=="ring"?(j.preventDefault(),parent.postMessage({sunFamily:L},location.origin)):!g&&F.hasAttribute("aria-current")&&j.preventDefault())},U.append(F)}let V=f("link[rel=icon]")||document.createElement("link");V.rel="icon",document.head.append(V);function z(L,F,j=""){let Z=L==="ring";!g&&L!=="shadow"&&L!=="dial"&&(l("last",d(L,F).slice(1)),Z||l(L,F));for(let de of i){let ve=S[de];ve.removeAttribute("aria-current"),de===L&&ve.setAttribute("aria-current","page"),ve.href=de==="dial"||de==="shadow"?"/sunmagic/"+de+"/":(g||Z||v==="shadow"||v==="dial"?"/sunmagic/":"")+d(de,u(de)),b&&(ve.target="_top")}k.innerHTML="";let xe=Z?"ring":F;if(g)k.innerHTML=t(xe)+"Manual \xB7 "+(L==="planar"?"SunPlanar \xB7 ":"")+o(xe);else if(L==="dial"){k.innerHTML="";let de=document.createElement("span");de.className="caption",de.textContent=j,k.append(de)}else{let de=document.createElement("label"),ve=document.createElement("select");de.innerHTML=t(xe),ve.id="variant",ve.setAttribute("aria-label","Modo de "+a(L));for(let J of Z?Object.keys(s):r)ve.add(new Option(Z?s[J]:o(J),J));ve.value=F,ve.onchange=()=>{Z?f('#forms [data-mode="'+ve.value+'"]')?.click():location.hash=d(L,ve.value)},de.append(ve),k.append(de);let K=document.createElement("span");K.className="caption",K.textContent=j,k.append(K)}V.href="data:image/svg+xml,"+encodeURIComponent(t(L).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" color="#e5ac55" '))}SunIdentity.refresh=z,z(v==="dial"?"dial":v==="shadow"?"shadow":v==="ring"?"ring":x?"planar":"digital",v==="ring"?"movil1":v),f("#brand").href="/sunmagic/changelog.html#magic",f("#brand").title="Versiones e historial de SunMagic",g&&b&&(f("#help").href="./")}globalThis.SunIdentity={mount:p,icon:t,route:h,last:u,hash:d,label:a,program:o}})();(()=>{let n={Silueta:["Una luz re\xFAne las sombras de las piezas en una figura.","M5 10L45 22 5 35M32 9V35M55 6V39"],Anamorfosis:["Alinea los fragmentos para ver la imagen desde el foco puntual.","M3 22L57 4M3 22L57 40M21 18V26M39 10V30M56 5V39"],Multisombra:["De dos a cuatro luces alternas proyectan figuras distintas con las mismas piezas.","M3 5L54 37M3 37L54 5M30 13V31M55 4V38"],Articulado:["Gira cada pieza sobre su centro y observa c\xF3mo cambia la sombra.","M8 32L29 21 51 9M24 21a5 5 0 1 0 10 0a5 5 0 1 0-10 0"],Puzle:["Recupera la figura girando los fragmentos. Soluci\xF3n restablece la orientaci\xF3n.","M5 7H25V19H35V34H5ZM38 9H55V26H42"],Solar:["Elige latitud, fecha y hora solar para proyectar sobre el plano.","M4 35Q30 -18 56 35M4 36H58M30 8L42 35"],digital:["Proyecta las horas mediante canales orientados hacia el Sol.","M8 9V34M20 9V34M32 9V34M44 9V34M6 4L54 39"],video:["Convierte el movimiento de un v\xEDdeo en fotogramas solares.","M14 5L47 22 14 39Z"],picture:["Alterna im\xE1genes de alto contraste a distintas horas.","M4 5H55V37H4ZM5 32L21 15 34 29 44 20 55 31"],poem:["Asigna un verso a cada posici\xF3n del Sol.","M7 9H50M7 18H39M7 27H55M7 36H30"],calendar:["Usa la declinaci\xF3n solar para distinguir estaciones.","M4 34Q30 -19 56 34M4 34Q30 5 56 34M4 34H56"],custom:["Dibuja o importa matrices para definir tu secuencia.","M8 6H49V37H8ZM21 6V37M35 6V37M8 21H49"],fijo:["Orificio fijo y escalas interiores para leer cada mes.","M29 4a18 18 0 1 0 .1 0M14 12L43 32"],movil1:["Gira el collar hasta la fecha de uso para leer la hora.","M30 4a18 18 0 1 0 .1 0M4 22H56"],libra:["Centra la rendija e iguala la luz de dos ventanas.","M8 6L27 11V34L8 29ZM33 11L52 6V29L33 34ZM13 15V25M18 16V26M22 17V27"],cielo:["Aros cruzados y una esfera que se\xF1ala la fecha.","M30 4a18 18 0 1 0 .1 0M12 24Q30 34 48 19M20 38L40 6"],chronos:["Escala uniforme en un semicilindro.","M8 12Q12 38 52 30M8 20Q14 46 52 38M8 12V20M52 30V38M23 38L27 31M38 11L42 4M27 31C22 22 29 12 38 11C43 20 36 30 27 31Z"],subsolaris:["Un espejo proyecta el Sol sobre una c\xFApula.","M5 27C9 3 45 -1 56 22C42 10 19 12 5 27ZM25 31H35M30 31V40M21 40H39M50 27L30 31 25 11"],polaris:["Disco ecuatorial con un mapa en cada cara.","M30 8a22 13 0 1 0 .1 0M30 2V40M8 21H52M15 12L45 30M45 12L15 30"],vetro:["Horas y estaciones sobre una pared.","M8 5H52V39H8ZM30 11L14 34M30 11L24 35M30 11L36 35M30 11L46 34"],orbis:["Un rayo refractado cruza un bloque transparente.","M23 8H37L52 34H8ZM18 2L30 8 36 34"],patio:["Tu propia sombra da la hora en el suelo.","M30 5a3 3 0 1 0 .1 0M30 12V24M30 24L25 33M30 24L35 33M24 17H36M30 22a24 9 0 1 0 .1 0"],movil2:["Dos caras de lectura para dos ubicaciones. Elige la cara que corresponde.","M30 4a18 18 0 1 0 .1 0M5 16H55M5 27H55"]},e=document.createElement("style");e.textContent=`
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
`,document.head.append(e);let t=a=>'<svg aria-hidden="true" viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+n[a][1]+'"/></svg>';SunIdentity.glyph=t,SunIdentity.about=a=>n[a]?.[0]||"",SunIdentity.help=function({title:a,art:o,lead:c,rows:l=[],more:u=[],link:d}){let h=document.getElementById("helpBox"),p=(M,w)=>{let E=document.createElement(M);return w&&(E.textContent=w),E};h||(h=p("dialog"),h.id="helpBox",h.onclick=M=>{M.target===h&&h.close()},document.body.append(h));let v=p("div"),x=p("button","\xD7"),g=p("div");if(v.className="helpBar",x.type="button",x.setAttribute("aria-label","Cerrar"),x.onclick=()=>h.close(),v.append(p("h2",a),x),g.className="helpText",o){let M=p("figure");M.innerHTML='<svg aria-hidden="true" viewBox="0 0 268 100" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+o+"</svg>",g.append(M)}for(let M of[c].flat().filter(Boolean))g.append(p("p",M));let f=M=>{let w=p("dl");for(let[E,D]of M)w.append(p("dt",E),p("dd",D));g.append(w)};l.length&&f(l);for(let M of u)g.append(p("h3",M.title),p("p",M.lead)),M.rows?.length&&f(M.rows);if(d){let M=p("a",d[0]);M.href=d[1],g.append(M)}h.setAttribute("aria-label",a),h.replaceChildren(v,g),h.showModal(),h.scrollTop=0},SunIdentity.infoButton=function(a,o){let c=document.createElement("button");return c.type="button",c.className="infoBtn",c.setAttribute("aria-label","Informaci\xF3n \xB7 "+a),c.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.5"/></svg>',c.onclick=l=>{l.preventDefault(),l.stopPropagation(),o()},c};let i="solar.open";SunIdentity.owner=function(a){if(!a||typeof a!="object")return null;if(typeof a.type=="string"&&a.type.startsWith("sundial-")){let o=a.model||"libra";return/^[a-z]+$/.test(o)?{family:"dial",mode:o,url:"/sunmagic/dial/#"+o}:null}if(a.type==="sunshadow-1"||a.state?.parts&&Array.isArray(a.solution))return{family:"shadow",mode:"shadow",url:"/sunmagic/shadow/"};if(a.type==="sunring-1")return{family:"ring",mode:"ring",url:"/sunmagic/#ring"};if(typeof a.mode=="string"&&a.values&&typeof a.values=="object"){let o=a.planar?"planar":"digital";return["digital","video","poem","picture","calendar","custom"].includes(a.mode)?{family:o,mode:a.mode,url:"/sunmagic/"+SunIdentity.hash(o,a.mode)}:null}return null},SunIdentity.project=function({panel:a,here:o,save:c,open:l,restore:u,inset:d=!1}){let h=(U,k,b)=>{let S=document.createElement(U);return k&&!document.getElementById(k)&&(S.id=k),b&&(S.textContent=b),S},p=h("summary","","Proyecto"),v=h("div"),x=h("p","projectNote"),g=h("small","","Este navegador recuerda tu \xFAltimo dise\xF1o. El archivo sirve para conservar varios o llevarlos a otro dispositivo."),f=h("button","save","Guardar archivo"),M=h("button","open","Abrir archivo"),w=h("button","","Restaurar modelo"),E=h("input","load");for(let U of[f,M,w])U.type="button";v.className="projectActions",x.setAttribute("role","status"),E.type="file",E.accept=".json,application/json",E.hidden=!0,E.setAttribute("aria-label","Archivo de proyecto");let D=h("div");D.className=d?"projectInset":"",v.append(f,M,w),D.append(v,E,x,g),a.append(p,D);let C=U=>x.textContent=U;p.append(SunIdentity.infoButton("Proyecto",()=>SunIdentity.help({title:"Proyecto",art:'<path d="M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108"/><path class="moving" stroke="#edc489" stroke-width="3" d="M148 50H196M184 38L196 50 184 62"/>',lead:"Tu dise\xF1o cabe en un archivo peque\xF1o. Gu\xE1rdalo antes de hacer pruebas y podr\xE1s volver a este punto.",rows:[["Guardar archivo","Descarga el dise\xF1o completo. Sirve para seguir otro d\xEDa o en otro ordenador."],["Abrir archivo","Recupera un dise\xF1o guardado. Si es de otro instrumento de SunMagic, te lleva a \xE9l."],["Restaurar modelo","Vuelve a las medidas de partida. Guarda antes si quieres conservar lo que tienes."]]}))),f.onclick=()=>{try{let U=o(),k=c(),b=document.createElement("a"),S=new Date,V=z=>String(z).padStart(2,"0");b.href=URL.createObjectURL(new Blob([JSON.stringify(k,null,1)],{type:"application/json"})),b.download="sun"+U.family+(U.mode===U.family?"":"-"+U.mode)+"-"+S.getFullYear()+V(S.getMonth()+1)+V(S.getDate())+".json",b.click(),setTimeout(()=>URL.revokeObjectURL(b.href),3e4),C("Proyecto guardado en "+b.download+".")}catch(U){C("No se pudo guardar el proyecto."),console.error(U)}},M.onclick=()=>E.click(),w.onclick=()=>{u(),C("Modelo restaurado.")};async function R(U){try{await l(U),C("Proyecto abierto.")}catch(k){C("No se pudo abrir. Se conserva el dise\xF1o que ten\xEDas."),console.warn(k)}}return E.onchange=async()=>{let U=E.files[0];if(U)try{if(U.size>3e7)throw Error("tama\xF1o");let k=JSON.parse(await U.text()),b=SunIdentity.owner(k),S=o();if(!b)throw Error("tipo");if(b.family===S.family&&(b.mode===S.mode||!["digital","planar"].includes(b.family)))return await R(k);try{sessionStorage.setItem(i,JSON.stringify(k))}catch{return C("Este proyecto es de Sun"+b.family[0].toUpperCase()+b.family.slice(1)+". \xC1brelo desde ese taller.")}let V=window.top,z=new URL(b.url,location.origin).pathname===V.location.pathname;V.location.href=b.url,z&&V.location.reload()}catch(k){C("El archivo no es un proyecto de SunMagic."),console.warn(k)}finally{E.value=""}},{say:C,resume(){let U;try{U=JSON.parse(sessionStorage.getItem(i))}catch{}let k=SunIdentity.owner(U),b=o();return!k||k.family!==b.family||["digital","planar"].includes(k.family)&&k.mode!==b.mode?!1:(sessionStorage.removeItem(i),a.open=!0,R(U),!0)}}},SunIdentity.chooser=function(a,o,c){let l=document.createElement("dialog");l.className="modeMenu",l.setAttribute("aria-label",a);let u=document.createElement("div"),d=document.createElement("strong"),h=document.createElement("button"),p=document.createElement("div");return u.className="menuBar",d.textContent=a,h.type="button",h.textContent="\xD7",h.setAttribute("aria-label","Cerrar"),h.onclick=()=>l.close(),u.append(d,h),p.className="menuGrid",l.append(u,p),document.body.append(l),l.onclick=v=>{v.target===l&&l.close()},l.fill=v=>{p.replaceChildren();for(let x of o()){let g=document.createElement("button"),f=document.createElement("span"),M=document.createElement("strong"),w=document.createElement("small"),E=document.createElement("i");g.type="button",g.dataset.model=x.key,E.innerHTML=t(x.key),M.textContent=x.name,w.textContent=x.text||n[x.key][0],f.append(M,w),g.append(E,f),g.setAttribute("aria-pressed",String(x.key===v)),g.onclick=()=>{l.close(),x.key!==v&&c(x.key)},p.append(g)}},l.show_=v=>{l.fill(v),l.showModal(),l.querySelector("[aria-pressed=true]")?.focus()},l},SunIdentity.face=(a,o,c)=>{a.innerHTML=t(o)+'<span></span><em aria-hidden="true">\u25BE</em>',a.children[1].textContent=c};function r(a){let o=document.createElement("button");o.type="button",o.className="modeOpen",o.setAttribute("aria-haspopup","dialog");let c=document.querySelector("#tools [aria-current]")?.textContent.trim()||"SunMagic",l=SunIdentity.chooser(c+" \xB7 Elige modalidad",()=>[...a.options].map(h=>({key:h.value,name:h.text})),h=>{a.value=h,a.dispatchEvent(new Event("change",{bubbles:!0}))});a.after(o),a.classList.add("enhanced"),a.tabIndex=-1,a.setAttribute("aria-hidden","true");function u(){let h=a.selectedOptions[0];!h||!n[h.value]||(SunIdentity.face(o,h.value,h.text),o.setAttribute("aria-label","Modo \xB7 "+h.text))}a.addEventListener("change",()=>queueMicrotask(u)),a.syncMenu=u,u(),o.onclick=h=>{h.preventDefault(),l.show_(a.value)};let d=new MutationObserver(()=>{a.isConnected||(l.remove(),d.disconnect())});d.observe(a.closest("h1")||a.parentNode,{childList:!0,subtree:!0})}function s(){for(let a of document.querySelectorAll("select#variant:not(.enhanced),select#mode:not(.enhanced)"))a.options.length&&[...a.options].every(o=>n[o.value])&&r(a)}addEventListener("DOMContentLoaded",()=>{s(),new MutationObserver(s).observe(document.body,{childList:!0,subtree:!0})})})();var nn=n=>document.getElementById(n),yd=()=>wp(n=>nn(n).value);function Ep({receptor:n,height:e,check:t},i){nn("scene").hidden=i,nn("unfold").hidden=!i,nn("surfaceInfo").hidden=!n,nn("controls").hidden=nn("flat").hidden=nn("wallFormats").hidden=!n,nn("shadow").hidden=!!n,nn("aperture").closest("label").hidden=["axial","flat","screen"].includes(n?.o.kind);let r=n?.o.kind==="screen";for(let s of["radius","tilt","rx","ry","rz"])nn(s).closest("label").hidden=r;nn("screenSize").closest("label").hidden=!r,nn("wallInfo").textContent="Eje central a "+e.toFixed(1)+" mm de la mesa."+(n?" La elevaci\xF3n extra se suma a la holgura autom\xE1tica.":" Elige la geometr\xEDa del receptor."),n&&(nn("mounts").options[0].text=Ga(n.o.kind)?document.body.dataset.family==="planar"?"Unida a las l\xE1minas":"Unida al gnomon":"Dos pies atornillados",nn("unfold").style.width=Math.min(100,100*n.width/n.height)+"%",nn("surfaceInfo").textContent=[i?"Mapa de superficie \xB7 "+n.width.toFixed(1)+" \xD7 "+n.height.toFixed(1)+" mm nominales":"",t?t.hits+" de "+t.open+" rayos centrales interceptados \xB7 "+t.blocked+" bloqueados por la pared":"Vista r\xE1pida",n.o.finish==="Transl\xFAcido"?"Translucidez visual. C\xE1lculo opaco.":"",n.warning||""].filter(Boolean).join(" \xB7 "))}function Ap({refresh:n,save:e,viewer:t,get:i,stop:r}){nn("wallFormats").onclick=s=>{if(s.target.tagName!=="BUTTON")return;let a=t.receiver;if(!a)return;let o=s.target.textContent.toLowerCase(),c=a.width,l=a.height,u=a.o.engrave==="Ninguno"?"":Array.from({length:21},(h,p)=>'<path d="M0 '+p*l/20+"h"+(p%5?7:15)*c/512+'"/>').join(""),d='<svg xmlns="http://www.w3.org/2000/svg" width="'+c+'mm" height="'+l+'mm" viewBox="0 0 '+c+" "+l+'"><g fill="none" stroke="black" stroke-width=".08"><rect id="contorno" width="'+c+'" height="'+l+'"/>'+u+"</g>"+(a.o.engrave==="Escala y nombre"?'<text x="'+20*c/512+'" y="'+18*l/512+'" font-size="'+14*l/512+'">SunMagic</text>':"")+"</svg>";e(o,o==="svg"?d:o==="step"?jr(a.mesh):Mi(a.mesh),"receptor")},nn("searchWall").onclick=async()=>{let{m:s,times:a,position:o,token:c}=i();if(!s)return;r();let l,u=nn("searchResult");nn("searchWall").disabled=!0;try{let d=a.filter((h,p)=>p%Math.ceil(a.length/7)===0);for(let h of["coax","cylinder","sphere","spiral","flat"])for(let p of[1.6,2.1,2.7].map(v=>Math.ceil(v*s.radius))){let v={...yd(),kind:h,r:p,arc:h==="cylinder"?155:135,x:0,y:0,z:0,tilt:0};if(p<10||p>180)continue;let x=_l(v,s,o(a[0])),g=0,f=0,M=0;for(let w of d){let E=ra(x,s,o(w));f+=E.hits,M+=E.open,g+=(E.hits*(1-.35*E.stretch)-E.blocked)/(E.open||1)}if(g=g/d.length-8e-4*(2*p+Math.max(0,-x.minY)),x.dispose(),M&&f&&(!l||l.score<g)&&(l={o:v,score:g,hits:f,total:M}),u.textContent="Comparando "+h+" \xB7 "+p+" mm\u2026",await new Promise(w=>setTimeout(w,0)),c!==i().token){u.textContent="B\xFAsqueda cancelada al cambiar el dise\xF1o.";return}}if(!l){u.textContent="Sin luz captada. Revisa estaci\xF3n y orientaci\xF3n.";return}nn("receiver").value=l.o.kind,nn("radius").value=l.o.r,nn("aperture").value=l.o.arc;for(let h of["rx","ry","rz","tilt"])nn(h).value=0;n(),u.textContent=l.hits+"/"+l.total+" rayos sobre "+d.length+" estados muestreados. Se penalizan la oblicuidad, la obstrucci\xF3n y el tama\xF1o. Verifica el montaje."}finally{nn("searchWall").disabled=!1}}}async function tb(n={}){var e,t=n,i=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){let{createRequire:y}=await import("node:module");var a=y(document.currentScript.src)}var o=!1;t.setup=function(){if(o)return;o=!0,t.initTBB();function y(B,Y,pe=(Pe=>Pe)){if(Y)for(let Pe of Y)B.push_back(pe(Pe));return B}function _(B=0){return typeof B!="object"&&(B={segments:B}),{...t._DefaultCircularQuality(),...B}}t.segmentsFor=function(B,Y){return t._SegmentsFor(_(Y),B)},t.forDivisions=function(B,Y){return t._ForDivisions(B,Y)};function P(B,Y=(pe=>pe)){let pe=[],Pe=B.size();for(let ke=0;ke<Pe;ke++)pe.push(Y(B.get(ke)));return pe}function N(B,Y,pe){let Pe={failed:!1,failure:void 0},ke=Vd(B(Pe),Y),rt;try{rt=pe(ke)}finally{Hd(ke)}if(Pe.failed)throw rt.delete(),Pe.failure;return rt}function W(B){return B._IsEmpty()?B.status():"NoError"}function ne(B){let Y=W(B);if(Y!=="NoError")throw new t.ManifoldError(Y)}function se(B){for(let Y of B){let pe=W(Y);if(pe!=="NoError"){for(let Pe of B)Pe.delete();throw new t.ManifoldError(pe)}}return B}function ie(B){return se([B])[0]}function me(B){return typeof B?.[0]=="number"||typeof B?.x=="number"}function Ee(B){let Y=Array.isArray(B)?B:[...B];if(Y.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};me(Y[0])&&(Y=[Y]);let pe=Y.length,Pe=0,ke=Y!==B;for(let on=0;on<pe;on++){let ti=Y[on];Array.isArray(ti)||(ke||(Y=Y.slice(),ke=!0),ti=[...ti],Y[on]=ti),Pe+=ti.length}let rt=new Float64Array(Pe*2),Vt=new Uint32Array(pe+1),bt=0,Zt=0;for(let on=0;on<pe;on++){let ti=Y[on],en=ti.length;for(let da=0;da<en;da++){let ha=ti[da];Array.isArray(ha)?(rt[bt++]=ha[0],rt[bt++]=ha[1]):(rt[bt++]=ha.x,rt[bt++]=ha.y)}Zt+=en,Vt[on+1]=Zt}return{points:rt,offsets:Vt}}function Re(B){return B[0]instanceof Array?{x:B[0][0],y:B[0][1]}:typeof B[0]=="number"?{x:B[0],y:B[1]??0}:B[0]}function Le(B){return B[0]instanceof Array?{x:B[0][0],y:B[0][1],z:B[0][2]}:typeof B[0]=="number"?{x:B[0],y:B[1]??0,z:B[2]??0}:B[0]}function je(B){if(B==="Square")return 0;if(B==="Round")return 1;if(B==="Miter")return 2;if(B==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function Ke(B,Y){if(B.length!==Y)throw new TypeError(`Expected matrix with ${Y} elements`)}let nt=t.CrossSection;function lt(B,Y){if(B instanceof nt)return Y(B);let pe=new t.CrossSection(B);try{return Y(pe)}finally{pe.delete()}}t.CrossSection.prototype.translate=function(...B){return this._Translate(Re(B))},t.CrossSection.prototype.scale=function(B){return typeof B=="number"?this._Scale({x:B,y:B}):this._Scale(Re([B]))},t.CrossSection.prototype.transform=function(B){return Ke(B,9),this._Transform(B)},t.CrossSection.prototype.mirror=function(B){return this._Mirror(Re([B]))},t.CrossSection.prototype.warp=function(B){return N(Y=>function(pe){if(!Y.failed)try{let Pe=Ge(pe,"double"),ke=Ge(pe+8,"double"),rt=[Pe,ke];B(rt),T(pe,rt[0],"double"),T(pe+8,rt[1],"double")}catch(Pe){Y.failed=!0,Y.failure=Pe}},"vi",Y=>this._Warp(Y))},t.CrossSection.prototype.warpBatch=function(B){return N(Y=>function(pe,Pe){if(!Y.failed)try{let ke=t.HEAPF64??L;if(!ke)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let rt=new Float64Array(ke.buffer,pe,Pe*2).slice();B(rt,Pe);let Vt=t.HEAPF64??L;new Float64Array(Vt.buffer,pe,Pe*2).set(rt)}catch(ke){Y.failed=!0,Y.failure=ke}},"vii",Y=>this._WarpBatch(Y))},t.CrossSection.prototype.decompose=function(){let B=this._Decompose(),Y=P(B);return B.delete(),Y},t.CrossSection.prototype.bounds=function(){let B=this._Bounds();return{min:["x","y"].map(Y=>B.min[Y]),max:["x","y"].map(Y=>B.max[Y])}},t.CrossSection.prototype.windingNumber=function(B){let Y=new t.Vector_vec2;for(let ke of B)Y.push_back(Re([ke]));let pe=this._WindingNumber(Y);Y.delete();let Pe=P(pe);return pe.delete(),Pe},t.CrossSection.prototype.offset=function(B,Y="Round",pe=2,Pe=0){return this._Offset(B,je(Y),pe,_(Pe))},t.CrossSection.prototype.simplify=function(B=0){return this._Simplify(B)},t.CrossSection.prototype.extrude=function(B,Y=0,pe=0,Pe=[1,1],ke=!1){typeof Pe=="number"&&(Pe=[Pe,Pe]),Pe=Re([Pe]);let rt=this._ToPolygons(),Vt=t._Extrude(rt,B,Y,pe,Pe);rt.delete();let bt=ie(Vt);if(!ke)return bt;let Zt=bt._Translate({x:0,y:0,z:-B/2});return bt.delete(),Zt},t.CrossSection.prototype.revolve=function(B=0,Y=360){let pe=this._ToPolygons(),Pe=t._Revolve(pe,_(B),Y);return pe.delete(),ie(Pe)},t.CrossSection.prototype.add=function(B){return lt(B,Y=>this._add(Y))},t.CrossSection.prototype.subtract=function(B){return lt(B,Y=>this._subtract(Y))},t.CrossSection.prototype.intersect=function(B){return lt(B,Y=>this._intersect(Y))},t.CrossSection.prototype.toPolygons=function(){let{points:B,offsets:Y}=this._ToPolygonsPacked(),pe=Y.length-1,Pe=new Array(pe);for(let ke=0;ke<pe;ke++){let rt=Y[ke],Vt=Y[ke+1],bt=new Array(Vt-rt);for(let Zt=rt,on=0;Zt<Vt;Zt++,on++)bt[on]=[B[Zt*2],B[Zt*2+1]];Pe[ke]=bt}return Pe},t.Manifold.prototype.warp=function(B){let Y=N(pe=>function(Pe){if(!pe.failed)try{let ke=Ge(Pe,"double"),rt=Ge(Pe+8,"double"),Vt=Ge(Pe+16,"double"),bt=[ke,rt,Vt];B(bt),T(Pe,bt[0],"double"),T(Pe+8,bt[1],"double"),T(Pe+16,bt[2],"double")}catch(ke){pe.failed=!0,pe.failure=ke}},"vi",pe=>this._Warp(pe));return ie(Y)},t.Manifold.prototype.warpBatch=function(B){let Y=N(pe=>function(Pe,ke){if(!pe.failed)try{let rt=t.HEAPF64??L;if(!rt)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let Vt=new Float64Array(rt.buffer,Pe,ke*3).slice();B(Vt,ke);let bt=t.HEAPF64??L;new Float64Array(bt.buffer,Pe,ke*3).set(Vt)}catch(rt){pe.failed=!0,pe.failure=rt}},"vii",pe=>this._WarpBatch(pe));return ie(Y)};for(let B of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){let Y=t.Manifold.prototype["_"+B[0].toUpperCase()+B.slice(1)];t.Manifold.prototype[B]=function(...pe){return ie(Y.apply(this,pe))}}t.Manifold.prototype.asOriginal=function(B=-1){return ie(this._AsOriginal(B))};for(let B of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){let Y=t.Manifold.prototype["_"+B[0].toUpperCase()+B.slice(1)];t.Manifold.prototype[B]=function(...pe){return ne(this),Y.apply(this,pe)}}t.Manifold.prototype.getPrecision=function(){let B=this._GetPrecision();return ne(this),B},t.Manifold.prototype.minGap=function(B,Y){return ne(this),ne(B),this._MinGap(B,Y)},t.Manifold.prototype.calculateNormals=function(B=52.5){return ie(this._CalculateNormals(B))},t.Manifold.prototype.smoothByNormals=function(){return ie(this._SmoothByNormals())},t.Manifold.prototype.setProperties=function(B,Y){let pe=this._NumProp(),Pe=N(ke=>function(rt,Vt,bt){if(!ke.failed)try{let Zt=[];for(let en=0;en<B;++en)Zt[en]=Ge(rt+8*en,"double");let on=[];for(let en=0;en<3;++en)on[en]=Ge(Vt+8*en,"double");let ti=[];for(let en=0;en<pe;++en)ti[en]=Ge(bt+8*en,"double");Y(Zt,on,ti);for(let en=0;en<B;++en)T(rt+8*en,Zt[en],"double")}catch(Zt){ke.failed=!0,ke.failure=Zt}},"viii",ke=>this._SetProperties(B,ke));return ie(Pe)},t.Manifold.prototype.translate=function(...B){return this._Translate(Le(B))},t.Manifold.prototype.rotate=function(B,Y,pe){return Array.isArray(B)?this._Rotate(...B):this._Rotate(B,Y??0,pe??0)},t.Manifold.prototype.scale=function(B){return typeof B=="number"?this._Scale({x:B,y:B,z:B}):this._Scale(Le([B]))},t.Manifold.prototype.transform=function(B){return Ke(B,16),this._Transform(B)},t.Manifold.prototype.mirror=function(B){return this._Mirror(Le([B]))},t.Manifold.prototype.trimByPlane=function(B,Y=0){return this._TrimByPlane(Le([B]),Y)},t.Manifold.prototype.slice=function(B=0){ne(this);let Y=this._Slice(B),pe=new nt(Y);return Y.delete(),pe},t.Manifold.prototype.project=function(){ne(this);let B=this._Project(),Y=new nt(B);return B.delete(),Y},t.Manifold.prototype.windingNumber=function(B){ne(this);let Y=new t.Vector_vec3;for(let ke of B)Y.push_back(Le([ke]));let pe=this._WindingNumber(Y);Y.delete();let Pe=P(pe);return pe.delete(),Pe},t.Manifold.prototype.rayCast=function(B,Y){ne(this);let pe=this._RayCast(Le([B]),Le([Y])),Pe=P(pe,ke=>({originalID:ke.originalID,faceID:ke.faceID,distance:ke.distance,position:["x","y","z"].map(rt=>ke.position[rt]),normal:["x","y","z"].map(rt=>ke.normal[rt]),crossing:ke.crossing}));return pe.delete(),Pe},t.Manifold.prototype.split=function(B){let Y=this._Split(B),pe=P(Y);return Y.delete(),se(pe)},t.Manifold.prototype.splitByPlane=function(B,Y=0){let pe=this._SplitByPlane(Le([B]),Y),Pe=P(pe);return pe.delete(),se(Pe)},t.Manifold.prototype.decompose=function(){let B=this._Decompose(),Y=P(B);return B.delete(),se(Y)},t.Manifold.prototype.boundingBox=function(){ne(this);let B=this._boundingBox();return{min:["x","y","z"].map(Y=>B.min[Y]),max:["x","y","z"].map(Y=>B.max[Y])}},t.Manifold.prototype.simplify=function(B=0){return ie(this._Simplify(B))};class mt{constructor(Y,{numProp:pe=3,triVerts:Pe=new Uint32Array,vertProperties:ke=new Y,mergeFromVert:rt=new Uint32Array,mergeToVert:Vt=new Uint32Array,runIndex:bt=new Uint32Array,runOriginalID:Zt=new Uint32Array,faceID:on=new Uint32Array,halfedgeTangent:ti=new Y,runTransform:en=new Y,runFlags:da=new Uint8Array}={}){this.numProp=pe,this.triVerts=Pe,this.vertProperties=ke,this.mergeFromVert=rt,this.mergeToVert=Vt,this.runIndex=bt,this.runOriginalID=Zt,this.faceID=on,this.halfedgeTangent=ti,this.runTransform=en,this.runFlags=da}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(Y){return this.triVerts.subarray(3*Y,3*(Y+1))}position(Y){return this.vertProperties.subarray(this.numProp*Y,this.numProp*Y+3)}extras(Y){return this.vertProperties.subarray(this.numProp*Y+3,this.numProp*(Y+1))}tangent(Y){return this.halfedgeTangent.subarray(4*Y,4*(Y+1))}transform(Y){let pe=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(Y>=0&&12*(Y+1)<=(this.runTransform?.length??0)))return pe;for(let Pe of[0,1,2,3])for(let ke of[0,1,2])pe[4*Pe+ke]=this.runTransform[12*Y+3*Pe+ke];return pe}backside(Y){return this.runFlags!=null&&Y<this.runFlags.length&&(this.runFlags[Y]&1)!==0}hasNormals(Y){return this.runFlags!=null&&Y<this.runFlags.length&&(this.runFlags[Y]&2)!==0}}class _t extends mt{constructor(Y){super(Float32Array,Y)}merge(Y=0){return new _t(t._Merge(this,Y))}}class Gt extends mt{constructor(Y){super(Float64Array,Y)}merge(Y=0){return new Gt(t._Merge64(this,Y))}}let Wt=Symbol.for("manifold-3d.Mesh64");Gt.prototype[Wt]=!0,t.Mesh=_t,t.Mesh64=Gt,t.Manifold.prototype.getMesh=function(){return ne(this),new _t(this._GetMeshJS())},t.Manifold.prototype.getMesh64=function(){return ne(this),new Gt(this._GetMesh64JS())},t.ManifoldError=function(Y,...pe){let Pe=t._ErrorMessage(t.status[Y]?.value??-1),ke=Error.apply(this,[Pe,...pe]);ke.name=this.name="ManifoldError",this.message=ke.message,this.stack=ke.stack,this.code=Y},t.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:t.ManifoldError,writable:!0,configurable:!0}}),t.CrossSection=function(B){let{points:Y,offsets:pe}=Ee(B);return t._OfPolygonsPacked(Y,pe)},t.CrossSection.evenOdd=function(B){let{points:Y,offsets:pe}=Ee(B);return t._EvenOdd(Y,pe)},t.CrossSection.nonZero=function(B){let{points:Y,offsets:pe}=Ee(B);return t._NonZero(Y,pe)},t.CrossSection.square=function(...B){let Y;B.length==0?Y={x:1,y:1}:typeof B[0]=="number"?Y={x:B[0],y:B[0]}:Y=Re(B);let pe=B[1]||!1;return t._Square(Y,pe)},t.CrossSection.circle=function(B,Y=0){return t._Circle(B,_(Y))};function Sn(B){return function(...Y){Y.length==1&&(Y=Y[0]);let pe=new t.Vector_crossSection;for(let ke of Y)lt(ke,rt=>pe.push_back(rt));let Pe=t["_crossSection"+B](pe);return pe.delete(),Pe}}t.CrossSection.union=Sn("UnionN"),t.CrossSection.difference=Sn("DifferenceN"),t.CrossSection.intersection=Sn("IntersectionN");function _n(B,Y){y(B,Y,pe=>pe instanceof Array?{x:pe[0],y:pe[1]}:pe)}t.CrossSection.hull=function(...B){B.length==1&&(B=B[0]);let Y=new t.Vector_vec2;for(let Pe of B)if(Pe instanceof nt)t._crossSectionCollectVertices(Y,Pe);else if(me(Pe))_n(Y,[Pe]);else{let ke=me(Pe[0])?[Pe]:Pe;for(let rt of ke)_n(Y,rt)}let pe=t._crossSectionHullPoints(Y);return Y.delete(),pe},t.CrossSection.prototype=Object.create(nt.prototype),Object.defineProperty(t.CrossSection,Symbol.hasInstance,{get:()=>B=>B instanceof nt});let Pn=t.Manifold;t.Manifold=function(B){return ie(B?.[Wt]?t._FromMesh64(B):t._FromMesh(B))},t.Manifold.tetrahedron=function(){return ie(t._Tetrahedron())},t.Manifold.cube=function(...B){let Y;B.length==0?Y={x:1,y:1,z:1}:typeof B[0]=="number"?Y={x:B[0],y:B[0],z:B[0]}:Y=Le(B);let pe=B[1]||!1;return ie(t._Cube(Y,pe))},t.Manifold.cylinder=function(B,Y,pe=-1,Pe=0,ke=!1){return ie(t._Cylinder(B,Y,pe,_(Pe),ke))},t.Manifold.sphere=function(B,Y=0){return ie(t._Sphere(B,_(Y)))},t.Manifold.extrude=function(B,Y,pe=0,Pe=0,ke=[1,1],rt=!1){return lt(B,Vt=>Vt.extrude(Y,pe,Pe,ke,rt))},t.Manifold.revolve=function(B,Y=0,pe=360){return lt(B,Pe=>Pe.revolve(Y,pe))},t.Manifold.reserveIDs=function(B){return t._ReserveIDs(B)};function In(B){return function(...Y){Y.length==1&&(Y=Y[0]);let pe=new t.Vector_manifold;for(let ke of Y)pe.push_back(ke);let Pe=t["_manifold"+B+"N"](pe);return pe.delete(),Pe}}t.Manifold.union=In("Union"),t.Manifold.difference=In("Difference"),t.Manifold.intersection=In("Intersection");function Yn(B,Y,pe){return N(Pe=>function(ke){if(Pe.failed)return Y-1;try{let rt=Ge(ke,"double"),Vt=Ge(ke+8,"double"),bt=Ge(ke+16,"double");return B([rt,Vt,bt])}catch(rt){return Pe.failed=!0,Pe.failure=rt,Y-1}},"di",pe)}t.Manifold.levelSet=function(B,Y,pe,Pe=0,ke=-1){let rt={min:{x:Y.min[0],y:Y.min[1],z:Y.min[2]},max:{x:Y.max[0],y:Y.max[1],z:Y.max[2]}};return ie(Yn(B,Pe,Vt=>t._LevelSet(Vt,rt,pe,Pe,ke)))},t.ExecutionContext.prototype.fromMesh=function(B){return ie(B?.[Wt]?this._FromMesh64(B):this._FromMesh(B))},t.ExecutionContext.prototype.levelSet=function(B,Y,pe,Pe=0,ke=-1){let rt={min:{x:Y.min[0],y:Y.min[1],z:Y.min[2]},max:{x:Y.max[0],y:Y.max[1],z:Y.max[2]}};return ie(Yn(B,Pe,Vt=>this._LevelSet(Vt,rt,pe,Pe,ke)))};function ei(B,Y){y(B,Y,pe=>pe instanceof Array?{x:pe[0],y:pe[1],z:pe[2]}:pe)}t.Manifold.hull=function(...B){B.length==1&&(B=B[0]);let Y=[],pe=new t.Vector_vec3;for(let bt of B)bt instanceof Pn?Y.push(bt):me(bt)?ei(pe,[bt]):ei(pe,bt);if(pe.size()==0){let bt=new t.Vector_manifold;y(bt,Y),pe.delete();let Zt=t._manifoldHull(bt);return bt.delete(),ie(Zt)}let Pe=1/0;for(let bt of Y){let Zt=W(bt);if(Zt!=="NoError")throw pe.delete(),new t.ManifoldError(Zt);t._manifoldCollectVertices(pe,bt),bt._IsEmpty()||(Pe=Math.min(Pe,bt._GetPrecision()))}let ke=t._manifoldHullPoints(pe);if(pe.delete(),!isFinite(Pe)||Pe==ke._GetPrecision())return ie(ke);let rt=ke._WithPrecision(Pe);ke.delete();let Vt=rt._Hull();return rt.delete(),ie(Vt)},t.Manifold.prototype=Object.create(Pn.prototype),Object.defineProperty(t.Manifold,Symbol.hasInstance,{get:()=>B=>B instanceof Pn}),t.triangulate=function(B,Y=-1,pe=!0){let{points:Pe,offsets:ke}=Ee(B),rt=t._Triangulate(Pe,ke,Y,pe),Vt=rt.length/3,bt=new Array(Vt);for(let Zt=0,on=0;Zt<Vt;Zt++,on+=3)bt[Zt]=[rt[on],rt[on+1],rt[on+2]];return bt},t.version=function(){let B=t._Version();return[B[0],B[1],B[2]]}};var c=[],l="./this.program",u=(y,_)=>{throw _},d=document.currentScript.src,h="";function p(y){return t.locateFile?t.locateFile(y,h):h+y}var v,x;if(s){var g=a("node:fs");d.startsWith("file:")&&(h=a("node:path").dirname(a("node:url").fileURLToPath(d))+"/"),x=y=>{y=D(y)?new URL(y):y;var _=g.readFileSync(y);return _},v=async(y,_=!0)=>{y=D(y)?new URL(y):y;var P=g.readFileSync(y,_?void 0:"utf8");return P},process.argv.length>1&&(l=process.argv[1].replace(/\\/g,"/")),c=process.argv.slice(2),u=(y,_)=>{throw process.exitCode=y,_}}else if(i||r){try{h=new URL(".",d).href}catch{}r&&(x=y=>{var _=new XMLHttpRequest;return _.open("GET",y,!1),_.responseType="arraybuffer",_.send(null),new Uint8Array(_.response)}),v=async y=>{if(D(y))return new Promise((P,N)=>{var W=new XMLHttpRequest;W.open("GET",y,!0),W.responseType="arraybuffer",W.onload=()=>{if(W.status==200||W.status==0&&W.response){P(W.response);return}N(W.status)},W.onerror=N,W.send(null)});var _=await fetch(y,{credentials:"same-origin"});if(_.ok)return _.arrayBuffer();throw new Error(_.status+" : "+_.url)}}var f=console.log.bind(console),M=console.error.bind(console),w,E=!1,D=y=>y.startsWith("file://"),C,R,U,k,b,S,V,z,H,L,F,j,Z=!1;function xe(){var y=Ka.buffer;U=new Int8Array(y),b=new Int16Array(y),k=new Uint8Array(y),S=new Uint16Array(y),V=new Int32Array(y),z=new Uint32Array(y),H=new Float32Array(y),L=new Float64Array(y),F=new BigInt64Array(y),j=new BigUint64Array(y)}function de(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)be(t.preRun.shift());G(ht)}function ve(){Z=!0,Hr.K()}function K(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)pt(t.postRun.shift());G(Mt)}function J(y){t.onAbort?.(y),y="Aborted("+y+")",M(y),E=!0,y+=". Build with -sASSERTIONS for more info.";var _=new WebAssembly.RuntimeError(y);throw R?.(_),_}var q;function $(){return t.locateFile?p("manifold.wasm"):new URL("manifold.wasm",document.currentScript.src).href}function ae(y){if(y==q&&w)return new Uint8Array(w);if(x)return x(y);throw"both async and sync fetching of the wasm failed"}async function fe(y){if(!w)try{var _=await v(y);return new Uint8Array(_)}catch{}return ae(y)}async function we(y,_){try{var P=await fe(y),N=await WebAssembly.instantiate(P,_);return N}catch(W){M(`failed to asynchronously prepare wasm: ${W}`),J(W)}}async function Ae(y,_,P){if(!y&&!D(_)&&!s)try{var N=fetch(_,{credentials:"same-origin"}),W=await WebAssembly.instantiateStreaming(N,P);return W}catch(ne){M(`wasm streaming compile failed: ${ne}`),M("falling back to ArrayBuffer instantiation")}return we(_,P)}function Ce(){var y={a:Wm};return y}async function Ye(){function y(ne,se){return Hr=ne.exports,Hr=qm(Hr),Gm(Hr),xe(),Hr}function _(ne){return y(ne.instance)}var P=Ce();if(t.instantiateWasm)return new Promise((ne,se)=>{t.instantiateWasm(P,(ie,me)=>{ne(y(ie,me))})});q??(q=$());var N=await Ae(w,q,P),W=_(N);return W}class $e{constructor(_){qd(this,"name","ExitStatus");this.message=`Program terminated with exit(${_})`,this.status=_}}var G=y=>{for(;y.length>0;)y.shift()(t)},Mt=[],pt=y=>Mt.push(y),ht=[],be=y=>ht.push(y);function Ge(y,_="i8"){switch(_.endsWith("*")&&(_="*"),_){case"i1":return U[y>>>0];case"i8":return U[y>>>0];case"i16":return b[y>>>1>>>0];case"i32":return V[y>>>2>>>0];case"i64":return F[y>>>3>>>0];case"float":return H[y>>>2>>>0];case"double":return L[y>>>3>>>0];case"*":return z[y>>>2>>>0];default:J(`invalid type for getValue: ${_}`)}}var Ie=!0;function T(y,_,P="i8"){switch(P.endsWith("*")&&(P="*"),P){case"i1":U[y>>>0]=_;break;case"i8":U[y>>>0]=_;break;case"i16":b[y>>>1>>>0]=_;break;case"i32":V[y>>>2>>>0]=_;break;case"i64":F[y>>>3>>>0]=BigInt(_);break;case"float":H[y>>>2>>>0]=_;break;case"double":L[y>>>3>>>0]=_;break;case"*":z[y>>>2>>>0]=_;break;default:J(`invalid type for setValue: ${P}`)}}class A{constructor(_){this.excPtr=_,this.ptr=_-24}set_type(_){z[this.ptr+4>>>2>>>0]=_}get_type(){return z[this.ptr+4>>>2>>>0]}set_destructor(_){z[this.ptr+8>>>2>>>0]=_}get_destructor(){return z[this.ptr+8>>>2>>>0]}set_caught(_){_=_?1:0,U[this.ptr+12>>>0]=_}get_caught(){return U[this.ptr+12>>>0]!=0}set_rethrown(_){_=_?1:0,U[this.ptr+13>>>0]=_}get_rethrown(){return U[this.ptr+13>>>0]!=0}init(_,P){this.set_adjusted_ptr(0),this.set_type(_),this.set_destructor(P)}set_adjusted_ptr(_){z[this.ptr+16>>>2>>>0]=_}get_adjusted_ptr(){return z[this.ptr+16>>>2>>>0]}}var Q=0,le=0;function ye(y,_,P){y>>>=0,_>>>=0,P>>>=0;var N=new A(y);throw N.init(_,P),Q=y,le++,Q}var ge=()=>J(""),De={},Fe=y=>{for(;y.length;){var _=y.pop(),P=y.pop();P(_)}};function Oe(y){return this.fromWireType(z[y>>>2>>>0])}var st={},Se={},He={},ot=class extends Error{constructor(_){super(_),this.name="InternalError"}},Je=y=>{throw new ot(y)},Ue=(y,_,P)=>{y.forEach(ie=>He[ie]=_);function N(ie){var me=P(ie);me.length!==y.length&&Je("Mismatched type converter count");for(var Ee=0;Ee<y.length;++Ee)ce(y[Ee],me[Ee])}var W=new Array(_.length),ne=[],se=0;for(let[ie,me]of _.entries())Se.hasOwnProperty(me)?W[ie]=Se[me]:(ne.push(me),st.hasOwnProperty(me)||(st[me]=[]),st[me].push(()=>{W[ie]=Se[me],++se,se===ne.length&&N(W)}));ne.length===0&&N(W)},ft=function(y){y>>>=0;var _=De[y];delete De[y];var P=_.rawConstructor,N=_.rawDestructor,W=_.fields,ne=W.map(se=>se.getterReturnType).concat(W.map(se=>se.setterArgumentType));Ue([y],ne,se=>{var ie={};for(var[me,Ee]of W.entries()){let Re=se[me],Le=Ee.getter,je=Ee.getterContext,Ke=se[me+W.length],nt=Ee.setter,lt=Ee.setterContext;ie[Ee.fieldName]={read:mt=>Re.fromWireType(Le(je,mt)),write:(mt,_t)=>{var Gt=[];nt(lt,mt,Ke.toWireType(Gt,_t)),Fe(Gt)},optional:Re.optional}}return[{name:_.name,fromWireType:Re=>{var Le={};for(var je in ie)Le[je]=ie[je].read(Re);return N(Re),Le},toWireType:(Re,Le)=>{for(var je in ie)if(!(je in Le)&&!ie[je].optional)throw new TypeError(`Missing field: "${je}"`);var Ke=P();for(je in ie)ie[je].write(Ke,Le[je]);return Re!==null&&Re.push(N,Ke),Ke},readValueFromPointer:Oe,destructorFunction:N}]})},We=y=>{y>>>=0;for(var _="";;){var P=k[y++>>>0];if(!P)return _;_+=String.fromCharCode(P)}},At=class extends Error{constructor(_){super(_),this.name="BindingError"}},X=y=>{throw new At(y)};function Xe(y,_,P={}){var N=_.name;if(y||X(`type "${N}" must have a positive integer typeid pointer`),Se.hasOwnProperty(y)){if(P.ignoreDuplicateRegistrations)return;X(`Cannot register type '${N}' twice`)}if(Se[y]=_,delete He[y],st.hasOwnProperty(y)){var W=st[y];delete st[y],W.forEach(ne=>ne())}}function ce(y,_,P={}){return Xe(y,_,P)}var _e=(y,_,P)=>{switch(_){case 1:return P?N=>U[N>>>0]:N=>k[N>>>0];case 2:return P?N=>b[N>>>1>>>0]:N=>S[N>>>1>>>0];case 4:return P?N=>V[N>>>2>>>0]:N=>z[N>>>2>>>0];case 8:return P?N=>F[N>>>3>>>0]:N=>j[N>>>3>>>0];default:throw new TypeError(`invalid integer width (${_}): ${y}`)}},he=function(y,_,P,N,W){y>>>=0,_>>>=0,P>>>=0,_=We(_);let ne=N===0n,se=ie=>ie;if(ne){let ie=P*8;se=me=>BigInt.asUintN(ie,me),W=se(W)}ce(y,{name:_,fromWireType:se,toWireType:(ie,me)=>(typeof me=="number"&&(me=BigInt(me)),me),readValueFromPointer:_e(_,P,!ne),destructorFunction:null})};function Me(y,_,P,N){y>>>=0,_>>>=0,_=We(_),ce(y,{name:_,fromWireType:function(W){return!!W},toWireType:function(W,ne){return ne?P:N},readValueFromPointer:function(W){return this.fromWireType(k[W>>>0])},destructorFunction:null})}var ze=y=>({count:y.count,deleteScheduled:y.deleteScheduled,preservePointerOnDelete:y.preservePointerOnDelete,ptr:y.ptr,ptrType:y.ptrType,smartPtr:y.smartPtr,smartPtrType:y.smartPtrType}),ct=y=>{function _(P){return P.$$.ptrType.registeredClass.name}X(_(y)+" instance already deleted")},xt=!1,et=y=>{},Dt=y=>{y.smartPtr?y.smartPtrType.rawDestructor(y.smartPtr):y.ptrType.registeredClass.rawDestructor(y.ptr)},zt=y=>{y.count.value-=1;var _=y.count.value===0;_&&Dt(y)},ln=y=>globalThis.FinalizationRegistry?(xt=new FinalizationRegistry(_=>{zt(_.$$)}),ln=_=>{var P=_.$$,N=!!P.smartPtr;if(N){var W={$$:P};xt.register(_,W,_)}return _},et=_=>xt.unregister(_),ln(y)):(ln=_=>_,y),ci=[],Cn=()=>{for(;ci.length;){var y=ci.pop();y.$$.deleteScheduled=!1,y.delete()}},yi,_i=()=>{let y=bi.prototype;Object.assign(y,{isAliasOf(P){if(!(this instanceof bi)||!(P instanceof bi))return!1;var N=this.$$.ptrType.registeredClass,W=this.$$.ptr;P.$$=P.$$;for(var ne=P.$$.ptrType.registeredClass,se=P.$$.ptr;N.baseClass;)W=N.upcast(W),N=N.baseClass;for(;ne.baseClass;)se=ne.upcast(se),ne=ne.baseClass;return N===ne&&W===se},clone(){if(this.$$.ptr||ct(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var P=ln(Object.create(Object.getPrototypeOf(this),{$$:{value:ze(this.$$)}}));return P.$$.count.value+=1,P.$$.deleteScheduled=!1,P},delete(){this.$$.ptr||ct(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&X("Object already scheduled for deletion"),et(this),zt(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||ct(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&X("Object already scheduled for deletion"),ci.push(this),ci.length===1&&yi&&yi(Cn),this.$$.deleteScheduled=!0,this}});let _=Symbol.dispose;_&&(y[_]=y.delete)};function bi(){}var xn=(y,_)=>Object.defineProperty(_,"name",{value:y}),dr={},Di=(y,_,P)=>{if(y[_].overloadTable===void 0){var N=y[_];y[_]=function(...W){return y[_].overloadTable.hasOwnProperty(W.length)||X(`Function '${P}' called with an invalid number of arguments (${W.length}) - expects one of (${y[_].overloadTable})!`),y[_].overloadTable[W.length].apply(this,W)},y[_].overloadTable=[],y[_].overloadTable[N.argCount]=N}},hr=(y,_,P)=>{t.hasOwnProperty(y)?((P===void 0||t[y].overloadTable!==void 0&&t[y].overloadTable[P]!==void 0)&&X(`Cannot register public name '${y}' twice`),Di(t,y,y),t[y].overloadTable.hasOwnProperty(P)&&X(`Cannot register multiple overloads of a function with the same number of arguments (${P})!`),t[y].overloadTable[P]=_):(t[y]=_,t[y].argCount=P)},Za=48,Ul=57,Nl=y=>{y=y.replace(/[^a-zA-Z0-9_]/g,"$");var _=y.charCodeAt(0);return _>=Za&&_<=Ul?`_${y}`:y};function Fl(y,_,P,N,W,ne,se,ie){this.name=y,this.constructor=_,this.instancePrototype=P,this.rawDestructor=N,this.baseClass=W,this.getActualType=ne,this.upcast=se,this.downcast=ie,this.pureVirtualFunctions=[]}var I=(y,_,P)=>{for(;_!==P;)_.upcast||X(`Expected null or instance of ${P.name}, got an instance of ${_.name}`),y=_.upcast(y),_=_.baseClass;return y},te=y=>{if(y===null)return"null";var _=typeof y;return _==="object"||_==="array"||_==="function"?y.toString():""+y};function oe(y,_){if(_===null)return this.isReference&&X(`null is not a valid ${this.name}`),0;_.$$||X(`Cannot pass "${te(_)}" as a ${this.name}`),_.$$.ptr||X(`Cannot pass deleted object as a pointer of type ${this.name}`);var P=_.$$.ptrType.registeredClass,N=I(_.$$.ptr,P,this.registeredClass);return N}function ue(y,_){var P;if(_===null)return this.isReference&&X(`null is not a valid ${this.name}`),this.isSmartPointer?(P=this.rawConstructor(),y!==null&&y.push(this.rawDestructor,P),P):0;(!_||!_.$$)&&X(`Cannot pass "${te(_)}" as a ${this.name}`),_.$$.ptr||X(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&_.$$.ptrType.isConst&&X(`Cannot convert argument of type ${_.$$.smartPtrType?_.$$.smartPtrType.name:_.$$.ptrType.name} to parameter type ${this.name}`);var N=_.$$.ptrType.registeredClass;if(P=I(_.$$.ptr,N,this.registeredClass),this.isSmartPointer)switch(_.$$.smartPtr===void 0&&X("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:_.$$.smartPtrType===this?P=_.$$.smartPtr:X(`Cannot convert argument of type ${_.$$.smartPtrType?_.$$.smartPtrType.name:_.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:P=_.$$.smartPtr;break;case 2:if(_.$$.smartPtrType===this)P=_.$$.smartPtr;else{var W=_.clone();P=this.rawShare(P,un.toHandle(()=>W.delete())),y!==null&&y.push(this.rawDestructor,P)}break;default:X("Unsupported sharing policy")}return P}function re(y,_){if(_===null)return this.isReference&&X(`null is not a valid ${this.name}`),0;_.$$||X(`Cannot pass "${te(_)}" as a ${this.name}`),_.$$.ptr||X(`Cannot pass deleted object as a pointer of type ${this.name}`),_.$$.ptrType.isConst&&X(`Cannot convert argument of type ${_.$$.ptrType.name} to parameter type ${this.name}`);var P=_.$$.ptrType.registeredClass,N=I(_.$$.ptr,P,this.registeredClass);return N}var Ne=(y,_,P)=>{if(_===P)return y;if(P.baseClass===void 0)return null;var N=Ne(y,_,P.baseClass);return N===null?null:P.downcast(N)},Ze={},tt=(y,_)=>{for(_===void 0&&X("ptr should not be undefined");y.baseClass;)_=y.upcast(_),y=y.baseClass;return _},it=(y,_)=>(_=tt(y,_),Ze[_]),dt=(y,_)=>{(!_.ptrType||!_.ptr)&&Je("makeClassHandle requires ptr and ptrType");var P=!!_.smartPtrType,N=!!_.smartPtr;return P!==N&&Je("Both smartPtrType and smartPtr must be specified"),_.count={value:1},ln(Object.create(y,{$$:{value:_,writable:!0}}))};function gt(y){var _=this.getPointee(y);if(!_)return this.destructor(y),null;var P=it(this.registeredClass,_);if(P!==void 0){if(P.$$.count.value===0)return P.$$.ptr=_,P.$$.smartPtr=y,P.clone();var N=P.clone();return this.destructor(y),N}function W(){return this.isSmartPointer?dt(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:_,smartPtrType:this,smartPtr:y}):dt(this.registeredClass.instancePrototype,{ptrType:this,ptr:y})}var ne=this.registeredClass.getActualType(_),se=dr[ne];if(!se)return W.call(this);var ie;this.isConst?ie=se.constPointerType:ie=se.pointerType;var me=Ne(_,this.registeredClass,ie.registeredClass);return me===null?W.call(this):this.isSmartPointer?dt(ie.registeredClass.instancePrototype,{ptrType:ie,ptr:me,smartPtrType:this,smartPtr:y}):dt(ie.registeredClass.instancePrototype,{ptrType:ie,ptr:me})}var at=()=>{Object.assign(Ut.prototype,{getPointee(y){return this.rawGetPointee&&(y=this.rawGetPointee(y)),y},destructor(y){this.rawDestructor?.(y)},readValueFromPointer:Oe,fromWireType:gt})};function Ut(y,_,P,N,W,ne,se,ie,me,Ee,Re){this.name=y,this.registeredClass=_,this.isReference=P,this.isConst=N,this.isSmartPointer=W,this.pointeeType=ne,this.sharingPolicy=se,this.rawGetPointee=ie,this.rawConstructor=me,this.rawShare=Ee,this.rawDestructor=Re,!W&&_.baseClass===void 0?N?(this.toWireType=oe,this.destructorFunction=null):(this.toWireType=re,this.destructorFunction=null):this.toWireType=ue}var jt=(y,_,P)=>{t.hasOwnProperty(y)||Je("Replacing nonexistent public symbol"),t[y].overloadTable!==void 0&&P!==void 0?t[y].overloadTable[P]=_:(t[y]=_,t[y].argCount=P)},$t=y=>ua.get(y),Gn=(y,_,P=[],N=!1)=>{var W=$t(_),ne=W(...P);function se(ie){return y[0]=="p"?ie>>>0:ie}return se(ne)},kt=(y,_,P=!1)=>(...N)=>Gn(y,_,N,P),Qe=(y,_,P=!1)=>{y=We(y);function N(){if(y.includes("p"))return kt(y,_,P);var ne=$t(_);return ne}var W=N();return typeof W!="function"&&X(`unknown function pointer with signature ${y}: ${_}`),W};class yn extends Error{}var Ot=y=>{var _=Gd(y),P=We(_);return ji(_),P},Nn=(y,_)=>{var P=[],N={};function W(ne){if(!N[ne]&&!Se[ne]){if(He[ne]){He[ne].forEach(W);return}P.push(ne),N[ne]=!0}}throw _.forEach(W),new yn(`${y}: `+P.map(Ot).join([", "]))};function fr(y,_,P,N,W,ne,se,ie,me,Ee,Re,Le,je){y>>>=0,_>>>=0,P>>>=0,N>>>=0,W>>>=0,ne>>>=0,se>>>=0,ie>>>=0,me>>>=0,Ee>>>=0,Re>>>=0,Le>>>=0,je>>>=0,Re=We(Re),ne=Qe(W,ne),ie&&(ie=Qe(se,ie)),Ee&&(Ee=Qe(me,Ee)),je=Qe(Le,je);var Ke=Nl(Re);hr(Ke,function(){Nn(`Cannot construct ${Re} due to unbound types`,[N])}),Ue([y,_,P],N?[N]:[],nt=>{var In;nt=nt[0];var lt,mt;N?(lt=nt.registeredClass,mt=lt.instancePrototype):mt=bi.prototype;var _t=xn(Re,function(...Yn){if(Object.getPrototypeOf(this)!==Gt)throw new At(`Use 'new' to construct ${Re}`);if(Wt.constructor_body===void 0)throw new At(`${Re} has no accessible constructor`);var ei=Wt.constructor_body[Yn.length];if(ei===void 0)throw new At(`Tried to invoke ctor of ${Re} with invalid number of parameters (${Yn.length}) - expected (${Object.keys(Wt.constructor_body).toString()}) parameters instead!`);return ei.apply(this,Yn)}),Gt=Object.create(mt,{constructor:{value:_t}});_t.prototype=Gt;var Wt=new Fl(Re,_t,Gt,je,lt,ne,ie,Ee);Wt.baseClass&&((In=Wt.baseClass).__derivedClasses??(In.__derivedClasses=[]),Wt.baseClass.__derivedClasses.push(Wt));var Sn=new Ut(Re,Wt,!0,!1,!1),_n=new Ut(Re+"*",Wt,!1,!1,!1),Pn=new Ut(Re+" const*",Wt,!1,!0,!1);return dr[y]={pointerType:_n,constPointerType:Pn},jt(Ke,_t),[Sn,_n,Pn]})}var Rn=(y,_)=>{for(var P=[],N=0;N<y;N++)P.push(z[_+N*4>>>2>>>0]);return P};function ca(y){for(var _=1;_<y.length;++_)if(y[_]!==null&&y[_].destructorFunction===void 0)return!0;return!1}var sn={ftfn:function(_,P,N,W,ne,se,ie,me){return function(Ee){var Re=me(null,Ee),Le=N(W,Re),je=se(Le);return je}},ftf:function(_,P,N,W,ne,se,ie){return function(){var me=N(W),Ee=se(me);return Ee}},tffn:function(_,P,N,W,ne,se,ie){return function(){var me=ie(null,this);N(W,me)}},ttfn:function(_,P,N,W,ne,se,ie){return function(){var me=ie(null,this),Ee=N(W,me),Re=se(Ee);return Re}},ttfnn:function(_,P,N,W,ne,se,ie,me){return function(Ee){var Re=ie(null,this),Le=me(null,Ee),je=N(W,Re,Le),Ke=se(je);return Ke}},ttfnntnnn:function(_,P,N,W,ne,se,ie,me,Ee,Re,Le,je,Ke){return function(nt,lt,mt,_t,Gt){var Wt=ie(null,this),Sn=me(null,nt),_n=Ee(null,lt),Pn=Re(null,mt),In=Le(null,_t),Yn=je(null,Gt),ei=N(W,Wt,Sn,_n,Pn,In,Yn);Ke(_n);var B=se(ei);return B}},tffnt:function(_,P,N,W,ne,se,ie,me,Ee){return function(Re){var Le=ie(null,this),je=me(null,Re);N(W,Le,je),Ee(je)}},tffnnt:function(_,P,N,W,ne,se,ie,me,Ee,Re){return function(Le,je){var Ke=ie(null,this),nt=me(null,Le),lt=Ee(null,je);N(W,Ke,nt,lt),Re(lt)}},ttfnnt:function(_,P,N,W,ne,se,ie,me,Ee,Re){return function(Le,je){var Ke=ie(null,this),nt=me(null,Le),lt=Ee(null,je),mt=N(W,Ke,nt,lt);Re(lt);var _t=se(mt);return _t}},tffnn:function(_,P,N,W,ne,se,ie,me){return function(Ee){var Re=ie(null,this),Le=me(null,Ee);N(W,Re,Le)}},tffnnn:function(_,P,N,W,ne,se,ie,me,Ee){return function(Re,Le){var je=ie(null,this),Ke=me(null,Re),nt=Ee(null,Le);N(W,je,Ke,nt)}},ttfnnn:function(_,P,N,W,ne,se,ie,me,Ee){return function(Re,Le){var je=ie(null,this),Ke=me(null,Re),nt=Ee(null,Le),lt=N(W,je,Ke,nt),mt=se(lt);return mt}},ttfnt:function(_,P,N,W,ne,se,ie,me,Ee){return function(Re){var Le=ie(null,this),je=me(null,Re),Ke=N(W,Le,je);Ee(je);var nt=se(Ke);return nt}},ttfnnnnt:function(_,P,N,W,ne,se,ie,me,Ee,Re,Le,je){return function(Ke,nt,lt,mt){var _t=ie(null,this),Gt=me(null,Ke),Wt=Ee(null,nt),Sn=Re(null,lt),_n=Le(null,mt),Pn=N(W,_t,Gt,Wt,Sn,_n);je(_n);var In=se(Pn);return In}},ftfnn:function(_,P,N,W,ne,se,ie,me,Ee){return function(Re,Le){var je=me(null,Re),Ke=Ee(null,Le),nt=N(W,je,Ke),lt=se(nt);return lt}},ftftn:function(_,P,N,W,ne,se,ie,me,Ee,Re){return function(Le,je){var Ke=me(null,Le),nt=Ee(null,je),lt=N(W,Ke,nt);Re(Ke);var mt=se(lt);return mt}},ftfnt:function(_,P,N,W,ne,se,ie,me,Ee,Re){return function(Le,je){var Ke=me(null,Le),nt=Ee(null,je),lt=N(W,Ke,nt);Re(nt);var mt=se(lt);return mt}},fffnn:function(_,P,N,W,ne,se,ie,me,Ee){return function(Re,Le){var je=me(null,Re),Ke=Ee(null,Le);N(W,je,Ke)}},ttfntn:function(_,P,N,W,ne,se,ie,me,Ee,Re){return function(Le,je){var Ke=ie(null,this),nt=me(null,Le),lt=Ee(null,je),mt=N(W,Ke,nt,lt);Re(nt);var _t=se(mt);return _t}},ttfnnnn:function(_,P,N,W,ne,se,ie,me,Ee,Re){return function(Le,je,Ke){var nt=ie(null,this),lt=me(null,Le),mt=Ee(null,je),_t=Re(null,Ke),Gt=N(W,nt,lt,mt,_t),Wt=se(Gt);return Wt}},ttfntt:function(_,P,N,W,ne,se,ie,me,Ee,Re,Le){return function(je,Ke){var nt=ie(null,this),lt=me(null,je),mt=Ee(null,Ke),_t=N(W,nt,lt,mt);Re(lt),Le(mt);var Gt=se(_t);return Gt}},ftfnnntn:function(_,P,N,W,ne,se,ie,me,Ee,Re,Le,je,Ke){return function(nt,lt,mt,_t,Gt){var Wt=me(null,nt),Sn=Ee(null,lt),_n=Re(null,mt),Pn=Le(null,_t),In=je(null,Gt),Yn=N(W,Wt,Sn,_n,Pn,In);Ke(Pn);var ei=se(Yn);return ei}},ftfnnnnt:function(_,P,N,W,ne,se,ie,me,Ee,Re,Le,je,Ke){return function(nt,lt,mt,_t,Gt){var Wt=me(null,nt),Sn=Ee(null,lt),_n=Re(null,mt),Pn=Le(null,_t),In=je(null,Gt),Yn=N(W,Wt,Sn,_n,Pn,In);Ke(In);var ei=se(Yn);return ei}},ftfnnnn:function(_,P,N,W,ne,se,ie,me,Ee,Re,Le){return function(je,Ke,nt,lt){var mt=me(null,je),_t=Ee(null,Ke),Gt=Re(null,nt),Wt=Le(null,lt),Sn=N(W,mt,_t,Gt,Wt),_n=se(Sn);return _n}},ftfntn:function(_,P,N,W,ne,se,ie,me,Ee,Re,Le){return function(je,Ke,nt){var lt=me(null,je),mt=Ee(null,Ke),_t=Re(null,nt),Gt=N(W,lt,mt,_t);Le(mt);var Wt=se(Gt);return Wt}},ftfntnnn:function(_,P,N,W,ne,se,ie,me,Ee,Re,Le,je,Ke){return function(nt,lt,mt,_t,Gt){var Wt=me(null,nt),Sn=Ee(null,lt),_n=Re(null,mt),Pn=Le(null,_t),In=je(null,Gt),Yn=N(W,Wt,Sn,_n,Pn,In);Ke(Sn);var ei=se(Yn);return ei}},fff:function(_,P,N,W,ne,se,ie){return function(){N(W)}}};function Ui(y,_,P,N){let W=[_?"t":"f",P?"t":"f",N?"t":"f"];for(let ne=_?1:2;ne<y.length;++ne){let se=y[ne],ie="";se.destructorFunction===void 0?ie="u":se.destructorFunction===null?ie="n":ie="t",W.push(ie)}return W.join("")}function Br(y,_,P,N,W,ne){var se=_.length;se<2&&X("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var ie=_[1]!==null&&P!==null,me=ca(_),Ee=!_[0].isVoid,Re=_[0],Le=_[1],je=[y,X,N,W,Fe,Re.fromWireType.bind(Re),Le?.toWireType.bind(Le)],Ke=2;Ke<se;++Ke){var nt=_[Ke];je.push(nt.toWireType.bind(nt))}if(!me)for(var Ke=ie?1:2;Ke<_.length;++Ke)_[Ke].destructorFunction!==null&&je.push(_[Ke].destructorFunction);var lt=Ui(_,ie,Ee,ne),mt=sn[lt](...je);return xn(y,mt)}var jn=function(y,_,P,N,W,ne){y>>>=0,P>>>=0,N>>>=0,W>>>=0,ne>>>=0;var se=Rn(_,P);W=Qe(N,W),Ue([],[y],ie=>{ie=ie[0];var me=`constructor ${ie.name}`;if(ie.registeredClass.constructor_body===void 0&&(ie.registeredClass.constructor_body=[]),ie.registeredClass.constructor_body[_-1]!==void 0)throw new At(`Cannot register multiple constructors with identical number of parameters (${_-1}) for class '${ie.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return ie.registeredClass.constructor_body[_-1]=()=>{Nn(`Cannot construct ${ie.name} due to unbound types`,se)},Ue([],se,Ee=>(Ee.splice(1,0,null),ie.registeredClass.constructor_body[_-1]=Br(me,Ee,null,W,ne),[])),[]})},ys=y=>{y=y.trim();let _=y.indexOf("(");return _===-1?y:y.slice(0,_)},Ol=function(y,_,P,N,W,ne,se,ie,me,Ee){y>>>=0,_>>>=0,N>>>=0,W>>>=0,ne>>>=0,se>>>=0;var Re=Rn(P,N);_=We(_),_=ys(_),ne=Qe(W,ne,me),Ue([],[y],Le=>{Le=Le[0];var je=`${Le.name}.${_}`;_.startsWith("@@")&&(_=Symbol[_.substring(2)]),ie&&Le.registeredClass.pureVirtualFunctions.push(_);function Ke(){Nn(`Cannot call ${je} due to unbound types`,Re)}var nt=Le.registeredClass.instancePrototype,lt=nt[_];return lt===void 0||lt.overloadTable===void 0&&lt.className!==Le.name&&lt.argCount===P-2?(Ke.argCount=P-2,Ke.className=Le.name,nt[_]=Ke):(Di(nt,_,je),nt[_].overloadTable[P-2]=Ke),Ue([],Re,mt=>{var _t=Br(je,mt,Le,ne,se,me);return nt[_].overloadTable===void 0?(_t.argCount=P-2,nt[_]=_t):nt[_].overloadTable[P-2]=_t,[]}),[]})},Ja=function(y,_,P){y>>>=0,_>>>=0,y=We(y),Ue([],[_],N=>(N=N[0],t[y]=N.fromWireType(P),[]))},Ld=[],zr=[0,1,,1,null,1,!0,1,!1,1];function kl(y){y>>>=0,y>9&&--zr[y+1]===0&&(zr[y]=void 0,Ld.push(y))}var un={toValue:y=>(y||X(`Cannot use deleted val. handle = ${y}`),zr[y]),toHandle:y=>{switch(y){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let _=Ld.pop()||zr.length;return zr[_]=y,zr[_+1]=1,_}}}},Dd={name:"emscripten::val",fromWireType:y=>{var _=un.toValue(y);return kl(y),_},toWireType:(y,_)=>un.toHandle(_),readValueFromPointer:Oe,destructorFunction:null};function Gp(y){return y>>>=0,ce(y,Dd)}var Bl=(y,_,P)=>{switch(_){case 1:return P?function(N){return this.fromWireType(U[N>>>0])}:function(N){return this.fromWireType(k[N>>>0])};case 2:return P?function(N){return this.fromWireType(b[N>>>1>>>0])}:function(N){return this.fromWireType(S[N>>>1>>>0])};case 4:return P?function(N){return this.fromWireType(V[N>>>2>>>0])}:function(N){return this.fromWireType(z[N>>>2>>>0])};default:throw new TypeError(`invalid integer width (${_}): ${y}`)}};function Wp(y){return y===0?"object":y===1?"number":"string"}function qp(y,_,P,N,W){y>>>=0,_>>>=0,P>>>=0,_=We(_);let ne=Wp(W);switch(ne){case"object":{let Ee=function(){};Ee.values={},ce(y,{name:_,constructor:Ee,valueType:ne,fromWireType:function(Re){return this.constructor.values[Re]},toWireType:(Re,Le)=>Le.value,readValueFromPointer:Bl(_,P,N),destructorFunction:null}),hr(_,Ee);break}case"number":{var se={};ce(y,{name:_,keysMap:se,valueType:ne,fromWireType:Ee=>Ee,toWireType:(Ee,Re)=>Re,readValueFromPointer:Bl(_,P,N),destructorFunction:null}),hr(_,se),delete t[_].argCount;break}case"string":{var ie={},me={},se={};ce(y,{name:_,valuesMap:ie,reverseMap:me,keysMap:se,valueType:ne,fromWireType:function(Re){return this.reverseMap[Re]},toWireType:function(Re,Le){return this.valuesMap[Le]},readValueFromPointer:Bl(_,P,N),destructorFunction:null}),hr(_,se),delete t[_].argCount;break}}}var Ud=(y,_)=>{var P=Se[y];return P===void 0&&X(`${_} has unknown type ${Ot(y)}`),P};function Xp(y,_,P){y>>>=0,_>>>=0;var N=Ud(y,"enum");switch(_=We(_),N.valueType){case"object":{var W=N.constructor,ne=Object.create(N.constructor.prototype,{value:{value:P},constructor:{value:xn(`${N.name}_${_}`,function(){})}});W.values[P]=ne,W[_]=ne;break}case"number":{N.keysMap[_]=P;break}case"string":{N.valuesMap[_]=P,N.reverseMap[P]=_,N.keysMap[_]=_;break}}}var jp=(y,_)=>{switch(_){case 4:return function(P){return this.fromWireType(H[P>>>2>>>0])};case 8:return function(P){return this.fromWireType(L[P>>>3>>>0])};default:throw new TypeError(`invalid float width (${_}): ${y}`)}},Yp=function(y,_,P){y>>>=0,_>>>=0,P>>>=0,_=We(_),ce(y,{name:_,fromWireType:N=>N,toWireType:(N,W)=>W,readValueFromPointer:jp(_,P),destructorFunction:null})};function $p(y,_,P,N,W,ne,se,ie){y>>>=0,P>>>=0,N>>>=0,W>>>=0,ne>>>=0;var me=Rn(_,P);y=We(y),y=ys(y),W=Qe(N,W,se),hr(y,function(){Nn(`Cannot call ${y} due to unbound types`,me)},_-1),Ue([],me,Ee=>{var Re=[Ee[0],null].concat(Ee.slice(1));return jt(y,Br(y,Re,null,W,ne,se),_-1),[]})}var Zp=function(y,_,P,N,W){y>>>=0,_>>>=0,P>>>=0,_=We(_);let ne=N===0,se=me=>me;if(ne){var ie=32-8*P;se=me=>me<<ie>>>ie,W=se(W)}ce(y,{name:_,fromWireType:se,toWireType:(me,Ee)=>Ee,readValueFromPointer:_e(_,P,N!==0),destructorFunction:null})},Jp=(y,_,P)=>{let N=(W,ne)=>{let se=0;return{next(){if(se>=W)return{done:!0};let ie=se;return se++,{value:ne(ie),done:!1}},[Symbol.iterator](){return this}}};y[Symbol.iterator]||(y[Symbol.iterator]=function(){let W=this[_]();return N(W,ne=>this[P](ne))})},Kp=function(y,_,P,N){y>>>=0,_>>>=0,P>>>=0,N>>>=0,P=We(P),N=We(N),Ue([],[y,_],W=>{let ne=W[0];return Jp(ne.registeredClass.instancePrototype,P,N),[]})};function Qp(y,_,P){y>>>=0,P>>>=0;var N=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],W=N[_];function ne(se){var ie=z[se>>>2>>>0],me=z[se+4>>>2>>>0];return new W(U.buffer,me,ie)}P=We(P),ce(y,{name:P,fromWireType:ne,readValueFromPointer:ne},{ignoreDuplicateRegistrations:!0})}var em=Object.assign({optional:!0},Dd);function tm(y,_){y>>>=0,_>>>=0,ce(y,em)}var nm=(y,_,P,N)=>{if(P>>>=0,!(N>0))return 0;for(var W=P,ne=P+N-1,se=0;se<y.length;++se){var ie=y.codePointAt(se);if(ie<=127){if(P>=ne)break;_[P++>>>0]=ie}else if(ie<=2047){if(P+1>=ne)break;_[P++>>>0]=192|ie>>6,_[P++>>>0]=128|ie&63}else if(ie<=65535){if(P+2>=ne)break;_[P++>>>0]=224|ie>>12,_[P++>>>0]=128|ie>>6&63,_[P++>>>0]=128|ie&63}else{if(P+3>=ne)break;_[P++>>>0]=240|ie>>18,_[P++>>>0]=128|ie>>12&63,_[P++>>>0]=128|ie>>6&63,_[P++>>>0]=128|ie&63,se++}}return _[P>>>0]=0,P-W},im=(y,_,P)=>nm(y,k,_,P),rm=y=>{for(var _=0,P=0;P<y.length;++P){var N=y.charCodeAt(P);N<=127?_++:N<=2047?_+=2:N>=55296&&N<=57343?(_+=4,++P):_+=3}return _},Nd=globalThis.TextDecoder&&new TextDecoder,Fd=(y,_,P,N)=>{var W=_+P;if(N)return W;for(;y[_]&&!(_>=W);)++_;return _},sm=(y,_=0,P,N)=>{_>>>=0;var W=Fd(y,_,P,N);if(W-_>16&&y.buffer&&Nd)return Nd.decode(y.subarray(_,W));for(var ne="";_<W;){var se=y[_++];if(!(se&128)){ne+=String.fromCharCode(se);continue}var ie=y[_++]&63;if((se&224)==192){ne+=String.fromCharCode((se&31)<<6|ie);continue}var me=y[_++]&63;if((se&240)==224?se=(se&15)<<12|ie<<6|me:se=(se&7)<<18|ie<<12|me<<6|y[_++]&63,se<65536)ne+=String.fromCharCode(se);else{var Ee=se-65536;ne+=String.fromCharCode(55296|Ee>>10,56320|Ee&1023)}}return ne},am=(y,_,P)=>(y>>>=0,y?sm(k,y,_,P):"");function om(y,_){y>>>=0,_>>>=0,_=We(_);var P=!0;ce(y,{name:_,fromWireType(N){var W=z[N>>>2>>>0],ne=N+4,se;if(P)se=am(ne,W,!0);else{se="";for(var ie=0;ie<W;++ie)se+=String.fromCharCode(k[ne+ie>>>0])}return ji(N),se},toWireType(N,W){W instanceof ArrayBuffer&&(W=new Uint8Array(W));var ne,se=typeof W=="string";se||ArrayBuffer.isView(W)&&W.BYTES_PER_ELEMENT==1||X("Cannot pass non-string to std::string"),P&&se?ne=rm(W):ne=W.length;var ie=Gl(4+ne+1),me=ie+4;if(z[ie>>>2>>>0]=ne,se)if(P)im(W,me,ne+1);else for(var Ee=0;Ee<ne;++Ee){var Re=W.charCodeAt(Ee);Re>255&&(ji(ie),X("String has UTF-16 code units that do not fit in 8 bits")),k[me+Ee>>>0]=Re}else k.set(W,me>>>0);return N!==null&&N.push(ji,ie),ie},readValueFromPointer:Oe,destructorFunction(N){ji(N)}})}var Od=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,lm=(y,_,P)=>{var N=y>>>1,W=Fd(S,N,_/2,P);if(W-N>16&&Od)return Od.decode(S.subarray(N>>>0,W>>>0));for(var ne="",se=N;se<W;++se){var ie=S[se>>>0];ne+=String.fromCharCode(ie)}return ne},cm=(y,_,P)=>{if(P??(P=2147483647),P<2)return 0;P-=2;for(var N=_,W=P<y.length*2?P/2:y.length,ne=0;ne<W;++ne){var se=y.charCodeAt(ne);b[_>>>1>>>0]=se,_+=2}return b[_>>>1>>>0]=0,_-N},um=y=>y.length*2,dm=(y,_,P)=>{for(var N="",W=y>>>2,ne=0;!(ne>=_/4);ne++){var se=z[W+ne>>>0];if(!se&&!P)break;N+=String.fromCodePoint(se)}return N},hm=(y,_,P)=>{if(_>>>=0,P??(P=2147483647),P<4)return 0;for(var N=_,W=N+P-4,ne=0;ne<y.length;++ne){var se=y.codePointAt(ne);if(se>65535&&ne++,V[_>>>2>>>0]=se,_+=4,_+4>W)break}return V[_>>>2>>>0]=0,_-N},fm=y=>{for(var _=0,P=0;P<y.length;++P){var N=y.codePointAt(P);N>65535&&P++,_+=4}return _};function pm(y,_,P){y>>>=0,_>>>=0,P>>>=0,P=We(P);var N,W,ne;_===2?(N=lm,W=cm,ne=um):(N=dm,W=hm,ne=fm),ce(y,{name:P,fromWireType:se=>{var ie=z[se>>>2>>>0],me=N(se+4,ie*_,!0);return ji(se),me},toWireType:(se,ie)=>{typeof ie!="string"&&X(`Cannot pass non-string to C++ string type ${P}`);var me=ne(ie),Ee=Gl(4+me+_);return z[Ee>>>2>>>0]=me/_,W(ie,Ee+4,me+_),se!==null&&se.push(ji,Ee),Ee},readValueFromPointer:Oe,destructorFunction(se){ji(se)}})}function mm(y,_,P,N,W,ne){y>>>=0,_>>>=0,P>>>=0,N>>>=0,W>>>=0,ne>>>=0,De[y]={name:We(_),rawConstructor:Qe(P,N),rawDestructor:Qe(W,ne),fields:[]}}function gm(y,_,P,N,W,ne,se,ie,me,Ee){y>>>=0,_>>>=0,P>>>=0,N>>>=0,W>>>=0,ne>>>=0,se>>>=0,ie>>>=0,me>>>=0,Ee>>>=0,De[y].fields.push({fieldName:We(_),getterReturnType:P,getter:Qe(N,W),getterContext:ne,setterArgumentType:se,setter:Qe(ie,me),setterContext:Ee})}var vm=function(y,_){y>>>=0,_>>>=0,_=We(_),ce(y,{isVoid:!0,name:_,fromWireType:()=>{},toWireType:(P,N)=>{}})};function xm(y,_){y>>>=0,_>>>=0,y=un.toValue(y),_=un.toValue(_),y.set(_)}var zl=[],ym=y=>{var _=zl.length;return zl.push(y),_},_m=(y,_)=>{for(var P=new Array(y),N=0;N<y;++N)P[N]=Ud(z[_+N*4>>>2>>>0],`parameter ${N}`);return P},bm=(y,_,P)=>{var N=[],W=y(N,P);return N.length&&(z[_>>>2>>>0]=un.toHandle(N)),W},Mm={},kd=y=>{var _=Mm[y];return _===void 0?We(y):_},wm=function(y,_,P){_>>>=0;var N=8,[W,...ne]=_m(y,_),se=W.toWireType.bind(W),ie=ne.map(Le=>Le.readValueFromPointer.bind(Le));y--;var me=new Array(y),Ee=(Le,je,Ke,nt)=>{for(var lt=0,mt=0;mt<y;++mt)me[mt]=ie[mt](nt+lt),lt+=N;var _t;switch(P){case 0:_t=un.toValue(Le).apply(null,me);break;case 2:_t=Reflect.construct(un.toValue(Le),me);break;case 3:_t=me[0];break;case 1:_t=un.toValue(Le)[kd(je)](...me);break}return bm(se,Ke,_t)},Re=`methodCaller<(${ne.map(Le=>Le.name)}) => ${W.name}>`;return ym(xn(Re,Ee))};function Sm(y,_){return y>>>=0,_>>>=0,y=un.toValue(y),_=un.toValue(_),y==_}function Em(y,_){return y>>>=0,_>>>=0,y=un.toValue(y),_=un.toValue(_),un.toHandle(y[_])}function Am(y){y>>>=0,y>9&&(zr[y+1]+=1)}function Tm(y,_,P,N,W){return y>>>=0,_>>>=0,P>>>=0,N>>>=0,W>>>=0,zl[y](_,P,N,W)}function Cm(y){return y>>>=0,un.toHandle(kd(y))}function Rm(){return un.toHandle({})}function Pm(y){y>>>=0;var _=un.toValue(y);Fe(_),kl(y)}function Im(y,_,P){y>>>=0,_>>>=0,P>>>=0,y=un.toValue(y),_=un.toValue(_),P=un.toValue(P),y[_]=P}var Lm=()=>4294901760,Dm=(y,_)=>Math.ceil(y/_)*_,Um=y=>{var _=Ka.buffer.byteLength,P=(y-_+65535)/65536|0;try{return Ka.grow(P),xe(),1}catch{}};function Nm(y){y>>>=0;var _=k.length,P=Lm();if(y>P)return!1;for(var N=1;N<=4;N*=2){var W=_*(1+.2/N);W=Math.min(W,y+100663296);var ne=Math.min(P,Dm(Math.max(y,W),65536)),se=Um(ne);if(se)return!0}return!1}var Fm=(y,_)=>{if(Vr)for(var P=y;P<y+_;P++){var N=$t(P);N&&Vr.set(N,P)}},Vr,Om=y=>(Vr||(Vr=new WeakMap,Fm(0,ua.length)),Vr.get(y)||0),Vl=[],km=()=>Vl.length?Vl.pop():ua.grow(1),Hl=(y,_)=>ua.set(y,_),Bd=y=>{let _=y.length;return[_%128|128,_>>7,...y]},Bm={i:127,p:127,j:126,f:125,d:124,e:111},zd=y=>Bd(Array.from(y,_=>{var P=Bm[_];return P})),zm=(y,_)=>{var P=Uint8Array.of(0,97,115,109,1,0,0,0,1,...Bd([1,96,...zd(_.slice(1)),...zd(_[0]==="v"?"":_[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),N=new WebAssembly.Module(P),W=new WebAssembly.Instance(N,{e:{f:y}}),ne=W.exports.f;return ne},Vd=(y,_)=>{var P=Om(y);if(P)return P;var N=km();try{Hl(N,y)}catch(ne){if(!(ne instanceof TypeError))throw ne;var W=zm(y,_);Hl(N,W)}return Vr.set(y,N),N},Hd=y=>{Vr.delete($t(y)),Hl(y,null),Vl.push(y)};if(_i(),at(),t.noExitRuntime&&(Ie=t.noExitRuntime),t.print&&(f=t.print),t.printErr&&(M=t.printErr),t.wasmBinary&&(w=t.wasmBinary),t.arguments&&(c=t.arguments),t.thisProgram&&(l=t.thisProgram),t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();t.addFunction=Vd,t.removeFunction=Hd;var Gd,Gl,ji,Vm,Hm,Ka,ua;function Gm(y){Gd=y.L,Gl=y.N,ji=y.O,Vm=Ka=y.J,Hm=ua=y.M}var Wm={q:ye,C:ge,l:ft,x:he,F:Me,i:fr,k:jn,a:Ol,I:Ja,D:Gp,A:qp,z:Xp,w:Yp,c:$p,j:Zp,n:Kp,d:Qp,o:tm,E:om,s:pm,m:mm,h:gm,G:vm,r:xm,g:wm,b:kl,p:Sm,H:Em,y:Am,f:Tm,t:Cm,u:Rm,e:Pm,v:Im,B:Nm};function qm(y){y=Object.assign({},y);var _=N=>W=>N(W)>>>0,P=N=>()=>N()>>>0;return y.L=_(y.L),y.N=_(y.N),y._emscripten_stack_alloc=_(y._emscripten_stack_alloc),y.emscripten_stack_get_current=P(y.emscripten_stack_get_current),y}function Xm(){de();function y(){t.calledRun=!0,!E&&(ve(),C?.(t),t.onRuntimeInitialized?.(),K())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),y()},1)):y()}var Hr;return Hr=await Ye(),Xm(),Z?e=t:e=new Promise((y,_)=>{C=y,R=_}),e}var Tp=tb;var bl=class extends Js{constructor(){super();let e=new ls;e.deleteAttribute("uv");let t=new cs({side:Bn}),i=new cs,r=new pl(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Xt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Xt(e,i);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new Xt(e,i);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let c=new Xt(e,i);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new Xt(e,i);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let u=new Xt(e,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let d=new Xt(e,i);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let h=new Xt(e,sa(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);let p=new Xt(e,sa(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let v=new Xt(e,sa(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);let x=new Xt(e,sa(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let g=new Xt(e,sa(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let f=new Xt(e,sa(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function sa(n){let e=new oi;return e.color.setScalar(n),e}globalThis.solarTouch=function(n){if(n.dataset.gestures)return;n.dataset.gestures="ready",n.style.touchAction="pan-y",n.style.webkitTouchCallout="none";let e=new Map,t,i=!1,r=!1,s;function a(l,u){n.dispatchEvent(new PointerEvent(l,{pointerId:u.pointerId,pointerType:"touch",clientX:u.clientX,clientY:u.clientY,buttons:l==="pointerdown"?1:0,bubbles:!0}))}function o(){if(clearTimeout(t),!(r||!e.size||!n.isConnected)){i||(s=n.style.outline,n.style.outline="3px solid #d79a45",n.style.outlineOffset="-3px",i=!0);for(let l of e.values())l.sent||(l.sent=!0,a("pointerdown",l.start))}}function c(l){if(l.pointerType!=="touch"||!l.isTrusted)return;let u=l.pointerId,d=e.get(u);if(l.type==="pointerdown"){l.stopImmediatePropagation(),e.set(u,{start:l}),e.size===1?(n.classList.add("touchPending"),t=setTimeout(o,350)):e.size===2&&o();return}if((!d||!d.sent)&&l.stopImmediatePropagation(),!!d){if(l.type==="pointermove"){if(!i&&Math.hypot(l.clientX-d.start.clientX,l.clientY-d.start.clientY)>7){if(!r&&Math.abs(l.clientX-d.start.clientX)>1.4*Math.abs(l.clientY-d.start.clientY)){o();return}clearTimeout(t),n.classList.remove("touchPending"),r=!0}return}clearTimeout(t),!i&&!r&&l.type==="pointerup"&&(a("pointerdown",d.start),a("pointerup",l)),e.delete(u),e.size||(n.classList.remove("touchPending"),i&&(n.style.outline=s),i=r=!1)}}for(let l of["pointerdown","pointermove","pointerup","pointercancel"])n.addEventListener(l,c,!0);n.addEventListener("touchmove",l=>{i&&l.cancelable&&l.preventDefault()},{passive:!1}),n.addEventListener("contextmenu",l=>l.preventDefault()),window.addEventListener("blur",()=>{clearTimeout(t);for(let l of e.values())l.sent&&a("pointercancel",l.start);e.clear(),i&&(n.style.outline=s),n.classList.remove("touchPending"),i=r=!1})};globalThis.solarFrame=function(n,e,t,i,r=1.12){return Math.max(1,i,t*e/Math.max(1,n))*r};globalThis.solarCamera=function(n,e,t,{min:i=.32,max:r=8,low:s=-1.5,high:a=1.5,joint:o,home:c,begin:l,drag:u,finish:d,interrupt:h,pan:p=!0,anchor:v,direction:x=1}={}){let g=(J,q,$)=>Math.max(q,Math.min(J,$)),f=e.active,M=!1,w,E,D,C=0,R=0,U,k=()=>document.getElementById("pan")?.getAttribute("aria-pressed")==="true",b=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function S(){C||(C=requestAnimationFrame(()=>{C=0,t()}))}function V(J,q){if(!p)return;let $=n.clientWidth,ae=n.clientHeight;e.panX=g(e.panX+J,-$*.95,$*.95),e.panY=g(e.panY+q,-ae*.95,ae*.95)}function z(J,q,$){let ae=n.getBoundingClientRect(),fe=g(J,i,r),we=fe/e.magnify,[Ae,Ce]=v?.()||[ae.width/2,ae.height/2];V((q-ae.left-Ae-e.panX)*(1-we),($-ae.top-Ce-e.panY)*(1-we)),e.magnify=fe}function H(){clearTimeout(U),cancelAnimationFrame(R),R=0,e.wheeling=!1}e.cancelCamera=H;function L(){let[J,q]=f.values();return{x:(J.x+q.x)/2,y:(J.y+q.y)/2,d:Math.hypot(J.x-q.x,J.y-q.y)}}function F(){D!=null&&d?.(D),D=null}function j(){H(),F(),M=!1,f.clear(),E=w=null,n.style.cursor=k()?"move":"grab",S()}globalThis.solarTouch(n),n.style.cursor="grab",n.addEventListener("pointerdown",J=>{if(!(J.button===2||f.size>=2)){if(H(),h?.(),J.pointerType!=="touch"&&n.setPointerCapture(J.pointerId),f.set(J.pointerId,{x:J.clientX,y:J.clientY}),n.style.cursor="grabbing",f.size===2){M=!0,w=E=null,F(),n.dispatchEvent(new Event("panning"));return}w={x:J.clientX,y:J.clientY,t:J.timeStamp,button:J.button},!k()&&J.button===0&&(D=l?.(J))}}),n.addEventListener("pointermove",J=>{let q=f.get(J.pointerId);if(!q)return;let $=f.size===2?L():null,ae=J.clientX,fe=J.clientY,we=ae-q.x,Ae=fe-q.y;if(f.set(J.pointerId,{x:ae,y:fe}),M){if(!$)return;let Ce=L();V(Ce.x-$.x,Ce.y-$.y),$.d>=10&&Ce.d>=10&&z(e.magnify*Ce.d/$.d,Ce.x,Ce.y)}else{if(!w)return;Math.hypot(ae-w.x,fe-w.y)>5&&(w.moved=!0,E=null);let Ce=k()||w.button===1,Ye=Ce?null:o?.();if(D!=null&&!Ce){u?.(D,we,Ae,J);return}if(Ye&&Ye!=="camera"){let $e=document.querySelector('[data-joint="'+Ye+'"]');$e&&($e.value=String(+$e.value+(we-Ae)*.5),$e.dispatchEvent(new Event("input",{bubbles:!0})))}else if(p&&(Ce||J.shiftKey||e.fixed))n.dispatchEvent(new Event("panning")),V(we,Ae);else{let $e=2*Math.PI/Math.max(240,n.clientHeight);e.yaw-=x*we*$e,e.pitch=g(e.pitch+Ae*$e,s,a)}}S()});function Z(J){f.delete(J.pointerId)&&(!M&&w&&!w.moved&&w.button===0&&J.type==="pointerup"&&J.timeStamp-w.t<260&&Math.hypot(J.clientX-w.x,J.clientY-w.y)<7?E&&J.timeStamp-E.t<320&&Math.hypot(w.x-E.x,w.y-E.y)<24?(c?.(),E=null):E=w:E=null,w=null,F(),f.size||(M=!1,n.style.cursor=k()?"move":"grab"),S())}for(let J of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(J,Z);window.addEventListener("blur",j);let xe,de,ve;function K(){let J=Math.log(xe/e.magnify),q=b()||Math.abs(J)<.002;z(q?xe:e.magnify*Math.exp(.46*J),de,ve),R=q?0:requestAnimationFrame(K),t()}return n.addEventListener("wheel",J=>{if(J.preventDefault(),f.size)return;h?.();let q=J.deltaY*(J.deltaMode===1?16:J.deltaMode===2?n.clientHeight:1);xe=g((R?xe:e.magnify)*Math.exp(-g(q,-300,300)*.0015),i,r),de=J.clientX,ve=J.clientY,R||(R=requestAnimationFrame(K)),e.wheeling=!0,clearTimeout(U),U=setTimeout(()=>{e.wheeling=!1,S()},160)},{passive:!1}),window.ResizeObserver?(e.observer=new ResizeObserver(S),e.observer.observe(n)):window.addEventListener("resize",S),e};function Cp(n,e){let t={active:new Map,pending:0};function i(){t.pending||(t.pending=requestAnimationFrame(()=>{t.pending=0,e(t)}))}return t.home=()=>{t.cancelCamera?.(),Object.assign(t,{auto:!0,yaw:-1,pitch:1,magnify:1,panX:0,panY:0}),i()},t.home(),n.addEventListener("pointerdown",()=>t.auto=!1),globalThis.solarCamera(n,t,i,{low:.18,high:1.55,min:.32,max:8,pan:!0,home:t.home,anchor:()=>[(n.clientWidth-Math.min(48,n.clientWidth*.15))/2,n.clientHeight/2]}),n.addEventListener("keydown",r=>{r.key==="0"&&t.home(),["+","-"].includes(r.key)&&(t.magnify=Math.max(.32,Math.min(8,t.magnify*(r.key==="+"?1.2:.83)))),i()}),t}var Kn=n=>new ee(...n),QM=new ee(0,1,0),ew=2*Math.PI,Ml=(n,e,t)=>Math.max(e,Math.min(n,t));function Rp(n,e,t,i,r,s,a){let o=qr(e,a),c=new Uint8Array(t*t),l=new Uint8Array(t*t),u=t/i;for(let[d,h,p]of o){if(h<=0){for(let v=0;v<c.length;v++)c[v]++;continue}l.fill(0);for(let{points:v,indices:x}of n){let g=new Float32Array(v.length);for(let f=0;f<v.length;f+=3)g[f]=(v[f]-v[f+1]*d/h-r)*u+t/2,g[f+1]=(v[f+2]-v[f+1]*p/h-s)*u+t/2;for(let f=0;f<x.length;f+=3){let M=3*x[f],w=3*x[f+1],E=3*x[f+2];g[M+1]>g[w+1]&&([M,w]=[w,M]),g[w+1]>g[E+1]&&([w,E]=[E,w]),g[M+1]>g[w+1]&&([M,w]=[w,M]);let D=g[M+1],C=g[w+1],R=g[E+1];if(!(R<=0||D>=t||D===R))for(let U=Math.max(0,Math.ceil(D-.5));U<Math.min(t,R-.5);U++){let k=U+.5,b=k<C?M:w,S=k<C?w:E,V=g[M]+(k-D)*(g[E]-g[M])/(R-D),z=g[b]+(k-g[b+1])*(g[S]-g[b])/(g[S+1]-g[b+1]),H=Math.max(0,Math.ceil(Math.min(V,z)-.5)),L=Math.min(t,Math.ceil(Math.max(V,z)-.5));H<L&&l.fill(1,U*t+H,U*t+L)}}}for(let v=0;v<c.length;v++)c[v]+=l[v]}return c}function _d(n,e=.34,t=.76){return new cs({color:n,roughness:e,metalness:t,side:kn})}function bd(n){for(let e of[...n.children])e.geometry?.dispose(),e.material?.dispose(),n.remove(e)}function wl(n,e,t,i){let r=new Xt(e,t);return r.position.copy(Kn(i)),n.add(r),r}function nb(n){let e=n.geometry,t=e.attributes.position.clone().applyMatrix4(n.matrixWorld).array;return{points:t,indices:e.index?.array||Uint32Array.from({length:t.length/3},(i,r)=>r),color:n.material.color}}function Pp(n){let e=new Js,t=new $s(-1,1,1,-1,.01,1e4),i,r;if(n.getContext("webgl2",{antialias:!0,preserveDrawingBuffer:!0})){i=new ol({canvas:n,antialias:!0,preserveDrawingBuffer:!0});let be=new bl,Ge=new Zs(i);e.environment=Ge.fromScene(be,.04).texture,be.dispose(),Ge.dispose(),e.environmentIntensity=.75,i.toneMapping=nd,i.toneMappingExposure=1.04}else r=n.getContext("2d");let s=new hl(16775404,9008482,.9),a=new Ba(16770747,3),o=new Ba(13891327,2.4);o.position.set(-1,1,-2);let c=new Bi,l=new Bi,u=new Bi;e.add(c,l,u,s,a,o);let d=document.createElement("canvas");d.width=d.height=1024;let h=new Oa(d);h.colorSpace=si;let p=new oi({map:h,side:kn,toneMapped:!1});h.anisotropy=8;let v=_d(8873025),x=new oi({map:h,side:kn,toneMapped:!1,color:13816530}),g,f,M,w=0,E=!1,D=document.createElement("canvas"),C=D.getContext("2d"),R=n.clientWidth<500?1152:1536,U=R;D.width=D.height=U;let k=new Oa(D);k.colorSpace=si,k.anisotropy=4;let b=wl(e,new Ys(1,1),new oi({map:k,toneMapped:!1,side:kn}),[0,0,0]);b.rotation.x=-Math.PI/2,e.background=new Rt(1449504);let S=Cp(n,ht),V=new ml(c,14920258);V.visible=!1,e.add(V);let z=-1,H=-1;function L(be){if(be===H)return;H=be;let Ge=[c,f,l][be];V.visible=!!Ge,Ge&&V.setFromObject(Ge),ht()}n.addEventListener("part",be=>L(be.detail<0?z:be.detail)),n.addEventListener("pick",be=>{z=be.detail,L(z)}),n.addEventListener("pointerleave",()=>L(z)),n.addEventListener("pointermove",be=>{if(be.buttons||be.pointerType!=="mouse")return;let Ge=n.getBoundingClientRect(),Ie=new hs;Ie.setFromCamera(new Nt(2*(be.clientX-Ge.left)/Ge.width-1,1-2*(be.clientY-Ge.top)/Ge.height),t);let T=Ie.intersectObjects([c,f,l].filter(A=>A?.visible),!0)[0]?.object;for(;T&&![c,f,l].includes(T);)T=T.parent;L(T?[c,f,l].indexOf(T):z)});let F;n.addEventListener("pointerdown",be=>F=S.active.size>1?null:[be.clientX,be.clientY]),n.addEventListener("pointerup",be=>{if(!F||Math.hypot(be.clientX-F[0],be.clientY-F[1])>4||document.getElementById("pan")?.getAttribute("aria-pressed")==="true")return;let Ge=n.getBoundingClientRect(),Ie=new hs;Ie.setFromCamera(new Nt(2*(be.clientX-Ge.left)/Ge.width-1,1-2*(be.clientY-Ge.top)/Ge.height),t);let T=Ie.intersectObjects([c,f,l].filter(A=>A?.visible),!0)[0];T&&n.dispatchEvent(new CustomEvent("pick",{detail:T.object===f?1:T.object.parent===c?0:2}))});let j,Z,xe,de,ve,K="scene",J=[],q=new ee,$=150,ae,fe,we,Ae,Ce=!1,Ye,$e=12683846,G=1516327;function Mt(be,Ge,Ie){xe=be,de=Ge,Ye=Ie,bd(c);let T=new Vn;T.setAttribute("position",new Ln(Ge.points,3)),T.setIndex(new Ln(Ge.indices,1));let A=T.toNonIndexed();A.computeVertexNormals(),T.dispose();let Q=new Rt(Ie),le=[],ye=A.attributes.position;for(let De=0;De<ye.count;De+=3){let Fe=be.planar||[De,De+1,De+2].every(st=>Math.hypot(ye.getY(st),ye.getZ(st))>be.radius*.998)||[De,De+1,De+2].every(st=>Math.abs(ye.getX(st))>be.length/2-.001)||[De,De+1,De+2].every(st=>ye.getY(st)<.001),Oe=Q.clone().multiplyScalar(Fe?1.38:.055);for(let st=0;st<3;st++)le.push(Oe.r,Oe.g,Oe.b)}A.setAttribute("color",new mn(le,3));let ge=_d(16777215,.34,.54);ge.vertexColors=!0,ge.envMapIntensity=.48,wl(c,A,ge,[0,0,0]),be.planar&&(A.userData.assembled=ye.array.slice())}function pt(be,Ge,Ie,T){(Ge!==de||Ye!==T.finish)&&Mt(be,Ge,T.finish),ve=Ie,ve.references=T.references,K=T.view,S.fixed=K==="shadow"||K==="sun",Ce=T.explode,bd(u);let A=be.radius,Q=be.length,le=[[1,0,0],[0,1,0],[0,0,1]].map(he=>Kn(Ie.forward(he)));c.quaternion.setFromRotationMatrix(new Jt().makeBasis(...le));let ye=le[0].y>=0?-1:1,ge=Math.min(...[0,1].map(he=>he*le[1].y))-Math.abs(le[2].y),De=JSON.stringify([T.receiver,le,Q]);if(E=T.follow,M!==De&&(f&&e.remove(f),g?.dispose(),f=null,g=_l(T.receiver,be,Ie),M=De,g)){let he=ze=>Ie.inverse(ze);(g.vertices.some(ze=>{let[ct,xt,et]=he(ze);return Math.abs(ct)<Q/2&&xt>=0&&Math.hypot(xt,et)<A})||T.receiver.r<=A&&["coax","spiral"].includes(T.receiver.kind))&&(g.warning="Posible intersecci\xF3n con el cuerpo. Revisa las holguras."),f=new Xt(g.g,[p,T.receiver.material===ps?x:v]),e.add(f),v.color.set({Cer\u00E1mica:15851448,[ia]:16184558,Lat\u00F3n:12158786,Madera:7815977,Aluminio:8426388,[ps]:1317146}[T.receiver.material]),v.transparent=p.transparent=T.receiver.finish==="Transl\xFAcido",v.opacity=p.opacity=v.transparent?.65:1,v.roughness=T.receiver.finish==="Mate"?.84:.32,v.metalness=["Cer\xE1mica",ia].includes(T.receiver.material)?.05:.52}let Fe=JSON.stringify([be.planar,be.separation,be.curved,be.arc,be.bend,be.edge,le,Q,A,T.post,T.gap,T.lift,T.lat,T.polar.forward([1,0,0]),T.polar.forward([0,1,0]),T.receiver,T.mounts,T.indexAngle,Ce]);if(Fe!==Z){bd(l);let he=mp(T.polar),Me=(ze,ct)=>gp(gd(T.lib,be,T.gap,T.post+T.lift+ze,0,he.lat,!1,he.index,ct),be,Ie,T.polar,he.lat,he.turn);j=vp(T.lib,be,Ie,g,de,Me,T.mounts),g&&T.mounts&&(j.arms?j.arms.length!==4:j.mounts?.length!==2)&&(g.warning="Sujeci\xF3n incompleta. Ajusta la posici\xF3n o la elevaci\xF3n antes de fabricar.");for(let ze of j.parts){let ct=new Vn;ct.setAttribute("position",new mn(ze.mesh.vertices.flat(),3)),ct.setIndex(ze.mesh.faces.flat());let xt=ct.toNonIndexed();xt.computeVertexNormals(),ct.dispose();let et={Lat\u00F3n:$e,Aluminio:2372408,"Resina opaca":2372408,[ia]:16184558,Bronce:11959875,Acero:11188412}[ze.material]||G;wl(l,xt,_d(et),ze.dir.map(Dt=>Ce?Dt*9:0))}Z=Fe}let Oe=Kn([0,j.H+8,0]);l.position.copy(Oe),fe=Oe.clone().add(Kn(j.center));let st=fe.y;if(c.position.copy(fe),f&&(f.position.copy(fe),Ce&&(f.position.z+=A*2)),be.planar){let he=c.children[0].geometry,Me=he.attributes.position;if(he.userData.expanded!==Ce){let ze=he.userData.assembled;for(let ct=1;ct<ze.length;ct+=3)Me.array[ct]=ze[ct]+(Ce&&ct>=3*de.split?A*.7:0);Me.needsUpdate=!0,he.computeBoundingSphere(),he.userData.expanded=Ce}}else Ce&&c.position.addScaledVector(le[0],10);if(a.position.copy(Kn(Ie.world)).multiplyScalar(200),a.intensity=Ie.alt>0?3.5:0,e.updateMatrixWorld(!0),J=[...c.children,...l.children].map(nb),f){let he=f.geometry.attributes.position.clone().applyMatrix4(f.matrixWorld).array;J.push({points:he,indices:f.geometry.index.array,color:v.color,wall:!0}),Sp(g,J,Ie,fe,d,T.fast,xd(be,Ie,fe)),h.needsUpdate=!0}if(f&&E&&S.auto&&K==="scene"&&Ie.alt>0&&!be.seasonal){let he=Kn(Ie.world).addScaledVector(le[0],-Kn(Ie.world).dot(le[0])).normalize(),Me=Ie.world[2]>0?-1:1;w=T.fast&&w?Ml(Me,w-.12,w+.12):Me;let ze=he.applyAxisAngle(le[0],48*w*Math.PI/180);ze.y+=.35,ze.normalize(),S.yaw=Math.atan2(ze.x,ze.z),S.pitch=Ml(Math.asin(ze.y),.3,1.3)}let Se=Kn(Ie.world),He=he=>he.clone().addScaledVector(Se,-he.y/Se.y);ae=Ie.alt>.5?He(fe):new ee;let ot=new pi;for(let he of[fe,ae,new ee,Oe])ot.expandByPoint(he);let Je=new pi;for(let he of[-Q/2,Q/2])for(let Me of[-A,A]){let ze=fe.clone().addScaledVector(le[0],he).addScaledVector(le[2],Me);ot.expandByPoint(ze),ot.expandByPoint(ze.clone().addScaledVector(le[1],A)),Ie.alt>2&&Je.expandByPoint(He(ze))}Ie.alt>2&&ot.union(Je),q=ot.getCenter(new ee);let Ue=ot.getSize(new ee);if($=Math.max(Ue.x,Ue.z,Ue.y,Q)*1.09,K==="detail"&&(q=fe.clone().addScaledVector(le[1],A*.4),$=Q*1.1),K==="shadow"&&Ie.alt>2){q=ae.clone();let he=Je.getSize(new ee);$=Math.max(he.x,he.z,A*2)*1.12}if(Ae=q.clone(),Ae.y=0,we=$*2.45,K==="scene"&&(q=fe.clone().multiplyScalar(.5),$=Math.max(Q*2,st*2),Ae=q.clone(),Ae.y=0,we=Math.max($*3.2,...Ie.references.filter(he=>he.alt>=12).map(he=>2.35*(st+Q/2+A)/he.world[1]))),K==="scene"&&E&&!f&&Ie.alt>0&&(Ae.copy(ae).multiplyScalar(.5),Ae.y=0,we=Math.max(we,2.4*ae.length()+Q*2),$=Math.max($,ae.length())),K==="scene"&&f&&(we=Math.max(we,Math.max(...g.vertices.map(he=>Kn(he).length()))*3)),T.rays&&Ie.alt>0&&!Ce){let he=0,Me=0;for(let ze of be.cells){let ct=gr(be,ze,Ie.local);if(ct.open?he>=16:Me>=5)continue;ct.open?he++:Me++;let xt=fe.clone().add(Kn(Ie.forward([ze.x,ze.y||0,ze.z]))),et=ct.open&&g?.trace(xt.clone().sub(fe),Se.clone().negate()),Dt=et?et.point.clone().add(fe):ct.open?He(xt):xt,zt=xt.clone().addScaledVector(Se,ct.open?A*2.35:ct.end/Math.max(.001,Ie.local[1])),ln=new Fa(new Vn().setFromPoints([zt,Dt]),new Ks({color:ct.open?16760392:16736328,transparent:!0,opacity:.8,depthTest:!1}));ln.renderOrder=5,u.add(ln),ct.open&&wl(u,new ul(.31,8,6),new oi({color:16757557}),Dt)}}let ft=T.fast;U=ft?Math.round(R*2/3):R,D.width!==U&&(k.dispose(),D.width=D.height=U);let We=ft?1:7,At=Ie.alt>0?Rp(J,Ie.world,U,we,Ae.x,Ae.z,We):null,X=Ie.alt>0&&!f?Rp([xd(be,Ie,fe)],Ie.world,U,we,Ae.x,Ae.z,1):null,Xe=C.createImageData(U,U),ce=Xe.data,_e=327;for(let he=0;he<U*U;he++){let Me=he%U/U-.5,ze=Math.floor(he/U)/U-.5;_e=_e*16807%2147483647;let ct=(_e/2147483647*7-3.5)*Ml((.5-Math.max(Math.abs(Me),Math.abs(ze)))*22,0,1),xt=At?1-At[he]/We:0,et=(At?1:0)+Ml((.5-Math.max(Math.abs(Me),Math.abs(ze)))*22,0,1)*(xt-(At?1:0)+.012*Math.sin(75*Me+12*ze)),Dt=X?.[he]?Ur.signal:Ur.table;for(let zt=0;zt<3;zt++)ce[4*he+zt]=Ur.shadow[zt]+(Dt[zt]-Ur.shadow[zt])*et+ct*.35;ce[4*he+3]=255}return C.putImageData(Xe,0,0),k.wrapS=k.wrapT=ir,b.position.copy(Ae),b.scale.set(we,we,1),e.background.set(Ie.alt>0?1777697:790545),k.needsUpdate=!0,ht(),{receptor:g,height:st,check:g&&!T.fast?ra(g,be,Ie):null}}function ht(){if(V.visible&&[c,f,l][H]&&V.setFromObject([c,f,l][H]),!xe||!n.clientWidth||!n.clientHeight)return;if(K==="flat"&&g){let Je=document.getElementById("unfold");Je.width=d.width,Je.height=d.height,Je.getContext("2d").drawImage(d,0,0),Je.style.aspectRatio=g.width+"/"+g.height;return}let be=n.clientWidth,Ge=n.clientHeight,Ie=be/Ge,{yaw:T,pitch:A}=S,Q=new ee(Math.sin(T)*Math.cos(A),Math.sin(A),Math.cos(T)*Math.cos(A));K==="shadow"&&Q.set(0,1,1e-5),K==="sun"&&(Q=Kn(ve.world)),b.visible=K!=="sun",t.up.set(0,1,0),K==="shadow"&&t.up.set(...xe.seasonal?[-1,0,0]:[0,0,-1]),t.position.copy(q).addScaledVector(Q,$*3),t.lookAt(q),t.updateMatrixWorld();let le=new pi,ye=new ee,ge=Kn(ve.world),De=Je=>le.expandByPoint(Je.clone().applyMatrix4(t.matrixWorldInverse));for(let Je of J.slice(0,K==="detail"||K==="shadow"?1:J.length)){let Ue=Je.points;for(let ft=0;ft<Ue.length;ft+=3)ye.fromArray(Ue,ft),K!=="shadow"&&De(ye),K==="scene"&&E&&!f&&ve.alt>2&&De(ye.clone().addScaledVector(ge,-ye.y/ge.y)),K==="shadow"&&ve.alt>2&&De(ye.addScaledVector(ge,-ye.y/ge.y))}if(K==="scene"&&!f)for(let Je of E?[ve]:ve.references.slice(0,1)){if(Je.alt<=(E?0:12))continue;let Ue=Kn(Je.world),ft=J[0].points;for(let We=0;We<ft.length;We+=3)ye.fromArray(ft,We),De(ye.addScaledVector(Ue,-ye.y/Math.max(Ue.y,.045)))}le.isEmpty()&&De(q);let Fe=le.getSize(new ee),Oe=le.getCenter(new ee),st=Math.min(48,be*.15),Se=globalThis.solarFrame(be-st,Ge,Fe.x,Math.max(xe.radius*1.6,Fe.y),1.12)/S.magnify,He=Oe.x-(S.panX-st/2)*Se/Ge,ot=Oe.y+S.panY*Se/Ge;if(Object.assign(t,{left:He-Se*Ie/2,right:He+Se*Ie/2,top:ot+Se/2,bottom:ot-Se/2}),t.updateProjectionMatrix(),t.updateMatrixWorld(),f&&(f.visible=K!=="shadow"),c.visible=l.visible=K!=="shadow",u.visible=K==="scene",i)i.setPixelRatio(S.active.size?1:Math.min(devicePixelRatio,2)),i.setSize(be,Ge,!1),i.render(e,t);else{n.width=be,n.height=Ge;let Je=he=>{let Me=he.project(t);return[(1+Me.x)*be/2,(1-Me.y)*Ge/2,Me.z]},Ue=(he,Me)=>Je(Ae.clone().add(new ee(he,0,Me))),[ft,We]=Ue(-we/2,-we/2),[At,X]=Ue(we/2,-we/2),[Xe,ce]=Ue(-we/2,we/2);if(r.fillStyle=ve.alt>0?"#1b2021":"#0c1011",r.fillRect(0,0,be,Ge),r.save(),r.setTransform(At-ft,X-We,Xe-ft,ce-We,ft,We),b.visible&&r.drawImage(D,0,0,1,1),r.restore(),K==="shadow")return;let _e=[];for(let{points:he,indices:Me,color:ze,wall:ct}of J){let xt=[];for(let et=0;et<he.length;et+=3)xt.push(Je(new ee().fromArray(he,et)));for(let et=0;et<Me.length;et+=3){let[Dt,zt,ln]=[xt[Me[et]],xt[Me[et+1]],xt[Me[et+2]]];if((zt[0]-Dt[0])*(ln[1]-Dt[1])>(ln[0]-Dt[0])*(zt[1]-Dt[1]))continue;let ci=new nr(...[0,1,2].map(Cn=>new ee().fromArray(he,Me[et+Cn]*3))).getNormal(new ee);if(ct&&et<g.inner.length*3){let Cn=g.g.attributes.uv,yi=[Me[et],Me[et+1],Me[et+2]].map(_i=>[Cn.getX(_i)*d.width,(1-Cn.getY(_i))*d.height]);_e.push([Dt,zt,ln,Dt[2]+zt[2]+ln[2],yi]);continue}_e.push([Dt,zt,ln,Dt[2]+zt[2]+ln[2],(he===J[0].points?new Rt(Ye):ze.clone()).multiplyScalar(.45+Math.max(0,ci.dot(Kn(ve.world)))).getStyle()])}}for(let[he,Me,ze,,ct]of _e.sort((xt,et)=>et[3]-xt[3])){if(Array.isArray(ct)){let yi=function(xn){let dr=((Me[xn]-he[xn])*(ci-et)-(ze[xn]-he[xn])*(zt-et))/Cn,Di=((ze[xn]-he[xn])*(Dt-xt)-(Me[xn]-he[xn])*(ln-xt))/Cn;return[dr,Di,he[xn]-dr*xt-Di*et]},[[xt,et],[Dt,zt],[ln,ci]]=ct,Cn=(Dt-xt)*(ci-et)-(ln-xt)*(zt-et),_i=yi(0),bi=yi(1);r.save(),r.beginPath(),r.moveTo(he[0],he[1]),r.lineTo(Me[0],Me[1]),r.lineTo(ze[0],ze[1]),r.closePath(),r.clip(),r.setTransform(_i[0],bi[0],_i[1],bi[1],_i[2],bi[2]),r.drawImage(d,0,0),r.restore();continue}r.fillStyle=r.strokeStyle=ct,r.lineWidth=.55,r.beginPath(),r.moveTo(...he.slice(0,2)),r.lineTo(...Me.slice(0,2)),r.lineTo(...ze.slice(0,2)),r.closePath(),r.fill(),r.stroke()}if(u.visible)for(let he of u.children.filter(Me=>Me.isLine)){let Me=he.geometry.attributes.position;r.strokeStyle=he.material.color.getStyle(),r.beginPath();for(let ze=0;ze<2;ze++)r.lineTo(...Je(new ee().fromBufferAttribute(Me,ze)).slice(0,2));r.stroke()}}}return{update:pt,state:S,draw:ht,webgl:!!i,get kit(){return j},get receiver(){return g},surface:d}}var Sl,Ip,O=n=>document.getElementById(n),Up=n=>document.querySelector(n),Dn=n=>[Math.floor(n/60),n%60].map(e=>String(e).padStart(2,"0")).join(":"),Lp=n=>Math.round(n*100)+" %",ib=["75557","26227","71747","71717","55711","74717","74757","71111","75757","75717","01010"];function rb(n){return Array.from({length:5},(e,t)=>Array.from(n).flatMap(i=>{let r=ib[i===":"?10:+i][t];return i===":"?[+r,0]:[r>>2,r>>1&1,r&1,0]}).slice(0,-1))}function sb(n){let e=[[14,17,19,21,25,17,14],[4,12,4,4,4,4,14],[14,17,1,2,4,8,31],[30,1,1,14,1,1,30],[2,6,10,18,31,2,7],[31,16,30,1,1,17,14],[6,8,16,30,17,17,14],[31,17,2,4,8,8,8],[14,17,17,14,17,17,14],[14,17,17,15,1,2,12],[0,4,4,0,4,4,0]];return Array.from({length:7},(t,i)=>Array.from(n).flatMap(r=>{let s=e[r===":"?10:+r][i];return[4,3,2,1,0].map(a=>s>>a&1).concat(0)}).slice(0,-1))}function El(n,e,t,i){if(i?.startsWith("Micro"))return ql(n,i==="MicroPlus");let r=document.createElement("canvas");r.width=e,r.height=t;let s=r.getContext("2d");s.font="bold "+(t-1)+"px "+(i==="Serif"?"Georgia":i==="Typewriter"?"monospace":"Arial"),s.textAlign="center",s.textBaseline="middle",s.fillText(n,e/2,t/2,e-1);let a=s.getImageData(0,0,e,t).data;return Array.from({length:t},(o,c)=>Array.from({length:e},(l,u)=>+(a[4*(c*e+u)+3]>85)))}var Ad=n=>n.map(e=>O("font").value==="Digital"?rb(Dn(e)):O("font").value==="Typewriter"?sb(Dn(e)):El(Dn(e),31,13,O("font").value)),Li=SunIdentity,Al=Li.route(),It=Al.family==="ring"?Li.last("digital"):Al.mode,Lt=Al.family==="planar",aa=!1,ut=n=>Number(O(n).value),Dl=new URL(".",document.currentScript.src);Li.mount(It,Lt);O("date").value=new Date().toISOString().slice(0,10);fh();ap();_p();Ch(O);jd(O);O("matrix").insertAdjacentHTML("beforeend",'<div id="plates" class="pair"><label>Forma de las l\xE1minas<select id="shape"><option value="flat">Planas</option><option value="curved">Curvas</option></select></label><label id="arcLabel">Arco<select id="arc"><option value="auto">Autom\xE1tico</option>'+[...no].reverse().map(n=>'<option value="'+n+'">'+n+"\xB0</option>").join("")+'</select></label><label>Separaci\xF3n \xB7 mm<input id="separation" type="number" step="any" min=".2" max="40" value="4" required></label><label>Espesor \xB7 mm<input id="foil" type="number" step="any" min=".025" max="3" value=".1" required></label><small>Distancia entre caras hom\xF3logas. El hueco libre es la separaci\xF3n menos un espesor.</small></div>');O("matrix").insertAdjacentHTML("beforeend",'<input type="hidden" id="sequenceData">');var Tl=[...document.querySelectorAll("input:not([type=file]):not([type=range]),select,textarea")].filter(n=>n.id&&n.id!=="variant"),xs=()=>Object.fromEntries(Tl.map(n=>[n.id,n.value])),Dp=xs(),Cl,Td;function qi(n){for(let e of Tl)typeof n?.[e.id]=="string"&&(e.value=n[e.id])}var ab=["lat","lon","city","zone","date","locality","elev"],Md=()=>Lt&&O("shape").value==="curved",Np=()=>(Lt?"planar.":"")+It;function Fp(n){if(!(n&&("screenSize"in n?["3.4","2.6","2"].includes(n.screenSize):n.receiver==="off")))return n;let t=["screenSize","mounts",..."screenSize"in n?n.surface===ps?["surface"]:[]:["receiver","surface","sheen"]];return Object.fromEntries(Object.entries(n).filter(([i])=>!t.includes(i)))}function Op(){Cl=(Lt?"sunmagic.planar.3.":"sunmagic.3.")+It;let n=It==="digital";qi(Dp),O("font").value=It==="poem"?"MicroPlus":Lt||It==="custom"?"Micro":"Digital",O("count").value=n?19:It==="video"?7:3,O("center").value=n?"13:00":"12:00",O("width").value=Lt?.24:n?.66:It==="calendar"?.64:.52,O("webMin").value=n&&!Lt?Dp.webMin:.4,O("program").value="custom",Td=xs();try{let i=JSON.parse(localStorage.getItem(Cl));qi(Fp(i)),qi(JSON.parse(localStorage.getItem("solar.place.3")))}catch{}document.body.dataset.family=Lt?"planar":"digital";let e={digital:"Dise\xF1a un reloj de luz y comprueba la separaci\xF3n entre cifras.",video:"Convierte el movimiento en una secuencia de luz.",picture:"Proyecta im\xE1genes de alto contraste a distintas horas.",poem:"Escribe un verso para cada posici\xF3n del Sol.",calendar:"Compara las proyecciones en los solsticios y equinoccios.",custom:"Edita la matriz o importa tus propios fotogramas."},t=O("defaults");Li.refresh(document.body.dataset.family,It,e[It]),t.textContent="Restaurar modelo",O("variant").parentElement.after(t),document.title=(Lt?"SunPlanar \xB7 ":"")+Li.program(It)+" \xB7 Taller solar"}Op();function kp(){try{let n=JSON.parse(localStorage.getItem(Cl))?.blocked;return Number.isInteger(n)?n:-1}catch{return-1}}var gn=Pp(O("scene"));O("render").textContent=gn.webgl?"WebGL 2":"Canvas 3D";var Bt,qa=0,Cd=[],Xa,Te,xi,cr,Ii,Ft,Wi,Un,Rl,Pl,vn=!1,rn=kp(),Pi="scene",an=0,wd="",wn,ja,gs=n=>O(n).getAttribute("aria-pressed")==="true",qn=(n,e)=>O(n).setAttribute("aria-pressed",String(e));function Hn(){clearTimeout(Rl),Rl=null,O("play").textContent="\u25B6 Simular"}function la(){cancelAnimationFrame(Pl),Pl=null,qn("spin",!1)}function Ya(n){vn=!1,qa++,Hn(),O("status").hidden=!1,O("status").textContent=n,O("scene").hidden=!xi,xi&&(O("status").textContent+=" \xB7 Vista del \xFAltimo dise\xF1o v\xE1lido. Exportaci\xF3n suspendida."),O("fit").disabled=!0,O("strip").replaceChildren();for(let e of["play","export","audit","block","save","auto","minute"])O(e).disabled=!0}var Xi=()=>O("program")?.value==="dual",Or=()=>({m:Te,mesh:xi,frames:cr,times:Xi()&&Ft?[...Ft.slice(0,-1),...Ft.map(n=>n+360)]:Ft,position:Xn,target:oa,lib:Xa,sun:wn,viewer:gn,valid:vn,minute:Un,mode:It,center:Ii,step:Wi});op(Or,Tn,Nr,ra);var ob=bp(Or,Nr),lb=ph(Or,Tn),Pt,ur,vs;function ms(){if(O("sequenceData").value)return JSON.parse(O("sequenceData").value);let n=O("date").value,e=n.slice(0,4),t=ut("count"),i=parseInt(O("interval").value),r=Array.from({length:t},(a,o)=>O("center").valueAsNumber/6e4+(o-(t-1)/2)*i),s=It==="digital"?Ad(r):It==="poem"?ao[0].split(`
`).map(a=>El(a,48,14,"MicroPlus")):It==="calendar"?["-23","0","+23"].map(a=>El(a,17,5,"Micro")):It==="custom"?[ql("SOL",!1)]:r.map((a,o)=>oo(It,0,o/Math.max(1,t-1)));return{date:n,n:t,step:i,center:O("center").value,kind:It==="calendar"?"point":"series",type:It==="digital"?"clock":"custom",preset:O("program").value,font:O("font").value,base:s,art:{},points:It==="calendar"?["12-21","03-20","06-21"].map(a=>({date:e+"-"+a,hour:"12:00",duration:0})):[{date:n,hour:O("center").value,duration:0}]}}function Sd(n,e=0){let t=Yi(n),i=O("font").value;O("font").value=n.font;let r=n.type==="clock"?Ad(t.map(u=>u.t+e)):n.base;O("font").value=i;let s=t.map((u,d)=>!e&&n.art[d]||r[d%r.length]),a=n.font.startsWith("Micro")&&Object.keys(n.texts||{}).length,o=O("resolution").value==="native",c=o?Math.max(...s.map(u=>u[0].length)):ut("mx"),l=o?Math.max(...s.map(u=>u.length)):ut("my");if(!(c>=2&&c<=256&&l>=2&&l<=64))throw Error("Revisa la resoluci\xF3n");if(a&&s.some((u,d)=>n.texts[d]!=null&&(u.length>l||u[0].length>c)))throw Error("La matriz recorta letras. Elige resoluci\xF3n Original o aumenta columnas y filas.");return s.map((u,d)=>o||a&&n.texts[d]!=null?Xd(u,c,l):Mh(u,c,l))}function Rd(n){let e=go(n,ut("lat"));O("sequenceData").value=JSON.stringify(n),O("program").value=e.point?"custom":n.preset,O("font").value=n.font,O("center").value=Dn(e.center),O("count").value=e.slots.length,O("interval").value=n.step+" min",O("designDelta").value=e.slots[0].delta.toFixed(3)}function Bp(n){vn&&(Hn(),n.date!==O("date").value?(O("date").value=n.date,Un=n.t,Tn(!1)):Qn(n.t))}var Fr=Eh(Np(),Sd,async n=>{let e=xs(),t=rn;Rd(n),O("date").value=Yi(n)[0].date,rn=-1;let i=an+1;if(await Tn(),an!==i)return!1;if(!vn){let r=O("status").textContent;throw qi(e),rn=t,await Tn(!1),Error(r.split(" \xB7 Vista")[0])}return!0},Bp,ms,(n,e)=>El(n,Math.min(128,Math.max(32,n.length*7)),14,e==="Digital"?"Sans":e));function $a(n=!1){let e=ms();Rd(e),Fr.recover(e,n)}$a(!0);function Pd(){ur?.terminate(),ur=null,vs?.(Error("C\xE1lculo cancelado")),vs=null}var li=jl(It,Dl,()=>{++an,Pd(),Tn(!1,!0)},()=>{vn&&Qn(Un)});function cb(n){return new Promise((e,t)=>{ur??(ur=new Worker(new URL("worker.js?v=070",Dl))),vs=t,ur.onmessage=({data:i})=>{vs=null,i.error?t(Error(i.error)):e(i.mesh)},ur.onerror=i=>{vs=null,ur.terminate(),ur=null,t(Error(i.message||"Motor no disponible"))},ur.postMessage(n)})}async function Tn(n=!0,e=!1){if(!Xa)return;O("fit").disabled=!1;let t=++an;if(vs&&Pd(),li.idle(),e){if(!Sl){Ya("C\xE1lculo cancelado. Pulsa Aplicar para reintentar."),O("generate").disabled=!1;return}qi(Sl),rn=Ip}Hn(),clearTimeout(ja),O("report").textContent="";try{for(let u of Tl)u.removeAttribute("aria-invalid");let i=Tl.find(u=>!u.closest("[hidden]")&&!["col","row"].includes(u.id)&&!u.checkValidity());if(i){i.setAttribute("aria-invalid","true");for(let u=i.parentElement;u;u=u.parentElement)u.tagName==="DETAILS"&&(u.open=!0);throw Error((i.labels?.[0]?.firstChild.textContent.trim()||i.id)+" \xB7 "+(i.value||"vac\xEDo")+" \xB7 "+(i.min&&i.max?"Admite "+i.min+" a "+i.max+". "+i.validationMessage:i.validationMessage))}let r=ms();Pt=go(r,ut("lat")),Ii=Pt.center,aa=Pt.calendar,Wi=+r.step,Ft=Pt.slots.map(u=>u.t);let s=Ft.length;if(!Pt.point&&(s-1)*Wi>=720)throw Error("La ventana debe ser inferior a doce horas para recibir luz frontal.");if(Pt.point&&Pt.slots.some((u,d)=>Pt.slots.slice(0,d).some(h=>Math.hypot(u.delta-h.delta,(u.t-h.t)/4)<.01)))throw Error("Dos fotogramas tienen la misma direcci\xF3n solar.");if(O("tracking").value==="auto"&&(O("trim").value=(Pt.point?Pt.tilt:Xr(Kt(O("date").value),(s-1)*Wi/2)).toFixed(2)),ga(O("date").value,Ii,ut("lon"),O("zone").value),cr=Sd(r),Xi()){let u=Sd(r,360);cr=cr.map((d,h)=>d.map((p,v)=>[...p,0,0,...u[h][v]]))}li.dimensions(cr[0]);let a=ut("webMin"),o=O("lockD").value==="yes",c=Lt?{d:ut("diam"),w:ut("width")}:Ah(cr[0].length,ut("diam"),ut("width"),ut("ratio"),a,o,O("lockW").value==="yes");if(o&&c.d>ut("diam")+1e-8)throw Error("Di\xE1metro fijo insuficiente. Usa al menos "+Math.ceil(c.d*100)/100+" mm o reduce filas.");o||(O("diam").value=Math.ceil(c.d*1e4)/1e4),O("width").value=Math.max(.05,c.w),li.dimensions(cr[0]);let l=JSON.stringify([a,cr,Pt.slots,Pt.point,Lt,O("shape").value,O("arc").value,ut("separation"),ut("foil"),ut("diam"),ut("width"),Wi,rn,ut("ratio"),ut("designDelta")]);if(l!==wd){let u=$l(cr,ut("diam")/2,ut("width"),Wi,aa,rn);if(Lt)dh(u,Pt,ut("separation"),ut("foil"),a,O("shape").value,O("arc").value);else{Pt.point?Sh(u,Pt):Jl(u,Pt.slots[0].delta,Wi),u.seasonal=aa;let h=ut("ratio")/100;u.axial*=h,u.slot=Math.min(u.slot*h,u.axial-a),u.length=u.cols*u.axial+u.radius*.44;for(let p of u.columns)p.x*=h;for(let p of u.cells)p.x*=h;if(u.width>=u.pitch*.96)throw Error("Las ranuras se unen en la salida. Reduce su anchura o aumenta el di\xE1metro.")}if(u.columns.reduce((h,p)=>h+p.cuts.length,0)>8500)throw Error("M\xE1s de 8500 conductos. Reduce los estados o la resoluci\xF3n.");vn=!1;for(let h of["play","save","export","generate","fit","auto","audit","minute"])O(h).disabled=!0;li.busy(Lt?"Calculando las dos l\xE1minas":"Generando "+u.columns.reduce((h,p)=>h+p.cuts.length,0)+" conductos");let d=await cb(u);if(t!==an)return;xi=d,Te=u,wd=l}ub();for(let[u,d]of[["col",Te.cols],["row",Te.rows]])O(u).max=d,O(u).value=Math.max(1,Math.min(d,Math.round(ut(u))||1));Bt=th(ut("lat"),Kt(O("date").value)),O("minute").min=Bt.start,O("minute").max=Bt.end,O("rise").textContent=Bt.kind==="normal"?"\u2191 "+Dn(Bt.start):Bt.kind==="day"?"D\xEDa polar":"Noche polar",O("set").textContent=(Bt.kind==="normal"?"\u2193 ":"")+Dn(Bt.end),O("minute").disabled=O("play").disabled=!1,O("strip").replaceChildren();for(let[u,d]of Or().times.entries()){let h=document.createElement("button");h.textContent=(Pt.point?Pt.slots[u].date.slice(5)+" \xB7 ":"")+Dn(d),h.disabled=!Pt.point&&(d<Bt.start||d>Bt.end||Bt.kind==="night"),h.onclick=()=>{Hn(),Pt.point?Bp(Pt.slots[u]):Qn(d)},O("strip").append(h)}O("span").textContent=Te.cols+" \xD7 "+Te.rows+" celdas \xB7 "+Dn(Ft[0])+" \u2013 "+Dn(Ft[s-1]+(Xi()?360:0)),O("size").textContent=O("dimensions").textContent=Te.length.toFixed(1)+" \xD7 "+(2*Te.radius).toFixed(1)+" \xD7 "+(Te.curved?Te.separation+Te.thickness+Te.bend*(1-Math.cos(Te.edge)):Lt?Te.separation+Te.thickness:Te.radius).toFixed(2)+" mm \xB7 Tabique "+(Lt?Te.web:Te.axial-Te.slot).toFixed(2)+(Te.curved?" mm \xB7 Arco "+Te.arc+"\xB0 \xB7 Radio interior "+Te.bend.toFixed(1):"")+" mm \xB7 "+(xi.volume/1e3).toFixed(1)+" cm\xB3",O("status").textContent="",O("status").hidden=!0,O("scene").hidden=!1;for(let u of["play","export","audit","block","save","auto","minute"])O(u).disabled=!1;if(vn=!0,lb(),Fr.refresh(),li.sync(Te),Id(),Lt){let u=Te.curved?50*Te.thickness/Te.bend:0,d=[Te.missed?.length?Te.missed.length===1?"1 hora incompleta":Te.missed.length+" horas incompletas":"",u>1?"l\xE1mina r\xEDgida para curvar":"",Te.web<ut("wallLimit")?"tabique fino":"",Te.width<ut("detailLimit")?"abertura peque\xF1a":"",Te.merged?Te.merged+" ventanas unidas":""].filter(Boolean);O("risk").textContent=d.length?"\u26A0 Revisar \xB7 "+d.join(" \xB7 "):"L\xE1minas \xB7 revisar tolerancias",O("buildAdvice").textContent=O("exportAdvice").textContent="Dos l\xE1minas de "+Te.thickness+" mm. Hueco libre "+(Te.separation-Te.thickness).toFixed(3)+" mm. Abertura "+Te.width+" mm. Tabique m\xEDnimo de dise\xF1o "+Te.web.toFixed(3)+" mm. "+(Te.curved?"Radio interior "+Te.bend.toFixed(1)+" mm. Se cortan en plano, con "+Te.spans.back.toFixed(1)+" mm de desarrollo la entrada y "+Te.spans.front.toFixed(1)+" mm la salida, y se curvan al meterlas en el marco. "+(u>1?"Con este grosor se estiran un "+u.toFixed(1)+" % al curvarlas. Usa una l\xE1mina m\xE1s fina o imprime el modelo 3D. ":"El modelo STL ya sale curvado. "):"")+"Comprueba el ancho de corte y las fugas antes de fabricar."}else Yd(O,Te);ob(),Cd=[],mb(++qa),Qn(n?Ft[Pt.point?0:Math.floor(s/2)]:Un??Ii),Sl=xs(),Ip=rn;try{localStorage.setItem(Cl,JSON.stringify({...xs(),blocked:rn})),localStorage.setItem("solar.place.3",JSON.stringify(Object.fromEntries(ab.map(u=>[u,O(u).value]))))}catch{}}catch(i){if(t!==an)return;Ya(i instanceof RangeError?"Revisa fecha y zona horaria.":i.message)}finally{t===an&&(li.idle(),O("generate").disabled=!1,O("fit").disabled=!vn)}}var Xn=(n,e)=>Wr(ut("lat"),e,n,Ii+(Xi()&&n>=720?360:0),ut("trim"),aa,ut("offset"));function ub(){if(O("receiver").value!=="screen")return;let n=Kt(O("date").value),e=[];if(Pt.point)for(let i of Pt.slots)e.push({s:Xn(i.t,i.delta),label:i.date.slice(8)+"/"+i.date.slice(5,7),major:!0,program:!0});else{for(let i of Ft)e.push({s:Xn(i,n),label:Dn(i),major:i%60===0||Ft.length<8,program:!0});for(let i=Math.ceil(Ft[0]/60)*60;i<=Ft.at(-1);i+=60)Ft.includes(i)||e.push({s:Xn(i,n),label:Dn(i),major:!0})}let t=sp({m:Te,marks:e,scale:ut("screenSize"),color:O("surface").value===ps?"#e9d9b4":void 0,titles:[Pt.point?"D\xCDA / MES":"HORA SOLAR","LATITUD "+ut("lat").toFixed(1).replace(".",",")+"\xB0"]});if(t){O("radius").value=t.r,O("aperture").value=t.arc,O("envelope").value=JSON.stringify(t.profile),O("marks").value=JSON.stringify(t.art);for(let i of["rx","ry","rz","tilt"])O(i).value=0}}var oa=(n,e)=>Pt.point?wh(Pt,n,e):aa?e<-11.72?0:e>11.72?2:1:Math.round((n-(Xi()&&n>=720?360:0)-Ft[0])/Wi);function db(n=!1){if(vn){Pi==="shadow"&&O("receiver").value!=="off"&&(Pi="flat",qn("shadow",!1),qn("flat",!0)),Pi==="flat"&&O("receiver").value==="off"&&(Pi="scene",qn("flat",!1),qn("sceneView",!0)),O("scene").hidden=!1;let e=gn.update(Te,xi,wn,{receiver:yd(),indexAngle:-(Ii-720)/4+ut("offset"),mounts:O("mounts").value==="yes",lib:Xa,lat:ut("lat"),post:ut("post"),gap:ut("clearance"),polar:aa?wn:Wr(ut("lat"),0,720,Ii+(Xi()&&Un>=720?360:0),0,!1,ut("offset")),follow:gs("follow"),view:Pi,references:[720,Ii].map(t=>Xn(t,Kt(O("date").value))),fast:n,rays:gs("rays"),explode:gs("explode"),lift:ut("lift"),finish:O("finish").value});Ep(e,Pi==="flat")}}function Qn(n,e=!1){if(!vn)return;Un=n=Math.min(Bt.end,Math.max(Bt.start,Math.round(n))),O("minute").value=n;let t=O("date").value,i=Kt(t);wn=Xn(n,i);let r=zp(n,i),s=ni(Te,wn,r,!e);Th(Te,r,s,Ed),O("state").textContent=pb[mr(wn,s,r>=0)],Ll(),Up("output").textContent=Dn(n),Xi()&&(O("programHint").textContent=n<720?"Lee el banco AM a la izquierda. Se proyectan ambas escalas.":"Giro polar de 90\xB0 aplicado. Lee el banco PM a la derecha. Se proyectan ambas escalas."),O("civil").textContent=ga(t,n,ut("lon"),O("zone").value),O("metrics").innerHTML=["Altura "+wn.alt.toFixed(1)+"\xB0","Se\xF1al "+Lp(s.signal),"Fuga "+Lp(s.leak),s.ghosts+" puntos de m\xE1s",s.lost+" puntos perdidos","\u03B4 "+i.toFixed(1)+"\xB0"].map(o=>"<span>"+o+"</span>").join(""),O("notice").textContent=[Te.missed?.length?"Con este arco faltan puntos a las "+Te.missed.map(({k:o})=>(Pt.point?Pt.slots[o].date.slice(5)+" ":"")+Dn(Pt.slots[o].t)).join(", ")+". Reduce el arco o el espesor, o ampl\xEDa la abertura y la separaci\xF3n":"",gn.kit&&gn.receiver&&gn.kit.center[1]+gn.kit.H+8+gn.receiver.minY<0?"El receptor cruza la mesa. Eleva la columna.":"",r<0?"Fuera del horario del dise\xF1o":"",wn.alt<=0?"Sol bajo el horizonte":wn.alt<=2?"Incidencia rasante. La sombra puede salir del receptor.":s.lost||s.ghosts?"Lectura incompleta o mezclada":"",Te.axial-Te.slot<.35?"Tabiques menores de 0,35 mm":"",gs("explode")?"Despiece de fabricaci\xF3n. Vuelve al montaje para medir la sombra.":"",rn>=0?"P\xEDxel cegado":"",e?"Vista r\xE1pida \xB7 rayo central":""].filter(Boolean).join(" \xB7 "),Array.from(O("strip").children).forEach((o,c)=>o.setAttribute("aria-pressed",String(Or().times[c]===n&&(!Pt.point||c===r))));let a=O("strip").querySelector('[aria-pressed="true"]');if(a){let o=O("strip");o.scrollLeft+=a.getBoundingClientRect().left-o.getBoundingClientRect().left-(o.clientWidth-a.offsetWidth)/2}db(e),Ed()}var Il=()=>Te.cells[(ut("row")-1)*Te.cols+ut("col")-1];function hb(n,e,t){let[i,r,s]=wn.local,a=Math.floor(e.id/Te.cols),o=230/(Te.separation+2*Te.thickness),c=Te.bend+Te.separation,l=g=>300+o*(g-e.z),u=g=>285-o*(g-e.y),d=(g,f,M)=>{let w=(E,D)=>{n.beginPath();for(let C of[g,g+Te.thickness]){let R=Array.from({length:121},(U,k)=>E+(D-E)*(C===g?k:120-k)/120);for(let U of R)n.lineTo(l(C*Math.sin(U)),u(C*Math.cos(U)-Te.bend))}n.closePath(),n.fill()};n.fillStyle=M,w(-Te.edge,Te.edge),n.fillStyle="#efe5cd";for(let[E,D]of f)w(E,D)},h=Te.rowsAt.flatMap((g,f)=>Te.cells[f*Te.cols+e.col].windows.length?[[g.lo,g.hi]]:[]);d(Te.bend,h,"#223535"),d(c,Te.rowsAt.flatMap((g,f)=>Te.cells[f*Te.cols+e.col].windows.map(M=>[M.lo,M.hi])),"#223535");let p=t.open?Te.separation*1.35:t.end,v=s/Math.max(1e-4,r),x=t.open?-Te.separation*.12:0;n.beginPath(),n.moveTo(l(e.z+v*x),u(e.y+x)),n.lineTo(l(e.z+v*p),u(e.y+p)),n.lineWidth=4,n.strokeStyle=t.open?"#168459":"#b65229",n.stroke(),O("probe").textContent=(wn.alt<=0?"Noche":t.open?"Paso libre":"Bloqueado")+" \xB7 Fila "+(a+1)+" a "+(e.phi*180/Math.PI).toFixed(1)+"\xB0 del centro del arco \xB7 "+Te.separation+" mm entre l\xE1minas",O("block").textContent=rn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}function Ed(){if(!vn||!Il())return;let n=O("cut").getContext("2d"),e=Il(),t=Te.radius,i=275/t;if(n.setTransform(1,0,0,1,0,0),n.fillStyle="#efe5cd",n.fillRect(0,0,600,340),Lt){let s=gr(Te,e,wn.local);if(Te.curved)return hb(n,e,s);n.fillStyle="#223535";let a=560/Te.pitch;for(let[o,c]of[[265,Te.front],[60,Te.back]]){n.fillRect(20,o,560,12),n.save(),n.fillStyle="#efe5cd";for(let l of c)e.x+Te.length/2>=l.x&&e.x+Te.length/2<=l.x+l.w&&Math.abs(l.y+l.h/2-Te.height/2-e.z)<Te.pitch/2&&n.fillRect(300+a*(l.y-Te.height/2-e.z),o,l.h*a,12);n.restore()}n.beginPath(),n.moveTo(300,277),n.lineTo(300+a*s.end*wn.local[2]/Math.max(1e-4,wn.local[1]),277-217*s.end/Te.separation),n.lineWidth=4,n.strokeStyle=s.open?"#168459":"#b65229",n.stroke(),O("probe").textContent=(wn.alt<=0?"Noche":s.open?"Paso libre":"Bloqueado")+" \xB7 Secci\xF3n central Z\u2013Y \xB7 "+Te.separation+" mm",O("block").textContent=rn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel";return}n.translate(300,307),n.scale(i,-i),n.lineWidth=1,n.beginPath(),n.arc(0,0,t,0,Math.PI),n.closePath(),n.fillStyle="#263437",n.fill(),n.save(),n.clip(),n.fillStyle="#efe5cd";for(let{z:s,slope:a}of Te.columns[e.col].cuts)n.beginPath(),n.moveTo(s-Te.width/2,0),n.lineTo(s+Te.width/2,0),n.lineTo(s+Te.width/2+a*t,t),n.lineTo(s-Te.width/2+a*t,t),n.fill();n.restore();let r=gr(Te,e,wn.local);n.lineWidth=3/i,n.strokeStyle=r.open?"#c06a00":"#fa5132",n.beginPath(),n.moveTo(e.z,0),n.lineTo(e.z+r.end*wn.local[2]/Math.max(wn.local[1],1e-8),r.end),n.stroke(),n.beginPath(),n.arc(e.z,0,5/i,0,Math.PI*2),n.fillStyle=n.strokeStyle,n.fill(),O("probe").textContent=wn.alt<=0?"Noche":(r.open?"Paso libre":"Bloqueado")+" \xB7 Profundidad Y "+r.end.toFixed(2)+" mm",O("block").textContent=rn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}O("block").onclick=()=>{Il()&&(rn=rn>=0?-1:Il().id,Tn(!1))};O("date").onchange=()=>Tn(!1);Up("aside").onchange=n=>{if(n.target.id==="shape"){Id();let[e,t]=Md()?[["4","0.24"],["5","0.3"]]:[["5","0.3"],["4","0.24"]];It==="digital"&&+O("separation").value==+e[0]&&+O("width").value==+e[1]&&([O("separation").value,O("width").value]=t)}if(!["azimuth","spread","locality"].includes(n.target.id)&&n.target.type!=="file"){if(n.target.id==="interval"&&It==="digital"){let e=(ut("count")-1)*Wi/2;O("count").value=1+2*Math.max(1,Math.min(48,Math.floor(e/parseInt(O("interval").value))))}if(["lat","lon","zone"].includes(n.target.id)&&(O("city").value="Personalizada"),["row","col"].includes(n.target.id))return Ed();["count","center","interval","font"].includes(n.target.id)&&(rn=-1),Tn(["count","center","interval","program"].includes(n.target.id))}};O("align").onclick=()=>{O("tracking").value="auto",Tn(!1)};O("auto").onclick=async()=>{if(Hn(),O("lockW").value==="yes"){O("notice").textContent="Libera la ranura para optimizar.";return}let n=++an,e=Kt(O("date").value),t=Math.min(6,Te.pitch*.89,Te.pitch-ut("webMin"),Te.radius*Math.tan(Wi*Math.PI/720)*1.32),i=-1/0,r=Te.width;O("auto").disabled=!0,O("audit").disabled=!0,O("fit").disabled=!0;let s=Math.max(1,Math.ceil((Ft[Ft.length-1]-Ft[0])*Te.cells.length*Ft.length/18e4));for(let a=4;a<=13;a++){if(O("notice").textContent="Evaluando ranura "+(a-3)+" de 10\u2026",await new Promise(d=>setTimeout(d,0)),n!==an)return;let o={...Te,width:Math.max(.05,a*t/13)},c=0,l=new Set(Or().times);for(let d=Ft[0];d<=Ft[Ft.length-1];d+=s)l.add(d);let u=Pt.point?Pt.slots:[...l].map(d=>({t:d,delta:e}));for(let{t:d,delta:h}of u){let p=ni(o,Xn(d,h),oa(d,h),!0);c+=(Ft.includes(d)?3:1)*((bs(p)?1:0)+p.signal*.1-p.leak*.25)}c>i&&(i=c,r=o.width)}O("width").value=r.toFixed(3),await Tn(!1),!(!vn||an!==n+1)&&(O("notice").textContent+=" \xB7 Ranura elegida "+r.toFixed(3)+" mm entre diez opciones. Paso de prueba "+s+" min.")};O("minute").oninput=n=>{Hn(),Qn(+n.target.value,!0),clearTimeout(ja),ja=setTimeout(()=>Qn(Un),160)};O("play").onclick=()=>{if(qn("explode",!1),clearTimeout(ja),Rl){Hn(),Qn(Un);return}Un>=Bt.end&&Qn(Bt.start,!0),O("play").textContent="\u2161 Pausa";let n=performance.now(),e=Un>=Bt.end?Bt.start:Un;function t(){let i=performance.now();if(e+=Math.min(1,(i-n)/1e3)*ut("speed"),n=i,e>=Bt.end){Hn(),Qn(Bt.end);return}Math.floor(e)!==Un&&Qn(Math.floor(e),!0),Rl=setTimeout(t,32)}t()};O("scene").addEventListener("pointerdown",la);document.addEventListener("visibilitychange",()=>{document.hidden&&(Hn(),la())});function kr(n){Pi=n;for(let e of["sceneView","shadow","sun","detail","flat"])qn(e,(e==="sceneView"?"scene":e)===Pi);n!=="scene"&&(la(),qn("explode",!1),qn("rays",!1)),gn.state.home(),Qn(Un)}O("flat").onclick=()=>kr("flat");O("follow").onclick=()=>{qn("follow",!gs("follow")),gn.state.auto=!0,Qn(Un)};O("sceneView").onclick=()=>kr("scene");O("detail").onclick=()=>kr("detail");O("shadow").onclick=()=>kr("shadow");O("sun").onclick=()=>kr("sun");for(let n of["rays","explode"])O(n).onclick=()=>{Hn();let e=gs(n);Pi!=="scene"&&kr("scene"),qn(n,!e),qn(n==="rays"?"explode":"rays",!1),Qn(Un)};O("spin").onclick=()=>{if(Pl)return la();Pi!=="scene"&&kr("scene"),qn("spin",!0);function n(){gn.state.auto=!1,gn.state.yaw+=.009,gn.draw(),Pl=requestAnimationFrame(n)}n()};O("reset").onclick=()=>{la(),qn("explode",!1),qn("rays",!1),kr("scene")};for(let n of["minus","plus"])O(n).onclick=()=>{gn.state.cancelCamera(),gn.state.magnify=Math.max(.32,Math.min(8,gn.state.magnify*(n==="plus"?1.25:.8))),gn.draw()};O("audit").onclick=async()=>{if(Pt.point){let d=0,h=++an;for(let[p,v]of Pt.slots.entries()){if(await new Promise(g=>setTimeout(g,0)),an!==h)return;let x=Xn(v.t,v.delta);x.alt>0&&bs(ni(Te,x,p,!0))&&d++}O("report").textContent=d+" de "+Pt.slots.length+" fechas con lectura clara";return}let n=++an,e=+O("date").value.slice(0,4),t=(Date.UTC(e+1,0,1)-Date.UTC(e,0,1))/864e5,i=bs,r=Or().times,s=[],a=0,o=0,c=0;O("audit").disabled=!0,O("auto").disabled=!0,O("fit").disabled=!0;let l=()=>new Promise(d=>setTimeout(d,0));for(let d=0;d<t;d++){if(d%8===0&&(O("report").textContent="D\xEDa "+(d+1)+" de "+t,await l(),n!==an))return;let h=Kt(new Date(Date.UTC(e,0,d+1)).toISOString().slice(0,10));i(ni(Te,Xn(Ii,h),oa(Ii,h),!1))&&a++}let u=Kt(O("date").value);for(let d=r[0];d<=r[r.length-1];d++){if(d%5===0&&(O("report").textContent="Comprobando "+Dn(d),await l(),n!==an))return;let h=i(ni(Te,Xn(d,u),oa(d,u),!0));h||o++,r.includes(d)&&(h?c++:s.push(Dn(d)))}O("report").textContent=a+" de "+t+` d\xEDas con paso central correcto (rayo central, ajuste fijo).
`+c+" de "+r.length+" lecturas claras. "+o+" minutos d\xE9biles de "+(r[r.length-1]-r[0]+1)+" incluyendo transiciones. Horas fallidas \xB7 "+(s.join(", ")||"ninguna")+". En cada celda se prueban 35 rayos. Se exige se\xF1al media \u226560 %, contraste \u226545 puntos y ning\xFAn punto perdido o indebido al corte del 25 %.",O("audit").disabled=!1,O("auto").disabled=!1,O("fit").disabled=!1};function Nr(n,e,t="gnomon"){if(!vn)return;n==="svg"&&typeof e=="string"&&(e=e.replace(/<svg\b[^>]*>/,r=>r+"<metadata>"+JSON.stringify({mode:It,planar:Lt,releases:Ni})+"</metadata>"));let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e])),i.download=(Lt?"sunplanar-":"sun")+It+"-"+t+"."+n,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),3e4)}O("help").onclick=()=>{Hn(),location.href=new URL("guia.html?instrument="+It+(Lt?"&family=planar":""),Dl)};O("export").onclick=()=>O("files").showModal();O("formats").onclick=n=>{if(n.target.tagName!=="BUTTON"||!vn)return;let e=n.target.textContent.toLowerCase();if(e==="json")return O("save").click();if(e==="png")return gn.draw(),(Pi==="flat"?gn.surface:O("scene")).toBlob(r=>Nr(e,r));if(Lt&&["stl","step","svg"].includes(e)){let r=O("sheet").value,s=r==="front"?"salida":"entrada";if(e==="svg")return Nr(e,so(Te,r),s);let a=ro(Te,r);return e==="step"&&a.faces.length>32e3?alert("Malla extensa. Utiliza STL o reduce los estados."):Nr(e,(e==="step"?jr:Mi)(a),s)}if(e==="step"&&xi.indices.length>95e3)return alert("Malla extensa. Utiliza STL o reduce los estados.");let t=[],i=[];for(let r=0;r<xi.points.length;r+=3)t.push(Array.from(xi.points.subarray(r,r+3)));for(let r=0;r<xi.indices.length;r+=3)i.push(Array.from(xi.indices.subarray(r,r+3)));if(e==="openscad")return Nr("scad","polyhedron(points="+JSON.stringify(t)+",faces="+JSON.stringify(i.map(r=>r.reverse()))+",convexity=30);");Nr(e,(e==="step"?jr:Mi)({vertices:t,faces:i}))};var fb=Li.project({panel:O("project"),here:()=>({family:Lt?"planar":"digital",mode:It}),save:()=>({mode:It,planar:Lt,version:3,releases:Ni,values:xs(),blocked:rn}),restore:()=>O("defaults").click(),async open(n){let e=xs(),t=rn;try{if(n.mode!==It||n.version!==2&&!!n.planar!==Lt||![2,3].includes(n.version))throw Error("Proyecto incompatible");if(qi(Td),n.version===2&&(Lt?(n.values.gap&&(n.values.separation=n.values.gap),n.values.slit&&(n.values.width=n.values.slit),n.values.thickness&&(n.values.foil=n.values.thickness)):delete n.values.width),n.values.designDelta||(O("designDelta").value=0),qi(Fp(n.values)),rn=Number.isInteger(n.blocked)?n.blocked:-1,$a(),await Tn(),!vn)throw Error("Geometr\xEDa no v\xE1lida")}catch(i){throw qi(e),rn=t,$a(),await Tn(),i}}});O("defaults").onclick=()=>{Hn(),Fr.pause(),li.profile(It,Lt);let n=Object.fromEntries(["date","lat","lon","elev","locality","city","zone"].filter(e=>O(e)).map(e=>[e,O(e).value]));qi(Td),qi(n),gs("pan")&&O("pan").click(),rn=-1,$a(),Tn(),O("reset").click()};O("tone").addEventListener("click",()=>{vn&&Ll()});var pb={clear:"Clara",weak:"Transici\xF3n",blank:"Sin lectura",night:"Sin Sol",ghost:"Intrusos"},zp=(n,e)=>Pt.point?oa(n,e):n<Ft[0]||n>Ft[Ft.length-1]+(Xi()?360:0)?-1:oa(n,e);function Ll(){let n=O("curve"),e=Math.max(500,Math.round(n.clientWidth*1.8));n.width!==e&&(n.width=e);let t=n.getContext("2d"),i=n.width,r=n.height,s=c=>i*(c-Bt.start)/Math.max(1,Bt.end-Bt.start),a=document.documentElement.dataset.theme==="light";t.fillStyle=a?"#eaece6":"#10181b",t.fillRect(0,0,i,r),t.fillStyle=a?"#dce4dc":"#243134",t.fillRect(s(Ft[0]),0,s(Ft[Ft.length-1]+(Xi()?360:0))-s(Ft[0]),r);let o={clear:"#81d6bc",weak:"#edc489",ghost:"#ff857c",night:"#283133",blank:"#566467"};for(let[c,l,u,d,h]of Cd)t.fillStyle=o[d],t.fillRect(s(c),109,Math.ceil(s(c+h)-s(c)),10),t.fillStyle="#81d6bc",t.fillRect(s(c),104-l*96,Math.ceil(s(c+h)-s(c)),l*96),t.fillStyle="#ff857c",u&&t.fillRect(s(c),104-u*96,Math.ceil(s(c+h)-s(c)),4);t.fillStyle=a?"#182f28":"#c7d0cf",t.font="19px system-ui",t.textAlign="center";for(let c=0;c<1440;c+=120)s(c)>29&&s(c)<i-29&&t.fillText(Dn(c),s(c),145);Number.isFinite(Un)&&(t.fillStyle="#fff",t.fillRect(Math.min(i-3,s(Un)),0,3,118))}async function mb(n){let e=Kt(O("date").value),t=Math.max(1,Math.ceil((Bt.end-Bt.start)/350));O("summary").textContent="Calculando el d\xEDa\u2026";let i=[...new Set([...Or().times.filter(o=>o>=Bt.start&&o<=Bt.end),Bt.end])];for(let o=Bt.start;o<Bt.end;o+=t)i.push(o);let r=[...new Set(i)].sort((o,c)=>o-c),s=0,a=performance.now();for(let[o,c]of r.entries()){if(n!==qa)return;let l=Xn(c,e),u=zp(c,e),d=ni(Te,l,u,!1),h=mr(l,d,u>=0);Cd.push([c,d.signal,d.leak,h,(r[o+1]??c+1)-c]),h==="clear"&&s++,performance.now()-a>14&&(Ll(),await new Promise(p=>setTimeout(p,10)),a=performance.now())}n===qa&&(Ll(),O("summary").textContent=s+" de "+r.length+" muestras claras \xB7 cada "+t+" min y en los estados. Estimaci\xF3n central. Verde indica se\xF1al y rojo, fuga. Toca la gr\xE1fica para inspeccionar.")}O("curve").onclick=n=>{if(!vn)return;Hn();let e=n.target.getBoundingClientRect();Qn(Bt.start+(Bt.end-Bt.start)*(n.clientX-e.left)/e.width)};O("six").hidden=It!=="digital";O("six").onclick=()=>{O("program").value="custom",O("center").value="13:00",O("count").value=1+360/parseInt(O("interval").value),rn=-1,O("lockW").value!=="yes"&&(O("width").value=(.66*ut("diam")/30).toFixed(3)),O("designDelta").value=Kt(O("date").value).toFixed(2),O("align").click()};O("fit").onclick=async()=>{if(!vn)return;if(Pt.point||ms().type!=="clock"||Object.keys(ms().art).length||O("lockW").value==="yes"){O("notice").textContent="Requiere reloj sin retoques y ranura ajustable.";return}if(Xi()||O("resolution").value!=="native"||ut("webMin")){O("notice").textContent="Usa Optimizar ranura para conservar esta matriz y sus restricciones.";return}Hn();let n=++an,e=Kt(O("date").value),t=(Ft[Ft.length-1]-Ft[0])/2,i=[5,10,15,20,30,60].filter(a=>t%a===0&&t/a<=48),r,s=[];O("fit").disabled=!0,O("auto").disabled=O("audit").disabled=!0;try{for(let a of i){let o=Array.from({length:1+2*t/a},(l,u)=>Ii-t+u*a),c=Ad(o);if(!(c.flat(2).reduce((l,u)=>l+u,0)>8500))for(let l of[...new Set(O("lockD").value==="yes"?[ut("diam")]:[18,24,30,40,ut("diam")])]){let u=$l(c,l/2,.5,a,!1,rn);Jl(u,ut("designDelta"),a);let d=ut("ratio")/100;if(u.slot*=d,u.axial*=d,!(u.axial-u.slot<.35)){for(let h of O("lockW").value==="yes"?[ut("width")]:[.32,.48,.66,.72,1.05]){if(h>=u.pitch*.9)continue;u.width=h;let p=0,v=0,x=Math.ceil(o.length/13),g=0;for(let f=0;f<o.length;f+=x){let M=ni(u,Xn(o[f],e),f,!1),w=bs(M);if(w&&v++,p+=Number(w)+M.signal*.3-M.leak*.45,g++,f+1<o.length){let E=ni(u,Xn(o[f]+a*.35,e),f,!1);p+=.2*E.signal-.15*E.leak}}p=p/g-.003*l-.003*a,s.push({score:p,diameter:l,width:h,interval:a,count:o.length,clear:v,n:g,base:{...u},seq:o})}if(O("notice").textContent="Comparando \xD8 "+l+" mm \xB7 "+a+" min\u2026",await new Promise(h=>setTimeout(h,0)),n!==an)return}}}for(let a of s.sort((o,c)=>c.score-o.score).slice(0,4)){let o=0;for(let[l,u]of a.seq.entries()){let d=ni(a.base,Xn(u,e),l,!0);if(bs(d)&&o++,l%3===0&&(O("notice").textContent="Validando finalistas \xB7 "+Dn(u),await new Promise(h=>setTimeout(h,0)),n!==an))return}let c=a.score+2*o/a.count;(!r||c>r.score)&&(r={...a,score:c,clear:o,n:a.count})}if(!r){O("notice").textContent="Ning\xFAn candidato conserva el horario y tabiques de 0,35 mm.";return}O("diam").value=r.diameter,O("width").value=r.width,O("count").value=r.count,O("interval").value=r.interval+" min",Rd({...ms(),n:r.count,step:r.interval,preset:"custom"}),Fr.recover(ms()),await Tn(!1),O("notice").textContent+=" \xB7 \xD8 "+r.diameter+" mm \xB7 ranura "+r.width+" mm \xB7 "+r.interval+" min \xB7 "+r.clear+"/"+r.n+" estados correctos con 35 muestras por celda."}finally{vn&&(O("fit").disabled=O("audit").disabled=O("auto").disabled=!1)}};Ap({refresh:()=>Tn(!1),save:Nr,viewer:gn,get:()=>({m:Te,times:Ft,position:n=>Xn(n,Kt(O("date").value)),token:an}),stop:Hn});for(let n of["coupon","inspect","package","formats","exportKit"]){let e=O(n),t=e?.onclick;t&&(e.onclick=async i=>{let r=an;li.busy("Preparando "+(i.target.textContent||"archivo"),!1),await new Promise(s=>setTimeout(s,60));try{r===an&&await t(i)}finally{r===an&&li.idle()}})}for(let n of["fit","auto","audit","scan"]){let e=O(n).onclick;e&&(O(n).onclick=async t=>{li.busy(O(n).title||O(n).textContent);try{await e(t)}finally{vs||li.idle()}})}O("formats").insertAdjacentHTML("beforebegin",'<label id="sheetLabel">L\xE1mina<select id="sheet"><option value="front">Salida \xB7 matriz</option><option value="back">Entrada \xB7 orientada al Sol</option></select></label>');O("formats").insertAdjacentHTML("beforeend",'<button id="laser">SVG</button>');O("discard").insertAdjacentHTML("afterend",'<button id="transfer"></button>');function Id(){O("arcLabel").hidden=!Md(),O("sheetLabel").previousElementSibling.textContent=Lt?Md()?"L\xE1minas curvas. El SVG es el corte en plano. STL y STEP salen curvados":"L\xE1minas independientes":"Gnomon"}function Vp(){li.profile(It,Lt),O("sheetLabel").hidden=O("laser").hidden=!Lt,O("files").querySelector("h2").textContent=Lt?"Exportar SunPlanar":"Exportar gnomon",Id(),O("formats").nextElementSibling.hidden=Lt,O("transfer").textContent="Copiar a "+(Lt?"SunDigital":"SunPlanar"),O("generate").textContent=Lt?"Aplicar y generar l\xE1minas":"Aplicar y generar cavidades",O("width").closest("label").firstChild.textContent=Lt?"Abertura \xB7 mm":"Ranura \xB7 mm",O("six").hidden=Lt||It!=="digital"}var Wa,vi;O("transfer").onclick=()=>{try{let n=Lt?"digital":"planar",e=(Lt?"":"planar.")+It,t=Fr.snapshot();if(sessionStorage.getItem("sunmagic.draft."+e)&&!confirm("Hay un borrador en el destino. \xBFSustituirlo por esta copia?"))return;Wa={dest:n,mode:It,draft:t},location.hash=Li.hash(n,It)}catch(n){O("pending").textContent=n.message}};function Hp(){let n=Li.route();++an,++qa,Hn(),la(),Fr.pause(),clearTimeout(ja),Pd(),li.idle();for(let e of document.querySelectorAll("dialog[open]"))e.close();if(n.family==="ring"){if(vi)return;vi=document.createElement("iframe"),vi.title="SunRing",vi.style.cssText="position:fixed;inset:0;width:100%;height:100%;border:none;z-index:9999;background:var(--paper)";for(let e of document.querySelectorAll("body>header,body>main,body>nav,body>h1"))e.inert=!0;document.body.style.overflow="hidden",document.title="SunRing \xB7 Taller solar",vi.src="/sunring-design/?v="+encodeURIComponent(Ni.ring),document.body.append(vi);return}if(vi){vi.remove(),vi=null,document.body.style.overflow="";for(let e of document.querySelectorAll("body>[inert]"))e.inert=!1;dispatchEvent(new Event("resize"))}if(It=n.mode,Lt=n.family==="planar",rn=-1,Sl=null,wd="",xi=null,Te=null,vn=!1,Op(),rn=kp(),Vp(),Fr.profile(Np()),$a(!0),Wa?.dest===n.family&&Wa.mode===It)try{Fr.loadDraft(Wa.draft),O("sequence").open=!0,O("pending").textContent="Secuencia copiada \xB7 pendiente de aplicar"}catch(e){O("pending").textContent=e.message}Wa=null,O("reset").click(),Ya("Preparando "+Li.label(n.family)+"\u2026"),Tn()}addEventListener("message",n=>{if(n.origin!==location.origin||!vi||n.source!==vi.contentWindow)return;let e=n.data?.sunFamily;["digital","planar"].includes(e)&&(location.hash=Li.hash(e,Li.last(e)))});addEventListener("hashchange",Hp);Vp();Al.family==="ring"&&(history.replaceState(null,"","#ring"),Hp());Ya("Preparando geometr\xEDa\u2026");Tp({locateFile:()=>new URL("geometry.wasm",Dl).href}).then(n=>{Xa=n,Xa.setup(),vi||Promise.resolve(Tn()).then(()=>fb.resume())}).catch(n=>{Ya("No se pudo iniciar el motor 3D. Recarga la p\xE1gina."),console.error(n)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
