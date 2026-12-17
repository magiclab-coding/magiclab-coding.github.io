(()=>{var Of=Object.create;var Lo=Object.defineProperty;var Bf=Object.getOwnPropertyDescriptor;var zf=Object.getOwnPropertyNames;var kf=Object.getPrototypeOf,Vf=Object.prototype.hasOwnProperty;var Hf=(i,e,t)=>e in i?Lo(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Gf=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var Wf=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of zf(e))!Vf.call(i,r)&&r!==t&&Lo(i,r,{get:()=>e[r],enumerable:!(n=Bf(e,r))||n.enumerable});return i};var Xf=(i,e,t)=>(t=i!=null?Of(kf(i)):{},Wf(e||!i||!i.__esModule?Lo(t,"default",{value:i,enumerable:!0}):t,i));var pu=(i,e,t)=>Hf(i,typeof e!="symbol"?e+"":e,t);var Ui=Math.PI/180,{sin:Lr,cos:Dr,tan:qf,sqrt:mu,abs:Do,min:Uo,max:oa}=Math;function aa(i,e,t){let n=t*Ui,r=Dr(n),s=Lr(n),o=(e+1)%3,a=(e+2)%3,l=[...i];return l[o]=r*i[o]-s*i[a],l[a]=s*i[o]+r*i[a],l}function Cs(i,e,t,n,r,s=!1,o=0){let a=(t-720)/4,l=e*Ui,c=aa(aa([Lr(l),Dr(l),0],0,-a),2,i),u=[[1,s?90:0],[2,-r],[0,-(n-720)/4+o],[2,i]],h=d=>u.reduce((g,[y,p])=>aa(g,y,p),d),f=d=>u.reduceRight((g,[y,p])=>aa(g,y,-p),d);return{world:c,forward:h,inverse:f,local:f(c),alt:Math.asin(Uo(1,oa(-1,c[1])))/Ui}}function No(i,e,t,n,r=!1,s=-1){let o=i[0].length,a=i[0][0].length;if(!(e>0&&t>0&&n>0)||i.some(g=>g.length!==o||g.some(y=>y.length!==a)))throw Error("Matriz o cotas inv\xE1lidas");let l=e*1.36/o,c=l*.96,u=c*.85,h=a*c+e*.44,f=Array.from({length:a},(g,y)=>({x:(y-(a-1)/2)*c,cuts:[]})),d=[];for(let g=0;g<o;g++)for(let y=0;y<a;y++){let p=f[y],m=(g-(o-1)/2)*l,S=g*a+y;d.push({id:S,x:p.x,z:m,col:y}),S!==s&&i.forEach((M,T)=>{M[g][y]&&p.cuts.push({z:m,slope:qf((T-(i.length-1)/2)*(r?23.44:-n/4)*Ui),id:S,k:T})})}return{rows:o,cols:a,columns:f,cells:d,radius:e,width:t,slot:u,length:h,pitch:l,axial:c,frames:i,block:s}}function ar(i,e,t,n=0,r=0){if(t[1]<=0)return{open:!1,end:0};let s=t[0]/t[1],o=t[2]/t[1],a=e.z+r,l=(mu((1+o*o)*i.radius*i.radius-a*a)-o*a)/(1+o*o),c=Do(s)<1e-10?1/0:(i.slot/2-Math.sign(s)*n)/Do(s),u=0,h=[];for(let d of i.columns[e.col].cuts){let g=o-d.slope,y=d.z-a-i.width/2,p=y+i.width;if(Do(g)<1e-10){y<=0&&p>=0&&h.push([0,l]);continue}let m=Uo(y/g,p/g),S=oa(y/g,p/g);S>=0&&m<=l&&h.push([m,S])}h.sort((d,g)=>d[0]-g[0]);for(let[d,g]of h)if(d>u+1e-8||(u=oa(u,g),u>=l))break;let f=Uo(l,c,u);return{open:f>=l-1e-8,end:f}}function Rs(i,e=7){let[t,n,r]=i,s=Math.hypot(n,r)||1,o=[0,r/s,-n/s],a=[-s,t*n/s,t*r/s];return Array.from({length:e},(l,c)=>{let u=2.39996323*c,h=Math.tan(.266*Ui)*mu(c/e);return i.map((f,d)=>f+h*(o[d]*Dr(u)+a[d]*Lr(u)))})}function Hn(i,e,t,n=!0){let r=Rs(e.local,n?7:1),s=n?[[0,0],[.32,.32],[-.32,.32],[.32,-.32],[-.32,-.32]]:[[0,0]],o=0,a=0,l=0,c=0,u=0,h=i.frames[t]?.flat()??[];return{flux:i.cells.map(d=>{let g=0;if(e.alt>0)for(let p of r)for(let[m,S]of s)ar(i,d,p,m*i.slot,S*i.width).open&&g++;let y=g/(r.length*s.length);return h[d.id]?(o++,a+=y,y<.25&&c++):(l=oa(l,y),y>=.25&&u++),y}),signal:a/(o||1),leak:l,ghosts:u,lost:c}}function gu(i,e){let{CrossSection:t,Manifold:n}=i,r=[],s=o=>(r.push(o),o);try{let o=e.radius,a=e.length,l=Array.from({length:97},(y,p)=>[o*Dr(p*Math.PI/96),o*Lr(p*Math.PI/96)]),c=s(new t([l])),u=s(s(c.extrude(a)).translate([0,0,-a/2])),h=[];for(let{x:y,cuts:p}of e.columns){if(!p.length)continue;let m=p.map(({z:M,slope:T})=>{let L=-M-e.width/2,I=L+e.width,R=o*1.05;return[[L+T,-1],[I+T,-1],[I-R*T,R],[L-R*T,R]]}),S=s(new t(m,"Positive"));h.push(s(s(S.extrude(e.slot)).translate([0,0,y-e.slot/2])))}let f=h.length?s(n.difference([u,...h])):u,d=f.getMesh();if(f.status()!=="NoError")throw Error("Error de s\xF3lido "+f.status());let g=new Float32Array(d.vertProperties.length);for(let y=0;y<g.length;y+=3)g[y]=d.vertProperties[y+2],g[y+1]=d.vertProperties[y+1],g[y+2]=-d.vertProperties[y];return{points:g,indices:new Uint32Array(d.triVerts),volume:f.volume()}}finally{r.reverse().forEach(o=>o.delete())}}function vu(i,e){let t=i*Ui,n=e*Ui,r=Lr(t)*Lr(n),s=Dr(t)*Dr(n);if(r+s<=1e-12)return{start:0,end:1439,kind:"night"};if(r-s>=-1e-12)return{start:0,end:1439,kind:"day"};let o=Math.acos(-r/s)/Ui*4;return{start:Math.max(0,Math.round(720-o)),end:Math.min(1439,Math.round(720+o)),kind:"normal"}}function Ni(i,e,t){return i.alt<=0?"night":e.ghosts?"ghost":!t||!e.signal&&!e.leak?"blank":e.lost||e.signal<.6||e.signal-e.leak<.45?"weak":"clear"}var Ps=i=>Ni({alt:1},i,!0)==="clear";function _u(i,e,t,n,r,s,o){let a=.68/i,l=a*.96*n/100;if(r>0){let c=Math.max((r+.05)/a,(r+.05)/l);if(e=Math.max(e,o?(t+r)/a:0,c),e>100)throw Error("La matriz necesita \xD8 "+e.toFixed(2)+" mm o m\xE1s. Reduce las filas o el tabique.");o||(t=Math.min(t,e*a-r))}return{d:e,w:t}}function yu(i,e,t,n){let r=document.getElementById("comparison"),s=r.getContext("2d");r.height=Math.round(50+Math.min(460,294*i.rows/i.cols));let o=294/i.cols,a=(r.height-48)/i.rows;s.fillStyle="#10191c",s.fillRect(0,0,620,r.height),s.fillStyle="#f1d499",s.font="bold 22px system-ui",s.fillText("Objetivo",10,29),s.fillText("Luz calculada",319,29);let l=i.frames[e]?.flat()||[];t.flux.forEach((c,u)=>{let h=10+u%i.cols*o,f=40+Math.floor(u/i.cols)*a;s.fillStyle=l[u]?"#f5da99":"#283537",s.fillRect(h,f,o*.92,a*.92),s.fillStyle=l[u]?c<.25?"#eb995e":"#72d9c3":c>=.25?"#ff6576":"#283537",s.fillRect(h+309,f,o*.92,a*.92)}),r.onclick=c=>{let u=r.getBoundingClientRect(),h=Math.floor(((c.clientX-u.left)*620/u.width%309-10)/o),f=Math.floor(((c.clientY-u.top)*r.height/u.height-40)/a);if(h<0||f<0||h>=i.cols||f>=i.rows)return;let d=document.getElementById("col");d.value=h+1,document.getElementById("row").value=f+1,d.closest("details").open=!0,n(),d.scrollIntoView({block:"center"})}}function xu(i){let e=i("matrix"),t=i("diam").closest("details");e.querySelector("summary").textContent="Instrumento y matriz",t.querySelector("summary").remove(),e.querySelector("summary").after(...t.children),t.remove(),i("dimensions").insertAdjacentHTML("beforebegin",'<div class="pair"><label>Di\xE1metro<select id="lockD"><option value="yes">Fijo</option><option value="no">Ampliable</option></select></label><label>Ranura<select id="lockW"><option value="no">Ajustable</option><option value="yes">Fija</option></select></label></div><label>Tabique m\xEDnimo de salida \xB7 mm<input id="webMin" type="number" step=".01" min="0" max="4" value="0" required></label><small>0 conserva el paso original. Al definir un m\xEDnimo, se ajusta la abertura axial y, si lo permites, el di\xE1metro o la ranura.</small>'),i("audit").before(Object.assign(document.createElement("canvas"),{id:"comparison",width:620,height:210,title:"Selecciona un punto para inspeccionar el canal"})),i("audit").insertAdjacentHTML("beforebegin","<p>Verde \xB7 luz correcta. Naranja \xB7 falta luz. Rojo \xB7 luz indebida. Toca una celda para ver el conducto.</p>"),i("audit").closest("details").querySelector("summary").textContent="Diagn\xF3stico de lectura",i("scene").insertAdjacentHTML("beforebegin",'<div id="viewport"><div id="lens"></div><div id="motion"></div></div>'),i("viewport").prepend(i("scene"));for(let o of["plus","minus","reset"])i("lens").append(i(o));for(let o of["spin","rays","explode"])i("motion").append(i(o));i("marking").closest("label").firstChild.textContent="Escala de referencia";let n=i("lines").closest("details");n.querySelector("summary").textContent="Inscripciones y trazado",n.querySelector("summary").after(i("marking").closest("label")),i("panel").append(n);let r=()=>{n.hidden=i("receiver").value==="off",i("aperture").closest("label").hidden=i("receiver").value==="flat"};i("panel").addEventListener("change",r),new MutationObserver(r).observe(i("controls"),{attributes:!0,attributeFilter:["hidden"]}),r();function s(){document.documentElement.style.setProperty("--top",Math.ceil(document.querySelector("main").getBoundingClientRect().top)+"px")}new ResizeObserver(s).observe(document.querySelector("header")),window.addEventListener("resize",s),s()}var Yf=Math.PI/180,{sin:Is,cos:Ls,tan:py,atan2:my,asin:gy,max:vy,min:_y,abs:yy}=Math;function Nt(i){let e=Date.parse(i+"T12:00Z"),t=new Date(e).getUTCFullYear(),n=Date.UTC(t,0,1,12),r=2*Math.PI*(e-n)/(Date.UTC(t+1,0,1,12)-n);return(.006918-.399912*Ls(r)+.070257*Is(r)-.006758*Ls(2*r)+907e-6*Is(2*r)-.002697*Ls(3*r)+.00148*Is(3*r))/Yf}function Ds(i,e,t,n){let r=Number(i.slice(0,4)),s=Date.UTC(r,0,1),o=Date.parse(i+"T00:00Z"),a=2*Math.PI*(o-s)/(Date.UTC(r+1,0,1)-s),l=229.18*(75e-6+.001868*Ls(a)-.032077*Is(a)-.014615*Ls(2*a)-.040849*Is(2*a)),c=new Date(o+Math.round(e-4*t-l)*6e4);return new Intl.DateTimeFormat("es-ES",{timeZone:n,day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(c)}function Fi(i,e){let t=Math.PI/180,n=Math.atan(Math.tan(i*t)/Math.cos(e*t/4))/t;return Math.min(30,Math.max(-30,(i+n)*.5))}function Fo(i,e,t){let n=(i.frames.length-1)/2,r=Fi(e,n*t),s=i.frames.map((o,a)=>{let[l,c,u]=Cs(0,e,720+(a-n)*t,720,r).local;return u/c});for(let o of i.columns)for(let a of o.cuts)a.slope=s[a.k];return i}var de=i=>document.getElementById(i),tt=i=>de(i).value,Et=i=>+tt(i),Ur=(i,e,t)=>"<label>"+e+'<select autocomplete="off" id="'+i+'">'+t.map(([n,r])=>'<option value="'+n+'">'+r+"</option>").join("")+"</select></label>",Gn=(i,e,t,n,r,s="any")=>"<label>"+e+'<input autocomplete="off" type="number" step="'+s+'" required id="'+i+'" value="'+t+'" min="'+n+'" max="'+r+'"></label>',Mu=[`Una luz
en el agua
se queda`,`Cruza el sol
mi ventana
y te escribe`,`Reloj sin voz
tu sombra
me nombra`,`Vivo sin alas
vuelo a diario
\xBFQui\xE9n soy?`,`Haz de tu d\xEDa
una luz
para otro`],bu={video:["Vuelo","Flor","Latido","Eclipse","\xD3rbita"],picture:["Sierra","Ori\xF3n","Gato","Lunas","Pino"],poem:["Agua","Ventana","Reloj","Acertijo","Luz"],calendar:["Declinaci\xF3n","Estaciones","Solsticios"],digital:["Digital","Serif","Sans","M\xE1quina"]};function Su(i,e,t){let n=2*Math.PI*t;return Array.from({length:16},(r,s)=>Array.from({length:24},(o,a)=>{let l=(a-11.5)/8,c=(7.5-s)/8,u=Math.hypot(l,c),h=l+.85-1.7*t;return i==="video"?+[Math.abs(c-Math.abs(h)*Math.cos(n))<.13&&Math.abs(h)<.55,u<(.42+.35*t)*(.75+.25*Math.cos(6*Math.atan2(c,l))),(l*l+c*c-.26-.09*Math.sin(n))**3<l*l*c*c*c,u<.75&&Math.hypot(h,c)>.62,u<.23||Math.hypot(l-Math.cos(n),c-.7*Math.sin(n))<.19][e]:+[Math.abs(c-(.67-Math.min(Math.abs(l-.42),Math.abs(l+.6))*1.6-.2*t))<.14||Math.hypot(h,c-.56)<.18,[[-.35,.7],[.32,.56],[-.65,-.67],[.42,-.58],[-.2,.06],[0,0],[.2,-.06]].some(([f,d])=>Math.hypot(l-f,c-d)<.1+.05*t),(u<.61||Math.abs(l)>.28&&Math.abs(l)<.57&&c<.85&&c>0&&c<Math.abs(l)*1.6)&&Math.hypot(Math.abs(l)-.27,c-.12)>.12,u<.74&&Math.hypot(l-1.8*t,c)>.65,Math.abs(l)<(.9-c)*(.35+.1*t)&&c>-.5||Math.abs(l)<.1&&c<0][e]}))}function wu(i,e,t,n){let r=Et("example"),s=Et("mx"),o=Et("my");r>=0&&["picture","video"].includes(e)&&(i=t.map((a,l)=>Su(e,r,l/(t.length-1)))),r>0&&e==="calendar"&&(i=(r===1?["INV","EQ","VER"]:["DIC","MAR","JUN"]).map(a=>n(a,26,13,"Sans"))),tt("resolution")!=="native"&&(i=i.map(a=>Array.from({length:o},(l,c)=>Array.from({length:s},(u,h)=>+!!a[Math.floor((c+.5)*a.length/o)][Math.floor((h+.5)*a[0].length/s)]))));for(let[a,l]of Object.entries(JSON.parse(tt("patches")||"{}"))){let[c,u,h]=a.split(",").map(Number);i[c]?.[u]?.[h]!=null&&(i[c][u][h]=+!!l)}return i}function Eu(i){let e=(t,n)=>de(t).insertAdjacentHTML("beforebegin",n);e("custom",Ur("example","Biblioteca",[[-1,"Original / archivos"],...bu[i].map((t,n)=>[n,t])])+'<div id="samples"></div>'),e("city",'<label>Localidad<input id="locality" autocomplete="off" placeholder="Buscar ciudad" value="Zaragoza"></label><div id="matches"></div><div id="atlas"></div>'+Gn("elev","Altitud \xB7 m",200,-430,6e3)+"<small>GeoNames \xB7 Natural Earth. Revisa la zona horaria al cambiar de pa\xEDs.</small>"),e("panel",'<details id="matrix"><summary>Matriz y edici\xF3n</summary>'+Ur("resolution","Resoluci\xF3n",[["native","Original"],...["8\xD78","16\xD716","24\xD716","32\xD724","48\xD732","64\xD764","Personalizada"].map(t=>[t,t])])+'<div class="pair">'+Gn("mx","Columnas",24,2,128,1)+Gn("my","Filas",16,2,64,1)+'</div><input type="hidden" id="patches" value="{}"><label>Fotograma<input id="editFrame" type="range" min="0" max="4" value="0"></label><small id="editorInfo"></small><canvas id="pixelBoard" width="600" height="360"></canvas><div class="actions"><button id="applyPixels">Aplicar</button><button id="resetPixels">Borrar retoques</button></div><p>Los retoques se guardan al aplicar. Cambiar de resoluci\xF3n o ejemplo los descarta.</p></details>'),i!=="calendar"&&(e("designLabel",Ur("program","Programa solar",[["custom","Personalizado"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],...i==="digital"?[["dual","Doble \xB7 giro de 90\xB0"],["full","Full Day \xB7 fijo experimental"]]:[]])+'<small id="programHint"></small>'),de("trim").closest("label").insertAdjacentHTML("afterend",Ur("tracking","Inclinaci\xF3n",[["auto","Ajustar a la fecha"],["manual","Manual"]])+'<canvas id="dial" width="480" height="132"></canvas>')),e("panel",'<details><summary>Comparar y evaluar</summary><button id="scan">Mapa anual</button><canvas id="yearMap" width="540" height="300"></canvas><small>Enero arriba \xB7 diciembre abajo. Verde indica lectura clara, \xE1mbar transici\xF3n, rojo fallo y gris ausencia de Sol. D\xEDa 15 con soporte fijo. Una columna por estado.</small><button id="compare">Capturar dise\xF1o</button><div id="compareRows"></div></details>')}function Au(i,e,t){let n=i==="calendar",r=["picture","video"].includes(i);function s(){de("patches").value="{}"}de("resolution").onchange=()=>{s(),tt("resolution").includes("\xD7")&&([de("mx").value,de("my").value]=tt("resolution").split("\xD7")),o()};function o(){tt("lockW")!=="yes"&&tt("resolution")!=="native"&&(de("width").value=Math.max(.05,Math.min(Et("width"),Et("diam")*.42/Et("my"))).toFixed(3))}for(let h of["mx","my"])de(h).onchange=()=>{de("resolution").value="Personalizada",s(),o()};de("example").onchange=()=>{s();let h=Et("example");h<0||(i==="poem"&&(de("verses").value=Mu[h]),i==="digital"&&(de("font").selectedIndex=h,tt("lockW")!=="yes"&&(de("width").value=h?.58:.66)),r&&(de("pixels").value="[]"))},r&&(de("source").addEventListener("change",()=>{de("example").value=-1,s()}),de("clearMedia").addEventListener("click",()=>{de("example").value=-1,s(),t(!1)}));for(let[h,f]of bu[i].entries()){let p=function(m){y.clearRect(0,0,72,48),y.fillStyle="#ce9343",r?Su(i,h,m).forEach((S,M)=>S.forEach((T,L)=>{T&&y.fillRect(L*3,M*3,2.7,2.7)})):(y.font=i==="digital"&&h===3?"bold 14px monospace":"14px Georgia",y.fillText(i==="poem"?Mu[h].split(`
`)[0]:i==="digital"?"12:40":f,2,28,68))},d=document.createElement("button"),g=document.createElement("canvas");g.width=72,g.height=48,d.title=f;let y=g.getContext("2d");if(p(.5),d.append(g,f),de("samples").append(d),d.onclick=()=>{de("example").value=h,de("example").dispatchEvent(new Event("change",{bubbles:!0}))},r){let m;d.onpointerenter=()=>{clearInterval(m);let S=0;m=setInterval(()=>p(++S%8/7),160)},d.onpointerleave=()=>clearInterval(m)}}function a(){if(n||tt("tracking")==="manual"||!tt("date"))return;let h=Nt(tt("date")),f=(Et("count")-1)*parseInt(tt("interval"))/2;de("trim").value=(i==="digital"?Fi(h,f):h).toFixed(2)}if(!n){de("trim").onchange=()=>de("tracking").value="manual",de("tracking").onchange=a,de("date").addEventListener("change",a,!0),de("program").onchange=()=>{let h=tt("program");if(h!=="custom"){if(de("center").value=h==="am"||h==="dual"?"09:00":h==="pm"?"15:00":"12:00",de("interval").value="20 min",de("count").value=h==="full"?35:19,h==="full"&&tt("lockW")!=="yes"&&tt("font")==="Digital"&&tt("resolution")==="native"){let f=Math.abs(Nt(tt("date")));de("width").value=Math.min(6,Et("diam")*(f<2?.02:.016)).toFixed(3)}h==="dual"&&(de("resolution").value="native"),i==="digital"&&(de("designDelta").value=Nt(tt("date")).toFixed(2)),s(),a()}};for(let h of["count","interval","center"])de(h).addEventListener("change",()=>{de("program").value="custom",s()})}let l={};function c(){let{frames:h}=e();if(!h)return;de("editFrame").max=h.length-1;let f=Et("editFrame"),d=h[f],g=de("pixelBoard"),y=g.getContext("2d"),p=600/d[0].length,m=360/d.length;y.fillStyle="#152728",y.fillRect(0,0,600,360),y.fillStyle="#edc489",d.forEach((S,M)=>S.forEach((T,L)=>{(l[[f,M,L]]??T)&&y.fillRect(L*p,M*m,p-1,m-1)})),de("editorInfo").textContent=f+1+" / "+h.length+" \xB7 "+d[0].length+" \xD7 "+d.length+" \xB7 toca para invertir"}de("editFrame").oninput=c,de("pixelBoard").onclick=h=>{let f=h.target.getBoundingClientRect(),d=Et("editFrame"),g=e().frames[d],y=Math.floor((h.clientY-f.top)*g.length/f.height),p=Math.floor((h.clientX-f.left)*g[0].length/f.width);g[y]?.[p]==null||de("program")?.value==="dual"&&p>=g[0].length/2-1||(l[[d,y,p]]=1-(l[[d,y,p]]??g[y][p]),c())},de("applyPixels").onclick=()=>{de("patches").value=JSON.stringify({...JSON.parse(tt("patches")),...l}),l={},t(!1)},de("resetPixels").onclick=()=>{s(),t(!1)},de("scan").onclick=async()=>{let{m:h,times:f,position:d,target:g}=e(),y=de("yearMap").getContext("2d"),p=tt("date").slice(0,4);if(!h)return;let m=n?[720]:f;y.fillStyle="#132422",y.fillRect(0,0,540,300),y.font="15px system-ui";for(let S=0;S<12;S++){if(e().m!==h)return;let M=Nt(p+"-"+String(S+1).padStart(2,"0")+"-15");y.fillStyle="#ecd5ae",y.fillText(S+1,3,18+S*25),m.forEach((T,L)=>{let I=d(T,M),R=g(T,M),B=Ni(I,Hn(h,I,R,!1),!0);y.fillStyle=I.alt<=0?"#445255":B==="clear"?"#56be94":B==="weak"?"#e8b769":"#d66954",y.fillRect(32+505*L/m.length,S*25,505/m.length-1,23)}),await new Promise(requestAnimationFrame)}},de("compare").onclick=()=>{let{m:h,mesh:f,position:d,times:g,target:y}=e();if(!h)return;let p=0,m=0,S=Nt(tt("date")),M=n?[720]:g;for(let L of M){let I=d(L,S),R=Hn(h,I,y(L,S),!1);m+=R.signal-R.leak,p+=Ni(I,R,!0)==="clear"}let T=document.createElement("p");T.textContent=tt("date")+" \xB7 \xD8"+2*h.radius+" \xD7 "+h.length.toFixed(1)+" mm \xB7 "+(f.volume/1e3).toFixed(2)+" cm\xB3 \xB7 "+p+"/"+M.length+" claras \xB7 contraste medio "+Math.round(m*100/M.length)+" %",de("compareRows").prepend(T),de("compareRows").children.length>2&&de("compareRows").lastChild.remove()};let u=document.createElement("script");return u.src="/sunring-design/atlas.js",u.onload=()=>{de("atlas").innerHTML='<svg viewBox="0 0 360 180"><path fill="#557575" fill-rule="evenodd" d="'+coast+'"/><path stroke="#b2d8d5" opacity=".32" d="M0 90H360M180 0V180"/><circle r="4" fill="#ffbf64"/></svg>';let h=de("atlas").firstChild;function f(){h.lastChild.setAttribute("transform","translate("+(180+Et("lon"))+" "+(90-Et("lat"))+")")}function d(y,p,m,S){de("locality").value=y,de("lat").value=p,de("lon").value=m,de("city").value="Personalizada",de("elev").value=0,de("matches").replaceChildren();let M={ES:m<-13?"Atlantic/Canary":"Europe/Madrid",GB:"Europe/London",DE:"Europe/Berlin",FR:"Europe/Paris",IT:"Europe/Rome",JP:"Asia/Tokyo",CN:"Asia/Shanghai",AR:"America/Argentina/Buenos_Aires"}[S];M&&(de("zone").value=M),f(),t(!1)}h.onclick=y=>{let p=new DOMPoint(y.clientX,y.clientY).matrixTransform(h.getScreenCTM().inverse());d("",(90-p.y).toFixed(4),(p.x-180).toFixed(4))};let g=y=>y.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");de("locality").oninput=()=>{let y=g(tt("locality").trim());if(de("matches").replaceChildren(),!(y.length<2))for(let[p,m,S,M]of cities.filter(T=>g(T[0]).startsWith(y)||{London:"londres",Lisbon:"lisboa",Tokyo:"tokio",Beijing:"pekin","New York":"nueva york"}[T[0]]?.startsWith(y)).slice(0,6)){let T=document.createElement("button");T.textContent=p+" \xB7 "+m,T.onclick=()=>d(p,S,M,m),de("matches").append(T)}},de("city").addEventListener("change",()=>{de("locality").value=tt("city"),f()});for(let y of["lat","lon"])de(y).addEventListener("input",f);f()},document.head.append(u),a(),()=>{if(l={},c(),n)return;let h=de("dial").getContext("2d");h.fillStyle="#142a29",h.fillRect(0,0,480,132),h.textAlign="center",h.font="16px system-ui";for(let f=-30;f<=30;f++){let d=240+f*7;h.fillStyle="#edc489",h.fillRect(d,50,1,f%5?8:18),f%10===0&&h.fillText(f+"\xB0",d,90)}h.fillStyle="#e5915f",h.fillRect(239+Et("trim")*7,30,3,44),h.fillText(tt("trim")+"\xB0 \xB7 \u03B4 "+Nt(tt("date")).toFixed(2)+"\xB0",240,117),de("programHint").textContent=tt("program")==="full"?"06:20\u201317:40 \xB7 canales extremos experimentales. El Sol rasante limita la lectura.":""}}var $f=0,Tu=1,Zf=2;var Ph=1,jf=2,bi=3,qi=0,pn=1,xn=2,Wi=0,jr=1,Cu=2,Ru=3,Pu=4,Jf=5,pr=100,Kf=101,Qf=102,ep=103,tp=104,np=200,ip=201,rp=202,sp=203,vl=204,_l=205,ap=206,op=207,lp=208,cp=209,up=210,hp=211,dp=212,fp=213,pp=214,yl=0,xl=1,Ml=2,es=3,bl=4,Sl=5,wl=6,El=7,Ih=0,mp=1,gp=2,Xi=0,vp=1,_p=2,yp=3,Dc=4,xp=5,Mp=6,bp=7;var Lh=300,ts=301,ns=302,Al=303,Tl=304,oo=306,Cl=1e3,Ei=1001,Rl=1002,Xn=1003,Sp=1004;var la=1005;var ti=1006,Oo=1007;var gr=1008;var Ci=1009,Dh=1010,Uh=1011,Ws=1012,Uc=1013,vr=1014,Ai=1015,Ks=1016,Nc=1017,Fc=1018,is=1020,Nh=35902,Fh=1021,Oh=1022,ni=1023,Bh=1024,zh=1025,Jr=1026,rs=1027,kh=1028,Oc=1029,Vh=1030,Bc=1031;var zc=1033,La=33776,Da=33777,Ua=33778,Na=33779,Pl=35840,Il=35841,Ll=35842,Dl=35843,Ul=36196,Nl=37492,Fl=37496,Ol=37808,Bl=37809,zl=37810,kl=37811,Vl=37812,Hl=37813,Gl=37814,Wl=37815,Xl=37816,ql=37817,Yl=37818,$l=37819,Zl=37820,jl=37821,Fa=36492,Jl=36494,Kl=36495,Hh=36283,Ql=36284,ec=36285,tc=36286;var Ba=2300,nc=2301,Bo=2302,Iu=2400,Lu=2401,Du=2402;var wp=3200,Ep=3201;var Gh=0,Ap=1,Gi="",Bn="srgb",ji="srgb-linear",kc="display-p3",lo="display-p3-linear",za="linear",Wt="srgb",ka="rec709",Va="p3";var Nr=7680;var Uu=519,Tp=512,Cp=513,Rp=514,Wh=515,Pp=516,Ip=517,Lp=518,Dp=519,Nu=35044;var Fu="300 es",Ti=2e3,Ha=2001,Yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zo=Math.PI/180,ic=180/Math.PI;function Qs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function Cn(i,e,t){return Math.max(e,Math.min(t,i))}function Up(i,e){return(i%e+e)%e}function ko(i,e,t){return(1-t)*i+t*e}function Us(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Tn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Rt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],y=r[0],p=r[3],m=r[6],S=r[1],M=r[4],T=r[7],L=r[2],I=r[5],R=r[8];return s[0]=o*y+a*S+l*L,s[3]=o*p+a*M+l*I,s[6]=o*m+a*T+l*R,s[1]=c*y+u*S+h*L,s[4]=c*p+u*M+h*I,s[7]=c*m+u*T+h*R,s[2]=f*y+d*S+g*L,s[5]=f*p+d*M+g*I,s[8]=f*m+d*T+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,g=t*h+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(r*c-u*n)*y,e[2]=(a*n-r*o)*y,e[3]=f*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Vo.makeScale(e,t)),this}rotate(e){return this.premultiply(Vo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vo=new vt;function Xh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ga(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Np(){let i=Ga("canvas");return i.style.display="block",i}var Ou={};function Oa(i){i in Ou||(Ou[i]=!0,console.warn(i))}function Fp(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Op(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Bp(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Bu=new vt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),zu=new vt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ns={[ji]:{transfer:za,primaries:ka,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Bn]:{transfer:Wt,primaries:ka,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[lo]:{transfer:za,primaries:Va,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(zu),fromReference:i=>i.applyMatrix3(Bu)},[kc]:{transfer:Wt,primaries:Va,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(zu),fromReference:i=>i.applyMatrix3(Bu).convertLinearToSRGB()}},zp=new Set([ji,lo]),Lt={enabled:!0,_workingColorSpace:ji,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!zp.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Ns[e].toReference,r=Ns[t].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Ns[i].primaries},getTransfer:function(i){return i===Gi?za:Ns[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(Ns[e].luminanceCoefficients)}};function Kr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ho(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fr,rc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fr===void 0&&(Fr=Ga("canvas")),Fr.width=e.width,Fr.height=e.height;let n=Fr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Fr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ga("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Kr(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Kr(t[n]/255)*255):t[n]=Kr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kp=0,Wa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Qs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Go(r[o].image)):s.push(Go(r[o]))}else s=Go(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Go(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vp=0,zn=class i extends Yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ei,r=Ei,s=ti,o=gr,a=ni,l=Ci,c=i.DEFAULT_ANISOTROPY,u=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Qs(),this.name="",this.source=new Wa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cl:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case Rl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cl:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case Rl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Lh;zn.DEFAULT_ANISOTROPY=1;var Ot=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],y=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,T=(d+1)/2,L=(m+1)/2,I=(u+f)/4,R=(h+y)/4,B=(g+p)/4;return M>T&&M>L?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=I/n,s=R/n):T>L?T<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),n=I/r,s=B/r):L<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),n=R/s,r=B/s),this.set(n,r,s,t),this}let S=Math.sqrt((p-g)*(p-g)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(h-y)/S,this.z=(f-u)/S,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sc=class extends Yi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new zn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Wa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ri=class extends sc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xa=class extends zn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ac=class extends zn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Xn,this.minFilter=Xn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $i=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],d=s[o+1],g=s[o+2],y=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=y;return}if(h!==y||l!==f||c!==d||u!==g){let p=1-a,m=l*f+c*d+u*g+h*y,S=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let L=Math.sqrt(M),I=Math.atan2(L,m*S);p=Math.sin(p*I)/L,a=Math.sin(a*I)/L}let T=a*S;if(l=l*p+f*T,c=c*p+d*T,u=u*p+g*T,h=h*p+y*T,p===1-a){let L=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=L,c*=L,u*=L,h*=L}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),h=a(s/2),f=l(n/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Cn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ku.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ku.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wo.copy(this).projectOnVector(e),this.sub(Wo)}reflect(e){return this.sub(Wo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wo=new W,ku=new $i,ii=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(s,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fs),ua.subVectors(this.max,Fs),Or.subVectors(e.a,Fs),Br.subVectors(e.b,Fs),zr.subVectors(e.c,Fs),Oi.subVectors(Br,Or),Bi.subVectors(zr,Br),or.subVectors(Or,zr);let t=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-or.z,or.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,or.z,0,-or.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-or.y,or.x,0];return!Xo(t,Or,Br,zr,ua)||(t=[1,0,0,0,1,0,0,0,1],!Xo(t,Or,Br,zr,ua))?!1:(ha.crossVectors(Oi,Bi),t=[ha.x,ha.y,ha.z],Xo(t,Or,Br,zr,ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},vi=[new W,new W,new W,new W,new W,new W,new W,new W],Kn=new W,ca=new ii,Or=new W,Br=new W,zr=new W,Oi=new W,Bi=new W,or=new W,Fs=new W,ua=new W,ha=new W,lr=new W;function Xo(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){lr.fromArray(i,s);let a=r.x*Math.abs(lr.x)+r.y*Math.abs(lr.y)+r.z*Math.abs(lr.z),l=e.dot(lr),c=t.dot(lr),u=n.dot(lr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Hp=new ii,Os=new W,qo=new W,ss=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Os.subVectors(e,this.center);let t=Os.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Os,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Os.copy(e.center).add(qo)),this.expandByPoint(Os.copy(e.center).sub(qo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},_i=new W,Yo=new W,da=new W,zi=new W,$o=new W,fa=new W,Zo=new W,Xs=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Yo.copy(e).add(t).multiplyScalar(.5),da.copy(t).sub(e).normalize(),zi.copy(this.origin).sub(Yo);let s=e.distanceTo(t)*.5,o=-this.direction.dot(da),a=zi.dot(this.direction),l=-zi.dot(da),c=zi.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){let y=1/u;h*=y,f*=y,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Yo).addScaledVector(da,f),d}intersectSphere(e,t){_i.subVectors(e.center,this.origin);let n=_i.dot(this.direction),r=_i.dot(_i)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,n,r,s){$o.subVectors(t,e),fa.subVectors(n,e),Zo.crossVectors($o,fa);let o=this.direction.dot(Zo),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zi.subVectors(this.origin,e);let l=a*this.direction.dot(fa.crossVectors(zi,fa));if(l<0)return null;let c=a*this.direction.dot($o.cross(zi));if(c<0||l+c>o)return null;let u=-a*zi.dot(Zo);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Vt=class i{constructor(e,t,n,r,s,o,a,l,c,u,h,f,d,g,y,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,h,f,d,g,y,p)}set(e,t,n,r,s,o,a,l,c,u,h,f,d,g,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/kr.setFromMatrixColumn(e,0).length(),s=1/kr.setFromMatrixColumn(e,1).length(),o=1/kr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,y=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,y=c*h;t[0]=f+y*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,y=c*h;t[0]=f-y*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,y=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+y,t[1]=l*h,t[5]=y*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=y-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-y*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+y,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gp,e,Wp)}lookAt(e,t,n){let r=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),ki.crossVectors(n,Fn),ki.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),ki.crossVectors(n,Fn)),ki.normalize(),pa.crossVectors(Fn,ki),r[0]=ki.x,r[4]=pa.x,r[8]=Fn.x,r[1]=ki.y,r[5]=pa.y,r[9]=Fn.y,r[2]=ki.z,r[6]=pa.z,r[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],y=n[6],p=n[10],m=n[14],S=n[3],M=n[7],T=n[11],L=n[15],I=r[0],R=r[4],B=r[8],K=r[12],x=r[1],w=r[5],J=r[9],H=r[13],k=r[2],G=r[6],V=r[10],se=r[14],ee=r[3],Ae=r[7],pe=r[11],Ee=r[15];return s[0]=o*I+a*x+l*k+c*ee,s[4]=o*R+a*w+l*G+c*Ae,s[8]=o*B+a*J+l*V+c*pe,s[12]=o*K+a*H+l*se+c*Ee,s[1]=u*I+h*x+f*k+d*ee,s[5]=u*R+h*w+f*G+d*Ae,s[9]=u*B+h*J+f*V+d*pe,s[13]=u*K+h*H+f*se+d*Ee,s[2]=g*I+y*x+p*k+m*ee,s[6]=g*R+y*w+p*G+m*Ae,s[10]=g*B+y*J+p*V+m*pe,s[14]=g*K+y*H+p*se+m*Ee,s[3]=S*I+M*x+T*k+L*ee,s[7]=S*R+M*w+T*G+L*Ae,s[11]=S*B+M*J+T*V+L*pe,s[15]=S*K+M*H+T*se+L*Ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],y=e[7],p=e[11],m=e[15];return g*(+s*l*h-r*c*h-s*a*f+n*c*f+r*a*d-n*l*d)+y*(+t*l*d-t*c*f+s*o*f-r*o*d+r*c*u-s*l*u)+p*(+t*c*h-t*a*d-s*o*h+n*o*d+s*a*u-n*c*u)+m*(-r*a*u-t*l*h+t*a*f+r*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],y=e[13],p=e[14],m=e[15],S=h*p*c-y*f*c+y*l*d-a*p*d-h*l*m+a*f*m,M=g*f*c-u*p*c-g*l*d+o*p*d+u*l*m-o*f*m,T=u*y*c-g*h*c+g*a*d-o*y*d-u*a*m+o*h*m,L=g*h*l-u*y*l-g*a*f+o*y*f+u*a*p-o*h*p,I=t*S+n*M+r*T+s*L;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/I;return e[0]=S*R,e[1]=(y*f*s-h*p*s-y*r*d+n*p*d+h*r*m-n*f*m)*R,e[2]=(a*p*s-y*l*s+y*r*c-n*p*c-a*r*m+n*l*m)*R,e[3]=(h*l*s-a*f*s-h*r*c+n*f*c+a*r*d-n*l*d)*R,e[4]=M*R,e[5]=(u*p*s-g*f*s+g*r*d-t*p*d-u*r*m+t*f*m)*R,e[6]=(g*l*s-o*p*s-g*r*c+t*p*c+o*r*m-t*l*m)*R,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*d+t*l*d)*R,e[8]=T*R,e[9]=(g*h*s-u*y*s-g*n*d+t*y*d+u*n*m-t*h*m)*R,e[10]=(o*y*s-g*a*s+g*n*c-t*y*c-o*n*m+t*a*m)*R,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*d-t*a*d)*R,e[12]=L*R,e[13]=(u*y*r-g*h*r+g*n*f-t*y*f-u*n*p+t*h*p)*R,e[14]=(g*a*r-o*y*r-g*n*l+t*y*l+o*n*p-t*a*p)*R,e[15]=(o*h*r-u*a*r+u*n*l-t*h*l-o*n*f+t*a*f)*R,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,g=s*h,y=o*u,p=o*h,m=a*h,S=l*c,M=l*u,T=l*h,L=n.x,I=n.y,R=n.z;return r[0]=(1-(y+m))*L,r[1]=(d+T)*L,r[2]=(g-M)*L,r[3]=0,r[4]=(d-T)*I,r[5]=(1-(f+m))*I,r[6]=(p+S)*I,r[7]=0,r[8]=(g+M)*R,r[9]=(p-S)*R,r[10]=(1-(f+y))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=kr.set(r[0],r[1],r[2]).length(),o=kr.set(r[4],r[5],r[6]).length(),a=kr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Qn.copy(this);let c=1/s,u=1/o,h=1/a;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=h,Qn.elements[9]*=h,Qn.elements[10]*=h,t.setFromRotationMatrix(Qn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Ti){let l=this.elements,c=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),d,g;if(a===Ti)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Ha)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Ti){let l=this.elements,c=1/(t-e),u=1/(n-r),h=1/(o-s),f=(t+e)*c,d=(n+r)*u,g,y;if(a===Ti)g=(o+s)*h,y=-2*h;else if(a===Ha)g=s*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},kr=new W,Qn=new Vt,Gp=new W(0,0,0),Wp=new W(1,1,1),ki=new W,pa=new W,Fn=new W,Vu=new Vt,Hu=new $i,ui=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Cn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Cn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Cn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Cn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hu.setFromEuler(this),this.setFromQuaternion(Hu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var qs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xp=0,Gu=new W,Vr=new $i,yi=new Vt,ma=new W,Bs=new W,qp=new W,Yp=new $i,Wu=new W(1,0,0),Xu=new W(0,1,0),qu=new W(0,0,1),Yu={type:"added"},$p={type:"removed"},Hr={type:"childadded",child:null},jo={type:"childremoved",child:null},mn=class i extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new ui,n=new $i,r=new W(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Vt},normalMatrix:{value:new vt}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vr.setFromAxisAngle(e,t),this.quaternion.multiply(Vr),this}rotateOnWorldAxis(e,t){return Vr.setFromAxisAngle(e,t),this.quaternion.premultiply(Vr),this}rotateX(e){return this.rotateOnAxis(Wu,e)}rotateY(e){return this.rotateOnAxis(Xu,e)}rotateZ(e){return this.rotateOnAxis(qu,e)}translateOnAxis(e,t){return Gu.copy(e).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wu,e)}translateY(e){return this.translateOnAxis(Xu,e)}translateZ(e){return this.translateOnAxis(qu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ma.copy(e):ma.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Bs,ma,this.up):yi.lookAt(ma,Bs,this.up),this.quaternion.setFromRotationMatrix(yi),r&&(yi.extractRotation(r.matrixWorld),Vr.setFromRotationMatrix(yi),this.quaternion.premultiply(Vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yu),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($p),jo.child=e,this.dispatchEvent(jo),jo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yu),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,e,qp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Yp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};mn.DEFAULT_UP=new W(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new W,xi=new W,Jo=new W,Mi=new W,Gr=new W,Wr=new W,$u=new W,Ko=new W,Qo=new W,el=new W,tl=new Ot,nl=new Ot,il=new Ot,wi=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ei.subVectors(e,t),r.cross(ei);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ei.subVectors(r,t),xi.subVectors(n,t),Jo.subVectors(e,t);let o=ei.dot(ei),a=ei.dot(xi),l=ei.dot(Jo),c=xi.dot(xi),u=xi.dot(Jo),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Mi.x),l.addScaledVector(o,Mi.y),l.addScaledVector(a,Mi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return tl.setScalar(0),nl.setScalar(0),il.setScalar(0),tl.fromBufferAttribute(e,t),nl.fromBufferAttribute(e,n),il.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(tl,s.x),o.addScaledVector(nl,s.y),o.addScaledVector(il,s.z),o}static isFrontFacing(e,t,n,r){return ei.subVectors(n,t),xi.subVectors(e,t),ei.cross(xi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),ei.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Gr.subVectors(r,n),Wr.subVectors(s,n),Ko.subVectors(e,n);let l=Gr.dot(Ko),c=Wr.dot(Ko);if(l<=0&&c<=0)return t.copy(n);Qo.subVectors(e,r);let u=Gr.dot(Qo),h=Wr.dot(Qo);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Gr,o);el.subVectors(e,s);let d=Gr.dot(el),g=Wr.dot(el);if(g>=0&&d<=g)return t.copy(s);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Wr,a);let p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return $u.subVectors(s,r),a=(h-u)/(h-u+(d-g)),t.copy(r).addScaledVector($u,a);let m=1/(p+y+f);return o=y*m,a=f*m,t.copy(n).addScaledVector(Gr,o).addScaledVector(Wr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},ga={h:0,s:0,l:0};function rl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var _t=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Lt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Lt.workingColorSpace){if(e=Up(e,1),t=Cn(t,0,1),n=Cn(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=rl(o,s,e+1/3),this.g=rl(o,s,e),this.b=rl(o,s,e-1/3)}return Lt.toWorkingColorSpace(this,r),this}setStyle(e,t=Bn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bn){let n=qh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Kr(e.r),this.g=Kr(e.g),this.b=Kr(e.b),this}copyLinearToSRGB(e){return this.r=Ho(e.r),this.g=Ho(e.g),this.b=Ho(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bn){return Lt.fromWorkingColorSpace(fn.copy(this),e),Math.round(Cn(fn.r*255,0,255))*65536+Math.round(Cn(fn.g*255,0,255))*256+Math.round(Cn(fn.b*255,0,255))}getHexString(e=Bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.fromWorkingColorSpace(fn.copy(this),t);let n=fn.r,r=fn.g,s=fn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Lt.workingColorSpace){return Lt.fromWorkingColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Bn){Lt.fromWorkingColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,r=fn.b;return e!==Bn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+t,Vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vi),e.getHSL(ga);let n=ko(Vi.h,ga.h,t),r=ko(Vi.s,ga.s,t),s=ko(Vi.l,ga.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new _t;_t.NAMES=qh;var Zp=0,Zi=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=jr,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vl,this.blendDst=_l,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nr,this.stencilZFail=Nr,this.stencilZPass=Nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==jr&&(n.blending=this.blending),this.side!==qi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vl&&(n.blendSrc=this.blendSrc),this.blendDst!==_l&&(n.blendDst=this.blendDst),this.blendEquation!==pr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Nr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Nr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Nr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},qn=class extends Zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Kt=new W,va=new Rt,Mn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nu,this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXY(t,va.x,va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Us(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Us(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Us(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Us(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Us(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),n=Tn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),n=Tn(n,this.array),r=Tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Tn(t,this.array),n=Tn(n,this.array),r=Tn(r,this.array),s=Tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nu&&(e.usage=this.usage),e}};var qa=class extends Mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ya=class extends Mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tn=class extends Mn{constructor(e,t,n){super(new Float32Array(e),t,n)}},jp=0,Wn=new Vt,sl=new mn,Xr=new W,On=new ii,zs=new ii,an=new W,bn=class i extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xh(e)?Ya:qa)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new vt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return sl.lookAt(e),sl.updateMatrix(),this.applyMatrix4(sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new tn(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];On.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];zs.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(On.min,zs.min),On.expandByPoint(an),an.addVectors(On.max,zs.max),On.expandByPoint(an)):(On.expandByPoint(zs.min),On.expandByPoint(zs.max))}On.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)an.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(an));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)an.fromBufferAttribute(a,c),l&&(Xr.fromBufferAttribute(e,c),an.add(Xr)),r=Math.max(r,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let B=0;B<n.count;B++)a[B]=new W,l[B]=new W;let c=new W,u=new W,h=new W,f=new Rt,d=new Rt,g=new Rt,y=new W,p=new W;function m(B,K,x){c.fromBufferAttribute(n,B),u.fromBufferAttribute(n,K),h.fromBufferAttribute(n,x),f.fromBufferAttribute(s,B),d.fromBufferAttribute(s,K),g.fromBufferAttribute(s,x),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let w=1/(d.x*g.y-g.x*d.y);isFinite(w)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(w),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(w),a[B].add(y),a[K].add(y),a[x].add(y),l[B].add(p),l[K].add(p),l[x].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let B=0,K=S.length;B<K;++B){let x=S[B],w=x.start,J=x.count;for(let H=w,k=w+J;H<k;H+=3)m(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let M=new W,T=new W,L=new W,I=new W;function R(B){L.fromBufferAttribute(r,B),I.copy(L);let K=a[B];M.copy(K),M.sub(L.multiplyScalar(L.dot(K))).normalize(),T.crossVectors(I,K);let w=T.dot(l[B])<0?-1:1;o.setXYZW(B,M.x,M.y,M.z,w)}for(let B=0,K=S.length;B<K;++B){let x=S[B],w=x.start,J=x.count;for(let H=w,k=w+J;H<k;H+=3)R(e.getX(H+0)),R(e.getX(H+1)),R(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new W,s=new W,o=new W,a=new W,l=new W,c=new W,u=new W,h=new W;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),y=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,p),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let y=0,p=l.length;y<p;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new Mn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zu=new Vt,cr=new Xs,_a=new ss,ju=new W,ya=new W,xa=new W,Ma=new W,al=new W,ba=new W,Ju=new W,Sa=new W,Dt=class extends mn{constructor(e=new bn,t=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){ba.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(al.fromBufferAttribute(h,e),o?ba.addScaledVector(al,u):ba.addScaledVector(al.sub(t),u))}t.add(ba)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(s),cr.copy(e.ray).recast(e.near),!(_a.containsPoint(cr.origin)===!1&&(cr.intersectSphere(_a,ju)===null||cr.origin.distanceToSquared(ju)>(e.far-e.near)**2))&&(Zu.copy(s).invert(),cr.copy(e.ray).applyMatrix4(Zu),!(n.boundingBox!==null&&cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,cr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let p=f[g],m=o[p.materialIndex],S=Math.max(p.start,d.start),M=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let T=S,L=M;T<L;T+=3){let I=a.getX(T),R=a.getX(T+1),B=a.getX(T+2);r=wa(this,m,e,n,c,u,h,I,R,B),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let p=g,m=y;p<m;p+=3){let S=a.getX(p),M=a.getX(p+1),T=a.getX(p+2);r=wa(this,o,e,n,c,u,h,S,M,T),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let p=f[g],m=o[p.materialIndex],S=Math.max(p.start,d.start),M=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let T=S,L=M;T<L;T+=3){let I=T,R=T+1,B=T+2;r=wa(this,m,e,n,c,u,h,I,R,B),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let p=g,m=y;p<m;p+=3){let S=p,M=p+1,T=p+2;r=wa(this,o,e,n,c,u,h,S,M,T),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function Jp(i,e,t,n,r,s,o,a){let l;if(e.side===pn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===qi,a),l===null)return null;Sa.copy(a),Sa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Sa);return c<t.near||c>t.far?null:{distance:c,point:Sa.clone(),object:i}}function wa(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,ya),i.getVertexPosition(l,xa),i.getVertexPosition(c,Ma);let u=Jp(i,e,t,n,ya,xa,Ma,Ju);if(u){let h=new W;wi.getBarycoord(Ju,ya,xa,Ma,h),r&&(u.uv=wi.getInterpolatedAttribute(r,a,l,c,h,new Rt)),s&&(u.uv1=wi.getInterpolatedAttribute(s,a,l,c,h,new Rt)),o&&(u.normal=wi.getInterpolatedAttribute(o,a,l,c,h,new W),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new W,materialIndex:0};wi.getNormal(ya,xa,Ma,f.normal),u.face=f,u.barycoord=h}return u}var _r=class i extends bn{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new tn(c,3)),this.setAttribute("normal",new tn(u,3)),this.setAttribute("uv",new tn(h,2));function g(y,p,m,S,M,T,L,I,R,B,K){let x=T/R,w=L/B,J=T/2,H=L/2,k=I/2,G=R+1,V=B+1,se=0,ee=0,Ae=new W;for(let pe=0;pe<V;pe++){let Ee=pe*w-H;for(let Ve=0;Ve<G;Ve++){let Xe=Ve*x-J;Ae[y]=Xe*S,Ae[p]=Ee*M,Ae[m]=k,c.push(Ae.x,Ae.y,Ae.z),Ae[y]=0,Ae[p]=0,Ae[m]=I>0?1:-1,u.push(Ae.x,Ae.y,Ae.z),h.push(Ve/R),h.push(1-pe/B),se+=1}}for(let pe=0;pe<B;pe++)for(let Ee=0;Ee<R;Ee++){let Ve=f+Ee+G*pe,Xe=f+Ee+G*(pe+1),ie=f+(Ee+1)+G*(pe+1),ce=f+(Ee+1)+G*pe;l.push(Ve,Xe,ce),l.push(Xe,ie,ce),ee+=6}a.addGroup(d,ee,K),d+=ee,f+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function as(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function yn(i){let e={};for(let t=0;t<i.length;t++){let n=as(i[t]);for(let r in n)e[r]=n[r]}return e}function Kp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Yh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Lt.workingColorSpace}var Qp={clone:as,merge:yn},em=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hi=class extends Zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=em,this.fragmentShader=tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=as(e.uniforms),this.uniformsGroups=Kp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},$a=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Ti}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hi=new W,Ku=new Rt,Qu=new Rt,Rn=class extends $a{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ic*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ic*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,Ku,Qu),t.subVectors(Qu,Ku)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qr=-90,Yr=1,oc=class extends mn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Rn(qr,Yr,e,t);r.layers=this.layers,this.add(r);let s=new Rn(qr,Yr,e,t);s.layers=this.layers,this.add(s);let o=new Rn(qr,Yr,e,t);o.layers=this.layers,this.add(o);let a=new Rn(qr,Yr,e,t);a.layers=this.layers,this.add(a);let l=new Rn(qr,Yr,e,t);l.layers=this.layers,this.add(l);let c=new Rn(qr,Yr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ha)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Za=class extends zn{constructor(e,t,n,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:ts,super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lc=class extends Ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Za(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ti}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _r(5,5,5),s=new hi({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Wi});s.uniforms.tEquirect.value=t;let o=new Dt(r,s),a=t.minFilter;return t.minFilter===gr&&(t.minFilter=ti),new oc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},ol=new W,nm=new W,im=new vt,Si=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ol.subVectors(n,t).cross(nm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ol),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||im.getNormalMatrix(e),r=this.coplanarPoint(ol).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ur=new ss,Ea=new W,Ys=class{constructor(e=new Si,t=new Si,n=new Si,r=new Si,s=new Si,o=new Si){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ti){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],h=r[6],f=r[7],d=r[8],g=r[9],y=r[10],p=r[11],m=r[12],S=r[13],M=r[14],T=r[15];if(n[0].setComponents(l-s,f-c,p-d,T-m).normalize(),n[1].setComponents(l+s,f+c,p+d,T+m).normalize(),n[2].setComponents(l+o,f+u,p+g,T+S).normalize(),n[3].setComponents(l-o,f-u,p-g,T-S).normalize(),n[4].setComponents(l-a,f-h,p-y,T-M).normalize(),t===Ti)n[5].setComponents(l+a,f+h,p+y,T+M).normalize();else if(t===Ha)n[5].setComponents(a,h,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){return ur.center.set(0,0,0),ur.radius=.7071067811865476,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ea.x=r.normal.x>0?e.max.x:e.min.x,Ea.y=r.normal.y>0?e.max.y:e.min.y,Ea.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $h(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function rm(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],y=h[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,h[f]=y)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let y=h[d];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var os=class i extends bn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],y=[],p=[];for(let m=0;m<u;m++){let S=m*f-o;for(let M=0;M<c;M++){let T=M*h-s;g.push(T,-S,0),y.push(0,0,1),p.push(M/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){let M=S+c*m,T=S+c*(m+1),L=S+1+c*(m+1),I=S+1+c*m;d.push(M,T,I),d.push(T,L,I)}this.setIndex(d),this.setAttribute("position",new tn(g,3)),this.setAttribute("normal",new tn(y,3)),this.setAttribute("uv",new tn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,am=`#ifdef USE_ALPHAHASH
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
#endif`,om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hm=`#ifdef USE_AOMAP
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
#endif`,dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fm=`#ifdef USE_BATCHING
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
#endif`,pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_m=`#ifdef USE_IRIDESCENCE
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
#endif`,ym=`#ifdef USE_BUMPMAP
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cm=`#define PI 3.141592653589793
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
} // validated`,Rm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pm=`vec3 transformedNormal = objectNormal;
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
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fm=`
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
}`,Om=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qm=`#ifdef USE_GRADIENTMAP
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
}`,Ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jm=`uniform bool receiveShadow;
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
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ng=`PhysicalMaterial material;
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
#endif`,ig=`struct PhysicalMaterial {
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
}`,rg=`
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
#endif`,sg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,og=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pg=`#if defined( USE_POINTS_UV )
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
#endif`,mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_g=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`#ifdef USE_MORPHTARGETS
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
#endif`,Mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tg=`#ifdef USE_NORMALMAP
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
#endif`,Cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ig=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Og=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gg=`float getShadowMask() {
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
}`,Wg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xg=`#ifdef USE_SKINNING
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
#endif`,qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yg=`#ifdef USE_SKINNING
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
#endif`,$g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kg=`#ifdef USE_TRANSMISSION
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
#endif`,Qg=`#ifdef USE_TRANSMISSION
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s0=`uniform sampler2D t2D;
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u0=`#include <common>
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
}`,h0=`#if DEPTH_PACKING == 3200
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
}`,d0=`#define DISTANCE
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
}`,f0=`#define DISTANCE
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`uniform float scale;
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
}`,v0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,y0=`uniform vec3 diffuse;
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
}`,x0=`#define LAMBERT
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
}`,M0=`#define LAMBERT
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
}`,b0=`#define MATCAP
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
}`,S0=`#define MATCAP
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
}`,w0=`#define NORMAL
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
}`,E0=`#define NORMAL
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
}`,A0=`#define PHONG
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
}`,T0=`#define PHONG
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
}`,C0=`#define STANDARD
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
}`,R0=`#define STANDARD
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
}`,P0=`#define TOON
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
}`,I0=`#define TOON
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
}`,L0=`uniform float size;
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
}`,D0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,N0=`uniform vec3 color;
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
}`,F0=`uniform float rotation;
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
}`,O0=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:sm,alphahash_pars_fragment:am,alphamap_fragment:om,alphamap_pars_fragment:lm,alphatest_fragment:cm,alphatest_pars_fragment:um,aomap_fragment:hm,aomap_pars_fragment:dm,batching_pars_vertex:fm,batching_vertex:pm,begin_vertex:mm,beginnormal_vertex:gm,bsdfs:vm,iridescence_fragment:_m,bumpmap_pars_fragment:ym,clipping_planes_fragment:xm,clipping_planes_pars_fragment:Mm,clipping_planes_pars_vertex:bm,clipping_planes_vertex:Sm,color_fragment:wm,color_pars_fragment:Em,color_pars_vertex:Am,color_vertex:Tm,common:Cm,cube_uv_reflection_fragment:Rm,defaultnormal_vertex:Pm,displacementmap_pars_vertex:Im,displacementmap_vertex:Lm,emissivemap_fragment:Dm,emissivemap_pars_fragment:Um,colorspace_fragment:Nm,colorspace_pars_fragment:Fm,envmap_fragment:Om,envmap_common_pars_fragment:Bm,envmap_pars_fragment:zm,envmap_pars_vertex:km,envmap_physical_pars_fragment:Jm,envmap_vertex:Vm,fog_vertex:Hm,fog_pars_vertex:Gm,fog_fragment:Wm,fog_pars_fragment:Xm,gradientmap_pars_fragment:qm,lightmap_pars_fragment:Ym,lights_lambert_fragment:$m,lights_lambert_pars_fragment:Zm,lights_pars_begin:jm,lights_toon_fragment:Km,lights_toon_pars_fragment:Qm,lights_phong_fragment:eg,lights_phong_pars_fragment:tg,lights_physical_fragment:ng,lights_physical_pars_fragment:ig,lights_fragment_begin:rg,lights_fragment_maps:sg,lights_fragment_end:ag,logdepthbuf_fragment:og,logdepthbuf_pars_fragment:lg,logdepthbuf_pars_vertex:cg,logdepthbuf_vertex:ug,map_fragment:hg,map_pars_fragment:dg,map_particle_fragment:fg,map_particle_pars_fragment:pg,metalnessmap_fragment:mg,metalnessmap_pars_fragment:gg,morphinstance_vertex:vg,morphcolor_vertex:_g,morphnormal_vertex:yg,morphtarget_pars_vertex:xg,morphtarget_vertex:Mg,normal_fragment_begin:bg,normal_fragment_maps:Sg,normal_pars_fragment:wg,normal_pars_vertex:Eg,normal_vertex:Ag,normalmap_pars_fragment:Tg,clearcoat_normal_fragment_begin:Cg,clearcoat_normal_fragment_maps:Rg,clearcoat_pars_fragment:Pg,iridescence_pars_fragment:Ig,opaque_fragment:Lg,packing:Dg,premultiplied_alpha_fragment:Ug,project_vertex:Ng,dithering_fragment:Fg,dithering_pars_fragment:Og,roughnessmap_fragment:Bg,roughnessmap_pars_fragment:zg,shadowmap_pars_fragment:kg,shadowmap_pars_vertex:Vg,shadowmap_vertex:Hg,shadowmask_pars_fragment:Gg,skinbase_vertex:Wg,skinning_pars_vertex:Xg,skinning_vertex:qg,skinnormal_vertex:Yg,specularmap_fragment:$g,specularmap_pars_fragment:Zg,tonemapping_fragment:jg,tonemapping_pars_fragment:Jg,transmission_fragment:Kg,transmission_pars_fragment:Qg,uv_pars_fragment:e0,uv_pars_vertex:t0,uv_vertex:n0,worldpos_vertex:i0,background_vert:r0,background_frag:s0,backgroundCube_vert:a0,backgroundCube_frag:o0,cube_vert:l0,cube_frag:c0,depth_vert:u0,depth_frag:h0,distanceRGBA_vert:d0,distanceRGBA_frag:f0,equirect_vert:p0,equirect_frag:m0,linedashed_vert:g0,linedashed_frag:v0,meshbasic_vert:_0,meshbasic_frag:y0,meshlambert_vert:x0,meshlambert_frag:M0,meshmatcap_vert:b0,meshmatcap_frag:S0,meshnormal_vert:w0,meshnormal_frag:E0,meshphong_vert:A0,meshphong_frag:T0,meshphysical_vert:C0,meshphysical_frag:R0,meshtoon_vert:P0,meshtoon_frag:I0,points_vert:L0,points_frag:D0,shadow_vert:U0,shadow_frag:N0,sprite_vert:F0,sprite_frag:O0},De={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},li={basic:{uniforms:yn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:yn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new _t(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:yn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:yn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:yn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new _t(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:yn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:yn([De.points,De.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:yn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:yn([De.common,De.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:yn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:yn([De.sprite,De.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:yn([De.common,De.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:yn([De.lights,De.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};li.physical={uniforms:yn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var Aa={r:0,b:0,g:0},hr=new ui,B0=new Vt;function z0(i,e,t,n,r,s,o){let a=new _t(0),l=s===!0?0:1,c,u,h=null,f=0,d=null;function g(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?t:e).get(M)),M}function y(S){let M=!1,T=g(S);T===null?m(a,l):T&&T.isColor&&(m(T,1),M=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(S,M){let T=g(M);T&&(T.isCubeTexture||T.mapping===oo)?(u===void 0&&(u=new Dt(new _r(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:as(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),hr.copy(M.backgroundRotation),hr.x*=-1,hr.y*=-1,hr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(B0.makeRotationFromEuler(hr)),u.material.toneMapped=Lt.getTransfer(T.colorSpace)!==Wt,(h!==T||f!==T.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=T,f=T.version,d=i.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Dt(new os(2,2),new hi({name:"BackgroundMaterial",uniforms:as(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Lt.getTransfer(T.colorSpace)!==Wt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||f!==T.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=T,f=T.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function m(S,M){S.getRGB(Aa,Yh(i)),n.buffers.color.setClear(Aa.r,Aa.g,Aa.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),l=M,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,m(a,l)},render:y,addToRenderList:p}}function k0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(x,w,J,H,k){let G=!1,V=h(H,J,w);s!==V&&(s=V,c(s.object)),G=d(x,H,J,k),G&&g(x,H,J,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,T(x,w,J,H),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function u(x){return i.deleteVertexArray(x)}function h(x,w,J){let H=J.wireframe===!0,k=n[x.id];k===void 0&&(k={},n[x.id]=k);let G=k[w.id];G===void 0&&(G={},k[w.id]=G);let V=G[H];return V===void 0&&(V=f(l()),G[H]=V),V}function f(x){let w=[],J=[],H=[];for(let k=0;k<t;k++)w[k]=0,J[k]=0,H[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:J,attributeDivisors:H,object:x,attributes:{},index:null}}function d(x,w,J,H){let k=s.attributes,G=w.attributes,V=0,se=J.getAttributes();for(let ee in se)if(se[ee].location>=0){let pe=k[ee],Ee=G[ee];if(Ee===void 0&&(ee==="instanceMatrix"&&x.instanceMatrix&&(Ee=x.instanceMatrix),ee==="instanceColor"&&x.instanceColor&&(Ee=x.instanceColor)),pe===void 0||pe.attribute!==Ee||Ee&&pe.data!==Ee.data)return!0;V++}return s.attributesNum!==V||s.index!==H}function g(x,w,J,H){let k={},G=w.attributes,V=0,se=J.getAttributes();for(let ee in se)if(se[ee].location>=0){let pe=G[ee];pe===void 0&&(ee==="instanceMatrix"&&x.instanceMatrix&&(pe=x.instanceMatrix),ee==="instanceColor"&&x.instanceColor&&(pe=x.instanceColor));let Ee={};Ee.attribute=pe,pe&&pe.data&&(Ee.data=pe.data),k[ee]=Ee,V++}s.attributes=k,s.attributesNum=V,s.index=H}function y(){let x=s.newAttributes;for(let w=0,J=x.length;w<J;w++)x[w]=0}function p(x){m(x,0)}function m(x,w){let J=s.newAttributes,H=s.enabledAttributes,k=s.attributeDivisors;J[x]=1,H[x]===0&&(i.enableVertexAttribArray(x),H[x]=1),k[x]!==w&&(i.vertexAttribDivisor(x,w),k[x]=w)}function S(){let x=s.newAttributes,w=s.enabledAttributes;for(let J=0,H=w.length;J<H;J++)w[J]!==x[J]&&(i.disableVertexAttribArray(J),w[J]=0)}function M(x,w,J,H,k,G,V){V===!0?i.vertexAttribIPointer(x,w,J,k,G):i.vertexAttribPointer(x,w,J,H,k,G)}function T(x,w,J,H){y();let k=H.attributes,G=J.getAttributes(),V=w.defaultAttributeValues;for(let se in G){let ee=G[se];if(ee.location>=0){let Ae=k[se];if(Ae===void 0&&(se==="instanceMatrix"&&x.instanceMatrix&&(Ae=x.instanceMatrix),se==="instanceColor"&&x.instanceColor&&(Ae=x.instanceColor)),Ae!==void 0){let pe=Ae.normalized,Ee=Ae.itemSize,Ve=e.get(Ae);if(Ve===void 0)continue;let Xe=Ve.buffer,ie=Ve.type,ce=Ve.bytesPerElement,ge=ie===i.INT||ie===i.UNSIGNED_INT||Ae.gpuType===Uc;if(Ae.isInterleavedBufferAttribute){let Me=Ae.data,qe=Me.stride,He=Ae.offset;if(Me.isInstancedInterleavedBuffer){for(let Oe=0;Oe<ee.locationSize;Oe++)m(ee.location+Oe,Me.meshPerAttribute);x.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Oe=0;Oe<ee.locationSize;Oe++)p(ee.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let Oe=0;Oe<ee.locationSize;Oe++)M(ee.location+Oe,Ee/ee.locationSize,ie,pe,qe*ce,(He+Ee/ee.locationSize*Oe)*ce,ge)}else{if(Ae.isInstancedBufferAttribute){for(let Me=0;Me<ee.locationSize;Me++)m(ee.location+Me,Ae.meshPerAttribute);x.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let Me=0;Me<ee.locationSize;Me++)p(ee.location+Me);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let Me=0;Me<ee.locationSize;Me++)M(ee.location+Me,Ee/ee.locationSize,ie,pe,Ee*ce,Ee/ee.locationSize*Me*ce,ge)}}else if(V!==void 0){let pe=V[se];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(ee.location,pe);break;case 3:i.vertexAttrib3fv(ee.location,pe);break;case 4:i.vertexAttrib4fv(ee.location,pe);break;default:i.vertexAttrib1fv(ee.location,pe)}}}}S()}function L(){B();for(let x in n){let w=n[x];for(let J in w){let H=w[J];for(let k in H)u(H[k].object),delete H[k];delete w[J]}delete n[x]}}function I(x){if(n[x.id]===void 0)return;let w=n[x.id];for(let J in w){let H=w[J];for(let k in H)u(H[k].object),delete H[k];delete w[J]}delete n[x.id]}function R(x){for(let w in n){let J=n[w];if(J[x.id]===void 0)continue;let H=J[x.id];for(let k in H)u(H[k].object),delete H[k];delete J[x.id]}}function B(){K(),o=!0,s!==r&&(s=r,c(s.object))}function K(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:B,resetDefaultState:K,dispose:L,releaseStatesOfGeometry:I,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:p,disableUnusedAttributes:S}}function V0(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let y=0;y<h;y++)g+=u[y];for(let y=0;y<f.length;y++)t.update(g,n,f[y])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function H0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==ni&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let B=R===Ks&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Ci&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Ai&&!B)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(f===!0){let R=e.get("EXT_clip_control");R.clipControlEXT(R.LOWER_LEFT_EXT,R.ZERO_TO_ONE_EXT)}let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:T,vertexTextures:L,maxSamples:I}}function G0(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Si,a=new vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,y=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!r||g===null||g.length===0||s&&!p)s?u(null):c();else{let S=s?0:n,M=S*4,T=m.clippingState||null;l.value=T,T=u(g,f,M,d);for(let L=0;L!==M;++L)T[L]=t[L];m.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let y=h!==null?h.length:0,p=null;if(y!==0){if(p=l.value,g!==!0||p===null){let m=d+y*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,T=d;M!==y;++M,T+=4)o.copy(h[M]).applyMatrix4(S,a),o.normal.toArray(p,T),p[T+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}function W0(i){let e=new WeakMap;function t(o,a){return a===Al?o.mapping=ts:a===Tl&&(o.mapping=ns),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Al||a===Tl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new lc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var ls=class extends $a{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zr=4,eh=[.125,.215,.35,.446,.526,.582],mr=20,ll=new ls,th=new _t,cl=null,ul=0,hl=0,dl=!1,fr=(1+Math.sqrt(5))/2,$r=1/fr,nh=[new W(-fr,$r,0),new W(fr,$r,0),new W(-$r,0,fr),new W($r,0,fr),new W(0,fr,-$r),new W(0,fr,$r),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],cs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){cl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(cl,ul,hl),this._renderer.xr.enabled=dl,e.scissorTest=!1,Ta(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ts||e.mapping===ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cl=this._renderer.getRenderTarget(),ul=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ti,minFilter:ti,generateMipmaps:!1,type:Ks,format:ni,colorSpace:ji,depthBuffer:!1},r=ih(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ih(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=X0(s)),this._blurMaterial=q0(s,e,t)}return r}_compileMaterial(e){let t=new Dt(this._lodPlanes[0],e);this._renderer.compile(t,ll)}_sceneToCubeUV(e,t,n,r){let a=new Rn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(th),u.toneMapping=Xi,u.autoClear=!1;let d=new qn({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),g=new Dt(new _r,d),y=!1,p=e.background;p?p.isColor&&(d.color.copy(p),e.background=null,y=!0):(d.color.copy(th),y=!0);for(let m=0;m<6;m++){let S=m%3;S===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):S===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let M=this._cubeSize;Ta(r,S*M,m>2?M:0,M,M),u.setRenderTarget(r),y&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===ts||e.mapping===ns;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rh());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Dt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Ta(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ll)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=nh[(r-s-1)%nh.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Dt(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*mr-1),y=s/g,p=isFinite(s)?1+Math.floor(u*y):mr;p>mr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${mr}`);let m=[],S=0;for(let R=0;R<mr;++R){let B=R/y,K=Math.exp(-B*B/2);m.push(K),R===0?S+=K:R<p&&(S+=2*K)}for(let R=0;R<m.length;R++)m[R]=m[R]/S;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let T=this._sizeLods[r],L=3*T*(r>M-Zr?r-M+Zr:0),I=4*(this._cubeSize-T);Ta(t,L,I,3*T,2*T),l.setRenderTarget(t),l.render(h,ll)}};function X0(i){let e=[],t=[],n=[],r=i,s=i-Zr+1+eh.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-Zr?l=eh[o-i+Zr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,y=3,p=2,m=1,S=new Float32Array(y*g*d),M=new Float32Array(p*g*d),T=new Float32Array(m*g*d);for(let I=0;I<d;I++){let R=I%3*2/3-1,B=I>2?0:-1,K=[R,B,0,R+2/3,B,0,R+2/3,B+1,0,R,B,0,R+2/3,B+1,0,R,B+1,0];S.set(K,y*g*I),M.set(f,p*g*I);let x=[I,I,I,I,I,I];T.set(x,m*g*I)}let L=new bn;L.setAttribute("position",new Mn(S,y)),L.setAttribute("uv",new Mn(M,p)),L.setAttribute("faceIndex",new Mn(T,m)),e.push(L),r>Zr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ih(i,e,t){let n=new Ri(i,e,t);return n.texture.mapping=oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ta(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function q0(i,e,t){let n=new Float32Array(mr),r=new W(0,1,0);return new hi({name:"SphericalGaussianBlur",defines:{n:mr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Vc(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function rh(){return new hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vc(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function sh(){return new hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Vc(){return`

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
	`}function Y0(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Al||l===Tl,u=l===ts||l===ns;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new cs(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new cs(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function $0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Oa("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Z0(i,e,t,n){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let y=f.morphAttributes[g];for(let p=0,m=y.length;p<m;p++)e.remove(y[p])}f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let y=d[g];for(let p=0,m=y.length;p<m;p++)e.update(y[p],i.ARRAY_BUFFER)}}function c(h){let f=[],d=h.index,g=h.attributes.position,y=0;if(d!==null){let S=d.array;y=d.version;for(let M=0,T=S.length;M<T;M+=3){let L=S[M+0],I=S[M+1],R=S[M+2];f.push(L,I,I,R,R,L)}}else if(g!==void 0){let S=g.array;y=g.version;for(let M=0,T=S.length/3-1;M<T;M+=3){let L=M+0,I=M+1,R=M+2;f.push(L,I,I,R,R,L)}}else return;let p=new(Xh(f)?Ya:qa)(f,1);p.version=y;let m=s.get(h);m&&e.remove(m),s.set(h,p)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function j0(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];t.update(p,n,1)}function h(f,d,g,y){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],y[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,y,0,g);let m=0;for(let S=0;S<g;S++)m+=d[S];for(let S=0;S<y.length;S++)t.update(m,n,y[S])}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function J0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function K0(i,e,t){let n=new WeakMap,r=new Ot;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let K=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",K)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),y===!0&&(M=3);let T=a.attributes.position.count*M,L=1;T>e.maxTextureSize&&(L=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let I=new Float32Array(T*L*4*h),R=new Xa(I,T,L,h);R.type=Ai,R.needsUpdate=!0;let B=M*4;for(let x=0;x<h;x++){let w=p[x],J=m[x],H=S[x],k=T*L*4*x;for(let G=0;G<w.count;G++){let V=G*B;d===!0&&(r.fromBufferAttribute(w,G),I[k+V+0]=r.x,I[k+V+1]=r.y,I[k+V+2]=r.z,I[k+V+3]=0),g===!0&&(r.fromBufferAttribute(J,G),I[k+V+4]=r.x,I[k+V+5]=r.y,I[k+V+6]=r.z,I[k+V+7]=0),y===!0&&(r.fromBufferAttribute(H,G),I[k+V+8]=r.x,I[k+V+9]=r.y,I[k+V+10]=r.z,I[k+V+11]=H.itemSize===4?r.w:1)}}f={count:h,texture:R,size:new Rt(T,L)},n.set(a,f),a.addEventListener("dispose",K)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Q0(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var ja=class extends zn{constructor(e,t,n,r,s,o,a,l,c,u=Jr){if(u!==Jr&&u!==rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Jr&&(n=vr),n===void 0&&u===rs&&(n=is),super(null,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Xn,this.minFilter=l!==void 0?l:Xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zh=new zn,ah=new ja(1,1),jh=new Xa,Jh=new ac,Kh=new Za,oh=[],lh=[],ch=new Float32Array(16),uh=new Float32Array(9),hh=new Float32Array(4);function ds(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=oh[r];if(s===void 0&&(s=new Float32Array(r),oh[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function co(i,e){let t=lh[e];t===void 0&&(t=new Int32Array(e),lh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ev(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function rv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;hh.set(n),i.uniformMatrix2fv(this.addr,!1,hh),rn(t,n)}}function sv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;uh.set(n),i.uniformMatrix3fv(this.addr,!1,uh),rn(t,n)}}function av(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;ch.set(n),i.uniformMatrix4fv(this.addr,!1,ch),rn(t,n)}}function ov(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function hv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function mv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(ah.compareFunction=Wh,s=ah):s=Zh,t.setTexture2D(e||s,r)}function gv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Jh,r)}function vv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Kh,r)}function _v(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||jh,r)}function yv(i){switch(i){case 5126:return ev;case 35664:return tv;case 35665:return nv;case 35666:return iv;case 35674:return rv;case 35675:return sv;case 35676:return av;case 5124:case 35670:return ov;case 35667:case 35671:return lv;case 35668:case 35672:return cv;case 35669:case 35673:return uv;case 5125:return hv;case 36294:return dv;case 36295:return fv;case 36296:return pv;case 35678:case 36198:case 36298:case 36306:case 35682:return mv;case 35679:case 36299:case 36307:return gv;case 35680:case 36300:case 36308:case 36293:return vv;case 36289:case 36303:case 36311:case 36292:return _v}}function xv(i,e){i.uniform1fv(this.addr,e)}function Mv(i,e){let t=ds(e,this.size,2);i.uniform2fv(this.addr,t)}function bv(i,e){let t=ds(e,this.size,3);i.uniform3fv(this.addr,t)}function Sv(i,e){let t=ds(e,this.size,4);i.uniform4fv(this.addr,t)}function wv(i,e){let t=ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ev(i,e){let t=ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Av(i,e){let t=ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Tv(i,e){i.uniform1iv(this.addr,e)}function Cv(i,e){i.uniform2iv(this.addr,e)}function Rv(i,e){i.uniform3iv(this.addr,e)}function Pv(i,e){i.uniform4iv(this.addr,e)}function Iv(i,e){i.uniform1uiv(this.addr,e)}function Lv(i,e){i.uniform2uiv(this.addr,e)}function Dv(i,e){i.uniform3uiv(this.addr,e)}function Uv(i,e){i.uniform4uiv(this.addr,e)}function Nv(i,e,t){let n=this.cache,r=e.length,s=co(t,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Zh,s[o])}function Fv(i,e,t){let n=this.cache,r=e.length,s=co(t,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Jh,s[o])}function Ov(i,e,t){let n=this.cache,r=e.length,s=co(t,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Kh,s[o])}function Bv(i,e,t){let n=this.cache,r=e.length,s=co(t,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||jh,s[o])}function zv(i){switch(i){case 5126:return xv;case 35664:return Mv;case 35665:return bv;case 35666:return Sv;case 35674:return wv;case 35675:return Ev;case 35676:return Av;case 5124:case 35670:return Tv;case 35667:case 35671:return Cv;case 35668:case 35672:return Rv;case 35669:case 35673:return Pv;case 5125:return Iv;case 36294:return Lv;case 36295:return Dv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return Fv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return Bv}}var cc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yv(t.type)}},uc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zv(t.type)}},hc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},fl=/(\w+)(\])?(\[|\.)?/g;function dh(i,e){i.seq.push(e),i.map[e.id]=e}function kv(i,e,t){let n=i.name,r=n.length;for(fl.lastIndex=0;;){let s=fl.exec(n),o=fl.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){dh(t,c===void 0?new cc(a,i,e):new uc(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new hc(a),dh(t,h)),t=h}}}var Qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);kv(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function fh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Vv=37297,Hv=0;function Gv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Wv(i){let e=Lt.getPrimaries(Lt.workingColorSpace),t=Lt.getPrimaries(i),n;switch(e===t?n="":e===Va&&t===ka?n="LinearDisplayP3ToLinearSRGB":e===ka&&t===Va&&(n="LinearSRGBToLinearDisplayP3"),i){case ji:case lo:return[n,"LinearTransferOETF"];case Bn:case kc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function ph(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Gv(i.getShaderSource(e),o)}else return r}function Xv(i,e){let t=Wv(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function qv(i,e){let t;switch(e){case vp:t="Linear";break;case _p:t="Reinhard";break;case yp:t="Cineon";break;case Dc:t="ACESFilmic";break;case Mp:t="AgX";break;case bp:t="Neutral";break;case xp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ca=new W;function Yv(){Lt.getLuminanceCoefficients(Ca);let i=Ca.x.toFixed(4),e=Ca.y.toFixed(4),t=Ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $v(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function Zv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Hs(i){return i!==""}function mh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jv=/^[ \t]*#include +<([\w\d./]+)>/gm;function dc(i){return i.replace(Jv,Qv)}var Kv=new Map;function Qv(i,e){let t=gt[e];if(t===void 0){let n=Kv.get(e);if(n!==void 0)t=gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return dc(t)}var e_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vh(i){return i.replace(e_,t_)}function t_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function _h(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function n_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ph?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===jf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function i_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ts:case ns:e="ENVMAP_TYPE_CUBE";break;case oo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function r_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ns&&(e="ENVMAP_MODE_REFRACTION"),e}function s_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ih:e="ENVMAP_BLENDING_MULTIPLY";break;case mp:e="ENVMAP_BLENDING_MIX";break;case gp:e="ENVMAP_BLENDING_ADD";break}return e}function a_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function o_(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=n_(t),c=i_(t),u=r_(t),h=s_(t),f=a_(t),d=$v(t),g=Zv(s),y=r.createProgram(),p,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Hs).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Hs).join(`
`),m.length>0&&(m+=`
`)):(p=[_h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),m=[_h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?gt.tonemapping_pars_fragment:"",t.toneMapping!==Xi?qv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,Xv("linearToOutputTexel",t.outputColorSpace),Yv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hs).join(`
`)),o=dc(o),o=mh(o,t),o=gh(o,t),a=dc(a),a=mh(a,t),a=gh(a,t),o=vh(o),a=vh(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=S+p+o,T=S+m+a,L=fh(r,r.VERTEX_SHADER,M),I=fh(r,r.FRAGMENT_SHADER,T);r.attachShader(y,L),r.attachShader(y,I),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function R(w){if(i.debug.checkShaderErrors){let J=r.getProgramInfoLog(y).trim(),H=r.getShaderInfoLog(L).trim(),k=r.getShaderInfoLog(I).trim(),G=!0,V=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,L,I);else{let se=ph(r,L,"vertex"),ee=ph(r,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+J+`
`+se+`
`+ee)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(H===""||k==="")&&(V=!1);V&&(w.diagnostics={runnable:G,programLog:J,vertexShader:{log:H,prefix:p},fragmentShader:{log:k,prefix:m}})}r.deleteShader(L),r.deleteShader(I),B=new Qr(r,y),K=jv(r,y)}let B;this.getUniforms=function(){return B===void 0&&R(this),B};let K;this.getAttributes=function(){return K===void 0&&R(this),K};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(y,Vv)),x},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hv++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=L,this.fragmentShader=I,this}var l_=0,fc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pc(e),t.set(e,n)),n}},pc=class{constructor(e){this.id=l_++,this.code=e,this.usedTimes=0}};function c_(i,e,t,n,r,s,o){let a=new qs,l=new fc,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.reverseDepthBuffer,d=r.vertexTextures,g=r.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,w,J,H,k){let G=H.fog,V=k.geometry,se=x.isMeshStandardMaterial?H.environment:null,ee=(x.isMeshStandardMaterial?t:e).get(x.envMap||se),Ae=ee&&ee.mapping===oo?ee.image.height:null,pe=y[x.type];x.precision!==null&&(g=r.getMaxPrecision(x.precision),g!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",g,"instead."));let Ee=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ve=Ee!==void 0?Ee.length:0,Xe=0;V.morphAttributes.position!==void 0&&(Xe=1),V.morphAttributes.normal!==void 0&&(Xe=2),V.morphAttributes.color!==void 0&&(Xe=3);let ie,ce,ge,Me;if(pe){let zt=li[pe];ie=zt.vertexShader,ce=zt.fragmentShader}else ie=x.vertexShader,ce=x.fragmentShader,l.update(x),ge=l.getVertexShaderID(x),Me=l.getFragmentShaderID(x);let qe=i.getRenderTarget(),He=k.isInstancedMesh===!0,Oe=k.isBatchedMesh===!0,st=!!x.map,ze=!!x.matcap,U=!!ee,xt=!!x.aoMap,at=!!x.lightMap,nt=!!x.bumpMap,Ze=!!x.normalMap,ut=!!x.displacementMap,We=!!x.emissiveMap,P=!!x.metalnessMap,b=!!x.roughnessMap,Z=x.anisotropy>0,ue=x.clearcoat>0,me=x.dispersion>0,ae=x.iridescence>0,Le=x.sheen>0,Se=x.transmission>0,Pe=Z&&!!x.anisotropyMap,ht=ue&&!!x.clearcoatMap,_e=ue&&!!x.clearcoatNormalMap,Fe=ue&&!!x.clearcoatRoughnessMap,rt=ae&&!!x.iridescenceMap,Ke=ae&&!!x.iridescenceThicknessMap,re=Le&&!!x.sheenColorMap,Ie=Le&&!!x.sheenRoughnessMap,be=!!x.specularMap,it=!!x.specularColorMap,N=!!x.specularIntensityMap,ve=Se&&!!x.transmissionMap,Q=Se&&!!x.thicknessMap,he=!!x.gradientMap,Ce=!!x.alphaMap,Ue=x.alphaTest>0,dt=!!x.alphaHash,Ut=!!x.extensions,Gt=Xi;x.toneMapped&&(qe===null||qe.isXRRenderTarget===!0)&&(Gt=i.toneMapping);let yt={shaderID:pe,shaderType:x.type,shaderName:x.name,vertexShader:ie,fragmentShader:ce,defines:x.defines,customVertexShaderID:ge,customFragmentShaderID:Me,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:g,batching:Oe,batchingColor:Oe&&k._colorsTexture!==null,instancing:He,instancingColor:He&&k.instanceColor!==null,instancingMorph:He&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:qe===null?i.outputColorSpace:qe.isXRRenderTarget===!0?qe.texture.colorSpace:ji,alphaToCoverage:!!x.alphaToCoverage,map:st,matcap:ze,envMap:U,envMapMode:U&&ee.mapping,envMapCubeUVHeight:Ae,aoMap:xt,lightMap:at,bumpMap:nt,normalMap:Ze,displacementMap:d&&ut,emissiveMap:We,normalMapObjectSpace:Ze&&x.normalMapType===Ap,normalMapTangentSpace:Ze&&x.normalMapType===Gh,metalnessMap:P,roughnessMap:b,anisotropy:Z,anisotropyMap:Pe,clearcoat:ue,clearcoatMap:ht,clearcoatNormalMap:_e,clearcoatRoughnessMap:Fe,dispersion:me,iridescence:ae,iridescenceMap:rt,iridescenceThicknessMap:Ke,sheen:Le,sheenColorMap:re,sheenRoughnessMap:Ie,specularMap:be,specularColorMap:it,specularIntensityMap:N,transmission:Se,transmissionMap:ve,thicknessMap:Q,gradientMap:he,opaque:x.transparent===!1&&x.blending===jr&&x.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Ue,alphaHash:dt,combine:x.combine,mapUv:st&&p(x.map.channel),aoMapUv:xt&&p(x.aoMap.channel),lightMapUv:at&&p(x.lightMap.channel),bumpMapUv:nt&&p(x.bumpMap.channel),normalMapUv:Ze&&p(x.normalMap.channel),displacementMapUv:ut&&p(x.displacementMap.channel),emissiveMapUv:We&&p(x.emissiveMap.channel),metalnessMapUv:P&&p(x.metalnessMap.channel),roughnessMapUv:b&&p(x.roughnessMap.channel),anisotropyMapUv:Pe&&p(x.anisotropyMap.channel),clearcoatMapUv:ht&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&p(x.clearcoatRoughnessMap.channel),iridescenceMapUv:rt&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ke&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:re&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&p(x.sheenRoughnessMap.channel),specularMapUv:be&&p(x.specularMap.channel),specularColorMapUv:it&&p(x.specularColorMap.channel),specularIntensityMapUv:N&&p(x.specularIntensityMap.channel),transmissionMapUv:ve&&p(x.transmissionMap.channel),thicknessMapUv:Q&&p(x.thicknessMap.channel),alphaMapUv:Ce&&p(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ze||Z),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!V.attributes.uv&&(st||Ce),fog:!!G,useFog:x.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:f,skinning:k.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Ve,morphTextureStride:Xe,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&J.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gt,decodeVideoTexture:st&&x.map.isVideoTexture===!0&&Lt.getTransfer(x.map.colorSpace)===Wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===xn,flipSided:x.side===pn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ut&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&x.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return yt.vertexUv1s=c.has(1),yt.vertexUv2s=c.has(2),yt.vertexUv3s=c.has(3),c.clear(),yt}function S(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let J in x.defines)w.push(J),w.push(x.defines[J]);return x.isRawShaderMaterial===!1&&(M(w,x),T(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function M(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapCubeUVHeight),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.morphAttributeCount),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function T(x,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.alphaToCoverage&&a.enable(20),x.push(a.mask)}function L(x){let w=y[x.type],J;if(w){let H=li[w];J=Qp.clone(H.uniforms)}else J=x.uniforms;return J}function I(x,w){let J;for(let H=0,k=u.length;H<k;H++){let G=u[H];if(G.cacheKey===w){J=G,++J.usedTimes;break}}return J===void 0&&(J=new o_(i,w,x,s),u.push(J)),J}function R(x){if(--x.usedTimes===0){let w=u.indexOf(x);u[w]=u[u.length-1],u.pop(),x.destroy()}}function B(x){l.remove(x)}function K(){l.dispose()}return{getParameters:m,getProgramCacheKey:S,getUniforms:L,acquireProgram:I,releaseProgram:R,releaseShaderCache:B,programs:u,dispose:K}}function u_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function h_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function yh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xh(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,d,g,y,p){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:y,group:p},i[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=y,m.group=p),e++,m}function a(h,f,d,g,y,p){let m=o(h,f,d,g,y,p);d.transmission>0?n.push(m):d.transparent===!0?r.push(m):t.push(m)}function l(h,f,d,g,y,p){let m=o(h,f,d,g,y,p);d.transmission>0?n.unshift(m):d.transparent===!0?r.unshift(m):t.unshift(m)}function c(h,f){t.length>1&&t.sort(h||h_),n.length>1&&n.sort(f||yh),r.length>1&&r.sort(f||yh)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function d_(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new xh,i.set(n,[o])):r>=s.length?(o=new xh,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function f_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new _t};break;case"SpotLight":t={position:new W,direction:new W,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new _t,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":t={color:new _t,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function p_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var m_=0;function g_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function v_(i){let e=new f_,t=p_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let r=new W,s=new Vt,o=new Vt;function a(c){let u=0,h=0,f=0;for(let K=0;K<9;K++)n.probe[K].set(0,0,0);let d=0,g=0,y=0,p=0,m=0,S=0,M=0,T=0,L=0,I=0,R=0;c.sort(g_);for(let K=0,x=c.length;K<x;K++){let w=c[K],J=w.color,H=w.intensity,k=w.distance,G=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=J.r*H,h+=J.g*H,f+=J.b*H;else if(w.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(w.sh.coefficients[V],H);R++}else if(w.isDirectionalLight){let V=e.get(w);if(V.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let se=w.shadow,ee=t.get(w);ee.shadowIntensity=se.intensity,ee.shadowBias=se.bias,ee.shadowNormalBias=se.normalBias,ee.shadowRadius=se.radius,ee.shadowMapSize=se.mapSize,n.directionalShadow[d]=ee,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=w.shadow.matrix,S++}n.directional[d]=V,d++}else if(w.isSpotLight){let V=e.get(w);V.position.setFromMatrixPosition(w.matrixWorld),V.color.copy(J).multiplyScalar(H),V.distance=k,V.coneCos=Math.cos(w.angle),V.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),V.decay=w.decay,n.spot[y]=V;let se=w.shadow;if(w.map&&(n.spotLightMap[L]=w.map,L++,se.updateMatrices(w),w.castShadow&&I++),n.spotLightMatrix[y]=se.matrix,w.castShadow){let ee=t.get(w);ee.shadowIntensity=se.intensity,ee.shadowBias=se.bias,ee.shadowNormalBias=se.normalBias,ee.shadowRadius=se.radius,ee.shadowMapSize=se.mapSize,n.spotShadow[y]=ee,n.spotShadowMap[y]=G,T++}y++}else if(w.isRectAreaLight){let V=e.get(w);V.color.copy(J).multiplyScalar(H),V.halfWidth.set(w.width*.5,0,0),V.halfHeight.set(0,w.height*.5,0),n.rectArea[p]=V,p++}else if(w.isPointLight){let V=e.get(w);if(V.color.copy(w.color).multiplyScalar(w.intensity),V.distance=w.distance,V.decay=w.decay,w.castShadow){let se=w.shadow,ee=t.get(w);ee.shadowIntensity=se.intensity,ee.shadowBias=se.bias,ee.shadowNormalBias=se.normalBias,ee.shadowRadius=se.radius,ee.shadowMapSize=se.mapSize,ee.shadowCameraNear=se.camera.near,ee.shadowCameraFar=se.camera.far,n.pointShadow[g]=ee,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=w.shadow.matrix,M++}n.point[g]=V,g++}else if(w.isHemisphereLight){let V=e.get(w);V.skyColor.copy(w.color).multiplyScalar(H),V.groundColor.copy(w.groundColor).multiplyScalar(H),n.hemi[m]=V,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let B=n.hash;(B.directionalLength!==d||B.pointLength!==g||B.spotLength!==y||B.rectAreaLength!==p||B.hemiLength!==m||B.numDirectionalShadows!==S||B.numPointShadows!==M||B.numSpotShadows!==T||B.numSpotMaps!==L||B.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=T+L-I,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=R,B.directionalLength=d,B.pointLength=g,B.spotLength=y,B.rectAreaLength=p,B.hemiLength=m,B.numDirectionalShadows=S,B.numPointShadows=M,B.numSpotShadows=T,B.numSpotMaps=L,B.numLightProbes=R,n.version=m_++)}function l(c,u){let h=0,f=0,d=0,g=0,y=0,p=u.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){let M=c[m];if(M.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),h++}else if(M.isSpotLight){let T=n.spot[d];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),d++}else if(M.isRectAreaLight){let T=n.rectArea[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),o.identity(),s.copy(M.matrixWorld),s.premultiply(p),o.extractRotation(s),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let T=n.hemi[y];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),y++}}}return{setup:a,setupView:l,state:n}}function Mh(i){let e=new v_(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function __(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Mh(i),e.set(r,[a])):s>=o.length?(a=new Mh(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var mc=class extends Zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gc=class extends Zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x_=`uniform sampler2D shadow_pass;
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
}`;function M_(i,e,t){let n=new Ys,r=new Rt,s=new Rt,o=new Ot,a=new mc({depthPacking:Ep}),l=new gc,c={},u=t.maxTextureSize,h={[qi]:pn,[pn]:qi,[xn]:xn},f=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:y_,fragmentShader:x_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new bn;g.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Dt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ph;let m=this.type;this.render=function(I,R,B){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||I.length===0)return;let K=i.getRenderTarget(),x=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),J=i.state;J.setBlending(Wi),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let H=m!==bi&&this.type===bi,k=m===bi&&this.type!==bi;for(let G=0,V=I.length;G<V;G++){let se=I[G],ee=se.shadow;if(ee===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;r.copy(ee.mapSize);let Ae=ee.getFrameExtents();if(r.multiply(Ae),s.copy(ee.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Ae.x),r.x=s.x*Ae.x,ee.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Ae.y),r.y=s.y*Ae.y,ee.mapSize.y=s.y)),ee.map===null||H===!0||k===!0){let Ee=this.type!==bi?{minFilter:Xn,magFilter:Xn}:{};ee.map!==null&&ee.map.dispose(),ee.map=new Ri(r.x,r.y,Ee),ee.map.texture.name=se.name+".shadowMap",ee.camera.updateProjectionMatrix()}i.setRenderTarget(ee.map),i.clear();let pe=ee.getViewportCount();for(let Ee=0;Ee<pe;Ee++){let Ve=ee.getViewport(Ee);o.set(s.x*Ve.x,s.y*Ve.y,s.x*Ve.z,s.y*Ve.w),J.viewport(o),ee.updateMatrices(se,Ee),n=ee.getFrustum(),T(R,B,ee.camera,se,this.type)}ee.isPointLightShadow!==!0&&this.type===bi&&S(ee,B),ee.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(K,x,w)};function S(I,R){let B=e.update(y);f.defines.VSM_SAMPLES!==I.blurSamples&&(f.defines.VSM_SAMPLES=I.blurSamples,d.defines.VSM_SAMPLES=I.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Ri(r.x,r.y)),f.uniforms.shadow_pass.value=I.map.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(R,null,B,f,y,null),d.uniforms.shadow_pass.value=I.mapPass.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(R,null,B,d,y,null)}function M(I,R,B,K){let x=null,w=B.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(w!==void 0)x=w;else if(x=B.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let J=x.uuid,H=R.uuid,k=c[J];k===void 0&&(k={},c[J]=k);let G=k[H];G===void 0&&(G=x.clone(),k[H]=G,R.addEventListener("dispose",L)),x=G}if(x.visible=R.visible,x.wireframe=R.wireframe,K===bi?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:h[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,B.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let J=i.properties.get(x);J.light=B}return x}function T(I,R,B,K,x){if(I.visible===!1)return;if(I.layers.test(R.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&x===bi)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,I.matrixWorld);let H=e.update(I),k=I.material;if(Array.isArray(k)){let G=H.groups;for(let V=0,se=G.length;V<se;V++){let ee=G[V],Ae=k[ee.materialIndex];if(Ae&&Ae.visible){let pe=M(I,Ae,K,x);I.onBeforeShadow(i,I,R,B,H,pe,ee),i.renderBufferDirect(B,null,H,pe,I,ee),I.onAfterShadow(i,I,R,B,H,pe,ee)}}}else if(k.visible){let G=M(I,k,K,x);I.onBeforeShadow(i,I,R,B,H,G,null),i.renderBufferDirect(B,null,H,G,I,null),I.onAfterShadow(i,I,R,B,H,G,null)}}let J=I.children;for(let H=0,k=J.length;H<k;H++)T(J[H],R,B,K,x)}function L(I){I.target.removeEventListener("dispose",L);for(let B in c){let K=c[B],x=I.target.uuid;x in K&&(K[x].dispose(),delete K[x])}}}var b_={[yl]:xl,[Ml]:wl,[bl]:El,[es]:Sl,[xl]:yl,[wl]:Ml,[El]:bl,[Sl]:es};function S_(i){function e(){let N=!1,ve=new Ot,Q=null,he=new Ot(0,0,0,0);return{setMask:function(Ce){Q!==Ce&&!N&&(i.colorMask(Ce,Ce,Ce,Ce),Q=Ce)},setLocked:function(Ce){N=Ce},setClear:function(Ce,Ue,dt,Ut,Gt){Gt===!0&&(Ce*=Ut,Ue*=Ut,dt*=Ut),ve.set(Ce,Ue,dt,Ut),he.equals(ve)===!1&&(i.clearColor(Ce,Ue,dt,Ut),he.copy(ve))},reset:function(){N=!1,Q=null,he.set(-1,0,0,0)}}}function t(){let N=!1,ve=!1,Q=null,he=null,Ce=null;return{setReversed:function(Ue){ve=Ue},setTest:function(Ue){Ue?ge(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(Ue){Q!==Ue&&!N&&(i.depthMask(Ue),Q=Ue)},setFunc:function(Ue){if(ve&&(Ue=b_[Ue]),he!==Ue){switch(Ue){case yl:i.depthFunc(i.NEVER);break;case xl:i.depthFunc(i.ALWAYS);break;case Ml:i.depthFunc(i.LESS);break;case es:i.depthFunc(i.LEQUAL);break;case bl:i.depthFunc(i.EQUAL);break;case Sl:i.depthFunc(i.GEQUAL);break;case wl:i.depthFunc(i.GREATER);break;case El:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=Ue}},setLocked:function(Ue){N=Ue},setClear:function(Ue){Ce!==Ue&&(i.clearDepth(Ue),Ce=Ue)},reset:function(){N=!1,Q=null,he=null,Ce=null}}}function n(){let N=!1,ve=null,Q=null,he=null,Ce=null,Ue=null,dt=null,Ut=null,Gt=null;return{setTest:function(yt){N||(yt?ge(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(yt){ve!==yt&&!N&&(i.stencilMask(yt),ve=yt)},setFunc:function(yt,zt,vn){(Q!==yt||he!==zt||Ce!==vn)&&(i.stencilFunc(yt,zt,vn),Q=yt,he=zt,Ce=vn)},setOp:function(yt,zt,vn){(Ue!==yt||dt!==zt||Ut!==vn)&&(i.stencilOp(yt,zt,vn),Ue=yt,dt=zt,Ut=vn)},setLocked:function(yt){N=yt},setClear:function(yt){Gt!==yt&&(i.clearStencil(yt),Gt=yt)},reset:function(){N=!1,ve=null,Q=null,he=null,Ce=null,Ue=null,dt=null,Ut=null,Gt=null}}}let r=new e,s=new t,o=new n,a=new WeakMap,l=new WeakMap,c={},u={},h=new WeakMap,f=[],d=null,g=!1,y=null,p=null,m=null,S=null,M=null,T=null,L=null,I=new _t(0,0,0),R=0,B=!1,K=null,x=null,w=null,J=null,H=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,V=0,se=i.getParameter(i.VERSION);se.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(se)[1]),G=V>=1):se.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),G=V>=2);let ee=null,Ae={},pe=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),Ve=new Ot().fromArray(pe),Xe=new Ot().fromArray(Ee);function ie(N,ve,Q,he){let Ce=new Uint8Array(4),Ue=i.createTexture();i.bindTexture(N,Ue),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let dt=0;dt<Q;dt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(ve+dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Ue}let ce={};ce[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ge(i.DEPTH_TEST),s.setFunc(es),at(!1),nt(Tu),ge(i.CULL_FACE),U(Wi);function ge(N){c[N]!==!0&&(i.enable(N),c[N]=!0)}function Me(N){c[N]!==!1&&(i.disable(N),c[N]=!1)}function qe(N,ve){return u[N]!==ve?(i.bindFramebuffer(N,ve),u[N]=ve,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ve),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function He(N,ve){let Q=f,he=!1;if(N){Q=h.get(ve),Q===void 0&&(Q=[],h.set(ve,Q));let Ce=N.textures;if(Q.length!==Ce.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let Ue=0,dt=Ce.length;Ue<dt;Ue++)Q[Ue]=i.COLOR_ATTACHMENT0+Ue;Q.length=Ce.length,he=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,he=!0);he&&i.drawBuffers(Q)}function Oe(N){return d!==N?(i.useProgram(N),d=N,!0):!1}let st={[pr]:i.FUNC_ADD,[Kf]:i.FUNC_SUBTRACT,[Qf]:i.FUNC_REVERSE_SUBTRACT};st[ep]=i.MIN,st[tp]=i.MAX;let ze={[np]:i.ZERO,[ip]:i.ONE,[rp]:i.SRC_COLOR,[vl]:i.SRC_ALPHA,[up]:i.SRC_ALPHA_SATURATE,[lp]:i.DST_COLOR,[ap]:i.DST_ALPHA,[sp]:i.ONE_MINUS_SRC_COLOR,[_l]:i.ONE_MINUS_SRC_ALPHA,[cp]:i.ONE_MINUS_DST_COLOR,[op]:i.ONE_MINUS_DST_ALPHA,[hp]:i.CONSTANT_COLOR,[dp]:i.ONE_MINUS_CONSTANT_COLOR,[fp]:i.CONSTANT_ALPHA,[pp]:i.ONE_MINUS_CONSTANT_ALPHA};function U(N,ve,Q,he,Ce,Ue,dt,Ut,Gt,yt){if(N===Wi){g===!0&&(Me(i.BLEND),g=!1);return}if(g===!1&&(ge(i.BLEND),g=!0),N!==Jf){if(N!==y||yt!==B){if((p!==pr||M!==pr)&&(i.blendEquation(i.FUNC_ADD),p=pr,M=pr),yt)switch(N){case jr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cu:i.blendFunc(i.ONE,i.ONE);break;case Ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}m=null,S=null,T=null,L=null,I.set(0,0,0),R=0,y=N,B=yt}return}Ce=Ce||ve,Ue=Ue||Q,dt=dt||he,(ve!==p||Ce!==M)&&(i.blendEquationSeparate(st[ve],st[Ce]),p=ve,M=Ce),(Q!==m||he!==S||Ue!==T||dt!==L)&&(i.blendFuncSeparate(ze[Q],ze[he],ze[Ue],ze[dt]),m=Q,S=he,T=Ue,L=dt),(Ut.equals(I)===!1||Gt!==R)&&(i.blendColor(Ut.r,Ut.g,Ut.b,Gt),I.copy(Ut),R=Gt),y=N,B=!1}function xt(N,ve){N.side===xn?Me(i.CULL_FACE):ge(i.CULL_FACE);let Q=N.side===pn;ve&&(Q=!Q),at(Q),N.blending===jr&&N.transparent===!1?U(Wi):U(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),s.setFunc(N.depthFunc),s.setTest(N.depthTest),s.setMask(N.depthWrite),r.setMask(N.colorWrite);let he=N.stencilWrite;o.setTest(he),he&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ut(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(N){K!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),K=N)}function nt(N){N!==$f?(ge(i.CULL_FACE),N!==x&&(N===Tu?i.cullFace(i.BACK):N===Zf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),x=N}function Ze(N){N!==w&&(G&&i.lineWidth(N),w=N)}function ut(N,ve,Q){N?(ge(i.POLYGON_OFFSET_FILL),(J!==ve||H!==Q)&&(i.polygonOffset(ve,Q),J=ve,H=Q)):Me(i.POLYGON_OFFSET_FILL)}function We(N){N?ge(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function P(N){N===void 0&&(N=i.TEXTURE0+k-1),ee!==N&&(i.activeTexture(N),ee=N)}function b(N,ve,Q){Q===void 0&&(ee===null?Q=i.TEXTURE0+k-1:Q=ee);let he=Ae[Q];he===void 0&&(he={type:void 0,texture:void 0},Ae[Q]=he),(he.type!==N||he.texture!==ve)&&(ee!==Q&&(i.activeTexture(Q),ee=Q),i.bindTexture(N,ve||ce[N]),he.type=N,he.texture=ve)}function Z(){let N=Ae[ee];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ue(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function me(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ae(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Le(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Se(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Fe(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ke(N){Ve.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Ve.copy(N))}function re(N){Xe.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Xe.copy(N))}function Ie(N,ve){let Q=l.get(ve);Q===void 0&&(Q=new WeakMap,l.set(ve,Q));let he=Q.get(N);he===void 0&&(he=i.getUniformBlockIndex(ve,N.name),Q.set(N,he))}function be(N,ve){let he=l.get(ve).get(N);a.get(ve)!==he&&(i.uniformBlockBinding(ve,he,N.__bindingPointIndex),a.set(ve,he))}function it(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},ee=null,Ae={},u={},h=new WeakMap,f=[],d=null,g=!1,y=null,p=null,m=null,S=null,M=null,T=null,L=null,I=new _t(0,0,0),R=0,B=!1,K=null,x=null,w=null,J=null,H=null,Ve.set(0,0,i.canvas.width,i.canvas.height),Xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:ge,disable:Me,bindFramebuffer:qe,drawBuffers:He,useProgram:Oe,setBlending:U,setMaterial:xt,setFlipSided:at,setCullFace:nt,setLineWidth:Ze,setPolygonOffset:ut,setScissorTest:We,activeTexture:P,bindTexture:b,unbindTexture:Z,compressedTexImage2D:ue,compressedTexImage3D:me,texImage2D:Fe,texImage3D:rt,updateUBOMapping:Ie,uniformBlockBinding:be,texStorage2D:ht,texStorage3D:_e,texSubImage2D:ae,texSubImage3D:Le,compressedTexSubImage2D:Se,compressedTexSubImage3D:Pe,scissor:Ke,viewport:re,reset:it}}function bh(i,e,t,n){let r=w_(n);switch(t){case Fh:return i*e;case Bh:return i*e;case zh:return i*e*2;case kh:return i*e/r.components*r.byteLength;case Oc:return i*e/r.components*r.byteLength;case Vh:return i*e*2/r.components*r.byteLength;case Bc:return i*e*2/r.components*r.byteLength;case Oh:return i*e*3/r.components*r.byteLength;case ni:return i*e*4/r.components*r.byteLength;case zc:return i*e*4/r.components*r.byteLength;case La:case Da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ua:case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:case Dl:return Math.max(i,16)*Math.max(e,8)/4;case Pl:case Ll:return Math.max(i,8)*Math.max(e,8)/2;case Ul:case Nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fa:case Jl:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Hh:case Ql:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ec:case tc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function w_(i){switch(i){case Ci:case Dh:return{byteLength:1,components:1};case Ws:case Uh:case Ks:return{byteLength:2,components:1};case Nc:case Fc:return{byteLength:2,components:4};case vr:case Uc:case Ai:return{byteLength:4,components:1};case Nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function E_(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,b){return d?new OffscreenCanvas(P,b):Ga("canvas")}function y(P,b,Z){let ue=1,me=We(P);if((me.width>Z||me.height>Z)&&(ue=Z/Math.max(me.width,me.height)),ue<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ae=Math.floor(ue*me.width),Le=Math.floor(ue*me.height);h===void 0&&(h=g(ae,Le));let Se=b?g(ae,Le):h;return Se.width=ae,Se.height=Le,Se.getContext("2d").drawImage(P,0,0,ae,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+ae+"x"+Le+")."),Se}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),P;return P}function p(P){return P.generateMipmaps&&P.minFilter!==Xn&&P.minFilter!==ti}function m(P){i.generateMipmap(P)}function S(P,b,Z,ue,me=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ae=b;if(b===i.RED&&(Z===i.FLOAT&&(ae=i.R32F),Z===i.HALF_FLOAT&&(ae=i.R16F),Z===i.UNSIGNED_BYTE&&(ae=i.R8)),b===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ae=i.R8UI),Z===i.UNSIGNED_SHORT&&(ae=i.R16UI),Z===i.UNSIGNED_INT&&(ae=i.R32UI),Z===i.BYTE&&(ae=i.R8I),Z===i.SHORT&&(ae=i.R16I),Z===i.INT&&(ae=i.R32I)),b===i.RG&&(Z===i.FLOAT&&(ae=i.RG32F),Z===i.HALF_FLOAT&&(ae=i.RG16F),Z===i.UNSIGNED_BYTE&&(ae=i.RG8)),b===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ae=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ae=i.RG16UI),Z===i.UNSIGNED_INT&&(ae=i.RG32UI),Z===i.BYTE&&(ae=i.RG8I),Z===i.SHORT&&(ae=i.RG16I),Z===i.INT&&(ae=i.RG32I)),b===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),Z===i.UNSIGNED_INT&&(ae=i.RGB32UI),Z===i.BYTE&&(ae=i.RGB8I),Z===i.SHORT&&(ae=i.RGB16I),Z===i.INT&&(ae=i.RGB32I)),b===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ae=i.RGBA32UI),Z===i.BYTE&&(ae=i.RGBA8I),Z===i.SHORT&&(ae=i.RGBA16I),Z===i.INT&&(ae=i.RGBA32I)),b===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),b===i.RGBA){let Le=me?za:Lt.getTransfer(ue);Z===i.FLOAT&&(ae=i.RGBA32F),Z===i.HALF_FLOAT&&(ae=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ae=Le===Wt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function M(P,b){let Z;return P?b===null||b===vr||b===is?Z=i.DEPTH24_STENCIL8:b===Ai?Z=i.DEPTH32F_STENCIL8:b===Ws&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===vr||b===is?Z=i.DEPTH_COMPONENT24:b===Ai?Z=i.DEPTH_COMPONENT32F:b===Ws&&(Z=i.DEPTH_COMPONENT16),Z}function T(P,b){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Xn&&P.minFilter!==ti?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function L(P){let b=P.target;b.removeEventListener("dispose",L),R(b),b.isVideoTexture&&u.delete(b)}function I(P){let b=P.target;b.removeEventListener("dispose",I),K(b)}function R(P){let b=n.get(P);if(b.__webglInit===void 0)return;let Z=P.source,ue=f.get(Z);if(ue){let me=ue[b.__cacheKey];me.usedTimes--,me.usedTimes===0&&B(P),Object.keys(ue).length===0&&f.delete(Z)}n.remove(P)}function B(P){let b=n.get(P);i.deleteTexture(b.__webglTexture);let Z=P.source,ue=f.get(Z);delete ue[b.__cacheKey],o.memory.textures--}function K(P){let b=n.get(P);if(P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(b.__webglFramebuffer[ue]))for(let me=0;me<b.__webglFramebuffer[ue].length;me++)i.deleteFramebuffer(b.__webglFramebuffer[ue][me]);else i.deleteFramebuffer(b.__webglFramebuffer[ue]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ue])}else{if(Array.isArray(b.__webglFramebuffer))for(let ue=0;ue<b.__webglFramebuffer.length;ue++)i.deleteFramebuffer(b.__webglFramebuffer[ue]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ue=0;ue<b.__webglColorRenderbuffer.length;ue++)b.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ue]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Z=P.textures;for(let ue=0,me=Z.length;ue<me;ue++){let ae=n.get(Z[ue]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(Z[ue])}n.remove(P)}let x=0;function w(){x=0}function J(){let P=x;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),x+=1,P}function H(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function k(P,b){let Z=n.get(P);if(P.isVideoTexture&&Ze(P),P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){let ue=P.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Xe(Z,P,b);return}}t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+b)}function G(P,b){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){Xe(Z,P,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+b)}function V(P,b){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){Xe(Z,P,b);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+b)}function se(P,b){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){ie(Z,P,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+b)}let ee={[Cl]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[Rl]:i.MIRRORED_REPEAT},Ae={[Xn]:i.NEAREST,[Sp]:i.NEAREST_MIPMAP_NEAREST,[la]:i.NEAREST_MIPMAP_LINEAR,[ti]:i.LINEAR,[Oo]:i.LINEAR_MIPMAP_NEAREST,[gr]:i.LINEAR_MIPMAP_LINEAR},pe={[Tp]:i.NEVER,[Dp]:i.ALWAYS,[Cp]:i.LESS,[Wh]:i.LEQUAL,[Rp]:i.EQUAL,[Lp]:i.GEQUAL,[Pp]:i.GREATER,[Ip]:i.NOTEQUAL};function Ee(P,b){if(b.type===Ai&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ti||b.magFilter===Oo||b.magFilter===la||b.magFilter===gr||b.minFilter===ti||b.minFilter===Oo||b.minFilter===la||b.minFilter===gr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ee[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ee[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ee[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Ae[b.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Ae[b.minFilter]),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,pe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Xn||b.minFilter!==la&&b.minFilter!==gr||b.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ve(P,b){let Z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",L));let ue=b.source,me=f.get(ue);me===void 0&&(me={},f.set(ue,me));let ae=H(b);if(ae!==P.__cacheKey){me[ae]===void 0&&(me[ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),me[ae].usedTimes++;let Le=me[P.__cacheKey];Le!==void 0&&(me[P.__cacheKey].usedTimes--,Le.usedTimes===0&&B(b)),P.__cacheKey=ae,P.__webglTexture=me[ae].texture}return Z}function Xe(P,b,Z){let ue=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ue=i.TEXTURE_3D);let me=Ve(P,b),ae=b.source;t.bindTexture(ue,P.__webglTexture,i.TEXTURE0+Z);let Le=n.get(ae);if(ae.version!==Le.__version||me===!0){t.activeTexture(i.TEXTURE0+Z);let Se=Lt.getPrimaries(Lt.workingColorSpace),Pe=b.colorSpace===Gi?null:Lt.getPrimaries(b.colorSpace),ht=b.colorSpace===Gi||Se===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let _e=y(b.image,!1,r.maxTextureSize);_e=ut(b,_e);let Fe=s.convert(b.format,b.colorSpace),rt=s.convert(b.type),Ke=S(b.internalFormat,Fe,rt,b.colorSpace,b.isVideoTexture);Ee(ue,b);let re,Ie=b.mipmaps,be=b.isVideoTexture!==!0,it=Le.__version===void 0||me===!0,N=ae.dataReady,ve=T(b,_e);if(b.isDepthTexture)Ke=M(b.format===rs,b.type),it&&(be?t.texStorage2D(i.TEXTURE_2D,1,Ke,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,Ke,_e.width,_e.height,0,Fe,rt,null));else if(b.isDataTexture)if(Ie.length>0){be&&it&&t.texStorage2D(i.TEXTURE_2D,ve,Ke,Ie[0].width,Ie[0].height);for(let Q=0,he=Ie.length;Q<he;Q++)re=Ie[Q],be?N&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,re.width,re.height,Fe,rt,re.data):t.texImage2D(i.TEXTURE_2D,Q,Ke,re.width,re.height,0,Fe,rt,re.data);b.generateMipmaps=!1}else be?(it&&t.texStorage2D(i.TEXTURE_2D,ve,Ke,_e.width,_e.height),N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e.width,_e.height,Fe,rt,_e.data)):t.texImage2D(i.TEXTURE_2D,0,Ke,_e.width,_e.height,0,Fe,rt,_e.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){be&&it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Ke,Ie[0].width,Ie[0].height,_e.depth);for(let Q=0,he=Ie.length;Q<he;Q++)if(re=Ie[Q],b.format!==ni)if(Fe!==null)if(be){if(N)if(b.layerUpdates.size>0){let Ce=bh(re.width,re.height,b.format,b.type);for(let Ue of b.layerUpdates){let dt=re.data.subarray(Ue*Ce/re.data.BYTES_PER_ELEMENT,(Ue+1)*Ce/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,Ue,re.width,re.height,1,Fe,dt,0,0)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,re.width,re.height,_e.depth,Fe,re.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,Ke,re.width,re.height,_e.depth,0,re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?N&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,re.width,re.height,_e.depth,Fe,rt,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Q,Ke,re.width,re.height,_e.depth,0,Fe,rt,re.data)}else{be&&it&&t.texStorage2D(i.TEXTURE_2D,ve,Ke,Ie[0].width,Ie[0].height);for(let Q=0,he=Ie.length;Q<he;Q++)re=Ie[Q],b.format!==ni?Fe!==null?be?N&&t.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,re.width,re.height,Fe,re.data):t.compressedTexImage2D(i.TEXTURE_2D,Q,Ke,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?N&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,re.width,re.height,Fe,rt,re.data):t.texImage2D(i.TEXTURE_2D,Q,Ke,re.width,re.height,0,Fe,rt,re.data)}else if(b.isDataArrayTexture)if(be){if(it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ve,Ke,_e.width,_e.height,_e.depth),N)if(b.layerUpdates.size>0){let Q=bh(_e.width,_e.height,b.format,b.type);for(let he of b.layerUpdates){let Ce=_e.data.subarray(he*Q/_e.data.BYTES_PER_ELEMENT,(he+1)*Q/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,_e.width,_e.height,1,Fe,rt,Ce)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Fe,rt,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ke,_e.width,_e.height,_e.depth,0,Fe,rt,_e.data);else if(b.isData3DTexture)be?(it&&t.texStorage3D(i.TEXTURE_3D,ve,Ke,_e.width,_e.height,_e.depth),N&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Fe,rt,_e.data)):t.texImage3D(i.TEXTURE_3D,0,Ke,_e.width,_e.height,_e.depth,0,Fe,rt,_e.data);else if(b.isFramebufferTexture){if(it)if(be)t.texStorage2D(i.TEXTURE_2D,ve,Ke,_e.width,_e.height);else{let Q=_e.width,he=_e.height;for(let Ce=0;Ce<ve;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,Ke,Q,he,0,Fe,rt,null),Q>>=1,he>>=1}}else if(Ie.length>0){if(be&&it){let Q=We(Ie[0]);t.texStorage2D(i.TEXTURE_2D,ve,Ke,Q.width,Q.height)}for(let Q=0,he=Ie.length;Q<he;Q++)re=Ie[Q],be?N&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,Fe,rt,re):t.texImage2D(i.TEXTURE_2D,Q,Ke,Fe,rt,re);b.generateMipmaps=!1}else if(be){if(it){let Q=We(_e);t.texStorage2D(i.TEXTURE_2D,ve,Ke,Q.width,Q.height)}N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Fe,rt,_e)}else t.texImage2D(i.TEXTURE_2D,0,Ke,Fe,rt,_e);p(b)&&m(ue),Le.__version=ae.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ie(P,b,Z){if(b.image.length!==6)return;let ue=Ve(P,b),me=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Z);let ae=n.get(me);if(me.version!==ae.__version||ue===!0){t.activeTexture(i.TEXTURE0+Z);let Le=Lt.getPrimaries(Lt.workingColorSpace),Se=b.colorSpace===Gi?null:Lt.getPrimaries(b.colorSpace),Pe=b.colorSpace===Gi||Le===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ht=b.isCompressedTexture||b.image[0].isCompressedTexture,_e=b.image[0]&&b.image[0].isDataTexture,Fe=[];for(let he=0;he<6;he++)!ht&&!_e?Fe[he]=y(b.image[he],!0,r.maxCubemapSize):Fe[he]=_e?b.image[he].image:b.image[he],Fe[he]=ut(b,Fe[he]);let rt=Fe[0],Ke=s.convert(b.format,b.colorSpace),re=s.convert(b.type),Ie=S(b.internalFormat,Ke,re,b.colorSpace),be=b.isVideoTexture!==!0,it=ae.__version===void 0||ue===!0,N=me.dataReady,ve=T(b,rt);Ee(i.TEXTURE_CUBE_MAP,b);let Q;if(ht){be&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Ie,rt.width,rt.height);for(let he=0;he<6;he++){Q=Fe[he].mipmaps;for(let Ce=0;Ce<Q.length;Ce++){let Ue=Q[Ce];b.format!==ni?Ke!==null?be?N&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce,0,0,Ue.width,Ue.height,Ke,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce,Ie,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):be?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce,0,0,Ue.width,Ue.height,Ke,re,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce,Ie,Ue.width,Ue.height,0,Ke,re,Ue.data)}}}else{if(Q=b.mipmaps,be&&it){Q.length>0&&ve++;let he=We(Fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ve,Ie,he.width,he.height)}for(let he=0;he<6;he++)if(_e){be?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Fe[he].width,Fe[he].height,Ke,re,Fe[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ie,Fe[he].width,Fe[he].height,0,Ke,re,Fe[he].data);for(let Ce=0;Ce<Q.length;Ce++){let dt=Q[Ce].image[he].image;be?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce+1,0,0,dt.width,dt.height,Ke,re,dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce+1,Ie,dt.width,dt.height,0,Ke,re,dt.data)}}else{be?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ke,re,Fe[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,Ie,Ke,re,Fe[he]);for(let Ce=0;Ce<Q.length;Ce++){let Ue=Q[Ce];be?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce+1,0,0,Ke,re,Ue.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce+1,Ie,Ke,re,Ue.image[he])}}}p(b)&&m(i.TEXTURE_CUBE_MAP),ae.__version=me.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ce(P,b,Z,ue,me,ae){let Le=s.convert(Z.format,Z.colorSpace),Se=s.convert(Z.type),Pe=S(Z.internalFormat,Le,Se,Z.colorSpace);if(!n.get(b).__hasExternalTextures){let _e=Math.max(1,b.width>>ae),Fe=Math.max(1,b.height>>ae);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,ae,Pe,_e,Fe,b.depth,0,Le,Se,null):t.texImage2D(me,ae,Pe,_e,Fe,0,Le,Se,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),nt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,me,n.get(Z).__webglTexture,0,at(b)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,me,n.get(Z).__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(P,b,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer){let ue=b.depthTexture,me=ue&&ue.isDepthTexture?ue.type:null,ae=M(b.stencilBuffer,me),Le=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=at(b);nt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,ae,b.width,b.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,ae,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ae,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,P)}else{let ue=b.textures;for(let me=0;me<ue.length;me++){let ae=ue[me],Le=s.convert(ae.format,ae.colorSpace),Se=s.convert(ae.type),Pe=S(ae.internalFormat,Le,Se,ae.colorSpace),ht=at(b);Z&&nt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,Pe,b.width,b.height):nt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,Pe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(P,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),k(b.depthTexture,0);let ue=n.get(b.depthTexture).__webglTexture,me=at(b);if(b.depthTexture.format===Jr)nt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(b.depthTexture.format===rs)nt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function qe(P){let b=n.get(P),Z=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){let ue=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ue){let me=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ue.removeEventListener("dispose",me)};ue.addEventListener("dispose",me),b.__depthDisposeCallback=me}b.__boundDepthTexture=ue}if(P.depthTexture&&!b.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Me(b.__webglFramebuffer,P)}else if(Z){b.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ue]),b.__webglDepthbuffer[ue]===void 0)b.__webglDepthbuffer[ue]=i.createRenderbuffer(),ge(b.__webglDepthbuffer[ue],P,!1);else{let me=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=b.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ge(b.__webglDepthbuffer,P,!1);else{let ue=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function He(P,b,Z){let ue=n.get(P);b!==void 0&&ce(ue.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&qe(P)}function Oe(P){let b=P.texture,Z=n.get(P),ue=n.get(b);P.addEventListener("dispose",I);let me=P.textures,ae=P.isWebGLCubeRenderTarget===!0,Le=me.length>1;if(Le||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=b.version,o.memory.textures++),ae){Z.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(b.mipmaps&&b.mipmaps.length>0){Z.__webglFramebuffer[Se]=[];for(let Pe=0;Pe<b.mipmaps.length;Pe++)Z.__webglFramebuffer[Se][Pe]=i.createFramebuffer()}else Z.__webglFramebuffer[Se]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Se=0;Se<b.mipmaps.length;Se++)Z.__webglFramebuffer[Se]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Le)for(let Se=0,Pe=me.length;Se<Pe;Se++){let ht=n.get(me[Se]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&nt(P)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Se=0;Se<me.length;Se++){let Pe=me[Se];Z.__webglColorRenderbuffer[Se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[Se]);let ht=s.convert(Pe.format,Pe.colorSpace),_e=s.convert(Pe.type),Fe=S(Pe.internalFormat,ht,_e,Pe.colorSpace,P.isXRRenderTarget===!0),rt=at(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,Fe,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,Z.__webglColorRenderbuffer[Se])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(Z.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),Ee(i.TEXTURE_CUBE_MAP,b);for(let Se=0;Se<6;Se++)if(b.mipmaps&&b.mipmaps.length>0)for(let Pe=0;Pe<b.mipmaps.length;Pe++)ce(Z.__webglFramebuffer[Se][Pe],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Pe);else ce(Z.__webglFramebuffer[Se],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);p(b)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let Se=0,Pe=me.length;Se<Pe;Se++){let ht=me[Se],_e=n.get(ht);t.bindTexture(i.TEXTURE_2D,_e.__webglTexture),Ee(i.TEXTURE_2D,ht),ce(Z.__webglFramebuffer,P,ht,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,0),p(ht)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let Se=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Se=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,ue.__webglTexture),Ee(Se,b),b.mipmaps&&b.mipmaps.length>0)for(let Pe=0;Pe<b.mipmaps.length;Pe++)ce(Z.__webglFramebuffer[Pe],P,b,i.COLOR_ATTACHMENT0,Se,Pe);else ce(Z.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,Se,0);p(b)&&m(Se),t.unbindTexture()}P.depthBuffer&&qe(P)}function st(P){let b=P.textures;for(let Z=0,ue=b.length;Z<ue;Z++){let me=b[Z];if(p(me)){let ae=P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Le=n.get(me).__webglTexture;t.bindTexture(ae,Le),m(ae),t.unbindTexture()}}}let ze=[],U=[];function xt(P){if(P.samples>0){if(nt(P)===!1){let b=P.textures,Z=P.width,ue=P.height,me=i.COLOR_BUFFER_BIT,ae=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(P),Se=b.length>1;if(Se)for(let Pe=0;Pe<b.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Pe=0;Pe<b.length;Pe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),Se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Pe]);let ht=n.get(b[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ht,0)}i.blitFramebuffer(0,0,Z,ue,0,0,Z,ue,me,i.NEAREST),l===!0&&(ze.length=0,U.length=0,ze.push(i.COLOR_ATTACHMENT0+Pe),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ze.push(ae),U.push(ae),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Se)for(let Pe=0;Pe<b.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Pe]);let ht=n.get(b[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,ht,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let b=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function at(P){return Math.min(r.maxSamples,P.samples)}function nt(P){let b=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ze(P){let b=o.render.frame;u.get(P)!==b&&(u.set(P,b),P.update())}function ut(P,b){let Z=P.colorSpace,ue=P.format,me=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Z!==ji&&Z!==Gi&&(Lt.getTransfer(Z)===Wt?(ue!==ni||me!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),b}function We(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=J,this.resetTextureUnits=w,this.setTexture2D=k,this.setTexture2DArray=G,this.setTexture3D=V,this.setTextureCube=se,this.rebindTextures=He,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=st,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=nt}function A_(i,e){function t(n,r=Gi){let s,o=Lt.getTransfer(r);if(n===Ci)return i.UNSIGNED_BYTE;if(n===Nc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dh)return i.BYTE;if(n===Uh)return i.SHORT;if(n===Ws)return i.UNSIGNED_SHORT;if(n===Uc)return i.INT;if(n===vr)return i.UNSIGNED_INT;if(n===Ai)return i.FLOAT;if(n===Ks)return i.HALF_FLOAT;if(n===Fh)return i.ALPHA;if(n===Oh)return i.RGB;if(n===ni)return i.RGBA;if(n===Bh)return i.LUMINANCE;if(n===zh)return i.LUMINANCE_ALPHA;if(n===Jr)return i.DEPTH_COMPONENT;if(n===rs)return i.DEPTH_STENCIL;if(n===kh)return i.RED;if(n===Oc)return i.RED_INTEGER;if(n===Vh)return i.RG;if(n===Bc)return i.RG_INTEGER;if(n===zc)return i.RGBA_INTEGER;if(n===La||n===Da||n===Ua||n===Na)if(o===Wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===La)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Da)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===La)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Da)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ua)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Na)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pl||n===Il||n===Ll||n===Dl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Pl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Il)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ul||n===Nl||n===Fl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ul||n===Nl)return o===Wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Fl)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ol||n===Bl||n===zl||n===kl||n===Vl||n===Hl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===$l||n===Zl||n===jl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ol)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bl)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zl)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kl)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gl)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wl)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xl)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ql)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yl)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$l)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jl)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fa||n===Jl||n===Kl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Fa)return o===Wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hh||n===Ql||n===ec||n===tc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Fa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ql)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ec)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var vc=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ci=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},T_={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),m=this._getHandJoint(c,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(T_)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},C_=`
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

}`,_c=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new zn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hi({vertexShader:C_,fragmentShader:R_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new os(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yc=class extends Yi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,y=new _c,p=t.getContextAttributes(),m=null,S=null,M=[],T=[],L=new Rt,I=null,R=new Rn;R.layers.enable(1),R.viewport=new Ot;let B=new Rn;B.layers.enable(2),B.viewport=new Ot;let K=[R,B],x=new vc;x.layers.enable(1),x.layers.enable(2);let w=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let ce=M[ie];return ce===void 0&&(ce=new Gs,M[ie]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(ie){let ce=M[ie];return ce===void 0&&(ce=new Gs,M[ie]=ce),ce.getGripSpace()},this.getHand=function(ie){let ce=M[ie];return ce===void 0&&(ce=new Gs,M[ie]=ce),ce.getHandSpace()};function H(ie){let ce=T.indexOf(ie.inputSource);if(ce===-1)return;let ge=M[ce];ge!==void 0&&(ge.update(ie.inputSource,ie.frame,c||o),ge.dispatchEvent({type:ie.type,data:ie.inputSource}))}function k(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",G);for(let ie=0;ie<M.length;ie++){let ce=T[ie];ce!==null&&(T[ie]=null,M[ie].disconnect(ce))}w=null,J=null,y.reset(),e.setRenderTarget(m),d=null,f=null,h=null,r=null,S=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){s=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){a=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ie){c=ie},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(ie){if(r=ie,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",k),r.addEventListener("inputsourceschange",G),p.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(L),r.renderState.layers===void 0){let ce={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ce),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Ri(d.framebufferWidth,d.framebufferHeight,{format:ni,type:Ci,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ce=null,ge=null,Me=null;p.depth&&(Me=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=p.stencil?rs:Jr,ge=p.stencil?is:vr);let qe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(qe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Ri(f.textureWidth,f.textureHeight,{format:ni,type:Ci,depthTexture:new ja(f.textureWidth,f.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Xe.setContext(r),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function G(ie){for(let ce=0;ce<ie.removed.length;ce++){let ge=ie.removed[ce],Me=T.indexOf(ge);Me>=0&&(T[Me]=null,M[Me].disconnect(ge))}for(let ce=0;ce<ie.added.length;ce++){let ge=ie.added[ce],Me=T.indexOf(ge);if(Me===-1){for(let He=0;He<M.length;He++)if(He>=T.length){T.push(ge),Me=He;break}else if(T[He]===null){T[He]=ge,Me=He;break}if(Me===-1)break}let qe=M[Me];qe&&qe.connect(ge)}}let V=new W,se=new W;function ee(ie,ce,ge){V.setFromMatrixPosition(ce.matrixWorld),se.setFromMatrixPosition(ge.matrixWorld);let Me=V.distanceTo(se),qe=ce.projectionMatrix.elements,He=ge.projectionMatrix.elements,Oe=qe[14]/(qe[10]-1),st=qe[14]/(qe[10]+1),ze=(qe[9]+1)/qe[5],U=(qe[9]-1)/qe[5],xt=(qe[8]-1)/qe[0],at=(He[8]+1)/He[0],nt=Oe*xt,Ze=Oe*at,ut=Me/(-xt+at),We=ut*-xt;if(ce.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(We),ie.translateZ(ut),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),qe[10]===-1)ie.projectionMatrix.copy(ce.projectionMatrix),ie.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let P=Oe+ut,b=st+ut,Z=nt-We,ue=Ze+(Me-We),me=ze*st/b*P,ae=U*st/b*P;ie.projectionMatrix.makePerspective(Z,ue,me,ae,P,b),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function Ae(ie,ce){ce===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(ce.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(r===null)return;let ce=ie.near,ge=ie.far;y.texture!==null&&(y.depthNear>0&&(ce=y.depthNear),y.depthFar>0&&(ge=y.depthFar)),x.near=B.near=R.near=ce,x.far=B.far=R.far=ge,(w!==x.near||J!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),w=x.near,J=x.far);let Me=ie.parent,qe=x.cameras;Ae(x,Me);for(let He=0;He<qe.length;He++)Ae(qe[He],Me);qe.length===2?ee(x,R,B):x.projectionMatrix.copy(R.projectionMatrix),pe(ie,x,Me)};function pe(ie,ce,ge){ge===null?ie.matrix.copy(ce.matrixWorld):(ie.matrix.copy(ge.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(ce.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(ce.projectionMatrix),ie.projectionMatrixInverse.copy(ce.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=ic*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ie){l=ie,f!==null&&(f.fixedFoveation=ie),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ie)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(x)};let Ee=null;function Ve(ie,ce){if(u=ce.getViewerPose(c||o),g=ce,u!==null){let ge=u.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let Me=!1;ge.length!==x.cameras.length&&(x.cameras.length=0,Me=!0);for(let He=0;He<ge.length;He++){let Oe=ge[He],st=null;if(d!==null)st=d.getViewport(Oe);else{let U=h.getViewSubImage(f,Oe);st=U.viewport,He===0&&(e.setRenderTargetTextures(S,U.colorTexture,f.ignoreDepthValues?void 0:U.depthStencilTexture),e.setRenderTarget(S))}let ze=K[He];ze===void 0&&(ze=new Rn,ze.layers.enable(He),ze.viewport=new Ot,K[He]=ze),ze.matrix.fromArray(Oe.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Oe.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(st.x,st.y,st.width,st.height),He===0&&(x.matrix.copy(ze.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),Me===!0&&x.cameras.push(ze)}let qe=r.enabledFeatures;if(qe&&qe.includes("depth-sensing")){let He=h.getDepthInformation(ge[0]);He&&He.isValid&&He.texture&&y.init(e,He,r.renderState)}}for(let ge=0;ge<M.length;ge++){let Me=T[ge],qe=M[ge];Me!==null&&qe!==void 0&&qe.update(Me,ce,c||o)}Ee&&Ee(ie,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),g=null}let Xe=new $h;Xe.setAnimationLoop(Ve),this.setAnimationLoop=function(ie){Ee=ie},this.dispose=function(){}}},dr=new ui,P_=new Vt;function I_(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Yh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,S,M,T){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,T)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),y(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,S,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===pn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===pn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let S=e.get(m),M=S.envMap,T=S.envMapRotation;M&&(p.envMap.value=M,dr.copy(T),dr.x*=-1,dr.y*=-1,dr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),p.envMapRotation.value.setFromMatrix4(P_.makeRotationFromEuler(dr)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=M*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,S){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===pn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let S=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function L_(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,M){let T=M.program;n.uniformBlockBinding(S,T)}function c(S,M){let T=r[S.id];T===void 0&&(g(S),T=u(S),r[S.id]=T,S.addEventListener("dispose",p));let L=M.program;n.updateUBOMapping(S,L);let I=e.render.frame;s[S.id]!==I&&(f(S),s[S.id]=I)}function u(S){let M=h();S.__bindingPointIndex=M;let T=i.createBuffer(),L=S.__size,I=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,L,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,T),T}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let M=r[S.id],T=S.uniforms,L=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let I=0,R=T.length;I<R;I++){let B=Array.isArray(T[I])?T[I]:[T[I]];for(let K=0,x=B.length;K<x;K++){let w=B[K];if(d(w,I,K,L)===!0){let J=w.__offset,H=Array.isArray(w.value)?w.value:[w.value],k=0;for(let G=0;G<H.length;G++){let V=H[G],se=y(V);typeof V=="number"||typeof V=="boolean"?(w.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,J+k,w.__data)):V.isMatrix3?(w.__data[0]=V.elements[0],w.__data[1]=V.elements[1],w.__data[2]=V.elements[2],w.__data[3]=0,w.__data[4]=V.elements[3],w.__data[5]=V.elements[4],w.__data[6]=V.elements[5],w.__data[7]=0,w.__data[8]=V.elements[6],w.__data[9]=V.elements[7],w.__data[10]=V.elements[8],w.__data[11]=0):(V.toArray(w.__data,k),k+=se.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,J,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,M,T,L){let I=S.value,R=M+"_"+T;if(L[R]===void 0)return typeof I=="number"||typeof I=="boolean"?L[R]=I:L[R]=I.clone(),!0;{let B=L[R];if(typeof I=="number"||typeof I=="boolean"){if(B!==I)return L[R]=I,!0}else if(B.equals(I)===!1)return B.copy(I),!0}return!1}function g(S){let M=S.uniforms,T=0,L=16;for(let R=0,B=M.length;R<B;R++){let K=Array.isArray(M[R])?M[R]:[M[R]];for(let x=0,w=K.length;x<w;x++){let J=K[x],H=Array.isArray(J.value)?J.value:[J.value];for(let k=0,G=H.length;k<G;k++){let V=H[k],se=y(V),ee=T%L,Ae=ee%se.boundary,pe=ee+Ae;T+=Ae,pe!==0&&L-pe<se.storage&&(T+=L-pe),J.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=T,T+=se.storage}}}let I=T%L;return I>0&&(T+=L-I),S.__size=T,S.__cache={},this}function y(S){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function p(S){let M=S.target;M.removeEventListener("dispose",p);let T=o.indexOf(M.__bindingPointIndex);o.splice(T,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function m(){for(let S in r)i.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}var Ja=class{constructor(e={}){let{canvas:t=Np(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let d=new Uint32Array(4),g=new Int32Array(4),y=null,p=null,m=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bn,this.toneMapping=Xi,this.toneMappingExposure=1;let M=this,T=!1,L=0,I=0,R=null,B=-1,K=null,x=new Ot,w=new Ot,J=null,H=new _t(0),k=0,G=t.width,V=t.height,se=1,ee=null,Ae=null,pe=new Ot(0,0,G,V),Ee=new Ot(0,0,G,V),Ve=!1,Xe=new Ys,ie=!1,ce=!1,ge=new Vt,Me=new Vt,qe=new W,He=new Ot,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ze(){return R===null?se:1}let U=n;function xt(A,X){return t.getContext(A,X)}try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),U===null){let X="webgl2";if(U=xt(X,A),U===null)throw xt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let at,nt,Ze,ut,We,P,b,Z,ue,me,ae,Le,Se,Pe,ht,_e,Fe,rt,Ke,re,Ie,be,it,N;function ve(){at=new $0(U),at.init(),be=new A_(U,at),nt=new H0(U,at,e,be),Ze=new S_(U),nt.reverseDepthBuffer&&Ze.buffers.depth.setReversed(!0),ut=new J0(U),We=new u_,P=new E_(U,at,Ze,We,nt,be,ut),b=new W0(M),Z=new Y0(M),ue=new rm(U),it=new k0(U,ue),me=new Z0(U,ue,ut,it),ae=new Q0(U,me,ue,ut),Ke=new K0(U,nt,P),_e=new G0(We),Le=new c_(M,b,Z,at,nt,it,_e),Se=new I_(M,We),Pe=new d_,ht=new __(at),rt=new z0(M,b,Z,Ze,ae,f,l),Fe=new M_(M,ae,nt),N=new L_(U,ut,nt,Ze),re=new V0(U,at,ut),Ie=new j0(U,at,ut),ut.programs=Le.programs,M.capabilities=nt,M.extensions=at,M.properties=We,M.renderLists=Pe,M.shadowMap=Fe,M.state=Ze,M.info=ut}ve();let Q=new yc(M,U);this.xr=Q,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=at.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=at.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(A){A!==void 0&&(se=A,this.setSize(G,V,!1))},this.getSize=function(A){return A.set(G,V)},this.setSize=function(A,X,te=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=A,V=X,t.width=Math.floor(A*se),t.height=Math.floor(X*se),te===!0&&(t.style.width=A+"px",t.style.height=X+"px"),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(G*se,V*se).floor()},this.setDrawingBufferSize=function(A,X,te){G=A,V=X,se=te,t.width=Math.floor(A*te),t.height=Math.floor(X*te),this.setViewport(0,0,A,X)},this.getCurrentViewport=function(A){return A.copy(x)},this.getViewport=function(A){return A.copy(pe)},this.setViewport=function(A,X,te,ne){A.isVector4?pe.set(A.x,A.y,A.z,A.w):pe.set(A,X,te,ne),Ze.viewport(x.copy(pe).multiplyScalar(se).round())},this.getScissor=function(A){return A.copy(Ee)},this.setScissor=function(A,X,te,ne){A.isVector4?Ee.set(A.x,A.y,A.z,A.w):Ee.set(A,X,te,ne),Ze.scissor(w.copy(Ee).multiplyScalar(se).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(A){Ze.setScissorTest(Ve=A)},this.setOpaqueSort=function(A){ee=A},this.setTransparentSort=function(A){Ae=A},this.getClearColor=function(A){return A.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor.apply(rt,arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha.apply(rt,arguments)},this.clear=function(A=!0,X=!0,te=!0){let ne=0;if(A){let $=!1;if(R!==null){let Te=R.texture.format;$=Te===zc||Te===Bc||Te===Oc}if($){let Te=R.texture.type,Be=Te===Ci||Te===vr||Te===Ws||Te===is||Te===Nc||Te===Fc,Ye=rt.getClearColor(),je=rt.getClearAlpha(),ot=Ye.r,ct=Ye.g,Qe=Ye.b;Be?(d[0]=ot,d[1]=ct,d[2]=Qe,d[3]=je,U.clearBufferuiv(U.COLOR,0,d)):(g[0]=ot,g[1]=ct,g[2]=Qe,g[3]=je,U.clearBufferiv(U.COLOR,0,g))}else ne|=U.COLOR_BUFFER_BIT}X&&(ne|=U.DEPTH_BUFFER_BIT,U.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),te&&(ne|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Pe.dispose(),ht.dispose(),We.dispose(),b.dispose(),Z.dispose(),ae.dispose(),it.dispose(),N.dispose(),Le.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Jn),Q.removeEventListener("sessionend",Qi),pi.stop()};function he(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let A=ut.autoReset,X=Fe.enabled,te=Fe.autoUpdate,ne=Fe.needsUpdate,$=Fe.type;ve(),ut.autoReset=A,Fe.enabled=X,Fe.autoUpdate=te,Fe.needsUpdate=ne,Fe.type=$}function Ue(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function dt(A){let X=A.target;X.removeEventListener("dispose",dt),Ut(X)}function Ut(A){Gt(A),We.remove(A)}function Gt(A){let X=We.get(A).programs;X!==void 0&&(X.forEach(function(te){Le.releaseProgram(te)}),A.isShaderMaterial&&Le.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,te,ne,$,Te){X===null&&(X=Oe);let Be=$.isMesh&&$.matrixWorld.determinant()<0,Ye=bo(A,X,te,ne,$);Ze.setMaterial(ne,Be);let je=te.index,ot=1;if(ne.wireframe===!0){if(je=me.getWireframeAttribute(te),je===void 0)return;ot=2}let ct=te.drawRange,Qe=te.attributes.position,bt=ct.start*ot,Ft=(ct.start+ct.count)*ot;Te!==null&&(bt=Math.max(bt,Te.start*ot),Ft=Math.min(Ft,(Te.start+Te.count)*ot)),je!==null?(bt=Math.max(bt,0),Ft=Math.min(Ft,je.count)):Qe!=null&&(bt=Math.max(bt,0),Ft=Math.min(Ft,Qe.count));let Bt=Ft-bt;if(Bt<0||Bt===1/0)return;it.setup($,ne,Ye,te,je);let _n,wt=re;if(je!==null&&(_n=ue.get(je),wt=Ie,wt.setIndex(_n)),$.isMesh)ne.wireframe===!0?(Ze.setLineWidth(ne.wireframeLinewidth*ze()),wt.setMode(U.LINES)):wt.setMode(U.TRIANGLES);else if($.isLine){let Ge=ne.linewidth;Ge===void 0&&(Ge=1),Ze.setLineWidth(Ge*ze()),$.isLineSegments?wt.setMode(U.LINES):$.isLineLoop?wt.setMode(U.LINE_LOOP):wt.setMode(U.LINE_STRIP)}else $.isPoints?wt.setMode(U.POINTS):$.isSprite&&wt.setMode(U.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)wt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))wt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Ge=$._multiDrawStarts,Qt=$._multiDrawCounts,St=$._multiDrawCount,hn=je?ue.get(je).bytesPerElement:1,Di=We.get(ne).currentProgram.getUniforms();for(let on=0;on<St;on++)Di.setValue(U,"_gl_DrawID",on),wt.render(Ge[on]/hn,Qt[on])}else if($.isInstancedMesh)wt.renderInstances(bt,Bt,$.count);else if(te.isInstancedBufferGeometry){let Ge=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Qt=Math.min(te.instanceCount,Ge);wt.renderInstances(bt,Bt,Qt)}else wt.render(bt,Bt)};function yt(A,X,te){A.transparent===!0&&A.side===xn&&A.forceSinglePass===!1?(A.side=pn,A.needsUpdate=!0,tr(A,X,te),A.side=qi,A.needsUpdate=!0,tr(A,X,te),A.side=xn):tr(A,X,te)}this.compile=function(A,X,te=null){te===null&&(te=A),p=ht.get(te),p.init(X),S.push(p),te.traverseVisible(function($){$.isLight&&$.layers.test(X.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),A!==te&&A.traverseVisible(function($){$.isLight&&$.layers.test(X.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights();let ne=new Set;return A.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Te=$.material;if(Te)if(Array.isArray(Te))for(let Be=0;Be<Te.length;Be++){let Ye=Te[Be];yt(Ye,te,$),ne.add(Ye)}else yt(Te,te,$),ne.add(Te)}),S.pop(),p=null,ne},this.compileAsync=function(A,X,te=null){let ne=this.compile(A,X,te);return new Promise($=>{function Te(){if(ne.forEach(function(Be){We.get(Be).currentProgram.isReady()&&ne.delete(Be)}),ne.size===0){$(A);return}setTimeout(Te,10)}at.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let zt=null;function vn(A){zt&&zt(A)}function Jn(){pi.stop()}function Qi(){pi.start()}let pi=new $h;pi.setAnimationLoop(vn),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(A){zt=A,Q.setAnimationLoop(A),A===null?pi.stop():pi.start()},Q.addEventListener("sessionstart",Jn),Q.addEventListener("sessionend",Qi),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(X),X=Q.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,X,R),p=ht.get(A,S.length),p.init(X),S.push(p),Me.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Xe.setFromProjectionMatrix(Me),ce=this.localClippingEnabled,ie=_e.init(this.clippingPlanes,ce),y=Pe.get(A,m.length),y.init(),m.push(y),Q.enabled===!0&&Q.isPresenting===!0){let Te=M.xr.getDepthSensingMesh();Te!==null&&Pr(Te,X,-1/0,M.sortObjects)}Pr(A,X,0,M.sortObjects),y.finish(),M.sortObjects===!0&&y.sort(ee,Ae),st=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,st&&rt.addToRenderList(y,A),this.info.render.frame++,ie===!0&&_e.beginShadows();let te=p.state.shadowsArray;Fe.render(te,A,X),ie===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=y.opaque,$=y.transmissive;if(p.setupLights(),X.isArrayCamera){let Te=X.cameras;if($.length>0)for(let Be=0,Ye=Te.length;Be<Ye;Be++){let je=Te[Be];er(ne,$,A,je)}st&&rt.render(A);for(let Be=0,Ye=Te.length;Be<Ye;Be++){let je=Te[Be];na(y,A,je,je.viewport)}}else $.length>0&&er(ne,$,A,X),st&&rt.render(A),na(y,A,X);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(M,A,X),it.resetDefaultState(),B=-1,K=null,S.pop(),S.length>0?(p=S[S.length-1],ie===!0&&_e.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?y=m[m.length-1]:y=null};function Pr(A,X,te,ne){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)te=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Xe.intersectsSprite(A)){ne&&He.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Me);let Be=ae.update(A),Ye=A.material;Ye.visible&&y.push(A,Be,Ye,te,He.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Xe.intersectsObject(A))){let Be=ae.update(A),Ye=A.material;if(ne&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),He.copy(A.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),He.copy(Be.boundingSphere.center)),He.applyMatrix4(A.matrixWorld).applyMatrix4(Me)),Array.isArray(Ye)){let je=Be.groups;for(let ot=0,ct=je.length;ot<ct;ot++){let Qe=je[ot],bt=Ye[Qe.materialIndex];bt&&bt.visible&&y.push(A,Be,bt,te,He.z,Qe)}}else Ye.visible&&y.push(A,Be,Ye,te,He.z,null)}}let Te=A.children;for(let Be=0,Ye=Te.length;Be<Ye;Be++)Pr(Te[Be],X,te,ne)}function na(A,X,te,ne){let $=A.opaque,Te=A.transmissive,Be=A.transparent;p.setupLightsView(te),ie===!0&&_e.setGlobalState(M.clippingPlanes,te),ne&&Ze.viewport(x.copy(ne)),$.length>0&&mi($,X,te),Te.length>0&&mi(Te,X,te),Be.length>0&&mi(Be,X,te),Ze.buffers.depth.setTest(!0),Ze.buffers.depth.setMask(!0),Ze.buffers.color.setMask(!0),Ze.setPolygonOffset(!1)}function er(A,X,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ne.id]===void 0&&(p.state.transmissionRenderTarget[ne.id]=new Ri(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Ks:Ci,minFilter:gr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Lt.workingColorSpace}));let Te=p.state.transmissionRenderTarget[ne.id],Be=ne.viewport||x;Te.setSize(Be.z,Be.w);let Ye=M.getRenderTarget();M.setRenderTarget(Te),M.getClearColor(H),k=M.getClearAlpha(),k<1&&M.setClearColor(16777215,.5),M.clear(),st&&rt.render(te);let je=M.toneMapping;M.toneMapping=Xi;let ot=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),p.setupLightsView(ne),ie===!0&&_e.setGlobalState(M.clippingPlanes,ne),mi(A,te,ne),P.updateMultisampleRenderTarget(Te),P.updateRenderTargetMipmap(Te),at.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let Qe=0,bt=X.length;Qe<bt;Qe++){let Ft=X[Qe],Bt=Ft.object,_n=Ft.geometry,wt=Ft.material,Ge=Ft.group;if(wt.side===xn&&Bt.layers.test(ne.layers)){let Qt=wt.side;wt.side=pn,wt.needsUpdate=!0,Ss(Bt,te,ne,_n,wt,Ge),wt.side=Qt,wt.needsUpdate=!0,ct=!0}}ct===!0&&(P.updateMultisampleRenderTarget(Te),P.updateRenderTargetMipmap(Te))}M.setRenderTarget(Ye),M.setClearColor(H,k),ot!==void 0&&(ne.viewport=ot),M.toneMapping=je}function mi(A,X,te){let ne=X.isScene===!0?X.overrideMaterial:null;for(let $=0,Te=A.length;$<Te;$++){let Be=A[$],Ye=Be.object,je=Be.geometry,ot=ne===null?Be.material:ne,ct=Be.group;Ye.layers.test(te.layers)&&Ss(Ye,X,te,je,ot,ct)}}function Ss(A,X,te,ne,$,Te){A.onBeforeRender(M,X,te,ne,$,Te),A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(M,X,te,ne,A,Te),$.transparent===!0&&$.side===xn&&$.forceSinglePass===!1?($.side=pn,$.needsUpdate=!0,M.renderBufferDirect(te,X,ne,$,A,Te),$.side=qi,$.needsUpdate=!0,M.renderBufferDirect(te,X,ne,$,A,Te),$.side=xn):M.renderBufferDirect(te,X,ne,$,A,Te),A.onAfterRender(M,X,te,ne,$,Te)}function tr(A,X,te){X.isScene!==!0&&(X=Oe);let ne=We.get(A),$=p.state.lights,Te=p.state.shadowsArray,Be=$.state.version,Ye=Le.getParameters(A,$.state,Te,X,te),je=Le.getProgramCacheKey(Ye),ot=ne.programs;ne.environment=A.isMeshStandardMaterial?X.environment:null,ne.fog=X.fog,ne.envMap=(A.isMeshStandardMaterial?Z:b).get(A.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,ot===void 0&&(A.addEventListener("dispose",dt),ot=new Map,ne.programs=ot);let ct=ot.get(je);if(ct!==void 0){if(ne.currentProgram===ct&&ne.lightsStateVersion===Be)return ia(A,Ye),ct}else Ye.uniforms=Le.getUniforms(A),A.onBeforeCompile(Ye,M),ct=Le.acquireProgram(Ye,je),ot.set(je,ct),ne.uniforms=Ye.uniforms;let Qe=ne.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Qe.clippingPlanes=_e.uniform),ia(A,Ye),ne.needsLights=wo(A),ne.lightsStateVersion=Be,ne.needsLights&&(Qe.ambientLightColor.value=$.state.ambient,Qe.lightProbe.value=$.state.probe,Qe.directionalLights.value=$.state.directional,Qe.directionalLightShadows.value=$.state.directionalShadow,Qe.spotLights.value=$.state.spot,Qe.spotLightShadows.value=$.state.spotShadow,Qe.rectAreaLights.value=$.state.rectArea,Qe.ltc_1.value=$.state.rectAreaLTC1,Qe.ltc_2.value=$.state.rectAreaLTC2,Qe.pointLights.value=$.state.point,Qe.pointLightShadows.value=$.state.pointShadow,Qe.hemisphereLights.value=$.state.hemi,Qe.directionalShadowMap.value=$.state.directionalShadowMap,Qe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Qe.spotShadowMap.value=$.state.spotShadowMap,Qe.spotLightMatrix.value=$.state.spotLightMatrix,Qe.spotLightMap.value=$.state.spotLightMap,Qe.pointShadowMap.value=$.state.pointShadowMap,Qe.pointShadowMatrix.value=$.state.pointShadowMatrix),ne.currentProgram=ct,ne.uniformsList=null,ct}function Li(A){if(A.uniformsList===null){let X=A.currentProgram.getUniforms();A.uniformsList=Qr.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function ia(A,X){let te=We.get(A);te.outputColorSpace=X.outputColorSpace,te.batching=X.batching,te.batchingColor=X.batchingColor,te.instancing=X.instancing,te.instancingColor=X.instancingColor,te.instancingMorph=X.instancingMorph,te.skinning=X.skinning,te.morphTargets=X.morphTargets,te.morphNormals=X.morphNormals,te.morphColors=X.morphColors,te.morphTargetsCount=X.morphTargetsCount,te.numClippingPlanes=X.numClippingPlanes,te.numIntersection=X.numClipIntersection,te.vertexAlphas=X.vertexAlphas,te.vertexTangents=X.vertexTangents,te.toneMapping=X.toneMapping}function bo(A,X,te,ne,$){X.isScene!==!0&&(X=Oe),P.resetTextureUnits();let Te=X.fog,Be=ne.isMeshStandardMaterial?X.environment:null,Ye=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ji,je=(ne.isMeshStandardMaterial?Z:b).get(ne.envMap||Be),ot=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,ct=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Qe=!!te.morphAttributes.position,bt=!!te.morphAttributes.normal,Ft=!!te.morphAttributes.color,Bt=Xi;ne.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Bt=M.toneMapping);let _n=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,wt=_n!==void 0?_n.length:0,Ge=We.get(ne),Qt=p.state.lights;if(ie===!0&&(ce===!0||A!==K)){let En=A===K&&ne.id===B;_e.setState(ne,A,En)}let St=!1;ne.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Qt.state.version||Ge.outputColorSpace!==Ye||$.isBatchedMesh&&Ge.batching===!1||!$.isBatchedMesh&&Ge.batching===!0||$.isBatchedMesh&&Ge.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Ge.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Ge.instancing===!1||!$.isInstancedMesh&&Ge.instancing===!0||$.isSkinnedMesh&&Ge.skinning===!1||!$.isSkinnedMesh&&Ge.skinning===!0||$.isInstancedMesh&&Ge.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ge.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ge.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ge.instancingMorph===!1&&$.morphTexture!==null||Ge.envMap!==je||ne.fog===!0&&Ge.fog!==Te||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==_e.numPlanes||Ge.numIntersection!==_e.numIntersection)||Ge.vertexAlphas!==ot||Ge.vertexTangents!==ct||Ge.morphTargets!==Qe||Ge.morphNormals!==bt||Ge.morphColors!==Ft||Ge.toneMapping!==Bt||Ge.morphTargetsCount!==wt)&&(St=!0):(St=!0,Ge.__version=ne.version);let hn=Ge.currentProgram;St===!0&&(hn=tr(ne,X,$));let Di=!1,on=!1,ws=!1,Yt=hn.getUniforms(),oi=Ge.uniforms;if(Ze.useProgram(hn.program)&&(Di=!0,on=!0,ws=!0),ne.id!==B&&(B=ne.id,on=!0),Di||K!==A){nt.reverseDepthBuffer?(ge.copy(A.projectionMatrix),Op(ge),Bp(ge),Yt.setValue(U,"projectionMatrix",ge)):Yt.setValue(U,"projectionMatrix",A.projectionMatrix),Yt.setValue(U,"viewMatrix",A.matrixWorldInverse);let En=Yt.map.cameraPosition;En!==void 0&&En.setValue(U,qe.setFromMatrixPosition(A.matrixWorld)),nt.logarithmicDepthBuffer&&Yt.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Yt.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),K!==A&&(K=A,on=!0,ws=!0)}if($.isSkinnedMesh){Yt.setOptional(U,$,"bindMatrix"),Yt.setOptional(U,$,"bindMatrixInverse");let En=$.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Yt.setValue(U,"boneTexture",En.boneTexture,P))}$.isBatchedMesh&&(Yt.setOptional(U,$,"batchingTexture"),Yt.setValue(U,"batchingTexture",$._matricesTexture,P),Yt.setOptional(U,$,"batchingIdTexture"),Yt.setValue(U,"batchingIdTexture",$._indirectTexture,P),Yt.setOptional(U,$,"batchingColorTexture"),$._colorsTexture!==null&&Yt.setValue(U,"batchingColorTexture",$._colorsTexture,P));let nr=te.morphAttributes;if((nr.position!==void 0||nr.normal!==void 0||nr.color!==void 0)&&Ke.update($,te,hn),(on||Ge.receiveShadow!==$.receiveShadow)&&(Ge.receiveShadow=$.receiveShadow,Yt.setValue(U,"receiveShadow",$.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(oi.envMap.value=je,oi.flipEnvMap.value=je.isCubeTexture&&je.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&X.environment!==null&&(oi.envMapIntensity.value=X.environmentIntensity),on&&(Yt.setValue(U,"toneMappingExposure",M.toneMappingExposure),Ge.needsLights&&So(oi,ws),Te&&ne.fog===!0&&Se.refreshFogUniforms(oi,Te),Se.refreshMaterialUniforms(oi,ne,se,V,p.state.transmissionRenderTarget[A.id]),Qr.upload(U,Li(Ge),oi,P)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Qr.upload(U,Li(Ge),oi,P),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Yt.setValue(U,"center",$.center),Yt.setValue(U,"modelViewMatrix",$.modelViewMatrix),Yt.setValue(U,"normalMatrix",$.normalMatrix),Yt.setValue(U,"modelMatrix",$.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let En=ne.uniformsGroups;for(let Ir=0,Eo=En.length;Ir<Eo;Ir++){let ra=En[Ir];N.update(ra,hn),N.bind(ra,hn)}}return hn}function So(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function wo(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,X,te){We.get(A.texture).__webglTexture=X,We.get(A.depthTexture).__webglTexture=te;let ne=We.get(A);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=te===void 0,ne.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,X){let te=We.get(A);te.__webglFramebuffer=X,te.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,te=0){R=A,L=X,I=te;let ne=!0,$=null,Te=!1,Be=!1;if(A){let je=We.get(A);if(je.__useDefaultFramebuffer!==void 0)Ze.bindFramebuffer(U.FRAMEBUFFER,null),ne=!1;else if(je.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if(je.__hasExternalTextures)P.rebindTextures(A,We.get(A.texture).__webglTexture,We.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Qe=A.depthTexture;if(je.__boundDepthTexture!==Qe){if(Qe!==null&&We.has(Qe)&&(A.width!==Qe.image.width||A.height!==Qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}let ot=A.texture;(ot.isData3DTexture||ot.isDataArrayTexture||ot.isCompressedArrayTexture)&&(Be=!0);let ct=We.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ct[X])?$=ct[X][te]:$=ct[X],Te=!0):A.samples>0&&P.useMultisampledRTT(A)===!1?$=We.get(A).__webglMultisampledFramebuffer:Array.isArray(ct)?$=ct[te]:$=ct,x.copy(A.viewport),w.copy(A.scissor),J=A.scissorTest}else x.copy(pe).multiplyScalar(se).floor(),w.copy(Ee).multiplyScalar(se).floor(),J=Ve;if(Ze.bindFramebuffer(U.FRAMEBUFFER,$)&&ne&&Ze.drawBuffers(A,$),Ze.viewport(x),Ze.scissor(w),Ze.setScissorTest(J),Te){let je=We.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+X,je.__webglTexture,te)}else if(Be){let je=We.get(A.texture),ot=X||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,je.__webglTexture,te||0,ot)}B=-1},this.readRenderTargetPixels=function(A,X,te,ne,$,Te,Be){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=We.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(Ye=Ye[Be]),Ye){Ze.bindFramebuffer(U.FRAMEBUFFER,Ye);try{let je=A.texture,ot=je.format,ct=je.type;if(!nt.textureFormatReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-ne&&te>=0&&te<=A.height-$&&U.readPixels(X,te,ne,$,be.convert(ot),be.convert(ct),Te)}finally{let je=R!==null?We.get(R).__webglFramebuffer:null;Ze.bindFramebuffer(U.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(A,X,te,ne,$,Te,Be){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=We.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(Ye=Ye[Be]),Ye){let je=A.texture,ot=je.format,ct=je.type;if(!nt.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=A.width-ne&&te>=0&&te<=A.height-$){Ze.bindFramebuffer(U.FRAMEBUFFER,Ye);let Qe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Qe),U.bufferData(U.PIXEL_PACK_BUFFER,Te.byteLength,U.STREAM_READ),U.readPixels(X,te,ne,$,be.convert(ot),be.convert(ct),0);let bt=R!==null?We.get(R).__webglFramebuffer:null;Ze.bindFramebuffer(U.FRAMEBUFFER,bt);let Ft=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Fp(U,Ft,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Qe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Te),U.deleteBuffer(Qe),U.deleteSync(Ft),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,X=null,te=0){A.isTexture!==!0&&(Oa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,A=arguments[1]);let ne=Math.pow(2,-te),$=Math.floor(A.image.width*ne),Te=Math.floor(A.image.height*ne),Be=X!==null?X.x:0,Ye=X!==null?X.y:0;P.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,te,0,0,Be,Ye,$,Te),Ze.unbindTexture()},this.copyTextureToTexture=function(A,X,te=null,ne=null,$=0){A.isTexture!==!0&&(Oa("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,A=arguments[1],X=arguments[2],$=arguments[3]||0,te=null);let Te,Be,Ye,je,ot,ct;te!==null?(Te=te.max.x-te.min.x,Be=te.max.y-te.min.y,Ye=te.min.x,je=te.min.y):(Te=A.image.width,Be=A.image.height,Ye=0,je=0),ne!==null?(ot=ne.x,ct=ne.y):(ot=0,ct=0);let Qe=be.convert(X.format),bt=be.convert(X.type);P.setTexture2D(X,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,X.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,X.unpackAlignment);let Ft=U.getParameter(U.UNPACK_ROW_LENGTH),Bt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),_n=U.getParameter(U.UNPACK_SKIP_PIXELS),wt=U.getParameter(U.UNPACK_SKIP_ROWS),Ge=U.getParameter(U.UNPACK_SKIP_IMAGES),Qt=A.isCompressedTexture?A.mipmaps[$]:A.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,Qt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Qt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ye),U.pixelStorei(U.UNPACK_SKIP_ROWS,je),A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,$,ot,ct,Te,Be,Qe,bt,Qt.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,$,ot,ct,Qt.width,Qt.height,Qe,Qt.data):U.texSubImage2D(U.TEXTURE_2D,$,ot,ct,Te,Be,Qe,bt,Qt),U.pixelStorei(U.UNPACK_ROW_LENGTH,Ft),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Bt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,_n),U.pixelStorei(U.UNPACK_SKIP_ROWS,wt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ge),$===0&&X.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),Ze.unbindTexture()},this.copyTextureToTexture3D=function(A,X,te=null,ne=null,$=0){A.isTexture!==!0&&(Oa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ne=arguments[1]||null,A=arguments[2],X=arguments[3],$=arguments[4]||0);let Te,Be,Ye,je,ot,ct,Qe,bt,Ft,Bt=A.isCompressedTexture?A.mipmaps[$]:A.image;te!==null?(Te=te.max.x-te.min.x,Be=te.max.y-te.min.y,Ye=te.max.z-te.min.z,je=te.min.x,ot=te.min.y,ct=te.min.z):(Te=Bt.width,Be=Bt.height,Ye=Bt.depth,je=0,ot=0,ct=0),ne!==null?(Qe=ne.x,bt=ne.y,Ft=ne.z):(Qe=0,bt=0,Ft=0);let _n=be.convert(X.format),wt=be.convert(X.type),Ge;if(X.isData3DTexture)P.setTexture3D(X,0),Ge=U.TEXTURE_3D;else if(X.isDataArrayTexture||X.isCompressedArrayTexture)P.setTexture2DArray(X,0),Ge=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,X.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,X.unpackAlignment);let Qt=U.getParameter(U.UNPACK_ROW_LENGTH),St=U.getParameter(U.UNPACK_IMAGE_HEIGHT),hn=U.getParameter(U.UNPACK_SKIP_PIXELS),Di=U.getParameter(U.UNPACK_SKIP_ROWS),on=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Bt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Bt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,je),U.pixelStorei(U.UNPACK_SKIP_ROWS,ot),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ct),A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Ge,$,Qe,bt,Ft,Te,Be,Ye,_n,wt,Bt.data):X.isCompressedArrayTexture?U.compressedTexSubImage3D(Ge,$,Qe,bt,Ft,Te,Be,Ye,_n,Bt.data):U.texSubImage3D(Ge,$,Qe,bt,Ft,Te,Be,Ye,_n,wt,Bt),U.pixelStorei(U.UNPACK_ROW_LENGTH,Qt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,St),U.pixelStorei(U.UNPACK_SKIP_PIXELS,hn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Di),U.pixelStorei(U.UNPACK_SKIP_IMAGES,on),$===0&&X.generateMipmaps&&U.generateMipmap(Ge),Ze.unbindTexture()},this.initRenderTarget=function(A){We.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),Ze.unbindTexture()},this.resetState=function(){L=0,I=0,R=null,Ze.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===kc?"display-p3":"srgb",t.unpackColorSpace=Lt.workingColorSpace===lo?"display-p3":"srgb"}};var us=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var $s=class extends Zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ka=new W,Qa=new W,Sh=new Vt,ks=new Xs,Ra=new ss,pl=new W,wh=new W,eo=class extends mn{constructor(e=new bn,t=new $s){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Ka.fromBufferAttribute(t,r-1),Qa.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Ka.distanceTo(Qa);e.setAttribute("lineDistance",new tn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(r),Ra.radius+=s,e.ray.intersectsSphere(Ra)===!1)return;Sh.copy(r).invert(),ks.copy(e.ray).applyMatrix4(Sh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=d,p=g-1;y<p;y+=c){let m=u.getX(y),S=u.getX(y+1),M=Pa(this,e,ks,l,m,S);M&&t.push(M)}if(this.isLineLoop){let y=u.getX(g-1),p=u.getX(d),m=Pa(this,e,ks,l,y,p);m&&t.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let y=d,p=g-1;y<p;y+=c){let m=Pa(this,e,ks,l,y,y+1);m&&t.push(m)}if(this.isLineLoop){let y=Pa(this,e,ks,l,g-1,d);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Pa(i,e,t,n,r,s){let o=i.geometry.attributes.position;if(Ka.fromBufferAttribute(o,r),Qa.fromBufferAttribute(o,s),t.distanceSqToSegment(Ka,Qa,pl,wh)>n)return;pl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(pl);if(!(l<e.near||l>e.far))return{distance:l,point:wh.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var Zs=class extends zn{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var to=class i extends bn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new W,f=new W,d=[],g=[],y=[],p=[];for(let m=0;m<=n;m++){let S=[],M=m/n,T=0;m===0&&o===0?T=.5/t:m===n&&l===Math.PI&&(T=-.5/t);for(let L=0;L<=t;L++){let I=L/t;h.x=-e*Math.cos(r+I*s)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(r+I*s)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),p.push(I+T,1-M),S.push(c++)}u.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){let M=u[m][S+1],T=u[m][S],L=u[m+1][S],I=u[m+1][S+1];(m!==0||o>0)&&d.push(M,T,I),(m!==n-1||l<Math.PI)&&d.push(T,L,I)}this.setIndex(d),this.setAttribute("position",new tn(g,3)),this.setAttribute("normal",new tn(y,3)),this.setAttribute("uv",new tn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var yr=class extends Zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gh,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ia(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function D_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var hs=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xc=class extends hs{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Iu,endingEnd:Iu}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lu:s=e,a=2*t-n;break;case Du:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lu:o=e,l=2*n-t;break;case Du:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(r-t),y=g*g,p=y*g,m=-f*p+2*f*y-f*g,S=(1+f)*p+(-1.5-2*f)*y+(-.5+f)*g+1,M=(-1-d)*p+(1.5+d)*y+.5*g,T=d*p-d*y;for(let L=0;L!==a;++L)s[L]=m*o[u+L]+S*o[c+L]+M*o[l+L]+T*o[h+L];return s}},Mc=class extends hs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},bc=class extends hs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ri=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ia(t,this.TimeBufferType),this.values=Ia(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ia(e.times,Array),values:Ia(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ba:t=this.InterpolantFactoryMethodDiscrete;break;case nc:t=this.InterpolantFactoryMethodLinear;break;case Bo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ba;case this.InterpolantFactoryMethodLinear:return nc;case this.InterpolantFactoryMethodSmooth:return Bo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&D_(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Bo,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let y=t[h+g];if(y!==t[f+g]||y!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=nc;var xr=class extends ri{constructor(e,t,n){super(e,t,n)}};xr.prototype.ValueTypeName="bool";xr.prototype.ValueBufferType=Array;xr.prototype.DefaultInterpolation=Ba;xr.prototype.InterpolantFactoryMethodLinear=void 0;xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Sc=class extends ri{};Sc.prototype.ValueTypeName="color";var wc=class extends ri{};wc.prototype.ValueTypeName="number";var Ec=class extends hs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)$i.slerpFlat(s,0,o,c-a,o,c,l);return s}},no=class extends ri{InterpolantFactoryMethodLinear(e){return new Ec(this.times,this.values,this.getValueSize(),e)}};no.prototype.ValueTypeName="quaternion";no.prototype.InterpolantFactoryMethodSmooth=void 0;var Mr=class extends ri{constructor(e,t,n){super(e,t,n)}};Mr.prototype.ValueTypeName="string";Mr.prototype.ValueBufferType=Array;Mr.prototype.DefaultInterpolation=Ba;Mr.prototype.InterpolantFactoryMethodLinear=void 0;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ac=class extends ri{};Ac.prototype.ValueTypeName="vector";var Tc=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},U_=new Tc,Cc=class{constructor(e){this.manager=e!==void 0?e:U_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Cc.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=class extends mn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},io=class extends js{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ml=new Vt,Eh=new W,Ah=new W,ro=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Eh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eh),Ah.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ah),t.updateMatrixWorld(),ml.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ml),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Th=new Vt,Vs=new W,gl=new W,Rc=class extends ro{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Rt(4,2),this._viewportCount=6,this._viewports=[new Ot(2,1,1,1),new Ot(0,1,1,1),new Ot(3,1,1,1),new Ot(1,1,1,1),new Ot(3,0,1,1),new Ot(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Vs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Vs),gl.copy(n.position),gl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(gl),n.updateMatrixWorld(),r.makeTranslation(-Vs.x,-Vs.y,-Vs.z),Th.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Th)}},so=class extends js{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Rc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Pc=class extends ro{constructor(){super(new ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Pc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Hc="\\[\\]\\.:\\/",N_=new RegExp("["+Hc+"]","g"),Gc="[^"+Hc+"]",F_="[^"+Hc.replace("\\.","")+"]",O_=/((?:WC+[\/:])*)/.source.replace("WC",Gc),B_=/(WCOD+)?/.source.replace("WCOD",F_),z_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gc),k_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gc),V_=new RegExp("^"+O_+B_+z_+k_+"$"),H_=["material","materials","bones","map"],Ic=class{constructor(e,t,n){let r=n||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(N_,"")}static parseTrackName(e){let t=V_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);H_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=Ic;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ty=new Float32Array(1);var Ch=new Vt,ao=class{constructor(e,t,n=0,r=1/0){this.ray=new Xs(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ch.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ch),this}intersectObject(e,t=!0,n=[]){return Lc(e,this,n,t),n.sort(Rh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Lc(e[r],this,n,t);return n.sort(Rh),n}};function Rh(i,e){return i.distance-e.distance}function Lc(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Lc(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var fs=(i,e,t)=>Ur(i,e,Object.entries(t)),br=Math.PI/180,ps=i=>+i.toFixed(3),G_=i=>String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),Sr=(i,e,t)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+i+'mm" height="'+e+'mm" viewBox="0 0 '+i+" "+e+'">'+t+"</svg>";function Wc(){let i=tt("date"),e=Date.parse(tt("fromDay")),t=Date.parse(tt("toDay"));if(tt("period")==="day")return[i];if(tt("period")==="range"){if(!(e<=t))throw Error("Revisa las fechas del intervalo.");return Array.from({length:13},(n,r)=>new Date(e+(t-e)*r/12).toISOString().slice(0,10))}return Array.from({length:12},(n,r)=>i.slice(0,4)+"-"+String(r+1).padStart(2,"0")+"-21")}function W_(i,e,t,n){let[r,s,o]=i.local,a=s*s+o*o;if(a<1e-8||i.alt<=0||s<=0)return null;let l=(n*o+Math.sqrt(Math.max(0,n*n*o*o+a*(e*e-n*n))))/a;return[t-r*l,Math.atan2(n-o*l,s*l)/br]}function X_({m:i,times:e,position:t,mode:n}){let r=Math.max(Et("radius"),Math.ceil(i.radius+3)),s=Et("margin"),o=[],a=n==="calendar"?[720]:e;for(let h of Wc())for(let f of a){let d=t(f,Nt(h));for(let g of[-1,1])for(let y=-6;y<=6;y++){let p=W_(d,r,g*(i.cols*i.axial/2),y/6*i.rows*i.pitch/2);p&&o.push(p)}}if(!o.length)throw Error("No hay proyecci\xF3n frontal en las muestras elegidas.");let l=Math.min(354,Math.ceil(o.reduce((h,f)=>Math.max(h,Math.abs(f[1])*2),15)+2*s/r/br)),c=Array.from({length:41},(h,f)=>{let d=(f/40-.5)*l,g=o.filter(m=>Math.abs(d-m[1])<l/40+8+s/r/br);g.length||(g=[o.reduce((m,S)=>Math.abs(m[1]-d)<Math.abs(S[1]-d)?m:S)]);let y=g.reduce((m,S)=>Math.min(m,S[0]),1/0)-s,p=g.reduce((m,S)=>Math.max(m,S[0]),-1/0)+s;return[ps((y+p)/2),ps(Math.max(i.length*.55,p-y))]}),u=Math.max(...c.map(([h,f])=>2*Math.abs(h)+f));if(u>Et("maxSpan"))throw Error("La envolvente necesita "+Math.ceil(u)+" mm. Ampl\xEDa el l\xEDmite, reduce el radio o acorta el horario.");de("radius").value=r,de("aperture").value=l;for(let h of["rx","ry","rz","tilt"])de(h).value=0;return["orbit","sella","petal","double"].includes(tt("receiver"))||(de("receiver").value="orbit"),de("envelope").value=JSON.stringify({rows:c,width:u}),o.length+" puntos \xB7 "+Wc().length+" fechas \xB7 extensi\xF3n axial de referencia "+u.toFixed(1)+" mm."}function Xc(i,{position:e}){let t=i.width,n=i.height,r=tt("date").slice(0,4),s=tt("date"),o={grid:[],hours:[],tracks:[],analemmas:[],frame:[],signature:[]},a=(g,y,p)=>o.signature.push({x:g,y,t:p}),l=(g,y)=>{y.length>1&&o[g].push(y)};function c(g,y){let p=e(g,Nt(y));if(p.alt<=0)return null;let m=i.trace(new W,new W(...p.world).negate());return m?.face.materialIndex===0?[ps(m.uv.x*t),ps((1-m.uv.y)*n)]:null}function u(g,y){let p=[];for(let m of y)(!m||p.length&&Math.abs(p.at(-1)[1]-m[1])>n*.55)&&(l(g,p),p=[]),m&&p.push(m);l(g,p)}let h=Math.max(1,Et("spacing"));if(tt("grid")==="polar"){for(let g=0;g<360;g+=30)l("grid",[[t/2,n/2],[t/2+Math.min(t,n)*.47*Math.cos(g*br),n/2+Math.min(t,n)*.47*Math.sin(g*br)]]);for(let g=h;g<Math.min(t,n)/2;g+=h)l("grid",Array.from({length:73},(y,p)=>[t/2+g*Math.cos(p*5*br),n/2+g*Math.sin(p*5*br)]))}else if(tt("grid")!=="off"){for(let g=h;g<t;g+=h)l("grid",[[g,0],[g,n]]);for(let g=h;g<n;g+=h)l("grid",[[0,g],[t,g]])}let f=Array.from({length:12},(g,y)=>r+"-"+String(y+1).padStart(2,"0")+"-21"),d=[r+"-12-21",r+"-03-20",r+"-06-21"];if(tt("lines")!=="off"){for(let g of tt("lines")==="monthly"?f:[s,...d])u("tracks",Array.from({length:73},(y,p)=>c(360+p*10,g)));for(let g=360;g<=1080;g+=Math.max(1,Et("hourStep")))u("hours",Array.from({length:13},(y,p)=>c(g,new Date(Date.UTC(+r,5,21+p*15)).toISOString().slice(0,10)))),g%60===0&&tt("lines")==="monthly"&&u("analemmas",[...f,f[0]].map(y=>{let p=Ds(y,g,Et("lon"),tt("zone")).match(/(\d\d):(\d\d)/);if(!p)return null;let m=60*+p[1]+ +p[2]-g;return m-=1440*Math.round(m/1440),c(g-m,y)}))}if(tt("border")!=="off")for(let g of tt("border")==="two"?[.6,1.2]:[.6])l("frame",[[g,g],[t-g,g],[t-g,n-g],[g,n-g],[g,g]]);return tt("importArt")&&(o.external=JSON.parse(tt("importArt")).map(g=>g.map(([y,p])=>[y*t,p*n]))),tt("legendText")&&a(Et("tx"),Et("ty"),tt("legendText")),tt("coords")==="yes"&&a(2,n-2,tt("lat")+"\xB0  "+tt("lon")+"\xB0  "+tt("elev")+" m"),{layers:o,w:t,h:n,stroke:Et("stroke"),font:Et("letterSize"),exclusion:Et("reserve"),color:tt("inkColor")}}function ea(i,e,t){let{w:n,h:r,layers:s,color:o,font:a,stroke:l,exclusion:c}=i;if(!/^#[a-f0-9]{6}$/i.test(o)||![n,r,l,a,c].every(Number.isFinite))throw Error("Datos SVG incorrectos.");let u='<defs><clipPath id="safe"><path clip-rule="evenodd" d="M0 0H'+n+"V"+r+"H0Z M"+(n-c)/2+" 0h"+c+"v"+r+"h-"+c+'Z"/></clipPath></defs>';e&&(e.save(),e.scale(e.canvas.width/n,e.canvas.height/r),e.beginPath(),e.rect(0,0,n,r),e.rect((n-c)/2,0,c,r),e.clip("evenodd"),e.strokeStyle=e.fillStyle=o,e.lineWidth=l,e.font=a+"px Georgia");for(let[h,f]of Object.entries(s))if(!(!/^[a-z]+$/.test(h)||t&&t!==h)){u+='<g id="'+h+'" clip-path="url(#safe)" stroke="'+o+'" stroke-width="'+l+'" fill="none">';for(let d of f){if(d.t!=null){if(![d.x,d.y].every(Number.isFinite))continue;e?.fillText(d.t,d.x,d.y),u+='<text x="'+d.x+'" y="'+d.y+'" font-size="'+a+'" font-family="Georgia" stroke="none" fill="'+o+'">'+G_(d.t)+"</text>";continue}let g="M"+d.map(y=>y.map(ps).join(" ")).join("L");e&&e.stroke(new Path2D(g)),u+='<path d="'+g+'"/>'}u+="</g>"}return e&&e.restore(),Sr(n,r,u)}function ed(){for(let[i,e]of Object.entries({orbit:"\xD3rbita",sella:"Sella",petal:"P\xE9talo",double:"Infinito"}))de("receiver").add(new Option(e,i));de("panel").insertAdjacentHTML("beforeend",'<input type="hidden" id="envelope"><input type="hidden" id="art">'+fs("period","Envolvente",{day:"Fecha actual",range:"Intervalo",year:"A\xF1o \xB7 12 muestras"})+'<div class="pair"><label>Desde<input id="fromDay" type="date"></label><label>Hasta<input id="toDay" type="date"></label></div><div class="pair">'+Gn("margin","Margen \xB7 mm",3,0,25)+Gn("maxSpan","M\xE1ximo axial \xB7 mm",160,20,600)+'</div><button id="adapt">Adaptar a la sombra</button><p id="adaptInfo"></p><canvas id="cover" width="480" height="180" hidden></canvas><small>La adaptaci\xF3n usa un cilindro de referencia. Repite al cambiar matriz, horario o fecha. Cada columna muestra un estado y cada fila una fecha. Verde completo, \xE1mbar parcial, rojo perdido y gris sin emisi\xF3n.</small>'),de("panel").insertAdjacentHTML("afterend","<details><summary>Inscripciones \xB7 receptor</summary>"+fs("lines","Trayectorias",{off:"Sin l\xEDneas",seasons:"Fecha y estaciones",monthly:"Mensuales y analemas civiles"})+fs("hourStep","Intervalo \xB7 min",{60:"60",30:"30",15:"15"})+fs("grid","Cuadr\xEDcula",{off:"Ninguna",uv:"Superficie",polar:"Polar"})+fs("border","Filete",{off:"Ninguno",one:"Simple",two:"Doble"})+'<label>Firma y serie<input id="legendText" maxlength="80" value="SunMagic \xB7 01"></label>'+fs("coords","Coordenadas",{no:"Ocultas",yes:"Visibles"})+'<div class="pair">'+Gn("spacing","Paso \xB7 mm",5,1,50)+Gn("stroke","Trazo \xB7 mm",.12,.02,1)+Gn("letterSize","Texto \xB7 mm",2,.5,8)+Gn("reserve","Franja libre \xB7 mm",0,0,100)+Gn("tx","X \xB7 mm",2,0,600)+Gn("ty","Y \xB7 mm",4,0,600)+'</div><label>Tinta<input id="inkColor" type="color" value="#885627"></label><button id="applyArt">Aplicar en 3D</button> <button id="clearArt">Quitar</button> <button id="svgArt">SVG</button><input id="importArt" type="hidden"><label>Importar l\xEDneas SVG<input type="file" id="importLines" accept=".svg"></label><button id="emptyLines">Retirar l\xEDneas importadas</button><p id="artInfo">Proyecci\xF3n del centro \xF3ptico. El mapa UV solo conserva las cotas sobre desarrollos planos y cil\xEDndricos regulares. Vuelve a aplicar tras cambiar el montaje.</p></details>')}function td(i,e,t,n){de("emptyLines").onclick=()=>{de("importArt").value="",de("applyArt").click()},de("importLines").onchange=async s=>{try{let o=s.target.files[0];if(!o||o.size>15e5)throw Error("Selecciona un SVG de hasta 1,5 MB.");let a=new DOMParser().parseFromString(await o.text(),"image/svg+xml"),l=a.documentElement.getAttribute("viewBox")?.trim().split(/[ ,]+/).map(Number);if(!l||l.length!==4||!l.every(Number.isFinite)||l[2]<=0||l[3]<=0||a.querySelector("[transform],parsererror"))throw Error("Usa viewBox y aplana las transformaciones.");let c=[];for(let u of a.querySelectorAll("path,polyline,polygon,line")){if(u.closest("defs")||u.getAttribute("data-layer")==="CUT")continue;let h=u.localName==="line"?["x1","y1","x2","y2"].map(f=>u.getAttribute(f)).join(" "):u.getAttribute("points")||u.getAttribute("d");if(!h||/[^0-9ML., +\s-]/.test(h))throw Error("Solo l\xEDneas absolutas M/L y polil\xEDneas. Convierte curvas a segmentos.");for(let f of h.split("M").filter(Boolean)){let d=f.trim().split(/[ ,L\s]+/).map(Number);if(d.length<4||d.length%2||!d.every(Number.isFinite))throw Error("Coordenadas de l\xEDnea inv\xE1lidas.");c.push(Array.from({length:d.length/2},(g,y)=>[(d[2*y]-l[0])/l[2],(d[2*y+1]-l[1])/l[3]]))}}if(!c.length)throw Error("No hay trayectorias lineales.");de("importArt").value=JSON.stringify(c),de("applyArt").click()}catch(o){de("artInfo").textContent=o.message}finally{s.target.value=""}},de("adapt").onclick=async()=>{let s=de("adaptInfo");try{let o=X_(i());de("art").value="",e(!1);let{m:a,viewer:l,times:c,position:u,mode:h}=i(),f=l.receiver,d=h==="calendar"?[720]:c,g=Wc(),y=de("cover"),p=y.getContext("2d");y.hidden=!1,p.clearRect(0,0,480,180);let m=0,S=0;for(let[M,T]of g.entries()){if(l.receiver!==f)return;for(let[L,I]of d.entries()){let R=n(f,a,u(I,Nt(T)));p.fillStyle=R.open?R.hits===R.open?"#479f83":R.hits?"#d19a41":"#c55043":"#566465",p.fillRect(480*L/d.length,180*M/g.length,480/d.length-1,180/g.length-1),m+=R.open,S+=R.hits}s.textContent=o+" "+S+"/"+m+" rayos centrales captados.",await new Promise(requestAnimationFrame)}}catch(o){s.textContent=o.message}};function r(){let s=i().viewer.receiver;if(!s){de("artInfo").textContent="Activa primero un receptor.";return}return Xc(s,i())}de("applyArt").onclick=()=>{let s=r();s&&(de("art").value=JSON.stringify(s),e(!1),de("artInfo").textContent="Grabado simulado \xB7 "+s.w.toFixed(1)+" \xD7 "+s.h.toFixed(1)+" mm nominales.")},de("clearArt").onclick=()=>{de("art").value="",e(!1)},de("svgArt").onclick=()=>{let s=r();s&&t("svg",ea(s),"inscripciones")}}function nd(i,e,t,n,r){let s=t.B+n.length+2+t.foot+30,o=t.H+n.radius+55,a=t.foot+15,l=n.radius+25,c=ps,u='<g fill="none" stroke="#1b4341" stroke-width=".2">',h=(k,G,V,se)=>u+='<rect x="'+k+'" y="'+G+'" width="'+V+'" height="'+se+'"/>';h(a+t.B,l-n.radius*.58,n.length,n.radius),h(a-5,l+18,10,r),h(a-t.foot,l+t.H,2*t.foot,7),h(a-6,l-6,12,24),h(a+4,l-3,t.B-5,6),u+='<circle cx="'+a+'" cy="'+l+'" r="2"/><path stroke-dasharray="1 .6" d="M'+a+" 4V"+(l+t.H+12)+"M6 "+l+"H"+(s-6)+'"/></g>';let f=(k,G,V)=>'<text x="'+k+'" y="'+G+'" font-family="sans-serif" font-size="2.8" fill="#192525">'+V+"</text>";u+=f(4,5,"SunMagic   /   Alzado nominal a 0\xB0   /   mm")+f(a+t.B,l-n.radius*.58-3,"L "+c(n.length)+" \xD7 R "+n.radius)+f(a+8,l+18,"Eje \xD84 \xB7 Z")+f(a+8,l+20+r/2,"\xD810 \xD7 "+r)+f(a-t.foot,l+t.H+13,"\xD8"+c(2*t.foot)+" \xD7 7 \xB7 altura del eje "+(t.H+8));let d={"planos/alzado.svg":Sr(s,o,u)};if(!i)return d;d["receptor/completo.svg"]=ea(e);for(let k of Object.keys(e.layers))d["receptor/"+k+".svg"]=ea(e,null,k);let{o:g,width:y,height:p}=i,m=["orbit","petal","double"].includes(g.kind),S=Array.from({length:121},(k,G)=>m?i.section(G/120):[0,y]),M=Math.min(...S.map(([k,G])=>k-G/2)),T=Math.max(...S.map(([k,G])=>k+G/2));function L([k,G]){let[V,se]=m?i.section(Math.max(0,Math.min(1,G/p))):[0,y];return[c(V-M+(k/y-.5)*se),c(G)]}let I=[...S.map((k,G)=>L([0,p*G/120])),...S.map((k,G)=>L([y,p*G/120])).reverse()],R=["sphere","sella","spiral"].includes(g.kind),B=R?"receptor/mapa-uv":"receptor/desarrollo-interior";I.push(I[0]);let K=[[R?"UV":"CUT",I]];for(let[k,G]of Object.entries(e.layers))for(let V of G)if(Array.isArray(V)){let se=[];for(let ee=1;ee<V.length;ee++){let[Ae,pe]=V[ee-1],[Ee,Ve]=V[ee],Xe=Math.min(240,Math.max(1,Math.ceil(Math.hypot(Ee-Ae,Ve-pe))));for(let ie=0;ie<=Xe;ie++){let ce=[Ae+(Ee-Ae)*ie/Xe,pe+(Ve-pe)*ie/Xe];e.exclusion>0&&Math.abs(ce[0]-y/2)<e.exclusion/2?(se.length>1&&K.push([k,se]),se=[]):se.push(L(ce))}}se.length>1&&K.push([k,se])}let x=K.map(([k,G])=>'<polyline data-layer="'+k+'" stroke="'+(k==="CUT"?"#d02824":"#175791")+'" points="'+G.map(V=>V.join(",")).join(" ")+'"/>'),w=k=>Sr(c(T-M),c(p),'<g fill="none" stroke-width="'+e.stroke+'">'+k+"</g>");d[B+".svg"]=w(x.join("")),d[B+"-contorno.svg"]=w(x[0]);let J=["0","SECTION","2","ENTITIES"];for(let[k,G]of K)for(let V=1;V<G.length;V++){let[se,ee]=G[V-1],[Ae,pe]=G[V];(se!==Ae||ee!==pe)&&J.push(0,"LINE",8,k,10,c(se),20,c(p-ee),30,0,11,c(Ae),21,c(p-pe),31,0)}d[B+".dxf"]=J.concat(0,"ENDSEC",0,"EOF","").join(`
`);let H=["v;ancho nominal mm;longitud 3D mm;diferencia mm"];for(let k=0;k<=12;k++){let G=0;for(let se=0;se<80;se++)G+=i.point(se/80,k/12).distanceTo(i.point((se+1)/80,k/12));let V=S[k*10][1];H.push([c(k/12),c(V),c(G),c(G-V)].join(";"))}return d["receptor/deformacion.csv"]=H.join(`
`),d}function wr({vertices:i,faces:e}){let t=new ArrayBuffer(84+50*e.length),n=new DataView(t);n.setUint32(80,e.length,!0);let r=84;for(let s of e){let[o,a,l]=s.map(d=>i[d]),c=a.map((d,g)=>d-o[g]),u=l.map((d,g)=>d-o[g]),h=[c[1]*u[2]-c[2]*u[1],c[2]*u[0]-c[0]*u[2],c[0]*u[1]-c[1]*u[0]],f=Math.hypot(...h);if(!f)throw Error("Tri\xE1ngulo degenerado");for(let d of[...h.map(g=>g/f),...o,...a,...l])n.setFloat32(r,d,!0),r+=4;r+=2}return t}function ms({vertices:i,faces:e}){let t=[];function n(T){let L="#"+(t.length+1);return t.push(L+"="+T+";"),L}let r=i.map(T=>n("CARTESIAN_POINT('',("+T.map(L=>L.toFixed(8)).join(",")+"))")),s=e.map(T=>{let L=n("POLY_LOOP('',("+T.map(V=>r[V]).join(",")+"))"),I=n("FACE_OUTER_BOUND('',"+L+",.T.)"),[R,B,K]=T.map(V=>i[V]),x=B.map((V,se)=>V-R[se]),w=K.map((V,se)=>V-R[se]),J=[x[1]*w[2]-x[2]*w[1],x[2]*w[0]-x[0]*w[2],x[0]*w[1]-x[1]*w[0]],H=V=>n("DIRECTION('',("+V.map(se=>(se/Math.hypot(...V)).toFixed(10)).join(",")+"))"),k=n("AXIS2_PLACEMENT_3D('',"+r[T[0]]+","+H(J)+","+H(x)+")"),G=n("PLANE('',"+k+")");return n("FACE_SURFACE('',("+I+"),"+G+",.T.)")}),o=n("CLOSED_SHELL('',("+s.join(",")+"))"),a=n("FACETED_BREP('SunMagic',"+o+")"),l=n("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),c=n("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),u=n("(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())"),h=n("(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNIT_ASSIGNED_CONTEXT(("+[l,c,u].join(",")+"))REPRESENTATION_CONTEXT('','3D'))"),f=n("FACETED_BREP_SHAPE_REPRESENTATION('',("+a+"),"+h+")"),d=n("APPLICATION_CONTEXT('automotive design')");n("APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,"+d+")");let g=n("PRODUCT_CONTEXT('',"+d+",'mechanical')"),y=n("PRODUCT('Mask','Mask','',("+g+"))"),p=n("PRODUCT_DEFINITION_FORMATION('','',"+y+")"),m=n("PRODUCT_DEFINITION_CONTEXT('part definition',"+d+",'design')"),S=n("PRODUCT_DEFINITION('','',"+p+","+m+")"),M=n("PRODUCT_DEFINITION_SHAPE('','',"+S+")");return n("SHAPE_DEFINITION_REPRESENTATION("+M+","+f+")"),`ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('Mask'),'2;1');
FILE_NAME('mask.step','`+new Date().toISOString()+`',('SunMagic'),('SunMagic'),'SunMagic','SunMagic','');
FILE_SCHEMA(('AUTOMOTIVE_DESIGN'));
ENDSEC;
DATA;
`+t.join(`
`)+`
ENDSEC;
END-ISO-10303-21;`}function id(i){let e=new TextEncoder,t=[],n=[],r=(...a)=>{let l=new Uint8Array(a.reduce((h,f)=>h+(Array.isArray(f)?4:2),0)),c=new DataView(l.buffer),u=0;for(let h of a)Array.isArray(h)?(c.setUint32(u,h[0],!0),u+=4):(c.setUint16(u,h,!0),u+=2);return l},s=0,o=0;for(let[a,l]of Object.entries(i)){let c=e.encode(a),u=typeof l=="string"?e.encode(l):new Uint8Array(l),h=-1;for(let y of u){h^=y;for(let p=0;p<8;p++)h=h>>>1^(h&1?3988292384:0)}let f=[20,2048,0,0,33,[~h],[u.length],[u.length],c.length,0],d=r([67324752],...f),g=r([33639248],20,...f,0,0,0,[0],[s]);t.push(d,c,u),n.push(g,c),s+=d.length+c.length+u.length,o+=g.length+c.length}return new Blob([...t,...n,r([101010256],0,0,n.length/2,n.length/2,[o],[s],0)],{type:"application/zip"})}var Ht=i=>+i.toFixed(3),rd=Math.PI/180;function gs(i){return Array.from({length:i.length/3},(e,t)=>[i[t*3],i[t*3+1],i[t*3+2]])}function qc(i,e,t,n,r,s=0,o=!0,a=0){let l=i.Manifold,c=[],u=K=>(c.push(K),K),h=(K,x,w,J)=>u(K.translate([x,w,J])),f=(K,x,w,J,H,k)=>h(u(l.cube([J,H,k],!0)),K,x,w),d=(K,x,w=0,J=0,H=0,k=2,G=72)=>{let V=u(l.cylinder(x,K,K,G,!0));return k!==2&&(V=u(V.rotate(k===0?[0,90,0]:[-90,0,0]))),h(V,w,J,H)},g=(...K)=>u(l.difference(K)),y=(...K)=>u(l.union(K)),p=e.radius,m=e.length,S=16+p*.7,M=n+18,T=Math.max(32,p*1.75),L=Math.min(2,p*.15),I=[],R=[];function B(K,x,w,J,H,k=!1){if(w.status()!=="NoError"||w.volume()<=0)throw Error("S\xF3lido inv\xE1lido \xB7 "+K);let G=k?u(w.rotate([0,0,r])):w,V=G.getMesh(),se={vertices:gs(V.vertProperties),faces:gs(V.triVerts)};return I.push({name:K,material:x,mesh:se,note:J,dir:H,volume:Ht(G.volume())}),w}try{let x=function(Ve,Xe){let ie=Ve+Xe*(L-2)/2,ce=g(d(p+t+1,L+2,ie,K,0,0),f(ie,K-p-2,0,L+4,2*p+2,2*p+8)),ge=d(p+t,L+1,Ve+Xe*(L+1)/2,K,0,0);return g(ce,ge,f(Ve+Xe*(L+1)/2,K-p,0,L+1,2*p,2*p+6))},K=-p*.42,w=g(y(d(5.8,11.8),f((S-1)/2,0,0,S-1,6,9),x(S,1)),d(3.025,14)),J=x(S+m,-1);B("01-terminal-eje","Lat\xF3n",w,"Cajera R"+Ht(p+t)+" \xB7 fondo 2 \xB7 alojamiento \xD86,05",[-1,0,0],!0),B("02-corona","Lat\xF3n",J,"Cajera R"+Ht(p+t)+" \xB7 fondo 2 \xB7 labio "+Ht(L),[2,0,0],!0);let H=g(y(f(-9,-15.9,0,9,4.2,12),f(-13,-7,0,5,17,12),d(4,40,-31,0,0,0),...[-1,1].map(Ve=>y(f(0,-7,Ve*7.8,12,14,3.6),d(6,3.6,0,0,Ve*7.8))),f(0,-15.9,0,12,4.2,19.2)),d(2.15,24),d(1.05,12,-34,0,0,2),d(1.05,12,-34,0,0,1));B("03-horquilla","Aluminio",H,"Interior 12 \xB7 \xD84,3 \xB7 mu\xF1\xF3n polar \xD88 \xB7 dos taladros \xD82,10 a 90\xB0 a 17 mm del extremo",[0,-1,0]);let k=g(d(3,11.7),d(2.05,14));B("04-casquillo","Bronce",k,"\xD86 \xD7 11,7 \xB7 interior \xD84,10 \xB7 retenci\xF3n con adhesivo",[0,0,1]);let G=g(d(5,n,0,-18-n/2,0,1),d(1.65,14,0,-24,0,1),d(1.65,14,0,-M+6,0,1));B("05-columna","Aluminio",G,"\xD810 \xD7 "+n+" \xB7 taladros piloto \xD83,3 \xB7 roscar M4 \xD7 0,7 en ambos extremos, \xFAtil 10",[0,-2,0]);let V=g(d(T,7,0,-M-3.5,0,1),d(2.2,10,0,-M-3,0,1),d(4,5,0,-M-5.3,0,1));B("06-base","Lat\xF3n",V,"\xD8"+Ht(2*T)+" \xD7 7 \xB7 cajeado inferior \xD88 profundidad 4,2",[0,-3,0]),B("07-apoyo","Elast\xF3mero",g(d(T-1,1,0,-M-7.5,0,1),d(5,3,0,-M-7.5,0,1)),"Adhesivo \xB7 espesor 1 mm",[0,-4,0]);let se=g(d(13,.8,0,0,-10),d(2.25,2,0,0,-10));B("08-limbo","Lat\xF3n",se,"\xD826 \xD7 0,8 \xB7 \xD84,5 \xB7 fijar a cara exterior izquierda",[0,0,-2]),B("09-eje","Acero",y(d(2,25,0,0,2.1),d(3.5,4,0,0,-12.4)),"Referencia comercial M4 \xD7 25 \xB7 rosca y hex\xE1gono omitidos",[0,0,-3]),B("10-tuerca","Acero",g(d(4.04,3.2,0,0,11.2,2,6),d(2,5,0,0,11.2)),"Referencia M4 \xB7 entre caras 7 \xB7 rosca omitida",[0,0,3]);let ee=(Ve,Xe,ie)=>y(d(3.5,ie,0,Ve+Xe*ie/2,0,1),d(1.63,12.1,0,Ve-Xe*5.95,0,1));B("11-fijacion-superior","Acero",d(1.63,16,0,-18,0,1),"Esp\xE1rrago M4 \xD7 16 \xB7 8 mm por cara \xB7 fijador de rosca",[0,1,0]),B("12-fijacion-inferior","Acero",ee(-M-2.8,-1,4),"M4 \xD7 12 \xB7 \xD87 m\xE1x. \xB7 penetraci\xF3n nominal 9,2",[0,-5,0]);let Ae=u(d(4.075,65,0,0,0,0).rotate([0,0,s])),pe=(Ve,Xe)=>u(u(d(Ve,Xe).rotate([a,0,0])).rotate([0,0,s])),Ee=g(y(u(d(9,18,0,0,0,0).rotate([0,0,s])),d(5,15,0,-10.5,0,1)),Ae,pe(1.1,28),d(1.65,10,0,-14,0,1));B("14-cojinete-polar","Bronce",Ee,"Alesar \xD88,15 \xB7 latitud "+s+"\xB0 \xB7 roscar base M4 profundidad 8 \xB7 verificar pared residual",[0,-1,0]),B("15-pasador","Acero",pe(1,24),"Pasador extra\xEDble \xD82 \xD7 24 \xB7 retirar antes de girar. Calar cojinete a "+Ht(a)+"\xB0 \xB7 \xD82,20",[0,0,4]);for(let Ve of o?[...new Set([...Array.from({length:61},(Xe,ie)=>ie-30),r])]:[]){let Xe=u(w.rotate([0,0,Ve])),ie=u(l.intersection([Xe,H])).volume();R.push([Ve,Ht(ie)])}return{parts:I,tests:R,B:S,H:M,y:K,angle:r,foot:T,gap:t}}finally{c.reverse().forEach(K=>K.delete())}}function ad(i,e,t,n,r){let s=n.forward([-34,0,0]),o=s.map(l=>-l),a=(l,c)=>l.map((u,h)=>u+c[h]);i.center=a(t.forward([i.B+e.length/2,i.y,0]),o);for(let l of i.parts){let c=parseInt(l.name),u=c<=2?t.forward:[3,4,8,9,10].includes(c)?n.forward:null;u&&(l.mesh.vertices=l.mesh.vertices.map(h=>a(u(h),o)),l.dir=u(l.dir))}return i.lat=r,i}function Yc(i,e){return new i.Manifold(new i.Mesh({numProp:3,vertProperties:new Float32Array(e.vertices.flat()),triVerts:new Uint32Array(e.faces.flat())}))}function od(i,e,t){let n=i.Manifold,r=[],s=a=>(r.push(a),a),o=-e.H-8;try{let a=s(Yc(i,t.mesh)),l=s(a.translate(e.center));if(l.volume()<=0)throw Error("Orientaci\xF3n del receptor no v\xE1lida");let c=[.22,.78,.5,.38,.62].flatMap(f=>Array.from({length:15},(d,g)=>t.point(f,.15+.05*g,t.o.thick).toArray().map((y,p)=>y+e.center[p]))).sort((f,d)=>f[1]-d[1]),u=[],h=0;for(let[f,d,g]of c){if(d-o<12||Math.hypot(f,g)<e.foot+8||u.some(R=>Math.hypot(R[0]-f,R[1]-g)<18))continue;if(++h>24)break;let y=(R,B,K)=>s(s(n.cylinder(B,R,R,32)).rotate([-90,0,0])).translate([f,K,g]),p=s(y(2.5,d-o+10,o)),m=s(y(7,3,o)),S=s(y(1.25,10,o-1)),L=s(n.difference([s(n.union([p,m])),S,l])).decompose().map(s).find(R=>R.boundingBox().min[1]<o+.01);if(!L||L.boundingBox().max[1]>d+9.99)continue;let I=L.getMesh();if(e.parts.push({name:16+u.length+"-apoyo-receptor",material:"Aluminio",dir:[0,-2,0],volume:L.volume(),mesh:{vertices:gs(I.vertProperties),faces:gs(I.triVerts)},note:"Pie \xD814 \xD7 3 \xB7 fuste \xD85 \xB7 roscar M3 \xD7 0,5 \xFAtil 6 desde la base. Asiento conformado para uni\xF3n adhesiva. Taladro en tablero \xD83,4 en X "+Ht(f)+" Z "+Ht(g)+" mm. Tornillo M3 de longitud espesor del tablero + 5 mm."}),u.push([f,g]),u.length===2)break}e.mounts=u}finally{r.reverse().forEach(a=>a.delete())}}function q_(i,e){let t=[],n=["A;B;Volumen com\xFAn mm3"];try{for(let r of e){let s=Yc(i,r.mesh);t.push(s);let{min:o,max:a}=s.boundingBox();for(let l=0;l<t.length-1;l++){let c=t[l],u=c.boundingBox();if(o.some((f,d)=>f>=u.max[d]-1e-5||a[d]<=u.min[d]+1e-5))continue;let h=i.Manifold.intersection([s,c]);try{if(h.status()!=="NoError")throw Error("Intersecci\xF3n indeterminada");let f=h.volume();f>1e-4&&n.push([e[l].name,r.name,f.toFixed(5)].join(";"))}finally{h.delete()}}}return n}finally{t.forEach(r=>r.delete())}}function sd(i,e,t,n){let r=(l,c)=>[Ht(13+c*Math.sin(l*rd)),Ht(13-c*Math.cos(l*rd))],s='<circle cx="13" cy="13" r="12.95"/><circle cx="13" cy="13" r="2.25"/>',o="";function a(l,c,u){let[h,f]=r(l,12-c),[d,g]=r(l,12);if(s+='<path d="M'+h+" "+f+"L"+d+" "+g+'"/>',u!=null){let[y,p]=r(l,9.3);o+='<text x="'+y+'" y="'+p+'" text-anchor="middle" dominant-baseline="middle">'+u+"</text>"}}if(i==="calendar")for(let l=1;l<=12;l++){let c=Nt(tt("date").slice(0,4)+"-"+String(l).padStart(2,"0")+"-21"),u=t==="digital"?Fi(c,Math.min(330,n)):c,h=r(u,12),f=l<7?1.8:24.2,d=5+(l-1)%6*3;s+='<path d="M'+h.join(" ")+"L"+f+" "+d+'"/>',o+='<text x="'+(f-1)+'" y="'+d+'">'+l+"</text>"}else if(i==="vernier")for(let l=0;l<=10;l++)a(l*.9,l%5?1:2,l%5?null:l);else for(let l=-90;l<=90;l+=e)a(l,l%10===0?2:l%5===0?1.4:.75,l%10?null:l);return Sr(26,26,'<g fill="none" stroke="#181818" stroke-width=".055">'+s+'</g><g font-family="sans-serif" font-size=".83">'+o+"</g>")}function ld(){de("panel").insertAdjacentHTML("afterend",'<details id="machine"><summary>Mec\xE1nica y fabricaci\xF3n</summary><label>Colecci\xF3n<select id="collection"><option>Helios</option><option>Selene</option><option>Kepler</option><option>Gaia</option><option>Eclipse</option></select></label><div class="pair"><label>Juego radial \xB7 mm<input id="clearance" type="number" step=".01" min=".02" max=".5" value=".12" required></label><label>Columna \xB7 mm<input type="number" id="post" min="30" max="200" value="52" required></label></div><label>Graduaci\xF3n \xB7 \xB0<select id="tick"><option>1</option><option>5</option><option>10</option></select></label><button id="inspect">Calcular despiece</button><p id="measures">Activa Despiece en la vista 3D. Calcula las interferencias antes de exportar.</p><div id="parts"></div><button id="package">Expediente ZIP</button><button id="scale">Escala SVG</button></details>'),de("files").querySelector("form").insertAdjacentHTML("afterend",'<button id="exportKit">Expediente por piezas \xB7 ZIP</button>')}function cd(i,e){let t;function n(){let{m:s,mesh:o,lib:a,valid:l,viewer:c}=i();if(!l)throw Error("Corrige el dise\xF1o \xF3ptico antes de fabricar.");let u={...c.kit,parts:[...c.kit.parts]};u.tests=qc(a,s,u.gap,u.H-18,-Et("trim"),Et("lat")).tests;let h={vertices:gs(o.points).map(([L,I,R])=>i().sun.forward([L,I,R]).map((B,K)=>B+u.center[K])),faces:gs(o.indices)};u.parts.unshift({name:"00-matriz",mesh:h,volume:o.volume,material:"Resina opaca",note:"Impresi\xF3n \xB7 retirar residuos de los canales",dir:[1,0,0]}),t=[...u.parts],c.receiver&&t.push({name:"13-receptor",mesh:{vertices:c.receiver.mesh.vertices.map(L=>L.map((I,R)=>I+u.center[R])),faces:c.receiver.mesh.faces},material:tt("surface"),note:"Alinear en el marco com\xFAn del conjunto",dir:[0,0,0]}),u.clashes=q_(a,t);let f=u.tests.some(L=>L[1]>1e-4),d=s.axial-s.slot,g=h.vertices.reduce((L,I)=>Math.min(L,I[1]),1/0)+u.H+8;de("measures").textContent="Barrido terminal / horquilla \xB7 "+(f?"INTERFERENCIA":"sin solape en "+u.tests.length+" \xE1ngulos")+" \xB7 juego axial 0,20 mm \xB7 pared axial "+Ht(d)+" mm"+(d<.35?" \xB7 verificar resoluci\xF3n":"")+" \xB7 altura m\xEDnima de matriz "+Ht(g)+" mm"+(g<0?" \xB7 COLISI\xD3N CON MESA":"")+" \xB7 casquillo \xD86 / alojamiento \xD86,05. Verificar rigidez, equilibrio, apriete y soporte del receptor en prototipo.";let y={Cer\u00E1mica:2.35,Madera:.65,Lat\u00F3n:8.5,Bronce:8.8,Aluminio:2.7,Acero:7.85,Elast\u00F3mero:1.1,"Resina opaca":1.2},p=0,m=0,S=0;u.mass=["Pieza;Densidad supuesta g/cm3;Masa g;X mm;Z mm"];for(let L of t){let{vertices:I,faces:R}=L.mesh,B=0,K=0,x=0;for(let[G,V,se]of R){let[ee,Ae,pe]=I[G],[Ee,Ve,Xe]=I[V],[ie,ce,ge]=I[se],Me=ee*(Ve*ge-Xe*ce)-Ae*(Ee*ge-Xe*ie)+pe*(Ee*ce-Ve*ie);B+=Me,K+=Me*(ee+Ee+ie),x+=Me*(pe+Xe+ge)}if(Math.abs(B)<1e-8)throw Error("Volumen nulo \xB7 "+L.name);let w=y[L.material]||1,J=w*Math.abs(B)/6e3,H=K/(4*B),k=x/(4*B);u.mass.push([L.name,w,Ht(J),Ht(H),Ht(k)].join(";")),p+=J,m+=J*H,S+=J*k}let M=u.foot-1-Math.hypot(m,S)/p;u.balance="Masa estimada "+Ht(p)+" g \xB7 margen est\xE1tico "+Ht(M)+" mm sobre el apoyo. "+(M<=0?"RIESGO DE VUELCO. ":"")+"Estimaci\xF3n sin contar anclajes externos, empujes ni viento.",de("measures").textContent+=" "+u.balance+(c.receiver?" \xB7 Apoyos conformados "+(u.mounts?.length||0)+"/2. "+(u.mountError||""):"")+" \xB7 Solapes en el montaje actual: "+(u.clashes.slice(1).join(" / ")||"ninguno");let T=de("parts");T.replaceChildren();for(let L of t){let I=document.createElement("button");I.textContent=L.name+" \xB7 STL",I.onclick=()=>e("stl",wr(L.mesh),L.name);let R=document.createElement("p");R.textContent=L.note,T.append(I,R)}return u}function r(s){try{s()}catch(o){de("measures").textContent=o.message,console.error(o)}}return de("inspect").onclick=()=>r(n),de("collection").onchange=()=>{let[s,o,a,l]=[["#354442","Lat\xF3n","Satinado","#603813"],["#a6b0ae","Cer\xE1mica","Mate","#b58736"],["#a6b0ae","Aluminio","Satinado","#182528"],["#722f24","Madera","Mate","#542d18"],["#354442","Aluminio","Mate","#1b2527"]][de("collection").selectedIndex];de("finish").value=s,de("surface").value=o,de("sheen").value=a,de("inkColor").value=l},de("scale").onclick=()=>e("svg",sd("angular",Et("tick")),"limbo"),de("exportKit").onclick=()=>{de("files").close(),de("machine").open=!0,de("machine").scrollIntoView(),de("package").click()},de("package").onclick=()=>r(()=>{let s=n(),o=i(),a=o.viewer.receiver,l={},c=["Pieza;Cantidad;Material propuesto;Control"],u=[];for(let[h,f]of t.entries()){let d=(h===0?"aditiva/":h===7?"corte/":h>=9&&h<=12?"comerciales/":f.name.startsWith("13-")?"receptor/":f.name.startsWith("15-")?"comerciales/":"cnc/")+f.name;l[d+".stl"]=wr(f.mesh),f.mesh.faces.length<=35e3&&(l[d+".step"]=ms(f.mesh)),c.push([f.name,1,f.material,f.note].join(";")),u.push('color("'+(h===0?"DimGray":h%2?"Goldenrod":"Silver")+'") import("'+d+'.stl");')}if(a){let h=(s.mounts||[]).map(([f,d])=>'<circle cx="'+Ht(f+300)+'" cy="'+Ht(d+300)+'" r="1.7"/>').join("");l["planos/anclajes.svg"]=Sr(600,600,'<g stroke="#112f36" stroke-width=".15" fill="none"><circle cx="300" cy="300" r="'+s.foot+'"/><path d="M296 300h8M300 296v8"/>'+h+"</g>"),l["receptor/anclaje.txt"]="Origen en eje de la columna. X y Z en mm. Verificar los dos apoyos, disponibilidad de herramienta y retenci\xF3n antes de fabricar. Apoyos generados "+(s.mounts?.length||0)+"/2. "+(s.mountError||"")}l["solapes.csv"]=s.clashes.join(`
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
`);for(let h of["angular","calendar","vernier"])l["escalas/"+h+".svg"]=sd(h,Et("tick"),o.mode,(Et("count")-1)*o.step/2);Object.assign(l,nd(a,a?Xc(a,o):null,s,o.m,s.H-18)),l["planos/alzado.svg"]=Y_(o.lib,t),e("zip",id(l),"fabricacion")}),()=>{de("parts").replaceChildren(),de("measures").textContent="Actualiza el despiece para comprobar las piezas. Usa Despiece en el visor."}}function Y_(i,e){let t=1/0,n=-1/0,r=1/0,s=-1/0,o=[];for(let c of e){let u=Yc(i,c.mesh);try{let h=u.project();try{let f="";for(let d of h.toPolygons()){for(let[g,[y,p]]of d.entries())t=Math.min(t,y),n=Math.max(n,y),r=Math.min(r,p),s=Math.max(s,p),f+=(g?"L":"M")+Ht(y)+" "+Ht(-p);f+="Z"}o.push('<path id="p-'+c.name+'" d="'+f+'"/>')}finally{h.delete()}}finally{u.delete()}}let a=Ht(n-t),l=Ht(s-r);return Sr(Math.max(110,a+16),l+26,'<g transform="translate('+Ht(8-t)+" "+Ht(8+s)+')" fill="none" stroke="#154745" stroke-width=".15">'+o.join("")+'</g><text x="5" y="'+(l+17)+'" font-size="3">Alzado XY \xB7 '+a+" \xD7 "+l+" mm \xB7 1:1</text>")}var $c=Math.PI/180,Pn=(...i)=>new W(...i),ud={Eclipse:["coax",32,135,0,0,0,0,"Cer\xE1mica"],\u00C1gora:["cylinder",44,155,0,0,-12,0,"Cer\xE1mica"],Nautilus:["spiral",32,175,0,0,0,0,"Lat\xF3n"]};function hd(i){return{profile:JSON.parse(i("envelope")||"null"),art:i("art"),kind:i("receiver"),r:+i("radius"),arc:+i("aperture"),thick:+i("wall"),tilt:+i("tilt"),x:+i("rx"),y:+i("ry"),z:+i("rz"),material:i("surface"),finish:i("sheen"),engrave:i("marking")}}function uo(i,e,t){let{kind:n,r,arc:s,thick:o}=i;if(n==="off")return null;let a=n==="flat",l=n==="sphere",c=n==="spiral",u=["orbit","sella","petal","double"].includes(n),h=u?i.profile:null,f=s*$c,d=h?.width||e.length+6,g=Math.min(2.6,d/r),[y,p,m]=n==="cylinder"||a?[Pn(0,1,0),Pn(-1,0,0),Pn(0,0,1)]:[Pn(...t.forward([1,0,0])),Pn(...t.forward([0,1,0])),Pn(...t.forward([0,0,1]))];p.applyAxisAngle(y,i.tilt*$c),m.applyAxisAngle(y,i.tilt*$c);let S=Pn(i.x,i.y,i.z),M=s===360&&!a&&!c,T=l?32:n==="sella"?12:1,L=a?1:Math.max(8,Math.ceil(s/3)),I=l?r*g:d,R=a?d:r*f*(c?1.2:1);function B(ce){let ge=h?.rows.length-1,Me=Math.floor(ce*ge),qe=ce*ge-Me,[He,Oe]=h?h.rows[Me].map((ze,U)=>ze*(1-qe)+h.rows[Math.min(Me+1,ge)][U]*qe):[0,d],st=n==="double"?1+.15*Math.sin(2*Math.PI*ce)**2:n==="petal"?1+.12*Math.sin(Math.PI*ce):1;return[He,Oe*st]}function K(ce,ge,Me=0){let qe=(ge-.5)*f,He=(ce-.5)*g,Oe=r*(c?1+.4*ge:n==="sella"?1+.12*((2*ce-1)**2-Math.sin(Math.PI*ge)**2):1)+Me,st=Oe*(l?Math.cos(He):1),[ze,U]=B(ge);return S.clone().addScaledVector(y,l?Oe*Math.sin(He):ze+(ce-.5)*U).addScaledVector(p,a?-Oe:-st*Math.cos(qe)).addScaledVector(m,a?(ge-.5)*d:st*Math.sin(qe))}let x=[],w=[],J=[],H=[],k=[];for(let ce=0;ce<2;ce++)for(let ge=0;ge<=L;ge++)for(let Me=0;Me<=T;Me++)x.push(K(Me/T,ge/L,ce*o).toArray()),J.push(Me/T,1-ge/L);let G=(T+1)*(L+1);function V(ce,ge,Me,qe,He){ce.push([ge,Me,qe],[ge,qe,He])}for(let ce=0;ce<L;ce++)for(let ge=0;ge<T;ge++){let Me=ce*(T+1)+ge,qe=Me+1,He=qe+T+1,Oe=He-1;V(H,Me,Oe,He,qe),V(k,Me+G,qe+G,He+G,Oe+G),ge===0&&V(k,Me,Me+G,Oe+G,Oe),ge===T-1&&V(k,qe,He,He+G,qe+G),!M&&ce===0&&V(k,Me,qe,qe+G,Me+G),!M&&ce===L-1&&V(k,Oe,Oe+G,He+G,He)}let se=new Map,ee=[],Ae=x.map((ce,ge)=>{let Me=M&&ge%G>=G-(T+1)?ge-L*(T+1):ge;return se.has(Me)||(se.set(Me,ee.length),ee.push(x[Me])),se.get(Me)});for(let ce of[...H,...k])w.push(ce.map(ge=>Ae[ge]));let pe=new bn;pe.setAttribute("position",new tn(x.flat(),3)),pe.setAttribute("uv",new tn(J,2)),pe.setIndex([...H,...k].flat()),pe.addGroup(0,H.length*3,0),pe.addGroup(H.length*3,k.length*3,1),pe.computeVertexNormals();let Ee=new qn({side:xn}),Ve=new Dt(pe,[Ee,Ee]),Xe=Math.min(...x.map(ce=>ce[1]));function ie(ce,ge){return new ao(ce,ge,.001).intersectObject(Ve,!1)[0]}return{point:K,section:B,width:I,height:R,minY:Xe,g:pe,trace:ie,inner:H,vertices:x,mesh:{vertices:ee,faces:w},o:i,dispose(){pe.dispose(),Ee.dispose()}}}function $_(i,e,t,n,r){let s=Pn(...e).normalize(),o=Pn(0,1,0).cross(s);o.lengthSq()<1e-8&&o.set(1,0,0),o.normalize().multiplyScalar(r/n);let a=s.clone().cross(o),l=r/2-t.dot(o),c=r/2-t.dot(a),u=new Float32Array(r*r).fill(-1/0);for(let{points:h,indices:f}of i){let d=new Float32Array(h.length),g=Pn();for(let y=0;y<h.length;y+=3)g.fromArray(h,y),d[y]=g.dot(o)+l,d[y+1]=g.dot(a)+c,d[y+2]=g.dot(s);for(let y=0;y<f.length;y+=3){let p=3*f[y],m=3*f[y+1],S=3*f[y+2];d[p+1]>d[m+1]&&([p,m]=[m,p]),d[m+1]>d[S+1]&&([m,S]=[S,m]),d[p+1]>d[m+1]&&([p,m]=[m,p]);let M=d[p+1],T=d[m+1],L=d[S+1];for(let I=Math.max(0,Math.ceil(M-.5));I<Math.min(r,L-.5);I++){let R=I+.5,B=R<T?p:m,K=R<T?m:S,x=(R-M)/(L-M),w=(R-d[B+1])/(d[K+1]-d[B+1]),J=d[p]+(d[S]-d[p])*x,H=d[B]+(d[K]-d[B])*w,k=d[p+2]+(d[S+2]-d[p+2])*x,G=d[B+2]+(d[K+2]-d[B+2])*w;J>H&&([J,H]=[H,J],[k,G]=[G,k]);let V=(G-k)/(H-J);for(let se=Math.max(0,Math.ceil(J-.5));se<Math.min(r,H-.5);se++){let ee=I*r+se;u[ee]=Math.max(u[ee],k+(se+.5-J)*V)}}}}return(h,f)=>{let d=Math.floor(h.dot(o)+l),g=Math.floor(h.dot(a)+c);return d>=0&&d<r&&g>=0&&g<r&&u[g*r+d]>h.dot(s)+f}}function dd(i,e,t,n,r,s){let o=r.width,a=r.height,l=r.getContext("2d"),c=l.createImageData(o,a),u=c.data,h=2.1*Math.max(...i.vertices.map(m=>Pn(...m).length())),f=1024,d=Rs(t.world,s?1:7),g=new Uint8Array(o*a),y=Pn();if(!i.coords){let m=i.coords=new Float32Array(o*a*3);for(let S=0;S<a;S++)for(let M=0;M<o;M++)i.point((M+.5)/o,(S+.5)/a).toArray(m,3*(S*o+M))}if(t.alt>0)for(let m of d){if(m[1]<=0)continue;let S=$_(e,m,n,h,f);for(let M=0;M<g.length;M++)S(y.fromArray(i.coords,3*M).add(n),h/f*1.6)||g[M]++}let p={Cer\u00E1mica:[247,229,193],Lat\u00F3n:[226,167,73],Madera:[198,134,91],Aluminio:[207,225,230]}[i.o.material];for(let m=0;m<g.length;m++){let S=.17+.83*g[m]/d.length;for(let M=0;M<3;M++)u[4*m+M]=p[M]*S;u[4*m+3]=255}if(l.putImageData(c,0,0),i.o.art&&ea(JSON.parse(i.o.art),l),i.o.engrave!=="Ninguno"){l.fillStyle="#765235";for(let m=0;m<=20;m++)l.fillRect(0,m*(a-2)/20,m%5?7:15,2);i.o.engrave==="Escala y nombre"&&(l.font="bold 14px Georgia",l.fillText("SunMagic",20,18))}}function vs(i,e,t,n=!1){let r=0,s=0,o=0,a=0,l=Pn(...t.world).normalize(),c=l.clone().negate();if(t.alt>0)for(let u of e.cells){if(!ar(e,u,t.local).open)continue;r++;let h=Pn(...t.forward([u.x,0,u.z])),f=i.trace(h,c);if(!(!f||f.face.materialIndex!==0)){if(i.trace(h,l)){o++;continue}s++,a+=1-Math.abs(f.face.normal.dot(l))}}return{open:r,hits:s,blocked:o,stretch:s?a/s:1}}(()=>{let i={digital:"Digital",video:"Video",poem:"Poem",picture:"Picture",calendar:"Calendar",ring:"Ring"},e={magic:'<circle cx="12" cy="12" r="10" stroke-dasharray="1 2.14" stroke-width="3"/><circle cx="12" cy="12" r="7"/><path d="M5 15 18 7 11 19Z" fill="currentColor"/>',digital:'<g transform="rotate(22 12 12)"><path d="M6 5q6-6 12 0v13q-6 6-12 0Z M6 5q6 5 12 0 M9 10v7m3-7v8m3-8v7" stroke-dasharray="65 0"/><path d="M8 12h8m-8 3h8" stroke="#151e21"/></g>',video:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 8h18M3 16h18M7 5v3m5-3v3m5-3v3M7 16v3m5-3v3m5-3v3M10 10l4 2-4 2z"/>',poem:'<path d="M3 21 16 8M6 18Q5 5 21 3q0 6-3 9l-5 1 3 1q-3 4-10 4ZM12 21h9"/>',picture:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 17 6-6 5 5 3-3 5 5"/><circle cx="16" cy="9" r="2"/>',calendar:'<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="11" ry="7" transform="rotate(-36 12 12)"/><circle cx="18" cy="4" r="2" fill="currentColor"/>',ring:'<g transform="rotate(28 12 12)"><ellipse cx="12" cy="13" rx="7" ry="9"/><ellipse cx="13" cy="13" rx="5" ry="8"/><path d="M10 4V2h4v2M2 7l15 10"/><circle cx="17" cy="17" r="1" fill="currentColor"/></g>',lab:'<path d="M3 19 12 3l9 16ZM1 11h10l10 4m-10-4 11-2m-11 2 11 1"/>'},t=r=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+e[r]+"</svg>";function n(r,s=!1,o=!1){let a=m=>document.querySelector(m),l=s?"lab":r,c=document.createElement("style");c.textContent=`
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
`,document.head.append(c);let u=document.createElement("button"),h=matchMedia("(prefers-color-scheme: light)");u.id="tone",a("#help").before(u);let f="auto";try{f=localStorage.getItem("solar.theme")||f}catch{}function d(){document.documentElement.dataset.theme=f==="auto"?h.matches?"light":"dark":f;let m=M=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;pointer-events:none" aria-hidden="true">'+M+"</svg>";u.innerHTML=m({auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',dark:'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>'}[f]);let S=a("button#reset[aria-label*=Restablecer]");S&&(S.innerHTML=m('<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>')),u.title="Tema \xB7 "+{auto:"Autom\xE1tico",light:"Claro",dark:"Oscuro"}[f]+" \xB7 Cambiar",u.setAttribute("aria-label",u.title)}u.onclick=()=>{f={auto:"light",light:"dark",dark:"auto"}[f];try{localStorage.setItem("solar.theme",f)}catch{}d()},h.addListener(d),d(),document.addEventListener("DOMContentLoaded",d),addEventListener("storage",m=>{m.key==="solar.theme"&&(f=m.newValue||"auto",d())}),a("header").id="bar",a("#brand").href="/sunmagic/",a("#brand").innerHTML=t("magic")+"<span>SunMagic</span>",a("#help").textContent=o?"Taller":"Manual";let g=a("nav");g.id="tools",g.setAttribute("aria-label","Instrumentos");for(let[m,S]of Object.entries(i)){let M=m==="ring",T=document.createElement(M?"a":"button");M?T.href="/sunring-design/?v=precision4":T.onclick=()=>location.href="/sunmagic/#"+m,T.setAttribute("aria-label","Sun"+S),T.innerHTML=t(m)+'<span><i style="font-style:normal">Sun</i>'+S+"</span>",r===m&&(T.setAttribute("aria-current","page"),T.setAttribute("aria-pressed","true")),g.append(T)}r!=="ring"&&(window.onhashchange=()=>location.reload());let y=a("h1");y.className="instrument",y.innerHTML=t(l)+(o?"Manual \xB7 ":"")+"Sun"+i[r],s?y.insertAdjacentHTML("beforeend",'<small>Experimental</small><a href="/sunmagic/#'+r+'">Volver</a>'):a("#old")&&(a("#old").textContent="Experimental",y.append(a("#old")));let p=a("link[rel=icon]")||document.createElement("link");p.rel="icon",p.href="data:image/svg+xml,"+encodeURIComponent(t(l).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" color="#e5ac55" ')),document.head.append(p)}globalThis.SunIdentity={mount:n,icon:t}})();var $t=i=>document.getElementById(i),Zc=()=>hd(i=>$t(i).value);function fd({receptor:i,height:e,check:t},n){$t("scene").hidden=n,$t("unfold").hidden=!n,$t("surfaceInfo").hidden=!i,$t("controls").hidden=$t("flat").hidden=$t("wallFormats").hidden=!i,$t("follow").hidden=!!i,$t("aperture").closest("label").hidden=i?.o.kind==="flat",$t("wallInfo").textContent="Eje central a "+e.toFixed(1)+" mm de la mesa."+(i?" La elevaci\xF3n extra se suma a la holgura autom\xE1tica.":" Elige un estilo o activa una pared."),i&&($t("unfold").style.width=Math.min(100,100*i.width/i.height)+"%",$t("surfaceInfo").textContent=[n?"Mapa de superficie \xB7 "+i.width.toFixed(1)+" \xD7 "+i.height.toFixed(1)+" mm nominales":"",t?t.hits+" de "+t.open+" rayos centrales interceptados \xB7 "+t.blocked+" bloqueados por la pared":"Vista r\xE1pida",i.o.finish==="Transl\xFAcido"?"Translucidez visual. C\xE1lculo opaco.":"",i.warning||""].filter(Boolean).join(" \xB7 "))}function pd({refresh:i,save:e,viewer:t,get:n,stop:r}){$t("styles").onclick=s=>{let o=ud[s.target.textContent];o&&(["receiver","radius","aperture","tilt","rx","ry","rz","surface"].forEach((a,l)=>$t(a).value=o[l]),i())},$t("wallFormats").onclick=s=>{if(s.target.tagName!=="BUTTON")return;let o=t.receiver;if(!o)return;let a=s.target.textContent.toLowerCase(),l=o.width,c=o.height,u=o.o.engrave==="Ninguno"?"":Array.from({length:21},(f,d)=>'<path d="M0 '+d*c/20+"h"+(d%5?7:15)*l/512+'"/>').join(""),h='<svg xmlns="http://www.w3.org/2000/svg" width="'+l+'mm" height="'+c+'mm" viewBox="0 0 '+l+" "+c+'"><g fill="none" stroke="black" stroke-width=".08"><rect id="contorno" width="'+l+'" height="'+c+'"/>'+u+"</g>"+(o.o.engrave==="Escala y nombre"?'<text x="'+20*l/512+'" y="'+18*c/512+'" font-size="'+14*c/512+'">SunMagic</text>':"")+"</svg>";e(a,a==="svg"?h:a==="step"?ms(o.mesh):wr(o.mesh),"receptor")},$t("searchWall").onclick=async()=>{let{m:s,times:o,position:a,token:l}=n();if(!s)return;r();let c,u=$t("searchResult");$t("searchWall").disabled=!0;try{let h=o.filter((f,d)=>d%Math.ceil(o.length/7)===0);for(let f of["coax","cylinder","sphere","spiral","flat"])for(let d of[1.6,2.1,2.7].map(g=>Math.ceil(g*s.radius))){let g={...Zc(),kind:f,r:d,arc:f==="cylinder"?155:135,x:0,y:0,z:0,tilt:0};if(d<10||d>180)continue;let y=uo(g,s,a(o[0])),p=0,m=0,S=0;for(let M of h){let T=vs(y,s,a(M));m+=T.hits,S+=T.open,p+=(T.hits*(1-.35*T.stretch)-T.blocked)/(T.open||1)}if(p=p/h.length-8e-4*(2*d+Math.max(0,-y.minY)),y.dispose(),S&&m&&(!c||c.score<p)&&(c={o:g,score:p,hits:m,total:S}),u.textContent="Comparando "+f+" \xB7 "+d+" mm\u2026",await new Promise(M=>setTimeout(M,0)),l!==n().token){u.textContent="B\xFAsqueda cancelada al cambiar el dise\xF1o.";return}}if(!c){u.textContent="Sin luz captada. Revisa estaci\xF3n y orientaci\xF3n.";return}$t("receiver").value=c.o.kind,$t("radius").value=c.o.r,$t("aperture").value=c.o.arc;for(let f of["rx","ry","rz","tilt"])$t(f).value=0;i(),u.textContent=c.hits+"/"+c.total+" rayos sobre "+h.length+" estados muestreados. Se penalizan la oblicuidad, la obstrucci\xF3n y el tama\xF1o. Verifica el montaje."}finally{$t("searchWall").disabled=!1}}}async function Z_(i={}){var e,t=i,n=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){let{createRequire:v}=await import("node:module");var o=v(document.currentScript.src)}var a=!1;t.setup=function(){if(a)return;a=!0,t.initTBB();function v(D,O,oe=(xe=>xe)){if(O)for(let xe of O)D.push_back(oe(xe));return D}function _(D=0){return typeof D!="object"&&(D={segments:D}),{...t._DefaultCircularQuality(),...D}}t.segmentsFor=function(D,O){return t._SegmentsFor(_(O),D)},t.forDivisions=function(D,O){return t._ForDivisions(D,O)};function E(D,O=(oe=>oe)){let oe=[],xe=D.size();for(let Re=0;Re<xe;Re++)oe.push(O(D.get(Re)));return oe}function C(D,O,oe){let xe={failed:!1,failure:void 0},Re=hu(D(xe),O),Je;try{Je=oe(Re)}finally{du(Re)}if(xe.failed)throw Je.delete(),xe.failure;return Je}function F(D){return D._IsEmpty()?D.status():"NoError"}function q(D){let O=F(D);if(O!=="NoError")throw new t.ManifoldError(O)}function j(D){for(let O of D){let oe=F(O);if(oe!=="NoError"){for(let xe of D)xe.delete();throw new t.ManifoldError(oe)}}return D}function Y(D){return j([D])[0]}function le(D){return typeof D?.[0]=="number"||typeof D?.x=="number"}function fe(D){let O=Array.isArray(D)?D:[...D];if(O.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};le(O[0])&&(O=[O]);let oe=O.length,xe=0,Re=O!==D;for(let Zt=0;Zt<oe;Zt++){let Nn=O[Zt];Array.isArray(Nn)||(Re||(O=O.slice(),Re=!0),Nn=[...Nn],O[Zt]=Nn),xe+=Nn.length}let Je=new Float64Array(xe*2),Ct=new Uint32Array(oe+1),mt=0,kt=0;for(let Zt=0;Zt<oe;Zt++){let Nn=O[Zt],Xt=Nn.length;for(let As=0;As<Xt;As++){let Ts=Nn[As];Array.isArray(Ts)?(Je[mt++]=Ts[0],Je[mt++]=Ts[1]):(Je[mt++]=Ts.x,Je[mt++]=Ts.y)}kt+=Xt,Ct[Zt+1]=kt}return{points:Je,offsets:Ct}}function ye(D){return D[0]instanceof Array?{x:D[0][0],y:D[0][1]}:typeof D[0]=="number"?{x:D[0],y:D[1]??0}:D[0]}function we(D){return D[0]instanceof Array?{x:D[0][0],y:D[0][1],z:D[0][2]}:typeof D[0]=="number"?{x:D[0],y:D[1]??0,z:D[2]??0}:D[0]}function Ne(D){if(D==="Square")return 0;if(D==="Round")return 1;if(D==="Miter")return 2;if(D==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function ke(D,O){if(D.length!==O)throw new TypeError(`Expected matrix with ${O} elements`)}let $e=t.CrossSection;function et(D,O){if(D instanceof $e)return O(D);let oe=new t.CrossSection(D);try{return O(oe)}finally{oe.delete()}}t.CrossSection.prototype.translate=function(...D){return this._Translate(ye(D))},t.CrossSection.prototype.scale=function(D){return typeof D=="number"?this._Scale({x:D,y:D}):this._Scale(ye([D]))},t.CrossSection.prototype.transform=function(D){return ke(D,9),this._Transform(D)},t.CrossSection.prototype.mirror=function(D){return this._Mirror(ye([D]))},t.CrossSection.prototype.warp=function(D){return C(O=>function(oe){if(!O.failed)try{let xe=ut(oe,"double"),Re=ut(oe+8,"double"),Je=[xe,Re];D(Je),P(oe,Je[0],"double"),P(oe+8,Je[1],"double")}catch(xe){O.failed=!0,O.failure=xe}},"vi",O=>this._Warp(O))},t.CrossSection.prototype.warpBatch=function(D){return C(O=>function(oe,xe){if(!O.failed)try{let Re=t.HEAPF64??G;if(!Re)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let Je=new Float64Array(Re.buffer,oe,xe*2).slice();D(Je,xe);let Ct=t.HEAPF64??G;new Float64Array(Ct.buffer,oe,xe*2).set(Je)}catch(Re){O.failed=!0,O.failure=Re}},"vii",O=>this._WarpBatch(O))},t.CrossSection.prototype.decompose=function(){let D=this._Decompose(),O=E(D);return D.delete(),O},t.CrossSection.prototype.bounds=function(){let D=this._Bounds();return{min:["x","y"].map(O=>D.min[O]),max:["x","y"].map(O=>D.max[O])}},t.CrossSection.prototype.windingNumber=function(D){let O=new t.Vector_vec2;for(let Re of D)O.push_back(ye([Re]));let oe=this._WindingNumber(O);O.delete();let xe=E(oe);return oe.delete(),xe},t.CrossSection.prototype.offset=function(D,O="Round",oe=2,xe=0){return this._Offset(D,Ne(O),oe,_(xe))},t.CrossSection.prototype.simplify=function(D=0){return this._Simplify(D)},t.CrossSection.prototype.extrude=function(D,O=0,oe=0,xe=[1,1],Re=!1){typeof xe=="number"&&(xe=[xe,xe]),xe=ye([xe]);let Je=this._ToPolygons(),Ct=t._Extrude(Je,D,O,oe,xe);Je.delete();let mt=Y(Ct);if(!Re)return mt;let kt=mt._Translate({x:0,y:0,z:-D/2});return mt.delete(),kt},t.CrossSection.prototype.revolve=function(D=0,O=360){let oe=this._ToPolygons(),xe=t._Revolve(oe,_(D),O);return oe.delete(),Y(xe)},t.CrossSection.prototype.add=function(D){return et(D,O=>this._add(O))},t.CrossSection.prototype.subtract=function(D){return et(D,O=>this._subtract(O))},t.CrossSection.prototype.intersect=function(D){return et(D,O=>this._intersect(O))},t.CrossSection.prototype.toPolygons=function(){let{points:D,offsets:O}=this._ToPolygonsPacked(),oe=O.length-1,xe=new Array(oe);for(let Re=0;Re<oe;Re++){let Je=O[Re],Ct=O[Re+1],mt=new Array(Ct-Je);for(let kt=Je,Zt=0;kt<Ct;kt++,Zt++)mt[Zt]=[D[kt*2],D[kt*2+1]];xe[Re]=mt}return xe},t.Manifold.prototype.warp=function(D){let O=C(oe=>function(xe){if(!oe.failed)try{let Re=ut(xe,"double"),Je=ut(xe+8,"double"),Ct=ut(xe+16,"double"),mt=[Re,Je,Ct];D(mt),P(xe,mt[0],"double"),P(xe+8,mt[1],"double"),P(xe+16,mt[2],"double")}catch(Re){oe.failed=!0,oe.failure=Re}},"vi",oe=>this._Warp(oe));return Y(O)},t.Manifold.prototype.warpBatch=function(D){let O=C(oe=>function(xe,Re){if(!oe.failed)try{let Je=t.HEAPF64??G;if(!Je)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let Ct=new Float64Array(Je.buffer,xe,Re*3).slice();D(Ct,Re);let mt=t.HEAPF64??G;new Float64Array(mt.buffer,xe,Re*3).set(Ct)}catch(Je){oe.failed=!0,oe.failure=Je}},"vii",oe=>this._WarpBatch(oe));return Y(O)};for(let D of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){let O=t.Manifold.prototype["_"+D[0].toUpperCase()+D.slice(1)];t.Manifold.prototype[D]=function(...oe){return Y(O.apply(this,oe))}}t.Manifold.prototype.asOriginal=function(D=-1){return Y(this._AsOriginal(D))};for(let D of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){let O=t.Manifold.prototype["_"+D[0].toUpperCase()+D.slice(1)];t.Manifold.prototype[D]=function(...oe){return q(this),O.apply(this,oe)}}t.Manifold.prototype.getPrecision=function(){let D=this._GetPrecision();return q(this),D},t.Manifold.prototype.minGap=function(D,O){return q(this),q(D),this._MinGap(D,O)},t.Manifold.prototype.calculateNormals=function(D=52.5){return Y(this._CalculateNormals(D))},t.Manifold.prototype.smoothByNormals=function(){return Y(this._SmoothByNormals())},t.Manifold.prototype.setProperties=function(D,O){let oe=this._NumProp(),xe=C(Re=>function(Je,Ct,mt){if(!Re.failed)try{let kt=[];for(let Xt=0;Xt<D;++Xt)kt[Xt]=ut(Je+8*Xt,"double");let Zt=[];for(let Xt=0;Xt<3;++Xt)Zt[Xt]=ut(Ct+8*Xt,"double");let Nn=[];for(let Xt=0;Xt<oe;++Xt)Nn[Xt]=ut(mt+8*Xt,"double");O(kt,Zt,Nn);for(let Xt=0;Xt<D;++Xt)P(Je+8*Xt,kt[Xt],"double")}catch(kt){Re.failed=!0,Re.failure=kt}},"viii",Re=>this._SetProperties(D,Re));return Y(xe)},t.Manifold.prototype.translate=function(...D){return this._Translate(we(D))},t.Manifold.prototype.rotate=function(D,O,oe){return Array.isArray(D)?this._Rotate(...D):this._Rotate(D,O??0,oe??0)},t.Manifold.prototype.scale=function(D){return typeof D=="number"?this._Scale({x:D,y:D,z:D}):this._Scale(we([D]))},t.Manifold.prototype.transform=function(D){return ke(D,16),this._Transform(D)},t.Manifold.prototype.mirror=function(D){return this._Mirror(we([D]))},t.Manifold.prototype.trimByPlane=function(D,O=0){return this._TrimByPlane(we([D]),O)},t.Manifold.prototype.slice=function(D=0){q(this);let O=this._Slice(D),oe=new $e(O);return O.delete(),oe},t.Manifold.prototype.project=function(){q(this);let D=this._Project(),O=new $e(D);return D.delete(),O},t.Manifold.prototype.windingNumber=function(D){q(this);let O=new t.Vector_vec3;for(let Re of D)O.push_back(we([Re]));let oe=this._WindingNumber(O);O.delete();let xe=E(oe);return oe.delete(),xe},t.Manifold.prototype.rayCast=function(D,O){q(this);let oe=this._RayCast(we([D]),we([O])),xe=E(oe,Re=>({originalID:Re.originalID,faceID:Re.faceID,distance:Re.distance,position:["x","y","z"].map(Je=>Re.position[Je]),normal:["x","y","z"].map(Je=>Re.normal[Je]),crossing:Re.crossing}));return oe.delete(),xe},t.Manifold.prototype.split=function(D){let O=this._Split(D),oe=E(O);return O.delete(),j(oe)},t.Manifold.prototype.splitByPlane=function(D,O=0){let oe=this._SplitByPlane(we([D]),O),xe=E(oe);return oe.delete(),j(xe)},t.Manifold.prototype.decompose=function(){let D=this._Decompose(),O=E(D);return D.delete(),j(O)},t.Manifold.prototype.boundingBox=function(){q(this);let D=this._boundingBox();return{min:["x","y","z"].map(O=>D.min[O]),max:["x","y","z"].map(O=>D.max[O])}},t.Manifold.prototype.simplify=function(D=0){return Y(this._Simplify(D))};class lt{constructor(O,{numProp:oe=3,triVerts:xe=new Uint32Array,vertProperties:Re=new O,mergeFromVert:Je=new Uint32Array,mergeToVert:Ct=new Uint32Array,runIndex:mt=new Uint32Array,runOriginalID:kt=new Uint32Array,faceID:Zt=new Uint32Array,halfedgeTangent:Nn=new O,runTransform:Xt=new O,runFlags:As=new Uint8Array}={}){this.numProp=oe,this.triVerts=xe,this.vertProperties=Re,this.mergeFromVert=Je,this.mergeToVert=Ct,this.runIndex=mt,this.runOriginalID=kt,this.faceID=Zt,this.halfedgeTangent=Nn,this.runTransform=Xt,this.runFlags=As}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(O){return this.triVerts.subarray(3*O,3*(O+1))}position(O){return this.vertProperties.subarray(this.numProp*O,this.numProp*O+3)}extras(O){return this.vertProperties.subarray(this.numProp*O+3,this.numProp*(O+1))}tangent(O){return this.halfedgeTangent.subarray(4*O,4*(O+1))}transform(O){let oe=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(O>=0&&12*(O+1)<=(this.runTransform?.length??0)))return oe;for(let xe of[0,1,2,3])for(let Re of[0,1,2])oe[4*xe+Re]=this.runTransform[12*O+3*xe+Re];return oe}backside(O){return this.runFlags!=null&&O<this.runFlags.length&&(this.runFlags[O]&1)!==0}hasNormals(O){return this.runFlags!=null&&O<this.runFlags.length&&(this.runFlags[O]&2)!==0}}class ft extends lt{constructor(O){super(Float32Array,O)}merge(O=0){return new ft(t._Merge(this,O))}}class Pt extends lt{constructor(O){super(Float64Array,O)}merge(O=0){return new Pt(t._Merge64(this,O))}}let It=Symbol.for("manifold-3d.Mesh64");Pt.prototype[It]=!0,t.Mesh=ft,t.Mesh64=Pt,t.Manifold.prototype.getMesh=function(){return q(this),new ft(this._GetMeshJS())},t.Manifold.prototype.getMesh64=function(){return q(this),new Pt(this._GetMesh64JS())},t.ManifoldError=function(O,...oe){let xe=t._ErrorMessage(t.status[O]?.value??-1),Re=Error.apply(this,[xe,...oe]);Re.name=this.name="ManifoldError",this.message=Re.message,this.stack=Re.stack,this.code=O},t.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:t.ManifoldError,writable:!0,configurable:!0}}),t.CrossSection=function(D){let{points:O,offsets:oe}=fe(D);return t._OfPolygonsPacked(O,oe)},t.CrossSection.evenOdd=function(D){let{points:O,offsets:oe}=fe(D);return t._EvenOdd(O,oe)},t.CrossSection.nonZero=function(D){let{points:O,offsets:oe}=fe(D);return t._NonZero(O,oe)},t.CrossSection.square=function(...D){let O;D.length==0?O={x:1,y:1}:typeof D[0]=="number"?O={x:D[0],y:D[0]}:O=ye(D);let oe=D[1]||!1;return t._Square(O,oe)},t.CrossSection.circle=function(D,O=0){return t._Circle(D,_(O))};function sn(D){return function(...O){O.length==1&&(O=O[0]);let oe=new t.Vector_crossSection;for(let Re of O)et(Re,Je=>oe.push_back(Je));let xe=t["_crossSection"+D](oe);return oe.delete(),xe}}t.CrossSection.union=sn("UnionN"),t.CrossSection.difference=sn("DifferenceN"),t.CrossSection.intersection=sn("IntersectionN");function en(D,O){v(D,O,oe=>oe instanceof Array?{x:oe[0],y:oe[1]}:oe)}t.CrossSection.hull=function(...D){D.length==1&&(D=D[0]);let O=new t.Vector_vec2;for(let xe of D)if(xe instanceof $e)t._crossSectionCollectVertices(O,xe);else if(le(xe))en(O,[xe]);else{let Re=le(xe[0])?[xe]:xe;for(let Je of Re)en(O,Je)}let oe=t._crossSectionHullPoints(O);return O.delete(),oe},t.CrossSection.prototype=Object.create($e.prototype),Object.defineProperty(t.CrossSection,Symbol.hasInstance,{get:()=>D=>D instanceof $e});let ln=t.Manifold;t.Manifold=function(D){return Y(D?.[It]?t._FromMesh64(D):t._FromMesh(D))},t.Manifold.tetrahedron=function(){return Y(t._Tetrahedron())},t.Manifold.cube=function(...D){let O;D.length==0?O={x:1,y:1,z:1}:typeof D[0]=="number"?O={x:D[0],y:D[0],z:D[0]}:O=we(D);let oe=D[1]||!1;return Y(t._Cube(O,oe))},t.Manifold.cylinder=function(D,O,oe=-1,xe=0,Re=!1){return Y(t._Cylinder(D,O,oe,_(xe),Re))},t.Manifold.sphere=function(D,O=0){return Y(t._Sphere(D,_(O)))},t.Manifold.extrude=function(D,O,oe=0,xe=0,Re=[1,1],Je=!1){return et(D,Ct=>Ct.extrude(O,oe,xe,Re,Je))},t.Manifold.revolve=function(D,O=0,oe=360){return et(D,xe=>xe.revolve(O,oe))},t.Manifold.reserveIDs=function(D){return t._ReserveIDs(D)};function cn(D){return function(...O){O.length==1&&(O=O[0]);let oe=new t.Vector_manifold;for(let Re of O)oe.push_back(Re);let xe=t["_manifold"+D+"N"](oe);return oe.delete(),xe}}t.Manifold.union=cn("Union"),t.Manifold.difference=cn("Difference"),t.Manifold.intersection=cn("Intersection");function An(D,O,oe){return C(xe=>function(Re){if(xe.failed)return O-1;try{let Je=ut(Re,"double"),Ct=ut(Re+8,"double"),mt=ut(Re+16,"double");return D([Je,Ct,mt])}catch(Je){return xe.failed=!0,xe.failure=Je,O-1}},"di",oe)}t.Manifold.levelSet=function(D,O,oe,xe=0,Re=-1){let Je={min:{x:O.min[0],y:O.min[1],z:O.min[2]},max:{x:O.max[0],y:O.max[1],z:O.max[2]}};return Y(An(D,xe,Ct=>t._LevelSet(Ct,Je,oe,xe,Re)))},t.ExecutionContext.prototype.fromMesh=function(D){return Y(D?.[It]?this._FromMesh64(D):this._FromMesh(D))},t.ExecutionContext.prototype.levelSet=function(D,O,oe,xe=0,Re=-1){let Je={min:{x:O.min[0],y:O.min[1],z:O.min[2]},max:{x:O.max[0],y:O.max[1],z:O.max[2]}};return Y(An(D,xe,Ct=>this._LevelSet(Ct,Je,oe,xe,Re)))};function Un(D,O){v(D,O,oe=>oe instanceof Array?{x:oe[0],y:oe[1],z:oe[2]}:oe)}t.Manifold.hull=function(...D){D.length==1&&(D=D[0]);let O=[],oe=new t.Vector_vec3;for(let mt of D)mt instanceof ln?O.push(mt):le(mt)?Un(oe,[mt]):Un(oe,mt);if(oe.size()==0){let mt=new t.Vector_manifold;v(mt,O),oe.delete();let kt=t._manifoldHull(mt);return mt.delete(),Y(kt)}let xe=1/0;for(let mt of O){let kt=F(mt);if(kt!=="NoError")throw oe.delete(),new t.ManifoldError(kt);t._manifoldCollectVertices(oe,mt),mt._IsEmpty()||(xe=Math.min(xe,mt._GetPrecision()))}let Re=t._manifoldHullPoints(oe);if(oe.delete(),!isFinite(xe)||xe==Re._GetPrecision())return Y(Re);let Je=Re._WithPrecision(xe);Re.delete();let Ct=Je._Hull();return Je.delete(),Y(Ct)},t.Manifold.prototype=Object.create(ln.prototype),Object.defineProperty(t.Manifold,Symbol.hasInstance,{get:()=>D=>D instanceof ln}),t.triangulate=function(D,O=-1,oe=!0){let{points:xe,offsets:Re}=fe(D),Je=t._Triangulate(xe,Re,O,oe),Ct=Je.length/3,mt=new Array(Ct);for(let kt=0,Zt=0;kt<Ct;kt++,Zt+=3)mt[kt]=[Je[Zt],Je[Zt+1],Je[Zt+2]];return mt},t.version=function(){let D=t._Version();return[D[0],D[1],D[2]]}};var l=[],c="./this.program",u=(v,_)=>{throw _},h=document.currentScript.src,f="";function d(v){return t.locateFile?t.locateFile(v,f):f+v}var g,y;if(s){var p=o("node:fs");h.startsWith("file:")&&(f=o("node:path").dirname(o("node:url").fileURLToPath(h))+"/"),y=v=>{v=L(v)?new URL(v):v;var _=p.readFileSync(v);return _},g=async(v,_=!0)=>{v=L(v)?new URL(v):v;var E=p.readFileSync(v,_?void 0:"utf8");return E},process.argv.length>1&&(c=process.argv[1].replace(/\\/g,"/")),l=process.argv.slice(2),u=(v,_)=>{throw process.exitCode=v,_}}else if(n||r){try{f=new URL(".",h).href}catch{}r&&(y=v=>{var _=new XMLHttpRequest;return _.open("GET",v,!1),_.responseType="arraybuffer",_.send(null),new Uint8Array(_.response)}),g=async v=>{if(L(v))return new Promise((E,C)=>{var F=new XMLHttpRequest;F.open("GET",v,!0),F.responseType="arraybuffer",F.onload=()=>{if(F.status==200||F.status==0&&F.response){E(F.response);return}C(F.status)},F.onerror=C,F.send(null)});var _=await fetch(v,{credentials:"same-origin"});if(_.ok)return _.arrayBuffer();throw new Error(_.status+" : "+_.url)}}var m=console.log.bind(console),S=console.error.bind(console),M,T=!1,L=v=>v.startsWith("file://"),I,R,B,K,x,w,J,H,k,G,V,se,ee=!1;function Ae(){var v=sa.buffer;B=new Int8Array(v),x=new Int16Array(v),K=new Uint8Array(v),w=new Uint16Array(v),J=new Int32Array(v),H=new Uint32Array(v),k=new Float32Array(v),G=new Float64Array(v),V=new BigInt64Array(v),se=new BigUint64Array(v)}function pe(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)Ze(t.preRun.shift());U(nt)}function Ee(){ee=!0,sr.K()}function Ve(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)at(t.postRun.shift());U(xt)}function Xe(v){t.onAbort?.(v),v="Aborted("+v+")",S(v),T=!0,v+=". Build with -sASSERTIONS for more info.";var _=new WebAssembly.RuntimeError(v);throw R?.(_),_}var ie;function ce(){return t.locateFile?d("manifold.wasm"):new URL("manifold.wasm",document.currentScript.src).href}function ge(v){if(v==ie&&M)return new Uint8Array(M);if(y)return y(v);throw"both async and sync fetching of the wasm failed"}async function Me(v){if(!M)try{var _=await g(v);return new Uint8Array(_)}catch{}return ge(v)}async function qe(v,_){try{var E=await Me(v),C=await WebAssembly.instantiate(E,_);return C}catch(F){S(`failed to asynchronously prepare wasm: ${F}`),Xe(F)}}async function He(v,_,E){if(!v&&!L(_)&&!s)try{var C=fetch(_,{credentials:"same-origin"}),F=await WebAssembly.instantiateStreaming(C,E);return F}catch(q){S(`wasm streaming compile failed: ${q}`),S("falling back to ArrayBuffer instantiation")}return qe(_,E)}function Oe(){var v={a:Uf};return v}async function st(){function v(q,j){return sr=q.exports,sr=Nf(sr),Df(sr),Ae(),sr}function _(q){return v(q.instance)}var E=Oe();if(t.instantiateWasm)return new Promise((q,j)=>{t.instantiateWasm(E,(Y,le)=>{q(v(Y,le))})});ie??(ie=ce());var C=await He(M,ie,E),F=_(C);return F}class ze{constructor(_){pu(this,"name","ExitStatus");this.message=`Program terminated with exit(${_})`,this.status=_}}var U=v=>{for(;v.length>0;)v.shift()(t)},xt=[],at=v=>xt.push(v),nt=[],Ze=v=>nt.push(v);function ut(v,_="i8"){switch(_.endsWith("*")&&(_="*"),_){case"i1":return B[v>>>0];case"i8":return B[v>>>0];case"i16":return x[v>>>1>>>0];case"i32":return J[v>>>2>>>0];case"i64":return V[v>>>3>>>0];case"float":return k[v>>>2>>>0];case"double":return G[v>>>3>>>0];case"*":return H[v>>>2>>>0];default:Xe(`invalid type for getValue: ${_}`)}}var We=!0;function P(v,_,E="i8"){switch(E.endsWith("*")&&(E="*"),E){case"i1":B[v>>>0]=_;break;case"i8":B[v>>>0]=_;break;case"i16":x[v>>>1>>>0]=_;break;case"i32":J[v>>>2>>>0]=_;break;case"i64":V[v>>>3>>>0]=BigInt(_);break;case"float":k[v>>>2>>>0]=_;break;case"double":G[v>>>3>>>0]=_;break;case"*":H[v>>>2>>>0]=_;break;default:Xe(`invalid type for setValue: ${E}`)}}class b{constructor(_){this.excPtr=_,this.ptr=_-24}set_type(_){H[this.ptr+4>>>2>>>0]=_}get_type(){return H[this.ptr+4>>>2>>>0]}set_destructor(_){H[this.ptr+8>>>2>>>0]=_}get_destructor(){return H[this.ptr+8>>>2>>>0]}set_caught(_){_=_?1:0,B[this.ptr+12>>>0]=_}get_caught(){return B[this.ptr+12>>>0]!=0}set_rethrown(_){_=_?1:0,B[this.ptr+13>>>0]=_}get_rethrown(){return B[this.ptr+13>>>0]!=0}init(_,E){this.set_adjusted_ptr(0),this.set_type(_),this.set_destructor(E)}set_adjusted_ptr(_){H[this.ptr+16>>>2>>>0]=_}get_adjusted_ptr(){return H[this.ptr+16>>>2>>>0]}}var Z=0,ue=0;function me(v,_,E){v>>>=0,_>>>=0,E>>>=0;var C=new b(v);throw C.init(_,E),Z=v,ue++,Z}var ae=()=>Xe(""),Le={},Se=v=>{for(;v.length;){var _=v.pop(),E=v.pop();E(_)}};function Pe(v){return this.fromWireType(H[v>>>2>>>0])}var ht={},_e={},Fe={},rt=class extends Error{constructor(_){super(_),this.name="InternalError"}},Ke=v=>{throw new rt(v)},re=(v,_,E)=>{v.forEach(Y=>Fe[Y]=_);function C(Y){var le=E(Y);le.length!==v.length&&Ke("Mismatched type converter count");for(var fe=0;fe<v.length;++fe)Q(v[fe],le[fe])}var F=new Array(_.length),q=[],j=0;for(let[Y,le]of _.entries())_e.hasOwnProperty(le)?F[Y]=_e[le]:(q.push(le),ht.hasOwnProperty(le)||(ht[le]=[]),ht[le].push(()=>{F[Y]=_e[le],++j,j===q.length&&C(F)}));q.length===0&&C(F)},Ie=function(v){v>>>=0;var _=Le[v];delete Le[v];var E=_.rawConstructor,C=_.rawDestructor,F=_.fields,q=F.map(j=>j.getterReturnType).concat(F.map(j=>j.setterArgumentType));re([v],q,j=>{var Y={};for(var[le,fe]of F.entries()){let ye=j[le],we=fe.getter,Ne=fe.getterContext,ke=j[le+F.length],$e=fe.setter,et=fe.setterContext;Y[fe.fieldName]={read:lt=>ye.fromWireType(we(Ne,lt)),write:(lt,ft)=>{var Pt=[];$e(et,lt,ke.toWireType(Pt,ft)),Se(Pt)},optional:ye.optional}}return[{name:_.name,fromWireType:ye=>{var we={};for(var Ne in Y)we[Ne]=Y[Ne].read(ye);return C(ye),we},toWireType:(ye,we)=>{for(var Ne in Y)if(!(Ne in we)&&!Y[Ne].optional)throw new TypeError(`Missing field: "${Ne}"`);var ke=E();for(Ne in Y)Y[Ne].write(ke,we[Ne]);return ye!==null&&ye.push(C,ke),ke},readValueFromPointer:Pe,destructorFunction:C}]})},be=v=>{v>>>=0;for(var _="";;){var E=K[v++>>>0];if(!E)return _;_+=String.fromCharCode(E)}},it=class extends Error{constructor(_){super(_),this.name="BindingError"}},N=v=>{throw new it(v)};function ve(v,_,E={}){var C=_.name;if(v||N(`type "${C}" must have a positive integer typeid pointer`),_e.hasOwnProperty(v)){if(E.ignoreDuplicateRegistrations)return;N(`Cannot register type '${C}' twice`)}if(_e[v]=_,delete Fe[v],ht.hasOwnProperty(v)){var F=ht[v];delete ht[v],F.forEach(q=>q())}}function Q(v,_,E={}){return ve(v,_,E)}var he=(v,_,E)=>{switch(_){case 1:return E?C=>B[C>>>0]:C=>K[C>>>0];case 2:return E?C=>x[C>>>1>>>0]:C=>w[C>>>1>>>0];case 4:return E?C=>J[C>>>2>>>0]:C=>H[C>>>2>>>0];case 8:return E?C=>V[C>>>3>>>0]:C=>se[C>>>3>>>0];default:throw new TypeError(`invalid integer width (${_}): ${v}`)}},Ce=function(v,_,E,C,F){v>>>=0,_>>>=0,E>>>=0,_=be(_);let q=C===0n,j=Y=>Y;if(q){let Y=E*8;j=le=>BigInt.asUintN(Y,le),F=j(F)}Q(v,{name:_,fromWireType:j,toWireType:(Y,le)=>(typeof le=="number"&&(le=BigInt(le)),le),readValueFromPointer:he(_,E,!q),destructorFunction:null})};function Ue(v,_,E,C){v>>>=0,_>>>=0,_=be(_),Q(v,{name:_,fromWireType:function(F){return!!F},toWireType:function(F,q){return q?E:C},readValueFromPointer:function(F){return this.fromWireType(K[F>>>0])},destructorFunction:null})}var dt=v=>({count:v.count,deleteScheduled:v.deleteScheduled,preservePointerOnDelete:v.preservePointerOnDelete,ptr:v.ptr,ptrType:v.ptrType,smartPtr:v.smartPtr,smartPtrType:v.smartPtrType}),Ut=v=>{function _(E){return E.$$.ptrType.registeredClass.name}N(_(v)+" instance already deleted")},Gt=!1,yt=v=>{},zt=v=>{v.smartPtr?v.smartPtrType.rawDestructor(v.smartPtr):v.ptrType.registeredClass.rawDestructor(v.ptr)},vn=v=>{v.count.value-=1;var _=v.count.value===0;_&&zt(v)},Jn=v=>globalThis.FinalizationRegistry?(Gt=new FinalizationRegistry(_=>{vn(_.$$)}),Jn=_=>{var E=_.$$,C=!!E.smartPtr;if(C){var F={$$:E};Gt.register(_,F,_)}return _},yt=_=>Gt.unregister(_),Jn(v)):(Jn=_=>_,v),Qi=[],pi=()=>{for(;Qi.length;){var v=Qi.pop();v.$$.deleteScheduled=!1,v.delete()}},Pr,na=()=>{let v=er.prototype;Object.assign(v,{isAliasOf(E){if(!(this instanceof er)||!(E instanceof er))return!1;var C=this.$$.ptrType.registeredClass,F=this.$$.ptr;E.$$=E.$$;for(var q=E.$$.ptrType.registeredClass,j=E.$$.ptr;C.baseClass;)F=C.upcast(F),C=C.baseClass;for(;q.baseClass;)j=q.upcast(j),q=q.baseClass;return C===q&&F===j},clone(){if(this.$$.ptr||Ut(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var E=Jn(Object.create(Object.getPrototypeOf(this),{$$:{value:dt(this.$$)}}));return E.$$.count.value+=1,E.$$.deleteScheduled=!1,E},delete(){this.$$.ptr||Ut(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&N("Object already scheduled for deletion"),yt(this),vn(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||Ut(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&N("Object already scheduled for deletion"),Qi.push(this),Qi.length===1&&Pr&&Pr(pi),this.$$.deleteScheduled=!0,this}});let _=Symbol.dispose;_&&(v[_]=v.delete)};function er(){}var mi=(v,_)=>Object.defineProperty(_,"name",{value:v}),Ss={},tr=(v,_,E)=>{if(v[_].overloadTable===void 0){var C=v[_];v[_]=function(...F){return v[_].overloadTable.hasOwnProperty(F.length)||N(`Function '${E}' called with an invalid number of arguments (${F.length}) - expects one of (${v[_].overloadTable})!`),v[_].overloadTable[F.length].apply(this,F)},v[_].overloadTable=[],v[_].overloadTable[C.argCount]=C}},Li=(v,_,E)=>{t.hasOwnProperty(v)?((E===void 0||t[v].overloadTable!==void 0&&t[v].overloadTable[E]!==void 0)&&N(`Cannot register public name '${v}' twice`),tr(t,v,v),t[v].overloadTable.hasOwnProperty(E)&&N(`Cannot register multiple overloads of a function with the same number of arguments (${E})!`),t[v].overloadTable[E]=_):(t[v]=_,t[v].argCount=E)},ia=48,bo=57,So=v=>{v=v.replace(/[^a-zA-Z0-9_]/g,"$");var _=v.charCodeAt(0);return _>=ia&&_<=bo?`_${v}`:v};function wo(v,_,E,C,F,q,j,Y){this.name=v,this.constructor=_,this.instancePrototype=E,this.rawDestructor=C,this.baseClass=F,this.getActualType=q,this.upcast=j,this.downcast=Y,this.pureVirtualFunctions=[]}var A=(v,_,E)=>{for(;_!==E;)_.upcast||N(`Expected null or instance of ${E.name}, got an instance of ${_.name}`),v=_.upcast(v),_=_.baseClass;return v},X=v=>{if(v===null)return"null";var _=typeof v;return _==="object"||_==="array"||_==="function"?v.toString():""+v};function te(v,_){if(_===null)return this.isReference&&N(`null is not a valid ${this.name}`),0;_.$$||N(`Cannot pass "${X(_)}" as a ${this.name}`),_.$$.ptr||N(`Cannot pass deleted object as a pointer of type ${this.name}`);var E=_.$$.ptrType.registeredClass,C=A(_.$$.ptr,E,this.registeredClass);return C}function ne(v,_){var E;if(_===null)return this.isReference&&N(`null is not a valid ${this.name}`),this.isSmartPointer?(E=this.rawConstructor(),v!==null&&v.push(this.rawDestructor,E),E):0;(!_||!_.$$)&&N(`Cannot pass "${X(_)}" as a ${this.name}`),_.$$.ptr||N(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&_.$$.ptrType.isConst&&N(`Cannot convert argument of type ${_.$$.smartPtrType?_.$$.smartPtrType.name:_.$$.ptrType.name} to parameter type ${this.name}`);var C=_.$$.ptrType.registeredClass;if(E=A(_.$$.ptr,C,this.registeredClass),this.isSmartPointer)switch(_.$$.smartPtr===void 0&&N("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:_.$$.smartPtrType===this?E=_.$$.smartPtr:N(`Cannot convert argument of type ${_.$$.smartPtrType?_.$$.smartPtrType.name:_.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:E=_.$$.smartPtr;break;case 2:if(_.$$.smartPtrType===this)E=_.$$.smartPtr;else{var F=_.clone();E=this.rawShare(E,Jt.toHandle(()=>F.delete())),v!==null&&v.push(this.rawDestructor,E)}break;default:N("Unsupported sharing policy")}return E}function $(v,_){if(_===null)return this.isReference&&N(`null is not a valid ${this.name}`),0;_.$$||N(`Cannot pass "${X(_)}" as a ${this.name}`),_.$$.ptr||N(`Cannot pass deleted object as a pointer of type ${this.name}`),_.$$.ptrType.isConst&&N(`Cannot convert argument of type ${_.$$.ptrType.name} to parameter type ${this.name}`);var E=_.$$.ptrType.registeredClass,C=A(_.$$.ptr,E,this.registeredClass);return C}var Te=(v,_,E)=>{if(_===E)return v;if(E.baseClass===void 0)return null;var C=Te(v,_,E.baseClass);return C===null?null:E.downcast(C)},Be={},Ye=(v,_)=>{for(_===void 0&&N("ptr should not be undefined");v.baseClass;)_=v.upcast(_),v=v.baseClass;return _},je=(v,_)=>(_=Ye(v,_),Be[_]),ot=(v,_)=>{(!_.ptrType||!_.ptr)&&Ke("makeClassHandle requires ptr and ptrType");var E=!!_.smartPtrType,C=!!_.smartPtr;return E!==C&&Ke("Both smartPtrType and smartPtr must be specified"),_.count={value:1},Jn(Object.create(v,{$$:{value:_,writable:!0}}))};function ct(v){var _=this.getPointee(v);if(!_)return this.destructor(v),null;var E=je(this.registeredClass,_);if(E!==void 0){if(E.$$.count.value===0)return E.$$.ptr=_,E.$$.smartPtr=v,E.clone();var C=E.clone();return this.destructor(v),C}function F(){return this.isSmartPointer?ot(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:_,smartPtrType:this,smartPtr:v}):ot(this.registeredClass.instancePrototype,{ptrType:this,ptr:v})}var q=this.registeredClass.getActualType(_),j=Ss[q];if(!j)return F.call(this);var Y;this.isConst?Y=j.constPointerType:Y=j.pointerType;var le=Te(_,this.registeredClass,Y.registeredClass);return le===null?F.call(this):this.isSmartPointer?ot(Y.registeredClass.instancePrototype,{ptrType:Y,ptr:le,smartPtrType:this,smartPtr:v}):ot(Y.registeredClass.instancePrototype,{ptrType:Y,ptr:le})}var Qe=()=>{Object.assign(bt.prototype,{getPointee(v){return this.rawGetPointee&&(v=this.rawGetPointee(v)),v},destructor(v){this.rawDestructor?.(v)},readValueFromPointer:Pe,fromWireType:ct})};function bt(v,_,E,C,F,q,j,Y,le,fe,ye){this.name=v,this.registeredClass=_,this.isReference=E,this.isConst=C,this.isSmartPointer=F,this.pointeeType=q,this.sharingPolicy=j,this.rawGetPointee=Y,this.rawConstructor=le,this.rawShare=fe,this.rawDestructor=ye,!F&&_.baseClass===void 0?C?(this.toWireType=te,this.destructorFunction=null):(this.toWireType=$,this.destructorFunction=null):this.toWireType=ne}var Ft=(v,_,E)=>{t.hasOwnProperty(v)||Ke("Replacing nonexistent public symbol"),t[v].overloadTable!==void 0&&E!==void 0?t[v].overloadTable[E]=_:(t[v]=_,t[v].argCount=E)},Bt=v=>Es.get(v),_n=(v,_,E=[],C=!1)=>{var F=Bt(_),q=F(...E);function j(Y){return v[0]=="p"?Y>>>0:Y}return j(q)},wt=(v,_,E=!1)=>(...C)=>_n(v,_,C,E),Ge=(v,_,E=!1)=>{v=be(v);function C(){if(v.includes("p"))return wt(v,_,E);var q=Bt(_);return q}var F=C();return typeof F!="function"&&N(`unknown function pointer with signature ${v}: ${_}`),F};class Qt extends Error{}var St=v=>{var _=fu(v),E=be(_);return gi(_),E},hn=(v,_)=>{var E=[],C={};function F(q){if(!C[q]&&!_e[q]){if(Fe[q]){Fe[q].forEach(F);return}E.push(q),C[q]=!0}}throw _.forEach(F),new Qt(`${v}: `+E.map(St).join([", "]))};function Di(v,_,E,C,F,q,j,Y,le,fe,ye,we,Ne){v>>>=0,_>>>=0,E>>>=0,C>>>=0,F>>>=0,q>>>=0,j>>>=0,Y>>>=0,le>>>=0,fe>>>=0,ye>>>=0,we>>>=0,Ne>>>=0,ye=be(ye),q=Ge(F,q),Y&&(Y=Ge(j,Y)),fe&&(fe=Ge(le,fe)),Ne=Ge(we,Ne);var ke=So(ye);Li(ke,function(){hn(`Cannot construct ${ye} due to unbound types`,[C])}),re([v,_,E],C?[C]:[],$e=>{var cn;$e=$e[0];var et,lt;C?(et=$e.registeredClass,lt=et.instancePrototype):lt=er.prototype;var ft=mi(ye,function(...An){if(Object.getPrototypeOf(this)!==Pt)throw new it(`Use 'new' to construct ${ye}`);if(It.constructor_body===void 0)throw new it(`${ye} has no accessible constructor`);var Un=It.constructor_body[An.length];if(Un===void 0)throw new it(`Tried to invoke ctor of ${ye} with invalid number of parameters (${An.length}) - expected (${Object.keys(It.constructor_body).toString()}) parameters instead!`);return Un.apply(this,An)}),Pt=Object.create(lt,{constructor:{value:ft}});ft.prototype=Pt;var It=new wo(ye,ft,Pt,Ne,et,q,Y,fe);It.baseClass&&((cn=It.baseClass).__derivedClasses??(cn.__derivedClasses=[]),It.baseClass.__derivedClasses.push(It));var sn=new bt(ye,It,!0,!1,!1),en=new bt(ye+"*",It,!1,!1,!1),ln=new bt(ye+" const*",It,!1,!0,!1);return Ss[v]={pointerType:en,constPointerType:ln},Ft(ke,ft),[sn,en,ln]})}var on=(v,_)=>{for(var E=[],C=0;C<v;C++)E.push(H[_+C*4>>>2>>>0]);return E};function ws(v){for(var _=1;_<v.length;++_)if(v[_]!==null&&v[_].destructorFunction===void 0)return!0;return!1}var Yt={ftfn:function(_,E,C,F,q,j,Y,le){return function(fe){var ye=le(null,fe),we=C(F,ye),Ne=j(we);return Ne}},ftf:function(_,E,C,F,q,j,Y){return function(){var le=C(F),fe=j(le);return fe}},tffn:function(_,E,C,F,q,j,Y){return function(){var le=Y(null,this);C(F,le)}},ttfn:function(_,E,C,F,q,j,Y){return function(){var le=Y(null,this),fe=C(F,le),ye=j(fe);return ye}},ttfnn:function(_,E,C,F,q,j,Y,le){return function(fe){var ye=Y(null,this),we=le(null,fe),Ne=C(F,ye,we),ke=j(Ne);return ke}},ttfnntnnn:function(_,E,C,F,q,j,Y,le,fe,ye,we,Ne,ke){return function($e,et,lt,ft,Pt){var It=Y(null,this),sn=le(null,$e),en=fe(null,et),ln=ye(null,lt),cn=we(null,ft),An=Ne(null,Pt),Un=C(F,It,sn,en,ln,cn,An);ke(en);var D=j(Un);return D}},tffnt:function(_,E,C,F,q,j,Y,le,fe){return function(ye){var we=Y(null,this),Ne=le(null,ye);C(F,we,Ne),fe(Ne)}},tffnnt:function(_,E,C,F,q,j,Y,le,fe,ye){return function(we,Ne){var ke=Y(null,this),$e=le(null,we),et=fe(null,Ne);C(F,ke,$e,et),ye(et)}},ttfnnt:function(_,E,C,F,q,j,Y,le,fe,ye){return function(we,Ne){var ke=Y(null,this),$e=le(null,we),et=fe(null,Ne),lt=C(F,ke,$e,et);ye(et);var ft=j(lt);return ft}},tffnn:function(_,E,C,F,q,j,Y,le){return function(fe){var ye=Y(null,this),we=le(null,fe);C(F,ye,we)}},tffnnn:function(_,E,C,F,q,j,Y,le,fe){return function(ye,we){var Ne=Y(null,this),ke=le(null,ye),$e=fe(null,we);C(F,Ne,ke,$e)}},ttfnnn:function(_,E,C,F,q,j,Y,le,fe){return function(ye,we){var Ne=Y(null,this),ke=le(null,ye),$e=fe(null,we),et=C(F,Ne,ke,$e),lt=j(et);return lt}},ttfnt:function(_,E,C,F,q,j,Y,le,fe){return function(ye){var we=Y(null,this),Ne=le(null,ye),ke=C(F,we,Ne);fe(Ne);var $e=j(ke);return $e}},ttfnnnnt:function(_,E,C,F,q,j,Y,le,fe,ye,we,Ne){return function(ke,$e,et,lt){var ft=Y(null,this),Pt=le(null,ke),It=fe(null,$e),sn=ye(null,et),en=we(null,lt),ln=C(F,ft,Pt,It,sn,en);Ne(en);var cn=j(ln);return cn}},ftfnn:function(_,E,C,F,q,j,Y,le,fe){return function(ye,we){var Ne=le(null,ye),ke=fe(null,we),$e=C(F,Ne,ke),et=j($e);return et}},ftftn:function(_,E,C,F,q,j,Y,le,fe,ye){return function(we,Ne){var ke=le(null,we),$e=fe(null,Ne),et=C(F,ke,$e);ye(ke);var lt=j(et);return lt}},ftfnt:function(_,E,C,F,q,j,Y,le,fe,ye){return function(we,Ne){var ke=le(null,we),$e=fe(null,Ne),et=C(F,ke,$e);ye($e);var lt=j(et);return lt}},fffnn:function(_,E,C,F,q,j,Y,le,fe){return function(ye,we){var Ne=le(null,ye),ke=fe(null,we);C(F,Ne,ke)}},ttfntn:function(_,E,C,F,q,j,Y,le,fe,ye){return function(we,Ne){var ke=Y(null,this),$e=le(null,we),et=fe(null,Ne),lt=C(F,ke,$e,et);ye($e);var ft=j(lt);return ft}},ttfnnnn:function(_,E,C,F,q,j,Y,le,fe,ye){return function(we,Ne,ke){var $e=Y(null,this),et=le(null,we),lt=fe(null,Ne),ft=ye(null,ke),Pt=C(F,$e,et,lt,ft),It=j(Pt);return It}},ttfntt:function(_,E,C,F,q,j,Y,le,fe,ye,we){return function(Ne,ke){var $e=Y(null,this),et=le(null,Ne),lt=fe(null,ke),ft=C(F,$e,et,lt);ye(et),we(lt);var Pt=j(ft);return Pt}},ftfnnntn:function(_,E,C,F,q,j,Y,le,fe,ye,we,Ne,ke){return function($e,et,lt,ft,Pt){var It=le(null,$e),sn=fe(null,et),en=ye(null,lt),ln=we(null,ft),cn=Ne(null,Pt),An=C(F,It,sn,en,ln,cn);ke(ln);var Un=j(An);return Un}},ftfnnnnt:function(_,E,C,F,q,j,Y,le,fe,ye,we,Ne,ke){return function($e,et,lt,ft,Pt){var It=le(null,$e),sn=fe(null,et),en=ye(null,lt),ln=we(null,ft),cn=Ne(null,Pt),An=C(F,It,sn,en,ln,cn);ke(cn);var Un=j(An);return Un}},ftfnnnn:function(_,E,C,F,q,j,Y,le,fe,ye,we){return function(Ne,ke,$e,et){var lt=le(null,Ne),ft=fe(null,ke),Pt=ye(null,$e),It=we(null,et),sn=C(F,lt,ft,Pt,It),en=j(sn);return en}},ftfntn:function(_,E,C,F,q,j,Y,le,fe,ye,we){return function(Ne,ke,$e){var et=le(null,Ne),lt=fe(null,ke),ft=ye(null,$e),Pt=C(F,et,lt,ft);we(lt);var It=j(Pt);return It}},ftfntnnn:function(_,E,C,F,q,j,Y,le,fe,ye,we,Ne,ke){return function($e,et,lt,ft,Pt){var It=le(null,$e),sn=fe(null,et),en=ye(null,lt),ln=we(null,ft),cn=Ne(null,Pt),An=C(F,It,sn,en,ln,cn);ke(sn);var Un=j(An);return Un}},fff:function(_,E,C,F,q,j,Y){return function(){C(F)}}};function oi(v,_,E,C){let F=[_?"t":"f",E?"t":"f",C?"t":"f"];for(let q=_?1:2;q<v.length;++q){let j=v[q],Y="";j.destructorFunction===void 0?Y="u":j.destructorFunction===null?Y="n":Y="t",F.push(Y)}return F.join("")}function nr(v,_,E,C,F,q){var j=_.length;j<2&&N("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var Y=_[1]!==null&&E!==null,le=ws(_),fe=!_[0].isVoid,ye=_[0],we=_[1],Ne=[v,N,C,F,Se,ye.fromWireType.bind(ye),we?.toWireType.bind(we)],ke=2;ke<j;++ke){var $e=_[ke];Ne.push($e.toWireType.bind($e))}if(!le)for(var ke=Y?1:2;ke<_.length;++ke)_[ke].destructorFunction!==null&&Ne.push(_[ke].destructorFunction);var et=oi(_,Y,fe,q),lt=Yt[et](...Ne);return mi(v,lt)}var En=function(v,_,E,C,F,q){v>>>=0,E>>>=0,C>>>=0,F>>>=0,q>>>=0;var j=on(_,E);F=Ge(C,F),re([],[v],Y=>{Y=Y[0];var le=`constructor ${Y.name}`;if(Y.registeredClass.constructor_body===void 0&&(Y.registeredClass.constructor_body=[]),Y.registeredClass.constructor_body[_-1]!==void 0)throw new it(`Cannot register multiple constructors with identical number of parameters (${_-1}) for class '${Y.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return Y.registeredClass.constructor_body[_-1]=()=>{hn(`Cannot construct ${Y.name} due to unbound types`,j)},re([],j,fe=>(fe.splice(1,0,null),Y.registeredClass.constructor_body[_-1]=nr(le,fe,null,F,q),[])),[]})},Ir=v=>{v=v.trim();let _=v.indexOf("(");return _===-1?v:v.slice(0,_)},Eo=function(v,_,E,C,F,q,j,Y,le,fe){v>>>=0,_>>>=0,C>>>=0,F>>>=0,q>>>=0,j>>>=0;var ye=on(E,C);_=be(_),_=Ir(_),q=Ge(F,q,le),re([],[v],we=>{we=we[0];var Ne=`${we.name}.${_}`;_.startsWith("@@")&&(_=Symbol[_.substring(2)]),Y&&we.registeredClass.pureVirtualFunctions.push(_);function ke(){hn(`Cannot call ${Ne} due to unbound types`,ye)}var $e=we.registeredClass.instancePrototype,et=$e[_];return et===void 0||et.overloadTable===void 0&&et.className!==we.name&&et.argCount===E-2?(ke.argCount=E-2,ke.className=we.name,$e[_]=ke):(tr($e,_,Ne),$e[_].overloadTable[E-2]=ke),re([],ye,lt=>{var ft=nr(Ne,lt,we,q,j,le);return $e[_].overloadTable===void 0?(ft.argCount=E-2,$e[_]=ft):$e[_].overloadTable[E-2]=ft,[]}),[]})},ra=function(v,_,E){v>>>=0,_>>>=0,v=be(v),re([],[_],C=>(C=C[0],t[v]=C.fromWireType(E),[]))},nu=[],ir=[0,1,,1,null,1,!0,1,!1,1];function Ao(v){v>>>=0,v>9&&--ir[v+1]===0&&(ir[v]=void 0,nu.push(v))}var Jt={toValue:v=>(v||N(`Cannot use deleted val. handle = ${v}`),ir[v]),toHandle:v=>{switch(v){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let _=nu.pop()||ir.length;return ir[_]=v,ir[_+1]=1,_}}}},iu={name:"emscripten::val",fromWireType:v=>{var _=Jt.toValue(v);return Ao(v),_},toWireType:(v,_)=>Jt.toHandle(_),readValueFromPointer:Pe,destructorFunction:null};function Ld(v){return v>>>=0,Q(v,iu)}var To=(v,_,E)=>{switch(_){case 1:return E?function(C){return this.fromWireType(B[C>>>0])}:function(C){return this.fromWireType(K[C>>>0])};case 2:return E?function(C){return this.fromWireType(x[C>>>1>>>0])}:function(C){return this.fromWireType(w[C>>>1>>>0])};case 4:return E?function(C){return this.fromWireType(J[C>>>2>>>0])}:function(C){return this.fromWireType(H[C>>>2>>>0])};default:throw new TypeError(`invalid integer width (${_}): ${v}`)}};function Dd(v){return v===0?"object":v===1?"number":"string"}function Ud(v,_,E,C,F){v>>>=0,_>>>=0,E>>>=0,_=be(_);let q=Dd(F);switch(q){case"object":{let fe=function(){};fe.values={},Q(v,{name:_,constructor:fe,valueType:q,fromWireType:function(ye){return this.constructor.values[ye]},toWireType:(ye,we)=>we.value,readValueFromPointer:To(_,E,C),destructorFunction:null}),Li(_,fe);break}case"number":{var j={};Q(v,{name:_,keysMap:j,valueType:q,fromWireType:fe=>fe,toWireType:(fe,ye)=>ye,readValueFromPointer:To(_,E,C),destructorFunction:null}),Li(_,j),delete t[_].argCount;break}case"string":{var Y={},le={},j={};Q(v,{name:_,valuesMap:Y,reverseMap:le,keysMap:j,valueType:q,fromWireType:function(ye){return this.reverseMap[ye]},toWireType:function(ye,we){return this.valuesMap[we]},readValueFromPointer:To(_,E,C),destructorFunction:null}),Li(_,j),delete t[_].argCount;break}}}var ru=(v,_)=>{var E=_e[v];return E===void 0&&N(`${_} has unknown type ${St(v)}`),E};function Nd(v,_,E){v>>>=0,_>>>=0;var C=ru(v,"enum");switch(_=be(_),C.valueType){case"object":{var F=C.constructor,q=Object.create(C.constructor.prototype,{value:{value:E},constructor:{value:mi(`${C.name}_${_}`,function(){})}});F.values[E]=q,F[_]=q;break}case"number":{C.keysMap[_]=E;break}case"string":{C.valuesMap[_]=E,C.reverseMap[E]=_,C.keysMap[_]=_;break}}}var Fd=(v,_)=>{switch(_){case 4:return function(E){return this.fromWireType(k[E>>>2>>>0])};case 8:return function(E){return this.fromWireType(G[E>>>3>>>0])};default:throw new TypeError(`invalid float width (${_}): ${v}`)}},Od=function(v,_,E){v>>>=0,_>>>=0,E>>>=0,_=be(_),Q(v,{name:_,fromWireType:C=>C,toWireType:(C,F)=>F,readValueFromPointer:Fd(_,E),destructorFunction:null})};function Bd(v,_,E,C,F,q,j,Y){v>>>=0,E>>>=0,C>>>=0,F>>>=0,q>>>=0;var le=on(_,E);v=be(v),v=Ir(v),F=Ge(C,F,j),Li(v,function(){hn(`Cannot call ${v} due to unbound types`,le)},_-1),re([],le,fe=>{var ye=[fe[0],null].concat(fe.slice(1));return Ft(v,nr(v,ye,null,F,q,j),_-1),[]})}var zd=function(v,_,E,C,F){v>>>=0,_>>>=0,E>>>=0,_=be(_);let q=C===0,j=le=>le;if(q){var Y=32-8*E;j=le=>le<<Y>>>Y,F=j(F)}Q(v,{name:_,fromWireType:j,toWireType:(le,fe)=>fe,readValueFromPointer:he(_,E,C!==0),destructorFunction:null})},kd=(v,_,E)=>{let C=(F,q)=>{let j=0;return{next(){if(j>=F)return{done:!0};let Y=j;return j++,{value:q(Y),done:!1}},[Symbol.iterator](){return this}}};v[Symbol.iterator]||(v[Symbol.iterator]=function(){let F=this[_]();return C(F,q=>this[E](q))})},Vd=function(v,_,E,C){v>>>=0,_>>>=0,E>>>=0,C>>>=0,E=be(E),C=be(C),re([],[v,_],F=>{let q=F[0];return kd(q.registeredClass.instancePrototype,E,C),[]})};function Hd(v,_,E){v>>>=0,E>>>=0;var C=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],F=C[_];function q(j){var Y=H[j>>>2>>>0],le=H[j+4>>>2>>>0];return new F(B.buffer,le,Y)}E=be(E),Q(v,{name:E,fromWireType:q,readValueFromPointer:q},{ignoreDuplicateRegistrations:!0})}var Gd=Object.assign({optional:!0},iu);function Wd(v,_){v>>>=0,_>>>=0,Q(v,Gd)}var Xd=(v,_,E,C)=>{if(E>>>=0,!(C>0))return 0;for(var F=E,q=E+C-1,j=0;j<v.length;++j){var Y=v.codePointAt(j);if(Y<=127){if(E>=q)break;_[E++>>>0]=Y}else if(Y<=2047){if(E+1>=q)break;_[E++>>>0]=192|Y>>6,_[E++>>>0]=128|Y&63}else if(Y<=65535){if(E+2>=q)break;_[E++>>>0]=224|Y>>12,_[E++>>>0]=128|Y>>6&63,_[E++>>>0]=128|Y&63}else{if(E+3>=q)break;_[E++>>>0]=240|Y>>18,_[E++>>>0]=128|Y>>12&63,_[E++>>>0]=128|Y>>6&63,_[E++>>>0]=128|Y&63,j++}}return _[E>>>0]=0,E-F},qd=(v,_,E)=>Xd(v,K,_,E),Yd=v=>{for(var _=0,E=0;E<v.length;++E){var C=v.charCodeAt(E);C<=127?_++:C<=2047?_+=2:C>=55296&&C<=57343?(_+=4,++E):_+=3}return _},su=globalThis.TextDecoder&&new TextDecoder,au=(v,_,E,C)=>{var F=_+E;if(C)return F;for(;v[_]&&!(_>=F);)++_;return _},$d=(v,_=0,E,C)=>{_>>>=0;var F=au(v,_,E,C);if(F-_>16&&v.buffer&&su)return su.decode(v.subarray(_,F));for(var q="";_<F;){var j=v[_++];if(!(j&128)){q+=String.fromCharCode(j);continue}var Y=v[_++]&63;if((j&224)==192){q+=String.fromCharCode((j&31)<<6|Y);continue}var le=v[_++]&63;if((j&240)==224?j=(j&15)<<12|Y<<6|le:j=(j&7)<<18|Y<<12|le<<6|v[_++]&63,j<65536)q+=String.fromCharCode(j);else{var fe=j-65536;q+=String.fromCharCode(55296|fe>>10,56320|fe&1023)}}return q},Zd=(v,_,E)=>(v>>>=0,v?$d(K,v,_,E):"");function jd(v,_){v>>>=0,_>>>=0,_=be(_);var E=!0;Q(v,{name:_,fromWireType(C){var F=H[C>>>2>>>0],q=C+4,j;if(E)j=Zd(q,F,!0);else{j="";for(var Y=0;Y<F;++Y)j+=String.fromCharCode(K[q+Y>>>0])}return gi(C),j},toWireType(C,F){F instanceof ArrayBuffer&&(F=new Uint8Array(F));var q,j=typeof F=="string";j||ArrayBuffer.isView(F)&&F.BYTES_PER_ELEMENT==1||N("Cannot pass non-string to std::string"),E&&j?q=Yd(F):q=F.length;var Y=Io(4+q+1),le=Y+4;if(H[Y>>>2>>>0]=q,j)if(E)qd(F,le,q+1);else for(var fe=0;fe<q;++fe){var ye=F.charCodeAt(fe);ye>255&&(gi(Y),N("String has UTF-16 code units that do not fit in 8 bits")),K[le+fe>>>0]=ye}else K.set(F,le>>>0);return C!==null&&C.push(gi,Y),Y},readValueFromPointer:Pe,destructorFunction(C){gi(C)}})}var ou=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,Jd=(v,_,E)=>{var C=v>>>1,F=au(w,C,_/2,E);if(F-C>16&&ou)return ou.decode(w.subarray(C>>>0,F>>>0));for(var q="",j=C;j<F;++j){var Y=w[j>>>0];q+=String.fromCharCode(Y)}return q},Kd=(v,_,E)=>{if(E??(E=2147483647),E<2)return 0;E-=2;for(var C=_,F=E<v.length*2?E/2:v.length,q=0;q<F;++q){var j=v.charCodeAt(q);x[_>>>1>>>0]=j,_+=2}return x[_>>>1>>>0]=0,_-C},Qd=v=>v.length*2,ef=(v,_,E)=>{for(var C="",F=v>>>2,q=0;!(q>=_/4);q++){var j=H[F+q>>>0];if(!j&&!E)break;C+=String.fromCodePoint(j)}return C},tf=(v,_,E)=>{if(_>>>=0,E??(E=2147483647),E<4)return 0;for(var C=_,F=C+E-4,q=0;q<v.length;++q){var j=v.codePointAt(q);if(j>65535&&q++,J[_>>>2>>>0]=j,_+=4,_+4>F)break}return J[_>>>2>>>0]=0,_-C},nf=v=>{for(var _=0,E=0;E<v.length;++E){var C=v.codePointAt(E);C>65535&&E++,_+=4}return _};function rf(v,_,E){v>>>=0,_>>>=0,E>>>=0,E=be(E);var C,F,q;_===2?(C=Jd,F=Kd,q=Qd):(C=ef,F=tf,q=nf),Q(v,{name:E,fromWireType:j=>{var Y=H[j>>>2>>>0],le=C(j+4,Y*_,!0);return gi(j),le},toWireType:(j,Y)=>{typeof Y!="string"&&N(`Cannot pass non-string to C++ string type ${E}`);var le=q(Y),fe=Io(4+le+_);return H[fe>>>2>>>0]=le/_,F(Y,fe+4,le+_),j!==null&&j.push(gi,fe),fe},readValueFromPointer:Pe,destructorFunction(j){gi(j)}})}function sf(v,_,E,C,F,q){v>>>=0,_>>>=0,E>>>=0,C>>>=0,F>>>=0,q>>>=0,Le[v]={name:be(_),rawConstructor:Ge(E,C),rawDestructor:Ge(F,q),fields:[]}}function af(v,_,E,C,F,q,j,Y,le,fe){v>>>=0,_>>>=0,E>>>=0,C>>>=0,F>>>=0,q>>>=0,j>>>=0,Y>>>=0,le>>>=0,fe>>>=0,Le[v].fields.push({fieldName:be(_),getterReturnType:E,getter:Ge(C,F),getterContext:q,setterArgumentType:j,setter:Ge(Y,le),setterContext:fe})}var of=function(v,_){v>>>=0,_>>>=0,_=be(_),Q(v,{isVoid:!0,name:_,fromWireType:()=>{},toWireType:(E,C)=>{}})};function lf(v,_){v>>>=0,_>>>=0,v=Jt.toValue(v),_=Jt.toValue(_),v.set(_)}var Co=[],cf=v=>{var _=Co.length;return Co.push(v),_},uf=(v,_)=>{for(var E=new Array(v),C=0;C<v;++C)E[C]=ru(H[_+C*4>>>2>>>0],`parameter ${C}`);return E},hf=(v,_,E)=>{var C=[],F=v(C,E);return C.length&&(H[_>>>2>>>0]=Jt.toHandle(C)),F},df={},lu=v=>{var _=df[v];return _===void 0?be(v):_},ff=function(v,_,E){_>>>=0;var C=8,[F,...q]=uf(v,_),j=F.toWireType.bind(F),Y=q.map(we=>we.readValueFromPointer.bind(we));v--;var le=new Array(v),fe=(we,Ne,ke,$e)=>{for(var et=0,lt=0;lt<v;++lt)le[lt]=Y[lt]($e+et),et+=C;var ft;switch(E){case 0:ft=Jt.toValue(we).apply(null,le);break;case 2:ft=Reflect.construct(Jt.toValue(we),le);break;case 3:ft=le[0];break;case 1:ft=Jt.toValue(we)[lu(Ne)](...le);break}return hf(j,ke,ft)},ye=`methodCaller<(${q.map(we=>we.name)}) => ${F.name}>`;return cf(mi(ye,fe))};function pf(v,_){return v>>>=0,_>>>=0,v=Jt.toValue(v),_=Jt.toValue(_),v==_}function mf(v,_){return v>>>=0,_>>>=0,v=Jt.toValue(v),_=Jt.toValue(_),Jt.toHandle(v[_])}function gf(v){v>>>=0,v>9&&(ir[v+1]+=1)}function vf(v,_,E,C,F){return v>>>=0,_>>>=0,E>>>=0,C>>>=0,F>>>=0,Co[v](_,E,C,F)}function _f(v){return v>>>=0,Jt.toHandle(lu(v))}function yf(){return Jt.toHandle({})}function xf(v){v>>>=0;var _=Jt.toValue(v);Se(_),Ao(v)}function Mf(v,_,E){v>>>=0,_>>>=0,E>>>=0,v=Jt.toValue(v),_=Jt.toValue(_),E=Jt.toValue(E),v[_]=E}var bf=()=>4294901760,Sf=(v,_)=>Math.ceil(v/_)*_,wf=v=>{var _=sa.buffer.byteLength,E=(v-_+65535)/65536|0;try{return sa.grow(E),Ae(),1}catch{}};function Ef(v){v>>>=0;var _=K.length,E=bf();if(v>E)return!1;for(var C=1;C<=4;C*=2){var F=_*(1+.2/C);F=Math.min(F,v+100663296);var q=Math.min(E,Sf(Math.max(v,F),65536)),j=wf(q);if(j)return!0}return!1}var Af=(v,_)=>{if(rr)for(var E=v;E<v+_;E++){var C=Bt(E);C&&rr.set(C,E)}},rr,Tf=v=>(rr||(rr=new WeakMap,Af(0,Es.length)),rr.get(v)||0),Ro=[],Cf=()=>Ro.length?Ro.pop():Es.grow(1),Po=(v,_)=>Es.set(v,_),cu=v=>{let _=v.length;return[_%128|128,_>>7,...v]},Rf={i:127,p:127,j:126,f:125,d:124,e:111},uu=v=>cu(Array.from(v,_=>{var E=Rf[_];return E})),Pf=(v,_)=>{var E=Uint8Array.of(0,97,115,109,1,0,0,0,1,...cu([1,96,...uu(_.slice(1)),...uu(_[0]==="v"?"":_[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),C=new WebAssembly.Module(E),F=new WebAssembly.Instance(C,{e:{f:v}}),q=F.exports.f;return q},hu=(v,_)=>{var E=Tf(v);if(E)return E;var C=Cf();try{Po(C,v)}catch(q){if(!(q instanceof TypeError))throw q;var F=Pf(v,_);Po(C,F)}return rr.set(v,C),C},du=v=>{rr.delete(Bt(v)),Po(v,null),Ro.push(v)};if(na(),Qe(),t.noExitRuntime&&(We=t.noExitRuntime),t.print&&(m=t.print),t.printErr&&(S=t.printErr),t.wasmBinary&&(M=t.wasmBinary),t.arguments&&(l=t.arguments),t.thisProgram&&(c=t.thisProgram),t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();t.addFunction=hu,t.removeFunction=du;var fu,Io,gi,If,Lf,sa,Es;function Df(v){fu=v.L,Io=v.N,gi=v.O,If=sa=v.J,Lf=Es=v.M}var Uf={q:me,C:ae,l:Ie,x:Ce,F:Ue,i:Di,k:En,a:Eo,I:ra,D:Ld,A:Ud,z:Nd,w:Od,c:Bd,j:zd,n:Vd,d:Hd,o:Wd,E:jd,s:rf,m:sf,h:af,G:of,r:lf,g:ff,b:Ao,p:pf,H:mf,y:gf,f:vf,t:_f,u:yf,e:xf,v:Mf,B:Ef};function Nf(v){v=Object.assign({},v);var _=C=>F=>C(F)>>>0,E=C=>()=>C()>>>0;return v.L=_(v.L),v.N=_(v.N),v._emscripten_stack_alloc=_(v._emscripten_stack_alloc),v.emscripten_stack_get_current=E(v.emscripten_stack_get_current),v}function Ff(){pe();function v(){t.calledRun=!0,!T&&(Ee(),I?.(t),t.onRuntimeInitialized?.(),Ve())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),v()},1)):v()}var sr;return sr=await st(),Ff(),ee?e=t:e=new Promise((v,_)=>{I=v,R=_}),e}var md=Z_;var ho=class extends us{constructor(){super();let e=new _r;e.deleteAttribute("uv");let t=new yr({side:pn}),n=new yr,r=new so(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Dt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Dt(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Dt(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new Dt(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Dt(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let u=new Dt(e,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let h=new Dt(e,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let f=new Dt(e,_s(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new Dt(e,_s(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let g=new Dt(e,_s(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let y=new Dt(e,_s(43));y.position.set(-.462,8.89,14.52),y.scale.set(4.38,5.441,.088),this.add(y);let p=new Dt(e,_s(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let m=new Dt(e,_s(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function _s(i){let e=new qn;return e.color.setScalar(i),e}globalThis.solarCamera=function(i,e,t,{min:n=.4,max:r=4,low:s=-1.42,high:o=1.42,joint:a,pan:l,home:c}={}){let u=(L,I,R)=>Math.max(I,Math.min(L,R)),h=e.active,f=!1,d=null,g=null,y=0,p=1,m,S=()=>{let[L,I]=h.values();return L&&I?Math.hypot(L.x-I.x,L.y-I.y):0},M=()=>{f=!1,h.clear(),d=g=null,i.style.cursor="grab",t()};i.style.touchAction="none",i.style.cursor="grab",i.addEventListener("pointerdown",L=>{L.button===2||h.size>=2||(i.setPointerCapture(L.pointerId),h.set(L.pointerId,{x:L.clientX,y:L.clientY}),i.style.cursor="grabbing",h.size===2?(f=!0,g=d=null,y=S(),p=e.magnify):g={x:L.clientX,y:L.clientY,t:L.timeStamp})}),i.addEventListener("pointermove",L=>{let I=h.get(L.pointerId);if(!I)return;let R=L.clientX,B=L.clientY,K=R-I.x,x=B-I.y;if(h.set(L.pointerId,{x:R,y:B}),f){if(h.size<2)return;if(l&&(e.panX=u(e.panX+K/2,-i.clientWidth*.75,i.clientWidth*.75),e.panY=u(e.panY+x/2,-i.clientHeight*.75,i.clientHeight*.75)),y<12){y=S(),p=e.magnify;return}e.magnify=u(p*S()/y,n,r)}else{g&&Math.hypot(R-g.x,B-g.y)>6&&(g=d=null);let w=a?.();if(w&&w!=="camera"){let J=document.querySelector('[data-joint="'+w+'"]');J&&(J.value=String(+J.value+(K-x)*.5),J.dispatchEvent(new Event("input",{bubbles:!0})))}else if(l&&(L.buttons===4||L.shiftKey||e.fixed))e.panX=u(e.panX+K,-i.clientWidth*.75,i.clientWidth*.75),e.panY=u(e.panY+x,-i.clientHeight*.75,i.clientHeight*.75);else{let J=u(2.6/Math.max(1,i.clientWidth),.003,.007);e.yaw-=u(K,-60,60)*J,e.pitch=u(e.pitch+u(x,-60,60)*J,s,o)}}t()});function T(L){h.delete(L.pointerId)&&(L.type==="pointerup"&&g&&!f&&L.timeStamp-g.t<230&&Math.hypot(L.clientX-g.x,L.clientY-g.y)<7?d&&L.timeStamp-d.t<300&&Math.hypot(g.x-d.x,g.y-d.y)<24?(c?.(),d=null):d=g:d=null,g=null,h.size||(f=!1,i.style.cursor="grab"),t())}for(let L of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(L,T);return window.addEventListener("blur",M),i.addEventListener("wheel",L=>{L.preventDefault(),e.wheeling=!0,clearTimeout(m),m=setTimeout(()=>{e.wheeling=!1,t()},140),e.magnify=u(e.magnify*Math.exp(-u(L.deltaY,-240,240)*.0012),n,r),t()},{passive:!1}),window.ResizeObserver?(e.observer=new ResizeObserver(()=>t()),e.observer.observe(i)):window.addEventListener("resize",t),e};function gd(i,e){let t={active:new Map,pending:0};function n(){t.pending||(t.pending=requestAnimationFrame(()=>{t.pending=0,e(t)}))}return t.home=()=>{Object.assign(t,{yaw:-.77,pitch:.92,magnify:1,panX:0,panY:0}),n()},t.home(),globalThis.solarCamera(i,t,n,{low:.18,high:1.55,min:.32,max:8,pan:!0,home:t.home}),i.addEventListener("keydown",r=>{r.key==="0"&&t.home(),["+","-"].includes(r.key)&&(t.magnify=Math.max(.32,Math.min(8,t.magnify*(r.key==="+"?1.2:.83)))),n()}),t}var Yn=i=>new W(...i),lx=new W(0,1,0),cx=2*Math.PI,vd=(i,e,t)=>Math.max(e,Math.min(i,t));function j_(i,e,t,n,r,s,o){let a=Rs(e,o),l=new Uint8Array(t*t),c=new Uint8Array(t*t),u=t/n;for(let[h,f,d]of a){if(f<=0){for(let g=0;g<l.length;g++)l[g]++;continue}c.fill(0);for(let{points:g,indices:y}of i){let p=new Float32Array(g.length);for(let m=0;m<g.length;m+=3)p[m]=(g[m]-g[m+1]*h/f-r)*u+t/2,p[m+1]=(g[m+2]-g[m+1]*d/f-s)*u+t/2;for(let m=0;m<y.length;m+=3){let S=3*y[m],M=3*y[m+1],T=3*y[m+2];p[S+1]>p[M+1]&&([S,M]=[M,S]),p[M+1]>p[T+1]&&([M,T]=[T,M]),p[S+1]>p[M+1]&&([S,M]=[M,S]);let L=p[S+1],I=p[M+1],R=p[T+1];if(!(R<=0||L>=t||L===R))for(let B=Math.max(0,Math.ceil(L-.5));B<Math.min(t,R-.5);B++){let K=B+.5,x=K<I?S:M,w=K<I?M:T,J=p[S]+(K-L)*(p[T]-p[S])/(R-L),H=p[x]+(K-p[x+1])*(p[w]-p[x])/(p[w+1]-p[x+1]),k=Math.max(0,Math.ceil(Math.min(J,H)-.5)),G=Math.min(t,Math.ceil(Math.max(J,H)-.5));k<G&&c.fill(1,B*t+k,B*t+G)}}}for(let g=0;g<l.length;g++)l[g]+=c[g]}return l}function jc(i,e=.34,t=.76){return new yr({color:i,roughness:e,metalness:t,side:xn})}function Jc(i){for(let e of[...i.children])e.geometry?.dispose(),e.material?.dispose(),i.remove(e)}function fo(i,e,t,n){let r=new Dt(e,t);return r.position.copy(Yn(n)),i.add(r),r}function J_(i){let e=i.geometry,t=e.attributes.position.clone().applyMatrix4(i.matrixWorld).array;return{points:t,indices:e.index?.array||Uint32Array.from({length:t.length/3},(n,r)=>r),color:i.material.color}}function _d(i){let e=new us,t=new ls(-1,1,1,-1,.01,1e4),n,r;if(i.getContext("webgl2",{antialias:!0,preserveDrawingBuffer:!0})){n=new Ja({canvas:i,antialias:!0,preserveDrawingBuffer:!0});let Oe=new ho,st=new cs(n);e.environment=st.fromScene(Oe,.04).texture,Oe.dispose(),st.dispose(),e.environmentIntensity=.75,n.toneMapping=Dc,n.toneMappingExposure=1.04}else r=i.getContext("2d");let s=new io(16775404,9008482,.9),o=new Js(16770747,3),a=new Js(13891327,2.4);a.position.set(-1,1,-2);let l=new ci,c=new ci,u=new ci;e.add(l,c,u,s,o,a);let h=document.createElement("canvas");h.width=h.height=512;let f=new Zs(h);f.colorSpace=Bn;let d=new qn({map:f,side:xn,toneMapped:!1}),g=jc(8873025),y,p,m,S=!1,M=document.createElement("canvas"),T=M.getContext("2d"),L=i.clientWidth<500?1152:1536,I=L;M.width=M.height=I;let R=new Zs(M);R.colorSpace=Bn,R.anisotropy=4;let B=fo(e,new os(1,1),new qn({map:R,toneMapped:!1,side:xn}),[0,0,0]);B.rotation.x=-Math.PI/2,e.background=new _t(1449504);let K=gd(i,He),x,w,J,H,k,G="scene",V=[],se=new W,ee=150,Ae,pe,Ee,Ve,Xe=!1,ie,ce=12683846,ge=1516327;function Me(Oe,st,ze){J=Oe,H=st,ie=ze,Jc(l);let U=new bn;U.setAttribute("position",new Mn(st.points,3)),U.setIndex(new Mn(st.indices,1));let xt=U.toNonIndexed();xt.computeVertexNormals(),U.dispose();let at=new _t(ze),nt=[],Ze=xt.attributes.position;for(let We=0;We<Ze.count;We+=3){let P=[We,We+1,We+2].every(Z=>Math.hypot(Ze.getY(Z),Ze.getZ(Z))>Oe.radius*.998)||[We,We+1,We+2].every(Z=>Math.abs(Ze.getX(Z))>Oe.length/2-.001)||[We,We+1,We+2].every(Z=>Ze.getY(Z)<.001),b=at.clone().multiplyScalar(P?1.38:.055);for(let Z=0;Z<3;Z++)nt.push(b.r,b.g,b.b)}xt.setAttribute("color",new tn(nt,3));let ut=jc(16777215,.34,.54);ut.vertexColors=!0,ut.envMapIntensity=.48,fo(l,xt,ut,[0,0,0])}function qe(Oe,st,ze,U){(st!==H||ie!==U.finish)&&Me(Oe,st,U.finish),k=ze,k.references=U.references,G=U.view,K.fixed=G==="shadow"||G==="sun",Xe=U.explode,Jc(u);let xt=Oe.radius,at=Oe.length,nt=[[1,0,0],[0,1,0],[0,0,1]].map(re=>Yn(ze.forward(re)));l.quaternion.setFromRotationMatrix(new Vt().makeBasis(...nt));let Ze=nt[0].y>=0?-1:1,ut=Math.min(...[0,1].map(re=>re*nt[1].y))-Math.abs(nt[2].y),We=JSON.stringify([U.receiver,nt,at]);if(S=U.follow,m!==We&&(p&&e.remove(p),y?.dispose(),p=null,y=uo(U.receiver,Oe,ze),m=We,y)){let re=be=>ze.inverse(be);(y.vertices.some(be=>{let[it,N,ve]=re(be);return Math.abs(it)<at/2&&N>=0&&Math.hypot(N,ve)<xt})||U.receiver.r<=xt&&["coax","spiral"].includes(U.receiver.kind))&&(y.warning="Posible intersecci\xF3n con el cuerpo. Revisa las holguras."),p=new Dt(y.g,[d,g]),e.add(p),g.color.set({Cer\u00E1mica:15851448,Lat\u00F3n:12158786,Madera:7815977,Aluminio:8426388}[U.receiver.material]),g.transparent=d.transparent=U.receiver.finish==="Transl\xFAcido",g.opacity=d.opacity=g.transparent?.65:1,g.roughness=U.receiver.finish==="Mate"?.84:.32,g.metalness=U.receiver.material==="Cer\xE1mica"?.05:.52}let P=JSON.stringify([nt,at,xt,U.post,U.gap,U.lift,U.lat,U.polar.forward([1,0,0]),U.receiver,U.mounts,U.indexAngle,Xe]);if(P!==w){if(Jc(c),x=ad(qc(U.lib,Oe,U.gap,U.post+U.lift,0,U.lat,!1,U.indexAngle),Oe,ze,U.polar,U.lat),y&&U.mounts){try{od(U.lib,x,y)}catch(re){x.mountError=re.message}x.mounts?.length!==2&&(y.warning="Apoyos incompletos. Ajusta la posici\xF3n o la elevaci\xF3n antes de fabricar.")}for(let re of x.parts){let Ie=new bn;Ie.setAttribute("position",new tn(re.mesh.vertices.flat(),3)),Ie.setIndex(re.mesh.faces.flat());let be=Ie.toNonIndexed();be.computeVertexNormals(),Ie.dispose();let it={Lat\u00F3n:ce,Aluminio:4612959,Bronce:11959875,Acero:11188412}[re.material]||ge;fo(c,be,jc(it),re.dir.map(N=>Xe?N*9:0))}w=P}let b=Yn([0,x.H+8,0]);c.position.copy(b),pe=b.clone().add(Yn(x.center));let Z=pe.y;if(l.position.copy(pe),p&&(p.position.copy(pe),Xe&&(p.position.z+=xt*2)),Xe&&l.position.addScaledVector(nt[0],10),o.position.copy(Yn(ze.world)).multiplyScalar(200),o.intensity=ze.alt>0?3.5:0,e.updateMatrixWorld(!0),V=[...l.children,...c.children].map(J_),p){let re=p.geometry.attributes.position.clone().applyMatrix4(p.matrixWorld).array;V.push({points:re,indices:p.geometry.index.array,color:g.color,wall:!0}),dd(y,V,ze,pe,h,U.fast),f.needsUpdate=!0}let ue=Yn(ze.world),me=re=>re.clone().addScaledVector(ue,-re.y/ue.y);Ae=ze.alt>.5?me(pe):new W;let ae=new ii;for(let re of[pe,Ae,new W,b])ae.expandByPoint(re);let Le=new ii;for(let re of[-at/2,at/2])for(let Ie of[-xt,xt]){let be=pe.clone().addScaledVector(nt[0],re).addScaledVector(nt[2],Ie);ae.expandByPoint(be),ae.expandByPoint(be.clone().addScaledVector(nt[1],xt)),ze.alt>2&&Le.expandByPoint(me(be))}ze.alt>2&&ae.union(Le),se=ae.getCenter(new W);let Se=ae.getSize(new W);if(ee=Math.max(Se.x,Se.z,Se.y,at)*1.09,G==="detail"&&(se=pe.clone().addScaledVector(nt[1],xt*.4),ee=at*1.1),G==="shadow"&&ze.alt>2){se=Ae.clone();let re=Le.getSize(new W);ee=Math.max(re.x,re.z,xt*2)*1.12}if(Ve=se.clone(),Ve.y=0,Ee=ee*2.45,G==="scene"&&(se=pe.clone().multiplyScalar(.5),ee=Math.max(at*2,Z*2),Ve=se.clone(),Ve.y=0,Ee=Math.max(ee*3.2,...ze.references.filter(re=>re.alt>=12).map(re=>2.35*(Z+at/2+xt)/re.world[1]))),G==="scene"&&S&&!p&&ze.alt>0&&(Ve.copy(Ae).multiplyScalar(.5),Ve.y=0,Ee=Math.max(Ee,2.4*Ae.length()+at*2),ee=Math.max(ee,Ae.length())),G==="scene"&&p&&(Ee=Math.max(Ee,Math.max(...y.vertices.map(re=>Yn(re).length()))*3)),U.rays&&ze.alt>0&&!Xe){let re=0,Ie=0;for(let be of Oe.cells){let it=ar(Oe,be,ze.local);if(it.open?re>=16:Ie>=5)continue;it.open?re++:Ie++;let N=pe.clone().add(Yn(ze.forward([be.x,0,be.z]))),ve=it.open&&y?.trace(N.clone().sub(pe),ue.clone().negate()),Q=ve?ve.point.clone().add(pe):it.open?me(N):N,he=N.clone().addScaledVector(ue,it.open?xt*2.35:it.end/Math.max(.001,ze.local[1])),Ce=new eo(new bn().setFromPoints([he,Q]),new $s({color:it.open?16760392:16736328,transparent:!0,opacity:.8,depthTest:!1}));Ce.renderOrder=5,u.add(Ce),it.open&&fo(u,new to(.31,8,6),new qn({color:16757557}),Q)}}let Pe=U.fast;I=Pe?Math.round(L*2/3):L,M.width!==I&&(R.dispose(),M.width=M.height=I);let ht=Pe?1:7,_e=ze.alt>0?j_(V,ze.world,I,Ee,Ve.x,Ve.z,ht):null,Fe=T.createImageData(I,I),rt=Fe.data,Ke=327;for(let re=0;re<I*I;re++){let Ie=re%I/I-.5,be=Math.floor(re/I)/I-.5;Ke=Ke*16807%2147483647;let it=(Ke/2147483647*7-3.5)*vd((.5-Math.max(Math.abs(Ie),Math.abs(be)))*22,0,1),N=_e?1-_e[re]/ht:0,ve=(_e?1:0)+vd((.5-Math.max(Math.abs(Ie),Math.abs(be)))*22,0,1)*(N-(_e?1:0)+.012*Math.sin(75*Ie+12*be));rt[4*re]=38+190*ve+it,rt[4*re+1]=42+171*ve+it,rt[4*re+2]=41+143*ve+it,rt[4*re+3]=255}return T.putImageData(Fe,0,0),R.wrapS=R.wrapT=Ei,B.position.copy(Ve),B.scale.set(Ee,Ee,1),e.background.set(ze.alt>0?14996920:2501161),R.needsUpdate=!0,He(),{receptor:y,height:Z,check:y&&!U.fast?vs(y,Oe,ze):null}}function He(){if(!J||!i.clientWidth||!i.clientHeight)return;if(G==="flat"&&y){let ae=document.getElementById("unfold");ae.width=h.width,ae.height=h.height,ae.getContext("2d").drawImage(h,0,0),ae.style.aspectRatio=y.width+"/"+y.height;return}let Oe=i.clientWidth,st=i.clientHeight,ze=Oe/st,{yaw:U,pitch:xt}=K,at=new W(Math.sin(U)*Math.cos(xt),Math.sin(xt),Math.cos(U)*Math.cos(xt));G==="shadow"&&at.set(0,1,1e-5),G==="sun"&&(at=Yn(k.world)),B.visible=G!=="sun",t.up.set(0,1,0),G==="shadow"&&t.up.set(...J.seasonal?[-1,0,0]:[0,0,-1]),t.position.copy(se).addScaledVector(at,ee*3),t.lookAt(se),t.updateMatrixWorld();let nt=new ii,Ze=new W,ut=Yn(k.world),We=ae=>nt.expandByPoint(ae.clone().applyMatrix4(t.matrixWorldInverse));for(let ae of V.slice(0,G==="detail"||G==="shadow"?1:V.length)){let Le=ae.points;for(let Se=0;Se<Le.length;Se+=3)Ze.fromArray(Le,Se),G!=="shadow"&&We(Ze),G==="shadow"&&k.alt>2&&We(Ze.addScaledVector(ut,-Ze.y/ut.y))}if(G==="scene"&&!p)for(let ae of S?[k]:k.references.slice(0,1)){if(ae.alt<=(S?0:12))continue;let Le=Yn(ae.world),Se=V[0].points;for(let Pe=0;Pe<Se.length;Pe+=3)Ze.fromArray(Se,Pe),We(Ze.addScaledVector(Le,-Ze.y/Math.max(Le.y,.045)))}nt.isEmpty()&&We(se);let P=nt.getSize(new W),b=nt.getCenter(new W),Z=Math.max(J.radius*1.6,P.x/ze,P.y)*1.09/K.magnify,ue=b.x-K.panX*Z/st,me=b.y+K.panY*Z/st;if(Object.assign(t,{left:ue-Z*ze/2,right:ue+Z*ze/2,top:me+Z/2,bottom:me-Z/2}),t.updateProjectionMatrix(),t.updateMatrixWorld(),p&&(p.visible=G!=="shadow"),l.visible=c.visible=G!=="shadow",u.visible=G==="scene",n)n.setPixelRatio(K.active.size?1:Math.min(devicePixelRatio,2)),n.setSize(Oe,st,!1),n.render(e,t);else{i.width=Oe,i.height=st;let ae=re=>{let Ie=re.project(t);return[(1+Ie.x)*Oe/2,(1-Ie.y)*st/2,Ie.z]},Le=(re,Ie)=>ae(Ve.clone().add(new W(re,0,Ie))),[Se,Pe]=Le(-Ee/2,-Ee/2),[ht,_e]=Le(Ee/2,-Ee/2),[Fe,rt]=Le(-Ee/2,Ee/2);if(r.fillStyle=k.alt>0?"#e4d5b8":"#262a29",r.fillRect(0,0,Oe,st),r.save(),r.setTransform(ht-Se,_e-Pe,Fe-Se,rt-Pe,Se,Pe),B.visible&&r.drawImage(M,0,0,1,1),r.restore(),G==="shadow")return;let Ke=[];for(let{points:re,indices:Ie,color:be,wall:it}of V){let N=[];for(let ve=0;ve<re.length;ve+=3)N.push(ae(new W().fromArray(re,ve)));for(let ve=0;ve<Ie.length;ve+=3){let[Q,he,Ce]=[N[Ie[ve]],N[Ie[ve+1]],N[Ie[ve+2]]];if((he[0]-Q[0])*(Ce[1]-Q[1])>(Ce[0]-Q[0])*(he[1]-Q[1]))continue;let Ue=new wi(...[0,1,2].map(dt=>new W().fromArray(re,Ie[ve+dt]*3))).getNormal(new W);if(it&&ve<y.inner.length*3){let dt=y.g.attributes.uv,Ut=[Ie[ve],Ie[ve+1],Ie[ve+2]].map(Gt=>[dt.getX(Gt)*512,(1-dt.getY(Gt))*512]);Ke.push([Q,he,Ce,Q[2]+he[2]+Ce[2],Ut]);continue}Ke.push([Q,he,Ce,Q[2]+he[2]+Ce[2],(re===V[0].points?new _t(ie):be.clone()).multiplyScalar(.45+Math.max(0,Ue.dot(Yn(k.world)))).getStyle()])}}for(let[re,Ie,be,,it]of Ke.sort((N,ve)=>ve[3]-N[3])){if(Array.isArray(it)){let Ut=function(zt){let vn=((Ie[zt]-re[zt])*(Ue-ve)-(be[zt]-re[zt])*(he-ve))/dt,Jn=((be[zt]-re[zt])*(Q-N)-(Ie[zt]-re[zt])*(Ce-N))/dt;return[vn,Jn,re[zt]-vn*N-Jn*ve]},[[N,ve],[Q,he],[Ce,Ue]]=it,dt=(Q-N)*(Ue-ve)-(Ce-N)*(he-ve),Gt=Ut(0),yt=Ut(1);r.save(),r.beginPath(),r.moveTo(re[0],re[1]),r.lineTo(Ie[0],Ie[1]),r.lineTo(be[0],be[1]),r.closePath(),r.clip(),r.setTransform(Gt[0],yt[0],Gt[1],yt[1],Gt[2],yt[2]),r.drawImage(h,0,0),r.restore();continue}r.fillStyle=r.strokeStyle=it,r.lineWidth=.55,r.beginPath(),r.moveTo(...re.slice(0,2)),r.lineTo(...Ie.slice(0,2)),r.lineTo(...be.slice(0,2)),r.closePath(),r.fill(),r.stroke()}if(u.visible)for(let re of u.children.filter(Ie=>Ie.isLine)){let Ie=re.geometry.attributes.position;r.strokeStyle=re.material.color.getStyle(),r.beginPath();for(let be=0;be<2;be++)r.lineTo(...ae(new W().fromBufferAttribute(Ie,be)).slice(0,2));r.stroke()}}}return{update:qe,state:K,draw:He,webgl:!!n,get kit(){return x},get receiver(){return y},surface:h}}var yd=["Hora en la sombra","Elige Aplicar 10:00 \u2013 16:00. Con intervalos de 20 minutos se tallan 19 estados, incluidos ambos extremos. La hora central es 13:00 solar. Selecciona Sombra y compara las 12:00, las 12:10 y las 12:20. Las transiciones pueden perder segmentos.","Declinaci\xF3n de dise\xF1o fija la \xE9poca de tallado. Aplicar 10:00 \u2013 16:00 la toma de la fecha elegida, restablece la ranura proporcional al di\xE1metro y ajusta la inclinaci\xF3n entre el centro y los extremos. Ajustar a la fecha mueve solo el soporte. Un cambio de estaci\xF3n puede exigir otra pieza. Para personalizar la ventana usa centro \xB1 (estados \u2212 1) \xD7 intervalo / 2. Admite un m\xE1ximo de ocho horas. Los estados son impares. Para hacer m\xE1s peque\xF1o el cuerpo prueba Optimizar tama\xF1o e intervalo. Compara di\xE1metros y ranuras conservando el horario, penaliza intervalos largos y tabiques inferiores a 0,35 mm quedan excluidos. Verifica la propuesta con Evaluar dise\xF1o.","Si aparecen cifras incompletas, pausa en una hora tallada y comprueba la declinaci\xF3n. En el v\xEDdeo de Mojoptix (13 min 30 s) la mesa recibe el dibujo dentro de la sombra. Empieza con la mesa y compara despu\xE9s con Eclipse."];var xd=["Secuencia de luz","Usa el ejemplo del sol o carga un v\xEDdeo local. Se extrae una muestra del centro de cada tramo del clip y se convierte en una matriz de 24 \xD7 16 celdas con umbral de luminancia del 50 %. El eje temporal de reproducci\xF3n es la hora solar.","Para empezar configura cinco estados y un clip con un c\xEDrculo blanco que cruza un fondo negro. Compara el primer y \xFAltimo estado. Si cambias la cantidad de estados tras importar, se reutilizan las muestras m\xE1s cercanas. Vuelve a importar para muestrear el original. Guarda JSON para conservar las matrices.","Si la secuencia salta, reduce la duraci\xF3n o usa menos movimiento entre muestras. La velocidad de Play cambia el tiempo de ensayo, no los canales."];var Md=["Im\xE1genes por orientaci\xF3n","Selecciona im\xE1genes en el orden de lectura. El navegador ajusta cada una a 24 \xD7 16 celdas sin deformarla y a\xF1ade fondo negro. La luz pasa por las zonas claras. Una silueta simple da mejor resultado que una fotograf\xEDa con tonos medios.","Prueba tres estados y tres im\xE1genes de luna creciente, llena y menguante. Compara sus contornos en Sombra. Si se repiten dibujos, comprueba el n\xFAmero de originales. Si se mezclan, aumenta el intervalo o reduce el ancho de ranura. Conserva los originales aparte del JSON.","Si el contorno desaparece, prueba una imagen binaria sin transparencias. A\xEDsla una celda con la inspecci\xF3n y observa qu\xE9 estado la ilumina."];var bd=["Versos que aparecen al Sol","Escribe un verso por l\xEDnea, hasta 18 caracteres. Cada l\xEDnea se rasteriza en 14 filas. Cuando se acaban los versos, el ciclo vuelve al primero. La tipograf\xEDa y la longitud del verso m\xE1s largo determinan el tama\xF1o de la matriz.","Prueba tres l\xEDneas cortas con tres estados. Avanza por los botones horarios y comprueba los huecos de las letras en Sombra. Si desaparecen trazos finos, compara Serif y Sans, reduce el texto o ampl\xEDa el di\xE1metro. Revisa las letras tras exportar, especialmente sus centros.","Si dos letras se unen, acorta el verso y comprueba los blancos entre trazos antes de fabricar. Compara los extremos del programa."];var Sd=["Estaciones y declinaci\xF3n","En este taller el cuerpo gira 90\xB0 para seleccionar por declinaci\xF3n. Comprueba los accesos de marzo, junio, septiembre y diciembre al mediod\xEDa solar. Los tres motivos representan aproximadamente \u221223\xB0, 0\xB0 y +23\xB0. La misma declinaci\xF3n puede repetirse en dos fechas.","Prueba junio y diciembre en Zaragoza y despu\xE9s en Buenos Aires. La altura cambia con la latitud y la estaci\xF3n. La gr\xE1fica compara el motivo estacional a lo largo del d\xEDa, aunque la referencia de lectura es el mediod\xEDa. Para calibrar, nivela la mesa y comprueba el motivo de un equinoccio.","Si dos fechas dan una lectura parecida, compara sus declinaciones a la misma hora solar. Cerca del solsticio la declinaci\xF3n var\xEDa lentamente."];var K_={digital:yd,video:xd,picture:Md,poem:bd,calendar:Sd};function wd(i,e,t){let[n,r,s,o]=K_[e];i.querySelector("h2").textContent=t+" \xB7 Manual",i.querySelector("ol").insertAdjacentHTML("beforebegin",`<div class="folio"><em>${t}\u3000 /\u3000 Cuaderno de campo</em><strong>${n}</strong>${SunIdentity.icon(e)}\u300001 \xB7 Luz\u3000 02 \xB7 Ajuste\u3000 03 \xB7 Lectura</div>
 <h3>01\u3000Principio de funcionamiento</h3><p>${{digital:"Cada punto de una cifra recibe luz a trav\xE9s de uno o varios conductos oblicuos. La salida com\xFAn hace de p\xEDxel. Para una profundidad y, el centro del canal se desplaza y \xB7 tan \u03B8. Dos instantes separados 20 min difieren 5\xB0 en \xE1ngulo horario. Si sus t\xFAneles se comunican puede aparecer una cifra fantasma. </p><p>El conjunto doble repite el barrido tras un giro polar de 90\xB0 y muestra dos bancos simult\xE1neos. Lee el izquierdo antes del giro y el derecho despu\xE9s. </p><p>Full Day conserva una orientaci\xF3n fija y pierde contraste al acercarse a los extremos.",video:"Una animaci\xF3n solar codifica el tiempo en direcciones. El fotograma k corresponde al \xE1ngulo horario H\u2080 + k \u0394t / 4 en grados, con \u0394t en minutos. Los p\xEDxeles blancos de cada instante abren t\xFAneles. Si la distancia entre centros a la entrada es menor que el ancho de ranura, los fotogramas se mezclan. La velocidad aparente real depende del Sol.",picture:"Se umbraliza la luminancia. Cada celda blanca pide un rayo que una su salida con el Sol a la hora asignada. La uni\xF3n de las perforaciones forma un s\xF3lido \xFAnico. Al alejar la pantalla, la penumbra del disco solar crece aproximadamente 0,0093 mm por mm de distancia. Prueba siluetas de bordes anchos.",poem:"Los glifos se rasterizan en una matriz. Las columnas quedan separadas por tabiques y cada fila selecciona luz seg\xFAn la pendiente del conducto. Un trazo de un p\xEDxel puede desaparecer por suciedad o subexposici\xF3n. Deja una celda oscura entre letras y comprueba el centro y ambos extremos del verso.",calendar:"La rotaci\xF3n de un cuarto de vuelta cambia la selecci\xF3n horaria por selecci\xF3n de declinaci\xF3n. Al mediod\xEDa solar se comparan tres direcciones pr\xF3ximas a \u221223,44\xB0, 0\xB0 y +23,44\xB0. Dos d\xEDas con declinaci\xF3n semejante no se distinguen. En el hemisferio sur se invierte la interpretaci\xF3n estacional."}[e]}</p><h3>02\u3000Ajuste y ensayo</h3><p>${r}</p><p>${s}</p><p><strong>Comprobaci\xF3n</strong> \xB7 ${o}</p>
 <h3>03\u3000Del Sol a la lectura</h3><p>El Sol cambia de direcci\xF3n 15\xB0 por hora solar. Mueve la hora para ver c\xF3mo cambia el \xE1ngulo de entrada. El dibujo representa el \xE1ngulo horario, no la altura del Sol.</p>
 <p>Elige el instrumento en la barra superior. Ajusta la ubicaci\xF3n y la fecha, pulsa Play y pausa para inspeccionar una hora. Seguir sombra adapta el encuadre. Desact\xEDvalo para mantener la c\xE1mara fija. Cambia de instrumento despu\xE9s de guardar el dise\xF1o.</p>
 <label>Hora solar del ejemplo <b id="solarExample">12 h \xB7 0\xB0</b><input type="range" min="6" max="18" value="12" step=".5" id="hourDemo"></label>
 <svg viewBox="0 0 300 94" aria-label="\xC1ngulo horario respecto al mediod\xEDa"><path d="M66 88a84 84 0 0 1 168 0M150 4V88" stroke="#74938b" fill="none"/><g id="demoRay" stroke="#efbd72"><path d="M150 88V12" stroke-width="2"/><circle cx="150" cy="12" r="6" fill="#efbd72"/></g></svg>
 <p>Cada hora desplaza el \xE1ngulo horario 15\xB0. El esquema muestra ese \xE1ngulo, no la altura sobre el horizonte.</p>
 <h3>Elegir una superficie</h3><p>Empieza sin pared. Eclipse sigue el eje del gnomon y mantiene el radio transversal. \xC1gora es una pared vertical curva. El plano sirve para una direcci\xF3n concreta. La esfera es c\xF3ncava en dos ejes y Nautilus aumenta el radio a lo largo del arco. Una apertura excesiva puede tapar el Sol. Prueba primero 135\xB0.</p>
 <p>Regula la elevaci\xF3n para dejar sitio bajo el cuerpo y revisa el m\xEDnimo autom\xE1tico. Compara los rayos interceptados y el mapa desplegado en varias horas. El optimizador usa muestras y no comprueba el anclaje mec\xE1nico. El SVG representa coordenadas de superficie, aproximadas en esfera y espiral. Exporta la pared aparte y dise\xF1a sus fijaciones. El acabado es visual.</p>
 <svg role="img" aria-label="Secci\xF3n del cuerpo con un rayo que cruza el canal y otro que choca contra la pared" viewBox="0 0 360 155">
 <rect width="360" height="155" rx="12" fill="#11191c"/>
 <path d="M66 98 A85 85 0 0 1 236 98Z" fill="#45605c"/>
 <path d="M110 15L150 98H166L126 15" fill="#11191c"/>
 <path stroke="#edc489" stroke-width="3" d="M114 7L178 140M169 134l9 6 1-10"/>
 <path stroke="#ff857c" stroke-width="3" d="M167 6L139 43m-5-5 10 10m0-10-10 10"/>
 <path stroke="#b3bfc1" d="M10 142H350"/>
 <g font-size="12" fill="#f3f4ed"><text x="12" y="21">Entrada</text><text x="242" y="46">Pared</text><text x="242" y="91">Salida</text><text x="194" y="132">Luz en la mesa</text></g></svg>
 <h3>Orientaci\xF3n y ajuste</h3>`),i.insertAdjacentHTML("beforeend",`<h3>03\u3000Recorrido y lectura</h3><p>El Sol recorre 15\xB0 por hora solar. El \xE1ngulo horario es (minutos solares \u2212 720) / 4 grados. La altura h cumple sen h = sen \u03C6 sen \u03B4 + cos \u03C6 cos \u03B4 cos H, con latitud \u03C6, declinaci\xF3n \u03B4 y \xE1ngulo H. Los l\xEDmites son el cruce geom\xE9trico del horizonte, al minuto. La hora civil incorpora longitud, ecuaci\xF3n del tiempo y zona horaria.</p>
 <p>Simular avanza hasta el ocaso a la velocidad elegida. En equipos lentos puede saltar fotogramas. Si la sombra sale del encuadre fijo, elige Sombra. Por debajo de 2\xB0 puede quedar fuera de la mesa. Usa Detalle para ver el cuerpo y \u27F2 para restablecer la c\xE1mara.</p>
 <h3>C\xF3mo interpretar la gr\xE1fica</h3><p>La franja de fondo marca el programa. Las barras verdes indican transmisi\xF3n media, las marcas rojas la mayor fuga. La banda inferior resume el diagn\xF3stico. Clara exige se\xF1al \u2265 60 %, diferencia con fuga \u2265 45 puntos y ninguna celda perdida o intrusa al umbral del 25 %. Fuera del programa, cualquier luz atravesando las celdas se eval\xFAa como fuga, salvo en el calendario.</p>
 <p>La gr\xE1fica usa el centro de cada celda. Pulsa en ella y pausa para muestrear cinco puntos por celda y siete direcciones solares. Inspecci\xF3n de canales permite cegar una celda y comprobar c\xF3mo cambia la proyecci\xF3n. La luz puede cruzar conductos contiguos. El diagn\xF3stico no garantiza que el ojo distinga las cifras.</p>
 <h3>Fabricaci\xF3n y control</h3><p>Guarda JSON. Exporta el cuerpo en STL, STEP facetado u OpenSCAD en mil\xEDmetros. El soporte se comprueba por piezas en Mec\xE1nica. Verifica los ajustes del expediente antes de mecanizar. Fabrica primero una secci\xF3n de prueba en material opaco, sin soportes atrapados en los canales. Mide los tabiques y comprueba la limpieza de las salidas. Monta sobre una mesa mate nivelada y alinea el eje de referencia con el meridiano geogr\xE1fico. Comprueba la lectura central y dos laterales antes de fijar la orientaci\xF3n.</p>`),i.insertAdjacentHTML("beforeend",`<h3>Diagn\xF3stico de lectura</h3><p>Compara las dos matrices. Un punto naranja esperaba luz y recibe menos del 25 %. Un punto rojo deber\xEDa quedar oscuro y recibe al menos el 25 %. T\xF3calo para abrir su secci\xF3n.</p>
<svg viewBox="0 0 360 85" role="img" aria-label="Dos puntos previstos y una fuga"><rect width="360" height="85" rx="8" fill="#192c30"/><g fill="#f3d099"><circle cx="40" cy="27" r="11"/><circle cx="76" cy="27" r="11"/></g><circle cx="212" cy="27" r="11" fill="#72d9c3"/><circle cx="248" cy="27" r="11" fill="#eb995e"/><circle cx="284" cy="27" r="11" fill="#ff6576"/><g font-size="13" fill="#faf2db"><text x="22" y="65">Patr\xF3n deseado</text><text x="185" y="65">Luz \xB7 Falta \xB7 Sobra</text></g></svg>
<p>Una lectura clara requiere una se\xF1al media del 60 % como m\xEDnimo y una diferencia de 45 puntos frente a la peor fuga. Tampoco puede faltar ni sobrar ning\xFAn punto. La gr\xE1fica r\xE1pida usa un rayo central. Al pausar se muestrean cinco posiciones con siete direcciones por celda.</p>
<p>El barrido anual observa la hora central con ajuste fijo. Para comprobar un d\xEDa completo elige la fecha y pulsa Evaluar dise\xF1o. Los minutos de transici\xF3n se incluyen en el recuento.</p><h3>Del receptor al taller</h3><p>Selecciona una superficie, adapta el contorno y revisa la cobertura. Abre Inscripciones, elige l\xEDneas y firma y pulsa Aplicar en 3D. Exporta el SVG en mil\xEDmetros. En una superficie de doble curvatura el mapa plano puede deformar el dibujo. Haz una prueba antes de grabar.</p>`);for(let a of[...i.querySelectorAll("p")]){if(a.children.length||a.textContent.length<280)continue;let l=a.textContent.replace(/\.\s+(?=[A-ZÁÉÍÓÚ])/g,`.
`).split(`
`);if(l.length>2){let c=document.createElement("p");c.textContent=l.splice(Math.ceil(l.length/2)).join(" "),a.textContent=l.join(" "),a.after(c)}}i.querySelector("#hourDemo").oninput=a=>{let l=Number(a.target.value),c=(l-12)*15;i.querySelector("#demoRay").setAttribute("transform","rotate("+c+" 150 88)"),i.querySelector("#solarExample").textContent=l+" h \xB7 "+c+"\xB0"}}var z=i=>document.getElementById(i),ta=i=>document.querySelector(i),gn=i=>[Math.floor(i/60),i%60].map(e=>String(e).padStart(2,"0")).join(":"),Ed=i=>Math.round(i*100)+" %",Q_=[[41.65,-.89,"Europe/Madrid"],[40.42,-3.7,"Europe/Madrid"],[-.18,-78.47,"America/Guayaquil"],[-34.6,-58.38,"America/Argentina/Buenos_Aires"],[-33.87,151.21,"Australia/Sydney"]],ey=["75557","26227","71747","71717","55711","74717","74757","71111","75757","75717","01010"];function ty(i){return Array.from({length:5},(e,t)=>Array.from(i).flatMap(n=>{let r=ey[n===":"?10:+n][t];return n===":"?[+r,0]:[r>>2,r>>1&1,r&1,0]}).slice(0,-1))}function ny(i){let e=[[14,17,19,21,25,17,14],[4,12,4,4,4,4,14],[14,17,1,2,4,8,31],[30,1,1,14,1,1,30],[2,6,10,18,31,2,7],[31,16,30,1,1,17,14],[6,8,16,30,17,17,14],[31,17,2,4,8,8,8],[14,17,17,14,17,17,14],[14,17,17,15,1,2,12],[0,4,4,0,4,4,0]];return Array.from({length:7},(t,n)=>Array.from(i).flatMap(r=>{let s=e[r===":"?10:+r][n];return[4,3,2,1,0].map(o=>s>>o&1).concat(0)}).slice(0,-1))}function ys(i,e,t,n){let r=document.createElement("canvas");r.width=e,r.height=t;let s=r.getContext("2d");s.font="bold "+(t-1)+"px "+(n==="Serif"?"Georgia":n==="Typewriter"?"monospace":"Arial"),s.textAlign="center",s.textBaseline="middle",s.fillText(i,e/2,t/2,e-1);let o=s.getImageData(0,0,e,t).data;return Array.from({length:t},(a,l)=>Array.from({length:e},(c,u)=>+(o[4*(l*e+u)+3]>85)))}var Td={digital:{name:"SunDigital",intro:"Dise\xF1a un reloj de luz y comprueba la separaci\xF3n entre cifras.",frames:i=>i.map(e=>z("font").value==="Digital"?ty(gn(e)):z("font").value==="Typewriter"?ny(gn(e)):ys(gn(e),31,13,z("font").value))},...window.solarModules},Cd=!!window.solarModules,jt=Object.prototype.hasOwnProperty.call(Td,location.hash.slice(1))?location.hash.slice(1):"digital",Cr=Td[jt];SunIdentity.mount(jt,!1);document.title=Cr.name+" \xB7 Taller solar";var Ii=jt==="calendar",pt=i=>Number(z(i).value),Rd=new URL(".",document.currentScript.src);z("old").href=new URL(Cd?"laminas.html":"sundigital/laminas.html",Rd)+location.hash;ta(".intro").textContent=Cr.intro;z("date").value=new Date().toISOString().slice(0,10);z("trim").value=Ii?0:Nt(z("date").value).toFixed(2);z("fontLabel").hidden=!["digital","poem"].includes(jt);Cr.setup?.({$:z,letters:ys,refresh:()=>Dn(!1)});Ii&&(z("trim").value=0,z("trim").disabled=!0,z("align").hidden=!0);z("designLabel").hidden=jt!=="digital";jt==="digital"?(z("designDelta").value=z("trim").value,z("trim").value=Fi(pt("designDelta"),180).toFixed(2),z("center").value="13:00",z("count").value=19,z("width").value=.66):z("fit").hidden=!0;Cd||(z("brand").href="/sunmagic/",ta("#brand span").textContent="SunMagic");jt!=="digital"&&(z("width").value=Ii?.64:.52);Eu(jt);ed();ld();xu(z);var po=[...document.querySelectorAll("input:not([type=file]):not([type=range]),select,textarea")].filter(i=>i.id),Mo=()=>Object.fromEntries(po.map(i=>[i.id,i.value])),Kc=Mo(),Pd="sunmagic.3."+jt;function Ar(i){for(let e of po)typeof i?.[e.id]=="string"&&(e.value=i[e.id])}var iy=["lat","lon","city","zone","date","locality","elev"];try{let i=JSON.parse(localStorage.getItem(Pd));i&&!i.designDelta&&(z("designDelta").value=0),Ar(i),Ar(JSON.parse(localStorage.getItem("solar.place.3")))}catch{}var un=_d(z("scene"));z("render").textContent=un.webgl?"WebGL 2":"Canvas 3D";var At,mo=0,eu=[],Ms,Mt,si,Er,Sn,Tt,$n,wn,go,vo,Vn=!1,In=-1,Pi="scene",di=0,Ad="",Zn,_o,xs=i=>z(i).getAttribute("aria-pressed")==="true",kn=(i,e)=>z(i).setAttribute("aria-pressed",String(e));function Ln(){clearTimeout(go),go=null,z("play").textContent="\u25B6 Simular"}function Rr(){cancelAnimationFrame(vo),vo=null,kn("spin",!1)}function tu(i){Vn=!1,mo++,Ln(),z("status").hidden=!1,z("status").textContent=i,z("scene").hidden=!si,si&&(z("status").textContent+=" \xB7 Vista del \xFAltimo dise\xF1o v\xE1lido. Exportaci\xF3n suspendida."),z("fit").disabled=!0,z("strip").replaceChildren();for(let e of["play","export","audit","block","save","auto","minute"])z(e).disabled=!0}var fi=()=>z("program")?.value==="dual",Ji=()=>({m:Mt,mesh:si,frames:Er,times:fi()&&Tt?[...Tt.slice(0,-1),...Tt.map(i=>i+360)]:Tt,position:ai,target:bs,lib:Ms,sun:Zn,viewer:un,valid:Vn,minute:wn,mode:jt,center:Sn,step:$n});td(Ji,Dn,Tr,vs);var ry=cd(Ji,Tr),sy=Au(jt,Ji,Dn);function Dn(i=!0){if(Ms){z("fit").disabled=!1,di++,Ln(),clearTimeout(_o),z("report").textContent="";try{for(let a of po)a.removeAttribute("aria-invalid");let e=po.find(a=>!["col","row"].includes(a.id)&&!a.checkValidity());if(e){e.setAttribute("aria-invalid","true");for(let a=e.parentElement;a;a=a.parentElement)a.tagName==="DETAILS"&&(a.open=!0);throw Error((e.labels?.[0]?.firstChild.textContent.trim()||e.id)+" \xB7 "+(e.value||"vac\xEDo")+" \xB7 "+(e.min&&e.max?"Admite "+e.min+" a "+e.max+". "+e.validationMessage:e.validationMessage))}Sn=z("center").valueAsNumber/6e4,$n=parseInt(z("interval").value);let t=pt("count");if(!Number.isInteger(Sn)||!t||!$n||t%2===0||t>97||t<3||(t-1)*$n>(z("program")?.value==="full"?680:480))throw Error("Elige un n\xFAmero impar de estados y un m\xE1ximo de ocho horas.");if(Ii&&(t!==3||Sn!==720||$n!==30))throw Error("Par\xE1metros de calendario incorrectos.");if(Tt=Array.from({length:t},(a,l)=>Sn+(l-(t-1)/2)*$n),Tt[0]<0||Tt[t-1]>=1440)throw Error("La ventana debe caber en el d\xEDa solar.");if(Ds(z("date").value,Sn,pt("lon"),z("zone").value),Er=wu(Cr.frames(Tt,{$:z,letters:ys,clock:gn,declination:Nt}),jt,Tt,ys),fi()){let a=Cr.frames(Tt.map(l=>l+360),{$:z,letters:ys,clock:gn,declination:Nt});if(z("resolution").value!=="native")throw Error("El modo doble usa la matriz original para mantener los dos bancos alineados.");Er=Er.map((l,c)=>l.map((u,h)=>[...u,0,0,...a[c][h]]))}let n=pt("webMin"),r=z("lockD").value==="yes",s=_u(Er[0].length,pt("diam"),pt("width"),pt("ratio"),n,r,z("lockW").value==="yes");if(r&&s.d>pt("diam")+1e-8)throw Error("Di\xE1metro fijo insuficiente. Usa al menos "+Math.ceil(s.d*100)/100+" mm o reduce filas.");r||(z("diam").value=Math.ceil(s.d*1e4)/1e4),z("width").value=Math.max(.05,s.w);let o=JSON.stringify([n,Er,pt("diam"),pt("width"),$n,In,pt("ratio"),pt("designDelta")]);if(o!==Ad){let a=No(Er,pt("diam")/2,pt("width"),$n,Ii,In);jt==="digital"&&Fo(a,pt("designDelta"),$n),a.seasonal=Ii;let l=pt("ratio")/100;a.axial*=l,a.slot=Math.min(a.slot*l,a.axial-n),a.length=a.cols*a.axial+a.radius*.44;for(let c of a.columns)c.x*=l;for(let c of a.cells)c.x*=l;if(a.width>=a.pitch*.96)throw Error("Las ranuras se unen en la salida. Reduce su anchura o aumenta el di\xE1metro.");if(a.columns.reduce((c,u)=>c+u.cuts.length,0)>8500)throw Error("M\xE1s de 8500 conductos. Reduce los estados o la resoluci\xF3n.");si=gu(Ms,a),Mt=a,Ad=o}for(let[a,l]of[["col",Mt.cols],["row",Mt.rows]])z(a).max=l,z(a).value=Math.max(1,Math.min(l,Math.round(pt(a))||1));At=vu(pt("lat"),Nt(z("date").value)),z("minute").min=At.start,z("minute").max=At.end,z("rise").textContent=At.kind==="normal"?"\u2191 "+gn(At.start):At.kind==="day"?"D\xEDa polar":"Noche polar",z("set").textContent=(At.kind==="normal"?"\u2193 ":"")+gn(At.end),z("minute").disabled=z("play").disabled=!1,z("strip").replaceChildren();for(let a of Ji().times){let l=document.createElement("button");l.textContent=gn(a),l.disabled=a<At.start||a>At.end||At.kind==="night",l.onclick=()=>{Ln(),jn(a)},z("strip").append(l)}z("span").textContent=Mt.cols+" \xD7 "+Mt.rows+" celdas \xB7 "+gn(Tt[0])+" \u2013 "+gn(Tt[t-1]+(fi()?360:0)),z("size").textContent=z("dimensions").textContent=Mt.length.toFixed(1)+" \xD7 "+(2*Mt.radius).toFixed(1)+" \xD7 "+Mt.radius.toFixed(1)+" mm \xB7 Tabique "+(Mt.axial-Mt.slot).toFixed(2)+" mm \xB7 "+(si.volume/1e3).toFixed(1)+" cm\xB3",z("status").textContent="",z("status").hidden=!0,z("scene").hidden=!1;for(let a of["play","export","audit","block","save","auto","minute"])z(a).disabled=!1;Vn=!0,sy(),ry(),eu=[],cy(++mo),jn(i?Sn:wn??Sn);try{localStorage.setItem(Pd,JSON.stringify(Mo())),localStorage.setItem("solar.place.3",JSON.stringify(Object.fromEntries(iy.map(a=>[a,z(a).value]))))}catch{}}catch(e){tu(e instanceof RangeError?"Revisa fecha y zona horaria.":e.message)}}}var ai=(i,e)=>Cs(pt("lat"),e,i,Sn+(fi()&&i>=720?360:0),pt("trim"),Ii,pt("offset")),bs=(i,e)=>Ii?e<-11.72?0:e>11.72?2:1:Math.round((i-(fi()&&i>=720?360:0)-Tt[0])/$n);function ay(i=!1){if(Vn){Pi==="flat"&&z("receiver").value==="off"&&(Pi="scene",kn("flat",!1),kn("sceneView",!0)),z("scene").hidden=!1;let e=un.update(Mt,si,Zn,{receiver:Zc(),indexAngle:-(Sn-720)/4+pt("offset"),mounts:z("mounts").value==="yes",lib:Ms,lat:pt("lat"),post:pt("post"),gap:pt("clearance"),polar:Cs(pt("lat"),0,720,Sn+(fi()&&wn>=720?360:0),0,!1,pt("offset")),follow:xs("follow"),view:Pi,references:[720,Sn].map(t=>ai(t,Nt(z("date").value))),fast:i,rays:xs("rays"),explode:xs("explode"),lift:pt("lift"),finish:z("finish").value});fd(e,Pi==="flat")}}function jn(i,e=!1){if(!Vn)return;wn=i=Math.min(At.end,Math.max(At.start,Math.round(i))),z("minute").value=i;let t=z("date").value,n=Nt(t);Zn=ai(i,n);let r=Id(i,n),s=Hn(Mt,Zn,r,!e);yu(Mt,r,s,Qc),z("state").textContent=ly[Ni(Zn,s,r>=0)],xo(),ta("output").textContent=gn(i),fi()&&(z("programHint").textContent=i<720?"Lee el banco AM a la izquierda. Se proyectan ambas escalas.":"Giro polar de 90\xB0 aplicado. Lee el banco PM a la derecha. Se proyectan ambas escalas."),z("civil").textContent=Ds(t,i,pt("lon"),z("zone").value),z("metrics").innerHTML=["Altura "+Zn.alt.toFixed(1)+"\xB0","Se\xF1al "+Ed(s.signal),"Fuga "+Ed(s.leak),s.ghosts+" puntos de m\xE1s",s.lost+" puntos perdidos","\u03B4 "+n.toFixed(1)+"\xB0"].map(a=>"<span>"+a+"</span>").join(""),z("notice").textContent=[un.kit&&un.receiver&&un.kit.center[1]+un.kit.H+8+un.receiver.minY<0?"El receptor cruza la mesa. Eleva la columna.":"",r<0?"Fuera del horario del dise\xF1o":"",Zn.alt<=0?"Sol bajo el horizonte":Zn.alt<=2?"Incidencia rasante. La sombra puede salir del receptor.":s.lost||s.ghosts?"Lectura incompleta o mezclada":"",Mt.axial-Mt.slot<.35?"Tabiques menores de 0,35 mm":"",xs("explode")?"Despiece de fabricaci\xF3n. Vuelve al montaje para medir la sombra.":"",In>=0?"P\xEDxel cegado":"",e?"Vista r\xE1pida \xB7 rayo central":""].filter(Boolean).join(" \xB7 "),Array.from(z("strip").children).forEach((a,l)=>a.setAttribute("aria-pressed",String(Ji().times[l]===i)));let o=z("strip").querySelector('[aria-pressed="true"]');if(o){let a=z("strip");a.scrollLeft+=o.getBoundingClientRect().left-a.getBoundingClientRect().left-(a.clientWidth-o.offsetWidth)/2}ay(e),Qc()}var yo=()=>Mt.cells[(pt("row")-1)*Mt.cols+pt("col")-1];function Qc(){if(!Vn||!yo())return;let i=z("cut").getContext("2d"),e=yo(),t=Mt.radius,n=275/t;i.setTransform(1,0,0,1,0,0),i.fillStyle="#efe5cd",i.fillRect(0,0,600,340),i.translate(300,307),i.scale(n,-n),i.beginPath(),i.arc(0,0,t,0,Math.PI),i.closePath(),i.fillStyle="#263437",i.fill(),i.save(),i.clip(),i.fillStyle="#efe5cd";for(let{z:s,slope:o}of Mt.columns[e.col].cuts)i.beginPath(),i.moveTo(s-Mt.width/2,0),i.lineTo(s+Mt.width/2,0),i.lineTo(s+Mt.width/2+o*t,t),i.lineTo(s-Mt.width/2+o*t,t),i.fill();i.restore();let r=ar(Mt,e,Zn.local);i.lineWidth=3/n,i.strokeStyle=r.open?"#c06a00":"#fa5132",i.beginPath(),i.moveTo(e.z,0),i.lineTo(e.z+r.end*Zn.local[2]/Math.max(Zn.local[1],1e-8),r.end),i.stroke(),i.beginPath(),i.arc(e.z,0,5/n,0,Math.PI*2),i.fillStyle=i.strokeStyle,i.fill(),z("probe").textContent=Zn.alt<=0?"Noche":(r.open?"Paso libre":"Bloqueado")+" \xB7 Profundidad Y "+r.end.toFixed(2)+" mm",z("block").textContent=In>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}z("block").onclick=()=>{yo()&&(In=In>=0?-1:yo().id,Dn(!1))};z("city").onchange=()=>{let i=Q_[z("city").selectedIndex];i&&["lat","lon","zone"].forEach((e,t)=>z(e).value=i[t])};z("date").onchange=()=>Dn(!1);ta("aside").onchange=i=>{if(!["azimuth","spread","locality","editFrame"].includes(i.target.id)&&i.target.type!=="file"){if(i.target.id==="interval"&&jt==="digital"){let e=(pt("count")-1)*$n/2;z("count").value=1+2*Math.max(1,Math.min(48,Math.floor(e/parseInt(z("interval").value))))}if(["lat","lon","zone"].includes(i.target.id)&&(z("city").value="Personalizada"),["row","col"].includes(i.target.id))return Qc();["count","center","interval","font"].includes(i.target.id)&&(In=-1),Dn(["count","center","interval","program"].includes(i.target.id))}};z("align").onclick=()=>{let i=Nt(z("date").value);z("trim").value=(jt==="digital"&&pt("designDelta")!==0?Fi(i,(pt("count")-1)*parseInt(z("interval").value)/2):i).toFixed(2),Dn(!1)};z("auto").onclick=async()=>{if(Ln(),z("lockW").value==="yes"){z("notice").textContent="Libera la ranura para optimizar.";return}let i=++di,e=Nt(z("date").value),t=Math.min(6,Mt.pitch*.89,Mt.pitch-pt("webMin"),Mt.radius*Math.tan($n*Math.PI/720)*1.32),n=-1/0,r=Mt.width;z("auto").disabled=!0,z("audit").disabled=!0,z("fit").disabled=!0;let s=Math.max(1,Math.ceil((Tt[Tt.length-1]-Tt[0])*Mt.cells.length*Tt.length/18e4));for(let o=4;o<=13;o++){if(z("notice").textContent="Evaluando ranura "+(o-3)+" de 10\u2026",await new Promise(u=>setTimeout(u,0)),i!==di)return;let a={...Mt,width:Math.max(.05,o*t/13)},l=0,c=new Set(Ji().times);for(let u=Tt[0];u<=Tt[Tt.length-1];u+=s)c.add(u);for(let u of c){let h=Hn(a,ai(u,e),bs(u,e),!0);l+=(Tt.includes(u)?3:1)*((Ps(h)?1:0)+h.signal*.1-h.leak*.25)}l>n&&(n=l,r=a.width)}z("width").value=r.toFixed(3),Dn(!1),z("notice").textContent+=" \xB7 Ranura elegida "+r.toFixed(3)+" mm entre diez opciones. Paso de prueba "+s+" min."};z("minute").oninput=i=>{Ln(),jn(+i.target.value,!0),clearTimeout(_o),_o=setTimeout(()=>jn(wn),160)};z("play").onclick=()=>{if(kn("explode",!1),clearTimeout(_o),go){Ln(),jn(wn);return}wn>=At.end&&jn(At.start,!0),z("play").textContent="\u2161 Pausa";let i=performance.now(),e=wn>=At.end?At.start:wn;function t(){let n=performance.now();if(e+=Math.min(1,(n-i)/1e3)*pt("speed"),i=n,e>=At.end){Ln(),jn(At.end);return}Math.floor(e)!==wn&&jn(Math.floor(e),!0),go=setTimeout(t,32)}t()};z("scene").addEventListener("pointerdown",Rr);document.addEventListener("visibilitychange",()=>{document.hidden&&(Ln(),Rr())});function Ki(i){Pi=i;for(let e of["sceneView","shadow","sun","detail","flat"])kn(e,(e==="sceneView"?"scene":e)===Pi);i!=="scene"&&(Rr(),kn("explode",!1),kn("rays",!1)),un.state.home(),jn(wn)}z("flat").onclick=()=>Ki("flat");z("follow").onclick=()=>{kn("follow",!xs("follow")),jn(wn)};z("sceneView").onclick=()=>Ki("scene");z("detail").onclick=()=>Ki("detail");z("shadow").onclick=()=>Ki("shadow");z("sun").onclick=()=>Ki("sun");for(let i of["rays","explode"])z(i).onclick=()=>{Ln();let e=xs(i);Pi!=="scene"&&Ki("scene"),kn(i,!e),kn(i==="rays"?"explode":"rays",!1),jn(wn)};z("spin").onclick=()=>{if(vo)return Rr();Pi!=="scene"&&Ki("scene"),kn("spin",!0);function i(){un.state.yaw+=.009,un.draw(),vo=requestAnimationFrame(i)}i()};z("reset").onclick=()=>{Rr(),kn("explode",!1),kn("rays",!1),Ki("scene")};for(let i of["minus","plus"])z(i).onclick=()=>{un.state.magnify=Math.max(.32,Math.min(8,un.state.magnify*(i==="plus"?1.25:.8))),un.draw()};z("audit").onclick=async()=>{let i=++di,e=+z("date").value.slice(0,4),t=(Date.UTC(e+1,0,1)-Date.UTC(e,0,1))/864e5,n=Ps,r=Ji().times,s=[],o=0,a=0,l=0;z("audit").disabled=!0,z("auto").disabled=!0,z("fit").disabled=!0;let c=()=>new Promise(h=>setTimeout(h,0));for(let h=0;h<t;h++){if(h%8===0&&(z("report").textContent="D\xEDa "+(h+1)+" de "+t,await c(),i!==di))return;let f=Nt(new Date(Date.UTC(e,0,h+1)).toISOString().slice(0,10));n(Hn(Mt,ai(Sn,f),bs(Sn,f),!1))&&o++}let u=Nt(z("date").value);for(let h=r[0];h<=r[r.length-1];h++){if(h%5===0&&(z("report").textContent="Comprobando "+gn(h),await c(),i!==di))return;let f=n(Hn(Mt,ai(h,u),bs(h,u),!0));f||a++,r.includes(h)&&(f?l++:s.push(gn(h)))}z("report").textContent=o+" de "+t+` d\xEDas con paso central correcto (rayo central, ajuste fijo).
`+l+" de "+r.length+" lecturas claras. "+a+" minutos d\xE9biles de "+(r[r.length-1]-r[0]+1)+" incluyendo transiciones. Horas fallidas \xB7 "+(s.join(", ")||"ninguna")+". En cada celda se prueban 35 rayos. Se exige se\xF1al media \u226560 %, contraste \u226545 puntos y ning\xFAn punto perdido o indebido al corte del 25 %.",z("audit").disabled=!1,z("auto").disabled=!1,z("fit").disabled=!1};function Tr(i,e,t="gnomon"){if(!Vn)return;let n=document.createElement("a");n.href=URL.createObjectURL(new Blob([e])),n.download="sun"+jt+"-"+t+"."+i,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),3e4)}wd(z("guide"),jt,Cr.name);ta("#guide h2").insertAdjacentHTML("afterbegin",SunIdentity.icon(jt)+" ");z("help").textContent="Manual";z("help").onclick=()=>{Ln(),Rr(),z("guide").hidden=!1;for(let i of document.querySelectorAll("header,nav,main"))i.inert=!0;z("guide").focus(),history.pushState({guide:!0},"",location.href),z("guide").scrollTop=0};function oy(){if(!z("guide").hidden){z("guide").hidden=!0;for(let i of document.querySelectorAll("header,nav,main"))i.inert=!1;z("help").focus({preventScroll:!0})}}window.addEventListener("popstate",i=>{if(!i.state?.guide)oy();else{Ln(),Rr(),z("guide").hidden=!1;for(let e of document.querySelectorAll("header,nav,main"))e.inert=!0;z("guide").focus()}});z("backGuide").onclick=()=>history.back();window.addEventListener("keydown",i=>{i.key==="Escape"&&!z("guide").hidden&&history.back()});z("export").onclick=()=>z("files").showModal();z("save").onclick=()=>Tr("json",JSON.stringify({mode:jt,version:3,values:Mo(),blocked:In}));z("formats").onclick=i=>{if(i.target.tagName!=="BUTTON"||!Vn)return;let e=i.target.textContent.toLowerCase();if(e==="json")return z("save").click();if(e==="png")return un.draw(),(Pi==="flat"?un.surface:z("scene")).toBlob(r=>Tr(e,r));if(e==="step"&&si.indices.length>95e3)return alert("Malla extensa. Utiliza STL o reduce los estados.");let t=[],n=[];for(let r=0;r<si.points.length;r+=3)t.push(Array.from(si.points.subarray(r,r+3)));for(let r=0;r<si.indices.length;r+=3)n.push(Array.from(si.indices.subarray(r,r+3)));if(e==="openscad")return Tr("scad","polyhedron(points="+JSON.stringify(t)+",faces="+JSON.stringify(n.map(r=>r.reverse()))+",convexity=30);");Tr(e,(e==="step"?ms:wr)({vertices:t,faces:n}))};z("load").onchange=async i=>{let e=Mo(),t=In;try{let n=i.target.files[0];if(!n||n.size>3e6)throw Error();let r=JSON.parse(await n.text());if(r.mode!==jt||![2,3].includes(r.version)||typeof r.values!="object"||(Ar(Kc),r.version===2&&(delete r.values.width,Ar(Kc)),r.values.designDelta||(z("designDelta").value=0),Ar(r.values),In=Number.isInteger(r.blocked)?r.blocked:-1,Dn(),!Vn))throw Error();r.version===2&&alert("Se recuperaron los par\xE1metros comunes. Para los planos originales usa el taller de l\xE1minas.")}catch{Ar(e),In=t,Dn(),alert("Proyecto incompatible. Se conserva el dise\xF1o anterior.")}i.target.value=""};z("defaults").onclick=()=>{Ar(Kc),In=-1,Dn(),z("reset").click()};z("tone").addEventListener("click",()=>{Vn&&xo()});var ly={clear:"Clara",weak:"Transici\xF3n",blank:"Sin lectura",night:"Sin Sol",ghost:"Intrusos"},Id=(i,e)=>Ii?bs(i,e):i<Tt[0]||i>Tt[Tt.length-1]+(fi()?360:0)?-1:bs(i,e);function xo(){let i=z("curve"),e=Math.max(500,Math.round(i.clientWidth*1.8));i.width!==e&&(i.width=e);let t=i.getContext("2d"),n=i.width,r=i.height,s=l=>n*(l-At.start)/Math.max(1,At.end-At.start),o=document.documentElement.dataset.theme==="light";t.fillStyle=o?"#eaece6":"#10181b",t.fillRect(0,0,n,r),t.fillStyle=o?"#dce4dc":"#243134",t.fillRect(s(Tt[0]),0,s(Tt[Tt.length-1]+(fi()?360:0))-s(Tt[0]),r);let a={clear:"#81d6bc",weak:"#edc489",ghost:"#ff857c",night:"#283133",blank:"#566467"};for(let[l,c,u,h,f]of eu)t.fillStyle=a[h],t.fillRect(s(l),109,Math.ceil(s(l+f)-s(l)),10),t.fillStyle="#81d6bc",t.fillRect(s(l),104-c*96,Math.ceil(s(l+f)-s(l)),c*96),t.fillStyle="#ff857c",u&&t.fillRect(s(l),104-u*96,Math.ceil(s(l+f)-s(l)),4);t.fillStyle=o?"#182f28":"#c7d0cf",t.font="19px system-ui",t.textAlign="center";for(let l=0;l<1440;l+=120)s(l)>29&&s(l)<n-29&&t.fillText(gn(l),s(l),145);Number.isFinite(wn)&&(t.fillStyle="#fff",t.fillRect(Math.min(n-3,s(wn)),0,3,118))}async function cy(i){let e=Nt(z("date").value),t=Math.max(1,Math.ceil((At.end-At.start)/350));z("summary").textContent="Calculando el d\xEDa\u2026";let n=[...new Set([...Ji().times.filter(a=>a>=At.start&&a<=At.end),At.end])];for(let a=At.start;a<At.end;a+=t)n.push(a);let r=[...new Set(n)].sort((a,l)=>a-l),s=0,o=performance.now();for(let[a,l]of r.entries()){if(i!==mo)return;let c=ai(l,e),u=Id(l,e),h=Hn(Mt,c,u,!1),f=Ni(c,h,u>=0);eu.push([l,h.signal,h.leak,f,(r[a+1]??l+1)-l]),f==="clear"&&s++,performance.now()-o>14&&(xo(),await new Promise(d=>setTimeout(d,10)),o=performance.now())}i===mo&&(xo(),z("summary").textContent=s+" de "+r.length+" muestras claras \xB7 cada "+t+" min y en los estados. Estimaci\xF3n central. Verde indica se\xF1al y rojo, fuga. Toca la gr\xE1fica para inspeccionar.")}z("curve").onclick=i=>{if(!Vn)return;Ln();let e=i.target.getBoundingClientRect();jn(At.start+(At.end-At.start)*(i.clientX-e.left)/e.width)};z("six").hidden=jt!=="digital";z("six").onclick=()=>{z("program").value="custom",z("center").value="13:00",z("count").value=1+360/parseInt(z("interval").value),In=-1,z("lockW").value!=="yes"&&(z("width").value=(.66*pt("diam")/30).toFixed(3)),z("designDelta").value=Nt(z("date").value).toFixed(2),z("align").click()};z("fit").onclick=async()=>{if(!Vn||jt!=="digital")return;if(fi()||z("resolution").value!=="native"||z("patches").value!=="{}"||pt("webMin")){z("notice").textContent="Usa Optimizar ranura para conservar esta matriz y sus restricciones.";return}Ln();let i=++di,e=Nt(z("date").value),t=(Tt[Tt.length-1]-Tt[0])/2,n=[5,10,15,20,30,60].filter(o=>t%o===0&&t/o<=48),r,s=[];z("fit").disabled=!0,z("auto").disabled=z("audit").disabled=!0;try{for(let o of n){let a=Array.from({length:1+2*t/o},(c,u)=>Sn-t+u*o),l=Cr.frames(a,{$:z,clock:gn,letters:ys,declination:Nt});if(!(l.flat(2).reduce((c,u)=>c+u,0)>8500))for(let c of[...new Set(z("lockD").value==="yes"?[pt("diam")]:[18,24,30,40,pt("diam")])]){let u=No(l,c/2,.5,o,!1,In);Fo(u,pt("designDelta"),o);let h=pt("ratio")/100;if(u.slot*=h,u.axial*=h,!(u.axial-u.slot<.35)){for(let f of z("lockW").value==="yes"?[pt("width")]:[.32,.48,.66,.72,1.05]){if(f>=u.pitch*.9)continue;u.width=f;let d=0,g=0,y=Math.ceil(a.length/13),p=0;for(let m=0;m<a.length;m+=y){let S=Hn(u,ai(a[m],e),m,!1),M=Ps(S);if(M&&g++,d+=Number(M)+S.signal*.3-S.leak*.45,p++,m+1<a.length){let T=Hn(u,ai(a[m]+o*.35,e),m,!1);d+=.2*T.signal-.15*T.leak}}d=d/p-.003*c-.003*o,s.push({score:d,diameter:c,width:f,interval:o,count:a.length,clear:g,n:p,base:{...u},seq:a})}if(z("notice").textContent="Comparando \xD8 "+c+" mm \xB7 "+o+" min\u2026",await new Promise(f=>setTimeout(f,0)),i!==di)return}}}for(let o of s.sort((a,l)=>l.score-a.score).slice(0,4)){let a=0;for(let[c,u]of o.seq.entries()){let h=Hn(o.base,ai(u,e),c,!0);if(Ps(h)&&a++,c%3===0&&(z("notice").textContent="Validando finalistas \xB7 "+gn(u),await new Promise(f=>setTimeout(f,0)),i!==di))return}let l=o.score+2*a/o.count;(!r||l>r.score)&&(r={...o,score:l,clear:a,n:o.count})}if(!r){z("notice").textContent="Ning\xFAn candidato conserva el horario y tabiques de 0,35 mm.";return}z("diam").value=r.diameter,z("width").value=r.width,z("count").value=r.count,z("interval").value=r.interval+" min",Dn(!1),z("notice").textContent+=" \xB7 \xD8 "+r.diameter+" mm \xB7 ranura "+r.width+" mm \xB7 "+r.interval+" min \xB7 "+r.clear+"/"+r.n+" estados correctos con 35 muestras por celda."}finally{Vn&&(z("fit").disabled=z("audit").disabled=z("auto").disabled=!1)}};pd({refresh:()=>Dn(!1),save:Tr,viewer:un,get:()=>({m:Mt,times:Tt,position:i=>ai(i,Nt(z("date").value)),token:di}),stop:Ln});tu("Preparando geometr\xEDa\u2026");md({locateFile:()=>new URL("geometry.wasm",Rd).href}).then(i=>{Ms=i,Ms.setup(),Dn()}).catch(i=>{tu("No se pudo iniciar el motor 3D. Recarga la p\xE1gina."),console.error(i)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
