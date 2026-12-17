(()=>{var Lf=Object.create;var No=Object.defineProperty;var Df=Object.getOwnPropertyDescriptor;var Uf=Object.getOwnPropertyNames;var Nf=Object.getPrototypeOf,Ff=Object.prototype.hasOwnProperty;var Of=(i,e,t)=>e in i?No(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Bf=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var zf=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Uf(e))!Ff.call(i,r)&&r!==t&&No(i,r,{get:()=>e[r],enumerable:!(n=Df(e,r))||n.enumerable});return i};var kf=(i,e,t)=>(t=i!=null?Lf(Nf(i)):{},zf(e||!i||!i.__esModule?No(t,"default",{value:i,enumerable:!0}):t,i));var pu=(i,e,t)=>Of(i,typeof e!="symbol"?e+"":e,t);var Vf=Math.PI/180,{sin:Ts,cos:As,tan:sy,atan2:ay,asin:oy,max:ly,min:cy,abs:uy}=Math;function Nt(i){let e=Date.parse(i+"T12:00Z"),t=new Date(e).getUTCFullYear(),n=Date.UTC(t,0,1,12),r=2*Math.PI*(e-n)/(Date.UTC(t+1,0,1,12)-n);return(.006918-.399912*As(r)+.070257*Ts(r)-.006758*As(2*r)+907e-6*Ts(2*r)-.002697*As(3*r)+.00148*Ts(3*r))/Vf}function Cs(i,e,t,n){let r=Number(i.slice(0,4)),s=Date.UTC(r,0,1),o=Date.parse(i+"T00:00Z"),a=2*Math.PI*(o-s)/(Date.UTC(r+1,0,1)-s),l=229.18*(75e-6+.001868*As(a)-.032077*Ts(a)-.014615*As(2*a)-.040849*Ts(2*a)),c=new Date(o+Math.round(e-4*t-l)*6e4);return new Intl.DateTimeFormat("es-ES",{timeZone:n,day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(c)}var Di=Math.PI/180,{sin:Pr,cos:Ir,tan:Hf,sqrt:mu,abs:Fo,min:Oo,max:ua}=Math;function ca(i,e,t){let n=t*Di,r=Ir(n),s=Pr(n),o=(e+1)%3,a=(e+2)%3,l=[...i];return l[o]=r*i[o]-s*i[a],l[a]=s*i[o]+r*i[a],l}function ha(i,e,t,n,r,s=!1,o=0){let a=(t-720)/4,l=e*Di,c=ca(ca([Pr(l),Ir(l),0],0,-a),2,i),u=[[1,s?90:0],[2,-r],[0,-(n-720)/4+o],[2,i]],h=d=>u.reduce((g,[y,f])=>ca(g,y,f),d),p=d=>u.reduceRight((g,[y,f])=>ca(g,y,-f),d);return{world:c,forward:h,inverse:p,local:p(c),alt:Math.asin(Oo(1,ua(-1,c[1])))/Di}}function Bo(i,e,t,n,r=!1,s=-1){let o=i[0].length,a=i[0][0].length;if(!(e>0&&t>0&&n>0)||i.some(g=>g.length!==o||g.some(y=>y.length!==a)))throw Error("Matriz o cotas inv\xE1lidas");let l=e*1.36/o,c=l*.96,u=c*.85,h=a*c+e*.44,p=Array.from({length:a},(g,y)=>({x:(y-(a-1)/2)*c,cuts:[]})),d=[];for(let g=0;g<o;g++)for(let y=0;y<a;y++){let f=p[y],m=(g-(o-1)/2)*l,b=g*a+y;d.push({id:b,x:f.x,z:m,col:y}),b!==s&&i.forEach((M,E)=>{M[g][y]&&f.cuts.push({z:m,slope:Hf((E-(i.length-1)/2)*(r?23.44:-n/4)*Di),id:b,k:E})})}return{rows:o,cols:a,columns:p,cells:d,radius:e,width:t,slot:u,length:h,pitch:l,axial:c,frames:i,block:s}}function ar(i,e,t,n=0,r=0){if(t[1]<=0)return{open:!1,end:0};let s=t[0]/t[1],o=t[2]/t[1],a=e.z+r,l=(mu((1+o*o)*i.radius*i.radius-a*a)-o*a)/(1+o*o),c=Fo(s)<1e-10?1/0:(i.slot/2-Math.sign(s)*n)/Fo(s),u=0,h=[];for(let d of i.columns[e.col].cuts){let g=o-d.slope,y=d.z-a-i.width/2,f=y+i.width;if(Fo(g)<1e-10){y<=0&&f>=0&&h.push([0,l]);continue}let m=Oo(y/g,f/g),b=ua(y/g,f/g);b>=0&&m<=l&&h.push([m,b])}h.sort((d,g)=>d[0]-g[0]);for(let[d,g]of h)if(d>u+1e-8||(u=ua(u,g),u>=l))break;let p=Oo(l,c,u);return{open:p>=l-1e-8,end:p}}function Rs(i,e=7){let[t,n,r]=i,s=Math.hypot(n,r)||1,o=[0,r/s,-n/s],a=[-s,t*n/s,t*r/s];return Array.from({length:e},(l,c)=>{let u=2.39996323*c,h=Math.tan(.266*Di)*mu(c/e);return i.map((p,d)=>p+h*(o[d]*Ir(u)+a[d]*Pr(u)))})}function Bn(i,e,t,n=!0){let r=Rs(e.local,n?7:1),s=n?[[0,0],[.32,.32],[-.32,.32],[.32,-.32],[-.32,-.32]]:[[0,0]],o=0,a=0,l=0,c=0,u=0,h=i.frames[t]?.flat()??[];return{flux:i.cells.map(d=>{let g=0;if(e.alt>0)for(let f of r)for(let[m,b]of s)ar(i,d,f,m*i.slot,b*i.width).open&&g++;let y=g/(r.length*s.length);return h[d.id]?(o++,a+=y,y<.25&&c++):(l=ua(l,y),y>=.25&&u++),y}),signal:a/(o||1),leak:l,ghosts:u,lost:c}}function gu(i,e){let{CrossSection:t,Manifold:n}=i,r=[],s=o=>(r.push(o),o);try{let o=e.radius,a=e.length,l=Array.from({length:97},(y,f)=>[o*Ir(f*Math.PI/96),o*Pr(f*Math.PI/96)]),c=s(new t([l])),u=s(s(c.extrude(a)).translate([0,0,-a/2])),h=[];for(let{x:y,cuts:f}of e.columns){if(!f.length)continue;let m=f.map(({z:M,slope:E})=>{let L=-M-e.width/2,C=L+e.width,I=o*1.05;return[[L+E,-1],[C+E,-1],[C-I*E,I],[L-I*E,I]]}),b=s(new t(m,"Positive"));h.push(s(s(b.extrude(e.slot)).translate([0,0,y-e.slot/2])))}let p=h.length?s(n.difference([u,...h])):u,d=p.getMesh();if(p.status()!=="NoError")throw Error("Error de s\xF3lido "+p.status());let g=new Float32Array(d.vertProperties.length);for(let y=0;y<g.length;y+=3)g[y]=d.vertProperties[y+2],g[y+1]=d.vertProperties[y+1],g[y+2]=-d.vertProperties[y];return{points:g,indices:new Uint32Array(d.triVerts),volume:p.volume()}}finally{r.reverse().forEach(o=>o.delete())}}function vu(i,e){let t=i*Di,n=e*Di,r=Pr(t)*Pr(n),s=Ir(t)*Ir(n);if(r+s<=1e-12)return{start:0,end:1439,kind:"night"};if(r-s>=-1e-12)return{start:0,end:1439,kind:"day"};let o=Math.acos(-r/s)/Di*4;return{start:Math.max(0,Math.round(720-o)),end:Math.min(1439,Math.round(720+o)),kind:"normal"}}function Lr(i,e,t){return i.alt<=0?"night":e.ghosts?"ghost":!t||!e.signal&&!e.leak?"blank":e.lost||e.signal<.6||e.signal-e.leak<.45?"weak":"clear"}function Ui(i,e){let t=Math.PI/180,n=Math.atan(Math.tan(i*t)/Math.cos(e*t/4))/t;return Math.min(30,Math.max(-30,(i+n)*.5))}function zo(i,e,t){let n=(i.frames.length-1)/2,r=Ui(e,n*t),s=i.frames.map((o,a)=>{let[l,c,u]=ha(0,e,720+(a-n)*t,720,r).local;return u/c});for(let o of i.columns)for(let a of o.cuts)a.slope=s[a.k];return i}var ue=i=>document.getElementById(i),at=i=>ue(i).value,xt=i=>+at(i),Dr=(i,e,t)=>"<label>"+e+'<select autocomplete="off" id="'+i+'">'+t.map(([n,r])=>'<option value="'+n+'">'+r+"</option>").join("")+"</select></label>",zn=(i,e,t,n,r,s="any")=>"<label>"+e+'<input autocomplete="off" type="number" step="'+s+'" required id="'+i+'" value="'+t+'" min="'+n+'" max="'+r+'"></label>',_u=[`Una luz
en el agua
se queda`,`Cruza el sol
mi ventana
y te escribe`,`Reloj sin voz
tu sombra
me nombra`,`Vivo sin alas
vuelo a diario
\xBFQui\xE9n soy?`,`Haz de tu d\xEDa
una luz
para otro`],yu={video:["Vuelo","Flor","Latido","Eclipse","\xD3rbita"],picture:["Sierra","Ori\xF3n","Gato","Lunas","Pino"],poem:["Agua","Ventana","Reloj","Acertijo","Luz"],calendar:["Declinaci\xF3n","Estaciones","Solsticios"],digital:["Digital","Serif","Sans"]};function xu(i,e,t){let n=2*Math.PI*t;return Array.from({length:16},(r,s)=>Array.from({length:24},(o,a)=>{let l=(a-11.5)/8,c=(7.5-s)/8,u=Math.hypot(l,c),h=l+.85-1.7*t;return i==="video"?+[Math.abs(c-Math.abs(h)*Math.cos(n))<.13&&Math.abs(h)<.55,u<(.42+.35*t)*(.75+.25*Math.cos(6*Math.atan2(c,l))),(l*l+c*c-.26-.09*Math.sin(n))**3<l*l*c*c*c,u<.75&&Math.hypot(h,c)>.62,u<.23||Math.hypot(l-Math.cos(n),c-.7*Math.sin(n))<.19][e]:+[Math.abs(c-(.67-Math.min(Math.abs(l-.42),Math.abs(l+.6))*1.6-.2*t))<.14||Math.hypot(h,c-.56)<.18,[[-.35,.7],[.32,.56],[-.65,-.67],[.42,-.58],[-.2,.06],[0,0],[.2,-.06]].some(([p,d])=>Math.hypot(l-p,c-d)<.1+.05*t),(u<.61||Math.abs(l)>.28&&Math.abs(l)<.57&&c<.85&&c>0&&c<Math.abs(l)*1.6)&&Math.hypot(Math.abs(l)-.27,c-.12)>.12,u<.74&&Math.hypot(l-1.8*t,c)>.65,Math.abs(l)<(.9-c)*(.35+.1*t)&&c>-.5||Math.abs(l)<.1&&c<0][e]}))}function Mu(i,e,t,n){let r=xt("example"),s=xt("mx"),o=xt("my");r>=0&&["picture","video"].includes(e)&&(i=t.map((a,l)=>xu(e,r,l/(t.length-1)))),r>0&&e==="calendar"&&(i=(r===1?["INV","EQ","VER"]:["DIC","MAR","JUN"]).map(a=>n(a,26,13,"Sans"))),at("resolution")!=="native"&&(i=i.map(a=>Array.from({length:o},(l,c)=>Array.from({length:s},(u,h)=>+!!a[Math.floor((c+.5)*a.length/o)][Math.floor((h+.5)*a[0].length/s)]))));for(let[a,l]of Object.entries(JSON.parse(at("patches")||"{}"))){let[c,u,h]=a.split(",").map(Number);i[c]?.[u]?.[h]!=null&&(i[c][u][h]=+!!l)}return i}function bu(i){let e=(t,n)=>ue(t).insertAdjacentHTML("beforebegin",n);e("custom",Dr("example","Biblioteca",[[-1,"Original / archivos"],...yu[i].map((t,n)=>[n,t])])+'<div id="samples"></div>'),e("city",'<label>Localidad<input id="locality" autocomplete="off" placeholder="Buscar ciudad" value="Zaragoza"></label><div id="matches"></div><div id="atlas"></div>'+zn("elev","Altitud \xB7 m",200,-430,6e3)+"<small>GeoNames \xB7 Natural Earth. Revisa la zona horaria al cambiar de pa\xEDs.</small>"),e("panel",'<details id="matrix"><summary>Matriz y edici\xF3n</summary>'+Dr("resolution","Resoluci\xF3n",[["native","Original"],...["8\xD78","16\xD716","24\xD716","32\xD724","48\xD732","64\xD764","Personalizada"].map(t=>[t,t])])+'<div class="pair">'+zn("mx","Columnas",24,2,128,1)+zn("my","Filas",16,2,64,1)+'</div><input type="hidden" id="patches" value="{}"><label>Fotograma<input id="editFrame" type="range" min="0" max="4" value="0"></label><small id="editorInfo"></small><canvas id="pixelBoard" width="600" height="360"></canvas><div class="actions"><button id="applyPixels">Aplicar</button><button id="resetPixels">Borrar retoques</button></div><p>Los retoques se guardan al aplicar. Cambiar de resoluci\xF3n o ejemplo los descarta.</p></details>'),i!=="calendar"&&(e("designLabel",Dr("program","Programa solar",[["custom","Personalizado"],["am","AM \xB7 06\u201312"],["central","Central \xB7 09\u201315"],["pm","PM \xB7 12\u201318"],...i==="digital"?[["dual","Doble \xB7 giro de 90\xB0"],["full","Full Day \xB7 fijo experimental"]]:[]])+'<small id="programHint"></small>'),ue("trim").closest("label").insertAdjacentHTML("afterend",Dr("tracking","Inclinaci\xF3n",[["auto","Ajustar a la fecha"],["manual","Manual"]])+'<canvas id="dial" width="480" height="132"></canvas>')),e("panel",'<details><summary>Comparar y evaluar</summary><button id="scan">Mapa anual</button><canvas id="yearMap" width="540" height="300"></canvas><small>Enero arriba \xB7 diciembre abajo. Verde indica lectura clara, \xE1mbar transici\xF3n, rojo fallo y gris ausencia de Sol. D\xEDa 15 con soporte fijo. Una columna por estado.</small><button id="compare">Capturar dise\xF1o</button><div id="compareRows"></div></details>')}function Su(i,e,t){let n=i==="calendar",r=["picture","video"].includes(i);function s(){ue("patches").value="{}"}ue("resolution").onchange=()=>{s(),at("resolution").includes("\xD7")&&([ue("mx").value,ue("my").value]=at("resolution").split("\xD7")),o()};function o(){at("resolution")!=="native"&&(ue("width").value=Math.max(.05,Math.min(xt("width"),xt("diam")*.42/xt("my"))).toFixed(3))}for(let h of["mx","my"])ue(h).onchange=()=>{ue("resolution").value="Personalizada",s(),o()};ue("example").onchange=()=>{s();let h=xt("example");h<0||(i==="poem"&&(ue("verses").value=_u[h]),i==="digital"&&(ue("font").selectedIndex=h,ue("width").value=h?.58:.66),r&&(ue("pixels").value="[]"))},r&&(ue("source").addEventListener("change",()=>{ue("example").value=-1,s()}),ue("clearMedia").addEventListener("click",()=>{ue("example").value=-1,s(),t(!1)}));for(let[h,p]of yu[i].entries()){let f=function(m){y.clearRect(0,0,72,48),y.fillStyle="#ce9343",r?xu(i,h,m).forEach((b,M)=>b.forEach((E,L)=>{E&&y.fillRect(L*3,M*3,2.7,2.7)})):(y.font="14px Georgia",y.fillText(i==="poem"?_u[h].split(`
`)[0]:i==="digital"?"12:40":p,2,28,68))},d=document.createElement("button"),g=document.createElement("canvas");g.width=72,g.height=48,d.title=p;let y=g.getContext("2d");if(f(.5),d.append(g,p),ue("samples").append(d),d.onclick=()=>{ue("example").value=h,ue("example").dispatchEvent(new Event("change",{bubbles:!0}))},r){let m;d.onpointerenter=()=>{clearInterval(m);let b=0;m=setInterval(()=>f(++b%8/7),160)},d.onpointerleave=()=>clearInterval(m)}}function a(){if(n||at("tracking")==="manual"||!at("date"))return;let h=Nt(at("date")),p=(xt("count")-1)*parseInt(at("interval"))/2;ue("trim").value=(i==="digital"?Ui(h,Math.min(p,330)):h).toFixed(2)}if(!n){ue("trim").onchange=()=>ue("tracking").value="manual",ue("tracking").onchange=a,ue("date").addEventListener("change",a,!0),ue("program").onchange=()=>{let h=at("program");h!=="custom"&&(ue("center").value=h==="am"||h==="dual"?"09:00":h==="pm"?"15:00":"12:00",ue("interval").value="20 min",ue("count").value=h==="full"?35:19,h==="dual"&&(ue("resolution").value="native"),i==="digital"&&(ue("designDelta").value=Nt(at("date")).toFixed(2)),s(),a())};for(let h of["count","interval","center"])ue(h).addEventListener("change",()=>{ue("program").value="custom",s()})}let l={};function c(){let{frames:h}=e();if(!h)return;ue("editFrame").max=h.length-1;let p=xt("editFrame"),d=h[p],g=ue("pixelBoard"),y=g.getContext("2d"),f=600/d[0].length,m=360/d.length;y.fillStyle="#152728",y.fillRect(0,0,600,360),y.fillStyle="#edc489",d.forEach((b,M)=>b.forEach((E,L)=>{(l[[p,M,L]]??E)&&y.fillRect(L*f,M*m,f-1,m-1)})),ue("editorInfo").textContent=p+1+" / "+h.length+" \xB7 "+d[0].length+" \xD7 "+d.length+" \xB7 toca para invertir"}ue("editFrame").oninput=c,ue("pixelBoard").onclick=h=>{let p=h.target.getBoundingClientRect(),d=xt("editFrame"),g=e().frames[d],y=Math.floor((h.clientY-p.top)*g.length/p.height),f=Math.floor((h.clientX-p.left)*g[0].length/p.width);g[y]?.[f]==null||ue("program")?.value==="dual"&&f>=g[0].length/2-1||(l[[d,y,f]]=1-(l[[d,y,f]]??g[y][f]),c())},ue("applyPixels").onclick=()=>{ue("patches").value=JSON.stringify({...JSON.parse(at("patches")),...l}),l={},t(!1)},ue("resetPixels").onclick=()=>{s(),t(!1)},ue("scan").onclick=async()=>{let{m:h,times:p,position:d,target:g}=e(),y=ue("yearMap").getContext("2d"),f=at("date").slice(0,4);if(!h)return;let m=n?[720]:p;y.fillStyle="#132422",y.fillRect(0,0,540,300),y.font="15px system-ui";for(let b=0;b<12;b++){if(e().m!==h)return;let M=Nt(f+"-"+String(b+1).padStart(2,"0")+"-15");y.fillStyle="#ecd5ae",y.fillText(b+1,3,18+b*25),m.forEach((E,L)=>{let C=d(E,M),I=g(E,M),N=Lr(C,Bn(h,C,I,!1),!0);y.fillStyle=C.alt<=0?"#445255":N==="clear"?"#56be94":N==="weak"?"#e8b769":"#d66954",y.fillRect(32+505*L/m.length,b*25,505/m.length-1,23)}),await new Promise(requestAnimationFrame)}},ue("compare").onclick=()=>{let{m:h,mesh:p,position:d,times:g,target:y}=e();if(!h)return;let f=0,m=0,b=Nt(at("date")),M=n?[720]:g;for(let L of M){let C=d(L,b),I=Bn(h,C,y(L,b),!1);m+=I.signal-I.leak,f+=Lr(C,I,!0)==="clear"}let E=document.createElement("p");E.textContent=at("date")+" \xB7 \xD8"+2*h.radius+" \xD7 "+h.length.toFixed(1)+" mm \xB7 "+(p.volume/1e3).toFixed(2)+" cm\xB3 \xB7 "+f+"/"+M.length+" claras \xB7 contraste medio "+Math.round(m*100/M.length)+" %",ue("compareRows").prepend(E),ue("compareRows").children.length>2&&ue("compareRows").lastChild.remove()};let u=document.createElement("script");return u.src="/sunring-design/atlas.js",u.onload=()=>{ue("atlas").innerHTML='<svg viewBox="0 0 360 180"><path fill="#557575" fill-rule="evenodd" d="'+coast+'"/><path stroke="#b2d8d5" opacity=".32" d="M0 90H360M180 0V180"/><circle r="4" fill="#ffbf64"/></svg>';let h=ue("atlas").firstChild;function p(){h.lastChild.setAttribute("transform","translate("+(180+xt("lon"))+" "+(90-xt("lat"))+")")}function d(y,f,m,b){ue("locality").value=y,ue("lat").value=f,ue("lon").value=m,ue("city").value="Personalizada",ue("elev").value=0,ue("matches").replaceChildren();let M={ES:m<-13?"Atlantic/Canary":"Europe/Madrid",GB:"Europe/London",DE:"Europe/Berlin",FR:"Europe/Paris",IT:"Europe/Rome",JP:"Asia/Tokyo",CN:"Asia/Shanghai",AR:"America/Argentina/Buenos_Aires"}[b];M&&(ue("zone").value=M),p(),t(!1)}h.onclick=y=>{let f=new DOMPoint(y.clientX,y.clientY).matrixTransform(h.getScreenCTM().inverse());d("",(90-f.y).toFixed(4),(f.x-180).toFixed(4))};let g=y=>y.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");ue("locality").oninput=()=>{let y=g(at("locality").trim());if(ue("matches").replaceChildren(),!(y.length<2))for(let[f,m,b,M]of cities.filter(E=>g(E[0]).startsWith(y)||{London:"londres",Lisbon:"lisboa",Tokyo:"tokio",Beijing:"pekin","New York":"nueva york"}[E[0]]?.startsWith(y)).slice(0,6)){let E=document.createElement("button");E.textContent=f+" \xB7 "+m,E.onclick=()=>d(f,b,M,m),ue("matches").append(E)}},ue("city").addEventListener("change",()=>{ue("locality").value=at("city"),p()});for(let y of["lat","lon"])ue(y).addEventListener("input",p);p()},document.head.append(u),a(),()=>{if(l={},c(),n)return;let h=ue("dial").getContext("2d");h.fillStyle="#142a29",h.fillRect(0,0,480,132),h.textAlign="center",h.font="16px system-ui";for(let p=-30;p<=30;p++){let d=240+p*7;h.fillStyle="#edc489",h.fillRect(d,50,1,p%5?8:18),p%10===0&&h.fillText(p+"\xB0",d,90)}h.fillStyle="#e5915f",h.fillRect(239+xt("trim")*7,30,3,44),h.fillText(at("trim")+"\xB0 \xB7 \u03B4 "+Nt(at("date")).toFixed(2)+"\xB0",240,117),ue("programHint").textContent=at("program")==="full"?"06:20\u201317:40 \xB7 canales extremos experimentales. El Sol rasante limita la lectura.":""}}var Gf=0,wu=1,Wf=2;var Ah=1,Xf=2,yi=3,Wi=0,dn=1,vn=2,Hi=0,Zr=1,Eu=2,Tu=3,Au=4,qf=5,pr=100,$f=101,Yf=102,Zf=103,Jf=104,jf=200,Kf=201,Qf=202,ep=203,xl=204,Ml=205,tp=206,np=207,ip=208,rp=209,sp=210,ap=211,op=212,lp=213,cp=214,bl=0,Sl=1,wl=2,Qr=3,El=4,Tl=5,Al=6,Cl=7,Ch=0,up=1,hp=2,Gi=0,dp=1,fp=2,pp=3,Fc=4,mp=5,gp=6,vp=7;var Rh=300,es=301,ts=302,Rl=303,Pl=304,uo=306,Il=1e3,bi=1001,Ll=1002,Vn=1003,_p=1004;var da=1005;var Qn=1006,ko=1007;var gr=1008;var Ei=1009,Ph=1010,Ih=1011,ks=1012,Oc=1013,vr=1014,Si=1015,js=1016,Bc=1017,zc=1018,ns=1020,Lh=35902,Dh=1021,Uh=1022,ei=1023,Nh=1024,Fh=1025,Jr=1026,is=1027,Oh=1028,kc=1029,Bh=1030,Vc=1031;var Hc=1033,Fa=33776,Oa=33777,Ba=33778,za=33779,Dl=35840,Ul=35841,Nl=35842,Fl=35843,Ol=36196,Bl=37492,zl=37496,kl=37808,Vl=37809,Hl=37810,Gl=37811,Wl=37812,Xl=37813,ql=37814,$l=37815,Yl=37816,Zl=37817,Jl=37818,jl=37819,Kl=37820,Ql=37821,ka=36492,ec=36494,tc=36495,zh=36283,nc=36284,ic=36285,rc=36286;var Ha=2300,sc=2301,Vo=2302,Cu=2400,Ru=2401,Pu=2402;var yp=3200,xp=3201;var kh=0,Mp=1,Vi="",Un="srgb",Yi="srgb-linear",Gc="display-p3",ho="display-p3-linear",Ga="linear",Vt="srgb",Wa="rec709",Xa="p3";var Ur=7680;var Iu=519,bp=512,Sp=513,wp=514,Vh=515,Ep=516,Tp=517,Ap=518,Cp=519,Lu=35044;var Du="300 es",wi=2e3,qa=2001,Xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ho=Math.PI/180,ac=180/Math.PI;function Ks(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function Sn(i,e,t){return Math.max(e,Math.min(t,i))}function Rp(i,e){return(i%e+e)%e}function Go(i,e,t){return(1-t)*i+t*e}function Ps(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var At=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gt=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],p=n[2],d=n[5],g=n[8],y=r[0],f=r[3],m=r[6],b=r[1],M=r[4],E=r[7],L=r[2],C=r[5],I=r[8];return s[0]=o*y+a*b+l*L,s[3]=o*f+a*M+l*C,s[6]=o*m+a*E+l*I,s[1]=c*y+u*b+h*L,s[4]=c*f+u*M+h*C,s[7]=c*m+u*E+h*I,s[2]=p*y+d*b+g*L,s[5]=p*f+d*M+g*C,s[8]=p*m+d*E+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,p=a*l-u*s,d=c*s-o*l,g=t*h+n*p+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(r*c-u*n)*y,e[2]=(a*n-r*o)*y,e[3]=p*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Wo.makeScale(e,t)),this}rotate(e){return this.premultiply(Wo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wo=new gt;function Hh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function $a(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pp(){let i=$a("canvas");return i.style.display="block",i}var Uu={};function Va(i){i in Uu||(Uu[i]=!0,console.warn(i))}function Ip(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Lp(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Dp(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Nu=new gt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Fu=new gt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Is={[Yi]:{transfer:Ga,primaries:Wa,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Un]:{transfer:Vt,primaries:Wa,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ho]:{transfer:Ga,primaries:Xa,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Fu),fromReference:i=>i.applyMatrix3(Nu)},[Gc]:{transfer:Vt,primaries:Xa,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Fu),fromReference:i=>i.applyMatrix3(Nu).convertLinearToSRGB()}},Up=new Set([Yi,ho]),Lt={enabled:!0,_workingColorSpace:Yi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Up.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=Is[e].toReference,r=Is[t].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return Is[i].primaries},getTransfer:function(i){return i===Vi?Ga:Is[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(Is[e].luminanceCoefficients)}};function jr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nr,oc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Nr===void 0&&(Nr=$a("canvas")),Nr.width=e.width,Nr.height=e.height;let n=Nr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Nr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$a("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=jr(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(jr(t[n]/255)*255):t[n]=jr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Np=0,Ya=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Ks(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(qo(r[o].image)):s.push(qo(r[o]))}else s=qo(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fp=0,Nn=class i extends Xi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bi,r=bi,s=Qn,o=gr,a=ei,l=Ei,c=i.DEFAULT_ANISOTROPY,u=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Ks(),this.name="",this.source=new Ya(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Il:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case Ll:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Il:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case Ll:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Rh;Nn.DEFAULT_ANISOTROPY=1;var Ft=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],p=l[1],d=l[5],g=l[9],y=l[2],f=l[6],m=l[10];if(Math.abs(u-p)<.01&&Math.abs(h-y)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+y)<.1&&Math.abs(g+f)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,E=(d+1)/2,L=(m+1)/2,C=(u+p)/4,I=(h+y)/4,N=(g+f)/4;return M>E&&M>L?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=C/n,s=I/n):E>L?E<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),n=C/r,s=N/r):L<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),n=I/s,r=N/s),this.set(n,r,s,t),this}let b=Math.sqrt((f-g)*(f-g)+(h-y)*(h-y)+(p-u)*(p-u));return Math.abs(b)<.001&&(b=1),this.x=(f-g)/b,this.y=(h-y)/b,this.z=(p-u)/b,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lc=class extends Xi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Nn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ya(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends lc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Za=class extends Nn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cc=class extends Nn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],p=s[o+0],d=s[o+1],g=s[o+2],y=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=p,e[t+1]=d,e[t+2]=g,e[t+3]=y;return}if(h!==y||l!==p||c!==d||u!==g){let f=1-a,m=l*p+c*d+u*g+h*y,b=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let L=Math.sqrt(M),C=Math.atan2(L,m*b);f=Math.sin(f*C)/L,a=Math.sin(a*C)/L}let E=a*b;if(l=l*f+p*E,c=c*f+d*E,u=u*f+g*E,h=h*f+y*E,f===1-a){let L=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=L,c*=L,u*=L,h*=L}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[o],p=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*d-c*p,e[t+1]=l*g+u*p+c*h-a*d,e[t+2]=c*g+u*d+a*p-l*h,e[t+3]=u*g-a*h-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),h=a(s/2),p=l(n/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=p*u*h+c*d*g,this._y=c*d*h-p*u*g,this._z=c*u*g+p*d*h,this._w=c*u*h-p*d*g;break;case"YXZ":this._x=p*u*h+c*d*g,this._y=c*d*h-p*u*g,this._z=c*u*g-p*d*h,this._w=c*u*h+p*d*g;break;case"ZXY":this._x=p*u*h-c*d*g,this._y=c*d*h+p*u*g,this._z=c*u*g+p*d*h,this._w=c*u*h-p*d*g;break;case"ZYX":this._x=p*u*h-c*d*g,this._y=c*d*h+p*u*g,this._z=c*u*g-p*d*h,this._w=c*u*h+p*d*g;break;case"YZX":this._x=p*u*h+c*d*g,this._y=c*d*h+p*u*g,this._z=c*u*g-p*d*h,this._w=c*u*h-p*d*g;break;case"XZY":this._x=p*u*h-c*d*g,this._y=c*d*h-p*u*g,this._z=c*u*g+p*d*h,this._w=c*u*h+p*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],p=n+a+h;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Sn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,p=Math.sin(t*u)/c;return this._w=o*h+this._w*p,this._x=n*h+this._x*p,this._y=r*h+this._y*p,this._z=s*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ou.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ou.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $o.copy(this).projectOnVector(e),this.sub($o)}reflect(e){return this.sub($o.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Sn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$o=new G,Ou=new qi,ti=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(s,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fa.copy(n.boundingBox)),fa.applyMatrix4(e.matrixWorld),this.union(fa)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ls),pa.subVectors(this.max,Ls),Fr.subVectors(e.a,Ls),Or.subVectors(e.b,Ls),Br.subVectors(e.c,Ls),Ni.subVectors(Or,Fr),Fi.subVectors(Br,Or),or.subVectors(Fr,Br);let t=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-or.z,or.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,or.z,0,-or.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-or.y,or.x,0];return!Yo(t,Fr,Or,Br,pa)||(t=[1,0,0,0,1,0,0,0,1],!Yo(t,Fr,Or,Br,pa))?!1:(ma.crossVectors(Ni,Fi),t=[ma.x,ma.y,ma.z],Yo(t,Fr,Or,Br,pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},pi=[new G,new G,new G,new G,new G,new G,new G,new G],Jn=new G,fa=new ti,Fr=new G,Or=new G,Br=new G,Ni=new G,Fi=new G,or=new G,Ls=new G,pa=new G,ma=new G,lr=new G;function Yo(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){lr.fromArray(i,s);let a=r.x*Math.abs(lr.x)+r.y*Math.abs(lr.y)+r.z*Math.abs(lr.z),l=e.dot(lr),c=t.dot(lr),u=n.dot(lr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Op=new ti,Ds=new G,Zo=new G,rs=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Op.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ds.subVectors(e,this.center);let t=Ds.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ds,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ds.copy(e.center).add(Zo)),this.expandByPoint(Ds.copy(e.center).sub(Zo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},mi=new G,Jo=new G,ga=new G,Oi=new G,jo=new G,va=new G,Ko=new G,Vs=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Jo.copy(e).add(t).multiplyScalar(.5),ga.copy(t).sub(e).normalize(),Oi.copy(this.origin).sub(Jo);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ga),a=Oi.dot(this.direction),l=-Oi.dot(ga),c=Oi.lengthSq(),u=Math.abs(1-o*o),h,p,d,g;if(u>0)if(h=o*l-a,p=o*a-l,g=s*u,h>=0)if(p>=-g)if(p<=g){let y=1/u;h*=y,p*=y,d=h*(h+o*p+2*a)+p*(o*h+p+2*l)+c}else p=s,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*l)+c;else p=-s,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*l)+c;else p<=-g?(h=Math.max(0,-(-o*s+a)),p=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+p*(p+2*l)+c):p<=g?(h=0,p=Math.min(Math.max(-s,-l),s),d=p*(p+2*l)+c):(h=Math.max(0,-(o*s+a)),p=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+p*(p+2*l)+c);else p=o>0?-s:s,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Jo).addScaledVector(ga,p),d}intersectSphere(e,t){mi.subVectors(e.center,this.origin);let n=mi.dot(this.direction),r=mi.dot(mi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),u>=0?(s=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(s=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-p.z)*h,l=(e.max.z-p.z)*h):(a=(e.max.z-p.z)*h,l=(e.min.z-p.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,r,s){jo.subVectors(t,e),va.subVectors(n,e),Ko.crossVectors(jo,va);let o=this.direction.dot(Ko),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Oi.subVectors(this.origin,e);let l=a*this.direction.dot(va.crossVectors(Oi,va));if(l<0)return null;let c=a*this.direction.dot(jo.cross(Oi));if(c<0||l+c>o)return null;let u=-a*Oi.dot(Ko);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class i{constructor(e,t,n,r,s,o,a,l,c,u,h,p,d,g,y,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,h,p,d,g,y,f)}set(e,t,n,r,s,o,a,l,c,u,h,p,d,g,y,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=p,m[3]=d,m[7]=g,m[11]=y,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/zr.setFromMatrixColumn(e,0).length(),s=1/zr.setFromMatrixColumn(e,1).length(),o=1/zr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let p=o*u,d=o*h,g=a*u,y=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=p-y*c,t[9]=-a*l,t[2]=y-p*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*u,d=l*h,g=c*u,y=c*h;t[0]=p+y*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=y+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*u,d=l*h,g=c*u,y=c*h;t[0]=p-y*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=y-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*u,d=o*h,g=a*u,y=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=p*c+y,t[1]=l*h,t[5]=y*c+p,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,d=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=y-p*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=p-y*h}else if(e.order==="XZY"){let p=o*l,d=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=p*h+y,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=y*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bp,e,zp)}lookAt(e,t,n){let r=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Bi.crossVectors(n,Ln),Bi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Bi.crossVectors(n,Ln)),Bi.normalize(),_a.crossVectors(Ln,Bi),r[0]=Bi.x,r[4]=_a.x,r[8]=Ln.x,r[1]=Bi.y,r[5]=_a.y,r[9]=Ln.y,r[2]=Bi.z,r[6]=_a.z,r[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],p=n[9],d=n[13],g=n[2],y=n[6],f=n[10],m=n[14],b=n[3],M=n[7],E=n[11],L=n[15],C=r[0],I=r[4],N=r[8],Y=r[12],x=r[1],w=r[5],z=r[9],k=r[13],H=r[2],Z=r[6],V=r[10],ne=r[14],Q=r[3],Se=r[7],we=r[11],ke=r[15];return s[0]=o*C+a*x+l*H+c*Q,s[4]=o*I+a*w+l*Z+c*Se,s[8]=o*N+a*z+l*V+c*we,s[12]=o*Y+a*k+l*ne+c*ke,s[1]=u*C+h*x+p*H+d*Q,s[5]=u*I+h*w+p*Z+d*Se,s[9]=u*N+h*z+p*V+d*we,s[13]=u*Y+h*k+p*ne+d*ke,s[2]=g*C+y*x+f*H+m*Q,s[6]=g*I+y*w+f*Z+m*Se,s[10]=g*N+y*z+f*V+m*we,s[14]=g*Y+y*k+f*ne+m*ke,s[3]=b*C+M*x+E*H+L*Q,s[7]=b*I+M*w+E*Z+L*Se,s[11]=b*N+M*z+E*V+L*we,s[15]=b*Y+M*k+E*ne+L*ke,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],p=e[10],d=e[14],g=e[3],y=e[7],f=e[11],m=e[15];return g*(+s*l*h-r*c*h-s*a*p+n*c*p+r*a*d-n*l*d)+y*(+t*l*d-t*c*p+s*o*p-r*o*d+r*c*u-s*l*u)+f*(+t*c*h-t*a*d-s*o*h+n*o*d+s*a*u-n*c*u)+m*(-r*a*u-t*l*h+t*a*p+r*o*h-n*o*p+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],p=e[10],d=e[11],g=e[12],y=e[13],f=e[14],m=e[15],b=h*f*c-y*p*c+y*l*d-a*f*d-h*l*m+a*p*m,M=g*p*c-u*f*c-g*l*d+o*f*d+u*l*m-o*p*m,E=u*y*c-g*h*c+g*a*d-o*y*d-u*a*m+o*h*m,L=g*h*l-u*y*l-g*a*p+o*y*p+u*a*f-o*h*f,C=t*b+n*M+r*E+s*L;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/C;return e[0]=b*I,e[1]=(y*p*s-h*f*s-y*r*d+n*f*d+h*r*m-n*p*m)*I,e[2]=(a*f*s-y*l*s+y*r*c-n*f*c-a*r*m+n*l*m)*I,e[3]=(h*l*s-a*p*s-h*r*c+n*p*c+a*r*d-n*l*d)*I,e[4]=M*I,e[5]=(u*f*s-g*p*s+g*r*d-t*f*d-u*r*m+t*p*m)*I,e[6]=(g*l*s-o*f*s-g*r*c+t*f*c+o*r*m-t*l*m)*I,e[7]=(o*p*s-u*l*s+u*r*c-t*p*c-o*r*d+t*l*d)*I,e[8]=E*I,e[9]=(g*h*s-u*y*s-g*n*d+t*y*d+u*n*m-t*h*m)*I,e[10]=(o*y*s-g*a*s+g*n*c-t*y*c-o*n*m+t*a*m)*I,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*d-t*a*d)*I,e[12]=L*I,e[13]=(u*y*r-g*h*r+g*n*p-t*y*p-u*n*f+t*h*f)*I,e[14]=(g*a*r-o*y*r-g*n*l+t*y*l+o*n*f-t*a*f)*I,e[15]=(o*h*r-u*a*r+u*n*l-t*h*l-o*n*p+t*a*p)*I,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,p=s*c,d=s*u,g=s*h,y=o*u,f=o*h,m=a*h,b=l*c,M=l*u,E=l*h,L=n.x,C=n.y,I=n.z;return r[0]=(1-(y+m))*L,r[1]=(d+E)*L,r[2]=(g-M)*L,r[3]=0,r[4]=(d-E)*C,r[5]=(1-(p+m))*C,r[6]=(f+b)*C,r[7]=0,r[8]=(g+M)*I,r[9]=(f-b)*I,r[10]=(1-(p+y))*I,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=zr.set(r[0],r[1],r[2]).length(),o=zr.set(r[4],r[5],r[6]).length(),a=zr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],jn.copy(this);let c=1/s,u=1/o,h=1/a;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=u,jn.elements[5]*=u,jn.elements[6]*=u,jn.elements[8]*=h,jn.elements[9]*=h,jn.elements[10]*=h,t.setFromRotationMatrix(jn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=wi){let l=this.elements,c=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),p=(n+r)/(n-r),d,g;if(a===wi)d=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===qa)d=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=wi){let l=this.elements,c=1/(t-e),u=1/(n-r),h=1/(o-s),p=(t+e)*c,d=(n+r)*u,g,y;if(a===wi)g=(o+s)*h,y=-2*h;else if(a===qa)g=s*h,y=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zr=new G,jn=new kt,Bp=new G(0,0,0),zp=new G(1,1,1),Bi=new G,_a=new G,Ln=new G,Bu=new kt,zu=new qi,li=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],p=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Sn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Sn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Sn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zu.setFromEuler(this),this.setFromQuaternion(zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var Hs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},kp=0,ku=new G,kr=new qi,gi=new kt,ya=new G,Us=new G,Vp=new G,Hp=new qi,Vu=new G(1,0,0),Hu=new G(0,1,0),Gu=new G(0,0,1),Wu={type:"added"},Gp={type:"removed"},Vr={type:"childadded",child:null},Qo={type:"childremoved",child:null},fn=class i extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new li,n=new qi,r=new G(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new kt},normalMatrix:{value:new gt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.multiply(kr),this}rotateOnWorldAxis(e,t){return kr.setFromAxisAngle(e,t),this.quaternion.premultiply(kr),this}rotateX(e){return this.rotateOnAxis(Vu,e)}rotateY(e){return this.rotateOnAxis(Hu,e)}rotateZ(e){return this.rotateOnAxis(Gu,e)}translateOnAxis(e,t){return ku.copy(e).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vu,e)}translateY(e){return this.translateOnAxis(Hu,e)}translateZ(e){return this.translateOnAxis(Gu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ya.copy(e):ya.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Us,ya,this.up):gi.lookAt(ya,Us,this.up),this.quaternion.setFromRotationMatrix(gi),r&&(gi.extractRotation(r.matrixWorld),kr.setFromRotationMatrix(gi),this.quaternion.premultiply(kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wu),Vr.child=e,this.dispatchEvent(Vr),Vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gp),Qo.child=e,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wu),Vr.child=e,this.dispatchEvent(Vr),Vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,Vp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,Hp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),p=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};fn.DEFAULT_UP=new G(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kn=new G,vi=new G,el=new G,_i=new G,Hr=new G,Gr=new G,Xu=new G,tl=new G,nl=new G,il=new G,rl=new Ft,sl=new Ft,al=new Ft,Mi=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Kn.subVectors(e,t),r.cross(Kn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Kn.subVectors(r,t),vi.subVectors(n,t),el.subVectors(e,t);let o=Kn.dot(Kn),a=Kn.dot(vi),l=Kn.dot(el),c=vi.dot(vi),u=vi.dot(el),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let p=1/h,d=(c*l-a*u)*p,g=(o*u-a*l)*p;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,_i.x),l.addScaledVector(o,_i.y),l.addScaledVector(a,_i.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return rl.setScalar(0),sl.setScalar(0),al.setScalar(0),rl.fromBufferAttribute(e,t),sl.fromBufferAttribute(e,n),al.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(rl,s.x),o.addScaledVector(sl,s.y),o.addScaledVector(al,s.z),o}static isFrontFacing(e,t,n,r){return Kn.subVectors(n,t),vi.subVectors(e,t),Kn.cross(vi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Kn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Hr.subVectors(r,n),Gr.subVectors(s,n),tl.subVectors(e,n);let l=Hr.dot(tl),c=Gr.dot(tl);if(l<=0&&c<=0)return t.copy(n);nl.subVectors(e,r);let u=Hr.dot(nl),h=Gr.dot(nl);if(u>=0&&h<=u)return t.copy(r);let p=l*h-u*c;if(p<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Hr,o);il.subVectors(e,s);let d=Hr.dot(il),g=Gr.dot(il);if(g>=0&&d<=g)return t.copy(s);let y=d*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Gr,a);let f=u*g-d*h;if(f<=0&&h-u>=0&&d-g>=0)return Xu.subVectors(s,r),a=(h-u)/(h-u+(d-g)),t.copy(r).addScaledVector(Xu,a);let m=1/(f+y+p);return o=y*m,a=p*m,t.copy(n).addScaledVector(Hr,o).addScaledVector(Gr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},xa={h:0,s:0,l:0};function ol(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var _t=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Lt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Lt.workingColorSpace){if(e=Rp(e,1),t=Sn(t,0,1),n=Sn(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=ol(o,s,e+1/3),this.g=ol(o,s,e),this.b=ol(o,s,e-1/3)}return Lt.toWorkingColorSpace(this,r),this}setStyle(e,t=Un){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Un){let n=Gh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jr(e.r),this.g=jr(e.g),this.b=jr(e.b),this}copyLinearToSRGB(e){return this.r=Xo(e.r),this.g=Xo(e.g),this.b=Xo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Un){return Lt.fromWorkingColorSpace(hn.copy(this),e),Math.round(Sn(hn.r*255,0,255))*65536+Math.round(Sn(hn.g*255,0,255))*256+Math.round(Sn(hn.b*255,0,255))}getHexString(e=Un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.fromWorkingColorSpace(hn.copy(this),t);let n=hn.r,r=hn.g,s=hn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Lt.workingColorSpace){return Lt.fromWorkingColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Un){Lt.fromWorkingColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,r=hn.b;return e!==Un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(xa);let n=Go(zi.h,xa.h,t),r=Go(zi.s,xa.s,t),s=Go(zi.l,xa.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new _t;_t.NAMES=Gh;var Wp=0,$i=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Ks(),this.name="",this.type="Material",this.blending=Zr,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xl,this.blendDst=Ml,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zr&&(n.blending=this.blending),this.side!==Wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ml&&(n.blendDst=this.blendDst),this.blendEquation!==pr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Iu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ur&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ur&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ur&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Hn=class extends $i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var jt=new G,Ma=new At,_n=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lu,this.updateRanges=[],this.gpuType=Si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ma.fromBufferAttribute(this,t),Ma.applyMatrix3(e),this.setXY(t,Ma.x,Ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ps(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ps(t,this.array)),t}setX(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ps(t,this.array)),t}setY(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ps(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ps(t,this.array)),t}setW(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),r=bn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),n=bn(n,this.array),r=bn(r,this.array),s=bn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lu&&(e.usage=this.usage),e}};var Ja=class extends _n{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ja=class extends _n{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Wt=class extends _n{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xp=0,kn=new kt,ll=new fn,Wr=new G,Dn=new ti,Ns=new ti,rn=new G,pn=class i extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Ks(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hh(e)?ja:Ja)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new gt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return ll.lookAt(e),ll.updateMatrix(),this.applyMatrix4(ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Wt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Dn.setFromBufferAttribute(s),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ns.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Dn.min,Ns.min),Dn.expandByPoint(rn),rn.addVectors(Dn.max,Ns.max),Dn.expandByPoint(rn)):(Dn.expandByPoint(Ns.min),Dn.expandByPoint(Ns.max))}Dn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)rn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(rn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)rn.fromBufferAttribute(a,c),l&&(Wr.fromBufferAttribute(e,c),rn.add(Wr)),r=Math.max(r,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _n(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<n.count;N++)a[N]=new G,l[N]=new G;let c=new G,u=new G,h=new G,p=new At,d=new At,g=new At,y=new G,f=new G;function m(N,Y,x){c.fromBufferAttribute(n,N),u.fromBufferAttribute(n,Y),h.fromBufferAttribute(n,x),p.fromBufferAttribute(s,N),d.fromBufferAttribute(s,Y),g.fromBufferAttribute(s,x),u.sub(c),h.sub(c),d.sub(p),g.sub(p);let w=1/(d.x*g.y-g.x*d.y);isFinite(w)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(w),f.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(w),a[N].add(y),a[Y].add(y),a[x].add(y),l[N].add(f),l[Y].add(f),l[x].add(f))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let N=0,Y=b.length;N<Y;++N){let x=b[N],w=x.start,z=x.count;for(let k=w,H=w+z;k<H;k+=3)m(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let M=new G,E=new G,L=new G,C=new G;function I(N){L.fromBufferAttribute(r,N),C.copy(L);let Y=a[N];M.copy(Y),M.sub(L.multiplyScalar(L.dot(Y))).normalize(),E.crossVectors(C,Y);let w=E.dot(l[N])<0?-1:1;o.setXYZW(N,M.x,M.y,M.z,w)}for(let N=0,Y=b.length;N<Y;++N){let x=b[N],w=x.start,z=x.count;for(let k=w,H=w+z;k<H;k+=3)I(e.getX(k+0)),I(e.getX(k+1)),I(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let r=new G,s=new G,o=new G,a=new G,l=new G,c=new G,u=new G,h=new G;if(e)for(let p=0,d=e.count;p<d;p+=3){let g=e.getX(p+0),y=e.getX(p+1),f=e.getX(p+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,f),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,f),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,p=new c.constructor(l.length*u),d=0,g=0;for(let y=0,f=l.length;y<f;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*u;for(let m=0;m<u;m++)p[g++]=c[d++]}return new _n(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let p=c[u],d=e(p,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,p=c.length;h<p;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let p=0,d=h.length;p<d;p++)u.push(h[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qu=new kt,cr=new Vs,ba=new rs,$u=new G,Sa=new G,wa=new G,Ea=new G,cl=new G,Ta=new G,Yu=new G,Aa=new G,Dt=class extends fn{constructor(e=new pn,t=new Hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ta.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(cl.fromBufferAttribute(h,e),o?Ta.addScaledVector(cl,u):Ta.addScaledVector(cl.sub(t),u))}t.add(Ta)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(s),cr.copy(e.ray).recast(e.near),!(ba.containsPoint(cr.origin)===!1&&(cr.intersectSphere(ba,$u)===null||cr.origin.distanceToSquared($u)>(e.far-e.near)**2))&&(qu.copy(s).invert(),cr.copy(e.ray).applyMatrix4(qu),!(n.boundingBox!==null&&cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,cr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,p=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let f=p[g],m=o[f.materialIndex],b=Math.max(f.start,d.start),M=Math.min(a.count,Math.min(f.start+f.count,d.start+d.count));for(let E=b,L=M;E<L;E+=3){let C=a.getX(E),I=a.getX(E+1),N=a.getX(E+2);r=Ca(this,m,e,n,c,u,h,C,I,N),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=f.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let f=g,m=y;f<m;f+=3){let b=a.getX(f),M=a.getX(f+1),E=a.getX(f+2);r=Ca(this,o,e,n,c,u,h,b,M,E),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=p.length;g<y;g++){let f=p[g],m=o[f.materialIndex],b=Math.max(f.start,d.start),M=Math.min(l.count,Math.min(f.start+f.count,d.start+d.count));for(let E=b,L=M;E<L;E+=3){let C=E,I=E+1,N=E+2;r=Ca(this,m,e,n,c,u,h,C,I,N),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=f.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let f=g,m=y;f<m;f+=3){let b=f,M=f+1,E=f+2;r=Ca(this,o,e,n,c,u,h,b,M,E),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}}};function qp(i,e,t,n,r,s,o,a){let l;if(e.side===dn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Wi,a),l===null)return null;Aa.copy(a),Aa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Aa);return c<t.near||c>t.far?null:{distance:c,point:Aa.clone(),object:i}}function Ca(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Sa),i.getVertexPosition(l,wa),i.getVertexPosition(c,Ea);let u=qp(i,e,t,n,Sa,wa,Ea,Yu);if(u){let h=new G;Mi.getBarycoord(Yu,Sa,wa,Ea,h),r&&(u.uv=Mi.getInterpolatedAttribute(r,a,l,c,h,new At)),s&&(u.uv1=Mi.getInterpolatedAttribute(s,a,l,c,h,new At)),o&&(u.normal=Mi.getInterpolatedAttribute(o,a,l,c,h,new G),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new G,materialIndex:0};Mi.getNormal(Sa,wa,Ea,p.normal),u.face=p,u.barycoord=h}return u}var _r=class i extends pn{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],p=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(h,2));function g(y,f,m,b,M,E,L,C,I,N,Y){let x=E/I,w=L/N,z=E/2,k=L/2,H=C/2,Z=I+1,V=N+1,ne=0,Q=0,Se=new G;for(let we=0;we<V;we++){let ke=we*w-k;for(let st=0;st<Z;st++){let ut=st*x-z;Se[y]=ut*b,Se[f]=ke*M,Se[m]=H,c.push(Se.x,Se.y,Se.z),Se[y]=0,Se[f]=0,Se[m]=C>0?1:-1,u.push(Se.x,Se.y,Se.z),h.push(st/I),h.push(1-we/N),ne+=1}}for(let we=0;we<N;we++)for(let ke=0;ke<I;ke++){let st=p+ke+Z*we,ut=p+ke+Z*(we+1),oe=p+(ke+1)+Z*(we+1),le=p+(ke+1)+Z*we;l.push(st,ut,le),l.push(ut,oe,le),Q+=6}a.addGroup(d,Q,Y),d+=Q,p+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ss(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=ss(i[t]);for(let r in n)e[r]=n[r]}return e}function $p(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Lt.workingColorSpace}var Yp={clone:ss,merge:gn},Zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ci=class extends $i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zp,this.fragmentShader=Jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=$p(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ka=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=wi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new G,Zu=new At,Ju=new At,wn=class extends Ka{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ac*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ho*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ac*2*Math.atan(Math.tan(Ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,Zu,Ju),t.subVectors(Ju,Zu)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ho*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xr=-90,qr=1,uc=class extends fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new wn(Xr,qr,e,t);r.layers=this.layers,this.add(r);let s=new wn(Xr,qr,e,t);s.layers=this.layers,this.add(s);let o=new wn(Xr,qr,e,t);o.layers=this.layers,this.add(o);let a=new wn(Xr,qr,e,t);a.layers=this.layers,this.add(a);let l=new wn(Xr,qr,e,t);l.layers=this.layers,this.add(l);let c=new wn(Xr,qr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===wi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qa)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,p,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Qa=class extends Nn{constructor(e,t,n,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:es,super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hc=class extends Ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Qa(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Qn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _r(5,5,5),s=new ci({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Hi});s.uniforms.tEquirect.value=t;let o=new Dt(r,s),a=t.minFilter;return t.minFilter===gr&&(t.minFilter=Qn),new uc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},ul=new G,jp=new G,Kp=new gt,xi=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ul.subVectors(n,t).cross(jp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ul),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Kp.getNormalMatrix(e),r=this.coplanarPoint(ul).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ur=new rs,Ra=new G,Gs=class{constructor(e=new xi,t=new xi,n=new xi,r=new xi,s=new xi,o=new xi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wi){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],h=r[6],p=r[7],d=r[8],g=r[9],y=r[10],f=r[11],m=r[12],b=r[13],M=r[14],E=r[15];if(n[0].setComponents(l-s,p-c,f-d,E-m).normalize(),n[1].setComponents(l+s,p+c,f+d,E+m).normalize(),n[2].setComponents(l+o,p+u,f+g,E+b).normalize(),n[3].setComponents(l-o,p-u,f-g,E-b).normalize(),n[4].setComponents(l-a,p-h,f-y,E-M).normalize(),t===wi)n[5].setComponents(l+a,p+h,f+y,E+M).normalize();else if(t===qa)n[5].setComponents(a,h,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){return ur.center.set(0,0,0),ur.radius=.7071067811865476,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ra.x=r.normal.x>0?e.max.x:e.min.x,Ra.y=r.normal.y>0?e.max.y:e.min.y,Ra.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Xh(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Qp(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let p=0;for(let d=1;d<h.length;d++){let g=h[p],y=h[d];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++p,h[p]=y)}h.length=p+1;for(let d=0,g=h.length;d<g;d++){let y=h[d];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var as=class i extends pn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,h=e/a,p=t/l,d=[],g=[],y=[],f=[];for(let m=0;m<u;m++){let b=m*p-o;for(let M=0;M<c;M++){let E=M*h-s;g.push(E,-b,0),y.push(0,0,1),f.push(M/a),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<a;b++){let M=b+c*m,E=b+c*(m+1),L=b+1+c*(m+1),C=b+1+c*m;d.push(M,E,C),d.push(E,L,C)}this.setIndex(d),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(y,3)),this.setAttribute("uv",new Wt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tm=`#ifdef USE_ALPHAHASH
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
#endif`,nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,am=`#ifdef USE_AOMAP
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
#endif`,om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lm=`#ifdef USE_BATCHING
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
#endif`,cm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fm=`#ifdef USE_IRIDESCENCE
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
#endif`,pm=`#ifdef USE_BUMPMAP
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Sm=`#define PI 3.141592653589793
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
} // validated`,wm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Em=`vec3 transformedNormal = objectNormal;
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
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Im=`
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
}`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,km=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vm=`#ifdef USE_GRADIENTMAP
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
}`,Hm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xm=`uniform bool receiveShadow;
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
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,$m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jm=`PhysicalMaterial material;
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
#endif`,Km=`struct PhysicalMaterial {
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
}`,Qm=`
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
#endif`,eg=`#if defined( RE_IndirectDiffuse )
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ng=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ig=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cg=`#if defined( USE_POINTS_UV )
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
#endif`,ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mg=`#ifdef USE_MORPHTARGETS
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
#endif`,gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bg=`#ifdef USE_NORMALMAP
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
#endif`,Sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bg=`float getShadowMask() {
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
}`,zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,Vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hg=`#ifdef USE_SKINNING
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
#endif`,Gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$g=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e0=`uniform sampler2D t2D;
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
}`,t0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,i0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s0=`#include <common>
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
}`,a0=`#if DEPTH_PACKING == 3200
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
}`,o0=`#define DISTANCE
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
}`,l0=`#define DISTANCE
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
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h0=`uniform float scale;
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
}`,d0=`uniform vec3 diffuse;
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
}`,f0=`#include <common>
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#define LAMBERT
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
}`,g0=`#define LAMBERT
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
}`,v0=`#define MATCAP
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
}`,_0=`#define MATCAP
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
}`,y0=`#define NORMAL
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
}`,x0=`#define NORMAL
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
}`,M0=`#define PHONG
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
}`,b0=`#define PHONG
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
}`,S0=`#define STANDARD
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
}`,w0=`#define STANDARD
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
}`,E0=`#define TOON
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
}`,T0=`#define TOON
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
}`,A0=`uniform float size;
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
}`,C0=`uniform vec3 diffuse;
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
}`,R0=`#include <common>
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
}`,P0=`uniform vec3 color;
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
}`,I0=`uniform float rotation;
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
}`,L0=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:em,alphahash_pars_fragment:tm,alphamap_fragment:nm,alphamap_pars_fragment:im,alphatest_fragment:rm,alphatest_pars_fragment:sm,aomap_fragment:am,aomap_pars_fragment:om,batching_pars_vertex:lm,batching_vertex:cm,begin_vertex:um,beginnormal_vertex:hm,bsdfs:dm,iridescence_fragment:fm,bumpmap_pars_fragment:pm,clipping_planes_fragment:mm,clipping_planes_pars_fragment:gm,clipping_planes_pars_vertex:vm,clipping_planes_vertex:_m,color_fragment:ym,color_pars_fragment:xm,color_pars_vertex:Mm,color_vertex:bm,common:Sm,cube_uv_reflection_fragment:wm,defaultnormal_vertex:Em,displacementmap_pars_vertex:Tm,displacementmap_vertex:Am,emissivemap_fragment:Cm,emissivemap_pars_fragment:Rm,colorspace_fragment:Pm,colorspace_pars_fragment:Im,envmap_fragment:Lm,envmap_common_pars_fragment:Dm,envmap_pars_fragment:Um,envmap_pars_vertex:Nm,envmap_physical_pars_fragment:qm,envmap_vertex:Fm,fog_vertex:Om,fog_pars_vertex:Bm,fog_fragment:zm,fog_pars_fragment:km,gradientmap_pars_fragment:Vm,lightmap_pars_fragment:Hm,lights_lambert_fragment:Gm,lights_lambert_pars_fragment:Wm,lights_pars_begin:Xm,lights_toon_fragment:$m,lights_toon_pars_fragment:Ym,lights_phong_fragment:Zm,lights_phong_pars_fragment:Jm,lights_physical_fragment:jm,lights_physical_pars_fragment:Km,lights_fragment_begin:Qm,lights_fragment_maps:eg,lights_fragment_end:tg,logdepthbuf_fragment:ng,logdepthbuf_pars_fragment:ig,logdepthbuf_pars_vertex:rg,logdepthbuf_vertex:sg,map_fragment:ag,map_pars_fragment:og,map_particle_fragment:lg,map_particle_pars_fragment:cg,metalnessmap_fragment:ug,metalnessmap_pars_fragment:hg,morphinstance_vertex:dg,morphcolor_vertex:fg,morphnormal_vertex:pg,morphtarget_pars_vertex:mg,morphtarget_vertex:gg,normal_fragment_begin:vg,normal_fragment_maps:_g,normal_pars_fragment:yg,normal_pars_vertex:xg,normal_vertex:Mg,normalmap_pars_fragment:bg,clearcoat_normal_fragment_begin:Sg,clearcoat_normal_fragment_maps:wg,clearcoat_pars_fragment:Eg,iridescence_pars_fragment:Tg,opaque_fragment:Ag,packing:Cg,premultiplied_alpha_fragment:Rg,project_vertex:Pg,dithering_fragment:Ig,dithering_pars_fragment:Lg,roughnessmap_fragment:Dg,roughnessmap_pars_fragment:Ug,shadowmap_pars_fragment:Ng,shadowmap_pars_vertex:Fg,shadowmap_vertex:Og,shadowmask_pars_fragment:Bg,skinbase_vertex:zg,skinning_pars_vertex:kg,skinning_vertex:Vg,skinnormal_vertex:Hg,specularmap_fragment:Gg,specularmap_pars_fragment:Wg,tonemapping_fragment:Xg,tonemapping_pars_fragment:qg,transmission_fragment:$g,transmission_pars_fragment:Yg,uv_pars_fragment:Zg,uv_pars_vertex:Jg,uv_vertex:jg,worldpos_vertex:Kg,background_vert:Qg,background_frag:e0,backgroundCube_vert:t0,backgroundCube_frag:n0,cube_vert:i0,cube_frag:r0,depth_vert:s0,depth_frag:a0,distanceRGBA_vert:o0,distanceRGBA_frag:l0,equirect_vert:c0,equirect_frag:u0,linedashed_vert:h0,linedashed_frag:d0,meshbasic_vert:f0,meshbasic_frag:p0,meshlambert_vert:m0,meshlambert_frag:g0,meshmatcap_vert:v0,meshmatcap_frag:_0,meshnormal_vert:y0,meshnormal_frag:x0,meshphong_vert:M0,meshphong_frag:b0,meshphysical_vert:S0,meshphysical_frag:w0,meshtoon_vert:E0,meshtoon_frag:T0,points_vert:A0,points_frag:C0,shadow_vert:R0,shadow_frag:P0,sprite_vert:I0,sprite_frag:L0},Be={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},ai={basic:{uniforms:gn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:gn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new _t(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:gn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:gn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:gn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new _t(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:gn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:gn([Be.points,Be.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:gn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:gn([Be.common,Be.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:gn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:gn([Be.sprite,Be.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:gn([Be.common,Be.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:gn([Be.lights,Be.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};ai.physical={uniforms:gn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var Pa={r:0,b:0,g:0},hr=new li,D0=new kt;function U0(i,e,t,n,r,s,o){let a=new _t(0),l=s===!0?0:1,c,u,h=null,p=0,d=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?t:e).get(M)),M}function y(b){let M=!1,E=g(b);E===null?m(a,l):E&&E.isColor&&(m(E,1),M=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(b,M){let E=g(M);E&&(E.isCubeTexture||E.mapping===uo)?(u===void 0&&(u=new Dt(new _r(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:ss(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),hr.copy(M.backgroundRotation),hr.x*=-1,hr.y*=-1,hr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(D0.makeRotationFromEuler(hr)),u.material.toneMapped=Lt.getTransfer(E.colorSpace)!==Vt,(h!==E||p!==E.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=E,p=E.version,d=i.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Dt(new as(2,2),new ci({name:"BackgroundMaterial",uniforms:ss(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Lt.getTransfer(E.colorSpace)!==Vt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||p!==E.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=E,p=E.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,M){b.getRGB(Pa,Wh(i)),n.buffers.color.setClear(Pa.r,Pa.g,Pa.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,m(a,l)},render:y,addToRenderList:f}}function N0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,o=!1;function a(x,w,z,k,H){let Z=!1,V=h(k,z,w);s!==V&&(s=V,c(s.object)),Z=d(x,k,z,H),Z&&g(x,k,z,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,E(x,w,z,k),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function u(x){return i.deleteVertexArray(x)}function h(x,w,z){let k=z.wireframe===!0,H=n[x.id];H===void 0&&(H={},n[x.id]=H);let Z=H[w.id];Z===void 0&&(Z={},H[w.id]=Z);let V=Z[k];return V===void 0&&(V=p(l()),Z[k]=V),V}function p(x){let w=[],z=[],k=[];for(let H=0;H<t;H++)w[H]=0,z[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:z,attributeDivisors:k,object:x,attributes:{},index:null}}function d(x,w,z,k){let H=s.attributes,Z=w.attributes,V=0,ne=z.getAttributes();for(let Q in ne)if(ne[Q].location>=0){let we=H[Q],ke=Z[Q];if(ke===void 0&&(Q==="instanceMatrix"&&x.instanceMatrix&&(ke=x.instanceMatrix),Q==="instanceColor"&&x.instanceColor&&(ke=x.instanceColor)),we===void 0||we.attribute!==ke||ke&&we.data!==ke.data)return!0;V++}return s.attributesNum!==V||s.index!==k}function g(x,w,z,k){let H={},Z=w.attributes,V=0,ne=z.getAttributes();for(let Q in ne)if(ne[Q].location>=0){let we=Z[Q];we===void 0&&(Q==="instanceMatrix"&&x.instanceMatrix&&(we=x.instanceMatrix),Q==="instanceColor"&&x.instanceColor&&(we=x.instanceColor));let ke={};ke.attribute=we,we&&we.data&&(ke.data=we.data),H[Q]=ke,V++}s.attributes=H,s.attributesNum=V,s.index=k}function y(){let x=s.newAttributes;for(let w=0,z=x.length;w<z;w++)x[w]=0}function f(x){m(x,0)}function m(x,w){let z=s.newAttributes,k=s.enabledAttributes,H=s.attributeDivisors;z[x]=1,k[x]===0&&(i.enableVertexAttribArray(x),k[x]=1),H[x]!==w&&(i.vertexAttribDivisor(x,w),H[x]=w)}function b(){let x=s.newAttributes,w=s.enabledAttributes;for(let z=0,k=w.length;z<k;z++)w[z]!==x[z]&&(i.disableVertexAttribArray(z),w[z]=0)}function M(x,w,z,k,H,Z,V){V===!0?i.vertexAttribIPointer(x,w,z,H,Z):i.vertexAttribPointer(x,w,z,k,H,Z)}function E(x,w,z,k){y();let H=k.attributes,Z=z.getAttributes(),V=w.defaultAttributeValues;for(let ne in Z){let Q=Z[ne];if(Q.location>=0){let Se=H[ne];if(Se===void 0&&(ne==="instanceMatrix"&&x.instanceMatrix&&(Se=x.instanceMatrix),ne==="instanceColor"&&x.instanceColor&&(Se=x.instanceColor)),Se!==void 0){let we=Se.normalized,ke=Se.itemSize,st=e.get(Se);if(st===void 0)continue;let ut=st.buffer,oe=st.type,le=st.bytesPerElement,ge=oe===i.INT||oe===i.UNSIGNED_INT||Se.gpuType===Oc;if(Se.isInterleavedBufferAttribute){let he=Se.data,Re=he.stride,Me=Se.offset;if(he.isInstancedInterleavedBuffer){for(let Le=0;Le<Q.locationSize;Le++)m(Q.location+Le,he.meshPerAttribute);x.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Le=0;Le<Q.locationSize;Le++)f(Q.location+Le);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let Le=0;Le<Q.locationSize;Le++)M(Q.location+Le,ke/Q.locationSize,oe,we,Re*le,(Me+ke/Q.locationSize*Le)*le,ge)}else{if(Se.isInstancedBufferAttribute){for(let he=0;he<Q.locationSize;he++)m(Q.location+he,Se.meshPerAttribute);x.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let he=0;he<Q.locationSize;he++)f(Q.location+he);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let he=0;he<Q.locationSize;he++)M(Q.location+he,ke/Q.locationSize,oe,we,ke*le,ke/Q.locationSize*he*le,ge)}}else if(V!==void 0){let we=V[ne];if(we!==void 0)switch(we.length){case 2:i.vertexAttrib2fv(Q.location,we);break;case 3:i.vertexAttrib3fv(Q.location,we);break;case 4:i.vertexAttrib4fv(Q.location,we);break;default:i.vertexAttrib1fv(Q.location,we)}}}}b()}function L(){N();for(let x in n){let w=n[x];for(let z in w){let k=w[z];for(let H in k)u(k[H].object),delete k[H];delete w[z]}delete n[x]}}function C(x){if(n[x.id]===void 0)return;let w=n[x.id];for(let z in w){let k=w[z];for(let H in k)u(k[H].object),delete k[H];delete w[z]}delete n[x.id]}function I(x){for(let w in n){let z=n[w];if(z[x.id]===void 0)continue;let k=z[x.id];for(let H in k)u(k[H].object),delete k[H];delete z[x.id]}}function N(){Y(),o=!0,s!==r&&(s=r,c(s.object))}function Y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:N,resetDefaultState:Y,dispose:L,releaseStatesOfGeometry:C,releaseStatesOfProgram:I,initAttributes:y,enableAttribute:f,disableUnusedAttributes:b}}function F0(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function l(c,u,h,p){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],p[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,p,0,h);let g=0;for(let y=0;y<h;y++)g+=u[y];for(let y=0;y<p.length;y++)t.update(g,n,p[y])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function O0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(I){return!(I!==ei&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let N=I===js&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Ei&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Si&&!N)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(p===!0){let I=e.get("EXT_clip_control");I.clipControlEXT(I.LOWER_LEFT_EXT,I.ZERO_TO_ONE_EXT)}let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:E,vertexTextures:L,maxSamples:C}}function B0(i){let e=this,t=null,n=0,r=!1,s=!1,o=new xi,a=new gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let d=h.length!==0||p||n!==0||r;return r=p,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,p){t=u(h,p,0)},this.setState=function(h,p,d){let g=h.clippingPlanes,y=h.clipIntersection,f=h.clipShadows,m=i.get(h);if(!r||g===null||g.length===0||s&&!f)s?u(null):c();else{let b=s?0:n,M=b*4,E=m.clippingState||null;l.value=E,E=u(g,p,M,d);for(let L=0;L!==M;++L)E[L]=t[L];m.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,p,d,g){let y=h!==null?h.length:0,f=null;if(y!==0){if(f=l.value,g!==!0||f===null){let m=d+y*4,b=p.matrixWorldInverse;a.getNormalMatrix(b),(f===null||f.length<m)&&(f=new Float32Array(m));for(let M=0,E=d;M!==y;++M,E+=4)o.copy(h[M]).applyMatrix4(b,a),o.normal.toArray(f,E),f[E+3]=o.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,f}}function z0(i){let e=new WeakMap;function t(o,a){return a===Rl?o.mapping=es:a===Pl&&(o.mapping=ts),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Rl||a===Pl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new hc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var os=class extends Ka{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yr=4,ju=[.125,.215,.35,.446,.526,.582],mr=20,hl=new os,Ku=new _t,dl=null,fl=0,pl=0,ml=!1,fr=(1+Math.sqrt(5))/2,$r=1/fr,Qu=[new G(-fr,$r,0),new G(fr,$r,0),new G(-$r,0,fr),new G($r,0,fr),new G(0,fr,-$r),new G(0,fr,$r),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],ls=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){dl=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(dl,fl,pl),this._renderer.xr.enabled=ml,e.scissorTest=!1,Ia(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===es||e.mapping===ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),dl=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),pl=this._renderer.getActiveMipmapLevel(),ml=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qn,minFilter:Qn,generateMipmaps:!1,type:js,format:ei,colorSpace:Yi,depthBuffer:!1},r=eh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eh(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=k0(s)),this._blurMaterial=V0(s,e,t)}return r}_compileMaterial(e){let t=new Dt(this._lodPlanes[0],e);this._renderer.compile(t,hl)}_sceneToCubeUV(e,t,n,r){let a=new wn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,p=u.toneMapping;u.getClearColor(Ku),u.toneMapping=Gi,u.autoClear=!1;let d=new Hn({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),g=new Dt(new _r,d),y=!1,f=e.background;f?f.isColor&&(d.color.copy(f),e.background=null,y=!0):(d.color.copy(Ku),y=!0);for(let m=0;m<6;m++){let b=m%3;b===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):b===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let M=this._cubeSize;Ia(r,b*M,m>2?M:0,M,M),u.setRenderTarget(r),y&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=h,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===es||e.mapping===ts;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=nh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=th());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Dt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Ia(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,hl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Qu[(r-s-1)%Qu.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Dt(this._lodPlanes[r],c),p=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*mr-1),y=s/g,f=isFinite(s)?1+Math.floor(u*y):mr;f>mr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${mr}`);let m=[],b=0;for(let I=0;I<mr;++I){let N=I/y,Y=Math.exp(-N*N/2);m.push(Y),I===0?b+=Y:I<f&&(b+=2*Y)}for(let I=0;I<m.length;I++)m[I]=m[I]/b;p.envMap.value=e.texture,p.samples.value=f,p.weights.value=m,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:M}=this;p.dTheta.value=g,p.mipInt.value=M-n;let E=this._sizeLods[r],L=3*E*(r>M-Yr?r-M+Yr:0),C=4*(this._cubeSize-E);Ia(t,L,C,3*E,2*E),l.setRenderTarget(t),l.render(h,hl)}};function k0(i){let e=[],t=[],n=[],r=i,s=i-Yr+1+ju.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-Yr?l=ju[o-i+Yr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,p=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,y=3,f=2,m=1,b=new Float32Array(y*g*d),M=new Float32Array(f*g*d),E=new Float32Array(m*g*d);for(let C=0;C<d;C++){let I=C%3*2/3-1,N=C>2?0:-1,Y=[I,N,0,I+2/3,N,0,I+2/3,N+1,0,I,N,0,I+2/3,N+1,0,I,N+1,0];b.set(Y,y*g*C),M.set(p,f*g*C);let x=[C,C,C,C,C,C];E.set(x,m*g*C)}let L=new pn;L.setAttribute("position",new _n(b,y)),L.setAttribute("uv",new _n(M,f)),L.setAttribute("faceIndex",new _n(E,m)),e.push(L),r>Yr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function eh(i,e,t){let n=new Ti(i,e,t);return n.texture.mapping=uo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ia(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function V0(i,e,t){let n=new Float32Array(mr),r=new G(0,1,0);return new ci({name:"SphericalGaussianBlur",defines:{n:mr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Wc(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function th(){return new ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wc(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function nh(){return new ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Wc(){return`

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
	`}function H0(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Rl||l===Pl,u=l===es||l===ts;if(c||u){let h=e.get(a),p=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new ls(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new ls(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function G0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Va("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function W0(i,e,t,n){let r={},s=new WeakMap;function o(h){let p=h.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);for(let g in p.morphAttributes){let y=p.morphAttributes[g];for(let f=0,m=y.length;f<m;f++)e.remove(y[f])}p.removeEventListener("dispose",o),delete r[p.id];let d=s.get(p);d&&(e.remove(d),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(h,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,t.memory.geometries++),p}function l(h){let p=h.attributes;for(let g in p)e.update(p[g],i.ARRAY_BUFFER);let d=h.morphAttributes;for(let g in d){let y=d[g];for(let f=0,m=y.length;f<m;f++)e.update(y[f],i.ARRAY_BUFFER)}}function c(h){let p=[],d=h.index,g=h.attributes.position,y=0;if(d!==null){let b=d.array;y=d.version;for(let M=0,E=b.length;M<E;M+=3){let L=b[M+0],C=b[M+1],I=b[M+2];p.push(L,C,C,I,I,L)}}else if(g!==void 0){let b=g.array;y=g.version;for(let M=0,E=b.length/3-1;M<E;M+=3){let L=M+0,C=M+1,I=M+2;p.push(L,C,C,I,I,L)}}else return;let f=new(Hh(p)?ja:Ja)(p,1);f.version=y;let m=s.get(h);m&&e.remove(m),s.set(h,f)}function u(h){let p=s.get(h);if(p){let d=h.index;d!==null&&p.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function X0(i,e,t){let n;function r(p){n=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,d){i.drawElements(n,d,s,p*o),t.update(d,n,1)}function c(p,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,p*o,g),t.update(d,n,g))}function u(p,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,p,0,g);let f=0;for(let m=0;m<g;m++)f+=d[m];t.update(f,n,1)}function h(p,d,g,y){if(g===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<p.length;m++)c(p[m]/o,d[m],y[m]);else{f.multiDrawElementsInstancedWEBGL(n,d,0,s,p,0,y,0,g);let m=0;for(let b=0;b<g;b++)m+=d[b];for(let b=0;b<y.length;b++)t.update(m,n,y[b])}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function q0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function $0(i,e,t){let n=new WeakMap,r=new Ft;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==h){let Y=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",Y)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),y===!0&&(M=3);let E=a.attributes.position.count*M,L=1;E>e.maxTextureSize&&(L=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let C=new Float32Array(E*L*4*h),I=new Za(C,E,L,h);I.type=Si,I.needsUpdate=!0;let N=M*4;for(let x=0;x<h;x++){let w=f[x],z=m[x],k=b[x],H=E*L*4*x;for(let Z=0;Z<w.count;Z++){let V=Z*N;d===!0&&(r.fromBufferAttribute(w,Z),C[H+V+0]=r.x,C[H+V+1]=r.y,C[H+V+2]=r.z,C[H+V+3]=0),g===!0&&(r.fromBufferAttribute(z,Z),C[H+V+4]=r.x,C[H+V+5]=r.y,C[H+V+6]=r.z,C[H+V+7]=0),y===!0&&(r.fromBufferAttribute(k,Z),C[H+V+8]=r.x,C[H+V+9]=r.y,C[H+V+10]=r.z,C[H+V+11]=k.itemSize===4?r.w:1)}}p={count:h,texture:I,size:new At(E,L)},n.set(a,p),a.addEventListener("dispose",Y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function Y0(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var eo=class extends Nn{constructor(e,t,n,r,s,o,a,l,c,u=Jr){if(u!==Jr&&u!==is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Jr&&(n=vr),n===void 0&&u===is&&(n=ns),super(null,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Vn,this.minFilter=l!==void 0?l:Vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qh=new Nn,ih=new eo(1,1),$h=new Za,Yh=new cc,Zh=new Qa,rh=[],sh=[],ah=new Float32Array(16),oh=new Float32Array(9),lh=new Float32Array(4);function hs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=rh[r];if(s===void 0&&(s=new Float32Array(r),rh[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fo(i,e){let t=sh[e];t===void 0&&(t=new Int32Array(e),sh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Z0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function J0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function j0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function K0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function Q0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;lh.set(n),i.uniformMatrix2fv(this.addr,!1,lh),tn(t,n)}}function ev(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;oh.set(n),i.uniformMatrix3fv(this.addr,!1,oh),tn(t,n)}}function tv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;ah.set(n),i.uniformMatrix4fv(this.addr,!1,ah),tn(t,n)}}function nv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function av(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function uv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(ih.compareFunction=Vh,s=ih):s=qh,t.setTexture2D(e||s,r)}function hv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Yh,r)}function dv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Zh,r)}function fv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||$h,r)}function pv(i){switch(i){case 5126:return Z0;case 35664:return J0;case 35665:return j0;case 35666:return K0;case 35674:return Q0;case 35675:return ev;case 35676:return tv;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return rv;case 35669:case 35673:return sv;case 5125:return av;case 36294:return ov;case 36295:return lv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return uv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return fv}}function mv(i,e){i.uniform1fv(this.addr,e)}function gv(i,e){let t=hs(e,this.size,2);i.uniform2fv(this.addr,t)}function vv(i,e){let t=hs(e,this.size,3);i.uniform3fv(this.addr,t)}function _v(i,e){let t=hs(e,this.size,4);i.uniform4fv(this.addr,t)}function yv(i,e){let t=hs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xv(i,e){let t=hs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Mv(i,e){let t=hs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function bv(i,e){i.uniform1iv(this.addr,e)}function Sv(i,e){i.uniform2iv(this.addr,e)}function wv(i,e){i.uniform3iv(this.addr,e)}function Ev(i,e){i.uniform4iv(this.addr,e)}function Tv(i,e){i.uniform1uiv(this.addr,e)}function Av(i,e){i.uniform2uiv(this.addr,e)}function Cv(i,e){i.uniform3uiv(this.addr,e)}function Rv(i,e){i.uniform4uiv(this.addr,e)}function Pv(i,e,t){let n=this.cache,r=e.length,s=fo(t,r);en(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||qh,s[o])}function Iv(i,e,t){let n=this.cache,r=e.length,s=fo(t,r);en(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Yh,s[o])}function Lv(i,e,t){let n=this.cache,r=e.length,s=fo(t,r);en(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Zh,s[o])}function Dv(i,e,t){let n=this.cache,r=e.length,s=fo(t,r);en(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||$h,s[o])}function Uv(i){switch(i){case 5126:return mv;case 35664:return gv;case 35665:return vv;case 35666:return _v;case 35674:return yv;case 35675:return xv;case 35676:return Mv;case 5124:case 35670:return bv;case 35667:case 35671:return Sv;case 35668:case 35672:return wv;case 35669:case 35673:return Ev;case 5125:return Tv;case 36294:return Av;case 36295:return Cv;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Pv;case 35679:case 36299:case 36307:return Iv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Dv}}var dc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pv(t.type)}},fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Uv(t.type)}},pc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},gl=/(\w+)(\])?(\[|\.)?/g;function ch(i,e){i.seq.push(e),i.map[e.id]=e}function Nv(i,e,t){let n=i.name,r=n.length;for(gl.lastIndex=0;;){let s=gl.exec(n),o=gl.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){ch(t,c===void 0?new dc(a,i,e):new fc(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new pc(a),ch(t,h)),t=h}}}var Kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Nv(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function uh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Fv=37297,Ov=0;function Bv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function zv(i){let e=Lt.getPrimaries(Lt.workingColorSpace),t=Lt.getPrimaries(i),n;switch(e===t?n="":e===Xa&&t===Wa?n="LinearDisplayP3ToLinearSRGB":e===Wa&&t===Xa&&(n="LinearSRGBToLinearDisplayP3"),i){case Yi:case ho:return[n,"LinearTransferOETF"];case Un:case Gc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function hh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Bv(i.getShaderSource(e),o)}else return r}function kv(i,e){let t=zv(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Vv(i,e){let t;switch(e){case dp:t="Linear";break;case fp:t="Reinhard";break;case pp:t="Cineon";break;case Fc:t="ACESFilmic";break;case gp:t="AgX";break;case vp:t="Neutral";break;case mp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var La=new G;function Hv(){Lt.getLuminanceCoefficients(La);let i=La.x.toFixed(4),e=La.y.toFixed(4),t=La.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function Wv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Xv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Bs(i){return i!==""}function dh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var qv=/^[ \t]*#include +<([\w\d./]+)>/gm;function mc(i){return i.replace(qv,Yv)}var $v=new Map;function Yv(i,e){let t=mt[e];if(t===void 0){let n=$v.get(e);if(n!==void 0)t=mt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return mc(t)}var Zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ph(i){return i.replace(Zv,Jv)}function Jv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function mh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function jv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ah?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Xf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yi&&(e="SHADOWMAP_TYPE_VSM"),e}function Kv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case es:case ts:e="ENVMAP_TYPE_CUBE";break;case uo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Qv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ts&&(e="ENVMAP_MODE_REFRACTION"),e}function e_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ch:e="ENVMAP_BLENDING_MULTIPLY";break;case up:e="ENVMAP_BLENDING_MIX";break;case hp:e="ENVMAP_BLENDING_ADD";break}return e}function t_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function n_(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=jv(t),c=Kv(t),u=Qv(t),h=e_(t),p=t_(t),d=Gv(t),g=Wv(s),y=r.createProgram(),f,m,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Bs).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Bs).join(`
`),m.length>0&&(m+=`
`)):(f=[mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),m=[mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?mt.tonemapping_pars_fragment:"",t.toneMapping!==Gi?Vv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,kv("linearToOutputTexel",t.outputColorSpace),Hv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bs).join(`
`)),o=mc(o),o=dh(o,t),o=fh(o,t),a=mc(a),a=dh(a,t),a=fh(a,t),o=ph(o),a=ph(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,f=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=b+f+o,E=b+m+a,L=uh(r,r.VERTEX_SHADER,M),C=uh(r,r.FRAGMENT_SHADER,E);r.attachShader(y,L),r.attachShader(y,C),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function I(w){if(i.debug.checkShaderErrors){let z=r.getProgramInfoLog(y).trim(),k=r.getShaderInfoLog(L).trim(),H=r.getShaderInfoLog(C).trim(),Z=!0,V=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,L,C);else{let ne=hh(r,L,"vertex"),Q=hh(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+z+`
`+ne+`
`+Q)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(k===""||H==="")&&(V=!1);V&&(w.diagnostics={runnable:Z,programLog:z,vertexShader:{log:k,prefix:f},fragmentShader:{log:H,prefix:m}})}r.deleteShader(L),r.deleteShader(C),N=new Kr(r,y),Y=Xv(r,y)}let N;this.getUniforms=function(){return N===void 0&&I(this),N};let Y;this.getAttributes=function(){return Y===void 0&&I(this),Y};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(y,Fv)),x},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ov++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=L,this.fragmentShader=C,this}var i_=0,gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vc(e),t.set(e,n)),n}},vc=class{constructor(e){this.id=i_++,this.code=e,this.usedTimes=0}};function r_(i,e,t,n,r,s,o){let a=new Hs,l=new gc,c=new Set,u=[],h=r.logarithmicDepthBuffer,p=r.reverseDepthBuffer,d=r.vertexTextures,g=r.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,w,z,k,H){let Z=k.fog,V=H.geometry,ne=x.isMeshStandardMaterial?k.environment:null,Q=(x.isMeshStandardMaterial?t:e).get(x.envMap||ne),Se=Q&&Q.mapping===uo?Q.image.height:null,we=y[x.type];x.precision!==null&&(g=r.getMaxPrecision(x.precision),g!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",g,"instead."));let ke=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,st=ke!==void 0?ke.length:0,ut=0;V.morphAttributes.position!==void 0&&(ut=1),V.morphAttributes.normal!==void 0&&(ut=2),V.morphAttributes.color!==void 0&&(ut=3);let oe,le,ge,he;if(we){let ln=ai[we];oe=ln.vertexShader,le=ln.fragmentShader}else oe=x.vertexShader,le=x.fragmentShader,l.update(x),ge=l.getVertexShaderID(x),he=l.getFragmentShaderID(x);let Re=i.getRenderTarget(),Me=H.isInstancedMesh===!0,Le=H.isBatchedMesh===!0,Ce=!!x.map,nt=!!x.matcap,O=!!Q,St=!!x.aoMap,ht=!!x.lightMap,Qe=!!x.bumpMap,Ze=!!x.normalMap,Je=!!x.displacementMap,qe=!!x.emissiveMap,R=!!x.metalnessMap,S=!!x.roughnessMap,q=x.anisotropy>0,se=x.clearcoat>0,fe=x.dispersion>0,ce=x.iridescence>0,Ge=x.sheen>0,De=x.transmission>0,Oe=q&&!!x.anisotropyMap,ct=se&&!!x.clearcoatMap,_e=se&&!!x.clearcoatNormalMap,be=se&&!!x.clearcoatRoughnessMap,Ue=ce&&!!x.iridescenceMap,ve=ce&&!!x.iridescenceThicknessMap,Te=Ge&&!!x.sheenColorMap,Xe=Ge&&!!x.sheenRoughnessMap,me=!!x.specularMap,it=!!x.specularColorMap,U=!!x.specularIntensityMap,Ie=De&&!!x.transmissionMap,ee=De&&!!x.thicknessMap,de=!!x.gradientMap,Ne=!!x.alphaMap,Fe=x.alphaTest>0,vt=!!x.alphaHash,Mt=!!x.extensions,Zt=Gi;x.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(Zt=i.toneMapping);let yt={shaderID:we,shaderType:x.type,shaderName:x.name,vertexShader:oe,fragmentShader:le,defines:x.defines,customVertexShaderID:ge,customFragmentShaderID:he,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:g,batching:Le,batchingColor:Le&&H._colorsTexture!==null,instancing:Me,instancingColor:Me&&H.instanceColor!==null,instancingMorph:Me&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:Yi,alphaToCoverage:!!x.alphaToCoverage,map:Ce,matcap:nt,envMap:O,envMapMode:O&&Q.mapping,envMapCubeUVHeight:Se,aoMap:St,lightMap:ht,bumpMap:Qe,normalMap:Ze,displacementMap:d&&Je,emissiveMap:qe,normalMapObjectSpace:Ze&&x.normalMapType===Mp,normalMapTangentSpace:Ze&&x.normalMapType===kh,metalnessMap:R,roughnessMap:S,anisotropy:q,anisotropyMap:Oe,clearcoat:se,clearcoatMap:ct,clearcoatNormalMap:_e,clearcoatRoughnessMap:be,dispersion:fe,iridescence:ce,iridescenceMap:Ue,iridescenceThicknessMap:ve,sheen:Ge,sheenColorMap:Te,sheenRoughnessMap:Xe,specularMap:me,specularColorMap:it,specularIntensityMap:U,transmission:De,transmissionMap:Ie,thicknessMap:ee,gradientMap:de,opaque:x.transparent===!1&&x.blending===Zr&&x.alphaToCoverage===!1,alphaMap:Ne,alphaTest:Fe,alphaHash:vt,combine:x.combine,mapUv:Ce&&f(x.map.channel),aoMapUv:St&&f(x.aoMap.channel),lightMapUv:ht&&f(x.lightMap.channel),bumpMapUv:Qe&&f(x.bumpMap.channel),normalMapUv:Ze&&f(x.normalMap.channel),displacementMapUv:Je&&f(x.displacementMap.channel),emissiveMapUv:qe&&f(x.emissiveMap.channel),metalnessMapUv:R&&f(x.metalnessMap.channel),roughnessMapUv:S&&f(x.roughnessMap.channel),anisotropyMapUv:Oe&&f(x.anisotropyMap.channel),clearcoatMapUv:ct&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:_e&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&f(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&f(x.sheenRoughnessMap.channel),specularMapUv:me&&f(x.specularMap.channel),specularColorMapUv:it&&f(x.specularColorMap.channel),specularIntensityMapUv:U&&f(x.specularIntensityMap.channel),transmissionMapUv:Ie&&f(x.transmissionMap.channel),thicknessMapUv:ee&&f(x.thicknessMap.channel),alphaMapUv:Ne&&f(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ze||q),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!V.attributes.uv&&(Ce||Ne),fog:!!Z,useFog:x.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:p,skinning:H.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:ut,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Zt,decodeVideoTexture:Ce&&x.map.isVideoTexture===!0&&Lt.getTransfer(x.map.colorSpace)===Vt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===vn,flipSided:x.side===dn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Mt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&x.extensions.multiDraw===!0||Le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return yt.vertexUv1s=c.has(1),yt.vertexUv2s=c.has(2),yt.vertexUv3s=c.has(3),c.clear(),yt}function b(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let z in x.defines)w.push(z),w.push(x.defines[z]);return x.isRawShaderMaterial===!1&&(M(w,x),E(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function M(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapCubeUVHeight),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.morphAttributeCount),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function E(x,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.alphaToCoverage&&a.enable(20),x.push(a.mask)}function L(x){let w=y[x.type],z;if(w){let k=ai[w];z=Yp.clone(k.uniforms)}else z=x.uniforms;return z}function C(x,w){let z;for(let k=0,H=u.length;k<H;k++){let Z=u[k];if(Z.cacheKey===w){z=Z,++z.usedTimes;break}}return z===void 0&&(z=new n_(i,w,x,s),u.push(z)),z}function I(x){if(--x.usedTimes===0){let w=u.indexOf(x);u[w]=u[u.length-1],u.pop(),x.destroy()}}function N(x){l.remove(x)}function Y(){l.dispose()}return{getParameters:m,getProgramCacheKey:b,getUniforms:L,acquireProgram:C,releaseProgram:I,releaseShaderCache:N,programs:u,dispose:Y}}function s_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function a_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function gh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vh(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,p,d,g,y,f){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:p,material:d,groupOrder:g,renderOrder:h.renderOrder,z:y,group:f},i[e]=m):(m.id=h.id,m.object=h,m.geometry=p,m.material=d,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=y,m.group=f),e++,m}function a(h,p,d,g,y,f){let m=o(h,p,d,g,y,f);d.transmission>0?n.push(m):d.transparent===!0?r.push(m):t.push(m)}function l(h,p,d,g,y,f){let m=o(h,p,d,g,y,f);d.transmission>0?n.unshift(m):d.transparent===!0?r.unshift(m):t.unshift(m)}function c(h,p){t.length>1&&t.sort(h||a_),n.length>1&&n.sort(p||gh),r.length>1&&r.sort(p||gh)}function u(){for(let h=e,p=i.length;h<p;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function o_(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new vh,i.set(n,[o])):r>=s.length?(o=new vh,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function l_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new _t};break;case"SpotLight":t={position:new G,direction:new G,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new _t,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":t={color:new _t,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function c_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var u_=0;function h_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function d_(i){let e=new l_,t=c_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let r=new G,s=new kt,o=new kt;function a(c){let u=0,h=0,p=0;for(let Y=0;Y<9;Y++)n.probe[Y].set(0,0,0);let d=0,g=0,y=0,f=0,m=0,b=0,M=0,E=0,L=0,C=0,I=0;c.sort(h_);for(let Y=0,x=c.length;Y<x;Y++){let w=c[Y],z=w.color,k=w.intensity,H=w.distance,Z=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=z.r*k,h+=z.g*k,p+=z.b*k;else if(w.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(w.sh.coefficients[V],k);I++}else if(w.isDirectionalLight){let V=e.get(w);if(V.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let ne=w.shadow,Q=t.get(w);Q.shadowIntensity=ne.intensity,Q.shadowBias=ne.bias,Q.shadowNormalBias=ne.normalBias,Q.shadowRadius=ne.radius,Q.shadowMapSize=ne.mapSize,n.directionalShadow[d]=Q,n.directionalShadowMap[d]=Z,n.directionalShadowMatrix[d]=w.shadow.matrix,b++}n.directional[d]=V,d++}else if(w.isSpotLight){let V=e.get(w);V.position.setFromMatrixPosition(w.matrixWorld),V.color.copy(z).multiplyScalar(k),V.distance=H,V.coneCos=Math.cos(w.angle),V.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),V.decay=w.decay,n.spot[y]=V;let ne=w.shadow;if(w.map&&(n.spotLightMap[L]=w.map,L++,ne.updateMatrices(w),w.castShadow&&C++),n.spotLightMatrix[y]=ne.matrix,w.castShadow){let Q=t.get(w);Q.shadowIntensity=ne.intensity,Q.shadowBias=ne.bias,Q.shadowNormalBias=ne.normalBias,Q.shadowRadius=ne.radius,Q.shadowMapSize=ne.mapSize,n.spotShadow[y]=Q,n.spotShadowMap[y]=Z,E++}y++}else if(w.isRectAreaLight){let V=e.get(w);V.color.copy(z).multiplyScalar(k),V.halfWidth.set(w.width*.5,0,0),V.halfHeight.set(0,w.height*.5,0),n.rectArea[f]=V,f++}else if(w.isPointLight){let V=e.get(w);if(V.color.copy(w.color).multiplyScalar(w.intensity),V.distance=w.distance,V.decay=w.decay,w.castShadow){let ne=w.shadow,Q=t.get(w);Q.shadowIntensity=ne.intensity,Q.shadowBias=ne.bias,Q.shadowNormalBias=ne.normalBias,Q.shadowRadius=ne.radius,Q.shadowMapSize=ne.mapSize,Q.shadowCameraNear=ne.camera.near,Q.shadowCameraFar=ne.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=w.shadow.matrix,M++}n.point[g]=V,g++}else if(w.isHemisphereLight){let V=e.get(w);V.skyColor.copy(w.color).multiplyScalar(k),V.groundColor.copy(w.groundColor).multiplyScalar(k),n.hemi[m]=V,m++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=p;let N=n.hash;(N.directionalLength!==d||N.pointLength!==g||N.spotLength!==y||N.rectAreaLength!==f||N.hemiLength!==m||N.numDirectionalShadows!==b||N.numPointShadows!==M||N.numSpotShadows!==E||N.numSpotMaps!==L||N.numLightProbes!==I)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=f,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=E+L-C,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=I,N.directionalLength=d,N.pointLength=g,N.spotLength=y,N.rectAreaLength=f,N.hemiLength=m,N.numDirectionalShadows=b,N.numPointShadows=M,N.numSpotShadows=E,N.numSpotMaps=L,N.numLightProbes=I,n.version=u_++)}function l(c,u){let h=0,p=0,d=0,g=0,y=0,f=u.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){let M=c[m];if(M.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),h++}else if(M.isSpotLight){let E=n.spot[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),d++}else if(M.isRectAreaLight){let E=n.rectArea[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),o.identity(),s.copy(M.matrixWorld),s.premultiply(f),o.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){let E=n.hemi[y];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(f),y++}}}return{setup:a,setupView:l,state:n}}function _h(i){let e=new d_(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function f_(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new _h(i),e.set(r,[a])):s>=o.length?(a=new _h(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var _c=class extends $i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yc=class extends $i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},p_=`void main() {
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
}`;function g_(i,e,t){let n=new Gs,r=new At,s=new At,o=new Ft,a=new _c({depthPacking:xp}),l=new yc,c={},u=t.maxTextureSize,h={[Wi]:dn,[dn]:Wi,[vn]:vn},p=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:p_,fragmentShader:m_}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let g=new pn;g.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Dt(g,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ah;let m=this.type;this.render=function(C,I,N){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||C.length===0)return;let Y=i.getRenderTarget(),x=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Hi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let k=m!==yi&&this.type===yi,H=m===yi&&this.type!==yi;for(let Z=0,V=C.length;Z<V;Z++){let ne=C[Z],Q=ne.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;r.copy(Q.mapSize);let Se=Q.getFrameExtents();if(r.multiply(Se),s.copy(Q.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Se.x),r.x=s.x*Se.x,Q.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Se.y),r.y=s.y*Se.y,Q.mapSize.y=s.y)),Q.map===null||k===!0||H===!0){let ke=this.type!==yi?{minFilter:Vn,magFilter:Vn}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Ti(r.x,r.y,ke),Q.map.texture.name=ne.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();let we=Q.getViewportCount();for(let ke=0;ke<we;ke++){let st=Q.getViewport(ke);o.set(s.x*st.x,s.y*st.y,s.x*st.z,s.y*st.w),z.viewport(o),Q.updateMatrices(ne,ke),n=Q.getFrustum(),E(I,N,Q.camera,ne,this.type)}Q.isPointLightShadow!==!0&&this.type===yi&&b(Q,N),Q.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(Y,x,w)};function b(C,I){let N=e.update(y);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Ti(r.x,r.y)),p.uniforms.shadow_pass.value=C.map.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(I,null,N,p,y,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(I,null,N,d,y,null)}function M(C,I,N,Y){let x=null,w=N.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(w!==void 0)x=w;else if(x=N.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let z=x.uuid,k=I.uuid,H=c[z];H===void 0&&(H={},c[z]=H);let Z=H[k];Z===void 0&&(Z=x.clone(),H[k]=Z,I.addEventListener("dispose",L)),x=Z}if(x.visible=I.visible,x.wireframe=I.wireframe,Y===yi?x.side=I.shadowSide!==null?I.shadowSide:I.side:x.side=I.shadowSide!==null?I.shadowSide:h[I.side],x.alphaMap=I.alphaMap,x.alphaTest=I.alphaTest,x.map=I.map,x.clipShadows=I.clipShadows,x.clippingPlanes=I.clippingPlanes,x.clipIntersection=I.clipIntersection,x.displacementMap=I.displacementMap,x.displacementScale=I.displacementScale,x.displacementBias=I.displacementBias,x.wireframeLinewidth=I.wireframeLinewidth,x.linewidth=I.linewidth,N.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let z=i.properties.get(x);z.light=N}return x}function E(C,I,N,Y,x){if(C.visible===!1)return;if(C.layers.test(I.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&x===yi)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,C.matrixWorld);let k=e.update(C),H=C.material;if(Array.isArray(H)){let Z=k.groups;for(let V=0,ne=Z.length;V<ne;V++){let Q=Z[V],Se=H[Q.materialIndex];if(Se&&Se.visible){let we=M(C,Se,Y,x);C.onBeforeShadow(i,C,I,N,k,we,Q),i.renderBufferDirect(N,null,k,we,C,Q),C.onAfterShadow(i,C,I,N,k,we,Q)}}}else if(H.visible){let Z=M(C,H,Y,x);C.onBeforeShadow(i,C,I,N,k,Z,null),i.renderBufferDirect(N,null,k,Z,C,null),C.onAfterShadow(i,C,I,N,k,Z,null)}}let z=C.children;for(let k=0,H=z.length;k<H;k++)E(z[k],I,N,Y,x)}function L(C){C.target.removeEventListener("dispose",L);for(let N in c){let Y=c[N],x=C.target.uuid;x in Y&&(Y[x].dispose(),delete Y[x])}}}var v_={[bl]:Sl,[wl]:Al,[El]:Cl,[Qr]:Tl,[Sl]:bl,[Al]:wl,[Cl]:El,[Tl]:Qr};function __(i){function e(){let U=!1,Ie=new Ft,ee=null,de=new Ft(0,0,0,0);return{setMask:function(Ne){ee!==Ne&&!U&&(i.colorMask(Ne,Ne,Ne,Ne),ee=Ne)},setLocked:function(Ne){U=Ne},setClear:function(Ne,Fe,vt,Mt,Zt){Zt===!0&&(Ne*=Mt,Fe*=Mt,vt*=Mt),Ie.set(Ne,Fe,vt,Mt),de.equals(Ie)===!1&&(i.clearColor(Ne,Fe,vt,Mt),de.copy(Ie))},reset:function(){U=!1,ee=null,de.set(-1,0,0,0)}}}function t(){let U=!1,Ie=!1,ee=null,de=null,Ne=null;return{setReversed:function(Fe){Ie=Fe},setTest:function(Fe){Fe?ge(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(Fe){ee!==Fe&&!U&&(i.depthMask(Fe),ee=Fe)},setFunc:function(Fe){if(Ie&&(Fe=v_[Fe]),de!==Fe){switch(Fe){case bl:i.depthFunc(i.NEVER);break;case Sl:i.depthFunc(i.ALWAYS);break;case wl:i.depthFunc(i.LESS);break;case Qr:i.depthFunc(i.LEQUAL);break;case El:i.depthFunc(i.EQUAL);break;case Tl:i.depthFunc(i.GEQUAL);break;case Al:i.depthFunc(i.GREATER);break;case Cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=Fe}},setLocked:function(Fe){U=Fe},setClear:function(Fe){Ne!==Fe&&(i.clearDepth(Fe),Ne=Fe)},reset:function(){U=!1,ee=null,de=null,Ne=null}}}function n(){let U=!1,Ie=null,ee=null,de=null,Ne=null,Fe=null,vt=null,Mt=null,Zt=null;return{setTest:function(yt){U||(yt?ge(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(yt){Ie!==yt&&!U&&(i.stencilMask(yt),Ie=yt)},setFunc:function(yt,ln,On){(ee!==yt||de!==ln||Ne!==On)&&(i.stencilFunc(yt,ln,On),ee=yt,de=ln,Ne=On)},setOp:function(yt,ln,On){(Fe!==yt||vt!==ln||Mt!==On)&&(i.stencilOp(yt,ln,On),Fe=yt,vt=ln,Mt=On)},setLocked:function(yt){U=yt},setClear:function(yt){Zt!==yt&&(i.clearStencil(yt),Zt=yt)},reset:function(){U=!1,Ie=null,ee=null,de=null,Ne=null,Fe=null,vt=null,Mt=null,Zt=null}}}let r=new e,s=new t,o=new n,a=new WeakMap,l=new WeakMap,c={},u={},h=new WeakMap,p=[],d=null,g=!1,y=null,f=null,m=null,b=null,M=null,E=null,L=null,C=new _t(0,0,0),I=0,N=!1,Y=null,x=null,w=null,z=null,k=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,V=0,ne=i.getParameter(i.VERSION);ne.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(ne)[1]),Z=V>=1):ne.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),Z=V>=2);let Q=null,Se={},we=i.getParameter(i.SCISSOR_BOX),ke=i.getParameter(i.VIEWPORT),st=new Ft().fromArray(we),ut=new Ft().fromArray(ke);function oe(U,Ie,ee,de){let Ne=new Uint8Array(4),Fe=i.createTexture();i.bindTexture(U,Fe),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let vt=0;vt<ee;vt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(Ie,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,Ne):i.texImage2D(Ie+vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ne);return Fe}let le={};le[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ge(i.DEPTH_TEST),s.setFunc(Qr),ht(!1),Qe(wu),ge(i.CULL_FACE),O(Hi);function ge(U){c[U]!==!0&&(i.enable(U),c[U]=!0)}function he(U){c[U]!==!1&&(i.disable(U),c[U]=!1)}function Re(U,Ie){return u[U]!==Ie?(i.bindFramebuffer(U,Ie),u[U]=Ie,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ie),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ie),!0):!1}function Me(U,Ie){let ee=p,de=!1;if(U){ee=h.get(Ie),ee===void 0&&(ee=[],h.set(Ie,ee));let Ne=U.textures;if(ee.length!==Ne.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let Fe=0,vt=Ne.length;Fe<vt;Fe++)ee[Fe]=i.COLOR_ATTACHMENT0+Fe;ee.length=Ne.length,de=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,de=!0);de&&i.drawBuffers(ee)}function Le(U){return d!==U?(i.useProgram(U),d=U,!0):!1}let Ce={[pr]:i.FUNC_ADD,[$f]:i.FUNC_SUBTRACT,[Yf]:i.FUNC_REVERSE_SUBTRACT};Ce[Zf]=i.MIN,Ce[Jf]=i.MAX;let nt={[jf]:i.ZERO,[Kf]:i.ONE,[Qf]:i.SRC_COLOR,[xl]:i.SRC_ALPHA,[sp]:i.SRC_ALPHA_SATURATE,[ip]:i.DST_COLOR,[tp]:i.DST_ALPHA,[ep]:i.ONE_MINUS_SRC_COLOR,[Ml]:i.ONE_MINUS_SRC_ALPHA,[rp]:i.ONE_MINUS_DST_COLOR,[np]:i.ONE_MINUS_DST_ALPHA,[ap]:i.CONSTANT_COLOR,[op]:i.ONE_MINUS_CONSTANT_COLOR,[lp]:i.CONSTANT_ALPHA,[cp]:i.ONE_MINUS_CONSTANT_ALPHA};function O(U,Ie,ee,de,Ne,Fe,vt,Mt,Zt,yt){if(U===Hi){g===!0&&(he(i.BLEND),g=!1);return}if(g===!1&&(ge(i.BLEND),g=!0),U!==qf){if(U!==y||yt!==N){if((f!==pr||M!==pr)&&(i.blendEquation(i.FUNC_ADD),f=pr,M=pr),yt)switch(U){case Zr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eu:i.blendFunc(i.ONE,i.ONE);break;case Tu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Au:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Zr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Tu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Au:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}m=null,b=null,E=null,L=null,C.set(0,0,0),I=0,y=U,N=yt}return}Ne=Ne||Ie,Fe=Fe||ee,vt=vt||de,(Ie!==f||Ne!==M)&&(i.blendEquationSeparate(Ce[Ie],Ce[Ne]),f=Ie,M=Ne),(ee!==m||de!==b||Fe!==E||vt!==L)&&(i.blendFuncSeparate(nt[ee],nt[de],nt[Fe],nt[vt]),m=ee,b=de,E=Fe,L=vt),(Mt.equals(C)===!1||Zt!==I)&&(i.blendColor(Mt.r,Mt.g,Mt.b,Zt),C.copy(Mt),I=Zt),y=U,N=!1}function St(U,Ie){U.side===vn?he(i.CULL_FACE):ge(i.CULL_FACE);let ee=U.side===dn;Ie&&(ee=!ee),ht(ee),U.blending===Zr&&U.transparent===!1?O(Hi):O(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),r.setMask(U.colorWrite);let de=U.stencilWrite;o.setTest(de),de&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Je(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(U){Y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),Y=U)}function Qe(U){U!==Gf?(ge(i.CULL_FACE),U!==x&&(U===wu?i.cullFace(i.BACK):U===Wf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),x=U}function Ze(U){U!==w&&(Z&&i.lineWidth(U),w=U)}function Je(U,Ie,ee){U?(ge(i.POLYGON_OFFSET_FILL),(z!==Ie||k!==ee)&&(i.polygonOffset(Ie,ee),z=Ie,k=ee)):he(i.POLYGON_OFFSET_FILL)}function qe(U){U?ge(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function R(U){U===void 0&&(U=i.TEXTURE0+H-1),Q!==U&&(i.activeTexture(U),Q=U)}function S(U,Ie,ee){ee===void 0&&(Q===null?ee=i.TEXTURE0+H-1:ee=Q);let de=Se[ee];de===void 0&&(de={type:void 0,texture:void 0},Se[ee]=de),(de.type!==U||de.texture!==Ie)&&(Q!==ee&&(i.activeTexture(ee),Q=ee),i.bindTexture(U,Ie||le[U]),de.type=U,de.texture=Ie)}function q(){let U=Se[Q];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function se(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function fe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ge(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function De(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Oe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ue(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(U){st.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),st.copy(U))}function Te(U){ut.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ut.copy(U))}function Xe(U,Ie){let ee=l.get(Ie);ee===void 0&&(ee=new WeakMap,l.set(Ie,ee));let de=ee.get(U);de===void 0&&(de=i.getUniformBlockIndex(Ie,U.name),ee.set(U,de))}function me(U,Ie){let de=l.get(Ie).get(U);a.get(Ie)!==de&&(i.uniformBlockBinding(Ie,de,U.__bindingPointIndex),a.set(Ie,de))}function it(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},Q=null,Se={},u={},h=new WeakMap,p=[],d=null,g=!1,y=null,f=null,m=null,b=null,M=null,E=null,L=null,C=new _t(0,0,0),I=0,N=!1,Y=null,x=null,w=null,z=null,k=null,st.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:ge,disable:he,bindFramebuffer:Re,drawBuffers:Me,useProgram:Le,setBlending:O,setMaterial:St,setFlipSided:ht,setCullFace:Qe,setLineWidth:Ze,setPolygonOffset:Je,setScissorTest:qe,activeTexture:R,bindTexture:S,unbindTexture:q,compressedTexImage2D:se,compressedTexImage3D:fe,texImage2D:be,texImage3D:Ue,updateUBOMapping:Xe,uniformBlockBinding:me,texStorage2D:ct,texStorage3D:_e,texSubImage2D:ce,texSubImage3D:Ge,compressedTexSubImage2D:De,compressedTexSubImage3D:Oe,scissor:ve,viewport:Te,reset:it}}function yh(i,e,t,n){let r=y_(n);switch(t){case Dh:return i*e;case Nh:return i*e;case Fh:return i*e*2;case Oh:return i*e/r.components*r.byteLength;case kc:return i*e/r.components*r.byteLength;case Bh:return i*e*2/r.components*r.byteLength;case Vc:return i*e*2/r.components*r.byteLength;case Uh:return i*e*3/r.components*r.byteLength;case ei:return i*e*4/r.components*r.byteLength;case Hc:return i*e*4/r.components*r.byteLength;case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ba:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ul:case Fl:return Math.max(i,16)*Math.max(e,8)/4;case Dl:case Nl:return Math.max(i,8)*Math.max(e,8)/2;case Ol:case Bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ka:case ec:case tc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zh:case nc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ic:case rc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function y_(i){switch(i){case Ei:case Ph:return{byteLength:1,components:1};case ks:case Ih:case js:return{byteLength:2,components:1};case Bc:case zc:return{byteLength:2,components:4};case vr:case Oc:case Si:return{byteLength:4,components:1};case Lh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function x_(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,u=new WeakMap,h,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return d?new OffscreenCanvas(R,S):$a("canvas")}function y(R,S,q){let se=1,fe=qe(R);if((fe.width>q||fe.height>q)&&(se=q/Math.max(fe.width,fe.height)),se<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ce=Math.floor(se*fe.width),Ge=Math.floor(se*fe.height);h===void 0&&(h=g(ce,Ge));let De=S?g(ce,Ge):h;return De.width=ce,De.height=Ge,De.getContext("2d").drawImage(R,0,0,ce,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+ce+"x"+Ge+")."),De}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),R;return R}function f(R){return R.generateMipmaps&&R.minFilter!==Vn&&R.minFilter!==Qn}function m(R){i.generateMipmap(R)}function b(R,S,q,se,fe=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ce=S;if(S===i.RED&&(q===i.FLOAT&&(ce=i.R32F),q===i.HALF_FLOAT&&(ce=i.R16F),q===i.UNSIGNED_BYTE&&(ce=i.R8)),S===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ce=i.R8UI),q===i.UNSIGNED_SHORT&&(ce=i.R16UI),q===i.UNSIGNED_INT&&(ce=i.R32UI),q===i.BYTE&&(ce=i.R8I),q===i.SHORT&&(ce=i.R16I),q===i.INT&&(ce=i.R32I)),S===i.RG&&(q===i.FLOAT&&(ce=i.RG32F),q===i.HALF_FLOAT&&(ce=i.RG16F),q===i.UNSIGNED_BYTE&&(ce=i.RG8)),S===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ce=i.RG8UI),q===i.UNSIGNED_SHORT&&(ce=i.RG16UI),q===i.UNSIGNED_INT&&(ce=i.RG32UI),q===i.BYTE&&(ce=i.RG8I),q===i.SHORT&&(ce=i.RG16I),q===i.INT&&(ce=i.RG32I)),S===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),q===i.UNSIGNED_INT&&(ce=i.RGB32UI),q===i.BYTE&&(ce=i.RGB8I),q===i.SHORT&&(ce=i.RGB16I),q===i.INT&&(ce=i.RGB32I)),S===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),q===i.UNSIGNED_INT&&(ce=i.RGBA32UI),q===i.BYTE&&(ce=i.RGBA8I),q===i.SHORT&&(ce=i.RGBA16I),q===i.INT&&(ce=i.RGBA32I)),S===i.RGB&&q===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),S===i.RGBA){let Ge=fe?Ga:Lt.getTransfer(se);q===i.FLOAT&&(ce=i.RGBA32F),q===i.HALF_FLOAT&&(ce=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ce=Ge===Vt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function M(R,S){let q;return R?S===null||S===vr||S===ns?q=i.DEPTH24_STENCIL8:S===Si?q=i.DEPTH32F_STENCIL8:S===ks&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===vr||S===ns?q=i.DEPTH_COMPONENT24:S===Si?q=i.DEPTH_COMPONENT32F:S===ks&&(q=i.DEPTH_COMPONENT16),q}function E(R,S){return f(R)===!0||R.isFramebufferTexture&&R.minFilter!==Vn&&R.minFilter!==Qn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function L(R){let S=R.target;S.removeEventListener("dispose",L),I(S),S.isVideoTexture&&u.delete(S)}function C(R){let S=R.target;S.removeEventListener("dispose",C),Y(S)}function I(R){let S=n.get(R);if(S.__webglInit===void 0)return;let q=R.source,se=p.get(q);if(se){let fe=se[S.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&N(R),Object.keys(se).length===0&&p.delete(q)}n.remove(R)}function N(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let q=R.source,se=p.get(q);delete se[S.__cacheKey],o.memory.textures--}function Y(R){let S=n.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(S.__webglFramebuffer[se]))for(let fe=0;fe<S.__webglFramebuffer[se].length;fe++)i.deleteFramebuffer(S.__webglFramebuffer[se][fe]);else i.deleteFramebuffer(S.__webglFramebuffer[se]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[se])}else{if(Array.isArray(S.__webglFramebuffer))for(let se=0;se<S.__webglFramebuffer.length;se++)i.deleteFramebuffer(S.__webglFramebuffer[se]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let se=0;se<S.__webglColorRenderbuffer.length;se++)S.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[se]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let q=R.textures;for(let se=0,fe=q.length;se<fe;se++){let ce=n.get(q[se]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),o.memory.textures--),n.remove(q[se])}n.remove(R)}let x=0;function w(){x=0}function z(){let R=x;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),x+=1,R}function k(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function H(R,S){let q=n.get(R);if(R.isVideoTexture&&Ze(R),R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){let se=R.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ut(q,R,S);return}}t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+S)}function Z(R,S){let q=n.get(R);if(R.version>0&&q.__version!==R.version){ut(q,R,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+S)}function V(R,S){let q=n.get(R);if(R.version>0&&q.__version!==R.version){ut(q,R,S);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+S)}function ne(R,S){let q=n.get(R);if(R.version>0&&q.__version!==R.version){oe(q,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+S)}let Q={[Il]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[Ll]:i.MIRRORED_REPEAT},Se={[Vn]:i.NEAREST,[_p]:i.NEAREST_MIPMAP_NEAREST,[da]:i.NEAREST_MIPMAP_LINEAR,[Qn]:i.LINEAR,[ko]:i.LINEAR_MIPMAP_NEAREST,[gr]:i.LINEAR_MIPMAP_LINEAR},we={[bp]:i.NEVER,[Cp]:i.ALWAYS,[Sp]:i.LESS,[Vh]:i.LEQUAL,[wp]:i.EQUAL,[Ap]:i.GEQUAL,[Ep]:i.GREATER,[Tp]:i.NOTEQUAL};function ke(R,S){if(S.type===Si&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Qn||S.magFilter===ko||S.magFilter===da||S.magFilter===gr||S.minFilter===Qn||S.minFilter===ko||S.minFilter===da||S.minFilter===gr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Q[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Q[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Q[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Se[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Se[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,we[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Vn||S.minFilter!==da&&S.minFilter!==gr||S.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function st(R,S){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",L));let se=S.source,fe=p.get(se);fe===void 0&&(fe={},p.set(se,fe));let ce=k(S);if(ce!==R.__cacheKey){fe[ce]===void 0&&(fe[ce]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),fe[ce].usedTimes++;let Ge=fe[R.__cacheKey];Ge!==void 0&&(fe[R.__cacheKey].usedTimes--,Ge.usedTimes===0&&N(S)),R.__cacheKey=ce,R.__webglTexture=fe[ce].texture}return q}function ut(R,S,q){let se=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(se=i.TEXTURE_3D);let fe=st(R,S),ce=S.source;t.bindTexture(se,R.__webglTexture,i.TEXTURE0+q);let Ge=n.get(ce);if(ce.version!==Ge.__version||fe===!0){t.activeTexture(i.TEXTURE0+q);let De=Lt.getPrimaries(Lt.workingColorSpace),Oe=S.colorSpace===Vi?null:Lt.getPrimaries(S.colorSpace),ct=S.colorSpace===Vi||De===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let _e=y(S.image,!1,r.maxTextureSize);_e=Je(S,_e);let be=s.convert(S.format,S.colorSpace),Ue=s.convert(S.type),ve=b(S.internalFormat,be,Ue,S.colorSpace,S.isVideoTexture);ke(se,S);let Te,Xe=S.mipmaps,me=S.isVideoTexture!==!0,it=Ge.__version===void 0||fe===!0,U=ce.dataReady,Ie=E(S,_e);if(S.isDepthTexture)ve=M(S.format===is,S.type),it&&(me?t.texStorage2D(i.TEXTURE_2D,1,ve,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,ve,_e.width,_e.height,0,be,Ue,null));else if(S.isDataTexture)if(Xe.length>0){me&&it&&t.texStorage2D(i.TEXTURE_2D,Ie,ve,Xe[0].width,Xe[0].height);for(let ee=0,de=Xe.length;ee<de;ee++)Te=Xe[ee],me?U&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,Te.width,Te.height,be,Ue,Te.data):t.texImage2D(i.TEXTURE_2D,ee,ve,Te.width,Te.height,0,be,Ue,Te.data);S.generateMipmaps=!1}else me?(it&&t.texStorage2D(i.TEXTURE_2D,Ie,ve,_e.width,_e.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e.width,_e.height,be,Ue,_e.data)):t.texImage2D(i.TEXTURE_2D,0,ve,_e.width,_e.height,0,be,Ue,_e.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){me&&it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,ve,Xe[0].width,Xe[0].height,_e.depth);for(let ee=0,de=Xe.length;ee<de;ee++)if(Te=Xe[ee],S.format!==ei)if(be!==null)if(me){if(U)if(S.layerUpdates.size>0){let Ne=yh(Te.width,Te.height,S.format,S.type);for(let Fe of S.layerUpdates){let vt=Te.data.subarray(Fe*Ne/Te.data.BYTES_PER_ELEMENT,(Fe+1)*Ne/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,Fe,Te.width,Te.height,1,be,vt,0,0)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,Te.width,Te.height,_e.depth,be,Te.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,ve,Te.width,Te.height,_e.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,Te.width,Te.height,_e.depth,be,Ue,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ee,ve,Te.width,Te.height,_e.depth,0,be,Ue,Te.data)}else{me&&it&&t.texStorage2D(i.TEXTURE_2D,Ie,ve,Xe[0].width,Xe[0].height);for(let ee=0,de=Xe.length;ee<de;ee++)Te=Xe[ee],S.format!==ei?be!==null?me?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,Te.width,Te.height,be,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,ee,ve,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?U&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,Te.width,Te.height,be,Ue,Te.data):t.texImage2D(i.TEXTURE_2D,ee,ve,Te.width,Te.height,0,be,Ue,Te.data)}else if(S.isDataArrayTexture)if(me){if(it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,ve,_e.width,_e.height,_e.depth),U)if(S.layerUpdates.size>0){let ee=yh(_e.width,_e.height,S.format,S.type);for(let de of S.layerUpdates){let Ne=_e.data.subarray(de*ee/_e.data.BYTES_PER_ELEMENT,(de+1)*ee/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,_e.width,_e.height,1,be,Ue,Ne)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,be,Ue,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ve,_e.width,_e.height,_e.depth,0,be,Ue,_e.data);else if(S.isData3DTexture)me?(it&&t.texStorage3D(i.TEXTURE_3D,Ie,ve,_e.width,_e.height,_e.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,be,Ue,_e.data)):t.texImage3D(i.TEXTURE_3D,0,ve,_e.width,_e.height,_e.depth,0,be,Ue,_e.data);else if(S.isFramebufferTexture){if(it)if(me)t.texStorage2D(i.TEXTURE_2D,Ie,ve,_e.width,_e.height);else{let ee=_e.width,de=_e.height;for(let Ne=0;Ne<Ie;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,ve,ee,de,0,be,Ue,null),ee>>=1,de>>=1}}else if(Xe.length>0){if(me&&it){let ee=qe(Xe[0]);t.texStorage2D(i.TEXTURE_2D,Ie,ve,ee.width,ee.height)}for(let ee=0,de=Xe.length;ee<de;ee++)Te=Xe[ee],me?U&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,be,Ue,Te):t.texImage2D(i.TEXTURE_2D,ee,ve,be,Ue,Te);S.generateMipmaps=!1}else if(me){if(it){let ee=qe(_e);t.texStorage2D(i.TEXTURE_2D,Ie,ve,ee.width,ee.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Ue,_e)}else t.texImage2D(i.TEXTURE_2D,0,ve,be,Ue,_e);f(S)&&m(se),Ge.__version=ce.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function oe(R,S,q){if(S.image.length!==6)return;let se=st(R,S),fe=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+q);let ce=n.get(fe);if(fe.version!==ce.__version||se===!0){t.activeTexture(i.TEXTURE0+q);let Ge=Lt.getPrimaries(Lt.workingColorSpace),De=S.colorSpace===Vi?null:Lt.getPrimaries(S.colorSpace),Oe=S.colorSpace===Vi||Ge===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let ct=S.isCompressedTexture||S.image[0].isCompressedTexture,_e=S.image[0]&&S.image[0].isDataTexture,be=[];for(let de=0;de<6;de++)!ct&&!_e?be[de]=y(S.image[de],!0,r.maxCubemapSize):be[de]=_e?S.image[de].image:S.image[de],be[de]=Je(S,be[de]);let Ue=be[0],ve=s.convert(S.format,S.colorSpace),Te=s.convert(S.type),Xe=b(S.internalFormat,ve,Te,S.colorSpace),me=S.isVideoTexture!==!0,it=ce.__version===void 0||se===!0,U=fe.dataReady,Ie=E(S,Ue);ke(i.TEXTURE_CUBE_MAP,S);let ee;if(ct){me&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,Xe,Ue.width,Ue.height);for(let de=0;de<6;de++){ee=be[de].mipmaps;for(let Ne=0;Ne<ee.length;Ne++){let Fe=ee[Ne];S.format!==ei?ve!==null?me?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne,0,0,Fe.width,Fe.height,ve,Fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne,Xe,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne,0,0,Fe.width,Fe.height,ve,Te,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne,Xe,Fe.width,Fe.height,0,ve,Te,Fe.data)}}}else{if(ee=S.mipmaps,me&&it){ee.length>0&&Ie++;let de=qe(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,Xe,de.width,de.height)}for(let de=0;de<6;de++)if(_e){me?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,be[de].width,be[de].height,ve,Te,be[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Xe,be[de].width,be[de].height,0,ve,Te,be[de].data);for(let Ne=0;Ne<ee.length;Ne++){let vt=ee[Ne].image[de].image;me?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne+1,0,0,vt.width,vt.height,ve,Te,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne+1,Xe,vt.width,vt.height,0,ve,Te,vt.data)}}else{me?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ve,Te,be[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Xe,ve,Te,be[de]);for(let Ne=0;Ne<ee.length;Ne++){let Fe=ee[Ne];me?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne+1,0,0,ve,Te,Fe.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ne+1,Xe,ve,Te,Fe.image[de])}}}f(S)&&m(i.TEXTURE_CUBE_MAP),ce.__version=fe.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function le(R,S,q,se,fe,ce){let Ge=s.convert(q.format,q.colorSpace),De=s.convert(q.type),Oe=b(q.internalFormat,Ge,De,q.colorSpace);if(!n.get(S).__hasExternalTextures){let _e=Math.max(1,S.width>>ce),be=Math.max(1,S.height>>ce);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,ce,Oe,_e,be,S.depth,0,Ge,De,null):t.texImage2D(fe,ce,Oe,_e,be,0,Ge,De,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Qe(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,fe,n.get(q).__webglTexture,0,ht(S)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,fe,n.get(q).__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(R,S,q){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let se=S.depthTexture,fe=se&&se.isDepthTexture?se.type:null,ce=M(S.stencilBuffer,fe),Ge=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=ht(S);Qe(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,ce,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,ce,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ce,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ge,i.RENDERBUFFER,R)}else{let se=S.textures;for(let fe=0;fe<se.length;fe++){let ce=se[fe],Ge=s.convert(ce.format,ce.colorSpace),De=s.convert(ce.type),Oe=b(ce.internalFormat,Ge,De,ce.colorSpace),ct=ht(S);q&&Qe(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,Oe,S.width,S.height):Qe(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,Oe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Oe,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),H(S.depthTexture,0);let se=n.get(S.depthTexture).__webglTexture,fe=ht(S);if(S.depthTexture.format===Jr)Qe(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(S.depthTexture.format===is)Qe(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,fe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Re(R){let S=n.get(R),q=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let se=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),se){let fe=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,se.removeEventListener("dispose",fe)};se.addEventListener("dispose",fe),S.__depthDisposeCallback=fe}S.__boundDepthTexture=se}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");he(S.__webglFramebuffer,R)}else if(q){S.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[se]),S.__webglDepthbuffer[se]===void 0)S.__webglDepthbuffer[se]=i.createRenderbuffer(),ge(S.__webglDepthbuffer[se],R,!1);else{let fe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,ce)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ge(S.__webglDepthbuffer,R,!1);else{let se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(R,S,q){let se=n.get(R);S!==void 0&&le(se.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Re(R)}function Le(R){let S=R.texture,q=n.get(R),se=n.get(S);R.addEventListener("dispose",C);let fe=R.textures,ce=R.isWebGLCubeRenderTarget===!0,Ge=fe.length>1;if(Ge||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=S.version,o.memory.textures++),ce){q.__webglFramebuffer=[];for(let De=0;De<6;De++)if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer[De]=[];for(let Oe=0;Oe<S.mipmaps.length;Oe++)q.__webglFramebuffer[De][Oe]=i.createFramebuffer()}else q.__webglFramebuffer[De]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer=[];for(let De=0;De<S.mipmaps.length;De++)q.__webglFramebuffer[De]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ge)for(let De=0,Oe=fe.length;De<Oe;De++){let ct=n.get(fe[De]);ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Qe(R)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let De=0;De<fe.length;De++){let Oe=fe[De];q.__webglColorRenderbuffer[De]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[De]);let ct=s.convert(Oe.format,Oe.colorSpace),_e=s.convert(Oe.type),be=b(Oe.internalFormat,ct,_e,Oe.colorSpace,R.isXRRenderTarget===!0),Ue=ht(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,be,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,q.__webglColorRenderbuffer[De])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(q.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),ke(i.TEXTURE_CUBE_MAP,S);for(let De=0;De<6;De++)if(S.mipmaps&&S.mipmaps.length>0)for(let Oe=0;Oe<S.mipmaps.length;Oe++)le(q.__webglFramebuffer[De][Oe],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+De,Oe);else le(q.__webglFramebuffer[De],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0);f(S)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let De=0,Oe=fe.length;De<Oe;De++){let ct=fe[De],_e=n.get(ct);t.bindTexture(i.TEXTURE_2D,_e.__webglTexture),ke(i.TEXTURE_2D,ct),le(q.__webglFramebuffer,R,ct,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,0),f(ct)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let De=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(De=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(De,se.__webglTexture),ke(De,S),S.mipmaps&&S.mipmaps.length>0)for(let Oe=0;Oe<S.mipmaps.length;Oe++)le(q.__webglFramebuffer[Oe],R,S,i.COLOR_ATTACHMENT0,De,Oe);else le(q.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,De,0);f(S)&&m(De),t.unbindTexture()}R.depthBuffer&&Re(R)}function Ce(R){let S=R.textures;for(let q=0,se=S.length;q<se;q++){let fe=S[q];if(f(fe)){let ce=R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ge=n.get(fe).__webglTexture;t.bindTexture(ce,Ge),m(ce),t.unbindTexture()}}}let nt=[],O=[];function St(R){if(R.samples>0){if(Qe(R)===!1){let S=R.textures,q=R.width,se=R.height,fe=i.COLOR_BUFFER_BIT,ce=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ge=n.get(R),De=S.length>1;if(De)for(let Oe=0;Oe<S.length;Oe++)t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Oe=0;Oe<S.length;Oe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),De){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[Oe]);let ct=n.get(S[Oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ct,0)}i.blitFramebuffer(0,0,q,se,0,0,q,se,fe,i.NEAREST),l===!0&&(nt.length=0,O.length=0,nt.push(i.COLOR_ATTACHMENT0+Oe),R.depthBuffer&&R.resolveDepthBuffer===!1&&(nt.push(ce),O.push(ce),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),De)for(let Oe=0;Oe<S.length;Oe++){t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.RENDERBUFFER,Ge.__webglColorRenderbuffer[Oe]);let ct=n.get(S[Oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Oe,i.TEXTURE_2D,ct,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ht(R){return Math.min(r.maxSamples,R.samples)}function Qe(R){let S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ze(R){let S=o.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function Je(R,S){let q=R.colorSpace,se=R.format,fe=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==Yi&&q!==Vi&&(Lt.getTransfer(q)===Vt?(se!==ei||fe!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),S}function qe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=w,this.setTexture2D=H,this.setTexture2DArray=Z,this.setTexture3D=V,this.setTextureCube=ne,this.rebindTextures=Me,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=Ce,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=le,this.useMultisampledRTT=Qe}function M_(i,e){function t(n,r=Vi){let s,o=Lt.getTransfer(r);if(n===Ei)return i.UNSIGNED_BYTE;if(n===Bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ph)return i.BYTE;if(n===Ih)return i.SHORT;if(n===ks)return i.UNSIGNED_SHORT;if(n===Oc)return i.INT;if(n===vr)return i.UNSIGNED_INT;if(n===Si)return i.FLOAT;if(n===js)return i.HALF_FLOAT;if(n===Dh)return i.ALPHA;if(n===Uh)return i.RGB;if(n===ei)return i.RGBA;if(n===Nh)return i.LUMINANCE;if(n===Fh)return i.LUMINANCE_ALPHA;if(n===Jr)return i.DEPTH_COMPONENT;if(n===is)return i.DEPTH_STENCIL;if(n===Oh)return i.RED;if(n===kc)return i.RED_INTEGER;if(n===Bh)return i.RG;if(n===Vc)return i.RG_INTEGER;if(n===Hc)return i.RGBA_INTEGER;if(n===Fa||n===Oa||n===Ba||n===za)if(o===Vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Fa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Fa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ba)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dl||n===Ul||n===Nl||n===Fl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Dl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ul)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===Bl||n===zl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ol||n===Bl)return o===Vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===zl)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===kl||n===Vl||n===Hl||n===Gl||n===Wl||n===Xl||n===ql||n===$l||n===Yl||n===Zl||n===Jl||n===jl||n===Kl||n===Ql)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===kl)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vl)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hl)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wl)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xl)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ql)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$l)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yl)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zl)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jl)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kl)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ql)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ka||n===ec||n===tc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ka)return o===Vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ec)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zh||n===nc||n===ic||n===rc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ka)return s.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ic)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var xc=class extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},oi=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},b_={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let f=t.getJointPose(y,n),m=this._getHandJoint(c,y);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&p>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(b_)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new oi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},S_=`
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

}`,Mc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Nn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ci({vertexShader:S_,fragmentShader:w_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new as(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bc=class extends Xi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,p=null,d=null,g=null,y=new Mc,f=t.getContextAttributes(),m=null,b=null,M=[],E=[],L=new At,C=null,I=new wn;I.layers.enable(1),I.viewport=new Ft;let N=new wn;N.layers.enable(2),N.viewport=new Ft;let Y=[I,N],x=new xc;x.layers.enable(1),x.layers.enable(2);let w=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let le=M[oe];return le===void 0&&(le=new zs,M[oe]=le),le.getTargetRaySpace()},this.getControllerGrip=function(oe){let le=M[oe];return le===void 0&&(le=new zs,M[oe]=le),le.getGripSpace()},this.getHand=function(oe){let le=M[oe];return le===void 0&&(le=new zs,M[oe]=le),le.getHandSpace()};function k(oe){let le=E.indexOf(oe.inputSource);if(le===-1)return;let ge=M[le];ge!==void 0&&(ge.update(oe.inputSource,oe.frame,c||o),ge.dispatchEvent({type:oe.type,data:oe.inputSource}))}function H(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",Z);for(let oe=0;oe<M.length;oe++){let le=E[oe];le!==null&&(E[oe]=null,M[oe].disconnect(le))}w=null,z=null,y.reset(),e.setRenderTarget(m),d=null,p=null,h=null,r=null,b=null,ut.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){s=oe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){a=oe,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(oe){c=oe},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(oe){if(r=oe,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",H),r.addEventListener("inputsourceschange",Z),f.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(L),r.renderState.layers===void 0){let le={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,le),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Ti(d.framebufferWidth,d.framebufferHeight,{format:ei,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}else{let le=null,ge=null,he=null;f.depth&&(he=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=f.stencil?is:Jr,ge=f.stencil?ns:vr);let Re={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};h=new XRWebGLBinding(r,t),p=h.createProjectionLayer(Re),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),b=new Ti(p.textureWidth,p.textureHeight,{format:ei,type:Ei,depthTexture:new eo(p.textureWidth,p.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ut.setContext(r),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Z(oe){for(let le=0;le<oe.removed.length;le++){let ge=oe.removed[le],he=E.indexOf(ge);he>=0&&(E[he]=null,M[he].disconnect(ge))}for(let le=0;le<oe.added.length;le++){let ge=oe.added[le],he=E.indexOf(ge);if(he===-1){for(let Me=0;Me<M.length;Me++)if(Me>=E.length){E.push(ge),he=Me;break}else if(E[Me]===null){E[Me]=ge,he=Me;break}if(he===-1)break}let Re=M[he];Re&&Re.connect(ge)}}let V=new G,ne=new G;function Q(oe,le,ge){V.setFromMatrixPosition(le.matrixWorld),ne.setFromMatrixPosition(ge.matrixWorld);let he=V.distanceTo(ne),Re=le.projectionMatrix.elements,Me=ge.projectionMatrix.elements,Le=Re[14]/(Re[10]-1),Ce=Re[14]/(Re[10]+1),nt=(Re[9]+1)/Re[5],O=(Re[9]-1)/Re[5],St=(Re[8]-1)/Re[0],ht=(Me[8]+1)/Me[0],Qe=Le*St,Ze=Le*ht,Je=he/(-St+ht),qe=Je*-St;if(le.matrixWorld.decompose(oe.position,oe.quaternion,oe.scale),oe.translateX(qe),oe.translateZ(Je),oe.matrixWorld.compose(oe.position,oe.quaternion,oe.scale),oe.matrixWorldInverse.copy(oe.matrixWorld).invert(),Re[10]===-1)oe.projectionMatrix.copy(le.projectionMatrix),oe.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let R=Le+Je,S=Ce+Je,q=Qe-qe,se=Ze+(he-qe),fe=nt*Ce/S*R,ce=O*Ce/S*R;oe.projectionMatrix.makePerspective(q,se,fe,ce,R,S),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert()}}function Se(oe,le){le===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(le.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(r===null)return;let le=oe.near,ge=oe.far;y.texture!==null&&(y.depthNear>0&&(le=y.depthNear),y.depthFar>0&&(ge=y.depthFar)),x.near=N.near=I.near=le,x.far=N.far=I.far=ge,(w!==x.near||z!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),w=x.near,z=x.far);let he=oe.parent,Re=x.cameras;Se(x,he);for(let Me=0;Me<Re.length;Me++)Se(Re[Me],he);Re.length===2?Q(x,I,N):x.projectionMatrix.copy(I.projectionMatrix),we(oe,x,he)};function we(oe,le,ge){ge===null?oe.matrix.copy(le.matrixWorld):(oe.matrix.copy(ge.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(le.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(le.projectionMatrix),oe.projectionMatrixInverse.copy(le.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=ac*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(oe){l=oe,p!==null&&(p.fixedFoveation=oe),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=oe)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(x)};let ke=null;function st(oe,le){if(u=le.getViewerPose(c||o),g=le,u!==null){let ge=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let he=!1;ge.length!==x.cameras.length&&(x.cameras.length=0,he=!0);for(let Me=0;Me<ge.length;Me++){let Le=ge[Me],Ce=null;if(d!==null)Ce=d.getViewport(Le);else{let O=h.getViewSubImage(p,Le);Ce=O.viewport,Me===0&&(e.setRenderTargetTextures(b,O.colorTexture,p.ignoreDepthValues?void 0:O.depthStencilTexture),e.setRenderTarget(b))}let nt=Y[Me];nt===void 0&&(nt=new wn,nt.layers.enable(Me),nt.viewport=new Ft,Y[Me]=nt),nt.matrix.fromArray(Le.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Le.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),Me===0&&(x.matrix.copy(nt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),he===!0&&x.cameras.push(nt)}let Re=r.enabledFeatures;if(Re&&Re.includes("depth-sensing")){let Me=h.getDepthInformation(ge[0]);Me&&Me.isValid&&Me.texture&&y.init(e,Me,r.renderState)}}for(let ge=0;ge<M.length;ge++){let he=E[ge],Re=M[ge];he!==null&&Re!==void 0&&Re.update(he,le,c||o)}ke&&ke(oe,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),g=null}let ut=new Xh;ut.setAnimationLoop(st),this.setAnimationLoop=function(oe){ke=oe},this.dispose=function(){}}},dr=new li,E_=new kt;function T_(i,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Wh(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function r(f,m,b,M,E){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(f,m):m.isMeshToonMaterial?(s(f,m),h(f,m)):m.isMeshPhongMaterial?(s(f,m),u(f,m)):m.isMeshStandardMaterial?(s(f,m),p(f,m),m.isMeshPhysicalMaterial&&d(f,m,E)):m.isMeshMatcapMaterial?(s(f,m),g(f,m)):m.isMeshDepthMaterial?s(f,m):m.isMeshDistanceMaterial?(s(f,m),y(f,m)):m.isMeshNormalMaterial?s(f,m):m.isLineBasicMaterial?(o(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?l(f,m,b,M):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===dn&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===dn&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let b=e.get(m),M=b.envMap,E=b.envMapRotation;M&&(f.envMap.value=M,dr.copy(E),dr.x*=-1,dr.y*=-1,dr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),f.envMapRotation.value.setFromMatrix4(E_.makeRotationFromEuler(dr)),f.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function o(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,b,M){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*b,f.scale.value=M*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function h(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function p(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function d(f,m,b){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===dn&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function y(f,m){let b=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function A_(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){let E=M.program;n.uniformBlockBinding(b,E)}function c(b,M){let E=r[b.id];E===void 0&&(g(b),E=u(b),r[b.id]=E,b.addEventListener("dispose",f));let L=M.program;n.updateUBOMapping(b,L);let C=e.render.frame;s[b.id]!==C&&(p(b),s[b.id]=C)}function u(b){let M=h();b.__bindingPointIndex=M;let E=i.createBuffer(),L=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,L,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,E),E}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){let M=r[b.id],E=b.uniforms,L=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let C=0,I=E.length;C<I;C++){let N=Array.isArray(E[C])?E[C]:[E[C]];for(let Y=0,x=N.length;Y<x;Y++){let w=N[Y];if(d(w,C,Y,L)===!0){let z=w.__offset,k=Array.isArray(w.value)?w.value:[w.value],H=0;for(let Z=0;Z<k.length;Z++){let V=k[Z],ne=y(V);typeof V=="number"||typeof V=="boolean"?(w.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,z+H,w.__data)):V.isMatrix3?(w.__data[0]=V.elements[0],w.__data[1]=V.elements[1],w.__data[2]=V.elements[2],w.__data[3]=0,w.__data[4]=V.elements[3],w.__data[5]=V.elements[4],w.__data[6]=V.elements[5],w.__data[7]=0,w.__data[8]=V.elements[6],w.__data[9]=V.elements[7],w.__data[10]=V.elements[8],w.__data[11]=0):(V.toArray(w.__data,H),H+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,M,E,L){let C=b.value,I=M+"_"+E;if(L[I]===void 0)return typeof C=="number"||typeof C=="boolean"?L[I]=C:L[I]=C.clone(),!0;{let N=L[I];if(typeof C=="number"||typeof C=="boolean"){if(N!==C)return L[I]=C,!0}else if(N.equals(C)===!1)return N.copy(C),!0}return!1}function g(b){let M=b.uniforms,E=0,L=16;for(let I=0,N=M.length;I<N;I++){let Y=Array.isArray(M[I])?M[I]:[M[I]];for(let x=0,w=Y.length;x<w;x++){let z=Y[x],k=Array.isArray(z.value)?z.value:[z.value];for(let H=0,Z=k.length;H<Z;H++){let V=k[H],ne=y(V),Q=E%L,Se=Q%ne.boundary,we=Q+Se;E+=Se,we!==0&&L-we<ne.storage&&(E+=L-we),z.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=E,E+=ne.storage}}}let C=E%L;return C>0&&(E+=L-C),b.__size=E,b.__cache={},this}function y(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function f(b){let M=b.target;M.removeEventListener("dispose",f);let E=o.indexOf(M.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function m(){for(let b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}var to=class{constructor(e={}){let{canvas:t=Pp(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let d=new Uint32Array(4),g=new Int32Array(4),y=null,f=null,m=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Un,this.toneMapping=Gi,this.toneMappingExposure=1;let M=this,E=!1,L=0,C=0,I=null,N=-1,Y=null,x=new Ft,w=new Ft,z=null,k=new _t(0),H=0,Z=t.width,V=t.height,ne=1,Q=null,Se=null,we=new Ft(0,0,Z,V),ke=new Ft(0,0,Z,V),st=!1,ut=new Gs,oe=!1,le=!1,ge=new kt,he=new kt,Re=new G,Me=new Ft,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function nt(){return I===null?ne:1}let O=n;function St(A,W){return t.getContext(A,W)}try{let A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),O===null){let W="webgl2";if(O=St(W,A),O===null)throw St(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ht,Qe,Ze,Je,qe,R,S,q,se,fe,ce,Ge,De,Oe,ct,_e,be,Ue,ve,Te,Xe,me,it,U;function Ie(){ht=new G0(O),ht.init(),me=new M_(O,ht),Qe=new O0(O,ht,e,me),Ze=new __(O),Qe.reverseDepthBuffer&&Ze.buffers.depth.setReversed(!0),Je=new q0(O),qe=new s_,R=new x_(O,ht,Ze,qe,Qe,me,Je),S=new z0(M),q=new H0(M),se=new Qp(O),it=new N0(O,se),fe=new W0(O,se,Je,it),ce=new Y0(O,fe,se,Je),ve=new $0(O,Qe,R),_e=new B0(qe),Ge=new r_(M,S,q,ht,Qe,it,_e),De=new T_(M,qe),Oe=new o_,ct=new f_(ht),Ue=new U0(M,S,q,Ze,ce,p,l),be=new g_(M,ce,Qe),U=new A_(O,Je,Qe,Ze),Te=new F0(O,ht,Je),Xe=new X0(O,ht,Je),Je.programs=Ge.programs,M.capabilities=Qe,M.extensions=ht,M.properties=qe,M.renderLists=Oe,M.shadowMap=be,M.state=Ze,M.info=Je}Ie();let ee=new bc(M,O);this.xr=ee,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=ht.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ht.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(A){A!==void 0&&(ne=A,this.setSize(Z,V,!1))},this.getSize=function(A){return A.set(Z,V)},this.setSize=function(A,W,te=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=A,V=W,t.width=Math.floor(A*ne),t.height=Math.floor(W*ne),te===!0&&(t.style.width=A+"px",t.style.height=W+"px"),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(Z*ne,V*ne).floor()},this.setDrawingBufferSize=function(A,W,te){Z=A,V=W,ne=te,t.width=Math.floor(A*te),t.height=Math.floor(W*te),this.setViewport(0,0,A,W)},this.getCurrentViewport=function(A){return A.copy(x)},this.getViewport=function(A){return A.copy(we)},this.setViewport=function(A,W,te,ie){A.isVector4?we.set(A.x,A.y,A.z,A.w):we.set(A,W,te,ie),Ze.viewport(x.copy(we).multiplyScalar(ne).round())},this.getScissor=function(A){return A.copy(ke)},this.setScissor=function(A,W,te,ie){A.isVector4?ke.set(A.x,A.y,A.z,A.w):ke.set(A,W,te,ie),Ze.scissor(w.copy(ke).multiplyScalar(ne).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(A){Ze.setScissorTest(st=A)},this.setOpaqueSort=function(A){Q=A},this.setTransparentSort=function(A){Se=A},this.getClearColor=function(A){return A.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(A=!0,W=!0,te=!0){let ie=0;if(A){let J=!1;if(I!==null){let Ae=I.texture.format;J=Ae===Hc||Ae===Vc||Ae===kc}if(J){let Ae=I.texture.type,Ve=Ae===Ei||Ae===vr||Ae===ks||Ae===ns||Ae===Bc||Ae===zc,$e=Ue.getClearColor(),je=Ue.getClearAlpha(),rt=$e.r,lt=$e.g,et=$e.b;Ve?(d[0]=rt,d[1]=lt,d[2]=et,d[3]=je,O.clearBufferuiv(O.COLOR,0,d)):(g[0]=rt,g[1]=lt,g[2]=et,g[3]=je,O.clearBufferiv(O.COLOR,0,g))}else ie|=O.COLOR_BUFFER_BIT}W&&(ie|=O.DEPTH_BUFFER_BIT,O.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),te&&(ie|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),Oe.dispose(),ct.dispose(),qe.dispose(),S.dispose(),q.dispose(),ce.dispose(),it.dispose(),U.dispose(),Ge.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",Pi),ee.removeEventListener("sessionend",Qi),hi.stop()};function de(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let A=Je.autoReset,W=be.enabled,te=be.autoUpdate,ie=be.needsUpdate,J=be.type;Ie(),Je.autoReset=A,be.enabled=W,be.autoUpdate=te,be.needsUpdate=ie,be.type=J}function Fe(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function vt(A){let W=A.target;W.removeEventListener("dispose",vt),Mt(W)}function Mt(A){Zt(A),qe.remove(A)}function Zt(A){let W=qe.get(A).programs;W!==void 0&&(W.forEach(function(te){Ge.releaseProgram(te)}),A.isShaderMaterial&&Ge.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,te,ie,J,Ae){W===null&&(W=Le);let Ve=J.isMesh&&J.matrixWorld.determinant()<0,$e=Eo(A,W,te,ie,J);Ze.setMaterial(ie,Ve);let je=te.index,rt=1;if(ie.wireframe===!0){if(je=fe.getWireframeAttribute(te),je===void 0)return;rt=2}let lt=te.drawRange,et=te.attributes.position,bt=lt.start*rt,Ut=(lt.start+lt.count)*rt;Ae!==null&&(bt=Math.max(bt,Ae.start*rt),Ut=Math.min(Ut,(Ae.start+Ae.count)*rt)),je!==null?(bt=Math.max(bt,0),Ut=Math.min(Ut,je.count)):et!=null&&(bt=Math.max(bt,0),Ut=Math.min(Ut,et.count));let Bt=Ut-bt;if(Bt<0||Bt===1/0)return;it.setup(J,ie,$e,te,je);let mn,Tt=Te;if(je!==null&&(mn=se.get(je),Tt=Xe,Tt.setIndex(mn)),J.isMesh)ie.wireframe===!0?(Ze.setLineWidth(ie.wireframeLinewidth*nt()),Tt.setMode(O.LINES)):Tt.setMode(O.TRIANGLES);else if(J.isLine){let We=ie.linewidth;We===void 0&&(We=1),Ze.setLineWidth(We*nt()),J.isLineSegments?Tt.setMode(O.LINES):J.isLineLoop?Tt.setMode(O.LINE_LOOP):Tt.setMode(O.LINE_STRIP)}else J.isPoints?Tt.setMode(O.POINTS):J.isSprite&&Tt.setMode(O.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Tt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))Tt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let We=J._multiDrawStarts,Kt=J._multiDrawCounts,wt=J._multiDrawCount,cn=je?se.get(je).bytesPerElement:1,Li=qe.get(ie).currentProgram.getUniforms();for(let sn=0;sn<wt;sn++)Li.setValue(O,"_gl_DrawID",sn),Tt.render(We[sn]/cn,Kt[sn])}else if(J.isInstancedMesh)Tt.renderInstances(bt,Bt,J.count);else if(te.isInstancedBufferGeometry){let We=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Kt=Math.min(te.instanceCount,We);Tt.renderInstances(bt,Bt,Kt)}else Tt.render(bt,Bt)};function yt(A,W,te){A.transparent===!0&&A.side===vn&&A.forceSinglePass===!1?(A.side=dn,A.needsUpdate=!0,tr(A,W,te),A.side=Wi,A.needsUpdate=!0,tr(A,W,te),A.side=vn):tr(A,W,te)}this.compile=function(A,W,te=null){te===null&&(te=A),f=ct.get(te),f.init(W),b.push(f),te.traverseVisible(function(J){J.isLight&&J.layers.test(W.layers)&&(f.pushLight(J),J.castShadow&&f.pushShadow(J))}),A!==te&&A.traverseVisible(function(J){J.isLight&&J.layers.test(W.layers)&&(f.pushLight(J),J.castShadow&&f.pushShadow(J))}),f.setupLights();let ie=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ae=J.material;if(Ae)if(Array.isArray(Ae))for(let Ve=0;Ve<Ae.length;Ve++){let $e=Ae[Ve];yt($e,te,J),ie.add($e)}else yt(Ae,te,J),ie.add(Ae)}),b.pop(),f=null,ie},this.compileAsync=function(A,W,te=null){let ie=this.compile(A,W,te);return new Promise(J=>{function Ae(){if(ie.forEach(function(Ve){qe.get(Ve).currentProgram.isReady()&&ie.delete(Ve)}),ie.size===0){J(A);return}setTimeout(Ae,10)}ht.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let ln=null;function On(A){ln&&ln(A)}function Pi(){hi.stop()}function Qi(){hi.start()}let hi=new Xh;hi.setAnimationLoop(On),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(A){ln=A,ee.setAnimationLoop(A),A===null?hi.stop():hi.start()},ee.addEventListener("sessionstart",Pi),ee.addEventListener("sessionend",Qi),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(W),W=ee.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,W,I),f=ct.get(A,b.length),f.init(W),b.push(f),he.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),ut.setFromProjectionMatrix(he),le=this.localClippingEnabled,oe=_e.init(this.clippingPlanes,le),y=Oe.get(A,m.length),y.init(),m.push(y),ee.enabled===!0&&ee.isPresenting===!0){let Ae=M.xr.getDepthSensingMesh();Ae!==null&&Cr(Ae,W,-1/0,M.sortObjects)}Cr(A,W,0,M.sortObjects),y.finish(),M.sortObjects===!0&&y.sort(Q,Se),Ce=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,Ce&&Ue.addToRenderList(y,A),this.info.render.frame++,oe===!0&&_e.beginShadows();let te=f.state.shadowsArray;be.render(te,A,W),oe===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let ie=y.opaque,J=y.transmissive;if(f.setupLights(),W.isArrayCamera){let Ae=W.cameras;if(J.length>0)for(let Ve=0,$e=Ae.length;Ve<$e;Ve++){let je=Ae[Ve];er(ie,J,A,je)}Ce&&Ue.render(A);for(let Ve=0,$e=Ae.length;Ve<$e;Ve++){let je=Ae[Ve];sa(y,A,je,je.viewport)}}else J.length>0&&er(ie,J,A,W),Ce&&Ue.render(A),sa(y,A,W);I!==null&&(R.updateMultisampleRenderTarget(I),R.updateRenderTargetMipmap(I)),A.isScene===!0&&A.onAfterRender(M,A,W),it.resetDefaultState(),N=-1,Y=null,b.pop(),b.length>0?(f=b[b.length-1],oe===!0&&_e.setGlobalState(M.clippingPlanes,f.state.camera)):f=null,m.pop(),m.length>0?y=m[m.length-1]:y=null};function Cr(A,W,te,ie){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)te=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ut.intersectsSprite(A)){ie&&Me.setFromMatrixPosition(A.matrixWorld).applyMatrix4(he);let Ve=ce.update(A),$e=A.material;$e.visible&&y.push(A,Ve,$e,te,Me.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ut.intersectsObject(A))){let Ve=ce.update(A),$e=A.material;if(ie&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Me.copy(A.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),Me.copy(Ve.boundingSphere.center)),Me.applyMatrix4(A.matrixWorld).applyMatrix4(he)),Array.isArray($e)){let je=Ve.groups;for(let rt=0,lt=je.length;rt<lt;rt++){let et=je[rt],bt=$e[et.materialIndex];bt&&bt.visible&&y.push(A,Ve,bt,te,Me.z,et)}}else $e.visible&&y.push(A,Ve,$e,te,Me.z,null)}}let Ae=A.children;for(let Ve=0,$e=Ae.length;Ve<$e;Ve++)Cr(Ae[Ve],W,te,ie)}function sa(A,W,te,ie){let J=A.opaque,Ae=A.transmissive,Ve=A.transparent;f.setupLightsView(te),oe===!0&&_e.setGlobalState(M.clippingPlanes,te),ie&&Ze.viewport(x.copy(ie)),J.length>0&&di(J,W,te),Ae.length>0&&di(Ae,W,te),Ve.length>0&&di(Ve,W,te),Ze.buffers.depth.setTest(!0),Ze.buffers.depth.setMask(!0),Ze.buffers.color.setMask(!0),Ze.setPolygonOffset(!1)}function er(A,W,te,ie){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ie.id]===void 0&&(f.state.transmissionRenderTarget[ie.id]=new Ti(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?js:Ei,minFilter:gr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Lt.workingColorSpace}));let Ae=f.state.transmissionRenderTarget[ie.id],Ve=ie.viewport||x;Ae.setSize(Ve.z,Ve.w);let $e=M.getRenderTarget();M.setRenderTarget(Ae),M.getClearColor(k),H=M.getClearAlpha(),H<1&&M.setClearColor(16777215,.5),M.clear(),Ce&&Ue.render(te);let je=M.toneMapping;M.toneMapping=Gi;let rt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),f.setupLightsView(ie),oe===!0&&_e.setGlobalState(M.clippingPlanes,ie),di(A,te,ie),R.updateMultisampleRenderTarget(Ae),R.updateRenderTargetMipmap(Ae),ht.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let et=0,bt=W.length;et<bt;et++){let Ut=W[et],Bt=Ut.object,mn=Ut.geometry,Tt=Ut.material,We=Ut.group;if(Tt.side===vn&&Bt.layers.test(ie.layers)){let Kt=Tt.side;Tt.side=dn,Tt.needsUpdate=!0,Ms(Bt,te,ie,mn,Tt,We),Tt.side=Kt,Tt.needsUpdate=!0,lt=!0}}lt===!0&&(R.updateMultisampleRenderTarget(Ae),R.updateRenderTargetMipmap(Ae))}M.setRenderTarget($e),M.setClearColor(k,H),rt!==void 0&&(ie.viewport=rt),M.toneMapping=je}function di(A,W,te){let ie=W.isScene===!0?W.overrideMaterial:null;for(let J=0,Ae=A.length;J<Ae;J++){let Ve=A[J],$e=Ve.object,je=Ve.geometry,rt=ie===null?Ve.material:ie,lt=Ve.group;$e.layers.test(te.layers)&&Ms($e,W,te,je,rt,lt)}}function Ms(A,W,te,ie,J,Ae){A.onBeforeRender(M,W,te,ie,J,Ae),A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(M,W,te,ie,A,Ae),J.transparent===!0&&J.side===vn&&J.forceSinglePass===!1?(J.side=dn,J.needsUpdate=!0,M.renderBufferDirect(te,W,ie,J,A,Ae),J.side=Wi,J.needsUpdate=!0,M.renderBufferDirect(te,W,ie,J,A,Ae),J.side=vn):M.renderBufferDirect(te,W,ie,J,A,Ae),A.onAfterRender(M,W,te,ie,J,Ae)}function tr(A,W,te){W.isScene!==!0&&(W=Le);let ie=qe.get(A),J=f.state.lights,Ae=f.state.shadowsArray,Ve=J.state.version,$e=Ge.getParameters(A,J.state,Ae,W,te),je=Ge.getProgramCacheKey($e),rt=ie.programs;ie.environment=A.isMeshStandardMaterial?W.environment:null,ie.fog=W.fog,ie.envMap=(A.isMeshStandardMaterial?q:S).get(A.envMap||ie.environment),ie.envMapRotation=ie.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,rt===void 0&&(A.addEventListener("dispose",vt),rt=new Map,ie.programs=rt);let lt=rt.get(je);if(lt!==void 0){if(ie.currentProgram===lt&&ie.lightsStateVersion===Ve)return aa(A,$e),lt}else $e.uniforms=Ge.getUniforms(A),A.onBeforeCompile($e,M),lt=Ge.acquireProgram($e,je),rt.set(je,lt),ie.uniforms=$e.uniforms;let et=ie.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(et.clippingPlanes=_e.uniform),aa(A,$e),ie.needsLights=Ao(A),ie.lightsStateVersion=Ve,ie.needsLights&&(et.ambientLightColor.value=J.state.ambient,et.lightProbe.value=J.state.probe,et.directionalLights.value=J.state.directional,et.directionalLightShadows.value=J.state.directionalShadow,et.spotLights.value=J.state.spot,et.spotLightShadows.value=J.state.spotShadow,et.rectAreaLights.value=J.state.rectArea,et.ltc_1.value=J.state.rectAreaLTC1,et.ltc_2.value=J.state.rectAreaLTC2,et.pointLights.value=J.state.point,et.pointLightShadows.value=J.state.pointShadow,et.hemisphereLights.value=J.state.hemi,et.directionalShadowMap.value=J.state.directionalShadowMap,et.directionalShadowMatrix.value=J.state.directionalShadowMatrix,et.spotShadowMap.value=J.state.spotShadowMap,et.spotLightMatrix.value=J.state.spotLightMatrix,et.spotLightMap.value=J.state.spotLightMap,et.pointShadowMap.value=J.state.pointShadowMap,et.pointShadowMatrix.value=J.state.pointShadowMatrix),ie.currentProgram=lt,ie.uniformsList=null,lt}function Ii(A){if(A.uniformsList===null){let W=A.currentProgram.getUniforms();A.uniformsList=Kr.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function aa(A,W){let te=qe.get(A);te.outputColorSpace=W.outputColorSpace,te.batching=W.batching,te.batchingColor=W.batchingColor,te.instancing=W.instancing,te.instancingColor=W.instancingColor,te.instancingMorph=W.instancingMorph,te.skinning=W.skinning,te.morphTargets=W.morphTargets,te.morphNormals=W.morphNormals,te.morphColors=W.morphColors,te.morphTargetsCount=W.morphTargetsCount,te.numClippingPlanes=W.numClippingPlanes,te.numIntersection=W.numClipIntersection,te.vertexAlphas=W.vertexAlphas,te.vertexTangents=W.vertexTangents,te.toneMapping=W.toneMapping}function Eo(A,W,te,ie,J){W.isScene!==!0&&(W=Le),R.resetTextureUnits();let Ae=W.fog,Ve=ie.isMeshStandardMaterial?W.environment:null,$e=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Yi,je=(ie.isMeshStandardMaterial?q:S).get(ie.envMap||Ve),rt=ie.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,lt=!!te.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),et=!!te.morphAttributes.position,bt=!!te.morphAttributes.normal,Ut=!!te.morphAttributes.color,Bt=Gi;ie.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Bt=M.toneMapping);let mn=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Tt=mn!==void 0?mn.length:0,We=qe.get(ie),Kt=f.state.lights;if(oe===!0&&(le===!0||A!==Y)){let xn=A===Y&&ie.id===N;_e.setState(ie,A,xn)}let wt=!1;ie.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Kt.state.version||We.outputColorSpace!==$e||J.isBatchedMesh&&We.batching===!1||!J.isBatchedMesh&&We.batching===!0||J.isBatchedMesh&&We.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&We.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&We.instancing===!1||!J.isInstancedMesh&&We.instancing===!0||J.isSkinnedMesh&&We.skinning===!1||!J.isSkinnedMesh&&We.skinning===!0||J.isInstancedMesh&&We.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&We.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&We.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&We.instancingMorph===!1&&J.morphTexture!==null||We.envMap!==je||ie.fog===!0&&We.fog!==Ae||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==_e.numPlanes||We.numIntersection!==_e.numIntersection)||We.vertexAlphas!==rt||We.vertexTangents!==lt||We.morphTargets!==et||We.morphNormals!==bt||We.morphColors!==Ut||We.toneMapping!==Bt||We.morphTargetsCount!==Tt)&&(wt=!0):(wt=!0,We.__version=ie.version);let cn=We.currentProgram;wt===!0&&(cn=tr(ie,W,J));let Li=!1,sn=!1,bs=!1,Xt=cn.getUniforms(),si=We.uniforms;if(Ze.useProgram(cn.program)&&(Li=!0,sn=!0,bs=!0),ie.id!==N&&(N=ie.id,sn=!0),Li||Y!==A){Qe.reverseDepthBuffer?(ge.copy(A.projectionMatrix),Lp(ge),Dp(ge),Xt.setValue(O,"projectionMatrix",ge)):Xt.setValue(O,"projectionMatrix",A.projectionMatrix),Xt.setValue(O,"viewMatrix",A.matrixWorldInverse);let xn=Xt.map.cameraPosition;xn!==void 0&&xn.setValue(O,Re.setFromMatrixPosition(A.matrixWorld)),Qe.logarithmicDepthBuffer&&Xt.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Xt.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),Y!==A&&(Y=A,sn=!0,bs=!0)}if(J.isSkinnedMesh){Xt.setOptional(O,J,"bindMatrix"),Xt.setOptional(O,J,"bindMatrixInverse");let xn=J.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Xt.setValue(O,"boneTexture",xn.boneTexture,R))}J.isBatchedMesh&&(Xt.setOptional(O,J,"batchingTexture"),Xt.setValue(O,"batchingTexture",J._matricesTexture,R),Xt.setOptional(O,J,"batchingIdTexture"),Xt.setValue(O,"batchingIdTexture",J._indirectTexture,R),Xt.setOptional(O,J,"batchingColorTexture"),J._colorsTexture!==null&&Xt.setValue(O,"batchingColorTexture",J._colorsTexture,R));let nr=te.morphAttributes;if((nr.position!==void 0||nr.normal!==void 0||nr.color!==void 0)&&ve.update(J,te,cn),(sn||We.receiveShadow!==J.receiveShadow)&&(We.receiveShadow=J.receiveShadow,Xt.setValue(O,"receiveShadow",J.receiveShadow)),ie.isMeshGouraudMaterial&&ie.envMap!==null&&(si.envMap.value=je,si.flipEnvMap.value=je.isCubeTexture&&je.isRenderTargetTexture===!1?-1:1),ie.isMeshStandardMaterial&&ie.envMap===null&&W.environment!==null&&(si.envMapIntensity.value=W.environmentIntensity),sn&&(Xt.setValue(O,"toneMappingExposure",M.toneMappingExposure),We.needsLights&&To(si,bs),Ae&&ie.fog===!0&&De.refreshFogUniforms(si,Ae),De.refreshMaterialUniforms(si,ie,ne,V,f.state.transmissionRenderTarget[A.id]),Kr.upload(O,Ii(We),si,R)),ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Kr.upload(O,Ii(We),si,R),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Xt.setValue(O,"center",J.center),Xt.setValue(O,"modelViewMatrix",J.modelViewMatrix),Xt.setValue(O,"normalMatrix",J.normalMatrix),Xt.setValue(O,"modelMatrix",J.matrixWorld),ie.isShaderMaterial||ie.isRawShaderMaterial){let xn=ie.uniformsGroups;for(let Rr=0,Co=xn.length;Rr<Co;Rr++){let oa=xn[Rr];U.update(oa,cn),U.bind(oa,cn)}}return cn}function To(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function Ao(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,W,te){qe.get(A.texture).__webglTexture=W,qe.get(A.depthTexture).__webglTexture=te;let ie=qe.get(A);ie.__hasExternalTextures=!0,ie.__autoAllocateDepthBuffer=te===void 0,ie.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ie.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,W){let te=qe.get(A);te.__webglFramebuffer=W,te.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,te=0){I=A,L=W,C=te;let ie=!0,J=null,Ae=!1,Ve=!1;if(A){let je=qe.get(A);if(je.__useDefaultFramebuffer!==void 0)Ze.bindFramebuffer(O.FRAMEBUFFER,null),ie=!1;else if(je.__webglFramebuffer===void 0)R.setupRenderTarget(A);else if(je.__hasExternalTextures)R.rebindTextures(A,qe.get(A.texture).__webglTexture,qe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let et=A.depthTexture;if(je.__boundDepthTexture!==et){if(et!==null&&qe.has(et)&&(A.width!==et.image.width||A.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(A)}}let rt=A.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(Ve=!0);let lt=qe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(lt[W])?J=lt[W][te]:J=lt[W],Ae=!0):A.samples>0&&R.useMultisampledRTT(A)===!1?J=qe.get(A).__webglMultisampledFramebuffer:Array.isArray(lt)?J=lt[te]:J=lt,x.copy(A.viewport),w.copy(A.scissor),z=A.scissorTest}else x.copy(we).multiplyScalar(ne).floor(),w.copy(ke).multiplyScalar(ne).floor(),z=st;if(Ze.bindFramebuffer(O.FRAMEBUFFER,J)&&ie&&Ze.drawBuffers(A,J),Ze.viewport(x),Ze.scissor(w),Ze.setScissorTest(z),Ae){let je=qe.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+W,je.__webglTexture,te)}else if(Ve){let je=qe.get(A.texture),rt=W||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,je.__webglTexture,te||0,rt)}N=-1},this.readRenderTargetPixels=function(A,W,te,ie,J,Ae,Ve){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ve!==void 0&&($e=$e[Ve]),$e){Ze.bindFramebuffer(O.FRAMEBUFFER,$e);try{let je=A.texture,rt=je.format,lt=je.type;if(!Qe.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qe.textureTypeReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-ie&&te>=0&&te<=A.height-J&&O.readPixels(W,te,ie,J,me.convert(rt),me.convert(lt),Ae)}finally{let je=I!==null?qe.get(I).__webglFramebuffer:null;Ze.bindFramebuffer(O.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(A,W,te,ie,J,Ae,Ve){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $e=qe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ve!==void 0&&($e=$e[Ve]),$e){let je=A.texture,rt=je.format,lt=je.type;if(!Qe.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qe.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=A.width-ie&&te>=0&&te<=A.height-J){Ze.bindFramebuffer(O.FRAMEBUFFER,$e);let et=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,et),O.bufferData(O.PIXEL_PACK_BUFFER,Ae.byteLength,O.STREAM_READ),O.readPixels(W,te,ie,J,me.convert(rt),me.convert(lt),0);let bt=I!==null?qe.get(I).__webglFramebuffer:null;Ze.bindFramebuffer(O.FRAMEBUFFER,bt);let Ut=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ip(O,Ut,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,et),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ae),O.deleteBuffer(et),O.deleteSync(Ut),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,W=null,te=0){A.isTexture!==!0&&(Va("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,A=arguments[1]);let ie=Math.pow(2,-te),J=Math.floor(A.image.width*ie),Ae=Math.floor(A.image.height*ie),Ve=W!==null?W.x:0,$e=W!==null?W.y:0;R.setTexture2D(A,0),O.copyTexSubImage2D(O.TEXTURE_2D,te,0,0,Ve,$e,J,Ae),Ze.unbindTexture()},this.copyTextureToTexture=function(A,W,te=null,ie=null,J=0){A.isTexture!==!0&&(Va("WebGLRenderer: copyTextureToTexture function signature has changed."),ie=arguments[0]||null,A=arguments[1],W=arguments[2],J=arguments[3]||0,te=null);let Ae,Ve,$e,je,rt,lt;te!==null?(Ae=te.max.x-te.min.x,Ve=te.max.y-te.min.y,$e=te.min.x,je=te.min.y):(Ae=A.image.width,Ve=A.image.height,$e=0,je=0),ie!==null?(rt=ie.x,lt=ie.y):(rt=0,lt=0);let et=me.convert(W.format),bt=me.convert(W.type);R.setTexture2D(W,0),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,W.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,W.unpackAlignment);let Ut=O.getParameter(O.UNPACK_ROW_LENGTH),Bt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),mn=O.getParameter(O.UNPACK_SKIP_PIXELS),Tt=O.getParameter(O.UNPACK_SKIP_ROWS),We=O.getParameter(O.UNPACK_SKIP_IMAGES),Kt=A.isCompressedTexture?A.mipmaps[J]:A.image;O.pixelStorei(O.UNPACK_ROW_LENGTH,Kt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Kt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,$e),O.pixelStorei(O.UNPACK_SKIP_ROWS,je),A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,J,rt,lt,Ae,Ve,et,bt,Kt.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,J,rt,lt,Kt.width,Kt.height,et,Kt.data):O.texSubImage2D(O.TEXTURE_2D,J,rt,lt,Ae,Ve,et,bt,Kt),O.pixelStorei(O.UNPACK_ROW_LENGTH,Ut),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Bt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,mn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Tt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,We),J===0&&W.generateMipmaps&&O.generateMipmap(O.TEXTURE_2D),Ze.unbindTexture()},this.copyTextureToTexture3D=function(A,W,te=null,ie=null,J=0){A.isTexture!==!0&&(Va("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ie=arguments[1]||null,A=arguments[2],W=arguments[3],J=arguments[4]||0);let Ae,Ve,$e,je,rt,lt,et,bt,Ut,Bt=A.isCompressedTexture?A.mipmaps[J]:A.image;te!==null?(Ae=te.max.x-te.min.x,Ve=te.max.y-te.min.y,$e=te.max.z-te.min.z,je=te.min.x,rt=te.min.y,lt=te.min.z):(Ae=Bt.width,Ve=Bt.height,$e=Bt.depth,je=0,rt=0,lt=0),ie!==null?(et=ie.x,bt=ie.y,Ut=ie.z):(et=0,bt=0,Ut=0);let mn=me.convert(W.format),Tt=me.convert(W.type),We;if(W.isData3DTexture)R.setTexture3D(W,0),We=O.TEXTURE_3D;else if(W.isDataArrayTexture||W.isCompressedArrayTexture)R.setTexture2DArray(W,0),We=O.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,W.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,W.unpackAlignment);let Kt=O.getParameter(O.UNPACK_ROW_LENGTH),wt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),cn=O.getParameter(O.UNPACK_SKIP_PIXELS),Li=O.getParameter(O.UNPACK_SKIP_ROWS),sn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Bt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Bt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,je),O.pixelStorei(O.UNPACK_SKIP_ROWS,rt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,lt),A.isDataTexture||A.isData3DTexture?O.texSubImage3D(We,J,et,bt,Ut,Ae,Ve,$e,mn,Tt,Bt.data):W.isCompressedArrayTexture?O.compressedTexSubImage3D(We,J,et,bt,Ut,Ae,Ve,$e,mn,Bt.data):O.texSubImage3D(We,J,et,bt,Ut,Ae,Ve,$e,mn,Tt,Bt),O.pixelStorei(O.UNPACK_ROW_LENGTH,Kt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,wt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,cn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Li),O.pixelStorei(O.UNPACK_SKIP_IMAGES,sn),J===0&&W.generateMipmaps&&O.generateMipmap(We),Ze.unbindTexture()},this.initRenderTarget=function(A){qe.get(A).__webglFramebuffer===void 0&&R.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?R.setTextureCube(A,0):A.isData3DTexture?R.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?R.setTexture2DArray(A,0):R.setTexture2D(A,0),Ze.unbindTexture()},this.resetState=function(){L=0,C=0,I=null,Ze.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Gc?"display-p3":"srgb",t.unpackColorSpace=Lt.workingColorSpace===ho?"display-p3":"srgb"}};var cs=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ws=class extends $i{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},no=new G,io=new G,xh=new kt,Fs=new Vs,Da=new rs,vl=new G,Mh=new G,ro=class extends fn{constructor(e=new pn,t=new Ws){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)no.fromBufferAttribute(t,r-1),io.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=no.distanceTo(io);e.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(r),Da.radius+=s,e.ray.intersectsSphere(Da)===!1)return;xh.copy(r).invert(),Fs.copy(e.ray).applyMatrix4(xh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let y=d,f=g-1;y<f;y+=c){let m=u.getX(y),b=u.getX(y+1),M=Ua(this,e,Fs,l,m,b);M&&t.push(M)}if(this.isLineLoop){let y=u.getX(g-1),f=u.getX(d),m=Ua(this,e,Fs,l,y,f);m&&t.push(m)}}else{let d=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let y=d,f=g-1;y<f;y+=c){let m=Ua(this,e,Fs,l,y,y+1);m&&t.push(m)}if(this.isLineLoop){let y=Ua(this,e,Fs,l,g-1,d);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ua(i,e,t,n,r,s){let o=i.geometry.attributes.position;if(no.fromBufferAttribute(o,r),io.fromBufferAttribute(o,s),t.distanceSqToSegment(no,io,vl,Mh)>n)return;vl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(vl);if(!(l<e.near||l>e.far))return{distance:l,point:Mh.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var Xs=class extends Nn{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qs=class i extends pn{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],p=[],d=[],g=0,y=[],f=n/2,m=0;b(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Wt(h,3)),this.setAttribute("normal",new Wt(p,3)),this.setAttribute("uv",new Wt(d,2));function b(){let E=new G,L=new G,C=0,I=(t-e)/n;for(let N=0;N<=s;N++){let Y=[],x=N/s,w=x*(t-e)+e;for(let z=0;z<=r;z++){let k=z/r,H=k*l+a,Z=Math.sin(H),V=Math.cos(H);L.x=w*Z,L.y=-x*n+f,L.z=w*V,h.push(L.x,L.y,L.z),E.set(Z,I,V).normalize(),p.push(E.x,E.y,E.z),d.push(k,1-x),Y.push(g++)}y.push(Y)}for(let N=0;N<r;N++)for(let Y=0;Y<s;Y++){let x=y[Y][N],w=y[Y+1][N],z=y[Y+1][N+1],k=y[Y][N+1];e>0&&(u.push(x,w,k),C+=3),t>0&&(u.push(w,z,k),C+=3)}c.addGroup(m,C,0),m+=C}function M(E){let L=g,C=new At,I=new G,N=0,Y=E===!0?e:t,x=E===!0?1:-1;for(let z=1;z<=r;z++)h.push(0,f*x,0),p.push(0,x,0),d.push(.5,.5),g++;let w=g;for(let z=0;z<=r;z++){let H=z/r*l+a,Z=Math.cos(H),V=Math.sin(H);I.x=Y*V,I.y=f*x,I.z=Y*Z,h.push(I.x,I.y,I.z),p.push(0,x,0),C.x=Z*.5+.5,C.y=V*.5*x+.5,d.push(C.x,C.y),g++}for(let z=0;z<r;z++){let k=L+z,H=w+z;E===!0?u.push(H,H+1,k):u.push(H+1,H,k),N+=3}c.addGroup(m,N,E===!0?1:2),m+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var $s=class i extends pn{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new G,p=new G,d=[],g=[],y=[],f=[];for(let m=0;m<=n;m++){let b=[],M=m/n,E=0;m===0&&o===0?E=.5/t:m===n&&l===Math.PI&&(E=-.5/t);for(let L=0;L<=t;L++){let C=L/t;h.x=-e*Math.cos(r+C*s)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(r+C*s)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),p.copy(h).normalize(),y.push(p.x,p.y,p.z),f.push(C+E,1-M),b.push(c++)}u.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let M=u[m][b+1],E=u[m][b],L=u[m+1][b],C=u[m+1][b+1];(m!==0||o>0)&&d.push(M,E,C),(m!==n-1||l<Math.PI)&&d.push(E,L,C)}this.setIndex(d),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(y,3)),this.setAttribute("uv",new Wt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ys=class i extends pn{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new G,h=new G,p=new G;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){let y=g/r*s,f=d/n*Math.PI*2;h.x=(e+t*Math.cos(f))*Math.cos(y),h.y=(e+t*Math.cos(f))*Math.sin(y),h.z=t*Math.sin(f),a.push(h.x,h.y,h.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),p.subVectors(h,u).normalize(),l.push(p.x,p.y,p.z),c.push(g/r),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){let y=(r+1)*d+g-1,f=(r+1)*(d-1)+g-1,m=(r+1)*(d-1)+g,b=(r+1)*d+g;o.push(y,f,b),o.push(f,m,b)}this.setIndex(o),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var yr=class extends $i{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kh,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Na(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function C_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var us=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sc=class extends us{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ru:s=e,a=2*t-n;break;case Pu:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ru:o=e,l=2*n-t;break;case Pu:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,d=this._weightNext,g=(n-t)/(r-t),y=g*g,f=y*g,m=-p*f+2*p*y-p*g,b=(1+p)*f+(-1.5-2*p)*y+(-.5+p)*g+1,M=(-1-d)*f+(1.5+d)*y+.5*g,E=d*f-d*y;for(let L=0;L!==a;++L)s[L]=m*o[u+L]+b*o[c+L]+M*o[l+L]+E*o[h+L];return s}},wc=class extends us{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),h=1-u;for(let p=0;p!==a;++p)s[p]=o[c+p]*h+o[l+p]*u;return s}},Ec=class extends us{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ni=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Na(t,this.TimeBufferType),this.values=Na(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Na(e.times,Array),values:Na(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ha:t=this.InterpolantFactoryMethodDiscrete;break;case sc:t=this.InterpolantFactoryMethodLinear;break;case Vo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ha;case this.InterpolantFactoryMethodLinear:return sc;case this.InterpolantFactoryMethodSmooth:return Vo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&C_(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Vo,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*n,p=h-n,d=h+n;for(let g=0;g!==n;++g){let y=t[h+g];if(y!==t[p+g]||y!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,p=o*n;for(let d=0;d!==n;++d)t[p+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=sc;var xr=class extends ni{constructor(e,t,n){super(e,t,n)}};xr.prototype.ValueTypeName="bool";xr.prototype.ValueBufferType=Array;xr.prototype.DefaultInterpolation=Ha;xr.prototype.InterpolantFactoryMethodLinear=void 0;xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Tc=class extends ni{};Tc.prototype.ValueTypeName="color";var Ac=class extends ni{};Ac.prototype.ValueTypeName="number";var Cc=class extends us{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)qi.slerpFlat(s,0,o,c-a,o,c,l);return s}},so=class extends ni{InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var Mr=class extends ni{constructor(e,t,n){super(e,t,n)}};Mr.prototype.ValueTypeName="string";Mr.prototype.ValueBufferType=Array;Mr.prototype.DefaultInterpolation=Ha;Mr.prototype.InterpolantFactoryMethodLinear=void 0;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Rc=class extends ni{};Rc.prototype.ValueTypeName="vector";var Pc=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=c.length;h<p;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null}}},R_=new Pc,Ic=class{constructor(e){this.manager=e!==void 0?e:R_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zs=class extends fn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ao=class extends Zs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},_l=new kt,bh=new G,Sh=new G,oo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gs,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;bh.setFromMatrixPosition(e.matrixWorld),t.position.copy(bh),Sh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sh),t.updateMatrixWorld(),_l.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_l),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_l)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var wh=new kt,Os=new G,yl=new G,Lc=class extends oo{constructor(){super(new wn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new At(4,2),this._viewportCount=6,this._viewports=[new Ft(2,1,1,1),new Ft(0,1,1,1),new Ft(3,1,1,1),new Ft(1,1,1,1),new Ft(3,0,1,1),new Ft(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Os.setFromMatrixPosition(e.matrixWorld),n.position.copy(Os),yl.copy(n.position),yl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(yl),n.updateMatrixWorld(),r.makeTranslation(-Os.x,-Os.y,-Os.z),wh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wh)}},lo=class extends Zs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Lc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Dc=class extends oo{constructor(){super(new os(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends Zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Dc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xc="\\[\\]\\.:\\/",P_=new RegExp("["+Xc+"]","g"),qc="[^"+Xc+"]",I_="[^"+Xc.replace("\\.","")+"]",L_=/((?:WC+[\/:])*)/.source.replace("WC",qc),D_=/(WCOD+)?/.source.replace("WCOD",I_),U_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qc),N_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qc),F_=new RegExp("^"+L_+D_+U_+N_+"$"),O_=["material","materials","bones","map"],Uc=class{constructor(e,t,n){let r=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(P_,"")}static parseTrackName(e){let t=F_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);O_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=Uc;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yy=new Float32Array(1);var Eh=new kt,co=class{constructor(e,t,n=0,r=1/0){this.ray=new Vs(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Eh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eh),this}intersectObject(e,t=!0,n=[]){return Nc(e,this,n,t),n.sort(Th),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Nc(e[r],this,n,t);return n.sort(Th),n}};function Th(i,e){return i.distance-e.distance}function Nc(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Nc(s[o],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var ds=(i,e,t)=>Dr(i,e,Object.entries(t)),br=Math.PI/180,fs=i=>+i.toFixed(3),B_=i=>String(i).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll('"',"&quot;"),Qs=(i,e,t)=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+i+'mm" height="'+e+'mm" viewBox="0 0 '+i+" "+e+'">'+t+"</svg>";function $c(){let i=at("date"),e=Date.parse(at("fromDay")),t=Date.parse(at("toDay"));if(at("period")==="day")return[i];if(at("period")==="range"){if(!(e<=t))throw Error("Revisa las fechas del intervalo.");return Array.from({length:13},(n,r)=>new Date(e+(t-e)*r/12).toISOString().slice(0,10))}return Array.from({length:12},(n,r)=>i.slice(0,4)+"-"+String(r+1).padStart(2,"0")+"-21")}function z_(i,e,t,n){let[r,s,o]=i.local,a=s*s+o*o;if(a<1e-8||i.alt<=0||s<=0)return null;let l=(n*o+Math.sqrt(Math.max(0,n*n*o*o+a*(e*e-n*n))))/a;return[t-r*l,Math.atan2(n-o*l,s*l)/br]}function k_({m:i,times:e,position:t,mode:n}){let r=Math.max(xt("radius"),Math.ceil(i.radius+3)),s=xt("margin"),o=[],a=n==="calendar"?[720]:e;for(let h of $c())for(let p of a){let d=t(p,Nt(h));for(let g of[-1,1])for(let y=-6;y<=6;y++){let f=z_(d,r,g*(i.cols*i.axial/2),y/6*i.rows*i.pitch/2);f&&o.push(f)}}if(!o.length)throw Error("No hay proyecci\xF3n frontal en las muestras elegidas.");let l=Math.min(354,Math.ceil(o.reduce((h,p)=>Math.max(h,Math.abs(p[1])*2),15)+2*s/r/br)),c=Array.from({length:41},(h,p)=>{let d=(p/40-.5)*l,g=o.filter(m=>Math.abs(d-m[1])<l/40+8+s/r/br);g.length||(g=[o.reduce((m,b)=>Math.abs(m[1]-d)<Math.abs(b[1]-d)?m:b)]);let y=g.reduce((m,b)=>Math.min(m,b[0]),1/0)-s,f=g.reduce((m,b)=>Math.max(m,b[0]),-1/0)+s;return[fs((y+f)/2),fs(Math.max(i.length*.55,f-y))]}),u=Math.max(...c.map(([h,p])=>2*Math.abs(h)+p));if(u>xt("maxSpan"))throw Error("La envolvente necesita "+Math.ceil(u)+" mm. Ampl\xEDa el l\xEDmite, reduce el radio o acorta el horario.");ue("radius").value=r,ue("aperture").value=l;for(let h of["rx","ry","rz","tilt"])ue(h).value=0;return["orbit","sella","petal","double"].includes(at("receiver"))||(ue("receiver").value="orbit"),ue("envelope").value=JSON.stringify({rows:c,width:u}),o.length+" puntos \xB7 "+$c().length+" fechas \xB7 extensi\xF3n axial de referencia "+u.toFixed(1)+" mm."}function Yc(i,{position:e}){let t=i.width,n=i.height,r=at("date").slice(0,4),s=at("date"),o={grid:[],hours:[],tracks:[],analemmas:[],frame:[],signature:[]},a=(g,y,f)=>o.signature.push({x:g,y,t:f}),l=(g,y)=>{y.length>1&&o[g].push(y)};function c(g,y){let f=e(g,Nt(y));if(f.alt<=0)return null;let m=i.trace(new G,new G(...f.world).negate());return m?.face.materialIndex===0?[fs(m.uv.x*t),fs((1-m.uv.y)*n)]:null}function u(g,y){let f=[];for(let m of y)(!m||f.length&&Math.abs(f.at(-1)[1]-m[1])>n*.55)&&(l(g,f),f=[]),m&&f.push(m);l(g,f)}let h=Math.max(1,xt("spacing"));if(at("grid")==="polar"){for(let g=0;g<360;g+=30)l("grid",[[t/2,n/2],[t/2+Math.min(t,n)*.47*Math.cos(g*br),n/2+Math.min(t,n)*.47*Math.sin(g*br)]]);for(let g=h;g<Math.min(t,n)/2;g+=h)l("grid",Array.from({length:73},(y,f)=>[t/2+g*Math.cos(f*5*br),n/2+g*Math.sin(f*5*br)]))}else if(at("grid")!=="off"){for(let g=h;g<t;g+=h)l("grid",[[g,0],[g,n]]);for(let g=h;g<n;g+=h)l("grid",[[0,g],[t,g]])}let p=Array.from({length:12},(g,y)=>r+"-"+String(y+1).padStart(2,"0")+"-21"),d=[r+"-12-21",r+"-03-20",r+"-06-21"];if(at("lines")!=="off"){for(let g of at("lines")==="monthly"?p:[s,...d])u("tracks",Array.from({length:73},(y,f)=>c(360+f*10,g)));for(let g=360;g<=1080;g+=Math.max(1,xt("hourStep")))u("hours",Array.from({length:13},(y,f)=>c(g,new Date(Date.UTC(+r,5,21+f*15)).toISOString().slice(0,10)))),g%60===0&&at("lines")==="monthly"&&u("analemmas",[...p,p[0]].map(y=>{let f=Cs(y,g,xt("lon"),at("zone")).match(/(\d\d):(\d\d)/);if(!f)return null;let m=60*+f[1]+ +f[2]-g;return m-=1440*Math.round(m/1440),c(g-m,y)}))}if(at("border")!=="off")for(let g of at("border")==="two"?[.6,1.2]:[.6])l("frame",[[g,g],[t-g,g],[t-g,n-g],[g,n-g],[g,g]]);return at("importArt")&&(o.external=JSON.parse(at("importArt")).map(g=>g.map(([y,f])=>[y*t,f*n]))),at("legendText")&&a(xt("tx"),xt("ty"),at("legendText")),at("coords")==="yes"&&a(2,n-2,at("lat")+"\xB0  "+at("lon")+"\xB0  "+at("elev")+" m"),{layers:o,w:t,h:n,stroke:xt("stroke"),font:xt("letterSize"),exclusion:xt("reserve"),color:at("inkColor")}}function ea(i,e,t){let{w:n,h:r,layers:s,color:o,font:a,stroke:l,exclusion:c}=i;if(!/^#[a-f0-9]{6}$/i.test(o)||![n,r,l,a,c].every(Number.isFinite))throw Error("Datos SVG incorrectos.");let u='<defs><clipPath id="safe"><path clip-rule="evenodd" d="M0 0H'+n+"V"+r+"H0Z M"+(n-c)/2+" 0h"+c+"v"+r+"h-"+c+'Z"/></clipPath></defs>';e&&(e.save(),e.scale(e.canvas.width/n,e.canvas.height/r),e.beginPath(),e.rect(0,0,n,r),e.rect((n-c)/2,0,c,r),e.clip("evenodd"),e.strokeStyle=e.fillStyle=o,e.lineWidth=l,e.font=a+"px Georgia");for(let[h,p]of Object.entries(s))if(!(!/^[a-z]+$/.test(h)||t&&t!==h)){u+='<g id="'+h+'" clip-path="url(#safe)" stroke="'+o+'" stroke-width="'+l+'" fill="none">';for(let d of p){if(d.t!=null){if(![d.x,d.y].every(Number.isFinite))continue;e?.fillText(d.t,d.x,d.y),u+='<text x="'+d.x+'" y="'+d.y+'" font-size="'+a+'" font-family="Georgia" stroke="none" fill="'+o+'">'+B_(d.t)+"</text>";continue}let g="M"+d.map(y=>y.map(fs).join(" ")).join("L");e&&e.stroke(new Path2D(g)),u+='<path d="'+g+'"/>'}u+="</g>"}return e&&e.restore(),Qs(n,r,u)}function jh(){for(let[i,e]of Object.entries({orbit:"\xD3rbita",sella:"Sella",petal:"P\xE9talo",double:"Infinito"}))ue("receiver").add(new Option(e,i));ue("panel").insertAdjacentHTML("beforeend",'<input type="hidden" id="envelope"><input type="hidden" id="art">'+ds("period","Envolvente",{day:"Fecha actual",range:"Intervalo",year:"A\xF1o \xB7 12 muestras"})+'<div class="pair"><label>Desde<input id="fromDay" type="date"></label><label>Hasta<input id="toDay" type="date"></label></div><div class="pair">'+zn("margin","Margen \xB7 mm",3,0,25)+zn("maxSpan","M\xE1ximo axial \xB7 mm",160,20,600)+'</div><button id="adapt">Adaptar a la sombra</button><p id="adaptInfo"></p><canvas id="cover" width="480" height="180" hidden></canvas><small>La adaptaci\xF3n usa un cilindro de referencia. Repite al cambiar matriz, horario o fecha. Cada columna muestra un estado y cada fila una fecha. Verde completo, \xE1mbar parcial, rojo perdido y gris sin emisi\xF3n.</small>'),ue("panel").insertAdjacentHTML("afterend","<details><summary>Inscripciones \xB7 receptor</summary>"+ds("lines","Trayectorias",{off:"Sin l\xEDneas",seasons:"Fecha y estaciones",monthly:"Mensuales y analemas civiles"})+ds("hourStep","Intervalo \xB7 min",{60:"60",30:"30",15:"15"})+ds("grid","Cuadr\xEDcula",{off:"Ninguna",uv:"Superficie",polar:"Polar"})+ds("border","Filete",{off:"Ninguno",one:"Simple",two:"Doble"})+'<label>Firma y serie<input id="legendText" maxlength="80" value="SunMagic \xB7 01"></label>'+ds("coords","Coordenadas",{no:"Ocultas",yes:"Visibles"})+'<div class="pair">'+zn("spacing","Paso \xB7 mm",5,1,50)+zn("stroke","Trazo \xB7 mm",.12,.02,1)+zn("letterSize","Texto \xB7 mm",2,.5,8)+zn("reserve","Franja libre \xB7 mm",0,0,100)+zn("tx","X \xB7 mm",2,0,600)+zn("ty","Y \xB7 mm",4,0,600)+'</div><label>Tinta<input id="inkColor" type="color" value="#885627"></label><button id="applyArt">Aplicar en 3D</button> <button id="clearArt">Quitar</button> <button id="svgArt">SVG</button><input id="importArt" type="hidden"><label>Importar l\xEDneas SVG<input type="file" id="importLines" accept=".svg"></label><button id="emptyLines">Retirar l\xEDneas importadas</button><p id="artInfo">Proyecci\xF3n del centro \xF3ptico. El mapa UV solo conserva las cotas sobre desarrollos planos y cil\xEDndricos regulares. Vuelve a aplicar tras cambiar el montaje.</p></details>')}function Kh(i,e,t,n){ue("emptyLines").onclick=()=>{ue("importArt").value="",ue("applyArt").click()},ue("importLines").onchange=async s=>{try{let o=s.target.files[0];if(!o||o.size>15e5)throw Error("Selecciona un SVG de hasta 1,5 MB.");let a=new DOMParser().parseFromString(await o.text(),"image/svg+xml"),l=a.documentElement.getAttribute("viewBox")?.trim().split(/[ ,]+/).map(Number);if(!l||l.length!==4||!l.every(Number.isFinite)||l[2]<=0||l[3]<=0||a.querySelector("[transform],parsererror"))throw Error("Usa viewBox y aplana las transformaciones.");let c=[];for(let u of a.querySelectorAll("path,polyline,polygon,line")){if(u.closest("defs")||u.getAttribute("data-layer")==="CUT")continue;let h=u.localName==="line"?["x1","y1","x2","y2"].map(p=>u.getAttribute(p)).join(" "):u.getAttribute("points")||u.getAttribute("d");if(!h||/[^0-9ML., +\s-]/.test(h))throw Error("Solo l\xEDneas absolutas M/L y polil\xEDneas. Convierte curvas a segmentos.");for(let p of h.split("M").filter(Boolean)){let d=p.trim().split(/[ ,L\s]+/).map(Number);if(d.length<4||d.length%2||!d.every(Number.isFinite))throw Error("Coordenadas de l\xEDnea inv\xE1lidas.");c.push(Array.from({length:d.length/2},(g,y)=>[(d[2*y]-l[0])/l[2],(d[2*y+1]-l[1])/l[3]]))}}if(!c.length)throw Error("No hay trayectorias lineales.");ue("importArt").value=JSON.stringify(c),ue("applyArt").click()}catch(o){ue("artInfo").textContent=o.message}finally{s.target.value=""}},ue("adapt").onclick=async()=>{let s=ue("adaptInfo");try{let o=k_(i());ue("art").value="",e(!1);let{m:a,viewer:l,times:c,position:u,mode:h}=i(),p=l.receiver,d=h==="calendar"?[720]:c,g=$c(),y=ue("cover"),f=y.getContext("2d");y.hidden=!1,f.clearRect(0,0,480,180);let m=0,b=0;for(let[M,E]of g.entries()){if(l.receiver!==p)return;for(let[L,C]of d.entries()){let I=n(p,a,u(C,Nt(E)));f.fillStyle=I.open?I.hits===I.open?"#479f83":I.hits?"#d19a41":"#c55043":"#566465",f.fillRect(480*L/d.length,180*M/g.length,480/d.length-1,180/g.length-1),m+=I.open,b+=I.hits}s.textContent=o+" "+b+"/"+m+" rayos centrales captados.",await new Promise(requestAnimationFrame)}}catch(o){s.textContent=o.message}};function r(){let s=i().viewer.receiver;if(!s){ue("artInfo").textContent="Activa primero un receptor.";return}return Yc(s,i())}ue("applyArt").onclick=()=>{let s=r();s&&(ue("art").value=JSON.stringify(s),e(!1),ue("artInfo").textContent="Grabado simulado \xB7 "+s.w.toFixed(1)+" \xD7 "+s.h.toFixed(1)+" mm nominales.")},ue("clearArt").onclick=()=>{ue("art").value="",e(!1)},ue("svgArt").onclick=()=>{let s=r();s&&t("svg",ea(s),"inscripciones")}}function Qh(i,e,t,n,r){let s=t.B+n.length+2+t.foot+30,o=t.H+n.radius+55,a=t.foot+15,l=n.radius+25,c=fs,u='<g fill="none" stroke="#1b4341" stroke-width=".2">',h=(H,Z,V,ne)=>u+='<rect x="'+H+'" y="'+Z+'" width="'+V+'" height="'+ne+'"/>';h(a+t.B,l-n.radius*.58,n.length,n.radius),h(a-5,l+18,10,r),h(a-t.foot,l+t.H,2*t.foot,7),h(a-6,l-6,12,24),h(a+4,l-3,t.B-5,6),u+='<circle cx="'+a+'" cy="'+l+'" r="2"/><path stroke-dasharray="1 .6" d="M'+a+" 4V"+(l+t.H+12)+"M6 "+l+"H"+(s-6)+'"/></g>';let p=(H,Z,V)=>'<text x="'+H+'" y="'+Z+'" font-family="sans-serif" font-size="2.8" fill="#192525">'+V+"</text>";u+=p(4,5,"SunMagic   /   Alzado nominal a 0\xB0   /   mm")+p(a+t.B,l-n.radius*.58-3,"L "+c(n.length)+" \xD7 R "+n.radius)+p(a+8,l+18,"Eje \xD84 \xB7 Z")+p(a+8,l+20+r/2,"\xD810 \xD7 "+r)+p(a-t.foot,l+t.H+13,"\xD8"+c(2*t.foot)+" \xD7 7 \xB7 altura del eje "+(t.H+8));let d={"planos/alzado.svg":Qs(s,o,u)};if(!i)return d;d["receptor/completo.svg"]=ea(e);for(let H of Object.keys(e.layers))d["receptor/"+H+".svg"]=ea(e,null,H);let{o:g,width:y,height:f}=i,m=["orbit","petal","double"].includes(g.kind),b=Array.from({length:121},(H,Z)=>m?i.section(Z/120):[0,y]),M=Math.min(...b.map(([H,Z])=>H-Z/2)),E=Math.max(...b.map(([H,Z])=>H+Z/2));function L([H,Z]){let[V,ne]=m?i.section(Math.max(0,Math.min(1,Z/f))):[0,y];return[c(V-M+(H/y-.5)*ne),c(Z)]}let C=[...b.map((H,Z)=>L([0,f*Z/120])),...b.map((H,Z)=>L([y,f*Z/120])).reverse()],I=["sphere","sella","spiral"].includes(g.kind),N=I?"receptor/mapa-uv":"receptor/desarrollo-interior";C.push(C[0]);let Y=[[I?"UV":"CUT",C]];for(let[H,Z]of Object.entries(e.layers))for(let V of Z)if(Array.isArray(V)){let ne=[];for(let Q=1;Q<V.length;Q++){let[Se,we]=V[Q-1],[ke,st]=V[Q],ut=Math.min(240,Math.max(1,Math.ceil(Math.hypot(ke-Se,st-we))));for(let oe=0;oe<=ut;oe++){let le=[Se+(ke-Se)*oe/ut,we+(st-we)*oe/ut];e.exclusion>0&&Math.abs(le[0]-y/2)<e.exclusion/2?(ne.length>1&&Y.push([H,ne]),ne=[]):ne.push(L(le))}}ne.length>1&&Y.push([H,ne])}let x=Y.map(([H,Z])=>'<polyline data-layer="'+H+'" stroke="'+(H==="CUT"?"#d02824":"#175791")+'" points="'+Z.map(V=>V.join(",")).join(" ")+'"/>'),w=H=>Qs(c(E-M),c(f),'<g fill="none" stroke-width="'+e.stroke+'">'+H+"</g>");d[N+".svg"]=w(x.join("")),d[N+"-contorno.svg"]=w(x[0]);let z=["0","SECTION","2","ENTITIES"];for(let[H,Z]of Y)for(let V=1;V<Z.length;V++){let[ne,Q]=Z[V-1],[Se,we]=Z[V];(ne!==Se||Q!==we)&&z.push(0,"LINE",8,H,10,c(ne),20,c(f-Q),30,0,11,c(Se),21,c(f-we),31,0)}d[N+".dxf"]=z.concat(0,"ENDSEC",0,"EOF","").join(`
`);let k=["v;ancho nominal mm;longitud 3D mm;diferencia mm"];for(let H=0;H<=12;H++){let Z=0;for(let ne=0;ne<80;ne++)Z+=i.point(ne/80,H/12).distanceTo(i.point((ne+1)/80,H/12));let V=b[H*10][1];k.push([c(H/12),c(V),c(Z),c(Z-V)].join(";"))}return d["receptor/deformacion.csv"]=k.join(`
`),d}function Sr({vertices:i,faces:e}){let t=new ArrayBuffer(84+50*e.length),n=new DataView(t);n.setUint32(80,e.length,!0);let r=84;for(let s of e){let[o,a,l]=s.map(d=>i[d]),c=a.map((d,g)=>d-o[g]),u=l.map((d,g)=>d-o[g]),h=[c[1]*u[2]-c[2]*u[1],c[2]*u[0]-c[0]*u[2],c[0]*u[1]-c[1]*u[0]],p=Math.hypot(...h);if(!p)throw Error("Tri\xE1ngulo degenerado");for(let d of[...h.map(g=>g/p),...o,...a,...l])n.setFloat32(r,d,!0),r+=4;r+=2}return t}function ps({vertices:i,faces:e}){let t=[];function n(E){let L="#"+(t.length+1);return t.push(L+"="+E+";"),L}let r=i.map(E=>n("CARTESIAN_POINT('',("+E.map(L=>L.toFixed(8)).join(",")+"))")),s=e.map(E=>{let L=n("POLY_LOOP('',("+E.map(V=>r[V]).join(",")+"))"),C=n("FACE_OUTER_BOUND('',"+L+",.T.)"),[I,N,Y]=E.map(V=>i[V]),x=N.map((V,ne)=>V-I[ne]),w=Y.map((V,ne)=>V-I[ne]),z=[x[1]*w[2]-x[2]*w[1],x[2]*w[0]-x[0]*w[2],x[0]*w[1]-x[1]*w[0]],k=V=>n("DIRECTION('',("+V.map(ne=>(ne/Math.hypot(...V)).toFixed(10)).join(",")+"))"),H=n("AXIS2_PLACEMENT_3D('',"+r[E[0]]+","+k(z)+","+k(x)+")"),Z=n("PLANE('',"+H+")");return n("FACE_SURFACE('',("+C+"),"+Z+",.T.)")}),o=n("CLOSED_SHELL('',("+s.join(",")+"))"),a=n("FACETED_BREP('SunMagic',"+o+")"),l=n("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),c=n("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),u=n("(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())"),h=n("(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNIT_ASSIGNED_CONTEXT(("+[l,c,u].join(",")+"))REPRESENTATION_CONTEXT('','3D'))"),p=n("FACETED_BREP_SHAPE_REPRESENTATION('',("+a+"),"+h+")"),d=n("APPLICATION_CONTEXT('automotive design')");n("APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,"+d+")");let g=n("PRODUCT_CONTEXT('',"+d+",'mechanical')"),y=n("PRODUCT('Mask','Mask','',("+g+"))"),f=n("PRODUCT_DEFINITION_FORMATION('','',"+y+")"),m=n("PRODUCT_DEFINITION_CONTEXT('part definition',"+d+",'design')"),b=n("PRODUCT_DEFINITION('','',"+f+","+m+")"),M=n("PRODUCT_DEFINITION_SHAPE('','',"+b+")");return n("SHAPE_DEFINITION_REPRESENTATION("+M+","+p+")"),`ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('Mask'),'2;1');
FILE_NAME('mask.step','`+new Date().toISOString()+`',('SunMagic'),('SunMagic'),'SunMagic','SunMagic','');
FILE_SCHEMA(('AUTOMOTIVE_DESIGN'));
ENDSEC;
DATA;
`+t.join(`
`)+`
ENDSEC;
END-ISO-10303-21;`}function ed(i){let e=new TextEncoder,t=[],n=[],r=(...a)=>{let l=new Uint8Array(a.reduce((h,p)=>h+(Array.isArray(p)?4:2),0)),c=new DataView(l.buffer),u=0;for(let h of a)Array.isArray(h)?(c.setUint32(u,h[0],!0),u+=4):(c.setUint16(u,h,!0),u+=2);return l},s=0,o=0;for(let[a,l]of Object.entries(i)){let c=e.encode(a),u=typeof l=="string"?e.encode(l):new Uint8Array(l),h=-1;for(let y of u){h^=y;for(let f=0;f<8;f++)h=h>>>1^(h&1?3988292384:0)}let p=[20,2048,0,0,33,[~h],[u.length],[u.length],c.length,0],d=r([67324752],...p),g=r([33639248],20,...p,0,0,0,[0],[s]);t.push(d,c,u),n.push(g,c),s+=d.length+c.length+u.length,o+=g.length+c.length}return new Blob([...t,...n,r([101010256],0,0,n.length/2,n.length/2,[o],[s],0)],{type:"application/zip"})}var yn=i=>+i.toFixed(3),ta=Math.PI/180;function po(i){return Array.from({length:i.length/3},(e,t)=>[i[t*3],i[t*3+1],i[t*3+2]])}function V_(i,e,t,n,r){let s=i.Manifold,o=[],a=C=>(o.push(C),C),l=(C,I,N,Y)=>a(C.translate([I,N,Y])),c=(C,I,N,Y,x,w)=>l(a(s.cube([Y,x,w],!0)),C,I,N),u=(C,I,N=0,Y=0,x=0,w=2,z=72)=>{let k=a(s.cylinder(I,C,C,z,!0));return w!==2&&(k=a(k.rotate(w===0?[0,90,0]:[-90,0,0]))),l(k,N,Y,x)},h=(...C)=>a(s.difference(C)),p=(...C)=>a(s.union(C)),d=e.radius,g=e.length,y=16+d*.7,f=n+18,m=Math.max(24,d*1.65),b=Math.min(2,d*.15),M=[],E=[];function L(C,I,N,Y,x,w=!1){if(N.status()!=="NoError"||N.volume()<=0)throw Error("S\xF3lido inv\xE1lido \xB7 "+C);let z=w?a(N.rotate([0,0,r])):N,k=z.getMesh(),H={vertices:po(k.vertProperties),faces:po(k.triVerts)};return M.push({name:C,material:I,mesh:H,note:Y,dir:x,volume:yn(z.volume())}),N}try{let I=function(V,ne){let Q=V+ne*(b-2)/2,Se=h(u(d+t+1,b+2,Q,C,0,0),c(Q,C-d-2,0,b+4,2*d+2,2*d+8)),we=u(d+t,b+1,V+ne*(b+1)/2,C,0,0);return h(Se,we,c(V+ne*(b+1)/2,C-d,0,b+1,2*d,2*d+6))},C=-d*.42,N=h(p(u(5.8,11.8),c((y-1)/2,0,0,y-1,6,9),I(y,1)),u(3.025,14)),Y=I(y+g,-1);L("01-terminal-eje","Lat\xF3n",N,"Cajera R"+yn(d+t)+" \xB7 fondo 2 \xB7 alojamiento \xD86,05",[-1,0,0],!0),L("02-corona","Lat\xF3n",Y,"Cajera R"+yn(d+t)+" \xB7 fondo 2 \xB7 labio "+yn(b),[2,0,0],!0);let x=h(p(...[-1,1].map(V=>p(c(0,-7,V*7.8,12,14,3.6),u(6,3.6,0,0,V*7.8))),c(0,-15.9,0,12,4.2,19.2)),u(2.15,24),u(2.2,8,0,-16,0,1),u(3.95,3,0,-13.8,0,1));L("03-horquilla","Aluminio",x,"Ancho interior 12 \xB7 orejas 3,6 \xB7 \xD84,3 pasante \xB7 asiento superior \xD87,9",[0,-1,0]);let w=h(u(3,11.7),u(2.05,14));L("04-casquillo","Bronce",w,"\xD86 \xD7 11,7 \xB7 interior \xD84,10 \xB7 retenci\xF3n con adhesivo",[0,0,1]);let z=h(u(5,n,0,-18-n/2,0,1),u(1.65,14,0,-24,0,1),u(1.65,14,0,-f+6,0,1));L("05-columna","Aluminio",z,"\xD810 \xD7 "+n+" \xB7 taladros piloto \xD83,3 \xB7 roscar M4 \xD7 0,7 en ambos extremos, \xFAtil 10",[0,-2,0]);let k=h(u(m,7,0,-f-3.5,0,1),u(2.2,10,0,-f-3,0,1),u(4,5,0,-f-5.3,0,1));L("06-base","Lat\xF3n",k,"\xD8"+yn(2*m)+" \xD7 7 \xB7 cajeado inferior \xD88 profundidad 4,2",[0,-3,0]),L("07-apoyo","Elast\xF3mero",h(u(m-1,1,0,-f-7.5,0,1),u(5,3,0,-f-7.5,0,1)),"Adhesivo \xB7 espesor 1 mm",[0,-4,0]);let H=h(u(13,.8,0,0,-10),u(2.25,2,0,0,-10));L("08-limbo","Lat\xF3n",H,"\xD826 \xD7 0,8 \xB7 \xD84,5 \xB7 fijar a cara exterior izquierda",[0,0,-2]),L("09-eje","Acero",p(u(2,25,0,0,2.1),u(3.5,4,0,0,-12.4)),"Referencia comercial M4 \xD7 25 \xB7 rosca y hex\xE1gono omitidos",[0,0,-3]),L("10-tuerca","Acero",h(u(4.04,3.2,0,0,11.2,2,6),u(2,5,0,0,11.2)),"Referencia M4 \xB7 entre caras 7 \xB7 rosca omitida",[0,0,3]);let Z=(V,ne,Q)=>p(u(3.5,Q,0,V+ne*Q/2,0,1),u(1.63,12.1,0,V-ne*5.95,0,1));L("11-fijacion-superior","Acero",Z(-15.3,1,2.8),"M4 \xD7 12 cabeza baja \xB7 \xD87 m\xE1x. \xB7 penetraci\xF3n nominal 9,3",[0,1,0]),L("12-fijacion-inferior","Acero",Z(-f-2.8,-1,4),"M4 \xD7 12 \xB7 \xD87 m\xE1x. \xB7 penetraci\xF3n nominal 9,2",[0,-5,0]);for(let V of[-30,-20,-10,0,10,20,30,r]){let ne=a(N.rotate([0,0,V])),Q=a(s.intersection([ne,x])).volume();E.push([V,yn(Q)])}return{parts:M,tests:E,B:y,H:f,y:C,angle:r,foot:m,gap:t}}finally{o.reverse().forEach(C=>C.delete())}}function td(i,e,t,n){let r=(l,c)=>[yn(13+c*Math.sin(l*ta)),yn(13-c*Math.cos(l*ta))],s='<circle cx="13" cy="13" r="12.95"/><circle cx="13" cy="13" r="2.25"/>',o="";function a(l,c,u){let[h,p]=r(l,12-c),[d,g]=r(l,12);if(s+='<path d="M'+h+" "+p+"L"+d+" "+g+'"/>',u!=null){let[y,f]=r(l,9.3);o+='<text x="'+y+'" y="'+f+'" text-anchor="middle" dominant-baseline="middle">'+u+"</text>"}}if(i==="calendar")for(let l=1;l<=12;l++){let c=Nt(at("date").slice(0,4)+"-"+String(l).padStart(2,"0")+"-21"),u=t==="digital"?Ui(c,Math.min(330,n)):c,h=r(u,12),p=l<7?1.8:24.2,d=5+(l-1)%6*3;s+='<path d="M'+h.join(" ")+"L"+p+" "+d+'"/>',o+='<text x="'+(p-1)+'" y="'+d+'">'+l+"</text>"}else if(i==="vernier")for(let l=0;l<=10;l++)a(l*.9,l%5?1:2,l%5?null:l);else for(let l=-90;l<=90;l+=e)a(l,l%10===0?2:l%5===0?1.4:.75,l%10?null:l);return Qs(26,26,'<g fill="none" stroke="#181818" stroke-width=".055">'+s+'</g><g font-family="sans-serif" font-size=".83">'+o+"</g>")}function nd(){ue("panel").insertAdjacentHTML("afterend",'<details id="machine"><summary>Mec\xE1nica y fabricaci\xF3n</summary><label>Colecci\xF3n<select id="collection"><option>Helios</option><option>Selene</option><option>Kepler</option><option>Gaia</option><option>Eclipse</option></select></label><div class="pair"><label>Juego radial \xB7 mm<input id="clearance" type="number" step=".01" min=".02" max=".5" value=".12" required></label><label>Columna \xB7 mm<input type="number" id="post" min="30" max="200" value="52" required></label></div><label>Graduaci\xF3n \xB7 \xB0<select id="tick"><option>1</option><option>5</option><option>10</option></select></label><button id="inspect">Calcular despiece</button><canvas id="draft" width="720" height="600"></canvas><label>Separaci\xF3n<input type="range" min="0" max="100" value="0" id="spread"></label><label>Giro de vista<input type="range" min="-180" max="180" value="25" id="azimuth"></label><p id="measures">Conjunto local de prototipo. El soporte del visor solar es ilustrativo. Este despiece se calcula con las mallas exportables.</p><div id="parts"></div><button id="package">Expediente ZIP</button><button id="scale">Escala SVG</button></details>'),ue("files").querySelector("form").insertAdjacentHTML("afterend",'<button id="exportKit">Expediente por piezas \xB7 ZIP</button>')}function id(i,e){let t,n;function r(){let{m:a,mesh:l,lib:c,valid:u,viewer:h}=i();if(!u)throw Error("Corrige el dise\xF1o \xF3ptico antes de fabricar.");let p=V_(c,a,xt("clearance"),xt("post"),xt("trim")),d=Math.cos(p.angle*ta),g=Math.sin(p.angle*ta),y={vertices:po(l.points).map(([Y,x,w])=>(Y+=p.B+a.length/2,x+=p.y,[Y*d-x*g,Y*g+x*d,w])),faces:po(l.indices)};p.parts.unshift({name:"00-matriz",mesh:y,volume:l.volume,material:"Resina opaca",note:"Impresi\xF3n \xB7 retirar residuos de los canales",dir:[1,0,0]}),n=[...p.parts],h.receiver&&n.push({name:"13-receptor",mesh:h.receiver.mesh,material:at("surface"),note:"Marco \xF3ptico independiente \xB7 fijaciones a dise\xF1ar",dir:[0,0,0]}),t=p;let f=p.tests.some(Y=>Y[1]>1e-4),m=a.axial-a.slot,b=y.vertices.reduce((Y,x)=>Math.min(Y,x[1]),1/0)+p.H+8;ue("measures").textContent="Barrido terminal / horquilla \xB7 "+(f?"INTERFERENCIA":"sin solape en "+p.tests.length+" \xE1ngulos")+" \xB7 juego axial 0,20 mm \xB7 pared axial "+yn(m)+" mm"+(m<.35?" \xB7 verificar resoluci\xF3n":"")+" \xB7 altura m\xEDnima de matriz "+yn(b)+" mm"+(b<0?" \xB7 COLISI\xD3N CON MESA":"")+" \xB7 casquillo \xD86 / alojamiento \xD86,05. Verificar rigidez, equilibrio, apriete y soporte del receptor en prototipo.";let M={Lat\u00F3n:8.5,Bronce:8.8,Aluminio:2.7,Acero:7.85,Elast\u00F3mero:1.1,"Resina opaca":1.2},E=0,L=0,C=0;p.mass=["Pieza;Densidad supuesta g/cm3;Masa g;X mm;Z mm"];for(let Y of p.parts){let{vertices:x,faces:w}=Y.mesh,z=0,k=0,H=0;for(let[Se,we,ke]of w){let[st,ut,oe]=x[Se],[le,ge,he]=x[we],[Re,Me,Le]=x[ke],Ce=st*(ge*Le-he*Me)-ut*(le*Le-he*Re)+oe*(le*Me-ge*Re);z+=Ce,k+=Ce*(st+le+Re),H+=Ce*(oe+he+Le)}if(Math.abs(z)<1e-8)throw Error("Volumen nulo \xB7 "+Y.name);let Z=M[Y.material],V=Z*Math.abs(z)/6e3,ne=k/(4*z),Q=H/(4*z);p.mass.push([Y.name,Z,yn(V),yn(ne),yn(Q)].join(";")),E+=V,L+=V*ne,C+=V*Q}let I=p.foot-1-Math.hypot(L,C)/E;p.balance="Masa estimada "+yn(E)+" g \xB7 margen est\xE1tico "+yn(I)+" mm respecto al apoyo. "+(I<=0?"RIESGO DE VUELCO. ":"")+"Sin receptor, empujes ni viento.",ue("measures").textContent+=" "+p.balance;let N=ue("parts");N.replaceChildren();for(let Y of n){let x=document.createElement("button");x.textContent=Y.name+" \xB7 STL",x.onclick=()=>e("stl",Sr(Y.mesh),Y.name);let w=document.createElement("p");w.textContent=Y.note,N.append(x,w)}return s(),p}function s(){if(!t)return;let a=ue("draft").getContext("2d"),l=xt("azimuth")*ta,c=xt("spread")*.2,u=[],h=["#416965","#cd9846","#e1bb77","#7a918e","#a37549","#617171","#b88947","#344241","#dfa753","#b4c2c3","#829798","#b4c2c3","#829798"],p=1/0,d=1/0,g=-1/0,y=-1/0;t.parts.forEach(({mesh:m,dir:b},M)=>{let E=m.vertices.map(L=>{let[C,I,N]=L.map((z,k)=>z+b[k]*c),Y=C*Math.cos(l)-N*Math.sin(l),x=N*Math.cos(l)+C*Math.sin(l),w=-I*.94+x*.34;return p=Math.min(p,Y),g=Math.max(g,Y),d=Math.min(d,w),y=Math.max(y,w),[Y,w,x*.94+I*.34]});for(let[L,C,I]of m.faces){let N=E[L],Y=E[C],x=E[I];(Y[0]-N[0])*(x[1]-N[1])>(x[0]-N[0])*(Y[1]-N[1])||u.push([N[2]+Y[2]+x[2],M,N,Y,x])}}),a.fillStyle="#132526",a.fillRect(0,0,720,600),a.save();let f=Math.min(660/(g-p),520/(y-d));a.translate(360,295),a.scale(f,f),a.translate(-(p+g)/2,-(d+y)/2),a.lineWidth=.25/f;for(let[,m,b,M,E]of u.sort((L,C)=>L[0]-C[0])){a.beginPath(),a.moveTo(b[0],b[1]),a.lineTo(M[0],M[1]),a.lineTo(E[0],E[1]),a.closePath();let L=[M[0]-b[0],M[1]-b[1],M[2]-b[2]],C=[E[0]-b[0],E[1]-b[1],E[2]-b[2]],I=L[1]*C[2]-L[2]*C[1],N=L[2]*C[0]-L[0]*C[2],Y=L[0]*C[1]-L[1]*C[0],x=.76+.4*(I+N-Y)/(Math.hypot(I,N,Y)||1),w=h[m].slice(1).match(/../g).map(z=>Math.min(255,Math.round(parseInt(z,16)*x)));a.fillStyle=a.strokeStyle="rgb("+w+")",a.fill(),a.stroke()}a.restore(),a.fillStyle="#e1bb77",a.font="20px Georgia",a.fillText("SunMagic    /    01    Conjunto local",22,576)}function o(a){try{a()}catch(l){ue("measures").textContent=l.message,console.error(l)}}ue("inspect").onclick=()=>o(r);for(let a of["spread","azimuth"])ue(a).oninput=()=>o(()=>t?s():r()),ue(a).onchange=l=>l.stopPropagation();return ue("collection").onchange=()=>{let[a,l,c,u]=[["#354442","Lat\xF3n","Satinado","#603813"],["#a6b0ae","Cer\xE1mica","Mate","#b58736"],["#a6b0ae","Aluminio","Satinado","#182528"],["#722f24","Madera","Mate","#542d18"],["#354442","Aluminio","Mate","#1b2527"]][ue("collection").selectedIndex];ue("finish").value=a,ue("surface").value=l,ue("sheen").value=c,ue("inkColor").value=u},ue("scale").onclick=()=>e("svg",td("angular",xt("tick")),"limbo"),ue("exportKit").onclick=()=>{ue("files").close(),ue("machine").open=!0,ue("machine").scrollIntoView(),ue("package").click()},ue("package").onclick=()=>o(()=>{let a=r(),l=i(),c=l.viewer.receiver,u={},h=["Pieza;Cantidad;Material propuesto;Control"],p=[];for(let[d,g]of n.entries()){let y=(d===0?"aditiva/":d===7?"corte/":d>=9&&d<=12?"comerciales/":d===13?"receptor/":"cnc/")+g.name;u[y+".stl"]=Sr(g.mesh),g.mesh.faces.length<=35e3&&(u[y+".step"]=ps(g.mesh)),h.push([g.name,1,g.material,g.note].join(";")),p.push('color("'+(d===0?"DimGray":d%2?"Goldenrod":"Silver")+'") import("'+y+'.stl");')}u["masas.csv"]=a.mass.join(`
`),u["equilibrio.txt"]=a.balance,u["bom.csv"]=h.join(`
`),u["montaje.scad"]=p.slice(0,13).join(`
`),u["inspeccion.csv"]=`Inclinaci\xF3n grados;Solape terminal horquilla mm3
`+a.tests.map(d=>d.join(";")).join(`
`),u["montaje.txt"]=["Prototipo \xB7 mm. STEP facetado hasta 35 000 caras. Roscas indicadas en BOM, sin h\xE9lice. Los v\xE1stagos de las fijaciones se representan por el n\xFAcleo, no son planos de torniller\xEDa.","1. Comprobar el di\xE1metro impreso y ensayar el juego radial de "+a.gap+" mm antes del acabado. Los terminales se fijan con adhesivo reversible en los labios. Evitar el campo de canales.","2. Escariar el alojamiento del casquillo a 6,05 y comprobar el paso del eje. Centrar con adhesivo sin invadir el interior. El eje M4 representado es una envolvente. Elegir un tramo liso sobre el cojinete.","3. Roscar columna M4 en ambos extremos. Unir la base desde abajo y la horquilla desde arriba antes de insertar el terminal. Pegar el apoyo al final.","4. Adherir limbo, centrar el terminal, insertar el eje y ajustar la tuerca. Comprobar fricci\xF3n y movimiento antes de soltar la carga. Verificar la necesidad de calces y retenci\xF3n.","5. Receptor en referencia \xF3ptica propia. Preparar soporte independiente. Comprobar la cadena de cotas, la accesibilidad de llaves y el centro de gravedad.","6. \xDAnicamente se comprueba por intersecci\xF3n el par terminal/horquilla. El eje de banco es local. La orientaci\xF3n polar y el cambio AM/PM requieren un montaje externo. Las escalas son plantillas de referencia. El nonio requiere un \xEDndice m\xF3vil adicional.","7. Los desarrollos interiores son geom\xE9tricos, sin compensaci\xF3n de plegado o fibra neutra. DXF en mm sin texto. Los mapas UV no son contornos de corte. El CSV compara las secciones transversales.","8. No hay certificaci\xF3n de tolerancias ISO, resistencia ni validaci\xF3n f\xEDsica."].join(`
`);for(let d of["angular","calendar","vernier"])u["escalas/"+d+".svg"]=td(d,xt("tick"),l.mode,(xt("count")-1)*l.step/2);Object.assign(u,Qh(c,c?Yc(c,l):null,a,l.m,xt("post"))),e("zip",ed(u),"fabricacion")}),()=>{t=null,ue("parts").replaceChildren(),ue("draft").getContext("2d").clearRect(0,0,720,600),ue("measures").textContent="Actualiza el despiece para comprobar las piezas. El soporte solar es ilustrativo."}}var Zc=Math.PI/180,En=(...i)=>new G(...i),rd={Eclipse:["coax",32,135,0,0,0,0,"Cer\xE1mica"],\u00C1gora:["cylinder",44,155,0,0,-12,0,"Cer\xE1mica"],Nautilus:["spiral",32,175,0,0,0,0,"Lat\xF3n"]};function sd(i){return{profile:JSON.parse(i("envelope")||"null"),art:i("art"),kind:i("receiver"),r:+i("radius"),arc:+i("aperture"),thick:+i("wall"),tilt:+i("tilt"),x:+i("rx"),y:+i("ry"),z:+i("rz"),material:i("surface"),finish:i("sheen"),engrave:i("marking")}}function mo(i,e,t){let{kind:n,r,arc:s,thick:o}=i;if(n==="off")return null;let a=n==="flat",l=n==="sphere",c=n==="spiral",u=["orbit","sella","petal","double"].includes(n),h=u?i.profile:null,p=s*Zc,d=h?.width||e.length+6,g=Math.min(2.6,d/r),[y,f,m]=n==="cylinder"||a?[En(0,1,0),En(-1,0,0),En(0,0,1)]:[En(...t.forward([1,0,0])),En(...t.forward([0,1,0])),En(...t.forward([0,0,1]))];f.applyAxisAngle(y,i.tilt*Zc),m.applyAxisAngle(y,i.tilt*Zc);let b=En(i.x,i.y,i.z),M=s===360&&!a&&!c,E=l?32:n==="sella"?12:1,L=a?1:Math.max(8,Math.ceil(s/3)),C=l?r*g:d,I=a?d:r*p*(c?1.2:1);function N(le){let ge=h?.rows.length-1,he=Math.floor(le*ge),Re=le*ge-he,[Me,Le]=h?h.rows[he].map((nt,O)=>nt*(1-Re)+h.rows[Math.min(he+1,ge)][O]*Re):[0,d],Ce=n==="double"?1+.15*Math.sin(2*Math.PI*le)**2:n==="petal"?1+.12*Math.sin(Math.PI*le):1;return[Me,Le*Ce]}function Y(le,ge,he=0){let Re=(ge-.5)*p,Me=(le-.5)*g,Le=r*(c?1+.4*ge:n==="sella"?1+.12*((2*le-1)**2-Math.sin(Math.PI*ge)**2):1)+he,Ce=Le*(l?Math.cos(Me):1),[nt,O]=N(ge);return b.clone().addScaledVector(y,l?Le*Math.sin(Me):nt+(le-.5)*O).addScaledVector(f,a?-Le:-Ce*Math.cos(Re)).addScaledVector(m,a?(ge-.5)*d:Ce*Math.sin(Re))}let x=[],w=[],z=[],k=[],H=[];for(let le=0;le<2;le++)for(let ge=0;ge<=L;ge++)for(let he=0;he<=E;he++)x.push(Y(he/E,ge/L,le*o).toArray()),z.push(he/E,1-ge/L);let Z=(E+1)*(L+1);function V(le,ge,he,Re,Me){le.push([ge,he,Re],[ge,Re,Me])}for(let le=0;le<L;le++)for(let ge=0;ge<E;ge++){let he=le*(E+1)+ge,Re=he+1,Me=Re+E+1,Le=Me-1;V(k,he,Le,Me,Re),V(H,he+Z,Re+Z,Me+Z,Le+Z),ge===0&&V(H,he,he+Z,Le+Z,Le),ge===E-1&&V(H,Re,Me,Me+Z,Re+Z),!M&&le===0&&V(H,he,Re,Re+Z,he+Z),!M&&le===L-1&&V(H,Le,Le+Z,Me+Z,Me)}let ne=new Map,Q=[],Se=x.map((le,ge)=>{let he=M&&ge%Z>=Z-(E+1)?ge-L*(E+1):ge;return ne.has(he)||(ne.set(he,Q.length),Q.push(x[he])),ne.get(he)});for(let le of[...k,...H])w.push(le.map(ge=>Se[ge]));let we=new pn;we.setAttribute("position",new Wt(x.flat(),3)),we.setAttribute("uv",new Wt(z,2)),we.setIndex([...k,...H].flat()),we.addGroup(0,k.length*3,0),we.addGroup(k.length*3,H.length*3,1),we.computeVertexNormals();let ke=new Hn({side:vn}),st=new Dt(we,[ke,ke]),ut=Math.min(...x.map(le=>le[1]));function oe(le,ge){return new co(le,ge,.001).intersectObject(st,!1)[0]}return{point:Y,section:N,width:C,height:I,minY:ut,g:we,trace:oe,inner:k,vertices:x,mesh:{vertices:Q,faces:w},o:i,dispose(){we.dispose(),ke.dispose()}}}function H_(i,e,t,n,r){let s=En(...e).normalize(),o=En(0,1,0).cross(s);o.lengthSq()<1e-8&&o.set(1,0,0),o.normalize().multiplyScalar(r/n);let a=s.clone().cross(o),l=r/2-t.dot(o),c=r/2-t.dot(a),u=new Float32Array(r*r).fill(-1/0);for(let{points:h,indices:p}of i){let d=new Float32Array(h.length),g=En();for(let y=0;y<h.length;y+=3)g.fromArray(h,y),d[y]=g.dot(o)+l,d[y+1]=g.dot(a)+c,d[y+2]=g.dot(s);for(let y=0;y<p.length;y+=3){let f=3*p[y],m=3*p[y+1],b=3*p[y+2];d[f+1]>d[m+1]&&([f,m]=[m,f]),d[m+1]>d[b+1]&&([m,b]=[b,m]),d[f+1]>d[m+1]&&([f,m]=[m,f]);let M=d[f+1],E=d[m+1],L=d[b+1];for(let C=Math.max(0,Math.ceil(M-.5));C<Math.min(r,L-.5);C++){let I=C+.5,N=I<E?f:m,Y=I<E?m:b,x=(I-M)/(L-M),w=(I-d[N+1])/(d[Y+1]-d[N+1]),z=d[f]+(d[b]-d[f])*x,k=d[N]+(d[Y]-d[N])*w,H=d[f+2]+(d[b+2]-d[f+2])*x,Z=d[N+2]+(d[Y+2]-d[N+2])*w;z>k&&([z,k]=[k,z],[H,Z]=[Z,H]);let V=(Z-H)/(k-z);for(let ne=Math.max(0,Math.ceil(z-.5));ne<Math.min(r,k-.5);ne++){let Q=C*r+ne;u[Q]=Math.max(u[Q],H+(ne+.5-z)*V)}}}}return(h,p)=>{let d=Math.floor(h.dot(o)+l),g=Math.floor(h.dot(a)+c);return d>=0&&d<r&&g>=0&&g<r&&u[g*r+d]>h.dot(s)+p}}function ad(i,e,t,n,r,s){let o=r.width,a=r.height,l=r.getContext("2d"),c=l.createImageData(o,a),u=c.data,h=2.1*Math.max(...i.vertices.map(m=>En(...m).length())),p=1024,d=Rs(t.world,s?1:7),g=new Uint8Array(o*a),y=En();if(!i.coords){let m=i.coords=new Float32Array(o*a*3);for(let b=0;b<a;b++)for(let M=0;M<o;M++)i.point((M+.5)/o,(b+.5)/a).toArray(m,3*(b*o+M))}if(t.alt>0)for(let m of d){if(m[1]<=0)continue;let b=H_(e,m,n,h,p);for(let M=0;M<g.length;M++)b(y.fromArray(i.coords,3*M).add(n),h/p*1.6)||g[M]++}let f={Cer\u00E1mica:[247,229,193],Lat\u00F3n:[226,167,73],Madera:[198,134,91],Aluminio:[207,225,230]}[i.o.material];for(let m=0;m<g.length;m++){let b=.17+.83*g[m]/d.length;for(let M=0;M<3;M++)u[4*m+M]=f[M]*b;u[4*m+3]=255}if(l.putImageData(c,0,0),i.o.art&&ea(JSON.parse(i.o.art),l),i.o.engrave!=="Ninguno"){l.fillStyle="#765235";for(let m=0;m<=20;m++)l.fillRect(0,m*(a-2)/20,m%5?7:15,2);i.o.engrave==="Escala y nombre"&&(l.font="bold 14px Georgia",l.fillText("SunMagic",20,18))}}function ms(i,e,t,n=!1){let r=0,s=0,o=0,a=0,l=En(...t.world).normalize(),c=l.clone().negate();if(t.alt>0)for(let u of e.cells){if(!ar(e,u,t.local).open)continue;r++;let h=En(...t.forward([u.x,0,u.z])),p=i.trace(h,c);if(!(!p||p.face.materialIndex!==0)){if(i.trace(h,l)){o++;continue}s++,a+=1-Math.abs(p.face.normal.dot(l))}}return{open:r,hits:s,blocked:o,stretch:s?a/s:1}}(()=>{let i={digital:"Digital",video:"Video",poem:"Poem",picture:"Picture",calendar:"Calendar",ring:"Ring"},e={magic:'<circle cx="12" cy="12" r="10" stroke-dasharray="1 2.14" stroke-width="3"/><circle cx="12" cy="12" r="7"/><path d="M5 15 18 7 11 19Z" fill="currentColor"/>',digital:'<g transform="rotate(22 12 12)"><path d="M6 5q6-6 12 0v13q-6 6-12 0Z M6 5q6 5 12 0 M9 10v7m3-7v8m3-8v7" stroke-dasharray="65 0"/><path d="M8 12h8m-8 3h8" stroke="#151e21"/></g>',video:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 8h18M3 16h18M7 5v3m5-3v3m5-3v3M7 16v3m5-3v3m5-3v3M10 10l4 2-4 2z"/>',poem:'<path d="M3 21 16 8M6 18Q5 5 21 3q0 6-3 9l-5 1 3 1q-3 4-10 4ZM12 21h9"/>',picture:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 17 6-6 5 5 3-3 5 5"/><circle cx="16" cy="9" r="2"/>',calendar:'<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="11" ry="7" transform="rotate(-36 12 12)"/><circle cx="18" cy="4" r="2" fill="currentColor"/>',ring:'<g transform="rotate(28 12 12)"><ellipse cx="12" cy="13" rx="7" ry="9"/><ellipse cx="13" cy="13" rx="5" ry="8"/><path d="M10 4V2h4v2M2 7l15 10"/><circle cx="17" cy="17" r="1" fill="currentColor"/></g>',lab:'<path d="M3 19 12 3l9 16ZM1 11h10l10 4m-10-4 11-2m-11 2 11 1"/>'},t=r=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+e[r]+"</svg>";function n(r,s=!1,o=!1){let a=m=>document.querySelector(m),l=s?"lab":r,c=document.createElement("style");c.textContent=`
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
`,document.head.append(c);let u=document.createElement("button"),h=matchMedia("(prefers-color-scheme: light)");u.id="tone",a("#help").before(u);let p="auto";try{p=localStorage.getItem("solar.theme")||p}catch{}function d(){document.documentElement.dataset.theme=p==="auto"?h.matches?"light":"dark":p;let m=M=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;pointer-events:none" aria-hidden="true">'+M+"</svg>";u.innerHTML=m({auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',dark:'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>'}[p]);let b=a("button#reset[aria-label*=Restablecer]");b&&(b.innerHTML=m('<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>')),u.title="Tema \xB7 "+{auto:"Autom\xE1tico",light:"Claro",dark:"Oscuro"}[p]+" \xB7 Cambiar",u.setAttribute("aria-label",u.title)}u.onclick=()=>{p={auto:"light",light:"dark",dark:"auto"}[p];try{localStorage.setItem("solar.theme",p)}catch{}d()},h.addListener(d),d(),document.addEventListener("DOMContentLoaded",d),addEventListener("storage",m=>{m.key==="solar.theme"&&(p=m.newValue||"auto",d())}),a("header").id="bar",a("#brand").href="/sunmagic/",a("#brand").innerHTML=t("magic")+"<span>SunMagic</span>",a("#help").textContent=o?"Taller":"Manual";let g=a("nav");g.id="tools",g.setAttribute("aria-label","Instrumentos");for(let[m,b]of Object.entries(i)){let M=m==="ring",E=document.createElement(M?"a":"button");M?E.href="/sunring-design/?v=precision4":E.onclick=()=>location.href="/sunmagic/#"+m,E.setAttribute("aria-label","Sun"+b),E.innerHTML=t(m)+'<span><i style="font-style:normal">Sun</i>'+b+"</span>",r===m&&(E.setAttribute("aria-current","page"),E.setAttribute("aria-pressed","true")),g.append(E)}r!=="ring"&&(window.onhashchange=()=>location.reload());let y=a("h1");y.className="instrument",y.innerHTML=t(l)+(o?"Manual \xB7 ":"")+"Sun"+i[r],s?y.insertAdjacentHTML("beforeend",'<small>Experimental</small><a href="/sunmagic/#'+r+'">Volver</a>'):a("#old")&&(a("#old").textContent="Experimental",y.append(a("#old")));let f=a("link[rel=icon]")||document.createElement("link");f.rel="icon",f.href="data:image/svg+xml,"+encodeURIComponent(t(l).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" color="#e5ac55" ')),document.head.append(f)}globalThis.SunIdentity={mount:n,icon:t}})();var qt=i=>document.getElementById(i),Jc=()=>sd(i=>qt(i).value);function od({receptor:i,height:e,check:t},n){qt("scene").hidden=n,qt("unfold").hidden=!n,qt("surfaceInfo").hidden=!i,qt("controls").hidden=qt("flat").hidden=qt("wallFormats").hidden=!i,qt("follow").hidden=!!i,qt("aperture").closest("label").hidden=i?.o.kind==="flat",qt("wallInfo").textContent="Eje central a "+e.toFixed(1)+" mm de la mesa."+(i?" La elevaci\xF3n extra se suma a la holgura autom\xE1tica.":" Elige un estilo o activa una pared."),i&&(qt("unfold").style.width=Math.min(100,100*i.width/i.height)+"%",qt("surfaceInfo").textContent=[n?"Mapa de superficie \xB7 "+i.width.toFixed(1)+" \xD7 "+i.height.toFixed(1)+" mm nominales":"",t?t.hits+" de "+t.open+" rayos centrales interceptados \xB7 "+t.blocked+" bloqueados por la pared":"Vista r\xE1pida",i.o.finish==="Transl\xFAcido"?"Translucidez visual. C\xE1lculo opaco.":"",i.warning||""].filter(Boolean).join(" \xB7 "))}function ld({refresh:i,save:e,viewer:t,get:n,stop:r}){qt("styles").onclick=s=>{let o=rd[s.target.textContent];o&&(["receiver","radius","aperture","tilt","rx","ry","rz","surface"].forEach((a,l)=>qt(a).value=o[l]),i())},qt("wallFormats").onclick=s=>{if(s.target.tagName!=="BUTTON")return;let o=t.receiver;if(!o)return;let a=s.target.textContent.toLowerCase(),l=o.width,c=o.height,u=o.o.engrave==="Ninguno"?"":Array.from({length:21},(p,d)=>'<path d="M0 '+d*c/20+"h"+(d%5?7:15)*l/512+'"/>').join(""),h='<svg xmlns="http://www.w3.org/2000/svg" width="'+l+'mm" height="'+c+'mm" viewBox="0 0 '+l+" "+c+'"><g fill="none" stroke="black" stroke-width=".08"><rect id="contorno" width="'+l+'" height="'+c+'"/>'+u+"</g>"+(o.o.engrave==="Escala y nombre"?'<text x="'+20*l/512+'" y="'+18*c/512+'" font-size="'+14*c/512+'">SunMagic</text>':"")+"</svg>";e(a,a==="svg"?h:a==="step"?ps(o.mesh):Sr(o.mesh),"receptor")},qt("searchWall").onclick=async()=>{let{m:s,times:o,position:a,token:l}=n();if(!s)return;r();let c,u=qt("searchResult");qt("searchWall").disabled=!0;try{let h=o.filter((p,d)=>d%Math.ceil(o.length/7)===0);for(let p of["coax","cylinder","sphere","spiral","flat"])for(let d of[1.6,2.1,2.7].map(g=>Math.ceil(g*s.radius))){let g={...Jc(),kind:p,r:d,arc:p==="cylinder"?155:135,x:0,y:0,z:0,tilt:0};if(d<10||d>180)continue;let y=mo(g,s,a(o[0])),f=0,m=0,b=0;for(let M of h){let E=ms(y,s,a(M));m+=E.hits,b+=E.open,f+=(E.hits*(1-.35*E.stretch)-E.blocked)/(E.open||1)}if(f=f/h.length-8e-4*(2*d+Math.max(0,-y.minY)),y.dispose(),b&&m&&(!c||c.score<f)&&(c={o:g,score:f,hits:m,total:b}),u.textContent="Comparando "+p+" \xB7 "+d+" mm\u2026",await new Promise(M=>setTimeout(M,0)),l!==n().token){u.textContent="B\xFAsqueda cancelada al cambiar el dise\xF1o.";return}}if(!c){u.textContent="Sin luz captada. Revisa estaci\xF3n y orientaci\xF3n.";return}qt("receiver").value=c.o.kind,qt("radius").value=c.o.r,qt("aperture").value=c.o.arc;for(let p of["rx","ry","rz","tilt"])qt(p).value=0;i(),u.textContent=c.hits+"/"+c.total+" rayos sobre "+h.length+" estados muestreados. Se penalizan la oblicuidad, la obstrucci\xF3n y el tama\xF1o. Verifica el montaje."}finally{qt("searchWall").disabled=!1}}}async function G_(i={}){var e,t=i,n=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){let{createRequire:v}=await import("node:module");var o=v(document.currentScript.src)}var a=!1;t.setup=function(){if(a)return;a=!0,t.initTBB();function v(D,B,re=(xe=>xe)){if(B)for(let xe of B)D.push_back(re(xe));return D}function _(D=0){return typeof D!="object"&&(D={segments:D}),{...t._DefaultCircularQuality(),...D}}t.segmentsFor=function(D,B){return t._SegmentsFor(_(B),D)},t.forDivisions=function(D,B){return t._ForDivisions(D,B)};function T(D,B=(re=>re)){let re=[],xe=D.size();for(let Pe=0;Pe<xe;Pe++)re.push(B(D.get(Pe)));return re}function P(D,B,re){let xe={failed:!1,failure:void 0},Pe=hu(D(xe),B),Ke;try{Ke=re(Pe)}finally{du(Pe)}if(xe.failed)throw Ke.delete(),xe.failure;return Ke}function F(D){return D._IsEmpty()?D.status():"NoError"}function X(D){let B=F(D);if(B!=="NoError")throw new t.ManifoldError(B)}function K(D){for(let B of D){let re=F(B);if(re!=="NoError"){for(let xe of D)xe.delete();throw new t.ManifoldError(re)}}return D}function $(D){return K([D])[0]}function ae(D){return typeof D?.[0]=="number"||typeof D?.x=="number"}function pe(D){let B=Array.isArray(D)?D:[...D];if(B.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};ae(B[0])&&(B=[B]);let re=B.length,xe=0,Pe=B!==D;for(let $t=0;$t<re;$t++){let In=B[$t];Array.isArray(In)||(Pe||(B=B.slice(),Pe=!0),In=[...In],B[$t]=In),xe+=In.length}let Ke=new Float64Array(xe*2),Rt=new Uint32Array(re+1),pt=0,zt=0;for(let $t=0;$t<re;$t++){let In=B[$t],Ht=In.length;for(let ws=0;ws<Ht;ws++){let Es=In[ws];Array.isArray(Es)?(Ke[pt++]=Es[0],Ke[pt++]=Es[1]):(Ke[pt++]=Es.x,Ke[pt++]=Es.y)}zt+=Ht,Rt[$t+1]=zt}return{points:Ke,offsets:Rt}}function ye(D){return D[0]instanceof Array?{x:D[0][0],y:D[0][1]}:typeof D[0]=="number"?{x:D[0],y:D[1]??0}:D[0]}function Ee(D){return D[0]instanceof Array?{x:D[0][0],y:D[0][1],z:D[0][2]}:typeof D[0]=="number"?{x:D[0],y:D[1]??0,z:D[2]??0}:D[0]}function ze(D){if(D==="Square")return 0;if(D==="Round")return 1;if(D==="Miter")return 2;if(D==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function He(D,B){if(D.length!==B)throw new TypeError(`Expected matrix with ${B} elements`)}let Ye=t.CrossSection;function tt(D,B){if(D instanceof Ye)return B(D);let re=new t.CrossSection(D);try{return B(re)}finally{re.delete()}}t.CrossSection.prototype.translate=function(...D){return this._Translate(ye(D))},t.CrossSection.prototype.scale=function(D){return typeof D=="number"?this._Scale({x:D,y:D}):this._Scale(ye([D]))},t.CrossSection.prototype.transform=function(D){return He(D,9),this._Transform(D)},t.CrossSection.prototype.mirror=function(D){return this._Mirror(ye([D]))},t.CrossSection.prototype.warp=function(D){return P(B=>function(re){if(!B.failed)try{let xe=Je(re,"double"),Pe=Je(re+8,"double"),Ke=[xe,Pe];D(Ke),R(re,Ke[0],"double"),R(re+8,Ke[1],"double")}catch(xe){B.failed=!0,B.failure=xe}},"vi",B=>this._Warp(B))},t.CrossSection.prototype.warpBatch=function(D){return P(B=>function(re,xe){if(!B.failed)try{let Pe=t.HEAPF64??Z;if(!Pe)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let Ke=new Float64Array(Pe.buffer,re,xe*2).slice();D(Ke,xe);let Rt=t.HEAPF64??Z;new Float64Array(Rt.buffer,re,xe*2).set(Ke)}catch(Pe){B.failed=!0,B.failure=Pe}},"vii",B=>this._WarpBatch(B))},t.CrossSection.prototype.decompose=function(){let D=this._Decompose(),B=T(D);return D.delete(),B},t.CrossSection.prototype.bounds=function(){let D=this._Bounds();return{min:["x","y"].map(B=>D.min[B]),max:["x","y"].map(B=>D.max[B])}},t.CrossSection.prototype.windingNumber=function(D){let B=new t.Vector_vec2;for(let Pe of D)B.push_back(ye([Pe]));let re=this._WindingNumber(B);B.delete();let xe=T(re);return re.delete(),xe},t.CrossSection.prototype.offset=function(D,B="Round",re=2,xe=0){return this._Offset(D,ze(B),re,_(xe))},t.CrossSection.prototype.simplify=function(D=0){return this._Simplify(D)},t.CrossSection.prototype.extrude=function(D,B=0,re=0,xe=[1,1],Pe=!1){typeof xe=="number"&&(xe=[xe,xe]),xe=ye([xe]);let Ke=this._ToPolygons(),Rt=t._Extrude(Ke,D,B,re,xe);Ke.delete();let pt=$(Rt);if(!Pe)return pt;let zt=pt._Translate({x:0,y:0,z:-D/2});return pt.delete(),zt},t.CrossSection.prototype.revolve=function(D=0,B=360){let re=this._ToPolygons(),xe=t._Revolve(re,_(D),B);return re.delete(),$(xe)},t.CrossSection.prototype.add=function(D){return tt(D,B=>this._add(B))},t.CrossSection.prototype.subtract=function(D){return tt(D,B=>this._subtract(B))},t.CrossSection.prototype.intersect=function(D){return tt(D,B=>this._intersect(B))},t.CrossSection.prototype.toPolygons=function(){let{points:D,offsets:B}=this._ToPolygonsPacked(),re=B.length-1,xe=new Array(re);for(let Pe=0;Pe<re;Pe++){let Ke=B[Pe],Rt=B[Pe+1],pt=new Array(Rt-Ke);for(let zt=Ke,$t=0;zt<Rt;zt++,$t++)pt[$t]=[D[zt*2],D[zt*2+1]];xe[Pe]=pt}return xe},t.Manifold.prototype.warp=function(D){let B=P(re=>function(xe){if(!re.failed)try{let Pe=Je(xe,"double"),Ke=Je(xe+8,"double"),Rt=Je(xe+16,"double"),pt=[Pe,Ke,Rt];D(pt),R(xe,pt[0],"double"),R(xe+8,pt[1],"double"),R(xe+16,pt[2],"double")}catch(Pe){re.failed=!0,re.failure=Pe}},"vi",re=>this._Warp(re));return $(B)},t.Manifold.prototype.warpBatch=function(D){let B=P(re=>function(xe,Pe){if(!re.failed)try{let Ke=t.HEAPF64??Z;if(!Ke)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let Rt=new Float64Array(Ke.buffer,xe,Pe*3).slice();D(Rt,Pe);let pt=t.HEAPF64??Z;new Float64Array(pt.buffer,xe,Pe*3).set(Rt)}catch(Ke){re.failed=!0,re.failure=Ke}},"vii",re=>this._WarpBatch(re));return $(B)};for(let D of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){let B=t.Manifold.prototype["_"+D[0].toUpperCase()+D.slice(1)];t.Manifold.prototype[D]=function(...re){return $(B.apply(this,re))}}t.Manifold.prototype.asOriginal=function(D=-1){return $(this._AsOriginal(D))};for(let D of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){let B=t.Manifold.prototype["_"+D[0].toUpperCase()+D.slice(1)];t.Manifold.prototype[D]=function(...re){return X(this),B.apply(this,re)}}t.Manifold.prototype.getPrecision=function(){let D=this._GetPrecision();return X(this),D},t.Manifold.prototype.minGap=function(D,B){return X(this),X(D),this._MinGap(D,B)},t.Manifold.prototype.calculateNormals=function(D=52.5){return $(this._CalculateNormals(D))},t.Manifold.prototype.smoothByNormals=function(){return $(this._SmoothByNormals())},t.Manifold.prototype.setProperties=function(D,B){let re=this._NumProp(),xe=P(Pe=>function(Ke,Rt,pt){if(!Pe.failed)try{let zt=[];for(let Ht=0;Ht<D;++Ht)zt[Ht]=Je(Ke+8*Ht,"double");let $t=[];for(let Ht=0;Ht<3;++Ht)$t[Ht]=Je(Rt+8*Ht,"double");let In=[];for(let Ht=0;Ht<re;++Ht)In[Ht]=Je(pt+8*Ht,"double");B(zt,$t,In);for(let Ht=0;Ht<D;++Ht)R(Ke+8*Ht,zt[Ht],"double")}catch(zt){Pe.failed=!0,Pe.failure=zt}},"viii",Pe=>this._SetProperties(D,Pe));return $(xe)},t.Manifold.prototype.translate=function(...D){return this._Translate(Ee(D))},t.Manifold.prototype.rotate=function(D,B,re){return Array.isArray(D)?this._Rotate(...D):this._Rotate(D,B??0,re??0)},t.Manifold.prototype.scale=function(D){return typeof D=="number"?this._Scale({x:D,y:D,z:D}):this._Scale(Ee([D]))},t.Manifold.prototype.transform=function(D){return He(D,16),this._Transform(D)},t.Manifold.prototype.mirror=function(D){return this._Mirror(Ee([D]))},t.Manifold.prototype.trimByPlane=function(D,B=0){return this._TrimByPlane(Ee([D]),B)},t.Manifold.prototype.slice=function(D=0){X(this);let B=this._Slice(D),re=new Ye(B);return B.delete(),re},t.Manifold.prototype.project=function(){X(this);let D=this._Project(),B=new Ye(D);return D.delete(),B},t.Manifold.prototype.windingNumber=function(D){X(this);let B=new t.Vector_vec3;for(let Pe of D)B.push_back(Ee([Pe]));let re=this._WindingNumber(B);B.delete();let xe=T(re);return re.delete(),xe},t.Manifold.prototype.rayCast=function(D,B){X(this);let re=this._RayCast(Ee([D]),Ee([B])),xe=T(re,Pe=>({originalID:Pe.originalID,faceID:Pe.faceID,distance:Pe.distance,position:["x","y","z"].map(Ke=>Pe.position[Ke]),normal:["x","y","z"].map(Ke=>Pe.normal[Ke]),crossing:Pe.crossing}));return re.delete(),xe},t.Manifold.prototype.split=function(D){let B=this._Split(D),re=T(B);return B.delete(),K(re)},t.Manifold.prototype.splitByPlane=function(D,B=0){let re=this._SplitByPlane(Ee([D]),B),xe=T(re);return re.delete(),K(xe)},t.Manifold.prototype.decompose=function(){let D=this._Decompose(),B=T(D);return D.delete(),K(B)},t.Manifold.prototype.boundingBox=function(){X(this);let D=this._boundingBox();return{min:["x","y","z"].map(B=>D.min[B]),max:["x","y","z"].map(B=>D.max[B])}},t.Manifold.prototype.simplify=function(D=0){return $(this._Simplify(D))};class ot{constructor(B,{numProp:re=3,triVerts:xe=new Uint32Array,vertProperties:Pe=new B,mergeFromVert:Ke=new Uint32Array,mergeToVert:Rt=new Uint32Array,runIndex:pt=new Uint32Array,runOriginalID:zt=new Uint32Array,faceID:$t=new Uint32Array,halfedgeTangent:In=new B,runTransform:Ht=new B,runFlags:ws=new Uint8Array}={}){this.numProp=re,this.triVerts=xe,this.vertProperties=Pe,this.mergeFromVert=Ke,this.mergeToVert=Rt,this.runIndex=pt,this.runOriginalID=zt,this.faceID=$t,this.halfedgeTangent=In,this.runTransform=Ht,this.runFlags=ws}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(B){return this.triVerts.subarray(3*B,3*(B+1))}position(B){return this.vertProperties.subarray(this.numProp*B,this.numProp*B+3)}extras(B){return this.vertProperties.subarray(this.numProp*B+3,this.numProp*(B+1))}tangent(B){return this.halfedgeTangent.subarray(4*B,4*(B+1))}transform(B){let re=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(B>=0&&12*(B+1)<=(this.runTransform?.length??0)))return re;for(let xe of[0,1,2,3])for(let Pe of[0,1,2])re[4*xe+Pe]=this.runTransform[12*B+3*xe+Pe];return re}backside(B){return this.runFlags!=null&&B<this.runFlags.length&&(this.runFlags[B]&1)!==0}hasNormals(B){return this.runFlags!=null&&B<this.runFlags.length&&(this.runFlags[B]&2)!==0}}class dt extends ot{constructor(B){super(Float32Array,B)}merge(B=0){return new dt(t._Merge(this,B))}}class Pt extends ot{constructor(B){super(Float64Array,B)}merge(B=0){return new Pt(t._Merge64(this,B))}}let It=Symbol.for("manifold-3d.Mesh64");Pt.prototype[It]=!0,t.Mesh=dt,t.Mesh64=Pt,t.Manifold.prototype.getMesh=function(){return X(this),new dt(this._GetMeshJS())},t.Manifold.prototype.getMesh64=function(){return X(this),new Pt(this._GetMesh64JS())},t.ManifoldError=function(B,...re){let xe=t._ErrorMessage(t.status[B]?.value??-1),Pe=Error.apply(this,[xe,...re]);Pe.name=this.name="ManifoldError",this.message=Pe.message,this.stack=Pe.stack,this.code=B},t.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:t.ManifoldError,writable:!0,configurable:!0}}),t.CrossSection=function(D){let{points:B,offsets:re}=pe(D);return t._OfPolygonsPacked(B,re)},t.CrossSection.evenOdd=function(D){let{points:B,offsets:re}=pe(D);return t._EvenOdd(B,re)},t.CrossSection.nonZero=function(D){let{points:B,offsets:re}=pe(D);return t._NonZero(B,re)},t.CrossSection.square=function(...D){let B;D.length==0?B={x:1,y:1}:typeof D[0]=="number"?B={x:D[0],y:D[0]}:B=ye(D);let re=D[1]||!1;return t._Square(B,re)},t.CrossSection.circle=function(D,B=0){return t._Circle(D,_(B))};function nn(D){return function(...B){B.length==1&&(B=B[0]);let re=new t.Vector_crossSection;for(let Pe of B)tt(Pe,Ke=>re.push_back(Ke));let xe=t["_crossSection"+D](re);return re.delete(),xe}}t.CrossSection.union=nn("UnionN"),t.CrossSection.difference=nn("DifferenceN"),t.CrossSection.intersection=nn("IntersectionN");function Qt(D,B){v(D,B,re=>re instanceof Array?{x:re[0],y:re[1]}:re)}t.CrossSection.hull=function(...D){D.length==1&&(D=D[0]);let B=new t.Vector_vec2;for(let xe of D)if(xe instanceof Ye)t._crossSectionCollectVertices(B,xe);else if(ae(xe))Qt(B,[xe]);else{let Pe=ae(xe[0])?[xe]:xe;for(let Ke of Pe)Qt(B,Ke)}let re=t._crossSectionHullPoints(B);return B.delete(),re},t.CrossSection.prototype=Object.create(Ye.prototype),Object.defineProperty(t.CrossSection,Symbol.hasInstance,{get:()=>D=>D instanceof Ye});let an=t.Manifold;t.Manifold=function(D){return $(D?.[It]?t._FromMesh64(D):t._FromMesh(D))},t.Manifold.tetrahedron=function(){return $(t._Tetrahedron())},t.Manifold.cube=function(...D){let B;D.length==0?B={x:1,y:1,z:1}:typeof D[0]=="number"?B={x:D[0],y:D[0],z:D[0]}:B=Ee(D);let re=D[1]||!1;return $(t._Cube(B,re))},t.Manifold.cylinder=function(D,B,re=-1,xe=0,Pe=!1){return $(t._Cylinder(D,B,re,_(xe),Pe))},t.Manifold.sphere=function(D,B=0){return $(t._Sphere(D,_(B)))},t.Manifold.extrude=function(D,B,re=0,xe=0,Pe=[1,1],Ke=!1){return tt(D,Rt=>Rt.extrude(B,re,xe,Pe,Ke))},t.Manifold.revolve=function(D,B=0,re=360){return tt(D,xe=>xe.revolve(B,re))},t.Manifold.reserveIDs=function(D){return t._ReserveIDs(D)};function on(D){return function(...B){B.length==1&&(B=B[0]);let re=new t.Vector_manifold;for(let Pe of B)re.push_back(Pe);let xe=t["_manifold"+D+"N"](re);return re.delete(),xe}}t.Manifold.union=on("Union"),t.Manifold.difference=on("Difference"),t.Manifold.intersection=on("Intersection");function Mn(D,B,re){return P(xe=>function(Pe){if(xe.failed)return B-1;try{let Ke=Je(Pe,"double"),Rt=Je(Pe+8,"double"),pt=Je(Pe+16,"double");return D([Ke,Rt,pt])}catch(Ke){return xe.failed=!0,xe.failure=Ke,B-1}},"di",re)}t.Manifold.levelSet=function(D,B,re,xe=0,Pe=-1){let Ke={min:{x:B.min[0],y:B.min[1],z:B.min[2]},max:{x:B.max[0],y:B.max[1],z:B.max[2]}};return $(Mn(D,xe,Rt=>t._LevelSet(Rt,Ke,re,xe,Pe)))},t.ExecutionContext.prototype.fromMesh=function(D){return $(D?.[It]?this._FromMesh64(D):this._FromMesh(D))},t.ExecutionContext.prototype.levelSet=function(D,B,re,xe=0,Pe=-1){let Ke={min:{x:B.min[0],y:B.min[1],z:B.min[2]},max:{x:B.max[0],y:B.max[1],z:B.max[2]}};return $(Mn(D,xe,Rt=>this._LevelSet(Rt,Ke,re,xe,Pe)))};function Pn(D,B){v(D,B,re=>re instanceof Array?{x:re[0],y:re[1],z:re[2]}:re)}t.Manifold.hull=function(...D){D.length==1&&(D=D[0]);let B=[],re=new t.Vector_vec3;for(let pt of D)pt instanceof an?B.push(pt):ae(pt)?Pn(re,[pt]):Pn(re,pt);if(re.size()==0){let pt=new t.Vector_manifold;v(pt,B),re.delete();let zt=t._manifoldHull(pt);return pt.delete(),$(zt)}let xe=1/0;for(let pt of B){let zt=F(pt);if(zt!=="NoError")throw re.delete(),new t.ManifoldError(zt);t._manifoldCollectVertices(re,pt),pt._IsEmpty()||(xe=Math.min(xe,pt._GetPrecision()))}let Pe=t._manifoldHullPoints(re);if(re.delete(),!isFinite(xe)||xe==Pe._GetPrecision())return $(Pe);let Ke=Pe._WithPrecision(xe);Pe.delete();let Rt=Ke._Hull();return Ke.delete(),$(Rt)},t.Manifold.prototype=Object.create(an.prototype),Object.defineProperty(t.Manifold,Symbol.hasInstance,{get:()=>D=>D instanceof an}),t.triangulate=function(D,B=-1,re=!0){let{points:xe,offsets:Pe}=pe(D),Ke=t._Triangulate(xe,Pe,B,re),Rt=Ke.length/3,pt=new Array(Rt);for(let zt=0,$t=0;zt<Rt;zt++,$t+=3)pt[zt]=[Ke[$t],Ke[$t+1],Ke[$t+2]];return pt},t.version=function(){let D=t._Version();return[D[0],D[1],D[2]]}};var l=[],c="./this.program",u=(v,_)=>{throw _},h=document.currentScript.src,p="";function d(v){return t.locateFile?t.locateFile(v,p):p+v}var g,y;if(s){var f=o("node:fs");h.startsWith("file:")&&(p=o("node:path").dirname(o("node:url").fileURLToPath(h))+"/"),y=v=>{v=L(v)?new URL(v):v;var _=f.readFileSync(v);return _},g=async(v,_=!0)=>{v=L(v)?new URL(v):v;var T=f.readFileSync(v,_?void 0:"utf8");return T},process.argv.length>1&&(c=process.argv[1].replace(/\\/g,"/")),l=process.argv.slice(2),u=(v,_)=>{throw process.exitCode=v,_}}else if(n||r){try{p=new URL(".",h).href}catch{}r&&(y=v=>{var _=new XMLHttpRequest;return _.open("GET",v,!1),_.responseType="arraybuffer",_.send(null),new Uint8Array(_.response)}),g=async v=>{if(L(v))return new Promise((T,P)=>{var F=new XMLHttpRequest;F.open("GET",v,!0),F.responseType="arraybuffer",F.onload=()=>{if(F.status==200||F.status==0&&F.response){T(F.response);return}P(F.status)},F.onerror=P,F.send(null)});var _=await fetch(v,{credentials:"same-origin"});if(_.ok)return _.arrayBuffer();throw new Error(_.status+" : "+_.url)}}var m=console.log.bind(console),b=console.error.bind(console),M,E=!1,L=v=>v.startsWith("file://"),C,I,N,Y,x,w,z,k,H,Z,V,ne,Q=!1;function Se(){var v=la.buffer;N=new Int8Array(v),x=new Int16Array(v),Y=new Uint8Array(v),w=new Uint16Array(v),z=new Int32Array(v),k=new Uint32Array(v),H=new Float32Array(v),Z=new Float64Array(v),V=new BigInt64Array(v),ne=new BigUint64Array(v)}function we(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)Ze(t.preRun.shift());O(Qe)}function ke(){Q=!0,sr.K()}function st(){if(t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)ht(t.postRun.shift());O(St)}function ut(v){t.onAbort?.(v),v="Aborted("+v+")",b(v),E=!0,v+=". Build with -sASSERTIONS for more info.";var _=new WebAssembly.RuntimeError(v);throw I?.(_),_}var oe;function le(){return t.locateFile?d("manifold.wasm"):new URL("manifold.wasm",document.currentScript.src).href}function ge(v){if(v==oe&&M)return new Uint8Array(M);if(y)return y(v);throw"both async and sync fetching of the wasm failed"}async function he(v){if(!M)try{var _=await g(v);return new Uint8Array(_)}catch{}return ge(v)}async function Re(v,_){try{var T=await he(v),P=await WebAssembly.instantiate(T,_);return P}catch(F){b(`failed to asynchronously prepare wasm: ${F}`),ut(F)}}async function Me(v,_,T){if(!v&&!L(_)&&!s)try{var P=fetch(_,{credentials:"same-origin"}),F=await WebAssembly.instantiateStreaming(P,T);return F}catch(X){b(`wasm streaming compile failed: ${X}`),b("falling back to ArrayBuffer instantiation")}return Re(_,T)}function Le(){var v={a:Rf};return v}async function Ce(){function v(X,K){return sr=X.exports,sr=Pf(sr),Cf(sr),Se(),sr}function _(X){return v(X.instance)}var T=Le();if(t.instantiateWasm)return new Promise((X,K)=>{t.instantiateWasm(T,($,ae)=>{X(v($,ae))})});oe??(oe=le());var P=await Me(M,oe,T),F=_(P);return F}class nt{constructor(_){pu(this,"name","ExitStatus");this.message=`Program terminated with exit(${_})`,this.status=_}}var O=v=>{for(;v.length>0;)v.shift()(t)},St=[],ht=v=>St.push(v),Qe=[],Ze=v=>Qe.push(v);function Je(v,_="i8"){switch(_.endsWith("*")&&(_="*"),_){case"i1":return N[v>>>0];case"i8":return N[v>>>0];case"i16":return x[v>>>1>>>0];case"i32":return z[v>>>2>>>0];case"i64":return V[v>>>3>>>0];case"float":return H[v>>>2>>>0];case"double":return Z[v>>>3>>>0];case"*":return k[v>>>2>>>0];default:ut(`invalid type for getValue: ${_}`)}}var qe=!0;function R(v,_,T="i8"){switch(T.endsWith("*")&&(T="*"),T){case"i1":N[v>>>0]=_;break;case"i8":N[v>>>0]=_;break;case"i16":x[v>>>1>>>0]=_;break;case"i32":z[v>>>2>>>0]=_;break;case"i64":V[v>>>3>>>0]=BigInt(_);break;case"float":H[v>>>2>>>0]=_;break;case"double":Z[v>>>3>>>0]=_;break;case"*":k[v>>>2>>>0]=_;break;default:ut(`invalid type for setValue: ${T}`)}}class S{constructor(_){this.excPtr=_,this.ptr=_-24}set_type(_){k[this.ptr+4>>>2>>>0]=_}get_type(){return k[this.ptr+4>>>2>>>0]}set_destructor(_){k[this.ptr+8>>>2>>>0]=_}get_destructor(){return k[this.ptr+8>>>2>>>0]}set_caught(_){_=_?1:0,N[this.ptr+12>>>0]=_}get_caught(){return N[this.ptr+12>>>0]!=0}set_rethrown(_){_=_?1:0,N[this.ptr+13>>>0]=_}get_rethrown(){return N[this.ptr+13>>>0]!=0}init(_,T){this.set_adjusted_ptr(0),this.set_type(_),this.set_destructor(T)}set_adjusted_ptr(_){k[this.ptr+16>>>2>>>0]=_}get_adjusted_ptr(){return k[this.ptr+16>>>2>>>0]}}var q=0,se=0;function fe(v,_,T){v>>>=0,_>>>=0,T>>>=0;var P=new S(v);throw P.init(_,T),q=v,se++,q}var ce=()=>ut(""),Ge={},De=v=>{for(;v.length;){var _=v.pop(),T=v.pop();T(_)}};function Oe(v){return this.fromWireType(k[v>>>2>>>0])}var ct={},_e={},be={},Ue=class extends Error{constructor(_){super(_),this.name="InternalError"}},ve=v=>{throw new Ue(v)},Te=(v,_,T)=>{v.forEach($=>be[$]=_);function P($){var ae=T($);ae.length!==v.length&&ve("Mismatched type converter count");for(var pe=0;pe<v.length;++pe)ee(v[pe],ae[pe])}var F=new Array(_.length),X=[],K=0;for(let[$,ae]of _.entries())_e.hasOwnProperty(ae)?F[$]=_e[ae]:(X.push(ae),ct.hasOwnProperty(ae)||(ct[ae]=[]),ct[ae].push(()=>{F[$]=_e[ae],++K,K===X.length&&P(F)}));X.length===0&&P(F)},Xe=function(v){v>>>=0;var _=Ge[v];delete Ge[v];var T=_.rawConstructor,P=_.rawDestructor,F=_.fields,X=F.map(K=>K.getterReturnType).concat(F.map(K=>K.setterArgumentType));Te([v],X,K=>{var $={};for(var[ae,pe]of F.entries()){let ye=K[ae],Ee=pe.getter,ze=pe.getterContext,He=K[ae+F.length],Ye=pe.setter,tt=pe.setterContext;$[pe.fieldName]={read:ot=>ye.fromWireType(Ee(ze,ot)),write:(ot,dt)=>{var Pt=[];Ye(tt,ot,He.toWireType(Pt,dt)),De(Pt)},optional:ye.optional}}return[{name:_.name,fromWireType:ye=>{var Ee={};for(var ze in $)Ee[ze]=$[ze].read(ye);return P(ye),Ee},toWireType:(ye,Ee)=>{for(var ze in $)if(!(ze in Ee)&&!$[ze].optional)throw new TypeError(`Missing field: "${ze}"`);var He=T();for(ze in $)$[ze].write(He,Ee[ze]);return ye!==null&&ye.push(P,He),He},readValueFromPointer:Oe,destructorFunction:P}]})},me=v=>{v>>>=0;for(var _="";;){var T=Y[v++>>>0];if(!T)return _;_+=String.fromCharCode(T)}},it=class extends Error{constructor(_){super(_),this.name="BindingError"}},U=v=>{throw new it(v)};function Ie(v,_,T={}){var P=_.name;if(v||U(`type "${P}" must have a positive integer typeid pointer`),_e.hasOwnProperty(v)){if(T.ignoreDuplicateRegistrations)return;U(`Cannot register type '${P}' twice`)}if(_e[v]=_,delete be[v],ct.hasOwnProperty(v)){var F=ct[v];delete ct[v],F.forEach(X=>X())}}function ee(v,_,T={}){return Ie(v,_,T)}var de=(v,_,T)=>{switch(_){case 1:return T?P=>N[P>>>0]:P=>Y[P>>>0];case 2:return T?P=>x[P>>>1>>>0]:P=>w[P>>>1>>>0];case 4:return T?P=>z[P>>>2>>>0]:P=>k[P>>>2>>>0];case 8:return T?P=>V[P>>>3>>>0]:P=>ne[P>>>3>>>0];default:throw new TypeError(`invalid integer width (${_}): ${v}`)}},Ne=function(v,_,T,P,F){v>>>=0,_>>>=0,T>>>=0,_=me(_);let X=P===0n,K=$=>$;if(X){let $=T*8;K=ae=>BigInt.asUintN($,ae),F=K(F)}ee(v,{name:_,fromWireType:K,toWireType:($,ae)=>(typeof ae=="number"&&(ae=BigInt(ae)),ae),readValueFromPointer:de(_,T,!X),destructorFunction:null})};function Fe(v,_,T,P){v>>>=0,_>>>=0,_=me(_),ee(v,{name:_,fromWireType:function(F){return!!F},toWireType:function(F,X){return X?T:P},readValueFromPointer:function(F){return this.fromWireType(Y[F>>>0])},destructorFunction:null})}var vt=v=>({count:v.count,deleteScheduled:v.deleteScheduled,preservePointerOnDelete:v.preservePointerOnDelete,ptr:v.ptr,ptrType:v.ptrType,smartPtr:v.smartPtr,smartPtrType:v.smartPtrType}),Mt=v=>{function _(T){return T.$$.ptrType.registeredClass.name}U(_(v)+" instance already deleted")},Zt=!1,yt=v=>{},ln=v=>{v.smartPtr?v.smartPtrType.rawDestructor(v.smartPtr):v.ptrType.registeredClass.rawDestructor(v.ptr)},On=v=>{v.count.value-=1;var _=v.count.value===0;_&&ln(v)},Pi=v=>globalThis.FinalizationRegistry?(Zt=new FinalizationRegistry(_=>{On(_.$$)}),Pi=_=>{var T=_.$$,P=!!T.smartPtr;if(P){var F={$$:T};Zt.register(_,F,_)}return _},yt=_=>Zt.unregister(_),Pi(v)):(Pi=_=>_,v),Qi=[],hi=()=>{for(;Qi.length;){var v=Qi.pop();v.$$.deleteScheduled=!1,v.delete()}},Cr,sa=()=>{let v=er.prototype;Object.assign(v,{isAliasOf(T){if(!(this instanceof er)||!(T instanceof er))return!1;var P=this.$$.ptrType.registeredClass,F=this.$$.ptr;T.$$=T.$$;for(var X=T.$$.ptrType.registeredClass,K=T.$$.ptr;P.baseClass;)F=P.upcast(F),P=P.baseClass;for(;X.baseClass;)K=X.upcast(K),X=X.baseClass;return P===X&&F===K},clone(){if(this.$$.ptr||Mt(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var T=Pi(Object.create(Object.getPrototypeOf(this),{$$:{value:vt(this.$$)}}));return T.$$.count.value+=1,T.$$.deleteScheduled=!1,T},delete(){this.$$.ptr||Mt(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&U("Object already scheduled for deletion"),yt(this),On(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||Mt(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&U("Object already scheduled for deletion"),Qi.push(this),Qi.length===1&&Cr&&Cr(hi),this.$$.deleteScheduled=!0,this}});let _=Symbol.dispose;_&&(v[_]=v.delete)};function er(){}var di=(v,_)=>Object.defineProperty(_,"name",{value:v}),Ms={},tr=(v,_,T)=>{if(v[_].overloadTable===void 0){var P=v[_];v[_]=function(...F){return v[_].overloadTable.hasOwnProperty(F.length)||U(`Function '${T}' called with an invalid number of arguments (${F.length}) - expects one of (${v[_].overloadTable})!`),v[_].overloadTable[F.length].apply(this,F)},v[_].overloadTable=[],v[_].overloadTable[P.argCount]=P}},Ii=(v,_,T)=>{t.hasOwnProperty(v)?((T===void 0||t[v].overloadTable!==void 0&&t[v].overloadTable[T]!==void 0)&&U(`Cannot register public name '${v}' twice`),tr(t,v,v),t[v].overloadTable.hasOwnProperty(T)&&U(`Cannot register multiple overloads of a function with the same number of arguments (${T})!`),t[v].overloadTable[T]=_):(t[v]=_,t[v].argCount=T)},aa=48,Eo=57,To=v=>{v=v.replace(/[^a-zA-Z0-9_]/g,"$");var _=v.charCodeAt(0);return _>=aa&&_<=Eo?`_${v}`:v};function Ao(v,_,T,P,F,X,K,$){this.name=v,this.constructor=_,this.instancePrototype=T,this.rawDestructor=P,this.baseClass=F,this.getActualType=X,this.upcast=K,this.downcast=$,this.pureVirtualFunctions=[]}var A=(v,_,T)=>{for(;_!==T;)_.upcast||U(`Expected null or instance of ${T.name}, got an instance of ${_.name}`),v=_.upcast(v),_=_.baseClass;return v},W=v=>{if(v===null)return"null";var _=typeof v;return _==="object"||_==="array"||_==="function"?v.toString():""+v};function te(v,_){if(_===null)return this.isReference&&U(`null is not a valid ${this.name}`),0;_.$$||U(`Cannot pass "${W(_)}" as a ${this.name}`),_.$$.ptr||U(`Cannot pass deleted object as a pointer of type ${this.name}`);var T=_.$$.ptrType.registeredClass,P=A(_.$$.ptr,T,this.registeredClass);return P}function ie(v,_){var T;if(_===null)return this.isReference&&U(`null is not a valid ${this.name}`),this.isSmartPointer?(T=this.rawConstructor(),v!==null&&v.push(this.rawDestructor,T),T):0;(!_||!_.$$)&&U(`Cannot pass "${W(_)}" as a ${this.name}`),_.$$.ptr||U(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&_.$$.ptrType.isConst&&U(`Cannot convert argument of type ${_.$$.smartPtrType?_.$$.smartPtrType.name:_.$$.ptrType.name} to parameter type ${this.name}`);var P=_.$$.ptrType.registeredClass;if(T=A(_.$$.ptr,P,this.registeredClass),this.isSmartPointer)switch(_.$$.smartPtr===void 0&&U("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:_.$$.smartPtrType===this?T=_.$$.smartPtr:U(`Cannot convert argument of type ${_.$$.smartPtrType?_.$$.smartPtrType.name:_.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:T=_.$$.smartPtr;break;case 2:if(_.$$.smartPtrType===this)T=_.$$.smartPtr;else{var F=_.clone();T=this.rawShare(T,Jt.toHandle(()=>F.delete())),v!==null&&v.push(this.rawDestructor,T)}break;default:U("Unsupported sharing policy")}return T}function J(v,_){if(_===null)return this.isReference&&U(`null is not a valid ${this.name}`),0;_.$$||U(`Cannot pass "${W(_)}" as a ${this.name}`),_.$$.ptr||U(`Cannot pass deleted object as a pointer of type ${this.name}`),_.$$.ptrType.isConst&&U(`Cannot convert argument of type ${_.$$.ptrType.name} to parameter type ${this.name}`);var T=_.$$.ptrType.registeredClass,P=A(_.$$.ptr,T,this.registeredClass);return P}var Ae=(v,_,T)=>{if(_===T)return v;if(T.baseClass===void 0)return null;var P=Ae(v,_,T.baseClass);return P===null?null:T.downcast(P)},Ve={},$e=(v,_)=>{for(_===void 0&&U("ptr should not be undefined");v.baseClass;)_=v.upcast(_),v=v.baseClass;return _},je=(v,_)=>(_=$e(v,_),Ve[_]),rt=(v,_)=>{(!_.ptrType||!_.ptr)&&ve("makeClassHandle requires ptr and ptrType");var T=!!_.smartPtrType,P=!!_.smartPtr;return T!==P&&ve("Both smartPtrType and smartPtr must be specified"),_.count={value:1},Pi(Object.create(v,{$$:{value:_,writable:!0}}))};function lt(v){var _=this.getPointee(v);if(!_)return this.destructor(v),null;var T=je(this.registeredClass,_);if(T!==void 0){if(T.$$.count.value===0)return T.$$.ptr=_,T.$$.smartPtr=v,T.clone();var P=T.clone();return this.destructor(v),P}function F(){return this.isSmartPointer?rt(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:_,smartPtrType:this,smartPtr:v}):rt(this.registeredClass.instancePrototype,{ptrType:this,ptr:v})}var X=this.registeredClass.getActualType(_),K=Ms[X];if(!K)return F.call(this);var $;this.isConst?$=K.constPointerType:$=K.pointerType;var ae=Ae(_,this.registeredClass,$.registeredClass);return ae===null?F.call(this):this.isSmartPointer?rt($.registeredClass.instancePrototype,{ptrType:$,ptr:ae,smartPtrType:this,smartPtr:v}):rt($.registeredClass.instancePrototype,{ptrType:$,ptr:ae})}var et=()=>{Object.assign(bt.prototype,{getPointee(v){return this.rawGetPointee&&(v=this.rawGetPointee(v)),v},destructor(v){this.rawDestructor?.(v)},readValueFromPointer:Oe,fromWireType:lt})};function bt(v,_,T,P,F,X,K,$,ae,pe,ye){this.name=v,this.registeredClass=_,this.isReference=T,this.isConst=P,this.isSmartPointer=F,this.pointeeType=X,this.sharingPolicy=K,this.rawGetPointee=$,this.rawConstructor=ae,this.rawShare=pe,this.rawDestructor=ye,!F&&_.baseClass===void 0?P?(this.toWireType=te,this.destructorFunction=null):(this.toWireType=J,this.destructorFunction=null):this.toWireType=ie}var Ut=(v,_,T)=>{t.hasOwnProperty(v)||ve("Replacing nonexistent public symbol"),t[v].overloadTable!==void 0&&T!==void 0?t[v].overloadTable[T]=_:(t[v]=_,t[v].argCount=T)},Bt=v=>Ss.get(v),mn=(v,_,T=[],P=!1)=>{var F=Bt(_),X=F(...T);function K($){return v[0]=="p"?$>>>0:$}return K(X)},Tt=(v,_,T=!1)=>(...P)=>mn(v,_,P,T),We=(v,_,T=!1)=>{v=me(v);function P(){if(v.includes("p"))return Tt(v,_,T);var X=Bt(_);return X}var F=P();return typeof F!="function"&&U(`unknown function pointer with signature ${v}: ${_}`),F};class Kt extends Error{}var wt=v=>{var _=fu(v),T=me(_);return fi(_),T},cn=(v,_)=>{var T=[],P={};function F(X){if(!P[X]&&!_e[X]){if(be[X]){be[X].forEach(F);return}T.push(X),P[X]=!0}}throw _.forEach(F),new Kt(`${v}: `+T.map(wt).join([", "]))};function Li(v,_,T,P,F,X,K,$,ae,pe,ye,Ee,ze){v>>>=0,_>>>=0,T>>>=0,P>>>=0,F>>>=0,X>>>=0,K>>>=0,$>>>=0,ae>>>=0,pe>>>=0,ye>>>=0,Ee>>>=0,ze>>>=0,ye=me(ye),X=We(F,X),$&&($=We(K,$)),pe&&(pe=We(ae,pe)),ze=We(Ee,ze);var He=To(ye);Ii(He,function(){cn(`Cannot construct ${ye} due to unbound types`,[P])}),Te([v,_,T],P?[P]:[],Ye=>{var on;Ye=Ye[0];var tt,ot;P?(tt=Ye.registeredClass,ot=tt.instancePrototype):ot=er.prototype;var dt=di(ye,function(...Mn){if(Object.getPrototypeOf(this)!==Pt)throw new it(`Use 'new' to construct ${ye}`);if(It.constructor_body===void 0)throw new it(`${ye} has no accessible constructor`);var Pn=It.constructor_body[Mn.length];if(Pn===void 0)throw new it(`Tried to invoke ctor of ${ye} with invalid number of parameters (${Mn.length}) - expected (${Object.keys(It.constructor_body).toString()}) parameters instead!`);return Pn.apply(this,Mn)}),Pt=Object.create(ot,{constructor:{value:dt}});dt.prototype=Pt;var It=new Ao(ye,dt,Pt,ze,tt,X,$,pe);It.baseClass&&((on=It.baseClass).__derivedClasses??(on.__derivedClasses=[]),It.baseClass.__derivedClasses.push(It));var nn=new bt(ye,It,!0,!1,!1),Qt=new bt(ye+"*",It,!1,!1,!1),an=new bt(ye+" const*",It,!1,!0,!1);return Ms[v]={pointerType:Qt,constPointerType:an},Ut(He,dt),[nn,Qt,an]})}var sn=(v,_)=>{for(var T=[],P=0;P<v;P++)T.push(k[_+P*4>>>2>>>0]);return T};function bs(v){for(var _=1;_<v.length;++_)if(v[_]!==null&&v[_].destructorFunction===void 0)return!0;return!1}var Xt={ftfn:function(_,T,P,F,X,K,$,ae){return function(pe){var ye=ae(null,pe),Ee=P(F,ye),ze=K(Ee);return ze}},ftf:function(_,T,P,F,X,K,$){return function(){var ae=P(F),pe=K(ae);return pe}},tffn:function(_,T,P,F,X,K,$){return function(){var ae=$(null,this);P(F,ae)}},ttfn:function(_,T,P,F,X,K,$){return function(){var ae=$(null,this),pe=P(F,ae),ye=K(pe);return ye}},ttfnn:function(_,T,P,F,X,K,$,ae){return function(pe){var ye=$(null,this),Ee=ae(null,pe),ze=P(F,ye,Ee),He=K(ze);return He}},ttfnntnnn:function(_,T,P,F,X,K,$,ae,pe,ye,Ee,ze,He){return function(Ye,tt,ot,dt,Pt){var It=$(null,this),nn=ae(null,Ye),Qt=pe(null,tt),an=ye(null,ot),on=Ee(null,dt),Mn=ze(null,Pt),Pn=P(F,It,nn,Qt,an,on,Mn);He(Qt);var D=K(Pn);return D}},tffnt:function(_,T,P,F,X,K,$,ae,pe){return function(ye){var Ee=$(null,this),ze=ae(null,ye);P(F,Ee,ze),pe(ze)}},tffnnt:function(_,T,P,F,X,K,$,ae,pe,ye){return function(Ee,ze){var He=$(null,this),Ye=ae(null,Ee),tt=pe(null,ze);P(F,He,Ye,tt),ye(tt)}},ttfnnt:function(_,T,P,F,X,K,$,ae,pe,ye){return function(Ee,ze){var He=$(null,this),Ye=ae(null,Ee),tt=pe(null,ze),ot=P(F,He,Ye,tt);ye(tt);var dt=K(ot);return dt}},tffnn:function(_,T,P,F,X,K,$,ae){return function(pe){var ye=$(null,this),Ee=ae(null,pe);P(F,ye,Ee)}},tffnnn:function(_,T,P,F,X,K,$,ae,pe){return function(ye,Ee){var ze=$(null,this),He=ae(null,ye),Ye=pe(null,Ee);P(F,ze,He,Ye)}},ttfnnn:function(_,T,P,F,X,K,$,ae,pe){return function(ye,Ee){var ze=$(null,this),He=ae(null,ye),Ye=pe(null,Ee),tt=P(F,ze,He,Ye),ot=K(tt);return ot}},ttfnt:function(_,T,P,F,X,K,$,ae,pe){return function(ye){var Ee=$(null,this),ze=ae(null,ye),He=P(F,Ee,ze);pe(ze);var Ye=K(He);return Ye}},ttfnnnnt:function(_,T,P,F,X,K,$,ae,pe,ye,Ee,ze){return function(He,Ye,tt,ot){var dt=$(null,this),Pt=ae(null,He),It=pe(null,Ye),nn=ye(null,tt),Qt=Ee(null,ot),an=P(F,dt,Pt,It,nn,Qt);ze(Qt);var on=K(an);return on}},ftfnn:function(_,T,P,F,X,K,$,ae,pe){return function(ye,Ee){var ze=ae(null,ye),He=pe(null,Ee),Ye=P(F,ze,He),tt=K(Ye);return tt}},ftftn:function(_,T,P,F,X,K,$,ae,pe,ye){return function(Ee,ze){var He=ae(null,Ee),Ye=pe(null,ze),tt=P(F,He,Ye);ye(He);var ot=K(tt);return ot}},ftfnt:function(_,T,P,F,X,K,$,ae,pe,ye){return function(Ee,ze){var He=ae(null,Ee),Ye=pe(null,ze),tt=P(F,He,Ye);ye(Ye);var ot=K(tt);return ot}},fffnn:function(_,T,P,F,X,K,$,ae,pe){return function(ye,Ee){var ze=ae(null,ye),He=pe(null,Ee);P(F,ze,He)}},ttfntn:function(_,T,P,F,X,K,$,ae,pe,ye){return function(Ee,ze){var He=$(null,this),Ye=ae(null,Ee),tt=pe(null,ze),ot=P(F,He,Ye,tt);ye(Ye);var dt=K(ot);return dt}},ttfnnnn:function(_,T,P,F,X,K,$,ae,pe,ye){return function(Ee,ze,He){var Ye=$(null,this),tt=ae(null,Ee),ot=pe(null,ze),dt=ye(null,He),Pt=P(F,Ye,tt,ot,dt),It=K(Pt);return It}},ttfntt:function(_,T,P,F,X,K,$,ae,pe,ye,Ee){return function(ze,He){var Ye=$(null,this),tt=ae(null,ze),ot=pe(null,He),dt=P(F,Ye,tt,ot);ye(tt),Ee(ot);var Pt=K(dt);return Pt}},ftfnnntn:function(_,T,P,F,X,K,$,ae,pe,ye,Ee,ze,He){return function(Ye,tt,ot,dt,Pt){var It=ae(null,Ye),nn=pe(null,tt),Qt=ye(null,ot),an=Ee(null,dt),on=ze(null,Pt),Mn=P(F,It,nn,Qt,an,on);He(an);var Pn=K(Mn);return Pn}},ftfnnnnt:function(_,T,P,F,X,K,$,ae,pe,ye,Ee,ze,He){return function(Ye,tt,ot,dt,Pt){var It=ae(null,Ye),nn=pe(null,tt),Qt=ye(null,ot),an=Ee(null,dt),on=ze(null,Pt),Mn=P(F,It,nn,Qt,an,on);He(on);var Pn=K(Mn);return Pn}},ftfnnnn:function(_,T,P,F,X,K,$,ae,pe,ye,Ee){return function(ze,He,Ye,tt){var ot=ae(null,ze),dt=pe(null,He),Pt=ye(null,Ye),It=Ee(null,tt),nn=P(F,ot,dt,Pt,It),Qt=K(nn);return Qt}},ftfntn:function(_,T,P,F,X,K,$,ae,pe,ye,Ee){return function(ze,He,Ye){var tt=ae(null,ze),ot=pe(null,He),dt=ye(null,Ye),Pt=P(F,tt,ot,dt);Ee(ot);var It=K(Pt);return It}},ftfntnnn:function(_,T,P,F,X,K,$,ae,pe,ye,Ee,ze,He){return function(Ye,tt,ot,dt,Pt){var It=ae(null,Ye),nn=pe(null,tt),Qt=ye(null,ot),an=Ee(null,dt),on=ze(null,Pt),Mn=P(F,It,nn,Qt,an,on);He(nn);var Pn=K(Mn);return Pn}},fff:function(_,T,P,F,X,K,$){return function(){P(F)}}};function si(v,_,T,P){let F=[_?"t":"f",T?"t":"f",P?"t":"f"];for(let X=_?1:2;X<v.length;++X){let K=v[X],$="";K.destructorFunction===void 0?$="u":K.destructorFunction===null?$="n":$="t",F.push($)}return F.join("")}function nr(v,_,T,P,F,X){var K=_.length;K<2&&U("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var $=_[1]!==null&&T!==null,ae=bs(_),pe=!_[0].isVoid,ye=_[0],Ee=_[1],ze=[v,U,P,F,De,ye.fromWireType.bind(ye),Ee?.toWireType.bind(Ee)],He=2;He<K;++He){var Ye=_[He];ze.push(Ye.toWireType.bind(Ye))}if(!ae)for(var He=$?1:2;He<_.length;++He)_[He].destructorFunction!==null&&ze.push(_[He].destructorFunction);var tt=si(_,$,pe,X),ot=Xt[tt](...ze);return di(v,ot)}var xn=function(v,_,T,P,F,X){v>>>=0,T>>>=0,P>>>=0,F>>>=0,X>>>=0;var K=sn(_,T);F=We(P,F),Te([],[v],$=>{$=$[0];var ae=`constructor ${$.name}`;if($.registeredClass.constructor_body===void 0&&($.registeredClass.constructor_body=[]),$.registeredClass.constructor_body[_-1]!==void 0)throw new it(`Cannot register multiple constructors with identical number of parameters (${_-1}) for class '${$.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return $.registeredClass.constructor_body[_-1]=()=>{cn(`Cannot construct ${$.name} due to unbound types`,K)},Te([],K,pe=>(pe.splice(1,0,null),$.registeredClass.constructor_body[_-1]=nr(ae,pe,null,F,X),[])),[]})},Rr=v=>{v=v.trim();let _=v.indexOf("(");return _===-1?v:v.slice(0,_)},Co=function(v,_,T,P,F,X,K,$,ae,pe){v>>>=0,_>>>=0,P>>>=0,F>>>=0,X>>>=0,K>>>=0;var ye=sn(T,P);_=me(_),_=Rr(_),X=We(F,X,ae),Te([],[v],Ee=>{Ee=Ee[0];var ze=`${Ee.name}.${_}`;_.startsWith("@@")&&(_=Symbol[_.substring(2)]),$&&Ee.registeredClass.pureVirtualFunctions.push(_);function He(){cn(`Cannot call ${ze} due to unbound types`,ye)}var Ye=Ee.registeredClass.instancePrototype,tt=Ye[_];return tt===void 0||tt.overloadTable===void 0&&tt.className!==Ee.name&&tt.argCount===T-2?(He.argCount=T-2,He.className=Ee.name,Ye[_]=He):(tr(Ye,_,ze),Ye[_].overloadTable[T-2]=He),Te([],ye,ot=>{var dt=nr(ze,ot,Ee,X,K,ae);return Ye[_].overloadTable===void 0?(dt.argCount=T-2,Ye[_]=dt):Ye[_].overloadTable[T-2]=dt,[]}),[]})},oa=function(v,_,T){v>>>=0,_>>>=0,v=me(v),Te([],[_],P=>(P=P[0],t[v]=P.fromWireType(T),[]))},nu=[],ir=[0,1,,1,null,1,!0,1,!1,1];function Ro(v){v>>>=0,v>9&&--ir[v+1]===0&&(ir[v]=void 0,nu.push(v))}var Jt={toValue:v=>(v||U(`Cannot use deleted val. handle = ${v}`),ir[v]),toHandle:v=>{switch(v){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let _=nu.pop()||ir.length;return ir[_]=v,ir[_+1]=1,_}}}},iu={name:"emscripten::val",fromWireType:v=>{var _=Jt.toValue(v);return Ro(v),_},toWireType:(v,_)=>Jt.toHandle(_),readValueFromPointer:Oe,destructorFunction:null};function Ad(v){return v>>>=0,ee(v,iu)}var Po=(v,_,T)=>{switch(_){case 1:return T?function(P){return this.fromWireType(N[P>>>0])}:function(P){return this.fromWireType(Y[P>>>0])};case 2:return T?function(P){return this.fromWireType(x[P>>>1>>>0])}:function(P){return this.fromWireType(w[P>>>1>>>0])};case 4:return T?function(P){return this.fromWireType(z[P>>>2>>>0])}:function(P){return this.fromWireType(k[P>>>2>>>0])};default:throw new TypeError(`invalid integer width (${_}): ${v}`)}};function Cd(v){return v===0?"object":v===1?"number":"string"}function Rd(v,_,T,P,F){v>>>=0,_>>>=0,T>>>=0,_=me(_);let X=Cd(F);switch(X){case"object":{let pe=function(){};pe.values={},ee(v,{name:_,constructor:pe,valueType:X,fromWireType:function(ye){return this.constructor.values[ye]},toWireType:(ye,Ee)=>Ee.value,readValueFromPointer:Po(_,T,P),destructorFunction:null}),Ii(_,pe);break}case"number":{var K={};ee(v,{name:_,keysMap:K,valueType:X,fromWireType:pe=>pe,toWireType:(pe,ye)=>ye,readValueFromPointer:Po(_,T,P),destructorFunction:null}),Ii(_,K),delete t[_].argCount;break}case"string":{var $={},ae={},K={};ee(v,{name:_,valuesMap:$,reverseMap:ae,keysMap:K,valueType:X,fromWireType:function(ye){return this.reverseMap[ye]},toWireType:function(ye,Ee){return this.valuesMap[Ee]},readValueFromPointer:Po(_,T,P),destructorFunction:null}),Ii(_,K),delete t[_].argCount;break}}}var ru=(v,_)=>{var T=_e[v];return T===void 0&&U(`${_} has unknown type ${wt(v)}`),T};function Pd(v,_,T){v>>>=0,_>>>=0;var P=ru(v,"enum");switch(_=me(_),P.valueType){case"object":{var F=P.constructor,X=Object.create(P.constructor.prototype,{value:{value:T},constructor:{value:di(`${P.name}_${_}`,function(){})}});F.values[T]=X,F[_]=X;break}case"number":{P.keysMap[_]=T;break}case"string":{P.valuesMap[_]=T,P.reverseMap[T]=_,P.keysMap[_]=_;break}}}var Id=(v,_)=>{switch(_){case 4:return function(T){return this.fromWireType(H[T>>>2>>>0])};case 8:return function(T){return this.fromWireType(Z[T>>>3>>>0])};default:throw new TypeError(`invalid float width (${_}): ${v}`)}},Ld=function(v,_,T){v>>>=0,_>>>=0,T>>>=0,_=me(_),ee(v,{name:_,fromWireType:P=>P,toWireType:(P,F)=>F,readValueFromPointer:Id(_,T),destructorFunction:null})};function Dd(v,_,T,P,F,X,K,$){v>>>=0,T>>>=0,P>>>=0,F>>>=0,X>>>=0;var ae=sn(_,T);v=me(v),v=Rr(v),F=We(P,F,K),Ii(v,function(){cn(`Cannot call ${v} due to unbound types`,ae)},_-1),Te([],ae,pe=>{var ye=[pe[0],null].concat(pe.slice(1));return Ut(v,nr(v,ye,null,F,X,K),_-1),[]})}var Ud=function(v,_,T,P,F){v>>>=0,_>>>=0,T>>>=0,_=me(_);let X=P===0,K=ae=>ae;if(X){var $=32-8*T;K=ae=>ae<<$>>>$,F=K(F)}ee(v,{name:_,fromWireType:K,toWireType:(ae,pe)=>pe,readValueFromPointer:de(_,T,P!==0),destructorFunction:null})},Nd=(v,_,T)=>{let P=(F,X)=>{let K=0;return{next(){if(K>=F)return{done:!0};let $=K;return K++,{value:X($),done:!1}},[Symbol.iterator](){return this}}};v[Symbol.iterator]||(v[Symbol.iterator]=function(){let F=this[_]();return P(F,X=>this[T](X))})},Fd=function(v,_,T,P){v>>>=0,_>>>=0,T>>>=0,P>>>=0,T=me(T),P=me(P),Te([],[v,_],F=>{let X=F[0];return Nd(X.registeredClass.instancePrototype,T,P),[]})};function Od(v,_,T){v>>>=0,T>>>=0;var P=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],F=P[_];function X(K){var $=k[K>>>2>>>0],ae=k[K+4>>>2>>>0];return new F(N.buffer,ae,$)}T=me(T),ee(v,{name:T,fromWireType:X,readValueFromPointer:X},{ignoreDuplicateRegistrations:!0})}var Bd=Object.assign({optional:!0},iu);function zd(v,_){v>>>=0,_>>>=0,ee(v,Bd)}var kd=(v,_,T,P)=>{if(T>>>=0,!(P>0))return 0;for(var F=T,X=T+P-1,K=0;K<v.length;++K){var $=v.codePointAt(K);if($<=127){if(T>=X)break;_[T++>>>0]=$}else if($<=2047){if(T+1>=X)break;_[T++>>>0]=192|$>>6,_[T++>>>0]=128|$&63}else if($<=65535){if(T+2>=X)break;_[T++>>>0]=224|$>>12,_[T++>>>0]=128|$>>6&63,_[T++>>>0]=128|$&63}else{if(T+3>=X)break;_[T++>>>0]=240|$>>18,_[T++>>>0]=128|$>>12&63,_[T++>>>0]=128|$>>6&63,_[T++>>>0]=128|$&63,K++}}return _[T>>>0]=0,T-F},Vd=(v,_,T)=>kd(v,Y,_,T),Hd=v=>{for(var _=0,T=0;T<v.length;++T){var P=v.charCodeAt(T);P<=127?_++:P<=2047?_+=2:P>=55296&&P<=57343?(_+=4,++T):_+=3}return _},su=globalThis.TextDecoder&&new TextDecoder,au=(v,_,T,P)=>{var F=_+T;if(P)return F;for(;v[_]&&!(_>=F);)++_;return _},Gd=(v,_=0,T,P)=>{_>>>=0;var F=au(v,_,T,P);if(F-_>16&&v.buffer&&su)return su.decode(v.subarray(_,F));for(var X="";_<F;){var K=v[_++];if(!(K&128)){X+=String.fromCharCode(K);continue}var $=v[_++]&63;if((K&224)==192){X+=String.fromCharCode((K&31)<<6|$);continue}var ae=v[_++]&63;if((K&240)==224?K=(K&15)<<12|$<<6|ae:K=(K&7)<<18|$<<12|ae<<6|v[_++]&63,K<65536)X+=String.fromCharCode(K);else{var pe=K-65536;X+=String.fromCharCode(55296|pe>>10,56320|pe&1023)}}return X},Wd=(v,_,T)=>(v>>>=0,v?Gd(Y,v,_,T):"");function Xd(v,_){v>>>=0,_>>>=0,_=me(_);var T=!0;ee(v,{name:_,fromWireType(P){var F=k[P>>>2>>>0],X=P+4,K;if(T)K=Wd(X,F,!0);else{K="";for(var $=0;$<F;++$)K+=String.fromCharCode(Y[X+$>>>0])}return fi(P),K},toWireType(P,F){F instanceof ArrayBuffer&&(F=new Uint8Array(F));var X,K=typeof F=="string";K||ArrayBuffer.isView(F)&&F.BYTES_PER_ELEMENT==1||U("Cannot pass non-string to std::string"),T&&K?X=Hd(F):X=F.length;var $=Uo(4+X+1),ae=$+4;if(k[$>>>2>>>0]=X,K)if(T)Vd(F,ae,X+1);else for(var pe=0;pe<X;++pe){var ye=F.charCodeAt(pe);ye>255&&(fi($),U("String has UTF-16 code units that do not fit in 8 bits")),Y[ae+pe>>>0]=ye}else Y.set(F,ae>>>0);return P!==null&&P.push(fi,$),$},readValueFromPointer:Oe,destructorFunction(P){fi(P)}})}var ou=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,qd=(v,_,T)=>{var P=v>>>1,F=au(w,P,_/2,T);if(F-P>16&&ou)return ou.decode(w.subarray(P>>>0,F>>>0));for(var X="",K=P;K<F;++K){var $=w[K>>>0];X+=String.fromCharCode($)}return X},$d=(v,_,T)=>{if(T??(T=2147483647),T<2)return 0;T-=2;for(var P=_,F=T<v.length*2?T/2:v.length,X=0;X<F;++X){var K=v.charCodeAt(X);x[_>>>1>>>0]=K,_+=2}return x[_>>>1>>>0]=0,_-P},Yd=v=>v.length*2,Zd=(v,_,T)=>{for(var P="",F=v>>>2,X=0;!(X>=_/4);X++){var K=k[F+X>>>0];if(!K&&!T)break;P+=String.fromCodePoint(K)}return P},Jd=(v,_,T)=>{if(_>>>=0,T??(T=2147483647),T<4)return 0;for(var P=_,F=P+T-4,X=0;X<v.length;++X){var K=v.codePointAt(X);if(K>65535&&X++,z[_>>>2>>>0]=K,_+=4,_+4>F)break}return z[_>>>2>>>0]=0,_-P},jd=v=>{for(var _=0,T=0;T<v.length;++T){var P=v.codePointAt(T);P>65535&&T++,_+=4}return _};function Kd(v,_,T){v>>>=0,_>>>=0,T>>>=0,T=me(T);var P,F,X;_===2?(P=qd,F=$d,X=Yd):(P=Zd,F=Jd,X=jd),ee(v,{name:T,fromWireType:K=>{var $=k[K>>>2>>>0],ae=P(K+4,$*_,!0);return fi(K),ae},toWireType:(K,$)=>{typeof $!="string"&&U(`Cannot pass non-string to C++ string type ${T}`);var ae=X($),pe=Uo(4+ae+_);return k[pe>>>2>>>0]=ae/_,F($,pe+4,ae+_),K!==null&&K.push(fi,pe),pe},readValueFromPointer:Oe,destructorFunction(K){fi(K)}})}function Qd(v,_,T,P,F,X){v>>>=0,_>>>=0,T>>>=0,P>>>=0,F>>>=0,X>>>=0,Ge[v]={name:me(_),rawConstructor:We(T,P),rawDestructor:We(F,X),fields:[]}}function ef(v,_,T,P,F,X,K,$,ae,pe){v>>>=0,_>>>=0,T>>>=0,P>>>=0,F>>>=0,X>>>=0,K>>>=0,$>>>=0,ae>>>=0,pe>>>=0,Ge[v].fields.push({fieldName:me(_),getterReturnType:T,getter:We(P,F),getterContext:X,setterArgumentType:K,setter:We($,ae),setterContext:pe})}var tf=function(v,_){v>>>=0,_>>>=0,_=me(_),ee(v,{isVoid:!0,name:_,fromWireType:()=>{},toWireType:(T,P)=>{}})};function nf(v,_){v>>>=0,_>>>=0,v=Jt.toValue(v),_=Jt.toValue(_),v.set(_)}var Io=[],rf=v=>{var _=Io.length;return Io.push(v),_},sf=(v,_)=>{for(var T=new Array(v),P=0;P<v;++P)T[P]=ru(k[_+P*4>>>2>>>0],`parameter ${P}`);return T},af=(v,_,T)=>{var P=[],F=v(P,T);return P.length&&(k[_>>>2>>>0]=Jt.toHandle(P)),F},of={},lu=v=>{var _=of[v];return _===void 0?me(v):_},lf=function(v,_,T){_>>>=0;var P=8,[F,...X]=sf(v,_),K=F.toWireType.bind(F),$=X.map(Ee=>Ee.readValueFromPointer.bind(Ee));v--;var ae=new Array(v),pe=(Ee,ze,He,Ye)=>{for(var tt=0,ot=0;ot<v;++ot)ae[ot]=$[ot](Ye+tt),tt+=P;var dt;switch(T){case 0:dt=Jt.toValue(Ee).apply(null,ae);break;case 2:dt=Reflect.construct(Jt.toValue(Ee),ae);break;case 3:dt=ae[0];break;case 1:dt=Jt.toValue(Ee)[lu(ze)](...ae);break}return af(K,He,dt)},ye=`methodCaller<(${X.map(Ee=>Ee.name)}) => ${F.name}>`;return rf(di(ye,pe))};function cf(v,_){return v>>>=0,_>>>=0,v=Jt.toValue(v),_=Jt.toValue(_),v==_}function uf(v,_){return v>>>=0,_>>>=0,v=Jt.toValue(v),_=Jt.toValue(_),Jt.toHandle(v[_])}function hf(v){v>>>=0,v>9&&(ir[v+1]+=1)}function df(v,_,T,P,F){return v>>>=0,_>>>=0,T>>>=0,P>>>=0,F>>>=0,Io[v](_,T,P,F)}function ff(v){return v>>>=0,Jt.toHandle(lu(v))}function pf(){return Jt.toHandle({})}function mf(v){v>>>=0;var _=Jt.toValue(v);De(_),Ro(v)}function gf(v,_,T){v>>>=0,_>>>=0,T>>>=0,v=Jt.toValue(v),_=Jt.toValue(_),T=Jt.toValue(T),v[_]=T}var vf=()=>4294901760,_f=(v,_)=>Math.ceil(v/_)*_,yf=v=>{var _=la.buffer.byteLength,T=(v-_+65535)/65536|0;try{return la.grow(T),Se(),1}catch{}};function xf(v){v>>>=0;var _=Y.length,T=vf();if(v>T)return!1;for(var P=1;P<=4;P*=2){var F=_*(1+.2/P);F=Math.min(F,v+100663296);var X=Math.min(T,_f(Math.max(v,F),65536)),K=yf(X);if(K)return!0}return!1}var Mf=(v,_)=>{if(rr)for(var T=v;T<v+_;T++){var P=Bt(T);P&&rr.set(P,T)}},rr,bf=v=>(rr||(rr=new WeakMap,Mf(0,Ss.length)),rr.get(v)||0),Lo=[],Sf=()=>Lo.length?Lo.pop():Ss.grow(1),Do=(v,_)=>Ss.set(v,_),cu=v=>{let _=v.length;return[_%128|128,_>>7,...v]},wf={i:127,p:127,j:126,f:125,d:124,e:111},uu=v=>cu(Array.from(v,_=>{var T=wf[_];return T})),Ef=(v,_)=>{var T=Uint8Array.of(0,97,115,109,1,0,0,0,1,...cu([1,96,...uu(_.slice(1)),...uu(_[0]==="v"?"":_[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),P=new WebAssembly.Module(T),F=new WebAssembly.Instance(P,{e:{f:v}}),X=F.exports.f;return X},hu=(v,_)=>{var T=bf(v);if(T)return T;var P=Sf();try{Do(P,v)}catch(X){if(!(X instanceof TypeError))throw X;var F=Ef(v,_);Do(P,F)}return rr.set(v,P),P},du=v=>{rr.delete(Bt(v)),Do(v,null),Lo.push(v)};if(sa(),et(),t.noExitRuntime&&(qe=t.noExitRuntime),t.print&&(m=t.print),t.printErr&&(b=t.printErr),t.wasmBinary&&(M=t.wasmBinary),t.arguments&&(l=t.arguments),t.thisProgram&&(c=t.thisProgram),t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();t.addFunction=hu,t.removeFunction=du;var fu,Uo,fi,Tf,Af,la,Ss;function Cf(v){fu=v.L,Uo=v.N,fi=v.O,Tf=la=v.J,Af=Ss=v.M}var Rf={q:fe,C:ce,l:Xe,x:Ne,F:Fe,i:Li,k:xn,a:Co,I:oa,D:Ad,A:Rd,z:Pd,w:Ld,c:Dd,j:Ud,n:Fd,d:Od,o:zd,E:Xd,s:Kd,m:Qd,h:ef,G:tf,r:nf,g:lf,b:Ro,p:cf,H:uf,y:hf,f:df,t:ff,u:pf,e:mf,v:gf,B:xf};function Pf(v){v=Object.assign({},v);var _=P=>F=>P(F)>>>0,T=P=>()=>P()>>>0;return v.L=_(v.L),v.N=_(v.N),v._emscripten_stack_alloc=_(v._emscripten_stack_alloc),v.emscripten_stack_get_current=T(v.emscripten_stack_get_current),v}function If(){we();function v(){t.calledRun=!0,!E&&(ke(),C?.(t),t.onRuntimeInitialized?.(),st())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),v()},1)):v()}var sr;return sr=await Ce(),If(),Q?e=t:e=new Promise((v,_)=>{C=v,I=_}),e}var cd=G_;var go=class extends cs{constructor(){super();let e=new _r;e.deleteAttribute("uv");let t=new yr({side:dn}),n=new yr,r=new lo(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Dt(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Dt(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Dt(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new Dt(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Dt(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let u=new Dt(e,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let h=new Dt(e,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let p=new Dt(e,gs(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);let d=new Dt(e,gs(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let g=new Dt(e,gs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let y=new Dt(e,gs(43));y.position.set(-.462,8.89,14.52),y.scale.set(4.38,5.441,.088),this.add(y);let f=new Dt(e,gs(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let m=new Dt(e,gs(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function gs(i){let e=new Hn;return e.color.setScalar(i),e}globalThis.solarCamera=function(i,e,t,{min:n=.4,max:r=4,low:s=-1.42,high:o=1.42,joint:a,pan:l,home:c}={}){let u=(L,C,I)=>Math.max(C,Math.min(L,I)),h=e.active,p=!1,d=null,g=null,y=0,f=1,m,b=()=>{let[L,C]=h.values();return L&&C?Math.hypot(L.x-C.x,L.y-C.y):0},M=()=>{p=!1,h.clear(),d=g=null,i.style.cursor="grab",t()};i.style.touchAction="none",i.style.cursor="grab",i.addEventListener("pointerdown",L=>{L.button===2||h.size>=2||(i.setPointerCapture(L.pointerId),h.set(L.pointerId,{x:L.clientX,y:L.clientY}),i.style.cursor="grabbing",h.size===2?(p=!0,g=d=null,y=b(),f=e.magnify):g={x:L.clientX,y:L.clientY,t:L.timeStamp})}),i.addEventListener("pointermove",L=>{let C=h.get(L.pointerId);if(!C)return;let I=L.clientX,N=L.clientY,Y=I-C.x,x=N-C.y;if(h.set(L.pointerId,{x:I,y:N}),p){if(h.size<2)return;if(y<12){y=b(),f=e.magnify;return}e.magnify=u(f*b()/y,n,r)}else{g&&Math.hypot(I-g.x,N-g.y)>6&&(g=d=null);let w=a?.();if(w&&w!=="camera"){let z=document.querySelector('[data-joint="'+w+'"]');z&&(z.value=String(+z.value+(Y-x)*.5),z.dispatchEvent(new Event("input",{bubbles:!0})))}else if(l&&(L.buttons===4||L.shiftKey||e.fixed))e.panX=u(e.panX+Y,-i.clientWidth*.75,i.clientWidth*.75),e.panY=u(e.panY+x,-i.clientHeight*.75,i.clientHeight*.75);else{let z=u(2.6/Math.max(1,i.clientWidth),.003,.007);e.yaw-=u(Y,-60,60)*z,e.pitch=u(e.pitch+u(x,-60,60)*z,s,o)}}t()});function E(L){h.delete(L.pointerId)&&(L.type==="pointerup"&&g&&!p&&L.timeStamp-g.t<230&&Math.hypot(L.clientX-g.x,L.clientY-g.y)<7?d&&L.timeStamp-d.t<300&&Math.hypot(g.x-d.x,g.y-d.y)<24?(c?.(),d=null):d=g:d=null,g=null,h.size||(p=!1,i.style.cursor="grab"),t())}for(let L of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(L,E);return window.addEventListener("blur",M),i.addEventListener("wheel",L=>{L.preventDefault(),e.wheeling=!0,clearTimeout(m),m=setTimeout(()=>{e.wheeling=!1,t()},140),e.magnify=u(e.magnify*Math.exp(-u(L.deltaY,-240,240)*.0012),n,r),t()},{passive:!1}),window.ResizeObserver?(e.observer=new ResizeObserver(()=>t()),e.observer.observe(i)):window.addEventListener("resize",t),e};function ud(i,e){let t={active:new Map,pending:0};function n(){t.pending||(t.pending=requestAnimationFrame(()=>{t.pending=0,e(t)}))}return t.home=()=>{Object.assign(t,{yaw:-.77,pitch:.92,magnify:1,panX:0,panY:0}),n()},t.home(),globalThis.solarCamera(i,t,n,{low:.18,high:1.55,min:.32,max:8,pan:!0,home:t.home}),i.addEventListener("keydown",r=>{r.key==="0"&&t.home(),["+","-"].includes(r.key)&&(t.magnify=Math.max(.32,Math.min(8,t.magnify*(r.key==="+"?1.2:.83)))),n()}),t}var Gn=i=>new G(...i),W_=new G(0,1,0),X_=2*Math.PI,hd=(i,e,t)=>Math.max(e,Math.min(i,t));function q_(i,e,t,n,r,s,o){let a=Rs(e,o),l=new Uint8Array(t*t),c=new Uint8Array(t*t),u=t/n;for(let[h,p,d]of a){if(p<=0){for(let g=0;g<l.length;g++)l[g]++;continue}c.fill(0);for(let{points:g,indices:y}of i){let f=new Float32Array(g.length);for(let m=0;m<g.length;m+=3)f[m]=(g[m]-g[m+1]*h/p-r)*u+t/2,f[m+1]=(g[m+2]-g[m+1]*d/p-s)*u+t/2;for(let m=0;m<y.length;m+=3){let b=3*y[m],M=3*y[m+1],E=3*y[m+2];f[b+1]>f[M+1]&&([b,M]=[M,b]),f[M+1]>f[E+1]&&([M,E]=[E,M]),f[b+1]>f[M+1]&&([b,M]=[M,b]);let L=f[b+1],C=f[M+1],I=f[E+1];if(!(I<=0||L>=t||L===I))for(let N=Math.max(0,Math.ceil(L-.5));N<Math.min(t,I-.5);N++){let Y=N+.5,x=Y<C?b:M,w=Y<C?M:E,z=f[b]+(Y-L)*(f[E]-f[b])/(I-L),k=f[x]+(Y-f[x+1])*(f[w]-f[x])/(f[w+1]-f[x+1]),H=Math.max(0,Math.ceil(Math.min(z,k)-.5)),Z=Math.min(t,Math.ceil(Math.max(z,k)-.5));H<Z&&c.fill(1,N*t+H,N*t+Z)}}}for(let g=0;g<l.length;g++)l[g]+=c[g]}return l}function wr(i,e=.34,t=.76){return new yr({color:i,roughness:e,metalness:t,side:vn})}function jc(i){for(let e of[...i.children])e.geometry?.dispose(),e.material?.dispose(),i.remove(e)}function Ji(i,e,t,n){let r=new Dt(e,t);return r.position.copy(Gn(n)),i.add(r),r}function Zi(i,e,t,n,r,s,o=48){let a=Gn(e),l=Gn(t),c=l.clone().sub(a),u=Ji(i,new qs(r,n,c.length(),o),wr(s),a.add(l).multiplyScalar(.5).toArray());return u.quaternion.setFromUnitVectors(W_,c.normalize()),u}function $_(i){let e=i.geometry,t=e.attributes.position.clone().applyMatrix4(i.matrixWorld).array;return{points:t,indices:e.index?.array||Uint32Array.from({length:t.length/3},(n,r)=>r),color:i.material.color}}function dd(i){let e=new cs,t=new os(-1,1,1,-1,.01,1e4),n,r;if(i.getContext("webgl2",{antialias:!0,preserveDrawingBuffer:!0})){n=new to({canvas:i,antialias:!0,preserveDrawingBuffer:!0});let he=new go,Re=new ls(n);e.environment=Re.fromScene(he,.04).texture,he.dispose(),Re.dispose(),e.environmentIntensity=.75,n.toneMapping=Fc,n.toneMappingExposure=1.04}else r=i.getContext("2d");let s=new ao(16775404,9008482,.9),o=new Js(16770747,3),a=new Js(13891327,2.4);a.position.set(-1,1,-2);let l=new oi,c=new oi,u=new oi;e.add(l,c,u,s,o,a);let h=document.createElement("canvas");h.width=h.height=512;let p=new Xs(h);p.colorSpace=Un;let d=new Hn({map:p,side:vn,toneMapped:!1}),g=wr(8873025),y,f,m,b=!1,M=document.createElement("canvas"),E=M.getContext("2d"),L=i.clientWidth<500?1152:1536;M.width=M.height=L;let C=new Xs(M);C.colorSpace=Un,C.anisotropy=4;let I=Ji(e,new as(1,1),new Hn({map:C,toneMapped:!1,side:vn}),[0,0,0]);I.rotation.x=-Math.PI/2,e.background=new _t(1449504);let N=ud(i,ge),Y,x,w,z="scene",k=[],H=new G,Z=150,V,ne,Q,Se,we=!1,ke,st=12683846,ut=1516327;function oe(he,Re,Me){Y=he,x=Re,ke=Me,jc(l);let Le=new pn;Le.setAttribute("position",new _n(Re.points,3)),Le.setIndex(new _n(Re.indices,1));let Ce=Le.toNonIndexed();Ce.computeVertexNormals(),Le.dispose();let nt=new _t(Me),O=[],St=Ce.attributes.position;for(let Je=0;Je<St.count;Je+=3){let qe=[Je,Je+1,Je+2].every(S=>Math.hypot(St.getY(S),St.getZ(S))>he.radius*.998)||[Je,Je+1,Je+2].every(S=>Math.abs(St.getX(S))>he.length/2-.001)||[Je,Je+1,Je+2].every(S=>St.getY(S)<.001),R=nt.clone().multiplyScalar(qe?1.38:.055);for(let S=0;S<3;S++)O.push(R.r,R.g,R.b)}Ce.setAttribute("color",new Wt(O,3));let ht=wr(16777215,.34,.54);ht.vertexColors=!0,ht.envMapIntensity=.48,Ji(l,Ce,ht,[0,0,0]);let Qe=he.radius,Ze=he.length/2;for(let Je of[-1,1]){let qe=Ji(l,new Ys(Qe*.29,Qe*.014,8,42),wr(st),[Je*(Ze+.025),Qe*.435,0]);qe.rotation.y=Math.PI/2;for(let R=0;R<12;R++){let S=X_*R/12,q=se=>[Je*(Ze+.04),Qe*(.435+se*Math.cos(S)),Qe*se*Math.sin(S)];Zi(l,q(.325),q(.38),Qe*.009,Qe*.009,st,6)}Zi(l,[Je*Ze,Qe*.435,0],[Je*(Ze+.065),Qe*.435,0],Qe*.14,Qe*.14,st,32);for(let[R,S,q]of[[.06,.08,st],[.17,.022,15977348]]){let se=Je*(Ze-Qe*R),fe=new qs(Qe*1.013,Qe*1.013,S*Qe,80,1,!1,-Math.PI/2,Math.PI);Ji(l,fe,wr(q,.25),[se,0,0]).rotation.set(-Math.PI/2,0,Math.PI/2)}}}function le(he,Re,Me,Le){(Re!==x||ke!==Le.finish)&&oe(he,Re,Le.finish),w=Me,w.references=Le.references,z=Le.view,N.fixed=z==="shadow"||z==="sun",we=Le.explode,jc(c),jc(u);let Ce=he.radius,nt=he.length,O=[[1,0,0],[0,1,0],[0,0,1]].map(ve=>Gn(Me.forward(ve)));l.quaternion.setFromRotationMatrix(new kt().makeBasis(...O));let St=O[0].y>=0?-1:1,ht=Math.min(...[0,1].map(ve=>ve*O[1].y))-Math.abs(O[2].y),Qe=JSON.stringify([Le.receiver,O,nt]);if(b=Le.follow,m!==Qe&&(f&&e.remove(f),y?.dispose(),f=null,y=mo(Le.receiver,he,Me),m=Qe,y)){let ve=Xe=>Me.inverse(Xe);(y.vertices.some(Xe=>{let[me,it,U]=ve(Xe);return Math.abs(me)<nt/2&&it>=0&&Math.hypot(it,U)<Ce})||Le.receiver.r<=Ce&&["coax","spiral"].includes(Le.receiver.kind))&&(y.warning="Posible intersecci\xF3n con el cuerpo. Revisa las holguras."),f=new Dt(y.g,[d,g]),e.add(f),g.color.set({Cer\u00E1mica:15851448,Lat\u00F3n:12158786,Madera:7815977,Aluminio:8426388}[Le.receiver.material]),g.transparent=d.transparent=Le.receiver.finish==="Transl\xFAcido",g.opacity=d.opacity=g.transparent?.65:1,g.roughness=Le.receiver.finish==="Mate"?.84:.32,g.metalness=Le.receiver.material==="Cer\xE1mica"?.05:.52}let Ze=Math.max(y?1-y.minY:0,Math.abs(O[0].y)*nt/2+Ce*(1.55-ht))+Le.lift;ne=new G(0,Ze,0),l.position.copy(ne),f&&f.position.copy(ne),we&&(l.position.y+=Ce*1.25);let Je=ne.clone().addScaledVector(O[0],St*nt/2).addScaledVector(O[1],Ce*.38),qe=Je.clone().addScaledVector(O[0],St*Ce*.55),R=ve=>[qe.x,ve,qe.z];Zi(c,R(0),R(Ce*.15),Ce*1.12,Ce*1.12,ut),Zi(c,R(Ce*.15),R(Ce*.19),Ce*1.1,Ce*1.08,st),Zi(c,R(Ce*.19),R(Ce*.32),Ce*1.07,Ce*.91,2699571),Zi(c,R(Ce*.32),R(Ce*.4),Ce*.42,Ce*.34,st),Zi(c,R(Ce*.4),R(qe.y),Ce*.24,Ce*.14,ut),Zi(c,Je.toArray(),qe.toArray(),Ce*.22,Ce*.24,st),Ji(c,new $s(Ce*.28,32,18),wr(st,.22),qe.toArray());let S=Ji(c,new Ys(Ce*.74,.19,8,72),wr(st),R(Ce*.325));if(S.rotation.x=Math.PI/2,o.position.copy(Gn(Me.world)).multiplyScalar(200),o.intensity=Me.alt>0?3.5:0,e.updateMatrixWorld(!0),k=[...l.children,...c.children].map($_),f){let ve=f.geometry.attributes.position.clone().applyMatrix4(f.matrixWorld).array;k.push({points:ve,indices:f.geometry.index.array,color:g.color,wall:!0}),ad(y,k,Me,ne,h,Le.fast),p.needsUpdate=!0}let q=Gn(Me.world),se=ve=>ve.clone().addScaledVector(q,-ve.y/q.y);V=Me.alt>.5?se(ne):new G;let fe=new ti;for(let ve of[ne,V,new G,qe])fe.expandByPoint(ve);let ce=new ti;for(let ve of[-nt/2,nt/2])for(let Te of[-Ce,Ce]){let Xe=ne.clone().addScaledVector(O[0],ve).addScaledVector(O[2],Te);fe.expandByPoint(Xe),fe.expandByPoint(Xe.clone().addScaledVector(O[1],Ce)),Me.alt>2&&ce.expandByPoint(se(Xe))}Me.alt>2&&fe.union(ce),H=fe.getCenter(new G);let Ge=fe.getSize(new G);if(Z=Math.max(Ge.x,Ge.z,Ge.y,nt)*1.09,z==="detail"&&(H=ne.clone().addScaledVector(O[1],Ce*.4),Z=nt*1.1),z==="shadow"&&Me.alt>2){H=V.clone();let ve=ce.getSize(new G);Z=Math.max(ve.x,ve.z,Ce*2)*1.12}if(Se=H.clone(),Se.y=0,Q=Z*2.45,z==="scene"&&(H=ne.clone().multiplyScalar(.5),Z=Math.max(nt*2,Ze*2),Se=H.clone(),Se.y=0,Q=Math.max(Z*3.2,...Me.references.filter(ve=>ve.alt>=12).map(ve=>2.35*(Ze+nt/2+Ce)/ve.world[1]))),z==="scene"&&b&&!f&&Me.alt>0&&(Se.copy(V).multiplyScalar(.5),Se.y=0,Q=Math.max(Q,2.4*V.length()+nt*2),Z=Math.max(Z,V.length())),z==="scene"&&f&&(Q=Math.max(Q,Math.max(...y.vertices.map(ve=>Gn(ve).length()))*3)),Le.rays&&Me.alt>0&&!we){let ve=0,Te=0;for(let Xe of he.cells){let me=ar(he,Xe,Me.local);if(me.open?ve>=16:Te>=5)continue;me.open?ve++:Te++;let it=ne.clone().add(Gn(Me.forward([Xe.x,0,Xe.z]))),U=me.open&&y?.trace(it.clone().sub(ne),q.clone().negate()),Ie=U?U.point.clone().add(ne):me.open?se(it):it,ee=it.clone().addScaledVector(q,me.open?Ce*2.35:me.end/Math.max(.001,Me.local[1])),de=new ro(new pn().setFromPoints([ee,Ie]),new Ws({color:me.open?16760392:16736328,transparent:!0,opacity:.8,depthTest:!1}));de.renderOrder=5,u.add(de),me.open&&Ji(u,new $s(.31,8,6),new Hn({color:16757557}),Ie)}}let Oe=Le.fast?1:7,ct=Me.alt>0?q_(k,Me.world,L,Q,Se.x,Se.z,Oe):null,_e=E.createImageData(L,L),be=_e.data,Ue=327;for(let ve=0;ve<L*L;ve++){let Te=ve%L/L-.5,Xe=Math.floor(ve/L)/L-.5;Ue=Ue*16807%2147483647;let me=(Ue/2147483647*7-3.5)*hd((.5-Math.max(Math.abs(Te),Math.abs(Xe)))*22,0,1),it=ct?1-ct[ve]/Oe:0,U=(ct?1:0)+hd((.5-Math.max(Math.abs(Te),Math.abs(Xe)))*22,0,1)*(it-(ct?1:0)+.012*Math.sin(75*Te+12*Xe));be[4*ve]=38+190*U+me,be[4*ve+1]=42+171*U+me,be[4*ve+2]=41+143*U+me,be[4*ve+3]=255}return E.putImageData(_e,0,0),C.wrapS=C.wrapT=bi,I.position.copy(Se),I.scale.set(Q,Q,1),e.background.set(Me.alt>0?14996920:2501161),C.needsUpdate=!0,ge(),{receptor:y,height:Ze,check:y&&!Le.fast?ms(y,he,Me):null}}function ge(){if(!Y||!i.clientWidth||!i.clientHeight)return;if(z==="flat"&&y){let q=document.getElementById("unfold");q.width=h.width,q.height=h.height,q.getContext("2d").drawImage(h,0,0),q.style.aspectRatio=y.width+"/"+y.height;return}let he=i.clientWidth,Re=i.clientHeight,Me=he/Re,{yaw:Le,pitch:Ce}=N,nt=new G(Math.sin(Le)*Math.cos(Ce),Math.sin(Ce),Math.cos(Le)*Math.cos(Ce));z==="shadow"&&nt.set(0,1,1e-5),z==="sun"&&(nt=Gn(w.world)),I.visible=z!=="sun",t.up.set(0,1,0),z==="shadow"&&t.up.set(...Y.seasonal?[-1,0,0]:[0,0,-1]),t.position.copy(H).addScaledVector(nt,Z*3),t.lookAt(H),t.updateMatrixWorld();let O=new ti,St=new G,ht=Gn(w.world),Qe=q=>O.expandByPoint(q.clone().applyMatrix4(t.matrixWorldInverse));for(let q of k.slice(0,z==="detail"||z==="shadow"?1:k.length)){let se=q.points;for(let fe=0;fe<se.length;fe+=3)St.fromArray(se,fe),z!=="shadow"&&Qe(St),z==="shadow"&&w.alt>2&&Qe(St.addScaledVector(ht,-St.y/ht.y))}if(z==="scene"&&!f)for(let q of b?[w]:w.references.slice(0,1)){if(q.alt<=(b?0:12))continue;let se=Gn(q.world),fe=k[0].points;for(let ce=0;ce<fe.length;ce+=3)St.fromArray(fe,ce),Qe(St.addScaledVector(se,-St.y/Math.max(se.y,.045)))}O.isEmpty()&&Qe(H);let Ze=O.getSize(new G),Je=O.getCenter(new G),qe=Math.max(Y.radius*1.6,Ze.x/Me,Ze.y)*1.09/N.magnify,R=Je.x-N.panX*qe/Re,S=Je.y+N.panY*qe/Re;if(Object.assign(t,{left:R-qe*Me/2,right:R+qe*Me/2,top:S+qe/2,bottom:S-qe/2}),t.updateProjectionMatrix(),t.updateMatrixWorld(),f&&(f.visible=z!=="shadow"),l.visible=c.visible=z!=="shadow",u.visible=z==="scene",n)n.setPixelRatio(N.active.size?1:Math.min(devicePixelRatio,2)),n.setSize(he,Re,!1),n.render(e,t);else{i.width=he,i.height=Re;let q=be=>{let Ue=be.project(t);return[(1+Ue.x)*he/2,(1-Ue.y)*Re/2,Ue.z]},se=(be,Ue)=>q(Se.clone().add(new G(be,0,Ue))),[fe,ce]=se(-Q/2,-Q/2),[Ge,De]=se(Q/2,-Q/2),[Oe,ct]=se(-Q/2,Q/2);if(r.fillStyle=w.alt>0?"#e4d5b8":"#262a29",r.fillRect(0,0,he,Re),r.save(),r.setTransform(Ge-fe,De-ce,Oe-fe,ct-ce,fe,ce),I.visible&&r.drawImage(M,0,0,1,1),r.restore(),z==="shadow")return;let _e=[];for(let{points:be,indices:Ue,color:ve,wall:Te}of k){let Xe=[];for(let me=0;me<be.length;me+=3)Xe.push(q(new G().fromArray(be,me)));for(let me=0;me<Ue.length;me+=3){let[it,U,Ie]=[Xe[Ue[me]],Xe[Ue[me+1]],Xe[Ue[me+2]]];if((U[0]-it[0])*(Ie[1]-it[1])>(Ie[0]-it[0])*(U[1]-it[1]))continue;let ee=new Mi(...[0,1,2].map(de=>new G().fromArray(be,Ue[me+de]*3))).getNormal(new G);if(Te&&me<y.inner.length*3){let de=y.g.attributes.uv,Ne=[Ue[me],Ue[me+1],Ue[me+2]].map(Fe=>[de.getX(Fe)*512,(1-de.getY(Fe))*512]);_e.push([it,U,Ie,it[2]+U[2]+Ie[2],Ne]);continue}_e.push([it,U,Ie,it[2]+U[2]+Ie[2],(be===k[0].points?new _t(ke):ve.clone()).multiplyScalar(.45+Math.max(0,ee.dot(Gn(w.world)))).getStyle()])}}for(let[be,Ue,ve,,Te]of _e.sort((Xe,me)=>me[3]-Xe[3])){if(Array.isArray(Te)){let Ne=function(Mt){let Zt=((Ue[Mt]-be[Mt])*(ee-me)-(ve[Mt]-be[Mt])*(U-me))/de,yt=((ve[Mt]-be[Mt])*(it-Xe)-(Ue[Mt]-be[Mt])*(Ie-Xe))/de;return[Zt,yt,be[Mt]-Zt*Xe-yt*me]},[[Xe,me],[it,U],[Ie,ee]]=Te,de=(it-Xe)*(ee-me)-(Ie-Xe)*(U-me),Fe=Ne(0),vt=Ne(1);r.save(),r.beginPath(),r.moveTo(be[0],be[1]),r.lineTo(Ue[0],Ue[1]),r.lineTo(ve[0],ve[1]),r.closePath(),r.clip(),r.setTransform(Fe[0],vt[0],Fe[1],vt[1],Fe[2],vt[2]),r.drawImage(h,0,0),r.restore();continue}r.fillStyle=r.strokeStyle=Te,r.lineWidth=.55,r.beginPath(),r.moveTo(...be.slice(0,2)),r.lineTo(...Ue.slice(0,2)),r.lineTo(...ve.slice(0,2)),r.closePath(),r.fill(),r.stroke()}if(u.visible)for(let be of u.children.filter(Ue=>Ue.isLine)){let Ue=be.geometry.attributes.position;r.strokeStyle=be.material.color.getStyle(),r.beginPath();for(let ve=0;ve<2;ve++)r.lineTo(...q(new G().fromBufferAttribute(Ue,ve)).slice(0,2));r.stroke()}}}return{update:le,state:N,draw:ge,webgl:!!n,get receiver(){return y},surface:h}}var fd=["Hora en la sombra","Elige Aplicar 10:00 \u2013 16:00. Con intervalos de 20 minutos se tallan 19 estados, incluidos ambos extremos. La hora central es 13:00 solar. Selecciona Sombra y compara las 12:00, las 12:10 y las 12:20. Las transiciones pueden perder segmentos.","Declinaci\xF3n de dise\xF1o fija la \xE9poca de tallado. Aplicar 10:00 \u2013 16:00 la toma de la fecha elegida, restablece la ranura proporcional al di\xE1metro y ajusta la inclinaci\xF3n entre el centro y los extremos. Ajustar a la fecha mueve solo el soporte. Un cambio de estaci\xF3n puede exigir otra pieza. Para personalizar la ventana usa centro \xB1 (estados \u2212 1) \xD7 intervalo / 2. Admite un m\xE1ximo de ocho horas. Los estados son impares. Para hacer m\xE1s peque\xF1o el cuerpo prueba Optimizar tama\xF1o e intervalo. Compara di\xE1metros y ranuras conservando el horario, penaliza intervalos largos y tabiques inferiores a 0,35 mm quedan excluidos. Verifica la propuesta con Evaluar dise\xF1o.","Si aparecen cifras incompletas, pausa en una hora tallada y comprueba la declinaci\xF3n. En el v\xEDdeo de Mojoptix (13 min 30 s) la mesa recibe el dibujo dentro de la sombra. Empieza con la mesa y compara despu\xE9s con Eclipse."];var pd=["Secuencia de luz","Usa el ejemplo del sol o carga un v\xEDdeo local. Se extrae una muestra del centro de cada tramo del clip y se convierte en una matriz de 24 \xD7 16 celdas con umbral de luminancia del 50 %. El eje temporal de reproducci\xF3n es la hora solar.","Para empezar configura cinco estados y un clip con un c\xEDrculo blanco que cruza un fondo negro. Compara el primer y \xFAltimo estado. Si cambias la cantidad de estados tras importar, se reutilizan las muestras m\xE1s cercanas. Vuelve a importar para muestrear el original. Guarda JSON para conservar las matrices.","Si la secuencia salta, reduce la duraci\xF3n o usa menos movimiento entre muestras. La velocidad de Play cambia el tiempo de ensayo, no los canales."];var md=["Im\xE1genes por orientaci\xF3n","Selecciona im\xE1genes en el orden de lectura. El navegador ajusta cada una a 24 \xD7 16 celdas sin deformarla y a\xF1ade fondo negro. La luz pasa por las zonas claras. Una silueta simple da mejor resultado que una fotograf\xEDa con tonos medios.","Prueba tres estados y tres im\xE1genes de luna creciente, llena y menguante. Compara sus contornos en Sombra. Si se repiten dibujos, comprueba el n\xFAmero de originales. Si se mezclan, aumenta el intervalo o reduce el ancho de ranura. Conserva los originales aparte del JSON.","Si el contorno desaparece, prueba una imagen binaria sin transparencias. A\xEDsla una celda con la inspecci\xF3n y observa qu\xE9 estado la ilumina."];var gd=["Versos que aparecen al Sol","Escribe un verso por l\xEDnea, hasta 18 caracteres. Cada l\xEDnea se rasteriza en 14 filas. Cuando se acaban los versos, el ciclo vuelve al primero. La tipograf\xEDa y la longitud del verso m\xE1s largo determinan el tama\xF1o de la matriz.","Prueba tres l\xEDneas cortas con tres estados. Avanza por los botones horarios y comprueba los huecos de las letras en Sombra. Si desaparecen trazos finos, compara Serif y Sans, reduce el texto o ampl\xEDa el di\xE1metro. Revisa las letras tras exportar, especialmente sus centros.","Si dos letras se unen, acorta el verso y comprueba los blancos entre trazos antes de fabricar. Compara los extremos del programa."];var vd=["Estaciones y declinaci\xF3n","En este taller el cuerpo gira 90\xB0 para seleccionar por declinaci\xF3n. Comprueba los accesos de marzo, junio, septiembre y diciembre al mediod\xEDa solar. Los tres motivos representan aproximadamente \u221223\xB0, 0\xB0 y +23\xB0. La misma declinaci\xF3n puede repetirse en dos fechas.","Prueba junio y diciembre en Zaragoza y despu\xE9s en Buenos Aires. La altura cambia con la latitud y la estaci\xF3n. La gr\xE1fica compara el motivo estacional a lo largo del d\xEDa, aunque la referencia de lectura es el mediod\xEDa. Para calibrar, nivela la mesa y comprueba el motivo de un equinoccio.","Si dos fechas dan una lectura parecida, compara sus declinaciones a la misma hora solar. Cerca del solsticio la declinaci\xF3n var\xEDa lentamente."];var Y_={digital:fd,video:pd,picture:md,poem:gd,calendar:vd};function _d(i,e,t){let[n,r,s,o]=Y_[e];i.querySelector("h2").textContent=t+" \xB7 Manual",i.querySelector("ol").insertAdjacentHTML("beforebegin",`<div class="folio"><em>${t}\u3000 /\u3000 Cuaderno de campo</em><strong>${n}</strong>${SunIdentity.icon(e)}\u300001 \xB7 Luz\u3000 02 \xB7 Ajuste\u3000 03 \xB7 Lectura</div>
 <h3>01\u3000Principio de funcionamiento</h3><p>${{digital:"Cada punto de una cifra recibe luz a trav\xE9s de uno o varios conductos oblicuos. La salida com\xFAn hace de p\xEDxel. Para una profundidad y, el centro del canal se desplaza y \xB7 tan \u03B8. Dos instantes separados 20 min difieren 5\xB0 en \xE1ngulo horario. Si sus t\xFAneles se comunican puede aparecer una cifra fantasma. El conjunto doble repite el barrido tras un giro polar de 90\xB0 y muestra dos bancos simult\xE1neos. Lee el izquierdo antes del giro y el derecho despu\xE9s. Full Day conserva una orientaci\xF3n fija y pierde contraste al acercarse a los extremos.",video:"Una animaci\xF3n solar codifica el tiempo en direcciones. El fotograma k corresponde al \xE1ngulo horario H\u2080 + k \u0394t / 4 en grados, con \u0394t en minutos. Los p\xEDxeles blancos de cada instante abren t\xFAneles. Si la distancia entre centros a la entrada es menor que el ancho de ranura, los fotogramas se mezclan. La velocidad aparente real depende del Sol.",picture:"Se umbraliza la luminancia. Cada celda blanca pide un rayo que una su salida con el Sol a la hora asignada. La uni\xF3n de las perforaciones forma un s\xF3lido \xFAnico. Al alejar la pantalla, la penumbra del disco solar crece aproximadamente 0,0093 mm por mm de distancia. Prueba siluetas de bordes anchos.",poem:"Los glifos se rasterizan en una matriz. Las columnas quedan separadas por tabiques y cada fila selecciona luz seg\xFAn la pendiente del conducto. Un trazo de un p\xEDxel puede desaparecer por suciedad o subexposici\xF3n. Deja una celda oscura entre letras y comprueba el centro y ambos extremos del verso.",calendar:"La rotaci\xF3n de un cuarto de vuelta cambia la selecci\xF3n horaria por selecci\xF3n de declinaci\xF3n. Al mediod\xEDa solar se comparan tres direcciones pr\xF3ximas a \u221223,44\xB0, 0\xB0 y +23,44\xB0. Dos d\xEDas con declinaci\xF3n semejante no se distinguen. En el hemisferio sur se invierte la interpretaci\xF3n estacional."}[e]}</p><h3>02\u3000Ajuste y ensayo</h3><p>${r}</p><p>${s}</p><p><strong>Comprobaci\xF3n</strong> \xB7 ${o}</p>
 <details><summary>Manual general de SunMagic</summary>
 <p>Elige el instrumento en la barra superior. Ajusta la ubicaci\xF3n y la fecha, pulsa Play y pausa para inspeccionar una hora. Seguir sombra adapta el encuadre. Desact\xEDvalo para mantener la c\xE1mara fija. Cambia de instrumento despu\xE9s de guardar el dise\xF1o.</p>
 <label>Hora solar del ejemplo <b id="solarExample">12 h \xB7 0\xB0</b><input type="range" min="6" max="18" value="12" step=".5" id="hourDemo"></label>
 <svg viewBox="0 0 300 94" aria-label="\xC1ngulo horario respecto al mediod\xEDa"><path d="M66 88a84 84 0 0 1 168 0M150 4V88" stroke="#74938b" fill="none"/><g id="demoRay" stroke="#efbd72"><path d="M150 88V12" stroke-width="2"/><circle cx="150" cy="12" r="6" fill="#efbd72"/></g></svg>
 <p>Cada hora desplaza el \xE1ngulo horario 15\xB0. El esquema muestra ese \xE1ngulo, no la altura sobre el horizonte.</p>
 <h3>Elegir una superficie</h3><p>Empieza sin pared. Eclipse sigue el eje del gnomon y mantiene el radio transversal. \xC1gora es una pared vertical curva. El plano sirve para una direcci\xF3n concreta. La esfera es c\xF3ncava en dos ejes y Nautilus aumenta el radio a lo largo del arco. Una apertura excesiva puede tapar el Sol. Prueba primero 135\xB0.</p>
 <p>Regula la elevaci\xF3n para dejar sitio bajo el cuerpo y revisa el m\xEDnimo autom\xE1tico. Compara los rayos interceptados y el mapa desplegado en varias horas. El optimizador usa muestras y no comprueba el anclaje mec\xE1nico. El SVG representa coordenadas de superficie, aproximadas en esfera y espiral. Exporta la pared aparte y dise\xF1a sus fijaciones. El acabado es visual.</p></details>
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
 <h3>Fabricaci\xF3n y control</h3><p>Guarda JSON. Exporta el cuerpo en STL, STEP facetado u OpenSCAD en mil\xEDmetros. El visor usa una representaci\xF3n simplificada del pedestal. Verifica los ajustes del expediente antes de mecanizar. Fabrica primero una secci\xF3n de prueba en material opaco, sin soportes atrapados en los canales. Mide los tabiques y comprueba la limpieza de las salidas. Monta sobre una mesa mate nivelada y alinea el eje de referencia con el meridiano geogr\xE1fico. Comprueba la lectura central y dos laterales antes de fijar la orientaci\xF3n.</p>`),i.querySelector("#hourDemo").oninput=a=>{let l=Number(a.target.value),c=(l-12)*15;i.querySelector("#demoRay").setAttribute("transform","rotate("+c+" 150 88)"),i.querySelector("#solarExample").textContent=l+" h \xB7 "+c+"\xB0"}}var j=i=>document.getElementById(i),ia=i=>document.querySelector(i),Tn=i=>[Math.floor(i/60),i%60].map(e=>String(e).padStart(2,"0")).join(":"),yd=i=>Math.round(i*100)+" %",Z_=[[41.65,-.89,"Europe/Madrid"],[40.42,-3.7,"Europe/Madrid"],[-.18,-78.47,"America/Guayaquil"],[-34.6,-58.38,"America/Argentina/Buenos_Aires"],[-33.87,151.21,"Australia/Sydney"]],J_=["75557","26227","71747","71717","55711","74717","74757","71111","75757","75717","01010"];function j_(i){return Array.from({length:5},(e,t)=>Array.from(i).flatMap(n=>{let r=J_[n===":"?10:+n][t];return n===":"?[+r,0]:[r>>2,r>>1&1,r&1,0]}).slice(0,-1))}function _s(i,e,t,n){let r=document.createElement("canvas");r.width=e,r.height=t;let s=r.getContext("2d");s.font="bold "+(t-1)+"px "+(n==="Serif"?"Georgia":"Arial"),s.textAlign="center",s.textBaseline="middle",s.fillText(i,e/2,t/2,e-1);let o=s.getImageData(0,0,e,t).data;return Array.from({length:t},(a,l)=>Array.from({length:e},(c,u)=>+(o[4*(l*e+u)+3]>85)))}var Md={digital:{name:"SunDigital",intro:"Dise\xF1a un reloj de luz y comprueba la separaci\xF3n entre cifras.",frames:i=>i.map(e=>j("font").value==="Digital"?j_(Tn(e)):_s(Tn(e),31,13,j("font").value))},...window.solarModules},bd=!!window.solarModules,Yt=Object.prototype.hasOwnProperty.call(Md,location.hash.slice(1))?location.hash.slice(1):"digital",Ar=Md[Yt];SunIdentity.mount(Yt,!1);document.title=Ar.name+" \xB7 Taller solar";var Ri=Yt==="calendar",Ot=i=>Number(j(i).value),Sd=new URL(".",document.currentScript.src);j("old").href=new URL(bd?"laminas.html":"sundigital/laminas.html",Sd)+location.hash;ia(".intro").textContent=Ar.intro;j("date").value=new Date().toISOString().slice(0,10);j("trim").value=Ri?0:Nt(j("date").value).toFixed(2);j("fontLabel").hidden=!["digital","poem"].includes(Yt);Ar.setup?.({$:j,letters:_s,refresh:()=>Rn(!1)});Ri&&(j("trim").value=0,j("trim").disabled=!0,j("align").hidden=!0);j("designLabel").hidden=Yt!=="digital";Yt==="digital"?(j("designDelta").value=j("trim").value,j("trim").value=Ui(Ot("designDelta"),180).toFixed(2),j("center").value="13:00",j("count").value=19,j("width").value=.66):j("fit").hidden=!0;bd||(j("brand").href="/sunmagic/",ia("#brand span").textContent="SunMagic");Yt!=="digital"&&(j("width").value=Ri?.64:.52);bu(Yt);jh();nd();var Qc=[...document.querySelectorAll("input:not([type=file]):not([type=range]),select,textarea")].filter(i=>i.id),So=()=>Object.fromEntries(Qc.map(i=>[i.id,i.value])),Kc=So(),wd="sunmagic.3."+Yt;function Er(i){for(let e of Qc)typeof i?.[e.id]=="string"&&(e.value=i[e.id])}var K_=["lat","lon","city","zone","date","locality","elev"];try{let i=JSON.parse(localStorage.getItem(wd));i&&!i.designDelta&&(j("designDelta").value=0),Er(i),Er(JSON.parse(localStorage.getItem("solar.place.3")))}catch{}var $n=dd(j("scene"));j("render").textContent=$n.webgl?"WebGL 2":"Canvas 3D";var Ct,vo=0,eu=[],na,Et,Ai,vs,Fn,ft,Wn,An,_o,yo,Zn=!1,Cn=-1,Ci="scene",ui=0,xd="",Xn,xo,ys=i=>j(i).getAttribute("aria-pressed")==="true",Yn=(i,e)=>j(i).setAttribute("aria-pressed",String(e));function ri(){clearTimeout(_o),_o=null,j("play").textContent="\u25B6 Simular"}function ra(){cancelAnimationFrame(yo),yo=null,Yn("spin",!1)}function tu(i){Zn=!1,vo++,ri(),j("status").hidden=!1,j("status").textContent=i,j("scene").hidden=!0;for(let e of["play","export","audit","block","save","auto","minute"])j(e).disabled=!0}var ji=()=>j("program")?.value==="dual",wo=()=>({m:Et,mesh:Ai,frames:vs,times:ji()&&ft?[...ft.slice(0,-1),...ft.map(i=>i+360)]:ft,position:ii,target:xs,lib:na,sun:Xn,viewer:$n,valid:Zn,minute:An,mode:Yt,center:Fn,step:Wn});Kh(wo,Rn,Tr,ms);var Q_=id(wo,Tr),ey=Su(Yt,wo,Rn);function Rn(i=!0){if(na){j("fit").disabled=!1,ui++,ri(),clearTimeout(xo),j("report").textContent="";try{if(Qc.some(n=>!["col","row"].includes(n.id)&&!n.checkValidity()))throw Error("Revisa los valores y l\xEDmites del dise\xF1o.");Fn=j("center").valueAsNumber/6e4,Wn=parseInt(j("interval").value);let e=Ot("count");if(!Number.isInteger(Fn)||!e||!Wn||e%2===0||e>97||e<3||(e-1)*Wn>(j("program")?.value==="full"?680:480))throw Error("Elige un n\xFAmero impar de estados y un m\xE1ximo de ocho horas.");if(Ri&&(e!==3||Fn!==720||Wn!==30))throw Error("Par\xE1metros de calendario incorrectos.");if(ft=Array.from({length:e},(n,r)=>Fn+(r-(e-1)/2)*Wn),ft[0]<0||ft[e-1]>=1440)throw Error("La ventana debe caber en el d\xEDa solar.");if(Cs(j("date").value,Fn,Ot("lon"),j("zone").value),vs=Mu(Ar.frames(ft,{$:j,letters:_s,clock:Tn,declination:Nt}),Yt,ft,_s),ji()){let n=Ar.frames(ft.map(r=>r+360),{$:j,letters:_s,clock:Tn,declination:Nt});if(j("resolution").value!=="native")throw Error("El modo doble usa la matriz original para mantener los dos bancos alineados.");vs=vs.map((r,s)=>r.map((o,a)=>[...o,0,0,...n[s][a]]))}let t=JSON.stringify([vs,Ot("diam"),Ot("width"),Wn,Cn,Ot("ratio"),Ot("designDelta")]);if(t!==xd){let n=Bo(vs,Ot("diam")/2,Ot("width"),Wn,Ri,Cn);Yt==="digital"&&zo(n,Ot("designDelta"),Wn),n.seasonal=Ri;let r=Ot("ratio")/100;n.axial*=r,n.slot*=r,n.length=n.cols*n.axial+n.radius*.44;for(let s of n.columns)s.x*=r;for(let s of n.cells)s.x*=r;if(n.width>=n.pitch*.96)throw Error("Las ranuras se unen en la salida. Reduce su anchura o aumenta el di\xE1metro.");if(n.columns.reduce((s,o)=>s+o.cuts.length,0)>8500)throw Error("M\xE1s de 8500 conductos. Reduce los estados o la resoluci\xF3n.");Ai=gu(na,n),Et=n,xd=t}for(let[n,r]of[["col",Et.cols],["row",Et.rows]])j(n).max=r,j(n).value=Math.max(1,Math.min(r,Math.round(Ot(n))||1));Ct=vu(Ot("lat"),Nt(j("date").value)),j("minute").min=Ct.start,j("minute").max=Ct.end,j("rise").textContent=Ct.kind==="normal"?"\u2191 "+Tn(Ct.start):Ct.kind==="day"?"D\xEDa polar":"Noche polar",j("set").textContent=(Ct.kind==="normal"?"\u2193 ":"")+Tn(Ct.end),j("minute").disabled=j("play").disabled=!1,j("strip").replaceChildren();for(let n of wo().times){let r=document.createElement("button");r.textContent=Tn(n),r.disabled=n<Ct.start||n>Ct.end||Ct.kind==="night",r.onclick=()=>{ri(),qn(n)},j("strip").append(r)}j("span").textContent=Et.cols+" \xD7 "+Et.rows+" celdas \xB7 "+Tn(ft[0])+" \u2013 "+Tn(ft[e-1]+(ji()?360:0)),j("size").textContent=j("dimensions").textContent=Et.length.toFixed(1)+" \xD7 "+(2*Et.radius).toFixed(1)+" \xD7 "+Et.radius.toFixed(1)+" mm \xB7 Tabique "+(Et.axial-Et.slot).toFixed(2)+" mm \xB7 "+(Ai.volume/1e3).toFixed(1)+" cm\xB3",j("status").hidden=!0,j("scene").hidden=!1;for(let n of["play","export","audit","block","save","auto","minute"])j(n).disabled=!1;Zn=!0,ey(),Q_(),eu=[],iy(++vo),qn(i?Fn:An??Fn);try{localStorage.setItem(wd,JSON.stringify(So())),localStorage.setItem("solar.place.3",JSON.stringify(Object.fromEntries(K_.map(n=>[n,j(n).value]))))}catch{}}catch(e){tu(e instanceof RangeError?"Revisa fecha y zona horaria.":e.message)}}}var ii=(i,e)=>ha(Ot("lat"),e,i,Fn+(ji()&&i>=720?360:0),Ot("trim"),Ri,Ot("offset")),xs=(i,e)=>Ri?e<-11.72?0:e>11.72?2:1:Math.round((i-(ji()&&i>=720?360:0)-ft[0])/Wn);function ty(i=!1){if(Zn){Ci==="flat"&&j("receiver").value==="off"&&(Ci="scene",Yn("flat",!1),Yn("sceneView",!0)),j("scene").hidden=!1;let e=$n.update(Et,Ai,Xn,{receiver:Jc(),follow:ys("follow"),view:Ci,references:[720,Fn].map(t=>ii(t,Nt(j("date").value))),fast:i,rays:ys("rays"),explode:ys("explode"),lift:Ot("lift"),finish:j("finish").value});od(e,Ci==="flat")}}function qn(i,e=!1){if(!Zn)return;An=i=Math.min(Ct.end,Math.max(Ct.start,Math.round(i))),j("minute").value=i;let t=j("date").value,n=Nt(t);Xn=ii(i,n);let r=Td(i,n),s=Bn(Et,Xn,r,!e);j("state").textContent=ny[Lr(Xn,s,r>=0)],bo(),ia("output").textContent=Tn(i),ji()&&(j("programHint").textContent=i<720?"Lee el banco AM a la izquierda. Se proyectan ambas escalas.":"Giro polar de 90\xB0 aplicado. Lee el banco PM a la derecha. Se proyectan ambas escalas."),j("civil").textContent=Cs(t,i,Ot("lon"),j("zone").value),j("metrics").innerHTML=["Altura "+Xn.alt.toFixed(1)+"\xB0","Se\xF1al "+yd(s.signal),"Fuga "+yd(s.leak),s.ghosts+" intrusos",s.lost+" apagados","\u03B4 "+n.toFixed(1)+"\xB0"].map(a=>"<span>"+a+"</span>").join(""),j("notice").textContent=[r<0?"Fuera del horario del dise\xF1o":"",Xn.alt<=0?"Sol bajo el horizonte":Xn.alt<=2?"Incidencia rasante. La sombra puede salir del receptor.":s.lost||s.ghosts?"Lectura incompleta o mezclada":"",Et.axial-Et.slot<.35?"Tabiques menores de 0,35 mm":"",ys("explode")?"Despiece ilustrativo. Vuelve al montaje para medir la sombra.":"",Cn>=0?"P\xEDxel cegado":"",e?"Vista r\xE1pida \xB7 rayo central":""].filter(Boolean).join(" \xB7 "),Array.from(j("strip").children).forEach((a,l)=>a.setAttribute("aria-pressed",String(ft[l]===i)));let o=j("strip").querySelector('[aria-pressed="true"]');if(o){let a=j("strip");a.scrollLeft+=o.getBoundingClientRect().left-a.getBoundingClientRect().left-(a.clientWidth-o.offsetWidth)/2}ty(e),Ed()}var Mo=()=>Et.cells[(Ot("row")-1)*Et.cols+Ot("col")-1];function Ed(){if(!Zn||!Mo())return;let i=j("cut").getContext("2d"),e=Mo(),t=Et.radius,n=275/t;i.setTransform(1,0,0,1,0,0),i.fillStyle="#efe5cd",i.fillRect(0,0,600,340),i.translate(300,307),i.scale(n,-n),i.beginPath(),i.arc(0,0,t,0,Math.PI),i.closePath(),i.fillStyle="#263437",i.fill(),i.save(),i.clip(),i.fillStyle="#efe5cd";for(let{z:s,slope:o}of Et.columns[e.col].cuts)i.beginPath(),i.moveTo(s-Et.width/2,0),i.lineTo(s+Et.width/2,0),i.lineTo(s+Et.width/2+o*t,t),i.lineTo(s-Et.width/2+o*t,t),i.fill();i.restore();let r=ar(Et,e,Xn.local);i.lineWidth=3/n,i.strokeStyle=r.open?"#c06a00":"#fa5132",i.beginPath(),i.moveTo(e.z,0),i.lineTo(e.z+r.end*Xn.local[2]/Math.max(Xn.local[1],1e-8),r.end),i.stroke(),i.beginPath(),i.arc(e.z,0,5/n,0,Math.PI*2),i.fillStyle=i.strokeStyle,i.fill(),j("probe").textContent=Xn.alt<=0?"Noche":(r.open?"Paso libre":"Bloqueado")+" \xB7 Profundidad Y "+r.end.toFixed(2)+" mm",j("block").textContent=Cn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}j("block").onclick=()=>{Mo()&&(Cn=Cn>=0?-1:Mo().id,Rn(!1))};j("city").onchange=()=>{let i=Z_[j("city").selectedIndex];i&&["lat","lon","zone"].forEach((e,t)=>j(e).value=i[t])};j("date").onchange=()=>Rn(!1);ia("aside").onchange=i=>{if(!["azimuth","spread","locality","editFrame"].includes(i.target.id)&&i.target.type!=="file"){if(i.target.id==="interval"&&Yt==="digital"){let e=(Ot("count")-1)*Wn/2;j("count").value=1+2*Math.max(1,Math.min(48,Math.floor(e/parseInt(j("interval").value))))}if(["lat","lon","zone"].includes(i.target.id)&&(j("city").value="Personalizada"),["row","col"].includes(i.target.id))return Ed();["count","center","interval","font"].includes(i.target.id)&&(Cn=-1),Rn(["count","center","interval","program"].includes(i.target.id))}};j("align").onclick=()=>{let i=Nt(j("date").value);j("trim").value=(Yt==="digital"&&Ot("designDelta")!==0?Ui(i,(Ot("count")-1)*parseInt(j("interval").value)/2):i).toFixed(2),Rn(!1)};j("auto").onclick=async()=>{ri();let i=++ui,e=Nt(j("date").value),t=Math.min(6,Et.pitch*.89,Et.radius*Math.tan(Wn*Math.PI/720)*1.32),n=-1/0,r=Et.width;j("auto").disabled=!0,j("audit").disabled=!0,j("fit").disabled=!0;let s=Math.max(1,Math.ceil((ft[ft.length-1]-ft[0])*Et.cells.length*ft.length/18e4));for(let o=4;o<=13;o++){if(j("notice").textContent="Evaluando ranura "+(o-3)+" de 10\u2026",await new Promise(u=>setTimeout(u,0)),i!==ui)return;let a={...Et,width:Math.max(.05,o*t/13)},l=0,c=new Set(ft);for(let u=ft[0];u<=ft[ft.length-1];u+=s)c.add(u);for(let u of c){let h=Bn(a,ii(u,e),xs(u,e),!0);l+=(ft.includes(u)?3:1)*((h.signal>=.6&&!h.ghosts&&!h.lost?1:0)+h.signal*.1-h.leak*.25)}l>n&&(n=l,r=a.width)}j("width").value=r.toFixed(3),Rn(!1),j("notice").textContent+=" \xB7 Ranura elegida "+r.toFixed(3)+" mm entre diez opciones. Paso de prueba "+s+" min."};j("minute").oninput=i=>{ri(),qn(+i.target.value,!0),clearTimeout(xo),xo=setTimeout(()=>qn(An),160)};j("play").onclick=()=>{if(clearTimeout(xo),_o){ri(),qn(An);return}An>=Ct.end&&qn(Ct.start,!0),j("play").textContent="\u2161 Pausa";let i=performance.now(),e=An>=Ct.end?Ct.start:An;function t(){let n=performance.now();if(e+=Math.min(1,(n-i)/1e3)*Ot("speed"),i=n,e>=Ct.end){ri(),qn(Ct.end);return}Math.floor(e)!==An&&qn(Math.floor(e),!0),_o=setTimeout(t,32)}t()};j("scene").addEventListener("pointerdown",ra);document.addEventListener("visibilitychange",()=>{document.hidden&&(ri(),ra())});function Ki(i){Ci=i;for(let e of["sceneView","shadow","sun","detail","flat"])Yn(e,(e==="sceneView"?"scene":e)===Ci);i!=="scene"&&(ra(),Yn("explode",!1),Yn("rays",!1)),$n.state.home(),qn(An)}j("flat").onclick=()=>Ki("flat");j("follow").onclick=()=>{Yn("follow",!ys("follow")),qn(An)};j("sceneView").onclick=()=>Ki("scene");j("detail").onclick=()=>Ki("detail");j("shadow").onclick=()=>Ki("shadow");j("sun").onclick=()=>Ki("sun");for(let i of["rays","explode"])j(i).onclick=()=>{let e=ys(i);Ci!=="scene"&&Ki("scene"),Yn(i,!e),Yn(i==="rays"?"explode":"rays",!1),qn(An)};j("spin").onclick=()=>{if(yo)return ra();Ci!=="scene"&&Ki("scene"),Yn("spin",!0);function i(){$n.state.yaw+=.009,$n.draw(),yo=requestAnimationFrame(i)}i()};j("reset").onclick=()=>{ra(),Yn("explode",!1),Yn("rays",!1),Ki("scene")};for(let i of["minus","plus"])j(i).onclick=()=>{$n.state.magnify=Math.max(.32,Math.min(8,$n.state.magnify*(i==="plus"?1.25:.8))),$n.draw()};j("audit").onclick=async()=>{let i=++ui,e=+j("date").value.slice(0,4),t=(Date.UTC(e+1,0,1)-Date.UTC(e,0,1))/864e5,n=c=>c.signal>=.6&&!c.ghosts&&!c.lost,r=0,s=0,o=0;j("audit").disabled=!0,j("auto").disabled=!0,j("fit").disabled=!0;let a=()=>new Promise(c=>setTimeout(c,0));for(let c=0;c<t;c++){if(c%8===0&&(j("report").textContent="D\xEDa "+(c+1)+" de "+t,await a(),i!==ui))return;let u=Nt(new Date(Date.UTC(e,0,c+1)).toISOString().slice(0,10));n(Bn(Et,ii(Fn,u),xs(Fn,u),!1))&&r++}let l=Nt(j("date").value);for(let c=ft[0];c<=ft[ft.length-1];c++){if(c%5===0&&(j("report").textContent="Comprobando "+Tn(c),await a(),i!==ui))return;n(Bn(Et,ii(c,l),xs(c,l),!0))?ft.includes(c)&&o++:s++}j("report").textContent=r+" de "+t+` d\xEDas con paso central correcto (rayo central, ajuste fijo).
`+o+" de "+ft.length+" estados y "+s+" minutos d\xE9biles de "+(ft[ft.length-1]-ft[0]+1)+" en la fecha elegida (35 muestras por celda). Umbral medio 60 %, intrusos y p\xE9rdidas al 25 %.",j("audit").disabled=!1,j("auto").disabled=!1,j("fit").disabled=!1};function Tr(i,e,t="gnomon"){let n=document.createElement("a");n.href=URL.createObjectURL(new Blob([e])),n.download="sun"+Yt+"-"+t+"."+i,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),3e4)}_d(j("guide"),Yt,Ar.name);ia("#guide h2").insertAdjacentHTML("afterbegin",SunIdentity.icon(Yt)+" ");j("help").textContent="Manual";j("help").onclick=()=>{j("guide").showModal(),j("guide").scrollTop=0};j("export").onclick=()=>j("files").showModal();j("save").onclick=()=>Tr("json",JSON.stringify({mode:Yt,version:3,values:So(),blocked:Cn}));j("formats").onclick=i=>{if(i.target.tagName!=="BUTTON"||!Zn)return;let e=i.target.textContent.toLowerCase();if(e==="json")return j("save").click();if(e==="png")return $n.draw(),(Ci==="flat"?$n.surface:j("scene")).toBlob(r=>Tr(e,r));if(e==="step"&&Ai.indices.length>95e3)return alert("Malla extensa. Utiliza STL o reduce los estados.");let t=[],n=[];for(let r=0;r<Ai.points.length;r+=3)t.push(Array.from(Ai.points.subarray(r,r+3)));for(let r=0;r<Ai.indices.length;r+=3)n.push(Array.from(Ai.indices.subarray(r,r+3)));if(e==="openscad")return Tr("scad","polyhedron(points="+JSON.stringify(t)+",faces="+JSON.stringify(n.map(r=>r.reverse()))+",convexity=30);");Tr(e,(e==="step"?ps:Sr)({vertices:t,faces:n}))};j("load").onchange=async i=>{let e=So(),t=Cn;try{let n=i.target.files[0];if(!n||n.size>3e6)throw Error();let r=JSON.parse(await n.text());if(r.mode!==Yt||![2,3].includes(r.version)||typeof r.values!="object"||(Er(Kc),r.version===2&&(delete r.values.width,Er(Kc)),r.values.designDelta||(j("designDelta").value=0),Er(r.values),Cn=Number.isInteger(r.blocked)?r.blocked:-1,Rn(),!Zn))throw Error();r.version===2&&alert("Se recuperaron los par\xE1metros comunes. Para los planos originales usa el taller de l\xE1minas.")}catch{Er(e),Cn=t,Rn(),alert("Proyecto incompatible. Se conserva el dise\xF1o anterior.")}i.target.value=""};j("defaults").onclick=()=>{Er(Kc),Cn=-1,Rn(),j("reset").click()};j("tone").addEventListener("click",()=>{Zn&&bo()});var ny={clear:"Clara",weak:"Transici\xF3n",blank:"Sin lectura",night:"Sin Sol",ghost:"Intrusos"},Td=(i,e)=>Ri?xs(i,e):i<ft[0]||i>ft[ft.length-1]+(ji()?360:0)?-1:xs(i,e);function bo(){let i=j("curve"),e=Math.max(500,Math.round(i.clientWidth*1.8));i.width!==e&&(i.width=e);let t=i.getContext("2d"),n=i.width,r=i.height,s=l=>n*(l-Ct.start)/Math.max(1,Ct.end-Ct.start),o=document.documentElement.dataset.theme==="light";t.fillStyle=o?"#eaece6":"#10181b",t.fillRect(0,0,n,r),t.fillStyle=o?"#dce4dc":"#243134",t.fillRect(s(ft[0]),0,s(ft[ft.length-1]+(ji()?360:0))-s(ft[0]),r);let a={clear:"#81d6bc",weak:"#edc489",ghost:"#ff857c",night:"#283133",blank:"#566467"};for(let[l,c,u,h,p]of eu)t.fillStyle=a[h],t.fillRect(s(l),109,Math.ceil(s(l+p)-s(l)),10),t.fillStyle="#81d6bc",t.fillRect(s(l),104-c*96,Math.ceil(s(l+p)-s(l)),c*96),t.fillStyle="#ff857c",u&&t.fillRect(s(l),104-u*96,Math.ceil(s(l+p)-s(l)),4);t.fillStyle=o?"#182f28":"#c7d0cf",t.font="19px system-ui",t.textAlign="center";for(let l=0;l<1440;l+=120)s(l)>29&&s(l)<n-29&&t.fillText(Tn(l),s(l),145);Number.isFinite(An)&&(t.fillStyle="#fff",t.fillRect(Math.min(n-3,s(An)),0,3,118))}async function iy(i){let e=Nt(j("date").value),t=Math.max(1,Math.ceil((Ct.end-Ct.start)/350));j("summary").textContent="Calculando el d\xEDa\u2026";let n=[...new Set([...ft.filter(a=>a>=Ct.start&&a<=Ct.end),Ct.end])];for(let a=Ct.start;a<Ct.end;a+=t)n.push(a);let r=[...new Set(n)].sort((a,l)=>a-l),s=0,o=performance.now();for(let[a,l]of r.entries()){if(i!==vo)return;let c=ii(l,e),u=Td(l,e),h=Bn(Et,c,u,!1),p=Lr(c,h,u>=0);eu.push([l,h.signal,h.leak,p,(r[a+1]??l+1)-l]),p==="clear"&&s++,performance.now()-o>14&&(bo(),await new Promise(d=>setTimeout(d,10)),o=performance.now())}i===vo&&(bo(),j("summary").textContent=s+" de "+r.length+" muestras claras \xB7 cada "+t+" min y en los estados. Estimaci\xF3n central. Verde indica se\xF1al y rojo, fuga. Toca la gr\xE1fica para inspeccionar.")}j("curve").onclick=i=>{if(!Zn)return;ri();let e=i.target.getBoundingClientRect();qn(Ct.start+(Ct.end-Ct.start)*(i.clientX-e.left)/e.width)};j("six").hidden=Yt!=="digital";j("six").onclick=()=>{j("program").value="custom",j("center").value="13:00",j("count").value=1+360/parseInt(j("interval").value),Cn=-1,j("width").value=(.66*Ot("diam")/30).toFixed(3),j("designDelta").value=Nt(j("date").value).toFixed(2),j("align").click()};j("fit").onclick=async()=>{if(!Zn||Yt!=="digital")return;ri();let i=++ui,e=Nt(j("date").value),t=(ft[ft.length-1]-ft[0])/2,n=[5,10,15,20,30,60].filter(o=>t%o===0&&t/o<=48),r,s=[];j("fit").disabled=!0,j("auto").disabled=j("audit").disabled=!0;try{for(let o of n){let a=Array.from({length:1+2*t/o},(c,u)=>Fn-t+u*o),l=Ar.frames(a,{$:j,clock:Tn,letters:_s,declination:Nt});if(!(l.flat(2).reduce((c,u)=>c+u,0)>8500))for(let c of[...new Set([18,24,30,40,Ot("diam")])]){let u=Bo(l,c/2,.5,o,!1,Cn);zo(u,Ot("designDelta"),o);let h=Ot("ratio")/100;if(u.slot*=h,u.axial*=h,!(u.axial-u.slot<.35)){for(let p of[.32,.48,.66,.72,1.05]){if(p>=u.pitch*.9)continue;u.width=p;let d=0,g=0,y=Math.ceil(a.length/13),f=0;for(let m=0;m<a.length;m+=y){let b=Bn(u,ii(a[m],e),m,!1),M=b.signal>=.6&&!b.lost&&!b.ghosts;if(M&&g++,d+=Number(M)+b.signal*.3-b.leak*.45,f++,m+1<a.length){let E=Bn(u,ii(a[m]+o*.35,e),m,!1);d+=.2*E.signal-.15*E.leak}}d=d/f-.003*c-.003*o,s.push({score:d,diameter:c,width:p,interval:o,count:a.length,clear:g,n:f,base:{...u},seq:a})}if(j("notice").textContent="Comparando \xD8 "+c+" mm \xB7 "+o+" min\u2026",await new Promise(p=>setTimeout(p,0)),i!==ui)return}}}for(let o of s.sort((a,l)=>l.score-a.score).slice(0,4)){let a=0;for(let[c,u]of o.seq.entries()){let h=Bn(o.base,ii(u,e),c,!0);if(!h.lost&&!h.ghosts&&h.signal>=.6&&a++,c%3===0&&(j("notice").textContent="Validando finalistas \xB7 "+Tn(u),await new Promise(p=>setTimeout(p,0)),i!==ui))return}let l=o.score+2*a/o.count;(!r||l>r.score)&&(r={...o,score:l,clear:a,n:o.count})}if(!r){j("notice").textContent="Ning\xFAn candidato conserva el horario y tabiques de 0,35 mm.";return}j("diam").value=r.diameter,j("width").value=r.width,j("count").value=r.count,j("interval").value=r.interval+" min",Rn(!1),j("notice").textContent+=" \xB7 \xD8 "+r.diameter+" mm \xB7 ranura "+r.width+" mm \xB7 "+r.interval+" min \xB7 "+r.clear+"/"+r.n+" estados correctos con 35 muestras por celda."}finally{Zn&&(j("fit").disabled=j("audit").disabled=j("auto").disabled=!1)}};ld({refresh:()=>Rn(!1),save:Tr,viewer:$n,get:()=>({m:Et,times:ft,position:i=>ii(i,Nt(j("date").value)),token:ui}),stop:ri});tu("Preparando geometr\xEDa\u2026");cd({locateFile:()=>new URL("geometry.wasm",Sd).href}).then(i=>{na=i,na.setup(),Rn()}).catch(i=>{tu("No se pudo iniciar el motor 3D. Recarga la p\xE1gina."),console.error(i)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
