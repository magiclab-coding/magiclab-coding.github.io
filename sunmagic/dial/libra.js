(()=>{var hs=Math.PI/180,{sin:fs,cos:mr,tan:f_,atan2:p_,asin:ep,max:tp,min:np,abs:m_}=Math;function Yt(n){let e=Date.parse(n+"T12:00Z"),t=new Date(e).getUTCFullYear(),i=Date.UTC(t,0,1,12),r=2*Math.PI*(e-i)/(Date.UTC(t+1,0,1,12)-i);return(.006918-.399912*mr(r)+.070257*fs(r)-.006758*mr(2*r)+907e-6*fs(2*r)-.002697*mr(3*r)+.00148*fs(3*r))/hs}function id(n,e,t){let i=n*hs,r=e*hs;return ep(np(1,tp(-1,fs(i)*fs(r)+mr(i)*mr(r)*mr((t-720)*hs/4))))/hs}var{sin:ms,cos:Qn,tan:Zo,atan:rd,PI:gn,abs:oa,round:od,max:ip}=Math,jo=gn/180,Yo=gn/43200,It=n=>(n%86400+86400)%86400,rp=(n,e)=>It(n-e+43200)-43200,Jo=[.8,1,1.2,1.5],$o=[32,36,40,42];function gs(n,e){if(!$o.includes(n)||!Jo.includes(e))throw Error("Geometr\xEDa fuera del cat\xE1logo");let t=Math.ceil((10+2*n*Zo(23.75*jo))*10)/10;return{L:n,p:e,aperture:t,height:t+8,width:36,capture:rd(e/(4*n))/Yo,firstAlias:rd(e/(2*n))/Yo}}function Cn({date:n,latitude:e,longitude:t,zone:i,time:r}){let s=Number(n.slice(0,4)),a=Date.UTC(s,0,1),o=2*gn*(Date.parse(n+"T00:00Z")-a)/(Date.UTC(s+1,0,1)-a),l=229.18*(75e-6+.001868*Qn(o)-.032077*ms(o)-.014615*Qn(2*o)-.040849*ms(2*o)),c=od(60*(l+4*t-60*i)),u=It(r+c),d=Yt(n),h=959.63*(1+.0167*Qn(o-.05))/3600;return{solar:u,dec:d,radius:h,correction:c,equation:l,alt:id(e,d,u/60)}}var sd="",ps=[];function sp(n,e,t,i){let r=[n,e,t,i].join("/");if(r===sd)return ps;sd=r,ps=[];let s=512;for(let a=1;a<=49;a++){let o=0;for(let u=0;u<s;u++){let d=(u+.5)*gn/s;o+=2/s*ms(d)**2*Qn(2*gn*a*n/e*Zo(i*Qn(d)/Qn(t)))}let l=0;for(let u=0;u<41;u++){let h=(450+200*(u+.5)/41)*1e-6*n*a/(e*e*Qn(t)),f=od(h),g=.5-oa(h-f);l+=Qn(gn*a*f)*ms(gn*a*g)/(gn*a*41)}let c=2*o*l;ps.push({m:a,A:c,B:c*ms(gn*a/2)/(gn*a)})}return ps}function ad(n,e=!1){let t=e?.5:.25;for(let i of ps)t+=(e?i.A:i.B)*Qn(2*gn*i.m*n);return ip(0,t)}function la(n,e,t){let{L:i,p:r}=n,s=rp(t,e.solar),a=Yo*s,o=e.alt>0,c=oa(a)<gn/2?i*Zo(a):Math.sign(s)*(1/0),u=o&&oa(c)<=1.5,d=u&&oa(c)<r/4,h=0,f=0;u&&(sp(i,r,e.dec*jo,e.radius*jo),h=ad(c/r+.25),f=ad(c/r-.25));let g=u?(f-h)/(f+h):null,y=o?u?d?s===0?"En equilibrio":s>0?"Atrasa el cabezal":"Adelanta el cabezal":"Fuera de la franja central":"Fuera del campo":"Sol bajo el horizonte";return{daylight:o,visible:u,central:d,error:s,shift:c,left:h,right:f,contrast:g,status:y}}var ld=864e5,bt=n=>n.hour==="civil",Gn=n=>60*(n.zone||0)-4*(n.longitude||0),Bi=n=>Cn({date:n,latitude:0,longitude:0,zone:0,time:43200}).equation,ap=n=>((n+720)%1440+1440)%1440-720,cd=n=>ap(Gn(n)-Bi(n.date)),Ko=new Map;function Wn(n){if(n=Number(n)||2026,!Ko.has(n)){let e=Date.UTC(n,0,1),t=Math.round((Date.UTC(n+1,0,1)-e)/ld),i=Array.from({length:t},(l,c)=>{let u=new Date(e+c*ld).toISOString().slice(0,10);return{date:u,month:+u.slice(5,7)-1,day:+u.slice(8),dec:Yt(u),e:Bi(u)}}),r=i.reduce((l,c,u)=>c.dec<i[l].dec?u:l,0),s=i.reduce((l,c,u)=>c.dec>i[l].dec?u:l,0),a=[...i.slice(r),...i.slice(0,s+1)],o=i.slice(s,r+1);Ko.set(n,{days:i,up:a,down:o})}return Ko.get(n)}var Rn=n=>(n.date||"2026").slice(0,4),ei=n=>Wn(Rn(n)).up.some(e=>e.date===n.date),ud={up:"diciembre a junio",down:"junio a diciembre"},ca=(n,e,t)=>(e-Gn(n)+t-720)*Math.PI/720;var _i=Math.PI/180,{sin:ua,cos:xs,tan:op,hypot:Qo}=Math,gt={patio:{name:"Umbra",label:"Analem\xE1tico \xB7 t\xFA eres el gnomon",diameter:3600,min:1200,max:9e3,range:[600,2400,1,1650],adjust:"Estatura \xB7 mm",accent:"Ponte sobre la fecha y tu sombra dar\xE1 la hora.",ref:"analemmatic-sundial?sku=BSU001",why:"Las horas forman una elipse en el suelo y el gnomon eres t\xFA. Como est\xE1s de pie y no inclinado hacia el polo, tu lugar cambia con la fecha. Por eso hay un calendario en el centro.",set:"Traza la l\xEDnea este\u2013oeste y su perpendicular hacia el norte verdadero, no el de la br\xFAjula. Lleva a ese cruce las medidas del fichero de coordenadas. Los valores negativos van al oeste y al sur.",use:"Coloca los pies sobre la fecha, a los lados de la l\xEDnea central. Junta las manos por encima de la cabeza para afilar la sombra. Lee la hora hacia la que apunta. Si no llega, prolonga su direcci\xF3n con la vista o con una cuerda.",steps:["Elige un suelo llano sin sombras. Marca el cruce de los ejes y el norte verdadero en el mediod\xEDa solar.","Sit\xFAa con dos cintas m\xE9tricas las horas en la elipse. Comprueba que las 6 y las 18 equidistan del centro.","Encastra la losa del calendario centrada en el cruce, con junio hacia el polo visible.","Coloca las baldosas horarias enrasadas y antideslizantes. F\xEDjalas despu\xE9s de comprobar dos lecturas."],check:"En los equinoccios te sit\xFAas en el centro. En el mediod\xEDa solar la sombra sigue la l\xEDnea central. En el hemisferio sur las 12 quedan al sur.",math:"La elipse tiene por semieje menor el mayor multiplicado por el seno de la latitud. El calendario se desplaza el semieje por el coseno de la latitud y la tangente de la declinaci\xF3n."}};function qn(n){let e=n.size/2,t=n.latitude*_i,i=e*ua(t),r=h=>[e*ua(h),i*xs(h),0],s=h=>e*xs(t)*op(h*_i),a=(n.date||"2026").slice(0,4),o=Array.from({length:24},(h,f)=>{let g=a+"-"+String(1+(f>>1)).padStart(2,"0")+"-"+(f%2?"15":"01");return[g,s(Yt(g))]}),l=bt(n)?-Gn(n)*_i/4:0,c=h=>r((h-720)*_i/4+l),u=h=>o.some(([f])=>{let g=(h-720)*_i/4+(bt(n)?l+Bi(f)*_i/4:0),y=Yt(f)*_i;return ua(t)*ua(y)+xs(t)*xs(y)*xs(g)>0}),d=Array.from({length:24},(h,f)=>f).filter(h=>u(h*60));return{A:e,B:i,point:r,shift:s,dates:o,hour:c,lit:u,hours:d}}function dd(n,e){let{A:t,B:i,point:r,shift:s,hour:a,hours:o}=qn(n),l=s(e.lat),c=[0,l,0],u=[0,l,n.setting],[d,h,f]=e.dir,g=r(e.h),y=Qo(d,h),m=f>0?n.setting*y/f:0,p=Qo(g[0],g[1]-l),w=o.map(M=>a(M*60)).some(([M,S])=>Qo(Math.max(0,Math.abs(M)-t*.245),Math.max(0,Math.abs(S)-t*.46))<t*.038),_=f<=0?"Sol bajo el horizonte":Math.abs(i)<t*.02?"Elipse degenerada cerca del ecuador":y<1e-6||p<t*1e-5?"Sin direcci\xF3n de lectura":"",b=Math.min(m,1.35*t)/(y||1),E=[-d*b,l-h*b,0];return{...e,conflict:w,origin:u,foot:c,src:e.dir,hit:E,line:[c,E],target:g,reach:m,short:m<p,reason:_,active:!_,footprint:t*.025}}var el=["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];function da(n){let{A:e,point:t,dates:i,hour:r,lit:s}=qn(n),a=[],o=[],l=(c,u=0)=>a.push({points:c,type:u});l(Array.from({length:181},(c,u)=>t(u*2*_i)),2),l([[0,-e*.44,0],[0,e*.44,0]],1);for(let c=0;c<1440;c+=n.division||15){if(!s(c))continue;let u=r(c);c%60?l([u.map(d=>d*1.02),u.map(d=>d*(c%30?.985:.965))]):o.push({p:u,t:String(c/60),big:!0})}return i.forEach(([c,u],d)=>{let h=d<12?-1:1;if(l([[0,u,0],[h*e*(d%2?.04:.07),u,0]],d%2?0:1),d%2===0&&o.push({p:[h*e*(bt(n)?.112:.15),u,0],t:el[d/2]}),bt(n)&&d%2===0){let f=Math.round(-Bi(c));o.push({p:[h*e*.197,u,0],t:(f>0?"+":f<0?"\u2212":"")+Math.abs(f)})}}),{lines:a,labels:o}}function hd(n){let{A:e,B:t,dates:i,hour:r,hours:s}=qn(n),a=e*2.4,o=Math.max(e*1.4,Math.abs(t)*2.4),l=n.latitude<0,c=A=>+A.toFixed(3),u=["marca;este_mm;norte_mm"];for(let A of s)u.push(A+":00;"+r(A*60).slice(0,2).map(c).join(";"));for(let[A,x]of i)u.push(A+";0;"+c(x));let{lines:d,labels:h}=da(n),f=A=>[c(a/2+A[0]),c(o/2-A[1])],g=(A,x,v,R,N=l)=>'<text x="'+c(A)+'" y="'+c(x)+'" font-size="'+c(v)+'" dominant-baseline="central"'+(N?' transform="rotate(180 '+c(A)+" "+c(x)+')"':"")+">"+R+"</text>",y=(A,x,v=[0,0,A,x])=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+c(A)+'mm" height="'+c(x)+'mm" viewBox="'+v.map(c).join(" ")+'">',m=y(a,o)+'<g fill="none" stroke="#154b50" stroke-width="'+c(e*.002)+'">'+d.map(A=>'<polyline points="'+A.points.map(f).join(" ")+'"/>').join("")+h.filter(A=>A.big).map(({p:A})=>{let[x,v]=f(A);return'<circle cx="'+x+'" cy="'+v+'" r="'+c(.048*e)+'"/>'}).join("")+'</g><g font-family="Georgia,serif" text-anchor="middle">'+h.map(({p:A,t:x,big:v})=>g(...f(A),e*(v?.05:.036),x)).join("")+g(a*.94,o*.08,e*.06,"N \u2191",!1)+"</g></svg>",p=.048*e,w=.49*e,_=.92*e,b=(A,x)=>{let v=x%6*2.2*p+1.1*p,R=Math.floor(x/6)*2.2*p+1.1*p;return'<circle fill="none" stroke="#154b50" stroke-width="1" cx="'+c(v)+'" cy="'+c(R)+'" r="'+c(p)+'"/>'+g(v,R,p*1.05,A,!1)},E=y(13.2*p,Math.ceil(s.length/6)*2.2*p)+'<g font-family="Georgia,serif" text-anchor="middle">'+s.map(b).join("")+"</g></svg>",M=A=>A.points.every(([x,v])=>Math.abs(x)<=w/2&&Math.abs(v)<=_/2),S=([A,x])=>[c(w/2+A),c(_/2-x)],C=y(w,_)+'<rect width="'+c(w)+'" height="'+c(_)+'" rx="'+c(.04*e)+'" fill="none" stroke="#154b50"/><g fill="none" stroke="#154b50" stroke-width="'+c(e*.003)+'">'+d.filter(M).map(A=>'<polyline points="'+A.points.map(S).join(" ")+'"/>').join("")+'</g><g font-family="Georgia,serif" text-anchor="middle">'+h.filter(A=>!A.big).map(({p:A,t:x})=>g(...S(A),e*.036,x)).join("")+"</g></svg>";return{"replanteo.svg":m,"calendario.svg":C,"numeros.svg":E,"coordenadas.csv":u.join(`
`)}}var je=(n,e=!0)=>"<path"+(e?' class="moving"':"")+' stroke="#edc489" stroke-width="3" d="'+n+'"/>',We=n=>'<path d="'+n+'"/>',ys=(n,e,t=4)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" fill="#edc489" stroke="none"/>',ct={place:We("M96 50a38 38 0 1 0 76 0a38 38 0 1 0-76 0M134 12V88M96 50H172M103 30H165M103 70H165M134 12q-26 38 0 76M134 12q26 38 0 76")+ys(146,34,5)+je("M214 14L156 31"),hours:We("M44 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M74 24V30M74 70V76M48 50H54M94 50H100M164 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M194 24V30M194 70V76M168 50H174M214 50H220M116 50H150M144 44L150 50 144 56")+je("M74 50V33",!1)+je("M194 50L208 38"),file:We("M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108")+je("M148 50H196M184 38L196 50 184 62"),library:We("M60 20H112V48H60ZM68 58H120V86H68ZM60 34H112M68 72H120")+je("M136 50H186M174 38L186 50 174 62")+We("M200 26V74"),matrix:We("M92 20q42 22 84 0V80q-42 22-84 0ZM92 20q42-22 84 0")+je("M106 44H122M130 47H146M154 44H166M106 62H122M130 65H146M154 62H166",!1),planar:We("M52 78L96 18H172L128 78ZM96 88L140 28H216L172 88Z")+je("M66 10L122 50 178 90"),sequence:We("M34 30H86V70H34ZM108 30H160V70H108ZM182 30H234V70H182ZM92 50H102M166 50H176")+je("M60 40V60M126 40H142V60H126M200 40H216V50H202M216 50V60H200",!1),compare:We("M50 22H106V78H50ZM69 22V78M87 22V78M50 41H106M50 60H106M162 22H218V78H162ZM181 22V78M199 22V78M162 41H218M162 60H218M118 45H150M118 55H150")+je("M55 27H64V36H55ZM74 46H82V55H74ZM167 27H176V36H167Z",!1)+'<path class="moving" stroke="#e9826b" stroke-width="3" d="M204 65H213V73H204Z"/>',diagnosis:We("M38 80H230M38 80V16")+je("M46 74Q74 72 88 34T126 24T160 64T222 72")+'<path stroke-dasharray="5 5" d="M38 46H230"/>',receiver:We("M74 84a60 60 0 0 1 120 0M126 84a8 8 0 0 1 16 0ZM126 82L78 72M142 82L190 72")+je("M134 6V68M134 24L118 40M134 24L150 40",!1),engrave:We("M40 18H228V82H40ZM40 34H52M40 50H58M40 66H52M228 34H216M228 50H210M228 66H216")+je("M84 66Q134 20 184 66")+We("M116 74H152"),mechanics:We("M58 34H122V66H58ZM146 40H206V60H146ZM206 28V72H218V28Z")+je("M142 50H70M80 42L70 50 80 58"),channel:We("M80 10V36M80 62V90M80 36L188 36M80 62H188M188 10V36M188 62V90")+je("M40 34L82 45 186 55 228 66"),warning:We("M88 14H122V86H88ZM132 14H166V86H132Z")+je("M60 50H88M166 50H194M80 43L88 50 80 57M174 43L166 50 174 57"),ring:We("M94 54a40 34 0 1 0 80 0a40 34 0 1 0-80 0M106 54a28 23 0 1 0 56 0a28 23 0 1 0-56 0M126 20V12H142V20")+je("M94 96H174M102 91L94 96M166 91L174 96",!1),aperture:We("M94 14V42M94 58V86M106 14V46M106 54V86M202 14V86")+je("M36 34L98 48M98 50L202 62M98 52L202 74"),heart:We("M98 50a36 36 0 1 0 72 0a36 36 0 1 0-72 0")+je("M134 28V14M134 72V86M112 50H98M156 50H170M118 34L108 24M150 34L160 24M118 66L108 76M150 66L160 76")+ys(134,50,8),axis:We("M50 84H218M134 84L190 18M134 84V22")+je("M134 40A44 44 0 0 1 162 51"),balance:We("M64 26H116V74H64ZM152 26H204V74H152Z")+'<path fill="#edc489" fill-opacity=".85" stroke="none" d="M70 32H110V68H70ZM158 32H198V68H158Z"/>'+je("M134 18V82"),grating:We("M70 14V86M84 14V86M98 14V86M112 14V86M170 14V86M184 14V86M198 14V86M212 14V86")+je("M40 30L77 40 177 66 232 80"),hanging:We("M134 4V24M129 24a5 5 0 1 0 10 0a5 5 0 1 0-10 0M106 58a28 30 0 1 0 56 0a28 30 0 1 0-56 0")+je("M104 62Q134 78 164 54"),spindle:We("M134 4V18M134 82V96M134 18C122 34 150 44 144 58C140 70 128 72 134 82M134 18C146 34 158 44 152 58C148 70 140 72 134 82")+je("M60 26L128 50"),prism:We("M102 16H166L196 84H72Z")+je("M96 2L134 16 126 84"),ticks:We("M34 66H234M34 66V34M84 66V34M134 66V34M184 66V34M234 66V34M44 66V54M54 66V54M64 66V54M74 66V54M94 66V54M104 66V54M114 66V54M124 66V54M144 66V54M154 66V54M164 66V54M174 66V54M194 66V54M204 66V54M214 66V54M224 66V54")+je("M112 14L120 48"),band:We("M60 22Q134 82 208 22V58Q134 118 208 58M60 22V58Q134 100 208 58")+je("M134 58V80M128 64L134 58 140 64M128 74L134 80 140 74"),sphere:We("M60 10L208 90")+ys(134,50,12)+je("M92 34L112 44M156 56L176 66",!1),style:We("M60 12H208V88H60ZM74 80L120 30M100 82L122 30M134 84L126 30M168 82L130 30M194 78L134 30")+je("M126 28L150 56"),dome:We("M62 82a72 72 0 0 1 144 0M72 82a62 62 0 0 1 124 0")+je("M190 24L134 82 86 44"),height:We("M92 20H176V80H92Z")+je("M196 22V78M189 30L196 22 203 30M189 70L196 78 203 70"),map:We("M56 20Q134 2 212 20V80Q134 62 56 80ZM56 50Q134 32 212 50M108 12V72M160 12V72")+je("M74 38q14-14 26 0t26-4M150 44q14 12 34-2"),seasons:We("M56 12V88H216")+je("M64 26Q134 58 208 26M64 52H208M64 80Q134 58 208 80"),finish:We("M104 18H164V82H104Z")+je("M114 74L154 26M114 54L138 26M130 74L154 46"),plaque:We("M54 30H214V70H54ZM64 50h.1M204 50h.1")+je("M88 50H180"),silhouette:We("M24 14H94V86H24ZM36 72Q38 22 58 40T84 30V72ZM150 16Q116 54 146 74T180 32ZM222 26Q178 66 222 82T252 52Z")+je("M100 50H124M116 43L124 50 116 57"),lamp:We("M236 10V90M124 28Q88 56 132 72L146 36Z")+ys(20,50,8)+je("M32 48L232 14M32 52L232 86"),pieces:We("M134 90V10M76 56H192M112 36Q142 12 162 46T116 72Z")+je("M90 30Q146 4 188 42L177 41M188 42L187 31"),suspend:We("M40 8H236M88 8V42M186 8V42")+We("M50 66a38 20 0 1 0 76 0a38 20 0 1 0-76 0M150 66a36 20 0 1 0 72 0a36 20 0 1 0-72 0")+je("M128 66H148"),about:We("M42 84H226M134 84V36")+ys(70,22,9)+je("M134 36L200 84")},lp=n=>[...n.querySelectorAll("label")].filter(e=>!e.closest("[hidden]")).map(e=>e.firstChild?.textContent.trim()||"").filter(Boolean),fd=(n,e)=>{let t=lp(e);return n.filter(([i,,r])=>r||t.some(s=>s.startsWith(i))).map(i=>i.slice(0,2))},pd={title:"Sol y ubicaci\xF3n",art:ct.place,lead:"Un reloj de sol solo acierta en el lugar para el que se calcul\xF3. Dile d\xF3nde lo vas a usar.",rows:[["Localidad","Escribe tu ciudad o toca el mapa. Rellena las coordenadas por ti."],["Latitud","Decide la inclinaci\xF3n del reloj. Es el dato que m\xE1s conviene acertar."],["Longitud","Cada grado son cuatro minutos de diferencia con el reloj de pulsera. Al oeste es negativa."],["Altitud","Queda anotada en el proyecto."],["Zona horaria","Convierte la hora solar en la oficial, con el cambio de verano incluido. Rev\xEDsala si vives cerca de una frontera."],["UTC","Diferencia con la hora universal. En la Espa\xF1a peninsular es +1 en invierno y +2 en verano."]]},cp=[[/^Secuenciador/,{art:ct.sequence,lead:"Aqu\xED decides qu\xE9 dibuja la luz y a qu\xE9 hora. Cada fotograma es un estado del reloj: el Sol va pasando de uno a otro sin motores.",rows:[["Distribuci\xF3n","Secuencia reparte los fotogramas a intervalos iguales. Puntual da a cada uno su propia fecha y hora."],["Contenido","Reloj escribe las horas. Personalizado te deja dibujar, escribir o importar."],["Fecha de dise\xF1o","El d\xEDa en que la lectura ser\xE1 m\xE1s n\xEDtida."],["Preconfiguraci\xF3n","Recorridos ya preparados: ma\xF1ana, centro del d\xEDa, tarde o el d\xEDa completo."],["Hora central","El momento que queda en el medio de la secuencia."],["Intervalo","Tiempo entre dos fotogramas. Si se mezclan dos cifras, aum\xE9ntalo."],["Estados","Cu\xE1ntos fotogramas caben. M\xE1s estados alargan el recorrido y estrechan los tabiques."],["Tipograf\xEDa","Forma de las cifras. Las sencillas se leen mejor de lejos."],["Texto o versos","Una l\xEDnea por fotograma."],["Im\xE1genes","Las convierte en puntos blancos y negros. Funcionan mejor las muy contrastadas."],["Biblioteca","Ejemplos listos para partir de algo."],["Aplicar","Hasta que no lo pulsas, la pieza no cambia.",!0]]}],[/^Biblioteca/,{art:ct.library,lead:"Guarda tus secuencias para reutilizarlas. Contienen los dibujos y sus horas, no las medidas del reloj.",rows:[["Guardar","La deja en este navegador.",!0],["Exportar JSON","La descarga para compartirla o llevarla a otro ordenador.",!0]]}],[/^Comparar/,{art:ct.compare,lead:"Pon frente a frente lo que quer\xEDas dibujar y lo que la luz dibuja de verdad.",rows:[["Mapa anual","Muestra en qu\xE9 d\xEDas y horas se lee bien. Las zonas flojas suelen ser los extremos del d\xEDa.",!0],["Capturar dise\xF1o","Guarda una foto del estado actual para compararla despu\xE9s de un cambio.",!0]]}],[/^Receptor/,{art:ct.receiver,lead:"Es la pantalla donde se posa la luz. Su forma y su distancia deciden el tama\xF1o de las cifras y su nitidez.",rows:[["Geometr\xEDa","La conc\xE9ntrica envuelve al gnomon y la lectura se mantiene a la misma distancia todo el d\xEDa. Tambi\xE9n puedes proyectar sobre una pared, una esfera o la mesa."],["Tama\xF1o de la pantalla","Di\xE1metro respecto al gnomon. M\xE1s grande luce m\xE1s y difumina un poco los bordes, porque el Sol no es un punto."],["Radio o distancia","Separaci\xF3n hasta el centro del gnomon."],["Apertura","Cu\xE1nto rodea al gnomon. Las primeras y las \xFAltimas horas necesitan un arco amplio."],["Espesor","Grosor de la pared. No afecta a la lectura, s\xED a la rigidez y al peso."],["Giro","Gira la pantalla alrededor del eje."],["X norte","Mueve la pantalla respecto al gnomon. Con todo a cero queda centrada."],["Material","El blanco refleja m\xE1s luz y se lee mejor de d\xEDa. El negro da m\xE1s contraste en interiores."],["Acabado","El mate evita reflejos. El transl\xFAcido solo cambia el aspecto en el visor."],["Sujeci\xF3n del receptor","Las pantallas conc\xE9ntricas van unidas al gnomon con dos abrazaderas. Las paredes llevan dos pies atornillados."],["Optimizar receptor","Prueba varias formas y elige la que recoge m\xE1s luz.",!0]]}],[/^Inscripciones/,{art:ct.engrave,lead:"L\xEDneas, textos y marcas que se graban en la pantalla. Aqu\xED el reloj se vuelve tuyo.",rows:[["Escala de referencia","A\xF1ade una regla en el borde."],["Trayectorias","Dibuja por d\xF3nde pasa la luz en cada estaci\xF3n o cada mes."],["Intervalo","Separaci\xF3n entre las horas dibujadas."],["Cuadr\xEDcula","Una trama de apoyo para medir."],["Filete","Marco del borde."],["Firma y serie","Tu nombre, una fecha o una dedicatoria."],["Coordenadas","Escribe la latitud y la longitud."],["Trazo","Grosor de las l\xEDneas. Comprueba el m\xEDnimo de tu l\xE1ser o tu fresa."],["Texto","Altura de las letras."],["Franja libre","Zona sin grabar para que nada tape las cifras."],["X \xB7 mm","Posici\xF3n de la firma."],["Tinta","Color en el visor."],["Importar l\xEDneas","Trae tu propio dibujo en SVG."],["Aplicar en 3D","Lleva los cambios a la pantalla. Rep\xEDtelo si mueves el montaje.",!0]]}],[/^Mecánica/,{art:ct.mechanics,lead:"Todo lo que convierte el dibujo en un objeto: base, ejes, tornillos y el margen para que encajen.",rows:[["Proceso","Con qu\xE9 vas a fabricar la matriz. Rellena los dos l\xEDmites siguientes."],["Pared m\xEDnima","Lo m\xE1s fino que resiste tu material. Por debajo, el taller te avisa."],["Detalle m\xEDnimo","La ranura m\xE1s estrecha que tu m\xE1quina deja limpia."],["Colecci\xF3n","Cinco presentaciones de la misma mec\xE1nica."],["Juego radial","Holgura entre piezas que encajan. Si entran forzadas, aum\xE9ntala."],["Pedestal","Altura de la columna."],["Graduaci\xF3n","Separaci\xF3n entre las marcas del limbo."],["Calcular despiece","Crea las piezas, comprueba que no chocan y estima si el conjunto se mantiene en pie.",!0],["Probeta","Un trozo peque\xF1o de la zona m\xE1s densa. Impr\xEDmelo antes que la pieza entera.",!0]]}],[/Revisar/,{art:ct.warning,lead:"Avisa de lo que tu m\xE1quina podr\xEDa no resolver, como paredes o ranuras demasiado finas. No cambia nada por su cuenta.",rows:[["Si aparece un aviso","Aumenta el di\xE1metro, quita filas o reduce estados. Despu\xE9s comprueba que las cifras se siguen leyendo.",!0]]}],[/^Secuencia$|dibujo/i,{art:ct.sequence,lead:"Edita el fotograma elegido punto a punto. Un punto encendido abre un canal para la luz.",rows:[["Tocar un punto","Lo enciende o lo apaga.",!0],["Aplicar","Vuelve a perforar la matriz con tu dibujo.",!0]]}],[/^Sol y ubicación|^Lugar/,pd],[/^Inspección/,{art:ct.channel,lead:"Mira dentro de un solo canal y sigue el rayo desde que entra hasta que sale.",rows:[["Columna","Posici\xF3n a lo largo del reloj."],["Fila","Posici\xF3n a lo alto de la cifra."],["Cegar p\xEDxel","Tapa ese canal en la simulaci\xF3n. As\xED ves qu\xE9 punto de la imagen depend\xEDa de \xE9l.",!0]]}],[/^Diagnóstico/,{art:ct.diagnosis,lead:"Recorre todas las horas del programa y te dice cu\xE1les se leen bien y cu\xE1les no.",rows:[["Se\xF1al","Luz que llega a los puntos encendidos. Cuanta m\xE1s, mejor.",!0],["Rojo","Luz que se cuela donde no debe. Se corrige con tabiques m\xE1s gruesos o menos estados.",!0],["Naranja","Un punto que deber\xEDa brillar y se queda corto. Prueba con una ranura m\xE1s ancha.",!0]]}]],up={art:ct.matrix,lead:"El cuerpo del reloj es un cilindro atravesado por canales. Cada punto de la cifra necesita el suyo, as\xED que aqu\xED se reparte el espacio.",rows:[["Di\xE1metro","Un cuerpo mayor deja paredes m\xE1s gruesas y cabe m\xE1s detalle."],["Ranura","Ancho de cada canal. M\xE1s ancho da m\xE1s luz, pero puede mezclar dos horas."],["Tabique m\xEDnimo","Grosor de la pared entre canales. Con 0 se usa el reparto original."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto. M\xE1s filas dejan menos sitio a cada una."],["Paso axial","Qu\xE9 parte de cada paso queda abierta a lo largo del eje."],["Longitud","Largo de la zona con cifras."],["Candados","Fijan una medida para que Optimizar no la cambie.",!0]]},dp={art:ct.planar,lead:"Dos l\xE1minas perforadas hacen el trabajo. La luz pasa solo cuando un agujero de la primera queda alineado con otro de la segunda.",rows:[["Forma de las l\xE1minas","Planas, o curvas como dos trozos de tubo, uno dentro del otro. En las curvas la parte abombada mira al Sol."],["Arco","Cu\xE1nto se curvan. Autom\xE1tico usa el arco m\xE1s cerrado que conserva todas las horas."],["Abertura","Tama\xF1o de cada ventana. M\xE1s grande da m\xE1s luz y tambi\xE9n m\xE1s fugas."],["Separaci\xF3n","Distancia entre l\xE1minas. Al separarlas, las horas se distinguen mejor."],["Espesor","Grosor de cada l\xE1mina. Si es alto, tapa los rayos inclinados."],["Tabique m\xEDnimo","Material que queda entre dos ventanas."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto."]]},hp={art:ct.axis,lead:"Mueve el reloj como lo har\xEDas con las manos. El eje apunta al polo y el resto se ajusta a la fecha.",rows:[["Inclinaci\xF3n estacional","Inclina el gnomon para seguir la altura del Sol en cada \xE9poca."],["Giro polar","Gira el gnomon sobre su eje. Un grado son cuatro minutos."],["Elevaci\xF3n","Sube el conjunto sobre la mesa."],["Autom\xE1tico","Busca la posici\xF3n correcta para la fecha elegida.",!0]]},fp=[[/^Sol y aro/,{art:ct.heart,lead:"El adorno que rodea al orificio. Es la parte m\xE1s personal del anillo y no cambia la lectura.",rows:[["Motivo","Elige un sol o trae tu propio dibujo."],["Rayos","Cu\xE1ntas puntas lleva."],["Trazo","Grosor de las l\xEDneas."],["\xD8 aro","Tama\xF1o del c\xEDrculo que rodea al orificio."],["Radio final","Hasta d\xF3nde llegan los rayos."],["Lado","Tama\xF1o de tu dibujo."],["Orientaci\xF3n","Gira el adorno."]]}],[/^Medidas/,{art:ct.ring,lead:"Aqu\xED decides el tama\xF1o del anillo y sus metales. Un anillo m\xE1s grande separa las horas y se lee mejor.",rows:[["\xD8 exterior","Di\xE1metro del anillo. Si lo vas a llevar puesto, empieza por aqu\xED."],["Ancho","Deja sitio a los meses y al grabado."],["Pared total","M\xE1s gruesa resiste mejor y pesa m\xE1s."],["Colgante","La forma del asa por la que pasa el cord\xF3n."],["Cuerpo","Metal de la pieza principal."],["Collar","Metal de la banda que gira. En otro tono se distingue mejor."]]}],[/^Óptica/,{art:ct.aperture,lead:"Un orificio diminuto deja pasar un hilo de luz, y ese punto se\xF1ala la hora en el interior.",rows:[["Juego radial","Holgura del collar giratorio. Con poca se atasca y con mucha baila."],["\xC1ngulo base","Altura del orificio respecto al colgante. Depende de tu latitud."],["Abertura","Tama\xF1o del orificio. M\xE1s grande se encuentra antes, m\xE1s peque\xF1o lee m\xE1s fino."],["Perforaci\xF3n","Forma del orificio, y por tanto del punto de luz."],["Diafragma","El c\xF3nico tapa menos los rayos inclinados."],["Espesor \xF3ptico","Grosor del metal junto al orificio. Cuanto m\xE1s fino, m\xE1s horas entra el Sol."]]}],[/^Lugar|^Sol y ubicación/,pd]];function tl(n,e,t){return e==="ring"?fp.find(([i])=>i.test(n))?.[1]:/^Posición/.test(n)?hp:/^Instrumento/.test(n)?t?dp:up:cp.find(([i])=>i.test(n))?.[1]}var E_={title:"Simulaci\xF3n solar",art:ct.hours,lead:"Elige un d\xEDa y una hora, y el Sol se coloca en su sitio.",rows:[["Hora civil","La de tu reloj de pulsera en el lugar elegido.",!0],["Hora solar","La que marca la sombra. Se diferencian por la longitud, el horario de verano y la ecuaci\xF3n del tiempo.",!0],["Simular","Pone el Sol en marcha. Elige la velocidad junto al bot\xF3n y p\xE1ralo cuando quieras mirar con calma.",!0]]},A_={title:"Equilibrio",art:ct.balance,lead:"Libra no se\xF1ala la hora con una sombra. La encuentra cuando las dos ventanas brillan igual.",rows:[["Qu\xE9 hacer","Gira el cabezal hasta centrar la l\xEDnea de luz entre las marcas. Despu\xE9s iguala A y B.",!0],["El porcentaje","Diferencia de brillo entre las dos ventanas. Cero es el equilibrio.",!0],["Cuidado","Las ventanas tambi\xE9n se igualan en posiciones falsas. Solo vale la que tiene la rendija centrada.",!0]]},T_={title:"\xD3ptica y fabricaci\xF3n",art:ct.grating,lead:"Dos tramas de l\xEDneas muy finas convierten un giro min\xFAsculo en un cambio de brillo que se ve a simple vista.",rows:[["Separaci\xF3n","Distancia entre las tramas. Al aumentarla, el ajuste es m\xE1s sensible."],["Paso","Distancia entre l\xEDneas. M\xE1s fino es m\xE1s sensible y m\xE1s dif\xEDcil de imprimir."],["Imprimir","Usa pel\xEDcula de alta opacidad al 100 %. Si la impresora ajusta el tama\xF1o, el reloj deja de funcionar.",!0]]};var Xn={hour:["Hora de la escala","solar",["civil","solar"],"\xBFQu\xE9 quieres que marque? La civil coincide con tu reloj de pulsera, pero solo en el lugar elegido. La solar es la del Sol, y sirve para cualquier longitud."],mount:["Montaje","de mesa",["de mesa","colgante"],"De mesa se apoya en su pie. Colgante lleva una argolla que corre por el aro: ponla en tu latitud y el peso lo inclina solo."],gnomon:["Gnomon","varilla",["usillo","varilla"],"La varilla es sencilla y necesita una peque\xF1a correcci\xF3n cada d\xEDa. El usillo la lleva en su silueta, con uno para cada mitad del a\xF1o. Con hora solar solo se usa la varilla."],shape:["Bloque","ancho abajo",["ancho abajo","ancho arriba"],"Cambia el aspecto del cristal, no la hora. Con el lado ancho arriba entra m\xE1s luz y el punto se lee dentro de la sombra de un disco negro."],limbo:["Divisi\xF3n del limbo \xB7 min",5,[5,10,15,30],"Tiempo entre dos marcas del c\xEDrculo. Si al imprimir se juntan, elige un intervalo mayor. La precisi\xF3n del reloj no cambia."],band:["Banda \xB7 % del ancho inicial",100,100,160,5,"Anchura de la cinta donde se leen las horas. M\xE1s ancha deja sitio al grabado. En Pendulum tambi\xE9n tapa algo m\xE1s de Sol en primavera y oto\xF1o."],ball:["Esfera \xB7 \xD8 mm",5,4,8,.5,"Es la bola que da la sombra. Una grande se ve mejor, pero en algunos momentos puede tapar su propia lectura."],styleLength:["Estilo \xB7 % del semiancho",41,20,65,1,"El estilo es la varilla que da la sombra. M\xE1s largo separa las l\xEDneas. Si la punta se sale de la placa, mira la direcci\xF3n de la sombra."],shell:["Pared de la c\xFApula \xB7 mm",1.5,.5,4,.25,"Grosor de la c\xFApula. Hazla m\xE1s gruesa si la vas a imprimir. El dibujo de las horas se mantiene en su sitio."],aperture:["Diafragma \xB7 \xD8 mm",1.2,.4,3,.1,"Agujero por el que entra el rayo. Grande se ve desde lejos, peque\xF1o marca con m\xE1s finura."],depth:["Altura \xB7 % del radio",82,50,98,1,"Distancia que recorre la luz antes de tocar la escala. Con m\xE1s altura las horas se separan, pero las primeras y las \xFAltimas pueden quedarse fuera."],division:["Graduaci\xF3n \xB7 minutos",5,[1,5,10,15,30],"Cada cu\xE1ntos minutos hay una marca. Elige lo que tu grabador pueda dejar limpio. Los n\xFAmeros se\xF1alan las horas enteras."],map:["Mapa geogr\xE1fico",!0,[!0,!1],"Las costas ayudan a ver en qu\xE9 parte del mundo es mediod\xEDa. Qu\xEDtalas si prefieres solo las l\xEDneas de las horas."],seasons:["Curvas de estaci\xF3n",!0,[!0,!1],"Tres curvas que cuentan el a\xF1o: solsticio de invierno, equinoccios y solsticio de verano. La sombra viaja de una a otra."],finish:["Acabado del visor","lat\xF3n",["lat\xF3n","acero","cobre"],"Prueba c\xF3mo queda en lat\xF3n, acero o cobre. Solo cambia el visor, no las medidas."],inscription:["Inscripci\xF3n","",null,"Un nombre, una fecha o una frase de hasta 28 letras. Sale como una placa aparte de 80 \xD7 14 mm."]},ha=n=>[...{libra:["hour","limbo"],cielo:["hour","mount","band","ball","division"],chronos:["hour","gnomon","band","division"],polaris:["hour","map","division"],vetro:["hour","styleLength","seasons"],subsolaris:["hour","shell","map","seasons"],orbis:["hour","shape","depth","aperture","map","seasons"]}[n]||(gt[n]?["hour","division"]:[]),...n==="libra"?[]:["finish"],"inscription"],nl=(n,e)=>e==="division"?n==="chronos"?1:gt[n]?15:5:Xn[e][1];function vs(n){return Object.entries(Xn).every(([e,[,t,i,r,s]])=>{let a=n[e];return a===void 0?!0:ha(n.model||"libra").includes(e)?i===null?typeof a=="string"&&a.length<=28&&!/[\x00-\x1f]/.test(a):Array.isArray(i)?i.includes(a):Number.isFinite(a)&&a>=i&&a<=r&&Math.abs((a-i)/s-Math.round((a-i)/s))<1e-6:!1})}function il(n,e){let t=document.getElementById("customDial");t.replaceChildren();let i=document.querySelector("#personal summary");i.querySelector(".infoBtn")||i.append(SunIdentity.infoButton("Personalizaci\xF3n",()=>SunIdentity.help({title:"Personalizaci\xF3n",art:ct.finish,lead:"Estos ajustes hacen tuyo el reloj. Lo que cambies se ve al momento en el visor y pasa a los planos.",rows:[...t.querySelectorAll("[id^=dial-]")].map(r=>{let[s,,a,o,,l]=Xn[r.id.slice(5)];return[s.split(" \xB7 ")[0],l||o]})})));for(let r of ha(n.model||"libra")){if(r==="gnomon"&&n.hour!=="civil")continue;let[s,a,o,l,c]=Xn[r],u=n[r]??nl(n.model,r),d=document.createElement("label"),h=document.createElement("span");h.textContent=s,d.append(h);let f=document.createElement(Array.isArray(o)?"select":"input");if(f.id="dial-"+r,o===null)f.maxLength=28,f.placeholder="Nombre o dedicatoria";else if(Array.isArray(o))for(let y of o)f.add(new Option(typeof y=="boolean"?y?"S\xED":"No":String(y),String(y)));else Object.assign(f,{type:"number",min:o,max:l,step:c,required:!0});f.value=u,f.onchange=()=>{let y=Array.isArray(o)?o[f.selectedIndex]:o===null?f.value:f.valueAsNumber;if(!f.checkValidity()||!vs({...n,[r]:y})){f.value=n[r]??u;return}n[r]=y,e(),r==="hour"&&il(n,e)},d.append(f);let g=document.createElement("div");g.append(d),t.append(g)}}function md(n){if(!n.inscription?.trim())return{};let e=n.inscription.trim().replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");return{"inscripcion.svg":'<svg xmlns="http://www.w3.org/2000/svg" width="80mm" height="14mm" viewBox="0 0 80 14"><rect x=".2" y=".2" width="79.6" height="13.6" rx="2" fill="none" stroke="#264446" stroke-width=".2"/><text x="40" y="9" text-anchor="middle" font-family="sans-serif" font-size="'+Math.min(5,70/n.inscription.length)+'">'+e+"</text></svg>"}}(()=>{let n={dial:"Dial",shadow:"Shadow",planar:"Planar",custom:"Personalizado",digital:"Digital",video:"Video",poem:"Poem",picture:"Picture",calendar:"Calendar",ring:"Ring"},e={dial:'<circle cx="5" cy="5" r="2.4"/><path d="M12 18V7" stroke-width="2.4"/><path d="M12 18l8.5-3"/><ellipse cx="12" cy="18" rx="10" ry="4"/>',shadow:'<circle cx="6" cy="5" r="3"/><path d="M3 11 8 21h14L12 6M7 15l6-6 4 6-7 3z" /><path d="m8 21 9-6 5 6" fill="currentColor"/>',planar:'<path d="m2 8 13-5 7 4-13 5Zm0 4 7 4 13-5M2 16l7 4 13-5M7 8l7-3m-4 4 7-3"/>',custom:'<path d="M3 4h8M3 4v17h17v-8M7 16l1-4L18 2l4 4-10 10-5 1ZM15 5l4 4"/>',magic:'<circle cx="12" cy="12" r="10" stroke-dasharray="1 2.14" stroke-width="3"/><circle cx="12" cy="12" r="7"/><path d="M5 15 18 7 11 19Z" fill="currentColor"/>',digital:'<g transform="rotate(22 12 12)"><path d="M6 5q6-6 12 0v13q-6 6-12 0Z M6 5q6 5 12 0 M9 10v7m3-7v8m3-8v7" stroke-dasharray="65 0"/><path d="M8 12h8m-8 3h8" stroke="#151e21"/></g>',video:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 8h18M3 16h18M7 5v3m5-3v3m5-3v3M7 16v3m5-3v3m5-3v3M10 10l4 2-4 2z"/>',poem:'<path d="M3 21 16 8M6 18Q5 5 21 3q0 6-3 9l-5 1 3 1q-3 4-10 4ZM12 21h9"/>',picture:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 17 6-6 5 5 3-3 5 5"/><circle cx="16" cy="9" r="2"/>',calendar:'<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="11" ry="7" transform="rotate(-36 12 12)"/><circle cx="18" cy="4" r="2" fill="currentColor"/>',ring:'<g transform="rotate(28 12 12)"><ellipse cx="12" cy="13" rx="7" ry="9"/><ellipse cx="13" cy="13" rx="5" ry="8"/><path d="M10 4V2h4v2M2 7l15 10"/><circle cx="17" cy="17" r="1" fill="currentColor"/></g>',lab:'<path d="M3 19 12 3l9 16ZM1 11h10l10 4m-10-4 11-2m-11 2 11 1"/>'},t=g=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+e[g]+"</svg>",i=["digital","planar","shadow","ring","dial"],r=["digital","video","poem","picture","calendar","custom"],s={fijo:"Fijo",movil1:"M\xF3vil",movil2:"Doble"},a=g=>g==="custom"?n[g]:"Sun"+n[g],o=g=>g==="digital"?"SunClock":a(g);function l(g){try{return localStorage.getItem("solar.nav."+g)}catch{}}function c(g,y){try{localStorage.setItem("solar.nav."+g,y)}catch{}}function u(g){let y=l(g);return r.includes(y)?y:"digital"}function d(g,y){return"#"+(g==="ring"?"ring":(g==="planar"?"planar/":"")+y)}function h(){let g=location.hash.slice(1)||new URLSearchParams(location.search).get("mode")||l("last")||"digital",[y,m]=g.split("/"),p=y==="planar"||y==="lab"?"planar":y==="ring"?"ring":"digital",w=p==="planar"||m&&y==="digital"?m:y;return{family:p,mode:r.includes(w)?w:u(p)}}function f(g,y=!1,m=!1){let p=I=>document.querySelector(I),w=y?"lab":g,_=document.createElement("style");_.textContent=`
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
@media print{header#bar,nav#tools{display:none}}`,_.textContent+=`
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
`,document.head.append(_);let b=document.createElement("button"),E=matchMedia("(prefers-color-scheme: light)");b.id="tone",p("#help").before(b);let M="auto";try{M=localStorage.getItem("solar.theme")||M}catch{}function S(){document.documentElement.dataset.theme=M==="auto"?E.matches?"light":"dark":M;let I=O=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;pointer-events:none" aria-hidden="true">'+O+"</svg>";b.innerHTML=I({auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',dark:'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>'}[M]);let P=p("button#reset[aria-label*=Restablecer]");P&&(P.innerHTML=I('<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>')),b.title="Tema \xB7 "+{auto:"Autom\xE1tico",light:"Claro",dark:"Oscuro"}[M]+" \xB7 Cambiar",b.setAttribute("aria-label",b.title)}b.onclick=()=>{M={auto:"light",light:"dark",dark:"auto"}[M];try{localStorage.setItem("solar.theme",M)}catch{}S()},E.addListener(S),S(),document.addEventListener("DOMContentLoaded",S),addEventListener("storage",I=>{I.key==="solar.theme"&&(M=I.newValue||"auto",S())}),p("header").id="bar",p("#brand").href="/sunmagic/",p("#brand").innerHTML=t("magic")+"<span>SunMagic</span>",p("#help").textContent=m?"Taller":"Manual";let C=p("nav");C.id="tools",C.setAttribute("aria-label","Instrumentos");let A=p("h1");A.className=m?"guideTitle":"instrument",_.textContent+=`
#tools a{font:500 clamp(13px,3vw,15px) system-ui;gap:6px;min-height:44px}
.instrument{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:transparent!important}
.instrument select{font:500 15px system-ui;min-height:40px;margin:0;padding:5px 10px;width:auto;max-width:100%;border-radius:9px}
.instrument label{display:flex;align-items:center;gap:8px;margin:0}
.instrument .caption{font:14px/1.45 system-ui;color:var(--muted);max-width:75ch}
#forms .model .tabs,#forms .model h1,#forms .model .eyebrow{display:none}
#bar #brand{cursor:pointer}
@media(max-width:600px){.instrument .caption{display:none}#tools a{flex-direction:row;gap:3px;font-size:12px}#tools a svg{width:18px}}
@media(max-width:600px){#tools a{flex-direction:column;font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}
`;let x=location.pathname.startsWith("/sunring-design/")&&window.parent!==window,v={};for(let I of i){let P=v[I]=document.createElement("a");P.innerHTML=t(I)+"<span>"+a(I)+"</span>",P.onclick=O=>{O.ctrlKey||O.metaKey||O.shiftKey||O.altKey||(I==="shadow"||I==="dial")&&g!==I||(x&&I!=="ring"?(O.preventDefault(),parent.postMessage({sunFamily:I},location.origin)):!m&&P.hasAttribute("aria-current")&&O.preventDefault())},C.append(P)}let R=p("link[rel=icon]")||document.createElement("link");R.rel="icon",document.head.append(R);function N(I,P,O=""){let z=I==="ring";!m&&I!=="shadow"&&I!=="dial"&&(c("last",d(I,P).slice(1)),z||c(I,P));for(let Z of i){let q=v[Z];q.removeAttribute("aria-current"),Z===I&&q.setAttribute("aria-current","page"),q.href=Z==="dial"||Z==="shadow"?"/sunmagic/"+Z+"/":(m||z||g==="shadow"||g==="dial"?"/sunmagic/":"")+d(Z,u(Z)),x&&(q.target="_top")}A.innerHTML="";let W=z?"ring":P;if(m)A.innerHTML=t(W)+"Manual \xB7 "+(I==="planar"?"SunPlanar \xB7 ":"")+o(W);else if(I==="dial"){A.innerHTML="";let Z=document.createElement("span");Z.className="caption",Z.textContent=O,A.append(Z)}else{let Z=document.createElement("label"),q=document.createElement("select");Z.innerHTML=t(W),q.id="variant",q.setAttribute("aria-label","Modo de "+a(I));for(let se of z?Object.keys(s):r)q.add(new Option(z?s[se]:o(se),se));q.value=P,q.onchange=()=>{z?p('#forms [data-mode="'+q.value+'"]')?.click():location.hash=d(I,q.value)},Z.append(q),A.append(Z);let he=document.createElement("span");he.className="caption",he.textContent=O,A.append(he)}R.href="data:image/svg+xml,"+encodeURIComponent(t(I).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" color="#e5ac55" '))}SunIdentity.refresh=N,N(g==="dial"?"dial":g==="shadow"?"shadow":g==="ring"?"ring":y?"planar":"digital",g==="ring"?"movil1":g),p("#brand").href="/sunmagic/changelog.html#magic",p("#brand").title="Versiones e historial de SunMagic",m&&x&&(p("#help").href="./")}globalThis.SunIdentity={mount:f,icon:t,route:h,last:u,hash:d,label:a,program:o}})();(()=>{let n={Silueta:["Una luz re\xFAne las sombras de las piezas en una figura.","M5 10L45 22 5 35M32 9V35M55 6V39"],Anamorfosis:["Alinea los fragmentos para ver la imagen desde el foco puntual.","M3 22L57 4M3 22L57 40M21 18V26M39 10V30M56 5V39"],Multisombra:["De dos a cuatro luces alternas proyectan figuras distintas con las mismas piezas.","M3 5L54 37M3 37L54 5M30 13V31M55 4V38"],Articulado:["Gira cada pieza sobre su centro y observa c\xF3mo cambia la sombra.","M8 32L29 21 51 9M24 21a5 5 0 1 0 10 0a5 5 0 1 0-10 0"],Puzle:["Recupera la figura girando los fragmentos. Soluci\xF3n restablece la orientaci\xF3n.","M5 7H25V19H35V34H5ZM38 9H55V26H42"],Solar:["Elige latitud, fecha y hora solar para proyectar sobre el plano.","M4 35Q30 -18 56 35M4 36H58M30 8L42 35"],digital:["Proyecta las horas mediante canales orientados hacia el Sol.","M8 9V34M20 9V34M32 9V34M44 9V34M6 4L54 39"],video:["Convierte el movimiento de un v\xEDdeo en fotogramas solares.","M14 5L47 22 14 39Z"],picture:["Alterna im\xE1genes de alto contraste a distintas horas.","M4 5H55V37H4ZM5 32L21 15 34 29 44 20 55 31"],poem:["Asigna un verso a cada posici\xF3n del Sol.","M7 9H50M7 18H39M7 27H55M7 36H30"],calendar:["Usa la declinaci\xF3n solar para distinguir estaciones.","M4 34Q30 -19 56 34M4 34Q30 5 56 34M4 34H56"],custom:["Dibuja o importa matrices para definir tu secuencia.","M8 6H49V37H8ZM21 6V37M35 6V37M8 21H49"],fijo:["Orificio fijo y escalas interiores para leer cada mes.","M29 4a18 18 0 1 0 .1 0M14 12L43 32"],movil1:["Gira el collar hasta la fecha de uso para leer la hora.","M30 4a18 18 0 1 0 .1 0M4 22H56"],libra:["Centra la rendija e iguala la luz de dos ventanas.","M8 6L27 11V34L8 29ZM33 11L52 6V29L33 34ZM13 15V25M18 16V26M22 17V27"],cielo:["Aros cruzados y una esfera que se\xF1ala la fecha.","M30 4a18 18 0 1 0 .1 0M12 24Q30 34 48 19M20 38L40 6"],chronos:["Escala uniforme en un semicilindro.","M8 12Q12 38 52 30M8 20Q14 46 52 38M8 12V20M52 30V38M23 38L27 31M38 11L42 4M27 31C22 22 29 12 38 11C43 20 36 30 27 31Z"],subsolaris:["Un espejo proyecta el Sol sobre una c\xFApula.","M5 27C9 3 45 -1 56 22C42 10 19 12 5 27ZM25 31H35M30 31V40M21 40H39M50 27L30 31 25 11"],polaris:["Disco ecuatorial con un mapa en cada cara.","M30 8a22 13 0 1 0 .1 0M30 2V40M8 21H52M15 12L45 30M45 12L15 30"],vetro:["Horas y estaciones sobre una pared.","M8 5H52V39H8ZM30 11L14 34M30 11L24 35M30 11L36 35M30 11L46 34"],orbis:["Un rayo refractado cruza un bloque transparente.","M23 8H37L52 34H8ZM18 2L30 8 36 34"],patio:["Tu propia sombra da la hora en el suelo.","M30 5a3 3 0 1 0 .1 0M30 12V24M30 24L25 33M30 24L35 33M24 17H36M30 22a24 9 0 1 0 .1 0"],movil2:["Dos caras de lectura para dos ubicaciones. Elige la cara que corresponde.","M30 4a18 18 0 1 0 .1 0M5 16H55M5 27H55"]},e=document.createElement("style");e.textContent=`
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
`,document.head.append(e);let t=a=>'<svg aria-hidden="true" viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+n[a][1]+'"/></svg>';SunIdentity.glyph=t,SunIdentity.about=a=>n[a]?.[0]||"",SunIdentity.help=function({title:a,art:o,lead:l,rows:c=[],more:u=[],link:d}){let h=document.getElementById("helpBox"),f=(w,_)=>{let b=document.createElement(w);return _&&(b.textContent=_),b};h||(h=f("dialog"),h.id="helpBox",h.onclick=w=>{w.target===h&&h.close()},document.body.append(h));let g=f("div"),y=f("button","\xD7"),m=f("div");if(g.className="helpBar",y.type="button",y.setAttribute("aria-label","Cerrar"),y.onclick=()=>h.close(),g.append(f("h2",a),y),m.className="helpText",o){let w=f("figure");w.innerHTML='<svg aria-hidden="true" viewBox="0 0 268 100" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+o+"</svg>",m.append(w)}for(let w of[l].flat().filter(Boolean))m.append(f("p",w));let p=w=>{let _=f("dl");for(let[b,E]of w)_.append(f("dt",b),f("dd",E));m.append(_)};c.length&&p(c);for(let w of u)m.append(f("h3",w.title),f("p",w.lead)),w.rows?.length&&p(w.rows);if(d){let w=f("a",d[0]);w.href=d[1],m.append(w)}h.setAttribute("aria-label",a),h.replaceChildren(g,m),h.showModal(),h.scrollTop=0},SunIdentity.infoButton=function(a,o){let l=document.createElement("button");return l.type="button",l.className="infoBtn",l.setAttribute("aria-label","Informaci\xF3n \xB7 "+a),l.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.5"/></svg>',l.onclick=c=>{c.preventDefault(),c.stopPropagation(),o()},l};let i="solar.open";SunIdentity.owner=function(a){if(!a||typeof a!="object")return null;if(typeof a.type=="string"&&a.type.startsWith("sundial-")){let o=a.model||"libra";return/^[a-z]+$/.test(o)?{family:"dial",mode:o,url:"/sunmagic/dial/#"+o}:null}if(a.type==="sunshadow-1"||a.state?.parts&&Array.isArray(a.solution))return{family:"shadow",mode:"shadow",url:"/sunmagic/shadow/"};if(a.type==="sunring-1")return{family:"ring",mode:"ring",url:"/sunmagic/#ring"};if(typeof a.mode=="string"&&a.values&&typeof a.values=="object"){let o=a.planar?"planar":"digital";return["digital","video","poem","picture","calendar","custom"].includes(a.mode)?{family:o,mode:a.mode,url:"/sunmagic/"+SunIdentity.hash(o,a.mode)}:null}return null},SunIdentity.project=function({panel:a,here:o,save:l,open:c,restore:u,inset:d=!1}){let h=(C,A,x)=>{let v=document.createElement(C);return A&&!document.getElementById(A)&&(v.id=A),x&&(v.textContent=x),v},f=h("summary","","Proyecto"),g=h("div"),y=h("p","projectNote"),m=h("small","","Este navegador recuerda tu \xFAltimo dise\xF1o. El archivo sirve para conservar varios o llevarlos a otro dispositivo."),p=h("button","save","Guardar archivo"),w=h("button","open","Abrir archivo"),_=h("button","","Restaurar modelo"),b=h("input","load");for(let C of[p,w,_])C.type="button";g.className="projectActions",y.setAttribute("role","status"),b.type="file",b.accept=".json,application/json",b.hidden=!0,b.setAttribute("aria-label","Archivo de proyecto");let E=h("div");E.className=d?"projectInset":"",g.append(p,w,_),E.append(g,b,y,m),a.append(f,E);let M=C=>y.textContent=C;f.append(SunIdentity.infoButton("Proyecto",()=>SunIdentity.help({title:"Proyecto",art:'<path d="M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108"/><path class="moving" stroke="#edc489" stroke-width="3" d="M148 50H196M184 38L196 50 184 62"/>',lead:"Tu dise\xF1o cabe en un archivo peque\xF1o. Gu\xE1rdalo antes de hacer pruebas y podr\xE1s volver a este punto.",rows:[["Guardar archivo","Descarga el dise\xF1o completo. Sirve para seguir otro d\xEDa o en otro ordenador."],["Abrir archivo","Recupera un dise\xF1o guardado. Si es de otro instrumento de SunMagic, te lleva a \xE9l."],["Restaurar modelo","Vuelve a las medidas de partida. Guarda antes si quieres conservar lo que tienes."]]}))),p.onclick=()=>{try{let C=o(),A=l(),x=document.createElement("a"),v=new Date,R=N=>String(N).padStart(2,"0");x.href=URL.createObjectURL(new Blob([JSON.stringify(A,null,1)],{type:"application/json"})),x.download="sun"+C.family+(C.mode===C.family?"":"-"+C.mode)+"-"+v.getFullYear()+R(v.getMonth()+1)+R(v.getDate())+".json",x.click(),setTimeout(()=>URL.revokeObjectURL(x.href),3e4),M("Proyecto guardado en "+x.download+".")}catch(C){M("No se pudo guardar el proyecto."),console.error(C)}},w.onclick=()=>b.click(),_.onclick=()=>{u(),M("Modelo restaurado.")};async function S(C){try{await c(C),M("Proyecto abierto.")}catch(A){M("No se pudo abrir. Se conserva el dise\xF1o que ten\xEDas."),console.warn(A)}}return b.onchange=async()=>{let C=b.files[0];if(C)try{if(C.size>3e7)throw Error("tama\xF1o");let A=JSON.parse(await C.text()),x=SunIdentity.owner(A),v=o();if(!x)throw Error("tipo");if(x.family===v.family&&(x.mode===v.mode||!["digital","planar"].includes(x.family)))return await S(A);try{sessionStorage.setItem(i,JSON.stringify(A))}catch{return M("Este proyecto es de Sun"+x.family[0].toUpperCase()+x.family.slice(1)+". \xC1brelo desde ese taller.")}let R=window.top,N=new URL(x.url,location.origin).pathname===R.location.pathname;R.location.href=x.url,N&&R.location.reload()}catch(A){M("El archivo no es un proyecto de SunMagic."),console.warn(A)}finally{b.value=""}},{say:M,resume(){let C;try{C=JSON.parse(sessionStorage.getItem(i))}catch{}let A=SunIdentity.owner(C),x=o();return!A||A.family!==x.family||["digital","planar"].includes(A.family)&&A.mode!==x.mode?!1:(sessionStorage.removeItem(i),a.open=!0,S(C),!0)}}},SunIdentity.chooser=function(a,o,l){let c=document.createElement("dialog");c.className="modeMenu",c.setAttribute("aria-label",a);let u=document.createElement("div"),d=document.createElement("strong"),h=document.createElement("button"),f=document.createElement("div");return u.className="menuBar",d.textContent=a,h.type="button",h.textContent="\xD7",h.setAttribute("aria-label","Cerrar"),h.onclick=()=>c.close(),u.append(d,h),f.className="menuGrid",c.append(u,f),document.body.append(c),c.onclick=g=>{g.target===c&&c.close()},c.fill=g=>{f.replaceChildren();for(let y of o()){let m=document.createElement("button"),p=document.createElement("span"),w=document.createElement("strong"),_=document.createElement("small"),b=document.createElement("i");m.type="button",m.dataset.model=y.key,b.innerHTML=t(y.key),w.textContent=y.name,_.textContent=y.text||n[y.key][0],p.append(w,_),m.append(b,p),m.setAttribute("aria-pressed",String(y.key===g)),m.onclick=()=>{c.close(),y.key!==g&&l(y.key)},f.append(m)}},c.show_=g=>{c.fill(g),c.showModal(),c.querySelector("[aria-pressed=true]")?.focus()},c},SunIdentity.face=(a,o,l)=>{a.innerHTML=t(o)+'<span></span><em aria-hidden="true">\u25BE</em>',a.children[1].textContent=l};function r(a){let o=document.createElement("button");o.type="button",o.className="modeOpen",o.setAttribute("aria-haspopup","dialog");let l=document.querySelector("#tools [aria-current]")?.textContent.trim()||"SunMagic",c=SunIdentity.chooser(l+" \xB7 Elige modalidad",()=>[...a.options].map(h=>({key:h.value,name:h.text})),h=>{a.value=h,a.dispatchEvent(new Event("change",{bubbles:!0}))});a.after(o),a.classList.add("enhanced"),a.tabIndex=-1,a.setAttribute("aria-hidden","true");function u(){let h=a.selectedOptions[0];!h||!n[h.value]||(SunIdentity.face(o,h.value,h.text),o.setAttribute("aria-label","Modo \xB7 "+h.text))}a.addEventListener("change",()=>queueMicrotask(u)),a.syncMenu=u,u(),o.onclick=h=>{h.preventDefault(),c.show_(a.value)};let d=new MutationObserver(()=>{a.isConnected||(c.remove(),d.disconnect())});d.observe(a.closest("h1")||a.parentNode,{childList:!0,subtree:!0})}function s(){for(let a of document.querySelectorAll("select#variant:not(.enhanced),select#mode:not(.enhanced)"))a.options.length&&[...a.options].every(o=>n[o.value])&&r(a)}addEventListener("DOMContentLoaded",()=>{s(),new MutationObserver(s).observe(document.body,{childList:!0,subtree:!0})})})();var{sin:xd,cos:yd,tan:vd,asin:pp,sqrt:mp,min:_s,max:fa,abs:sl,PI:_d}=Math,bd=_d/180,gd=_d/720,rl=new Map;function pa(n,e,t){let i=[n,e,t].join("/");if(rl.has(i))return rl.get(i);let{days:r,...s}=Wn(e),a=s[t?"up":"down"],o=fa(...r.map(_=>_.e)),l=pp(fa(1.5/60,1.3/n)),c=a.map(({dec:_,e:b})=>{let E=l+gd*(o-b),M=vd(_*bd);return{q:n*xd(E),z:n*yd(E)*M,t:M}}),u=[_s(...c.map(_=>_.z)),fa(...c.map(_=>_.z))],d=c.slice().sort((_,b)=>_.z-b.z),h=_=>{let b=1/0;for(let{q:E,z:M,t:S}of c)b=_s(b,sl(S)<1e-4?sl(_-M)<.05?E:1/0:mp(E*E+((_-M)/S)**2));for(let E=1;E<d.length;E++)if(_>=d[E-1].z&&_<=d[E].z){let M=(_-d[E-1].z)/(d[E].z-d[E-1].z||1);b=_s(b,d[E-1].q+M*(d[E].q-d[E-1].q));break}return b},f=90,g=.17*n,y=[];for(let _=0;_<=f;_++){let b=u[0]+(u[1]-u[0])*_/f;y.push([h(b),b])}let m=(_,b)=>Array.from({length:12},(E,M)=>{let S=(M+1)/12,C=_+b*g*S,A=b<0?y[0][0]:y.at(-1)[0];return[_s(h(C),1+(A-1)*(1-S)**2.4),C]}),w={body:[...m(u[0],-1).reverse(),...y,...m(u[1],1)],lead:l/gd+o,span:[u[0]-g,u[1]+g]};return rl.set(i,w),w}function Md({body:n},e,t){let i=vd(t*bd),r=0,s=.5;for(let a=0;a<26;a++){let o=(r+s)/2,l=e*xd(o),c=e*yd(o)*i,u=!1;for(let d=1;d<n.length&&!u;d++){let[h,f]=n[d-1],[g,y]=n[d];for(let m of[f,(f+y)/2,fa(f,_s(y,c))]){let p=h+(g-h)*(m-f)/(y-f),w=sl(m-c)<1e-9?0:i?(m-c)/i:1/0;if(l*l+w*w<p*p){u=!0;break}}}u?r=o:s=o}return s}var gp=0,Sd=1,xp=2;var Ah=1,hu=2,ai=3,Pi=0,zt=1,$t=2,Ci=0,Lr=1,wd=2,Ed=3,Ad=4,yp=5,ji=100,vp=101,_p=102,bp=103,Mp=104,Sp=200,wp=201,Ep=202,Ap=203,Hl=204,Gl=205,Tp=206,Cp=207,Rp=208,Pp=209,Ip=210,Lp=211,Dp=212,Up=213,Np=214,Wl=0,ql=1,Xl=2,Fr=3,jl=4,Yl=5,Zl=6,Jl=7,Th=0,Fp=1,zp=2,Ri=0,Op=1,Bp=2,kp=3,fu=4,Vp=5,Hp=6,Gp=7;var Ch=300,zr=301,Or=302,$l=303,Kl=304,xo=306,Ql=1e3,Ji=1001,ec=1002,yn=1003,Wp=1004;var ma=1005;var Dn=1006,al=1007;var $i=1008;var ui=1009,Rh=1010,Ph=1011,Ls=1012,pu=1013,Qi=1014,li=1015,Vs=1016,mu=1017,gu=1018,Br=1020,Ih=35902,Lh=1021,Dh=1022,Un=1023,Uh=1024,Nh=1025,Dr=1026,kr=1027,Fh=1028,xu=1029,zh=1030,yu=1031;var vu=1033,ka=33776,Va=33777,Ha=33778,Ga=33779,tc=35840,nc=35841,ic=35842,rc=35843,sc=36196,ac=37492,oc=37496,lc=37808,cc=37809,uc=37810,dc=37811,hc=37812,fc=37813,pc=37814,mc=37815,gc=37816,xc=37817,yc=37818,vc=37819,_c=37820,bc=37821,Wa=36492,Mc=36494,Sc=36495,Oh=36283,wc=36284,Ec=36285,Ac=36286;var Xa=2300,Tc=2301,ol=2302,Td=2400,Cd=2401,Rd=2402;var qp=3200,Xp=3201;var Bh=0,jp=1,Ti="",Gt="srgb",Li="srgb-linear",_u="display-p3",yo="display-p3-linear",ja="linear",ht="srgb",Ya="rec709",Za="p3";var gr=7680;var Pd=519,Yp=512,Zp=513,Jp=514,kh=515,$p=516,Kp=517,Qp=518,em=519,Id=35044;var Ld="300 es",ci=2e3,Ja=2001,Ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ll=Math.PI/180,Cc=180/Math.PI;function $r(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]).toLowerCase()}function Lt(n,e,t){return Math.max(e,Math.min(t,n))}function tm(n,e){return(n%e+e)%e}function cl(n,e,t){return(1-t)*n+t*e}function bs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Zt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ge=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class n{constructor(e,t,i,r,s,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],y=r[0],m=r[3],p=r[6],w=r[1],_=r[4],b=r[7],E=r[2],M=r[5],S=r[8];return s[0]=a*y+o*w+l*E,s[3]=a*m+o*_+l*M,s[6]=a*p+o*b+l*S,s[1]=c*y+u*w+d*E,s[4]=c*m+u*_+d*M,s[7]=c*p+u*b+d*S,s[2]=h*y+f*w+g*E,s[5]=h*m+f*_+g*M,s[8]=h*p+f*b+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*s,f=c*s-a*l,g=t*d+i*h+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(r*c-u*i)*y,e[2]=(o*i-r*a)*y,e[3]=h*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-o*t)*y,e[6]=f*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ul.makeScale(e,t)),this}rotate(e){return this.premultiply(ul.makeRotation(-e)),this}translate(e,t){return this.premultiply(ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ul=new Xe;function Vh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $a(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function nm(){let n=$a("canvas");return n.style.display="block",n}var Dd={};function qa(n){n in Dd||(Dd[n]=!0,console.warn(n))}function im(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function rm(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function sm(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ud=new Xe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Nd=new Xe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ms={[Li]:{transfer:ja,primaries:Ya,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[Gt]:{transfer:ht,primaries:Ya,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[yo]:{transfer:ja,primaries:Za,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Nd),fromReference:n=>n.applyMatrix3(Ud)},[_u]:{transfer:ht,primaries:Za,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Nd),fromReference:n=>n.applyMatrix3(Ud).convertLinearToSRGB()}},am=new Set([Li,yo]),it={enabled:!0,_workingColorSpace:Li,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!am.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Ms[e].toReference,r=Ms[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Ms[n].primaries},getTransfer:function(n){return n===Ti?ja:Ms[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(Ms[e].luminanceCoefficients)}};function Ur(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function dl(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xr,Rc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{xr===void 0&&(xr=$a("canvas")),xr.width=e.width,xr.height=e.height;let i=xr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=xr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$a("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ur(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ur(t[i]/255)*255):t[i]=Ur(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},om=0,Ka=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=$r(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(hl(r[a].image)):s.push(hl(r[a]))}else s=hl(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function hl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Rc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lm=0,cn=class n extends Ii{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ji,r=Ji,s=Dn,a=$i,o=Un,l=ui,c=n.DEFAULT_ANISOTROPY,u=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=$r(),this.name="",this.source=new Ka(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ch)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ql:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case ec:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ql:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case ec:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Ch;cn.DEFAULT_ANISOTROPY=1;var ot=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,b=(f+1)/2,E=(p+1)/2,M=(u+h)/4,S=(d+y)/4,C=(g+m)/4;return _>b&&_>E?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=M/i,s=S/i):b>E?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=M/r,s=C/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=S/s,r=C/s),this.set(i,r,s,t),this}let w=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(d-y)/w,this.z=(h-u)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pc=class extends Ii{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new cn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ka(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends Pc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Qa=class extends cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=yn,this.minFilter=yn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ic=class extends cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=yn,this.minFilter=yn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],h=s[a+0],f=s[a+1],g=s[a+2],y=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(d!==y||l!==h||c!==f||u!==g){let m=1-o,p=l*h+c*f+u*g+d*y,w=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let E=Math.sqrt(_),M=Math.atan2(E,p*w);m=Math.sin(m*M)/E,o=Math.sin(o*M)/E}let b=o*w;if(l=l*m+h*b,c=c*m+f*b,u=u*m+g*b,d=d*m+y*b,m===1-o){let E=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=E,c*=E,u*=E,d*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[a],h=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-o*f,e[t+2]=c*g+u*f+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),d=o(s/2),h=l(i/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=a*d+this._w*h,this._x=i*d+this._x*h,this._y=r*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fl.copy(this).projectOnVector(e),this.sub(fl)}reflect(e){return this.sub(fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fl=new B,Fd=new vn,Nn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(s,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ga.copy(i.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ss),xa.subVectors(this.max,Ss),yr.subVectors(e.a,Ss),vr.subVectors(e.b,Ss),_r.subVectors(e.c,Ss),bi.subVectors(vr,yr),Mi.subVectors(_r,vr),ki.subVectors(yr,_r);let t=[0,-bi.z,bi.y,0,-Mi.z,Mi.y,0,-ki.z,ki.y,bi.z,0,-bi.x,Mi.z,0,-Mi.x,ki.z,0,-ki.x,-bi.y,bi.x,0,-Mi.y,Mi.x,0,-ki.y,ki.x,0];return!pl(t,yr,vr,_r,xa)||(t=[1,0,0,0,1,0,0,0,1],!pl(t,yr,vr,_r,xa))?!1:(ya.crossVectors(bi,Mi),t=[ya.x,ya.y,ya.z],pl(t,yr,vr,_r,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ti=[new B,new B,new B,new B,new B,new B,new B,new B],Pn=new B,ga=new Nn,yr=new B,vr=new B,_r=new B,bi=new B,Mi=new B,ki=new B,Ss=new B,xa=new B,ya=new B,Vi=new B;function pl(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Vi.fromArray(n,s);let o=r.x*Math.abs(Vi.x)+r.y*Math.abs(Vi.y)+r.z*Math.abs(Vi.z),l=e.dot(Vi),c=t.dot(Vi),u=i.dot(Vi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var cm=new Nn,ws=new B,ml=new B,Ds=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):cm.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ws.subVectors(e,this.center);let t=ws.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ws,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ws.copy(e.center).add(ml)),this.expandByPoint(ws.copy(e.center).sub(ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ni=new B,gl=new B,va=new B,Si=new B,xl=new B,_a=new B,yl=new B,Lc=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){gl.copy(e).add(t).multiplyScalar(.5),va.copy(t).sub(e).normalize(),Si.copy(this.origin).sub(gl);let s=e.distanceTo(t)*.5,a=-this.direction.dot(va),o=Si.dot(this.direction),l=-Si.dot(va),c=Si.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=s*u,d>=0)if(h>=-g)if(h<=g){let y=1/u;d*=y,h*=y,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(gl).addScaledVector(va,h),f}intersectSphere(e,t){ni.subVectors(e.center,this.origin);let i=ni.dot(this.direction),r=ni.dot(ni)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,i,r,s){xl.subVectors(t,e),_a.subVectors(i,e),yl.crossVectors(xl,_a);let a=this.direction.dot(yl),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Si.subVectors(this.origin,e);let l=o*this.direction.dot(_a.crossVectors(Si,_a));if(l<0)return null;let c=o*this.direction.dot(xl.cross(Si));if(c<0||l+c>a)return null;let u=-o*Si.dot(yl);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class n{constructor(e,t,i,r,s,a,o,l,c,u,d,h,f,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,d,h,f,g,y,m)}set(e,t,i,r,s,a,o,l,c,u,d,h,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/br.setFromMatrixColumn(e,0).length(),s=1/br.setFromMatrixColumn(e,1).length(),a=1/br.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=a*u,f=a*d,g=o*u,y=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-y*c,t[9]=-o*l,t[2]=y-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,g=c*u,y=c*d;t[0]=h+y*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=y+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,g=c*u,y=c*d;t[0]=h-y*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=y-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,g=o*u,y=o*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+y,t[1]=l*d,t[5]=y*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*u,t[4]=y-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-y*d}else if(e.order==="XZY"){let h=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+y,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(um,e,dm)}lookAt(e,t,i){let r=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),wi.crossVectors(i,on),wi.lengthSq()===0&&(Math.abs(i.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),wi.crossVectors(i,on)),wi.normalize(),ba.crossVectors(on,wi),r[0]=wi.x,r[4]=ba.x,r[8]=on.x,r[1]=wi.y,r[5]=ba.y,r[9]=on.y,r[2]=wi.z,r[6]=ba.z,r[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],y=i[6],m=i[10],p=i[14],w=i[3],_=i[7],b=i[11],E=i[15],M=r[0],S=r[4],C=r[8],A=r[12],x=r[1],v=r[5],R=r[9],N=r[13],U=r[2],I=r[6],P=r[10],O=r[14],z=r[3],W=r[7],Z=r[11],q=r[15];return s[0]=a*M+o*x+l*U+c*z,s[4]=a*S+o*v+l*I+c*W,s[8]=a*C+o*R+l*P+c*Z,s[12]=a*A+o*N+l*O+c*q,s[1]=u*M+d*x+h*U+f*z,s[5]=u*S+d*v+h*I+f*W,s[9]=u*C+d*R+h*P+f*Z,s[13]=u*A+d*N+h*O+f*q,s[2]=g*M+y*x+m*U+p*z,s[6]=g*S+y*v+m*I+p*W,s[10]=g*C+y*R+m*P+p*Z,s[14]=g*A+y*N+m*O+p*q,s[3]=w*M+_*x+b*U+E*z,s[7]=w*S+_*v+b*I+E*W,s[11]=w*C+_*R+b*P+E*Z,s[15]=w*A+_*N+b*O+E*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+s*l*d-r*c*d-s*o*h+i*c*h+r*o*f-i*l*f)+y*(+t*l*f-t*c*h+s*a*h-r*a*f+r*c*u-s*l*u)+m*(+t*c*d-t*o*f-s*a*d+i*a*f+s*o*u-i*c*u)+p*(-r*o*u-t*l*d+t*o*h+r*a*d-i*a*h+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],w=d*m*c-y*h*c+y*l*f-o*m*f-d*l*p+o*h*p,_=g*h*c-u*m*c-g*l*f+a*m*f+u*l*p-a*h*p,b=u*y*c-g*d*c+g*o*f-a*y*f-u*o*p+a*d*p,E=g*d*l-u*y*l-g*o*h+a*y*h+u*o*m-a*d*m,M=t*w+i*_+r*b+s*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/M;return e[0]=w*S,e[1]=(y*h*s-d*m*s-y*r*f+i*m*f+d*r*p-i*h*p)*S,e[2]=(o*m*s-y*l*s+y*r*c-i*m*c-o*r*p+i*l*p)*S,e[3]=(d*l*s-o*h*s-d*r*c+i*h*c+o*r*f-i*l*f)*S,e[4]=_*S,e[5]=(u*m*s-g*h*s+g*r*f-t*m*f-u*r*p+t*h*p)*S,e[6]=(g*l*s-a*m*s-g*r*c+t*m*c+a*r*p-t*l*p)*S,e[7]=(a*h*s-u*l*s+u*r*c-t*h*c-a*r*f+t*l*f)*S,e[8]=b*S,e[9]=(g*d*s-u*y*s-g*i*f+t*y*f+u*i*p-t*d*p)*S,e[10]=(a*y*s-g*o*s+g*i*c-t*y*c-a*i*p+t*o*p)*S,e[11]=(u*o*s-a*d*s-u*i*c+t*d*c+a*i*f-t*o*f)*S,e[12]=E*S,e[13]=(u*y*r-g*d*r+g*i*h-t*y*h-u*i*m+t*d*m)*S,e[14]=(g*o*r-a*y*r-g*i*l+t*y*l+a*i*m-t*o*m)*S,e[15]=(a*d*r-u*o*r+u*i*l-t*d*l-a*i*h+t*o*h)*S,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,h=s*c,f=s*u,g=s*d,y=a*u,m=a*d,p=o*d,w=l*c,_=l*u,b=l*d,E=i.x,M=i.y,S=i.z;return r[0]=(1-(y+p))*E,r[1]=(f+b)*E,r[2]=(g-_)*E,r[3]=0,r[4]=(f-b)*M,r[5]=(1-(h+p))*M,r[6]=(m+w)*M,r[7]=0,r[8]=(g+_)*S,r[9]=(m-w)*S,r[10]=(1-(h+y))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=br.set(r[0],r[1],r[2]).length(),a=br.set(r[4],r[5],r[6]).length(),o=br.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],In.copy(this);let c=1/s,u=1/a,d=1/o;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=u,In.elements[5]*=u,In.elements[6]*=u,In.elements[8]*=d,In.elements[9]*=d,In.elements[10]*=d,t.setFromRotationMatrix(In),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=ci){let l=this.elements,c=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),h=(i+r)/(i-r),f,g;if(o===ci)f=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Ja)f=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=ci){let l=this.elements,c=1/(t-e),u=1/(i-r),d=1/(a-s),h=(t+e)*c,f=(i+r)*u,g,y;if(o===ci)g=(a+s)*d,y=-2*d;else if(o===Ja)g=s*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},br=new B,In=new Ve,um=new B(0,0,0),dm=new B(1,1,1),wi=new B,ba=new B,on=new B,zd=new Ve,Od=new vn,Yn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return zd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Od.setFromEuler(this),this.setFromQuaternion(Od,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hm=0,Bd=new B,Mr=new vn,ii=new Ve,Ma=new B,Es=new B,fm=new B,pm=new vn,kd=new B(1,0,0),Vd=new B(0,1,0),Hd=new B(0,0,1),Gd={type:"added"},mm={type:"removed"},Sr={type:"childadded",child:null},vl={type:"childremoved",child:null},Wt=class n extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=$r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new Yn,i=new vn,r=new B(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Xe}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(e,t){return Mr.setFromAxisAngle(e,t),this.quaternion.premultiply(Mr),this}rotateX(e){return this.rotateOnAxis(kd,e)}rotateY(e){return this.rotateOnAxis(Vd,e)}rotateZ(e){return this.rotateOnAxis(Hd,e)}translateOnAxis(e,t){return Bd.copy(e).applyQuaternion(this.quaternion),this.position.add(Bd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(kd,e)}translateY(e){return this.translateOnAxis(Vd,e)}translateZ(e){return this.translateOnAxis(Hd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ma.copy(e):Ma.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(Es,Ma,this.up):ii.lookAt(Ma,Es,this.up),this.quaternion.setFromRotationMatrix(ii),r&&(ii.extractRotation(r.matrixWorld),Mr.setFromRotationMatrix(ii),this.quaternion.premultiply(Mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gd),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mm),vl.child=e,this.dispatchEvent(vl),vl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gd),Sr.child=e,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,e,fm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,pm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Wt.DEFAULT_UP=new B(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new B,ri=new B,_l=new B,si=new B,wr=new B,Er=new B,Wd=new B,bl=new B,Ml=new B,Sl=new B,wl=new ot,El=new ot,Al=new ot,Yi=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ln.subVectors(e,t),r.cross(Ln);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ln.subVectors(r,t),ri.subVectors(i,t),_l.subVectors(e,t);let a=Ln.dot(Ln),o=Ln.dot(ri),l=Ln.dot(_l),c=ri.dot(ri),u=ri.dot(_l),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,si.x),l.addScaledVector(a,si.y),l.addScaledVector(o,si.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return wl.setScalar(0),El.setScalar(0),Al.setScalar(0),wl.fromBufferAttribute(e,t),El.fromBufferAttribute(e,i),Al.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(wl,s.x),a.addScaledVector(El,s.y),a.addScaledVector(Al,s.z),a}static isFrontFacing(e,t,i,r){return Ln.subVectors(i,t),ri.subVectors(e,t),Ln.cross(ri).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Ln.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;wr.subVectors(r,i),Er.subVectors(s,i),bl.subVectors(e,i);let l=wr.dot(bl),c=Er.dot(bl);if(l<=0&&c<=0)return t.copy(i);Ml.subVectors(e,r);let u=wr.dot(Ml),d=Er.dot(Ml);if(u>=0&&d<=u)return t.copy(r);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(wr,a);Sl.subVectors(e,s);let f=wr.dot(Sl),g=Er.dot(Sl);if(g>=0&&f<=g)return t.copy(s);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Er,o);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return Wd.subVectors(s,r),o=(d-u)/(d-u+(f-g)),t.copy(r).addScaledVector(Wd,o);let p=1/(m+y+h);return a=y*p,o=h*p,t.copy(i).addScaledVector(wr,a).addScaledVector(Er,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function Tl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var $e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=it.workingColorSpace){if(e=tm(e,1),t=Lt(t,0,1),i=Lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Tl(a,s,e+1/3),this.g=Tl(a,s,e),this.b=Tl(a,s,e-1/3)}return it.toWorkingColorSpace(this,r),this}setStyle(e,t=Gt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let i=Hh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}copyLinearToSRGB(e){return this.r=dl(e.r),this.g=dl(e.g),this.b=dl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return it.fromWorkingColorSpace(Ft.copy(this),e),Math.round(Lt(Ft.r*255,0,255))*65536+Math.round(Lt(Ft.g*255,0,255))*256+Math.round(Lt(Ft.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.fromWorkingColorSpace(Ft.copy(this),t);let i=Ft.r,r=Ft.g,s=Ft.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.fromWorkingColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=Gt){it.fromWorkingColorSpace(Ft.copy(this),e);let t=Ft.r,i=Ft.g,r=Ft.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL(Sa);let i=cl(Ei.h,Sa.h,t),r=cl(Ei.s,Sa.s,t),s=cl(Ei.l,Sa.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ft=new $e;$e.NAMES=Hh;var gm=0,er=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=$r(),this.name="",this.type="Material",this.blending=Lr,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hl,this.blendDst=Gl,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gr,this.stencilZFail=gr,this.stencilZPass=gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Lr&&(i.blending=this.blending),this.side!==Pi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Hl&&(i.blendSrc=this.blendSrc),this.blendDst!==Gl&&(i.blendDst=this.blendDst),this.blendEquation!==ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Fr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==gr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==gr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},_n=class extends er{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Mt=new B,wa=new ge,Kt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Id,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXY(t,wa.x,wa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=bs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=bs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=bs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=bs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=bs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),r=Zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),r=Zt(r,this.array),s=Zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Id&&(e.usage=this.usage),e}};var to=class extends Kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var no=class extends Kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var rt=class extends Kt{constructor(e,t,i){super(new Float32Array(e),t,i)}},xm=0,xn=new Ve,Cl=new Wt,Ar=new B,ln=new Nn,As=new Nn,Ct=new B,Et=class n extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=$r(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vh(e)?no:to)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Xe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,i){return xn.makeTranslation(e,t,i),this.applyMatrix4(xn),this}scale(e,t,i){return xn.makeScale(e,t,i),this.applyMatrix4(xn),this}lookAt(e){return Cl.lookAt(e),Cl.updateMatrix(),this.applyMatrix4(Cl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new rt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ln.setFromBufferAttribute(s),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];As.setFromBufferAttribute(o),this.morphTargetsRelative?(Ct.addVectors(ln.min,As.min),ln.expandByPoint(Ct),Ct.addVectors(ln.max,As.max),ln.expandByPoint(Ct)):(ln.expandByPoint(As.min),ln.expandByPoint(As.max))}ln.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Ct.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ct));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ct.fromBufferAttribute(o,c),l&&(Ar.fromBufferAttribute(e,c),Ct.add(Ar)),r=Math.max(r,i.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<i.count;C++)o[C]=new B,l[C]=new B;let c=new B,u=new B,d=new B,h=new ge,f=new ge,g=new ge,y=new B,m=new B;function p(C,A,x){c.fromBufferAttribute(i,C),u.fromBufferAttribute(i,A),d.fromBufferAttribute(i,x),h.fromBufferAttribute(s,C),f.fromBufferAttribute(s,A),g.fromBufferAttribute(s,x),u.sub(c),d.sub(c),f.sub(h),g.sub(h);let v=1/(f.x*g.y-g.x*f.y);isFinite(v)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(v),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(v),o[C].add(y),o[A].add(y),o[x].add(y),l[C].add(m),l[A].add(m),l[x].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,A=w.length;C<A;++C){let x=w[C],v=x.start,R=x.count;for(let N=v,U=v+R;N<U;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let _=new B,b=new B,E=new B,M=new B;function S(C){E.fromBufferAttribute(r,C),M.copy(E);let A=o[C];_.copy(A),_.sub(E.multiplyScalar(E.dot(A))).normalize(),b.crossVectors(M,A);let v=b.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,v)}for(let C=0,A=w.length;C<A;++C){let x=w[C],v=x.start,R=x.count;for(let N=v,U=v+R;N<U;N+=3)S(e.getX(N+0)),S(e.getX(N+1)),S(e.getX(N+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let r=new B,s=new B,a=new B,o=new B,l=new B,c=new B,u=new B,d=new B;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),y=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new Kt(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qd=new Ve,Hi=new Lc,Ea=new Ds,Xd=new B,Aa=new B,Ta=new B,Ca=new B,Rl=new B,Ra=new B,jd=new B,Pa=new B,Ye=class extends Wt{constructor(e=new Et,t=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Ra.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],d=s[l];u!==0&&(Rl.fromBufferAttribute(d,e),a?Ra.addScaledVector(Rl,u):Ra.addScaledVector(Rl.sub(t),u))}t.add(Ra)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ea.copy(i.boundingSphere),Ea.applyMatrix4(s),Hi.copy(e.ray).recast(e.near),!(Ea.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(Ea,Xd)===null||Hi.origin.distanceToSquared(Xd)>(e.far-e.near)**2))&&(qd.copy(s).invert(),Hi.copy(e.ray).applyMatrix4(qd),!(i.boundingBox!==null&&Hi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){let m=h[g],p=a[m.materialIndex],w=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=w,E=_;b<E;b+=3){let M=o.getX(b),S=o.getX(b+1),C=o.getX(b+2);r=Ia(this,p,e,i,c,u,d,M,S,C),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let w=o.getX(m),_=o.getX(m+1),b=o.getX(m+2);r=Ia(this,a,e,i,c,u,d,w,_,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){let m=h[g],p=a[m.materialIndex],w=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=w,E=_;b<E;b+=3){let M=b,S=b+1,C=b+2;r=Ia(this,p,e,i,c,u,d,M,S,C),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let w=m,_=m+1,b=m+2;r=Ia(this,a,e,i,c,u,d,w,_,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function ym(n,e,t,i,r,s,a,o){let l;if(e.side===zt?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Pi,o),l===null)return null;Pa.copy(o),Pa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Pa);return c<t.near||c>t.far?null:{distance:c,point:Pa.clone(),object:n}}function Ia(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Aa),n.getVertexPosition(l,Ta),n.getVertexPosition(c,Ca);let u=ym(n,e,t,i,Aa,Ta,Ca,jd);if(u){let d=new B;Yi.getBarycoord(jd,Aa,Ta,Ca,d),r&&(u.uv=Yi.getInterpolatedAttribute(r,o,l,c,d,new ge)),s&&(u.uv1=Yi.getInterpolatedAttribute(s,o,l,c,d,new ge)),a&&(u.normal=Yi.getInterpolatedAttribute(a,o,l,c,d,new B),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new B,materialIndex:0};Yi.getNormal(Aa,Ta,Ca,h.normal),u.face=h,u.barycoord=d}return u}var Qt=class n extends Et{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(u,3)),this.setAttribute("uv",new rt(d,2));function g(y,m,p,w,_,b,E,M,S,C,A){let x=b/S,v=E/C,R=b/2,N=E/2,U=M/2,I=S+1,P=C+1,O=0,z=0,W=new B;for(let Z=0;Z<P;Z++){let q=Z*v-N;for(let he=0;he<I;he++){let se=he*x-R;W[y]=se*w,W[m]=q*_,W[p]=U,c.push(W.x,W.y,W.z),W[y]=0,W[m]=0,W[p]=M>0?1:-1,u.push(W.x,W.y,W.z),d.push(he/S),d.push(1-Z/C),O+=1}}for(let Z=0;Z<C;Z++)for(let q=0;q<S;q++){let he=h+q+I*Z,se=h+q+I*(Z+1),V=h+(q+1)+I*(Z+1),$=h+(q+1)+I*Z;l.push(he,se,$),l.push(se,V,$),z+=6}o.addGroup(f,z,A),f+=z,h+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Vr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Ht(n){let e={};for(let t=0;t<n.length;t++){let i=Vr(n[t]);for(let r in i)e[r]=i[r]}return e}function vm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var _m={clone:Vr,merge:Ht},bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends er{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bm,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vr(e.uniforms),this.uniformsGroups=vm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},io=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=ci}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ai=new B,Yd=new ge,Zd=new ge,Jt=class extends io{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Cc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ll*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cc*2*Math.atan(Math.tan(ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,t){return this.getViewBounds(e,Yd,Zd),t.subVectors(Zd,Yd)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ll*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tr=-90,Cr=1,Dc=class extends Wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Jt(Tr,Cr,e,t);r.layers=this.layers,this.add(r);let s=new Jt(Tr,Cr,e,t);s.layers=this.layers,this.add(s);let a=new Jt(Tr,Cr,e,t);a.layers=this.layers,this.add(a);let o=new Jt(Tr,Cr,e,t);o.layers=this.layers,this.add(o);let l=new Jt(Tr,Cr,e,t);l.layers=this.layers,this.add(l);let c=new Jt(Tr,Cr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===ci)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ja)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ro=class extends cn{constructor(e,t,i,r,s,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:zr,super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Uc=class extends di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ro(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Qt(5,5,5),s=new Zn({name:"CubemapFromEquirect",uniforms:Vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zt,blending:Ci});s.uniforms.tEquirect.value=t;let a=new Ye(r,s),o=t.minFilter;return t.minFilter===$i&&(t.minFilter=Dn),new Dc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},Pl=new B,Sm=new B,wm=new Xe,oi=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Pl.subVectors(i,t).cross(Sm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Pl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||wm.getNormalMatrix(e),r=this.coplanarPoint(Pl).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new Ds,La=new B,Us=class{constructor(e=new oi,t=new oi,i=new oi,r=new oi,s=new oi,a=new oi){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ci){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],d=r[6],h=r[7],f=r[8],g=r[9],y=r[10],m=r[11],p=r[12],w=r[13],_=r[14],b=r[15];if(i[0].setComponents(l-s,h-c,m-f,b-p).normalize(),i[1].setComponents(l+s,h+c,m+f,b+p).normalize(),i[2].setComponents(l+a,h+u,m+g,b+w).normalize(),i[3].setComponents(l-a,h-u,m-g,b-w).normalize(),i[4].setComponents(l-o,h-d,m-y,b-_).normalize(),t===ci)i[5].setComponents(l+o,h+d,m+y,b+_).normalize();else if(t===Ja)i[5].setComponents(o,d,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(La.x=r.normal.x>0?e.max.x:e.min.x,La.y=r.normal.y>0?e.max.y:e.min.y,La.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(La)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Wh(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Em(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++h,d[h]=y)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let y=d[f];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Fn=class n extends Et{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,d=e/o,h=t/l,f=[],g=[],y=[],m=[];for(let p=0;p<u;p++){let w=p*h-a;for(let _=0;_<c;_++){let b=_*d-s;g.push(b,-w,0),y.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){let _=w+c*p,b=w+c*(p+1),E=w+1+c*(p+1),M=w+1+c*p;f.push(_,b,M),f.push(b,E,M)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(y,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tm=`#ifdef USE_ALPHAHASH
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
#endif`,Cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lm=`#ifdef USE_AOMAP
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
#endif`,Dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Um=`#ifdef USE_BATCHING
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
#endif`,Nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bm=`#ifdef USE_IRIDESCENCE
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
#endif`,km=`#ifdef USE_BUMPMAP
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zm=`#define PI 3.141592653589793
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
} // validated`,Jm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$m=`vec3 transformedNormal = objectNormal;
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
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ng="gl_FragColor = linearToOutputTexel( gl_FragColor );",ig=`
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
}`,rg=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ag=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ug=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fg=`#ifdef USE_GRADIENTMAP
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
}`,pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xg=`uniform bool receiveShadow;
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
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sg=`PhysicalMaterial material;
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
#endif`,wg=`struct PhysicalMaterial {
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
}`,Eg=`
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
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ig=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ng=`#if defined( USE_POINTS_UV )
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
#endif`,Fg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vg=`#ifdef USE_MORPHTARGETS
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
#endif`,Hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yg=`#ifdef USE_NORMALMAP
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
#endif`,Zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,e0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u0=`float getShadowMask() {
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
}`,d0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,f0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,m0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#ifdef USE_TRANSMISSION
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,E0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A0=`uniform sampler2D t2D;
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`#include <common>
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
}`,L0=`#if DEPTH_PACKING == 3200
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
}`,D0=`#define DISTANCE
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
}`,U0=`#define DISTANCE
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`uniform float scale;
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
}`,O0=`uniform vec3 diffuse;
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
}`,B0=`#include <common>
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
}`,k0=`uniform vec3 diffuse;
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
}`,V0=`#define LAMBERT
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
}`,H0=`#define LAMBERT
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
}`,G0=`#define MATCAP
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
}`,W0=`#define MATCAP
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
}`,q0=`#define NORMAL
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
}`,X0=`#define NORMAL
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
}`,j0=`#define PHONG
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
}`,Y0=`#define PHONG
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
}`,Z0=`#define STANDARD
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
}`,J0=`#define STANDARD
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
}`,$0=`#define TOON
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
}`,K0=`#define TOON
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
}`,Q0=`uniform float size;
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
}`,ex=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,nx=`uniform vec3 color;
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
}`,ix=`uniform float rotation;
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
}`,rx=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Am,alphahash_pars_fragment:Tm,alphamap_fragment:Cm,alphamap_pars_fragment:Rm,alphatest_fragment:Pm,alphatest_pars_fragment:Im,aomap_fragment:Lm,aomap_pars_fragment:Dm,batching_pars_vertex:Um,batching_vertex:Nm,begin_vertex:Fm,beginnormal_vertex:zm,bsdfs:Om,iridescence_fragment:Bm,bumpmap_pars_fragment:km,clipping_planes_fragment:Vm,clipping_planes_pars_fragment:Hm,clipping_planes_pars_vertex:Gm,clipping_planes_vertex:Wm,color_fragment:qm,color_pars_fragment:Xm,color_pars_vertex:jm,color_vertex:Ym,common:Zm,cube_uv_reflection_fragment:Jm,defaultnormal_vertex:$m,displacementmap_pars_vertex:Km,displacementmap_vertex:Qm,emissivemap_fragment:eg,emissivemap_pars_fragment:tg,colorspace_fragment:ng,colorspace_pars_fragment:ig,envmap_fragment:rg,envmap_common_pars_fragment:sg,envmap_pars_fragment:ag,envmap_pars_vertex:og,envmap_physical_pars_fragment:yg,envmap_vertex:lg,fog_vertex:cg,fog_pars_vertex:ug,fog_fragment:dg,fog_pars_fragment:hg,gradientmap_pars_fragment:fg,lightmap_pars_fragment:pg,lights_lambert_fragment:mg,lights_lambert_pars_fragment:gg,lights_pars_begin:xg,lights_toon_fragment:vg,lights_toon_pars_fragment:_g,lights_phong_fragment:bg,lights_phong_pars_fragment:Mg,lights_physical_fragment:Sg,lights_physical_pars_fragment:wg,lights_fragment_begin:Eg,lights_fragment_maps:Ag,lights_fragment_end:Tg,logdepthbuf_fragment:Cg,logdepthbuf_pars_fragment:Rg,logdepthbuf_pars_vertex:Pg,logdepthbuf_vertex:Ig,map_fragment:Lg,map_pars_fragment:Dg,map_particle_fragment:Ug,map_particle_pars_fragment:Ng,metalnessmap_fragment:Fg,metalnessmap_pars_fragment:zg,morphinstance_vertex:Og,morphcolor_vertex:Bg,morphnormal_vertex:kg,morphtarget_pars_vertex:Vg,morphtarget_vertex:Hg,normal_fragment_begin:Gg,normal_fragment_maps:Wg,normal_pars_fragment:qg,normal_pars_vertex:Xg,normal_vertex:jg,normalmap_pars_fragment:Yg,clearcoat_normal_fragment_begin:Zg,clearcoat_normal_fragment_maps:Jg,clearcoat_pars_fragment:$g,iridescence_pars_fragment:Kg,opaque_fragment:Qg,packing:e0,premultiplied_alpha_fragment:t0,project_vertex:n0,dithering_fragment:i0,dithering_pars_fragment:r0,roughnessmap_fragment:s0,roughnessmap_pars_fragment:a0,shadowmap_pars_fragment:o0,shadowmap_pars_vertex:l0,shadowmap_vertex:c0,shadowmask_pars_fragment:u0,skinbase_vertex:d0,skinning_pars_vertex:h0,skinning_vertex:f0,skinnormal_vertex:p0,specularmap_fragment:m0,specularmap_pars_fragment:g0,tonemapping_fragment:x0,tonemapping_pars_fragment:y0,transmission_fragment:v0,transmission_pars_fragment:_0,uv_pars_fragment:b0,uv_pars_vertex:M0,uv_vertex:S0,worldpos_vertex:w0,background_vert:E0,background_frag:A0,backgroundCube_vert:T0,backgroundCube_frag:C0,cube_vert:R0,cube_frag:P0,depth_vert:I0,depth_frag:L0,distanceRGBA_vert:D0,distanceRGBA_frag:U0,equirect_vert:N0,equirect_frag:F0,linedashed_vert:z0,linedashed_frag:O0,meshbasic_vert:B0,meshbasic_frag:k0,meshlambert_vert:V0,meshlambert_frag:H0,meshmatcap_vert:G0,meshmatcap_frag:W0,meshnormal_vert:q0,meshnormal_frag:X0,meshphong_vert:j0,meshphong_frag:Y0,meshphysical_vert:Z0,meshphysical_frag:J0,meshtoon_vert:$0,meshtoon_frag:K0,points_vert:Q0,points_frag:ex,shadow_vert:tx,shadow_frag:nx,sprite_vert:ix,sprite_frag:rx},be={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},jn={basic:{uniforms:Ht([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Ht([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new $e(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Ht([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Ht([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Ht([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new $e(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Ht([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Ht([be.points,be.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Ht([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Ht([be.common,be.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Ht([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Ht([be.sprite,be.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Ht([be.common,be.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Ht([be.lights,be.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};jn.physical={uniforms:Ht([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Da={r:0,b:0,g:0},Wi=new Yn,sx=new Ve;function ax(n,e,t,i,r,s,a){let o=new $e(0),l=s===!0?0:1,c,u,d=null,h=0,f=null;function g(w){let _=w.isScene===!0?w.background:null;return _&&_.isTexture&&(_=(w.backgroundBlurriness>0?t:e).get(_)),_}function y(w){let _=!1,b=g(w);b===null?p(o,l):b&&b.isColor&&(p(b,1),_=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,_){let b=g(_);b&&(b.isCubeTexture||b.mapping===xo)?(u===void 0&&(u=new Ye(new Qt(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:Vr(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,M,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Wi.copy(_.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(sx.makeRotationFromEuler(Wi)),u.material.toneMapped=it.getTransfer(b.colorSpace)!==ht,(d!==b||h!==b.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,d=b,h=b.version,f=n.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Ye(new Fn(2,2),new Zn({name:"BackgroundMaterial",uniforms:Vr(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=it.getTransfer(b.colorSpace)!==ht,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||h!==b.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=b,h=b.version,f=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,_){w.getRGB(Da,Gh(n)),i.buffers.color.setClear(Da.r,Da.g,Da.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(w,_=1){o.set(w),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(o,l)},render:y,addToRenderList:m}}function ox(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,a=!1;function o(x,v,R,N,U){let I=!1,P=d(N,R,v);s!==P&&(s=P,c(s.object)),I=f(x,N,R,U),I&&g(x,N,R,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,b(x,v,R,N),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return n.createVertexArray()}function c(x){return n.bindVertexArray(x)}function u(x){return n.deleteVertexArray(x)}function d(x,v,R){let N=R.wireframe===!0,U=i[x.id];U===void 0&&(U={},i[x.id]=U);let I=U[v.id];I===void 0&&(I={},U[v.id]=I);let P=I[N];return P===void 0&&(P=h(l()),I[N]=P),P}function h(x){let v=[],R=[],N=[];for(let U=0;U<t;U++)v[U]=0,R[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:R,attributeDivisors:N,object:x,attributes:{},index:null}}function f(x,v,R,N){let U=s.attributes,I=v.attributes,P=0,O=R.getAttributes();for(let z in O)if(O[z].location>=0){let Z=U[z],q=I[z];if(q===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(q=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(q=x.instanceColor)),Z===void 0||Z.attribute!==q||q&&Z.data!==q.data)return!0;P++}return s.attributesNum!==P||s.index!==N}function g(x,v,R,N){let U={},I=v.attributes,P=0,O=R.getAttributes();for(let z in O)if(O[z].location>=0){let Z=I[z];Z===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(Z=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(Z=x.instanceColor));let q={};q.attribute=Z,Z&&Z.data&&(q.data=Z.data),U[z]=q,P++}s.attributes=U,s.attributesNum=P,s.index=N}function y(){let x=s.newAttributes;for(let v=0,R=x.length;v<R;v++)x[v]=0}function m(x){p(x,0)}function p(x,v){let R=s.newAttributes,N=s.enabledAttributes,U=s.attributeDivisors;R[x]=1,N[x]===0&&(n.enableVertexAttribArray(x),N[x]=1),U[x]!==v&&(n.vertexAttribDivisor(x,v),U[x]=v)}function w(){let x=s.newAttributes,v=s.enabledAttributes;for(let R=0,N=v.length;R<N;R++)v[R]!==x[R]&&(n.disableVertexAttribArray(R),v[R]=0)}function _(x,v,R,N,U,I,P){P===!0?n.vertexAttribIPointer(x,v,R,U,I):n.vertexAttribPointer(x,v,R,N,U,I)}function b(x,v,R,N){y();let U=N.attributes,I=R.getAttributes(),P=v.defaultAttributeValues;for(let O in I){let z=I[O];if(z.location>=0){let W=U[O];if(W===void 0&&(O==="instanceMatrix"&&x.instanceMatrix&&(W=x.instanceMatrix),O==="instanceColor"&&x.instanceColor&&(W=x.instanceColor)),W!==void 0){let Z=W.normalized,q=W.itemSize,he=e.get(W);if(he===void 0)continue;let se=he.buffer,V=he.type,$=he.bytesPerElement,k=V===n.INT||V===n.UNSIGNED_INT||W.gpuType===pu;if(W.isInterleavedBufferAttribute){let j=W.data,te=j.stride,ne=W.offset;if(j.isInstancedInterleavedBuffer){for(let Q=0;Q<z.locationSize;Q++)p(z.location+Q,j.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Q=0;Q<z.locationSize;Q++)m(z.location+Q);n.bindBuffer(n.ARRAY_BUFFER,se);for(let Q=0;Q<z.locationSize;Q++)_(z.location+Q,q/z.locationSize,V,Z,te*$,(ne+q/z.locationSize*Q)*$,k)}else{if(W.isInstancedBufferAttribute){for(let j=0;j<z.locationSize;j++)p(z.location+j,W.meshPerAttribute);x.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let j=0;j<z.locationSize;j++)m(z.location+j);n.bindBuffer(n.ARRAY_BUFFER,se);for(let j=0;j<z.locationSize;j++)_(z.location+j,q/z.locationSize,V,Z,q*$,q/z.locationSize*j*$,k)}}else if(P!==void 0){let Z=P[O];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(z.location,Z);break;case 3:n.vertexAttrib3fv(z.location,Z);break;case 4:n.vertexAttrib4fv(z.location,Z);break;default:n.vertexAttrib1fv(z.location,Z)}}}}w()}function E(){C();for(let x in i){let v=i[x];for(let R in v){let N=v[R];for(let U in N)u(N[U].object),delete N[U];delete v[R]}delete i[x]}}function M(x){if(i[x.id]===void 0)return;let v=i[x.id];for(let R in v){let N=v[R];for(let U in N)u(N[U].object),delete N[U];delete v[R]}delete i[x.id]}function S(x){for(let v in i){let R=i[v];if(R[x.id]===void 0)continue;let N=R[x.id];for(let U in N)u(N[U].object),delete N[U];delete R[x.id]}}function C(){A(),a=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfProgram:S,initAttributes:y,enableAttribute:m,disableUnusedAttributes:w}}function lx(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];t.update(f,i,1)}function l(c,u,d,h){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],u[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,d);let g=0;for(let y=0;y<d;y++)g+=u[y];for(let y=0;y<h.length;y++)t.update(g,i,h[y])}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function cx(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(S){return!(S!==Un&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let C=S===Vs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==ui&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==li&&!C)}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(h===!0){let S=e.get("EXT_clip_control");S.clipControlEXT(S.LOWER_LEFT_EXT,S.ZERO_TO_ONE_EXT)}let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:_,maxFragmentUniforms:b,vertexTextures:E,maxSamples:M}}function ux(n){let e=this,t=null,i=0,r=!1,s=!1,a=new oi,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||r;return r=h,i=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let w=s?0:i,_=w*4,b=p.clippingState||null;l.value=b,b=u(g,h,_,f);for(let E=0;E!==_;++E)b[E]=t[E];p.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=f+y*4,w=h.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,b=f;_!==y;++_,b+=4)a.copy(d[_]).applyMatrix4(w,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function dx(n){let e=new WeakMap;function t(a,o){return o===$l?a.mapping=zr:o===Kl&&(a.mapping=Or),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===$l||o===Kl)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Uc(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Hr=class extends io{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Pr=4,Jd=[.125,.215,.35,.446,.526,.582],Zi=20,Il=new Hr,$d=new $e,Ll=null,Dl=0,Ul=0,Nl=!1,Xi=(1+Math.sqrt(5))/2,Rr=1/Xi,Kd=[new B(-Xi,Rr,0),new B(Xi,Rr,0),new B(-Rr,0,Xi),new B(Rr,0,Xi),new B(0,Xi,-Rr),new B(0,Xi,Rr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Gr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Ll=this._renderer.getRenderTarget(),Dl=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),Nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ll,Dl,Ul),this._renderer.xr.enabled=Nl,e.scissorTest=!1,Ua(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===zr||e.mapping===Or?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ll=this._renderer.getRenderTarget(),Dl=this._renderer.getActiveCubeFace(),Ul=this._renderer.getActiveMipmapLevel(),Nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:Vs,format:Un,colorSpace:Li,depthBuffer:!1},r=Qd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qd(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hx(s)),this._blurMaterial=fx(s,e,t)}return r}_compileMaterial(e){let t=new Ye(this._lodPlanes[0],e);this._renderer.compile(t,Il)}_sceneToCubeUV(e,t,i,r){let o=new Jt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor($d),u.toneMapping=Ri,u.autoClear=!1;let f=new _n({name:"PMREM.Background",side:zt,depthWrite:!1,depthTest:!1}),g=new Ye(new Qt,f),y=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,y=!0):(f.color.copy($d),y=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):w===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let _=this._cubeSize;Ua(r,w*_,p>2?_:0,_,_),u.setRenderTarget(r),y&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===zr||e.mapping===Or;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=th()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eh());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Ye(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Ua(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Il)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Kd[(r-s-1)%Kd.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Ye(this._lodPlanes[r],c),h=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Zi-1),y=s/g,m=isFinite(s)?1+Math.floor(u*y):Zi;m>Zi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zi}`);let p=[],w=0;for(let S=0;S<Zi;++S){let C=S/y,A=Math.exp(-C*C/2);p.push(A),S===0?w+=A:S<m&&(w+=2*A)}for(let S=0;S<p.length;S++)p[S]=p[S]/w;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:_}=this;h.dTheta.value=g,h.mipInt.value=_-i;let b=this._sizeLods[r],E=3*b*(r>_-Pr?r-_+Pr:0),M=4*(this._cubeSize-b);Ua(t,E,M,3*b,2*b),l.setRenderTarget(t),l.render(d,Il)}};function hx(n){let e=[],t=[],i=[],r=n,s=n-Pr+1+Jd.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>n-Pr?l=Jd[a-n+Pr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,y=3,m=2,p=1,w=new Float32Array(y*g*f),_=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let M=0;M<f;M++){let S=M%3*2/3-1,C=M>2?0:-1,A=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];w.set(A,y*g*M),_.set(h,m*g*M);let x=[M,M,M,M,M,M];b.set(x,p*g*M)}let E=new Et;E.setAttribute("position",new Kt(w,y)),E.setAttribute("uv",new Kt(_,m)),E.setAttribute("faceIndex",new Kt(b,p)),e.push(E),r>Pr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Qd(n,e,t){let i=new di(n,e,t);return i.texture.mapping=xo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ua(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function fx(n,e,t){let i=new Float32Array(Zi),r=new B(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:bu(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function eh(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bu(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function th(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function bu(){return`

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
	`}function px(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===$l||l===Kl,u=l===zr||l===Or;if(c||u){let d=e.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Gr(n)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return c&&f&&f.height>0||u&&f&&r(f)?(t===null&&(t=new Gr(n)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function r(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function mx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&qa("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function gx(n,e,t,i){let r={},s=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);for(let g in h.morphAttributes){let y=h.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)e.remove(y[m])}h.removeEventListener("dispose",a),delete r[h.id];let f=s.get(h);f&&(e.remove(f),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let g in h)e.update(h[g],n.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let y=f[g];for(let m=0,p=y.length;m<p;m++)e.update(y[m],n.ARRAY_BUFFER)}}function c(d){let h=[],f=d.index,g=d.attributes.position,y=0;if(f!==null){let w=f.array;y=f.version;for(let _=0,b=w.length;_<b;_+=3){let E=w[_+0],M=w[_+1],S=w[_+2];h.push(E,M,M,S,S,E)}}else if(g!==void 0){let w=g.array;y=g.version;for(let _=0,b=w.length/3-1;_<b;_+=3){let E=_+0,M=_+1,S=_+2;h.push(E,M,M,S,S,E)}}else return;let m=new(Vh(h)?no:to)(h,1);m.version=y;let p=s.get(d);p&&e.remove(p),s.set(d,m)}function u(d){let h=s.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function xx(n,e,t){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*a),t.update(f,i,1)}function c(h,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,h*a,g),t.update(f,i,g))}function u(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function d(h,f,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/a,f[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,h,0,y,0,g);let p=0;for(let w=0;w<g;w++)p+=f[w];for(let w=0;w<y.length;w++)t.update(p,i,y[w])}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function yx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function vx(n,e,t){let i=new WeakMap,r=new ot;function s(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let A=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",A)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),y===!0&&(_=3);let b=o.attributes.position.count*_,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*E*4*d),S=new Qa(M,b,E,d);S.type=li,S.needsUpdate=!0;let C=_*4;for(let x=0;x<d;x++){let v=m[x],R=p[x],N=w[x],U=b*E*4*x;for(let I=0;I<v.count;I++){let P=I*C;f===!0&&(r.fromBufferAttribute(v,I),M[U+P+0]=r.x,M[U+P+1]=r.y,M[U+P+2]=r.z,M[U+P+3]=0),g===!0&&(r.fromBufferAttribute(R,I),M[U+P+4]=r.x,M[U+P+5]=r.y,M[U+P+6]=r.z,M[U+P+7]=0),y===!0&&(r.fromBufferAttribute(N,I),M[U+P+8]=r.x,M[U+P+9]=r.y,M[U+P+10]=r.z,M[U+P+11]=N.itemSize===4?r.w:1)}}h={count:d,texture:S,size:new ge(b,E)},i.set(o,h),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function _x(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return d}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var so=class extends cn{constructor(e,t,i,r,s,a,o,l,c,u=Dr){if(u!==Dr&&u!==kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Dr&&(i=Qi),i===void 0&&u===kr&&(i=Br),super(null,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:yn,this.minFilter=l!==void 0?l:yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qh=new cn,nh=new so(1,1),Xh=new Qa,jh=new Ic,Yh=new ro,ih=[],rh=[],sh=new Float32Array(16),ah=new Float32Array(9),oh=new Float32Array(4);function Kr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=ih[r];if(s===void 0&&(s=new Float32Array(r),ih[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function At(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Tt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function vo(n,e){let t=rh[e];t===void 0&&(t=new Int32Array(e),rh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function bx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Mx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2fv(this.addr,e),Tt(t,e)}}function Sx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;n.uniform3fv(this.addr,e),Tt(t,e)}}function wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4fv(this.addr,e),Tt(t,e)}}function Ex(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Tt(t,e)}else{if(At(t,i))return;oh.set(i),n.uniformMatrix2fv(this.addr,!1,oh),Tt(t,i)}}function Ax(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Tt(t,e)}else{if(At(t,i))return;ah.set(i),n.uniformMatrix3fv(this.addr,!1,ah),Tt(t,i)}}function Tx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(At(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Tt(t,e)}else{if(At(t,i))return;sh.set(i),n.uniformMatrix4fv(this.addr,!1,sh),Tt(t,i)}}function Cx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2iv(this.addr,e),Tt(t,e)}}function Px(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;n.uniform3iv(this.addr,e),Tt(t,e)}}function Ix(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4iv(this.addr,e),Tt(t,e)}}function Lx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Dx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;n.uniform2uiv(this.addr,e),Tt(t,e)}}function Ux(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;n.uniform3uiv(this.addr,e),Tt(t,e)}}function Nx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;n.uniform4uiv(this.addr,e),Tt(t,e)}}function Fx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(nh.compareFunction=kh,s=nh):s=qh,t.setTexture2D(e||s,r)}function zx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||jh,r)}function Ox(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Yh,r)}function Bx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Xh,r)}function kx(n){switch(n){case 5126:return bx;case 35664:return Mx;case 35665:return Sx;case 35666:return wx;case 35674:return Ex;case 35675:return Ax;case 35676:return Tx;case 5124:case 35670:return Cx;case 35667:case 35671:return Rx;case 35668:case 35672:return Px;case 35669:case 35673:return Ix;case 5125:return Lx;case 36294:return Dx;case 36295:return Ux;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return Bx}}function Vx(n,e){n.uniform1fv(this.addr,e)}function Hx(n,e){let t=Kr(e,this.size,2);n.uniform2fv(this.addr,t)}function Gx(n,e){let t=Kr(e,this.size,3);n.uniform3fv(this.addr,t)}function Wx(n,e){let t=Kr(e,this.size,4);n.uniform4fv(this.addr,t)}function qx(n,e){let t=Kr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Xx(n,e){let t=Kr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function jx(n,e){let t=Kr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Yx(n,e){n.uniform1iv(this.addr,e)}function Zx(n,e){n.uniform2iv(this.addr,e)}function Jx(n,e){n.uniform3iv(this.addr,e)}function $x(n,e){n.uniform4iv(this.addr,e)}function Kx(n,e){n.uniform1uiv(this.addr,e)}function Qx(n,e){n.uniform2uiv(this.addr,e)}function ey(n,e){n.uniform3uiv(this.addr,e)}function ty(n,e){n.uniform4uiv(this.addr,e)}function ny(n,e,t){let i=this.cache,r=e.length,s=vo(t,r);At(i,s)||(n.uniform1iv(this.addr,s),Tt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||qh,s[a])}function iy(n,e,t){let i=this.cache,r=e.length,s=vo(t,r);At(i,s)||(n.uniform1iv(this.addr,s),Tt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||jh,s[a])}function ry(n,e,t){let i=this.cache,r=e.length,s=vo(t,r);At(i,s)||(n.uniform1iv(this.addr,s),Tt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Yh,s[a])}function sy(n,e,t){let i=this.cache,r=e.length,s=vo(t,r);At(i,s)||(n.uniform1iv(this.addr,s),Tt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Xh,s[a])}function ay(n){switch(n){case 5126:return Vx;case 35664:return Hx;case 35665:return Gx;case 35666:return Wx;case 35674:return qx;case 35675:return Xx;case 35676:return jx;case 5124:case 35670:return Yx;case 35667:case 35671:return Zx;case 35668:case 35672:return Jx;case 35669:case 35673:return $x;case 5125:return Kx;case 36294:return Qx;case 36295:return ey;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ny;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return sy}}var Nc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=kx(t.type)}},Fc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ay(t.type)}},zc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},Fl=/(\w+)(\])?(\[|\.)?/g;function lh(n,e){n.seq.push(e),n.map[e.id]=e}function oy(n,e,t){let i=n.name,r=i.length;for(Fl.lastIndex=0;;){let s=Fl.exec(i),a=Fl.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){lh(t,c===void 0?new Nc(o,n,e):new Fc(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new zc(o),lh(t,d)),t=d}}}var Nr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);oy(s,a,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function ch(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ly=37297,cy=0;function uy(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function dy(n){let e=it.getPrimaries(it.workingColorSpace),t=it.getPrimaries(n),i;switch(e===t?i="":e===Za&&t===Ya?i="LinearDisplayP3ToLinearSRGB":e===Ya&&t===Za&&(i="LinearSRGBToLinearDisplayP3"),n){case Li:case yo:return[i,"LinearTransferOETF"];case Gt:case _u:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function uh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+uy(n.getShaderSource(e),a)}else return r}function hy(n,e){let t=dy(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function fy(n,e){let t;switch(e){case Op:t="Linear";break;case Bp:t="Reinhard";break;case kp:t="Cineon";break;case fu:t="ACESFilmic";break;case Hp:t="AgX";break;case Gp:t="Neutral";break;case Vp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Na=new B;function py(){it.getLuminanceCoefficients(Na);let n=Na.x.toFixed(4),e=Na.y.toFixed(4),t=Na.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function my(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cs).join(`
`)}function gy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function xy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Cs(n){return n!==""}function dh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oc(n){return n.replace(yy,_y)}var vy=new Map;function _y(n,e){let t=qe[e];if(t===void 0){let i=vy.get(e);if(i!==void 0)t=qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Oc(t)}var by=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fh(n){return n.replace(by,My)}function My(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ph(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Sy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ah?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===hu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ai&&(e="SHADOWMAP_TYPE_VSM"),e}function wy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case zr:case Or:e="ENVMAP_TYPE_CUBE";break;case xo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ey(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Or&&(e="ENVMAP_MODE_REFRACTION"),e}function Ay(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Th:e="ENVMAP_BLENDING_MULTIPLY";break;case Fp:e="ENVMAP_BLENDING_MIX";break;case zp:e="ENVMAP_BLENDING_ADD";break}return e}function Ty(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Cy(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Sy(t),c=wy(t),u=Ey(t),d=Ay(t),h=Ty(t),f=my(t),g=gy(s),y=r.createProgram(),m,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Cs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Cs).join(`
`),p.length>0&&(p+=`
`)):(m=[ph(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),p=[ph(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ri?"#define TONE_MAPPING":"",t.toneMapping!==Ri?qe.tonemapping_pars_fragment:"",t.toneMapping!==Ri?fy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,hy("linearToOutputTexel",t.outputColorSpace),py(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cs).join(`
`)),a=Oc(a),a=dh(a,t),a=hh(a,t),o=Oc(o),o=dh(o,t),o=hh(o,t),a=fh(a),o=fh(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Ld?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ld?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=w+m+a,b=w+p+o,E=ch(r,r.VERTEX_SHADER,_),M=ch(r,r.FRAGMENT_SHADER,b);r.attachShader(y,E),r.attachShader(y,M),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function S(v){if(n.debug.checkShaderErrors){let R=r.getProgramInfoLog(y).trim(),N=r.getShaderInfoLog(E).trim(),U=r.getShaderInfoLog(M).trim(),I=!0,P=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,E,M);else{let O=uh(r,E,"vertex"),z=uh(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+R+`
`+O+`
`+z)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(N===""||U==="")&&(P=!1);P&&(v.diagnostics={runnable:I,programLog:R,vertexShader:{log:N,prefix:m},fragmentShader:{log:U,prefix:p}})}r.deleteShader(E),r.deleteShader(M),C=new Nr(r,y),A=xy(r,y)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let A;this.getAttributes=function(){return A===void 0&&S(this),A};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(y,ly)),x},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cy++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=M,this}var Ry=0,Bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new kc(e),t.set(e,i)),i}},kc=class{constructor(e){this.id=Ry++,this.code=e,this.usedTimes=0}};function Py(n,e,t,i,r,s,a){let o=new eo,l=new Bc,c=new Set,u=[],d=r.logarithmicDepthBuffer,h=r.reverseDepthBuffer,f=r.vertexTextures,g=r.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,v,R,N,U){let I=N.fog,P=U.geometry,O=x.isMeshStandardMaterial?N.environment:null,z=(x.isMeshStandardMaterial?t:e).get(x.envMap||O),W=z&&z.mapping===xo?z.image.height:null,Z=y[x.type];x.precision!==null&&(g=r.getMaxPrecision(x.precision),g!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",g,"instead."));let q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,he=q!==void 0?q.length:0,se=0;P.morphAttributes.position!==void 0&&(se=1),P.morphAttributes.normal!==void 0&&(se=2),P.morphAttributes.color!==void 0&&(se=3);let V,$,k,j;if(Z){let jt=jn[Z];V=jt.vertexShader,$=jt.fragmentShader}else V=x.vertexShader,$=x.fragmentShader,l.update(x),k=l.getVertexShaderID(x),j=l.getFragmentShaderID(x);let te=n.getRenderTarget(),ne=U.isInstancedMesh===!0,Q=U.isBatchedMesh===!0,oe=!!x.map,J=!!x.matcap,D=!!z,ce=!!x.aoMap,fe=!!x.lightMap,de=!!x.bumpMap,pe=!!x.normalMap,Se=!!x.displacementMap,Me=!!x.emissiveMap,F=!!x.metalnessMap,T=!!x.roughnessMap,Y=x.anisotropy>0,re=x.clearcoat>0,le=x.dispersion>0,ae=x.iridescence>0,Pe=x.sheen>0,ve=x.transmission>0,Ce=Y&&!!x.anisotropyMap,Ze=re&&!!x.clearcoatMap,me=re&&!!x.clearcoatNormalMap,Re=re&&!!x.clearcoatRoughnessMap,Be=ae&&!!x.iridescenceMap,ke=ae&&!!x.iridescenceThicknessMap,Ie=Pe&&!!x.sheenColorMap,Je=Pe&&!!x.sheenRoughnessMap,Ge=!!x.specularMap,lt=!!x.specularColorMap,H=!!x.specularIntensityMap,Ae=ve&&!!x.transmissionMap,ie=ve&&!!x.thicknessMap,ue=!!x.gradientMap,we=!!x.alphaMap,Te=x.alphaTest>0,Qe=!!x.alphaHash,_t=!!x.extensions,Xt=Ri;x.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Xt=n.toneMapping);let et={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:V,fragmentShader:$,defines:x.defines,customVertexShaderID:k,customFragmentShaderID:j,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:g,batching:Q,batchingColor:Q&&U._colorsTexture!==null,instancing:ne,instancingColor:ne&&U.instanceColor!==null,instancingMorph:ne&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Li,alphaToCoverage:!!x.alphaToCoverage,map:oe,matcap:J,envMap:D,envMapMode:D&&z.mapping,envMapCubeUVHeight:W,aoMap:ce,lightMap:fe,bumpMap:de,normalMap:pe,displacementMap:f&&Se,emissiveMap:Me,normalMapObjectSpace:pe&&x.normalMapType===jp,normalMapTangentSpace:pe&&x.normalMapType===Bh,metalnessMap:F,roughnessMap:T,anisotropy:Y,anisotropyMap:Ce,clearcoat:re,clearcoatMap:Ze,clearcoatNormalMap:me,clearcoatRoughnessMap:Re,dispersion:le,iridescence:ae,iridescenceMap:Be,iridescenceThicknessMap:ke,sheen:Pe,sheenColorMap:Ie,sheenRoughnessMap:Je,specularMap:Ge,specularColorMap:lt,specularIntensityMap:H,transmission:ve,transmissionMap:Ae,thicknessMap:ie,gradientMap:ue,opaque:x.transparent===!1&&x.blending===Lr&&x.alphaToCoverage===!1,alphaMap:we,alphaTest:Te,alphaHash:Qe,combine:x.combine,mapUv:oe&&m(x.map.channel),aoMapUv:ce&&m(x.aoMap.channel),lightMapUv:fe&&m(x.lightMap.channel),bumpMapUv:de&&m(x.bumpMap.channel),normalMapUv:pe&&m(x.normalMap.channel),displacementMapUv:Se&&m(x.displacementMap.channel),emissiveMapUv:Me&&m(x.emissiveMap.channel),metalnessMapUv:F&&m(x.metalnessMap.channel),roughnessMapUv:T&&m(x.roughnessMap.channel),anisotropyMapUv:Ce&&m(x.anisotropyMap.channel),clearcoatMapUv:Ze&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:me&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&m(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:Je&&m(x.sheenRoughnessMap.channel),specularMapUv:Ge&&m(x.specularMap.channel),specularColorMapUv:lt&&m(x.specularColorMap.channel),specularIntensityMapUv:H&&m(x.specularIntensityMap.channel),transmissionMapUv:Ae&&m(x.transmissionMap.channel),thicknessMapUv:ie&&m(x.thicknessMap.channel),alphaMapUv:we&&m(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(pe||Y),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(oe||we),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:h,skinning:U.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:se,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xt,decodeVideoTexture:oe&&x.map.isVideoTexture===!0&&it.getTransfer(x.map.colorSpace)===ht,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===$t,flipSided:x.side===zt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:_t&&x.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&x.extensions.multiDraw===!0||Q)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return et.vertexUv1s=c.has(1),et.vertexUv2s=c.has(2),et.vertexUv3s=c.has(3),c.clear(),et}function w(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)v.push(R),v.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(_(v,x),b(v,x),v.push(n.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function _(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapCubeUVHeight),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.morphAttributeCount),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function b(x,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.alphaToCoverage&&o.enable(20),x.push(o.mask)}function E(x){let v=y[x.type],R;if(v){let N=jn[v];R=_m.clone(N.uniforms)}else R=x.uniforms;return R}function M(x,v){let R;for(let N=0,U=u.length;N<U;N++){let I=u[N];if(I.cacheKey===v){R=I,++R.usedTimes;break}}return R===void 0&&(R=new Cy(n,v,x,s),u.push(R)),R}function S(x){if(--x.usedTimes===0){let v=u.indexOf(x);u[v]=u[u.length-1],u.pop(),x.destroy()}}function C(x){l.remove(x)}function A(){l.dispose()}return{getParameters:p,getProgramCacheKey:w,getUniforms:E,acquireProgram:M,releaseProgram:S,releaseShaderCache:C,programs:u,dispose:A}}function Iy(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Ly(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function mh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function gh(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(d,h,f,g,y,m){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},n[e]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=y,p.group=m),e++,p}function o(d,h,f,g,y,m){let p=a(d,h,f,g,y,m);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):t.push(p)}function l(d,h,f,g,y,m){let p=a(d,h,f,g,y,m);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(d,h){t.length>1&&t.sort(d||Ly),i.length>1&&i.sort(h||mh),r.length>1&&r.sort(h||mh)}function u(){for(let d=e,h=n.length;d<h;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function Dy(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new gh,n.set(i,[a])):r>=s.length?(a=new gh,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Uy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new $e};break;case"SpotLight":t={position:new B,direction:new B,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function Ny(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Fy=0;function zy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Oy(n){let e=new Uy,t=Ny(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let r=new B,s=new Ve,a=new Ve;function o(c){let u=0,d=0,h=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let f=0,g=0,y=0,m=0,p=0,w=0,_=0,b=0,E=0,M=0,S=0;c.sort(zy);for(let A=0,x=c.length;A<x;A++){let v=c[A],R=v.color,N=v.intensity,U=v.distance,I=v.shadow&&v.shadow.map?v.shadow.map.texture:null;if(v.isAmbientLight)u+=R.r*N,d+=R.g*N,h+=R.b*N;else if(v.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(v.sh.coefficients[P],N);S++}else if(v.isDirectionalLight){let P=e.get(v);if(P.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){let O=v.shadow,z=t.get(v);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,i.directionalShadow[f]=z,i.directionalShadowMap[f]=I,i.directionalShadowMatrix[f]=v.shadow.matrix,w++}i.directional[f]=P,f++}else if(v.isSpotLight){let P=e.get(v);P.position.setFromMatrixPosition(v.matrixWorld),P.color.copy(R).multiplyScalar(N),P.distance=U,P.coneCos=Math.cos(v.angle),P.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),P.decay=v.decay,i.spot[y]=P;let O=v.shadow;if(v.map&&(i.spotLightMap[E]=v.map,E++,O.updateMatrices(v),v.castShadow&&M++),i.spotLightMatrix[y]=O.matrix,v.castShadow){let z=t.get(v);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,i.spotShadow[y]=z,i.spotShadowMap[y]=I,b++}y++}else if(v.isRectAreaLight){let P=e.get(v);P.color.copy(R).multiplyScalar(N),P.halfWidth.set(v.width*.5,0,0),P.halfHeight.set(0,v.height*.5,0),i.rectArea[m]=P,m++}else if(v.isPointLight){let P=e.get(v);if(P.color.copy(v.color).multiplyScalar(v.intensity),P.distance=v.distance,P.decay=v.decay,v.castShadow){let O=v.shadow,z=t.get(v);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,z.shadowCameraNear=O.camera.near,z.shadowCameraFar=O.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=I,i.pointShadowMatrix[g]=v.shadow.matrix,_++}i.point[g]=P,g++}else if(v.isHemisphereLight){let P=e.get(v);P.skyColor.copy(v.color).multiplyScalar(N),P.groundColor.copy(v.groundColor).multiplyScalar(N),i.hemi[p]=P,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let C=i.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==w||C.numPointShadows!==_||C.numSpotShadows!==b||C.numSpotMaps!==E||C.numLightProbes!==S)&&(i.directional.length=f,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=b+E-M,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=S,C.directionalLength=f,C.pointLength=g,C.spotLength=y,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=w,C.numPointShadows=_,C.numSpotShadows=b,C.numSpotMaps=E,C.numLightProbes=S,i.version=Fy++)}function l(c,u){let d=0,h=0,f=0,g=0,y=0,m=u.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let _=c[p];if(_.isDirectionalLight){let b=i.directional[d];b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),d++}else if(_.isSpotLight){let b=i.spot[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let b=i.rectArea[g];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),a.identity(),s.copy(_.matrixWorld),s.premultiply(m),a.extractRotation(s),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let b=i.point[h];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),h++}else if(_.isHemisphereLight){let b=i.hemi[y];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:i}}function xh(n){let e=new Oy(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function By(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new xh(n),e.set(r,[o])):s>=a.length?(o=new xh(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Vc=class extends er{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hc=class extends er{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},ky=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vy=`uniform sampler2D shadow_pass;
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
}`;function Hy(n,e,t){let i=new Us,r=new ge,s=new ge,a=new ot,o=new Vc({depthPacking:Xp}),l=new Hc,c={},u=t.maxTextureSize,d={[Pi]:zt,[zt]:Pi,[$t]:$t},h=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:ky,fragmentShader:Vy}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new Et;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ye(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ah;let p=this.type;this.render=function(M,S,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let A=n.getRenderTarget(),x=n.getActiveCubeFace(),v=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Ci),R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let N=p!==ai&&this.type===ai,U=p===ai&&this.type!==ai;for(let I=0,P=M.length;I<P;I++){let O=M[I],z=O.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let W=z.getFrameExtents();if(r.multiply(W),s.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/W.x),r.x=s.x*W.x,z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/W.y),r.y=s.y*W.y,z.mapSize.y=s.y)),z.map===null||N===!0||U===!0){let q=this.type!==ai?{minFilter:yn,magFilter:yn}:{};z.map!==null&&z.map.dispose(),z.map=new di(r.x,r.y,q),z.map.texture.name=O.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let Z=z.getViewportCount();for(let q=0;q<Z;q++){let he=z.getViewport(q);a.set(s.x*he.x,s.y*he.y,s.x*he.z,s.y*he.w),R.viewport(a),z.updateMatrices(O,q),i=z.getFrustum(),b(S,C,z.camera,O,this.type)}z.isPointLightShadow!==!0&&this.type===ai&&w(z,C),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(A,x,v)};function w(M,S){let C=e.update(y);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new di(r.x,r.y)),h.uniforms.shadow_pass.value=M.map.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(S,null,C,h,y,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(S,null,C,f,y,null)}function _(M,S,C,A){let x=null,v=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(v!==void 0)x=v;else if(x=C.isPointLight===!0?l:o,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let R=x.uuid,N=S.uuid,U=c[R];U===void 0&&(U={},c[R]=U);let I=U[N];I===void 0&&(I=x.clone(),U[N]=I,S.addEventListener("dispose",E)),x=I}if(x.visible=S.visible,x.wireframe=S.wireframe,A===ai?x.side=S.shadowSide!==null?S.shadowSide:S.side:x.side=S.shadowSide!==null?S.shadowSide:d[S.side],x.alphaMap=S.alphaMap,x.alphaTest=S.alphaTest,x.map=S.map,x.clipShadows=S.clipShadows,x.clippingPlanes=S.clippingPlanes,x.clipIntersection=S.clipIntersection,x.displacementMap=S.displacementMap,x.displacementScale=S.displacementScale,x.displacementBias=S.displacementBias,x.wireframeLinewidth=S.wireframeLinewidth,x.linewidth=S.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let R=n.properties.get(x);R.light=C}return x}function b(M,S,C,A,x){if(M.visible===!1)return;if(M.layers.test(S.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&x===ai)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let N=e.update(M),U=M.material;if(Array.isArray(U)){let I=N.groups;for(let P=0,O=I.length;P<O;P++){let z=I[P],W=U[z.materialIndex];if(W&&W.visible){let Z=_(M,W,A,x);M.onBeforeShadow(n,M,S,C,N,Z,z),n.renderBufferDirect(C,null,N,Z,M,z),M.onAfterShadow(n,M,S,C,N,Z,z)}}}else if(U.visible){let I=_(M,U,A,x);M.onBeforeShadow(n,M,S,C,N,I,null),n.renderBufferDirect(C,null,N,I,M,null),M.onAfterShadow(n,M,S,C,N,I,null)}}let R=M.children;for(let N=0,U=R.length;N<U;N++)b(R[N],S,C,A,x)}function E(M){M.target.removeEventListener("dispose",E);for(let C in c){let A=c[C],x=M.target.uuid;x in A&&(A[x].dispose(),delete A[x])}}}var Gy={[Wl]:ql,[Xl]:Zl,[jl]:Jl,[Fr]:Yl,[ql]:Wl,[Zl]:Xl,[Jl]:jl,[Yl]:Fr};function Wy(n){function e(){let H=!1,Ae=new ot,ie=null,ue=new ot(0,0,0,0);return{setMask:function(we){ie!==we&&!H&&(n.colorMask(we,we,we,we),ie=we)},setLocked:function(we){H=we},setClear:function(we,Te,Qe,_t,Xt){Xt===!0&&(we*=_t,Te*=_t,Qe*=_t),Ae.set(we,Te,Qe,_t),ue.equals(Ae)===!1&&(n.clearColor(we,Te,Qe,_t),ue.copy(Ae))},reset:function(){H=!1,ie=null,ue.set(-1,0,0,0)}}}function t(){let H=!1,Ae=!1,ie=null,ue=null,we=null;return{setReversed:function(Te){Ae=Te},setTest:function(Te){Te?k(n.DEPTH_TEST):j(n.DEPTH_TEST)},setMask:function(Te){ie!==Te&&!H&&(n.depthMask(Te),ie=Te)},setFunc:function(Te){if(Ae&&(Te=Gy[Te]),ue!==Te){switch(Te){case Wl:n.depthFunc(n.NEVER);break;case ql:n.depthFunc(n.ALWAYS);break;case Xl:n.depthFunc(n.LESS);break;case Fr:n.depthFunc(n.LEQUAL);break;case jl:n.depthFunc(n.EQUAL);break;case Yl:n.depthFunc(n.GEQUAL);break;case Zl:n.depthFunc(n.GREATER);break;case Jl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=Te}},setLocked:function(Te){H=Te},setClear:function(Te){we!==Te&&(n.clearDepth(Te),we=Te)},reset:function(){H=!1,ie=null,ue=null,we=null}}}function i(){let H=!1,Ae=null,ie=null,ue=null,we=null,Te=null,Qe=null,_t=null,Xt=null;return{setTest:function(et){H||(et?k(n.STENCIL_TEST):j(n.STENCIL_TEST))},setMask:function(et){Ae!==et&&!H&&(n.stencilMask(et),Ae=et)},setFunc:function(et,jt,Kn){(ie!==et||ue!==jt||we!==Kn)&&(n.stencilFunc(et,jt,Kn),ie=et,ue=jt,we=Kn)},setOp:function(et,jt,Kn){(Te!==et||Qe!==jt||_t!==Kn)&&(n.stencilOp(et,jt,Kn),Te=et,Qe=jt,_t=Kn)},setLocked:function(et){H=et},setClear:function(et){Xt!==et&&(n.clearStencil(et),Xt=et)},reset:function(){H=!1,Ae=null,ie=null,ue=null,we=null,Te=null,Qe=null,_t=null,Xt=null}}}let r=new e,s=new t,a=new i,o=new WeakMap,l=new WeakMap,c={},u={},d=new WeakMap,h=[],f=null,g=!1,y=null,m=null,p=null,w=null,_=null,b=null,E=null,M=new $e(0,0,0),S=0,C=!1,A=null,x=null,v=null,R=null,N=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,P=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(O)[1]),I=P>=1):O.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),I=P>=2);let z=null,W={},Z=n.getParameter(n.SCISSOR_BOX),q=n.getParameter(n.VIEWPORT),he=new ot().fromArray(Z),se=new ot().fromArray(q);function V(H,Ae,ie,ue){let we=new Uint8Array(4),Te=n.createTexture();n.bindTexture(H,Te),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qe=0;Qe<ie;Qe++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(Ae,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(Ae+Qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return Te}let $={};$[n.TEXTURE_2D]=V(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=V(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=V(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=V(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),k(n.DEPTH_TEST),s.setFunc(Fr),fe(!1),de(Sd),k(n.CULL_FACE),D(Ci);function k(H){c[H]!==!0&&(n.enable(H),c[H]=!0)}function j(H){c[H]!==!1&&(n.disable(H),c[H]=!1)}function te(H,Ae){return u[H]!==Ae?(n.bindFramebuffer(H,Ae),u[H]=Ae,H===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Ae),H===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Ae),!0):!1}function ne(H,Ae){let ie=h,ue=!1;if(H){ie=d.get(Ae),ie===void 0&&(ie=[],d.set(Ae,ie));let we=H.textures;if(ie.length!==we.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let Te=0,Qe=we.length;Te<Qe;Te++)ie[Te]=n.COLOR_ATTACHMENT0+Te;ie.length=we.length,ue=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,ue=!0);ue&&n.drawBuffers(ie)}function Q(H){return f!==H?(n.useProgram(H),f=H,!0):!1}let oe={[ji]:n.FUNC_ADD,[vp]:n.FUNC_SUBTRACT,[_p]:n.FUNC_REVERSE_SUBTRACT};oe[bp]=n.MIN,oe[Mp]=n.MAX;let J={[Sp]:n.ZERO,[wp]:n.ONE,[Ep]:n.SRC_COLOR,[Hl]:n.SRC_ALPHA,[Ip]:n.SRC_ALPHA_SATURATE,[Rp]:n.DST_COLOR,[Tp]:n.DST_ALPHA,[Ap]:n.ONE_MINUS_SRC_COLOR,[Gl]:n.ONE_MINUS_SRC_ALPHA,[Pp]:n.ONE_MINUS_DST_COLOR,[Cp]:n.ONE_MINUS_DST_ALPHA,[Lp]:n.CONSTANT_COLOR,[Dp]:n.ONE_MINUS_CONSTANT_COLOR,[Up]:n.CONSTANT_ALPHA,[Np]:n.ONE_MINUS_CONSTANT_ALPHA};function D(H,Ae,ie,ue,we,Te,Qe,_t,Xt,et){if(H===Ci){g===!0&&(j(n.BLEND),g=!1);return}if(g===!1&&(k(n.BLEND),g=!0),H!==yp){if(H!==y||et!==C){if((m!==ji||_!==ji)&&(n.blendEquation(n.FUNC_ADD),m=ji,_=ji),et)switch(H){case Lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wd:n.blendFunc(n.ONE,n.ONE);break;case Ed:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ad:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wd:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ed:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ad:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}p=null,w=null,b=null,E=null,M.set(0,0,0),S=0,y=H,C=et}return}we=we||Ae,Te=Te||ie,Qe=Qe||ue,(Ae!==m||we!==_)&&(n.blendEquationSeparate(oe[Ae],oe[we]),m=Ae,_=we),(ie!==p||ue!==w||Te!==b||Qe!==E)&&(n.blendFuncSeparate(J[ie],J[ue],J[Te],J[Qe]),p=ie,w=ue,b=Te,E=Qe),(_t.equals(M)===!1||Xt!==S)&&(n.blendColor(_t.r,_t.g,_t.b,Xt),M.copy(_t),S=Xt),y=H,C=!1}function ce(H,Ae){H.side===$t?j(n.CULL_FACE):k(n.CULL_FACE);let ie=H.side===zt;Ae&&(ie=!ie),fe(ie),H.blending===Lr&&H.transparent===!1?D(Ci):D(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),s.setFunc(H.depthFunc),s.setTest(H.depthTest),s.setMask(H.depthWrite),r.setMask(H.colorWrite);let ue=H.stencilWrite;a.setTest(ue),ue&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Se(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?k(n.SAMPLE_ALPHA_TO_COVERAGE):j(n.SAMPLE_ALPHA_TO_COVERAGE)}function fe(H){A!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),A=H)}function de(H){H!==gp?(k(n.CULL_FACE),H!==x&&(H===Sd?n.cullFace(n.BACK):H===xp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):j(n.CULL_FACE),x=H}function pe(H){H!==v&&(I&&n.lineWidth(H),v=H)}function Se(H,Ae,ie){H?(k(n.POLYGON_OFFSET_FILL),(R!==Ae||N!==ie)&&(n.polygonOffset(Ae,ie),R=Ae,N=ie)):j(n.POLYGON_OFFSET_FILL)}function Me(H){H?k(n.SCISSOR_TEST):j(n.SCISSOR_TEST)}function F(H){H===void 0&&(H=n.TEXTURE0+U-1),z!==H&&(n.activeTexture(H),z=H)}function T(H,Ae,ie){ie===void 0&&(z===null?ie=n.TEXTURE0+U-1:ie=z);let ue=W[ie];ue===void 0&&(ue={type:void 0,texture:void 0},W[ie]=ue),(ue.type!==H||ue.texture!==Ae)&&(z!==ie&&(n.activeTexture(ie),z=ie),n.bindTexture(H,Ae||$[H]),ue.type=H,ue.texture=Ae)}function Y(){let H=W[z];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function re(){try{n.compressedTexImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function le(){try{n.compressedTexImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ae(){try{n.texSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pe(){try{n.texSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ve(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ce(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ze(){try{n.texStorage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function me(){try{n.texStorage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Re(){try{n.texImage2D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Be(){try{n.texImage3D.apply(n,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ke(H){he.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),he.copy(H))}function Ie(H){se.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),se.copy(H))}function Je(H,Ae){let ie=l.get(Ae);ie===void 0&&(ie=new WeakMap,l.set(Ae,ie));let ue=ie.get(H);ue===void 0&&(ue=n.getUniformBlockIndex(Ae,H.name),ie.set(H,ue))}function Ge(H,Ae){let ue=l.get(Ae).get(H);o.get(Ae)!==ue&&(n.uniformBlockBinding(Ae,ue,H.__bindingPointIndex),o.set(Ae,ue))}function lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},z=null,W={},u={},d=new WeakMap,h=[],f=null,g=!1,y=null,m=null,p=null,w=null,_=null,b=null,E=null,M=new $e(0,0,0),S=0,C=!1,A=null,x=null,v=null,R=null,N=null,he.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),a.reset()}return{buffers:{color:r,depth:s,stencil:a},enable:k,disable:j,bindFramebuffer:te,drawBuffers:ne,useProgram:Q,setBlending:D,setMaterial:ce,setFlipSided:fe,setCullFace:de,setLineWidth:pe,setPolygonOffset:Se,setScissorTest:Me,activeTexture:F,bindTexture:T,unbindTexture:Y,compressedTexImage2D:re,compressedTexImage3D:le,texImage2D:Re,texImage3D:Be,updateUBOMapping:Je,uniformBlockBinding:Ge,texStorage2D:Ze,texStorage3D:me,texSubImage2D:ae,texSubImage3D:Pe,compressedTexSubImage2D:ve,compressedTexSubImage3D:Ce,scissor:ke,viewport:Ie,reset:lt}}function yh(n,e,t,i){let r=qy(i);switch(t){case Lh:return n*e;case Uh:return n*e;case Nh:return n*e*2;case Fh:return n*e/r.components*r.byteLength;case xu:return n*e/r.components*r.byteLength;case zh:return n*e*2/r.components*r.byteLength;case yu:return n*e*2/r.components*r.byteLength;case Dh:return n*e*3/r.components*r.byteLength;case Un:return n*e*4/r.components*r.byteLength;case vu:return n*e*4/r.components*r.byteLength;case ka:case Va:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ha:case Ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nc:case rc:return Math.max(n,16)*Math.max(e,8)/4;case tc:case ic:return Math.max(n,8)*Math.max(e,8)/2;case sc:case ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case uc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case dc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case hc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case fc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case pc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case mc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case gc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case xc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case yc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case vc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case _c:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Wa:case Mc:case Sc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Oh:case wc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ec:case Ac:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qy(n){switch(n){case ui:case Rh:return{byteLength:1,components:1};case Ls:case Ph:case Vs:return{byteLength:2,components:1};case mu:case gu:return{byteLength:2,components:4};case Qi:case pu:case li:return{byteLength:4,components:1};case Ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Xy(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,u=new WeakMap,d,h=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,T){return f?new OffscreenCanvas(F,T):$a("canvas")}function y(F,T,Y){let re=1,le=Me(F);if((le.width>Y||le.height>Y)&&(re=Y/Math.max(le.width,le.height)),re<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let ae=Math.floor(re*le.width),Pe=Math.floor(re*le.height);d===void 0&&(d=g(ae,Pe));let ve=T?g(ae,Pe):d;return ve.width=ae,ve.height=Pe,ve.getContext("2d").drawImage(F,0,0,ae,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ae+"x"+Pe+")."),ve}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),F;return F}function m(F){return F.generateMipmaps&&F.minFilter!==yn&&F.minFilter!==Dn}function p(F){n.generateMipmap(F)}function w(F,T,Y,re,le=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ae=T;if(T===n.RED&&(Y===n.FLOAT&&(ae=n.R32F),Y===n.HALF_FLOAT&&(ae=n.R16F),Y===n.UNSIGNED_BYTE&&(ae=n.R8)),T===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ae=n.R8UI),Y===n.UNSIGNED_SHORT&&(ae=n.R16UI),Y===n.UNSIGNED_INT&&(ae=n.R32UI),Y===n.BYTE&&(ae=n.R8I),Y===n.SHORT&&(ae=n.R16I),Y===n.INT&&(ae=n.R32I)),T===n.RG&&(Y===n.FLOAT&&(ae=n.RG32F),Y===n.HALF_FLOAT&&(ae=n.RG16F),Y===n.UNSIGNED_BYTE&&(ae=n.RG8)),T===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ae=n.RG8UI),Y===n.UNSIGNED_SHORT&&(ae=n.RG16UI),Y===n.UNSIGNED_INT&&(ae=n.RG32UI),Y===n.BYTE&&(ae=n.RG8I),Y===n.SHORT&&(ae=n.RG16I),Y===n.INT&&(ae=n.RG32I)),T===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),Y===n.UNSIGNED_INT&&(ae=n.RGB32UI),Y===n.BYTE&&(ae=n.RGB8I),Y===n.SHORT&&(ae=n.RGB16I),Y===n.INT&&(ae=n.RGB32I)),T===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),Y===n.UNSIGNED_INT&&(ae=n.RGBA32UI),Y===n.BYTE&&(ae=n.RGBA8I),Y===n.SHORT&&(ae=n.RGBA16I),Y===n.INT&&(ae=n.RGBA32I)),T===n.RGB&&Y===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),T===n.RGBA){let Pe=le?ja:it.getTransfer(re);Y===n.FLOAT&&(ae=n.RGBA32F),Y===n.HALF_FLOAT&&(ae=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(ae=Pe===ht?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function _(F,T){let Y;return F?T===null||T===Qi||T===Br?Y=n.DEPTH24_STENCIL8:T===li?Y=n.DEPTH32F_STENCIL8:T===Ls&&(Y=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Qi||T===Br?Y=n.DEPTH_COMPONENT24:T===li?Y=n.DEPTH_COMPONENT32F:T===Ls&&(Y=n.DEPTH_COMPONENT16),Y}function b(F,T){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==yn&&F.minFilter!==Dn?Math.log2(Math.max(T.width,T.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?T.mipmaps.length:1}function E(F){let T=F.target;T.removeEventListener("dispose",E),S(T),T.isVideoTexture&&u.delete(T)}function M(F){let T=F.target;T.removeEventListener("dispose",M),A(T)}function S(F){let T=i.get(F);if(T.__webglInit===void 0)return;let Y=F.source,re=h.get(Y);if(re){let le=re[T.__cacheKey];le.usedTimes--,le.usedTimes===0&&C(F),Object.keys(re).length===0&&h.delete(Y)}i.remove(F)}function C(F){let T=i.get(F);n.deleteTexture(T.__webglTexture);let Y=F.source,re=h.get(Y);delete re[T.__cacheKey],a.memory.textures--}function A(F){let T=i.get(F);if(F.depthTexture&&F.depthTexture.dispose(),F.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(T.__webglFramebuffer[re]))for(let le=0;le<T.__webglFramebuffer[re].length;le++)n.deleteFramebuffer(T.__webglFramebuffer[re][le]);else n.deleteFramebuffer(T.__webglFramebuffer[re]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[re])}else{if(Array.isArray(T.__webglFramebuffer))for(let re=0;re<T.__webglFramebuffer.length;re++)n.deleteFramebuffer(T.__webglFramebuffer[re]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let re=0;re<T.__webglColorRenderbuffer.length;re++)T.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[re]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Y=F.textures;for(let re=0,le=Y.length;re<le;re++){let ae=i.get(Y[re]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),a.memory.textures--),i.remove(Y[re])}i.remove(F)}let x=0;function v(){x=0}function R(){let F=x;return F>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+r.maxTextures),x+=1,F}function N(F){let T=[];return T.push(F.wrapS),T.push(F.wrapT),T.push(F.wrapR||0),T.push(F.magFilter),T.push(F.minFilter),T.push(F.anisotropy),T.push(F.internalFormat),T.push(F.format),T.push(F.type),T.push(F.generateMipmaps),T.push(F.premultiplyAlpha),T.push(F.flipY),T.push(F.unpackAlignment),T.push(F.colorSpace),T.join()}function U(F,T){let Y=i.get(F);if(F.isVideoTexture&&pe(F),F.isRenderTargetTexture===!1&&F.version>0&&Y.__version!==F.version){let re=F.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(Y,F,T);return}}t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+T)}function I(F,T){let Y=i.get(F);if(F.version>0&&Y.__version!==F.version){se(Y,F,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+T)}function P(F,T){let Y=i.get(F);if(F.version>0&&Y.__version!==F.version){se(Y,F,T);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+T)}function O(F,T){let Y=i.get(F);if(F.version>0&&Y.__version!==F.version){V(Y,F,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+T)}let z={[Ql]:n.REPEAT,[Ji]:n.CLAMP_TO_EDGE,[ec]:n.MIRRORED_REPEAT},W={[yn]:n.NEAREST,[Wp]:n.NEAREST_MIPMAP_NEAREST,[ma]:n.NEAREST_MIPMAP_LINEAR,[Dn]:n.LINEAR,[al]:n.LINEAR_MIPMAP_NEAREST,[$i]:n.LINEAR_MIPMAP_LINEAR},Z={[Yp]:n.NEVER,[em]:n.ALWAYS,[Zp]:n.LESS,[kh]:n.LEQUAL,[Jp]:n.EQUAL,[Qp]:n.GEQUAL,[$p]:n.GREATER,[Kp]:n.NOTEQUAL};function q(F,T){if(T.type===li&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Dn||T.magFilter===al||T.magFilter===ma||T.magFilter===$i||T.minFilter===Dn||T.minFilter===al||T.minFilter===ma||T.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,z[T.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,z[T.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,z[T.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,W[T.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,W[T.minFilter]),T.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,Z[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===yn||T.minFilter!==ma&&T.minFilter!==$i||T.type===li&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(F,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function he(F,T){let Y=!1;F.__webglInit===void 0&&(F.__webglInit=!0,T.addEventListener("dispose",E));let re=T.source,le=h.get(re);le===void 0&&(le={},h.set(re,le));let ae=N(T);if(ae!==F.__cacheKey){le[ae]===void 0&&(le[ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),le[ae].usedTimes++;let Pe=le[F.__cacheKey];Pe!==void 0&&(le[F.__cacheKey].usedTimes--,Pe.usedTimes===0&&C(T)),F.__cacheKey=ae,F.__webglTexture=le[ae].texture}return Y}function se(F,T,Y){let re=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(re=n.TEXTURE_3D);let le=he(F,T),ae=T.source;t.bindTexture(re,F.__webglTexture,n.TEXTURE0+Y);let Pe=i.get(ae);if(ae.version!==Pe.__version||le===!0){t.activeTexture(n.TEXTURE0+Y);let ve=it.getPrimaries(it.workingColorSpace),Ce=T.colorSpace===Ti?null:it.getPrimaries(T.colorSpace),Ze=T.colorSpace===Ti||ve===Ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let me=y(T.image,!1,r.maxTextureSize);me=Se(T,me);let Re=s.convert(T.format,T.colorSpace),Be=s.convert(T.type),ke=w(T.internalFormat,Re,Be,T.colorSpace,T.isVideoTexture);q(re,T);let Ie,Je=T.mipmaps,Ge=T.isVideoTexture!==!0,lt=Pe.__version===void 0||le===!0,H=ae.dataReady,Ae=b(T,me);if(T.isDepthTexture)ke=_(T.format===kr,T.type),lt&&(Ge?t.texStorage2D(n.TEXTURE_2D,1,ke,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,ke,me.width,me.height,0,Re,Be,null));else if(T.isDataTexture)if(Je.length>0){Ge&&lt&&t.texStorage2D(n.TEXTURE_2D,Ae,ke,Je[0].width,Je[0].height);for(let ie=0,ue=Je.length;ie<ue;ie++)Ie=Je[ie],Ge?H&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Ie.width,Ie.height,Re,Be,Ie.data):t.texImage2D(n.TEXTURE_2D,ie,ke,Ie.width,Ie.height,0,Re,Be,Ie.data);T.generateMipmaps=!1}else Ge?(lt&&t.texStorage2D(n.TEXTURE_2D,Ae,ke,me.width,me.height),H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me.width,me.height,Re,Be,me.data)):t.texImage2D(n.TEXTURE_2D,0,ke,me.width,me.height,0,Re,Be,me.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ge&&lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,ke,Je[0].width,Je[0].height,me.depth);for(let ie=0,ue=Je.length;ie<ue;ie++)if(Ie=Je[ie],T.format!==Un)if(Re!==null)if(Ge){if(H)if(T.layerUpdates.size>0){let we=yh(Ie.width,Ie.height,T.format,T.type);for(let Te of T.layerUpdates){let Qe=Ie.data.subarray(Te*we/Ie.data.BYTES_PER_ELEMENT,(Te+1)*we/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,Te,Ie.width,Ie.height,1,Re,Qe,0,0)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Ie.width,Ie.height,me.depth,Re,Ie.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,ke,Ie.width,Ie.height,me.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?H&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Ie.width,Ie.height,me.depth,Re,Be,Ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,ke,Ie.width,Ie.height,me.depth,0,Re,Be,Ie.data)}else{Ge&&lt&&t.texStorage2D(n.TEXTURE_2D,Ae,ke,Je[0].width,Je[0].height);for(let ie=0,ue=Je.length;ie<ue;ie++)Ie=Je[ie],T.format!==Un?Re!==null?Ge?H&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,Ie.width,Ie.height,Re,Ie.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,ke,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?H&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Ie.width,Ie.height,Re,Be,Ie.data):t.texImage2D(n.TEXTURE_2D,ie,ke,Ie.width,Ie.height,0,Re,Be,Ie.data)}else if(T.isDataArrayTexture)if(Ge){if(lt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,ke,me.width,me.height,me.depth),H)if(T.layerUpdates.size>0){let ie=yh(me.width,me.height,T.format,T.type);for(let ue of T.layerUpdates){let we=me.data.subarray(ue*ie/me.data.BYTES_PER_ELEMENT,(ue+1)*ie/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ue,me.width,me.height,1,Re,Be,we)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Re,Be,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,me.width,me.height,me.depth,0,Re,Be,me.data);else if(T.isData3DTexture)Ge?(lt&&t.texStorage3D(n.TEXTURE_3D,Ae,ke,me.width,me.height,me.depth),H&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Re,Be,me.data)):t.texImage3D(n.TEXTURE_3D,0,ke,me.width,me.height,me.depth,0,Re,Be,me.data);else if(T.isFramebufferTexture){if(lt)if(Ge)t.texStorage2D(n.TEXTURE_2D,Ae,ke,me.width,me.height);else{let ie=me.width,ue=me.height;for(let we=0;we<Ae;we++)t.texImage2D(n.TEXTURE_2D,we,ke,ie,ue,0,Re,Be,null),ie>>=1,ue>>=1}}else if(Je.length>0){if(Ge&&lt){let ie=Me(Je[0]);t.texStorage2D(n.TEXTURE_2D,Ae,ke,ie.width,ie.height)}for(let ie=0,ue=Je.length;ie<ue;ie++)Ie=Je[ie],Ge?H&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Re,Be,Ie):t.texImage2D(n.TEXTURE_2D,ie,ke,Re,Be,Ie);T.generateMipmaps=!1}else if(Ge){if(lt){let ie=Me(me);t.texStorage2D(n.TEXTURE_2D,Ae,ke,ie.width,ie.height)}H&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,Be,me)}else t.texImage2D(n.TEXTURE_2D,0,ke,Re,Be,me);m(T)&&p(re),Pe.__version=ae.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function V(F,T,Y){if(T.image.length!==6)return;let re=he(F,T),le=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+Y);let ae=i.get(le);if(le.version!==ae.__version||re===!0){t.activeTexture(n.TEXTURE0+Y);let Pe=it.getPrimaries(it.workingColorSpace),ve=T.colorSpace===Ti?null:it.getPrimaries(T.colorSpace),Ce=T.colorSpace===Ti||Pe===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Ze=T.isCompressedTexture||T.image[0].isCompressedTexture,me=T.image[0]&&T.image[0].isDataTexture,Re=[];for(let ue=0;ue<6;ue++)!Ze&&!me?Re[ue]=y(T.image[ue],!0,r.maxCubemapSize):Re[ue]=me?T.image[ue].image:T.image[ue],Re[ue]=Se(T,Re[ue]);let Be=Re[0],ke=s.convert(T.format,T.colorSpace),Ie=s.convert(T.type),Je=w(T.internalFormat,ke,Ie,T.colorSpace),Ge=T.isVideoTexture!==!0,lt=ae.__version===void 0||re===!0,H=le.dataReady,Ae=b(T,Be);q(n.TEXTURE_CUBE_MAP,T);let ie;if(Ze){Ge&&lt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Je,Be.width,Be.height);for(let ue=0;ue<6;ue++){ie=Re[ue].mipmaps;for(let we=0;we<ie.length;we++){let Te=ie[we];T.format!==Un?ke!==null?Ge?H&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we,0,0,Te.width,Te.height,ke,Te.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we,Je,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we,0,0,Te.width,Te.height,ke,Ie,Te.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we,Je,Te.width,Te.height,0,ke,Ie,Te.data)}}}else{if(ie=T.mipmaps,Ge&&lt){ie.length>0&&Ae++;let ue=Me(Re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Je,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(me){Ge?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Re[ue].width,Re[ue].height,ke,Ie,Re[ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Je,Re[ue].width,Re[ue].height,0,ke,Ie,Re[ue].data);for(let we=0;we<ie.length;we++){let Qe=ie[we].image[ue].image;Ge?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we+1,0,0,Qe.width,Qe.height,ke,Ie,Qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we+1,Je,Qe.width,Qe.height,0,ke,Ie,Qe.data)}}else{Ge?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ke,Ie,Re[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Je,ke,Ie,Re[ue]);for(let we=0;we<ie.length;we++){let Te=ie[we];Ge?H&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we+1,0,0,ke,Ie,Te.image[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we+1,Je,ke,Ie,Te.image[ue])}}}m(T)&&p(n.TEXTURE_CUBE_MAP),ae.__version=le.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function $(F,T,Y,re,le,ae){let Pe=s.convert(Y.format,Y.colorSpace),ve=s.convert(Y.type),Ce=w(Y.internalFormat,Pe,ve,Y.colorSpace);if(!i.get(T).__hasExternalTextures){let me=Math.max(1,T.width>>ae),Re=Math.max(1,T.height>>ae);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,ae,Ce,me,Re,T.depth,0,Pe,ve,null):t.texImage2D(le,ae,Ce,me,Re,0,Pe,ve,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),de(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,le,i.get(Y).__webglTexture,0,fe(T)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,le,i.get(Y).__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function k(F,T,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,F),T.depthBuffer){let re=T.depthTexture,le=re&&re.isDepthTexture?re.type:null,ae=_(T.stencilBuffer,le),Pe=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=fe(T);de(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ve,ae,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,ae,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ae,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,F)}else{let re=T.textures;for(let le=0;le<re.length;le++){let ae=re[le],Pe=s.convert(ae.format,ae.colorSpace),ve=s.convert(ae.type),Ce=w(ae.internalFormat,Pe,ve,ae.colorSpace),Ze=fe(T);Y&&de(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze,Ce,T.width,T.height):de(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ze,Ce,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Ce,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function j(F,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),U(T.depthTexture,0);let re=i.get(T.depthTexture).__webglTexture,le=fe(T);if(T.depthTexture.format===Dr)de(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(T.depthTexture.format===kr)de(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function te(F){let T=i.get(F),Y=F.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==F.depthTexture){let re=F.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),re){let le=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,re.removeEventListener("dispose",le)};re.addEventListener("dispose",le),T.__depthDisposeCallback=le}T.__boundDepthTexture=re}if(F.depthTexture&&!T.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");j(T.__webglFramebuffer,F)}else if(Y){T.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[re]),T.__webglDepthbuffer[re]===void 0)T.__webglDepthbuffer[re]=n.createRenderbuffer(),k(T.__webglDepthbuffer[re],F,!1);else{let le=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=T.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),k(T.__webglDepthbuffer,F,!1);else{let re=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,le)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(F,T,Y){let re=i.get(F);T!==void 0&&$(re.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&te(F)}function Q(F){let T=F.texture,Y=i.get(F),re=i.get(T);F.addEventListener("dispose",M);let le=F.textures,ae=F.isWebGLCubeRenderTarget===!0,Pe=le.length>1;if(Pe||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=T.version,a.memory.textures++),ae){Y.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer[ve]=[];for(let Ce=0;Ce<T.mipmaps.length;Ce++)Y.__webglFramebuffer[ve][Ce]=n.createFramebuffer()}else Y.__webglFramebuffer[ve]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ve=0;ve<T.mipmaps.length;ve++)Y.__webglFramebuffer[ve]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let ve=0,Ce=le.length;ve<Ce;ve++){let Ze=i.get(le[ve]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=n.createTexture(),a.memory.textures++)}if(F.samples>0&&de(F)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ve=0;ve<le.length;ve++){let Ce=le[ve];Y.__webglColorRenderbuffer[ve]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[ve]);let Ze=s.convert(Ce.format,Ce.colorSpace),me=s.convert(Ce.type),Re=w(Ce.internalFormat,Ze,me,Ce.colorSpace,F.isXRRenderTarget===!0),Be=fe(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,Re,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,Y.__webglColorRenderbuffer[ve])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),k(Y.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),q(n.TEXTURE_CUBE_MAP,T);for(let ve=0;ve<6;ve++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ce=0;Ce<T.mipmaps.length;Ce++)$(Y.__webglFramebuffer[ve][Ce],F,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ce);else $(Y.__webglFramebuffer[ve],F,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(T)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let ve=0,Ce=le.length;ve<Ce;ve++){let Ze=le[ve],me=i.get(Ze);t.bindTexture(n.TEXTURE_2D,me.__webglTexture),q(n.TEXTURE_2D,Ze),$(Y.__webglFramebuffer,F,Ze,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,0),m(Ze)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let ve=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ve=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,re.__webglTexture),q(ve,T),T.mipmaps&&T.mipmaps.length>0)for(let Ce=0;Ce<T.mipmaps.length;Ce++)$(Y.__webglFramebuffer[Ce],F,T,n.COLOR_ATTACHMENT0,ve,Ce);else $(Y.__webglFramebuffer,F,T,n.COLOR_ATTACHMENT0,ve,0);m(T)&&p(ve),t.unbindTexture()}F.depthBuffer&&te(F)}function oe(F){let T=F.textures;for(let Y=0,re=T.length;Y<re;Y++){let le=T[Y];if(m(le)){let ae=F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Pe=i.get(le).__webglTexture;t.bindTexture(ae,Pe),p(ae),t.unbindTexture()}}}let J=[],D=[];function ce(F){if(F.samples>0){if(de(F)===!1){let T=F.textures,Y=F.width,re=F.height,le=n.COLOR_BUFFER_BIT,ae=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(F),ve=T.length>1;if(ve)for(let Ce=0;Ce<T.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ce=0;Ce<T.length;Ce++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),ve){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ce]);let Ze=i.get(T[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ze,0)}n.blitFramebuffer(0,0,Y,re,0,0,Y,re,le,n.NEAREST),l===!0&&(J.length=0,D.length=0,J.push(n.COLOR_ATTACHMENT0+Ce),F.depthBuffer&&F.resolveDepthBuffer===!1&&(J.push(ae),D.push(ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,J))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ve)for(let Ce=0;Ce<T.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ce]);let Ze=i.get(T[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,Ze,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let T=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function fe(F){return Math.min(r.maxSamples,F.samples)}function de(F){let T=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function pe(F){let T=a.render.frame;u.get(F)!==T&&(u.set(F,T),F.update())}function Se(F,T){let Y=F.colorSpace,re=F.format,le=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||Y!==Li&&Y!==Ti&&(it.getTransfer(Y)===ht?(re!==Un||le!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),T}function Me(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=v,this.setTexture2D=U,this.setTexture2DArray=I,this.setTexture3D=P,this.setTextureCube=O,this.rebindTextures=ne,this.setupRenderTarget=Q,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=$,this.useMultisampledRTT=de}function jy(n,e){function t(i,r=Ti){let s,a=it.getTransfer(r);if(i===ui)return n.UNSIGNED_BYTE;if(i===mu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ih)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Rh)return n.BYTE;if(i===Ph)return n.SHORT;if(i===Ls)return n.UNSIGNED_SHORT;if(i===pu)return n.INT;if(i===Qi)return n.UNSIGNED_INT;if(i===li)return n.FLOAT;if(i===Vs)return n.HALF_FLOAT;if(i===Lh)return n.ALPHA;if(i===Dh)return n.RGB;if(i===Un)return n.RGBA;if(i===Uh)return n.LUMINANCE;if(i===Nh)return n.LUMINANCE_ALPHA;if(i===Dr)return n.DEPTH_COMPONENT;if(i===kr)return n.DEPTH_STENCIL;if(i===Fh)return n.RED;if(i===xu)return n.RED_INTEGER;if(i===zh)return n.RG;if(i===yu)return n.RG_INTEGER;if(i===vu)return n.RGBA_INTEGER;if(i===ka||i===Va||i===Ha||i===Ga)if(a===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ka)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ka)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Va)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ha)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ga)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===tc||i===nc||i===ic||i===rc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===tc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ic)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===rc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sc||i===ac||i===oc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===sc||i===ac)return a===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===oc)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===lc||i===cc||i===uc||i===dc||i===hc||i===fc||i===pc||i===mc||i===gc||i===xc||i===yc||i===vc||i===_c||i===bc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===lc)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cc)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uc)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dc)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hc)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fc)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pc)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===mc)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gc)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xc)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yc)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vc)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_c)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bc)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wa||i===Mc||i===Sc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Wa)return a===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Oh||i===wc||i===Ec||i===Ac)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Wa)return s.COMPRESSED_RED_RGTC1_EXT;if(i===wc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ec)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ac)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Gc=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},wt=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yy={type:"move"},Rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yy)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new wt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Zy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jy=`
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

}`,Wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new cn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Zn({vertexShader:Zy,fragmentShader:Jy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new Fn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qc=class extends Ii{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,y=new Wc,m=t.getContextAttributes(),p=null,w=null,_=[],b=[],E=new ge,M=null,S=new Jt;S.layers.enable(1),S.viewport=new ot;let C=new Jt;C.layers.enable(2),C.viewport=new ot;let A=[S,C],x=new Gc;x.layers.enable(1),x.layers.enable(2);let v=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let $=_[V];return $===void 0&&($=new Rs,_[V]=$),$.getTargetRaySpace()},this.getControllerGrip=function(V){let $=_[V];return $===void 0&&($=new Rs,_[V]=$),$.getGripSpace()},this.getHand=function(V){let $=_[V];return $===void 0&&($=new Rs,_[V]=$),$.getHandSpace()};function N(V){let $=b.indexOf(V.inputSource);if($===-1)return;let k=_[$];k!==void 0&&(k.update(V.inputSource,V.frame,c||a),k.dispatchEvent({type:V.type,data:V.inputSource}))}function U(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",I);for(let V=0;V<_.length;V++){let $=b[V];$!==null&&(b[V]=null,_[V].disconnect($))}v=null,R=null,y.reset(),e.setRenderTarget(p),f=null,h=null,d=null,r=null,w=null,se.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",U),r.addEventListener("inputsourceschange",I),m.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(E),r.renderState.layers===void 0){let $={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,$),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new di(f.framebufferWidth,f.framebufferHeight,{format:Un,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let $=null,k=null,j=null;m.depth&&(j=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=m.stencil?kr:Dr,k=m.stencil?Br:Qi);let te={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:s};d=new XRWebGLBinding(r,t),h=d.createProjectionLayer(te),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new di(h.textureWidth,h.textureHeight,{format:Un,type:ui,depthTexture:new so(h.textureWidth,h.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function I(V){for(let $=0;$<V.removed.length;$++){let k=V.removed[$],j=b.indexOf(k);j>=0&&(b[j]=null,_[j].disconnect(k))}for(let $=0;$<V.added.length;$++){let k=V.added[$],j=b.indexOf(k);if(j===-1){for(let ne=0;ne<_.length;ne++)if(ne>=b.length){b.push(k),j=ne;break}else if(b[ne]===null){b[ne]=k,j=ne;break}if(j===-1)break}let te=_[j];te&&te.connect(k)}}let P=new B,O=new B;function z(V,$,k){P.setFromMatrixPosition($.matrixWorld),O.setFromMatrixPosition(k.matrixWorld);let j=P.distanceTo(O),te=$.projectionMatrix.elements,ne=k.projectionMatrix.elements,Q=te[14]/(te[10]-1),oe=te[14]/(te[10]+1),J=(te[9]+1)/te[5],D=(te[9]-1)/te[5],ce=(te[8]-1)/te[0],fe=(ne[8]+1)/ne[0],de=Q*ce,pe=Q*fe,Se=j/(-ce+fe),Me=Se*-ce;if($.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Me),V.translateZ(Se),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),te[10]===-1)V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let F=Q+Se,T=oe+Se,Y=de-Me,re=pe+(j-Me),le=J*oe/T*F,ae=D*oe/T*F;V.projectionMatrix.makePerspective(Y,re,le,ae,F,T),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function W(V,$){$===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices($.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let $=V.near,k=V.far;y.texture!==null&&(y.depthNear>0&&($=y.depthNear),y.depthFar>0&&(k=y.depthFar)),x.near=C.near=S.near=$,x.far=C.far=S.far=k,(v!==x.near||R!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),v=x.near,R=x.far);let j=V.parent,te=x.cameras;W(x,j);for(let ne=0;ne<te.length;ne++)W(te[ne],j);te.length===2?z(x,S,C):x.projectionMatrix.copy(S.projectionMatrix),Z(V,x,j)};function Z(V,$,k){k===null?V.matrix.copy($.matrixWorld):(V.matrix.copy(k.matrixWorld),V.matrix.invert(),V.matrix.multiply($.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Cc*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(V){l=V,h!==null&&(h.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(x)};let q=null;function he(V,$){if(u=$.getViewerPose(c||a),g=$,u!==null){let k=u.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let j=!1;k.length!==x.cameras.length&&(x.cameras.length=0,j=!0);for(let ne=0;ne<k.length;ne++){let Q=k[ne],oe=null;if(f!==null)oe=f.getViewport(Q);else{let D=d.getViewSubImage(h,Q);oe=D.viewport,ne===0&&(e.setRenderTargetTextures(w,D.colorTexture,h.ignoreDepthValues?void 0:D.depthStencilTexture),e.setRenderTarget(w))}let J=A[ne];J===void 0&&(J=new Jt,J.layers.enable(ne),J.viewport=new ot,A[ne]=J),J.matrix.fromArray(Q.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Q.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(oe.x,oe.y,oe.width,oe.height),ne===0&&(x.matrix.copy(J.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),j===!0&&x.cameras.push(J)}let te=r.enabledFeatures;if(te&&te.includes("depth-sensing")){let ne=d.getDepthInformation(k[0]);ne&&ne.isValid&&ne.texture&&y.init(e,ne,r.renderState)}}for(let k=0;k<_.length;k++){let j=b[k],te=_[k];j!==null&&te!==void 0&&te.update(j,$,c||a)}q&&q(V,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}let se=new Wh;se.setAnimationLoop(he),this.setAnimationLoop=function(V){q=V},this.dispose=function(){}}},qi=new Yn,$y=new Ve;function Ky(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Gh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,w,_,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),y(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,w,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===zt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===zt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=e.get(p),_=w.envMap,b=w.envMapRotation;_&&(m.envMap.value=_,qi.copy(b),qi.x*=-1,qi.y*=-1,qi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),m.envMapRotation.value.setFromMatrix4($y.makeRotationFromEuler(qi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===zt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let w=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Qy(n,e,t,i){let r={},s={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,_){let b=_.program;i.uniformBlockBinding(w,b)}function c(w,_){let b=r[w.id];b===void 0&&(g(w),b=u(w),r[w.id]=b,w.addEventListener("dispose",m));let E=_.program;i.updateUBOMapping(w,E);let M=e.render.frame;s[w.id]!==M&&(h(w),s[w.id]=M)}function u(w){let _=d();w.__bindingPointIndex=_;let b=n.createBuffer(),E=w.__size,M=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,E,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,b),b}function d(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){let _=r[w.id],b=w.uniforms,E=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let M=0,S=b.length;M<S;M++){let C=Array.isArray(b[M])?b[M]:[b[M]];for(let A=0,x=C.length;A<x;A++){let v=C[A];if(f(v,M,A,E)===!0){let R=v.__offset,N=Array.isArray(v.value)?v.value:[v.value],U=0;for(let I=0;I<N.length;I++){let P=N[I],O=y(P);typeof P=="number"||typeof P=="boolean"?(v.__data[0]=P,n.bufferSubData(n.UNIFORM_BUFFER,R+U,v.__data)):P.isMatrix3?(v.__data[0]=P.elements[0],v.__data[1]=P.elements[1],v.__data[2]=P.elements[2],v.__data[3]=0,v.__data[4]=P.elements[3],v.__data[5]=P.elements[4],v.__data[6]=P.elements[5],v.__data[7]=0,v.__data[8]=P.elements[6],v.__data[9]=P.elements[7],v.__data[10]=P.elements[8],v.__data[11]=0):(P.toArray(v.__data,U),U+=O.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,v.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(w,_,b,E){let M=w.value,S=_+"_"+b;if(E[S]===void 0)return typeof M=="number"||typeof M=="boolean"?E[S]=M:E[S]=M.clone(),!0;{let C=E[S];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return E[S]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function g(w){let _=w.uniforms,b=0,E=16;for(let S=0,C=_.length;S<C;S++){let A=Array.isArray(_[S])?_[S]:[_[S]];for(let x=0,v=A.length;x<v;x++){let R=A[x],N=Array.isArray(R.value)?R.value:[R.value];for(let U=0,I=N.length;U<I;U++){let P=N[U],O=y(P),z=b%E,W=z%O.boundary,Z=z+W;b+=W,Z!==0&&E-Z<O.storage&&(b+=E-Z),R.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=b,b+=O.storage}}}let M=b%E;return M>0&&(b+=E-M),w.__size=b,w.__cache={},this}function y(w){let _={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(_.boundary=4,_.storage=4):w.isVector2?(_.boundary=8,_.storage=8):w.isVector3||w.isColor?(_.boundary=16,_.storage=12):w.isVector4?(_.boundary=16,_.storage=16):w.isMatrix3?(_.boundary=48,_.storage=48):w.isMatrix4?(_.boundary=64,_.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),_}function m(w){let _=w.target;_.removeEventListener("dispose",m);let b=a.indexOf(_.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(let w in r)n.deleteBuffer(r[w]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}var ao=class{constructor(e={}){let{canvas:t=nm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=a;let f=new Uint32Array(4),g=new Int32Array(4),y=null,m=null,p=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gt,this.toneMapping=Ri,this.toneMappingExposure=1;let _=this,b=!1,E=0,M=0,S=null,C=-1,A=null,x=new ot,v=new ot,R=null,N=new $e(0),U=0,I=t.width,P=t.height,O=1,z=null,W=null,Z=new ot(0,0,I,P),q=new ot(0,0,I,P),he=!1,se=new Us,V=!1,$=!1,k=new Ve,j=new Ve,te=new B,ne=new ot,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function J(){return S===null?O:1}let D=i;function ce(L,G){return t.getContext(L,G)}try{let L={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",Te,!1),D===null){let G="webgl2";if(D=ce(G,L),D===null)throw ce(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let fe,de,pe,Se,Me,F,T,Y,re,le,ae,Pe,ve,Ce,Ze,me,Re,Be,ke,Ie,Je,Ge,lt,H;function Ae(){fe=new mx(D),fe.init(),Ge=new jy(D,fe),de=new cx(D,fe,e,Ge),pe=new Wy(D),de.reverseDepthBuffer&&pe.buffers.depth.setReversed(!0),Se=new yx(D),Me=new Iy,F=new Xy(D,fe,pe,Me,de,Ge,Se),T=new dx(_),Y=new px(_),re=new Em(D),lt=new ox(D,re),le=new gx(D,re,Se,lt),ae=new _x(D,le,re,Se),ke=new vx(D,de,F),me=new ux(Me),Pe=new Py(_,T,Y,fe,de,lt,me),ve=new Ky(_,Me),Ce=new Dy,Ze=new By(fe),Be=new ax(_,T,Y,pe,ae,h,l),Re=new Hy(_,ae,de),H=new Qy(D,Se,de,pe),Ie=new lx(D,fe,Se),Je=new xx(D,fe,Se),Se.programs=Pe.programs,_.capabilities=de,_.extensions=fe,_.properties=Me,_.renderLists=Ce,_.shadowMap=Re,_.state=pe,_.info=Se}Ae();let ie=new qc(_,D);this.xr=ie,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let L=fe.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=fe.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(L){L!==void 0&&(O=L,this.setSize(I,P,!1))},this.getSize=function(L){return L.set(I,P)},this.setSize=function(L,G,K=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=L,P=G,t.width=Math.floor(L*O),t.height=Math.floor(G*O),K===!0&&(t.style.width=L+"px",t.style.height=G+"px"),this.setViewport(0,0,L,G)},this.getDrawingBufferSize=function(L){return L.set(I*O,P*O).floor()},this.setDrawingBufferSize=function(L,G,K){I=L,P=G,O=K,t.width=Math.floor(L*K),t.height=Math.floor(G*K),this.setViewport(0,0,L,G)},this.getCurrentViewport=function(L){return L.copy(x)},this.getViewport=function(L){return L.copy(Z)},this.setViewport=function(L,G,K,ee){L.isVector4?Z.set(L.x,L.y,L.z,L.w):Z.set(L,G,K,ee),pe.viewport(x.copy(Z).multiplyScalar(O).round())},this.getScissor=function(L){return L.copy(q)},this.setScissor=function(L,G,K,ee){L.isVector4?q.set(L.x,L.y,L.z,L.w):q.set(L,G,K,ee),pe.scissor(v.copy(q).multiplyScalar(O).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(L){pe.setScissorTest(he=L)},this.setOpaqueSort=function(L){z=L},this.setTransparentSort=function(L){W=L},this.getClearColor=function(L){return L.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(L=!0,G=!0,K=!0){let ee=0;if(L){let X=!1;if(S!==null){let xe=S.texture.format;X=xe===vu||xe===yu||xe===xu}if(X){let xe=S.texture.type,Ee=xe===ui||xe===Qi||xe===Ls||xe===Br||xe===mu||xe===gu,Le=Be.getClearColor(),De=Be.getClearAlpha(),ze=Le.r,Oe=Le.g,Ue=Le.b;Ee?(f[0]=ze,f[1]=Oe,f[2]=Ue,f[3]=De,D.clearBufferuiv(D.COLOR,0,f)):(g[0]=ze,g[1]=Oe,g[2]=Ue,g[3]=De,D.clearBufferiv(D.COLOR,0,g))}else ee|=D.COLOR_BUFFER_BIT}G&&(ee|=D.DEPTH_BUFFER_BIT,D.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),K&&(ee|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ce.dispose(),Ze.dispose(),Me.dispose(),T.dispose(),Y.dispose(),ae.dispose(),lt.dispose(),H.dispose(),Pe.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Zu),ie.removeEventListener("sessionend",Ju),Oi.stop()};function ue(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let L=Se.autoReset,G=Re.enabled,K=Re.autoUpdate,ee=Re.needsUpdate,X=Re.type;Ae(),Se.autoReset=L,Re.enabled=G,Re.autoUpdate=K,Re.needsUpdate=ee,Re.type=X}function Te(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Qe(L){let G=L.target;G.removeEventListener("dispose",Qe),_t(G)}function _t(L){Xt(L),Me.remove(L)}function Xt(L){let G=Me.get(L).programs;G!==void 0&&(G.forEach(function(K){Pe.releaseProgram(K)}),L.isShaderMaterial&&Pe.releaseShaderCache(L))}this.renderBufferDirect=function(L,G,K,ee,X,xe){G===null&&(G=Q);let Ee=X.isMesh&&X.matrixWorld.determinant()<0,Le=Jf(L,G,K,ee,X);pe.setMaterial(ee,Ee);let De=K.index,ze=1;if(ee.wireframe===!0){if(De=le.getWireframeAttribute(K),De===void 0)return;ze=2}let Oe=K.drawRange,Ue=K.attributes.position,at=Oe.start*ze,dt=(Oe.start+Oe.count)*ze;xe!==null&&(at=Math.max(at,xe.start*ze),dt=Math.min(dt,(xe.start+xe.count)*ze)),De!==null?(at=Math.max(at,0),dt=Math.min(dt,De.count)):Ue!=null&&(at=Math.max(at,0),dt=Math.min(dt,Ue.count));let mt=dt-at;if(mt<0||mt===1/0)return;lt.setup(X,ee,Le,K,De);let sn,tt=Ie;if(De!==null&&(sn=re.get(De),tt=Je,tt.setIndex(sn)),X.isMesh)ee.wireframe===!0?(pe.setLineWidth(ee.wireframeLinewidth*J()),tt.setMode(D.LINES)):tt.setMode(D.TRIANGLES);else if(X.isLine){let Ne=ee.linewidth;Ne===void 0&&(Ne=1),pe.setLineWidth(Ne*J()),X.isLineSegments?tt.setMode(D.LINES):X.isLineLoop?tt.setMode(D.LINE_LOOP):tt.setMode(D.LINE_STRIP)}else X.isPoints?tt.setMode(D.POINTS):X.isSprite&&tt.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)tt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(fe.get("WEBGL_multi_draw"))tt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ne=X._multiDrawStarts,Pt=X._multiDrawCounts,nt=X._multiDrawCount,Tn=De?re.get(De).bytesPerElement:1,pr=Me.get(ee).currentProgram.getUniforms();for(let an=0;an<nt;an++)pr.setValue(D,"_gl_DrawID",an),tt.render(Ne[an]/Tn,Pt[an])}else if(X.isInstancedMesh)tt.renderInstances(at,mt,X.count);else if(K.isInstancedBufferGeometry){let Ne=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Pt=Math.min(K.instanceCount,Ne);tt.renderInstances(at,mt,Pt)}else tt.render(at,mt)};function et(L,G,K){L.transparent===!0&&L.side===$t&&L.forceSinglePass===!1?(L.side=zt,L.needsUpdate=!0,aa(L,G,K),L.side=Pi,L.needsUpdate=!0,aa(L,G,K),L.side=$t):aa(L,G,K)}this.compile=function(L,G,K=null){K===null&&(K=L),m=Ze.get(K),m.init(G),w.push(m),K.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),L!==K&&L.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();let ee=new Set;return L.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let xe=X.material;if(xe)if(Array.isArray(xe))for(let Ee=0;Ee<xe.length;Ee++){let Le=xe[Ee];et(Le,K,X),ee.add(Le)}else et(xe,K,X),ee.add(xe)}),w.pop(),m=null,ee},this.compileAsync=function(L,G,K=null){let ee=this.compile(L,G,K);return new Promise(X=>{function xe(){if(ee.forEach(function(Ee){Me.get(Ee).currentProgram.isReady()&&ee.delete(Ee)}),ee.size===0){X(L);return}setTimeout(xe,10)}fe.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let jt=null;function Kn(L){jt&&jt(L)}function Zu(){Oi.stop()}function Ju(){Oi.start()}let Oi=new Wh;Oi.setAnimationLoop(Kn),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(L){jt=L,ie.setAnimationLoop(L),L===null?Oi.stop():Oi.start()},ie.addEventListener("sessionstart",Zu),ie.addEventListener("sessionend",Ju),this.render=function(L,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(G),G=ie.getCamera()),L.isScene===!0&&L.onBeforeRender(_,L,G,S),m=Ze.get(L,w.length),m.init(G),w.push(m),j.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),se.setFromProjectionMatrix(j),$=this.localClippingEnabled,V=me.init(this.clippingPlanes,$),y=Ce.get(L,p.length),y.init(),p.push(y),ie.enabled===!0&&ie.isPresenting===!0){let xe=_.xr.getDepthSensingMesh();xe!==null&&Go(xe,G,-1/0,_.sortObjects)}Go(L,G,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(z,W),oe=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,oe&&Be.addToRenderList(y,L),this.info.render.frame++,V===!0&&me.beginShadows();let K=m.state.shadowsArray;Re.render(K,L,G),V===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=y.opaque,X=y.transmissive;if(m.setupLights(),G.isArrayCamera){let xe=G.cameras;if(X.length>0)for(let Ee=0,Le=xe.length;Ee<Le;Ee++){let De=xe[Ee];Ku(ee,X,L,De)}oe&&Be.render(L);for(let Ee=0,Le=xe.length;Ee<Le;Ee++){let De=xe[Ee];$u(y,L,De,De.viewport)}}else X.length>0&&Ku(ee,X,L,G),oe&&Be.render(L),$u(y,L,G);S!==null&&(F.updateMultisampleRenderTarget(S),F.updateRenderTargetMipmap(S)),L.isScene===!0&&L.onAfterRender(_,L,G),lt.resetDefaultState(),C=-1,A=null,w.pop(),w.length>0?(m=w[w.length-1],V===!0&&me.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?y=p[p.length-1]:y=null};function Go(L,G,K,ee){if(L.visible===!1)return;if(L.layers.test(G.layers)){if(L.isGroup)K=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(G);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||se.intersectsSprite(L)){ee&&ne.setFromMatrixPosition(L.matrixWorld).applyMatrix4(j);let Ee=ae.update(L),Le=L.material;Le.visible&&y.push(L,Ee,Le,K,ne.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||se.intersectsObject(L))){let Ee=ae.update(L),Le=L.material;if(ee&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ne.copy(L.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),ne.copy(Ee.boundingSphere.center)),ne.applyMatrix4(L.matrixWorld).applyMatrix4(j)),Array.isArray(Le)){let De=Ee.groups;for(let ze=0,Oe=De.length;ze<Oe;ze++){let Ue=De[ze],at=Le[Ue.materialIndex];at&&at.visible&&y.push(L,Ee,at,K,ne.z,Ue)}}else Le.visible&&y.push(L,Ee,Le,K,ne.z,null)}}let xe=L.children;for(let Ee=0,Le=xe.length;Ee<Le;Ee++)Go(xe[Ee],G,K,ee)}function $u(L,G,K,ee){let X=L.opaque,xe=L.transmissive,Ee=L.transparent;m.setupLightsView(K),V===!0&&me.setGlobalState(_.clippingPlanes,K),ee&&pe.viewport(x.copy(ee)),X.length>0&&sa(X,G,K),xe.length>0&&sa(xe,G,K),Ee.length>0&&sa(Ee,G,K),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Ku(L,G,K,ee){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ee.id]===void 0&&(m.state.transmissionRenderTarget[ee.id]=new di(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float")?Vs:ui,minFilter:$i,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let xe=m.state.transmissionRenderTarget[ee.id],Ee=ee.viewport||x;xe.setSize(Ee.z,Ee.w);let Le=_.getRenderTarget();_.setRenderTarget(xe),_.getClearColor(N),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear(),oe&&Be.render(K);let De=_.toneMapping;_.toneMapping=Ri;let ze=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),m.setupLightsView(ee),V===!0&&me.setGlobalState(_.clippingPlanes,ee),sa(L,K,ee),F.updateMultisampleRenderTarget(xe),F.updateRenderTargetMipmap(xe),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Ue=0,at=G.length;Ue<at;Ue++){let dt=G[Ue],mt=dt.object,sn=dt.geometry,tt=dt.material,Ne=dt.group;if(tt.side===$t&&mt.layers.test(ee.layers)){let Pt=tt.side;tt.side=zt,tt.needsUpdate=!0,Qu(mt,K,ee,sn,tt,Ne),tt.side=Pt,tt.needsUpdate=!0,Oe=!0}}Oe===!0&&(F.updateMultisampleRenderTarget(xe),F.updateRenderTargetMipmap(xe))}_.setRenderTarget(Le),_.setClearColor(N,U),ze!==void 0&&(ee.viewport=ze),_.toneMapping=De}function sa(L,G,K){let ee=G.isScene===!0?G.overrideMaterial:null;for(let X=0,xe=L.length;X<xe;X++){let Ee=L[X],Le=Ee.object,De=Ee.geometry,ze=ee===null?Ee.material:ee,Oe=Ee.group;Le.layers.test(K.layers)&&Qu(Le,G,K,De,ze,Oe)}}function Qu(L,G,K,ee,X,xe){L.onBeforeRender(_,G,K,ee,X,xe),L.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),X.onBeforeRender(_,G,K,ee,L,xe),X.transparent===!0&&X.side===$t&&X.forceSinglePass===!1?(X.side=zt,X.needsUpdate=!0,_.renderBufferDirect(K,G,ee,X,L,xe),X.side=Pi,X.needsUpdate=!0,_.renderBufferDirect(K,G,ee,X,L,xe),X.side=$t):_.renderBufferDirect(K,G,ee,X,L,xe),L.onAfterRender(_,G,K,ee,X,xe)}function aa(L,G,K){G.isScene!==!0&&(G=Q);let ee=Me.get(L),X=m.state.lights,xe=m.state.shadowsArray,Ee=X.state.version,Le=Pe.getParameters(L,X.state,xe,G,K),De=Pe.getProgramCacheKey(Le),ze=ee.programs;ee.environment=L.isMeshStandardMaterial?G.environment:null,ee.fog=G.fog,ee.envMap=(L.isMeshStandardMaterial?Y:T).get(L.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&L.envMap===null?G.environmentRotation:L.envMapRotation,ze===void 0&&(L.addEventListener("dispose",Qe),ze=new Map,ee.programs=ze);let Oe=ze.get(De);if(Oe!==void 0){if(ee.currentProgram===Oe&&ee.lightsStateVersion===Ee)return td(L,Le),Oe}else Le.uniforms=Pe.getUniforms(L),L.onBeforeCompile(Le,_),Oe=Pe.acquireProgram(Le,De),ze.set(De,Oe),ee.uniforms=Le.uniforms;let Ue=ee.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ue.clippingPlanes=me.uniform),td(L,Le),ee.needsLights=Kf(L),ee.lightsStateVersion=Ee,ee.needsLights&&(Ue.ambientLightColor.value=X.state.ambient,Ue.lightProbe.value=X.state.probe,Ue.directionalLights.value=X.state.directional,Ue.directionalLightShadows.value=X.state.directionalShadow,Ue.spotLights.value=X.state.spot,Ue.spotLightShadows.value=X.state.spotShadow,Ue.rectAreaLights.value=X.state.rectArea,Ue.ltc_1.value=X.state.rectAreaLTC1,Ue.ltc_2.value=X.state.rectAreaLTC2,Ue.pointLights.value=X.state.point,Ue.pointLightShadows.value=X.state.pointShadow,Ue.hemisphereLights.value=X.state.hemi,Ue.directionalShadowMap.value=X.state.directionalShadowMap,Ue.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ue.spotShadowMap.value=X.state.spotShadowMap,Ue.spotLightMatrix.value=X.state.spotLightMatrix,Ue.spotLightMap.value=X.state.spotLightMap,Ue.pointShadowMap.value=X.state.pointShadowMap,Ue.pointShadowMatrix.value=X.state.pointShadowMatrix),ee.currentProgram=Oe,ee.uniformsList=null,Oe}function ed(L){if(L.uniformsList===null){let G=L.currentProgram.getUniforms();L.uniformsList=Nr.seqWithValue(G.seq,L.uniforms)}return L.uniformsList}function td(L,G){let K=Me.get(L);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function Jf(L,G,K,ee,X){G.isScene!==!0&&(G=Q),F.resetTextureUnits();let xe=G.fog,Ee=ee.isMeshStandardMaterial?G.environment:null,Le=S===null?_.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Li,De=(ee.isMeshStandardMaterial?Y:T).get(ee.envMap||Ee),ze=ee.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Oe=!!K.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ue=!!K.morphAttributes.position,at=!!K.morphAttributes.normal,dt=!!K.morphAttributes.color,mt=Ri;ee.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(mt=_.toneMapping);let sn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,tt=sn!==void 0?sn.length:0,Ne=Me.get(ee),Pt=m.state.lights;if(V===!0&&($===!0||L!==A)){let mn=L===A&&ee.id===C;me.setState(ee,L,mn)}let nt=!1;ee.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Pt.state.version||Ne.outputColorSpace!==Le||X.isBatchedMesh&&Ne.batching===!1||!X.isBatchedMesh&&Ne.batching===!0||X.isBatchedMesh&&Ne.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ne.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ne.instancing===!1||!X.isInstancedMesh&&Ne.instancing===!0||X.isSkinnedMesh&&Ne.skinning===!1||!X.isSkinnedMesh&&Ne.skinning===!0||X.isInstancedMesh&&Ne.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ne.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ne.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ne.instancingMorph===!1&&X.morphTexture!==null||Ne.envMap!==De||ee.fog===!0&&Ne.fog!==xe||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==me.numPlanes||Ne.numIntersection!==me.numIntersection)||Ne.vertexAlphas!==ze||Ne.vertexTangents!==Oe||Ne.morphTargets!==Ue||Ne.morphNormals!==at||Ne.morphColors!==dt||Ne.toneMapping!==mt||Ne.morphTargetsCount!==tt)&&(nt=!0):(nt=!0,Ne.__version=ee.version);let Tn=Ne.currentProgram;nt===!0&&(Tn=aa(ee,G,X));let pr=!1,an=!1,Wo=!1,yt=Tn.getUniforms(),vi=Ne.uniforms;if(pe.useProgram(Tn.program)&&(pr=!0,an=!0,Wo=!0),ee.id!==C&&(C=ee.id,an=!0),pr||A!==L){de.reverseDepthBuffer?(k.copy(L.projectionMatrix),rm(k),sm(k),yt.setValue(D,"projectionMatrix",k)):yt.setValue(D,"projectionMatrix",L.projectionMatrix),yt.setValue(D,"viewMatrix",L.matrixWorldInverse);let mn=yt.map.cameraPosition;mn!==void 0&&mn.setValue(D,te.setFromMatrixPosition(L.matrixWorld)),de.logarithmicDepthBuffer&&yt.setValue(D,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&yt.setValue(D,"isOrthographic",L.isOrthographicCamera===!0),A!==L&&(A=L,an=!0,Wo=!0)}if(X.isSkinnedMesh){yt.setOptional(D,X,"bindMatrix"),yt.setOptional(D,X,"bindMatrixInverse");let mn=X.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),yt.setValue(D,"boneTexture",mn.boneTexture,F))}X.isBatchedMesh&&(yt.setOptional(D,X,"batchingTexture"),yt.setValue(D,"batchingTexture",X._matricesTexture,F),yt.setOptional(D,X,"batchingIdTexture"),yt.setValue(D,"batchingIdTexture",X._indirectTexture,F),yt.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&yt.setValue(D,"batchingColorTexture",X._colorsTexture,F));let qo=K.morphAttributes;if((qo.position!==void 0||qo.normal!==void 0||qo.color!==void 0)&&ke.update(X,K,Tn),(an||Ne.receiveShadow!==X.receiveShadow)&&(Ne.receiveShadow=X.receiveShadow,yt.setValue(D,"receiveShadow",X.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(vi.envMap.value=De,vi.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&G.environment!==null&&(vi.envMapIntensity.value=G.environmentIntensity),an&&(yt.setValue(D,"toneMappingExposure",_.toneMappingExposure),Ne.needsLights&&$f(vi,Wo),xe&&ee.fog===!0&&ve.refreshFogUniforms(vi,xe),ve.refreshMaterialUniforms(vi,ee,O,P,m.state.transmissionRenderTarget[L.id]),Nr.upload(D,ed(Ne),vi,F)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Nr.upload(D,ed(Ne),vi,F),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&yt.setValue(D,"center",X.center),yt.setValue(D,"modelViewMatrix",X.modelViewMatrix),yt.setValue(D,"normalMatrix",X.normalMatrix),yt.setValue(D,"modelMatrix",X.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let mn=ee.uniformsGroups;for(let Xo=0,Qf=mn.length;Xo<Qf;Xo++){let nd=mn[Xo];H.update(nd,Tn),H.bind(nd,Tn)}}return Tn}function $f(L,G){L.ambientLightColor.needsUpdate=G,L.lightProbe.needsUpdate=G,L.directionalLights.needsUpdate=G,L.directionalLightShadows.needsUpdate=G,L.pointLights.needsUpdate=G,L.pointLightShadows.needsUpdate=G,L.spotLights.needsUpdate=G,L.spotLightShadows.needsUpdate=G,L.rectAreaLights.needsUpdate=G,L.hemisphereLights.needsUpdate=G}function Kf(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(L,G,K){Me.get(L.texture).__webglTexture=G,Me.get(L.depthTexture).__webglTexture=K;let ee=Me.get(L);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=K===void 0,ee.__autoAllocateDepthBuffer||fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,G){let K=Me.get(L);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(L,G=0,K=0){S=L,E=G,M=K;let ee=!0,X=null,xe=!1,Ee=!1;if(L){let De=Me.get(L);if(De.__useDefaultFramebuffer!==void 0)pe.bindFramebuffer(D.FRAMEBUFFER,null),ee=!1;else if(De.__webglFramebuffer===void 0)F.setupRenderTarget(L);else if(De.__hasExternalTextures)F.rebindTextures(L,Me.get(L.texture).__webglTexture,Me.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Ue=L.depthTexture;if(De.__boundDepthTexture!==Ue){if(Ue!==null&&Me.has(Ue)&&(L.width!==Ue.image.width||L.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(L)}}let ze=L.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ee=!0);let Oe=Me.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Oe[G])?X=Oe[G][K]:X=Oe[G],xe=!0):L.samples>0&&F.useMultisampledRTT(L)===!1?X=Me.get(L).__webglMultisampledFramebuffer:Array.isArray(Oe)?X=Oe[K]:X=Oe,x.copy(L.viewport),v.copy(L.scissor),R=L.scissorTest}else x.copy(Z).multiplyScalar(O).floor(),v.copy(q).multiplyScalar(O).floor(),R=he;if(pe.bindFramebuffer(D.FRAMEBUFFER,X)&&ee&&pe.drawBuffers(L,X),pe.viewport(x),pe.scissor(v),pe.setScissorTest(R),xe){let De=Me.get(L.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+G,De.__webglTexture,K)}else if(Ee){let De=Me.get(L.texture),ze=G||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,De.__webglTexture,K||0,ze)}C=-1},this.readRenderTargetPixels=function(L,G,K,ee,X,xe,Ee){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Me.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ee!==void 0&&(Le=Le[Ee]),Le){pe.bindFramebuffer(D.FRAMEBUFFER,Le);try{let De=L.texture,ze=De.format,Oe=De.type;if(!de.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!de.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=L.width-ee&&K>=0&&K<=L.height-X&&D.readPixels(G,K,ee,X,Ge.convert(ze),Ge.convert(Oe),xe)}finally{let De=S!==null?Me.get(S).__webglFramebuffer:null;pe.bindFramebuffer(D.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(L,G,K,ee,X,xe,Ee){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Me.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ee!==void 0&&(Le=Le[Ee]),Le){let De=L.texture,ze=De.format,Oe=De.type;if(!de.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!de.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=L.width-ee&&K>=0&&K<=L.height-X){pe.bindFramebuffer(D.FRAMEBUFFER,Le);let Ue=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ue),D.bufferData(D.PIXEL_PACK_BUFFER,xe.byteLength,D.STREAM_READ),D.readPixels(G,K,ee,X,Ge.convert(ze),Ge.convert(Oe),0);let at=S!==null?Me.get(S).__webglFramebuffer:null;pe.bindFramebuffer(D.FRAMEBUFFER,at);let dt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await im(D,dt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ue),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,xe),D.deleteBuffer(Ue),D.deleteSync(dt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,G=null,K=0){L.isTexture!==!0&&(qa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,L=arguments[1]);let ee=Math.pow(2,-K),X=Math.floor(L.image.width*ee),xe=Math.floor(L.image.height*ee),Ee=G!==null?G.x:0,Le=G!==null?G.y:0;F.setTexture2D(L,0),D.copyTexSubImage2D(D.TEXTURE_2D,K,0,0,Ee,Le,X,xe),pe.unbindTexture()},this.copyTextureToTexture=function(L,G,K=null,ee=null,X=0){L.isTexture!==!0&&(qa("WebGLRenderer: copyTextureToTexture function signature has changed."),ee=arguments[0]||null,L=arguments[1],G=arguments[2],X=arguments[3]||0,K=null);let xe,Ee,Le,De,ze,Oe;K!==null?(xe=K.max.x-K.min.x,Ee=K.max.y-K.min.y,Le=K.min.x,De=K.min.y):(xe=L.image.width,Ee=L.image.height,Le=0,De=0),ee!==null?(ze=ee.x,Oe=ee.y):(ze=0,Oe=0);let Ue=Ge.convert(G.format),at=Ge.convert(G.type);F.setTexture2D(G,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);let dt=D.getParameter(D.UNPACK_ROW_LENGTH),mt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),sn=D.getParameter(D.UNPACK_SKIP_PIXELS),tt=D.getParameter(D.UNPACK_SKIP_ROWS),Ne=D.getParameter(D.UNPACK_SKIP_IMAGES),Pt=L.isCompressedTexture?L.mipmaps[X]:L.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,Pt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Pt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Le),D.pixelStorei(D.UNPACK_SKIP_ROWS,De),L.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,X,ze,Oe,xe,Ee,Ue,at,Pt.data):L.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,X,ze,Oe,Pt.width,Pt.height,Ue,Pt.data):D.texSubImage2D(D.TEXTURE_2D,X,ze,Oe,xe,Ee,Ue,at,Pt),D.pixelStorei(D.UNPACK_ROW_LENGTH,dt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,mt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,sn),D.pixelStorei(D.UNPACK_SKIP_ROWS,tt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ne),X===0&&G.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),pe.unbindTexture()},this.copyTextureToTexture3D=function(L,G,K=null,ee=null,X=0){L.isTexture!==!0&&(qa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,ee=arguments[1]||null,L=arguments[2],G=arguments[3],X=arguments[4]||0);let xe,Ee,Le,De,ze,Oe,Ue,at,dt,mt=L.isCompressedTexture?L.mipmaps[X]:L.image;K!==null?(xe=K.max.x-K.min.x,Ee=K.max.y-K.min.y,Le=K.max.z-K.min.z,De=K.min.x,ze=K.min.y,Oe=K.min.z):(xe=mt.width,Ee=mt.height,Le=mt.depth,De=0,ze=0,Oe=0),ee!==null?(Ue=ee.x,at=ee.y,dt=ee.z):(Ue=0,at=0,dt=0);let sn=Ge.convert(G.format),tt=Ge.convert(G.type),Ne;if(G.isData3DTexture)F.setTexture3D(G,0),Ne=D.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)F.setTexture2DArray(G,0),Ne=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,G.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,G.unpackAlignment);let Pt=D.getParameter(D.UNPACK_ROW_LENGTH),nt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Tn=D.getParameter(D.UNPACK_SKIP_PIXELS),pr=D.getParameter(D.UNPACK_SKIP_ROWS),an=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,mt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,mt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,De),D.pixelStorei(D.UNPACK_SKIP_ROWS,ze),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Oe),L.isDataTexture||L.isData3DTexture?D.texSubImage3D(Ne,X,Ue,at,dt,xe,Ee,Le,sn,tt,mt.data):G.isCompressedArrayTexture?D.compressedTexSubImage3D(Ne,X,Ue,at,dt,xe,Ee,Le,sn,mt.data):D.texSubImage3D(Ne,X,Ue,at,dt,xe,Ee,Le,sn,tt,mt),D.pixelStorei(D.UNPACK_ROW_LENGTH,Pt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,nt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Tn),D.pixelStorei(D.UNPACK_SKIP_ROWS,pr),D.pixelStorei(D.UNPACK_SKIP_IMAGES,an),X===0&&G.generateMipmaps&&D.generateMipmap(Ne),pe.unbindTexture()},this.initRenderTarget=function(L){Me.get(L).__webglFramebuffer===void 0&&F.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?F.setTextureCube(L,0):L.isData3DTexture?F.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?F.setTexture2DArray(L,0):F.setTexture2D(L,0),pe.unbindTexture()},this.resetState=function(){E=0,M=0,S=null,pe.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===_u?"display-p3":"srgb",t.unpackColorSpace=it.workingColorSpace===yo?"display-p3":"srgb"}};var Wr=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var tr=class extends cn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,s=i.length,a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let u=i[r],h=i[r+1]-u,f=(a-u)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new ge:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new B,r=[],s=[],a=[],o=new B,l=new Ve;for(let f=0;f<=e;f++){let g=f/e;r[f]=this.getTangentAt(g,new B)}s[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Lt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Lt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ns=class extends bn{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ge){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Xc=class extends Ns{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Mu(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,d){let h=(a-s)/c-(o-s)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,r(a,o,h,f)},calc:function(s){let a=s*s,o=a*s;return n+e*s+t*a+i*o}}}var Fa=new B,zl=new Mu,Ol=new Mu,Bl=new Mu,nr=class extends bn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new B){let i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(Fa.subVectors(r[0],r[1]).add(r[0]),c=Fa);let d=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Fa.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Fa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),zl.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,y,m),Ol.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,y,m),Bl.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(zl.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Ol.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Bl.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return i.set(zl.calc(l),Ol.calc(l),Bl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new B().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vh(n,e,t,i,r){let s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function ev(n,e){let t=1-n;return t*t*e}function tv(n,e){return 2*(1-n)*n*e}function nv(n,e){return n*n*e}function Ps(n,e,t,i){return ev(n,e)+tv(n,t)+nv(n,i)}function iv(n,e){let t=1-n;return t*t*t*e}function rv(n,e){let t=1-n;return 3*t*t*n*e}function sv(n,e){return 3*(1-n)*n*n*e}function av(n,e){return n*n*n*e}function Is(n,e,t,i,r){return iv(n,e)+rv(n,t)+sv(n,i)+av(n,r)}var oo=class extends bn{constructor(e=new ge,t=new ge,i=new ge,r=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ge){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Is(e,r.x,s.x,a.x,o.x),Is(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jc=class extends bn{constructor(e=new B,t=new B,i=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new B){let i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Is(e,r.x,s.x,a.x,o.x),Is(e,r.y,s.y,a.y,o.y),Is(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lo=class extends bn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yc=class extends bn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},co=class extends bn{constructor(e=new ge,t=new ge,i=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ge){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Ps(e,r.x,s.x,a.x),Ps(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zc=class extends bn{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){let i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Ps(e,r.x,s.x,a.x),Ps(e,r.y,s.y,a.y),Ps(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(vh(o,l.x,c.x,u.x,d.x),vh(o,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ge().fromArray(r))}return this}},Jc=Object.freeze({__proto__:null,ArcCurve:Xc,CatmullRomCurve3:nr,CubicBezierCurve:oo,CubicBezierCurve3:jc,EllipseCurve:Ns,LineCurve:lo,LineCurve3:Yc,QuadraticBezierCurve:co,QuadraticBezierCurve3:Zc,SplineCurve:uo}),$c=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Jc[r.type]().fromJSON(r))}return this}},qr=class extends $c{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new lo(this.currentPoint.clone(),new ge(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new co(this.currentPoint.clone(),new ge(e,t),new ge(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){let o=new oo(this.currentPoint.clone(),new ge(e,t),new ge(i,r),new ge(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new uo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){let c=new Ns(e,t,i,r,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xr=class n extends Et{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Lt(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],u=1/t,d=new B,h=new ge,f=new B,g=new B,y=new B,m=0,p=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:m=e[w+1].x-e[w].x,p=e[w+1].y-e[w].y,f.x=p*1,f.y=-m,f.z=p*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[w+1].x-e[w].x,p=e[w+1].y-e[w].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(g)}for(let w=0;w<=t;w++){let _=i+w*u*r,b=Math.sin(_),E=Math.cos(_);for(let M=0;M<=e.length-1;M++){d.x=e[M].x*b,d.y=e[M].y,d.z=e[M].x*E,a.push(d.x,d.y,d.z),h.x=w/t,h.y=M/(e.length-1),o.push(h.x,h.y);let S=l[3*M+0]*b,C=l[3*M+1],A=l[3*M+0]*E;c.push(S,C,A)}}for(let w=0;w<t;w++)for(let _=0;_<e.length-1;_++){let b=_+w*e.length,E=b,M=b+e.length,S=b+e.length+1,C=b+1;s.push(E,M,C),s.push(S,C,M)}this.setIndex(s),this.setAttribute("position",new rt(a,3)),this.setAttribute("uv",new rt(o,2)),this.setAttribute("normal",new rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var jr=class n extends Et{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],h=[],f=[],g=0,y=[],m=i/2,p=0;w(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new rt(d,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(f,2));function w(){let b=new B,E=new B,M=0,S=(t-e)/i;for(let C=0;C<=s;C++){let A=[],x=C/s,v=x*(t-e)+e;for(let R=0;R<=r;R++){let N=R/r,U=N*l+o,I=Math.sin(U),P=Math.cos(U);E.x=v*I,E.y=-x*i+m,E.z=v*P,d.push(E.x,E.y,E.z),b.set(I,S,P).normalize(),h.push(b.x,b.y,b.z),f.push(N,1-x),A.push(g++)}y.push(A)}for(let C=0;C<r;C++)for(let A=0;A<s;A++){let x=y[A][C],v=y[A+1][C],R=y[A+1][C+1],N=y[A][C+1];e>0&&(u.push(x,v,N),M+=3),t>0&&(u.push(v,R,N),M+=3)}c.addGroup(p,M,0),p+=M}function _(b){let E=g,M=new ge,S=new B,C=0,A=b===!0?e:t,x=b===!0?1:-1;for(let R=1;R<=r;R++)d.push(0,m*x,0),h.push(0,x,0),f.push(.5,.5),g++;let v=g;for(let R=0;R<=r;R++){let U=R/r*l+o,I=Math.cos(U),P=Math.sin(U);S.x=A*P,S.y=m*x,S.z=A*I,d.push(S.x,S.y,S.z),h.push(0,x,0),M.x=I*.5+.5,M.y=P*.5*x+.5,f.push(M.x,M.y),g++}for(let R=0;R<r;R++){let N=E+R,U=v+R;b===!0?u.push(U,U+1,N):u.push(U+1,U,N),C+=3}c.addGroup(p,C,b===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fs=class extends qr{constructor(e){super(e),this.uuid=$r(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new qr().fromJSON(r))}return this}},ov={triangulate:function(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Zh(n,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,u,d,h,f;if(i&&(s=hv(n,e,s,t)),n.length>80*t){o=c=n[0],l=u=n[1];for(let g=t;g<r;g+=t)d=n[g],h=n[g+1],d<o&&(o=d),h<l&&(l=h),d>c&&(c=d),h>u&&(u=h);f=Math.max(c-o,u-l),f=f!==0?32767/f:0}return zs(s,a,t,o,l,f,0),a}};function Zh(n,e,t,i,r){let s,a;if(r===Sv(n,e,t,i)>0)for(s=e;s<t;s+=i)a=_h(s,n[s],n[s+1],a);else for(s=t-i;s>=e;s-=i)a=_h(s,n[s],n[s+1],a);return a&&_o(a,a.next)&&(Bs(a),a=a.next),a}function ir(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(_o(t,t.next)||pt(t.prev,t,t.next)===0)){if(Bs(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function zs(n,e,t,i,r,s,a){if(!n)return;!a&&s&&xv(n,i,r,s);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,s?cv(n,i,r,s):lv(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Bs(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=uv(ir(n),e,t),zs(n,e,t,i,r,s,2)):a===2&&dv(n,e,t,i,r,s):zs(ir(n),e,t,i,r,s,1);break}}}function lv(n){let e=n.prev,t=n,i=n.next;if(pt(e,t,i)>=0)return!1;let r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=r<s?r<a?r:a:s<a?s:a,d=o<l?o<c?o:c:l<c?l:c,h=r>s?r>a?r:a:s>a?s:a,f=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&Ir(r,o,s,l,a,c,g.x,g.y)&&pt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function cv(n,e,t,i){let r=n.prev,s=n,a=n.next;if(pt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,u=r.y,d=s.y,h=a.y,f=o<l?o<c?o:c:l<c?l:c,g=u<d?u<h?u:h:d<h?d:h,y=o>l?o>c?o:c:l>c?l:c,m=u>d?u>h?u:h:d>h?d:h,p=Kc(f,g,e,t,i),w=Kc(y,m,e,t,i),_=n.prevZ,b=n.nextZ;for(;_&&_.z>=p&&b&&b.z<=w;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==r&&_!==a&&Ir(o,u,l,d,c,h,_.x,_.y)&&pt(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=f&&b.x<=y&&b.y>=g&&b.y<=m&&b!==r&&b!==a&&Ir(o,u,l,d,c,h,b.x,b.y)&&pt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=y&&_.y>=g&&_.y<=m&&_!==r&&_!==a&&Ir(o,u,l,d,c,h,_.x,_.y)&&pt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=w;){if(b.x>=f&&b.x<=y&&b.y>=g&&b.y<=m&&b!==r&&b!==a&&Ir(o,u,l,d,c,h,b.x,b.y)&&pt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function uv(n,e,t){let i=n;do{let r=i.prev,s=i.next.next;!_o(r,s)&&Jh(r,i,i.next,s)&&Os(r,s)&&Os(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),Bs(i),Bs(i.next),i=n=s),i=i.next}while(i!==n);return ir(i)}function dv(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&_v(a,o)){let l=$h(a,o);a=ir(a,a.next),l=ir(l,l.next),zs(a,e,t,i,r,s,0),zs(l,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function hv(n,e,t,i){let r=[],s,a,o,l,c;for(s=0,a=e.length;s<a;s++)o=e[s]*i,l=s<a-1?e[s+1]*i:n.length,c=Zh(n,o,l,i,!1),c===c.next&&(c.steiner=!0),r.push(vv(c));for(r.sort(fv),s=0;s<r.length;s++)t=pv(r[s],t);return t}function fv(n,e){return n.x-e.x}function pv(n,e){let t=mv(n,e);if(!t)return e;let i=$h(t,n);return ir(i,i.next),ir(t,t.next)}function mv(n,e){let t=e,i=-1/0,r,s=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let h=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=s&&h>i&&(i=h,r=t.x<t.next.x?t:t.next,h===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,c=r.y,u=1/0,d;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&Ir(a<c?s:i,a,l,c,a<c?i:s,a,t.x,t.y)&&(d=Math.abs(a-t.y)/(s-t.x),Os(t,n)&&(d<u||d===u&&(t.x>r.x||t.x===r.x&&gv(r,t)))&&(r=t,u=d)),t=t.next;while(t!==o);return r}function gv(n,e){return pt(n.prev,n,e.prev)<0&&pt(e.next,n,n.next)<0}function xv(n,e,t,i){let r=n;do r.z===0&&(r.z=Kc(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,yv(r)}function yv(n){let e,t,i,r,s,a,o,l,c=1;do{for(t=n,n=null,s=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(r=t,t=t.nextZ,o--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;t=i}s.nextZ=null,c*=2}while(a>1);return n}function Kc(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function vv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ir(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function _v(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!bv(n,e)&&(Os(n,e)&&Os(e,n)&&Mv(n,e)&&(pt(n.prev,n,e.prev)||pt(n,e.prev,e))||_o(n,e)&&pt(n.prev,n,n.next)>0&&pt(e.prev,e,e.next)>0)}function pt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function _o(n,e){return n.x===e.x&&n.y===e.y}function Jh(n,e,t,i){let r=Oa(pt(n,e,t)),s=Oa(pt(n,e,i)),a=Oa(pt(t,i,n)),o=Oa(pt(t,i,e));return!!(r!==s&&a!==o||r===0&&za(n,t,e)||s===0&&za(n,i,e)||a===0&&za(t,n,i)||o===0&&za(t,e,i))}function za(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Oa(n){return n>0?1:n<0?-1:0}function bv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Jh(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Os(n,e){return pt(n.prev,n,n.next)<0?pt(n,e,n.next)>=0&&pt(n,n.prev,e)>=0:pt(n,e,n.prev)<0||pt(n,n.next,e)<0}function Mv(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function $h(n,e){let t=new Qc(n.i,n.x,n.y),i=new Qc(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function _h(n,e,t,i){let r=new Qc(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Bs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Qc(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Sv(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}var Ki=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];bh(e),Mh(i,e);let a=e.length;t.forEach(bh);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Mh(i,t[l]);let o=ov.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function bh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Mh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ho=class n extends Et{constructor(e=new Fs([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new rt(r,3)),this.setAttribute("uv",new rt(s,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:wv,_,b=!1,E,M,S,C;p&&(_=p.getSpacedPoints(u),b=!0,h=!1,E=p.computeFrenetFrames(u,!1),M=new B,S=new B,C=new B),h||(m=0,f=0,g=0,y=0);let A=o.extractPoints(c),x=A.shape,v=A.holes;if(!Ki.isClockWise(x)){x=x.reverse();for(let J=0,D=v.length;J<D;J++){let ce=v[J];Ki.isClockWise(ce)&&(v[J]=ce.reverse())}}let N=Ki.triangulateShape(x,v),U=x;for(let J=0,D=v.length;J<D;J++){let ce=v[J];x=x.concat(ce)}function I(J,D,ce){return D||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(D,ce)}let P=x.length,O=N.length;function z(J,D,ce){let fe,de,pe,Se=J.x-D.x,Me=J.y-D.y,F=ce.x-J.x,T=ce.y-J.y,Y=Se*Se+Me*Me,re=Se*T-Me*F;if(Math.abs(re)>Number.EPSILON){let le=Math.sqrt(Y),ae=Math.sqrt(F*F+T*T),Pe=D.x-Me/le,ve=D.y+Se/le,Ce=ce.x-T/ae,Ze=ce.y+F/ae,me=((Ce-Pe)*T-(Ze-ve)*F)/(Se*T-Me*F);fe=Pe+Se*me-J.x,de=ve+Me*me-J.y;let Re=fe*fe+de*de;if(Re<=2)return new ge(fe,de);pe=Math.sqrt(Re/2)}else{let le=!1;Se>Number.EPSILON?F>Number.EPSILON&&(le=!0):Se<-Number.EPSILON?F<-Number.EPSILON&&(le=!0):Math.sign(Me)===Math.sign(T)&&(le=!0),le?(fe=-Me,de=Se,pe=Math.sqrt(Y)):(fe=Se,de=Me,pe=Math.sqrt(Y/2))}return new ge(fe/pe,de/pe)}let W=[];for(let J=0,D=U.length,ce=D-1,fe=J+1;J<D;J++,ce++,fe++)ce===D&&(ce=0),fe===D&&(fe=0),W[J]=z(U[J],U[ce],U[fe]);let Z=[],q,he=W.concat();for(let J=0,D=v.length;J<D;J++){let ce=v[J];q=[];for(let fe=0,de=ce.length,pe=de-1,Se=fe+1;fe<de;fe++,pe++,Se++)pe===de&&(pe=0),Se===de&&(Se=0),q[fe]=z(ce[fe],ce[pe],ce[Se]);Z.push(q),he=he.concat(q)}for(let J=0;J<m;J++){let D=J/m,ce=f*Math.cos(D*Math.PI/2),fe=g*Math.sin(D*Math.PI/2)+y;for(let de=0,pe=U.length;de<pe;de++){let Se=I(U[de],W[de],fe);j(Se.x,Se.y,-ce)}for(let de=0,pe=v.length;de<pe;de++){let Se=v[de];q=Z[de];for(let Me=0,F=Se.length;Me<F;Me++){let T=I(Se[Me],q[Me],fe);j(T.x,T.y,-ce)}}}let se=g+y;for(let J=0;J<P;J++){let D=h?I(x[J],he[J],se):x[J];b?(S.copy(E.normals[0]).multiplyScalar(D.x),M.copy(E.binormals[0]).multiplyScalar(D.y),C.copy(_[0]).add(S).add(M),j(C.x,C.y,C.z)):j(D.x,D.y,0)}for(let J=1;J<=u;J++)for(let D=0;D<P;D++){let ce=h?I(x[D],he[D],se):x[D];b?(S.copy(E.normals[J]).multiplyScalar(ce.x),M.copy(E.binormals[J]).multiplyScalar(ce.y),C.copy(_[J]).add(S).add(M),j(C.x,C.y,C.z)):j(ce.x,ce.y,d/u*J)}for(let J=m-1;J>=0;J--){let D=J/m,ce=f*Math.cos(D*Math.PI/2),fe=g*Math.sin(D*Math.PI/2)+y;for(let de=0,pe=U.length;de<pe;de++){let Se=I(U[de],W[de],fe);j(Se.x,Se.y,d+ce)}for(let de=0,pe=v.length;de<pe;de++){let Se=v[de];q=Z[de];for(let Me=0,F=Se.length;Me<F;Me++){let T=I(Se[Me],q[Me],fe);b?j(T.x,T.y+_[u-1].y,_[u-1].x+ce):j(T.x,T.y,d+ce)}}}V(),$();function V(){let J=r.length/3;if(h){let D=0,ce=P*D;for(let fe=0;fe<O;fe++){let de=N[fe];te(de[2]+ce,de[1]+ce,de[0]+ce)}D=u+m*2,ce=P*D;for(let fe=0;fe<O;fe++){let de=N[fe];te(de[0]+ce,de[1]+ce,de[2]+ce)}}else{for(let D=0;D<O;D++){let ce=N[D];te(ce[2],ce[1],ce[0])}for(let D=0;D<O;D++){let ce=N[D];te(ce[0]+P*u,ce[1]+P*u,ce[2]+P*u)}}i.addGroup(J,r.length/3-J,0)}function $(){let J=r.length/3,D=0;k(U,D),D+=U.length;for(let ce=0,fe=v.length;ce<fe;ce++){let de=v[ce];k(de,D),D+=de.length}i.addGroup(J,r.length/3-J,1)}function k(J,D){let ce=J.length;for(;--ce>=0;){let fe=ce,de=ce-1;de<0&&(de=J.length-1);for(let pe=0,Se=u+m*2;pe<Se;pe++){let Me=P*pe,F=P*(pe+1),T=D+fe+Me,Y=D+de+Me,re=D+de+F,le=D+fe+F;ne(T,Y,re,le)}}}function j(J,D,ce){l.push(J),l.push(D),l.push(ce)}function te(J,D,ce){Q(J),Q(D),Q(ce);let fe=r.length/3,de=w.generateTopUV(i,r,fe-3,fe-2,fe-1);oe(de[0]),oe(de[1]),oe(de[2])}function ne(J,D,ce,fe){Q(J),Q(D),Q(fe),Q(D),Q(ce),Q(fe);let de=r.length/3,pe=w.generateSideWallUV(i,r,de-6,de-3,de-2,de-1);oe(pe[0]),oe(pe[1]),oe(pe[3]),oe(pe[1]),oe(pe[2]),oe(pe[3])}function Q(J){r.push(l[J*3+0]),r.push(l[J*3+1]),r.push(l[J*3+2])}function oe(J){s.push(J.x),s.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Ev(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Jc[r.type]().fromJSON(r)),new n(i,e.options)}},wv={generateTopUV:function(n,e,t,i,r){let s=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new ge(s,a),new ge(o,l),new ge(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],d=e[i*3+2],h=e[r*3],f=e[r*3+1],g=e[r*3+2],y=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new ge(a,1-l),new ge(c,1-d),new ge(h,1-g),new ge(y,1-p)]:[new ge(o,1-l),new ge(u,1-d),new ge(f,1-g),new ge(m,1-p)]}};function Ev(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Yr=class n extends Et{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new B,h=new B,f=[],g=[],y=[],m=[];for(let p=0;p<=i;p++){let w=[],_=p/i,b=0;p===0&&a===0?b=.5/t:p===i&&l===Math.PI&&(b=-.5/t);for(let E=0;E<=t;E++){let M=E/t;d.x=-e*Math.cos(r+M*s)*Math.sin(a+_*o),d.y=e*Math.cos(a+_*o),d.z=e*Math.sin(r+M*s)*Math.sin(a+_*o),g.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),m.push(M+b,1-_),w.push(c++)}u.push(w)}for(let p=0;p<i;p++)for(let w=0;w<t;w++){let _=u[p][w+1],b=u[p][w],E=u[p+1][w],M=u[p+1][w+1];(p!==0||a>0)&&f.push(_,b,M),(p!==i-1||l<Math.PI)&&f.push(b,E,M)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(y,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var rr=class extends er{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bh,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ba(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Av(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Zr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},eu=class extends Zr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Td,endingEnd:Td}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cd:s=e,o=2*t-i;break;case Rd:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Cd:a=e,l=2*i-t;break;case Rd:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(r-t),y=g*g,m=y*g,p=-h*m+2*h*y-h*g,w=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*g+1,_=(-1-f)*m+(1.5+f)*y+.5*g,b=f*m-f*y;for(let E=0;E!==o;++E)s[E]=p*a[u+E]+w*a[c+E]+_*a[l+E]+b*a[d+E];return s}},tu=class extends Zr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(r-t),d=1-u;for(let h=0;h!==o;++h)s[h]=a[c+h]*d+a[l+h]*u;return s}},nu=class extends Zr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},zn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ba(t,this.TimeBufferType),this.values=Ba(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ba(e.times,Array),values:Ba(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new nu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new eu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xa:t=this.InterpolantFactoryMethodDiscrete;break;case Tc:t=this.InterpolantFactoryMethodLinear;break;case ol:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xa;case this.InterpolantFactoryMethodLinear:return Tc;case this.InterpolantFactoryMethodSmooth:return ol}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Av(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ol,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(r)l=!0;else{let d=o*i,h=d-i,f=d+i;for(let g=0;g!==i;++g){let y=t[d+g];if(y!==t[h+g]||y!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,h=a*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Tc;var sr=class extends zn{constructor(e,t,i){super(e,t,i)}};sr.prototype.ValueTypeName="bool";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=Xa;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var iu=class extends zn{};iu.prototype.ValueTypeName="color";var ru=class extends zn{};ru.prototype.ValueTypeName="number";var su=class extends Zr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let u=c+o;c!==u;c+=4)vn.slerpFlat(s,0,a,c-o,a,c,l);return s}},fo=class extends zn{InterpolantFactoryMethodLinear(e){return new su(this.times,this.values,this.getValueSize(),e)}};fo.prototype.ValueTypeName="quaternion";fo.prototype.InterpolantFactoryMethodSmooth=void 0;var ar=class extends zn{constructor(e,t,i){super(e,t,i)}};ar.prototype.ValueTypeName="string";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=Xa;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var au=class extends zn{};au.prototype.ValueTypeName="vector";var ou=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},Tv=new ou,lu=class{constructor(e){this.manager=e!==void 0?e:Tv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};lu.DEFAULT_MATERIAL_NAME="__DEFAULT";var ks=class extends Wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},po=class extends ks{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},kl=new Ve,Sh=new B,wh=new B,mo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Us,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Sh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sh),wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wh),t.updateMatrixWorld(),kl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(kl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Eh=new Ve,Ts=new B,Vl=new B,cu=class extends mo{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ts.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ts),Vl.copy(i.position),Vl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Vl),i.updateMatrixWorld(),r.makeTranslation(-Ts.x,-Ts.y,-Ts.z),Eh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eh)}},go=class extends ks{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new cu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},uu=class extends mo{constructor(){super(new Hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.shadow=new uu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Su="\\[\\]\\.:\\/",Cv=new RegExp("["+Su+"]","g"),wu="[^"+Su+"]",Rv="[^"+Su.replace("\\.","")+"]",Pv=/((?:WC+[\/:])*)/.source.replace("WC",wu),Iv=/(WCOD+)?/.source.replace("WCOD",Rv),Lv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wu),Dv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wu),Uv=new RegExp("^"+Pv+Iv+Lv+Dv+"$"),Nv=["material","materials","bones","map"],du=class{constructor(e,t,i){let r=i||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ft=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cv,"")}static parseTrackName(e){let t=Uv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Nv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=du;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var U_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var{sin:un,cos:On,PI:lr,hypot:nf,max:Kh,min:Qh}=Math,hi=lr/180,Qr=31,ef=.045,Eu=4,tf=.075,Jn=(n,e)=>n-e>=0?1:-1;function fi(n,e=Jn(n,0)){let t=n*hi,i=[0,-On(t),un(t)],r=[0,un(t)*e,On(t)*e],s=([g,y,m])=>[e*y-ef,e*(i[1]*y+i[2]*m)+un(Qr*hi),m-un(Eu*hi)],a=g=>{let[y,m,p]=s(g),w=[y,m,p].map(_=>Kh(0,tf-_));return Qh(y,m,p)<0?Qh(y,m,p):tf-nf(...w)},o=Kh(Eu,90-Qr-e*n),l=(o+89)/2*hi,c=[0,e*On(l),un(l)],u=[1,0,0],d=[0,-e*un(l),On(l)],h=(g,y)=>c.map((m,p)=>m*On(y)+(u[p]*On(g)+d[p]*un(g))*un(y));return{j:e,low:o,inside:a,at:h,reach:g=>{let y=0,m=lr;for(let p=.02;p<lr;p+=.02)if(a(h(g,p))<0){m=p;break}else y=p;for(let p=0;p<24;p++){let w=(y+m)/2;a(h(g,w))<0?m=w:y=w}return y},pole:i,out:r,front:ef}}var Ot=160,bo=26;function rf(n){let e=[n.at(0,0)],t=Array.from({length:Ot},(r,s)=>n.reach(s*2*lr/Ot));for(let r=1;r<=bo;r++)for(let s=0;s<Ot;s++)e.push(n.at(s*2*lr/Ot,t[s]*r/bo));let i=[];for(let r=0;r<Ot;r++)i.push([0,1+r,1+(r+1)%Ot]);for(let r=0;r<bo-1;r++)for(let s=0;s<Ot;s++){let a=1+r*Ot+s,o=1+r*Ot+(s+1)%Ot;i.push([a,a+Ot,o+Ot],[a,o+Ot,o])}return{pts:e,tris:i}}var Fv=n=>n>0;function sf(n,e,t){let{pts:i,tris:r}=rf(n),s=i.length,a=[],o=[],l=Fv(n.j);for(let d of[t,e])for(let h of i)a.push(...h.map(f=>f*d));let c=(d,h,f)=>o.push(...l?[d,f,h]:[d,h,f]);for(let[d,h,f]of r)c(d,h,f),c(d+s,f+s,h+s);let u=1+(bo-1)*Ot;for(let d=0;d<Ot;d++){let h=u+d,f=u+(d+1)%Ot;c(h,h+s,f+s),c(h,f+s,f)}return of(a,o)}function af(n,e){let{pts:t,tris:i}=rf(n),r=[];for(let[a,o,l]of t){let c=Math.atan2(nf(a,o),l)/(lr/2)/2,u=Math.atan2(a,o);r.push(.5+c*un(u),.5+c*On(u))}let s=of(t.flatMap(a=>a.map(o=>o*e)),i.flat());return s.setAttribute("uv",new rt(r,2)),s}function of(n,e){let t=new Et;return t.setAttribute("position",new rt(n,3)),t.setIndex(e),t.computeVertexNormals(),t}function lf(n){let e=i=>{let r=n.j*-un(Qr*hi),s=On(Qr*hi),a=n.out;return[s*un(i),r*n.pole[1]+s*On(i)*a[1],r*n.pole[2]+s*On(i)*a[2]]},t=.05;for(;t<lr*.62&&n.j*e(t)[1]>n.front&&e(t)[2]>un(Eu*hi);)t+=.01;return{half:t,point:e,height:-n.j*un(Qr*hi),radius:On(Qr*hi)}}var en={...gt,cielo:{name:"Pendulum",label:"Esfera armilar de bolsillo",diameter:80,accent:"Una esfera m\xF3vil marca la fecha y la hora sobre el aro ecuatorial.",adjust:"Declinaci\xF3n de la esfera \xB7 \xB0",range:[-23.5,23.5,.1,0],why:"El aro meridiano sostiene un eje paralelo al de la Tierra. Sobre \xE9l se desliza una peque\xF1a esfera. Cuando est\xE1 a la altura de la fecha, su sombra cae justo en el centro del aro ecuatorial y se\xF1ala la hora solar.",set:"Desliza el aro meridiano en la cuna hasta que tu latitud coincida con el centro del separador. Aprieta los pomos. Coloca la base nivelada y gira el conjunto hasta que el eje apunte al polo celeste.",use:"Lleva la esfera a la declinaci\xF3n del d\xEDa. Busca su sombra en el interior del aro ecuatorial y lee la hora en la escala. Si no conoces el norte, gira la base hasta centrar la sombra en la banda.",steps:["Lija los cantos de las muescas y presenta el aro ecuatorial en las dos horquillas del meridiano. Debe entrar sin forzar.","Pasa la varilla por la esfera. Encaja los extremos del eje en las ranuras de los polos y f\xEDjalos con una gota de adhesivo.","Pega la banda graduada en el interior del aro ecuatorial con las 12 en una horquilla y las 0 en la opuesta.","Pega la escala de latitud en el canto exterior del meridiano. El cero coincide con el aro ecuatorial.","Une las mejillas y el separador con el pasador M3. Encaja la cuna en la base y el z\xF3calo. Introduce el meridiano y aprieta."],check:"En los equinoccios el aro ecuatorial se tapa a s\xED mismo. Alrededor del mediod\xEDa el meridiano puede ocultar la esfera. Ensaya a media ma\xF1ana en junio o en diciembre.",math:"La esfera se sit\xFAa a una altura igual al radio interior por la tangente de la declinaci\xF3n.",ref:"cielo-ring-sundial"},chronos:{name:"Fusus",label:"Cilindro ecuatorial",diameter:120,accent:"La sombra de un eje polar recorre una escala uniforme.",adjust:"Correcci\xF3n del limbo \xB7 min",range:[-720,720,1,0],why:"Una varilla paralela al eje de la Tierra proyecta su sombra sobre una banda semicil\xEDndrica. La sombra avanza 15\xB0 por hora, siempre al mismo ritmo, y por eso las divisiones son iguales durante todo el a\xF1o.",set:"Desliza el arco en la cuna hasta que tu latitud coincida con el centro del separador. Nivela la base. Orienta el eje al norte verdadero, con el extremo del polo visible hacia arriba.",use:"Con la correcci\xF3n a cero, el centro de la sombra se\xF1ala la hora solar. Pulsa Ajustar para la fecha y sustituye la banda, o suma el desfase indicado, para leer la hora civil de ese d\xEDa.",steps:["Presenta el limbo en la horquilla central del arco. El centro de la banda queda en el plano del meridiano.","Comprueba con una escuadra que el limbo y el arco son perpendiculares. Fija la uni\xF3n con adhesivo.","Encaja el eje en las ranuras de los polos. Debe quedar recto y a la misma distancia de toda la banda.","Pega la banda graduada en el interior, con las 12 solares en el arco meridiano. No la estires.","Monta la cuna con el pasador M3. Enc\xE1jala en la base y el z\xF3calo, introduce el arco y aprieta los pomos."],check:"La sombra debe caer sobre las 12 en el mediod\xEDa solar. Repite dos horas antes y dos despu\xE9s. Dos errores iguales y opuestos indican que el eje no est\xE1 centrado.",math:"Un minuto ocupa la longitud de la semicircunferencia dividida entre 720. La escala abarca seis horas a cada lado del mediod\xEDa.",ref:"chronos-precision-sundial"},subsolaris:{name:"Lucida",label:"C\xFApula del mediod\xEDa",diameter:110,accent:"Un espejo dibuja en la c\xFApula el lugar donde el Sol est\xE1 en el cenit.",adjust:"Di\xE1metro del espejo \xB7 mm",range:[2,8,.5,4],why:"Un espejo diminuto en el centro de una c\xFApula refleja el Sol hacia el lado opuesto. El punto de luz recorre un mapa invertido y se posa en el lugar de la Tierra que en ese instante tiene el Sol en la vertical.",set:"Nivela la base. Coloca la m\xE9nsula de la pantalla en el lado opuesto al Sol del mediod\xEDa y gira el conjunto hasta el norte verdadero. La cara del espejo queda a la altura del centro de la c\xFApula.",use:"Busca el punto de luz en el lado de la c\xFApula opuesto al Sol. Lee el meridiano para la hora y el paralelo para la \xE9poca del a\xF1o. Un papel vegetal sobre la c\xFApula facilita la lectura.",steps:["Asienta el espejo en el rebaje de la columna, con la cara reflectante hacia arriba. Encaja la columna en el centro de la base.","Transfiere los gajos numerados al interior de la pantalla. El gajo 1 empieza en el norte y siguen hacia el este vistos desde arriba.","Pega el aro en el borde de la pantalla que sigue el paralelo de invierno. Une el aro a la m\xE9nsula.","Encaja la m\xE9nsula en la ranura de la base. Comprueba con un nivel el espejo en dos direcciones."],check:"A la misma distancia del mediod\xEDa solar, por la ma\xF1ana y por la tarde, los dos puntos deben ser sim\xE9tricos respecto al meridiano. Una mancha doble indica un espejo de segunda superficie.",math:"El rayo reflejado conserva la altura del Sol e invierte su acimut. El recorrido desde el espejo hasta la c\xFApula es siempre el radio.",ref:"helios-subsolaris-sundial"},polaris:{name:"Borealis",label:"Ecuatorial de dos caras",diameter:150,accent:"Verano en la cara norte, invierno en la cara sur.",adjust:"Correcci\xF3n del aro \xB7 min",range:[-720,720,1,0],why:"El disco es paralelo al ecuador y el eje, al de la Tierra. El Sol ilumina la cara norte en primavera y verano, y la cara sur en oto\xF1o e invierno. La sombra del eje se\xF1ala la hora en el aro y, sobre el mapa, el meridiano donde es mediod\xEDa.",set:"Desliza el arco en la cuna hasta tu latitud. Orienta el eje al polo celeste con la cara norte mirando al norte. Nivela la base.",use:"Lee la hora donde la sombra corta el aro. Para la hora civil gira el aro la correcci\xF3n indicada. Sobre el mapa, la sombra recorre el meridiano que est\xE1 en el mediod\xEDa solar.",steps:["Pega cada mapa en su cara. El del sur est\xE1 dibujado para verse desde abajo.","Apoya el disco en el escal\xF3n del aro. El aro debe girar con suavidad para aplicar la correcci\xF3n.","Introduce el borde del aro en la horquilla del arco y pasa el eje por el centro del disco.","Fija el eje en las ranuras de los polos y el disco al eje. Deja libre el aro.","Monta la cuna con el pasador M3 en la base y el z\xF3calo. Introduce el arco y aprieta los pomos."],check:"Cerca de los equinoccios la luz llega de canto y no hay lectura. Comprueba la cara norte en junio y la sur en diciembre.",math:"La longitud del meridiano iluminado es la del lugar menos el \xE1ngulo horario. La latitud se mide desde el centro del mapa.",ref:"polaris-xxl-sundial"},vetro:{name:"Vitrea",label:"Cuadrante de fachada",diameter:120,accent:"Las horas y las estaciones sobre una pared.",adjust:"Desv\xEDo de la pared \xB7 \xB0 hacia el oeste",range:[-65,65,1,0],why:"El estilo es paralelo al eje de la Tierra y proyecta su sombra sobre una placa vertical. Cada hora tiene su recta. El nodo de la punta recorre adem\xE1s las curvas de los solsticios y del equinoccio.",set:"Mide hacia d\xF3nde mira la pared. El desv\xEDo es positivo si gira del sur hacia el oeste. En el hemisferio sur se mide desde el norte. Nivela el borde superior de la placa.",use:"Lee la hora en la direcci\xF3n de la sombra, aunque la punta salga de la placa. La sombra del nodo entre las curvas se\xF1ala la \xE9poca del a\xF1o.",steps:["Imprime la fachada al 100 % y p\xE1sala al dorso o al frente de la placa. Comprueba la cruz de origen.","Fija el estilo en la cruz. La base ya tiene el \xE1ngulo de la pared. Comprueba la punta con las tres cotas.","Marca los cuatro taladros en la pared con la propia placa y un nivel.","Atornilla con los separadores detr\xE1s y los embellecedores delante. No aprietes el metacrilato en exceso."],check:"La recta de las 12 debe ser vertical. Compara una hora de la ma\xF1ana y otra de la tarde. Un error del mismo signo indica un desv\xEDo mal medido.",math:"Todas las rectas horarias nacen en la base del estilo. En el ecuador el estilo queda paralelo a una pared orientada al polo y el cuadrante no sirve.",ref:"vetro-vertical"},orbis:{name:"Prisma",label:"Bloque de refracci\xF3n",diameter:90,accent:"Un rayo cruza el cristal y dibuja la hora en su base.",adjust:"\xCDndice de refracci\xF3n",range:[1.33,1.65,.01,1.49],why:"Un orificio en la cara superior deja pasar un rayo fino. Al entrar en el bloque el rayo se dobla hacia la vertical, de modo que incluso el Sol bajo cae dentro de la base. El punto de luz se\xF1ala la hora y la \xE9poca del a\xF1o sobre un mapa.",set:"Nivela la peana con los tres pies y orienta la N al norte verdadero. Usa el \xEDndice de la ficha del material. Para metacrilato, 1,49.",use:"Mira el punto de luz a trav\xE9s del bloque. La curva horaria da la hora solar y el paralelo, la declinaci\xF3n. Cada paralelo corresponde a dos fechas del a\xF1o.",steps:["Pule las dos caras planas del bloque. Deben ser paralelas y transparentes.","Centra la m\xE1scara en la cara superior y suj\xE9tala con la montura. El orificio queda en el eje.","Apoya el difusor en la peana con la escala hacia arriba y la N alineada.","Coloca el bloque en contacto con el difusor. Suj\xE9talo con el aro de retenci\xF3n, sin adhesivo en la zona de lectura."],check:"En el mediod\xEDa solar el punto debe estar en el meridiano. Si el error crece con la distancia al centro, revisa la altura del bloque y el \xEDndice.",math:"La posici\xF3n del punto sigue la ley de Snell. Con m\xE1s \xEDndice, la trayectoria se acerca al centro.",ref:"orbis-solaris-sonnenuhr"}},es={name:"Libra",label:"Equilibrio de dos ventanas",accent:"Centra la rendija e iguala la luz de las dos ventanas.",why:"Un cabezal gira sobre un eje paralelo al de la Tierra. La luz cruza dos tramas de l\xEDneas y llega a dos ventanas. Cuando el cabezal mira al Sol, las dos brillan por igual. Un giro m\xEDnimo rompe el equilibrio y as\xED se afina la lectura.",set:"Apoya la base nivelada y orienta el eje al polo norte celeste. La cu\xF1a ya tiene el \xE1ngulo de tu latitud. Las 12 quedan en la parte baja de la escala, sobre el meridiano.",use:"Mira el difusor desde atr\xE1s. Gira el cabezal hasta que la l\xEDnea de luz de la rendija quede entre las dos marcas. Despu\xE9s iguala A y B. El \xEDndice se\xF1ala la hora solar en el limbo.",steps:["Imprime las dos m\xE1scaras en pel\xEDcula de alta opacidad, al 100 %. P\xE9galas a sus placas transparentes.","Fija las cuatro gu\xEDas en el rotor. Las placas quedan paralelas, con las tramas hacia dentro y la rendija a tu derecha.","Coloca el difusor mate detr\xE1s del analizador, en contacto con la placa.","Une limbo y rotor con un tornillo M3, una arandela de 0,5 mm y una tuerca de fricci\xF3n. El rotor gira sin holgura.","Encaja los dos costados de la cu\xF1a en la base. Pega el limbo sobre los cantos inclinados, con las 12 abajo."],check:"Con la rendija centrada, avanza y atrasa el cabezal 10 segundos. La ventana m\xE1s brillante debe cambiar. Si las dos se igualan con la rendija fuera de las marcas, es una coincidencia falsa.",math:"El desplazamiento de la imagen es la separaci\xF3n entre placas por la tangente del giro. Con 40 mm, una cent\xE9sima de mil\xEDmetro equivale a unos 3,4 segundos.",extra:[["Por qu\xE9 se repite el equilibrio","La trama proyecta l\xEDneas sobre dos campos desplazados un cuarto de paso en sentidos opuestos. La igualdad vuelve a aparecer cada medio paso. Solo vale la que coincide con la rendija centrada."],["Qu\xE9 calcula el simulador","El porcentaje es la diferencia de brillo entre B y A dividida por su suma. Se tienen en cuenta la difracci\xF3n entre tramas, el tama\xF1o del Sol y la luz visible. No se incluyen la dispersi\xF3n del difusor, los reflejos ni la luz ambiente."]]},So=n=>"https://www.helios-sonnenuhren.de/en/"+en[n].ref;var Ke=Math.PI/180,Bt=(n,e,t=0)=>[n*Math.sin(e),n*Math.cos(e),t];function pi(n,e,t={}){let i=e/2,r=2,s=Math.max(3,.03*e),a=i+(n==="polaris"?0:r)+s,o=a+Math.max(5.5,.055*e);return{R:i,D:e,t:r,b:Math.max(7,e*.09)*(t.band||100)/100,L:(t.styleLength||41)*i/100,H:(t.depth||82)*i/100,top:(t.shape==="ancho arriba"?1.42:.22)*i,mask:(t.shape==="ancho arriba"?.13:.22)*i,w:e,h:e*.8,inner:a,rim:o,inset:Math.max(7,.065*e),aperture:t.aperture||1.2,wall:t.shell||1.5,ball:t.ball||5}}function ts(n,e,t){let{sin:i,cos:r}=Math;return[-r(t)*i(e),r(n)*i(t)-i(n)*r(t)*r(e),i(n)*i(t)+r(n)*r(t)*r(e)]}function cr(n){let e=n.setting*Ke,t=n.latitude*Ke,i=t<0?-1:1,r=([s,a,o])=>[i*s*Math.cos(e)-a*Math.sin(e),o,-s*Math.sin(e)-i*a*Math.cos(e)];return{transform:r,axis:r([0,-i*Math.cos(t),-i*Math.sin(t),0])}}function Hs(n){let e=n.setting*Ke,t=n.latitude<0?-1:1,i=n.latitude*Ke;return n.model==="vetro"?[[t*Math.cos(e),-Math.sin(e),0],[0,0,1],[-Math.sin(e),-t*Math.cos(e),0]]:gt[n.model]||n.model==="subsolaris"||n.model==="orbis"?[[1,0,0],[0,1,0],[0,0,1]]:[[1,0,0],[0,Math.sin(i),-Math.cos(i)],[0,Math.cos(i),Math.sin(i)]]}function ns(n,e,t,[i,r,s]){if(s<=0)return null;if(n==="orbis"){let c=e.H/Math.sqrt(t.setting**2-1+s*s);return[-i*c,-r*c,0]}if(n==="subsolaris")return[-i*e.R,-r*e.R,s*e.R];let{transform:a,axis:o}=cr(t),l=a([i,r,s]);return l[2]<=1e-5?null:o.map((c,u)=>e.L*(c-o[2]*l[u]/l[2]))}var wo=n=>n.model==="chronos"&&bt(n)&&n.gnomon==="usillo"&&pa(n.size/2,Rn(n),ei(n));function Mo(n){if(!["cielo","chronos","polaris"].includes(n.model))return 0;if(!bt(n))return n.model==="cielo"?0:n.setting;let e=wo(n);return e?Gn(n)-e.lead:cd(n)}function Au(n,e){let{sin:t,cos:i,tan:r,abs:s,hypot:a}=Math,o=n.model,l=pi(o,n.size,n),{R:c,L:u,b:d}=l,h=(e.solar-43200)*Math.PI/43200,f=e.dec*Ke,g=ts(n.latitude*Ke,h,f),y=o==="chronos"||o==="polaris",m={m:l,h,d:f,dir:g,solar:e.solar,reading:bt(n)?e.solar-e.correction:e.solar+Mo(n)*60,lat:e.dec,lon:(n.longitude-h/Ke+540)%360-180,face:f>=0?1:-1,goal:y?Math.round(((-e.correction/60+720)%1440+1440)%1440-720):e.dec};if(gt[o])return dd(n,m);let p=[0,0,0],w,_="",b,E=g,M;if(o==="cielo"||o==="chronos"){E=Bt(-i(f),h,t(f)),p=[0,0,c*r(o==="cielo"?n.setting*Ke:f)],w=Bt(c,h,p[2]-c*r(f));let S=wo(n);if(S){let C=Md(S,c,e.dec),A=c*i(C)/i(f);w=Bt(c,h+C),p=w.map((x,v)=>x+A*E[v]),m.reading=((h+C)*720/Math.PI+720+Mo(n))*60,m.edge=C}if(M=o==="cielo"?l.ball:2,o==="cielo"){let C=p[2]+(c+l.t)*r(f);s(C)<=d/2+l.ball/2?_="El aro intercepta el haz":s(t(h))*c<2+l.ball/2?_="Interferencia del meridiano":s(w[2])>d/2&&(_="Sombra fuera del aro")}else s(h+(m.edge||0))>=Math.PI/2&&(_="Fuera del semic\xEDrculo")}else if(o==="polaris")E=Bt(-i(f),h,t(f)),p=[0,0,c*r(f)],w=Bt(c,h),s(e.dec)<1&&(_="Incidencia rasante"),b=[[0,0,0],w],M=2;else if(w=ns(o,l,n,g),o==="vetro"){let S=cr(n);if(p=S.axis.map(C=>C*u),E=S.transform(g),!w)_="Fachada sin luz";else{let C=Math.min(1,c/s(w[0]),(w[1]>0?.22:.58)*n.size/s(w[1]));m.clipped=C<1,C<1&&bt(n)&&(_="La punta sale de la placa"),m.shadowSource=p.map(A=>A*C),w=w.map(A=>A*C),b=[[0,0,0],w]}(p[2]<1.5||Math.abs(n.latitude)<.1)&&(_="Estilo casi paralelo o lectura degenerada"),M=2}else o==="orbis"?(p=[0,0,l.H],M=l.aperture,w&&a(...w)+M/2>c&&(_="Fuera del difusor")):(M=n.setting,m.side=Jn(n.latitude,e.dec),w&&fi(n.latitude,m.side).inside(w.map(S=>S/c))<0&&(_="El reflejo sale por el frente abierto"));return o==="orbis"&&g[2]>0&&Math.hypot(g[0],g[1])*.1>l.aperture*g[2]&&(_="El diafragma bloquea el Sol rasante"),g[2]<=0&&(_="Sol bajo el horizonte"),{...m,origin:p,src:E,hit:w,line:b,footprint:M,reason:_,active:!_&&!!w}}var zv=n=>(n>0?"+":n<0?"\u2212":"")+Math.abs(Math.round(n));function Di(n){let e=n.model||"libra",t={...en[e]||es};t.steps=[...t.steps];let i=bt(n),r=" La escala est\xE1 calculada para UTC "+zv(n.zone)+". Con el otro horario del a\xF1o, cambia la lectura una hora.";return e==="cielo"&&(n.mount==="colgante"&&(t.set="Desliza la argolla por el aro meridiano hasta que su \xEDndice marque tu latitud. Sujeta el cord\xF3n y deja que el reloj cuelgue libre y quieto.",t.steps[4]="Coloca las dos mejillas de la argolla sobre el canto del meridiano, con el separador entre ellas. Pasa el tornillo, el aro y el cord\xF3n. Debe correr con una ligera fricci\xF3n."),t.use="Desliza la esfera hasta la ranura de la fecha. Gira el reloj hasta que su sombra caiga en el centro de la banda y lee la hora."+(i?" La banda gira dentro del aro: ponla antes en la correcci\xF3n del d\xEDa con la tarjeta.":" La escala da la hora solar."),t.steps[1]="Pasa la varilla por la esfera. Las doce ranuras marcan el d\xEDa 1 de cada mes: compru\xE9balas con la regla de fechas. Encaja los extremos en los polos.",i&&(t.steps[2]="Introduce la banda graduada en el aro ecuatorial sin pegarla. Debe girar con el dedo y quedarse quieta.")),e==="chronos"&&(i&&n.gnomon==="usillo"?(t.accent="La silueta del usillo corrige la hora del Sol.",t.why="El Sol adelanta o atrasa hasta un cuarto de hora seg\xFAn la fecha. El usillo es m\xE1s grueso o m\xE1s fino a cada altura, y cada fecha usa una altura distinta. As\xED el borde de su sombra se desplaza justo lo necesario para dar la hora del reloj de pulsera.",t.use="Mira el centro de la banda. Lee la hora en el borde delantero de la sombra, el que avanza hacia las horas siguientes."+r,t.steps[2]="Monta el usillo de la mitad del a\xF1o en curso, con el extremo marcado N hacia el polo norte. Encaja la varilla en las dos ranuras.",t.steps[3]="Pega la banda graduada en el interior, con su centro en el arco meridiano. No la estires.",t.steps.push("Cambia de usillo en los dos solsticios, hacia el 21 de junio y el 21 de diciembre."),t.check="Compara la lectura con un reloj en cuatro fechas separadas. Un usillo montado al rev\xE9s falla sobre todo en noviembre y febrero.",t.math="El cuerpo es la envolvente de los rayos de borde de cada fecha. En el modelo el error no pasa de 1 minuto salvo unos 22 d\xEDas junto a los solsticios, con un m\xE1ximo cercano a 4 minutos."):i?t.use="El centro de la sombra se\xF1ala la hora civil de la fecha elegida. Para otra fecha, gira la banda la diferencia que indica la tabla."+r:t.use="El centro de la sombra se\xF1ala la hora solar. Suma la correcci\xF3n de la tabla para obtener la civil."),e==="polaris"&&i&&(t.use="Gira el aro hasta la correcci\xF3n del d\xEDa con la tarjeta. Despu\xE9s lee la hora civil donde la sombra corta el aro. Sobre el mapa, la sombra recorre el meridiano que est\xE1 en el mediod\xEDa solar."+r),e==="subsolaris"&&(t.use="El frente est\xE1 abierto para que entre el Sol, as\xED que la pantalla da la hora mientras el Sol est\xE9 en la mitad del cielo del mediod\xEDa. Busca el punto de luz. La curva horaria da la hora"+(i?" civil":" solar")+" y el paralelo, la \xE9poca del a\xF1o."+(i?" Hay una pantalla de diciembre a junio y otra de junio a diciembre."+r:""),Math.abs(n.latitude)<23.5&&(t.set+=" Entre los tr\xF3picos, gira la pantalla media vuelta cuando el Sol del mediod\xEDa cambie de lado.")),e==="orbis"&&(t.use="Mira el punto de luz a trav\xE9s del bloque. La curva da la hora"+(i?" civil":" solar")+" y el paralelo, la \xE9poca del a\xF1o."+(i?" Cambia el difusor en los solsticios: hay uno para cada mitad del a\xF1o."+r:""),n.shape==="ancho arriba"&&(t.why="La luz entra por toda la cara superior y se dobla hacia la vertical. Un disco negro da sombra sobre el mapa y su orificio central deja pasar un rayo. El punto brillante se lee dentro de esa sombra.",t.steps[1]="Pega el disco negro en el centro de la cara superior. El orificio queda en el eje del bloque.",t.steps[3]="Asienta el cono en el aro, con la cara ancha hacia arriba. La base apoya en el difusor, sin adhesivo en la zona de lectura.")),e==="vetro"&&i&&(t.why="El estilo es paralelo al eje de la Tierra. La sombra de su punta sube y baja con las estaciones, y la ecuaci\xF3n del tiempo la aparta a los lados. Por eso cada hora civil dibuja un ocho sobre la placa en lugar de una recta.",t.use="Lee con la punta: su sombra debe tocar la curva en ocho de cada hora. La l\xEDnea clara vale de diciembre a junio y la dorada, de junio a diciembre."+r,t.math="Cada ocho re\xFAne los puntos donde cae la sombra de la punta a la misma hora civil durante un a\xF1o. Su altura depende de la declinaci\xF3n y su anchura, de la ecuaci\xF3n del tiempo.",t.check="En el centro de cada ocho las dos ramas casi coinciden, a mediados de abril y a finales de agosto. Son buenas fechas para comprobar la placa."),e==="patio"&&i&&(t.use="Coloca los pies sobre la fecha y junta las manos por encima de la cabeza. Lee la hora hacia la que apunta tu sombra y suma los minutos grabados junto al mes."+r,t.steps[1]="Sit\xFAa las horas con dos cintas m\xE9tricas y el fichero de coordenadas. Las 12 civiles no quedan en la l\xEDnea norte: la separaci\xF3n es de "+Math.abs(Math.round(Gn(n)))+" minutos."),e==="libra"&&i&&(t.use+=" Para leer la hora civil, gira el limbo la correcci\xF3n del d\xEDa antes de fijarlo con la pinza."),t}var Ov={ES:"Europe/Madrid",GB:"Europe/London",DE:"Europe/Berlin",FR:"Europe/Paris",IT:"Europe/Rome",JP:"Asia/Tokyo",CN:"Asia/Shanghai",AR:"America/Argentina/Buenos_Aires",EC:"America/Guayaquil",PT:"Europe/Lisbon",IN:"Asia/Kolkata",NL:"Europe/Amsterdam"};function Bv(n,e,t){return e==="ES"&&t<-13?"Atlantic/Canary":{"New York":"America/New_York",Sydney:"Australia/Sydney",S\u00EDdney:"Australia/Sydney","Ciudad de M\xE9xico":"America/Mexico_City","Los Angeles":"America/Los_Angeles"}[n]||Ov[e]||""}function is(n,e,t){let i=Date.parse(n+"T00:00Z")+e*1e3,r=new Intl.DateTimeFormat("en-GB",{timeZone:t,year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"}),s=i;for(let a=0;a<4;a++){let o=Object.fromEntries(r.formatToParts(s).map(c=>[c.type,+c.value])),l=Date.UTC(o.year,o.month-1,o.day,o.hour%24,o.minute,o.second)-i;if(!l)return(i-s)/36e5;s-=l}throw RangeError("Hora local inexistente")}function Tu(){try{return JSON.parse(localStorage.getItem("solar.place.3"))||{}}catch{return{}}}function df(n){try{localStorage.setItem("solar.place.3",JSON.stringify({...Tu(),...n,city:"Personalizada"}))}catch{}}var cf=[["Zaragoza","ES",41.65,-.89],["Madrid","ES",40.42,-3.7],["Quito","EC",-.18,-78.47],["Buenos Aires","AR",-34.6,-58.38],["S\xEDdney","AU",-33.87,151.21]],uf=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");function hf({root:n,lat:e,lon:t,name:i,elev:r,zone:s,select:a,commit:o}){n.classList.add("sunPlace");let l=n.querySelector("#atlas"),c=n.querySelector("#matches"),u=document.createElement("small");u.setAttribute("role","status"),l.after(u);let d,h=()=>d?.setAttribute("transform","translate("+(180+Number(t.value))+" "+(90-Number(e.value))+")");for(let y of[e,t])y.addEventListener("input",h),y.addEventListener("change",()=>{y.value&&y.checkValidity()&&(i.value="",a.value="Personalizada",u.textContent="Verifica el huso de las coordenadas.")});function f([y,m,p,w]){if(p<Number(e.min)){u.textContent="Libra requiere una latitud del hemisferio norte.",a.value="Personalizada";return}i.value=y,e.value=(+p).toFixed(4),t.value=(+w).toFixed(4),a.value="Personalizada",r.value=0,c.replaceChildren();let _=Bv(y,m,+w);_&&(s.value=_),u.textContent=_?"Comprueba la altitud del lugar.":"Verifica el huso y la altitud del punto elegido.",h(),o()}if(!a.options.length)for(let y of[...cf.map(m=>m[0]),"Personalizada"])a.add(new Option(y,y));a.value="Personalizada",a.onchange=y=>{y.stopPropagation();let m=cf[a.selectedIndex];m&&f(m)};function g(){l.innerHTML='<svg class="world" viewBox="0 0 360 180" aria-label="Elige un punto o introduce las coordenadas debajo"><path fill="#557575" fill-rule="evenodd" d="'+coast+'"/><path stroke="#b2d8d5" opacity=".32" d="M0 90H360M180 0V180"/><circle r="4" fill="#ffbf64" stroke="#151b1e" stroke-width="2"/></svg>';let y=l.firstChild;d=y.lastChild,h(),y.onclick=m=>{let p=new DOMPoint(m.clientX,m.clientY).matrixTransform(y.getScreenCTM().inverse());f(["","",Math.max(-90,Math.min(90,90-p.y)),Math.max(-180,Math.min(180,p.x-180))])},i.oninput=()=>{let m=uf(i.value.trim());if(c.replaceChildren(),m.length<2)return;let p={London:"londres",Lisbon:"lisboa",Tokyo:"tokio",Beijing:"pekin","New York":"nueva york",Sydney:"sidney"};for(let w of cities.filter(_=>uf(_[0]).startsWith(m)||p[_[0]]?.startsWith(m)).slice(0,6)){let _=document.createElement("button");_.type="button",_.textContent=w[0]+" \xB7 "+w[1],_.onclick=()=>f(w),c.append(_)}}}if(typeof coast<"u"&&typeof cities<"u")g();else{let y=document.createElement("script");y.src="/sunring-design/atlas.js",y.onload=()=>{g(),document.dispatchEvent(new Event("solar-atlas"))},y.onerror=()=>u.textContent="Mapa no disponible. Puedes introducir las coordenadas.",document.head.append(y)}return h}var Cu=Math.round,Mn=n=>(Cu(n)>0?"+":Cu(n)<0?"\u2212":"")+Math.abs(Cu(n)),Gs=n=>[Math.floor(It(n)/3600),Math.floor(It(n)/60)%60].map(e=>String(e).padStart(2,"0")).join(":"),Ru=(n,e)=>{if(n.autoZone&&n.tz)try{return is(e,43200,n.tz)}catch{}return n.zone};function Pu(n){let e=Rn(n),t=Math.min(Ru(n,e+"-01-01"),Ru(n,e+"-07-01")),i=Cn(n),r=Bi(n.date),s=60*t-4*n.longitude,a=60*(n.zone-t),o=i.solar-r*60,l=o+s*60,c=l+a*60,u=Wn(e).days.map(f=>({...f,total:60*Ru(n,f.date)-4*n.longitude-f.e})),d=[["Hora solar aparente",Gs(i.solar),"La que marca la sombra. Son las 12 cuando el Sol cruza tu meridiano."],["Hora solar media",Gs(o),Mn(-r)+" min \xB7 se resta la ecuaci\xF3n del tiempo del d\xEDa"],["Hora del huso",Gs(l),Mn(s)+" min \xB7 4 minutos por cada grado que te separa del meridiano "+(t<0?"\u2212":"")+Math.abs(t*15)+"\xB0"],["Hora civil",Gs(c),a?Mn(a)+" min \xB7 horario de verano":"Sin horario de verano en esta fecha"]],h=Array.from({length:12},(f,g)=>[1,15].map(y=>u.find(m=>m.month===g&&m.day===y)));return{steps:d,days:u,table:h,lon:s,winter:t}}var Iu=[["A Coru\xF1a",-8.41,1],["Zaragoza",-.89,1],["Las Palmas",-15.42,0],["Ciudad de M\xE9xico",-99.13,-6],["Quito",-78.47,-5],["Buenos Aires",-58.38,-3]].map(([n,e,t])=>{let i=60*t-4*e;return{name:n,lon:e,zone:t,minutes:i,noon:Gs(43200+i*60)}}),ff="Ene Feb Mar Abr May Jun Jul Ago Sep Oct Nov Dic".split(" ");function kv(n,e,t,i,r={l:12,r:3,t:4,b:8}){let s=n.map(e),a=Math.floor((Math.min(...s)-2)/10)*10,o=Math.ceil((Math.max(...s)+2)/10)*10,l=o-a>70?20:10,c=f=>r.l+(t-r.l-r.r)*f/(n.length-1),u=f=>i-r.b-(f-a)*(i-r.b-r.t)/(o-a),d=[[]];s.forEach((f,g)=>{g&&Math.abs(f-s[g-1])>20&&d.push([]),d.at(-1).push([c(g),u(f)])});let h=[];for(let f=a;f<=o;f+=l)h.push([f,u(f)]);return{lines:d,ticks:h,x:c,y:u,values:s,w:t,h:i,pad:r,months:n.flatMap((f,g)=>f.day===1?[[ff[f.month],c(g),c(g+15)]]:[])}}function Lu(n,e,t,i){let a=kv(e,t,360,150,{l:34,r:8,t:10,b:22}),o=n.createElement("figure"),l=g=>g.toFixed(1);o.className="timeChart",o.innerHTML='<figcaption></figcaption><svg viewBox="0 0 360 150" role="img"><g class="net">'+a.ticks.map(([,g])=>'<path d="M'+a.pad.l+" "+l(g)+"H"+(360-a.pad.r)+'"/>').join("")+'</g><g class="tags">'+a.ticks.map(([g,y])=>'<text x="'+(a.pad.l-6)+'" y="'+l(y+3.5)+'" text-anchor="end">'+Mn(g)+"</text>").join("")+a.months.map(([g,,y])=>'<text x="'+l(y)+'" y="143" text-anchor="middle">'+g+"</text>").join("")+"</g>"+a.lines.map(g=>'<polyline points="'+g.map(y=>y.map(l).join(",")).join(" ")+'"/>').join("")+'<g class="cursor" visibility="hidden"><path d="M0 '+a.pad.t+"V"+(150-a.pad.b)+'"/><circle r="4"/></g></svg><output></output>';let[c,u,d]=o.children,h=u.querySelector(".cursor");c.textContent=i,u.setAttribute("aria-label",i);let f="Toca o recorre la curva para ver un d\xEDa.";return d.textContent=f,u.onpointermove=u.onpointerdown=g=>{let y=u.getBoundingClientRect(),m=Math.max(0,Math.min(e.length-1,Math.round(((g.clientX-y.left)*360/y.width-a.pad.l)/(360-a.pad.l-a.pad.r)*(e.length-1))));h.setAttribute("visibility","visible"),h.setAttribute("transform","translate("+l(a.x(m))+" 0)"),h.lastChild.setAttribute("cy",l(a.y(a.values[m]))),d.textContent=e[m].day+" "+ff[e[m].month].toLowerCase()+" \xB7 "+Mn(a.values[m])+" min"},u.onpointerleave=()=>{h.setAttribute("visibility","hidden"),d.textContent=f},o}var{abs:Ws,sqrt:Vv,hypot:Du,round:Hv}=Math,Ui=n=>(n/1e3).toFixed(2).replace(".",",");function qs(n){let{A:e,B:t,hours:i,hour:r,dates:s}=qn(n),a=Vv(Math.max(0,e*e-t*t)),o=i.map(l=>{let[c,u]=r(l*60);return{h:l,x:c,y:u,west:Du(c+e,u),east:Du(c-e,u)}});return{A:e,B:Ws(t),c:a,rows:o,dates:s.map(([l,c],u)=>({label:l.slice(8).replace(/^0/,"")+" "+el[u>>1],y:c})),rope:2*e+2*a}}function Xs(n,e=178){let{A:t,B:i,c:r,rows:s,dates:a}=qs(n),o=(e-52)/(2*t),l=Math.max(i*o,n.size*.23*o,16),c=2*l+44,u=(e-14)/2,d=16+l,h=(M,S)=>[u+M*o,d-S*o],f=[],g=[],y=(M,S=0)=>f.push({points:M,type:S}),m=(M,S,C,A=3,x=0)=>g.push({x:M,y:S,t:C,size:A,rot:x}),p=(M,S,C=.9)=>y(Array.from({length:17},(A,x)=>[M+C*Math.cos(x*Math.PI/8),S+C*Math.sin(x*Math.PI/8)])),w=(M,S,C,A=0)=>{let x=Ws(M[1]-S[1])<1e-6;y([M,S]);for(let R of[M,S])y([[R[0]-1.1,R[1]+1.1],[R[0]+1.1,R[1]-1.1]]);let v=[(M[0]+S[0])/2,(M[1]+S[1])/2];x?m(v[0]+A,v[1]-2,C,3.2):m(v[0]+2.2,v[1],C,3.2,90)};y(Array.from({length:121},(M,S)=>h(t*Math.sin(S*Math.PI/60),i*Math.cos(S*Math.PI/60))),2),y([h(-t*1.05,0),h(t*1.05,0)],2),y([[u,d+l+3],[u,8]],1),y([[u-1.6,11],[u,7],[u+1.6,11]],1),m(u,4,"N",4.2),y([h(-.1225*2*t,.23*2*t),h(.1225*2*t,.23*2*t),h(.1225*2*t,-.23*2*t),h(-.1225*2*t,-.23*2*t),h(-.1225*2*t,.23*2*t)],2);for(let[M,S]of a.entries())if(M%2===0){let[C,A]=h(0,S.y);y([[C,A],[C+(M<12?-3:3),A]],1)}for(let{h:M,x:S,y:C}of s){let[A,x]=h(S,C),v=Du(A-u,x-d)||1,R=Ws(A-u)<4;p(A,x,1.1),m(R?A+(A<u?-4.4:4.4):A+(A-u)/v*4.6,x+(x-d)/v*4.6,String(M),3.6)}for(let[M,S]of[[-t,"O"],[t,"E"]]){let[C,A]=h(M,0);y([[C-1.5,A-1.5],[C+1.5,A+1.5]],1),y([[C-1.5,A+1.5],[C+1.5,A-1.5]],1),m(C+(M<0?-13.5:13.5),A,"Estaca "+S,2.7)}for(let M of[-r,r]){let[S,C]=h(M,0);p(S,C,.7),m(S,C+3.6,"F",2.8)}let _=d+l;w([u-t*o,_+17],[u+t*o,_+17],Ui(2*t)+" m");for(let M of[-t,t])y([[u+M*o,d+2],[u+M*o,_+18]],2);r*o>4&&(w([u-r*o,_+9],[u,_+9],Ui(r)+" m",r*o>30?-r*o*.2:0),w([u,_+9],[u+r*o,_+9],Ui(r)+" m",r*o>30?r*o*.2:0));let b=e-8;w([b,d-i*o],[b,d+i*o],Ui(2*i)+" m");for(let M of[-i,i])y([h(0,M),[b+1,d-M*o]],2);let[E]=h(-.1225*2*t,0);return m(E-2.4,d,Ui(.46*2*t)+" m",2.7,-90),m(e/2,c-3,"Escala aproximada 1:"+Hv(1/o)+" \xB7 cotas en metros \xB7 F: focos de la elipse",2.9),{name:"plano-acotado",title:"Plano acotado",w:e,h:c,paths:f,texts:g,outline:[]}}function Uu(n,e){let{A:t,c:i,rope:r,rows:s}=qs(n),a=Ui,o=s.reduce((l,c)=>Ws(c.x)<Ws(l.x)?c:l,s[0]);return["Clava una estaca en el centro. Cuelga una plomada de un tr\xEDpode sobre ella. Marca su sombra "+(e?"a las "+e+" del d\xEDa elegido, que es el mediod\xEDa solar":"en el mediod\xEDa solar")+". Esa l\xEDnea va de norte a sur.","Traza la perpendicular con un tri\xE1ngulo de 3, 4 y 5: mide 3 m sobre la l\xEDnea norte y 4 m sobre la otra. La diagonal debe medir 5 m.","Sobre la perpendicular, clava la estaca O a "+a(t)+" m al oeste del centro y la estaca E a "+a(t)+" m al este. Entre ellas hay "+a(2*t)+" m.","Para cada hora, engancha una cinta en cada estaca. Cruza las dos distancias de la tabla en el lado indicado y marca el punto.","Comprueba la curva con el m\xE9todo del jardinero: clava dos piquetes en los focos, a "+a(i)+" m del centro, y pasa una cuerda cerrada de "+a(r)+" m. Tensa la cuerda con una tiza y gira. La tiza pasa por todas las horas.","Mide el calendario desde el centro sobre la l\xEDnea norte\u2013sur. Coloca la losa con junio hacia el norte.","Antes de fijar nada, ponte sobre la fecha y comprueba dos horas separadas. La de las "+o.h+" es la m\xE1s pr\xF3xima a la l\xEDnea norte\u2013sur."]}var ur=class{parse(e,t={}){t=Object.assign({binary:!1},t);let i=t.binary,r=[],s=0;e.traverse(function(p){if(p.isMesh){let w=p.geometry,_=w.index,b=w.getAttribute("position");s+=_!==null?_.count/3:b.count/3,r.push({object3d:p,geometry:w})}});let a,o=80;if(i===!0){let p=s*2+s*3*4*4+80+4,w=new ArrayBuffer(p);a=new DataView(w),a.setUint32(o,s,!0),o+=4}else a="",a+=`solid exported
`;let l=new B,c=new B,u=new B,d=new B,h=new B,f=new B;for(let p=0,w=r.length;p<w;p++){let _=r[p].object3d,b=r[p].geometry,E=b.index,M=b.getAttribute("position");if(E!==null)for(let S=0;S<E.count;S+=3){let C=E.getX(S+0),A=E.getX(S+1),x=E.getX(S+2);g(C,A,x,M,_)}else for(let S=0;S<M.count;S+=3){let C=S+0,A=S+1,x=S+2;g(C,A,x,M,_)}}return i===!1&&(a+=`endsolid exported
`),a;function g(p,w,_,b,E){l.fromBufferAttribute(b,p),c.fromBufferAttribute(b,w),u.fromBufferAttribute(b,_),E.isSkinnedMesh===!0&&(E.applyBoneTransform(p,l),E.applyBoneTransform(w,c),E.applyBoneTransform(_,u)),l.applyMatrix4(E.matrixWorld),c.applyMatrix4(E.matrixWorld),u.applyMatrix4(E.matrixWorld),y(l,c,u),m(l),m(c),m(u),i===!0?(a.setUint16(o,0,!0),o+=2):(a+=`		endloop
`,a+=`	endfacet
`)}function y(p,w,_){d.subVectors(_,w),h.subVectors(p,w),d.cross(h).normalize(),f.copy(d).normalize(),i===!0?(a.setFloat32(o,f.x,!0),o+=4,a.setFloat32(o,f.y,!0),o+=4,a.setFloat32(o,f.z,!0),o+=4):(a+="	facet normal "+f.x+" "+f.y+" "+f.z+`
`,a+=`		outer loop
`)}function m(p){i===!0?(a.setFloat32(o,p.x,!0),o+=4,a.setFloat32(o,p.y,!0),o+=4,a.setFloat32(o,p.z,!0),o+=4):a+="			vertex "+p.x+" "+p.y+" "+p.z+`
`}}};var{PI:St,abs:Ni,sin:dr,cos:js,hypot:mi}=Math,rs=(n,e)=>Array.from({length:n},(t,i)=>e(i)),qt=n=>Number(n.toFixed(3));function pf(n){return(n||"").split("M").slice(1).map(e=>(e.match(/[-.\d]+,[-.\d]+/g)||[]).map(t=>{let[i,r]=t.split(",").map(Number);return[i-180,90-r]}))}function mf(n,e=1,t=[],i=ei(n)){let r=n.model,s=pi(r,n.size,n),{R:a,D:o,b:l}=s,c=[],u=[];if(gt[r])return da(n);let d=!1,h=(R,N=0)=>{let U=[];function I(){U.length>1&&c.push({points:U,type:N,rim:d}),U=[]}for(let P of R){if(!P){I();continue}U.length&&mi(...P.map((O,z)=>O-U[U.length-1][z]))>a*.32&&N===2&&I(),U.push(P)}I()},f=(R,N)=>u.push({p:R,t:String(N),rim:d}),g=r==="cielo"||r==="chronos",y=r==="polaris",m=r==="subsolaris",p=r==="vetro",w=Mo(n),_=bt(n),b=Wn(Rn(n)),E=b[i?"up":"down"],M=m&&fi(n.latitude,Jn(n.latitude,Yt(n.date||"2026-06-08"))),S=(R,N,U=0)=>[...Bt(R,N,U),N];if(g||y){d=!0;let R=n.division||(r==="chronos"?1:5);for(let N=0;N<1440;N+=R){let U=((N-w+1440)%1440-720)*St/720;if(r==="chronos"&&Ni(U)>St/2+1e-8)continue;let I=N%60===0,P=N%15===0,O=(I?.32:P?.24:N%5===0?.16:.1)*(y?6.6:l),z=W=>y?S(a-W,U,e):S(a,U,-l/2+W);h([z(.1),z(.1+O)],I?1:0),I&&f(z(y?4.25:l*.7),N/60)}if(!y)return{lines:c,labels:u};d=!1}let C=n.latitude*Ke,A=(R,N)=>{if(y)return N*e<0?null:Bt((a-8)*(1-Ni(N)/(St/2)),R,e);let U=ts(C,R,N),I=ns(r,s,n,U);return!I||(m?M.inside(I.map(P=>P/a))<0:mi(...I)>a)?null:I};if(!p){if(n.map!==!1)for(let R of t)h(R.map(([N,U])=>A((n.longitude-N)*Ke,U*Ke)),2);if(y){for(let R=0;R<24;R++)h([Bt(1.2,R*St/12,e),Bt(a-8,R*St/12,e)]);for(let R=1;R<=5;R++)h(rs(121,N=>Bt((a-8)*R/6,N*St/60,e)));return{lines:c,labels:u}}}let x=R=>R&&Ni(R[0])<a*.95&&R[1]<o*.2&&R[1]>-o*.56,v=[];for(let R=0;R<24;R++){let N=(R-12)*St/12;if(p&&_){let U;for(let[I,P]of[[0,b.up],[1,b.down]])h(P.filter((O,z)=>z%4===0||z===P.length-1).map(({dec:O,e:z})=>{let W=ts(C,ca(n,R*60,z),O*Ke),Z=W[2]>0?ns(r,s,n,W):null;return!x(Z)||Z[1]<-.52*o?null:((!U||Z[1]<U[1])&&(U=Z),Z)}),I);if(U){let I=[U[0]*.985,U[1]-o*.028,0],P=()=>[-1,1].every(O=>mi(I[0]-O*(a-s.inset),I[1]+.58*o-s.inset)>o*.08);for(let O=0;O<8&&!P();O++)I[0]-=Math.sign(I[0])*o*.01;P()&&v.every(O=>mi(O[0]-I[0],O[1]-I[1])>o*.035)&&(f(I,R),v.push(I))}}else if(p){let U=cr(n),I=null;for(let z=-23;z<=23;z+=2){let W=ts(C,N,z*Ke);if(W[2]>0&&U.transform(W)[2]>0){I=ns(r,s,n,W);break}}if(!I)continue;let P=Math.min(a/Ni(I[0]),(I[1]>0?.22:.58)*o/Ni(I[1]));if(!Number.isFinite(P))continue;h([[0,0,0],I.map(z=>z*P*.84)],R===12?1:0);let O=I.map(z=>z*P*.91);for(let z=0;z<12&&[.22,-.58].some(W=>mi(Ni(O[0])-(a-s.inset),O[1]-(W>0?W*o-s.inset:W*o+s.inset))<.075*o);z++)O=O.map(W=>W*.97);v.every(z=>mi(z[0]-O[0],z[1]-O[1])>4)&&(f(O,R),v.push(O))}else{let U=Z=>h(E.filter((q,he)=>he%4===0||he===E.length-1).map(({dec:q,e:he})=>A(ca(n,Z,he),q*Ke)),Z===720?1:0);_?U(R*60):h(rs(91,Z=>A(N,(Z-45)*Ke)),R===12?1:0),m&&(_?U(R*60+30):h(rs(47,Z=>A(N+St/24,(Z-23)*Ke))));let I=m?M.j<0:n.latitude<0,P=E.reduce((Z,q)=>(I?q.dec>Z.dec:q.dec<Z.dec)?q:Z),O=_?ca(n,R*60,P.e):N,z=(m?27:28)*Ke*(I?-1:1),W=A(O,-z)||(m?null:A(O,z)||A(O,0));W&&v.every(Z=>mi(Z[0]-W[0],Z[1]-W[1],Z[2]-W[2])>4)&&(f(W,R),v.push(W))}}for(let R of n.seasons===!1?[]:[-23.44,0,23.44])h(rs(361,N=>{let U=(N-180)*Ke,I=p?ns(r,s,n,ts(C,U,R*Ke)):A(U,R*Ke);return p&&!x(I)?null:I}),1);return p?(h([[-2,0,0],[2,0,0]],1),h([[0,2,0],[0,-2,0]],1)):m||f([0,a-2.5,0],"N"),{lines:c,labels:u}}function Eo(n,e=[]){let t=n.model,i=pi(t,n.size,n),{R:r,D:s,H:a,b:o,aperture:l}=i,c=[],u=t==="polaris",d=t==="cielo"||t==="chronos",h=t==="vetro",f=t==="subsolaris",g=n.latitude<0?180:0,y=(E,M,S,C,A,x,v,R=2.4,N=()=>0)=>{let U=[],I=[];for(let{points:O,type:z,rim:W}of A.lines){let Z=[],q=()=>{Z.length>1&&U.push({points:Z,type:z,rim:W}),Z=[]};for(let he of O){let se=x(he);se?Z.push(se):q()}q()}for(let{p:O,t:z,rim:W,big:Z}of A.labels){let q=x(O);q&&I.push({x:q[0],y:q[1],t:z,rim:W,size:(Z||1)*R,rot:N(q,W)})}let P={name:E,title:M,w:S,h:C,paths:U,texts:I,outline:v};return c.push(P),P},m=(E,M=r,S=r)=>({r:E,x:M,y:S}),p=(E,M)=>({points:[[0,0],[E,0],[E,M],[0,M]]});if(gt[t])return c;let w=bt(n)&&(f||t==="orbis"),_=ei(n);for(let[E,M]of u?[[1,_],[-1,_]]:w?[[1,_],[1,!_]]:[[1,_]]){let S=mf(n,E,e,M),C=w?M?"diciembre-junio":"junio-diciembre":"",A=w?" \xB7 "+ud[M?"up":"down"]:"";if(f){let x=fi(n.latitude,Jn(n.latitude,Yt(n.date||"2026-06-08")));S.lines.push({points:rs(241,v=>{let R=v*St/120;return x.at(R,x.reach(R)*.999).map(N=>N*r)}),type:1}),S.labels.push({p:x.at(St/2,x.reach(St/2)*.9).map(v=>v*r),t:x.j>0?"N":"S"})}if(d){let x=(t==="cielo"?2:1)*St*r;y("banda-interior","Banda horaria interior",x,o,S,v=>[x/2+v[3]*r,o/2-v[2]],[p(x,o)],Math.min(o*.36,St*r/12*.36),()=>g)}else if(f)for(let x=0;x<24;x++){let v=St/24,R=(2*x+1)*v,N=2*r*v,U=P=>{let O=Math.atan2(P[0],P[1])-R,z=Math.atan2(dr(O),js(O));if(Ni(z)>v+1e-8)return null;let W=Math.atan2(mi(P[0],P[1]),P[2]);return[N/2+r*z*dr(W),r*W]},I=rs(101,P=>{let O=St/2*(P<51?P:101-P)/50;return[N/2+(P<51?1:-1)*r*v*dr(O),r*O]});S.lines.some(P=>P.points.some(U))&&y((C&&C+"-")+"huso-"+String(x+1).padStart(2,"0"),"Huso "+(x+1)+" de 24"+A,N,r*St/2,S,U,[{points:I}],2.3)}else h?y("fachada","Fachada",s,i.h,S,x=>[r+x[0],s*.22-x[1]],[p(s,i.h),...[-1,1].flatMap(x=>[i.inset,i.h-i.inset].map(v=>m(2.6,r+x*(r-i.inset),v)))],s*.036):y(u?E>0?"norte":"sur":"difusor"+(C&&"-"+C),u?"Cara "+(E>0?"norte":"sur"):"Escala del difusor"+A,s,s,S,x=>[r+E*x[0],r-x[1]],[m(r),...u?[m(E>0?r-6:r-7.25),m(E>0?r-6.25:r-7.5),m(1.12)]:[]],u?3:s*.032,([x,v],R)=>u&&R?Math.atan2(x-r,r-v)/Ke+180:0)}if(i.rim&&(d||u)){let E=i.rim,M={lines:[],labels:[]};for(let S=-90;S<=90;S++){let C=(S+90)*Ke*E;M.lines.push({points:[[C,0],[C,S%10===0?1.5:S%5===0?1:.5]],type:0}),S%10===0&&Ni(S)<90&&M.labels.push({p:[C,2.75],t:String(S)})}y("latitud","Escala de latitud del canto",St*E,4,M,S=>S,[p(St*E,4)],1.9)}if((t==="cielo"||u&&bt(n))&&b(),t==="orbis"){let E=i.mask;y("mascara","M\xE1scara del orificio",2*E,2*E,{lines:[],labels:[]},null,[m(E,E,E),m(l/2,E,E)])}return c;function b(){let{days:E}=Wn(Rn(n)),M="EFMAMJJASOND";if(t==="cielo"){let P=2*r*Math.tan(24.5*Ke),O=16,z={lines:[{points:[[O/2,0],[O/2,P]],type:1}],labels:[]};for(let W of E)if(W.day===1||W.day===15){let Z=P/2-r*Math.tan(W.dec*Ke),q=W.month<6?-1:1;z.lines.push({points:[[O/2,Z],[O/2+q*(W.day===1?3:1.6),Z]],type:0}),W.day===1&&z.labels.push({p:[O/2+q*(W.month%2?6:4.6),Z],t:M[W.month]})}y("regla-fechas","Regla de fechas",O,P,z,W=>W,[p(O,P)],1.9)}if(!bt(n))return;let S=Gn(n),C=122,A=52,x=P=>9+P*109/(E.length-1),v=P=>S-P.e,R=Math.floor((S-17)/5)*5,N=Math.ceil((S+15)/5)*5,U=P=>A-7-(P-R)*(A-13)/(N-R),I={lines:[],labels:[]};for(let P=R;P<=N;P+=5)I.lines.push({points:[[9,U(P)],[118,U(P)]],type:2}),I.labels.push({p:[5,U(P)],t:String(P)});E.forEach((P,O)=>{P.day===1&&I.lines.push({points:[[x(O),U(R)],[x(O),U(N)]],type:2}),P.day===15&&I.labels.push({p:[x(O),A-3.5],t:M[P.month]})}),I.lines.push({points:E.map((P,O)=>[x(O),U(v(P))]),type:1}),y("tarjeta-correccion","Minutos que se suman a la hora solar",C,A,I,P=>P,[p(C,A)],2.4)}}function gf(n,e,t){let i=n.model,{R:r,D:s}=pi(i,n.size,n);if(gt[i]){let o=qn(n).A*1.25,l=da(n),c=([d,h])=>[o+d,o-h],u=n.latitude<0?180:0;return{w:2*o,h:2*o,paths:l.lines.map(d=>({...d,points:d.points.map(c)})),texts:l.labels.map(({p:d,t:h,big:f})=>{let[g,y]=c(d);return{x:g,y,t:h,size:o*(f?.05:.031),rot:u,big:f}}),outline:[]}}if(i==="subsolaris"){let o=mf(n,1,t),l=c=>{let u=Math.atan2(mi(c[0],c[1]),c[2])/(St/2)*r,d=Math.atan2(c[0],c[1]);return[r+u*dr(d),r-u*js(d)]};return{w:s,h:s,paths:o.lines.map(c=>({...c,points:c.points.map(l)})),texts:o.labels.map(({p:c,t:u})=>{let[d,h]=l(c),f=Math.atan2(c[0],c[1]);return{x:d,y:h,t:u,size:s*.04,rot:0,basis:[js(f),dr(f),dr(f),-js(f)]}}),outline:[],bold:!0}}let a=Eo(n,t)[i==="polaris"&&e<0?1:0];return a.bold=i==="orbis",i==="polaris"&&n.map!==!1&&t&&(a.fills=t.filter(o=>o.some(([,l])=>l*e>0)).map(o=>o.map(([l,c])=>{let u=Math.max(0,c*e)*Ke,d=(n.longitude-l)*Ke,h=(r-8)*(1-u/(St/2));return[r+e*h*dr(d),r-h*js(d)]}))),a}var Gv=["#142b2e","#a05b23","#54837f"];function xf(n,e){let t=gt[n.model]?hd(n):{};for(let{name:i,w:r,h:s,paths:a,texts:o,outline:l}of gt[n.model]?[Xs(n)]:Eo(n,e)){let c=u=>u.points?'<path d="M'+u.points.map(d=>d.map(qt).join(" ")).join("L")+'Z"/>':'<circle cx="'+qt(u.x)+'" cy="'+qt(u.y)+'" r="'+qt(u.r)+'"/>';t[i+".svg"]='<svg xmlns="http://www.w3.org/2000/svg" width="'+qt(r+4)+'mm" height="'+qt(s+4)+'mm" viewBox="-2 -2 '+qt(r+4)+" "+qt(s+4)+'"><g fill="none" stroke="#146061" stroke-width=".12">'+l.map(c).join("")+a.map(u=>'<path stroke="'+Gv[u.type]+'" stroke-width="'+[.16,.24,.12][u.type]+'" d="M'+u.points.map(d=>d.map(qt).join(" ")).join("L")+'"/>').join("")+'</g><g fill="#172c2a" text-anchor="middle" font-family="Georgia,serif">'+o.map(u=>'<text font-size="'+qt(u.size)+'" x="'+qt(u.x)+'" y="'+qt(u.y)+'" dominant-baseline="central"'+(u.rot?' transform="rotate('+qt(u.rot)+" "+qt(u.x)+" "+qt(u.y)+')"':"")+">"+u.t+"</text>").join("")+"</g></svg>"}return t}function yf(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),r=n.getAttribute("position"),s=i?i.count:r.count,a=0,o=Object.keys(n.attributes),l={},c={},u=[],d=["getX","getY","getZ","getW"],h=["setX","setY","setZ","setW"];for(let w=0,_=o.length;w<_;w++){let b=o[w],E=n.attributes[b];l[b]=new E.constructor(new E.array.constructor(E.count*E.itemSize),E.itemSize,E.normalized);let M=n.morphAttributes[b];M&&(c[b]||(c[b]=[]),M.forEach((S,C)=>{let A=new S.array.constructor(S.count*S.itemSize);c[b][C]=new S.constructor(A,S.itemSize,S.normalized)}))}let f=e*.5,g=Math.log10(1/e),y=Math.pow(10,g),m=f*y;for(let w=0;w<s;w++){let _=i?i.getX(w):w,b="";for(let E=0,M=o.length;E<M;E++){let S=o[E],C=n.getAttribute(S),A=C.itemSize;for(let x=0;x<A;x++)b+=`${~~(C[d[x]](_)*y+m)},`}if(b in t)u.push(t[b]);else{for(let E=0,M=o.length;E<M;E++){let S=o[E],C=n.getAttribute(S),A=n.morphAttributes[S],x=C.itemSize,v=l[S],R=c[S];for(let N=0;N<x;N++){let U=d[N],I=h[N];if(v[I](a,C[U](_)),A)for(let P=0,O=A.length;P<O;P++)R[P][I](a,A[P][U](_))}}t[b]=a,u.push(a),a++}}let p=n.clone();for(let w in n.attributes){let _=l[w];if(p.setAttribute(w,new _.constructor(_.array.slice(0,a*_.itemSize),_.itemSize,_.normalized)),w in c)for(let b=0;b<c[w].length;b++){let E=c[w][b];p.morphAttributes[w][b]=new E.constructor(E.array.slice(0,a*E.itemSize),E.itemSize,E.normalized)}}return p.setIndex(u),p}function vf(n,e=Math.PI/3){let t=Math.cos(e),i=(1+1e-10)*100,r=[new B,new B,new B],s=new B,a=new B,o=new B,l=new B;function c(y){let m=~~(y.x*i),p=~~(y.y*i),w=~~(y.z*i);return`${m},${p},${w}`}let u=n.index?n.toNonIndexed():n,d=u.attributes.position,h={};for(let y=0,m=d.count/3;y<m;y++){let p=3*y,w=r[0].fromBufferAttribute(d,p+0),_=r[1].fromBufferAttribute(d,p+1),b=r[2].fromBufferAttribute(d,p+2);s.subVectors(b,_),a.subVectors(w,_);let E=new B().crossVectors(s,a).normalize();for(let M=0;M<3;M++){let S=r[M],C=c(S);C in h||(h[C]=[]),h[C].push(E)}}let f=new Float32Array(d.count*3),g=new Kt(f,3,!1);for(let y=0,m=d.count/3;y<m;y++){let p=3*y,w=r[0].fromBufferAttribute(d,p+0),_=r[1].fromBufferAttribute(d,p+1),b=r[2].fromBufferAttribute(d,p+2);s.subVectors(b,_),a.subVectors(w,_),o.crossVectors(s,a).normalize();for(let E=0;E<3;E++){let M=r[E],S=c(M),C=h[S];l.set(0,0,0);for(let A=0,x=C.length;A<x;A++){let v=C[A];o.dot(v)>t&&l.add(v)}l.normalize(),g.setXYZ(p+E,l.x,l.y,l.z)}}return u.setAttribute("normal",g),u}var{sin:Ao,cos:To,PI:Sn,abs:_f}=Math;function xt(n,e=2*Sn){let t=e===2*Sn,i=t?120:96,r=[],s=[],a=n.map(([u,d])=>Array.from({length:u?i+(t?0:1):1},(h,f)=>{let g=f*e/i+(t?0:-Sn);return r.push(u*To(g),u*Ao(g),d)/3-1}));function o(u,d,h){u!==d&&d!==h&&h!==u&&s.push(u,d,h)}let l=(u,d)=>a[u][d%a[u].length];for(let u=0;u<a.length;u++)for(let d=0;d<i;d++){let h=(u+1)%a.length;o(l(u,d),l(u,d+1),l(h,d+1)),o(l(u,d),l(h,d+1),l(h,d))}if(!t){let u=Ki.triangulateShape(n.map(([d,h])=>new ge(d,h)),[]);for(let[d,h,f]of u)o(l(d,0),l(h,0),l(f,0)),o(l(d,i),l(f,i),l(h,i))}let c=new Et;return c.setAttribute("position",new rt(r,3)),c.setIndex(s),c.computeVertexNormals(),c}var Ys=(n,e,t,i,r)=>xt([[n,t],[e,t],[e,i],[n,i]],r);function ss(n,e,t,i=.35){let r=new Fs(n.map(([o,l])=>new ge(o,l)));r.holes=e.map(o=>new qr(o.map(([l,c])=>new ge(l,c))));let s=new ho(r,{depth:t-2*i,bevelEnabled:!0,bevelThickness:i,bevelSize:i,bevelOffset:-i,bevelSegments:1,curveSegments:1});s.deleteAttribute("uv"),s.deleteAttribute("normal");let a=yf(s,1e-4);return s.dispose(),a.translate(0,0,i),a.computeVertexNormals(),a}var Bn=(n,e=96,t=0,i=0)=>Array.from({length:e},(r,s)=>[t+n*To(2*Sn*s/e),i+n*Ao(2*Sn*s/e)]),wn=(n,e,t,i=48,r=0,s=0)=>Array.from({length:i+1},(a,o)=>{let l=e+(t-e)*o/i;return[r+n*To(l),s+n*Ao(l)]}),Zs=(n,e,t=0,i=0)=>[[t-n/2,i-e/2],[t+n/2,i-e/2],[t+n/2,i+e/2],[t-n/2,i+e/2]];function hr(n,e,t,i,r,s=8){return[...wn(r,-Sn/2,0,s,t-r,e+r),...wn(r,0,Sn/2,s,t-r,i-r),...wn(r,Sn/2,Sn,s,n+r,i-r),...wn(r,Sn,1.5*Sn,s,n+r,e+r)]}function Js(n,e=10){return new nr(n.map(([i,r])=>new B(i,r,0)),!1,"centripetal").getPoints(e*(n.length-1)).map(i=>[i.x,i.y])}function as(n,e=28,t=9){let i=new nr(n.map(f=>new B(f[0],f[1],f[2])),!1,"centripetal"),r=new nr(n.map(f=>new B(f[3],f[4]??f[3],0)),!1,"catmullrom",.5),s=t*(n.length-1),a=[],o=[];for(let f=0;f<=s;f++){let g=i.getPoint(f/s),y=r.getPoint(f/s);for(let m=0;m<e;m++){let p=2*Sn*m/e;a.push(g.x+_f(y.x)*To(p),g.y+_f(y.y)*Ao(p),g.z)}}let l=n.at(-1)[2]>n[0][2],c=(f,g,y)=>l?o.push(f,g,y):o.push(f,y,g);for(let f=0;f<s;f++)for(let g=0;g<e;g++){let y=f*e+g,m=f*e+(g+1)%e;c(y,m,m+e),c(y,m+e,y+e)}let u=a.push(n[0][0],n[0][1],n[0][2])/3-1,d=a.push(...n.at(-1).slice(0,3))/3-1;for(let f=0;f<e;f++)c(u,(f+1)%e,f),c(d,s*e+f,s*e+(f+1)%e);let h=new Et;return h.setAttribute("position",new rt(a,3)),h.setIndex(o),h.computeVertexNormals(),h}var bf={magic:"0.14.2",dial:"0.4.1",digital:"0.10.0",video:"0.7.1",picture:"0.7.1",poem:"0.7.1",calendar:"0.7.1",ring:"0.9.1",engine:"0.6.0",custom:"0.7.1",planar:"0.11.0",shadow:"0.4.1"};var Co=n=>Math.abs(n.latitude).toFixed(2).replace(".",",")+"\xB0 "+(n.latitude<0?"S":"N")+" \xB7 "+Math.abs(n.longitude).toFixed(2).replace(".",",")+"\xB0 "+(n.longitude<0?"O":"E"),Ro="No mires nunca al Sol, ni directamente ni a trav\xE9s de una pieza \xF3ptica.";function Po(n,e,t,i){let r=(s,a)=>s.toUpperCase()+`
`+a.join(`
`);return["SunDial \xB7 "+e.name+" \xB7 "+e.label+`
Prototipo `+bf.dial+" \xB7 medidas en mm",r("Este ejemplar",[(n.locality?n.locality+" \xB7 ":"")+Co(n),"Fecha de ajuste "+n.date+" \xB7 UTC "+(n.zone>=0?"+":"")+n.zone,...e.adjust?[e.adjust+": "+n.setting]:[],t]),r("Piezas",i.map(s=>s.qty+" \xD7 "+s.label+" \xB7 "+s.material+" \xB7 "+s.size.map(a=>a.toFixed(1)).join(" \xD7 ")+(s.note?`
    `+s.note:""))),r("Contenido",["piezas/   s\xF3lidos STL en su orientaci\xF3n de impresi\xF3n","corte/    contornos SVG a escala real para l\xE1ser o fresadora","escalas/  graduaciones SVG a escala real","piezas.csv y cuaderno.pdf  lista de materiales y gu\xEDa ilustrada"]),r("Montaje",e.steps.map((s,a)=>a+1+". "+s)),r("Orientaci\xF3n",[e.set]),r("Lectura",[e.use]),r("Comprobaci\xF3n",[e.check]),r("Geometr\xEDa",[e.math]),r("Antes de fabricar",["Imprime las escalas al 100 %, sin ajustar a la p\xE1gina, y mide una de ellas.","Haz una probeta de cada encaje. Las muescas tienen 0,1 mm de holgura por lado. Compensa el ancho de corte de tu m\xE1quina.","Los s\xF3lidos son nominales. No hay validaci\xF3n f\xEDsica ni garant\xEDa de precisi\xF3n.","Torniller\xEDa, adhesivos, pel\xEDculas y acabado \xF3ptico no se incluyen."]),Ro,"Dise\xF1o propio"+(n.model?" inspirado en un principio de lectura conocido \xB7 "+So(n.model):"")+`.
Costas de Natural Earth. C\xE1lculo solar de SunEngine, sin refracci\xF3n atmosf\xE9rica.`].join(`

`)+`
`}var{sin:gi,cos:xi,PI:ut,max:dn,min:hn,sqrt:Nu,tan:Mf}=Math,$s=n=>new B(...n),fr=(n=0)=>new Ve().set(0,0,1,n,1,0,0,0,0,1,0,0,0,0,0,1),kn=(n,e,t)=>new Ve().makeTranslation(n,e,t),Dt=4,Io=3;function Sf(n,e,t,i){let{inner:r,rim:s}=n,a=e+dn(2.6,n.D*.022),o=[],l=1.1,c=hn(3.4,(s-r)*.62),u=(b,E,M)=>wn(r,b,E,M),d=b=>{let E=t[0],M=t[1],S=Math.asin(a/r),C=[[E,-a],[E,-e],[M,-e],[M,e],[E,e],[E,a]];return{a:S,pts:b>0?C:C.map(([A,x])=>[-A,-x])}},h=b=>[[b*l,b*Nu(r*r-l*l)],[b*l,b*(r+c)],[-b*l,b*(r+c)],[-b*l,b*Nu(r*r-l*l)]],f=Math.acos(l/r),g=d(1);if(i){let b=d(-1);return o.push(...g.pts,...u(g.a,f,40),...h(1).slice(1,3),...u(ut-f,ut-b.a,40),...b.pts,...u(ut+b.a,ut+f,40),...h(-1).slice(1,3),...u(2*ut-f,2*ut-g.a,40)),{outline:Bn(s,180),holes:[Ks(o)]}}let y=.3,m=(r+s)/2,p=(s-r)/2,w=ut/2+y,_=(b,E)=>wn(p,E,E+ut,14,m*xi(b),m*gi(b)).slice(1,-1);return o.push(...wn(s,-w,w,160),..._(w,w),...u(w,ut-f,8),...h(1).slice(1,3).reverse(),...u(f,g.a,40),...g.pts.slice().reverse(),...u(-g.a,-f,40),...h(-1).slice(1,3).reverse(),...u(-(ut-f),-w,8),..._(-w,ut-w)),{outline:Ks(o),holes:[]}}function Ks(n){return n.filter((e,t)=>{let i=n[(t+1)%n.length];return Math.hypot(e[0]-i[0],e[1]-i[1])>.02})}function Fu(n){let e=n.model,t=pi(e,n.size,n),{R:i,D:r,t:s,b:a,L:o,H:l,inner:c,rim:u,aperture:d}=t,h=[],f=r/120,g=(b,E,M,S,{place:C,split:A=[0,0,1],opacity:x=1,frame:v="local",qty:R=1,flat:N,contour:U,note:I="",spare:P,context:O}={})=>{let z=M.clone();C&&M.applyMatrix4(C),h.push({name:b,label:E,geo:M,print:z,flat:N,material:S,split:A,opacity:x,frame:v,qty:R,contour:U,note:I,spare:P,context:O})},y=(b,E,M,S,C,A,x={})=>{g(b,E,ss(M,S,C,x.edge??hn(.5,C*.12)),A,{...x,contour:{outline:M,holes:S,thick:C}})},m=(b,E,M,S,C={})=>{let A=M,x=c-hn(3,.04*r),v=hn(2.6,1.4+.01*r),R=[[1,A],[1,x+1.6],[v,x+.7],[v,x-.7],[1.35,x-1.7],[1.75,x-2.6],[1,x-4]],N=S?2*dn(...S.map(U=>U[0])):2;g(b,E,xt([[0,-A],...R.map(([U,I])=>[U,-I]),...S||[],...R.slice().reverse(),[0,A]]),"acero",{split:[0,0,1.9],note:(S&&N>2.5?"Torneado de una pieza \xB7 \xD8 m\xE1ximo "+N.toFixed(1)+" mm \xB7 ":"\xD8 2 mm \xB7 ")+"largo "+(2*A).toFixed(1)+" mm",...C})},p=()=>{let b=u-c,E=u+dn(11,.15*r),M=.42,S=dn(4,.045*r),C=[.115*r,.07*r,.062*r,.105*r],A=.075*r;t.floor=-E-2*S;let x=P=>{let O=P*gi(M),z=-P*xi(M),W=[(u+2.4*f+1.2)*gi(M+.035),-(u+2.4*f+1.2)*xi(M+.035)],Z=Js([W,[C[1]+.05*r,-u-.035*r],[C[2],-E+.055*r],[C[3],-E]],12),q=[[O,z],...Z,[A,-E],[A,-E-2*S]];return Ks([...wn(P,-ut/2-M,-ut/2+M,36),...q.slice(1),...q.slice(1).reverse().map(([he,se])=>[-he,se])])},v=[0,-u-dn(4.6,.045*r)],R=Bn(1.65,24,...v);for(let P of[-1,1])y(P<0?"mejilla-izquierda":"mejilla-derecha","Mejilla de la cuna",x(u-.72*b),[R],Io,"nogal",{place:fr(P<0?-Dt/2-Io-.1:Dt/2+.1),frame:"world",split:[P*.75,0,-.35],note:"Placa de 3 mm. Se cortan dos iguales"});y("separador","Separador y tope del aro",x(u+.15),[R],Dt,"laton",{place:fr(-Dt/2),frame:"world",split:[0,0,-.75],note:"Placa de 4 mm. El arco superior apoya el canto del aro"});let N=Zs(Dt+2*Io+.4,2*A+.3),U=.36*r;y("base","Base con caja para la cuna",Bn(U,144),[N],S,"nogal",{place:kn(0,0,-E-S),frame:"world",split:[0,0,-1.25],edge:S*.28}),y("zocalo","Z\xF3calo",Bn(U+.055*r,144),[N],S,"patina",{place:kn(0,0,-E-2*S),frame:"world",split:[0,0,-1.75],edge:S*.28});let I=[[1.65,0],[4.6,0],[5,.5],[5,2.6],[4.2,3.4],[2.6,3.4],[2.6,4.4],[1.65,4.4]];for(let P of[-1,1]){let O=Dt/2+Io+.1;g(P<0?"pomo-izquierdo":"pomo-derecho","Pomo de apriete M3",xt(I),"laton",{frame:"world",split:[P*1.35,0,-.35],note:"\xD8 10 \xD7 4,4 mm. Pasador M3 \xD7 25",place:new Ve().set(0,0,P,P*O,0,P,0,v[0],-1,0,0,v[1],0,0,0,1)})}},w=()=>{let b=u-c,E=.2,M=u+7,S=M+7;t.floor=-u-.42*r;let C=R=>Ks([...wn(R,ut/2-E,ut/2+E,20),...Js([[-(u+2)*gi(E),(u+2)*xi(E)],[-5,M-1.5],[-3.6,M+2.4],[0,M+3.8],[3.6,M+2.4],[5,M-1.5],[(u+2)*gi(E),(u+2)*xi(E)]],7)]),A=Bn(1.65,24,0,M);for(let R of[-1,1])y(R<0?"abrazadera-izquierda":"abrazadera-derecha","Mejilla de la argolla",C(u-.6*b),[A],2,"laton",{place:fr(R<0?-Dt/2-2.1:Dt/2+.1),frame:"world",split:[R*.5,0,.5],note:"Placa de 2 mm. Se cortan dos iguales. El eje de simetr\xEDa es el \xEDndice de latitud"});y("corredera","Separador de la argolla",C(u+.15),[A],Dt,"patina",{place:fr(-Dt/2),frame:"world",split:[0,0,.7],note:"Placa de 4 mm. Desliza sobre el canto"});let x=5.6,v=Array.from({length:20},(R,N)=>{let U=N*ut/10;return[x+1.1*xi(U),1.1*gi(U)]});g("argolla","Argolla de suspensi\xF3n",xt(v),"oro",{place:new Ve().makeTranslation(0,0,M+x-.4).multiply(new Ve().makeRotationX(ut/2)),frame:"world",split:[0,0,.95],note:"Aro abierto de alambre \xD8 2,2 mm. Pasa por el taladro de las tres placas"}),g("cordon","Cord\xF3n",Ys(0,.7,0,.34*r),"nogal",{place:kn(0,0,M+2*x-1.5),frame:"world",split:[0,0,1.2],context:!0})},_=(b,E,M)=>{let S=dn(12,.15*r);t.floor=-S-3;let C=[[0,-S],[b+.07*r,-S],[b+.08*r,-S+1],[b+.08*r,-S+.26*S],[b+.065*r,-S+.34*S],...Js([[b+.05*r,-S+.4*S],[b+.027*r,-S+.55*S],[b+.027*r,-S+.75*S],[b+.045*r,-S+.88*S]],6),[b+.05*r,-S+.9*S],[b+.05*r,-.6],[b+.045*r,0],...E];g(M,"Peana torneada",xt(C),"nogal",{split:[0,0,-1],frame:"world",note:"\xD8 "+(2*(b+.08*r)).toFixed(1)+" \xD7 "+S.toFixed(1)+" mm"});for(let A=0;A<3;A++){let x=A*2*ut/3-ut/2,v=b*.86;g("pie-"+(A+1),"Pie de nivelaci\xF3n",xt([[0,0],[4.2,0],[5,.7],[5,2.3],[4,3],[0,3]]),"laton",{place:kn(v*xi(x),v*gi(x),-S-3),split:[0,0,-1.45],frame:"world",note:"\xD8 10 \xD7 3 mm. Tres unidades iguales"})}};if(gt[e]){let{hour:b,hours:E}=qn(n),M=r*.009,S=.024*r;for(let C of E)g("marca-"+C,"Baldosa horaria",xt([[0,-M],[S,-M],[S,-.22*M],[S*.93,0],[0,0]]),"laton",{place:kn(...b(C*60)),split:[0,0,.32],frame:"world",note:"\xD8 "+(2*S).toFixed(0)+" \xD7 "+M.toFixed(0)+" mm. "+E.length+" unidades iguales"});y("calendario","Losa del calendario",hr(-.1225*r,-.23*r,.1225*r,.23*r,.02*r),[],M,"piedra",{place:kn(0,0,-M),split:[0,0,.7],frame:"world",edge:M*.2}),t.floor=-M}else if(e==="cielo"||e==="chronos"){let b=e==="cielo",E=hn(.8,a*.09),M=[[i,-a/2],[i+s,-a/2],[i+s,-a/2+E],[i+s-.5,-a/2+2*E],[i+s-.5,a/2-2*E],[i+s,a/2-E],[i+s,a/2],[i,a/2]];g(b?"ecuador":"limbo",b?"Aro ecuatorial":"Limbo semicil\xEDndrico",b?xt(M):xt(M,ut),"laton",{place:b?null:new Ve().makeRotationZ(ut),split:[0,-.55,0],note:"Banda de "+a.toFixed(1)+" mm \xB7 radio interior "+i.toFixed(1)+" mm"});let{outline:S,holes:C}=Sf(t,a/2+.12,[i+.05,i+s+.12],b);y("meridiano",b?"Aro meridiano":"Arco meridiano",S,C,Dt,"patina",{place:fr(-Dt/2),split:[0,.55,0],note:"Placa de 4 mm con muescas para la banda y el eje"});let A=c+hn(3.4,(u-c)*.62)-.15,x=wo(n);if(x){let v=ei(n),R=U=>"Usillo de "+(U?"diciembre a junio":"junio a diciembre"),N=U=>U?"usillo-diciembre-junio":"usillo-junio-diciembre";m(N(v),R(v),A,x.body),m(N(!v),R(!v),A,pa(i,Rn(n),!v).body,{split:[-1.5,0,.9],spare:!0})}else if(b){let v=Wn(Rn(n)).days.filter(R=>R.day===1).map(R=>i*Mf(R.dec*Ke)).sort((R,N)=>R-N);m("estilo","Eje con las fechas",A,v.flatMap(R=>[[1,R-.2],[.72,R-.08],[.72,R+.08],[1,R+.2]]))}else m("estilo","Eje de sombra",A);if(b){let v=(n.ball||5)/2,R=Math.acos(1.15/v);g("esfera","Esfera deslizante",xt(Array.from({length:37},(N,U)=>{let I=(U/18-1)*R;return[v*xi(I),v*gi(I)]})),"oro",{place:kn(0,0,i*Mf(n.setting*Ke)),split:[-1.1,0,0],note:"\xD8 "+2*v+" mm \xB7 taladro \xD8 2,3 mm"})}b&&n.mount==="colgante"?w():p()}else if(e==="polaris"){g("mapa","Disco de los dos mapas",xt([[1.12,-1],[i-7.5,-1],[i-7.5,0],[i-6.25,0],[i-6.25,1],[1.12,1]]),"patina",{split:[0,0,.75],note:"\xD8 "+(r-12.5).toFixed(1)+" \xD7 2 mm \xB7 canto escalonado"}),g("limbo","Aro horario giratorio",xt([[i-7.25,-1],[i,-1],[i,1],[i-6,1],[i-6,0],[i-7.25,0]]),"laton",{split:[0,0,-.45],note:"\xD8 "+r+" mm \xB7 solape interior de 1,25 mm"});let{outline:b}=Sf(t,1.2,[i-1.8,i+.15],!1);y("meridiano","Arco meridiano",b,[],Dt,"patina",{place:fr(-Dt/2),split:[0,.7,0],note:"Placa de 4 mm con muescas para el disco y el eje"}),m("estilo","Eje polar",c+hn(3.4,(u-c)*.62)-.15),p()}else if(e==="vetro"){let b=t.inset,E=i-b,M=.22*r-b,S=-.58*r+b;y("placa","Placa del cuadrante",hr(-i,-.58*r,i,.22*r,.035*r),[[E,M],[-E,M],[E,S],[-E,S]].map(([Z,q])=>Bn(2.6,32,Z,q)),3,"cristal",{place:kn(0,0,-3),split:[0,0,.1],note:"Metacrilato de 3 mm, color a elegir"});let C=$s(cr(n).axis),A=Nu(1-C.z**2)/C.z,x=hn(3,1.9+.008*r),v=dn(9*f,3*x*A+2);if(!(C.z>0)||v>o*.8)throw RangeError("El estilo queda demasiado paralelo a la placa.");let R=8,N=Array.from({length:R+1},(Z,q)=>{let he=q/R;return[1+(x-1)*(1-he)**2.2,he*v]}),U=hn(2.4,1.5+.006*r),I=Array.from({length:15},(Z,q)=>{let he=-ut/2+Math.asin(1/U)+(ut-Math.asin(1/U))*q/14;return[q===14?0:U*xi(he),o+U*gi(he)]}),P=xt([[0,0],...N,...I]),O=P.attributes.position,z=new vn().setFromUnitVectors(new B(0,0,1),C),W=new B;for(let Z=0;Z<O.count;Z++){W.fromBufferAttribute(O,Z);let q=W.z;W.z=0,W.applyQuaternion(z);let he=q<v?-W.z/C.z*(1-q/v):0;W.addScaledVector(C,q+he),q===0&&(W.z=0),O.setXYZ(Z,W.x,W.y,W.z)}P.computeVertexNormals(),g("estilo","Estilo polar con nodo",P,"laton",{split:[0,0,1.1],note:"Varilla \xD8 2 mm \xB7 nodo \xD8 "+(2*U).toFixed(1)+" mm \xB7 base cortada a la pared"}),[[E,M],[-E,M],[E,S],[-E,S]].forEach(([Z,q],he)=>{g("separador-"+(he+1),"Separador de pared",xt([[1.7,0],[5,0],[5,9],[1.7,9]]),"acero",{place:kn(Z,q,-12.1),split:[0,0,-.7],note:"\xD8 10 \xD7 9 mm \xB7 paso M3. Cuatro iguales"}),g("embellecedor-"+(he+1),"Embellecedor",xt([[0,0],[5,0],[5,1.3],[4,2.2],[0,2.6]]),"laton",{place:kn(Z,q,.05),split:[0,0,.75],note:"\xD8 10 mm. Cuatro iguales"})}),t.floor=-.58*r-.2*r}else if(e==="subsolaris"){let b=n.shell||1.5,E=i+b,M=n.setting/2,S=fi(n.latitude,Jn(n.latitude,Yt(n.date||"2026-06-08"))),C=lf(S),A=S.j;g("pantalla","Pantalla recortada",sf(S,i,E),"vidrio",{split:[0,A*.35,.75],opacity:.34,note:"Radio interior "+i.toFixed(1)+" \xB7 pared "+b+" mm. El STL sirve de molde"});let x=E*C.height,v=E*C.radius,R=2*C.half+.16,N=new Ve().makeBasis(new B(1,0,0),$s(S.out),$s(S.pole));N.determinant()<0&&N.makeBasis(new B(-1,0,0),$s(S.out),$s(S.pole)),g("aro","Aro de la pantalla",xt([[v+.1,x-1.6],[v+3.6,x-1.6],[v+3.6,x+1.6],[v+.1,x+1.6]],R),"laton",{place:N.multiply(new Ve().makeRotationZ(ut/2+ut-R/2)),split:[0,A*.75,.2],note:"Secci\xF3n 3,5 \xD7 3,2 mm. Sigue el paralelo de invierno"});let U=dn(.02,(59-A*n.latitude)*Ke),I=E+.3,P=.86*i,O=dn(4,.05*r),z=.62*i,W=.74*i;t.floor=-P-O;let Z=-Math.acos(hn(1,(z+3.5)/(I+7))),q=wn(I+7,Z,U+.03,40),he=wn(I,-Math.acos(hn(1,(z-3.5)/I)),U+.03,40),se=Ks([...q,...he.reverse(),[z-3.5,-P-O],[z+3.5,-P-O]]).map(([j,te])=>[A*j,te]);y("mensula","M\xE9nsula de la pantalla",A<0?se.reverse():se,[],Dt,"patina",{place:fr(-Dt/2),frame:"world",split:[0,A*.55,-.3],note:"Placa de 4 mm. Sostiene el aro y encaja en la base"});let V=Zs(Dt+.3,7.3,0,A*z);y("base","Base de Lucida",Bn(W,144),[V,Bn(4.1,40)],O,"nogal",{place:kn(0,0,-P-O),frame:"world",split:[0,0,-.95],edge:O*.25});let $=M+5,k=dn(3.6,.055*r);g("columna","Columna del espejo",xt([[0,-P-O],[4,-P-O],[4,-P],[k+5,-P],[k+5,-P+1.6],...Js([[k+2.6,-P+3.2],[k,-P+.3*P],[k*.86,-.45*P],[k,-.2*P],[$-.6,-6.4]],7),[$,-5.8],[$,-4.6],[$-.7,-4.2],[$-.7,-3.6],[$,-3.2],[$,-.6],[$-.6,0],[M+.1,0],[M+.1,-1],[0,-1]]),"laton",{split:[0,0,-.2],frame:"world",note:"Torneada. Rebaje de 1 mm para enrasar el espejo"}),g("espejo","Espejo de primera superficie",Ys(0,M,-1,0),"espejo",{split:[0,0,.42],note:"\xD8 "+n.setting+" \xD7 1 mm"})}else if(e==="orbis"){let{top:b,mask:E}=t,M=(i-b)/l,S=dn(3.5,.05*r),C=.15,A=v=>i-M*v+C,x=b>i;g("bloque","Bloque \xF3ptico",xt([[0,0],[i,0],[b,l],[0,l]]),"vidrio",{split:[0,0,.6],opacity:.36,note:"Caras plana y pulida \xB7 \xEDndice "+n.setting}),g("difusor","Difusor con la escala",Ys(0,i,-2,0),"opalo",{split:[0,0,-.3],note:"Metacrilato opal de 2 mm"}),x||g("montura","Montura del diafragma",xt([[A(l-S),l-S],[A(l-S)+1.6,l-S],[A(l)+1.6,l-.4],[A(l)+1.2,l],[A(l),l]]),"laton",{split:[0,0,1.05],note:"Ajusta sobre el cono. No sobresale de la cara superior"}),g("diafragma",x?"Disco negro con orificio":"M\xE1scara con orificio",Ys(d/2,E,l,l+(x?.4:.1)),"negro",{split:[0,0,1.45],note:"Orificio \xD8 "+d+" mm \xB7 pel\xEDcula opaca"}),x?g("aro","Asiento del cono",xt([[A(0),0],[i+.05*r,0],[i+.05*r,3],[A(6)+1.2,6],[A(6),6]]),"laton",{split:[0,0,.2],note:"Centra el bloque sobre el difusor. El peso lo mantiene en su sitio"}):g("aro","Aro de retenci\xF3n",xt([[A(3),0],[i+.05*r,0],[i+.05*r,1.6],[i+.035*r,3],[A(3),3]]),"laton",{split:[0,0,.2],note:"Sujeta el bloque contra el difusor"}),_(i,[[i+.15,0],[i+.15,-2],[0,-2]],"peana")}else throw Error("Modelo desconocido");return h.floor=t.floor,h}var wf=n=>n.toFixed(2).replace(".",",");function Lo(n){let{R:e,D:t,b:i,L:r,H:s,inner:a,rim:o}=pi(n.model,n.size,n),l=c=>wf(c)+" mm";if(gt[n.model])return"Eje este\u2013oeste "+l(t)+" \xB7 eje norte\u2013sur "+l(2*Math.abs(qn(n).B))+" \xB7 estatura "+n.setting+" mm";switch(n.model){case"cielo":return"Radio interior "+l(e)+" \xB7 banda "+l(i)+" \xB7 \xD8 exterior "+l(2*o)+" \xB7 esfera \xD8 "+l(n.ball||5)+" a "+l(e*Math.tan(n.setting*Ke))+" del centro";case"chronos":return"Radio de lectura "+l(e)+" \xB7 banda "+l(i)+" \xB7 un minuto ocupa "+l(ut*e/720)+" \xB7 arco \xD8 "+l(2*o);case"polaris":return"Disco \xD8 "+l(t)+" \xB7 arco \xD8 "+l(2*o)+" \xB7 eje \xD8 2 mm \xB7 juego radial del aro 0,25 mm";case"vetro":return"Placa "+t+" \xD7 "+(.8*t).toFixed(1).replace(".",",")+" \xD7 3 mm \xB7 punta del estilo desde la cruz: derecha, arriba y fuera "+cr(n).axis.map(c=>wf(c*r)).join(" / ")+" mm";case"subsolaris":return"Radio interior "+l(e)+" \xB7 pared "+l(n.shell||1.5)+" \xB7 espejo \xD8 "+l(n.setting);case"orbis":return"\xD8 de base "+l(t)+" \xB7 altura "+l(s)+" \xB7 \xD8 superior "+l(2*pi(n.model,n.size,n).top)+" \xB7 orificio \xD8 "+l(n.aperture||1.2)}}var qv={laton:"Lat\xF3n",patina:"Lat\xF3n patinado",acero:"Acero inoxidable",nogal:"Nogal o PETG",vidrio:"Metacrilato",cristal:"Metacrilato de color",espejo:"Espejo de primera cara",negro:"Pel\xEDcula opaca",opalo:"Metacrilato opal",piedra:"Piedra u hormig\xF3n",oro:"Lat\xF3n pulido"};function zu(n){let e=[];for(let t of Fu(n)){if(t.context){t.geo.dispose(),t.print.dispose();continue}let i=t.name.replace(/-(izquierd[ao]|derech[ao]|\d+)$/,""),r=e.find(a=>a.id===i);if(r){r.qty++,t.geo.dispose(),t.print.dispose();continue}t.print.computeBoundingBox();let s=t.print.boundingBox.getSize(new B).toArray();e.push({id:i,qty:1,label:t.label,material:qv[t.material],size:s,note:t.note,contour:t.contour,geo:t.print}),t.geo.dispose()}return e}var Xv=n=>"M"+n.map(([e,t])=>+e.toFixed(3)+" "+ +(-t).toFixed(3)).join("L")+"Z";function Ou({outline:n,holes:e}){let t=n.map(l=>l[0]),i=n.map(l=>-l[1]),r=hn(...t)-2,s=hn(...i)-2,a=dn(...t)-r+2,o=dn(...i)-s+2;return'<svg xmlns="http://www.w3.org/2000/svg" width="'+a.toFixed(3)+'mm" height="'+o.toFixed(3)+'mm" viewBox="'+[r,s,a,o].map(l=>l.toFixed(3)).join(" ")+'"><path fill="none" stroke="#d00000" stroke-width=".1" d="'+[n,...e].map(Xv).join("")+'"/></svg>'}function Ef(n,e){let t={},i=new ur,r=zu(n);for(let s of r){let{min:a}=(s.geo.computeBoundingBox(),s.geo.boundingBox);s.geo.translate(-a.x,-a.y,-a.z),t["piezas/"+s.id+".stl"]=i.parse(new Ye(s.geo),{binary:!0}).buffer,s.geo.dispose(),s.contour&&(t["corte/"+s.id+".svg"]=Ou(s.contour))}for(let[s,a]of Object.entries(xf(n,e)))t[(s.endsWith(".svg")?"escalas/":"")+s]=a;return t["piezas.csv"]=`pieza;cantidad;material;ancho_mm;fondo_mm;alto_mm;nota
`+r.map(s=>[s.label,s.qty,s.material,...s.size.map(a=>a.toFixed(2)),s.note].join(";")).join(`
`),t["proyecto.json"]=JSON.stringify(n,null,2),t["montaje.txt"]=Po(n,Di(n),Lo(n),r),t}var Do=class extends Wr{constructor(){super();let e=new Qt;e.deleteAttribute("uv");let t=new rr({side:zt}),i=new rr,r=new go(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Ye(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Ye(e,i);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new Ye(e,i);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new Ye(e,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Ye(e,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let u=new Ye(e,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let d=new Ye(e,i);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);let h=new Ye(e,os(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);let f=new Ye(e,os(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new Ye(e,os(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let y=new Ye(e,os(43));y.position.set(-.462,8.89,14.52),y.scale.set(4.38,5.441,.088),this.add(y);let m=new Ye(e,os(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let p=new Ye(e,os(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function os(n){let e=new _n;return e.color.setScalar(n),e}var jv={lat\u00F3n:{laton:14263634,patina:2053971,oro:15779444},acero:{laton:12832466,patina:3425615,oro:15318376},cobre:{laton:13992792,patina:2639450,oro:15841671}},Yv={laton:{color:14263634,metalness:.86,roughness:.3},patina:{color:2053971,metalness:.5,roughness:.42},oro:{color:15779444,metalness:.95,roughness:.16},acero:{color:14936554,metalness:.9,roughness:.22},nogal:{color:6041621,metalness:0,roughness:.82},vidrio:{color:8833988,metalness:0,roughness:.05},cristal:{color:1000005,metalness:.1,roughness:.16},espejo:{color:16185588,metalness:1,roughness:.04},negro:{color:1317919,metalness:0,roughness:.7},opalo:{color:15986140,metalness:0,roughness:.8},piedra:{color:14867661,metalness:0,roughness:.92},suelo:{color:13219986,metalness:0,roughness:.95},muro:{color:13022352,metalness:0,roughness:.97},barro:{color:12152650,metalness:.04,roughness:.62}};function fn(n,e="lat\xF3n",t={}){let{opacity:i=1,...r}=t,s=new rr({...Yv[n],...r}),a=jv[e]?.[n];return a!==void 0&&r.color===void 0&&s.color.set(a),i<1&&Object.assign(s,{transparent:!0,opacity:i,depthWrite:!1,side:$t}),s}function Fi(n,e,{shadow:t=!0}={}){let i=new Ye(n.index?vf(n,.62):n,e);return i.castShadow=t&&!e.transparent,i.receiveShadow=!e.transparent,i}function Af(n,e,t=2048){let i=Math.min(26,t/Math.max(n.w,n.h)),r=document.createElement("canvas");r.width=Math.max(2,Math.round(n.w*i)),r.height=Math.max(2,Math.round(n.h*i));let s=r.getContext("2d");s.scale(r.width/n.w,r.height/n.h);let a=Math.max(n.w>n.h*4?.2:n.h/(n.bold?330:480),1.1/i),o=c=>{s.beginPath(),c.forEach(([u,d],h)=>h?s.lineTo(u,d):s.moveTo(u,d))};for(let c of n.fills||[])o(c),s.fillStyle=e.land,s.fill();s.lineJoin=s.lineCap="round";for(let{points:c,type:u,rim:d}of n.paths)o(c),s.lineWidth=a*[1,1.7,.75][u],s.strokeStyle=d?e.rim:[e.line,e.strong,e.map][u],s.stroke();s.textAlign="center",s.textBaseline="middle";for(let{x:c,y:u,t:d,size:h,rot:f,rim:g,basis:y}of n.texts)s.save(),s.translate(c,u),y?s.transform(...y,0,0):f&&s.rotate(f*Math.PI/180),s.font="600 "+h+'px Georgia,"DejaVu Serif",serif',s.fillStyle=g?e.rim:e.text,s.fillText(d,0,h*.04),s.restore();let l=new tr(r);return l.colorSpace=Gt,l.anisotropy=8,new _n({map:l,transparent:!0,depthWrite:!1,side:$t,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}function Uo(n,e,t=!1){let i=new wt,r=n*.05,s=Fi(new jr(n,n*1.012,r,144).rotateX(Math.PI/2).translate(0,0,e-r/2),fn("suelo"),{shadow:!1});s.receiveShadow=!0,i.add(s);let a=document.createElement("canvas");a.width=a.height=1536;let o=a.getContext("2d");o.translate(768,768),o.scale(768,768),o.strokeStyle="#5a4a2e",o.fillStyle="#4b3d25";let l=(d,h,f=1)=>{o.globalAlpha=f,o.lineWidth=h,o.beginPath(),o.arc(0,0,d,0,7),o.stroke(),o.globalAlpha=1};if(t){o.strokeStyle="#6d5d3f";for(let d=1;d<9;d++){let h=d*.108;l(h,.0035,.34);let f=6+d*5;for(let g=0;g<f;g++){let y=(g+d%2/2)*2*Math.PI/f;o.globalAlpha=.3,o.lineWidth=.003,o.beginPath(),o.moveTo(h*Math.sin(y),-h*Math.cos(y)),o.lineTo((h+.108)*Math.sin(y),-(h+.108)*Math.cos(y)),o.stroke()}}o.globalAlpha=1}l(.975,.004),l(.875,.003);for(let d=0;d<72;d++){let h=d*Math.PI/36,f=d%18===0?0:d%6===0?.05:.026;o.lineWidth=d%6?.0025:.005,o.beginPath(),o.moveTo(.875*Math.sin(h),-.875*Math.cos(h)),o.lineTo((.875+f)*Math.sin(h),-(.875+f)*Math.cos(h)),o.stroke()}o.font='600 .085px Georgia,"DejaVu Serif",serif',o.textAlign="center",o.textBaseline="middle",["N","E","S","O"].forEach((d,h)=>{let f=h*Math.PI/2;o.fillStyle=h?"#4b3d25":"#a4421f",o.save(),o.scale(1/100,1/100),o.font='600 8.5px Georgia,"DejaVu Serif",serif',o.fillText(d,92.7*Math.sin(f),-92.7*Math.cos(f)+.4),o.restore()});let c=new tr(a);c.colorSpace=Gt,c.anisotropy=8;let u=new Ye(new Fn(2*n,2*n),new _n({map:c,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));return u.position.z=e+n*6e-4,i.add(u),i}function Tf(n,e,t){let i=new po(16643298,6258566,t?.3:1.9),r=new Jr(16773330,3.4),s=new Jr(12574180,.55),a=new Jr(15134448,0);if(n.add(i,r,r.target,s,s.target,a,a.target),t){e.shadowMap.enabled=!0,e.shadowMap.type=hu,e.toneMapping=fu,e.toneMappingExposure=1.02;let o=new Gr(e);n.environment=o.fromScene(new Do,.04).texture,o.dispose(),n.environmentIntensity=.42,n.environmentRotation.set(Math.PI/2,0,0),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.radius=2.2}return(o,l,c,u=!1)=>{let d=o&&o.z>-.02;r.intensity=d?3.4:.5,r.castShadow=t&&!!d;let h=d?o:new B(-.4,-.6,.7).normalize();r.target.position.copy(l),r.position.copy(l).addScaledVector(h,c*3),Object.assign(r.shadow.camera,{left:-c,right:c,top:c,bottom:-c,near:c*.2,far:c*6}),r.shadow.camera.updateProjectionMatrix(),r.shadow.normalBias=c*.0012,r.shadow.bias=-4e-4,a.intensity=u?1.5:0,a.target.position.copy(l),a.position.copy(l).addScaledVector(h,-c*3),s.target.position.copy(l),s.position.copy(l).add(new B(c*2,-c*2.4,c*1.6))}}function ls(n){n.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.map?.dispose(),e.material.dispose())}),n.clear()}var Bu;function Qs(){return!Bu&&typeof coast=="string"&&(Bu=pf(coast)),Bu||[]}var ku={line:"#e8f0df",strong:"#ffd48a",map:"#8fc3b9",text:"#fff6df",rim:"#2b1b08",land:"#3d8379"},No={line:"#33291a",strong:"#8c3b17",map:"#5f7f78",text:"#1f2a26",rim:"#2b1b08",land:"#c9b98f"},Zv={cielo:No,chronos:No,polaris:ku,vetro:{...ku,text:"#ffffff",line:"#ffffff"},subsolaris:{...ku,map:"#a9d8ce"},orbis:{...No,line:"#1c1c18",map:"#3f6f67"},patio:No};function Jv(n){let e=u=>u.map(d=>d*n),t=u=>u.map(e),i=[],r=(u,d)=>i.push(Fi(u,fn("barro","",{color:d}),{}));r(as(t([[0,0,.47,.05,.05],[0,0,.485,.088,.062],[0,0,.53,.094,.066],[0,0,.6,.08,.057],[0,0,.68,.09,.062],[0,0,.75,.104,.066],[0,0,.8,.1,.058],[0,0,.826,.062,.044],[0,0,.838,.034,.034]]),36),15853263);for(let u of[-1,1])r(as(t([[u*.05,0,.5,.05,.056],[u*.051,0,.42,.05,.056],[u*.052,.003,.28,.036,.041],[u*.053,-.006,.19,.034,.04],[u*.054,-.004,.06,.027,.032],[u*.054,-.004,.035,.028,.034]])),3099994),r(new Yr(1,28,18).scale(.031*n,.071*n,.03*n).translate(u*.055*n,.028*n,.022*n),5977120),r(as(t([[u*.094,0,.785,.03,.032],[u*.122,.004,.84,.029,.03],[u*.122,.012,.93,.024,.025]])),15853263),r(as(t([[u*.122,.012,.92,.021,.022],[u*.1,.014,1,.019,.02],[u*.048,.012,1.09,.015,.016],[u*.016,.01,1.135,.014,.017],[u*.007,.01,1.18,.008,.013]])),14723463);return r(as(t([[0,.002,.82,.03,.031],[0,.004,.87,.026,.028]])),14723463),r(new Yr(1,32,24).scale(.047*n,.058*n,.068*n).translate(0,.006*n,.925*n),14723463),r(new Yr(1,32,20,0,2*Math.PI,0,1.75).rotateX(Math.PI/2+.42).scale(.0515*n,.0625*n,.071*n).translate(0,.0015*n,.93*n),3811872),i}function Cf(n,e,t){let i=n.model,{R:r,D:s,b:a}=t,o=gf(n,e,Qs()),l=Zv[i],c=i==="cielo"||i==="chronos",u=Af(o,l,c?8192:2048),d;if(c){let g=[],y=[],m=[],p=i==="cielo"?2*Math.PI:Math.PI;for(let w=0;w<=144;w++){let _=(w/144-.5)*p;for(let b of[-1,1])g.push(...Bt(r-.05,_,b*a/2)),y.push(w/144,(b+1)/2)}for(let w=0;w<144;w++){let _=2*w;m.push(_,_+1,_+3,_,_+3,_+2)}d=new Et,d.setAttribute("position",new rt(g,3)),d.setAttribute("uv",new rt(y,2)),d.setIndex(m)}else i==="subsolaris"?d=af(fi(n.latitude,Jn(n.latitude,Yt(n.date||"2026-06-08"))),r-.06):(d=new Fn(o.w,o.h),i==="vetro"?d.translate(0,.22*s-o.h/2,.05):i==="polaris"?(e<0&&d.rotateY(Math.PI),d.translate(0,0,e*1.04)):d.translate(0,0,i==="patio"?s*4e-4:.03));let h=new Ye(d,u);return h.renderOrder=i==="subsolaris"?3:1,h}function Rf(n,e,t,i){let r=new wt,s=new wt,a=new wt,o=new wt;e.add(r,s,a,o);let l=document.createElement("canvas");l.className="tracing",n.after(l);let c=l.getContext("2d"),u=new B,d,h,f,g,y=[],m=new Nn;function p(E){d=E;for(let O of[r,s,a,o])O.visible=!!E;if(!E){l.hidden=!0;return}l.hidden=!1;let{s:M,r:S,explode:C,mounted:A}=E,x=M.model,v=S.m,R=v.D;r.quaternion.identity(),A&&r.quaternion.setFromRotationMatrix(new Ve().makeBasis(...Hs(M).map(O=>new B(...O))));let N=[x,M.size,M.setting,M.latitude,M.band,M.depth,M.styleLength,M.ball,M.shell,M.aperture,M.finish,M.hour,M.mount,M.gnomon,M.shape,M.longitude,M.hour==="civil"&&M.zone,M.hour==="civil"&&ei(M),S.side,M.date?.slice(0,4)].join("/");if(N!==h){for(let z of[r,s,a,o])ls(z);h=f=null,g=null;let O=Fu(M);y=[];for(let z of O){z.print.dispose();let W=Fi(z.geo,fn(z.material,M.finish,{opacity:z.opacity}));W.name=z.name,W.userData={...z,geo:null,print:null},z.opacity<1&&(W.renderOrder=2),x==="orbis"&&["diafragma","montura"].includes(z.name)&&(W.castShadow=!1),(z.frame==="world"?s:r).add(W),y.push(W)}if(x==="patio"&&a.add(...Jv(M.setting/1.18)),x==="vetro"){let z=Fi(ss(hr(-2.4*R,-1.5*R,2.4*R,1.2*R,.01*R),[],.05*R,.006*R).translate(0,0,-12.1-.05*R),fn("muro"));z.castShadow=!1,z.name="muro",z.userData={context:!0},r.add(z)}else{let z=0,W=new B;for(let Z of s.children){Z.geometry.computeBoundingBox();let q=Z.geometry.boundingBox;z=Math.max(z,q.max.x,q.max.y,-q.min.x,-q.min.y),W.copy(q.max)}o.add(...Uo(x==="patio"?R*.625:Math.max(z*1.5,v.R*1.32),O.floor,x==="patio").children)}h=N}let U=[N,M.division,M.map,M.seasons,M.longitude,S.face,M.hour==="civil"?M.date+M.zone:"",Qs().length].join("/");U!==f&&(g&&(g.parent?.remove(g),ls(new wt().add(g))),g=Cf(M,S.face,v),x==="polaris"&&g.add(Cf(M,-S.face,v)),(x==="patio"?s:r).add(g),f=U);let I=!A;for(let O of y)O.position.set(...O.userData.split).multiplyScalar(C?v.R*.62:0),O.visible=(C||!O.userData.spare)&&!(I&&O.userData.frame==="world"&&x!=="patio"&&x!=="subsolaris"&&x!=="orbis"||C&&O.userData.context);for(let O of r.children)O.userData.context&&(O.visible=A&&!C);g.visible=!C,o.visible=A&&!C,a.visible=x==="patio"&&!C,S.foot&&a.position.set(...S.foot),e.updateMatrixWorld(!0),m.makeEmpty();let P=(O,z)=>{O.visible&&z(O)};for(let O of y)P(O,()=>m.expandByObject(O));a.visible&&(m.expandByObject(a),m.expandByPoint(new B(-.58*R,-.58*R,0)),m.expandByPoint(new B(.58*R,.58*R,0))),i(m,S.active||S.dir[2]>0?new B(...S.src).applyQuaternion(r.quaternion):null,x==="polaris")}function w(){let E=[];for(let M of[...y,...a.visible?a.children:[]])if(M.visible){M.geometry.boundingBox||M.geometry.computeBoundingBox();let{min:S,max:C}=M.geometry.boundingBox;for(let A=0;A<8;A++)E.push(new B(A&1?S.x:C.x,A&2?S.y:C.y,A&4?S.z:C.z).applyMatrix4(M.matrixWorld))}if(a.visible)for(let M=0;M<24;M++)E.push(new B(...Bt(d.r.m.D*.6,M*Math.PI/12)));return E}function _(E,M,S,C,A=c,x=l){if(!d)return;let{s:v,r:R,explode:N,rays:U}=d,I=v.model,{D:P,b:O}=R.m;A===c&&((x.width!==n.width||x.height!==n.height)&&(x.width=n.width,x.height=n.height),A.setTransform(S,0,0,S,0,0),A.clearRect(0,0,E,M));let z=A,W=r.quaternion,Z=k=>(u.set(...k).applyQuaternion(W).project(C),[(1+u.x)*E/2,(1-u.y)*M/2]),q=(k,j,te,ne=[])=>{z.beginPath(),k.forEach((Q,oe)=>{let[J,D]=Z(Q);oe?z.lineTo(J,D):z.moveTo(J,D)}),z.lineCap="round",z.setLineDash(ne),z.lineWidth=te,z.strokeStyle=j,z.stroke(),z.setLineDash([])};if(N)return b(z,E,M,C);if(I==="orbis"){let k=C.getWorldDirection(new B).negate().applyQuaternion(W.clone().invert()),j=Math.atan2(k.x,k.y),te=-k.z/Math.hypot(k.x,k.y)*(R.m.R-R.m.top)/R.m.H;if(Math.abs(te)<1)for(let ne of[-1,1]){let Q=j+ne*Math.acos(te);q([Bt(R.m.R,Q),Bt(R.m.top,Q,R.m.H)],"#e9fffa8c",1.4*Math.max(1,Math.min(E,M)/420))}}if(!R.active)return;if(I==="orbis"&&v.shape==="ancho arriba"){z.beginPath();for(let k=0;k<=48;k++){let j=k*Math.PI/24,[te,ne]=Z([R.hit[0]+R.m.mask*Math.cos(j),R.hit[1]+R.m.mask*Math.sin(j),.05]);k?z.lineTo(te,ne):z.moveTo(te,ne)}z.fillStyle="#10191cb0",z.fill()}let he=I==="subsolaris"||I==="orbis",se=Math.max(1,Math.min(E,M)/420);if(t||(R.line?q(R.line,"#1a2224aa",3*se):(I==="chronos"||I==="cielo")&&q([[R.hit[0],R.hit[1],I==="chronos"?-O/2:R.hit[2]-1],[R.hit[0],R.hit[1],I==="chronos"?O/2:R.hit[2]+1]],"#1a2224bb",3*se)),R.foot&&q([R.foot,R.target],"#b5491f",1.6*se,[5*se,5*se]),U){let k=R.foot?[R.foot[0],R.foot[1],v.setting]:R.shadowSource||R.origin,j=k.map((oe,J)=>oe+R.src[J]*P*(I==="patio"?.3:.7)),te=Z(j),ne=Z(k),Q=z.createLinearGradient(...te,...ne);Q.addColorStop(0,"#ffd98200"),Q.addColorStop(.45,"#ffd982"),Q.addColorStop(1,"#fff0c2"),q([j,k],Q,2*se),q([k,R.foot?R.target:R.hit],he?"#fff3b8":"#ffd98299",(he?2:1.4)*se,he?[]:[4*se,5*se])}let[V,$]=Z(R.foot?R.target:R.hit);if(he){let k=Math.max(5*se,R.footprint*E/(C.right-C.left)),j=z.createRadialGradient(V,$,0,V,$,k*2.6);j.addColorStop(0,"#fffdf0"),j.addColorStop(.3,"#ffe59ad0"),j.addColorStop(1,"#ffc54a00"),z.fillStyle=j,z.beginPath(),z.arc(V,$,k*2.6,0,7),z.fill()}else z.lineWidth=3.4*se,z.strokeStyle="#1b2320aa",z.beginPath(),z.arc(V,$,6*se,0,7),z.stroke(),z.lineWidth=1.9*se,z.strokeStyle="#ffd77f",z.stroke()}function b(E,M,S,C){let A=M<500?10.5:13,x=[];for(let v of y){if(!v.visible)continue;let R=v.name.replace(/-(izquierd[ao]|derech[ao]|\d+)$/,"");if(x.some(U=>U.id===R))continue;v.geometry.computeBoundingSphere();let N=v.geometry.boundingSphere.center.clone().applyMatrix4(v.matrixWorld).project(C);x.push({id:R,label:v.userData.label,x:(1+N.x)*M/2,y:(1-N.y)*S/2})}E.textBaseline="middle",E.font="600 "+A+"px system-ui",x.forEach((v,R)=>{for(let N of x.slice(0,R))Math.hypot(N.x-v.x,N.y-v.y)<A*2&&(v.x=N.x+A*2.1);E.beginPath(),E.arc(v.x,v.y,A*.9,0,7),E.fillStyle="#f3cd8a",E.fill(),E.lineWidth=1.5,E.strokeStyle="#12262a",E.stroke(),E.fillStyle="#182a2c",E.textAlign="center",E.fillText(R+1,v.x,v.y+.5)}),E.textAlign="left",E.lineWidth=3,E.strokeStyle="#0f2024",x.forEach((v,R)=>{let N=S-14-(x.length-1-R)*A*1.42;E.strokeText(R+1+"  "+v.label,12,N),E.fillStyle="#fbe6bd",E.fillText(R+1+"  "+v.label,12,N)})}return{set:p,render:_,corners:w}}globalThis.solarTouch=function(n){if(n.dataset.gestures)return;n.dataset.gestures="ready",n.style.touchAction="pan-y",n.style.webkitTouchCallout="none";let e=new Map,t,i=!1,r=!1,s;function a(c,u){n.dispatchEvent(new PointerEvent(c,{pointerId:u.pointerId,pointerType:"touch",clientX:u.clientX,clientY:u.clientY,buttons:c==="pointerdown"?1:0,bubbles:!0}))}function o(){if(clearTimeout(t),!(r||!e.size||!n.isConnected)){i||(s=n.style.outline,n.style.outline="3px solid #d79a45",n.style.outlineOffset="-3px",i=!0);for(let c of e.values())c.sent||(c.sent=!0,a("pointerdown",c.start))}}function l(c){if(c.pointerType!=="touch"||!c.isTrusted)return;let u=c.pointerId,d=e.get(u);if(c.type==="pointerdown"){c.stopImmediatePropagation(),e.set(u,{start:c}),e.size===1?(n.classList.add("touchPending"),t=setTimeout(o,350)):e.size===2&&o();return}if((!d||!d.sent)&&c.stopImmediatePropagation(),!!d){if(c.type==="pointermove"){if(!i&&Math.hypot(c.clientX-d.start.clientX,c.clientY-d.start.clientY)>7){if(!r&&Math.abs(c.clientX-d.start.clientX)>1.4*Math.abs(c.clientY-d.start.clientY)){o();return}clearTimeout(t),n.classList.remove("touchPending"),r=!0}return}clearTimeout(t),!i&&!r&&c.type==="pointerup"&&(a("pointerdown",d.start),a("pointerup",c)),e.delete(u),e.size||(n.classList.remove("touchPending"),i&&(n.style.outline=s),i=r=!1)}}for(let c of["pointerdown","pointermove","pointerup","pointercancel"])n.addEventListener(c,l,!0);n.addEventListener("touchmove",c=>{i&&c.cancelable&&c.preventDefault()},{passive:!1}),n.addEventListener("contextmenu",c=>c.preventDefault()),window.addEventListener("blur",()=>{clearTimeout(t);for(let c of e.values())c.sent&&a("pointercancel",c.start);e.clear(),i&&(n.style.outline=s),n.classList.remove("touchPending"),i=r=!1})};globalThis.solarFrame=function(n,e,t,i,r=1.12){return Math.max(1,i,t*e/Math.max(1,n))*r};globalThis.solarCamera=function(n,e,t,{min:i=.32,max:r=8,low:s=-1.5,high:a=1.5,joint:o,home:l,begin:c,drag:u,finish:d,interrupt:h,pan:f=!0,anchor:g,direction:y=1}={}){let m=(se,V,$)=>Math.max(V,Math.min(se,$)),p=e.active,w=!1,_,b,E,M=0,S=0,C,A=()=>document.getElementById("pan")?.getAttribute("aria-pressed")==="true",x=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function v(){M||(M=requestAnimationFrame(()=>{M=0,t()}))}function R(se,V){if(!f)return;let $=n.clientWidth,k=n.clientHeight;e.panX=m(e.panX+se,-$*.95,$*.95),e.panY=m(e.panY+V,-k*.95,k*.95)}function N(se,V,$){let k=n.getBoundingClientRect(),j=m(se,i,r),te=j/e.magnify,[ne,Q]=g?.()||[k.width/2,k.height/2];R((V-k.left-ne-e.panX)*(1-te),($-k.top-Q-e.panY)*(1-te)),e.magnify=j}function U(){clearTimeout(C),cancelAnimationFrame(S),S=0,e.wheeling=!1}e.cancelCamera=U;function I(){let[se,V]=p.values();return{x:(se.x+V.x)/2,y:(se.y+V.y)/2,d:Math.hypot(se.x-V.x,se.y-V.y)}}function P(){E!=null&&d?.(E),E=null}function O(){U(),P(),w=!1,p.clear(),b=_=null,n.style.cursor=A()?"move":"grab",v()}globalThis.solarTouch(n),n.style.cursor="grab",n.addEventListener("pointerdown",se=>{if(!(se.button===2||p.size>=2)){if(U(),h?.(),se.pointerType!=="touch"&&n.setPointerCapture(se.pointerId),p.set(se.pointerId,{x:se.clientX,y:se.clientY}),n.style.cursor="grabbing",p.size===2){w=!0,_=b=null,P(),n.dispatchEvent(new Event("panning"));return}_={x:se.clientX,y:se.clientY,t:se.timeStamp,button:se.button},!A()&&se.button===0&&(E=c?.(se))}}),n.addEventListener("pointermove",se=>{let V=p.get(se.pointerId);if(!V)return;let $=p.size===2?I():null,k=se.clientX,j=se.clientY,te=k-V.x,ne=j-V.y;if(p.set(se.pointerId,{x:k,y:j}),w){if(!$)return;let Q=I();R(Q.x-$.x,Q.y-$.y),$.d>=10&&Q.d>=10&&N(e.magnify*Q.d/$.d,Q.x,Q.y)}else{if(!_)return;Math.hypot(k-_.x,j-_.y)>5&&(_.moved=!0,b=null);let Q=A()||_.button===1,oe=Q?null:o?.();if(E!=null&&!Q){u?.(E,te,ne,se);return}if(oe&&oe!=="camera"){let J=document.querySelector('[data-joint="'+oe+'"]');J&&(J.value=String(+J.value+(te-ne)*.5),J.dispatchEvent(new Event("input",{bubbles:!0})))}else if(f&&(Q||se.shiftKey||e.fixed))n.dispatchEvent(new Event("panning")),R(te,ne);else{let J=2*Math.PI/Math.max(240,n.clientHeight);e.yaw-=y*te*J,e.pitch=m(e.pitch+ne*J,s,a)}}v()});function z(se){p.delete(se.pointerId)&&(!w&&_&&!_.moved&&_.button===0&&se.type==="pointerup"&&se.timeStamp-_.t<260&&Math.hypot(se.clientX-_.x,se.clientY-_.y)<7?b&&se.timeStamp-b.t<320&&Math.hypot(_.x-b.x,_.y-b.y)<24?(l?.(),b=null):b=_:b=null,_=null,P(),p.size||(w=!1,n.style.cursor=A()?"move":"grab"),v())}for(let se of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(se,z);window.addEventListener("blur",O);let W,Z,q;function he(){let se=Math.log(W/e.magnify),V=x()||Math.abs(se)<.002;N(V?W:e.magnify*Math.exp(.46*se),Z,q),S=V?0:requestAnimationFrame(he),t()}return n.addEventListener("wheel",se=>{if(se.preventDefault(),p.size)return;h?.();let V=se.deltaY*(se.deltaMode===1?16:se.deltaMode===2?n.clientHeight:1);W=m((S?W:e.magnify)*Math.exp(-m(V,-300,300)*.0015),i,r),Z=se.clientX,q=se.clientY,S||(S=requestAnimationFrame(he)),e.wheeling=!0,clearTimeout(C),C=setTimeout(()=>{e.wheeling=!1,v()},160)},{passive:!1}),window.ResizeObserver?(e.observer=new ResizeObserver(v),e.observer.observe(n)):window.addEventListener("resize",v),e};function Pf(n){let e=n.getContext("2d");if(!e)throw Error("Canvas 2D no disponible");let t=new WeakMap,i=document.createElement("canvas"),r=i.getContext("2d"),s=1,a,o;function l(u){if(!u)return null;let d=t.get(u);if(!d||d.version!==u.version){let{width:h,height:f}=u.image,g=u.image.getContext("2d").getImageData(0,0,h,f).data;d={w:h,h:f,pixels:g,version:u.version},t.set(u,d)}return d}function c(u,d){let h=n.width*n.height<=42e4?2:1,f=n.width*h,g=n.height*h;(!a||a.width!==f||a.height!==g)&&(a=e.createImageData(f,g),o=new Float32Array(f*g)),o.fill(1/0);let y=a.data;y.fill(0),d.updateMatrixWorld(),u.updateMatrixWorld();let m=new Ve().multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),p=new B(-.5,-.4,.77).normalize(),w=[];u.traverseVisible(_=>{_.isMesh&&w.push(_)}),w.sort((_,b)=>_.renderOrder-b.renderOrder||_.material.transparent-b.material.transparent),w.forEach(_=>{let{geometry:b,material:E}=_,{position:M,uv:S}=b.attributes,C=b.index?.array,A=new Ve().multiplyMatrices(m,_.matrixWorld),x=l(E.map),v=[];for(let O=0;O<M.count;O++){let z=new B().fromBufferAttribute(M,O).applyMatrix4(A);v.push({x:(z.x+1)*f/2,y:(1-z.y)*g/2,z:z.z,u:S?.getX(O)??0,v:1-(S?.getY(O)??0)})}let R=E.color.clone().convertLinearToSRGB(),N=[R.r*255,R.g*255,R.b*255],U=new B,I=new B,P=new B;for(let O=0;O<(C?.length??M.count);O+=3){let z=C?C[O]:O,W=C?C[O+1]:O+1,Z=C?C[O+2]:O+2,q=v[z],he=v[W],se=v[Z],V=he.x-q.x,$=he.y-q.y,k=se.x-q.x,j=se.y-q.y,te=V*j-k*$;if(Math.abs(te)<1e-6)continue;let ne=Math.max(0,Math.floor(Math.min(q.x,he.x,se.x))),Q=Math.min(f,Math.ceil(Math.max(q.x,he.x,se.x))),oe=Math.max(0,Math.floor(Math.min(q.y,he.y,se.y))),J=Math.min(g,Math.ceil(Math.max(q.y,he.y,se.y))),D=1;if(!x&&E.isMeshStandardMaterial){U.fromBufferAttribute(M,z),I.fromBufferAttribute(M,W),P.fromBufferAttribute(M,Z);let ce=I.sub(U).cross(P.sub(U)).transformDirection(_.matrixWorld);D=.62+.55*Math.max(0,ce.dot(p))+.1*ce.z}for(let ce=oe;ce<J;ce++)for(let fe=ne;fe<Q;fe++){let de=fe+.5-q.x,pe=ce+.5-q.y,Se=(de*j-pe*k)/te,Me=(pe*V-de*$)/te;if(Se<0||Me<0||Se+Me>1)continue;let F=q.z+Se*(he.z-q.z)+Me*(se.z-q.z),T=ce*f+fe;if(F>=o[T])continue;let Y=4*T;if(x){let re=Math.min(x.w-1,Math.floor(x.w*(q.u+Se*(he.u-q.u)+Me*(se.u-q.u)))),le=Math.min(x.h-1,Math.floor(x.h*(q.v+Se*(he.v-q.v)+Me*(se.v-q.v)))),ae=4*(re+x.w*le),Pe=x.pixels[ae+3]/255;if(!Pe)continue;for(let ve=0;ve<3;ve++)y[Y+ve]=x.pixels[ae+ve]*Pe+y[Y+ve]*(1-Pe);y[Y+3]=Math.max(y[Y+3],Math.round(255*Pe)),E.depthWrite&&(o[T]=F);continue}else if(E.opacity<1){let re=E.opacity;for(let le=0;le<3;le++)y[Y+le]=N[le]*D*re+y[Y+le]*(1-re);y[Y+3]=Math.max(y[Y+3],Math.round(255*re));continue}else for(let re=0;re<3;re++)y[Y+re]=N[re]*D;y[Y+3]=Math.round(255*E.opacity),o[T]=F}}}),h===1?e.putImageData(a,0,0):((i.width!==f||i.height!==g)&&(i.width=f,i.height=g),r.putImageData(a,0,0),e.clearRect(0,0,n.width,n.height),e.drawImage(i,0,0,n.width,n.height))}return{render:c,setPixelRatio(u){s=u},setSize(u,d){n.width=Math.floor(u*s),n.height=Math.floor(d*s)}}}function Fo(n,e){let{p:t,aperture:i}=n,r=[],s=(o,l,c)=>r.push([o,-c/2,l,c]),a=(o,l,c,u)=>{for(let d=Math.floor(o/t)-1;d<=Math.ceil(l/t)+1;d++){let h=(d+c)*t,f=Math.max(o,h-t/4),g=Math.min(l,h+t/4);g-f>1e-8&&s(f,g-f,u)}};if(e)a(-16,10,0,i),s(13.8,.4,i);else{a(-15,-3,-.25,10),a(-3,9,.25,10),s(12,4,10);for(let o of[14-t/4,14+t/4])r.push([o-.05,5,.1,1.5],[o-.05,-6.5,.1,1.5])}return r}function If(n,e){let{width:t,height:i}=n,r=Fo(n,e).map(([s,a,o,l])=>"M"+s+" "+a+"h"+o+"v"+l+"h-"+o+"Z").join(" ");return Df(t,i,'<path fill-rule="evenodd" d="M-18 '+-i/2+"h36v"+i+"h-36Z "+r+'"/>')}function Df(n,e,t){return'<svg xmlns="http://www.w3.org/2000/svg" width="'+n+'mm" height="'+e+'mm" viewBox="'+[-n/2,-e/2,n,e].join(" ")+'">'+t+"</svg>"}function Vu(n=5){let e='<circle r="39.9" fill="none" stroke="black" stroke-width=".15"/>';for(let t=0;t<288;t+=n/5){let i=(12+Math.floor(t/12))%24;e+='<g transform="rotate('+t*1.25+')"><path d="M0 32v'+(t%12===0?3.5:t%6===0?2.4:1.3)+'" stroke="black" stroke-width=".18"/>',t%12===0&&(e+='<text y="38.6" font-family="sans-serif" font-size="3" text-anchor="middle">'+i+"</text>"),e+="</g>"}return Df(80,80,e+'<circle r="31.6" stroke="black" stroke-width=".1" fill="none"/>')}function zo(n){let e=n*Math.PI/180,{sin:t,cos:i,max:r,min:s,abs:a}=Math,o=34,l=-o*i(e)-9,c=4,u=5,d=v=>[v*t(e),-v*i(e)],h=o*t(e)+3,f=-o*t(e)-r(4,30*i(e)),g=(h+f)/2,y=(h-f)*.28,m=[d(-o),[f,l],[g-y,l],[g-y,l-u],[g+y,l-u],[g+y,l],[h,l],d(o)],p=[d(-o),[f,l],[h,l],d(o)],w=[0,1].map(v=>p.reduce((R,N)=>R+N[v]/4,0)),_=s(...p.map((v,R)=>{let N=p[(R+1)%4],U=N[0]-v[0],I=N[1]-v[1];return a(U*(w[1]-v[1])-I*(w[0]-v[0]))/Math.hypot(U,I)}))*.62,b=_>4?[Bn(_,40,...w)]:[],E=20,M=v=>new Ve().set(0,0,1,v-c/2,1,0,0,0,0,1,0,0,0,0,0,1),S=s(f,-30)-6,C=r(h,30)+6,A=[hr(-34,S,34,C,7),[-E,E].map(v=>Zs(c+.3,2*y+.3,v,g))],x=(v,R,N,U,I,P,O)=>({name:v,label:R,geo:ss(N,U,I,.4),contour:{outline:N,holes:U,thick:I},material:P,at:O});return{floor:l-u,angle:90-n,pieces:[x("cuna-costado","Costado de la cu\xF1a",m,b,c,"patina",[M(-E),M(E)]),x("cuna-base","Base de la cu\xF1a",...A,u,"nogal",[new Ve().makeTranslation(0,0,l-u)])]}}function Lf(n){let e=[[1.7,0],[n-.35,0],[n,.35],[n,2.65],[n-.35,3],[1.7,3],[1.7,0]];return new Xr(e.map(([t,i])=>new ge(t,i)),192).rotateX(Math.PI/2)}function Oo(n){let e=[];for(let t of[-1,1])for(let i of[-1,2.1])e.push([0,t*(n.L/2+i),6.5]);return[{name:"limbo",geo:Lf(40),at:[[0,0,0]],fixed:!0},{name:"rotor",geo:Lf(31),at:[[0,0,3.5]]},{name:"guia",geo:new Qt(36,2,4).translate(0,0,2),at:e}]}function Uf(n,e){let t=(o,l)=>({title:o,w:n.width,h:n.height,outline:[],paths:[],texts:[],black:Fo(n,l).map(([c,u,d,h])=>[c+n.width/2,u+n.height/2,d,h])}),i=[],r=[],s=(o,l)=>[40+o*Math.sin(l),40-o*Math.cos(l)],a=(e.limbo||5)/5;for(let o=0;o<288;o+=a){let l=Math.PI+o*Math.PI/144;i.push({points:[s(32,l),s(32+(o%12===0?3.5:o%6===0?2.4:1.3),l)],type:0}),o%12===0&&r.push({x:s(37.6,l)[0],y:s(37.6,l)[1],t:String((12+o/12)%24),size:3,rot:o*1.25})}return[t("M\xE1scara de entrada",!0),t("M\xE1scara del analizador",!1),{title:"Escala del limbo",w:80,h:80,outline:[{r:39.9,x:40,y:40},{r:31.6,x:40,y:40}],paths:i,texts:r}]}function Hu(n,e){let t=s=>(s.computeBoundingBox(),s.boundingBox.getSize(new B).toArray()),i=[],r={limbo:["Limbo graduado","\xD8 80 \xD7 3 mm \xB7 eje \xD8 3,4"],rotor:["Rotor","\xD8 62 \xD7 3 mm \xB7 gira sobre el limbo"],guia:["Gu\xEDa de placa","Sujetan las placas por parejas"]};for(let s of Oo(n))i.push({label:r[s.name][0],qty:s.at.length,material:s.name==="rotor"?"Lat\xF3n patinado o PETG":"Lat\xF3n o PETG",size:t(s.geo),note:r[s.name][1]}),s.geo.dispose();i.push({label:"Placa con m\xE1scara",qty:2,material:"Transparente con pel\xEDcula",size:[36,1,n.height],note:"entrada.svg y analizador.svg"});for(let s of zo(e.latitude).pieces)i.push({label:s.label,qty:s.at.length,material:s.material==="nogal"?"Nogal o PETG":"Lat\xF3n patinado o PETG",size:t(s.geo),note:"Cortada para "+e.latitude.toFixed(2).replace(".",",")+"\xB0 de latitud",contour:s.contour}),s.geo.dispose();return i}function Nf(n,e){let t={"escalas/entrada.svg":If(n,!0),"escalas/analizador.svg":If(n,!1),"escalas/limbo.svg":Vu(e.limbo),"proyecto.json":JSON.stringify(e,null,2)};for(let i of Oo(n)){let r=new Ye(i.geo),s=new ur().parse(r,{binary:!0});t["piezas/"+i.name+"-x"+i.at.length+".stl"]=s.buffer,i.geo.dispose(),r.material.dispose()}for(let i of zo(e.latitude).pieces)t["piezas/"+i.name+"-x"+i.at.length+".stl"]=new ur().parse(new Ye(i.geo),{binary:!0}).buffer,t["corte/"+i.name+".svg"]=Ou(i.contour),i.geo.dispose();return t["montaje.txt"]=Po({...e,setting:"",zone:e.zone??0},es,"Separaci\xF3n entre capas activas "+n.L+" mm \xB7 paso de trama "+n.p+" mm \xB7 abertura "+n.p/2+" mm",Hu(n,e))+`
COTAS \xD3PTICAS
Con el analizador hacia ti: X a la derecha, Y hacia el Sol a mediod\xEDa.
Gu\xEDas centradas en X=0, en Y=\xB1${n.L/2-1} e Y=\xB1${n.L/2+2.1}, paralelas a X.
Entrada en +Y y analizador en \u2212Y. Las tramas miran hacia dentro.
No reflejes el patr\xF3n final. Las m\xE1scaras se ven desde el observador.
Cada divisi\xF3n del limbo son ${e.limbo||5} minutos. El ajuste de 1 s del simulador es virtual.
Traza un \xEDndice fino en el rotor, desde el centro hacia el analizador.
`,t}var{sin:ea,cos:zi,PI:Vn,max:ta,min:cs}=Math;function Bo(n){let e=n.getContext("webgl2",{alpha:!0,antialias:!0,preserveDrawingBuffer:!1}),t=!!e,i=e?new ao({canvas:n,context:e,alpha:!0,antialias:!0}):Pf(n),r=new Wr,s=new Hr(-1,1,1,-1,.1,600);s.up.set(0,0,1);let a=Tf(r,i,t),o=new wt,l=new wt,c=new wt;r.add(o,c),o.add(l);let u={active:new Map},d=new B,h=new B,f=60,g,y={},m=null,p=Rf(n,r,t,(k,j,te)=>{k.getCenter(d),f=ta(k.getSize(h).length()/2,1),a(j,d,f*1.05,te),m=null}),w,_,b,E,M;function S(){if(!g)return{yaw:Vn-.52,pitch:.34};let{s:k,r:j,mounted:te,explode:ne}=g,Q=k.model,oe=k.latitude<0?Vn:0;return Q==="patio"?{yaw:oe-.45,pitch:.66}:Q==="vetro"?te?{yaw:oe-.5,pitch:.24}:{yaw:-.5,pitch:1}:Q==="subsolaris"||Q==="orbis"?{yaw:oe-.42,pitch:ne?.3:Q==="orbis"?.72:.42}:Q==="polaris"?te?{yaw:j.face*(k.latitude<0?-1:1)>0?oe+Vn-.6:oe-.55,pitch:j.face*(k.latitude<0?-1:1)>0?.3:.12}:{yaw:-.35,pitch:j.face*.85}:te?{yaw:oe-(Q==="cielo"?.62:.5),pitch:.4}:{yaw:.28,pitch:.5}}function C(){Object.assign(u,S(),{panX:0,panY:0,magnify:1}),y={yaw:u.yaw,pitch:u.pitch},N()}let A=({yaw:k,pitch:j})=>new B(ea(k)*zi(j),-zi(k)*zi(j),ea(j));function x(k){s.position.copy(d).addScaledVector(A(k),f*5),s.near=f*.05,s.far=f*12,s.lookAt(d),s.updateMatrixWorld(!0)}function v(k,j,te){x(k);let ne=s.matrixWorldInverse.copy(s.matrixWorld).invert(),Q=[1e9,-1e9,1e9,-1e9],oe=new B;m??(m=g?p.corners():z());for(let fe of m)oe.copy(fe).applyMatrix4(ne),Q[0]=cs(Q[0],oe.x),Q[1]=ta(Q[1],oe.x),Q[2]=cs(Q[2],oe.y),Q[3]=ta(Q[3],oe.y);let J=j<620?54:58,D=(j-J*1.35)/(Q[1]-Q[0]),ce=(te-52)/(Q[3]-Q[2]);return{u:cs(D,ce),x:(Q[0]+Q[1])/2,y:(Q[2]+Q[3])/2,side:j<620?16:0}}function R(k,j,te,ne){let Q=ne.u*te.magnify;s.left=ne.x+(-k/2-te.panX- -ne.side)/Q,s.right=ne.x+(k/2-te.panX+ne.side)/Q,s.top=ne.y+(j/2+te.panY)/Q,s.bottom=ne.y+(-j/2+te.panY)/Q,x(te),s.updateProjectionMatrix(),i.render(r,s)}function N(){let{clientWidth:k,clientHeight:j}=n;if(!k||!j)return;let te=cs(devicePixelRatio,t?2:1.25);(n.width!==Math.floor(k*te)||n.height!==Math.floor(j*te))&&(i.setPixelRatio(te),i.setSize(k,j,!1));let ne=v(y,k,j);R(k,j,u,ne),p.render(k,j,te,s)}function U(k,j={}){let te=k.width,ne=k.height,Q=g,oe={...y};if(g&&(j.explode!==void 0||j.mounted!==void 0)){g={...g,...j},p.set(g);let ce=S();y={yaw:ce.yaw,pitch:ce.pitch}}(n.width!==te||n.height!==ne||i.getPixelRatio?.()!==1)&&(i.setPixelRatio(1),i.setSize(te,ne,!1));let J=k.getContext("2d"),D=J.createRadialGradient(te*.48,ne*.42,0,te*.5,ne*.5,te*.7);if(J.setTransform(1,0,0,1,0,0),D.addColorStop(0,"#355357"),D.addColorStop(.65,"#15292e"),D.addColorStop(1,"#0d1a1e"),J.fillStyle=D,J.fillRect(0,0,te,ne),R(te,ne,{...y,panX:0,panY:0,magnify:1,...j.camera},{...v(j.fit||y,te,ne),side:0}),J.drawImage(n,0,0),g){let ce=j.labels||1.9;J.save(),J.scale(ce,ce),p.render(te/ce,ne/ce,1,s,J,k),J.restore()}g!==Q&&(g=Q,p.set(g)),y=oe,m=null}function I(k=1200,j=760,te={}){let ne=document.createElement("canvas");return ne.width=k,ne.height=j,U(ne,te),n.width=0,N(),ne.toDataURL("image/jpeg",.9)}let P=(k,j,te,ne=0,Q=0,oe=0)=>{let J=Fi(j,te);return k.add(J),J.position.set(ne,Q,oe),J};function O(k,j){let te=document.createElement("canvas");te.width=Math.round(k*24),te.height=Math.round(j*24);let ne=te.getContext("2d");ne.translate(te.width/2,te.height/2),ne.scale(24,24);let Q=new tr(te);return Q.colorSpace=Gt,Q.anisotropy=8,{ctx:ne,map:Q,mat:new _n({map:Q,transparent:!0,side:$t})}}function z(){let k=[];for(let j of[o,c])j.traverse(te=>{if(!te.isMesh||!te.visible||te.userData.floor||E.children.includes(te))return;te.geometry.computeBoundingBox();let{min:ne,max:Q}=te.geometry.boundingBox;te.updateWorldMatrix(!0,!1);for(let oe=0;oe<8;oe++)k.push(new B(oe&1?ne.x:Q.x,oe&2?ne.y:Q.y,oe&4?ne.z:Q.z).applyMatrix4(te.matrixWorld))});return k}let W,Z;function q(k){ls(o),l.clear(),o.add(l);for(let oe of Oo(k)){let J=()=>fn({limbo:"laton",rotor:"patina",guia:"laton"}[oe.name]);for(let D of oe.at)P(oe.fixed?o:l,oe.geo.clone(),J(),...D);oe.geo.dispose()}let j=O(80,80),te=new Image;te.onload=()=>{w===k&&(j.ctx.drawImage(te,-40,-40,80,80),j.map.needsUpdate=!0,N())},te.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(Vu(k.limbo).replace("<svg ",'<svg style="width:1920px;height:1920px" '));let ne=Z=new Ye(new Fn(80,80),j.mat);ne.position.z=3.04,o.add(ne),P(l,new Qt(.5,9.5,.14),fn("oro"),0,-26.2,6.57),P(l,new Xr([[0,0],[4.6,0],[5,.4],[5,1.5],[4.2,2.1],[2.4,2.5],[2.2,3.6],[2.9,4.4],[2.6,5.3],[1.4,5.9],[0,6.1]].map(oe=>new ge(...oe)),64).rotateX(Vn/2),fn("oro"),0,0,6.5);let Q=6.5+k.height/2;for(let oe of[1,-1]){let J=oe*(k.L/2+.5);P(l,new Qt(36,1,k.height),fn("negro"),0,J,Q);let D=O(36,k.height);if(oe===1){D.ctx.fillStyle="#ffdc94";for(let ce of Fo(k,!0))D.ctx.fillRect(...ce)}else _=D;for(let ce of[-1,1]){let fe=new Ye(new Fn(36,k.height),D.mat);l.add(fe),fe.position.set(0,J+ce*.515,Q),fe.rotation.x=Vn/2}for(let ce of[-1,1])P(l,new Qt(1.1,1.7,k.height+1.1),fn("laton"),ce*18.4,J,Q+.2);P(l,new Qt(37.9,1.7,1.1),fn("laton"),0,J,Q+k.height/2+.4)}b=new _n({color:16761943,transparent:!0,opacity:.42,depthWrite:!1}),E=new wt,l.add(E);for(let oe of[-12,-6,0,6,14]){let J=new Ye(new jr(.09,.09,1,8),b);E.add(J),J.userData.x=oe}M=new B}function he(k){W=k,ls(c),o.quaternion.setFromRotationMatrix(new Ve().makeBasis(...Hs({model:"chronos",setting:0,latitude:k}).map((Q,oe)=>new B(...Q).multiplyScalar(oe<2?-1:1))));let{pieces:j,floor:te}=zo(k);for(let Q of j)for(let oe of Q.at){let J=Q.geo.clone().applyMatrix4(oe);c.add(Fi(J,fn(Q.material)))}j.forEach(Q=>Q.geo.dispose());let ne=Uo(82,te);for(let Q of[...ne.children])Q.userData.floor=!0,c.add(Q)}function se(k,j,te,ne,Q=41.65,oe=0){g&&(g=null,p.set(null));let J=!w||!o.visible;o.visible=c.visible=!0,w!==k&&(w=k,q(k),m=null),Q!==W&&(he(Q),m=null),Z.rotation.z=oe*Vn/43200,l.rotation.z=-(te-43200)*Vn/43200;let D=_.ctx;D.clearRect(-18,-k.height/2,36,k.height),D.textAlign="center",D.fillStyle="#e9bf80",D.font='600 3px Georgia,"DejaVu Serif",serif',D.fillText("L I B R A",0,-10.4),D.font="1.5px system-ui",D.fillText("S U N D I A L",0,12.6);for(let[pe,Se]of[[-15,ne.left],[-3,ne.right]])D.fillStyle=ko(Se),D.fillRect(pe,-5,12,10);D.fillStyle="#1b2529",D.fillRect(-3.04,-5,.08,10),D.fillStyle="#53605d",D.fillRect(12,-5,4,10),ne.visible&&(D.fillStyle="#ffe0a2",D.fillRect(13.8+ne.shift,-5,.4,10)),D.fillStyle="#dbb780";for(let pe of[14-k.p/4,14+k.p/4])for(let Se of[-6.5,5])D.fillRect(pe-.06,Se,.12,1.5);if(_.map.needsUpdate=!0,E.visible=ne.visible,ne.visible){let pe=k.L*Math.tan(j.dec*Vn/180)/zi(ne.error*Vn/43200);M.set(-ne.shift,k.L,pe);for(let Se of E.children)Se.position.set(Se.userData.x-ne.shift/2,0,6.5+k.height/2+pe/2),Se.scale.y=M.length(),Se.quaternion.setFromUnitVectors(new B(0,1,0),M.clone().normalize())}if(r.updateMatrixWorld(!0),!m){m=z();let pe=new Nn().setFromPoints(m);pe.getCenter(d),f=pe.getSize(h).length()/2}let ce=(j.solar-43200)*Vn/43200,fe=j.dec*Vn/180,de=new B(zi(fe)*ea(ce),zi(fe)*zi(ce),ea(fe)).applyQuaternion(o.quaternion);a(j.alt>0?de:null,d,f*1.05),J?C():N()}solarCamera(n,u,N,{home:C});function V(k){let j=!g||g.mounted!==k.mounted||g.explode!==k.explode||g.s.model!==k.s.model||g.s.latitude*k.s.latitude<0||k.s.model==="polaris"&&g.r.face!==k.r.face;g={...k,s:{...k.s}},o.visible=c.visible=!1,p.set(g),j?C():N()}function $(){if(!g)return;let{s:k,r:j,mounted:te}=g,ne=k.model,Q;ne==="cielo"||ne==="chronos"?Q=new B(-ea(j.h),-zi(j.h),k.latitude<0?-.35:.35).normalize():ne==="polaris"?Q=new B(0,0,j.face):Q=new B(0,ne==="vetro"?0:-.06,1).normalize(),te&&Q.applyQuaternion(new vn().setFromRotationMatrix(new Ve().makeBasis(...Hs(k).map(oe=>new B(...oe))))),k.latitude<0&&!["cielo","chronos","polaris","vetro"].includes(ne)&&(Q.y*=-1),Object.assign(u,{panX:0,panY:0,magnify:1.12,yaw:Math.atan2(Q.x,-Q.y),pitch:Math.asin(ta(-1,cs(1,Q.z)))*.9999}),y={yaw:u.yaw,pitch:u.pitch},N()}return{home:C,update:se,other:V,inspect:$,snapshot:I,onto:U,pose:S,zoom(k){u.magnify=ta(.32,cs(8,u.magnify*k)),N()}}}function ko(n){if(!n)return"#384447";let e=Math.pow(Math.min(1,n/.5),.64);return"rgb("+[255,216,139].map(t=>Math.round(t*e)).join(",")+")"}var He=n=>document.getElementById(n),kt=(n,e)=>He(n).textContent=e,pn=(n,e=1)=>n.toFixed(e).replace(".",","),Gu=n=>[Math.floor(It(n)/3600),Math.floor(It(n)/60)%60].map(e=>String(e).padStart(2,"0")).join(":"),us={libra:es,...en},$v={libra:"grating",cielo:"hanging",chronos:"spindle",polaris:"axis",subsolaris:"sphere",patio:"about",orbis:"prism",vetro:"style"};function na(n){let e=en[n];return{type:"sundial-collection-1",model:n,size:e.diameter,setting:e.range[3],hour:"civil",...n==="chronos"?{gnomon:"usillo"}:n==="vetro"?{styleLength:34}:{}}}function Ff(n){let e=Object.prototype.hasOwnProperty.call(en,n.model)&&en[n.model];if(n.type!=="sundial-collection-1"||!e||!Number.isInteger(n.size)||n.size<(e.min||70)||n.size>(e.max||200)||!vs(n))return!1;let[t,i,r]=e.range;return Number.isFinite(n.setting)&&n.setting>=t&&n.setting<=i&&Math.abs(n.setting/r-Math.round(n.setting/r))<1e-6}function Kv(n){return Array.from({length:12},(e,t)=>[1,15].map(i=>{let r=n.date.slice(0,4)+"-"+String(t+1).padStart(2,"0")+"-"+String(i).padStart(2,"0"),s=n.zone;if(n.autoZone&&n.tz)try{s=is(r,43200,n.tz)}catch{}return Math.round(-Cn({...n,date:r,zone:s,time:43200}).correction/60)}))}var tn;globalThis.sunDialPlate=(n,{kind:e,scene:t,t:i,cam:r,options:s})=>{if(tn===null)return!1;try{if(!tn){let h=document.createElement("div"),f=document.createElement("canvas");h.append(f),tn=Bo(f)}let a=Math.sin(2*Math.PI*i),o=s.lat??41.65,l=!!s.model,c=l?{yaw:0,pitch:0}:{};if(e==="dial"){let h={...gs(s.L||40,s.p||1.2),limbo:5},f={solar:43200+a*9e3,dec:12,radius:.266,alt:45},g=It(f.solar+(t==="overview"?40*Math.cos(2*Math.PI*i):0));(!tn.g||tn.g.L!==h.L||tn.g.p!==h.p)&&(tn.g=h),tn.update(tn.g,f,g,la(tn.g,f,g),Math.max(5,o))}else{let h=!!gt[e],f=h?23.44*Math.cos(2*Math.PI*i):o<0?-18:18,g={model:e,size:en[e].diameter,latitude:o,longitude:s.lon??0,date:"2026-06-08",setting:e==="cielo"?f:en[e].range[3]};h&&Math.abs(o)<12&&(g.latitude=o<0?-12:12),tn.other({s:g,r:Au(g,{solar:43200+a*(e==="cielo"?13e3:10800),dec:f,correction:0}),rays:s.rays!==!1,explode:!!s.explode,mounted:!0})}let u=tn.pose(),d=l?{yaw:u.yaw+r.yaw-.74,pitch:Math.max(-1.5,Math.min(1.5,u.pitch+r.pitch-.36)),magnify:r.magnify/.96,panX:(r.panX||0)*2,panY:(r.panY||0)*2}:{yaw:u.yaw+.12*a,pitch:u.pitch};return tn.onto(n,{camera:d,fit:{yaw:u.yaw,pitch:u.pitch},labels:1.7}),!0}catch(a){return console.warn(a),tn=null,!1}};var Wu;function Qv(){return Wu??(Wu=new Promise((n,e)=>{let t=document.createElement("script");t.src="cuaderno.js?v=0140",t.onload=n,t.onerror=()=>{Wu=null,e(Error("Cuaderno no disponible"))},document.head.append(t)}))}function zf(n,e,t,i){let r,s,a=!0,o=!1,l=!0,c,u=document.querySelector("h1"),d=document.createElement("span");d.className="caption";let h=document.createElement("button");h.id="chooseClock",h.type="button",h.className="modeOpen",h.setAttribute("aria-haspopup","dialog");let f=document.createElement("button");f.id="reference",f.type="button",f.textContent="Restaurar modelo",f.onclick=()=>He("reset").click(),u.replaceChildren(h,d,f);let g=SunIdentity.chooser("SunDial \xB7 Elige reloj",()=>Object.entries(us).map(([A,x])=>({key:A,name:x.name,text:x.label})),A=>e(A));g.id="clockList",h.onclick=()=>g.show_(c),He("leaveGuide").onclick=()=>He("modelGuide").close(),He("modelGuide").onclick=A=>{A.target===He("modelGuide")&&A.target.close()};function y(A){r=A,c=r.model||"libra";let x=us[c];document.body.dataset.clock=c,document.title="SunDial \xB7 "+x.name+" | SunMagic",SunIdentity.face(h,c,x.name),h.setAttribute("aria-label","Reloj \xB7 "+x.name),d.textContent=x.accent;for(let U of["instrument","fabrication"])He(U).hidden=!!r.model;for(let U of["dialReading","parameters","dialActions"])He(U).hidden=!r.model;if(He("latitude").min=r.model?-90:0,He("hemi").hidden=!!r.model,document.querySelector("#stage small").textContent=(x.name+" \xB7 "+x.label).toUpperCase(),document.querySelector("#stage canvas").setAttribute("aria-label","SunDial \xB7 "+x.name+", visor 3D"),He("export").disabled=!1,He("stage").querySelectorAll("canvas").forEach(U=>U.style.visibility=""),il(r,t),!r.model)return;kt("familyTitle",x.name),kt("settingName",x.adjust);let[v,R,N]=x.range;for(let U of["setting","adjustment"])Object.assign(He(U),{min:v,max:R,step:N,value:r.setting});Object.assign(He("size"),{min:x.min||70,max:x.max||200,value:r.size}),kt("sizeName",gt[c]?"Eje este\u2013oeste":{vetro:"Ancho de la placa",cielo:"Di\xE1metro interior",chronos:"Di\xE1metro interior",subsolaris:"Di\xE1metro interior"}[c]||"Di\xE1metro exterior"),He("sizeName").append(" \xB7 mm"),kt("process",x.steps[0]),kt("dialNote",x.use),He("today").hidden=!["chronos","polaris","cielo"].includes(c),kt("today",c==="cielo"?"Situar la esfera en la fecha":"Ajustar para la fecha"),l=!0,He("mounted").setAttribute("aria-pressed","true"),o=!1,He("splitView").setAttribute("aria-pressed","false")}function m(A){let x=s=Au(r,A),v=r.model,R=v==="chronos"||v==="polaris",N=bt(r),U=Di(r);kt("scaleName",N?"Hora civil le\xEDda":R&&r.setting?"Hora del limbo":"Hora solar le\xEDda"),kt("indicated",x.active?Gu(x.reading+30):"\u2014"),d.textContent=U.accent,kt("dialNote",U.use),kt("process",U.steps[0]);for(let he of["settingName","dialSetting","today"])He(he).hidden=he==="today"?N&&R||!["chronos","polaris","cielo"].includes(c):N&&R;kt("civilReading",Gu(r.time));let I="",[P,O,z]=x.hit||[0,0,0],W="Mediod\xEDa solar ahora en "+pn(Math.abs(x.lat))+"\xB0 "+(x.lat<0?"S":"N")+", "+pn(Math.abs(x.lon))+"\xB0 "+(x.lon<0?"O":"E");R&&(I="Correcci\xF3n de la fecha: "+Mn(x.goal)+" min. "+(v==="polaris"?"Luz en la cara "+(x.face>0?"norte":"sur")+". "+W:x.edge?"Lee en el borde delantero de la sombra.":"Cada hora ocupa 15\xB0.")),v==="cielo"&&(I="Esfera a "+pn(x.origin[2])+" mm del centro. Declinaci\xF3n del d\xEDa: "+pn(x.goal)+"\xB0."),v==="vetro"&&(I="La pared mira al "+(r.latitude<0?"norte":"sur")+(r.setting?", girada "+pn(Math.abs(r.setting))+"\xB0 hacia el "+(r.setting<0?"este":"oeste"):"")+"."),(v==="subsolaris"||v==="orbis")&&(I=W+"."),x.foot&&(I="Ponte "+pn(Math.abs(x.foot[1])/10)+" cm al "+(x.foot[1]<0?"sur":"norte")+" del centro. Tu sombra mide "+pn(x.reach/1e3,2)+" m."),kt("dialFact",I);let Z=x.foot?x.short?"La sombra no llega. Prolonga su direcci\xF3n":"La sombra alcanza la hora":v==="vetro"?x.clipped?"La punta sale de la placa. Lee la direcci\xF3n":N?"Lee donde la punta toca el ocho":"El nodo cae dentro de la placa":v==="cielo"?Math.abs(z)<.6?"Sombra centrada en la banda":"Sombra desviada "+pn(z,1)+" mm":v==="subsolaris"||v==="orbis"?"Punto de luz de "+pn(x.footprint)+" mm":"\xC1ngulo horario "+pn(x.h/Ke)+"\xB0";kt("dialStatus",o?"Despiece numerado":x.reason||Z),kt("measures",Lo(r)),x.foot&&(Math.abs(r.latitude)<1.15||x.conflict)&&kt("dialStatus",x.conflict?"El calendario pisa las horas en esta latitud":"Elipse demasiado estrecha en esta latitud");let q=v==="vetro"&&x.origin[2]<1.5;try{q||n?.other({s:r,r:x,rays:a,explode:o,mounted:l})}catch(he){if(!(he instanceof RangeError))throw he;q=!0,kt("dialStatus",he.message)}He("export").disabled=q||!!(x.foot&&(Math.abs(r.latitude)<1.15||x.conflict)),He("stage").querySelectorAll("canvas").forEach(he=>he.style.visibility=q?"hidden":""),He("stage").querySelector("small").textContent=q?"ESTILO INVIABLE \xB7 REVISA LATITUD Y PARED":(en[v].name+" \xB7 "+en[v].label).toUpperCase()}for(let A of["setting","adjustment","size"]){let x=He(A);x[A==="adjustment"?"oninput":"onchange"]=()=>{let v=A==="size"?"size":"setting";if(!x.value||!x.checkValidity()){x.value=r[v];return}r[v]=+x.value,He("setting").value=He("adjustment").value=r.setting,t()}}He("today").onclick=()=>{r.setting=Number(s.goal.toFixed(c==="cielo"?1:0)),He("adjustment").value=He("setting").value=r.setting,t()},He("mounted").onclick=()=>{l=!l,He("mounted").setAttribute("aria-pressed",String(l)),t()},He("readView").onclick=()=>{o&&He("splitView").click(),n?.inspect()},He("beamView").onclick=()=>{a=!a,He("beamView").setAttribute("aria-pressed",String(a)),t()},He("splitView").onclick=()=>{o=!o,He("splitView").setAttribute("aria-pressed",String(o)),t()};let p=()=>{let A=r.model?zu(r):Hu(i().g,r);for(let x of A)x.geo?.dispose();return A},w=()=>[["Lugar",(r.locality?r.locality+" \xB7 ":"")+Co(r)],["Fecha",r.date.split("-").reverse().join("/")+" \xB7 UTC "+(r.zone>=0?"+":"")+String(r.zone).replace(".",",")],...r.model?[[us[c].adjust.replace(/ · .*/,""),String(r.setting).replace(".",",")+(us[c].adjust.split(" \xB7 ")[1]?" "+us[c].adjust.split(" \xB7 ")[1]:"")],["Medidas",Lo(r)]]:[["\xD3ptica","Placas a "+r.L+" mm \xB7 paso de trama "+pn(r.p)+" mm"]],...ha(c).filter(A=>A!=="finish"&&(A!=="inscription"||r.inscription)).map(A=>{let x=r[A]??nl(r.model,A);return[Xn[A][0].replace(/ · .*/,""),x===!0?"S\xED":x===!1?"No":String(x).replace(".",",")+(Xn[A][0].split(" \xB7 ")[1]?" "+Xn[A][0].split(" \xB7 ")[1]:"")]})],_=()=>n?.snapshot?{hero:n.snapshot(1400,860,r.model?{explode:!1,mounted:!0}:{}),split:r.model&&!gt[c]?n.snapshot(1400,940,{explode:!0,mounted:!0}):null}:{};function b(){let A=Di(r),x=He("modelText"),{hero:v,split:R}=_();x.replaceChildren(),He("guideTitle").textContent=A.name+" \xB7 Manual";let N=(V,$)=>{let k=U("table","","",U("div","","wide")),j=U("tr","","",k);for(let te of V)U("th",te,"",j);for(let te of $){let ne=U("tr","","",k);te.forEach(Q=>U("td",Q,"",ne))}},U=(V,$,k,j=x)=>{let te=document.createElement(V);return $&&(te.textContent=$),k&&(te.className=k),j.append(te),te},I=(V,$)=>{V&&Object.assign(U("img"),{src:V,alt:$})};I(v,A.name+" en su soporte"),U("p",A.accent,"lead"),U("p",A.why);let P=U("div","","trio");for(let[V,$]of[["Ori\xE9ntalo",A.set],["Lee la hora",A.use],["Compru\xE9balo",A.check]]){let k=U("div","","",P);U("h3",V,"",k),U("p",$,"",k)}U("h3","Montaje"),I(R,"Despiece numerado de "+A.name);let O=U("ol");for(let V of A.steps)U("li",V,"",O);U("h3","Piezas");let z=U("table"),W=U("tr","","",z);for(let V of["Pieza","N.\xBA","Material y medidas"])U("th",V,"",W);for(let V of p()){let $=U("tr","","",z);U("td",V.label,"",$),U("td",String(V.qty),"",$),U("td",V.material+" \xB7 "+V.size.map(k=>pn(k)).join(" \xD7 ")+" mm. "+V.note,"",$)}U("h3","Este ejemplar");let Z=U("table");for(let[V,$]of w()){let k=U("tr","","",Z);U("th",V,"",k),U("td",$,"",k)}if(gt[c]){U("h3","Plano y replanteo");let{w:V,h:$,paths:k,texts:j}=Xs(r),te=U("div","","plan"),ne=["var(--ink)","var(--gold)","var(--muted)"];te.innerHTML='<svg viewBox="0 0 '+V+" "+$+'" style="width:100%;height:auto" role="img" aria-label="Plano acotado">'+k.map(oe=>'<polyline fill="none" stroke="'+ne[oe.type]+'" stroke-width="'+[.3,.5,.2][oe.type]+'" points="'+oe.points.map(J=>J.map(D=>D.toFixed(2)).join(",")).join(" ")+'"/>').join("")+j.map(oe=>'<text x="'+oe.x+'" y="'+oe.y+'" font-size="'+oe.size+'" fill="var(--ink)" text-anchor="middle" dominant-baseline="central"'+(oe.rot?' transform="rotate('+oe.rot+" "+oe.x+" "+oe.y+')"':"")+">"+oe.t+"</text>").join("")+"</svg>";let Q=U("ol");for(let oe of Uu(r,E()))U("li",oe,"",Q);N(["Hora","Este, m","Norte, m","Desde O, m","Desde E, m"],qs(r).rows.map(oe=>[oe.h+" h",...[oe.x,oe.y,oe.west,oe.east].map(Ui)]))}let{steps:q,days:he,table:se}=Pu(r);U("h3","De la hora del Sol a la del reloj"),U("p","Hay tres horas distintas. La aparente es la de la sombra. La media reparte por igual los d\xEDas del a\xF1o. La civil es la del huso, con el horario de verano si toca. As\xED se pasa de una a otra ahora mismo en "+(r.locality||Co(r))+":"),N(["Hora","Valor","C\xF3mo se obtiene"],q),bt(r)&&U("p","La escala de este reloj ya incluye estos pasos. Para leer siempre la hora del Sol, elige Hora de la escala \xB7 solar en Personalizaci\xF3n."),x.append(Lu(document,he,V=>V.e,"Ecuaci\xF3n del tiempo \xB7 minutos que adelanta el Sol"),Lu(document,he,V=>V.total,"Minutos que se suman a la hora solar en "+(r.locality||"este lugar"))),N(["Fecha","Ecuaci\xF3n","Hora media","Hora civil"],se.flatMap((V,$)=>V.map((k,j)=>[(j?15:1)+" "+"ene feb mar abr may jun jul ago sep oct nov dic".split(" ")[$],Mn(k.e),Mn(-k.e),Mn(k.total)]))),U("p","Las dos \xFAltimas columnas son los minutos que se suman a la hora solar aparente."),U("h3","El mismo mediod\xEDa en otros lugares"),U("p","Cada grado de longitud son 4 minutos. Con la ecuaci\xF3n del tiempo a cero y sin horario de verano, el Sol cruza el meridiano a estas horas:"),N(["Ciudad","Longitud","Huso","Se suman","Mediod\xEDa solar"],Iu.map(V=>[V.name,pn(Math.abs(V.lon),2)+"\xB0 "+(V.lon<0?"O":"E"),"UTC "+Mn(V.zone),Mn(V.minutes)+" min",V.noon]));for(let[V,$]of[["Geometr\xEDa",A.math],...A.extra||[]])U("h3",V),U("p",$);if(U("p",Ro,"warn"),r.model){let V=U("p","Dise\xF1o propio inspirado en un principio conocido. "),$=U("a","Referencia de Helios","",V);$.href=So(c),$.target="_blank",$.rel="noopener"}He("modelGuide").showModal(),He("modelGuide").scrollTop=0}let E=()=>Gu(43200-Cn({...r,time:43200}).correction+30);async function M(){await Qv();let A=Di(r);return globalThis.sunDialBook({mode:c,m:A,s:{...r},facts:w(),rows:p(),year:Kv(r),conversion:Pu(r),cities:Iu,plan:gt[c]&&{sheet:Xs(r),...qs(r),steps:Uu(r,E())},caution:Ro,..._(),sheets:r.model?Eo(r,Qs()):Uf(i().g,r),contours:p().filter(x=>x.contour)})}He("paper").onclick=async()=>{let A=He("paper");A.disabled=!0,A.textContent="Preparando\u2026";try{i().save("sundial-"+us[c].name.toLowerCase()+"-cuaderno.pdf",new Blob([await M()],{type:"application/pdf"})),A.textContent="Cuaderno PDF"}catch(x){A.textContent="Reintentar PDF",console.warn(x)}finally{A.disabled=!1}};let S=()=>{let A=Di(i().s);SunIdentity.help({title:A.name+" \xB7 "+A.label,art:ct[$v[c]]||ct.about,lead:A.why,rows:[["C\xF3mo se lee",A.use],["C\xF3mo comprobarlo",A.check]]})},C=SunIdentity.infoButton("C\xF3mo funciona",S);return C.id="aboutClock",He("aboutClock").replaceWith(C),document.querySelector("#parameters summary").append(SunIdentity.infoButton("Geometr\xEDa y fabricaci\xF3n",()=>{let A=Di(i().s);SunIdentity.help({title:"Geometr\xEDa y fabricaci\xF3n",art:ct.mechanics,lead:"El tama\xF1o cambia todas las piezas a la vez. Estos son los pasos de montaje de "+A.name+".",rows:A.steps.map((x,v)=>["Paso "+(v+1),x])})})),{setup:y,show:m,manual:b,book:M,kit:()=>Ef(r,Qs())}}var ds={magic:"0.14.2",dial:"0.4.1",digital:"0.10.0",video:"0.7.1",picture:"0.7.1",poem:"0.7.1",calendar:"0.7.1",ring:"0.9.1",engine:"0.6.0",custom:"0.7.1",planar:"0.11.0",shadow:"0.4.1"};var t_={planar:"Dos l\xE1minas, planas o curvas, con diagn\xF3stico de fugas y corte SVG.",custom:"Editor libre de fotogramas.",magic:"Paneles ajustables, ayuda ilustrada, gu\xEDas imprimibles y control de versiones.",digital:"Reloj editable y tipograf\xEDa global. Programas AM, central, PM, doble y Full Day.",video:"Secuencias de v\xEDdeo, GIF e im\xE1genes con previsualizaci\xF3n independiente.",picture:"Importaci\xF3n de im\xE1genes, edici\xF3n por p\xEDxeles y exposici\xF3n puntual.",poem:"Un verso por estado, con texto y motivos combinables.",calendar:"Fechas y horas solares independientes con control de coincidencias.",ring:"Desplazamiento, panel ajustable, ayuda contextual y cuaderno PDF.",engine:"Conductos con dos pendientes y trazado entre columnas para fechas diferentes."},ye=n=>document.getElementById(n),n_={digital:"SunClock",custom:"Personalizado",magic:"SunMagic",engine:"SunEngine",ring:"SunRing"},Of=n=>n_[n]||"Sun"+n[0].toUpperCase()+n.slice(1),i_=`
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
`;function qu(n,e,t){n.classList.add("adjust");function i(r){let s=document.createElement("div"),a=r?"side":"height",o="solar.layout."+a;s.className=r?"splitter":"sizer",s.role="separator",s.tabIndex=0,s.setAttribute("aria-label",r?"Ancho de par\xE1metros":"Altura del visor"),s.setAttribute("aria-orientation",r?"vertical":"horizontal"),r?(n.querySelector("aside").before(s),s.innerHTML='<button title="Mostrar u ocultar controles">\u203A</button>',s.firstChild.onclick=()=>{s.firstChild.textContent=n.classList.toggle("fold")?"\u2039":"\u203A"}):(e.after(s),s.textContent="\u2501\u2501");let l=()=>r?n.querySelector("aside").offsetWidth:t.offsetHeight;function c(d,h=!0){let f=Math.round(Math.max(r?310:240,Math.min(d,r?Math.max(310,n.clientWidth-390):innerHeight*1.6)));r?n.style.setProperty("--side",f+"px"):t.style.setProperty("height",f+"px","important"),s.setAttribute("aria-valuenow",f),h&&localStorage.setItem(o,f)}let u=()=>{+localStorage.getItem(o)&&c(+localStorage.getItem(o),!1)};u(),window.addEventListener("resize",u),s.onpointerdown=d=>{if(d.target!==s)return;d.preventDefault(),s.setPointerCapture(d.pointerId);let h=l(),f=r?d.clientX:d.clientY;s.onpointermove=g=>c(h+(r?f-g.clientX:g.clientY-f)),s.onlostpointercapture=()=>s.onpointermove=null},s.onkeydown=d=>{d.key.startsWith("Arrow")&&(d.preventDefault(),c(l()+(/Left|Down/.test(d.key)?16:-16)))},s.ondblclick=()=>{localStorage.removeItem(o),r?n.style.removeProperty("--side"):t.style.removeProperty("height")}}i(!0),i(!1)}function r_(n,e,t,i){let r=n==="ring",s=ye(r?"stage":"viewport"),a=ye(r?"canvas":"scene");document.head.append(Object.assign(document.createElement("style"),{textContent:i_})),qu(document.querySelector(r?".workspace":"main"),s,r?s:a),ye("minus").insertAdjacentHTML("afterend",'<button id="pan" title="Desplazar vista" aria-label="Desplazar vista" aria-pressed="false"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 12V5a1.6 1.6 0 0 1 3.2 0v5M10.7 5V3.5a1.6 1.6 0 0 1 3.2 0V10M13.9 5a1.6 1.6 0 0 1 3.2 0v6M17.1 8a1.6 1.6 0 0 1 3.2 0v6.2c0 5-2.6 7.8-7.1 7.8-3.1 0-5.3-1.6-7-4l-3.3-5.1c-1.1-1.9 1.1-3.5 2.6-1.9l2 2.2V12"/></svg></button>');function o(){ye("follow")?.getAttribute("aria-pressed")==="true"&&ye("follow").click()}ye("pan").onclick=()=>{let I=ye("pan").getAttribute("aria-pressed")!=="true";ye("pan").setAttribute("aria-pressed",I),a.style.cursor=I?"move":"grab",ye("pan").title=I?"Volver a girar":"Desplazar vista",I&&(o(),r&&ye("turn")?.getAttribute("aria-pressed")==="true"&&ye("turn").click())},a.addEventListener("panning",o),document.body.insertAdjacentHTML("beforeend",'<dialog id="infobox"></dialog><div id="working" role="status" hidden><span></span><progress></progress><button>Cancelar</button></div>');let l=ye("infobox"),c=ye("working");c.querySelector("button").onclick=t;function u(I,P){l.innerHTML='<button style="float:right" aria-label="Cerrar">\xD7</button><h2></h2>'+P,l.querySelector("h2").textContent=I,l.querySelector("button").onclick=()=>l.close(),l.showModal()}let d=r?"guia.html":new URL("guia.html?instrument="+n,e).href,h=I=>I.textContent.trim().replace(/^⚠\s*/,""),f=I=>I.parentNode.parentNode.closest("details");function g(){for(let I of document.querySelectorAll("aside summary,#orn summary,#axes summary")){if(I.querySelector(".infoBtn")||f(I))continue;let P=I.textContent.trim();I.append(SunIdentity.infoButton(P,()=>{let O=I.textContent.trim(),z=document.body.dataset.family==="planar",W=tl(O,n,z),Z=[...I.parentNode.querySelectorAll("details:not([hidden])>summary")].filter(q=>q!==I&&!q.parentNode.parentNode.closest("[hidden]")).map(q=>({title:h(q),...tl(q.textContent.trim(),n,z)})).filter(q=>q.lead);W&&SunIdentity.help({title:h(I),...W,rows:fd(W.rows,I.parentNode),more:Z,link:["Manual de "+(z?"SunPlanar":Of(n)),d]})}))}}g(),new MutationObserver(g).observe(document.querySelector("aside"),{subtree:!0,childList:!0}),document.addEventListener("change",I=>I.target.classList.add("modified"));let y=document.createElement("div");y.id="history",(r?document.querySelector(".left"):ye("render").parentElement).append(y);function m(I){y.replaceChildren();for(let P of["magic",...I?["planar"]:[],n,...r?[]:["engine"]]){let O=document.createElement("button"),z="read."+P,W=Of(P)+" "+ds[P];O.textContent=W+(localStorage.getItem(z)===ds[P]?"":" \u2022"),O.onclick=()=>{localStorage.setItem(z,ds[P]),O.textContent=W,u(W,"<p>"+(ds[P]==="0.6.0"?"Cartucho semicil\xEDndrico, pedestal lastrado, p\xEDxeles de 3 \xD7 5 y probeta de fabricaci\xF3n. ":"")+t_[P]+"</p><a href='"+new URL("changelog.html#"+P,e)+"'>Historial completo</a>")},y.append(O)}}m(!1),fetch(new URL("version.json",e),{cache:"no-store"}).then(I=>I.json()).then(I=>{if(I[n]!==ds[n]){let P=document.createElement("button");P.textContent="Actualizar a "+I[n],P.onclick=()=>location.reload(),y.append(P)}}).catch(()=>{});let p=document.createElement("a");if(p.textContent="Cuaderno de uso \xB7 PDF",p.href=d+"#pdf",r?ye("outputs").before(p):ye("files").append(p),r)return;let w=I=>ye(I).closest("label");for(let I of["finish","lockD","lockW","tracking","trim","offset","lift"])w(I).hidden=!0;ye("dial").hidden=!0;let _=document.createElement("div");_.className="pair",ye("matrix").querySelector("summary").after(_),_.append(...["diam","width","webMin","resolution","mx","my","ratio"].map(w)),_.insertAdjacentHTML("beforeend",'<label>Longitud \xB7 mm<input type="number" step="any" id="lengthMm" min="1"></label>');let b=!1,E=!1,M=1;function S(I,P){let O=document.createElement("button");O.className="lock",O.type="button";function z(){let W=P?ye(P).value==="yes":I==="lengthMm"?b:E;O.title=(W?"Desbloquear ":"Bloquear ")+(I==="mx"?"proporciones":w(I).firstChild.textContent),O.setAttribute("aria-label",O.title),O.setAttribute("aria-pressed",W);let Z=I==="mx"?"M9 10L6 13a4 4 0 006 6l3-3M15 14l3-3a4 4 0 00-6-6l-3 3"+(W?"M8 16l8-8":"M4 4l3 3M17 17l3 3"):W?"M5 10H19V21H5ZM8 10V7a4 4 0 018 0v3M12 14v3":"M3 10H17V21H3ZM12 10V6a4 4 0 018 0v1M10 14v3";O.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"><path d="'+Z+'"/></svg>'}return O.onclick=W=>{W.preventDefault(),P?ye(P).value=ye(P).value==="yes"?"no":"yes":I==="lengthMm"?b=!b:(E=!E,M=+ye("mx").value/+ye("my").value),z(),P&&ye(P).dispatchEvent(new Event("change",{bubbles:!0}))},ye(I).before(O),z(),z}let C=[S("diam","lockD"),S("width","lockW"),S("lengthMm"),S("mx")];for(let I of["mx","my"])ye(I).addEventListener("change",()=>{E&&(I==="mx"?ye("my").value=Math.round(ye("mx").value/M):ye("mx").value=Math.round(ye("my").value*M))},!0);ye("lengthMm").onchange=()=>{b=!0,C[2]()},ye("ratio").step="any",ye("trim").disabled=!1;let A=ye("align").parentElement;ye("matrix").append(A);for(let[I,P]of[["align","\u2600"],["auto","\u2194"],["fit","\u2699"]]){let O=ye(I);O.hidden=!1,O.title=O.textContent,O.setAttribute("aria-label",O.title),O.textContent=P}s.insertAdjacentHTML("beforeend",'<details id="axes"><summary>Posici\xF3n del instrumento</summary><button id="axisReset">Restaurar posici\xF3n</button><svg viewBox="0 0 170 49" stroke="currentColor" fill="none"><path d="M25 42A60 60 0 01145 42M85 42V1M55 8l4 8M115 8l-4 8"/><path id="needle" d="M85 42V3" stroke-width="3"/></svg><button id="tiltAuto">Autom\xE1tico</button><small id="dims"></small></details>');let x=document.createElement("div");x.className="axisActions",ye("axes").querySelector("summary").after(x),x.append(ye("axisReset"),ye("tiltAuto"));function v(){ye("needle").setAttribute("transform","rotate("+ye("trim").value+" 85 42)"),ye("tiltAuto").setAttribute("aria-pressed",ye("tracking").value==="auto");for(let I of["trim","offset","lift"]){let P=ye(I).value;ye(I+"Range").value=P,ye(I+"Num").textContent=P+(I==="lift"?" mm":"\xB0")+(I==="offset"?" \xB7 "+(+P*4).toFixed(1)+" min":"")}}for(let[I,P]of[["trim","Inclinaci\xF3n estacional"],["offset","Giro polar"],["lift","Elevaci\xF3n"]]){let O=ye(I);ye("axes").insertAdjacentHTML("beforeend","<label>"+P+' <b id="'+I+'Num"></b><input type="range" min="'+O.min+'" max="'+O.max+'" step="'+(I==="lift"?1:.1)+'" id="'+I+'Range"></label>');let z=ye(I+"Range");z.oninput=()=>{O.value=z.value,I==="trim"&&(ye("tracking").value="manual"),v(),i()},z.onchange=()=>O.dispatchEvent(new Event("change",{bubbles:!0}))}ye("axes").querySelector("svg").setAttribute("viewBox","0 -24 170 78");let R=document.createElement("div");R.className="axisGrid",R.append(...ye("axes").querySelectorAll("label")),ye("axes").append(R),s.after(ye("axes")),ye("axisReset").onclick=()=>{for(let I of["trim","offset","lift"])ye(I).value=ye(I).defaultValue;ye("tracking").value="auto",v(),ye("reset").click(),ye("align").click()},ye("tiltAuto").title="Ajustar la inclinaci\xF3n a la fecha",ye("tiltAuto").onclick=()=>ye("align").click(),document.querySelector("aside").prepend(ye("matrix"),ye("sequence"));let N=[ye("matrix"),ye("panel"),document.querySelector("#matrix")];N[2]=[...document.querySelectorAll("aside details")].find(I=>/Mecánica/.test(I.querySelector("summary")?.textContent))||N[0],N.forEach((I,P)=>{for(let O of["pointerenter","pointerleave"])I.addEventListener(O,()=>a.dispatchEvent(new CustomEvent("part",{detail:O==="pointerenter"?P:-1})))}),a.addEventListener("pick",I=>{let P=N[I.detail];P.open=!0,P.scrollIntoView({block:"nearest"}),P.classList.add("lit"),setTimeout(()=>P.classList.remove("lit"),1300)});let U;return{profile(I,P){n=I,d=new URL("guia.html?instrument="+n+(P?"&family=planar":""),e).href,p.href=d+"#pdf",m(P),E=b=!1;for(let O of["diam","ratio","lengthMm"])w(O).hidden=P;w("width").querySelector("button").hidden=P;for(let O of["coupon","fit","auto","reviewLimits"])ye(O).hidden=P;ye("plates").hidden=!P},dimensions(I){if(b){let P=+ye("diam").value,O=(ye("lengthMm").value-.22*P)*100*I.length/(I[0].length*P*.68*.96);if(O<45||O>140)throw Error("Longitud fija incompatible con el paso axial (45\u2013140 %).");ye("ratio").value=O}},sync(I){C.forEach(P=>P()),v(),ye("resolution").value==="native"&&(ye("mx").value=I.cols,ye("my").value=I.rows),ye("lengthMm").value=I.length.toFixed(5),ye("dims").textContent=(I.planar?I.height.toFixed(1):" \xD8 "+I.radius*2)+" \xD7 "+I.length.toFixed(1)+" mm",ye("dimensions").textContent+=" \xB7 Paso "+I.axial.toFixed(3)+" mm \xB7 Tabique transversal "+(I.pitch-I.width).toFixed(3)+" mm"},busy(I,P=!0){c.querySelector("button").hidden=!P,clearInterval(U);let O=performance.now();c.hidden=!1;function z(){c.firstChild.textContent=I+" \xB7 "+((performance.now()-O)/1e3).toFixed(1)+" s"}z(),U=setInterval(z,200)},idle(){clearInterval(U),c.hidden=!0}}}if(ye("stage")&&ye("canvas")){let n=document.createElement("script");n.src="/sunmagic/lessons.js?v=0142",document.head.append(n);let e=ye("tools");if(e&&!e.querySelector('a[href="/sunmagic/dial/"]')){let t=document.createElement("a");t.href="/sunmagic/dial/",t.target="_top",t.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M5 8h6v8H5zM13 8h6v8h-6zM12 2v3m0 14v3"/></svg><span>SunDial</span>',e.append(t);let i=document.createElement("style");i.textContent="nav#tools{grid-template-columns:repeat(5,minmax(0,1fr))}@media(max-width:600px){nav#tools a{font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}",document.head.append(i)}r_("ring",new URL("/sunmagic/",location.href))}function Bf(n){let e=new TextEncoder,t=[],i=[],r=(...o)=>{let l=new Uint8Array(o.reduce((d,h)=>d+(Array.isArray(h)?4:2),0)),c=new DataView(l.buffer),u=0;for(let d of o)Array.isArray(d)?(c.setUint32(u,d[0],!0),u+=4):(c.setUint16(u,d,!0),u+=2);return l},s=0,a=0;for(let[o,l]of Object.entries(n)){let c=e.encode(o),u=typeof l=="string"?e.encode(l):new Uint8Array(l),d=-1;for(let y of u){d^=y;for(let m=0;m<8;m++)d=d>>>1^(d&1?3988292384:0)}let h=[20,2048,0,0,33,[~d],[u.length],[u.length],c.length,0],f=r([67324752],...h),g=r([33639248],20,...h,0,0,0,[0],[s]);t.push(f,c,u),i.push(g,c),s+=f.length+c.length+u.length,a+=g.length+c.length}return new Blob([...t,...i,r([101010256],0,0,i.length/2,i.length/2,[a],[s],0)],{type:"application/zip"})}SunIdentity.mount("dial");SunIdentity.refresh("dial","dial","");var Fe=n=>document.getElementById(n),st=(n,e)=>Fe(n).textContent=e,An=(n,e)=>Fe(n).onclick=e,En=(n,e=1)=>n.toFixed(e).replace(".",","),ia=n=>[Math.floor(It(n)/3600),Math.floor(It(n)/60)%60,It(n)%60].map(e=>String(e).padStart(2,"0")).join(":"),nn={type:"sundial-libra-1",hour:"civil",latitude:41.65,longitude:-.89,zone:1,date:"2026-03-20",time:47100,L:40,p:1.2,locality:"Zaragoza",elev:200,tz:"Europe/Madrid",autoZone:!0},s_={L:$o,p:Jo};for(let[n,e]of Object.entries(s_))for(let t of e)Fe(n).add(new Option(String(t).replace(".",","),t));var _e,Ut,Rt,Hn,Vt=!1,Vo;try{Hn=Bo(document.querySelector("canvas"))}catch(n){Fe("lack").hidden=!1,console.warn(n)}var Xu=new Map;function Gf(n){return(n.model==="cielo"||n.model==="polaris")&&Math.abs(Cn(n).dec)<3&&(n.date=n.date.slice(0,4)+"-06-08",n.time=41400),n.model==="cielo"&&(n.setting=Number(Cn(n).dec.toFixed(1))),n}var ju=n=>n==="jardin"||n==="mesa"?"patio":n,Yu=n=>Object.prototype.hasOwnProperty.call(en,n),ra=zf(Hn,Wf,rn,()=>({s:_e,g:Ut,solar:Rt,save:jf}));function Wf(n){let{model:e="libra",latitude:t,longitude:i,date:r,time:s,zone:a,autoZone:o,tz:l,locality:c,elev:u}=_e;Xu.set(e,{..._e});let d=Xu.get(n)||Zf(n),h=d?{...d,latitude:t,longitude:i,date:r,time:s,zone:a,autoZone:o,tz:l,locality:c,elev:u}:{...nn,...Yu(n)?na(n):{},latitude:t,longitude:i,date:r,time:s,zone:a,autoZone:o,tz:l,locality:c,elev:u};n==="libra"&&h.latitude<0&&Object.assign(h,{latitude:nn.latitude,longitude:nn.longitude,zone:nn.zone,tz:nn.tz,locality:nn.locality,elev:nn.elev}),d||Gf(h),history.replaceState(null,"","#"+n),Ho(h),st("note",h.date!==r&&!d?"Ejemplo del 8 de junio. En el equinoccio la luz incide de canto.":n==="libra"&&t<0?"Libra se ha abierto en una ubicaci\xF3n del hemisferio norte.":"")}var qf=hf({root:Fe("placePanel"),name:Fe("locality"),lat:Fe("latitude"),lon:Fe("longitude"),zone:Fe("tz"),select:Fe("city"),elev:Fe("elev"),commit:()=>{Fe("autoZone").checked=!0,Xf()}});qu(document.querySelector("main"),Fe("stage"),Fe("stage"));function Xf(){yi(),Vt=!1;for(let e of["locality","latitude","longitude","elev","tz"]){let t=Fe(e);t.type==="number"&&(!t.value||!t.checkValidity())&&(t.value=_e[e]),_e[e]=t.type==="number"?Number(t.value):t.value.trim()}_e.autoZone=Fe("autoZone").checked,rn(),qf();let n={lat:String(_e.latitude),lon:String(_e.longitude),locality:_e.locality,elev:String(_e.elev)};_e.autoZone&&!Fe("zoneNote").textContent&&(n.zone=_e.tz),df(n)}for(let n of["locality","latitude","longitude","elev","tz","autoZone"])Fe(n).onchange=Xf;function rn(){if(o_(),st("zoneNote",""),_e.autoZone)try{let t=is(_e.date,_e.time,_e.tz);if(t<-12||t>14||!Number.isInteger(t*4))throw Error();_e.zone=t}catch{st("zoneNote","Zona u hora local no v\xE1lida. Se mantiene el desfase indicado. Revisa el cambio de hora.")}if(Fe("zone").value=_e.zone,Rt=Cn(_e),_e.model){Fe("day").value=_e.time,Fe("time").value=ia(_e.time),st("alt","Altura "+En(Rt.alt)+"\xB0"),st("dec","Declinaci\xF3n "+En(Rt.dec)+"\xB0"),st("eot","Ecuaci\xF3n del tiempo "+En(Rt.equation,2)+" min \xB7 UTC"+(_e.zone>=0?"+":"")+_e.zone),ra.show(Rt);return}(!Ut||Ut.L!==_e.L||Ut.p!==_e.p||Ut.limbo!==_e.limbo)&&(Ut={...gs(_e.L,_e.p),limbo:_e.limbo}),st("engraving",_e.limbo||5);let n=la(Ut,Rt,_e.dial);Fe("day").value=_e.time,Fe("dial").value=_e.dial,Fe("time").value=ia(_e.time);let e=_e.hour==="civil"?-Rt.correction:0;st("reading",ia(_e.dial+e)),st("target",Vt?"\u2014":ia(Rt.solar+e)),st("limbName",e?"Hora civil en el limbo":"Hora solar en el limbo"),st("sunName",e?"Reloj de pulsera":"Sol aparente"),st("alt","Altura "+En(Rt.alt)+"\xB0"),st("dec","Declinaci\xF3n "+En(Rt.dec)+"\xB0"),st("eot","Ecuaci\xF3n del tiempo "+En(Rt.equation,2)+" min \xB7 UTC"+(_e.zone>=0?"+":"")+_e.zone),st("estimate",n.daylight&&!Vt?ia(_e.dial-Rt.correction)+(n.error?" \xB7 sin ajustar":""):"\u2014"),st("result",Vt?"Busca el equilibrio":n.status),st("error",Vt||!n.daylight?"":(n.error>0?"+":"")+n.error+" s"),Fe("left").style.background=ko(n.left),Fe("right").style.background=ko(n.right),Fe("zoneMark").style.left=50-Ut.p/16*100+"%",Fe("zoneMark").style.width=Ut.p/8*100+"%",Fe("slit").hidden=!n.visible,n.visible&&(Fe("slit").style.left=50+n.shift*25+"%"),st("sign",Vt||!n.visible?"":En(n.contrast*100,2)+" %"),st("instruction",n.daylight?n.central?"Si A brilla m\xE1s, pulsa +. Si B brilla m\xE1s, pulsa \u2212.":"Usa Aproximar. La igualdad fuera de la banda dorada es ambigua.":"Elige una hora con luz solar.");for(let t of["equal","center","blind"])Fe(t).disabled=!n.daylight;st("blind",Vt?"Comprobar":"Practicar"),st("dims","Placas de 36 \xD7 "+En(Ut.height)+" mm \xB7 rendijas de "+En(Ut.p/2,2)+" mm"),st("limit","Zona central \xB1"+En(Ut.capture,0)+" s. Primera igualdad falsa a \xB1"+En(Ut.firstAlias,0)+" s. Un desajuste de 0,01 mm equivale a "+En(Math.atan(.01/Ut.L)*43200/Math.PI)+" s."),Hn?.update(Ut,Rt,_e.dial,n,_e.latitude,e)}function yi(){clearInterval(Vo),Vo=null,st("play","\u25B6 Simular")}function Ho(n){yi(),Vt=!1,_e={...n},n.autoZone===void 0&&(_e.autoZone=!1,_e.locality="",_e.tz="",_e.elev=0),ra.setup(_e),Fe("autoZone").checked=_e.autoZone;for(let e of["locality","tz","elev"])Fe(e).value=_e[e];for(let e of["date","latitude","longitude","zone","p","L"])Fe(e).value=_e[e];qf(),!_e.model&&_e.dial===void 0&&(_e.dial=0,rn(),_e.dial=It(Rt.solar+10)),rn(),Hn?.home()}for(let n of["date","zone","p","L"])Fe(n).onchange=e=>{let t=e.target;if(!t.value||!t.checkValidity()){t.value=_e[n];return}n==="zone"&&(_e.autoZone=!1,Fe("autoZone").checked=!1),yi(),Vt=!1,_e[n]=n==="date"?t.value:+t.value,rn()};Fe("time").onchange=n=>{if(yi(),Vt=!1,n.target.value){let[e,t,i=0]=n.target.value.split(":").map(Number);_e.time=e*3600+t*60+i}rn()};Fe("day").oninput=n=>{yi(),Vt=!1,_e.time=+n.target.value,rn()};Fe("dial").oninput=n=>{_e.dial=+n.target.value,rn()};An("plus",()=>Hn?.zoom(1.2));An("minus",()=>Hn?.zoom(1/1.2));Fe("speed").onchange=yi;An("play",()=>{if(Vo)return yi();Vt=!1,st("play","\u2161 Pausa");let n=performance.now(),e=_e.time;Vo=setInterval(()=>{let t=e+Math.floor((performance.now()-n)*Number(Fe("speed").value)/1e3);t>=86400&&yi(),_e.time!==t&&(_e.time=Math.min(86399,t),rn())},200)});An("adjust",n=>{n.target.dataset.step&&(_e.dial=It(_e.dial+Number(n.target.dataset.step)),rn())});An("center",()=>{_e.dial=It(Math.round(Rt.solar/60)*60),rn(),Hn?.home()});An("equal",()=>{Vt=!1,_e.dial=Rt.solar,rn(),Hn?.home()});An("blind",()=>{yi(),Vt=!Vt,Vt&&(_e.dial=It(Rt.solar+(Math.random()<.5?-1:1)*(10+Math.floor(Math.random()*(Ut.capture-12))))),rn(),Hn?.home()});An("pan",()=>{let n=Fe("pan"),e=n.getAttribute("aria-pressed")!=="true";n.setAttribute("aria-pressed",String(e)),Fe("stage").querySelector("canvas").style.cursor=e?"move":"grab"});An("home",()=>Hn?.home());An("reset",()=>{Ho(_e.model?{...nn,...na(_e.model)}:nn),st("note","")});An("help",()=>ra.manual());function jf(n,e){let t=document.createElement("a");t.href=URL.createObjectURL(e),t.download=n,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)}An("export",async()=>{Fe("export").disabled=!0,st("note","Preparando piezas, escalas y cuaderno\u2026"),await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n)));try{let n={..._e.model?ra.kit():Nf(Ut,_e),...md(_e)},e="";try{n["cuaderno.pdf"]=await ra.book()}catch(t){e=" Falta el cuaderno PDF: vuelve a intentarlo con conexi\xF3n.",console.warn(t)}jf("sundial-"+(_e.model||"libra")+".zip",Bf(n)),st("note","Kit preparado. Empieza por cuaderno.pdf.".replace(/ Empieza.*/,e||" Empieza por cuaderno.pdf."))}catch(n){st("note","No se pudo crear el kit."),console.error(n)}finally{Fe("export").disabled=!1}});function Yf(n){let e={...n};ju(e.model)!==e.model&&Object.assign(e,{...na("patio")}),(e.model==="chronos"||e.model==="polaris")&&delete e.stem;let t=(r,s,a,o=1)=>Number.isFinite(e[r])&&e[r]>=s&&e[r]<=a&&Math.abs(e[r]/o-Math.round(e[r]/o))<1e-8,i=Ff(e);if(!vs(e)||!i&&e.type!==nn.type||!t("time",0,86399)||!i&&!t("dial",0,86399)||!(Number.isFinite(e.latitude)&&e.latitude>=(i?-90:0)&&e.latitude<=90)||!(Number.isFinite(e.longitude)&&Math.abs(e.longitude)<=180)||!t("zone",-12,14,.25)||!/^\d{4}-\d{2}-\d{2}$/.test(e.date)||e.date<Fe("date").min||e.date>Fe("date").max||new Date(e.date+"T00:00Z").toISOString().slice(0,10)!==e.date||e.autoZone!==void 0&&(typeof e.autoZone!="boolean"||typeof e.locality!="string"||typeof e.tz!="string"||!t("elev",-430,6e3)))throw Error();if(i){let r=["date","latitude","longitude","time","zone","locality","tz","elev","autoZone","type","model","size","setting",...Object.keys(Xn)];return{...nn,...Object.fromEntries(r.map(s=>[s,e[s]]))}}return gs(e.L,e.p),Object.fromEntries([...Object.keys(nn),"dial","inscription","limbo"].map(r=>[r,e[r]]))}var a_=SunIdentity.project({panel:Fe("project"),here:()=>({family:"dial",mode:_e.model||"libra"}),save:()=>_e,restore:()=>Fe("reset").click(),async open(n){let e=Yf(n),{model:t="libra"}=_e;Xu.set(t,{..._e}),history.replaceState(null,"","#"+(e.model||"libra")),Ho(e),st("note","")}}),kf;function o_(){clearTimeout(kf),kf=setTimeout(()=>{try{localStorage.setItem("solar.dial."+(_e.model||"libra"),JSON.stringify(_e))}catch{}},500)}function Zf(n){try{let e=Yf(JSON.parse(localStorage.getItem("solar.dial."+n)));return(e.model||"libra")===n?e:null}catch{return null}}var vt=Tu(),$n={...nn};vt.lat!==void 0&&+vt.lat>=0&&+vt.lat<=90&&Math.abs(+vt.lon)<=180&&(Object.assign($n,{latitude:+vt.lat,longitude:+vt.lon,locality:vt.locality||"",tz:vt.zone||nn.tz,elev:Math.round(+vt.elev||0)}),/^\d{4}-\d\d-\d\d$/.test(vt.date)&&($n.date=vt.date));var Vf=ju(location.hash.slice(1));Yu(Vf)&&(Object.assign($n,na(Vf)),+vt.lat<0&&+vt.lat>=-90&&Math.abs(+vt.lon)<=180&&Object.assign($n,{latitude:+vt.lat,longitude:+vt.lon,locality:vt.locality||"",tz:vt.zone||"UTC",elev:+vt.elev||0}),Gf($n));var{latitude:l_,longitude:c_,locality:u_,tz:d_,elev:h_}=$n,Hf=Zf($n.model||"libra");Hf&&Object.assign($n,Hf,vt.lat!==void 0?{latitude:l_,longitude:c_,locality:u_,tz:d_,elev:h_}:{});Ho($n);a_.resume();document.addEventListener("solar-atlas",()=>rn());window.addEventListener("hashchange",()=>{let n=ju(location.hash.slice(1));(Yu(n)||n==="libra")&&Wf(n)});typeof ResizeObserver<"u"&&new ResizeObserver(()=>Hn?.zoom(1)).observe(Fe("stage"));+vt.lat<0&&!$n.model&&st("note","La ubicaci\xF3n guardada est\xE1 al sur. Se abre el ejemplo de Zaragoza.");})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
