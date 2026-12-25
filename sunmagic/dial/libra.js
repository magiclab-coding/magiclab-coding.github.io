(()=>{var es=Math.PI/180,{sin:ts,cos:Ya,tan:X_,atan2:j_,asin:o0,max:l0,min:c0,abs:Y_}=Math;function pn(n){let e=Date.parse(n+"T12:00Z"),t=new Date(e).getUTCFullYear(),i=Date.UTC(t,0,1,12),a=2*Math.PI*(e-i)/(Date.UTC(t+1,0,1,12)-i);return(.006918-.399912*Ya(a)+.070257*ts(a)-.006758*Ya(2*a)+907e-6*ts(2*a)-.002697*Ya(3*a)+.00148*ts(3*a))/es}function Eh(n,e,t){let i=n*es,a=e*es;return o0(c0(1,l0(-1,ts(i)*ts(a)+Ya(i)*Ya(a)*Ya((t-720)*es/4))))/es}var{sin:is,cos:mi,tan:tc,atan:Ah,PI:Nn,abs:ro,round:Rh,max:u0}=Math,Ql=Nn/180,ec=Nn/43200,Gt=n=>(n%86400+86400)%86400,d0=(n,e)=>Gt(n-e+43200)-43200,nc=[.8,1,1.2,1.5],ic=[32,36,40,42];function as(n,e){if(!ic.includes(n)||!nc.includes(e))throw Error("Geometr\xEDa fuera del cat\xE1logo");let t=Math.ceil((10+2*n*tc(23.75*Ql))*10)/10;return{L:n,p:e,aperture:t,height:t+8,width:36,capture:Ah(e/(4*n))/ec,firstAlias:Ah(e/(2*n))/ec}}function Zt({date:n,latitude:e,longitude:t,zone:i,time:a}){let r=Number(n.slice(0,4)),o=Date.UTC(r,0,1),s=2*Nn*(Date.parse(n+"T00:00Z")-o)/(Date.UTC(r+1,0,1)-o),c=229.18*(75e-6+.001868*mi(s)-.032077*is(s)-.014615*mi(2*s)-.040849*is(2*s)),l=Rh(60*(c+4*t-60*i)),u=Gt(a+l),h=pn(n),p=959.63*(1+.0167*mi(s-.05))/3600;return{solar:u,dec:h,radius:p,correction:l,equation:c,alt:Eh(e,h,u/60)}}var Th="",ns=[];function h0(n,e,t,i){let a=[n,e,t,i].join("/");if(a===Th)return ns;Th=a,ns=[];let r=512;for(let o=1;o<=49;o++){let s=0;for(let u=0;u<r;u++){let h=(u+.5)*Nn/r;s+=2/r*is(h)**2*mi(2*Nn*o*n/e*tc(i*mi(h)/mi(t)))}let c=0;for(let u=0;u<41;u++){let p=(450+200*(u+.5)/41)*1e-6*n*o/(e*e*mi(t)),d=Rh(p),f=.5-ro(p-d);c+=mi(Nn*o*d)*is(Nn*o*f)/(Nn*o*41)}let l=2*s*c;ns.push({m:o,A:l,B:l*is(Nn*o/2)/(Nn*o)})}return ns}function Ch(n,e=!1){let t=e?.5:.25;for(let i of ns)t+=(e?i.A:i.B)*mi(2*Nn*i.m*n);return u0(0,t)}function so(n,e,t){let{L:i,p:a}=n,r=d0(t,e.solar),o=ec*r,s=e.alt>0,l=ro(o)<Nn/2?i*tc(o):Math.sign(r)*(1/0),u=s&&ro(l)<=1.5,h=u&&ro(l)<a/4,p=0,d=0;u&&(h0(i,a,e.dec*Ql,e.radius*Ql),p=Ch(l/a+.25),d=Ch(l/a-.25));let f=u?(d-p)/(d+p):null,x=s?u?h?r===0?"En equilibrio":r>0?"Atrasa el cabezal":"Adelanta el cabezal":"Fuera de la franja central":"Fuera del campo":"Sol bajo el horizonte";return{daylight:s,visible:u,central:h,error:r,shift:l,left:p,right:d,contrast:f,status:x}}var Ph=864e5,at=n=>n.hour==="civil",Xn=n=>60*(n.zone||0)-4*(n.longitude||0),ha=n=>Zt({date:n,latitude:0,longitude:0,zone:0,time:43200}).equation,p0=n=>((n+720)%1440+1440)%1440-720,Ih=n=>p0(Xn(n)-ha(n.date)),ac=new Map;function Ft(n){if(n=Number(n)||2026,!ac.has(n)){let e=Date.UTC(n,0,1),t=Math.round((Date.UTC(n+1,0,1)-e)/Ph),i=Array.from({length:t},(c,l)=>{let u=new Date(e+l*Ph).toISOString().slice(0,10);return{date:u,month:+u.slice(5,7)-1,day:+u.slice(8),dec:pn(u),e:ha(u)}}),a=i.reduce((c,l,u)=>l.dec<i[c].dec?u:c,0),r=i.reduce((c,l,u)=>l.dec>i[c].dec?u:c,0),o=[...i.slice(a),...i.slice(0,r+1)],s=i.slice(r,a+1);ac.set(n,{days:i,up:o,down:s})}return ac.get(n)}var yt=n=>(n.date||"2026").slice(0,4),gi=n=>Ft(yt(n)).up.some(e=>e.date===n.date),Lh={up:"diciembre a junio",down:"junio a diciembre"},oo=(n,e,t)=>(e-Xn(n)+t-720)*Math.PI/720;var Oi=Math.PI/180,{sin:lo,cos:rs,tan:f0,hypot:rc}=Math,vt={patio:{name:"Umbra",label:"Analem\xE1tico \xB7 t\xFA eres el gnomon",diameter:3600,min:1200,max:9e3,range:[600,2400,1,1650],adjust:"Estatura \xB7 mm",accent:"Ponte sobre la fecha y tu sombra dar\xE1 la hora.",ref:"analemmatic-sundial?sku=BSU001",why:"Las horas forman una elipse en el suelo y el gnomon eres t\xFA. Como est\xE1s de pie y no inclinado hacia el polo, tu lugar cambia con la fecha. Por eso hay un calendario en el centro.",set:"Traza la l\xEDnea este\u2013oeste y su perpendicular hacia el norte verdadero, no el de la br\xFAjula. Lleva a ese cruce las medidas del fichero de coordenadas. Los valores negativos van al oeste y al sur.",use:"Coloca los pies sobre la fecha, a los lados de la l\xEDnea central. Junta las manos por encima de la cabeza para afilar la sombra. Lee la hora hacia la que apunta. Si no llega, prolonga su direcci\xF3n con la vista o con una cuerda.",steps:["Elige un suelo llano sin sombras. Marca el cruce de los ejes y el norte verdadero en el mediod\xEDa solar.","Sit\xFAa con dos cintas m\xE9tricas las horas en la elipse. Comprueba que las 6 y las 18 equidistan del centro.","Encastra la losa del calendario centrada en el cruce, con junio hacia el polo visible.","Coloca las baldosas horarias enrasadas y antideslizantes. F\xEDjalas despu\xE9s de comprobar dos lecturas."],check:"En los equinoccios te sit\xFAas en el centro. En el mediod\xEDa solar la sombra sigue la l\xEDnea central. En el hemisferio sur las 12 quedan al sur.",math:"La elipse tiene por semieje menor el mayor multiplicado por el seno de la latitud. El calendario se desplaza el semieje por el coseno de la latitud y la tangente de la declinaci\xF3n."}};function ai(n){let e=n.size/2,t=n.latitude*Oi,i=e*lo(t),a=p=>[e*lo(p),i*rs(p),0],r=p=>e*rs(t)*f0(p*Oi),o=(n.date||"2026").slice(0,4),s=Array.from({length:24},(p,d)=>{let f=o+"-"+String(1+(d>>1)).padStart(2,"0")+"-"+(d%2?"15":"01");return[f,r(pn(f))]}),c=at(n)?-Xn(n)*Oi/4:0,l=p=>a((p-720)*Oi/4+c),u=p=>s.some(([d])=>{let f=(p-720)*Oi/4+(at(n)?c+ha(d)*Oi/4:0),x=pn(d)*Oi;return lo(t)*lo(x)+rs(t)*rs(x)*rs(f)>0}),h=Array.from({length:24},(p,d)=>d).filter(p=>u(p*60));return{A:e,B:i,point:a,shift:r,dates:s,hour:l,lit:u,hours:h}}function Dh(n,e){let{A:t,B:i,point:a,shift:r,hour:o,hours:s}=ai(n),c=r(e.lat),l=[0,c,0],u=[0,c,n.setting],[h,p,d]=e.dir,f=a(e.h),x=rc(h,p),g=d>0?n.setting*x/d:0,m=rc(f[0],f[1]-c),_=s.map(S=>o(S*60)).some(([S,w])=>rc(Math.max(0,Math.abs(S)-t*.245),Math.max(0,Math.abs(w)-t*.46))<t*.038),v=d<=0?"Sol bajo el horizonte":Math.abs(i)<t*.02?"Elipse degenerada cerca del ecuador":x<1e-6||m<t*1e-5?"Sin direcci\xF3n de lectura":"",b=Math.min(g,1.35*t)/(x||1),R=[-h*b,c-p*b,0];return{...e,conflict:_,origin:u,foot:l,src:e.dir,hit:R,line:[l,R],target:f,reach:g,short:g<m,reason:v,active:!v,footprint:t*.025}}var sc=["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];function co(n){let{A:e,point:t,dates:i,hour:a,lit:r}=ai(n),o=[],s=[],c=(l,u=0)=>o.push({points:l,type:u});c(Array.from({length:181},(l,u)=>t(u*2*Oi)),2),c([[0,-e*.44,0],[0,e*.44,0]],1);for(let l=0;l<1440;l+=n.division||15){if(!r(l))continue;let u=a(l);l%60?c([u.map(h=>h*1.02),u.map(h=>h*(l%30?.985:.965))]):s.push({p:u,t:String(l/60),big:!0})}return i.forEach(([l,u],h)=>{let p=h<12?-1:1;if(c([[0,u,0],[p*e*(h%2?.04:.07),u,0]],h%2?0:1),h%2===0&&s.push({p:[p*e*(at(n)?.112:.15),u,0],t:sc[h/2]}),at(n)&&h%2===0){let d=Math.round(-ha(l));s.push({p:[p*e*.197,u,0],t:(d>0?"+":d<0?"\u2212":"")+Math.abs(d)})}}),{lines:o,labels:s}}function Nh(n){let{A:e,B:t,dates:i,hour:a,hours:r}=ai(n),o=e*2.4,s=Math.max(e*1.4,Math.abs(t)*2.4),c=n.latitude<0,l=T=>+T.toFixed(3),u=["marca;este_mm;norte_mm"];for(let T of r)u.push(T+":00;"+a(T*60).slice(0,2).map(l).join(";"));for(let[T,y]of i)u.push(T+";0;"+l(y));let{lines:h,labels:p}=co(n),d=T=>[l(o/2+T[0]),l(s/2-T[1])],f=(T,y,M,N,F=c)=>'<text x="'+l(T)+'" y="'+l(y)+'" font-size="'+l(M)+'" dominant-baseline="central"'+(F?' transform="rotate(180 '+l(T)+" "+l(y)+')"':"")+">"+N+"</text>",x=(T,y,M=[0,0,T,y])=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+l(T)+'mm" height="'+l(y)+'mm" viewBox="'+M.map(l).join(" ")+'">',g=x(o,s)+'<g fill="none" stroke="#154b50" stroke-width="'+l(e*.002)+'">'+h.map(T=>'<polyline points="'+T.points.map(d).join(" ")+'"/>').join("")+p.filter(T=>T.big).map(({p:T})=>{let[y,M]=d(T);return'<circle cx="'+y+'" cy="'+M+'" r="'+l(.048*e)+'"/>'}).join("")+'</g><g font-family="Georgia,serif" text-anchor="middle">'+p.map(({p:T,t:y,big:M})=>f(...d(T),e*(M?.05:.036),y)).join("")+f(o*.94,s*.08,e*.06,"N \u2191",!1)+"</g></svg>",m=.048*e,_=.49*e,v=.92*e,b=(T,y)=>{let M=y%6*2.2*m+1.1*m,N=Math.floor(y/6)*2.2*m+1.1*m;return'<circle fill="none" stroke="#154b50" stroke-width="1" cx="'+l(M)+'" cy="'+l(N)+'" r="'+l(m)+'"/>'+f(M,N,m*1.05,T,!1)},R=x(13.2*m,Math.ceil(r.length/6)*2.2*m)+'<g font-family="Georgia,serif" text-anchor="middle">'+r.map(b).join("")+"</g></svg>",S=T=>T.points.every(([y,M])=>Math.abs(y)<=_/2&&Math.abs(M)<=v/2),w=([T,y])=>[l(_/2+T),l(v/2-y)],A=x(_,v)+'<rect width="'+l(_)+'" height="'+l(v)+'" rx="'+l(.04*e)+'" fill="none" stroke="#154b50"/><g fill="none" stroke="#154b50" stroke-width="'+l(e*.003)+'">'+h.filter(S).map(T=>'<polyline points="'+T.points.map(w).join(" ")+'"/>').join("")+'</g><g font-family="Georgia,serif" text-anchor="middle">'+p.filter(T=>!T.big).map(({p:T,t:y})=>f(...w(T),e*.036,y)).join("")+"</g></svg>";return{"replanteo.svg":g,"calendario.svg":A,"numeros.svg":R,"coordenadas.csv":u.join(`
`)}}var Ze=(n,e=!0)=>"<path"+(e?' class="moving"':"")+' stroke="#edc489" stroke-width="3" d="'+n+'"/>',qe=n=>'<path d="'+n+'"/>',ss=(n,e,t=4)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" fill="#edc489" stroke="none"/>',lt={place:qe("M96 50a38 38 0 1 0 76 0a38 38 0 1 0-76 0M134 12V88M96 50H172M103 30H165M103 70H165M134 12q-26 38 0 76M134 12q26 38 0 76")+ss(146,34,5)+Ze("M214 14L156 31"),hours:qe("M44 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M74 24V30M74 70V76M48 50H54M94 50H100M164 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M194 24V30M194 70V76M168 50H174M214 50H220M116 50H150M144 44L150 50 144 56")+Ze("M74 50V33",!1)+Ze("M194 50L208 38"),file:qe("M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108")+Ze("M148 50H196M184 38L196 50 184 62"),library:qe("M60 20H112V48H60ZM68 58H120V86H68ZM60 34H112M68 72H120")+Ze("M136 50H186M174 38L186 50 174 62")+qe("M200 26V74"),matrix:qe("M92 20q42 22 84 0V80q-42 22-84 0ZM92 20q42-22 84 0")+Ze("M106 44H122M130 47H146M154 44H166M106 62H122M130 65H146M154 62H166",!1),planar:qe("M52 78L96 18H172L128 78ZM96 88L140 28H216L172 88Z")+Ze("M66 10L122 50 178 90"),sequence:qe("M34 30H86V70H34ZM108 30H160V70H108ZM182 30H234V70H182ZM92 50H102M166 50H176")+Ze("M60 40V60M126 40H142V60H126M200 40H216V50H202M216 50V60H200",!1),compare:qe("M50 22H106V78H50ZM69 22V78M87 22V78M50 41H106M50 60H106M162 22H218V78H162ZM181 22V78M199 22V78M162 41H218M162 60H218M118 45H150M118 55H150")+Ze("M55 27H64V36H55ZM74 46H82V55H74ZM167 27H176V36H167Z",!1)+'<path class="moving" stroke="#e9826b" stroke-width="3" d="M204 65H213V73H204Z"/>',diagnosis:qe("M38 80H230M38 80V16")+Ze("M46 74Q74 72 88 34T126 24T160 64T222 72")+'<path stroke-dasharray="5 5" d="M38 46H230"/>',receiver:qe("M74 84a60 60 0 0 1 120 0M126 84a8 8 0 0 1 16 0ZM126 82L78 72M142 82L190 72")+Ze("M134 6V68M134 24L118 40M134 24L150 40",!1),engrave:qe("M40 18H228V82H40ZM40 34H52M40 50H58M40 66H52M228 34H216M228 50H210M228 66H216")+Ze("M84 66Q134 20 184 66")+qe("M116 74H152"),mechanics:qe("M58 34H122V66H58ZM146 40H206V60H146ZM206 28V72H218V28Z")+Ze("M142 50H70M80 42L70 50 80 58"),channel:qe("M80 10V36M80 62V90M80 36L188 36M80 62H188M188 10V36M188 62V90")+Ze("M40 34L82 45 186 55 228 66"),warning:qe("M88 14H122V86H88ZM132 14H166V86H132Z")+Ze("M60 50H88M166 50H194M80 43L88 50 80 57M174 43L166 50 174 57"),ring:qe("M94 54a40 34 0 1 0 80 0a40 34 0 1 0-80 0M106 54a28 23 0 1 0 56 0a28 23 0 1 0-56 0M126 20V12H142V20")+Ze("M94 96H174M102 91L94 96M166 91L174 96",!1),aperture:qe("M94 14V42M94 58V86M106 14V46M106 54V86M202 14V86")+Ze("M36 34L98 48M98 50L202 62M98 52L202 74"),heart:qe("M98 50a36 36 0 1 0 72 0a36 36 0 1 0-72 0")+Ze("M134 28V14M134 72V86M112 50H98M156 50H170M118 34L108 24M150 34L160 24M118 66L108 76M150 66L160 76")+ss(134,50,8),axis:qe("M50 84H218M134 84L190 18M134 84V22")+Ze("M134 40A44 44 0 0 1 162 51"),balance:qe("M64 26H116V74H64ZM152 26H204V74H152Z")+'<path fill="#edc489" fill-opacity=".85" stroke="none" d="M70 32H110V68H70ZM158 32H198V68H158Z"/>'+Ze("M134 18V82"),grating:qe("M70 14V86M84 14V86M98 14V86M112 14V86M170 14V86M184 14V86M198 14V86M212 14V86")+Ze("M40 30L77 40 177 66 232 80"),hanging:qe("M134 4V24M129 24a5 5 0 1 0 10 0a5 5 0 1 0-10 0M106 58a28 30 0 1 0 56 0a28 30 0 1 0-56 0")+Ze("M104 62Q134 78 164 54"),spindle:qe("M134 4V18M134 82V96M134 18C122 34 150 44 144 58C140 70 128 72 134 82M134 18C146 34 158 44 152 58C148 70 140 72 134 82")+Ze("M60 26L128 50"),prism:qe("M102 16H166L196 84H72Z")+Ze("M96 2L134 16 126 84"),ticks:qe("M34 66H234M34 66V34M84 66V34M134 66V34M184 66V34M234 66V34M44 66V54M54 66V54M64 66V54M74 66V54M94 66V54M104 66V54M114 66V54M124 66V54M144 66V54M154 66V54M164 66V54M174 66V54M194 66V54M204 66V54M214 66V54M224 66V54")+Ze("M112 14L120 48"),band:qe("M60 22Q134 82 208 22V58Q134 118 208 58M60 22V58Q134 100 208 58")+Ze("M134 58V80M128 64L134 58 140 64M128 74L134 80 140 74"),sphere:qe("M60 10L208 90")+ss(134,50,12)+Ze("M92 34L112 44M156 56L176 66",!1),style:qe("M60 12H208V88H60ZM74 80L120 30M100 82L122 30M134 84L126 30M168 82L130 30M194 78L134 30")+Ze("M126 28L150 56"),dome:qe("M62 82a72 72 0 0 1 144 0M72 82a62 62 0 0 1 124 0")+Ze("M190 24L134 82 86 44"),height:qe("M92 20H176V80H92Z")+Ze("M196 22V78M189 30L196 22 203 30M189 70L196 78 203 70"),map:qe("M56 20Q134 2 212 20V80Q134 62 56 80ZM56 50Q134 32 212 50M108 12V72M160 12V72")+Ze("M74 38q14-14 26 0t26-4M150 44q14 12 34-2"),seasons:qe("M56 12V88H216")+Ze("M64 26Q134 58 208 26M64 52H208M64 80Q134 58 208 80"),finish:qe("M104 18H164V82H104Z")+Ze("M114 74L154 26M114 54L138 26M130 74L154 46"),plaque:qe("M54 30H214V70H54ZM64 50h.1M204 50h.1")+Ze("M88 50H180"),silhouette:qe("M24 14H94V86H24ZM36 72Q38 22 58 40T84 30V72ZM150 16Q116 54 146 74T180 32ZM222 26Q178 66 222 82T252 52Z")+Ze("M100 50H124M116 43L124 50 116 57"),lamp:qe("M236 10V90M124 28Q88 56 132 72L146 36Z")+ss(20,50,8)+Ze("M32 48L232 14M32 52L232 86"),pieces:qe("M134 90V10M76 56H192M112 36Q142 12 162 46T116 72Z")+Ze("M90 30Q146 4 188 42L177 41M188 42L187 31"),suspend:qe("M40 8H236M88 8V42M186 8V42")+qe("M50 66a38 20 0 1 0 76 0a38 20 0 1 0-76 0M150 66a36 20 0 1 0 72 0a36 20 0 1 0-72 0")+Ze("M128 66H148"),about:qe("M42 84H226M134 84V36")+ss(70,22,9)+Ze("M134 36L200 84")},m0=n=>[...n.querySelectorAll("label")].filter(e=>!e.closest("[hidden]")).map(e=>e.firstChild?.textContent.trim()||"").filter(Boolean),Uh=(n,e)=>{let t=m0(e);return n.filter(([i,,a])=>a||t.some(r=>r.startsWith(i))).map(i=>i.slice(0,2))},zh={title:"Sol y ubicaci\xF3n",art:lt.place,lead:"Un reloj de sol solo acierta en el lugar para el que se calcul\xF3. Dile d\xF3nde lo vas a usar.",rows:[["Localidad","Escribe tu ciudad o toca el mapa. Rellena las coordenadas por ti."],["Latitud","Decide la inclinaci\xF3n del reloj. Es el dato que m\xE1s conviene acertar."],["Longitud","Cada grado son cuatro minutos de diferencia con el reloj de pulsera. Al oeste es negativa."],["Altitud","Queda anotada en el proyecto."],["Zona horaria","Convierte la hora solar en la oficial, con el cambio de verano incluido. Rev\xEDsala si vives cerca de una frontera."],["UTC","Diferencia con la hora universal. En la Espa\xF1a peninsular es +1 en invierno y +2 en verano."]]},g0=[[/^Secuenciador/,{art:lt.sequence,lead:"Aqu\xED decides qu\xE9 dibuja la luz y a qu\xE9 hora. Cada fotograma es un estado del reloj: el Sol va pasando de uno a otro sin motores.",rows:[["Distribuci\xF3n","Secuencia reparte los fotogramas a intervalos iguales. Puntual da a cada uno su propia fecha y hora."],["Contenido","Reloj escribe las horas. Personalizado te deja dibujar, escribir o importar."],["Fecha de dise\xF1o","El d\xEDa en que la lectura ser\xE1 m\xE1s n\xEDtida."],["Preconfiguraci\xF3n","Recorridos ya preparados: ma\xF1ana, centro del d\xEDa, tarde o el d\xEDa completo."],["Hora central","El momento que queda en el medio de la secuencia."],["Intervalo","Tiempo entre dos fotogramas. Si se mezclan dos cifras, aum\xE9ntalo."],["Estados","Cu\xE1ntos fotogramas caben. M\xE1s estados alargan el recorrido y estrechan los tabiques."],["Tipograf\xEDa","Forma de las cifras. Las sencillas se leen mejor de lejos."],["Texto o versos","Una l\xEDnea por fotograma."],["Im\xE1genes","Las convierte en puntos blancos y negros. Funcionan mejor las muy contrastadas."],["Biblioteca","Ejemplos listos para partir de algo."],["Aplicar","Hasta que no lo pulsas, la pieza no cambia.",!0]]}],[/^Biblioteca/,{art:lt.library,lead:"Guarda tus secuencias para reutilizarlas. Contienen los dibujos y sus horas, no las medidas del reloj.",rows:[["Guardar","La deja en este navegador.",!0],["Exportar JSON","La descarga para compartirla o llevarla a otro ordenador.",!0]]}],[/^Comparar/,{art:lt.compare,lead:"Pon frente a frente lo que quer\xEDas dibujar y lo que la luz dibuja de verdad.",rows:[["Mapa anual","Muestra en qu\xE9 d\xEDas y horas se lee bien. Las zonas flojas suelen ser los extremos del d\xEDa.",!0],["Capturar dise\xF1o","Guarda una foto del estado actual para compararla despu\xE9s de un cambio.",!0]]}],[/^Receptor/,{art:lt.receiver,lead:"Es la pantalla donde se posa la luz. Su forma y su distancia deciden el tama\xF1o de las cifras y su nitidez.",rows:[["Geometr\xEDa","La conc\xE9ntrica envuelve al gnomon y la lectura se mantiene a la misma distancia todo el d\xEDa. Tambi\xE9n puedes proyectar sobre una pared, una esfera o la mesa."],["Di\xE1metro de la pantalla","Cu\xE1ntas veces mide lo que el gnomon, de 3 a 10. M\xE1s grande luce m\xE1s, pero difumina los bordes, porque el Sol no es un punto. El panel avisa si las cifras dejan de leerse."],["Radio o distancia","Separaci\xF3n hasta el centro del gnomon."],["Apertura","Cu\xE1nto rodea al gnomon. Las primeras y las \xFAltimas horas necesitan un arco amplio."],["Espesor","Grosor de la pared. No afecta a la lectura, s\xED a la rigidez y al peso."],["Giro","Gira la pantalla alrededor del eje."],["X norte","Mueve la pantalla respecto al gnomon. Con todo a cero queda centrada."],["Material","La cer\xE1mica es porcelana blanca con el borde dorado. Refleja mucha luz y se lee bien de d\xEDa. El negro da m\xE1s contraste en interiores."],["Acabado","El mate evita reflejos. El transl\xFAcido solo cambia el aspecto en el visor."],["Sujeci\xF3n del receptor","Las pantallas conc\xE9ntricas se apoyan en dos ramas de cer\xE1mica que salen de debajo del gnomon y las abrazan por detr\xE1s, sin dar sombra en las cifras. Las paredes llevan dos pies atornillados."],["Optimizar receptor","Prueba varias formas y elige la que recoge m\xE1s luz.",!0]]}],[/^Inscripciones/,{art:lt.engrave,lead:"L\xEDneas, textos y marcas que se graban en la pantalla. Aqu\xED el reloj se vuelve tuyo.",rows:[["Escala de referencia","A\xF1ade una regla en el borde."],["Trayectorias","Dibuja por d\xF3nde pasa la luz en cada estaci\xF3n o cada mes."],["Intervalo","Separaci\xF3n entre las horas dibujadas."],["Cuadr\xEDcula","Una trama de apoyo para medir."],["Filete","Marco del borde."],["Firma y serie","Tu nombre, una fecha o una dedicatoria."],["Coordenadas","Escribe la latitud y la longitud."],["Trazo","Grosor de las l\xEDneas. Comprueba el m\xEDnimo de tu l\xE1ser o tu fresa."],["Texto","Altura de las letras."],["Franja libre","Zona sin grabar para que nada tape las cifras."],["X \xB7 mm","Posici\xF3n de la firma."],["Tinta","Color en el visor."],["Importar l\xEDneas","Trae tu propio dibujo en SVG."],["Aplicar en 3D","Lleva los cambios a la pantalla. Rep\xEDtelo si mueves el montaje.",!0]]}],[/^Mecánica/,{art:lt.mechanics,lead:"Todo lo que convierte el dibujo en un objeto: base, ejes, tornillos y el margen para que encajen.",rows:[["Proceso","Con qu\xE9 vas a fabricar la matriz. Rellena los dos l\xEDmites siguientes."],["Pared m\xEDnima","Lo m\xE1s fino que resiste tu material. Por debajo, el taller te avisa."],["Detalle m\xEDnimo","La ranura m\xE1s estrecha que tu m\xE1quina deja limpia."],["Colecci\xF3n","Cinco presentaciones de la misma mec\xE1nica."],["Juego radial","Holgura entre piezas que encajan. Si entran forzadas, aum\xE9ntala."],["Pedestal","Altura de la columna."],["Graduaci\xF3n","Separaci\xF3n entre las marcas del limbo."],["Calcular despiece","Crea las piezas, comprueba que no chocan y estima si el conjunto se mantiene en pie.",!0],["Probeta","Un trozo peque\xF1o de la zona m\xE1s densa. Impr\xEDmelo antes que la pieza entera.",!0]]}],[/Revisar/,{art:lt.warning,lead:"Avisa de lo que tu m\xE1quina podr\xEDa no resolver, como paredes o ranuras demasiado finas. No cambia nada por su cuenta.",rows:[["Si aparece un aviso","Aumenta el di\xE1metro, quita filas o reduce estados. Despu\xE9s comprueba que las cifras se siguen leyendo.",!0]]}],[/^Secuencia$|dibujo/i,{art:lt.sequence,lead:"Edita el fotograma elegido punto a punto. Un punto encendido abre un canal para la luz.",rows:[["Tocar un punto","Lo enciende o lo apaga.",!0],["Aplicar","Vuelve a perforar la matriz con tu dibujo.",!0]]}],[/^Sol y ubicación|^Lugar/,zh],[/^Inspección/,{art:lt.channel,lead:"Mira dentro de un solo canal y sigue el rayo desde que entra hasta que sale.",rows:[["Columna","Posici\xF3n a lo largo del reloj."],["Fila","Posici\xF3n a lo alto de la cifra."],["Cegar p\xEDxel","Tapa ese canal en la simulaci\xF3n. As\xED ves qu\xE9 punto de la imagen depend\xEDa de \xE9l.",!0]]}],[/^Diagnóstico/,{art:lt.diagnosis,lead:"Recorre todas las horas del programa y te dice cu\xE1les se leen bien y cu\xE1les no.",rows:[["Se\xF1al","Luz que llega a los puntos encendidos. Cuanta m\xE1s, mejor.",!0],["Rojo","Luz que se cuela donde no debe. Se corrige con tabiques m\xE1s gruesos o menos estados.",!0],["Naranja","Un punto que deber\xEDa brillar y se queda corto. Prueba con una ranura m\xE1s ancha.",!0]]}]],x0={art:lt.matrix,lead:"El cuerpo del reloj es un cilindro atravesado por canales. Cada punto de la cifra necesita el suyo, as\xED que aqu\xED se reparte el espacio.",rows:[["Di\xE1metro","Un cuerpo mayor deja paredes m\xE1s gruesas y cabe m\xE1s detalle."],["Ranura","Ancho de cada canal. M\xE1s ancho da m\xE1s luz, pero puede mezclar dos horas."],["Tabique m\xEDnimo","Grosor de la pared entre canales. Con 0 se usa el reparto original."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto. M\xE1s filas dejan menos sitio a cada una."],["Paso axial","Qu\xE9 parte de cada paso queda abierta a lo largo del eje."],["Longitud","Largo de la zona con cifras."],["Candados","Fijan una medida para que Optimizar no la cambie.",!0]]},y0={art:lt.planar,lead:"Dos l\xE1minas perforadas hacen el trabajo. La luz pasa solo cuando un agujero de la primera queda alineado con otro de la segunda.",rows:[["Forma de las l\xE1minas","Planas, o curvas como dos trozos de tubo, uno dentro del otro. En las curvas la parte abombada mira al Sol."],["Arco","Cu\xE1nto se curvan. Autom\xE1tico usa el arco m\xE1s cerrado que conserva todas las horas."],["Abertura","Tama\xF1o de cada ventana. M\xE1s grande da m\xE1s luz y tambi\xE9n m\xE1s fugas."],["Separaci\xF3n","Distancia entre l\xE1minas. Al separarlas, las horas se distinguen mejor."],["Espesor","Grosor de cada l\xE1mina. Si es alto, tapa los rayos inclinados."],["Tabique m\xEDnimo","Material que queda entre dos ventanas."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto."]]},v0={art:lt.axis,lead:"Mueve el reloj como lo har\xEDas con las manos. El eje apunta al polo y el resto se ajusta a la fecha.",rows:[["Inclinaci\xF3n estacional","Inclina el gnomon para seguir la altura del Sol en cada \xE9poca."],["Giro polar","Gira el gnomon sobre su eje. Un grado son cuatro minutos."],["Elevaci\xF3n","Sube el conjunto sobre la mesa."],["Autom\xE1tico","Busca la posici\xF3n correcta para la fecha elegida.",!0]]},b0=[[/^Sol y aro/,{art:lt.heart,lead:"El adorno que rodea al orificio. Es la parte m\xE1s personal del anillo y no cambia la lectura.",rows:[["Motivo","Elige un sol o trae tu propio dibujo."],["Rayos","Cu\xE1ntas puntas lleva."],["Trazo","Grosor de las l\xEDneas."],["\xD8 aro","Tama\xF1o del c\xEDrculo que rodea al orificio."],["Radio final","Hasta d\xF3nde llegan los rayos."],["Lado","Tama\xF1o de tu dibujo."],["Orientaci\xF3n","Gira el adorno."]]}],[/^Medidas/,{art:lt.ring,lead:"Aqu\xED decides el tama\xF1o del anillo y sus metales. Un anillo m\xE1s grande separa las horas y se lee mejor.",rows:[["\xD8 exterior","Di\xE1metro del anillo. Si lo vas a llevar puesto, empieza por aqu\xED."],["Ancho","Deja sitio a los meses y al grabado."],["Pared total","M\xE1s gruesa resiste mejor y pesa m\xE1s."],["Colgante","La forma del asa por la que pasa el cord\xF3n."],["Cuerpo","Metal de la pieza principal."],["Collar","Metal de la banda que gira. En otro tono se distingue mejor."]]}],[/^Óptica/,{art:lt.aperture,lead:"Un orificio diminuto deja pasar un hilo de luz, y ese punto se\xF1ala la hora en el interior.",rows:[["Juego radial","Holgura del collar giratorio. Con poca se atasca y con mucha baila."],["\xC1ngulo base","Altura del orificio respecto al colgante. Depende de tu latitud."],["Abertura","Tama\xF1o del orificio. M\xE1s grande se encuentra antes, m\xE1s peque\xF1o lee m\xE1s fino."],["Perforaci\xF3n","Forma del orificio, y por tanto del punto de luz."],["Diafragma","El c\xF3nico tapa menos los rayos inclinados."],["Espesor \xF3ptico","Grosor del metal junto al orificio. Cuanto m\xE1s fino, m\xE1s horas entra el Sol."]]}],[/^Lugar|^Sol y ubicación/,zh]];function oc(n,e,t){return e==="ring"?b0.find(([i])=>i.test(n))?.[1]:/^Posición/.test(n)?v0:/^Instrumento/.test(n)?t?y0:x0:g0.find(([i])=>i.test(n))?.[1]}var aM={title:"Simulaci\xF3n solar",art:lt.hours,lead:"Elige un d\xEDa y una hora, y el Sol se coloca en su sitio.",rows:[["Hora civil","La de tu reloj de pulsera en el lugar elegido.",!0],["Hora solar","La que marca la sombra. Se diferencian por la longitud, el horario de verano y la ecuaci\xF3n del tiempo.",!0],["Simular","Pone el Sol en marcha. Elige la velocidad junto al bot\xF3n y p\xE1ralo cuando quieras mirar con calma.",!0]]},rM={title:"Equilibrio",art:lt.balance,lead:"Libra no se\xF1ala la hora con una sombra. La encuentra cuando las dos ventanas brillan igual.",rows:[["Qu\xE9 hacer","Gira el cabezal hasta centrar la l\xEDnea de luz entre las marcas. Despu\xE9s iguala A y B.",!0],["El porcentaje","Diferencia de brillo entre las dos ventanas. Cero es el equilibrio.",!0],["Cuidado","Las ventanas tambi\xE9n se igualan en posiciones falsas. Solo vale la que tiene la rendija centrada.",!0]]},sM={title:"\xD3ptica y fabricaci\xF3n",art:lt.grating,lead:"Dos tramas de l\xEDneas muy finas convierten un giro min\xFAsculo en un cambio de brillo que se ve a simple vista.",rows:[["Separaci\xF3n","Distancia entre las tramas. Al aumentarla, el ajuste es m\xE1s sensible."],["Paso","Distancia entre l\xEDneas. M\xE1s fino es m\xE1s sensible y m\xE1s dif\xEDcil de imprimir."],["Imprimir","Usa pel\xEDcula de alta opacidad al 100 %. Si la impresora ajusta el tama\xF1o, el reloj deja de funcionar.",!0]]};var{PI:uo,sin:dc,cos:Bh,abs:Un,round:kh,min:Vh,max:hM}=Math,Za=uo/180,lc=864e5,Bi=15,ki=[["Pago Pago",-14.28,-170.7,"Pacific/Pago_Pago"],["Honolulu",21.31,-157.86,"Pacific/Honolulu"],["Marquesas",-8.91,-140.1,"Pacific/Marquesas"],["Anchorage",61.22,-149.9,"America/Anchorage"],["Los \xC1ngeles",34.05,-118.24,"America/Los_Angeles"],["Denver",39.74,-104.99,"America/Denver"],["M\xE9xico",19.43,-99.13,"America/Mexico_City"],["Nueva York",40.71,-74.01,"America/New_York"],["Bogot\xE1",4.71,-74.07,"America/Bogota"],["Quito",-.18,-78.47,"America/Guayaquil"],["Lima",-12.05,-77.04,"America/Lima"],["Santiago",-33.45,-70.67,"America/Santiago"],["Caracas",10.48,-66.9,"America/Caracas"],["San Juan T.",47.56,-52.71,"America/St_Johns"],["Buenos Aires",-34.6,-58.38,"America/Argentina/Buenos_Aires"],["S\xE3o Paulo",-23.55,-46.63,"America/Sao_Paulo"],["Noronha",-3.85,-32.42,"America/Noronha"],["Azores",37.74,-25.67,"Atlantic/Azores"],["Londres",51.51,-.13,"Europe/London"],["Las Palmas",28.12,-15.43,"Atlantic/Canary"],["Reikiavik",64.15,-21.94,"Atlantic/Reykjavik"],["Madrid",40.42,-3.7,"Europe/Madrid"],["Par\xEDs",48.86,2.35,"Europe/Paris"],["Berl\xEDn",52.52,13.4,"Europe/Berlin"],["Roma",41.9,12.5,"Europe/Rome"],["Estocolmo",59.33,18.07,"Europe/Stockholm"],["Atenas",37.98,23.73,"Europe/Athens"],["El Cairo",30.04,31.24,"Africa/Cairo"],["Johannesburgo",-26.2,28.05,"Africa/Johannesburg"],["Mosc\xFA",55.76,37.62,"Europe/Moscow"],["Nairobi",-1.29,36.82,"Africa/Nairobi"],["Teher\xE1n",35.69,51.39,"Asia/Tehran"],["Dub\xE1i",25.2,55.27,"Asia/Dubai"],["Kabul",34.56,69.21,"Asia/Kabul"],["Karachi",24.86,67.01,"Asia/Karachi"],["Delhi",28.61,77.21,"Asia/Kolkata"],["Katmand\xFA",27.72,85.32,"Asia/Kathmandu"],["Daca",23.81,90.41,"Asia/Dhaka"],["Rang\xFAn",16.87,96.2,"Asia/Yangon"],["Bangkok",13.76,100.5,"Asia/Bangkok"],["Pek\xEDn",39.9,116.41,"Asia/Shanghai"],["Eucla",-31.68,128.88,"Australia/Eucla"],["Tokio",35.68,139.69,"Asia/Tokyo"],["Adelaida",-34.93,138.6,"Australia/Adelaide"],["S\xEDdney",-33.87,151.21,"Australia/Sydney"],["Lord Howe",-31.55,159.08,"Australia/Lord_Howe"],["Numea",-22.27,166.46,"Pacific/Noumea"],["Auckland",-36.85,174.76,"Pacific/Auckland"],["Chatham",-43.95,-176.56,"Pacific/Chatham"],["Tonga",-21.14,-175.2,"Pacific/Tongatapu"],["Kiritimati",1.87,-157.4,"Pacific/Kiritimati"]].map(([n,e,t,i])=>({name:n,latitude:e,longitude:t,tz:i})),cc=new Map;function hc(n,e){cc.has(e)||cc.set(e,new Intl.DateTimeFormat("en-GB",{timeZone:e,year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",hourCycle:"h23"}));let t=Object.fromEntries(cc.get(e).formatToParts(n).map(a=>[a.type,+a.value])),i=n-n%6e4;return(Date.UTC(t.year,t.month-1,t.day,t.hour%24,t.minute)-i)/36e5}var uc=new Map;function ho(n){return uc.has(n)||uc.set(n,ki.map(e=>{let t=hc(Date.UTC(n,0,15),e.tz),i=hc(Date.UTC(n,6,15),e.tz);return{...e,zone:Vh(t,i),summer:Un(t-i)}})),uc.get(n)}var os=n=>Date.parse(n.date+"T00:00Z")+(n.time||0)*1e3-(n.zone||0)*36e5;function _0(n,e){let t=os(n),i=e.tz?hc(t,e.tz):e.zone,a=t+i*36e5;return{date:new Date(a).toISOString().slice(0,10),time:(a%lc+lc)%lc/1e3,zone:i}}var M0=n=>["libra","cielo","polaris"].includes(n||"libra"),Fh=n=>n==="patio";function Ja(n){let e=n.travel;if(!e)return null;let t=n.model||"libra",i=_0(n,e),a={...n,...i,latitude:e.latitude,longitude:e.longitude,autoZone:!1,locality:e.name,travel:void 0},r=Zt(a),o=e.latitude-n.latitude,s=M0(t)||Fh(t),c=s?0:60*(i.zone-(at(n)?n.zone:0))-4*(e.longitude-(at(n)?n.longitude:0))-(at(n)?0:r.equation),l=t==="subsolaris"||t==="orbis"||t==="vetro",u=l&&Un(o)>Bi?"La base solo se inclina "+Bi+"\xB0":t==="subsolaris"&&n.latitude*e.latitude<0?"Lucida no cambia de hemisferio":!l&&!Fh(t)&&t!=="libra"&&n.latitude*e.latitude<0?"":t==="libra"&&e.latitude<0?"Libra se lee solo en el hemisferio norte":"";return{place:e,there:a,sun:r,tilt:o,direct:s,minutes:c,reason:u,...i,sunHere:{...r,correction:kh(60*(r.equation+4*n.longitude-60*n.zone))}}}var pa=(n,e,t,i,a=[])=>({name:n,title:e,w:t,h:i,paths:[],texts:[],outline:a}),jn=(n,e)=>({r:n,x:e,y:e}),ls=n=>(n>0?"+":n<0?"\u2212":"")+Un(n),Hh=[["Navidad","12-25"],["A\xF1o Nuevo","01-01"],["Reyes","01-06"],["San Juan","06-24"]],cs="ene feb mar abr may jun jul ago sep oct nov dic".split(" "),po=n=>+n.slice(3)+" "+cs[+n.slice(0,2)-1];function Gh(n,e){let t=n.seasons??"todos los meses",{days:i,up:a,down:r}=Ft(yt(n)),o=e===void 0?i:e?a:r,s=[],c=(u,h)=>i.find(p=>p.month===u&&p.day===h),l=u=>o.some(h=>h.date===u.date);if(t==="estaciones"||t===!0)for(let[u,h]of[[-23.44,"dic"],[0,e===void 0?"mar \xB7 sep":e?"mar":"sep"],[23.44,"jun"]])s.push({dec:u,t:h});else if(t!=="ninguno"&&t!==!1)for(let[u,h]of[[11],[0,10],[1,9],[2,8],[3,7],[4,6],[5]]){let p=[u,h].filter(x=>x!==void 0).map(x=>({m:x,q:c(x,21)})),d=p.filter(({q:x,m:g})=>g===5||g===11||l(x)),f=d.length?d:p;s.push({dec:u===11?-23.44:u===5?23.44:u===2?0:f.reduce((x,{q:g})=>x+g.dec,0)/f.length,t:f.map(({m:x})=>cs[x]).join(" \xB7 ")})}for(let{d:u,name:h}of n.dates||[]){let p=i.find(d=>d.date.slice(5)===u);p&&(e===void 0||l(p))&&s.push({dec:p.dec,t:h||po(u),own:!0})}return s}function Wh(n,e){let{days:t,up:i,down:a}=Ft(e),r=t.find(s=>s.date.slice(5)===n);return r?(i.includes(r)?a:i).reduce((s,c)=>Un(c.dec-r.dec)<Un(s.dec-r.dec)?c:s).date.slice(5):""}var pc=n=>Array.isArray(n)&&n.length<=6&&n.every(e=>e&&typeof e.name=="string"&&e.name.length<=16&&!/[\x00-\x1f<>&]/.test(e.name)&&/^\d\d-\d\d$/.test(e.d)&&Ft(2028).days.some(t=>t.date.slice(5)===e.d)),qh=n=>!!n&&typeof n.name=="string"&&n.name.length<=64&&!/[\x00-\x1f<>&]/.test(n.name)&&Number.isFinite(n.latitude)&&Un(n.latitude)<=90&&Number.isFinite(n.longitude)&&Un(n.longitude)<=180&&(n.tz?ki.some(e=>e.tz===n.tz):Number.isFinite(n.zone)&&n.zone>=-12&&n.zone<=14&&Number.isInteger(n.zone*4)),Oh={cuna:.455,argolla:.2};function Xh(n,e){let{inner:t,rim:i}=n,a=pa("latitud-ciudades","Escala de latitud con ciudades",2*i,2*i,[jn(i,i),jn(t,i)]),r=i-t,o=Vh(1.9,r*.27),s=d=>e?uo-d*Za+Oh.argolla:-d*Za-Oh.cuna,c=(d,f)=>[i-d*Bh(f),i-d*dc(f)],l=d=>90-d/Za+(dc(d)<0?180:0),u=d=>{let[f,x]=c(1,d),g=Math.atan2(x-i,f-i)/Za+90;return((g+90)%360+360)%360>180?g+180:g};for(let d=-90;d<=90;d++){let f=s(d);if(!(!e&&Un(f)>uo/2+.25)&&(a.paths.push({points:[c(i-.15,f),c(i-(d%10?d%5?.6:.95:1.4),f)],type:d%10?0:1}),d%10===0)){let[x,g]=c(i-1.5-o*.55,f);a.texts.push({x,y:g,t:String(Un(d)),size:o,rot:u(f)})}}let h=[],p=o*.88;for(let d of["Madrid","Quito","Londres","El Cairo","Buenos Aires","M\xE9xico","Estocolmo","Johannesburgo","Lima","Caracas","Reikiavik","S\xE3o Paulo"]){let f=ki.find(v=>v.name===d),x=d.length*p*.29/(t+.8+p/2),g=s(f.latitude);if(!e&&Un(g)>uo/2+.2||h.some(([v,b])=>Un(v-g)<b+x+.01))continue;h.push([g,x]),a.paths.push({points:[c(t+.15,g),c(t+.7,g)],type:1});let[m,_]=c(t+.9+p/2,g);a.texts.push({x:m,y:_,t:d,size:p,rot:u(g)})}return a}function jh(n,e){let t=pa("inclinacion","Sector de inclinaci\xF3n",2*e,2*e,[jn(e,e)]),i=kh(n);for(let a=-Bi;a<=Bi;a++){let r=(i+a-n)*Za,o=c=>[e-c*dc(r),e-c*Bh(r)],s=(i+a)%5===0;if(t.paths.push({points:[o(e-.5),o(e-(s?3:1.8))],type:s?1:0}),s){let[c,l]=o(e-4.5);t.texts.push({x:c,y:l,t:String(Un(i+a)),size:2.3,rot:-r/Za})}}return t}var{PI:Yh,sqrt:Zh,min:$a,max:ds,abs:fa}=Math,S0=Yh/180,xi=.75,w0=.32,us=new Map,Ka=65,Qa=n=>n.model==="vetro"&&fa(n.setting)>Ka;function fc(n,e){let t=Zh(1-n*n)/n,i=$a(3,1.9+.008*e);return{foot:i,neck:ds(9*e/120,3*i*t+2)}}var E0=(n,e,t)=>!(n>0)||fc(n,e).neck>.8*t;function Jh({axis:n,R:e,D:t,L:i,key:a,scale:r,panel:o,cast:s}){if(!E0(n[2],t,i))return null;if(us.has(a))return us.get(a);let c=[-xi*fa(n[0]),xi*fa(n[0])],l=[-xi*fa(n[1]),xi*fa(n[1])];for(let x=-720;x<720;x+=5)for(let g of[-23.44,-12,0,12,23.44]){let m=s(x*Yh/720,g*S0);if(!m||m[2]<w0)continue;let _=[-m[0]/m[2],-m[1]/m[2]];c[0]=$a(c[0],_[0]),c[1]=ds(c[1],_[0]),l[0]=$a(l[0],_[1]),l[1]=ds(l[1],_[1])}let u=-.51*t,h=(o?0:.08)*t,p=1.76*e,d=$a(p/(c[1]-c[0]),(h-u)/(l[1]-l[0]))*r,f=[-d*(c[0]+c[1])/2,h-d*l[1],d];return us.size>200&&us.clear(),us.set(a,f),f}function $h(n,e,t,[i,a,r,o]){let s=-t,c=t;for(let[l,u,h,p]of[[n[0],e[0],i,r],[n[1],e[1],a,o]]){if(fa(u)<1e-9){if(l<h||l>p)return null;continue}let d=[(h-l)/u,(p-l)/u];s=ds(s,$a(...d)),c=$a(c,ds(...d))}return s<c?[s,c]:null}var Yn={thick:2,tab:5,plate:3};function er({node:n,axis:e}){let[t,i,a]=n,r=Zh(1-e[2]**2),o=[e[0]/r,e[1]/r],s=1.05/r+Yn.thick/2*fa(e[2])/r;return[1,-1].map(c=>{let l=c*xi*a;return{x:t+l*e[0],y:i+l*e[1],height:a+l*e[2],along:o,slot:s,head:s+1.3}})}var fo=n=>er(n).map(({x:e,y:t,along:[i,a]})=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([r,o])=>{let s=r*(Yn.thick+.2)/2,c=o*(Yn.tab+.2)/2;return[e+s*i-c*a,t+s*a+c*i]}));var ri={hour:["Hora de la escala","solar",["civil","solar"],"\xBFQu\xE9 quieres que marque? La civil coincide con tu reloj de pulsera, pero solo en el lugar elegido. La solar es la del Sol, y sirve para cualquier longitud."],mount:["Montaje","de mesa",["de mesa","colgante"],"De mesa se apoya en su pie. Colgante lleva una argolla que corre por el aro: ponla en tu latitud y el peso lo inclina solo."],stand:["Montaje","de mesa",["de mesa","de suelo"],"De mesa lleva su cuna. De suelo se apoya en el borde del disco y en la punta de la varilla. Al deslizarla por el centro cambia la inclinaci\xF3n."],fix:["Fijaci\xF3n","a la pared",["a la pared","girado al sur"],"A la pared queda plano y sus l\xEDneas se calculan para esa orientaci\xF3n. Girado al sur usa cuatro patas de distinta longitud. La misma placa sirve para otra pared cambiando las patas. Admite hasta "+Ka+"\xB0 de desv\xEDo, as\xED que no vale para paredes este y oeste."],dome:["Pantalla","recortada",["recortada","esfera completa"],"La recortada deja entrar el Sol sin nada delante. La esfera completa es media esfera transparente: da todas las horas, pero el rayo cruza el grabado y el punto pierde algo de brillo."],base:["Base","basculante",["basculante","fija"],"La basculante se inclina para usar el reloj en otra latitud. Elige la fija si no va a moverse."],ring:["Anillo de zonas","en el canto",["en el canto","aro plano",!1],"Dice qu\xE9 hora es en otras ciudades. La escala fija son horas, de 0 a 24, con la noche en azul. La de las ciudades gira. Ejemplo: si lees las 13 en Zaragoza, pon Zaragoza en las 13 h y ver\xE1s Londres en las 12 h. En el canto va grabado en la propia base y ocupa menos. El aro plano la rodea y se lee desde arriba. En los relojes sin base es un disco suelto. El asterisco indica una hora m\xE1s en verano."],table:["Ecuaci\xF3n del tiempo",!1,[!1,"analema","por meses"],"La diferencia entre el Sol y tu reloj, grabada en un aro de la base. El analema es la curva en ocho del a\xF1o. Por meses da la cifra de cada decena. El aro dice si hay que sumarla o si la escala ya la incluye."],gnomon:["Gnomon","varilla",["usillo","varilla"],"La varilla es sencilla y necesita una peque\xF1a correcci\xF3n cada d\xEDa. El usillo la lleva en su silueta, con uno para cada mitad del a\xF1o. Con hora solar solo se usa la varilla."],shape:["Bloque","ancho abajo",["ancho abajo","ancho arriba"],"Cambia el aspecto del cristal, no la hora. Con el lado ancho arriba entra m\xE1s luz y el punto se lee dentro de la sombra de un disco negro."],limbo:["Divisi\xF3n del limbo \xB7 min",5,[5,10,15,30],"Tiempo entre dos marcas del c\xEDrculo. Si al imprimir se juntan, elige un intervalo mayor. La precisi\xF3n del reloj no cambia."],band:["Banda \xB7 % del ancho inicial",100,100,160,5,"Anchura de la cinta donde se leen las horas. M\xE1s ancha deja sitio al grabado. En Pendulum tambi\xE9n tapa algo m\xE1s de Sol en primavera y oto\xF1o."],ball:["Esfera \xB7 \xD8 mm",5,4,8,.5,"Es la bola que da la sombra. Una grande se ve mejor, pero en algunos momentos puede tapar su propia lectura."],styleLength:["Estilo \xB7 % del semiancho",41,20,65,1,"El estilo es la varilla que da la sombra. M\xE1s largo separa las l\xEDneas. Si la punta se sale de la placa, mira la direcci\xF3n de la sombra."],shell:["Pared de la c\xFApula \xB7 mm",1.5,.5,4,.25,"Grosor de la c\xFApula. Hazla m\xE1s gruesa si la vas a imprimir. El dibujo de las horas se mantiene en su sitio."],aperture:["Diafragma \xB7 \xD8 mm",1.2,.4,3,.1,"Agujero por el que entra el rayo. Grande se ve desde lejos, peque\xF1o marca con m\xE1s finura."],depth:["Altura \xB7 % del radio",82,50,98,1,"Distancia que recorre la luz antes de tocar la escala. Con m\xE1s altura las horas se separan, pero las primeras y las \xFAltimas pueden quedarse fuera."],division:["Graduaci\xF3n \xB7 minutos",5,[1,5,10,15,30],"Cada cu\xE1ntos minutos hay una marca. Elige lo que tu grabador pueda dejar limpio. Los n\xFAmeros se\xF1alan las horas enteras."],map:["Mapa geogr\xE1fico",!0,[!0,!1],"Las costas ayudan a ver en qu\xE9 parte del mundo es mediod\xEDa. Qu\xEDtalas si prefieres solo las l\xEDneas de las horas."],seasons:["Curvas del a\xF1o","todos los meses",["todos los meses","estaciones","ninguno"],"L\xEDneas que recorre la luz el d\xEDa 21 de cada mes. Casi todas valen para dos meses, porque el Sol sube y baja por el mismo camino."],finish:["Acabado del visor","lat\xF3n",["lat\xF3n","acero","cobre"],"Prueba c\xF3mo queda en lat\xF3n, acero o cobre. Solo cambia el visor, no las medidas."],inscription:["Inscripci\xF3n","",null,"Un nombre, una fecha o una frase de hasta 28 letras. Sale como una placa aparte de 80 \xD7 14 mm."]},mo=n=>[...{libra:["hour","base","limbo"],cielo:["hour","mount","band","ball","division"],chronos:["hour","gnomon","band","division"],polaris:["hour","stand","map","division"],vetro:["hour","fix","styleLength","seasons"],subsolaris:["hour","dome","base","shell","map","seasons"],orbis:["hour","shape","base","depth","aperture","map","seasons"]}[n]||(vt[n]?["hour","division"]:[]),"ring","table",...n==="libra"?[]:["finish"],"inscription"],A0=(n,e)=>e==="table"?n==="vetro"&&"analema":e==="division"?n==="chronos"?1:vt[n]?15:5:ri[e][1],Kh={ring:"en el canto",table:"analema"},nt=(n,e)=>{let t=n[e]??A0(n.model,e);return t===!0&&Kh[e]||t},Qh=n=>["cielo","vetro","subsolaris","orbis"].includes(n);function hs(n){return n.dates!==void 0&&!(Qh(n.model)&&pc(n.dates))||n.fix==="girado al sur"&&Qa(n)?!1:Object.entries(ri).every(([e,[,t,i,a,r]])=>{let o=n[e];return o===void 0?!0:mo(n.model||"libra").includes(e)?i===null?typeof o=="string"&&o.length<=28&&!/[\x00-\x1f]/.test(o):Array.isArray(i)?i.includes(o)||e in Kh&&o===!0:Number.isFinite(o)&&o>=i&&o<=a&&Math.abs((o-i)/r-Math.round((o-i)/r))<1e-6:!1})}function mc(n,e){let t=document.getElementById("customDial");t.replaceChildren();let i=document.querySelector("#personal summary");i.querySelector(".infoBtn")||i.append(SunIdentity.infoButton("Personalizaci\xF3n",()=>SunIdentity.help({title:"Personalizaci\xF3n",art:lt.finish,lead:"Estos ajustes hacen tuyo el reloj. Lo que cambies se ve al momento en el visor y pasa a los planos.",rows:[...t.querySelectorAll("[id^=dial-]")].map(a=>{let[r,,o,s,,c]=ri[a.id.slice(5)];return[r.split(" \xB7 ")[0],c||s]})})));for(let a of mo(n.model||"libra")){if(a==="gnomon"&&n.hour!=="civil")continue;let[r,o,s,c,l]=ri[a],u=nt(n,a),h=document.createElement("label"),p=document.createElement("span");p.textContent=r,h.append(p);let d=document.createElement(Array.isArray(s)?"select":"input");if(d.id="dial-"+a,s===null)d.maxLength=28,d.placeholder="Nombre o dedicatoria";else if(Array.isArray(s))for(let x of s)d.add(new Option(typeof x=="boolean"?x?"S\xED":"No":String(x),String(x)));else Object.assign(d,{type:"number",min:s,max:c,step:l,required:!0});a==="fix"&&(d.options[1].disabled=Qa(n)),d.value=u,d.onchange=()=>{let x=Array.isArray(s)?s[d.selectedIndex]:s===null?d.value:d.valueAsNumber;if(!d.checkValidity()||!hs({...n,[a]:x})){d.value=n[a]??u;return}n[a]=x,e(),a==="hour"&&mc(n,e)},h.append(d);let f=document.createElement("div");f.append(h),t.append(f)}Qh(n.model)&&t.append(ep(n,e))}function ep(n,e){let t=document.createElement("div"),i=(u,h={},p=t)=>{let d=Object.assign(document.createElement(u),h);return p.append(d),d};t.id="ownDates";let a="ene feb mar abr may jun jul ago sep oct nov dic".split(" "),r=u=>String(u).padStart(2,"0"),o=u=>{u.length&&!pc(u)||(u.length?n.dates=u:delete n.dates,e(),t.replaceWith(ep(n,e)))},s=n.dates||[];i("b",{textContent:"Fechas propias"}),s.forEach((u,h)=>{let p=i("div",{className:"ownDate"}),d=i("input",{type:"number",min:1,max:31,value:+u.d.slice(3),ariaLabel:"D\xEDa"},p),f=i("select",{ariaLabel:"Mes"},p),x=i("input",{value:u.name,maxLength:16,placeholder:"Nombre",ariaLabel:"Nombre de la fecha"},p);a.forEach((_,v)=>f.add(new Option(_,v+1))),f.value=+u.d.slice(0,2);let g=()=>{let _=new Date(Date.UTC(2028,+f.value,0)).getUTCDate(),v=Math.max(1,Math.min(_,Math.round(+d.value)||1));o(s.map((b,R)=>R===h?{d:r(f.value)+"-"+r(v),name:x.value.replace(/[<>&]/g,"")}:b))};d.onchange=f.onchange=x.onchange=g,i("button",{type:"button",textContent:"\xD7",ariaLabel:"Quitar "+(u.name||po(u.d)),onclick:()=>o(s.filter((_,v)=>v!==h))},p);let m=Wh(u.d,yt(n));m&&i("small",{textContent:"La misma l\xEDnea vale para el "+po(m)+"."})});let c=i("div",{className:"addDates"}),l=s.length<6;for(let[u,h]of Hh)l&&!s.some(p=>p.d===h)&&i("button",{type:"button",textContent:"+ "+u,onclick:()=>o([...s,{d:h,name:u}])},c);return l&&i("button",{type:"button",textContent:"+ Otra fecha",onclick:()=>o([...s,{d:n.date.slice(5),name:""}])},c),t}function tp(n){if(!n.inscription?.trim())return{};let e=n.inscription.trim().replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");return{"inscripcion.svg":'<svg xmlns="http://www.w3.org/2000/svg" width="80mm" height="14mm" viewBox="0 0 80 14"><rect x=".2" y=".2" width="79.6" height="13.6" rx="2" fill="none" stroke="#264446" stroke-width=".2"/><text x="40" y="9" text-anchor="middle" font-family="sans-serif" font-size="'+Math.min(5,70/n.inscription.length)+'">'+e+"</text></svg>"}}(()=>{let n={dial:"Dial",shadow:"Shadow",planar:"Planar",custom:"Personalizado",digital:"Digital",video:"Video",poem:"Poem",picture:"Picture",calendar:"Calendar",ring:"Ring"},e={dial:'<circle cx="5" cy="5" r="2.4"/><path d="M12 18V7" stroke-width="2.4"/><path d="M12 18l8.5-3"/><ellipse cx="12" cy="18" rx="10" ry="4"/>',shadow:'<circle cx="6" cy="5" r="3"/><path d="M3 11 8 21h14L12 6M7 15l6-6 4 6-7 3z" /><path d="m8 21 9-6 5 6" fill="currentColor"/>',planar:'<path d="m2 8 13-5 7 4-13 5Zm0 4 7 4 13-5M2 16l7 4 13-5M7 8l7-3m-4 4 7-3"/>',custom:'<path d="M3 4h8M3 4v17h17v-8M7 16l1-4L18 2l4 4-10 10-5 1ZM15 5l4 4"/>',magic:'<circle cx="12" cy="12" r="10" stroke-dasharray="1 2.14" stroke-width="3"/><circle cx="12" cy="12" r="7"/><path d="M5 15 18 7 11 19Z" fill="currentColor"/>',digital:'<g transform="rotate(22 12 12)"><path d="M6 5q6-6 12 0v13q-6 6-12 0Z M6 5q6 5 12 0 M9 10v7m3-7v8m3-8v7" stroke-dasharray="65 0"/><path d="M8 12h8m-8 3h8" stroke="#151e21"/></g>',video:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 8h18M3 16h18M7 5v3m5-3v3m5-3v3M7 16v3m5-3v3m5-3v3M10 10l4 2-4 2z"/>',poem:'<path d="M3 21 16 8M6 18Q5 5 21 3q0 6-3 9l-5 1 3 1q-3 4-10 4ZM12 21h9"/>',picture:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 17 6-6 5 5 3-3 5 5"/><circle cx="16" cy="9" r="2"/>',calendar:'<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="11" ry="7" transform="rotate(-36 12 12)"/><circle cx="18" cy="4" r="2" fill="currentColor"/>',ring:'<g transform="rotate(28 12 12)"><ellipse cx="12" cy="13" rx="7" ry="9"/><ellipse cx="13" cy="13" rx="5" ry="8"/><path d="M10 4V2h4v2M2 7l15 10"/><circle cx="17" cy="17" r="1" fill="currentColor"/></g>',lab:'<path d="M3 19 12 3l9 16ZM1 11h10l10 4m-10-4 11-2m-11 2 11 1"/>'},t=f=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+e[f]+"</svg>",i=["digital","planar","shadow","ring","dial"],a=["digital","video","poem","picture","calendar","custom"],r={fijo:"Fijo",movil1:"M\xF3vil",movil2:"Doble"},o=f=>f==="custom"?n[f]:"Sun"+n[f],s=f=>f==="digital"?"SunClock":o(f);function c(f){try{return localStorage.getItem("solar.nav."+f)}catch{}}function l(f,x){try{localStorage.setItem("solar.nav."+f,x)}catch{}}function u(f){let x=c(f);return a.includes(x)?x:"digital"}function h(f,x){return"#"+(f==="ring"?"ring":(f==="planar"?"planar/":"")+x)}function p(){let f=location.hash.slice(1)||new URLSearchParams(location.search).get("mode")||c("last")||"digital",[x,g]=f.split("/"),m=x==="planar"||x==="lab"?"planar":x==="ring"?"ring":"digital",_=m==="planar"||g&&x==="digital"?g:x;return{family:m,mode:a.includes(_)?_:u(m)}}function d(f,x=!1,g=!1){let m=P=>document.querySelector(P),_=x?"lab":f,v=document.createElement("style");v.textContent=`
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
@media print{header#bar,nav#tools{display:none}}`,v.textContent+=`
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
`,document.head.append(v);let b=document.createElement("button"),R=matchMedia("(prefers-color-scheme: light)");b.id="tone",m("#help").before(b);let S="auto";try{S=localStorage.getItem("solar.theme")||S}catch{}function w(){document.documentElement.dataset.theme=S==="auto"?R.matches?"light":"dark":S;let P=U=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;pointer-events:none" aria-hidden="true">'+U+"</svg>";b.innerHTML=P({auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',dark:'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>'}[S]);let C=m("button#reset[aria-label*=Restablecer]");C&&(C.innerHTML=P('<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>')),b.title="Tema \xB7 "+{auto:"Autom\xE1tico",light:"Claro",dark:"Oscuro"}[S]+" \xB7 Cambiar",b.setAttribute("aria-label",b.title)}b.onclick=()=>{S={auto:"light",light:"dark",dark:"auto"}[S];try{localStorage.setItem("solar.theme",S)}catch{}w()},R.addListener(w),w(),document.addEventListener("DOMContentLoaded",w),addEventListener("storage",P=>{P.key==="solar.theme"&&(S=P.newValue||"auto",w())}),m("header").id="bar",m("#brand").href="/sunmagic/",m("#brand").innerHTML=t("magic")+"<span>SunMagic</span>",m("#help").textContent=g?"Taller":"Manual";let A=m("nav");A.id="tools",A.setAttribute("aria-label","Instrumentos");let T=m("h1");T.className=g?"guideTitle":"instrument",v.textContent+=`
#tools a{font:500 clamp(13px,3vw,15px) system-ui;gap:6px;min-height:44px}
.instrument{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:transparent!important}
.instrument select{font:500 15px system-ui;min-height:40px;margin:0;padding:5px 10px;width:auto;max-width:100%;border-radius:9px}
.instrument label{display:flex;align-items:center;gap:8px;margin:0}
.instrument .caption{font:14px/1.45 system-ui;color:var(--muted);max-width:75ch}
#forms .model .tabs,#forms .model h1,#forms .model .eyebrow{display:none}
#bar #brand{cursor:pointer}
@media(max-width:600px){.instrument .caption{display:none}#tools a{flex-direction:row;gap:3px;font-size:12px}#tools a svg{width:18px}}
@media(max-width:600px){#tools a{flex-direction:column;font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}
`;let y=location.pathname.startsWith("/sunring-design/")&&window.parent!==window,M={};for(let P of i){let C=M[P]=document.createElement("a");C.innerHTML=t(P)+"<span>"+o(P)+"</span>",C.onclick=U=>{U.ctrlKey||U.metaKey||U.shiftKey||U.altKey||(P==="shadow"||P==="dial")&&f!==P||(y&&P!=="ring"?(U.preventDefault(),parent.postMessage({sunFamily:P},location.origin)):!g&&C.hasAttribute("aria-current")&&U.preventDefault())},A.append(C)}let N=m("link[rel=icon]")||document.createElement("link");N.rel="icon",document.head.append(N);function F(P,C,U=""){let G=P==="ring";!g&&P!=="shadow"&&P!=="dial"&&(l("last",h(P,C).slice(1)),G||l(P,C));for(let H of i){let O=M[H];O.removeAttribute("aria-current"),H===P&&O.setAttribute("aria-current","page"),O.href=H==="dial"||H==="shadow"?"/sunmagic/"+H+"/":(g||G||f==="shadow"||f==="dial"?"/sunmagic/":"")+h(H,u(H)),y&&(O.target="_top")}T.innerHTML="";let D=G?"ring":C;if(g)T.innerHTML=t(D)+"Manual \xB7 "+(P==="planar"?"SunPlanar \xB7 ":"")+s(D);else if(P==="dial"){T.innerHTML="";let H=document.createElement("span");H.className="caption",H.textContent=U,T.append(H)}else{let H=document.createElement("label"),O=document.createElement("select");H.innerHTML=t(D),O.id="variant",O.setAttribute("aria-label","Modo de "+o(P));for(let W of G?Object.keys(r):a)O.add(new Option(G?r[W]:s(W),W));O.value=C,O.onchange=()=>{G?m('#forms [data-mode="'+O.value+'"]')?.click():location.hash=h(P,O.value)},H.append(O),T.append(H);let V=document.createElement("span");V.className="caption",V.textContent=U,T.append(V)}N.href="data:image/svg+xml,"+encodeURIComponent(t(P).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" color="#e5ac55" '))}SunIdentity.refresh=F,F(f==="dial"?"dial":f==="shadow"?"shadow":f==="ring"?"ring":x?"planar":"digital",f==="ring"?"movil1":f),m("#brand").href="/sunmagic/changelog.html#magic",m("#brand").title="Versiones e historial de SunMagic",g&&y&&(m("#help").href="./")}globalThis.SunIdentity={mount:d,icon:t,route:p,last:u,hash:h,label:o,program:s}})();(()=>{let n={Silueta:["Una luz re\xFAne las sombras de las piezas en una figura.","M5 10L45 22 5 35M32 9V35M55 6V39"],Anamorfosis:["Alinea los fragmentos para ver la imagen desde el foco puntual.","M3 22L57 4M3 22L57 40M21 18V26M39 10V30M56 5V39"],Multisombra:["De dos a cuatro luces alternas proyectan figuras distintas con las mismas piezas.","M3 5L54 37M3 37L54 5M30 13V31M55 4V38"],Articulado:["Gira cada pieza sobre su centro y observa c\xF3mo cambia la sombra.","M8 32L29 21 51 9M24 21a5 5 0 1 0 10 0a5 5 0 1 0-10 0"],Puzle:["Recupera la figura girando los fragmentos. Soluci\xF3n restablece la orientaci\xF3n.","M5 7H25V19H35V34H5ZM38 9H55V26H42"],Solar:["Elige latitud, fecha y hora solar para proyectar sobre el plano.","M4 35Q30 -18 56 35M4 36H58M30 8L42 35"],digital:["Proyecta las horas mediante canales orientados hacia el Sol.","M8 9V34M20 9V34M32 9V34M44 9V34M6 4L54 39"],video:["Convierte el movimiento de un v\xEDdeo en fotogramas solares.","M14 5L47 22 14 39Z"],picture:["Alterna im\xE1genes de alto contraste a distintas horas.","M4 5H55V37H4ZM5 32L21 15 34 29 44 20 55 31"],poem:["Asigna un verso a cada posici\xF3n del Sol.","M7 9H50M7 18H39M7 27H55M7 36H30"],calendar:["Usa la declinaci\xF3n solar para distinguir estaciones.","M4 34Q30 -19 56 34M4 34Q30 5 56 34M4 34H56"],custom:["Dibuja o importa matrices para definir tu secuencia.","M8 6H49V37H8ZM21 6V37M35 6V37M8 21H49"],fijo:["Orificio fijo y escalas interiores para leer cada mes.","M29 4a18 18 0 1 0 .1 0M14 12L43 32"],movil1:["Gira el collar hasta la fecha de uso para leer la hora.","M30 4a18 18 0 1 0 .1 0M4 22H56"],libra:["Centra la rendija e iguala la luz de dos ventanas.","M8 6L27 11V34L8 29ZM33 11L52 6V29L33 34ZM13 15V25M18 16V26M22 17V27"],cielo:["Aros cruzados y una esfera que se\xF1ala la fecha.","M30 4a18 18 0 1 0 .1 0M12 24Q30 34 48 19M20 38L40 6"],chronos:["Escala uniforme en un semicilindro.","M8 12Q12 38 52 30M8 20Q14 46 52 38M8 12V20M52 30V38M23 38L27 31M38 11L42 4M27 31C22 22 29 12 38 11C43 20 36 30 27 31Z"],subsolaris:["Un espejo proyecta el Sol sobre una c\xFApula.","M5 27C9 3 45 -1 56 22C42 10 19 12 5 27ZM25 31H35M30 31V40M21 40H39M50 27L30 31 25 11"],polaris:["Disco ecuatorial con un mapa en cada cara.","M30 8a22 13 0 1 0 .1 0M30 2V40M8 21H52M15 12L45 30M45 12L15 30"],vetro:["Horas y estaciones sobre una pared.","M8 5H52V39H8ZM30 11L14 34M30 11L24 35M30 11L36 35M30 11L46 34"],orbis:["Un rayo refractado cruza un bloque transparente.","M23 8H37L52 34H8ZM18 2L30 8 36 34"],patio:["Tu propia sombra da la hora en el suelo.","M30 5a3 3 0 1 0 .1 0M30 12V24M30 24L25 33M30 24L35 33M24 17H36M30 22a24 9 0 1 0 .1 0"],movil2:["Dos caras de lectura para dos ubicaciones. Elige la cara que corresponde.","M30 4a18 18 0 1 0 .1 0M5 16H55M5 27H55"]},e=document.createElement("style");e.textContent=`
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
`,document.head.append(e);let t=d=>'<svg aria-hidden="true" viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+n[d][1]+'"/></svg>';SunIdentity.glyph=t,SunIdentity.about=d=>n[d]?.[0]||"",SunIdentity.help=function({title:d,art:f,lead:x,rows:g=[],more:m=[],link:_}){let v=document.getElementById("helpBox"),b=(T,y)=>{let M=document.createElement(T);return y&&(M.textContent=y),M};v||(v=b("dialog"),v.id="helpBox",v.onclick=T=>{T.target===v&&v.close()},document.body.append(v));let R=b("div"),S=b("button","\xD7"),w=b("div");if(R.className="helpBar",S.type="button",S.setAttribute("aria-label","Cerrar"),S.onclick=()=>v.close(),R.append(b("h2",d),S),w.className="helpText",f){let T=b("figure");T.innerHTML='<svg aria-hidden="true" viewBox="0 0 268 100" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+f+"</svg>",w.append(T)}for(let T of[x].flat().filter(Boolean))w.append(b("p",T));let A=T=>{let y=b("dl");for(let[M,N]of T)y.append(b("dt",M),b("dd",N));w.append(y)};g.length&&A(g);for(let T of m)w.append(b("h3",T.title),b("p",T.lead)),T.rows?.length&&A(T.rows);if(_){let T=b("a",_[0]);T.href=_[1],w.append(T)}v.setAttribute("aria-label",d),v.replaceChildren(R,w),v.showModal(),v.scrollTop=0},SunIdentity.infoButton=function(d,f){let x=document.createElement("button");return x.type="button",x.className="infoBtn",x.setAttribute("aria-label","Informaci\xF3n \xB7 "+d),x.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.5"/></svg>',x.onclick=g=>{g.preventDefault(),g.stopPropagation(),f()},x};let i="solar.open",a="solar.before",r="/sunmagic/abrir/",o=16e3,s=3e7,c=d=>{let f="";for(let x=0;x<d.length;x+=8192)f+=String.fromCharCode(...d.subarray(x,x+8192));return btoa(f).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")},l=d=>Uint8Array.from(atob(d.replaceAll("-","+").replaceAll("_","/")),f=>f.charCodeAt(0));async function u(d){let f=[],x=d.getReader(),g=0;for(;;){let{done:m,value:_}=await x.read();if(m)break;if(g+=_.length,g>s)throw x.cancel(),Error("tama\xF1o");f.push(_)}return new Uint8Array(await new Blob(f).arrayBuffer())}SunIdentity.pack=async function(d){let f=new TextEncoder().encode(JSON.stringify(d));return globalThis.CompressionStream?"z"+c(await u(new Blob([f]).stream().pipeThrough(new CompressionStream("deflate-raw")))):"j"+c(f)},SunIdentity.unpack=async function(d){let f=l(d.slice(1));if(d[0]==="z")f=await u(new Blob([f]).stream().pipeThrough(new DecompressionStream("deflate-raw")));else if(d[0]!=="j")throw Error("formato");return JSON.parse(new TextDecoder().decode(f))},SunIdentity.receive=async function(d){try{let f=await SunIdentity.unpack(location.hash.slice(1)),x=SunIdentity.owner(f);if(!x)throw Error("tipo");sessionStorage.setItem(i,JSON.stringify(f)),sessionStorage.setItem(i+".shared","1"),location.replace(x.url)}catch(f){console.warn(f),d()}},SunIdentity.owner=function(d){if(!d||typeof d!="object")return null;if(typeof d.type=="string"&&d.type.startsWith("sundial-")){let f=d.model||"libra";return/^[a-z]+$/.test(f)?{family:"dial",mode:f,url:"/sunmagic/dial/#"+f}:null}if(d.type==="sunshadow-1"||d.state?.parts&&Array.isArray(d.solution))return{family:"shadow",mode:"shadow",url:"/sunmagic/shadow/"};if(d.type==="sunring-1")return{family:"ring",mode:"ring",url:"/sunmagic/#ring"};if(typeof d.mode=="string"&&d.values&&typeof d.values=="object"){let f=d.planar?"planar":"digital";return["digital","video","poem","picture","calendar","custom"].includes(d.mode)?{family:f,mode:d.mode,url:"/sunmagic/"+SunIdentity.hash(f,d.mode)}:null}return null},SunIdentity.project=function({panel:d,here:f,save:x,open:g,restore:m,inset:_=!1}){let v=(O,V,W)=>{let I=document.createElement(O);return V&&!document.getElementById(V)&&(I.id=V),W&&(I.textContent=W),I},b=v("summary","","Proyecto"),R=v("div"),S=v("p","projectNote"),w=v("small","","Este navegador recuerda tu \xFAltimo dise\xF1o. El archivo sirve para conservar varios o llevarlos a otro dispositivo."),A=v("button","save","Guardar archivo"),T=v("button","open","Abrir archivo"),y=v("button","","Restaurar modelo"),M=v("button","share","Copiar enlace"),N=v("input","load");for(let O of[A,T,M,y])O.type="button";R.className="projectActions",S.setAttribute("role","status"),N.type="file",N.accept=".json,application/json",N.hidden=!0,N.setAttribute("aria-label","Archivo de proyecto");let F=v("div");F.className=_?"projectInset":"",R.append(A,T,M,y),F.append(R,N,S,w),d.append(b,F);let k=O=>S.textContent=O;b.append(SunIdentity.infoButton("Proyecto",()=>SunIdentity.help({title:"Proyecto",art:'<path d="M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108"/><path class="moving" stroke="#edc489" stroke-width="3" d="M148 50H196M184 38L196 50 184 62"/>',lead:"Tu dise\xF1o cabe en un archivo peque\xF1o. Gu\xE1rdalo antes de hacer pruebas y podr\xE1s volver a este punto.",rows:[["Guardar archivo","Descarga el dise\xF1o completo. Sirve para seguir otro d\xEDa o en otro ordenador."],["Abrir archivo","Recupera un dise\xF1o guardado. Si es de otro instrumento de SunMagic, te lleva a \xE9l."],["Copiar enlace","Prepara una direcci\xF3n con el dise\xF1o dentro, incluido el lugar. Quien la abra lo ver\xE1 en su navegador. No se sube a ning\xFAn servidor."],["Restaurar modelo","Vuelve a las medidas de partida. Guarda antes si quieres conservar lo que tienes."]]}))),A.onclick=()=>{try{let O=f(),V=x(),W=document.createElement("a"),I=new Date,X=ae=>String(ae).padStart(2,"0");W.href=URL.createObjectURL(new Blob([JSON.stringify(V,null,1)],{type:"application/json"})),W.download="sun"+O.family+(O.mode===O.family?"":"-"+O.mode)+"-"+I.getFullYear()+X(I.getMonth()+1)+X(I.getDate())+".json",W.click(),setTimeout(()=>URL.revokeObjectURL(W.href),3e4),k("Proyecto guardado en "+W.download+".")}catch(O){k("No se pudo guardar el proyecto."),console.error(O)}},T.onclick=()=>N.click(),y.onclick=()=>{m(),k("Modelo restaurado.")};async function P(O){try{return await g(O),k("Proyecto abierto."),!0}catch(V){k("No se pudo abrir. Se conserva el dise\xF1o que ten\xEDas."),console.warn(V)}}N.onchange=async()=>{let O=N.files[0];if(O)try{if(O.size>3e7)throw Error("tama\xF1o");let V=JSON.parse(await O.text()),W=SunIdentity.owner(V),I=f();if(!W)throw Error("tipo");if(W.family===I.family&&(W.mode===I.mode||!["digital","planar"].includes(W.family)))return await P(V);try{sessionStorage.setItem(i,JSON.stringify(V))}catch{return k("Este proyecto es de Sun"+W.family[0].toUpperCase()+W.family.slice(1)+". \xC1brelo desde ese taller.")}let X=window.top,ae=new URL(W.url,location.origin).pathname===X.location.pathname;X.location.href=W.url,ae&&X.location.reload()}catch(V){k("El archivo no es un proyecto de SunMagic."),console.warn(V)}finally{N.value=""}};async function C(){let O=await SunIdentity.pack(x());if(O.length>o)throw RangeError("largo");return location.origin+r+"#"+O}M.onclick=async()=>{M.disabled=!0;try{let O=C(),V=!0;try{await navigator.clipboard.write([new ClipboardItem({"text/plain":O.then(W=>new Blob([W],{type:"text/plain"}))})])}catch{let W=await O;try{await navigator.clipboard.writeText(W)}catch{V=!1,U(W)}}await O,V&&k("Enlace copiado. Lleva el dise\xF1o completo, incluido el lugar.")}catch(O){k(O instanceof RangeError?"Este dise\xF1o no cabe en un enlace. Usa Guardar archivo y env\xEDalo.":"No se pudo crear el enlace."),O instanceof RangeError||console.error(O)}finally{M.disabled=!1}};function U(O){let V=v("input");V.readOnly=!0,V.value=O,V.setAttribute("aria-label","Enlace del dise\xF1o"),S.replaceChildren("Copia este enlace:",V),V.focus(),V.select()}let G=()=>{let{family:O,mode:V}=f();return a+"."+(["ring","shadow"].includes(O)?O:O+"."+V)};function D(){let O=G(),V;try{V=JSON.parse(localStorage.getItem(O))}catch{}SunIdentity.owner(V)&&H("Est\xE1s viendo un dise\xF1o compartido.",V,O)}function H(O,V,W){document.querySelector(".shareNote")?.remove();let I=v("div"),X=v("span","",O),ae=v("button","","Volver al m\xEDo"),ne=v("button","","\xD7");I.className="shareNote",I.setAttribute("role","status"),ne.setAttribute("aria-label",V?"Quedarme con este dise\xF1o":"Cerrar aviso");for(let fe of[ae,ne])fe.type="button";let pe=()=>{I.remove(),W&&localStorage.removeItem(W)};ae.onclick=async()=>{ae.disabled=!0,await P(V),pe()},ne.onclick=pe,I.append(...V?[X,ae,ne]:[X,ne]),document.body.append(I)}return{say:k,resume(){let O;try{O=JSON.parse(sessionStorage.getItem(i))}catch{}let V=SunIdentity.owner(O),W=f();if(!V||V.family!==W.family||["digital","planar"].includes(V.family)&&V.mode!==W.mode)return D(),!1;let I=sessionStorage.getItem(i+".shared");if(sessionStorage.removeItem(i),sessionStorage.removeItem(i+".shared"),d.open=!0,I){let X=G();try{localStorage.getItem(X)||localStorage.setItem(X,JSON.stringify(x()))}catch{}P(O).then(ae=>{ae?D():(localStorage.removeItem(X),H("El enlace no contiene un dise\xF1o v\xE1lido. Se conserva el tuyo."))})}else P(O);return!0}}},SunIdentity.chooser=function(d,f,x){let g=document.createElement("dialog");g.className="modeMenu",g.setAttribute("aria-label",d);let m=document.createElement("div"),_=document.createElement("strong"),v=document.createElement("button"),b=document.createElement("div");return m.className="menuBar",_.textContent=d,v.type="button",v.textContent="\xD7",v.setAttribute("aria-label","Cerrar"),v.onclick=()=>g.close(),m.append(_,v),b.className="menuGrid",g.append(m,b),document.body.append(g),g.onclick=R=>{R.target===g&&g.close()},g.fill=R=>{b.replaceChildren();for(let S of f()){let w=document.createElement("button"),A=document.createElement("span"),T=document.createElement("strong"),y=document.createElement("small"),M=document.createElement("i");w.type="button",w.dataset.model=S.key,M.innerHTML=t(S.key),T.textContent=S.name,y.textContent=S.text||n[S.key][0],A.append(T,y),w.append(M,A),w.setAttribute("aria-pressed",String(S.key===R)),w.onclick=()=>{g.close(),S.key!==R&&x(S.key)},b.append(w)}},g.show_=R=>{g.fill(R),g.showModal(),g.querySelector("[aria-pressed=true]")?.focus()},g},SunIdentity.face=(d,f,x)=>{d.innerHTML=t(f)+'<span></span><em aria-hidden="true">\u25BE</em>',d.children[1].textContent=x};function h(d){let f=document.createElement("button");f.type="button",f.className="modeOpen",f.setAttribute("aria-haspopup","dialog");let x=document.querySelector("#tools [aria-current]")?.textContent.trim()||"SunMagic",g=SunIdentity.chooser(x+" \xB7 Elige modalidad",()=>[...d.options].map(v=>({key:v.value,name:v.text})),v=>{d.value=v,d.dispatchEvent(new Event("change",{bubbles:!0}))});d.after(f),d.classList.add("enhanced"),d.tabIndex=-1,d.setAttribute("aria-hidden","true");function m(){let v=d.selectedOptions[0];!v||!n[v.value]||(SunIdentity.face(f,v.value,v.text),f.setAttribute("aria-label","Modo \xB7 "+v.text))}d.addEventListener("change",()=>queueMicrotask(m)),d.syncMenu=m,m(),f.onclick=v=>{v.preventDefault(),g.show_(d.value)};let _=new MutationObserver(()=>{d.isConnected||(g.remove(),_.disconnect())});_.observe(d.closest("h1")||d.parentNode,{childList:!0,subtree:!0})}function p(){for(let d of document.querySelectorAll("select#variant:not(.enhanced),select#mode:not(.enhanced)"))d.options.length&&[...d.options].every(f=>n[f.value])&&h(d)}addEventListener("DOMContentLoaded",()=>{p(),new MutationObserver(p).observe(document.body,{childList:!0,subtree:!0})})})();var{sin:ps,cos:si,abs:go,min:ma,max:rp,floor:T0,PI:zn}=Math,Hi="aro plano",C0={edge:{hours:4.4,cities:4.4,number:1.6,name:2.95,ticks:[1.2,1.5],most:1.2},flat:{hours:4.8,cities:6.4,number:1.7,name:4.15,ticks:[1.4,2],most:1.3}},R0=.2,np=1.4,Vi=55*zn/180;function sn(n,e){let t=e===Hi,i=C0[t?"flat":"edge"],a=ma(i.most,rp(1,n/50)),r=i.hours*a,o=r+i.cities*a;if(t){let h=n+1.2;return{...i,k:a,r0:h,r1:h,r4:h+o+.9,split:r,end:o,height:2.8,radius:p=>h+p,level:()=>2.4}}let s=n+1.3,c=np+o*ps(Vi),l=h=>s+h*si(Vi),u=h=>c-h*ps(Vi);return{...i,k:a,r0:s,r1:n+.15,r4:l(o)+.35,split:r,end:o,height:c,rim:np,radius:l,level:u}}function P0(n,e,t,i){let r=(1+t-e)/si(zn/2*si(Vi)),o=f=>sn(n).r0/si(Vi)+f,s=o(e)*si(zn/2*si(Vi)),c=2*o(t)*ps(zn/2*si(Vi))+2,l=o(t)-s+r+2,u=f=>-f*zn/12*si(Vi),h=(f,x,g)=>[c/2+o(g)*ps(u(x)),o(g)*si(u(x))-s+1+f*r],p=f=>{let x=((f-i+6)%24+24)%24,g=T0(x/12);return[g,x-12*g-6]},d=(f,x)=>Array.from({length:61},(g,m)=>h(f,m/5-6,x));return{w:c,h:l,from:e,to:t,centre:i,spot:h,at:(f,x)=>h(...p(x),f),turn:f=>-u(p(f)[1])*180/zn,outline:[0,1].map(f=>({points:[...d(f,e),...d(f,t).reverse()]})),area:(f,x)=>[-1,0,1,2,3].flatMap(g=>{let m=i+12*g-6,_=rp(f,m),v=ma(x,m+12);if(v<=_)return[];let b=go(g%2),R=S=>Array.from({length:41},(w,A)=>h(b,_+(v-_)*A/40-m-6,S));return[[...R(e),...R(t).reverse()]]})}}function I0(n,e,t){let{r0:i}=sn(n,Hi),a=i+t,r=(o,s)=>[a+(i+o)*ps(s*zn/12),a-(i+o)*si(s*zn/12)];return{w:2*a,h:2*a,at:r,area:(o,s)=>{let c=l=>Array.from({length:81},(u,h)=>r(l,o+(s-o)*h/80));return[[...c(e),...c(t).reverse()]]},turn:o=>o*15+180,outline:[jn(i+e,a),jn(a,a)]}}function xo(n,e,t){let i=o=>/[Mm]/.test(o)?.92:/[ilj.,·]/.test(o)?.36:/[rtsf ]/.test(o)?.46:.62,r=-[...n].reduce((o,s)=>o+i(s),0)/2;return[...n].map(o=>{let s=(r+i(o)/2)*e/t;return r+=i(o),{c:o,a:s}})}var L0="Londres,Nueva York,Tokio,Delhi,Los \xC1ngeles,S\xEDdney,Dub\xE1i,S\xE3o Paulo,Pek\xEDn,Mosc\xFA,Auckland,Honolulu,M\xE9xico,Bangkok,Atenas,Azores,Denver,Anchorage,Karachi,Daca".split(","),ip=n=>{let e=Math.round(go(n)*60);return"UTC "+(n<0?"\u2212":"+")+Math.floor(e/60)+(e%60?":"+String(e%60).padStart(2,"0"):"")},xc=n=>[...ho(yt(n))].sort((e,t)=>e.zone-t.zone||e.name.localeCompare(t.name,"es")).map(e=>[e.name,ip(e.zone),e.summer?ip(e.zone+e.summer):"igual"]),fs=n=>(n%24+24)%24;function D0(n,e=34,t){let{split:i,radius:a,k:r,name:o}=sn(e,t),s=2.05*r,c=a(i+o*r),l=[],u={name:n.locality||"Tu lugar",zone:n.zone,summer:0,home:!0},h=ho(yt(n));for(let p of[u,...L0.map(d=>h.find(f=>f.name===d))]){if(!p||!p.home&&p.name===u.name)continue;let d=p.name.slice(0,15)+(p.summer?"*":""),f=xo(d,s,c),x=f.at(-1).a+.62*s/2/c,g=fs(p.zone);l.every(_=>{let v=go(_.t-g);return ma(v,24-v)*zn/12>_.half+x+2.2*r/c})&&l.push({...p,t:g,letters:f,half:x,size:s,radius:c})}return l}function N0(n){let e=i=>ma(...n.map(a=>{let r=go(a.t-fs(i));return ma(r,24-r)-a.half*12/zn})),t=0;for(let i=0;i<12;i+=.05)ma(e(i),e(i+12))>ma(e(t),e(t+12))&&(t=i);return t}var gc=[17.58,30.42],ap=n=>{let e=fs(n);return e>gc[0]||e<gc[1]-24};function yo(n,e=34,t){let{split:i,end:a,k:r,number:o,name:s,ticks:c}=sn(e,t),l=D0(n,e,t),u=!at(n)&&n.model!=="cielo"&&n.model!=="polaris"&&n.model,h=u?[{t:fs(n.longitude/15),half:.3*zn/12}]:[],p=(m,_,v,b,R)=>{let S=t===Hi?I0(e,v,b):P0(e,v,b,R);return{...pa(m,_,S.w,S.h,S.outline),light:!0,pen:.2,plan:S}},d=p("anillo-horas","Anillo de zonas \xB7 horas fijas",0,i,12+7/12),f=p("anillo-ciudades","Anillo de zonas \xB7 ciudades del mundo",i+R0,a,N0([...l,...h])+6);d.fills=d.plan.area(...gc);for(let m=0;m<144;m++){let _=m%6?m%3?.7:1.1:1.5,v=b=>d.plan.at(b,m/6);d.paths.push({points:[v(i-.1),v(i-_*r)],type:m%6?2:0,night:ap(m/6)})}for(let m=0;m<24;m++){let[_,v]=d.plan.at(o*r,m);d.texts.push({x:_,y:v,t:m+" h",size:2.2*r,rot:d.plan.turn(m),night:ap(m)})}let x=(m,_,v)=>f.paths.push({points:[i+.3,i+.3+_*r].map(b=>f.plan.at(b,m)),type:v}),g=new Set(ho(yt(n)).map(m=>fs(m.zone)));for(let m of g)l.some(_=>_.t===m)||x(m,.8,2);for(let m of l){x(m.t,c[m.home?1:0],m.home?1:0);for(let{c:_,a:v}of m.letters){let b=m.t-v*12/zn,[R,S]=f.plan.at(i+s*r,b);_!==" "&&f.texts.push({x:R,y:S,t:_,size:m.size,rot:f.plan.turn(b),strong:m.home})}}if(u)for(let m=-16;m<=16;m++)x(n.longitude/15-m/60,m?m%5?.6:1:1.5,m?2:1);return[d,f]}var{sin:lp,cos:cp,abs:sp,round:up,PI:ga,min:U0,max:z0}=Math,tr=n=>{let e=nt(n,"table");return e===!0?"analema":e},op="EFMAMJJASOND";function F0(n,e,t,i,a,{size:r=1.7,note:o}={}){let{days:s}=Ft(yt(n)),c=[],l=[],u=i*.34,h=r*1.9,p=r*1.5,d=r*1.6,f=R=>e+h+(u-h)*R/(s.length-1),x=R=>t+d+(a-d-p)*(18-R)/36,g=(R,S)=>c.push({points:R,type:S});for(let R of[-15,0,15])g([[f(0),x(R)],[f(s.length-1),x(R)]],R?2:0),l.push({x:e+h*.45,y:x(R),t:ls(R),size:r*.82});s.forEach((R,S)=>{R.day===1&&g([[f(S),x(-17)],[f(S),x(17)]],2),R.day===15&&l.push({x:f(S),y:t+a-p*.45,t:op[R.month],size:r*.9})}),g(s.filter((R,S)=>S%3===0||S===s.length-1).map(R=>[f(s.indexOf(R)),x(-R.e)]),1),l.push({x:e+i/2,y:t+r*.6,t:o,size:r});let m=e+u+r*3.5,_=(e+i-m)/12,v=[1,11,21],b=(a-d)/4;v.forEach((R,S)=>l.push({x:e+u+r*1.7,y:t+d+b*(S+1.5),t:"d\xEDa "+R,size:r*.72}));for(let R=0;R<12;R++)l.push({x:m+_*(R+.5),y:t+d+b*.5,t:op[R],size:r*.95}),v.forEach((S,w)=>{let A=s.find(T=>T.month===R&&T.day===S);l.push({x:m+_*(R+.5),y:t+d+b*(w+1.5),t:ls(-up(A.e)),size:r*.8})});return g([[e+u+r*.6,t+d+b],[e+i,t+d+b]],0),{paths:c,texts:l}}var nr=n=>!n.model||n.model==="cielo"||n.model==="polaris"?"Minutos que hay que girar la escala":n.model==="patio"||!at(n)?"Minutos que se suman a la hora del Sol":"Ecuaci\xF3n del tiempo \xB7 la escala ya la incluye";function ir(n,e=!0){let t=e?sn(n,e).r4+.15:n+1.2,i=U0(1.25,z0(1,t/80));return{inner:t,outer:t+19.2*i,k:i}}function O0(n,e=34,t=!0){let{inner:i,outer:a,k:r}=ir(e,t),{days:o}=Ft(yt(n)),s=a-.25,c=pa("aro-ano","Aro del a\xF1o \xB7 ecuaci\xF3n del tiempo",2*s,2*s,[jn(i,s),jn(s,s)]),l=(_,v)=>{let b=2*ga*v/o.length;return[s-_*lp(b),s-_*cp(b)]},u=(_,v)=>c.paths.push({points:Array.from({length:181},(b,R)=>l(_,R*o.length/180)),type:v}),h=(_,v,b,R)=>{let[S,w]=l(_,v);c.texts.push({x:S,y:w,t:b,size:R,rot:180-360*v/o.length})},p=i+3.6*r,d=i+7.1*r,f=i+10*r,x=i+13.9*r,g=i+17.2*r;u(p,2),u(d,0),c.paths.push({points:[...o,o[0]].map((_,v)=>l(p-_.e*2.6*r/17,v)),type:1}),o.forEach((_,v)=>{_.day===1&&c.paths.push({points:[l(d,v),l(x+1.2*r,v)],type:0}),[1,11,21].includes(_.day)&&(_.day>1&&c.paths.push({points:[l(d,v),l(d+.9*r,v)],type:0}),h(f,v+5,ls(-up(o[v+5].e)),2.55*r))}),o.forEach((_,v)=>{_.day===16&&h(x,v,cs[_.month].toUpperCase(),2.5*r)});let m=xo(nr(n)+" \xB7 por decenas",1.95*r,g);for(let _ of[0,o.length/2])for(let{c:v,a:b}of m)v!==" "&&h(g,_+b*o.length/(2*ga),v,1.95*r);return c}function dp(n,e,{length:t,minute:i,k:a,at:r,turn:o}){let{days:s}=Ft(yt(n)),c=t/2,l=d=>[c*d.dec/23.44,-d.e*i],u=(d,f)=>e.paths.push({points:d.map(x=>r(...x)),type:f}),h=(d,f,x,g)=>{let[m,_]=r(d,f);e.texts.push({x:m,y:_,t:x,size:g,rot:o(d)})},p=[];u([...s,s[0]].map(l),1),s.forEach((d,f)=>{if(![1,11,21].includes(d.day))return;let[x,g]=l(d),[m,_]=l(s[(f+1)%s.length]),[v,b]=l(s[(f+s.length-1)%s.length]),R=Math.hypot(m-v,_-b),S=-(_-b)/R,w=(m-v)/R,A=(d.day===1?1.1:.6)*a;if(u([[x-A*S,g-A*w],[x+A*S,g+A*w]],d.day===1?1:0),d.day!==1)return;let T=[0,3].includes(d.month)?1:-1,y=[x+T*3.4*a*S,g+T*2.7*a*w];p.push(y),h(...y,cs[d.month],2.15*a)});for(let d=-15;d<=15;d+=5){let f=d*i,x=[];for(let g=0;g<=360;g++){let m=c*1.06*(g/180-1),_=!p.some(v=>sp(v[1]-f)<1.4*a&&sp(v[0]-m)<3*a);_&&x.push([m,f]),(!_||g===360)&&x.length&&(x.length>1&&u(x,2),x=[])}if(d%15===0)for(let g of[-1,1])h(g*(c*1.06+3.6*a),f,ls(d),2*a)}}function B0(n,e,t){let{inner:i,outer:a,k:r}=ir(e,t),o=a-.25,s=(i+a)/2,c=pa("aro-ano","Aro del analema \xB7 ecuaci\xF3n del tiempo",2*o,2*o,[jn(i,o),jn(o,o)]),l=(p,d)=>[o+p*lp(d),o+p*cp(d)];c.bold=!0;for(let p of[0,ga])dp(n,c,{length:124*ga*s/180,minute:.44*r,k:r,at:(d,f)=>l(s-f,p+d/s),turn:d=>-(p+d/s)*180/ga});let u=nr(n).split(" "),h=Math.ceil(u.length/2);for(let p of[-1,1])[u.slice(0,h),u.slice(h)].forEach((d,f)=>{let x=s+(f?1.7:-1.7)*r;for(let{c:g,a:m}of xo(d.join(" "),2.1*r,x)){let _=p*ga/2+m,[v,b]=l(x,_);g!==" "&&c.texts.push({x:v,y:b,t:g,size:2.1*r,rot:-_*180/ga})}});return c}var vo=(n,e=34,t=!0)=>(tr(n)==="analema"?B0:O0)(n,e,t);function hp(n,e,t,i,a,r,o){if(tr(n)!=="analema")return F0(n,e,t,i,a,{size:r,note:o});let s={paths:[],texts:[{x:e+i/2,y:t+r*.6,t:o,size:r}]},c=r/2.1,l=r*2.1;return dp(n,s,{length:i*.82,minute:(a-l)/34,k:c,at:(u,h)=>[e+i/2+u,t+l+(a-l)/2-h],turn:()=>0}),s}var{sin:fp,cos:mp,tan:gp,asin:k0,sqrt:V0,min:ms,max:bo,abs:vc,PI:xp}=Math,yp=xp/180,pp=xp/720,yc=new Map;function _o(n,e,t){let i=[n,e,t].join("/");if(yc.has(i))return yc.get(i);let{days:a,...r}=Ft(e),o=r[t?"up":"down"],s=bo(...a.map(v=>v.e)),c=k0(bo(1.5/60,1.3/n)),l=o.map(({dec:v,e:b})=>{let R=c+pp*(s-b),S=gp(v*yp);return{q:n*fp(R),z:n*mp(R)*S,t:S}}),u=[ms(...l.map(v=>v.z)),bo(...l.map(v=>v.z))],h=l.slice().sort((v,b)=>v.z-b.z),p=v=>{let b=1/0;for(let{q:R,z:S,t:w}of l)b=ms(b,vc(w)<1e-4?vc(v-S)<.05?R:1/0:V0(R*R+((v-S)/w)**2));for(let R=1;R<h.length;R++)if(v>=h[R-1].z&&v<=h[R].z){let S=(v-h[R-1].z)/(h[R].z-h[R-1].z||1);b=ms(b,h[R-1].q+S*(h[R].q-h[R-1].q));break}return b},d=90,f=.17*n,x=[];for(let v=0;v<=d;v++){let b=u[0]+(u[1]-u[0])*v/d;x.push([p(b),b])}let g=(v,b)=>Array.from({length:12},(R,S)=>{let w=(S+1)/12,A=v+b*f*w,T=b<0?x[0][0]:x.at(-1)[0];return[ms(p(A),1+(T-1)*(1-w)**2.4),A]}),_={body:[...g(u[0],-1).reverse(),...x,...g(u[1],1)],lead:c/pp+s,span:[u[0]-f,u[1]+f]};return yc.set(i,_),_}function vp({body:n},e,t){let i=gp(t*yp),a=0,r=.5;for(let o=0;o<26;o++){let s=(a+r)/2,c=e*fp(s),l=e*mp(s)*i,u=!1;for(let h=1;h<n.length&&!u;h++){let[p,d]=n[h-1],[f,x]=n[h];for(let g of[d,(d+x)/2,bo(d,ms(x,l))]){let m=p+(f-p)*(g-d)/(x-d),_=vc(g-l)<1e-9?0:i?(g-l)/i:1/0;if(c*c+_*_<m*m){u=!0;break}}}u?a=s:r=s}return r}var H0=0,bp=1,G0=2;var wf=1,Ad=2,Si=3,Ki=0,Kt=1,gn=2,Ji=0,br=1,_p=2,Mp=3,Sp=4,W0=5,wa=100,q0=101,X0=102,j0=103,Y0=104,Z0=200,J0=201,$0=202,K0=203,nu=204,iu=205,Q0=206,eg=207,tg=208,ng=209,ig=210,ag=211,rg=212,sg=213,og=214,au=0,ru=1,su=2,wr=3,ou=4,lu=5,cu=6,uu=7,Ef=0,lg=1,cg=2,$i=0,ug=1,dg=2,hg=3,Td=4,pg=5,fg=6,mg=7;var Af=300,Er=301,Ar=302,du=303,hu=304,Sl=306,pu=1e3,Ta=1001,fu=1002,On=1003,gg=1004;var Mo=1005;var Kn=1006,bc=1007;var Ca=1008;var Ti=1009,Tf=1010,Cf=1011,Ts=1012,Cd=1013,Pa=1014,Ei=1015,zs=1016,Rd=1017,Pd=1018,Tr=1020,Rf=35902,Pf=1021,If=1022,Qn=1023,Lf=1024,Df=1025,_r=1026,Cr=1027,Nf=1028,Id=1029,Uf=1030,Ld=1031;var Dd=1033,jo=33776,Yo=33777,Zo=33778,Jo=33779,mu=35840,gu=35841,xu=35842,yu=35843,vu=36196,bu=37492,_u=37496,Mu=37808,Su=37809,wu=37810,Eu=37811,Au=37812,Tu=37813,Cu=37814,Ru=37815,Pu=37816,Iu=37817,Lu=37818,Du=37819,Nu=37820,Uu=37821,$o=36492,zu=36494,Fu=36495,zf=36283,Ou=36284,Bu=36285,ku=36286;var Qo=2300,Vu=2301,_c=2302,wp=2400,Ep=2401,Ap=2402;var xg=3200,yg=3201;var Ff=0,vg=1,Zi="",ln="srgb",ea="srgb-linear",Nd="display-p3",wl="display-p3-linear",el="linear",mt="srgb",tl="rec709",nl="p3";var ar=7680;var Tp=519,bg=512,_g=513,Mg=514,Of=515,Sg=516,wg=517,Eg=518,Ag=519,Cp=35044;var Rp="300 es",Ai=2e3,il=2001,Qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let a=this._listeners[e];if(a!==void 0){let r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let a=i.slice(0);for(let r=0,o=a.length;r<o;r++)a[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mc=Math.PI/180,Hu=180/Math.PI;function Br(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]).toLowerCase()}function Wt(n,e,t){return Math.max(e,Math.min(t,n))}function Tg(n,e){return(n%e+e)%e}function Sc(n,e,t){return(1-t)*n+t*e}function gs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ve=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),a=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*a+e.x,this.y=r*a+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class n{constructor(e,t,i,a,r,o,s,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,r,o,s,c,l)}set(e,t,i,a,r,o,s,c,l){let u=this.elements;return u[0]=e,u[1]=a,u[2]=s,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,r=this.elements,o=i[0],s=i[3],c=i[6],l=i[1],u=i[4],h=i[7],p=i[2],d=i[5],f=i[8],x=a[0],g=a[3],m=a[6],_=a[1],v=a[4],b=a[7],R=a[2],S=a[5],w=a[8];return r[0]=o*x+s*_+c*R,r[3]=o*g+s*v+c*S,r[6]=o*m+s*b+c*w,r[1]=l*x+u*_+h*R,r[4]=l*g+u*v+h*S,r[7]=l*m+u*b+h*w,r[2]=p*x+d*_+f*R,r[5]=p*g+d*v+f*S,r[8]=p*m+d*b+f*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],o=e[4],s=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*s*l-i*r*u+i*s*c+a*r*l-a*o*c}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],o=e[4],s=e[5],c=e[6],l=e[7],u=e[8],h=u*o-s*l,p=s*c-u*r,d=l*r-o*c,f=t*h+i*p+a*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return e[0]=h*x,e[1]=(a*l-u*i)*x,e[2]=(s*i-a*o)*x,e[3]=p*x,e[4]=(u*t-a*c)*x,e[5]=(a*r-s*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,r,o,s){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*s)+o+e,-a*l,a*c,-a*(-l*o+c*s)+s+t,0,0,1),this}scale(e,t){return this.premultiply(wc.makeScale(e,t)),this}rotate(e){return this.premultiply(wc.makeRotation(-e)),this}translate(e,t){return this.premultiply(wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wc=new Ye;function Bf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function al(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Cg(){let n=al("canvas");return n.style.display="block",n}var Pp={};function Ko(n){n in Pp||(Pp[n]=!0,console.warn(n))}function Rg(n,e,t){return new Promise(function(i,a){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Pg(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ig(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Ip=new Ye().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Lp=new Ye().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),xs={[ea]:{transfer:el,primaries:tl,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[ln]:{transfer:mt,primaries:tl,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[wl]:{transfer:el,primaries:nl,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Lp),fromReference:n=>n.applyMatrix3(Ip)},[Nd]:{transfer:mt,primaries:nl,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Lp),fromReference:n=>n.applyMatrix3(Ip).convertLinearToSRGB()}},Lg=new Set([ea,wl]),ct={enabled:!0,_workingColorSpace:ea,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Lg.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=xs[e].toReference,a=xs[t].fromReference;return a(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return xs[n].primaries},getTransfer:function(n){return n===Zi?el:xs[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(xs[e].luminanceCoefficients)}};function Mr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ec(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rr,Gu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{rr===void 0&&(rr=al("canvas")),rr.width=e.width,rr.height=e.height;let i=rr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=rr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=al("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let a=i.getImageData(0,0,e.width,e.height),r=a.data;for(let o=0;o<r.length;o++)r[o]=Mr(r[o]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mr(t[i]/255)*255):t[i]=Mr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dg=0,rl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Br(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let o=0,s=a.length;o<s;o++)a[o].isDataTexture?r.push(Ac(a[o].image)):r.push(Ac(a[o]))}else r=Ac(a);i.url=r}return t||(e.images[this.uuid]=i),i}};function Ac(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ng=0,An=class n extends Qi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ta,a=Ta,r=Kn,o=Ca,s=Qn,c=Ti,l=n.DEFAULT_ANISOTROPY,u=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Br(),this.name="",this.source=new rl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Af)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pu:e.x=e.x-Math.floor(e.x);break;case Ta:e.x=e.x<0?0:1;break;case fu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pu:e.y=e.y-Math.floor(e.y);break;case Ta:e.y=e.y<0?0:1;break;case fu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Af;An.DEFAULT_ANISOTROPY=1;var ht=class n{constructor(e=0,t=0,i=0,a=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*a+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*a+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*a+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*a+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,a,r,c=e.elements,l=c[0],u=c[4],h=c[8],p=c[1],d=c[5],f=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(u-p)<.01&&Math.abs(h-x)<.01&&Math.abs(f-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+x)<.1&&Math.abs(f+g)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,b=(d+1)/2,R=(m+1)/2,S=(u+p)/4,w=(h+x)/4,A=(f+g)/4;return v>b&&v>R?v<.01?(i=0,a=.707106781,r=.707106781):(i=Math.sqrt(v),a=S/i,r=w/i):b>R?b<.01?(i=.707106781,a=0,r=.707106781):(a=Math.sqrt(b),i=S/a,r=A/a):R<.01?(i=.707106781,a=.707106781,r=0):(r=Math.sqrt(R),i=w/r,a=A/r),this.set(i,a,r,t),this}let _=Math.sqrt((g-f)*(g-f)+(h-x)*(h-x)+(p-u)*(p-u));return Math.abs(_)<.001&&(_=1),this.x=(g-f)/_,this.y=(h-x)/_,this.z=(p-u)/_,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wu=class extends Qi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let a={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new An(a,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let s=0;s<o;s++)this.textures[s]=r.clone(),this.textures[s].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,a=e.textures.length;i<a;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new rl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ci=class extends Wu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},sl=class extends An{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=On,this.minFilter=On,this.wrapR=Ta,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qu=class extends An{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=On,this.minFilter=On,this.wrapR=Ta,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cn=class{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,r,o,s){let c=i[a+0],l=i[a+1],u=i[a+2],h=i[a+3],p=r[o+0],d=r[o+1],f=r[o+2],x=r[o+3];if(s===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(s===1){e[t+0]=p,e[t+1]=d,e[t+2]=f,e[t+3]=x;return}if(h!==x||c!==p||l!==d||u!==f){let g=1-s,m=c*p+l*d+u*f+h*x,_=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let R=Math.sqrt(v),S=Math.atan2(R,m*_);g=Math.sin(g*S)/R,s=Math.sin(s*S)/R}let b=s*_;if(c=c*g+p*b,l=l*g+d*b,u=u*g+f*b,h=h*g+x*b,g===1-s){let R=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=R,l*=R,u*=R,h*=R}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,a,r,o){let s=i[a],c=i[a+1],l=i[a+2],u=i[a+3],h=r[o],p=r[o+1],d=r[o+2],f=r[o+3];return e[t]=s*f+u*h+c*d-l*p,e[t+1]=c*f+u*p+l*h-s*d,e[t+2]=l*f+u*d+s*p-c*h,e[t+3]=u*f-s*h-c*p-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,a=e._y,r=e._z,o=e._order,s=Math.cos,c=Math.sin,l=s(i/2),u=s(a/2),h=s(r/2),p=c(i/2),d=c(a/2),f=c(r/2);switch(o){case"XYZ":this._x=p*u*h+l*d*f,this._y=l*d*h-p*u*f,this._z=l*u*f+p*d*h,this._w=l*u*h-p*d*f;break;case"YXZ":this._x=p*u*h+l*d*f,this._y=l*d*h-p*u*f,this._z=l*u*f-p*d*h,this._w=l*u*h+p*d*f;break;case"ZXY":this._x=p*u*h-l*d*f,this._y=l*d*h+p*u*f,this._z=l*u*f+p*d*h,this._w=l*u*h-p*d*f;break;case"ZYX":this._x=p*u*h-l*d*f,this._y=l*d*h+p*u*f,this._z=l*u*f-p*d*h,this._w=l*u*h+p*d*f;break;case"YZX":this._x=p*u*h+l*d*f,this._y=l*d*h+p*u*f,this._z=l*u*f-p*d*h,this._w=l*u*h-p*d*f;break;case"XZY":this._x=p*u*h-l*d*f,this._y=l*d*h-p*u*f,this._z=l*u*f+p*d*h,this._w=l*u*h+p*d*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],a=t[4],r=t[8],o=t[1],s=t[5],c=t[9],l=t[2],u=t[6],h=t[10],p=i+s+h;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-a)*d}else if(i>s&&i>h){let d=2*Math.sqrt(1+i-s-h);this._w=(u-c)/d,this._x=.25*d,this._y=(a+o)/d,this._z=(r+l)/d}else if(s>h){let d=2*Math.sqrt(1+s-i-h);this._w=(r-l)/d,this._x=(a+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-i-s);this._w=(o-a)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Wt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,a=e._y,r=e._z,o=e._w,s=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*s+a*l-r*c,this._y=a*u+o*c+r*s-i*l,this._z=r*u+o*l+i*c-a*s,this._w=o*u-i*s-a*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,a=this._y,r=this._z,o=this._w,s=o*e._w+i*e._x+a*e._y+r*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=o,this._x=i,this._y=a,this._z=r,this;let c=1-s*s;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*a+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,s),h=Math.sin((1-t)*u)/l,p=Math.sin(t*u)/l;return this._w=o*h+this._w*p,this._x=i*h+this._x*p,this._y=a*h+this._y*p,this._z=r*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*a,this.y=r[1]*t+r[4]*i+r[7]*a,this.z=r[2]*t+r[5]*i+r[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*a+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*a+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*a+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*a+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,a=this.z,r=e.x,o=e.y,s=e.z,c=e.w,l=2*(o*a-s*i),u=2*(s*t-r*a),h=2*(r*i-o*t);return this.x=t+c*l+o*h-s*u,this.y=i+c*u+s*l-r*h,this.z=a+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a,this.y=r[1]*t+r[5]*i+r[9]*a,this.z=r[2]*t+r[6]*i+r[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,a=e.y,r=e.z,o=t.x,s=t.y,c=t.z;return this.x=a*c-r*s,this.y=r*o-i*c,this.z=i*s-a*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Tc.copy(this).projectOnVector(e),this.sub(Tc)}reflect(e){return this.sub(Tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tc=new q,Dp=new cn,ei=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,s=r.count;o<s;o++)e.isMesh===!0?e.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),So.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),So.copy(i.boundingBox)),So.applyMatrix4(e.matrixWorld),this.union(So)}let a=e.children;for(let r=0,o=a.length;r<o;r++)this.expandByObject(a[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ys),wo.subVectors(this.max,ys),sr.subVectors(e.a,ys),or.subVectors(e.b,ys),lr.subVectors(e.c,ys),Gi.subVectors(or,sr),Wi.subVectors(lr,or),xa.subVectors(sr,lr);let t=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-xa.z,xa.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,xa.z,0,-xa.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-xa.y,xa.x,0];return!Cc(t,sr,or,lr,wo)||(t=[1,0,0,0,1,0,0,0,1],!Cc(t,sr,or,lr,wo))?!1:(Eo.crossVectors(Gi,Wi),t=[Eo.x,Eo.y,Eo.z],Cc(t,sr,or,lr,wo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},yi=[new q,new q,new q,new q,new q,new q,new q,new q],Zn=new q,So=new ei,sr=new q,or=new q,lr=new q,Gi=new q,Wi=new q,xa=new q,ys=new q,wo=new q,Eo=new q,ya=new q;function Cc(n,e,t,i,a){for(let r=0,o=n.length-3;r<=o;r+=3){ya.fromArray(n,r);let s=a.x*Math.abs(ya.x)+a.y*Math.abs(ya.y)+a.z*Math.abs(ya.z),c=e.dot(ya),l=t.dot(ya),u=i.dot(ya);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>s)return!1}return!0}var Ug=new ei,vs=new q,Rc=new q,Cs=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ug.setFromPoints(e).getCenter(i);let a=0;for(let r=0,o=e.length;r<o;r++)a=Math.max(a,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vs.subVectors(e,this.center);let t=vs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(vs,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vs.copy(e.center).add(Rc)),this.expandByPoint(vs.copy(e.center).sub(Rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},vi=new q,Pc=new q,Ao=new q,qi=new q,Ic=new q,To=new q,Lc=new q,Xu=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){Pc.copy(e).add(t).multiplyScalar(.5),Ao.copy(t).sub(e).normalize(),qi.copy(this.origin).sub(Pc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ao),s=qi.dot(this.direction),c=-qi.dot(Ao),l=qi.lengthSq(),u=Math.abs(1-o*o),h,p,d,f;if(u>0)if(h=o*c-s,p=o*s-c,f=r*u,h>=0)if(p>=-f)if(p<=f){let x=1/u;h*=x,p*=x,d=h*(h+o*p+2*s)+p*(o*h+p+2*c)+l}else p=r,h=Math.max(0,-(o*p+s)),d=-h*h+p*(p+2*c)+l;else p=-r,h=Math.max(0,-(o*p+s)),d=-h*h+p*(p+2*c)+l;else p<=-f?(h=Math.max(0,-(-o*r+s)),p=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+p*(p+2*c)+l):p<=f?(h=0,p=Math.min(Math.max(-r,-c),r),d=p*(p+2*c)+l):(h=Math.max(0,-(o*r+s)),p=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+p*(p+2*c)+l);else p=o>0?-r:r,h=Math.max(0,-(o*p+s)),d=-h*h+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),a&&a.copy(Pc).addScaledVector(Ao,p),d}intersectSphere(e,t){vi.subVectors(e.center,this.origin);let i=vi.dot(this.direction),a=vi.dot(vi)-i*i,r=e.radius*e.radius;if(a>r)return null;let o=Math.sqrt(r-a),s=i-o,c=i+o;return c<0?null:s<0?this.at(c,t):this.at(s,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,r,o,s,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,a=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,a=(e.min.x-p.x)*l),u>=0?(r=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),i>o||r>a||((r>i||isNaN(i))&&(i=r),(o<a||isNaN(a))&&(a=o),h>=0?(s=(e.min.z-p.z)*h,c=(e.max.z-p.z)*h):(s=(e.max.z-p.z)*h,c=(e.min.z-p.z)*h),i>c||s>a)||((s>i||i!==i)&&(i=s),(c<a||a!==a)&&(a=c),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,i,a,r){Ic.subVectors(t,e),To.subVectors(i,e),Lc.crossVectors(Ic,To);let o=this.direction.dot(Lc),s;if(o>0){if(a)return null;s=1}else if(o<0)s=-1,o=-o;else return null;qi.subVectors(this.origin,e);let c=s*this.direction.dot(To.crossVectors(qi,To));if(c<0)return null;let l=s*this.direction.dot(Ic.cross(qi));if(l<0||c+l>o)return null;let u=-s*qi.dot(Lc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class n{constructor(e,t,i,a,r,o,s,c,l,u,h,p,d,f,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,r,o,s,c,l,u,h,p,d,f,x,g)}set(e,t,i,a,r,o,s,c,l,u,h,p,d,f,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=a,m[1]=r,m[5]=o,m[9]=s,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=p,m[3]=d,m[7]=f,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,a=1/cr.setFromMatrixColumn(e,0).length(),r=1/cr.setFromMatrixColumn(e,1).length(),o=1/cr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,a=e.y,r=e.z,o=Math.cos(i),s=Math.sin(i),c=Math.cos(a),l=Math.sin(a),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let p=o*u,d=o*h,f=s*u,x=s*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+f*l,t[5]=p-x*l,t[9]=-s*c,t[2]=x-p*l,t[6]=f+d*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*u,d=c*h,f=l*u,x=l*h;t[0]=p+x*s,t[4]=f*s-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-s,t[2]=d*s-f,t[6]=x+p*s,t[10]=o*c}else if(e.order==="ZXY"){let p=c*u,d=c*h,f=l*u,x=l*h;t[0]=p-x*s,t[4]=-o*h,t[8]=f+d*s,t[1]=d+f*s,t[5]=o*u,t[9]=x-p*s,t[2]=-o*l,t[6]=s,t[10]=o*c}else if(e.order==="ZYX"){let p=o*u,d=o*h,f=s*u,x=s*h;t[0]=c*u,t[4]=f*l-d,t[8]=p*l+x,t[1]=c*h,t[5]=x*l+p,t[9]=d*l-f,t[2]=-l,t[6]=s*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,d=o*l,f=s*c,x=s*l;t[0]=c*u,t[4]=x-p*h,t[8]=f*h+d,t[1]=h,t[5]=o*u,t[9]=-s*u,t[2]=-l*u,t[6]=d*h+f,t[10]=p-x*h}else if(e.order==="XZY"){let p=o*c,d=o*l,f=s*c,x=s*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=p*h+x,t[5]=o*u,t[9]=d*h-f,t[2]=f*h-d,t[6]=s*u,t[10]=x*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zg,e,Fg)}lookAt(e,t,i){let a=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Xi.crossVectors(i,wn),Xi.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Xi.crossVectors(i,wn)),Xi.normalize(),Co.crossVectors(wn,Xi),a[0]=Xi.x,a[4]=Co.x,a[8]=wn.x,a[1]=Xi.y,a[5]=Co.y,a[9]=wn.y,a[2]=Xi.z,a[6]=Co.z,a[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,r=this.elements,o=i[0],s=i[4],c=i[8],l=i[12],u=i[1],h=i[5],p=i[9],d=i[13],f=i[2],x=i[6],g=i[10],m=i[14],_=i[3],v=i[7],b=i[11],R=i[15],S=a[0],w=a[4],A=a[8],T=a[12],y=a[1],M=a[5],N=a[9],F=a[13],k=a[2],P=a[6],C=a[10],U=a[14],G=a[3],D=a[7],H=a[11],O=a[15];return r[0]=o*S+s*y+c*k+l*G,r[4]=o*w+s*M+c*P+l*D,r[8]=o*A+s*N+c*C+l*H,r[12]=o*T+s*F+c*U+l*O,r[1]=u*S+h*y+p*k+d*G,r[5]=u*w+h*M+p*P+d*D,r[9]=u*A+h*N+p*C+d*H,r[13]=u*T+h*F+p*U+d*O,r[2]=f*S+x*y+g*k+m*G,r[6]=f*w+x*M+g*P+m*D,r[10]=f*A+x*N+g*C+m*H,r[14]=f*T+x*F+g*U+m*O,r[3]=_*S+v*y+b*k+R*G,r[7]=_*w+v*M+b*P+R*D,r[11]=_*A+v*N+b*C+R*H,r[15]=_*T+v*F+b*U+R*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],a=e[8],r=e[12],o=e[1],s=e[5],c=e[9],l=e[13],u=e[2],h=e[6],p=e[10],d=e[14],f=e[3],x=e[7],g=e[11],m=e[15];return f*(+r*c*h-a*l*h-r*s*p+i*l*p+a*s*d-i*c*d)+x*(+t*c*d-t*l*p+r*o*p-a*o*d+a*l*u-r*c*u)+g*(+t*l*h-t*s*d-r*o*h+i*o*d+r*s*u-i*l*u)+m*(-a*s*u-t*c*h+t*s*p+a*o*h-i*o*p+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],o=e[4],s=e[5],c=e[6],l=e[7],u=e[8],h=e[9],p=e[10],d=e[11],f=e[12],x=e[13],g=e[14],m=e[15],_=h*g*l-x*p*l+x*c*d-s*g*d-h*c*m+s*p*m,v=f*p*l-u*g*l-f*c*d+o*g*d+u*c*m-o*p*m,b=u*x*l-f*h*l+f*s*d-o*x*d-u*s*m+o*h*m,R=f*h*c-u*x*c-f*s*p+o*x*p+u*s*g-o*h*g,S=t*_+i*v+a*b+r*R;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return e[0]=_*w,e[1]=(x*p*r-h*g*r-x*a*d+i*g*d+h*a*m-i*p*m)*w,e[2]=(s*g*r-x*c*r+x*a*l-i*g*l-s*a*m+i*c*m)*w,e[3]=(h*c*r-s*p*r-h*a*l+i*p*l+s*a*d-i*c*d)*w,e[4]=v*w,e[5]=(u*g*r-f*p*r+f*a*d-t*g*d-u*a*m+t*p*m)*w,e[6]=(f*c*r-o*g*r-f*a*l+t*g*l+o*a*m-t*c*m)*w,e[7]=(o*p*r-u*c*r+u*a*l-t*p*l-o*a*d+t*c*d)*w,e[8]=b*w,e[9]=(f*h*r-u*x*r-f*i*d+t*x*d+u*i*m-t*h*m)*w,e[10]=(o*x*r-f*s*r+f*i*l-t*x*l-o*i*m+t*s*m)*w,e[11]=(u*s*r-o*h*r-u*i*l+t*h*l+o*i*d-t*s*d)*w,e[12]=R*w,e[13]=(u*x*a-f*h*a+f*i*p-t*x*p-u*i*g+t*h*g)*w,e[14]=(f*s*a-o*x*a-f*i*c+t*x*c+o*i*g-t*s*g)*w,e[15]=(o*h*a-u*s*a+u*i*c-t*h*c-o*i*p+t*s*p)*w,this}scale(e){let t=this.elements,i=e.x,a=e.y,r=e.z;return t[0]*=i,t[4]*=a,t[8]*=r,t[1]*=i,t[5]*=a,t[9]*=r,t[2]*=i,t[6]*=a,t[10]*=r,t[3]*=i,t[7]*=a,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),a=Math.sin(t),r=1-i,o=e.x,s=e.y,c=e.z,l=r*o,u=r*s;return this.set(l*o+i,l*s-a*c,l*c+a*s,0,l*s+a*c,u*s+i,u*c-a*o,0,l*c-a*s,u*c+a*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,r,o){return this.set(1,i,r,0,e,1,o,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){let a=this.elements,r=t._x,o=t._y,s=t._z,c=t._w,l=r+r,u=o+o,h=s+s,p=r*l,d=r*u,f=r*h,x=o*u,g=o*h,m=s*h,_=c*l,v=c*u,b=c*h,R=i.x,S=i.y,w=i.z;return a[0]=(1-(x+m))*R,a[1]=(d+b)*R,a[2]=(f-v)*R,a[3]=0,a[4]=(d-b)*S,a[5]=(1-(p+m))*S,a[6]=(g+_)*S,a[7]=0,a[8]=(f+v)*w,a[9]=(g-_)*w,a[10]=(1-(p+x))*w,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){let a=this.elements,r=cr.set(a[0],a[1],a[2]).length(),o=cr.set(a[4],a[5],a[6]).length(),s=cr.set(a[8],a[9],a[10]).length();this.determinant()<0&&(r=-r),e.x=a[12],e.y=a[13],e.z=a[14],Jn.copy(this);let l=1/r,u=1/o,h=1/s;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=u,Jn.elements[5]*=u,Jn.elements[6]*=u,Jn.elements[8]*=h,Jn.elements[9]*=h,Jn.elements[10]*=h,t.setFromRotationMatrix(Jn),i.x=r,i.y=o,i.z=s,this}makePerspective(e,t,i,a,r,o,s=Ai){let c=this.elements,l=2*r/(t-e),u=2*r/(i-a),h=(t+e)/(t-e),p=(i+a)/(i-a),d,f;if(s===Ai)d=-(o+r)/(o-r),f=-2*o*r/(o-r);else if(s===il)d=-o/(o-r),f=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,a,r,o,s=Ai){let c=this.elements,l=1/(t-e),u=1/(i-a),h=1/(o-r),p=(t+e)*l,d=(i+a)*u,f,x;if(s===Ai)f=(o+r)*h,x=-2*h;else if(s===il)f=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},cr=new q,Jn=new Ne,zg=new q(0,0,0),Fg=new q(1,1,1),Xi=new q,Co=new q,wn=new q,Np=new Ne,Up=new cn,li=class n{constructor(e=0,t=0,i=0,a=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let a=e.elements,r=a[0],o=a[4],s=a[8],c=a[1],l=a[5],u=a[9],h=a[2],p=a[6],d=a[10];switch(t){case"XYZ":this._y=Math.asin(Wt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(s,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Wt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Wt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(s,d));break;case"XZY":this._z=Math.asin(-Wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(s,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Np.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Np,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Up.setFromEuler(this),this.setFromQuaternion(Up,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var ol=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Og=0,zp=new q,ur=new cn,bi=new Ne,Ro=new q,bs=new q,Bg=new q,kg=new cn,Fp=new q(1,0,0),Op=new q(0,1,0),Bp=new q(0,0,1),kp={type:"added"},Vg={type:"removed"},dr={type:"childadded",child:null},Dc={type:"childremoved",child:null},un=class n extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new q,t=new li,i=new cn,a=new q(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Ye}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ol,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.multiply(ur),this}rotateOnWorldAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.premultiply(ur),this}rotateX(e){return this.rotateOnAxis(Fp,e)}rotateY(e){return this.rotateOnAxis(Op,e)}rotateZ(e){return this.rotateOnAxis(Bp,e)}translateOnAxis(e,t){return zp.copy(e).applyQuaternion(this.quaternion),this.position.add(zp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fp,e)}translateY(e){return this.translateOnAxis(Op,e)}translateZ(e){return this.translateOnAxis(Bp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ro.copy(e):Ro.set(e,t,i);let a=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(bs,Ro,this.up):bi.lookAt(Ro,bs,this.up),this.quaternion.setFromRotationMatrix(bi),a&&(bi.extractRotation(a.matrixWorld),ur.setFromRotationMatrix(bi),this.quaternion.premultiply(ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kp),dr.child=e,this.dispatchEvent(dr),dr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vg),Dc.child=e,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kp),dr.child=e,this.dispatchEvent(dr),dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,e,Bg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,kg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(s=>({boxInitialized:s.boxInitialized,boxMin:s.box.min.toArray(),boxMax:s.box.max.toArray(),sphereInitialized:s.sphereInitialized,sphereRadius:s.sphere.radius,sphereCenter:s.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function r(s,c){return s[c.uuid]===void 0&&(s[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let c=s.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let c=0,l=this.material.length;c<l;c++)s.push(r(e.materials,this.material[c]));a.material=s}else a.material=r(e.materials,this.material);if(this.children.length>0){a.children=[];for(let s=0;s<this.children.length;s++)a.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let s=0;s<this.animations.length;s++){let c=this.animations[s];a.animations.push(r(e.animations,c))}}if(t){let s=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),p=o(e.skeletons),d=o(e.animations),f=o(e.nodes);s.length>0&&(i.geometries=s),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),f.length>0&&(i.nodes=f)}return i.object=a,i;function o(s){let c=[];for(let l in s){let u=s[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let a=e.children[i];this.add(a.clone())}return this}};un.DEFAULT_UP=new q(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $n=new q,_i=new q,Nc=new q,Mi=new q,hr=new q,pr=new q,Vp=new q,Uc=new q,zc=new q,Fc=new q,Oc=new ht,Bc=new ht,kc=new ht,Ea=class n{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),$n.subVectors(e,t),a.cross($n);let r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(e,t,i,a,r){$n.subVectors(a,t),_i.subVectors(i,t),Nc.subVectors(e,t);let o=$n.dot($n),s=$n.dot(_i),c=$n.dot(Nc),l=_i.dot(_i),u=_i.dot(Nc),h=o*l-s*s;if(h===0)return r.set(0,0,0),null;let p=1/h,d=(l*c-s*u)*p,f=(o*u-s*c)*p;return r.set(1-d-f,f,d)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,i,a,r,o,s,c){return this.getBarycoord(e,t,i,a,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mi.x),c.addScaledVector(o,Mi.y),c.addScaledVector(s,Mi.z),c)}static getInterpolatedAttribute(e,t,i,a,r,o){return Oc.setScalar(0),Bc.setScalar(0),kc.setScalar(0),Oc.fromBufferAttribute(e,t),Bc.fromBufferAttribute(e,i),kc.fromBufferAttribute(e,a),o.setScalar(0),o.addScaledVector(Oc,r.x),o.addScaledVector(Bc,r.y),o.addScaledVector(kc,r.z),o}static isFrontFacing(e,t,i,a){return $n.subVectors(i,t),_i.subVectors(e,t),$n.cross(_i).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),$n.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,a,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,a=this.b,r=this.c,o,s;hr.subVectors(a,i),pr.subVectors(r,i),Uc.subVectors(e,i);let c=hr.dot(Uc),l=pr.dot(Uc);if(c<=0&&l<=0)return t.copy(i);zc.subVectors(e,a);let u=hr.dot(zc),h=pr.dot(zc);if(u>=0&&h<=u)return t.copy(a);let p=c*h-u*l;if(p<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(hr,o);Fc.subVectors(e,r);let d=hr.dot(Fc),f=pr.dot(Fc);if(f>=0&&d<=f)return t.copy(r);let x=d*l-c*f;if(x<=0&&l>=0&&f<=0)return s=l/(l-f),t.copy(i).addScaledVector(pr,s);let g=u*f-d*h;if(g<=0&&h-u>=0&&d-f>=0)return Vp.subVectors(r,a),s=(h-u)/(h-u+(d-f)),t.copy(a).addScaledVector(Vp,s);let m=1/(g+x+p);return o=x*m,s=p*m,t.copy(i).addScaledVector(hr,o).addScaledVector(pr,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},Po={h:0,s:0,l:0};function Vc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,i,a=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.toWorkingColorSpace(this,a),this}setHSL(e,t,i,a=ct.workingColorSpace){if(e=Tg(e,1),t=Wt(t,0,1),i=Wt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Vc(o,r,e+1/3),this.g=Vc(o,r,e),this.b=Vc(o,r,e-1/3)}return ct.toWorkingColorSpace(this,a),this}setStyle(e,t=ln){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=a[1],s=a[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=a[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let i=kf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}copyLinearToSRGB(e){return this.r=Ec(e.r),this.g=Ec(e.g),this.b=Ec(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return ct.fromWorkingColorSpace($t.copy(this),e),Math.round(Wt($t.r*255,0,255))*65536+Math.round(Wt($t.g*255,0,255))*256+Math.round(Wt($t.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace($t.copy(this),t);let i=$t.r,a=$t.g,r=$t.b,o=Math.max(i,a,r),s=Math.min(i,a,r),c,l,u=(s+o)/2;if(s===o)c=0,l=0;else{let h=o-s;switch(l=u<=.5?h/(o+s):h/(2-o-s),o){case i:c=(a-r)/h+(a<r?6:0);break;case a:c=(r-i)/h+2;break;case r:c=(i-a)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=ln){ct.fromWorkingColorSpace($t.copy(this),e);let t=$t.r,i=$t.g,a=$t.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(Po);let i=Sc(ji.h,Po.h,t),a=Sc(ji.s,Po.s,t),r=Sc(ji.l,Po.l,t);return this.setHSL(i,a,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,a=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*a,this.g=r[1]*t+r[4]*i+r[7]*a,this.b=r[2]*t+r[5]*i+r[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new Qe;Qe.NAMES=kf;var Hg=0,Ia=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=Br(),this.name="",this.type="Material",this.blending=br,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nu,this.blendDst=iu,this.blendEquation=wa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ar,this.stencilZFail=ar,this.stencilZPass=ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==br&&(i.blending=this.blending),this.side!==Ki&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==nu&&(i.blendSrc=this.blendSrc),this.blendDst!==iu&&(i.blendDst=this.blendDst),this.blendEquation!==wa&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==wr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ar&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ar&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ar&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(r){let o=[];for(let s in r){let c=r[s];delete c.metadata,o.push(c)}return o}if(t){let r=a(e.textures),o=a(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let a=t.length;i=new Array(a);for(let r=0;r!==a;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Bn=class extends Ia{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ct=new q,Io=new ve,xn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Cp,this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Io.fromBufferAttribute(this,t),Io.applyMatrix3(e),this.setXY(t,Io.x,Io.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=gs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=fn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gs(t,this.array)),t}setX(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gs(t,this.array)),t}setY(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gs(t,this.array)),t}setW(e,t){return this.normalized&&(t=fn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array),a=fn(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,r){return e*=this.itemSize,this.normalized&&(t=fn(t,this.array),i=fn(i,this.array),a=fn(a,this.array),r=fn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Cp&&(e.usage=this.usage),e}};var ll=class extends xn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var cl=class extends xn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var it=class extends xn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Gg=0,Fn=new Ne,Hc=new un,fr=new q,En=new ei,_s=new ei,Ot=new q,wt=class n extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bf(e)?cl:ll)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,i){return Fn.makeTranslation(e,t,i),this.applyMatrix4(Fn),this}scale(e,t,i){return Fn.makeScale(e,t,i),this.applyMatrix4(Fn),this}lookAt(e){return Hc.lookAt(e),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fr).negate(),this.translate(fr.x,fr.y,fr.z),this}setFromPoints(e){let t=[];for(let i=0,a=e.length;i<a;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new it(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){let r=t[i];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let i=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let s=t[r];_s.setFromBufferAttribute(s),this.morphTargetsRelative?(Ot.addVectors(En.min,_s.min),En.expandByPoint(Ot),Ot.addVectors(En.max,_s.max),En.expandByPoint(Ot)):(En.expandByPoint(_s.min),En.expandByPoint(_s.max))}En.getCenter(i);let a=0;for(let r=0,o=e.count;r<o;r++)Ot.fromBufferAttribute(e,r),a=Math.max(a,i.distanceToSquared(Ot));if(t)for(let r=0,o=t.length;r<o;r++){let s=t[r],c=this.morphTargetsRelative;for(let l=0,u=s.count;l<u;l++)Ot.fromBufferAttribute(s,l),c&&(fr.fromBufferAttribute(e,l),Ot.add(fr)),a=Math.max(a,i.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,a=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),s=[],c=[];for(let A=0;A<i.count;A++)s[A]=new q,c[A]=new q;let l=new q,u=new q,h=new q,p=new ve,d=new ve,f=new ve,x=new q,g=new q;function m(A,T,y){l.fromBufferAttribute(i,A),u.fromBufferAttribute(i,T),h.fromBufferAttribute(i,y),p.fromBufferAttribute(r,A),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,y),u.sub(l),h.sub(l),d.sub(p),f.sub(p);let M=1/(d.x*f.y-f.x*d.y);isFinite(M)&&(x.copy(u).multiplyScalar(f.y).addScaledVector(h,-d.y).multiplyScalar(M),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-f.x).multiplyScalar(M),s[A].add(x),s[T].add(x),s[y].add(x),c[A].add(g),c[T].add(g),c[y].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,T=_.length;A<T;++A){let y=_[A],M=y.start,N=y.count;for(let F=M,k=M+N;F<k;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new q,b=new q,R=new q,S=new q;function w(A){R.fromBufferAttribute(a,A),S.copy(R);let T=s[A];v.copy(T),v.sub(R.multiplyScalar(R.dot(T))).normalize(),b.crossVectors(S,T);let M=b.dot(c[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,M)}for(let A=0,T=_.length;A<T;++A){let y=_[A],M=y.start,N=y.count;for(let F=M,k=M+N;F<k;F+=3)w(e.getX(F+0)),w(e.getX(F+1)),w(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);let a=new q,r=new q,o=new q,s=new q,c=new q,l=new q,u=new q,h=new q;if(e)for(let p=0,d=e.count;p<d;p+=3){let f=e.getX(p+0),x=e.getX(p+1),g=e.getX(p+2);a.fromBufferAttribute(t,f),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(a,r),u.cross(h),s.fromBufferAttribute(i,f),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),s.add(u),c.add(u),l.add(u),i.setXYZ(f,s.x,s.y,s.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let p=0,d=t.count;p<d;p+=3)a.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,r),h.subVectors(a,r),u.cross(h),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(s,c){let l=s.array,u=s.itemSize,h=s.normalized,p=new l.constructor(c.length*u),d=0,f=0;for(let x=0,g=c.length;x<g;x++){s.isInterleavedBufferAttribute?d=c[x]*s.data.stride+s.offset:d=c[x]*u;for(let m=0;m<u;m++)p[f++]=l[d++]}return new xn(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,a=this.attributes;for(let s in a){let c=a[s],l=e(c,i);t.setAttribute(s,l)}let r=this.morphAttributes;for(let s in r){let c=[],l=r[s];for(let u=0,h=l.length;u<h;u++){let p=l[u],d=e(p,i);c.push(d)}t.morphAttributes[s]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let s=0,c=o.length;s<c;s++){let l=o[s];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let a={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,p=l.length;h<p;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(a[c]=u,r=!0)}r&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere={center:s.center.toArray(),radius:s.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let a=e.attributes;for(let l in a){let u=a[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let p=0,d=h.length;p<d;p++)u.push(h[p].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hp=new Ne,va=new Xu,Lo=new Cs,Gp=new q,Do=new q,No=new q,Uo=new q,Gc=new q,zo=new q,Wp=new q,Fo=new q,Xe=class extends un{constructor(e=new wt,t=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=a.length;r<o;r++){let s=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,a=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(a,e);let s=this.morphTargetInfluences;if(r&&s){zo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=s[c],h=r[c];u!==0&&(Gc.fromBufferAttribute(h,e),o?zo.addScaledVector(Gc,u):zo.addScaledVector(Gc.sub(t),u))}t.add(zo)}return t}raycast(e,t){let i=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Lo.copy(i.boundingSphere),Lo.applyMatrix4(r),va.copy(e.ray).recast(e.near),!(Lo.containsPoint(va.origin)===!1&&(va.intersectSphere(Lo,Gp)===null||va.origin.distanceToSquared(Gp)>(e.far-e.near)**2))&&(Hp.copy(r).invert(),va.copy(e.ray).applyMatrix4(Hp),!(i.boundingBox!==null&&va.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,va)))}_computeIntersections(e,t,i){let a,r=this.geometry,o=this.material,s=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,p=r.groups,d=r.drawRange;if(s!==null)if(Array.isArray(o))for(let f=0,x=p.length;f<x;f++){let g=p[f],m=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(s.count,Math.min(g.start+g.count,d.start+d.count));for(let b=_,R=v;b<R;b+=3){let S=s.getX(b),w=s.getX(b+1),A=s.getX(b+2);a=Oo(this,m,e,i,l,u,h,S,w,A),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{let f=Math.max(0,d.start),x=Math.min(s.count,d.start+d.count);for(let g=f,m=x;g<m;g+=3){let _=s.getX(g),v=s.getX(g+1),b=s.getX(g+2);a=Oo(this,o,e,i,l,u,h,_,v,b),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}else if(c!==void 0)if(Array.isArray(o))for(let f=0,x=p.length;f<x;f++){let g=p[f],m=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let b=_,R=v;b<R;b+=3){let S=b,w=b+1,A=b+2;a=Oo(this,m,e,i,l,u,h,S,w,A),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{let f=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=f,m=x;g<m;g+=3){let _=g,v=g+1,b=g+2;a=Oo(this,o,e,i,l,u,h,_,v,b),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}}};function Wg(n,e,t,i,a,r,o,s){let c;if(e.side===Kt?c=i.intersectTriangle(o,r,a,!0,s):c=i.intersectTriangle(a,r,o,e.side===Ki,s),c===null)return null;Fo.copy(s),Fo.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Fo);return l<t.near||l>t.far?null:{distance:l,point:Fo.clone(),object:n}}function Oo(n,e,t,i,a,r,o,s,c,l){n.getVertexPosition(s,Do),n.getVertexPosition(c,No),n.getVertexPosition(l,Uo);let u=Wg(n,e,t,i,Do,No,Uo,Wp);if(u){let h=new q;Ea.getBarycoord(Wp,Do,No,Uo,h),a&&(u.uv=Ea.getInterpolatedAttribute(a,s,c,l,h,new ve)),r&&(u.uv1=Ea.getInterpolatedAttribute(r,s,c,l,h,new ve)),o&&(u.normal=Ea.getInterpolatedAttribute(o,s,c,l,h,new q),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a:s,b:c,c:l,normal:new q,materialIndex:0};Ea.getNormal(Do,No,Uo,p.normal),u.face=p,u.barycoord=h}return u}var yn=class n extends wt{constructor(e=1,t=1,i=1,a=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:r,depthSegments:o};let s=this;a=Math.floor(a),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],p=0,d=0;f("z","y","x",-1,-1,i,t,e,o,r,0),f("z","y","x",1,-1,i,t,-e,o,r,1),f("x","z","y",1,1,e,i,t,a,o,2),f("x","z","y",1,-1,e,i,-t,a,o,3),f("x","y","z",1,-1,e,t,i,a,r,4),f("x","y","z",-1,-1,e,t,-i,a,r,5),this.setIndex(c),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(h,2));function f(x,g,m,_,v,b,R,S,w,A,T){let y=b/w,M=R/A,N=b/2,F=R/2,k=S/2,P=w+1,C=A+1,U=0,G=0,D=new q;for(let H=0;H<C;H++){let O=H*M-F;for(let V=0;V<P;V++){let W=V*y-N;D[x]=W*_,D[g]=O*v,D[m]=k,l.push(D.x,D.y,D.z),D[x]=0,D[g]=0,D[m]=S>0?1:-1,u.push(D.x,D.y,D.z),h.push(V/w),h.push(1-H/A),U+=1}}for(let H=0;H<A;H++)for(let O=0;O<w;O++){let V=p+O+P*H,W=p+O+P*(H+1),I=p+(O+1)+P*(H+1),X=p+(O+1)+P*H;c.push(V,W,X),c.push(W,I,X),G+=6}s.addGroup(d,G,T),d+=G,p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Rr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let a=n[t][i];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone():Array.isArray(a)?e[t][i]=a.slice():e[t][i]=a}}return e}function on(n){let e={};for(let t=0;t<n.length;t++){let i=Rr(n[t]);for(let a in i)e[a]=i[a]}return e}function qg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Vf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var Xg={clone:Rr,merge:on},jg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ci=class extends Ia{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jg,this.fragmentShader=Yg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rr(e.uniforms),this.uniformsGroups=qg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let o=this.uniforms[a].value;o&&o.isTexture?t.uniforms[a]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[a]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[a]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[a]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[a]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[a]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[a]={type:"m4",value:o.toArray()}:t.uniforms[a]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ul=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Ai}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yi=new q,qp=new ve,Xp=new ve,mn=class extends ul{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hu*2*Math.atan(Math.tan(Mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,qp,Xp),t.subVectors(Xp,qp)}setViewOffset(e,t,i,a,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mc*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,r=-.5*a,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*a/c,t-=o.offsetY*i/l,a*=o.width/c,i*=o.height/l}let s=this.filmOffset;s!==0&&(r+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mr=-90,gr=1,ju=class extends un{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new mn(mr,gr,e,t);a.layers=this.layers,this.add(a);let r=new mn(mr,gr,e,t);r.layers=this.layers,this.add(r);let o=new mn(mr,gr,e,t);o.layers=this.layers,this.add(o);let s=new mn(mr,gr,e,t);s.layers=this.layers,this.add(s);let c=new mn(mr,gr,e,t);c.layers=this.layers,this.add(c);let l=new mn(mr,gr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,a,r,o,s,c]=t;for(let l of t)this.remove(l);if(e===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===il)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,s,c,l,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,a),e.render(t,r),e.setRenderTarget(i,1,a),e.render(t,o),e.setRenderTarget(i,2,a),e.render(t,s),e.setRenderTarget(i,3,a),e.render(t,c),e.setRenderTarget(i,4,a),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,a),e.render(t,u),e.setRenderTarget(h,p,d),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},dl=class extends An{constructor(e,t,i,a,r,o,s,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Er,super(e,t,i,a,r,o,s,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yu=class extends Ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new dl(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new yn(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:Rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Kt,blending:Ji});r.uniforms.tEquirect.value=t;let o=new Xe(a,r),s=t.minFilter;return t.minFilter===Ca&&(t.minFilter=Kn),new ju(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,a){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,a);e.setRenderTarget(r)}},Wc=new q,Zg=new q,Jg=new Ye,wi=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let a=Wc.subVectors(i,t).cross(Zg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Wc),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Jg.getNormalMatrix(e),a=this.coplanarPoint(Wc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ba=new Cs,Bo=new q,Rs=class{constructor(e=new wi,t=new wi,i=new wi,a=new wi,r=new wi,o=new wi){this.planes=[e,t,i,a,r,o]}set(e,t,i,a,r,o){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(a),s[4].copy(r),s[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ai){let i=this.planes,a=e.elements,r=a[0],o=a[1],s=a[2],c=a[3],l=a[4],u=a[5],h=a[6],p=a[7],d=a[8],f=a[9],x=a[10],g=a[11],m=a[12],_=a[13],v=a[14],b=a[15];if(i[0].setComponents(c-r,p-l,g-d,b-m).normalize(),i[1].setComponents(c+r,p+l,g+d,b+m).normalize(),i[2].setComponents(c+o,p+u,g+f,b+_).normalize(),i[3].setComponents(c-o,p-u,g-f,b-_).normalize(),i[4].setComponents(c-s,p-h,g-x,b-v).normalize(),t===Ai)i[5].setComponents(c+s,p+h,g+x,b+v).normalize();else if(t===il)i[5].setComponents(s,h,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ba.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ba.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ba)}intersectsSprite(e){return ba.center.set(0,0,0),ba.radius=.7071067811865476,ba.applyMatrix4(e.matrixWorld),this.intersectsSphere(ba)}intersectsSphere(e){let t=this.planes,i=e.center,a=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let a=t[i];if(Bo.x=a.normal.x>0?e.max.x:e.min.x,Bo.y=a.normal.y>0?e.max.y:e.min.y,Bo.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Hf(){let n=null,e=!1,t=null,i=null;function a(r,o){t(r,o),i=n.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function $g(n){let e=new WeakMap;function t(s,c){let l=s.array,u=s.usage,h=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,u),s.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)s.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:s.version,size:h}}function i(s,c,l){let u=c.array,h=c.updateRanges;if(n.bindBuffer(l,s),h.length===0)n.bufferSubData(l,0,u);else{h.sort((d,f)=>d.start-f.start);let p=0;for(let d=1;d<h.length;d++){let f=h[p],x=h[d];x.start<=f.start+f.count+1?f.count=Math.max(f.count,x.start+x.count-f.start):(++p,h[p]=x)}h.length=p+1;for(let d=0,f=h.length;d<f;d++){let x=h[d];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function a(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function r(s){s.isInterleavedBufferAttribute&&(s=s.data);let c=e.get(s);c&&(n.deleteBuffer(c.buffer),e.delete(s))}function o(s,c){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let u=e.get(s);(!u||u.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let l=e.get(s);if(l===void 0)e.set(s,t(s,c));else if(l.version<s.version){if(l.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,s,c),l.version=s.version}}return{get:a,remove:r,update:o}}var Tn=class n extends wt{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};let r=e/2,o=t/2,s=Math.floor(i),c=Math.floor(a),l=s+1,u=c+1,h=e/s,p=t/c,d=[],f=[],x=[],g=[];for(let m=0;m<u;m++){let _=m*p-o;for(let v=0;v<l;v++){let b=v*h-r;f.push(b,-_,0),x.push(0,0,1),g.push(v/s),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<s;_++){let v=_+l*m,b=_+l*(m+1),R=_+1+l*(m+1),S=_+1+l*m;d.push(v,b,S),d.push(b,R,S)}this.setIndex(d),this.setAttribute("position",new it(f,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Kg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qg=`#ifdef USE_ALPHAHASH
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
#endif`,ex=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ix=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ax=`#ifdef USE_AOMAP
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
#endif`,rx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sx=`#ifdef USE_BATCHING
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
#endif`,ox=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ux=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dx=`#ifdef USE_IRIDESCENCE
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
#endif`,hx=`#ifdef USE_BUMPMAP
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
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_x=`#define PI 3.141592653589793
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
} // validated`,Mx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sx=`vec3 transformedNormal = objectNormal;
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
#endif`,wx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ex=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ax=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rx=`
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
}`,Px=`#ifdef USE_ENVMAP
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
#endif`,Ix=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Dx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bx=`#ifdef USE_GRADIENTMAP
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
}`,kx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gx=`uniform bool receiveShadow;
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
#endif`,Wx=`#ifdef USE_ENVMAP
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
#endif`,qx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zx=`PhysicalMaterial material;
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
#endif`,Jx=`struct PhysicalMaterial {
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
}`,$x=`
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
#endif`,Kx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ey=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ty=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ny=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ay=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ry=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,oy=`#if defined( USE_POINTS_UV )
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
#endif`,ly=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,py=`#ifdef USE_MORPHTARGETS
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
#endif`,fy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,my=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,by=`#ifdef USE_NORMALMAP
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
#endif`,_y=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,My=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ey=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ay=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ty=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ry=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Py=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Iy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ly=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zy=`float getShadowMask() {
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
}`,Fy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Oy=`#ifdef USE_SKINNING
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
#endif`,By=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ky=`#ifdef USE_SKINNING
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
#endif`,Vy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qy=`#ifdef USE_TRANSMISSION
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
#endif`,Xy=`#ifdef USE_TRANSMISSION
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
#endif`,jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$y=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ky=`uniform sampler2D t2D;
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
}`,Qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ev=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`#include <common>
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
}`,av=`#if DEPTH_PACKING == 3200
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
}`,rv=`#define DISTANCE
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
}`,sv=`#define DISTANCE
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`uniform float scale;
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
}`,uv=`uniform vec3 diffuse;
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
}`,dv=`#include <common>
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
}`,hv=`uniform vec3 diffuse;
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
}`,pv=`#define LAMBERT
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
}`,fv=`#define LAMBERT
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
}`,mv=`#define MATCAP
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
}`,gv=`#define MATCAP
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
}`,xv=`#define NORMAL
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
}`,yv=`#define NORMAL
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
}`,vv=`#define PHONG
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
}`,bv=`#define PHONG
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
}`,_v=`#define STANDARD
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
}`,Mv=`#define STANDARD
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
}`,Sv=`#define TOON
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
}`,wv=`#define TOON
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
}`,Ev=`uniform float size;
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
}`,Av=`uniform vec3 diffuse;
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
}`,Tv=`#include <common>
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
}`,Cv=`uniform vec3 color;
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
}`,Rv=`uniform float rotation;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Kg,alphahash_pars_fragment:Qg,alphamap_fragment:ex,alphamap_pars_fragment:tx,alphatest_fragment:nx,alphatest_pars_fragment:ix,aomap_fragment:ax,aomap_pars_fragment:rx,batching_pars_vertex:sx,batching_vertex:ox,begin_vertex:lx,beginnormal_vertex:cx,bsdfs:ux,iridescence_fragment:dx,bumpmap_pars_fragment:hx,clipping_planes_fragment:px,clipping_planes_pars_fragment:fx,clipping_planes_pars_vertex:mx,clipping_planes_vertex:gx,color_fragment:xx,color_pars_fragment:yx,color_pars_vertex:vx,color_vertex:bx,common:_x,cube_uv_reflection_fragment:Mx,defaultnormal_vertex:Sx,displacementmap_pars_vertex:wx,displacementmap_vertex:Ex,emissivemap_fragment:Ax,emissivemap_pars_fragment:Tx,colorspace_fragment:Cx,colorspace_pars_fragment:Rx,envmap_fragment:Px,envmap_common_pars_fragment:Ix,envmap_pars_fragment:Lx,envmap_pars_vertex:Dx,envmap_physical_pars_fragment:Wx,envmap_vertex:Nx,fog_vertex:Ux,fog_pars_vertex:zx,fog_fragment:Fx,fog_pars_fragment:Ox,gradientmap_pars_fragment:Bx,lightmap_pars_fragment:kx,lights_lambert_fragment:Vx,lights_lambert_pars_fragment:Hx,lights_pars_begin:Gx,lights_toon_fragment:qx,lights_toon_pars_fragment:Xx,lights_phong_fragment:jx,lights_phong_pars_fragment:Yx,lights_physical_fragment:Zx,lights_physical_pars_fragment:Jx,lights_fragment_begin:$x,lights_fragment_maps:Kx,lights_fragment_end:Qx,logdepthbuf_fragment:ey,logdepthbuf_pars_fragment:ty,logdepthbuf_pars_vertex:ny,logdepthbuf_vertex:iy,map_fragment:ay,map_pars_fragment:ry,map_particle_fragment:sy,map_particle_pars_fragment:oy,metalnessmap_fragment:ly,metalnessmap_pars_fragment:cy,morphinstance_vertex:uy,morphcolor_vertex:dy,morphnormal_vertex:hy,morphtarget_pars_vertex:py,morphtarget_vertex:fy,normal_fragment_begin:my,normal_fragment_maps:gy,normal_pars_fragment:xy,normal_pars_vertex:yy,normal_vertex:vy,normalmap_pars_fragment:by,clearcoat_normal_fragment_begin:_y,clearcoat_normal_fragment_maps:My,clearcoat_pars_fragment:Sy,iridescence_pars_fragment:wy,opaque_fragment:Ey,packing:Ay,premultiplied_alpha_fragment:Ty,project_vertex:Cy,dithering_fragment:Ry,dithering_pars_fragment:Py,roughnessmap_fragment:Iy,roughnessmap_pars_fragment:Ly,shadowmap_pars_fragment:Dy,shadowmap_pars_vertex:Ny,shadowmap_vertex:Uy,shadowmask_pars_fragment:zy,skinbase_vertex:Fy,skinning_pars_vertex:Oy,skinning_vertex:By,skinnormal_vertex:ky,specularmap_fragment:Vy,specularmap_pars_fragment:Hy,tonemapping_fragment:Gy,tonemapping_pars_fragment:Wy,transmission_fragment:qy,transmission_pars_fragment:Xy,uv_pars_fragment:jy,uv_pars_vertex:Yy,uv_vertex:Zy,worldpos_vertex:Jy,background_vert:$y,background_frag:Ky,backgroundCube_vert:Qy,backgroundCube_frag:ev,cube_vert:tv,cube_frag:nv,depth_vert:iv,depth_frag:av,distanceRGBA_vert:rv,distanceRGBA_frag:sv,equirect_vert:ov,equirect_frag:lv,linedashed_vert:cv,linedashed_frag:uv,meshbasic_vert:dv,meshbasic_frag:hv,meshlambert_vert:pv,meshlambert_frag:fv,meshmatcap_vert:mv,meshmatcap_frag:gv,meshnormal_vert:xv,meshnormal_frag:yv,meshphong_vert:vv,meshphong_frag:bv,meshphysical_vert:_v,meshphysical_frag:Mv,meshtoon_vert:Sv,meshtoon_frag:wv,points_vert:Ev,points_frag:Av,shadow_vert:Tv,shadow_frag:Cv,sprite_vert:Rv,sprite_frag:Pv},Se={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},oi={basic:{uniforms:on([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:on([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Qe(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:on([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:on([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:on([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Qe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:on([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:on([Se.points,Se.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:on([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:on([Se.common,Se.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:on([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:on([Se.sprite,Se.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:on([Se.common,Se.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:on([Se.lights,Se.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};oi.physical={uniforms:on([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var ko={r:0,b:0,g:0},_a=new li,Iv=new Ne;function Lv(n,e,t,i,a,r,o){let s=new Qe(0),c=r===!0?0:1,l,u,h=null,p=0,d=null;function f(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1,b=f(_);b===null?m(s,c):b&&b.isColor&&(m(b,1),v=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,v){let b=f(v);b&&(b.isCubeTexture||b.mapping===Sl)?(u===void 0&&(u=new Xe(new yn(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Rr(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(u)),_a.copy(v.backgroundRotation),_a.x*=-1,_a.y*=-1,_a.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(_a.y*=-1,_a.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(_a)),u.material.toneMapped=ct.getTransfer(b.colorSpace)!==mt,(h!==b||p!==b.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=b,p=b.version,d=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Xe(new Tn(2,2),new ci({name:"BackgroundMaterial",uniforms:Rr(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ct.getTransfer(b.colorSpace)!==mt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||p!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,p=b.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,v){_.getRGB(ko,Vf(n)),i.buffers.color.setClear(ko.r,ko.g,ko.b,v,o)}return{getClearColor:function(){return s},setClearColor:function(_,v=1){s.set(_),c=v,m(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(s,c)},render:x,addToRenderList:g}}function Dv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=p(null),r=a,o=!1;function s(y,M,N,F,k){let P=!1,C=h(F,N,M);r!==C&&(r=C,l(r.object)),P=d(y,F,N,k),P&&f(y,F,N,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,b(y,M,N,F),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function h(y,M,N){let F=N.wireframe===!0,k=i[y.id];k===void 0&&(k={},i[y.id]=k);let P=k[M.id];P===void 0&&(P={},k[M.id]=P);let C=P[F];return C===void 0&&(C=p(c()),P[F]=C),C}function p(y){let M=[],N=[],F=[];for(let k=0;k<t;k++)M[k]=0,N[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:N,attributeDivisors:F,object:y,attributes:{},index:null}}function d(y,M,N,F){let k=r.attributes,P=M.attributes,C=0,U=N.getAttributes();for(let G in U)if(U[G].location>=0){let H=k[G],O=P[G];if(O===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(O=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(O=y.instanceColor)),H===void 0||H.attribute!==O||O&&H.data!==O.data)return!0;C++}return r.attributesNum!==C||r.index!==F}function f(y,M,N,F){let k={},P=M.attributes,C=0,U=N.getAttributes();for(let G in U)if(U[G].location>=0){let H=P[G];H===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(H=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(H=y.instanceColor));let O={};O.attribute=H,H&&H.data&&(O.data=H.data),k[G]=O,C++}r.attributes=k,r.attributesNum=C,r.index=F}function x(){let y=r.newAttributes;for(let M=0,N=y.length;M<N;M++)y[M]=0}function g(y){m(y,0)}function m(y,M){let N=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;N[y]=1,F[y]===0&&(n.enableVertexAttribArray(y),F[y]=1),k[y]!==M&&(n.vertexAttribDivisor(y,M),k[y]=M)}function _(){let y=r.newAttributes,M=r.enabledAttributes;for(let N=0,F=M.length;N<F;N++)M[N]!==y[N]&&(n.disableVertexAttribArray(N),M[N]=0)}function v(y,M,N,F,k,P,C){C===!0?n.vertexAttribIPointer(y,M,N,k,P):n.vertexAttribPointer(y,M,N,F,k,P)}function b(y,M,N,F){x();let k=F.attributes,P=N.getAttributes(),C=M.defaultAttributeValues;for(let U in P){let G=P[U];if(G.location>=0){let D=k[U];if(D===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(D=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(D=y.instanceColor)),D!==void 0){let H=D.normalized,O=D.itemSize,V=e.get(D);if(V===void 0)continue;let W=V.buffer,I=V.type,X=V.bytesPerElement,ae=I===n.INT||I===n.UNSIGNED_INT||D.gpuType===Cd;if(D.isInterleavedBufferAttribute){let ne=D.data,pe=ne.stride,fe=D.offset;if(ne.isInstancedInterleavedBuffer){for(let le=0;le<G.locationSize;le++)m(G.location+le,ne.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let le=0;le<G.locationSize;le++)g(G.location+le);n.bindBuffer(n.ARRAY_BUFFER,W);for(let le=0;le<G.locationSize;le++)v(G.location+le,O/G.locationSize,I,H,pe*X,(fe+O/G.locationSize*le)*X,ae)}else{if(D.isInstancedBufferAttribute){for(let ne=0;ne<G.locationSize;ne++)m(G.location+ne,D.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let ne=0;ne<G.locationSize;ne++)g(G.location+ne);n.bindBuffer(n.ARRAY_BUFFER,W);for(let ne=0;ne<G.locationSize;ne++)v(G.location+ne,O/G.locationSize,I,H,O*X,O/G.locationSize*ne*X,ae)}}else if(C!==void 0){let H=C[U];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(G.location,H);break;case 3:n.vertexAttrib3fv(G.location,H);break;case 4:n.vertexAttrib4fv(G.location,H);break;default:n.vertexAttrib1fv(G.location,H)}}}}_()}function R(){A();for(let y in i){let M=i[y];for(let N in M){let F=M[N];for(let k in F)u(F[k].object),delete F[k];delete M[N]}delete i[y]}}function S(y){if(i[y.id]===void 0)return;let M=i[y.id];for(let N in M){let F=M[N];for(let k in F)u(F[k].object),delete F[k];delete M[N]}delete i[y.id]}function w(y){for(let M in i){let N=i[M];if(N[y.id]===void 0)continue;let F=N[y.id];for(let k in F)u(F[k].object),delete F[k];delete N[y.id]}}function A(){T(),o=!0,r!==a&&(r=a,l(r.object))}function T(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:s,reset:A,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function Nv(n,e,t){let i;function a(l){i=l}function r(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),t.update(u,i,h))}function s(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let d=0;for(let f=0;f<h;f++)d+=u[f];t.update(d,i,1)}function c(l,u,h,p){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<l.length;f++)o(l[f],u[f],p[f]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,u,0,p,0,h);let f=0;for(let x=0;x<h;x++)f+=u[x];for(let x=0;x<p.length;x++)t.update(f,i,p[x])}}this.setMode=a,this.render=r,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function Uv(n,e,t,i){let a;function r(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(w){return!(w!==Qn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(w){let A=w===zs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Ti&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Ei&&!A)}function c(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(p===!0){let w=e.get("EXT_clip_control");w.clipControlEXT(w.LOWER_LEFT_EXT,w.ZERO_TO_ONE_EXT)}let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=f>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:d,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:R,maxSamples:S}}function zv(n){let e=this,t=null,i=0,a=!1,r=!1,o=new wi,s=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let d=h.length!==0||p||i!==0||a;return a=p,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=u(h,p,0)},this.setState=function(h,p,d){let f=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!a||f===null||f.length===0||r&&!g)r?u(null):l();else{let _=r?0:i,v=_*4,b=m.clippingState||null;c.value=b,b=u(f,p,v,d);for(let R=0;R!==v;++R)b[R]=t[R];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,p,d,f){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=c.value,f!==!0||g===null){let m=d+x*4,_=p.matrixWorldInverse;s.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,b=d;v!==x;++v,b+=4)o.copy(h[v]).applyMatrix4(_,s),o.normal.toArray(g,b),g[b+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Fv(n){let e=new WeakMap;function t(o,s){return s===du?o.mapping=Er:s===hu&&(o.mapping=Ar),o}function i(o){if(o&&o.isTexture){let s=o.mapping;if(s===du||s===hu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Yu(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",a),t(l.texture,o.mapping)}else return null}}return o}function a(o){let s=o.target;s.removeEventListener("dispose",a);let c=e.get(s);c!==void 0&&(e.delete(s),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Pr=class extends ul{constructor(e=-1,t=1,i=1,a=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2,r=i-e,o=i+e,s=a+t,c=a-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,s-=u*this.view.offsetY,c=s-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,s,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yr=4,jp=[.125,.215,.35,.446,.526,.582],Aa=20,qc=new Pr,Yp=new Qe,Xc=null,jc=0,Yc=0,Zc=!1,Sa=(1+Math.sqrt(5))/2,xr=1/Sa,Zp=[new q(-Sa,xr,0),new q(Sa,xr,0),new q(-xr,0,Sa),new q(xr,0,Sa),new q(0,Sa,-xr),new q(0,Sa,xr),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],Ir=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,a=100){Xc=this._renderer.getRenderTarget(),jc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),Zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,a,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$p(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xc,jc,Yc),this._renderer.xr.enabled=Zc,e.scissorTest=!1,Vo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Er||e.mapping===Ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xc=this._renderer.getRenderTarget(),jc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),Zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:zs,format:Qn,colorSpace:ea,depthBuffer:!1},a=Jp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ov(r)),this._blurMaterial=Bv(r,e,t)}return a}_compileMaterial(e){let t=new Xe(this._lodPlanes[0],e);this._renderer.compile(t,qc)}_sceneToCubeUV(e,t,i,a){let s=new mn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,p=u.toneMapping;u.getClearColor(Yp),u.toneMapping=$i,u.autoClear=!1;let d=new Bn({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),f=new Xe(new yn,d),x=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,x=!0):(d.color.copy(Yp),x=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(s.up.set(0,c[m],0),s.lookAt(l[m],0,0)):_===1?(s.up.set(0,0,c[m]),s.lookAt(0,l[m],0)):(s.up.set(0,c[m],0),s.lookAt(0,0,l[m]));let v=this._cubeSize;Vo(a,_*v,m>2?v:0,v,v),u.setRenderTarget(a),x&&u.render(f,s),u.render(e,s)}f.geometry.dispose(),f.material.dispose(),u.toneMapping=p,u.autoClear=h,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,a=e.mapping===Er||e.mapping===Ar;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$p());let r=a?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],r),s=r.uniforms;s.envMap.value=e;let c=this._cubeSize;Vo(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,qc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let a=this._lodPlanes.length;for(let r=1;r<a;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=Zp[(a-r-1)%Zp.length];this._blur(e,r-1,r,o,s)}t.autoClear=i}_blur(e,t,i,a,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,a,"latitudinal",r),this._halfBlur(o,e,i,i,a,"longitudinal",r)}_halfBlur(e,t,i,a,r,o,s){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Xe(this._lodPlanes[a],l),p=l.uniforms,d=this._sizeLods[i]-1,f=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Aa-1),x=r/f,g=isFinite(r)?1+Math.floor(u*x):Aa;g>Aa&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Aa}`);let m=[],_=0;for(let w=0;w<Aa;++w){let A=w/x,T=Math.exp(-A*A/2);m.push(T),w===0?_+=T:w<g&&(_+=2*T)}for(let w=0;w<m.length;w++)m[w]=m[w]/_;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=m,p.latitudinal.value=o==="latitudinal",s&&(p.poleAxis.value=s);let{_lodMax:v}=this;p.dTheta.value=f,p.mipInt.value=v-i;let b=this._sizeLods[a],R=3*b*(a>v-yr?a-v+yr:0),S=4*(this._cubeSize-b);Vo(t,R,S,3*b,2*b),c.setRenderTarget(t),c.render(h,qc)}};function Ov(n){let e=[],t=[],i=[],a=n,r=n-yr+1+jp.length;for(let o=0;o<r;o++){let s=Math.pow(2,a);t.push(s);let c=1/s;o>n-yr?c=jp[o-n+yr-1]:o===0&&(c=0),i.push(c);let l=1/(s-2),u=-l,h=1+l,p=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,f=6,x=3,g=2,m=1,_=new Float32Array(x*f*d),v=new Float32Array(g*f*d),b=new Float32Array(m*f*d);for(let S=0;S<d;S++){let w=S%3*2/3-1,A=S>2?0:-1,T=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];_.set(T,x*f*S),v.set(p,g*f*S);let y=[S,S,S,S,S,S];b.set(y,m*f*S)}let R=new wt;R.setAttribute("position",new xn(_,x)),R.setAttribute("uv",new xn(v,g)),R.setAttribute("faceIndex",new xn(b,m)),e.push(R),a>yr&&a--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Jp(n,e,t){let i=new Ci(n,e,t);return i.texture.mapping=Sl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Vo(n,e,t,i,a){n.viewport.set(e,t,i,a),n.scissor.set(e,t,i,a)}function Bv(n,e,t){let i=new Float32Array(Aa),a=new q(0,1,0);return new ci({name:"SphericalGaussianBlur",defines:{n:Aa,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Ud(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function $p(){return new ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ud(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Kp(){return new ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ud(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function Ud(){return`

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
	`}function kv(n){let e=new WeakMap,t=null;function i(s){if(s&&s.isTexture){let c=s.mapping,l=c===du||c===hu,u=c===Er||c===Ar;if(l||u){let h=e.get(s),p=h!==void 0?h.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==p)return t===null&&(t=new Ir(n)),h=l?t.fromEquirectangular(s,h):t.fromCubemap(s,h),h.texture.pmremVersion=s.pmremVersion,e.set(s,h),h.texture;if(h!==void 0)return h.texture;{let d=s.image;return l&&d&&d.height>0||u&&d&&a(d)?(t===null&&(t=new Ir(n)),h=l?t.fromEquirectangular(s):t.fromCubemap(s),h.texture.pmremVersion=s.pmremVersion,e.set(s,h),s.addEventListener("dispose",r),h.texture):null}}}return s}function a(s){let c=0,l=6;for(let u=0;u<l;u++)s[u]!==void 0&&c++;return c===l}function r(s){let c=s.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Vv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let a;switch(i){case"WEBGL_depth_texture":a=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=n.getExtension(i)}return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let a=t(i);return a===null&&Ko("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function Hv(n,e,t,i){let a={},r=new WeakMap;function o(h){let p=h.target;p.index!==null&&e.remove(p.index);for(let f in p.attributes)e.remove(p.attributes[f]);for(let f in p.morphAttributes){let x=p.morphAttributes[f];for(let g=0,m=x.length;g<m;g++)e.remove(x[g])}p.removeEventListener("dispose",o),delete a[p.id];let d=r.get(p);d&&(e.remove(d),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function s(h,p){return a[p.id]===!0||(p.addEventListener("dispose",o),a[p.id]=!0,t.memory.geometries++),p}function c(h){let p=h.attributes;for(let f in p)e.update(p[f],n.ARRAY_BUFFER);let d=h.morphAttributes;for(let f in d){let x=d[f];for(let g=0,m=x.length;g<m;g++)e.update(x[g],n.ARRAY_BUFFER)}}function l(h){let p=[],d=h.index,f=h.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let v=0,b=_.length;v<b;v+=3){let R=_[v+0],S=_[v+1],w=_[v+2];p.push(R,S,S,w,w,R)}}else if(f!==void 0){let _=f.array;x=f.version;for(let v=0,b=_.length/3-1;v<b;v+=3){let R=v+0,S=v+1,w=v+2;p.push(R,S,S,w,w,R)}}else return;let g=new(Bf(p)?cl:ll)(p,1);g.version=x;let m=r.get(h);m&&e.remove(m),r.set(h,g)}function u(h){let p=r.get(h);if(p){let d=h.index;d!==null&&p.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:s,update:c,getWireframeAttribute:u}}function Gv(n,e,t){let i;function a(p){i=p}let r,o;function s(p){r=p.type,o=p.bytesPerElement}function c(p,d){n.drawElements(i,d,r,p*o),t.update(d,i,1)}function l(p,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,p*o,f),t.update(d,i,f))}function u(p,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,f);let g=0;for(let m=0;m<f;m++)g+=d[m];t.update(g,i,1)}function h(p,d,f,x){if(f===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<p.length;m++)l(p[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,p,0,x,0,f);let m=0;for(let _=0;_<f;_++)m+=d[_];for(let _=0;_<x.length;_++)t.update(m,i,x[_])}}this.setMode=a,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Wv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,s){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=s*(r/3);break;case n.LINES:t.lines+=s*(r/2);break;case n.LINE_STRIP:t.lines+=s*(r-1);break;case n.LINE_LOOP:t.lines+=s*r;break;case n.POINTS:t.points+=s*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function qv(n,e,t){let i=new WeakMap,a=new ht;function r(o,s,c){let l=o.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=u!==void 0?u.length:0,p=i.get(s);if(p===void 0||p.count!==h){let T=function(){w.dispose(),i.delete(s),s.removeEventListener("dispose",T)};p!==void 0&&p.texture.dispose();let d=s.morphAttributes.position!==void 0,f=s.morphAttributes.normal!==void 0,x=s.morphAttributes.color!==void 0,g=s.morphAttributes.position||[],m=s.morphAttributes.normal||[],_=s.morphAttributes.color||[],v=0;d===!0&&(v=1),f===!0&&(v=2),x===!0&&(v=3);let b=s.attributes.position.count*v,R=1;b>e.maxTextureSize&&(R=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*R*4*h),w=new sl(S,b,R,h);w.type=Ei,w.needsUpdate=!0;let A=v*4;for(let y=0;y<h;y++){let M=g[y],N=m[y],F=_[y],k=b*R*4*y;for(let P=0;P<M.count;P++){let C=P*A;d===!0&&(a.fromBufferAttribute(M,P),S[k+C+0]=a.x,S[k+C+1]=a.y,S[k+C+2]=a.z,S[k+C+3]=0),f===!0&&(a.fromBufferAttribute(N,P),S[k+C+4]=a.x,S[k+C+5]=a.y,S[k+C+6]=a.z,S[k+C+7]=0),x===!0&&(a.fromBufferAttribute(F,P),S[k+C+8]=a.x,S[k+C+9]=a.y,S[k+C+10]=a.z,S[k+C+11]=F.itemSize===4?a.w:1)}}p={count:h,texture:w,size:new ve(b,R)},i.set(s,p),s.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let f=s.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",f),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function Xv(n,e,t,i){let a=new WeakMap;function r(c){let l=i.render.frame,u=c.geometry,h=e.get(c,u);if(a.get(h)!==l&&(e.update(h),a.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",s)===!1&&c.addEventListener("dispose",s),a.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;a.get(p)!==l&&(p.update(),a.set(p,l))}return h}function o(){a=new WeakMap}function s(c){let l=c.target;l.removeEventListener("dispose",s),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var hl=class extends An{constructor(e,t,i,a,r,o,s,c,l,u=_r){if(u!==_r&&u!==Cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===_r&&(i=Pa),i===void 0&&u===Cr&&(i=Tr),super(null,a,r,o,s,c,u,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s!==void 0?s:On,this.minFilter=c!==void 0?c:On,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Gf=new An,Qp=new hl(1,1),Wf=new sl,qf=new qu,Xf=new dl,ef=[],tf=[],nf=new Float32Array(16),af=new Float32Array(9),rf=new Float32Array(4);function kr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let a=e*t,r=ef[a];if(r===void 0&&(r=new Float32Array(a),ef[a]=r),e!==0){i.toArray(r,0);for(let o=1,s=0;o!==e;++o)s+=t,n[o].toArray(r,s)}return r}function Lt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function El(n,e){let t=tf[e];t===void 0&&(t=new Int32Array(e),tf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function jv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2fv(this.addr,e),Dt(t,e)}}function Zv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;n.uniform3fv(this.addr,e),Dt(t,e)}}function Jv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4fv(this.addr,e),Dt(t,e)}}function $v(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;rf.set(i),n.uniformMatrix2fv(this.addr,!1,rf),Dt(t,i)}}function Kv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;af.set(i),n.uniformMatrix3fv(this.addr,!1,af),Dt(t,i)}}function Qv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,i))return;nf.set(i),n.uniformMatrix4fv(this.addr,!1,nf),Dt(t,i)}}function e1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function t1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2iv(this.addr,e),Dt(t,e)}}function n1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3iv(this.addr,e),Dt(t,e)}}function i1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4iv(this.addr,e),Dt(t,e)}}function a1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function r1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2uiv(this.addr,e),Dt(t,e)}}function s1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3uiv(this.addr,e),Dt(t,e)}}function o1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4uiv(this.addr,e),Dt(t,e)}}function l1(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let r;this.type===n.SAMPLER_2D_SHADOW?(Qp.compareFunction=Of,r=Qp):r=Gf,t.setTexture2D(e||r,a)}function c1(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||qf,a)}function u1(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(e||Xf,a)}function d1(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||Wf,a)}function h1(n){switch(n){case 5126:return jv;case 35664:return Yv;case 35665:return Zv;case 35666:return Jv;case 35674:return $v;case 35675:return Kv;case 35676:return Qv;case 5124:case 35670:return e1;case 35667:case 35671:return t1;case 35668:case 35672:return n1;case 35669:case 35673:return i1;case 5125:return a1;case 36294:return r1;case 36295:return s1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return l1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return d1}}function p1(n,e){n.uniform1fv(this.addr,e)}function f1(n,e){let t=kr(e,this.size,2);n.uniform2fv(this.addr,t)}function m1(n,e){let t=kr(e,this.size,3);n.uniform3fv(this.addr,t)}function g1(n,e){let t=kr(e,this.size,4);n.uniform4fv(this.addr,t)}function x1(n,e){let t=kr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function y1(n,e){let t=kr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function v1(n,e){let t=kr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function b1(n,e){n.uniform1iv(this.addr,e)}function _1(n,e){n.uniform2iv(this.addr,e)}function M1(n,e){n.uniform3iv(this.addr,e)}function S1(n,e){n.uniform4iv(this.addr,e)}function w1(n,e){n.uniform1uiv(this.addr,e)}function E1(n,e){n.uniform2uiv(this.addr,e)}function A1(n,e){n.uniform3uiv(this.addr,e)}function T1(n,e){n.uniform4uiv(this.addr,e)}function C1(n,e,t){let i=this.cache,a=e.length,r=El(t,a);Lt(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));for(let o=0;o!==a;++o)t.setTexture2D(e[o]||Gf,r[o])}function R1(n,e,t){let i=this.cache,a=e.length,r=El(t,a);Lt(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));for(let o=0;o!==a;++o)t.setTexture3D(e[o]||qf,r[o])}function P1(n,e,t){let i=this.cache,a=e.length,r=El(t,a);Lt(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));for(let o=0;o!==a;++o)t.setTextureCube(e[o]||Xf,r[o])}function I1(n,e,t){let i=this.cache,a=e.length,r=El(t,a);Lt(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));for(let o=0;o!==a;++o)t.setTexture2DArray(e[o]||Wf,r[o])}function L1(n){switch(n){case 5126:return p1;case 35664:return f1;case 35665:return m1;case 35666:return g1;case 35674:return x1;case 35675:return y1;case 35676:return v1;case 5124:case 35670:return b1;case 35667:case 35671:return _1;case 35668:case 35672:return M1;case 35669:case 35673:return S1;case 5125:return w1;case 36294:return E1;case 36295:return A1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return C1;case 35679:case 36299:case 36307:return R1;case 35680:case 36300:case 36308:case 36293:return P1;case 36289:case 36303:case 36311:case 36292:return I1}}var Zu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=h1(t.type)}},Ju=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=L1(t.type)}},$u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let a=this.seq;for(let r=0,o=a.length;r!==o;++r){let s=a[r];s.setValue(e,t[s.id],i)}}},Jc=/(\w+)(\])?(\[|\.)?/g;function sf(n,e){n.seq.push(e),n.map[e.id]=e}function D1(n,e,t){let i=n.name,a=i.length;for(Jc.lastIndex=0;;){let r=Jc.exec(i),o=Jc.lastIndex,s=r[1],c=r[2]==="]",l=r[3];if(c&&(s=s|0),l===void 0||l==="["&&o+2===a){sf(t,l===void 0?new Zu(s,n,e):new Ju(s,n,e));break}else{let h=t.map[s];h===void 0&&(h=new $u(s),sf(t,h)),t=h}}}var Sr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let r=e.getActiveUniform(t,a),o=e.getUniformLocation(t,r.name);D1(r,o,this)}}setValue(e,t,i,a){let r=this.map[t];r!==void 0&&r.setValue(e,i,a)}setOptional(e,t,i){let a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let r=0,o=t.length;r!==o;++r){let s=t[r],c=i[s.id];c.needsUpdate!==!1&&s.setValue(e,c.value,a)}}static seqWithValue(e,t){let i=[];for(let a=0,r=e.length;a!==r;++a){let o=e[a];o.id in t&&i.push(o)}return i}};function of(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var N1=37297,U1=0;function z1(n,e){let t=n.split(`
`),i=[],a=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=a;o<r;o++){let s=o+1;i.push(`${s===e?">":" "} ${s}: ${t[o]}`)}return i.join(`
`)}function F1(n){let e=ct.getPrimaries(ct.workingColorSpace),t=ct.getPrimaries(n),i;switch(e===t?i="":e===nl&&t===tl?i="LinearDisplayP3ToLinearSRGB":e===tl&&t===nl&&(i="LinearSRGBToLinearDisplayP3"),n){case ea:case wl:return[i,"LinearTransferOETF"];case ln:case Nd:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function lf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=n.getShaderInfoLog(e).trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+z1(n.getShaderSource(e),o)}else return a}function O1(n,e){let t=F1(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function B1(n,e){let t;switch(e){case ug:t="Linear";break;case dg:t="Reinhard";break;case hg:t="Cineon";break;case Td:t="ACESFilmic";break;case fg:t="AgX";break;case mg:t="Neutral";break;case pg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ho=new q;function k1(){ct.getLuminanceCoefficients(Ho);let n=Ho.x.toFixed(4),e=Ho.y.toFixed(4),t=Ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ss).join(`
`)}function H1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function G1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let r=n.getActiveAttrib(e,a),o=r.name,s=1;r.type===n.FLOAT_MAT2&&(s=2),r.type===n.FLOAT_MAT3&&(s=3),r.type===n.FLOAT_MAT4&&(s=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:s}}return t}function Ss(n){return n!==""}function cf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function uf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var W1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ku(n){return n.replace(W1,X1)}var q1=new Map;function X1(n,e){let t=je[e];if(t===void 0){let i=q1.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ku(t)}var j1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function df(n){return n.replace(j1,Y1)}function Y1(n,e,t,i){let a="";for(let r=parseInt(e);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function hf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Z1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===wf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ad?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function J1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Er:case Ar:e="ENVMAP_TYPE_CUBE";break;case Sl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $1(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ar&&(e="ENVMAP_MODE_REFRACTION"),e}function K1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ef:e="ENVMAP_BLENDING_MULTIPLY";break;case lg:e="ENVMAP_BLENDING_MIX";break;case cg:e="ENVMAP_BLENDING_ADD";break}return e}function Q1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function eb(n,e,t,i){let a=n.getContext(),r=t.defines,o=t.vertexShader,s=t.fragmentShader,c=Z1(t),l=J1(t),u=$1(t),h=K1(t),p=Q1(t),d=V1(t),f=H1(r),x=a.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ss).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ss).join(`
`),m.length>0&&(m+=`
`)):(g=[hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ss).join(`
`),m=[hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$i?"#define TONE_MAPPING":"",t.toneMapping!==$i?je.tonemapping_pars_fragment:"",t.toneMapping!==$i?B1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,O1("linearToOutputTexel",t.outputColorSpace),k1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ss).join(`
`)),o=Ku(o),o=cf(o,t),o=uf(o,t),s=Ku(s),s=cf(s,t),s=uf(s,t),o=df(o),s=df(s),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Rp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+g+o,b=_+m+s,R=of(a,a.VERTEX_SHADER,v),S=of(a,a.FRAGMENT_SHADER,b);a.attachShader(x,R),a.attachShader(x,S),t.index0AttributeName!==void 0?a.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x);function w(M){if(n.debug.checkShaderErrors){let N=a.getProgramInfoLog(x).trim(),F=a.getShaderInfoLog(R).trim(),k=a.getShaderInfoLog(S).trim(),P=!0,C=!0;if(a.getProgramParameter(x,a.LINK_STATUS)===!1)if(P=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,x,R,S);else{let U=lf(a,R,"vertex"),G=lf(a,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(x,a.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+N+`
`+U+`
`+G)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(F===""||k==="")&&(C=!1);C&&(M.diagnostics={runnable:P,programLog:N,vertexShader:{log:F,prefix:g},fragmentShader:{log:k,prefix:m}})}a.deleteShader(R),a.deleteShader(S),A=new Sr(a,x),T=G1(a,x)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=a.getProgramParameter(x,N1)),y},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=U1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=S,this}var tb=0,Qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(a)===!1&&(o.add(a),a.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ed(e),t.set(e,i)),i}},ed=class{constructor(e){this.id=tb++,this.code=e,this.usedTimes=0}};function nb(n,e,t,i,a,r,o){let s=new ol,c=new Qu,l=new Set,u=[],h=a.logarithmicDepthBuffer,p=a.reverseDepthBuffer,d=a.vertexTextures,f=a.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,M,N,F,k){let P=F.fog,C=k.geometry,U=y.isMeshStandardMaterial?F.environment:null,G=(y.isMeshStandardMaterial?t:e).get(y.envMap||U),D=G&&G.mapping===Sl?G.image.height:null,H=x[y.type];y.precision!==null&&(f=a.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let O=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,V=O!==void 0?O.length:0,W=0;C.morphAttributes.position!==void 0&&(W=1),C.morphAttributes.normal!==void 0&&(W=2),C.morphAttributes.color!==void 0&&(W=3);let I,X,ae,ne;if(H){let hn=oi[H];I=hn.vertexShader,X=hn.fragmentShader}else I=y.vertexShader,X=y.fragmentShader,c.update(y),ae=c.getVertexShaderID(y),ne=c.getFragmentShaderID(y);let pe=n.getRenderTarget(),fe=k.isInstancedMesh===!0,le=k.isBatchedMesh===!0,Z=!!y.map,j=!!y.matcap,L=!!G,te=!!y.aoMap,Y=!!y.lightMap,$=!!y.bumpMap,ie=!!y.normalMap,ge=!!y.displacementMap,ce=!!y.emissiveMap,B=!!y.metalnessMap,E=!!y.roughnessMap,J=y.anisotropy>0,oe=y.clearcoat>0,he=y.dispersion>0,ue=y.iridescence>0,we=y.sheen>0,Me=y.transmission>0,Re=J&&!!y.anisotropyMap,$e=oe&&!!y.clearcoatMap,xe=oe&&!!y.clearcoatNormalMap,Pe=oe&&!!y.clearcoatRoughnessMap,He=ue&&!!y.iridescenceMap,Ge=ue&&!!y.iridescenceThicknessMap,Ie=we&&!!y.sheenColorMap,Ke=we&&!!y.sheenRoughnessMap,We=!!y.specularMap,pt=!!y.specularColorMap,K=!!y.specularIntensityMap,Te=Me&&!!y.transmissionMap,de=Me&&!!y.thicknessMap,me=!!y.gradientMap,Ee=!!y.alphaMap,Ce=y.alphaTest>0,tt=!!y.alphaHash,Tt=!!y.extensions,dn=$i;y.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(dn=n.toneMapping);let rt={shaderID:H,shaderType:y.type,shaderName:y.name,vertexShader:I,fragmentShader:X,defines:y.defines,customVertexShaderID:ae,customFragmentShaderID:ne,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:le,batchingColor:le&&k._colorsTexture!==null,instancing:fe,instancingColor:fe&&k.instanceColor!==null,instancingMorph:fe&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:pe===null?n.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:ea,alphaToCoverage:!!y.alphaToCoverage,map:Z,matcap:j,envMap:L,envMapMode:L&&G.mapping,envMapCubeUVHeight:D,aoMap:te,lightMap:Y,bumpMap:$,normalMap:ie,displacementMap:d&&ge,emissiveMap:ce,normalMapObjectSpace:ie&&y.normalMapType===vg,normalMapTangentSpace:ie&&y.normalMapType===Ff,metalnessMap:B,roughnessMap:E,anisotropy:J,anisotropyMap:Re,clearcoat:oe,clearcoatMap:$e,clearcoatNormalMap:xe,clearcoatRoughnessMap:Pe,dispersion:he,iridescence:ue,iridescenceMap:He,iridescenceThicknessMap:Ge,sheen:we,sheenColorMap:Ie,sheenRoughnessMap:Ke,specularMap:We,specularColorMap:pt,specularIntensityMap:K,transmission:Me,transmissionMap:Te,thicknessMap:de,gradientMap:me,opaque:y.transparent===!1&&y.blending===br&&y.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Ce,alphaHash:tt,combine:y.combine,mapUv:Z&&g(y.map.channel),aoMapUv:te&&g(y.aoMap.channel),lightMapUv:Y&&g(y.lightMap.channel),bumpMapUv:$&&g(y.bumpMap.channel),normalMapUv:ie&&g(y.normalMap.channel),displacementMapUv:ge&&g(y.displacementMap.channel),emissiveMapUv:ce&&g(y.emissiveMap.channel),metalnessMapUv:B&&g(y.metalnessMap.channel),roughnessMapUv:E&&g(y.roughnessMap.channel),anisotropyMapUv:Re&&g(y.anisotropyMap.channel),clearcoatMapUv:$e&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:xe&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:He&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ge&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&g(y.sheenRoughnessMap.channel),specularMapUv:We&&g(y.specularMap.channel),specularColorMapUv:pt&&g(y.specularColorMap.channel),specularIntensityMapUv:K&&g(y.specularIntensityMap.channel),transmissionMapUv:Te&&g(y.transmissionMap.channel),thicknessMapUv:de&&g(y.thicknessMap.channel),alphaMapUv:Ee&&g(y.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ie||J),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!C.attributes.uv&&(Z||Ee),fog:!!P,useFog:y.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:p,skinning:k.isSkinnedMesh===!0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:W,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:dn,decodeVideoTexture:Z&&y.map.isVideoTexture===!0&&ct.getTransfer(y.map.colorSpace)===mt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===gn,flipSided:y.side===Kt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Tt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&y.extensions.multiDraw===!0||le)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return rt.vertexUv1s=l.has(1),rt.vertexUv2s=l.has(2),rt.vertexUv3s=l.has(3),l.clear(),rt}function _(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)M.push(N),M.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(v(M,y),b(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function v(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function b(y,M){s.disableAll(),M.supportsVertexTextures&&s.enable(0),M.instancing&&s.enable(1),M.instancingColor&&s.enable(2),M.instancingMorph&&s.enable(3),M.matcap&&s.enable(4),M.envMap&&s.enable(5),M.normalMapObjectSpace&&s.enable(6),M.normalMapTangentSpace&&s.enable(7),M.clearcoat&&s.enable(8),M.iridescence&&s.enable(9),M.alphaTest&&s.enable(10),M.vertexColors&&s.enable(11),M.vertexAlphas&&s.enable(12),M.vertexUv1s&&s.enable(13),M.vertexUv2s&&s.enable(14),M.vertexUv3s&&s.enable(15),M.vertexTangents&&s.enable(16),M.anisotropy&&s.enable(17),M.alphaHash&&s.enable(18),M.batching&&s.enable(19),M.dispersion&&s.enable(20),M.batchingColor&&s.enable(21),y.push(s.mask),s.disableAll(),M.fog&&s.enable(0),M.useFog&&s.enable(1),M.flatShading&&s.enable(2),M.logarithmicDepthBuffer&&s.enable(3),M.reverseDepthBuffer&&s.enable(4),M.skinning&&s.enable(5),M.morphTargets&&s.enable(6),M.morphNormals&&s.enable(7),M.morphColors&&s.enable(8),M.premultipliedAlpha&&s.enable(9),M.shadowMapEnabled&&s.enable(10),M.doubleSided&&s.enable(11),M.flipSided&&s.enable(12),M.useDepthPacking&&s.enable(13),M.dithering&&s.enable(14),M.transmission&&s.enable(15),M.sheen&&s.enable(16),M.opaque&&s.enable(17),M.pointsUvs&&s.enable(18),M.decodeVideoTexture&&s.enable(19),M.alphaToCoverage&&s.enable(20),y.push(s.mask)}function R(y){let M=x[y.type],N;if(M){let F=oi[M];N=Xg.clone(F.uniforms)}else N=y.uniforms;return N}function S(y,M){let N;for(let F=0,k=u.length;F<k;F++){let P=u[F];if(P.cacheKey===M){N=P,++N.usedTimes;break}}return N===void 0&&(N=new eb(n,M,y,r),u.push(N)),N}function w(y){if(--y.usedTimes===0){let M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function A(y){c.remove(y)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:R,acquireProgram:S,releaseProgram:w,releaseShaderCache:A,programs:u,dispose:T}}function ib(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let s=n.get(o);return s===void 0&&(s={},n.set(o,s)),s}function i(o){n.delete(o)}function a(o,s,c){n.get(o)[s]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:r}}function ab(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function pf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ff(){let n=[],e=0,t=[],i=[],a=[];function r(){e=0,t.length=0,i.length=0,a.length=0}function o(h,p,d,f,x,g){let m=n[e];return m===void 0?(m={id:h.id,object:h,geometry:p,material:d,groupOrder:f,renderOrder:h.renderOrder,z:x,group:g},n[e]=m):(m.id=h.id,m.object=h,m.geometry=p,m.material=d,m.groupOrder=f,m.renderOrder=h.renderOrder,m.z=x,m.group=g),e++,m}function s(h,p,d,f,x,g){let m=o(h,p,d,f,x,g);d.transmission>0?i.push(m):d.transparent===!0?a.push(m):t.push(m)}function c(h,p,d,f,x,g){let m=o(h,p,d,f,x,g);d.transmission>0?i.unshift(m):d.transparent===!0?a.unshift(m):t.unshift(m)}function l(h,p){t.length>1&&t.sort(h||ab),i.length>1&&i.sort(p||pf),a.length>1&&a.sort(p||pf)}function u(){for(let h=e,p=n.length;h<p;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:s,unshift:c,finish:u,sort:l}}function rb(){let n=new WeakMap;function e(i,a){let r=n.get(i),o;return r===void 0?(o=new ff,n.set(i,[o])):a>=r.length?(o=new ff,r.push(o)):o=r[a],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function sb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new Qe};break;case"SpotLight":t={position:new q,direction:new q,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function ob(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var lb=0;function cb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ub(n){let e=new sb,t=ob(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new q);let a=new q,r=new Ne,o=new Ne;function s(l){let u=0,h=0,p=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let d=0,f=0,x=0,g=0,m=0,_=0,v=0,b=0,R=0,S=0,w=0;l.sort(cb);for(let T=0,y=l.length;T<y;T++){let M=l[T],N=M.color,F=M.intensity,k=M.distance,P=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)u+=N.r*F,h+=N.g*F,p+=N.b*F;else if(M.isLightProbe){for(let C=0;C<9;C++)i.probe[C].addScaledVector(M.sh.coefficients[C],F);w++}else if(M.isDirectionalLight){let C=e.get(M);if(C.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let U=M.shadow,G=t.get(M);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize=U.mapSize,i.directionalShadow[d]=G,i.directionalShadowMap[d]=P,i.directionalShadowMatrix[d]=M.shadow.matrix,_++}i.directional[d]=C,d++}else if(M.isSpotLight){let C=e.get(M);C.position.setFromMatrixPosition(M.matrixWorld),C.color.copy(N).multiplyScalar(F),C.distance=k,C.coneCos=Math.cos(M.angle),C.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),C.decay=M.decay,i.spot[x]=C;let U=M.shadow;if(M.map&&(i.spotLightMap[R]=M.map,R++,U.updateMatrices(M),M.castShadow&&S++),i.spotLightMatrix[x]=U.matrix,M.castShadow){let G=t.get(M);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize=U.mapSize,i.spotShadow[x]=G,i.spotShadowMap[x]=P,b++}x++}else if(M.isRectAreaLight){let C=e.get(M);C.color.copy(N).multiplyScalar(F),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),i.rectArea[g]=C,g++}else if(M.isPointLight){let C=e.get(M);if(C.color.copy(M.color).multiplyScalar(M.intensity),C.distance=M.distance,C.decay=M.decay,M.castShadow){let U=M.shadow,G=t.get(M);G.shadowIntensity=U.intensity,G.shadowBias=U.bias,G.shadowNormalBias=U.normalBias,G.shadowRadius=U.radius,G.shadowMapSize=U.mapSize,G.shadowCameraNear=U.camera.near,G.shadowCameraFar=U.camera.far,i.pointShadow[f]=G,i.pointShadowMap[f]=P,i.pointShadowMatrix[f]=M.shadow.matrix,v++}i.point[f]=C,f++}else if(M.isHemisphereLight){let C=e.get(M);C.skyColor.copy(M.color).multiplyScalar(F),C.groundColor.copy(M.groundColor).multiplyScalar(F),i.hemi[m]=C,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=p;let A=i.hash;(A.directionalLength!==d||A.pointLength!==f||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==m||A.numDirectionalShadows!==_||A.numPointShadows!==v||A.numSpotShadows!==b||A.numSpotMaps!==R||A.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=f,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=b+R-S,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=w,A.directionalLength=d,A.pointLength=f,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=m,A.numDirectionalShadows=_,A.numPointShadows=v,A.numSpotShadows=b,A.numSpotMaps=R,A.numLightProbes=w,i.version=lb++)}function c(l,u){let h=0,p=0,d=0,f=0,x=0,g=u.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){let v=l[m];if(v.isDirectionalLight){let b=i.directional[h];b.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(g),h++}else if(v.isSpotLight){let b=i.spot[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let b=i.rectArea[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),f++}else if(v.isPointLight){let b=i.point[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),p++}else if(v.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),x++}}}return{setup:s,setupView:c,state:i}}function mf(n){let e=new ub(n),t=[],i=[];function a(u){l.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function s(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:l,setupLights:s,setupLightsView:c,pushLight:r,pushShadow:o}}function db(n){let e=new WeakMap;function t(a,r=0){let o=e.get(a),s;return o===void 0?(s=new mf(n),e.set(a,[s])):r>=o.length?(s=new mf(n),o.push(s)):s=o[r],s}function i(){e=new WeakMap}return{get:t,dispose:i}}var td=class extends Ia{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nd=class extends Ia{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},hb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pb=`uniform sampler2D shadow_pass;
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
}`;function fb(n,e,t){let i=new Rs,a=new ve,r=new ve,o=new ht,s=new td({depthPacking:yg}),c=new nd,l={},u=t.maxTextureSize,h={[Ki]:Kt,[Kt]:Ki,[gn]:gn},p=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:hb,fragmentShader:pb}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let f=new wt;f.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xe(f,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wf;let m=this.type;this.render=function(S,w,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let T=n.getRenderTarget(),y=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Ji),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let F=m!==Si&&this.type===Si,k=m===Si&&this.type!==Si;for(let P=0,C=S.length;P<C;P++){let U=S[P],G=U.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;a.copy(G.mapSize);let D=G.getFrameExtents();if(a.multiply(D),r.copy(G.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(r.x=Math.floor(u/D.x),a.x=r.x*D.x,G.mapSize.x=r.x),a.y>u&&(r.y=Math.floor(u/D.y),a.y=r.y*D.y,G.mapSize.y=r.y)),G.map===null||F===!0||k===!0){let O=this.type!==Si?{minFilter:On,magFilter:On}:{};G.map!==null&&G.map.dispose(),G.map=new Ci(a.x,a.y,O),G.map.texture.name=U.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let H=G.getViewportCount();for(let O=0;O<H;O++){let V=G.getViewport(O);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),N.viewport(o),G.updateMatrices(U,O),i=G.getFrustum(),b(w,A,G.camera,U,this.type)}G.isPointLightShadow!==!0&&this.type===Si&&_(G,A),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(T,y,M)};function _(S,w){let A=e.update(x);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ci(a.x,a.y)),p.uniforms.shadow_pass.value=S.map.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(w,null,A,p,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(w,null,A,d,x,null)}function v(S,w,A,T){let y=null,M=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(M!==void 0)y=M;else if(y=A.isPointLight===!0?c:s,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let N=y.uuid,F=w.uuid,k=l[N];k===void 0&&(k={},l[N]=k);let P=k[F];P===void 0&&(P=y.clone(),k[F]=P,w.addEventListener("dispose",R)),y=P}if(y.visible=w.visible,y.wireframe=w.wireframe,T===Si?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:h[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let N=n.properties.get(y);N.light=A}return y}function b(S,w,A,T,y){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===Si)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let F=e.update(S),k=S.material;if(Array.isArray(k)){let P=F.groups;for(let C=0,U=P.length;C<U;C++){let G=P[C],D=k[G.materialIndex];if(D&&D.visible){let H=v(S,D,T,y);S.onBeforeShadow(n,S,w,A,F,H,G),n.renderBufferDirect(A,null,F,H,S,G),S.onAfterShadow(n,S,w,A,F,H,G)}}}else if(k.visible){let P=v(S,k,T,y);S.onBeforeShadow(n,S,w,A,F,P,null),n.renderBufferDirect(A,null,F,P,S,null),S.onAfterShadow(n,S,w,A,F,P,null)}}let N=S.children;for(let F=0,k=N.length;F<k;F++)b(N[F],w,A,T,y)}function R(S){S.target.removeEventListener("dispose",R);for(let A in l){let T=l[A],y=S.target.uuid;y in T&&(T[y].dispose(),delete T[y])}}}var mb={[au]:ru,[su]:cu,[ou]:uu,[wr]:lu,[ru]:au,[cu]:su,[uu]:ou,[lu]:wr};function gb(n){function e(){let K=!1,Te=new ht,de=null,me=new ht(0,0,0,0);return{setMask:function(Ee){de!==Ee&&!K&&(n.colorMask(Ee,Ee,Ee,Ee),de=Ee)},setLocked:function(Ee){K=Ee},setClear:function(Ee,Ce,tt,Tt,dn){dn===!0&&(Ee*=Tt,Ce*=Tt,tt*=Tt),Te.set(Ee,Ce,tt,Tt),me.equals(Te)===!1&&(n.clearColor(Ee,Ce,tt,Tt),me.copy(Te))},reset:function(){K=!1,de=null,me.set(-1,0,0,0)}}}function t(){let K=!1,Te=!1,de=null,me=null,Ee=null;return{setReversed:function(Ce){Te=Ce},setTest:function(Ce){Ce?ae(n.DEPTH_TEST):ne(n.DEPTH_TEST)},setMask:function(Ce){de!==Ce&&!K&&(n.depthMask(Ce),de=Ce)},setFunc:function(Ce){if(Te&&(Ce=mb[Ce]),me!==Ce){switch(Ce){case au:n.depthFunc(n.NEVER);break;case ru:n.depthFunc(n.ALWAYS);break;case su:n.depthFunc(n.LESS);break;case wr:n.depthFunc(n.LEQUAL);break;case ou:n.depthFunc(n.EQUAL);break;case lu:n.depthFunc(n.GEQUAL);break;case cu:n.depthFunc(n.GREATER);break;case uu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=Ce}},setLocked:function(Ce){K=Ce},setClear:function(Ce){Ee!==Ce&&(n.clearDepth(Ce),Ee=Ce)},reset:function(){K=!1,de=null,me=null,Ee=null}}}function i(){let K=!1,Te=null,de=null,me=null,Ee=null,Ce=null,tt=null,Tt=null,dn=null;return{setTest:function(rt){K||(rt?ae(n.STENCIL_TEST):ne(n.STENCIL_TEST))},setMask:function(rt){Te!==rt&&!K&&(n.stencilMask(rt),Te=rt)},setFunc:function(rt,hn,fi){(de!==rt||me!==hn||Ee!==fi)&&(n.stencilFunc(rt,hn,fi),de=rt,me=hn,Ee=fi)},setOp:function(rt,hn,fi){(Ce!==rt||tt!==hn||Tt!==fi)&&(n.stencilOp(rt,hn,fi),Ce=rt,tt=hn,Tt=fi)},setLocked:function(rt){K=rt},setClear:function(rt){dn!==rt&&(n.clearStencil(rt),dn=rt)},reset:function(){K=!1,Te=null,de=null,me=null,Ee=null,Ce=null,tt=null,Tt=null,dn=null}}}let a=new e,r=new t,o=new i,s=new WeakMap,c=new WeakMap,l={},u={},h=new WeakMap,p=[],d=null,f=!1,x=null,g=null,m=null,_=null,v=null,b=null,R=null,S=new Qe(0,0,0),w=0,A=!1,T=null,y=null,M=null,N=null,F=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,C=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(U)[1]),P=C>=1):U.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),P=C>=2);let G=null,D={},H=n.getParameter(n.SCISSOR_BOX),O=n.getParameter(n.VIEWPORT),V=new ht().fromArray(H),W=new ht().fromArray(O);function I(K,Te,de,me){let Ee=new Uint8Array(4),Ce=n.createTexture();n.bindTexture(K,Ce),n.texParameteri(K,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(K,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let tt=0;tt<de;tt++)K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?n.texImage3D(Te,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(Te+tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return Ce}let X={};X[n.TEXTURE_2D]=I(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=I(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=I(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=I(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ae(n.DEPTH_TEST),r.setFunc(wr),Y(!1),$(bp),ae(n.CULL_FACE),L(Ji);function ae(K){l[K]!==!0&&(n.enable(K),l[K]=!0)}function ne(K){l[K]!==!1&&(n.disable(K),l[K]=!1)}function pe(K,Te){return u[K]!==Te?(n.bindFramebuffer(K,Te),u[K]=Te,K===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Te),K===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Te),!0):!1}function fe(K,Te){let de=p,me=!1;if(K){de=h.get(Te),de===void 0&&(de=[],h.set(Te,de));let Ee=K.textures;if(de.length!==Ee.length||de[0]!==n.COLOR_ATTACHMENT0){for(let Ce=0,tt=Ee.length;Ce<tt;Ce++)de[Ce]=n.COLOR_ATTACHMENT0+Ce;de.length=Ee.length,me=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,me=!0);me&&n.drawBuffers(de)}function le(K){return d!==K?(n.useProgram(K),d=K,!0):!1}let Z={[wa]:n.FUNC_ADD,[q0]:n.FUNC_SUBTRACT,[X0]:n.FUNC_REVERSE_SUBTRACT};Z[j0]=n.MIN,Z[Y0]=n.MAX;let j={[Z0]:n.ZERO,[J0]:n.ONE,[$0]:n.SRC_COLOR,[nu]:n.SRC_ALPHA,[ig]:n.SRC_ALPHA_SATURATE,[tg]:n.DST_COLOR,[Q0]:n.DST_ALPHA,[K0]:n.ONE_MINUS_SRC_COLOR,[iu]:n.ONE_MINUS_SRC_ALPHA,[ng]:n.ONE_MINUS_DST_COLOR,[eg]:n.ONE_MINUS_DST_ALPHA,[ag]:n.CONSTANT_COLOR,[rg]:n.ONE_MINUS_CONSTANT_COLOR,[sg]:n.CONSTANT_ALPHA,[og]:n.ONE_MINUS_CONSTANT_ALPHA};function L(K,Te,de,me,Ee,Ce,tt,Tt,dn,rt){if(K===Ji){f===!0&&(ne(n.BLEND),f=!1);return}if(f===!1&&(ae(n.BLEND),f=!0),K!==W0){if(K!==x||rt!==A){if((g!==wa||v!==wa)&&(n.blendEquation(n.FUNC_ADD),g=wa,v=wa),rt)switch(K){case br:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _p:n.blendFunc(n.ONE,n.ONE);break;case Mp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}else switch(K){case br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _p:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Mp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}m=null,_=null,b=null,R=null,S.set(0,0,0),w=0,x=K,A=rt}return}Ee=Ee||Te,Ce=Ce||de,tt=tt||me,(Te!==g||Ee!==v)&&(n.blendEquationSeparate(Z[Te],Z[Ee]),g=Te,v=Ee),(de!==m||me!==_||Ce!==b||tt!==R)&&(n.blendFuncSeparate(j[de],j[me],j[Ce],j[tt]),m=de,_=me,b=Ce,R=tt),(Tt.equals(S)===!1||dn!==w)&&(n.blendColor(Tt.r,Tt.g,Tt.b,dn),S.copy(Tt),w=dn),x=K,A=!1}function te(K,Te){K.side===gn?ne(n.CULL_FACE):ae(n.CULL_FACE);let de=K.side===Kt;Te&&(de=!de),Y(de),K.blending===br&&K.transparent===!1?L(Ji):L(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),r.setFunc(K.depthFunc),r.setTest(K.depthTest),r.setMask(K.depthWrite),a.setMask(K.colorWrite);let me=K.stencilWrite;o.setTest(me),me&&(o.setMask(K.stencilWriteMask),o.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),o.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),ge(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function Y(K){T!==K&&(K?n.frontFace(n.CW):n.frontFace(n.CCW),T=K)}function $(K){K!==H0?(ae(n.CULL_FACE),K!==y&&(K===bp?n.cullFace(n.BACK):K===G0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ne(n.CULL_FACE),y=K}function ie(K){K!==M&&(P&&n.lineWidth(K),M=K)}function ge(K,Te,de){K?(ae(n.POLYGON_OFFSET_FILL),(N!==Te||F!==de)&&(n.polygonOffset(Te,de),N=Te,F=de)):ne(n.POLYGON_OFFSET_FILL)}function ce(K){K?ae(n.SCISSOR_TEST):ne(n.SCISSOR_TEST)}function B(K){K===void 0&&(K=n.TEXTURE0+k-1),G!==K&&(n.activeTexture(K),G=K)}function E(K,Te,de){de===void 0&&(G===null?de=n.TEXTURE0+k-1:de=G);let me=D[de];me===void 0&&(me={type:void 0,texture:void 0},D[de]=me),(me.type!==K||me.texture!==Te)&&(G!==de&&(n.activeTexture(de),G=de),n.bindTexture(K,Te||X[K]),me.type=K,me.texture=Te)}function J(){let K=D[G];K!==void 0&&K.type!==void 0&&(n.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function oe(){try{n.compressedTexImage2D.apply(n,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function he(){try{n.compressedTexImage3D.apply(n,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function ue(){try{n.texSubImage2D.apply(n,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function we(){try{n.texSubImage3D.apply(n,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Me(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Re(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function $e(){try{n.texStorage2D.apply(n,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function xe(){try{n.texStorage3D.apply(n,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Pe(){try{n.texImage2D.apply(n,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function He(){try{n.texImage3D.apply(n,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ge(K){V.equals(K)===!1&&(n.scissor(K.x,K.y,K.z,K.w),V.copy(K))}function Ie(K){W.equals(K)===!1&&(n.viewport(K.x,K.y,K.z,K.w),W.copy(K))}function Ke(K,Te){let de=c.get(Te);de===void 0&&(de=new WeakMap,c.set(Te,de));let me=de.get(K);me===void 0&&(me=n.getUniformBlockIndex(Te,K.name),de.set(K,me))}function We(K,Te){let me=c.get(Te).get(K);s.get(Te)!==me&&(n.uniformBlockBinding(Te,me,K.__bindingPointIndex),s.set(Te,me))}function pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},G=null,D={},u={},h=new WeakMap,p=[],d=null,f=!1,x=null,g=null,m=null,_=null,v=null,b=null,R=null,S=new Qe(0,0,0),w=0,A=!1,T=null,y=null,M=null,N=null,F=null,V.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ae,disable:ne,bindFramebuffer:pe,drawBuffers:fe,useProgram:le,setBlending:L,setMaterial:te,setFlipSided:Y,setCullFace:$,setLineWidth:ie,setPolygonOffset:ge,setScissorTest:ce,activeTexture:B,bindTexture:E,unbindTexture:J,compressedTexImage2D:oe,compressedTexImage3D:he,texImage2D:Pe,texImage3D:He,updateUBOMapping:Ke,uniformBlockBinding:We,texStorage2D:$e,texStorage3D:xe,texSubImage2D:ue,texSubImage3D:we,compressedTexSubImage2D:Me,compressedTexSubImage3D:Re,scissor:Ge,viewport:Ie,reset:pt}}function gf(n,e,t,i){let a=xb(i);switch(t){case Pf:return n*e;case Lf:return n*e;case Df:return n*e*2;case Nf:return n*e/a.components*a.byteLength;case Id:return n*e/a.components*a.byteLength;case Uf:return n*e*2/a.components*a.byteLength;case Ld:return n*e*2/a.components*a.byteLength;case If:return n*e*3/a.components*a.byteLength;case Qn:return n*e*4/a.components*a.byteLength;case Dd:return n*e*4/a.components*a.byteLength;case jo:case Yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zo:case Jo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gu:case yu:return Math.max(n,16)*Math.max(e,8)/4;case mu:case xu:return Math.max(n,8)*Math.max(e,8)/2;case vu:case bu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _u:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Su:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case wu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Eu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Au:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Tu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Cu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ru:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Pu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Iu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Lu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Du:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Nu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Uu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case $o:case zu:case Fu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case zf:case Ou:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Bu:case ku:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xb(n){switch(n){case Ti:case Tf:return{byteLength:1,components:1};case Ts:case Cf:case zs:return{byteLength:2,components:1};case Rd:case Pd:return{byteLength:2,components:4};case Pa:case Cd:case Ei:return{byteLength:4,components:1};case Rf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function yb(n,e,t,i,a,r,o){let s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ve,u=new WeakMap,h,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(B,E){return d?new OffscreenCanvas(B,E):al("canvas")}function x(B,E,J){let oe=1,he=ce(B);if((he.width>J||he.height>J)&&(oe=J/Math.max(he.width,he.height)),oe<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let ue=Math.floor(oe*he.width),we=Math.floor(oe*he.height);h===void 0&&(h=f(ue,we));let Me=E?f(ue,we):h;return Me.width=ue,Me.height=we,Me.getContext("2d").drawImage(B,0,0,ue,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+ue+"x"+we+")."),Me}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),B;return B}function g(B){return B.generateMipmaps&&B.minFilter!==On&&B.minFilter!==Kn}function m(B){n.generateMipmap(B)}function _(B,E,J,oe,he=!1){if(B!==null){if(n[B]!==void 0)return n[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let ue=E;if(E===n.RED&&(J===n.FLOAT&&(ue=n.R32F),J===n.HALF_FLOAT&&(ue=n.R16F),J===n.UNSIGNED_BYTE&&(ue=n.R8)),E===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(ue=n.R8UI),J===n.UNSIGNED_SHORT&&(ue=n.R16UI),J===n.UNSIGNED_INT&&(ue=n.R32UI),J===n.BYTE&&(ue=n.R8I),J===n.SHORT&&(ue=n.R16I),J===n.INT&&(ue=n.R32I)),E===n.RG&&(J===n.FLOAT&&(ue=n.RG32F),J===n.HALF_FLOAT&&(ue=n.RG16F),J===n.UNSIGNED_BYTE&&(ue=n.RG8)),E===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(ue=n.RG8UI),J===n.UNSIGNED_SHORT&&(ue=n.RG16UI),J===n.UNSIGNED_INT&&(ue=n.RG32UI),J===n.BYTE&&(ue=n.RG8I),J===n.SHORT&&(ue=n.RG16I),J===n.INT&&(ue=n.RG32I)),E===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(ue=n.RGB8UI),J===n.UNSIGNED_SHORT&&(ue=n.RGB16UI),J===n.UNSIGNED_INT&&(ue=n.RGB32UI),J===n.BYTE&&(ue=n.RGB8I),J===n.SHORT&&(ue=n.RGB16I),J===n.INT&&(ue=n.RGB32I)),E===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(ue=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(ue=n.RGBA16UI),J===n.UNSIGNED_INT&&(ue=n.RGBA32UI),J===n.BYTE&&(ue=n.RGBA8I),J===n.SHORT&&(ue=n.RGBA16I),J===n.INT&&(ue=n.RGBA32I)),E===n.RGB&&J===n.UNSIGNED_INT_5_9_9_9_REV&&(ue=n.RGB9_E5),E===n.RGBA){let we=he?el:ct.getTransfer(oe);J===n.FLOAT&&(ue=n.RGBA32F),J===n.HALF_FLOAT&&(ue=n.RGBA16F),J===n.UNSIGNED_BYTE&&(ue=we===mt?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT_4_4_4_4&&(ue=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(ue=n.RGB5_A1)}return(ue===n.R16F||ue===n.R32F||ue===n.RG16F||ue===n.RG32F||ue===n.RGBA16F||ue===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function v(B,E){let J;return B?E===null||E===Pa||E===Tr?J=n.DEPTH24_STENCIL8:E===Ei?J=n.DEPTH32F_STENCIL8:E===Ts&&(J=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Pa||E===Tr?J=n.DEPTH_COMPONENT24:E===Ei?J=n.DEPTH_COMPONENT32F:E===Ts&&(J=n.DEPTH_COMPONENT16),J}function b(B,E){return g(B)===!0||B.isFramebufferTexture&&B.minFilter!==On&&B.minFilter!==Kn?Math.log2(Math.max(E.width,E.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?E.mipmaps.length:1}function R(B){let E=B.target;E.removeEventListener("dispose",R),w(E),E.isVideoTexture&&u.delete(E)}function S(B){let E=B.target;E.removeEventListener("dispose",S),T(E)}function w(B){let E=i.get(B);if(E.__webglInit===void 0)return;let J=B.source,oe=p.get(J);if(oe){let he=oe[E.__cacheKey];he.usedTimes--,he.usedTimes===0&&A(B),Object.keys(oe).length===0&&p.delete(J)}i.remove(B)}function A(B){let E=i.get(B);n.deleteTexture(E.__webglTexture);let J=B.source,oe=p.get(J);delete oe[E.__cacheKey],o.memory.textures--}function T(B){let E=i.get(B);if(B.depthTexture&&B.depthTexture.dispose(),B.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(E.__webglFramebuffer[oe]))for(let he=0;he<E.__webglFramebuffer[oe].length;he++)n.deleteFramebuffer(E.__webglFramebuffer[oe][he]);else n.deleteFramebuffer(E.__webglFramebuffer[oe]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[oe])}else{if(Array.isArray(E.__webglFramebuffer))for(let oe=0;oe<E.__webglFramebuffer.length;oe++)n.deleteFramebuffer(E.__webglFramebuffer[oe]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let oe=0;oe<E.__webglColorRenderbuffer.length;oe++)E.__webglColorRenderbuffer[oe]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[oe]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let J=B.textures;for(let oe=0,he=J.length;oe<he;oe++){let ue=i.get(J[oe]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),o.memory.textures--),i.remove(J[oe])}i.remove(B)}let y=0;function M(){y=0}function N(){let B=y;return B>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+a.maxTextures),y+=1,B}function F(B){let E=[];return E.push(B.wrapS),E.push(B.wrapT),E.push(B.wrapR||0),E.push(B.magFilter),E.push(B.minFilter),E.push(B.anisotropy),E.push(B.internalFormat),E.push(B.format),E.push(B.type),E.push(B.generateMipmaps),E.push(B.premultiplyAlpha),E.push(B.flipY),E.push(B.unpackAlignment),E.push(B.colorSpace),E.join()}function k(B,E){let J=i.get(B);if(B.isVideoTexture&&ie(B),B.isRenderTargetTexture===!1&&B.version>0&&J.__version!==B.version){let oe=B.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(J,B,E);return}}t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+E)}function P(B,E){let J=i.get(B);if(B.version>0&&J.__version!==B.version){W(J,B,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+E)}function C(B,E){let J=i.get(B);if(B.version>0&&J.__version!==B.version){W(J,B,E);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+E)}function U(B,E){let J=i.get(B);if(B.version>0&&J.__version!==B.version){I(J,B,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+E)}let G={[pu]:n.REPEAT,[Ta]:n.CLAMP_TO_EDGE,[fu]:n.MIRRORED_REPEAT},D={[On]:n.NEAREST,[gg]:n.NEAREST_MIPMAP_NEAREST,[Mo]:n.NEAREST_MIPMAP_LINEAR,[Kn]:n.LINEAR,[bc]:n.LINEAR_MIPMAP_NEAREST,[Ca]:n.LINEAR_MIPMAP_LINEAR},H={[bg]:n.NEVER,[Ag]:n.ALWAYS,[_g]:n.LESS,[Of]:n.LEQUAL,[Mg]:n.EQUAL,[Eg]:n.GEQUAL,[Sg]:n.GREATER,[wg]:n.NOTEQUAL};function O(B,E){if(E.type===Ei&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Kn||E.magFilter===bc||E.magFilter===Mo||E.magFilter===Ca||E.minFilter===Kn||E.minFilter===bc||E.minFilter===Mo||E.minFilter===Ca)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(B,n.TEXTURE_WRAP_S,G[E.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,G[E.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,G[E.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,D[E.magFilter]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,D[E.minFilter]),E.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,H[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===On||E.minFilter!==Mo&&E.minFilter!==Ca||E.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(B,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,a.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function V(B,E){let J=!1;B.__webglInit===void 0&&(B.__webglInit=!0,E.addEventListener("dispose",R));let oe=E.source,he=p.get(oe);he===void 0&&(he={},p.set(oe,he));let ue=F(E);if(ue!==B.__cacheKey){he[ue]===void 0&&(he[ue]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,J=!0),he[ue].usedTimes++;let we=he[B.__cacheKey];we!==void 0&&(he[B.__cacheKey].usedTimes--,we.usedTimes===0&&A(E)),B.__cacheKey=ue,B.__webglTexture=he[ue].texture}return J}function W(B,E,J){let oe=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(oe=n.TEXTURE_3D);let he=V(B,E),ue=E.source;t.bindTexture(oe,B.__webglTexture,n.TEXTURE0+J);let we=i.get(ue);if(ue.version!==we.__version||he===!0){t.activeTexture(n.TEXTURE0+J);let Me=ct.getPrimaries(ct.workingColorSpace),Re=E.colorSpace===Zi?null:ct.getPrimaries(E.colorSpace),$e=E.colorSpace===Zi||Me===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let xe=x(E.image,!1,a.maxTextureSize);xe=ge(E,xe);let Pe=r.convert(E.format,E.colorSpace),He=r.convert(E.type),Ge=_(E.internalFormat,Pe,He,E.colorSpace,E.isVideoTexture);O(oe,E);let Ie,Ke=E.mipmaps,We=E.isVideoTexture!==!0,pt=we.__version===void 0||he===!0,K=ue.dataReady,Te=b(E,xe);if(E.isDepthTexture)Ge=v(E.format===Cr,E.type),pt&&(We?t.texStorage2D(n.TEXTURE_2D,1,Ge,xe.width,xe.height):t.texImage2D(n.TEXTURE_2D,0,Ge,xe.width,xe.height,0,Pe,He,null));else if(E.isDataTexture)if(Ke.length>0){We&&pt&&t.texStorage2D(n.TEXTURE_2D,Te,Ge,Ke[0].width,Ke[0].height);for(let de=0,me=Ke.length;de<me;de++)Ie=Ke[de],We?K&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,Ie.width,Ie.height,Pe,He,Ie.data):t.texImage2D(n.TEXTURE_2D,de,Ge,Ie.width,Ie.height,0,Pe,He,Ie.data);E.generateMipmaps=!1}else We?(pt&&t.texStorage2D(n.TEXTURE_2D,Te,Ge,xe.width,xe.height),K&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe.width,xe.height,Pe,He,xe.data)):t.texImage2D(n.TEXTURE_2D,0,Ge,xe.width,xe.height,0,Pe,He,xe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){We&&pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,Ge,Ke[0].width,Ke[0].height,xe.depth);for(let de=0,me=Ke.length;de<me;de++)if(Ie=Ke[de],E.format!==Qn)if(Pe!==null)if(We){if(K)if(E.layerUpdates.size>0){let Ee=gf(Ie.width,Ie.height,E.format,E.type);for(let Ce of E.layerUpdates){let tt=Ie.data.subarray(Ce*Ee/Ie.data.BYTES_PER_ELEMENT,(Ce+1)*Ee/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,Ce,Ie.width,Ie.height,1,Pe,tt,0,0)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,Ie.width,Ie.height,xe.depth,Pe,Ie.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,Ge,Ie.width,Ie.height,xe.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?K&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,Ie.width,Ie.height,xe.depth,Pe,He,Ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,Ge,Ie.width,Ie.height,xe.depth,0,Pe,He,Ie.data)}else{We&&pt&&t.texStorage2D(n.TEXTURE_2D,Te,Ge,Ke[0].width,Ke[0].height);for(let de=0,me=Ke.length;de<me;de++)Ie=Ke[de],E.format!==Qn?Pe!==null?We?K&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,Ie.width,Ie.height,Pe,Ie.data):t.compressedTexImage2D(n.TEXTURE_2D,de,Ge,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?K&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,Ie.width,Ie.height,Pe,He,Ie.data):t.texImage2D(n.TEXTURE_2D,de,Ge,Ie.width,Ie.height,0,Pe,He,Ie.data)}else if(E.isDataArrayTexture)if(We){if(pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,Ge,xe.width,xe.height,xe.depth),K)if(E.layerUpdates.size>0){let de=gf(xe.width,xe.height,E.format,E.type);for(let me of E.layerUpdates){let Ee=xe.data.subarray(me*de/xe.data.BYTES_PER_ELEMENT,(me+1)*de/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,me,xe.width,xe.height,1,Pe,He,Ee)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Pe,He,xe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ge,xe.width,xe.height,xe.depth,0,Pe,He,xe.data);else if(E.isData3DTexture)We?(pt&&t.texStorage3D(n.TEXTURE_3D,Te,Ge,xe.width,xe.height,xe.depth),K&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Pe,He,xe.data)):t.texImage3D(n.TEXTURE_3D,0,Ge,xe.width,xe.height,xe.depth,0,Pe,He,xe.data);else if(E.isFramebufferTexture){if(pt)if(We)t.texStorage2D(n.TEXTURE_2D,Te,Ge,xe.width,xe.height);else{let de=xe.width,me=xe.height;for(let Ee=0;Ee<Te;Ee++)t.texImage2D(n.TEXTURE_2D,Ee,Ge,de,me,0,Pe,He,null),de>>=1,me>>=1}}else if(Ke.length>0){if(We&&pt){let de=ce(Ke[0]);t.texStorage2D(n.TEXTURE_2D,Te,Ge,de.width,de.height)}for(let de=0,me=Ke.length;de<me;de++)Ie=Ke[de],We?K&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,Pe,He,Ie):t.texImage2D(n.TEXTURE_2D,de,Ge,Pe,He,Ie);E.generateMipmaps=!1}else if(We){if(pt){let de=ce(xe);t.texStorage2D(n.TEXTURE_2D,Te,Ge,de.width,de.height)}K&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Pe,He,xe)}else t.texImage2D(n.TEXTURE_2D,0,Ge,Pe,He,xe);g(E)&&m(oe),we.__version=ue.version,E.onUpdate&&E.onUpdate(E)}B.__version=E.version}function I(B,E,J){if(E.image.length!==6)return;let oe=V(B,E),he=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+J);let ue=i.get(he);if(he.version!==ue.__version||oe===!0){t.activeTexture(n.TEXTURE0+J);let we=ct.getPrimaries(ct.workingColorSpace),Me=E.colorSpace===Zi?null:ct.getPrimaries(E.colorSpace),Re=E.colorSpace===Zi||we===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let $e=E.isCompressedTexture||E.image[0].isCompressedTexture,xe=E.image[0]&&E.image[0].isDataTexture,Pe=[];for(let me=0;me<6;me++)!$e&&!xe?Pe[me]=x(E.image[me],!0,a.maxCubemapSize):Pe[me]=xe?E.image[me].image:E.image[me],Pe[me]=ge(E,Pe[me]);let He=Pe[0],Ge=r.convert(E.format,E.colorSpace),Ie=r.convert(E.type),Ke=_(E.internalFormat,Ge,Ie,E.colorSpace),We=E.isVideoTexture!==!0,pt=ue.__version===void 0||oe===!0,K=he.dataReady,Te=b(E,He);O(n.TEXTURE_CUBE_MAP,E);let de;if($e){We&&pt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Ke,He.width,He.height);for(let me=0;me<6;me++){de=Pe[me].mipmaps;for(let Ee=0;Ee<de.length;Ee++){let Ce=de[Ee];E.format!==Qn?Ge!==null?We?K&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ee,0,0,Ce.width,Ce.height,Ge,Ce.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ee,Ke,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ee,0,0,Ce.width,Ce.height,Ge,Ie,Ce.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ee,Ke,Ce.width,Ce.height,0,Ge,Ie,Ce.data)}}}else{if(de=E.mipmaps,We&&pt){de.length>0&&Te++;let me=ce(Pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Ke,me.width,me.height)}for(let me=0;me<6;me++)if(xe){We?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Pe[me].width,Pe[me].height,Ge,Ie,Pe[me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Ke,Pe[me].width,Pe[me].height,0,Ge,Ie,Pe[me].data);for(let Ee=0;Ee<de.length;Ee++){let tt=de[Ee].image[me].image;We?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ee+1,0,0,tt.width,tt.height,Ge,Ie,tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ee+1,Ke,tt.width,tt.height,0,Ge,Ie,tt.data)}}else{We?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ge,Ie,Pe[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Ke,Ge,Ie,Pe[me]);for(let Ee=0;Ee<de.length;Ee++){let Ce=de[Ee];We?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ee+1,0,0,Ge,Ie,Ce.image[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ee+1,Ke,Ge,Ie,Ce.image[me])}}}g(E)&&m(n.TEXTURE_CUBE_MAP),ue.__version=he.version,E.onUpdate&&E.onUpdate(E)}B.__version=E.version}function X(B,E,J,oe,he,ue){let we=r.convert(J.format,J.colorSpace),Me=r.convert(J.type),Re=_(J.internalFormat,we,Me,J.colorSpace);if(!i.get(E).__hasExternalTextures){let xe=Math.max(1,E.width>>ue),Pe=Math.max(1,E.height>>ue);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,ue,Re,xe,Pe,E.depth,0,we,Me,null):t.texImage2D(he,ue,Re,xe,Pe,0,we,Me,null)}t.bindFramebuffer(n.FRAMEBUFFER,B),$(E)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,he,i.get(J).__webglTexture,0,Y(E)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,he,i.get(J).__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(B,E,J){if(n.bindRenderbuffer(n.RENDERBUFFER,B),E.depthBuffer){let oe=E.depthTexture,he=oe&&oe.isDepthTexture?oe.type:null,ue=v(E.stencilBuffer,he),we=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=Y(E);$(E)?s.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me,ue,E.width,E.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,ue,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ue,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,B)}else{let oe=E.textures;for(let he=0;he<oe.length;he++){let ue=oe[he],we=r.convert(ue.format,ue.colorSpace),Me=r.convert(ue.type),Re=_(ue.internalFormat,we,Me,ue.colorSpace),$e=Y(E);J&&$(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,$e,Re,E.width,E.height):$(E)?s.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$e,Re,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Re,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ne(B,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,B),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),k(E.depthTexture,0);let oe=i.get(E.depthTexture).__webglTexture,he=Y(E);if(E.depthTexture.format===_r)$(E)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0);else if(E.depthTexture.format===Cr)$(E)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function pe(B){let E=i.get(B),J=B.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==B.depthTexture){let oe=B.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),oe){let he=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,oe.removeEventListener("dispose",he)};oe.addEventListener("dispose",he),E.__depthDisposeCallback=he}E.__boundDepthTexture=oe}if(B.depthTexture&&!E.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");ne(E.__webglFramebuffer,B)}else if(J){E.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[oe]),E.__webglDepthbuffer[oe]===void 0)E.__webglDepthbuffer[oe]=n.createRenderbuffer(),ae(E.__webglDepthbuffer[oe],B,!1);else{let he=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,ue)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ae(E.__webglDepthbuffer,B,!1);else{let oe=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(B,E,J){let oe=i.get(B);E!==void 0&&X(oe.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&pe(B)}function le(B){let E=B.texture,J=i.get(B),oe=i.get(E);B.addEventListener("dispose",S);let he=B.textures,ue=B.isWebGLCubeRenderTarget===!0,we=he.length>1;if(we||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=E.version,o.memory.textures++),ue){J.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer[Me]=[];for(let Re=0;Re<E.mipmaps.length;Re++)J.__webglFramebuffer[Me][Re]=n.createFramebuffer()}else J.__webglFramebuffer[Me]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){J.__webglFramebuffer=[];for(let Me=0;Me<E.mipmaps.length;Me++)J.__webglFramebuffer[Me]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(we)for(let Me=0,Re=he.length;Me<Re;Me++){let $e=i.get(he[Me]);$e.__webglTexture===void 0&&($e.__webglTexture=n.createTexture(),o.memory.textures++)}if(B.samples>0&&$(B)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Me=0;Me<he.length;Me++){let Re=he[Me];J.__webglColorRenderbuffer[Me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[Me]);let $e=r.convert(Re.format,Re.colorSpace),xe=r.convert(Re.type),Pe=_(Re.internalFormat,$e,xe,Re.colorSpace,B.isXRRenderTarget===!0),He=Y(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,He,Pe,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,J.__webglColorRenderbuffer[Me])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(J.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ue){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),O(n.TEXTURE_CUBE_MAP,E);for(let Me=0;Me<6;Me++)if(E.mipmaps&&E.mipmaps.length>0)for(let Re=0;Re<E.mipmaps.length;Re++)X(J.__webglFramebuffer[Me][Re],B,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Re);else X(J.__webglFramebuffer[Me],B,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);g(E)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let Me=0,Re=he.length;Me<Re;Me++){let $e=he[Me],xe=i.get($e);t.bindTexture(n.TEXTURE_2D,xe.__webglTexture),O(n.TEXTURE_2D,$e),X(J.__webglFramebuffer,B,$e,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,0),g($e)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let Me=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Me=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,oe.__webglTexture),O(Me,E),E.mipmaps&&E.mipmaps.length>0)for(let Re=0;Re<E.mipmaps.length;Re++)X(J.__webglFramebuffer[Re],B,E,n.COLOR_ATTACHMENT0,Me,Re);else X(J.__webglFramebuffer,B,E,n.COLOR_ATTACHMENT0,Me,0);g(E)&&m(Me),t.unbindTexture()}B.depthBuffer&&pe(B)}function Z(B){let E=B.textures;for(let J=0,oe=E.length;J<oe;J++){let he=E[J];if(g(he)){let ue=B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,we=i.get(he).__webglTexture;t.bindTexture(ue,we),m(ue),t.unbindTexture()}}}let j=[],L=[];function te(B){if(B.samples>0){if($(B)===!1){let E=B.textures,J=B.width,oe=B.height,he=n.COLOR_BUFFER_BIT,ue=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(B),Me=E.length>1;if(Me)for(let Re=0;Re<E.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Re=0;Re<E.length;Re++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),Me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[Re]);let $e=i.get(E[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$e,0)}n.blitFramebuffer(0,0,J,oe,0,0,J,oe,he,n.NEAREST),c===!0&&(j.length=0,L.length=0,j.push(n.COLOR_ATTACHMENT0+Re),B.depthBuffer&&B.resolveDepthBuffer===!1&&(j.push(ue),L.push(ue),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,j))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Me)for(let Re=0;Re<E.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,we.__webglColorRenderbuffer[Re]);let $e=i.get(E[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,$e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&c){let E=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Y(B){return Math.min(a.maxSamples,B.samples)}function $(B){let E=i.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ie(B){let E=o.render.frame;u.get(B)!==E&&(u.set(B,E),B.update())}function ge(B,E){let J=B.colorSpace,oe=B.format,he=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||J!==ea&&J!==Zi&&(ct.getTransfer(J)===mt?(oe!==Qn||he!==Ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),E}function ce(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(l.width=B.naturalWidth||B.width,l.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(l.width=B.displayWidth,l.height=B.displayHeight):(l.width=B.width,l.height=B.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=M,this.setTexture2D=k,this.setTexture2DArray=P,this.setTexture3D=C,this.setTextureCube=U,this.rebindTextures=fe,this.setupRenderTarget=le,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=X,this.useMultisampledRTT=$}function vb(n,e){function t(i,a=Zi){let r,o=ct.getTransfer(a);if(i===Ti)return n.UNSIGNED_BYTE;if(i===Rd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pd)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Tf)return n.BYTE;if(i===Cf)return n.SHORT;if(i===Ts)return n.UNSIGNED_SHORT;if(i===Cd)return n.INT;if(i===Pa)return n.UNSIGNED_INT;if(i===Ei)return n.FLOAT;if(i===zs)return n.HALF_FLOAT;if(i===Pf)return n.ALPHA;if(i===If)return n.RGB;if(i===Qn)return n.RGBA;if(i===Lf)return n.LUMINANCE;if(i===Df)return n.LUMINANCE_ALPHA;if(i===_r)return n.DEPTH_COMPONENT;if(i===Cr)return n.DEPTH_STENCIL;if(i===Nf)return n.RED;if(i===Id)return n.RED_INTEGER;if(i===Uf)return n.RG;if(i===Ld)return n.RG_INTEGER;if(i===Dd)return n.RGBA_INTEGER;if(i===jo||i===Yo||i===Zo||i===Jo)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mu||i===gu||i===xu||i===yu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===mu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vu||i===bu||i===_u)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===vu||i===bu)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===_u)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Mu||i===Su||i===wu||i===Eu||i===Au||i===Tu||i===Cu||i===Ru||i===Pu||i===Iu||i===Lu||i===Du||i===Nu||i===Uu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Mu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Su)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Eu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Au)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Tu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ru)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Iu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Du)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Uu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$o||i===zu||i===Fu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===$o)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zf||i===Ou||i===Bu||i===ku)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===$o)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ou)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ku)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Tr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var id=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},St=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},bb={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,r=null,o=null,s=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=u.position.distanceTo(h.position),d=.02,f=.005;l.inputState.pinching&&p>d+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=d-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));s!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&r!==null&&(a=r),a!==null&&(s.matrix.fromArray(a.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,a.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(a.linearVelocity)):s.hasLinearVelocity=!1,a.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(a.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(bb)))}return s!==null&&(s.visible=a!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new St;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},_b=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mb=`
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

}`,ad=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let a=new An,r=e.properties.get(a);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ci({vertexShader:_b,fragmentShader:Mb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new Tn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rd=class extends Qi{constructor(e,t){super();let i=this,a=null,r=1,o=null,s="local-floor",c=1,l=null,u=null,h=null,p=null,d=null,f=null,x=new ad,g=t.getContextAttributes(),m=null,_=null,v=[],b=[],R=new ve,S=null,w=new mn;w.layers.enable(1),w.viewport=new ht;let A=new mn;A.layers.enable(2),A.viewport=new ht;let T=[w,A],y=new id;y.layers.enable(1),y.layers.enable(2);let M=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(I){let X=v[I];return X===void 0&&(X=new ws,v[I]=X),X.getTargetRaySpace()},this.getControllerGrip=function(I){let X=v[I];return X===void 0&&(X=new ws,v[I]=X),X.getGripSpace()},this.getHand=function(I){let X=v[I];return X===void 0&&(X=new ws,v[I]=X),X.getHandSpace()};function F(I){let X=b.indexOf(I.inputSource);if(X===-1)return;let ae=v[X];ae!==void 0&&(ae.update(I.inputSource,I.frame,l||o),ae.dispatchEvent({type:I.type,data:I.inputSource}))}function k(){a.removeEventListener("select",F),a.removeEventListener("selectstart",F),a.removeEventListener("selectend",F),a.removeEventListener("squeeze",F),a.removeEventListener("squeezestart",F),a.removeEventListener("squeezeend",F),a.removeEventListener("end",k),a.removeEventListener("inputsourceschange",P);for(let I=0;I<v.length;I++){let X=b[I];X!==null&&(b[I]=null,v[I].disconnect(X))}M=null,N=null,x.reset(),e.setRenderTarget(m),d=null,p=null,h=null,a=null,_=null,W.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(I){r=I,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(I){s=I,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(I){l=I},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return h},this.getFrame=function(){return f},this.getSession=function(){return a},this.setSession=async function(I){if(a=I,a!==null){if(m=e.getRenderTarget(),a.addEventListener("select",F),a.addEventListener("selectstart",F),a.addEventListener("selectend",F),a.addEventListener("squeeze",F),a.addEventListener("squeezestart",F),a.addEventListener("squeezeend",F),a.addEventListener("end",k),a.addEventListener("inputsourceschange",P),g.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(R),a.renderState.layers===void 0){let X={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(a,t,X),a.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ci(d.framebufferWidth,d.framebufferHeight,{format:Qn,type:Ti,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let X=null,ae=null,ne=null;g.depth&&(ne=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=g.stencil?Cr:_r,ae=g.stencil?Tr:Pa);let pe={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};h=new XRWebGLBinding(a,t),p=h.createProjectionLayer(pe),a.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),_=new Ci(p.textureWidth,p.textureHeight,{format:Qn,type:Ti,depthTexture:new hl(p.textureWidth,p.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await a.requestReferenceSpace(s),W.setContext(a),W.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function P(I){for(let X=0;X<I.removed.length;X++){let ae=I.removed[X],ne=b.indexOf(ae);ne>=0&&(b[ne]=null,v[ne].disconnect(ae))}for(let X=0;X<I.added.length;X++){let ae=I.added[X],ne=b.indexOf(ae);if(ne===-1){for(let fe=0;fe<v.length;fe++)if(fe>=b.length){b.push(ae),ne=fe;break}else if(b[fe]===null){b[fe]=ae,ne=fe;break}if(ne===-1)break}let pe=v[ne];pe&&pe.connect(ae)}}let C=new q,U=new q;function G(I,X,ae){C.setFromMatrixPosition(X.matrixWorld),U.setFromMatrixPosition(ae.matrixWorld);let ne=C.distanceTo(U),pe=X.projectionMatrix.elements,fe=ae.projectionMatrix.elements,le=pe[14]/(pe[10]-1),Z=pe[14]/(pe[10]+1),j=(pe[9]+1)/pe[5],L=(pe[9]-1)/pe[5],te=(pe[8]-1)/pe[0],Y=(fe[8]+1)/fe[0],$=le*te,ie=le*Y,ge=ne/(-te+Y),ce=ge*-te;if(X.matrixWorld.decompose(I.position,I.quaternion,I.scale),I.translateX(ce),I.translateZ(ge),I.matrixWorld.compose(I.position,I.quaternion,I.scale),I.matrixWorldInverse.copy(I.matrixWorld).invert(),pe[10]===-1)I.projectionMatrix.copy(X.projectionMatrix),I.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let B=le+ge,E=Z+ge,J=$-ce,oe=ie+(ne-ce),he=j*Z/E*B,ue=L*Z/E*B;I.projectionMatrix.makePerspective(J,oe,he,ue,B,E),I.projectionMatrixInverse.copy(I.projectionMatrix).invert()}}function D(I,X){X===null?I.matrixWorld.copy(I.matrix):I.matrixWorld.multiplyMatrices(X.matrixWorld,I.matrix),I.matrixWorldInverse.copy(I.matrixWorld).invert()}this.updateCamera=function(I){if(a===null)return;let X=I.near,ae=I.far;x.texture!==null&&(x.depthNear>0&&(X=x.depthNear),x.depthFar>0&&(ae=x.depthFar)),y.near=A.near=w.near=X,y.far=A.far=w.far=ae,(M!==y.near||N!==y.far)&&(a.updateRenderState({depthNear:y.near,depthFar:y.far}),M=y.near,N=y.far);let ne=I.parent,pe=y.cameras;D(y,ne);for(let fe=0;fe<pe.length;fe++)D(pe[fe],ne);pe.length===2?G(y,w,A):y.projectionMatrix.copy(w.projectionMatrix),H(I,y,ne)};function H(I,X,ae){ae===null?I.matrix.copy(X.matrixWorld):(I.matrix.copy(ae.matrixWorld),I.matrix.invert(),I.matrix.multiply(X.matrixWorld)),I.matrix.decompose(I.position,I.quaternion,I.scale),I.updateMatrixWorld(!0),I.projectionMatrix.copy(X.projectionMatrix),I.projectionMatrixInverse.copy(X.projectionMatrixInverse),I.isPerspectiveCamera&&(I.fov=Hu*2*Math.atan(1/I.projectionMatrix.elements[5]),I.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(I){c=I,p!==null&&(p.fixedFoveation=I),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=I)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let O=null;function V(I,X){if(u=X.getViewerPose(l||o),f=X,u!==null){let ae=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let ne=!1;ae.length!==y.cameras.length&&(y.cameras.length=0,ne=!0);for(let fe=0;fe<ae.length;fe++){let le=ae[fe],Z=null;if(d!==null)Z=d.getViewport(le);else{let L=h.getViewSubImage(p,le);Z=L.viewport,fe===0&&(e.setRenderTargetTextures(_,L.colorTexture,p.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(_))}let j=T[fe];j===void 0&&(j=new mn,j.layers.enable(fe),j.viewport=new ht,T[fe]=j),j.matrix.fromArray(le.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(le.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Z.x,Z.y,Z.width,Z.height),fe===0&&(y.matrix.copy(j.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ne===!0&&y.cameras.push(j)}let pe=a.enabledFeatures;if(pe&&pe.includes("depth-sensing")){let fe=h.getDepthInformation(ae[0]);fe&&fe.isValid&&fe.texture&&x.init(e,fe,a.renderState)}}for(let ae=0;ae<v.length;ae++){let ne=b[ae],pe=v[ae];ne!==null&&pe!==void 0&&pe.update(ne,X,l||o)}O&&O(I,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),f=null}let W=new Hf;W.setAnimationLoop(V),this.setAnimationLoop=function(I){O=I},this.dispose=function(){}}},Ma=new li,Sb=new Ne;function wb(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Vf(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function a(g,m,_,v,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),p(g,m),m.isMeshPhysicalMaterial&&d(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),f(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&s(g,m)):m.isPointsMaterial?c(g,m,_,v):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Kt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Kt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),v=_.envMap,b=_.envMapRotation;v&&(g.envMap.value=v,Ma.copy(b),Ma.x*=-1,Ma.y*=-1,Ma.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ma.y*=-1,Ma.z*=-1),g.envMapRotation.value.setFromMatrix4(Sb.makeRotationFromEuler(Ma)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function s(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,_,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=v*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function p(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Kt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Eb(n,e,t,i){let a={},r={},o=[],s=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let b=v.program;i.uniformBlockBinding(_,b)}function l(_,v){let b=a[_.id];b===void 0&&(f(_),b=u(_),a[_.id]=b,_.addEventListener("dispose",g));let R=v.program;i.updateUBOMapping(_,R);let S=e.render.frame;r[_.id]!==S&&(p(_),r[_.id]=S)}function u(_){let v=h();_.__bindingPointIndex=v;let b=n.createBuffer(),R=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,R,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,b),b}function h(){for(let _=0;_<s;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let v=a[_.id],b=_.uniforms,R=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let S=0,w=b.length;S<w;S++){let A=Array.isArray(b[S])?b[S]:[b[S]];for(let T=0,y=A.length;T<y;T++){let M=A[T];if(d(M,S,T,R)===!0){let N=M.__offset,F=Array.isArray(M.value)?M.value:[M.value],k=0;for(let P=0;P<F.length;P++){let C=F[P],U=x(C);typeof C=="number"||typeof C=="boolean"?(M.__data[0]=C,n.bufferSubData(n.UNIFORM_BUFFER,N+k,M.__data)):C.isMatrix3?(M.__data[0]=C.elements[0],M.__data[1]=C.elements[1],M.__data[2]=C.elements[2],M.__data[3]=0,M.__data[4]=C.elements[3],M.__data[5]=C.elements[4],M.__data[6]=C.elements[5],M.__data[7]=0,M.__data[8]=C.elements[6],M.__data[9]=C.elements[7],M.__data[10]=C.elements[8],M.__data[11]=0):(C.toArray(M.__data,k),k+=U.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,v,b,R){let S=_.value,w=v+"_"+b;if(R[w]===void 0)return typeof S=="number"||typeof S=="boolean"?R[w]=S:R[w]=S.clone(),!0;{let A=R[w];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return R[w]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function f(_){let v=_.uniforms,b=0,R=16;for(let w=0,A=v.length;w<A;w++){let T=Array.isArray(v[w])?v[w]:[v[w]];for(let y=0,M=T.length;y<M;y++){let N=T[y],F=Array.isArray(N.value)?N.value:[N.value];for(let k=0,P=F.length;k<P;k++){let C=F[k],U=x(C),G=b%R,D=G%U.boundary,H=G+D;b+=D,H!==0&&R-H<U.storage&&(b+=R-H),N.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=b,b+=U.storage}}}let S=b%R;return S>0&&(b+=R-S),_.__size=b,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function g(_){let v=_.target;v.removeEventListener("dispose",g);let b=o.indexOf(v.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(a[v.id]),delete a[v.id],delete r[v.id]}function m(){for(let _ in a)n.deleteBuffer(a[_]);o=[],a={},r={}}return{bind:c,update:l,dispose:m}}var pl=class{constructor(e={}){let{canvas:t=Cg(),context:i=null,depth:a=!0,stencil:r=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let d=new Uint32Array(4),f=new Int32Array(4),x=null,g=null,m=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ln,this.toneMapping=$i,this.toneMappingExposure=1;let v=this,b=!1,R=0,S=0,w=null,A=-1,T=null,y=new ht,M=new ht,N=null,F=new Qe(0),k=0,P=t.width,C=t.height,U=1,G=null,D=null,H=new ht(0,0,P,C),O=new ht(0,0,P,C),V=!1,W=new Rs,I=!1,X=!1,ae=new Ne,ne=new Ne,pe=new q,fe=new ht,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Z=!1;function j(){return w===null?U:1}let L=i;function te(z,Q){return t.getContext(z,Q)}try{let z={alpha:!0,depth:a,stencil:r,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),L===null){let Q="webgl2";if(L=te(Q,z),L===null)throw te(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let Y,$,ie,ge,ce,B,E,J,oe,he,ue,we,Me,Re,$e,xe,Pe,He,Ge,Ie,Ke,We,pt,K;function Te(){Y=new Vv(L),Y.init(),We=new vb(L,Y),$=new Uv(L,Y,e,We),ie=new gb(L),$.reverseDepthBuffer&&ie.buffers.depth.setReversed(!0),ge=new Wv(L),ce=new ib,B=new yb(L,Y,ie,ce,$,We,ge),E=new Fv(v),J=new kv(v),oe=new $g(L),pt=new Dv(L,oe),he=new Hv(L,oe,ge,pt),ue=new Xv(L,he,oe,ge),Ge=new qv(L,$,B),xe=new zv(ce),we=new nb(v,E,J,Y,$,pt,xe),Me=new wb(v,ce),Re=new rb,$e=new db(Y),He=new Lv(v,E,J,ie,ue,p,c),Pe=new fb(v,ue,$),K=new Eb(L,ge,$,ie),Ie=new Nv(L,Y,ge),Ke=new Gv(L,Y,ge),ge.programs=we.programs,v.capabilities=$,v.extensions=Y,v.properties=ce,v.renderLists=Re,v.shadowMap=Pe,v.state=ie,v.info=ge}Te();let de=new rd(v,L);this.xr=de,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let z=Y.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=Y.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(z){z!==void 0&&(U=z,this.setSize(P,C,!1))},this.getSize=function(z){return z.set(P,C)},this.setSize=function(z,Q,re=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=z,C=Q,t.width=Math.floor(z*U),t.height=Math.floor(Q*U),re===!0&&(t.style.width=z+"px",t.style.height=Q+"px"),this.setViewport(0,0,z,Q)},this.getDrawingBufferSize=function(z){return z.set(P*U,C*U).floor()},this.setDrawingBufferSize=function(z,Q,re){P=z,C=Q,U=re,t.width=Math.floor(z*re),t.height=Math.floor(Q*re),this.setViewport(0,0,z,Q)},this.getCurrentViewport=function(z){return z.copy(y)},this.getViewport=function(z){return z.copy(H)},this.setViewport=function(z,Q,re,se){z.isVector4?H.set(z.x,z.y,z.z,z.w):H.set(z,Q,re,se),ie.viewport(y.copy(H).multiplyScalar(U).round())},this.getScissor=function(z){return z.copy(O)},this.setScissor=function(z,Q,re,se){z.isVector4?O.set(z.x,z.y,z.z,z.w):O.set(z,Q,re,se),ie.scissor(M.copy(O).multiplyScalar(U).round())},this.getScissorTest=function(){return V},this.setScissorTest=function(z){ie.setScissorTest(V=z)},this.setOpaqueSort=function(z){G=z},this.setTransparentSort=function(z){D=z},this.getClearColor=function(z){return z.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor.apply(He,arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha.apply(He,arguments)},this.clear=function(z=!0,Q=!0,re=!0){let se=0;if(z){let ee=!1;if(w!==null){let be=w.texture.format;ee=be===Dd||be===Ld||be===Id}if(ee){let be=w.texture.type,Ae=be===Ti||be===Pa||be===Ts||be===Tr||be===Rd||be===Pd,Le=He.getClearColor(),De=He.getClearAlpha(),Be=Le.r,ke=Le.g,Ue=Le.b;Ae?(d[0]=Be,d[1]=ke,d[2]=Ue,d[3]=De,L.clearBufferuiv(L.COLOR,0,d)):(f[0]=Be,f[1]=ke,f[2]=Ue,f[3]=De,L.clearBufferiv(L.COLOR,0,f))}else se|=L.COLOR_BUFFER_BIT}Q&&(se|=L.DEPTH_BUFFER_BIT,L.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),re&&(se|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Re.dispose(),$e.dispose(),ce.dispose(),E.dispose(),J.dispose(),ue.dispose(),pt.dispose(),K.dispose(),we.dispose(),de.dispose(),de.removeEventListener("sessionstart",xh),de.removeEventListener("sessionend",yh),da.stop()};function me(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let z=ge.autoReset,Q=Pe.enabled,re=Pe.autoUpdate,se=Pe.needsUpdate,ee=Pe.type;Te(),ge.autoReset=z,Pe.enabled=Q,Pe.autoUpdate=re,Pe.needsUpdate=se,Pe.type=ee}function Ce(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function tt(z){let Q=z.target;Q.removeEventListener("dispose",tt),Tt(Q)}function Tt(z){dn(z),ce.remove(z)}function dn(z){let Q=ce.get(z).programs;Q!==void 0&&(Q.forEach(function(re){we.releaseProgram(re)}),z.isShaderMaterial&&we.releaseShaderCache(z))}this.renderBufferDirect=function(z,Q,re,se,ee,be){Q===null&&(Q=le);let Ae=ee.isMesh&&ee.matrixWorld.determinant()<0,Le=i0(z,Q,re,se,ee);ie.setMaterial(se,Ae);let De=re.index,Be=1;if(se.wireframe===!0){if(De=he.getWireframeAttribute(re),De===void 0)return;Be=2}let ke=re.drawRange,Ue=re.attributes.position,dt=ke.start*Be,ft=(ke.start+ke.count)*Be;be!==null&&(dt=Math.max(dt,be.start*Be),ft=Math.min(ft,(be.start+be.count)*Be)),De!==null?(dt=Math.max(dt,0),ft=Math.min(ft,De.count)):Ue!=null&&(dt=Math.max(dt,0),ft=Math.min(ft,Ue.count));let _t=ft-dt;if(_t<0||_t===1/0)return;pt.setup(ee,se,Le,re,De);let Mn,st=Ie;if(De!==null&&(Mn=oe.get(De),st=Ke,st.setIndex(Mn)),ee.isMesh)se.wireframe===!0?(ie.setLineWidth(se.wireframeLinewidth*j()),st.setMode(L.LINES)):st.setMode(L.TRIANGLES);else if(ee.isLine){let ze=se.linewidth;ze===void 0&&(ze=1),ie.setLineWidth(ze*j()),ee.isLineSegments?st.setMode(L.LINES):ee.isLineLoop?st.setMode(L.LINE_LOOP):st.setMode(L.LINE_STRIP)}else ee.isPoints?st.setMode(L.POINTS):ee.isSprite&&st.setMode(L.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)st.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))st.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let ze=ee._multiDrawStarts,Ht=ee._multiDrawCounts,ot=ee._multiDrawCount,qn=De?oe.get(De).bytesPerElement:1,ja=ce.get(se).currentProgram.getUniforms();for(let Sn=0;Sn<ot;Sn++)ja.setValue(L,"_gl_DrawID",Sn),st.render(ze[Sn]/qn,Ht[Sn])}else if(ee.isInstancedMesh)st.renderInstances(dt,_t,ee.count);else if(re.isInstancedBufferGeometry){let ze=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ht=Math.min(re.instanceCount,ze);st.renderInstances(dt,_t,Ht)}else st.render(dt,_t)};function rt(z,Q,re){z.transparent===!0&&z.side===gn&&z.forceSinglePass===!1?(z.side=Kt,z.needsUpdate=!0,ao(z,Q,re),z.side=Ki,z.needsUpdate=!0,ao(z,Q,re),z.side=gn):ao(z,Q,re)}this.compile=function(z,Q,re=null){re===null&&(re=z),g=$e.get(re),g.init(Q),_.push(g),re.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Q.layers)&&(g.pushLight(ee),ee.castShadow&&g.pushShadow(ee))}),z!==re&&z.traverseVisible(function(ee){ee.isLight&&ee.layers.test(Q.layers)&&(g.pushLight(ee),ee.castShadow&&g.pushShadow(ee))}),g.setupLights();let se=new Set;return z.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let be=ee.material;if(be)if(Array.isArray(be))for(let Ae=0;Ae<be.length;Ae++){let Le=be[Ae];rt(Le,re,ee),se.add(Le)}else rt(be,re,ee),se.add(be)}),_.pop(),g=null,se},this.compileAsync=function(z,Q,re=null){let se=this.compile(z,Q,re);return new Promise(ee=>{function be(){if(se.forEach(function(Ae){ce.get(Ae).currentProgram.isReady()&&se.delete(Ae)}),se.size===0){ee(z);return}setTimeout(be,10)}Y.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let hn=null;function fi(z){hn&&hn(z)}function xh(){da.stop()}function yh(){da.start()}let da=new Hf;da.setAnimationLoop(fi),typeof self<"u"&&da.setContext(self),this.setAnimationLoop=function(z){hn=z,de.setAnimationLoop(z),z===null?da.stop():da.start()},de.addEventListener("sessionstart",xh),de.addEventListener("sessionend",yh),this.render=function(z,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(Q),Q=de.getCamera()),z.isScene===!0&&z.onBeforeRender(v,z,Q,w),g=$e.get(z,_.length),g.init(Q),_.push(g),ne.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),W.setFromProjectionMatrix(ne),X=this.localClippingEnabled,I=xe.init(this.clippingPlanes,X),x=Re.get(z,m.length),x.init(),m.push(x),de.enabled===!0&&de.isPresenting===!0){let be=v.xr.getDepthSensingMesh();be!==null&&Zl(be,Q,-1/0,v.sortObjects)}Zl(z,Q,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(G,D),Z=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Z&&He.addToRenderList(x,z),this.info.render.frame++,I===!0&&xe.beginShadows();let re=g.state.shadowsArray;Pe.render(re,z,Q),I===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=x.opaque,ee=x.transmissive;if(g.setupLights(),Q.isArrayCamera){let be=Q.cameras;if(ee.length>0)for(let Ae=0,Le=be.length;Ae<Le;Ae++){let De=be[Ae];bh(se,ee,z,De)}Z&&He.render(z);for(let Ae=0,Le=be.length;Ae<Le;Ae++){let De=be[Ae];vh(x,z,De,De.viewport)}}else ee.length>0&&bh(se,ee,z,Q),Z&&He.render(z),vh(x,z,Q);w!==null&&(B.updateMultisampleRenderTarget(w),B.updateRenderTargetMipmap(w)),z.isScene===!0&&z.onAfterRender(v,z,Q),pt.resetDefaultState(),A=-1,T=null,_.pop(),_.length>0?(g=_[_.length-1],I===!0&&xe.setGlobalState(v.clippingPlanes,g.state.camera)):g=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function Zl(z,Q,re,se){if(z.visible===!1)return;if(z.layers.test(Q.layers)){if(z.isGroup)re=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(Q);else if(z.isLight)g.pushLight(z),z.castShadow&&g.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||W.intersectsSprite(z)){se&&fe.setFromMatrixPosition(z.matrixWorld).applyMatrix4(ne);let Ae=ue.update(z),Le=z.material;Le.visible&&x.push(z,Ae,Le,re,fe.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||W.intersectsObject(z))){let Ae=ue.update(z),Le=z.material;if(se&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),fe.copy(z.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),fe.copy(Ae.boundingSphere.center)),fe.applyMatrix4(z.matrixWorld).applyMatrix4(ne)),Array.isArray(Le)){let De=Ae.groups;for(let Be=0,ke=De.length;Be<ke;Be++){let Ue=De[Be],dt=Le[Ue.materialIndex];dt&&dt.visible&&x.push(z,Ae,dt,re,fe.z,Ue)}}else Le.visible&&x.push(z,Ae,Le,re,fe.z,null)}}let be=z.children;for(let Ae=0,Le=be.length;Ae<Le;Ae++)Zl(be[Ae],Q,re,se)}function vh(z,Q,re,se){let ee=z.opaque,be=z.transmissive,Ae=z.transparent;g.setupLightsView(re),I===!0&&xe.setGlobalState(v.clippingPlanes,re),se&&ie.viewport(y.copy(se)),ee.length>0&&io(ee,Q,re),be.length>0&&io(be,Q,re),Ae.length>0&&io(Ae,Q,re),ie.buffers.depth.setTest(!0),ie.buffers.depth.setMask(!0),ie.buffers.color.setMask(!0),ie.setPolygonOffset(!1)}function bh(z,Q,re,se){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[se.id]===void 0&&(g.state.transmissionRenderTarget[se.id]=new Ci(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?zs:Ti,minFilter:Ca,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));let be=g.state.transmissionRenderTarget[se.id],Ae=se.viewport||y;be.setSize(Ae.z,Ae.w);let Le=v.getRenderTarget();v.setRenderTarget(be),v.getClearColor(F),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear(),Z&&He.render(re);let De=v.toneMapping;v.toneMapping=$i;let Be=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),g.setupLightsView(se),I===!0&&xe.setGlobalState(v.clippingPlanes,se),io(z,re,se),B.updateMultisampleRenderTarget(be),B.updateRenderTargetMipmap(be),Y.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Ue=0,dt=Q.length;Ue<dt;Ue++){let ft=Q[Ue],_t=ft.object,Mn=ft.geometry,st=ft.material,ze=ft.group;if(st.side===gn&&_t.layers.test(se.layers)){let Ht=st.side;st.side=Kt,st.needsUpdate=!0,_h(_t,re,se,Mn,st,ze),st.side=Ht,st.needsUpdate=!0,ke=!0}}ke===!0&&(B.updateMultisampleRenderTarget(be),B.updateRenderTargetMipmap(be))}v.setRenderTarget(Le),v.setClearColor(F,k),Be!==void 0&&(se.viewport=Be),v.toneMapping=De}function io(z,Q,re){let se=Q.isScene===!0?Q.overrideMaterial:null;for(let ee=0,be=z.length;ee<be;ee++){let Ae=z[ee],Le=Ae.object,De=Ae.geometry,Be=se===null?Ae.material:se,ke=Ae.group;Le.layers.test(re.layers)&&_h(Le,Q,re,De,Be,ke)}}function _h(z,Q,re,se,ee,be){z.onBeforeRender(v,Q,re,se,ee,be),z.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),ee.onBeforeRender(v,Q,re,se,z,be),ee.transparent===!0&&ee.side===gn&&ee.forceSinglePass===!1?(ee.side=Kt,ee.needsUpdate=!0,v.renderBufferDirect(re,Q,se,ee,z,be),ee.side=Ki,ee.needsUpdate=!0,v.renderBufferDirect(re,Q,se,ee,z,be),ee.side=gn):v.renderBufferDirect(re,Q,se,ee,z,be),z.onAfterRender(v,Q,re,se,ee,be)}function ao(z,Q,re){Q.isScene!==!0&&(Q=le);let se=ce.get(z),ee=g.state.lights,be=g.state.shadowsArray,Ae=ee.state.version,Le=we.getParameters(z,ee.state,be,Q,re),De=we.getProgramCacheKey(Le),Be=se.programs;se.environment=z.isMeshStandardMaterial?Q.environment:null,se.fog=Q.fog,se.envMap=(z.isMeshStandardMaterial?J:E).get(z.envMap||se.environment),se.envMapRotation=se.environment!==null&&z.envMap===null?Q.environmentRotation:z.envMapRotation,Be===void 0&&(z.addEventListener("dispose",tt),Be=new Map,se.programs=Be);let ke=Be.get(De);if(ke!==void 0){if(se.currentProgram===ke&&se.lightsStateVersion===Ae)return Sh(z,Le),ke}else Le.uniforms=we.getUniforms(z),z.onBeforeCompile(Le,v),ke=we.acquireProgram(Le,De),Be.set(De,ke),se.uniforms=Le.uniforms;let Ue=se.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(Ue.clippingPlanes=xe.uniform),Sh(z,Le),se.needsLights=r0(z),se.lightsStateVersion=Ae,se.needsLights&&(Ue.ambientLightColor.value=ee.state.ambient,Ue.lightProbe.value=ee.state.probe,Ue.directionalLights.value=ee.state.directional,Ue.directionalLightShadows.value=ee.state.directionalShadow,Ue.spotLights.value=ee.state.spot,Ue.spotLightShadows.value=ee.state.spotShadow,Ue.rectAreaLights.value=ee.state.rectArea,Ue.ltc_1.value=ee.state.rectAreaLTC1,Ue.ltc_2.value=ee.state.rectAreaLTC2,Ue.pointLights.value=ee.state.point,Ue.pointLightShadows.value=ee.state.pointShadow,Ue.hemisphereLights.value=ee.state.hemi,Ue.directionalShadowMap.value=ee.state.directionalShadowMap,Ue.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ue.spotShadowMap.value=ee.state.spotShadowMap,Ue.spotLightMatrix.value=ee.state.spotLightMatrix,Ue.spotLightMap.value=ee.state.spotLightMap,Ue.pointShadowMap.value=ee.state.pointShadowMap,Ue.pointShadowMatrix.value=ee.state.pointShadowMatrix),se.currentProgram=ke,se.uniformsList=null,ke}function Mh(z){if(z.uniformsList===null){let Q=z.currentProgram.getUniforms();z.uniformsList=Sr.seqWithValue(Q.seq,z.uniforms)}return z.uniformsList}function Sh(z,Q){let re=ce.get(z);re.outputColorSpace=Q.outputColorSpace,re.batching=Q.batching,re.batchingColor=Q.batchingColor,re.instancing=Q.instancing,re.instancingColor=Q.instancingColor,re.instancingMorph=Q.instancingMorph,re.skinning=Q.skinning,re.morphTargets=Q.morphTargets,re.morphNormals=Q.morphNormals,re.morphColors=Q.morphColors,re.morphTargetsCount=Q.morphTargetsCount,re.numClippingPlanes=Q.numClippingPlanes,re.numIntersection=Q.numClipIntersection,re.vertexAlphas=Q.vertexAlphas,re.vertexTangents=Q.vertexTangents,re.toneMapping=Q.toneMapping}function i0(z,Q,re,se,ee){Q.isScene!==!0&&(Q=le),B.resetTextureUnits();let be=Q.fog,Ae=se.isMeshStandardMaterial?Q.environment:null,Le=w===null?v.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:ea,De=(se.isMeshStandardMaterial?J:E).get(se.envMap||Ae),Be=se.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,ke=!!re.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),Ue=!!re.morphAttributes.position,dt=!!re.morphAttributes.normal,ft=!!re.morphAttributes.color,_t=$i;se.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(_t=v.toneMapping);let Mn=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,st=Mn!==void 0?Mn.length:0,ze=ce.get(se),Ht=g.state.lights;if(I===!0&&(X===!0||z!==T)){let Dn=z===T&&se.id===A;xe.setState(se,z,Dn)}let ot=!1;se.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Ht.state.version||ze.outputColorSpace!==Le||ee.isBatchedMesh&&ze.batching===!1||!ee.isBatchedMesh&&ze.batching===!0||ee.isBatchedMesh&&ze.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&ze.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&ze.instancing===!1||!ee.isInstancedMesh&&ze.instancing===!0||ee.isSkinnedMesh&&ze.skinning===!1||!ee.isSkinnedMesh&&ze.skinning===!0||ee.isInstancedMesh&&ze.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&ze.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&ze.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&ze.instancingMorph===!1&&ee.morphTexture!==null||ze.envMap!==De||se.fog===!0&&ze.fog!==be||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==xe.numPlanes||ze.numIntersection!==xe.numIntersection)||ze.vertexAlphas!==Be||ze.vertexTangents!==ke||ze.morphTargets!==Ue||ze.morphNormals!==dt||ze.morphColors!==ft||ze.toneMapping!==_t||ze.morphTargetsCount!==st)&&(ot=!0):(ot=!0,ze.__version=se.version);let qn=ze.currentProgram;ot===!0&&(qn=ao(se,Q,ee));let ja=!1,Sn=!1,Jl=!1,Mt=qn.getUniforms(),Fi=ze.uniforms;if(ie.useProgram(qn.program)&&(ja=!0,Sn=!0,Jl=!0),se.id!==A&&(A=se.id,Sn=!0),ja||T!==z){$.reverseDepthBuffer?(ae.copy(z.projectionMatrix),Pg(ae),Ig(ae),Mt.setValue(L,"projectionMatrix",ae)):Mt.setValue(L,"projectionMatrix",z.projectionMatrix),Mt.setValue(L,"viewMatrix",z.matrixWorldInverse);let Dn=Mt.map.cameraPosition;Dn!==void 0&&Dn.setValue(L,pe.setFromMatrixPosition(z.matrixWorld)),$.logarithmicDepthBuffer&&Mt.setValue(L,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Mt.setValue(L,"isOrthographic",z.isOrthographicCamera===!0),T!==z&&(T=z,Sn=!0,Jl=!0)}if(ee.isSkinnedMesh){Mt.setOptional(L,ee,"bindMatrix"),Mt.setOptional(L,ee,"bindMatrixInverse");let Dn=ee.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Mt.setValue(L,"boneTexture",Dn.boneTexture,B))}ee.isBatchedMesh&&(Mt.setOptional(L,ee,"batchingTexture"),Mt.setValue(L,"batchingTexture",ee._matricesTexture,B),Mt.setOptional(L,ee,"batchingIdTexture"),Mt.setValue(L,"batchingIdTexture",ee._indirectTexture,B),Mt.setOptional(L,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Mt.setValue(L,"batchingColorTexture",ee._colorsTexture,B));let $l=re.morphAttributes;if(($l.position!==void 0||$l.normal!==void 0||$l.color!==void 0)&&Ge.update(ee,re,qn),(Sn||ze.receiveShadow!==ee.receiveShadow)&&(ze.receiveShadow=ee.receiveShadow,Mt.setValue(L,"receiveShadow",ee.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(Fi.envMap.value=De,Fi.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&Q.environment!==null&&(Fi.envMapIntensity.value=Q.environmentIntensity),Sn&&(Mt.setValue(L,"toneMappingExposure",v.toneMappingExposure),ze.needsLights&&a0(Fi,Jl),be&&se.fog===!0&&Me.refreshFogUniforms(Fi,be),Me.refreshMaterialUniforms(Fi,se,U,C,g.state.transmissionRenderTarget[z.id]),Sr.upload(L,Mh(ze),Fi,B)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Sr.upload(L,Mh(ze),Fi,B),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Mt.setValue(L,"center",ee.center),Mt.setValue(L,"modelViewMatrix",ee.modelViewMatrix),Mt.setValue(L,"normalMatrix",ee.normalMatrix),Mt.setValue(L,"modelMatrix",ee.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let Dn=se.uniformsGroups;for(let Kl=0,s0=Dn.length;Kl<s0;Kl++){let wh=Dn[Kl];K.update(wh,qn),K.bind(wh,qn)}}return qn}function a0(z,Q){z.ambientLightColor.needsUpdate=Q,z.lightProbe.needsUpdate=Q,z.directionalLights.needsUpdate=Q,z.directionalLightShadows.needsUpdate=Q,z.pointLights.needsUpdate=Q,z.pointLightShadows.needsUpdate=Q,z.spotLights.needsUpdate=Q,z.spotLightShadows.needsUpdate=Q,z.rectAreaLights.needsUpdate=Q,z.hemisphereLights.needsUpdate=Q}function r0(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(z,Q,re){ce.get(z.texture).__webglTexture=Q,ce.get(z.depthTexture).__webglTexture=re;let se=ce.get(z);se.__hasExternalTextures=!0,se.__autoAllocateDepthBuffer=re===void 0,se.__autoAllocateDepthBuffer||Y.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(z,Q){let re=ce.get(z);re.__webglFramebuffer=Q,re.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(z,Q=0,re=0){w=z,R=Q,S=re;let se=!0,ee=null,be=!1,Ae=!1;if(z){let De=ce.get(z);if(De.__useDefaultFramebuffer!==void 0)ie.bindFramebuffer(L.FRAMEBUFFER,null),se=!1;else if(De.__webglFramebuffer===void 0)B.setupRenderTarget(z);else if(De.__hasExternalTextures)B.rebindTextures(z,ce.get(z.texture).__webglTexture,ce.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let Ue=z.depthTexture;if(De.__boundDepthTexture!==Ue){if(Ue!==null&&ce.has(Ue)&&(z.width!==Ue.image.width||z.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(z)}}let Be=z.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ae=!0);let ke=ce.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(ke[Q])?ee=ke[Q][re]:ee=ke[Q],be=!0):z.samples>0&&B.useMultisampledRTT(z)===!1?ee=ce.get(z).__webglMultisampledFramebuffer:Array.isArray(ke)?ee=ke[re]:ee=ke,y.copy(z.viewport),M.copy(z.scissor),N=z.scissorTest}else y.copy(H).multiplyScalar(U).floor(),M.copy(O).multiplyScalar(U).floor(),N=V;if(ie.bindFramebuffer(L.FRAMEBUFFER,ee)&&se&&ie.drawBuffers(z,ee),ie.viewport(y),ie.scissor(M),ie.setScissorTest(N),be){let De=ce.get(z.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+Q,De.__webglTexture,re)}else if(Ae){let De=ce.get(z.texture),Be=Q||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,De.__webglTexture,re||0,Be)}A=-1},this.readRenderTargetPixels=function(z,Q,re,se,ee,be,Ae){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=ce.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le){ie.bindFramebuffer(L.FRAMEBUFFER,Le);try{let De=z.texture,Be=De.format,ke=De.type;if(!$.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=z.width-se&&re>=0&&re<=z.height-ee&&L.readPixels(Q,re,se,ee,We.convert(Be),We.convert(ke),be)}finally{let De=w!==null?ce.get(w).__webglFramebuffer:null;ie.bindFramebuffer(L.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(z,Q,re,se,ee,be,Ae){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=ce.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le){let De=z.texture,Be=De.format,ke=De.type;if(!$.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=z.width-se&&re>=0&&re<=z.height-ee){ie.bindFramebuffer(L.FRAMEBUFFER,Le);let Ue=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ue),L.bufferData(L.PIXEL_PACK_BUFFER,be.byteLength,L.STREAM_READ),L.readPixels(Q,re,se,ee,We.convert(Be),We.convert(ke),0);let dt=w!==null?ce.get(w).__webglFramebuffer:null;ie.bindFramebuffer(L.FRAMEBUFFER,dt);let ft=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Rg(L,ft,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ue),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,be),L.deleteBuffer(Ue),L.deleteSync(ft),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(z,Q=null,re=0){z.isTexture!==!0&&(Ko("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,z=arguments[1]);let se=Math.pow(2,-re),ee=Math.floor(z.image.width*se),be=Math.floor(z.image.height*se),Ae=Q!==null?Q.x:0,Le=Q!==null?Q.y:0;B.setTexture2D(z,0),L.copyTexSubImage2D(L.TEXTURE_2D,re,0,0,Ae,Le,ee,be),ie.unbindTexture()},this.copyTextureToTexture=function(z,Q,re=null,se=null,ee=0){z.isTexture!==!0&&(Ko("WebGLRenderer: copyTextureToTexture function signature has changed."),se=arguments[0]||null,z=arguments[1],Q=arguments[2],ee=arguments[3]||0,re=null);let be,Ae,Le,De,Be,ke;re!==null?(be=re.max.x-re.min.x,Ae=re.max.y-re.min.y,Le=re.min.x,De=re.min.y):(be=z.image.width,Ae=z.image.height,Le=0,De=0),se!==null?(Be=se.x,ke=se.y):(Be=0,ke=0);let Ue=We.convert(Q.format),dt=We.convert(Q.type);B.setTexture2D(Q,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Q.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Q.unpackAlignment);let ft=L.getParameter(L.UNPACK_ROW_LENGTH),_t=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Mn=L.getParameter(L.UNPACK_SKIP_PIXELS),st=L.getParameter(L.UNPACK_SKIP_ROWS),ze=L.getParameter(L.UNPACK_SKIP_IMAGES),Ht=z.isCompressedTexture?z.mipmaps[ee]:z.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,Ht.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ht.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Le),L.pixelStorei(L.UNPACK_SKIP_ROWS,De),z.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ee,Be,ke,be,Ae,Ue,dt,Ht.data):z.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ee,Be,ke,Ht.width,Ht.height,Ue,Ht.data):L.texSubImage2D(L.TEXTURE_2D,ee,Be,ke,be,Ae,Ue,dt,Ht),L.pixelStorei(L.UNPACK_ROW_LENGTH,ft),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_t),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Mn),L.pixelStorei(L.UNPACK_SKIP_ROWS,st),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ze),ee===0&&Q.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),ie.unbindTexture()},this.copyTextureToTexture3D=function(z,Q,re=null,se=null,ee=0){z.isTexture!==!0&&(Ko("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,se=arguments[1]||null,z=arguments[2],Q=arguments[3],ee=arguments[4]||0);let be,Ae,Le,De,Be,ke,Ue,dt,ft,_t=z.isCompressedTexture?z.mipmaps[ee]:z.image;re!==null?(be=re.max.x-re.min.x,Ae=re.max.y-re.min.y,Le=re.max.z-re.min.z,De=re.min.x,Be=re.min.y,ke=re.min.z):(be=_t.width,Ae=_t.height,Le=_t.depth,De=0,Be=0,ke=0),se!==null?(Ue=se.x,dt=se.y,ft=se.z):(Ue=0,dt=0,ft=0);let Mn=We.convert(Q.format),st=We.convert(Q.type),ze;if(Q.isData3DTexture)B.setTexture3D(Q,0),ze=L.TEXTURE_3D;else if(Q.isDataArrayTexture||Q.isCompressedArrayTexture)B.setTexture2DArray(Q,0),ze=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Q.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Q.unpackAlignment);let Ht=L.getParameter(L.UNPACK_ROW_LENGTH),ot=L.getParameter(L.UNPACK_IMAGE_HEIGHT),qn=L.getParameter(L.UNPACK_SKIP_PIXELS),ja=L.getParameter(L.UNPACK_SKIP_ROWS),Sn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,_t.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_t.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,De),L.pixelStorei(L.UNPACK_SKIP_ROWS,Be),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ke),z.isDataTexture||z.isData3DTexture?L.texSubImage3D(ze,ee,Ue,dt,ft,be,Ae,Le,Mn,st,_t.data):Q.isCompressedArrayTexture?L.compressedTexSubImage3D(ze,ee,Ue,dt,ft,be,Ae,Le,Mn,_t.data):L.texSubImage3D(ze,ee,Ue,dt,ft,be,Ae,Le,Mn,st,_t),L.pixelStorei(L.UNPACK_ROW_LENGTH,Ht),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ot),L.pixelStorei(L.UNPACK_SKIP_PIXELS,qn),L.pixelStorei(L.UNPACK_SKIP_ROWS,ja),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Sn),ee===0&&Q.generateMipmaps&&L.generateMipmap(ze),ie.unbindTexture()},this.initRenderTarget=function(z){ce.get(z).__webglFramebuffer===void 0&&B.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?B.setTextureCube(z,0):z.isData3DTexture?B.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?B.setTexture2DArray(z,0):B.setTexture2D(z,0),ie.unbindTexture()},this.resetState=function(){R=0,S=0,w=null,ie.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Nd?"display-p3":"srgb",t.unpackColorSpace=ct.workingColorSpace===wl?"display-p3":"srgb"}};var Lr=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var La=class extends An{constructor(e,t,i,a,r,o,s,c,l){super(e,t,i,a,r,o,s,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,a=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(a),t.push(r),a=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),a=0,r=i.length,o;t?o=t:o=e*i[r-1];let s=0,c=r-1,l;for(;s<=c;)if(a=Math.floor(s+(c-s)/2),l=i[a]-o,l<0)s=a+1;else if(l>0)c=a-1;else{c=a;break}if(a=c,i[a]===o)return a/(r-1);let u=i[a],p=i[a+1]-u,d=(o-u)/p;return(a+d)/(r-1)}getTangent(e,t){let a=e-1e-4,r=e+1e-4;a<0&&(a=0),r>1&&(r=1);let o=this.getPoint(a),s=this.getPoint(r),c=t||(o.isVector2?new ve:new q);return c.copy(s).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new q,a=[],r=[],o=[],s=new q,c=new Ne;for(let d=0;d<=e;d++){let f=d/e;a[d]=this.getTangentAt(f,new q)}r[0]=new q,o[0]=new q;let l=Number.MAX_VALUE,u=Math.abs(a[0].x),h=Math.abs(a[0].y),p=Math.abs(a[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),p<=l&&i.set(0,0,1),s.crossVectors(a[0],i).normalize(),r[0].crossVectors(a[0],s),o[0].crossVectors(a[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),s.crossVectors(a[d-1],a[d]),s.length()>Number.EPSILON){s.normalize();let f=Math.acos(Wt(a[d-1].dot(a[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(s,f))}o[d].crossVectors(a[d],r[d])}if(t===!0){let d=Math.acos(Wt(r[0].dot(r[e]),-1,1));d/=e,a[0].dot(s.crossVectors(r[0],r[e]))>0&&(d=-d);for(let f=1;f<=e;f++)r[f].applyMatrix4(c.makeRotationAxis(a[f],d*f)),o[f].crossVectors(a[f],r[f])}return{tangents:a,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ps=class extends kn{constructor(e=0,t=0,i=1,a=1,r=0,o=Math.PI*2,s=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=a,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=s,this.aRotation=c}getPoint(e,t=new ve){let i=t,a=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=a;for(;r>a;)r-=a;r<Number.EPSILON&&(o?r=0:r=a),this.aClockwise===!0&&!o&&(r===a?r=-a:r=r-a);let s=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=c-this.aX,d=l-this.aY;c=p*u-d*h+this.aX,l=p*h+d*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sd=class extends Ps{constructor(e,t,i,a,r,o){super(e,t,i,i,a,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function zd(){let n=0,e=0,t=0,i=0;function a(r,o,s,c){n=r,e=s,t=-3*r+3*o-2*s-c,i=2*r-2*o+s+c}return{initCatmullRom:function(r,o,s,c,l){a(o,s,l*(s-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,s,c,l,u,h){let p=(o-r)/l-(s-r)/(l+u)+(s-o)/u,d=(s-o)/u-(c-o)/(u+h)+(c-s)/h;p*=u,d*=u,a(o,s,p,d)},calc:function(r){let o=r*r,s=o*r;return n+e*r+t*o+i*s}}}var Go=new q,$c=new zd,Kc=new zd,Qc=new zd,Da=class extends kn{constructor(e=[],t=!1,i="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=a}getPoint(e,t=new q){let i=t,a=this.points,r=a.length,o=(r-(this.closed?0:1))*e,s=Math.floor(o),c=o-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/r)+1)*r:c===0&&s===r-1&&(s=r-2,c=1);let l,u;this.closed||s>0?l=a[(s-1)%r]:(Go.subVectors(a[0],a[1]).add(a[0]),l=Go);let h=a[s%r],p=a[(s+1)%r];if(this.closed||s+2<r?u=a[(s+2)%r]:(Go.subVectors(a[r-1],a[r-2]).add(a[r-1]),u=Go),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(p),d),g=Math.pow(p.distanceToSquared(u),d);x<1e-4&&(x=1),f<1e-4&&(f=x),g<1e-4&&(g=x),$c.initNonuniformCatmullRom(l.x,h.x,p.x,u.x,f,x,g),Kc.initNonuniformCatmullRom(l.y,h.y,p.y,u.y,f,x,g),Qc.initNonuniformCatmullRom(l.z,h.z,p.z,u.z,f,x,g)}else this.curveType==="catmullrom"&&($c.initCatmullRom(l.x,h.x,p.x,u.x,this.tension),Kc.initCatmullRom(l.y,h.y,p.y,u.y,this.tension),Qc.initCatmullRom(l.z,h.z,p.z,u.z,this.tension));return i.set($c.calc(c),Kc.calc(c),Qc.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(new q().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xf(n,e,t,i,a){let r=(i-e)*.5,o=(a-t)*.5,s=n*n,c=n*s;return(2*t-2*i+r+o)*c+(-3*t+3*i-2*r-o)*s+r*n+t}function Ab(n,e){let t=1-n;return t*t*e}function Tb(n,e){return 2*(1-n)*n*e}function Cb(n,e){return n*n*e}function Es(n,e,t,i){return Ab(n,e)+Tb(n,t)+Cb(n,i)}function Rb(n,e){let t=1-n;return t*t*t*e}function Pb(n,e){let t=1-n;return 3*t*t*n*e}function Ib(n,e){return 3*(1-n)*n*n*e}function Lb(n,e){return n*n*n*e}function As(n,e,t,i,a){return Rb(n,e)+Pb(n,t)+Ib(n,i)+Lb(n,a)}var fl=class extends kn{constructor(e=new ve,t=new ve,i=new ve,a=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=a}getPoint(e,t=new ve){let i=t,a=this.v0,r=this.v1,o=this.v2,s=this.v3;return i.set(As(e,a.x,r.x,o.x,s.x),As(e,a.y,r.y,o.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},od=class extends kn{constructor(e=new q,t=new q,i=new q,a=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=a}getPoint(e,t=new q){let i=t,a=this.v0,r=this.v1,o=this.v2,s=this.v3;return i.set(As(e,a.x,r.x,o.x,s.x),As(e,a.y,r.y,o.y,s.y),As(e,a.z,r.z,o.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ml=class extends kn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ld=class extends kn{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends kn{constructor(e=new ve,t=new ve,i=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ve){let i=t,a=this.v0,r=this.v1,o=this.v2;return i.set(Es(e,a.x,r.x,o.x),Es(e,a.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cd=class extends kn{constructor(e=new q,t=new q,i=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new q){let i=t,a=this.v0,r=this.v1,o=this.v2;return i.set(Es(e,a.x,r.x,o.x),Es(e,a.y,r.y,o.y),Es(e,a.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let i=t,a=this.points,r=(a.length-1)*e,o=Math.floor(r),s=r-o,c=a[o===0?o:o-1],l=a[o],u=a[o>a.length-2?a.length-1:o+1],h=a[o>a.length-3?a.length-1:o+2];return i.set(xf(s,c.x,l.x,u.x,h.x),xf(s,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(new ve().fromArray(a))}return this}},ud=Object.freeze({__proto__:null,ArcCurve:sd,CatmullRomCurve3:Da,CubicBezierCurve:fl,CubicBezierCurve3:od,EllipseCurve:Ps,LineCurve:ml,LineCurve3:ld,QuadraticBezierCurve:gl,QuadraticBezierCurve3:cd,SplineCurve:xl}),dd=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ud[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),a=this.getCurveLengths(),r=0;for(;r<a.length;){if(a[r]>=i){let o=a[r]-i,s=this.curves[r],c=s.getLength(),l=c===0?0:1-o/c;return s.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,a=this.curves.length;i<a;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let a=0,r=this.curves;a<r.length;a++){let o=r[a],s=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(s);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let a=e.curves[t];this.curves.push(a.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let a=this.curves[t];e.curves.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let a=e.curves[t];this.curves.push(new ud[a.type]().fromJSON(a))}return this}},Dr=class extends dd{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ml(this.currentPoint.clone(),new ve(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,a){let r=new gl(this.currentPoint.clone(),new ve(e,t),new ve(i,a));return this.curves.push(r),this.currentPoint.set(i,a),this}bezierCurveTo(e,t,i,a,r,o){let s=new fl(this.currentPoint.clone(),new ve(e,t),new ve(i,a),new ve(r,o));return this.curves.push(s),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new xl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,a,r,o){let s=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+s,t+c,i,a,r,o),this}absarc(e,t,i,a,r,o){return this.absellipse(e,t,i,i,a,r,o),this}ellipse(e,t,i,a,r,o,s,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,a,r,o,s,c),this}absellipse(e,t,i,a,r,o,s,c){let l=new Ps(e,t,i,a,r,o,s,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Nr=class n extends wt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,i=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:a},t=Math.floor(t),a=Wt(a,0,Math.PI*2);let r=[],o=[],s=[],c=[],l=[],u=1/t,h=new q,p=new ve,d=new q,f=new q,x=new q,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-g,d.z=m*0,f.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(f)}for(let _=0;_<=t;_++){let v=i+_*u*a,b=Math.sin(v),R=Math.cos(v);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*b,h.y=e[S].y,h.z=e[S].x*R,o.push(h.x,h.y,h.z),p.x=_/t,p.y=S/(e.length-1),s.push(p.x,p.y);let w=c[3*S+0]*b,A=c[3*S+1],T=c[3*S+0]*R;l.push(w,A,T)}}for(let _=0;_<t;_++)for(let v=0;v<e.length-1;v++){let b=v+_*e.length,R=b,S=b+e.length,w=b+e.length+1,A=b+1;r.push(R,S,A),r.push(w,A,S)}this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("uv",new it(s,2)),this.setAttribute("normal",new it(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Ur=class n extends wt{constructor(e=1,t=1,i=1,a=32,r=1,o=!1,s=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:a,heightSegments:r,openEnded:o,thetaStart:s,thetaLength:c};let l=this;a=Math.floor(a),r=Math.floor(r);let u=[],h=[],p=[],d=[],f=0,x=[],g=i/2,m=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new it(h,3)),this.setAttribute("normal",new it(p,3)),this.setAttribute("uv",new it(d,2));function _(){let b=new q,R=new q,S=0,w=(t-e)/i;for(let A=0;A<=r;A++){let T=[],y=A/r,M=y*(t-e)+e;for(let N=0;N<=a;N++){let F=N/a,k=F*c+s,P=Math.sin(k),C=Math.cos(k);R.x=M*P,R.y=-y*i+g,R.z=M*C,h.push(R.x,R.y,R.z),b.set(P,w,C).normalize(),p.push(b.x,b.y,b.z),d.push(F,1-y),T.push(f++)}x.push(T)}for(let A=0;A<a;A++)for(let T=0;T<r;T++){let y=x[T][A],M=x[T+1][A],N=x[T+1][A+1],F=x[T][A+1];e>0&&(u.push(y,M,F),S+=3),t>0&&(u.push(M,N,F),S+=3)}l.addGroup(m,S,0),m+=S}function v(b){let R=f,S=new ve,w=new q,A=0,T=b===!0?e:t,y=b===!0?1:-1;for(let N=1;N<=a;N++)h.push(0,g*y,0),p.push(0,y,0),d.push(.5,.5),f++;let M=f;for(let N=0;N<=a;N++){let k=N/a*c+s,P=Math.cos(k),C=Math.sin(k);w.x=T*C,w.y=g*y,w.z=T*P,h.push(w.x,w.y,w.z),p.push(0,y,0),S.x=P*.5+.5,S.y=C*.5*y+.5,d.push(S.x,S.y),f++}for(let N=0;N<a;N++){let F=R+N,k=M+N;b===!0?u.push(k,k+1,F):u.push(k+1,k,F),A+=3}l.addGroup(m,A,b===!0?1:2),m+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Is=class extends Dr{constructor(e){super(e),this.uuid=Br(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,a=this.holes.length;i<a;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let a=e.holes[t];this.holes.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let a=this.holes[t];e.holes.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let a=e.holes[t];this.holes.push(new Dr().fromJSON(a))}return this}},Db={triangulate:function(n,e,t=2){let i=e&&e.length,a=i?e[0]*t:n.length,r=jf(n,0,a,t,!0),o=[];if(!r||r.next===r.prev)return o;let s,c,l,u,h,p,d;if(i&&(r=Ob(n,e,r,t)),n.length>80*t){s=l=n[0],c=u=n[1];for(let f=t;f<a;f+=t)h=n[f],p=n[f+1],h<s&&(s=h),p<c&&(c=p),h>l&&(l=h),p>u&&(u=p);d=Math.max(l-s,u-c),d=d!==0?32767/d:0}return Ls(r,o,t,s,c,d,0),o}};function jf(n,e,t,i,a){let r,o;if(a===Zb(n,e,t,i)>0)for(r=e;r<t;r+=i)o=yf(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=yf(r,n[r],n[r+1],o);return o&&Al(o,o.next)&&(Ns(o),o=o.next),o}function Na(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Al(t,t.next)||bt(t.prev,t,t.next)===0)){if(Ns(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ls(n,e,t,i,a,r,o){if(!n)return;!o&&r&&Gb(n,i,a,r);let s=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?Ub(n,i,a,r):Nb(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Ns(n),n=l.next,s=l.next;continue}if(n=l,n===s){o?o===1?(n=zb(Na(n),e,t),Ls(n,e,t,i,a,r,2)):o===2&&Fb(n,e,t,i,a,r):Ls(Na(n),e,t,i,a,r,1);break}}}function Nb(n){let e=n.prev,t=n,i=n.next;if(bt(e,t,i)>=0)return!1;let a=e.x,r=t.x,o=i.x,s=e.y,c=t.y,l=i.y,u=a<r?a<o?a:o:r<o?r:o,h=s<c?s<l?s:l:c<l?c:l,p=a>r?a>o?a:o:r>o?r:o,d=s>c?s>l?s:l:c>l?c:l,f=i.next;for(;f!==e;){if(f.x>=u&&f.x<=p&&f.y>=h&&f.y<=d&&vr(a,s,r,c,o,l,f.x,f.y)&&bt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Ub(n,e,t,i){let a=n.prev,r=n,o=n.next;if(bt(a,r,o)>=0)return!1;let s=a.x,c=r.x,l=o.x,u=a.y,h=r.y,p=o.y,d=s<c?s<l?s:l:c<l?c:l,f=u<h?u<p?u:p:h<p?h:p,x=s>c?s>l?s:l:c>l?c:l,g=u>h?u>p?u:p:h>p?h:p,m=hd(d,f,e,t,i),_=hd(x,g,e,t,i),v=n.prevZ,b=n.nextZ;for(;v&&v.z>=m&&b&&b.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=f&&v.y<=g&&v!==a&&v!==o&&vr(s,u,c,h,l,p,v.x,v.y)&&bt(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=d&&b.x<=x&&b.y>=f&&b.y<=g&&b!==a&&b!==o&&vr(s,u,c,h,l,p,b.x,b.y)&&bt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=x&&v.y>=f&&v.y<=g&&v!==a&&v!==o&&vr(s,u,c,h,l,p,v.x,v.y)&&bt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=_;){if(b.x>=d&&b.x<=x&&b.y>=f&&b.y<=g&&b!==a&&b!==o&&vr(s,u,c,h,l,p,b.x,b.y)&&bt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function zb(n,e,t){let i=n;do{let a=i.prev,r=i.next.next;!Al(a,r)&&Yf(a,i,i.next,r)&&Ds(a,r)&&Ds(r,a)&&(e.push(a.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Ns(i),Ns(i.next),i=n=r),i=i.next}while(i!==n);return Na(i)}function Fb(n,e,t,i,a,r){let o=n;do{let s=o.next.next;for(;s!==o.prev;){if(o.i!==s.i&&Xb(o,s)){let c=Zf(o,s);o=Na(o,o.next),c=Na(c,c.next),Ls(o,e,t,i,a,r,0),Ls(c,e,t,i,a,r,0);return}s=s.next}o=o.next}while(o!==n)}function Ob(n,e,t,i){let a=[],r,o,s,c,l;for(r=0,o=e.length;r<o;r++)s=e[r]*i,c=r<o-1?e[r+1]*i:n.length,l=jf(n,s,c,i,!1),l===l.next&&(l.steiner=!0),a.push(qb(l));for(a.sort(Bb),r=0;r<a.length;r++)t=kb(a[r],t);return t}function Bb(n,e){return n.x-e.x}function kb(n,e){let t=Vb(n,e);if(!t)return e;let i=Zf(t,n);return Na(i,i.next),Na(t,t.next)}function Vb(n,e){let t=e,i=-1/0,a,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let p=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=r&&p>i&&(i=p,a=t.x<t.next.x?t:t.next,p===r))return a}t=t.next}while(t!==e);if(!a)return null;let s=a,c=a.x,l=a.y,u=1/0,h;t=a;do r>=t.x&&t.x>=c&&r!==t.x&&vr(o<l?r:i,o,c,l,o<l?i:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),Ds(t,n)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&Hb(a,t)))&&(a=t,u=h)),t=t.next;while(t!==s);return a}function Hb(n,e){return bt(n.prev,n,e.prev)<0&&bt(e.next,n,n.next)<0}function Gb(n,e,t,i){let a=n;do a.z===0&&(a.z=hd(a.x,a.y,e,t,i)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==n);a.prevZ.nextZ=null,a.prevZ=null,Wb(a)}function Wb(n){let e,t,i,a,r,o,s,c,l=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,s=0,e=0;e<l&&(s++,i=i.nextZ,!!i);e++);for(c=l;s>0||c>0&&i;)s!==0&&(c===0||!i||t.z<=i.z)?(a=t,t=t.nextZ,s--):(a=i,i=i.nextZ,c--),r?r.nextZ=a:n=a,a.prevZ=r,r=a;t=i}r.nextZ=null,l*=2}while(o>1);return n}function hd(n,e,t,i,a){return n=(n-t)*a|0,e=(e-i)*a|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function qb(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function vr(n,e,t,i,a,r,o,s){return(a-o)*(e-s)>=(n-o)*(r-s)&&(n-o)*(i-s)>=(t-o)*(e-s)&&(t-o)*(r-s)>=(a-o)*(i-s)}function Xb(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!jb(n,e)&&(Ds(n,e)&&Ds(e,n)&&Yb(n,e)&&(bt(n.prev,n,e.prev)||bt(n,e.prev,e))||Al(n,e)&&bt(n.prev,n,n.next)>0&&bt(e.prev,e,e.next)>0)}function bt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Al(n,e){return n.x===e.x&&n.y===e.y}function Yf(n,e,t,i){let a=qo(bt(n,e,t)),r=qo(bt(n,e,i)),o=qo(bt(t,i,n)),s=qo(bt(t,i,e));return!!(a!==r&&o!==s||a===0&&Wo(n,t,e)||r===0&&Wo(n,i,e)||o===0&&Wo(t,n,i)||s===0&&Wo(t,e,i))}function Wo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function qo(n){return n>0?1:n<0?-1:0}function jb(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Yf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ds(n,e){return bt(n.prev,n,n.next)<0?bt(n,e,n.next)>=0&&bt(n,n.prev,e)>=0:bt(n,e,n.prev)<0||bt(n,n.next,e)<0}function Yb(n,e){let t=n,i=!1,a=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&a<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Zf(n,e){let t=new pd(n.i,n.x,n.y),i=new pd(e.i,e.x,e.y),a=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=a,a.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function yf(n,e,t,i){let a=new pd(n,e,t);return i?(a.next=i.next,a.prev=i,i.next.prev=a,i.next=a):(a.prev=a,a.next=a),a}function Ns(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function pd(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Zb(n,e,t,i){let a=0;for(let r=e,o=t-i;r<t;r+=i)a+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return a}var Ra=class n{static area(e){let t=e.length,i=0;for(let a=t-1,r=0;r<t;a=r++)i+=e[a].x*e[r].y-e[r].x*e[a].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],a=[],r=[];vf(e),bf(i,e);let o=e.length;t.forEach(vf);for(let c=0;c<t.length;c++)a.push(o),o+=t[c].length,bf(i,t[c]);let s=Db.triangulate(i,a);for(let c=0;c<s.length;c+=3)r.push(s.slice(c,c+3));return r}};function vf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function bf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var yl=class n extends wt{constructor(e=new Is([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,a=[],r=[];for(let s=0,c=e.length;s<c;s++){let l=e[s];o(l)}this.setAttribute("position",new it(a,3)),this.setAttribute("uv",new it(r,2)),this.computeVertexNormals();function o(s){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Jb,v,b=!1,R,S,w,A;m&&(v=m.getSpacedPoints(u),b=!0,p=!1,R=m.computeFrenetFrames(u,!1),S=new q,w=new q,A=new q),p||(g=0,d=0,f=0,x=0);let T=s.extractPoints(l),y=T.shape,M=T.holes;if(!Ra.isClockWise(y)){y=y.reverse();for(let j=0,L=M.length;j<L;j++){let te=M[j];Ra.isClockWise(te)&&(M[j]=te.reverse())}}let F=Ra.triangulateShape(y,M),k=y;for(let j=0,L=M.length;j<L;j++){let te=M[j];y=y.concat(te)}function P(j,L,te){return L||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(L,te)}let C=y.length,U=F.length;function G(j,L,te){let Y,$,ie,ge=j.x-L.x,ce=j.y-L.y,B=te.x-j.x,E=te.y-j.y,J=ge*ge+ce*ce,oe=ge*E-ce*B;if(Math.abs(oe)>Number.EPSILON){let he=Math.sqrt(J),ue=Math.sqrt(B*B+E*E),we=L.x-ce/he,Me=L.y+ge/he,Re=te.x-E/ue,$e=te.y+B/ue,xe=((Re-we)*E-($e-Me)*B)/(ge*E-ce*B);Y=we+ge*xe-j.x,$=Me+ce*xe-j.y;let Pe=Y*Y+$*$;if(Pe<=2)return new ve(Y,$);ie=Math.sqrt(Pe/2)}else{let he=!1;ge>Number.EPSILON?B>Number.EPSILON&&(he=!0):ge<-Number.EPSILON?B<-Number.EPSILON&&(he=!0):Math.sign(ce)===Math.sign(E)&&(he=!0),he?(Y=-ce,$=ge,ie=Math.sqrt(J)):(Y=ge,$=ce,ie=Math.sqrt(J/2))}return new ve(Y/ie,$/ie)}let D=[];for(let j=0,L=k.length,te=L-1,Y=j+1;j<L;j++,te++,Y++)te===L&&(te=0),Y===L&&(Y=0),D[j]=G(k[j],k[te],k[Y]);let H=[],O,V=D.concat();for(let j=0,L=M.length;j<L;j++){let te=M[j];O=[];for(let Y=0,$=te.length,ie=$-1,ge=Y+1;Y<$;Y++,ie++,ge++)ie===$&&(ie=0),ge===$&&(ge=0),O[Y]=G(te[Y],te[ie],te[ge]);H.push(O),V=V.concat(O)}for(let j=0;j<g;j++){let L=j/g,te=d*Math.cos(L*Math.PI/2),Y=f*Math.sin(L*Math.PI/2)+x;for(let $=0,ie=k.length;$<ie;$++){let ge=P(k[$],D[$],Y);ne(ge.x,ge.y,-te)}for(let $=0,ie=M.length;$<ie;$++){let ge=M[$];O=H[$];for(let ce=0,B=ge.length;ce<B;ce++){let E=P(ge[ce],O[ce],Y);ne(E.x,E.y,-te)}}}let W=f+x;for(let j=0;j<C;j++){let L=p?P(y[j],V[j],W):y[j];b?(w.copy(R.normals[0]).multiplyScalar(L.x),S.copy(R.binormals[0]).multiplyScalar(L.y),A.copy(v[0]).add(w).add(S),ne(A.x,A.y,A.z)):ne(L.x,L.y,0)}for(let j=1;j<=u;j++)for(let L=0;L<C;L++){let te=p?P(y[L],V[L],W):y[L];b?(w.copy(R.normals[j]).multiplyScalar(te.x),S.copy(R.binormals[j]).multiplyScalar(te.y),A.copy(v[j]).add(w).add(S),ne(A.x,A.y,A.z)):ne(te.x,te.y,h/u*j)}for(let j=g-1;j>=0;j--){let L=j/g,te=d*Math.cos(L*Math.PI/2),Y=f*Math.sin(L*Math.PI/2)+x;for(let $=0,ie=k.length;$<ie;$++){let ge=P(k[$],D[$],Y);ne(ge.x,ge.y,h+te)}for(let $=0,ie=M.length;$<ie;$++){let ge=M[$];O=H[$];for(let ce=0,B=ge.length;ce<B;ce++){let E=P(ge[ce],O[ce],Y);b?ne(E.x,E.y+v[u-1].y,v[u-1].x+te):ne(E.x,E.y,h+te)}}}I(),X();function I(){let j=a.length/3;if(p){let L=0,te=C*L;for(let Y=0;Y<U;Y++){let $=F[Y];pe($[2]+te,$[1]+te,$[0]+te)}L=u+g*2,te=C*L;for(let Y=0;Y<U;Y++){let $=F[Y];pe($[0]+te,$[1]+te,$[2]+te)}}else{for(let L=0;L<U;L++){let te=F[L];pe(te[2],te[1],te[0])}for(let L=0;L<U;L++){let te=F[L];pe(te[0]+C*u,te[1]+C*u,te[2]+C*u)}}i.addGroup(j,a.length/3-j,0)}function X(){let j=a.length/3,L=0;ae(k,L),L+=k.length;for(let te=0,Y=M.length;te<Y;te++){let $=M[te];ae($,L),L+=$.length}i.addGroup(j,a.length/3-j,1)}function ae(j,L){let te=j.length;for(;--te>=0;){let Y=te,$=te-1;$<0&&($=j.length-1);for(let ie=0,ge=u+g*2;ie<ge;ie++){let ce=C*ie,B=C*(ie+1),E=L+Y+ce,J=L+$+ce,oe=L+$+B,he=L+Y+B;fe(E,J,oe,he)}}}function ne(j,L,te){c.push(j),c.push(L),c.push(te)}function pe(j,L,te){le(j),le(L),le(te);let Y=a.length/3,$=_.generateTopUV(i,a,Y-3,Y-2,Y-1);Z($[0]),Z($[1]),Z($[2])}function fe(j,L,te,Y){le(j),le(L),le(Y),le(L),le(te),le(Y);let $=a.length/3,ie=_.generateSideWallUV(i,a,$-6,$-3,$-2,$-1);Z(ie[0]),Z(ie[1]),Z(ie[3]),Z(ie[1]),Z(ie[2]),Z(ie[3])}function le(j){a.push(c[j*3+0]),a.push(c[j*3+1]),a.push(c[j*3+2])}function Z(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return $b(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let s=t[e.shapes[r]];i.push(s)}let a=e.options.extrudePath;return a!==void 0&&(e.options.extrudePath=new ud[a.type]().fromJSON(a)),new n(i,e.options)}},Jb={generateTopUV:function(n,e,t,i,a){let r=e[t*3],o=e[t*3+1],s=e[i*3],c=e[i*3+1],l=e[a*3],u=e[a*3+1];return[new ve(r,o),new ve(s,c),new ve(l,u)]},generateSideWallUV:function(n,e,t,i,a,r){let o=e[t*3],s=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],h=e[i*3+2],p=e[a*3],d=e[a*3+1],f=e[a*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new ve(o,1-c),new ve(l,1-h),new ve(p,1-f),new ve(x,1-m)]:[new ve(s,1-c),new ve(u,1-h),new ve(d,1-f),new ve(g,1-m)]}};function $b(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,a=n.length;i<a;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var zr=class n extends wt{constructor(e=1,t=32,i=16,a=0,r=Math.PI*2,o=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:a,phiLength:r,thetaStart:o,thetaLength:s},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+s,Math.PI),l=0,u=[],h=new q,p=new q,d=[],f=[],x=[],g=[];for(let m=0;m<=i;m++){let _=[],v=m/i,b=0;m===0&&o===0?b=.5/t:m===i&&c===Math.PI&&(b=-.5/t);for(let R=0;R<=t;R++){let S=R/t;h.x=-e*Math.cos(a+S*r)*Math.sin(o+v*s),h.y=e*Math.cos(o+v*s),h.z=e*Math.sin(a+S*r)*Math.sin(o+v*s),f.push(h.x,h.y,h.z),p.copy(h).normalize(),x.push(p.x,p.y,p.z),g.push(S+b,1-v),_.push(l++)}u.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let v=u[m][_+1],b=u[m][_],R=u[m+1][_],S=u[m+1][_+1];(m!==0||o>0)&&d.push(v,b,S),(m!==i-1||c<Math.PI)&&d.push(b,R,S)}this.setIndex(d),this.setAttribute("position",new it(f,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ua=class extends Ia{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ff,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Xo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Kb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Fr=class{constructor(e,t,i,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,a=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<a)){for(let s=i+2;;){if(a===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(r=a,a=t[++i],e<a)break e}o=t.length;break t}if(!(e>=r)){let s=t[1];e<s&&(i=2,r=s);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(a=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let s=i+o>>>1;e<t[s]?o=s:i=s+1}if(a=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,a)}return this.interpolate_(i,r,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,r=e*a;for(let o=0;o!==a;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fd=class extends Fr{constructor(e,t,i,a){super(e,t,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wp,endingEnd:wp}}intervalChanged_(e,t,i){let a=this.parameterPositions,r=e-2,o=e+1,s=a[r],c=a[o];if(s===void 0)switch(this.getSettings_().endingStart){case Ep:r=e,s=2*t-i;break;case Ap:r=a.length-2,s=t+a[r]-a[r+1];break;default:r=e,s=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Ep:o=e,c=2*i-t;break;case Ap:o=1,c=i+a[1]-a[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,a){let r=this.resultBuffer,o=this.sampleValues,s=this.valueSize,c=e*s,l=c-s,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,d=this._weightNext,f=(i-t)/(a-t),x=f*f,g=x*f,m=-p*g+2*p*x-p*f,_=(1+p)*g+(-1.5-2*p)*x+(-.5+p)*f+1,v=(-1-d)*g+(1.5+d)*x+.5*f,b=d*g-d*x;for(let R=0;R!==s;++R)r[R]=m*o[u+R]+_*o[l+R]+v*o[c+R]+b*o[h+R];return r}},md=class extends Fr{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let r=this.resultBuffer,o=this.sampleValues,s=this.valueSize,c=e*s,l=c-s,u=(i-t)/(a-t),h=1-u;for(let p=0;p!==s;++p)r[p]=o[l+p]*h+o[c+p]*u;return r}},gd=class extends Fr{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e){return this.copySampleValue_(e-1)}},ti=class{constructor(e,t,i,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xo(t,this.TimeBufferType),this.values=Xo(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Xo(e.times,Array),values:Xo(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(i.interpolation=a)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new gd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new md(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fd(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qo:t=this.InterpolantFactoryMethodDiscrete;break;case Vu:t=this.InterpolantFactoryMethodLinear;break;case _c:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qo;case this.InterpolantFactoryMethodLinear:return Vu;case this.InterpolantFactoryMethodSmooth:return _c}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]*=e}return this}trim(e,t){let i=this.times,a=i.length,r=0,o=a-1;for(;r!==a&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==a){r>=o&&(o=Math.max(o,1),r=o-1);let s=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*s,o*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,a=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let s=0;s!==r;s++){let c=i[s];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,c,o),e=!1;break}o=c}if(a!==void 0&&Kb(a))for(let s=0,c=a.length;s!==c;++s){let l=a[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===_c,r=e.length-1,o=1;for(let s=1;s<r;++s){let c=!1,l=e[s],u=e[s+1];if(l!==u&&(s!==1||l!==e[0]))if(a)c=!0;else{let h=s*i,p=h-i,d=h+i;for(let f=0;f!==i;++f){let x=t[h+f];if(x!==t[p+f]||x!==t[d+f]){c=!0;break}}}if(c){if(s!==o){e[o]=e[s];let h=s*i,p=o*i;for(let d=0;d!==i;++d)t[p+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let s=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[s+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,a=new i(this.name,e,t);return a.createInterpolant=this.createInterpolant,a}};ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Vu;var za=class extends ti{constructor(e,t,i){super(e,t,i)}};za.prototype.ValueTypeName="bool";za.prototype.ValueBufferType=Array;za.prototype.DefaultInterpolation=Qo;za.prototype.InterpolantFactoryMethodLinear=void 0;za.prototype.InterpolantFactoryMethodSmooth=void 0;var xd=class extends ti{};xd.prototype.ValueTypeName="color";var yd=class extends ti{};yd.prototype.ValueTypeName="number";var vd=class extends Fr{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let r=this.resultBuffer,o=this.sampleValues,s=this.valueSize,c=(i-t)/(a-t),l=e*s;for(let u=l+s;l!==u;l+=4)cn.slerpFlat(r,0,o,l-s,o,l,c);return r}},vl=class extends ti{InterpolantFactoryMethodLinear(e){return new vd(this.times,this.values,this.getValueSize(),e)}};vl.prototype.ValueTypeName="quaternion";vl.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends ti{constructor(e,t,i){super(e,t,i)}};Fa.prototype.ValueTypeName="string";Fa.prototype.ValueBufferType=Array;Fa.prototype.DefaultInterpolation=Qo;Fa.prototype.InterpolantFactoryMethodLinear=void 0;Fa.prototype.InterpolantFactoryMethodSmooth=void 0;var bd=class extends ti{};bd.prototype.ValueTypeName="vector";var _d=class{constructor(e,t,i){let a=this,r=!1,o=0,s=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){s++,r===!1&&a.onStart!==void 0&&a.onStart(u,o,s),r=!0},this.itemEnd=function(u){o++,a.onProgress!==void 0&&a.onProgress(u,o,s),o===s&&(r=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(u){a.onError!==void 0&&a.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=l.length;h<p;h+=2){let d=l[h],f=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return f}return null}}},Qb=new _d,Md=class{constructor(e){this.manager=e!==void 0?e:Qb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(a,r){i.load(e,a,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Md.DEFAULT_MATERIAL_NAME="__DEFAULT";var Us=class extends un{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},bl=class extends Us{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},eu=new Ne,_f=new q,Mf=new q,_l=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;_f.setFromMatrixPosition(e.matrixWorld),t.position.copy(_f),Mf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mf),t.updateMatrixWorld(),eu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eu),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Sf=new Ne,Ms=new q,tu=new q,Sd=class extends _l{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,a=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ms.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ms),tu.copy(i.position),tu.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(tu),i.updateMatrixWorld(),a.makeTranslation(-Ms.x,-Ms.y,-Ms.z),Sf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sf)}},Ml=class extends Us{constructor(e,t,i=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=a,this.shadow=new Sd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},wd=class extends _l{constructor(){super(new Pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Or=class extends Us{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new wd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Fd="\\[\\]\\.:\\/",e_=new RegExp("["+Fd+"]","g"),Od="[^"+Fd+"]",t_="[^"+Fd.replace("\\.","")+"]",n_=/((?:WC+[\/:])*)/.source.replace("WC",Od),i_=/(WCOD+)?/.source.replace("WCOD",t_),a_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Od),r_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Od),s_=new RegExp("^"+n_+i_+a_+r_+"$"),o_=["material","materials","bones","map"],Ed=class{constructor(e,t,i){let a=i||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,r=i.length;a!==r;++a)i[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(e_,"")}static parseTrackName(e){let t=s_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let r=i.nodeName.substring(a+1);o_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let s=r[o];if(s.name===t||s.uuid===t)return s;let c=i(s.children);if(c)return c}return null},a=i(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)e[t++]=i[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,a=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[a];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+a+" but it wasn't found.",e);return}let s=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?s=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=a;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=Ed;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var IM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var{sin:en,cos:Cn,PI:Ri,hypot:em,max:Jf,min:$f}=Math,Vn=Ri/180,Vr=31,Kf=.045,Hr=4,Qf=.075,ui=(n,e)=>n-e>=0?1:-1;function Pi(n,e=ui(n,0),t=!1){let i=n*Vn,a=[0,-Cn(i),en(i)],r=[0,en(i)*e,Cn(i)*e],o=([x,g,m])=>[e*g-Kf,e*(a[1]*g+a[2]*m)+en(Vr*Vn),m-en(Hr*Vn)],s=t?([,,x])=>x-en(Hr*Vn):x=>{let[g,m,_]=o(x),v=[g,m,_].map(b=>Jf(0,Qf-b));return $f(g,m,_)<0?$f(g,m,_):Qf-em(...v)},c=Jf(Hr,90-Vr-e*n),l=t?Ri/2:(c+89)/2*Vn,u=[0,e*Cn(l),en(l)],h=[1,0,0],p=[0,-e*en(l),Cn(l)],d=(x,g)=>u.map((m,_)=>m*Cn(g)+(h[_]*Cn(x)+p[_]*en(x))*en(g));return{j:e,full:t,low:c,inside:s,at:d,reach:x=>{let g=0,m=Ri;for(let _=.02;_<Ri;_+=.02)if(s(d(x,_))<0){m=_;break}else g=_;for(let _=0;_<24;_++){let v=(g+m)/2;s(d(x,v))<0?m=v:g=v}return g},pole:a,out:r,front:Kf}}var Qt=160,Tl=26;function tm(n){let e=[n.at(0,0)],t=Array.from({length:Qt},(a,r)=>n.reach(r*2*Ri/Qt));for(let a=1;a<=Tl;a++)for(let r=0;r<Qt;r++)e.push(n.at(r*2*Ri/Qt,t[r]*a/Tl));let i=[];for(let a=0;a<Qt;a++)i.push([0,1+a,1+(a+1)%Qt]);for(let a=0;a<Tl-1;a++)for(let r=0;r<Qt;r++){let o=1+a*Qt+r,s=1+a*Qt+(r+1)%Qt;i.push([o,o+Qt,s+Qt],[o,s+Qt,s])}return{pts:e,tris:i}}var l_=n=>n>0;function nm(n,e,t){let{pts:i,tris:a}=tm(n),r=i.length,o=[],s=[],c=l_(n.j);for(let h of[t,e])for(let p of i)o.push(...p.map(d=>d*h));let l=(h,p,d)=>s.push(...c?[h,d,p]:[h,p,d]);for(let[h,p,d]of a)l(h,p,d),l(h+r,d+r,p+r);let u=1+(Tl-1)*Qt;for(let h=0;h<Qt;h++){let p=u+h,d=u+(h+1)%Qt;l(p,p+r,d+r),l(p,d+r,d)}return am(o,s)}function im(n,e){let{pts:t,tris:i}=tm(n),a=[];for(let[o,s,c]of t){let l=Math.atan2(em(o,s),c)/(Ri/2)/2,u=Math.atan2(o,s);a.push(.5+l*en(u),.5+l*Cn(u))}let r=am(t.flatMap(o=>o.map(s=>s*e)),i.flat());return r.setAttribute("uv",new it(a,2)),r}function am(n,e){let t=new wt;return t.setAttribute("position",new it(n,3)),t.setIndex(e),t.computeVertexNormals(),t}function rm(n){let e=i=>{let a=n.j*-en(Vr*Vn),r=Cn(Vr*Vn),o=n.out;return[r*en(i),a*n.pole[1]+r*Cn(i)*o[1],a*n.pole[2]+r*Cn(i)*o[2]]};if(n.full)return{half:Ri,point:i=>[en(i),Cn(i)*n.j,0],height:en(Hr*Vn),radius:Cn(Hr*Vn)};let t=.05;for(;t<Ri*.62&&n.j*e(t)[1]>n.front&&e(t)[2]>en(Hr*Vn);)t+=.01;return{half:t,point:e,height:-n.j*en(Vr*Vn),radius:Cn(Vr*Vn)}}var Fs=n=>n.fix==="girado al sur"?0:n.setting,Bt=n=>n.model==="polaris"&&n.stand==="de suelo",tn={...vt,cielo:{name:"Pendulum",label:"Esfera armilar de bolsillo",diameter:80,accent:"Una esfera m\xF3vil marca la fecha y la hora sobre el aro ecuatorial.",adjust:"Declinaci\xF3n de la esfera \xB7 \xB0",range:[-23.5,23.5,.1,0],why:"El aro meridiano sostiene un eje paralelo al de la Tierra. Sobre \xE9l se desliza una peque\xF1a esfera. Cuando est\xE1 a la altura de la fecha, su sombra cae justo en el centro del aro ecuatorial y se\xF1ala la hora solar.",set:"Desliza el aro meridiano en la cuna hasta que tu latitud coincida con el centro del separador. Aprieta los pomos. Coloca la base nivelada y gira el conjunto hasta que el eje apunte al polo celeste.",use:"Lleva la esfera a la declinaci\xF3n del d\xEDa. Busca su sombra en el interior del aro ecuatorial y lee la hora en la escala. Si no conoces el norte, gira la base hasta centrar la sombra en la banda.",steps:["Lija los cantos de las muescas y presenta el aro ecuatorial en las dos horquillas del meridiano. Debe entrar sin forzar.","Pasa la varilla por la esfera. Encaja los extremos del eje en las ranuras de los polos y f\xEDjalos con una gota de adhesivo.","Pega la banda graduada en el interior del aro ecuatorial con las 12 en una horquilla y las 0 en la opuesta.","Pega la escala de latitud en el canto exterior del meridiano. El cero coincide con el aro ecuatorial.","Une las mejillas y el separador con el pasador M3. Encaja la cuna en la base y el z\xF3calo. Introduce el meridiano y aprieta."],check:"En los equinoccios el aro ecuatorial se tapa a s\xED mismo. Alrededor del mediod\xEDa el meridiano puede ocultar la esfera. Ensaya a media ma\xF1ana en junio o en diciembre.",math:"La esfera se sit\xFAa a una altura igual al radio interior por la tangente de la declinaci\xF3n.",ref:"cielo-ring-sundial"},chronos:{name:"Fusus",label:"Cilindro ecuatorial",diameter:120,accent:"La sombra de un eje polar recorre una escala uniforme.",adjust:"Correcci\xF3n del limbo \xB7 min",range:[-720,720,1,0],why:"Una varilla paralela al eje de la Tierra proyecta su sombra sobre una banda semicil\xEDndrica. La sombra avanza 15\xB0 por hora, siempre al mismo ritmo, y por eso las divisiones son iguales durante todo el a\xF1o.",set:"Desliza el arco en la cuna hasta que tu latitud coincida con el centro del separador. Nivela la base. Orienta el eje al norte verdadero, con el extremo del polo visible hacia arriba.",use:"Con la correcci\xF3n a cero, el centro de la sombra se\xF1ala la hora solar. Pulsa Ajustar para la fecha y sustituye la banda, o suma el desfase indicado, para leer la hora civil de ese d\xEDa.",steps:["Presenta el limbo en la horquilla central del arco. El centro de la banda queda en el plano del meridiano.","Comprueba con una escuadra que el limbo y el arco son perpendiculares. Fija la uni\xF3n con adhesivo.","Encaja el eje en las ranuras de los polos. Debe quedar recto y a la misma distancia de toda la banda.","Pega la banda graduada en el interior, con las 12 solares en el arco meridiano. No la estires.","Monta la cuna con el pasador M3. Enc\xE1jala en la base y el z\xF3calo, introduce el arco y aprieta los pomos."],check:"La sombra debe caer sobre las 12 en el mediod\xEDa solar. Repite dos horas antes y dos despu\xE9s. Dos errores iguales y opuestos indican que el eje no est\xE1 centrado.",math:"Un minuto ocupa la longitud de la semicircunferencia dividida entre 720. La escala abarca seis horas a cada lado del mediod\xEDa.",ref:"chronos-precision-sundial"},subsolaris:{name:"Lucida",label:"C\xFApula del mediod\xEDa",diameter:110,accent:"Un espejo dibuja en la c\xFApula el lugar donde el Sol est\xE1 en el cenit.",adjust:"Di\xE1metro del espejo \xB7 mm",range:[2,8,.5,4],why:"Un espejo diminuto en el centro de una c\xFApula refleja el Sol hacia el lado opuesto. El punto de luz recorre un mapa invertido y se posa en el lugar de la Tierra que en ese instante tiene el Sol en la vertical.",set:"Nivela la base. Coloca la m\xE9nsula de la pantalla en el lado opuesto al Sol del mediod\xEDa y gira el conjunto hasta el norte verdadero. La cara del espejo queda a la altura del centro de la c\xFApula.",use:"Busca el punto de luz en el lado de la c\xFApula opuesto al Sol. Lee el meridiano para la hora y el paralelo para la \xE9poca del a\xF1o. Un papel vegetal sobre la c\xFApula facilita la lectura.",steps:["Asienta el espejo en el rebaje de la columna, con la cara reflectante hacia arriba. Encaja la columna en el centro de la base.","Transfiere los gajos numerados al interior de la pantalla. El gajo 1 empieza en el norte y siguen hacia el este vistos desde arriba.","Pega el aro en el borde de la pantalla que sigue el paralelo de invierno. Une el aro a la m\xE9nsula.","Encaja la m\xE9nsula en la ranura de la base. Comprueba con un nivel el espejo en dos direcciones."],check:"A la misma distancia del mediod\xEDa solar, por la ma\xF1ana y por la tarde, los dos puntos deben ser sim\xE9tricos respecto al meridiano. Una mancha doble indica un espejo de segunda superficie.",math:"El rayo reflejado conserva la altura del Sol e invierte su acimut. El recorrido desde el espejo hasta la c\xFApula es siempre el radio.",ref:"helios-subsolaris-sundial"},polaris:{name:"Borealis",label:"Ecuatorial de dos caras",diameter:150,accent:"Verano en la cara norte, invierno en la cara sur.",adjust:"Correcci\xF3n del aro \xB7 min",range:[-720,720,1,0],why:"El disco es paralelo al ecuador y el eje, al de la Tierra. El Sol ilumina la cara norte en primavera y verano, y la cara sur en oto\xF1o e invierno. La sombra del eje se\xF1ala la hora en el aro y, sobre el mapa, el meridiano donde es mediod\xEDa.",set:"Desliza el arco en la cuna hasta tu latitud. Orienta el eje al polo celeste con la cara norte mirando al norte. Nivela la base.",use:"Lee la hora donde la sombra corta el aro. Para la hora civil gira el aro la correcci\xF3n indicada. Sobre el mapa, la sombra recorre el meridiano que est\xE1 en el mediod\xEDa solar.",steps:["Pega cada mapa en su cara. El del sur est\xE1 dibujado para verse desde abajo.","Apoya el disco en el escal\xF3n del aro. El aro debe girar con suavidad para aplicar la correcci\xF3n.","Introduce el borde del aro en la horquilla del arco y pasa el eje por el centro del disco.","Fija el eje en las ranuras de los polos y el disco al eje. Deja libre el aro.","Monta la cuna con el pasador M3 en la base y el z\xF3calo. Introduce el arco y aprieta los pomos."],check:"Cerca de los equinoccios la luz llega de canto y no hay lectura. Comprueba la cara norte en junio y la sur en diciembre.",math:"La longitud del meridiano iluminado es la del lugar menos el \xE1ngulo horario. La latitud se mide desde el centro del mapa.",ref:"polaris-xxl-sundial"},vetro:{name:"Vitrea",label:"Cuadrante de fachada",diameter:120,accent:"Las horas y las estaciones sobre una pared.",adjust:"Desv\xEDo de la pared \xB7 \xB0 hacia el oeste",range:[-135,135,1,0],why:"El estilo es paralelo al eje de la Tierra y proyecta su sombra sobre una placa vertical. Cada hora tiene su recta. El nodo de la punta recorre adem\xE1s las curvas de los solsticios y del equinoccio.",set:"Mide hacia d\xF3nde mira la pared. Elige en el taller la m\xE1s parecida y afina los grados que le falten. Nivela el borde superior de la placa.",use:"Lee la hora en la direcci\xF3n de la sombra, aunque la punta salga de la placa. La sombra del nodo entre las curvas se\xF1ala la \xE9poca del a\xF1o.",steps:["Imprime la fachada al 100 % y p\xE1sala al dorso o al frente de la placa. Comprueba la cruz de origen.","Fija el estilo en la cruz. La base ya tiene el \xE1ngulo de la pared. Comprueba la punta con las tres cotas.","Marca los cuatro taladros en la pared con la propia placa y un nivel.","Atornilla con los separadores detr\xE1s y los embellecedores delante. No aprietes el metacrilato en exceso."],check:"La recta de las 12 debe ser vertical. Compara una hora de la ma\xF1ana y otra de la tarde. Un error del mismo signo indica un desv\xEDo mal medido.",math:"Todas las rectas horarias nacen en la base del estilo. Cuanto m\xE1s se aparta la pared del mediod\xEDa, m\xE1s paralelo a ella queda el estilo y m\xE1s lejos se cortan las rectas.",ref:"vetro-vertical"},orbis:{name:"Prisma",label:"Bloque de refracci\xF3n",diameter:90,accent:"Un rayo cruza el cristal y dibuja la hora en su base.",adjust:"\xCDndice de refracci\xF3n",range:[1.33,1.65,.01,1.49],why:"Un orificio en la cara superior deja pasar un rayo fino. Al entrar en el bloque el rayo se dobla hacia la vertical, de modo que incluso el Sol bajo cae dentro de la base. El punto de luz se\xF1ala la hora y la \xE9poca del a\xF1o sobre un mapa.",set:"Nivela la peana con los tres pies y orienta la N al norte verdadero. Usa el \xEDndice de la ficha del material. Para metacrilato, 1,49.",use:"Mira el punto de luz a trav\xE9s del bloque. La curva horaria da la hora solar y el paralelo, la declinaci\xF3n. Cada paralelo corresponde a dos fechas del a\xF1o.",steps:["Pule las dos caras planas del bloque. Deben ser paralelas y transparentes.","Centra la m\xE1scara en la cara superior y suj\xE9tala con la montura. El orificio queda en el eje.","Apoya el difusor en la peana con la escala hacia arriba y la N alineada.","Coloca el bloque en contacto con el difusor. Suj\xE9talo con el aro de retenci\xF3n, sin adhesivo en la zona de lectura."],check:"En el mediod\xEDa solar el punto debe estar en el meridiano. Si el error crece con la distancia al centro, revisa la altura del bloque y el \xEDndice.",math:"La posici\xF3n del punto sigue la ley de Snell. Con m\xE1s \xEDndice, la trayectoria se acerca al centro.",ref:"orbis-solaris-sonnenuhr"}},Gr={name:"Libra",label:"Equilibrio de dos ventanas",accent:"Centra la rendija e iguala la luz de las dos ventanas.",why:"Un cabezal gira sobre un eje paralelo al de la Tierra. La luz cruza dos tramas de l\xEDneas y llega a dos ventanas. Cuando el cabezal mira al Sol, las dos brillan por igual. Un giro m\xEDnimo rompe el equilibrio y as\xED se afina la lectura.",set:"Apoya la base nivelada y orienta el eje al polo norte celeste. La cu\xF1a ya tiene el \xE1ngulo de tu latitud. Las 12 quedan en la parte baja de la escala, sobre el meridiano.",use:"Mira el difusor desde atr\xE1s. Gira el cabezal hasta que la l\xEDnea de luz de la rendija quede entre las dos marcas. Despu\xE9s iguala A y B. El \xEDndice se\xF1ala la hora solar en el limbo.",steps:["Imprime las dos m\xE1scaras en pel\xEDcula de alta opacidad, al 100 %. P\xE9galas a sus placas transparentes.","Fija las cuatro gu\xEDas en el rotor. Las placas quedan paralelas, con las tramas hacia dentro y la rendija a tu derecha.","Coloca el difusor mate detr\xE1s del analizador, en contacto con la placa.","Une limbo y rotor con un tornillo M3, una arandela de 0,5 mm y una tuerca de fricci\xF3n. El rotor gira sin holgura.","Encaja los dos costados de la cu\xF1a en la base. Pega el limbo sobre los cantos inclinados, con las 12 abajo."],check:"Con la rendija centrada, avanza y atrasa el cabezal 10 segundos. La ventana m\xE1s brillante debe cambiar. Si las dos se igualan con la rendija fuera de las marcas, es una coincidencia falsa.",math:"El desplazamiento de la imagen es la separaci\xF3n entre placas por la tangente del giro. Con 40 mm, una cent\xE9sima de mil\xEDmetro equivale a unos 3,4 segundos.",extra:[["Por qu\xE9 se repite el equilibrio","La trama proyecta l\xEDneas sobre dos campos desplazados un cuarto de paso en sentidos opuestos. La igualdad vuelve a aparecer cada medio paso. Solo vale la que coincide con la rendija centrada."],["Qu\xE9 calcula el simulador","El porcentaje es la diferencia de brillo entre B y A dividida por su suma. Se tienen en cuenta la difracci\xF3n entre tramas, el tama\xF1o del Sol y la luz visible. No se incluyen la dispersi\xF3n del difusor, los reflejos ni la luz ambiente."]]},Cl=n=>"https://www.helios-sonnenuhren.de/en/"+tn[n].ref,sm=(n,e,t)=>Math.max(e,Math.min(n,t)),Ve=Math.PI/180,Nt=(n,e,t=0)=>[n*Math.sin(e),n*Math.cos(e),t];function Rn(n,e,t={}){let i=e/2,a=2,r=Math.max(3,.03*e),o=i+(n==="polaris"?0:a)+r,s=o+Math.max(5.5,.055*e),c;if(n==="polaris"&&t.stand==="de suelo"){let l=Math.max(6,.02*e),u=Math.max(2,.008*e),h=Math.abs(t.made??t.latitude??40),p=[Math.max(20,Math.min(60,Math.round(h)-15)),Math.min(75,Math.max(40,Math.round(h)+15))],d=f=>i/Math.tan(f*Ve)+l/2;c={th:l,radius:u,span:p,reach:d,low:p.map(d),total:d(p[0])+.46*i}}return{floorRod:c,R:i,D:e,t:a,b:Math.max(7,e*.09)*(t.band||100)/100,L:(t.styleLength||41)*i/100,H:(t.depth||82)*i/100,top:(t.shape==="ancho arriba"?1.42:.22)*i,mask:(t.shape==="ancho arriba"?.13:.22)*i,w:e,h:e*.8,inner:o,rim:s,inset:Math.max(7,.065*e),aperture:t.aperture||1.2,wall:t.shell||1.5,ball:t.ball||5}}function na(n,e,t){let{sin:i,cos:a}=Math;return[-a(t)*i(e),a(n)*i(t)-i(n)*a(t)*a(e),i(n)*i(t)+a(n)*a(t)*a(e)]}function Rt(n){let e=Fs(n)*Ve,t=n.latitude*Ve,i=t<0?-1:1,a=([u,h,p])=>[i*u*Math.cos(e)-h*Math.sin(e),p,-u*Math.sin(e)-i*h*Math.cos(e)],r=a([0,-i*Math.cos(t),-i*Math.sin(t)]),{R:o,D:s,L:c}=Rn("vetro",n.size,n),l=Jh({axis:r,R:o,D:s,L:c,key:[n.latitude,Fs(n),n.size,n.styleLength,n.table!==!1].join("/"),scale:sm((n.styleLength||34)/34,.6,1.25),panel:n.table!==!1,cast:(u,h)=>{let p=na(t,u,h);return p[2]>.09&&a(p)}});return{transform:a,axis:r,raised:!!l,node:l||r.map(u=>u*c)}}function Oa(n){let e=Fs(n)*Ve,t=n.latitude<0?-1:1,i=n.latitude*Ve;return n.model==="vetro"?[[t*Math.cos(e),-Math.sin(e),0],[0,0,1],[-Math.sin(e),-t*Math.cos(e),0]]:vt[n.model]||n.model==="subsolaris"||n.model==="orbis"?[[1,0,0],[0,1,0],[0,0,1]]:[[1,0,0],[0,Math.sin(i),-Math.cos(i)],[0,Math.cos(i),Math.sin(i)]]}function Ba(n,e,t,[i,a,r]){if(r<=0)return null;if(n==="orbis"){let l=e.H/Math.sqrt(t.setting**2-1+r*r);return[-i*l,-a*l,0]}if(n==="subsolaris")return[-i*e.R,-a*e.R,r*e.R];let{transform:o,node:s}=Rt(t),c=o([i,a,r]);return c[2]<=1e-5?null:s.map((l,u)=>l-s[2]*c[u]/c[2])}var Rl=n=>n.model==="chronos"&&at(n)&&n.gnomon==="usillo"&&_o(n.size/2,yt(n),gi(n));function Os(n){if(!["cielo","chronos","polaris"].includes(n.model))return 0;if(!at(n))return n.model==="cielo"?0:n.setting;let e=Rl(n);return e?Xn(n)-e.lead:Ih(n)}function Bs(n,e){let{sin:t,cos:i,tan:a,abs:r,hypot:o}=Math,s=n.model,c=Rn(s,n.size,n),{R:l,L:u,b:h}=c,p=(e.solar-43200)*Math.PI/43200,d=e.dec*Ve,f=na(n.latitude*Ve,p,d),x=s==="chronos"||s==="polaris",g=(n.tilt||0)*Ve,m=[f[0],f[1]*i(g)-f[2]*t(g),f[1]*t(g)+f[2]*i(g)],_={m:c,h:p,d,dir:f,real:m,solar:e.solar,reading:at(n)?e.solar-e.correction:e.solar+Os(n)*60,lat:e.dec,lon:(n.longitude-p/Ve+540)%360-180,face:d>=0?1:-1,goal:x?Math.round(((-e.correction/60+720)%1440+1440)%1440-720):e.dec};if(vt[s])return Dh(n,_);let v=[0,0,0],b,R="",S,w=f,A;if(s==="cielo"||s==="chronos"){w=Nt(-i(d),p,t(d)),v=[0,0,l*a(s==="cielo"?n.setting*Ve:d)],b=Nt(l,p,v[2]-l*a(d));let T=Rl(n);if(T){let y=vp(T,l,e.dec),M=l*i(y)/i(d);b=Nt(l,p+y),v=b.map((N,F)=>N+M*w[F]),_.reading=((p+y)*720/Math.PI+720+Os(n))*60,_.edge=y}if(A=s==="cielo"?c.ball:2,s==="cielo"){let y=v[2]+(l+c.t)*a(d);r(y)<=h/2+c.ball/2?R="El aro intercepta el haz":r(t(p))*l<2+c.ball/2?R="Interferencia del meridiano":r(b[2])>h/2&&(R="Sombra fuera del aro")}else r(p+(_.edge||0))>=Math.PI/2&&(R="Fuera del semic\xEDrculo")}else if(s==="polaris")w=Nt(-i(d),p,t(d)),v=[0,0,l*a(d)],b=Nt(l,p),r(e.dec)<1&&(R="Incidencia rasante"),S=[[0,0,0],b],A=2;else if(b=Ba(s,c,n,f),s==="vetro"){let T=Rt(n);v=T.node,w=T.transform(f);let y=n.setting*Ve,M=n.latitude<0?-1:1;if((!b||-m[0]*t(y)-M*m[1]*i(y)<=0)&&(R=b?"La pared da sombra a la placa":"Ahora el Sol no da en esta pared"),_.lit=!R&&m[2]>0,b)if(T.raised){let N=xi*v[2],F=T.axis.map((P,C)=>P-T.axis[2]*w[C]/w[2]),k=$h(b,F,N,[-l,-.58*n.size,l,.22*n.size]);if(_.clipped=!k||k[0]>0||k[1]<0,!k)R||(R="La sombra cae fuera de la placa");else{let P=U=>b.map((G,D)=>G+U*F[D]),C=sm(0,...k);S=k.map(P),_.clipped&&at(n)&&(R||(R="La punta sale de la placa")),_.shadowSource=v.map((U,G)=>U+C*T.axis[G]),b=P(C)}}else{let N=Math.min(1,l/r(b[0]),(b[1]>0?.22:.58)*n.size/r(b[1]));_.clipped=N<1,N<1&&at(n)&&(R="La punta sale de la placa"),_.shadowSource=v.map(F=>F*N),b=b.map(F=>F*N),S=[[0,0,0],b]}!T.raised&&(v[2]<1.5||Math.abs(n.latitude)<.1)&&(R="Estilo casi paralelo o lectura degenerada"),A=2}else s==="orbis"?(v=[0,0,c.H],A=c.aperture,b&&o(...b)+A/2>l&&(R="Fuera del difusor")):(A=n.setting,_.side=ui(n.latitude,e.dec),b&&Pi(n.latitude,_.side,n.dome==="esfera completa").inside(b.map(T=>T/l))<0&&(R="El reflejo sale por el frente abierto"));return s==="orbis"&&f[2]>0&&Math.hypot(f[0],f[1])*.1>c.aperture*f[2]&&(R="El diafragma bloquea el Sol rasante"),m[2]<=0&&(R="Sol bajo el horizonte"),{..._,origin:v,src:w,hit:b,line:S,footprint:A,reason:R,active:!R&&!!b}}var Vs=45,Bd=n=>[[0,n.latitude<0?"Norte":"Sur"],[-90,"Este"],[90,"Oeste"]],kd=n=>Math.abs(n)<=Vs?0:n<0?-90:90,Vd=(n,e,t=1)=>{let[i,a]=n.latitude<0?["norte","sur"]:["sur","norte"];return e?e*t<0?i:a:t>0?"oeste":"este"};function Hs(n,e=kd(n.setting)){let t=n.setting-e;return Bd(n).find(([a])=>a===e)[1].toLowerCase()+(t?", girada "+Math.abs(t)+"\xB0 hacia el "+Vd(n,e,t):"")}var om=n=>{let e=[],t=null;for(let i=0;i<=86400;i+=300){let a=i<86400&&n(i);a&&t===null&&(t=i),!a&&t!==null&&(i-300>t&&e.push([t,i-300]),t=null)}return e},lm=(n,e,t)=>{let i={...n,date:e,time:t};return Bs({...i,travel:void 0},Zt(i))},ks=(n,e=n.date)=>om(t=>lm(n,e,t).lit),Hd=(n,e=n.date)=>om(t=>lm(n,e,t).active),cm=n=>{let e=n.date.slice(0,4);return[["21 de junio",e+"-06-21"],["Equinoccios",e+"-03-20"],["21 de diciembre",e+"-12-21"]]},um=n=>cm(n).map(([e,t])=>[e,ks(n,t),Hd(n,t)]);function dm(n){if(!n.setting)return"";let[,e]=cm(n)[1],t=ks(n,e),i=ks({...n,setting:0,fix:"a la pared"},e);if(!t.length||!i.length)return"Esta orientaci\xF3n no recibe Sol en los equinoccios.";let a=Math.max(0,(t[0][0]-i[0][0])/60),r=Math.max(0,(i.at(-1)[1]-t.at(-1)[1])/60),o=s=>Math.floor(s/60)+" h "+String(Math.round(s%60)).padStart(2,"0")+" min";return a+r<10?"":"Frente a una pared orientada al mediod\xEDa pierde "+[a>=10&&o(a)+" por la ma\xF1ana",r>=10&&o(r)+" por la tarde"].filter(Boolean).join(" y ")+" en los equinoccios."}function hm(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),a=n.getAttribute("position"),r=i?i.count:a.count,o=0,s=Object.keys(n.attributes),c={},l={},u=[],h=["getX","getY","getZ","getW"],p=["setX","setY","setZ","setW"];for(let _=0,v=s.length;_<v;_++){let b=s[_],R=n.attributes[b];c[b]=new R.constructor(new R.array.constructor(R.count*R.itemSize),R.itemSize,R.normalized);let S=n.morphAttributes[b];S&&(l[b]||(l[b]=[]),S.forEach((w,A)=>{let T=new w.array.constructor(w.count*w.itemSize);l[b][A]=new w.constructor(T,w.itemSize,w.normalized)}))}let d=e*.5,f=Math.log10(1/e),x=Math.pow(10,f),g=d*x;for(let _=0;_<r;_++){let v=i?i.getX(_):_,b="";for(let R=0,S=s.length;R<S;R++){let w=s[R],A=n.getAttribute(w),T=A.itemSize;for(let y=0;y<T;y++)b+=`${~~(A[h[y]](v)*x+g)},`}if(b in t)u.push(t[b]);else{for(let R=0,S=s.length;R<S;R++){let w=s[R],A=n.getAttribute(w),T=n.morphAttributes[w],y=A.itemSize,M=c[w],N=l[w];for(let F=0;F<y;F++){let k=h[F],P=p[F];if(M[P](o,A[k](v)),T)for(let C=0,U=T.length;C<U;C++)N[C][P](o,T[C][k](v))}}t[b]=o,u.push(o),o++}}let m=n.clone();for(let _ in n.attributes){let v=c[_];if(m.setAttribute(_,new v.constructor(v.array.slice(0,o*v.itemSize),v.itemSize,v.normalized)),_ in l)for(let b=0;b<l[_].length;b++){let R=l[_][b];m.morphAttributes[_][b]=new R.constructor(R.array.slice(0,o*R.itemSize),R.itemSize,R.normalized)}}return m.setIndex(u),m}function pm(n,e=Math.PI/3){let t=Math.cos(e),i=(1+1e-10)*100,a=[new q,new q,new q],r=new q,o=new q,s=new q,c=new q;function l(x){let g=~~(x.x*i),m=~~(x.y*i),_=~~(x.z*i);return`${g},${m},${_}`}let u=n.index?n.toNonIndexed():n,h=u.attributes.position,p={};for(let x=0,g=h.count/3;x<g;x++){let m=3*x,_=a[0].fromBufferAttribute(h,m+0),v=a[1].fromBufferAttribute(h,m+1),b=a[2].fromBufferAttribute(h,m+2);r.subVectors(b,v),o.subVectors(_,v);let R=new q().crossVectors(r,o).normalize();for(let S=0;S<3;S++){let w=a[S],A=l(w);A in p||(p[A]=[]),p[A].push(R)}}let d=new Float32Array(h.count*3),f=new xn(d,3,!1);for(let x=0,g=h.count/3;x<g;x++){let m=3*x,_=a[0].fromBufferAttribute(h,m+0),v=a[1].fromBufferAttribute(h,m+1),b=a[2].fromBufferAttribute(h,m+2);r.subVectors(b,v),o.subVectors(_,v),s.crossVectors(r,o).normalize();for(let R=0;R<3;R++){let S=a[R],w=l(S),A=p[w];c.set(0,0,0);for(let T=0,y=A.length;T<y;T++){let M=A[T];s.dot(M)>t&&c.add(M)}c.normalize(),f.setXYZ(m+R,c.x,c.y,c.z)}}return u.setAttribute("normal",f),u}var{sin:Pl,cos:Il,PI:Hn,abs:fm}=Math;function Je(n,e=2*Hn){let t=e===2*Hn,i=t?120:96,a=[],r=[],o=n.map(([u,h])=>Array.from({length:u?i+(t?0:1):1},(p,d)=>{let f=d*e/i+(t?0:-Hn);return a.push(u*Il(f),u*Pl(f),h)/3-1}));function s(u,h,p){u!==h&&h!==p&&p!==u&&r.push(u,h,p)}let c=(u,h)=>o[u][h%o[u].length];for(let u=0;u<o.length;u++)for(let h=0;h<i;h++){let p=(u+1)%o.length;s(c(u,h),c(u,h+1),c(p,h+1)),s(c(u,h),c(p,h+1),c(p,h))}if(!t){let u=Ra.triangulateShape(n.map(([h,p])=>new ve(h,p)),[]);for(let[h,p,d]of u)s(c(h,0),c(p,0),c(d,0)),s(c(h,i),c(d,i),c(p,i))}let l=new wt;return l.setAttribute("position",new it(a,3)),l.setIndex(r),l.computeVertexNormals(),l}var Gs=(n,e,t,i,a)=>Je([[n,t],[e,t],[e,i],[n,i]],a);function ia(n,e,t,i=.35){let a=new Is(n.map(([s,c])=>new ve(s,c)));a.holes=e.map(s=>new Dr(s.map(([c,l])=>new ve(c,l))));let r=new yl(a,{depth:t-2*i,bevelEnabled:!0,bevelThickness:i,bevelSize:i,bevelOffset:-i,bevelSegments:1,curveSegments:1});r.deleteAttribute("uv"),r.deleteAttribute("normal");let o=hm(r,1e-4);return r.dispose(),o.translate(0,0,i),o.computeVertexNormals(),o}var kt=(n,e=96,t=0,i=0)=>Array.from({length:e},(a,r)=>[t+n*Il(2*Hn*r/e),i+n*Pl(2*Hn*r/e)]),Ut=(n,e,t,i=48,a=0,r=0)=>Array.from({length:i+1},(o,s)=>{let c=e+(t-e)*s/i;return[a+n*Il(c),r+n*Pl(c)]}),aa=(n,e,t=0,i=0)=>[[t-n/2,i-e/2],[t+n/2,i-e/2],[t+n/2,i+e/2],[t-n/2,i+e/2]];function di(n,e,t,i,a,r=8){return[...Ut(a,-Hn/2,0,r,t-a,e+a),...Ut(a,0,Hn/2,r,t-a,i-a),...Ut(a,Hn/2,Hn,r,n+a,i-a),...Ut(a,Hn,1.5*Hn,r,n+a,e+a)]}function ra(n,e=10){return new Da(n.map(([i,a])=>new q(i,a,0)),!1,"centripetal").getPoints(e*(n.length-1)).map(i=>[i.x,i.y])}function Wr(n,e=28,t=9){let i=new Da(n.map(d=>new q(d[0],d[1],d[2])),!1,"centripetal"),a=new Da(n.map(d=>new q(d[3],d[4]??d[3],0)),!1,"catmullrom",.5),r=t*(n.length-1),o=[],s=[];for(let d=0;d<=r;d++){let f=i.getPoint(d/r),x=a.getPoint(d/r);for(let g=0;g<e;g++){let m=2*Hn*g/e;o.push(f.x+fm(x.x)*Il(m),f.y+fm(x.y)*Pl(m),f.z)}}let c=n.at(-1)[2]>n[0][2],l=(d,f,x)=>c?s.push(d,f,x):s.push(d,x,f);for(let d=0;d<r;d++)for(let f=0;f<e;f++){let x=d*e+f,g=d*e+(f+1)%e;l(x,g,g+e),l(x,g+e,x+e)}let u=o.push(n[0][0],n[0][1],n[0][2])/3-1,h=o.push(...n.at(-1).slice(0,3))/3-1;for(let d=0;d<e;d++)l(u,(d+1)%e,d),l(h,r*e+d,r*e+(d+1)%e);let p=new wt;return p.setAttribute("position",new it(o,3)),p.setIndex(s),p.computeVertexNormals(),p}var{sin:mm,cos:c_,PI:gm,max:xm}=Math,qr=n=>nt(n,"ring")==="en el canto",Ii=n=>["subsolaris","orbis"].includes(n.model)&&nt(n,"base")==="basculante",ym=n=>({subsolaris:.37,orbis:.58})[n.model]*n.size;function Wd(n){let e=ym(n),t=e+2.5,i=.42*e,a=e*mm(Bi*gm/180)+4;return{rb:e,cheek:t,foot:i,clear:a,top:xm(13,.3*e),ground:Math.hypot(t+4,i)+(qr(n)?2.5:6)}}var Xr=n=>n.model?Ii(n)?Wd(n).ground:n.model==="subsolaris"||n.model==="orbis"?ym(n):["cielo","chronos","polaris"].includes(n.model)&&n.stand!=="de suelo"&&n.mount!=="colgante"?(qr(n)?.385:.415)*n.size:34:62,ka=n=>!!n.model&&n.model!=="patio"&&n.model!=="vetro"&&n.mount!=="colgante"&&n.stand!=="de suelo",Gd=(n,e,t)=>new Ne().makeTranslation(n,e,t);var Va=(n,e,t)=>qr(n)?xm(t,sn(e).height):t;function u_({w:n,h:e,plan:t},i,a){let{radius:r,level:o}=sn(i),s=96,c=.06,l=[],u=[],h=[];for(let d of[0,1])for(let f=0;f<=s;f++){let x=12*f/s-6,g=(t.centre+12*d+x)*gm/12;for(let _ of[t.from,t.to]){let v=r(_)+c,[b,R]=t.spot(d,x,_);l.push(v*mm(g),v*c_(g),a+o(_)+c),u.push(b/n,1-R/e)}let m=2*(d*(s+1)+f);f<s&&h.push(m,m+1,m+3,m,m+3,m+2)}let p=new wt;return p.setAttribute("position",new it(l,3)),p.setAttribute("uv",new it(u,2)),p.setIndex(h),p}function Ll(n,{put:e,sheet:t,drawn:i,z:a,radius:r}){let o=[],s=nt(n,"ring");if(s===Hi)c();else if(s){let{r0:l,r1:u,r4:h,split:p,end:d,height:f,rim:x,radius:g,level:m}=sn(r),_=u+1.6,v=p+.2;e("canto","Canto de las horas",Je([[u,a],[_,a],[_,a+m(p)],[g(p),a+m(p)],[l,a+f],[u,a+f]]),"marfil",{frame:"ground",split:[0,0,-2.5],note:"\xD8 "+(2*g(p)).toFixed(0)+" \xD7 "+f.toFixed(1)+" mm. Se pega al borde de la base. Las 12 h miran al sur"}),e("anillo","Banda de las ciudades",Je([[_+.2,a+x],[g(d),a+x],[g(v),a+m(v)],[_+.2,a+m(v)]]),"marfil",{frame:"ground",split:[0,0,-2.75],note:"Entra por debajo y gira con el dedo, a ras de las horas"}),e("filete","Filete del canto",Je([[_+.05,a],[h,a],[h,a+x-.4],[h-.3,a+x-.1],[_+.05,a+x-.1]]),"oro",{frame:"ground",split:[0,0,-3],note:"\xD8 "+(2*h).toFixed(0)+" mm. Se pega al canto y sujeta la banda"});for(let[b,R]of[["anillo-horas",!1],["anillo-ciudades",!0]])o.push({sheet:i[b],geo:u_(i[b],r,a),frame:"ground",tone:"marfil",spin:R,place:Gd(0,0,0)})}if(nt(n,"table")){let{inner:l,outer:u}=ir(r,s);e("aro-ano","Aro del a\xF1o",Je([[l,a],[u,a],[u,a+1.8],[u-.8,a+2.6],[l+1.4,a+2.6],[l,a+1.2]]),"marfil",{frame:"ground",split:[0,0,-2.9],note:"\xD8 "+(2*u).toFixed(0)+" \xD7 2,6 mm. Rodea la base con los minutos de cada fecha"}),o.push({sheet:i["aro-ano"],frame:"ground",tone:"marfil",place:Gd(0,0,a+2.64)})}return o;function c(){let{r1:l,r4:u,split:h,end:p}=sn(r,Hi),d=l+h,f=l+p;e("platillo","Platillo de las horas",Je([[l,a],[f,a],[f,a+1.2],[d,a+1.2],[d,a+2.4],[l+.4,a+2.4],[l,a+2]]),"marfil",{frame:"ground",split:[0,0,-2.5],note:"\xD8 "+(2*f).toFixed(0)+" \xD7 2,4 mm. Rodea la base. Las 12 h miran al sur"}),e("filete","Filete del platillo",Je([[f+.05,a],[u,a],[u,a+2.4],[u-.25,a+2.8],[f+.3,a+2.8],[f+.05,a+2.4]]),"oro",{frame:"ground",split:[0,0,-2.75],note:"Aro de alambre o pletina. Se pega al borde del platillo"}),e("anillo","Aro de las ciudades",Je([[d+.15,a+1.3],[f-.15,a+1.3],[f-.15,a+2.4],[d+.15,a+2.4]]),"marfil",{frame:"ground",split:[0,0,-2.15],note:"Gira con el dedo dentro del platillo"});for(let[x,g]of[["anillo-horas",!1],["anillo-ciudades",!0]])o.push({sheet:i[x],frame:"ground",tone:"marfil",spin:g,place:Gd(0,0,a+2.44)})}}var d_=n=>(n>0?"+":n<0?"\u2212":"")+Math.abs(Math.round(n));function sa(n){let e=n.model||"libra",t={...tn[e]||Gr};t.steps=[...t.steps],t.extra=[...t.extra||[]];let i=at(n),a=" La escala est\xE1 calculada para UTC "+d_(n.zone)+". Con el otro horario del a\xF1o, cambia la lectura una hora.";e==="cielo"&&(n.mount==="colgante"&&(t.set="Desliza la argolla por el aro meridiano hasta que su \xEDndice marque tu latitud. Sujeta el cord\xF3n y deja que el reloj cuelgue libre y quieto.",t.steps[4]="Coloca las dos mejillas de la argolla sobre el canto del meridiano, con el separador entre ellas. Pasa el tornillo, el aro y el cord\xF3n. Debe correr con una ligera fricci\xF3n."),t.use="Desliza la esfera hasta la ranura de la fecha. Gira el reloj hasta que su sombra caiga en el centro de la banda y lee la hora."+(i?" La banda gira dentro del aro: ponla antes en la correcci\xF3n del d\xEDa con la tarjeta.":" La escala da la hora solar."),t.steps[1]="Pasa la varilla por la esfera. Las doce ranuras marcan el d\xEDa 1 de cada mes: compru\xE9balas con la regla de fechas. Encaja los extremos en los polos.",i&&(t.steps[2]="Introduce la banda graduada en el aro ecuatorial sin pegarla. Debe girar con el dedo y quedarse quieta.")),e==="chronos"&&(i&&n.gnomon==="usillo"?(t.accent="La silueta del usillo corrige la hora del Sol.",t.why="El Sol adelanta o atrasa hasta un cuarto de hora seg\xFAn la fecha. El usillo es m\xE1s grueso o m\xE1s fino a cada altura, y cada fecha usa una altura distinta. As\xED el borde de su sombra se desplaza justo lo necesario para dar la hora del reloj de pulsera.",t.use="Mira el centro de la banda. Lee la hora en el borde delantero de la sombra, el que avanza hacia las horas siguientes."+a,t.steps[2]="Monta el usillo de la mitad del a\xF1o en curso, con el extremo marcado N hacia el polo norte. Encaja la varilla en las dos ranuras.",t.steps[3]="Pega la banda graduada en el interior, con su centro en el arco meridiano. No la estires.",t.steps.push("Cambia de usillo en los dos solsticios, hacia el 21 de junio y el 21 de diciembre."),t.check="Compara la lectura con un reloj en cuatro fechas separadas. Un usillo montado al rev\xE9s falla sobre todo en noviembre y febrero.",t.math="El cuerpo es la envolvente de los rayos de borde de cada fecha. En el modelo el error no pasa de 1 minuto salvo unos 22 d\xEDas junto a los solsticios, con un m\xE1ximo cercano a 4 minutos."):i?t.use="El centro de la sombra se\xF1ala la hora civil de la fecha elegida. Para otra fecha, gira la banda la diferencia que indica la tabla."+a:t.use="El centro de la sombra se\xF1ala la hora solar. Suma la correcci\xF3n de la tabla para obtener la civil."),e==="polaris"&&i&&(t.use="Gira el aro hasta la correcci\xF3n del d\xEDa con la tarjeta. Despu\xE9s lee la hora civil donde la sombra corta el aro. Sobre el mapa, la sombra recorre el meridiano que est\xE1 en el mediod\xEDa solar."+a),e==="subsolaris"&&(t.use="El frente est\xE1 abierto para que entre el Sol, as\xED que la pantalla da la hora mientras el Sol est\xE9 en la mitad del cielo del mediod\xEDa. Busca el punto de luz. La curva horaria da la hora"+(i?" civil":" solar")+" y el paralelo, la \xE9poca del a\xF1o."+(i?" Hay una pantalla de diciembre a junio y otra de junio a diciembre."+a:""),Math.abs(n.latitude)<23.5&&(t.set+=" Entre los tr\xF3picos, gira la pantalla media vuelta cuando el Sol del mediod\xEDa cambie de lado.")),e==="orbis"&&(t.use="Mira el punto de luz a trav\xE9s del bloque. La curva da la hora"+(i?" civil":" solar")+" y el paralelo, la \xE9poca del a\xF1o."+(i?" Cambia el difusor en los solsticios: hay uno para cada mitad del a\xF1o."+a:""),n.shape==="ancho arriba"&&(t.why="La luz entra por toda la cara superior y se dobla hacia la vertical. Un disco negro da sombra sobre el mapa y su orificio central deja pasar un rayo. El punto brillante se lee dentro de esa sombra.",t.steps[1]="Pega el disco negro en el centro de la cara superior. El orificio queda en el eje del bloque.",t.steps[3]="Asienta el cono en el aro, con la cara ancha hacia arriba. La base apoya en el difusor, sin adhesivo en la zona de lectura.")),e==="vetro"&&i&&(t.why="El estilo es paralelo al eje de la Tierra. La sombra de su punta sube y baja con las estaciones, y la ecuaci\xF3n del tiempo la aparta a los lados. Por eso cada hora civil dibuja un ocho sobre la placa en lugar de una recta.",t.use="Lee con la punta: su sombra debe tocar la curva en ocho de cada hora. La l\xEDnea clara vale de diciembre a junio y la dorada, de junio a diciembre."+a,t.math="Cada ocho re\xFAne los puntos donde cae la sombra de la punta a la misma hora civil durante un a\xF1o. Su altura depende de la declinaci\xF3n y su anchura, de la ecuaci\xF3n del tiempo.",t.check="En el centro de cada ocho las dos ramas casi coinciden, a mediados de abril y a finales de agosto. Son buenas fechas para comprobar la placa."),e==="patio"&&i&&(t.use="Coloca los pies sobre la fecha y junta las manos por encima de la cabeza. Lee la hora hacia la que apunta tu sombra y suma los minutos grabados junto al mes."+a,t.steps[1]="Sit\xFAa las horas con dos cintas m\xE9tricas y el fichero de coordenadas. Las 12 civiles no quedan en la l\xEDnea norte: la separaci\xF3n es de "+Math.abs(Math.round(Xn(n)))+" minutos.");let r=" La escala de latitud est\xE1 en la cara oeste del arco. Se lee en el canto sur de la mejilla.";if(e==="cielo"&&n.mount==="colgante"?t.set+=" El \xEDndice es el canto sur de la argolla.":["cielo","chronos","polaris"].includes(e)&&!Bt(n)&&(t.set=t.set.replace(/con el centro del separador\./,"con el canto sur de las mejillas.")+r),e==="cielo"&&i&&t.extra.push(["La curva de fechas","En el lado de medianoche la banda lleva grabado un ocho, el analema. Gira la banda hasta que el punto de la fecha quede en el canto del arco: la correcci\xF3n del d\xEDa ya est\xE1 puesta. Las rayas cortas marcan el d\xEDa 1 de cada mes. Para otro lugar, suma adem\xE1s 4 minutos por grado de longitud."]),e==="polaris"&&(t.extra.push(["Girar el mapa y el aro","El canto del mapa lleva las longitudes cada 5\xB0 y los husos cada 15\xB0. Gira el mapa hasta que la longitud del lugar quede en el arco meridiano. Despu\xE9s pon las 12 del aro frente a su huso y mu\xE9velas los minutos de la tabla. Las rayas de un minuto a cada lado de las 12 sirven para eso."]),Bt(n))){let{floorRod:o,R:s}=Rn(e,n.size,n),c=Math.min(o.span[1],Math.max(o.span[0],Math.abs(n.latitude))),l=o.reach(c),u=h=>(h/10).toFixed(1).replace(".",",")+" cm";t.set="Traza en el suelo la l\xEDnea norte\u2013sur verdadera. Pon el apoyo del borde al "+(n.latitude<0?"sur":"norte")+" y el de la punta a "+u(Math.hypot(l,s))+", sobre la misma l\xEDnea. Apoya el disco y la varilla, y ancla los dos apoyos.",t.steps=["Encaja el aro horario en el canto del mapa. Debe girar con la mano y quedarse quieto.","Atornilla el buje en el centro del disco, por la cara que mira al suelo.","Pega la escala en la varilla, con la marca de cada latitud medida desde la punta inferior.","Pasa la varilla por el buje hasta la marca de tu latitud: deben asomar "+u(l)+". Aprieta el prisionero.","Ancla los apoyos con pernos y comprueba la inclinaci\xF3n con un transportador: el disco forma "+(90-c).toFixed(1).replace(".",",")+"\xB0 con el suelo."],t.extra.push(["Por qu\xE9 funciona","El disco, la varilla y el suelo forman un tri\xE1ngulo rect\xE1ngulo. La parte de varilla bajo el disco mide el radio dividido por la tangente de la latitud. Al deslizarla cambia la inclinaci\xF3n, de "+o.span[0]+"\xB0 a "+o.span[1]+"\xB0. M\xE1s cerca del ecuador la varilla ser\xEDa demasiado larga."])}if(e==="subsolaris"&&n.dome==="esfera completa"&&(t.use=t.use.replace(/^.*?mediodía\. /,"")+" La media esfera recoge el punto a cualquier hora. Tiene que ser transparente, porque el rayo la cruza antes de llegar al espejo.",t.why+=" Con la esfera completa se ve el mundo entero, a cambio de un punto algo menos brillante."),e==="vetro"){if(n.fix==="girado al sur"&&(t.set="Mide el desv\xEDo de la pared y escr\xEDbelo en el taller. Corta las cuatro patas con las longitudes de la lista: as\xED la placa mira al "+(n.latitude<0?"norte":"sur")+" aunque la pared no lo haga. Nivela el borde superior.",t.extra.push(["Cambiar de pared","Las l\xEDneas de la placa no dependen de la pared. Escribe el nuevo desv\xEDo y corta otras cuatro patas. La propia pared puede dar sombra a primera o a \xFAltima hora."])),Rt(n).raised){let o=Math.abs(Rt(n).axis[2])<.02;t.why="El estilo es paralelo al eje de la Tierra. En esta pared queda "+(o?"tambi\xE9n paralelo a la placa":"casi tumbado sobre la placa")+", as\xED que se apoya en dos soportes. "+(i?"La sombra de la bolita central dibuja un ocho por cada hora: sube y baja con las estaciones y la ecuaci\xF3n del tiempo la aparta a los lados.":"La sombra de la varilla es una raya que avanza sobre rectas "+(o?"paralelas":"casi paralelas")+"."),t.use=i?t.use.replace("Lee con la punta: su sombra debe tocar","Lee con la bolita: su sombra debe tocar"):"Lee la hora en la raya de sombra de la varilla. La sombra de la bolita entre las curvas se\xF1ala la \xE9poca del a\xF1o.",t.steps=[t.steps[0],"Pasa la varilla por los dos soportes y centra la bolita entre ellos. Encaja las leng\xFCetas en las ranuras de la placa.","Comprueba que la bolita queda justo sobre la cruz, a la altura de la ficha. Fija la varilla y los soportes con una gota de adhesivo.",...t.steps.slice(2)],i||(t.check="Compara una hora temprana y otra tard\xEDa de las que recibe la pared. Un error del mismo signo indica un desv\xEDo mal medido."),i||(t.math="Con la varilla a una altura h de una pared este u oeste, cada raya dista de las 6 (o de las 18) h por la tangente de 15\xB0 por hora. Por eso se separan cada vez m\xE1s al acercarse al mediod\xEDa, cuando la luz roza la pared."),t.extra.push(["Las horas de esta pared","Una pared que mira al este recibe Sol por la ma\xF1ana y una que mira al oeste, por la tarde. Cerca del mediod\xEDa la luz llega rasante, la sombra se alarga y sale de la placa. El panel Orientaci\xF3n de la pared da las horas de cada \xE9poca."])}nt(n,"table")&&t.extra.push([tr(n)==="analema"?"El ocho de arriba":"La gr\xE1fica de arriba",i?"Muestra cu\xE1nto adelanta o atrasa el Sol cada mes. Es una explicaci\xF3n: las curvas horarias ya incluyen esos minutos y no hay que sumarlos.":"Da los minutos que se suman a la hora del Sol seg\xFAn el mes."])}return(Ii(n)||e==="libra"&&n.base!=="fija")&&(t.set+=" La base se inclina entre dos mejillas. El \xEDndice se\xF1ala la latitud: en casa, la tuya.",t.extra.push(["La base basculante","El reloj est\xE1 calculado para una latitud. Si lo llevas a otra, incl\xEDnalo la diferencia y volver\xE1 a ver el Sol igual que en casa."+(e==="libra"?" Vale para todo el hemisferio norte.":" Admite 15\xB0 a cada lado.")]),e==="libra"&&(t.steps=t.steps.map(o=>o.replace(/cuña/g,"horquilla")))),nt(n,"ring")&&e!=="patio"&&t.extra.push(["El anillo de zonas","Tiene dos escalas. La fija son horas, de 0 a 24, con una raya cada 10 minutos y la noche en azul. La otra lleva ciudades y gira. No marca grados ni direcciones. G\xEDrala hasta que tu ciudad quede frente a la hora le\xEDda. Cada ciudad queda entonces frente a su propia hora. Ejemplo de invierno: con Zaragoza en las 13 h, Londres est\xE1 en las 12 h y Tokio en las 21 h, de noche. El asterisco indica que en verano all\xED es una hora m\xE1s. Las rayas finas son los dem\xE1s husos: mira el de tu destino en la tabla de ciudades y cu\xE9ntalo desde una ciudad con nombre, con ayuda de las horas"+(i?".":". Con la escala solar, usa el nonio: pon la raya de los minutos del mes frente a la hora le\xEDda y tu ciudad marcar\xE1 la hora civil.")]),e!=="vetro"&&tr(n)&&t.extra.push(["El aro del a\xF1o",(tr(n)==="analema"?"Lleva dos veces el analema, la figura que dibuja el Sol si se mira a la misma hora todo el a\xF1o. Busca la fecha en el ocho: las rayas largas son el d\xEDa 1 de cada mes y las cortas, el 11 y el 21. La l\xEDnea que pasa por ese punto da los minutos, de +15 a \u221215.":"Cada mes tiene tres cifras, una por decena, con los minutos del d\xEDa central. La l\xEDnea dorada dibuja el mismo valor.")+" "+({"Ecuaci\xF3n del tiempo \xB7 la escala ya la incluye":"La escala de este reloj ya cuenta esos minutos: no los sumes.","Minutos que hay que girar la escala":"Son los minutos que se gira la escala ese d\xEDa."}[nr(n)]||"S\xFAmalos a la hora que marca el Sol.")]),["subsolaris","orbis","vetro"].includes(e)&&nt(n,"seasons")!=="ninguno"&&t.extra.push(["Las curvas del a\xF1o","Cada curva es el camino de la luz el d\xEDa 21 de un mes. El Sol sube y baja por la misma altura, as\xED que casi todas valen para dos meses. Una fecha propia tambi\xE9n se\xF1ala a su d\xEDa gemelo."]),e==="libra"&&i&&(t.use+=" Para leer la hora civil, gira el limbo la correcci\xF3n del d\xEDa antes de fijarlo con la pinza."),t}var h_={ES:"Europe/Madrid",GB:"Europe/London",DE:"Europe/Berlin",FR:"Europe/Paris",IT:"Europe/Rome",JP:"Asia/Tokyo",CN:"Asia/Shanghai",AR:"America/Argentina/Buenos_Aires",EC:"America/Guayaquil",PT:"Europe/Lisbon",IN:"Asia/Kolkata",NL:"Europe/Amsterdam"};function p_(n,e,t){return e==="ES"&&t<-13?"Atlantic/Canary":{"New York":"America/New_York",Sydney:"Australia/Sydney",S\u00EDdney:"Australia/Sydney","Ciudad de M\xE9xico":"America/Mexico_City","Los Angeles":"America/Los_Angeles"}[n]||h_[e]||""}function Dl(n,e,t){let i=Date.parse(n+"T00:00Z")+e*1e3,a=new Intl.DateTimeFormat("en-GB",{timeZone:t,year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"}),r=i;for(let o=0;o<4;o++){let s=Object.fromEntries(a.formatToParts(r).map(l=>[l.type,+l.value])),c=Date.UTC(s.year,s.month-1,s.day,s.hour%24,s.minute,s.second)-i;if(!c)return(i-r)/36e5;r-=c}throw RangeError("Hora local inexistente")}function qd(){try{return JSON.parse(localStorage.getItem("solar.place.3"))||{}}catch{return{}}}function _m(n){try{localStorage.setItem("solar.place.3",JSON.stringify({...qd(),...n,city:"Personalizada"}))}catch{}}var vm=[["Zaragoza","ES",41.65,-.89],["Madrid","ES",40.42,-3.7],["Quito","EC",-.18,-78.47],["Buenos Aires","AR",-34.6,-58.38],["S\xEDdney","AU",-33.87,151.21]],bm=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");function Mm({root:n,lat:e,lon:t,name:i,elev:a,zone:r,select:o,commit:s}){n.classList.add("sunPlace");let c=n.querySelector("#atlas"),l=n.querySelector("#matches"),u=document.createElement("small");u.setAttribute("role","status"),c.after(u);let h,p=()=>h?.setAttribute("transform","translate("+(180+Number(t.value))+" "+(90-Number(e.value))+")");for(let x of[e,t])x.addEventListener("input",p),x.addEventListener("change",()=>{x.value&&x.checkValidity()&&(i.value="",o.value="Personalizada",u.textContent="Verifica el huso de las coordenadas.")});function d([x,g,m,_]){if(m<Number(e.min)){u.textContent="Libra requiere una latitud del hemisferio norte.",o.value="Personalizada";return}i.value=x,e.value=(+m).toFixed(4),t.value=(+_).toFixed(4),o.value="Personalizada",a.value=0,l.replaceChildren();let v=p_(x,g,+_);v&&(r.value=v),u.textContent=v?"Comprueba la altitud del lugar.":"Verifica el huso y la altitud del punto elegido.",p(),s()}if(!o.options.length)for(let x of[...vm.map(g=>g[0]),"Personalizada"])o.add(new Option(x,x));o.value="Personalizada",o.onchange=x=>{x.stopPropagation();let g=vm[o.selectedIndex];g&&d(g)};function f(){c.innerHTML='<svg class="world" viewBox="0 0 360 180" aria-label="Elige un punto o introduce las coordenadas debajo"><path fill="#557575" fill-rule="evenodd" d="'+coast+'"/><path stroke="#b2d8d5" opacity=".32" d="M0 90H360M180 0V180"/><circle r="4" fill="#ffbf64" stroke="#151b1e" stroke-width="2"/></svg>';let x=c.firstChild;h=x.lastChild,p(),x.onclick=g=>{let m=new DOMPoint(g.clientX,g.clientY).matrixTransform(x.getScreenCTM().inverse());d(["","",Math.max(-90,Math.min(90,90-m.y)),Math.max(-180,Math.min(180,m.x-180))])},i.oninput=()=>{let g=bm(i.value.trim());if(l.replaceChildren(),g.length<2)return;let m={London:"londres",Lisbon:"lisboa",Tokyo:"tokio",Beijing:"pekin","New York":"nueva york",Sydney:"sidney"};for(let _ of cities.filter(v=>bm(v[0]).startsWith(g)||m[v[0]]?.startsWith(g)).slice(0,6)){let v=document.createElement("button");v.type="button",v.textContent=_[0]+" \xB7 "+_[1],v.onclick=()=>d(_),l.append(v)}}}if(typeof coast<"u"&&typeof cities<"u")f();else{let x=document.createElement("script");x.src="/sunring-design/atlas.js",x.onload=()=>{f(),document.dispatchEvent(new Event("solar-atlas"))},x.onerror=()=>u.textContent="Mapa no disponible. Puedes introducir las coordenadas.",document.head.append(x)}return p}var Xd=Math.round,nn=n=>(Xd(n)>0?"+":Xd(n)<0?"\u2212":"")+Math.abs(Xd(n)),Ws=n=>[Math.floor(Gt(n)/3600),Math.floor(Gt(n)/60)%60].map(e=>String(e).padStart(2,"0")).join(":"),jd=(n,e)=>{if(n.autoZone&&n.tz)try{return Dl(e,43200,n.tz)}catch{}return n.zone};function Yd(n){let e=yt(n),t=Math.min(jd(n,e+"-01-01"),jd(n,e+"-07-01")),i=Zt(n),a=ha(n.date),r=60*t-4*n.longitude,o=60*(n.zone-t),s=i.solar-a*60,c=s+r*60,l=c+o*60,u=Ft(e).days.map(d=>({...d,total:60*jd(n,d.date)-4*n.longitude-d.e})),h=[["Hora solar aparente",Ws(i.solar),"La que marca la sombra. Son las 12 cuando el Sol cruza tu meridiano."],["Hora solar media",Ws(s),nn(-a)+" min \xB7 se resta la ecuaci\xF3n del tiempo del d\xEDa"],["Hora del huso",Ws(c),nn(r)+" min \xB7 4 minutos por cada grado que te separa del meridiano "+(t<0?"\u2212":"")+Math.abs(t*15)+"\xB0"],["Hora civil",Ws(l),o?nn(o)+" min \xB7 horario de verano":"Sin horario de verano en esta fecha"]],p=Array.from({length:12},(d,f)=>[1,15].map(x=>u.find(g=>g.month===f&&g.day===x)));return{steps:h,days:u,table:p,lon:r,winter:t}}var Zd=[["A Coru\xF1a",-8.41,1],["Zaragoza",-.89,1],["Las Palmas",-15.42,0],["Ciudad de M\xE9xico",-99.13,-6],["Quito",-78.47,-5],["Buenos Aires",-58.38,-3]].map(([n,e,t])=>{let i=60*t-4*e;return{name:n,lon:e,zone:t,minutes:i,noon:Ws(43200+i*60)}}),Jd="Ene Feb Mar Abr May Jun Jul Ago Sep Oct Nov Dic".split(" ");function f_(n,e,t,i,a={l:12,r:3,t:4,b:8}){let r=n.map(e),o=Math.floor((Math.min(...r)-2)/10)*10,s=Math.ceil((Math.max(...r)+2)/10)*10,c=s-o>70?20:10,l=d=>a.l+(t-a.l-a.r)*d/(n.length-1),u=d=>i-a.b-(d-o)*(i-a.b-a.t)/(s-o),h=[[]];r.forEach((d,f)=>{f&&Math.abs(d-r[f-1])>20&&h.push([]),h.at(-1).push([l(f),u(d)])});let p=[];for(let d=o;d<=s;d+=c)p.push([d,u(d)]);return{lines:h,ticks:p,x:l,y:u,values:r,w:t,h:i,pad:a,months:n.flatMap((d,f)=>d.day===1?[[Jd[d.month],l(f),l(f+15)]]:[])}}function m_(n,e,t,i={l:14,r:8,t:6,b:12},a=5){let r=l=>i.l+(e-i.l-i.r)*(l+18)/36,o=l=>t-i.b-(t-i.t-i.b)*(l+25)/50,s=l=>[r(-l.e),o(l.dec)],c=[];return n.forEach((l,u)=>{if(![1,11,21].includes(l.day))return;let h=s(l),p=s(n[(u+n.length-1)%n.length]),d=s(n[(u+1)%n.length]),f=Math.hypot(d[0]-p[0],d[1]-p[1]),x=[-(d[1]-p[1])/f,(d[0]-p[0])/f],g=[0,3].includes(l.month)?1:-1;c.push({day:l.day,at:h,normal:x,label:l.month===8?[h[0]-a*2.2,h[1]]:[h[0]+g*a*1.25*x[0],h[1]+g*a*x[1]],text:"1 "+Jd[l.month].toLowerCase()})}),{w:e,h:t,pad:i,line:[...n,n[0]].map(s),marks:c,xs:[-15,-10,-5,0,5,10,15].map(l=>[l,r(l)]),ys:[-20,-10,0,10,20].map(l=>[l,o(l)])}}function Sm(n,e){let t=m_(e,360,420,{l:34,r:14,t:12,b:26},15),{w:i,h:a,pad:r}=t,o=n.createElement("figure"),s=c=>c.toFixed(1);return o.className="timeChart",o.innerHTML='<figcaption>El analema \xB7 altura del Sol y minutos que se suman</figcaption><svg viewBox="0 0 '+i+" "+a+'" role="img" aria-label="Analema del a\xF1o"><g class="net">'+t.xs.map(([,c])=>'<path d="M'+s(c)+" "+r.t+"V"+(a-r.b)+'"/>').join("")+t.ys.map(([,c])=>'<path d="M'+r.l+" "+s(c)+"H"+(i-r.r)+'"/>').join("")+'</g><g class="tags">'+t.xs.map(([c,l])=>'<text x="'+s(l)+'" y="'+(a-9)+'" text-anchor="middle">'+nn(c)+"</text>").join("")+t.ys.map(([c,l])=>'<text x="'+(r.l-6)+'" y="'+s(l+3.5)+'" text-anchor="end">'+nn(c)+"\xB0</text>").join("")+t.marks.filter(c=>c.day===1).map(c=>'<text x="'+s(c.label[0])+'" y="'+s(c.label[1]+3.5)+'" text-anchor="middle">'+c.text.slice(2)+"</text>").join("")+'</g><polyline points="'+t.line.map(c=>c.map(s).join(",")).join(" ")+'"/><g class="marks">'+t.marks.map(c=>'<circle cx="'+s(c.at[0])+'" cy="'+s(c.at[1])+'" r="'+(c.day===1?3.6:1.8)+'"/>').join("")+"</g></svg>",o}function $d(n,e,t,i){let o=f_(e,t,360,150,{l:34,r:8,t:10,b:22}),s=n.createElement("figure"),c=f=>f.toFixed(1);s.className="timeChart",s.innerHTML='<figcaption></figcaption><svg viewBox="0 0 360 150" role="img"><g class="net">'+o.ticks.map(([,f])=>'<path d="M'+o.pad.l+" "+c(f)+"H"+(360-o.pad.r)+'"/>').join("")+'</g><g class="tags">'+o.ticks.map(([f,x])=>'<text x="'+(o.pad.l-6)+'" y="'+c(x+3.5)+'" text-anchor="end">'+nn(f)+"</text>").join("")+o.months.map(([f,,x])=>'<text x="'+c(x)+'" y="143" text-anchor="middle">'+f+"</text>").join("")+"</g>"+o.lines.map(f=>'<polyline points="'+f.map(x=>x.map(c).join(",")).join(" ")+'"/>').join("")+'<g class="cursor" visibility="hidden"><path d="M0 '+o.pad.t+"V"+(150-o.pad.b)+'"/><circle r="4"/></g></svg><output></output>';let[l,u,h]=s.children,p=u.querySelector(".cursor");l.textContent=i,u.setAttribute("aria-label",i);let d="Toca o recorre la curva para ver un d\xEDa.";return h.textContent=d,u.onpointermove=u.onpointerdown=f=>{let x=u.getBoundingClientRect(),g=Math.max(0,Math.min(e.length-1,Math.round(((f.clientX-x.left)*360/x.width-o.pad.l)/(360-o.pad.l-o.pad.r)*(e.length-1))));p.setAttribute("visibility","visible"),p.setAttribute("transform","translate("+c(o.x(g))+" 0)"),p.lastChild.setAttribute("cy",c(o.y(o.values[g]))),h.textContent=e[g].day+" "+Jd[e[g].month].toLowerCase()+" \xB7 "+nn(o.values[g])+" min"},u.onpointerleave=()=>{p.setAttribute("visibility","hidden"),h.textContent=d},s}var{abs:qs,sqrt:g_,hypot:Kd,round:x_}=Math,oa=n=>(n/1e3).toFixed(2).replace(".",",");function Xs(n){let{A:e,B:t,hours:i,hour:a,dates:r}=ai(n),o=g_(Math.max(0,e*e-t*t)),s=i.map(c=>{let[l,u]=a(c*60);return{h:c,x:l,y:u,west:Kd(l+e,u),east:Kd(l-e,u)}});return{A:e,B:qs(t),c:o,rows:s,dates:r.map(([c,l],u)=>({label:c.slice(8).replace(/^0/,"")+" "+sc[u>>1],y:l})),rope:2*e+2*o}}function js(n,e=178){let{A:t,B:i,c:a,rows:r,dates:o}=Xs(n),s=(e-52)/(2*t),c=Math.max(i*s,n.size*.23*s,16),l=2*c+44,u=(e-14)/2,h=16+c,p=(S,w)=>[u+S*s,h-w*s],d=[],f=[],x=(S,w=0)=>d.push({points:S,type:w}),g=(S,w,A,T=3,y=0)=>f.push({x:S,y:w,t:A,size:T,rot:y}),m=(S,w,A=.9)=>x(Array.from({length:17},(T,y)=>[S+A*Math.cos(y*Math.PI/8),w+A*Math.sin(y*Math.PI/8)])),_=(S,w,A,T=0)=>{let y=qs(S[1]-w[1])<1e-6;x([S,w]);for(let N of[S,w])x([[N[0]-1.1,N[1]+1.1],[N[0]+1.1,N[1]-1.1]]);let M=[(S[0]+w[0])/2,(S[1]+w[1])/2];y?g(M[0]+T,M[1]-2,A,3.2):g(M[0]+2.2,M[1],A,3.2,90)};x(Array.from({length:121},(S,w)=>p(t*Math.sin(w*Math.PI/60),i*Math.cos(w*Math.PI/60))),2),x([p(-t*1.05,0),p(t*1.05,0)],2),x([[u,h+c+3],[u,8]],1),x([[u-1.6,11],[u,7],[u+1.6,11]],1),g(u,4,"N",4.2),x([p(-.1225*2*t,.23*2*t),p(.1225*2*t,.23*2*t),p(.1225*2*t,-.23*2*t),p(-.1225*2*t,-.23*2*t),p(-.1225*2*t,.23*2*t)],2);for(let[S,w]of o.entries())if(S%2===0){let[A,T]=p(0,w.y);x([[A,T],[A+(S<12?-3:3),T]],1)}for(let{h:S,x:w,y:A}of r){let[T,y]=p(w,A),M=Kd(T-u,y-h)||1,N=qs(T-u)<4;m(T,y,1.1),g(N?T+(T<u?-4.4:4.4):T+(T-u)/M*4.6,y+(y-h)/M*4.6,String(S),3.6)}for(let[S,w]of[[-t,"O"],[t,"E"]]){let[A,T]=p(S,0);x([[A-1.5,T-1.5],[A+1.5,T+1.5]],1),x([[A-1.5,T+1.5],[A+1.5,T-1.5]],1),g(A+(S<0?-13.5:13.5),T,"Estaca "+w,2.7)}for(let S of[-a,a]){let[w,A]=p(S,0);m(w,A,.7),g(w,A+3.6,"F",2.8)}let v=h+c;_([u-t*s,v+17],[u+t*s,v+17],oa(2*t)+" m");for(let S of[-t,t])x([[u+S*s,h+2],[u+S*s,v+18]],2);a*s>4&&(_([u-a*s,v+9],[u,v+9],oa(a)+" m",a*s>30?-a*s*.2:0),_([u,v+9],[u+a*s,v+9],oa(a)+" m",a*s>30?a*s*.2:0));let b=e-8;_([b,h-i*s],[b,h+i*s],oa(2*i)+" m");for(let S of[-i,i])x([p(0,S),[b+1,h-S*s]],2);let[R]=p(-.1225*2*t,0);return g(R-2.4,h,oa(.46*2*t)+" m",2.7,-90),g(e/2,l-3,"Escala aproximada 1:"+x_(1/s)+" \xB7 cotas en metros \xB7 F: focos de la elipse",2.9),{name:"plano-acotado",title:"Plano acotado",w:e,h:l,paths:d,texts:f,outline:[]}}function Qd(n,e){let{A:t,c:i,rope:a,rows:r}=Xs(n),o=oa,s=r.reduce((c,l)=>qs(l.x)<qs(c.x)?l:c,r[0]);return["Clava una estaca en el centro. Cuelga una plomada de un tr\xEDpode sobre ella. Marca su sombra "+(e?"a las "+e+" del d\xEDa elegido, que es el mediod\xEDa solar":"en el mediod\xEDa solar")+". Esa l\xEDnea va de norte a sur.","Traza la perpendicular con un tri\xE1ngulo de 3, 4 y 5: mide 3 m sobre la l\xEDnea norte y 4 m sobre la otra. La diagonal debe medir 5 m.","Sobre la perpendicular, clava la estaca O a "+o(t)+" m al oeste del centro y la estaca E a "+o(t)+" m al este. Entre ellas hay "+o(2*t)+" m.","Para cada hora, engancha una cinta en cada estaca. Cruza las dos distancias de la tabla en el lado indicado y marca el punto.","Comprueba la curva con el m\xE9todo del jardinero: clava dos piquetes en los focos, a "+o(i)+" m del centro, y pasa una cuerda cerrada de "+o(a)+" m. Tensa la cuerda con una tiza y gira. La tiza pasa por todas las horas.","Mide el calendario desde el centro sobre la l\xEDnea norte\u2013sur. Coloca la losa con junio hacia el norte.","Antes de fijar nada, ponte sobre la fecha y comprueba dos horas separadas. La de las "+s.h+" es la m\xE1s pr\xF3xima a la l\xEDnea norte\u2013sur."]}var Ha=class{parse(e,t={}){t=Object.assign({binary:!1},t);let i=t.binary,a=[],r=0;e.traverse(function(m){if(m.isMesh){let _=m.geometry,v=_.index,b=_.getAttribute("position");r+=v!==null?v.count/3:b.count/3,a.push({object3d:m,geometry:_})}});let o,s=80;if(i===!0){let m=r*2+r*3*4*4+80+4,_=new ArrayBuffer(m);o=new DataView(_),o.setUint32(s,r,!0),s+=4}else o="",o+=`solid exported
`;let c=new q,l=new q,u=new q,h=new q,p=new q,d=new q;for(let m=0,_=a.length;m<_;m++){let v=a[m].object3d,b=a[m].geometry,R=b.index,S=b.getAttribute("position");if(R!==null)for(let w=0;w<R.count;w+=3){let A=R.getX(w+0),T=R.getX(w+1),y=R.getX(w+2);f(A,T,y,S,v)}else for(let w=0;w<S.count;w+=3){let A=w+0,T=w+1,y=w+2;f(A,T,y,S,v)}}return i===!1&&(o+=`endsolid exported
`),o;function f(m,_,v,b,R){c.fromBufferAttribute(b,m),l.fromBufferAttribute(b,_),u.fromBufferAttribute(b,v),R.isSkinnedMesh===!0&&(R.applyBoneTransform(m,c),R.applyBoneTransform(_,l),R.applyBoneTransform(v,u)),c.applyMatrix4(R.matrixWorld),l.applyMatrix4(R.matrixWorld),u.applyMatrix4(R.matrixWorld),x(c,l,u),g(c),g(l),g(u),i===!0?(o.setUint16(s,0,!0),s+=2):(o+=`		endloop
`,o+=`	endfacet
`)}function x(m,_,v){h.subVectors(v,_),p.subVectors(m,_),h.cross(p).normalize(),d.copy(h).normalize(),i===!0?(o.setFloat32(s,d.x,!0),s+=4,o.setFloat32(s,d.y,!0),s+=4,o.setFloat32(s,d.z,!0),s+=4):(o+="	facet normal "+d.x+" "+d.y+" "+d.z+`
`,o+=`		outer loop
`)}function g(m){i===!0?(o.setFloat32(s,m.x,!0),s+=4,o.setFloat32(s,m.y,!0),s+=4,o.setFloat32(s,m.z,!0),s+=4):o+="			vertex "+m.x+" "+m.y+" "+m.z+`
`}}};var{PI:gt,abs:Vt,sin:Li,cos:Wa,hypot:qt}=Math,Ga=(n,e)=>Array.from({length:n},(t,i)=>e(i)),an=n=>Number(n.toFixed(3));function wm(n){return(n||"").split("M").slice(1).map(e=>(e.match(/[-.\d]+,[-.\d]+/g)||[]).map(t=>{let[i,a]=t.split(",").map(Number);return[i-180,90-a]}))}function Em(n,e=1,t=[],i=gi(n)){let a=n.model,r=Rn(a,n.size,n),{R:o,D:s,b:c}=r,l=[],u=[];if(vt[a])return co(n);let h=!1,p=(U,G=0)=>{let D=[];function H(){D.length>1&&l.push({points:D,type:G,rim:h}),D=[]}for(let O of U){if(!O){H();continue}D.length&&qt(...O.map((V,W)=>V-D[D.length-1][W]))>o*.32&&G===2&&H(),D.push(O)}H()},d=(U,G,D)=>u.push({p:U,t:String(G),rim:h,big:D}),f=a==="cielo"||a==="chronos",x=a==="polaris",g=a==="subsolaris",m=a==="vetro",_=Os(n),v=at(n),b=Ft(yt(n)),R=b[i?"up":"down"],S=g&&Pi(n.latitude,ui(n.latitude,pn(n.date||"2026-06-08")),n.dome==="esfera completa"),w=(U,G,D=0)=>[...Nt(U,G,D),G];if(f||x){h=!0;let U=n.division||(a==="chronos"?1:5);for(let G=0;G<1440;G+=U){let D=((G-_+1440)%1440-720)*gt/720;if(a==="chronos"&&Vt(D)>gt/2+1e-8||a==="cielo"&&v&&gt-Vt(Math.atan2(Li(D),Wa(D)))<.17)continue;let H=G%60===0,O=G%15===0,V=(H?.32:O?.24:G%5===0?.16:.1)*(x?6.6:c),W=I=>x?w(o-I,D,e):w(o,D,-c/2+I);p([W(.1),W(.1+V)],H?1:0),H&&d(W(x?4.25:c*.7),G/60)}if(a==="cielo"&&v){let G=at(n)?-_+Xn(n):0,D=O=>w(o,gt+(G-O.e)*gt/720,O.dec/23.44*c*.36),H=b.days;p([...H.filter((O,V)=>V%4===0),H[0]].map(D),1);for(let O of H)if(O.day===1){let V=D(O);p([w(o,V[3]-.012,V[2]),w(o,V[3]+.012,V[2])])}}if(x&&v)for(let G=-20;G<=20;G++){let D=(G-_+1440)%1440*gt/720;p([w(o-6.2,D,e),w(o-(G%5?5.6:5),D,e)],G?0:1)}if(!x)return{lines:l,labels:u};h=!1}let A=n.latitude*Ve,T=(U,G)=>{if(x)return G*e<0?null:Nt((o-8)*(1-Vt(G)/(gt/2)),U,e);let D=na(A,U,G),H=Ba(a,r,n,D);return!H||(g?S.inside(H.map(O=>O/o))<0:qt(...H)>o)?null:H};if(!m){if(n.map!==!1)for(let U of t)p(U.map(([G,D])=>T((n.longitude-G)*Ve,D*Ve)),2);if(x){for(let U=0;U<24;U++)p([Nt(1.2,U*gt/12,e),Nt(o-8,U*gt/12,e)]);for(let U=1;U<=5;U++)p(Ga(121,G=>Nt((o-8)*U/6,G*gt/60,e)));for(let U=-180;U<180;U+=5){let G=(n.longitude-U)*Ve;p([Nt(o-8,G,e),Nt(o-(U%15?8.9:9.8),G,e)],U%15?0:1),U%15===0&&d(Nt(o-11.4,G,e),U===-180?"12":(U>0?"+":U<0?"\u2212":"")+Vt(U/15),.62)}return{lines:l,labels:u}}}let y=m&&nt(n,"table"),M=U=>U&&Vt(U[0])<o*.95&&U[1]<s*(y?.035:.2)&&U[1]>-s*.56,N=[],F=m&&Rt(n).raised?er(Rt(n)):[],k=U=>F.some(({x:G,y:D,along:[H,O]})=>Vt((U[0]-G)*H+(U[1]-D)*O)<s*.026&&Vt((U[1]-D)*H-(U[0]-G)*O)<s*.052),P=(U,G,D)=>{if(F.length){for(let[H,O]of[[U,-1],[D,1]])if(H)for(let V of[0,-.03,.03]){let W=[H[0]+V*s,H[1]+O*s*.028,0];if(M(W)&&!k(W)&&N.every(I=>qt(I[0]-W[0],I[1]-W[1])>s*.037)&&[-1,1].every(I=>qt(W[0]-I*(o-r.inset),W[1]+.58*s-r.inset)>s*.08)){d(W,G),N.push(Object.assign([...W],{wide:s*.05}));return}}}else if(U){let H=[U[0]*.985,U[1]-s*.028,0],O=()=>[-1,1].every(V=>qt(H[0]-V*(o-r.inset),H[1]+.58*s-r.inset)>s*.08);for(let V=0;V<8&&!O();V++)H[0]-=Math.sign(H[0])*s*.01;O()&&N.every(V=>qt(V[0]-H[0],V[1]-H[1])>s*.035)&&(d(H,G),N.push(H))}};for(let U=0;U<24;U++){let G=(U-12)*gt/12;if(m&&v){let D,H;for(let[O,V]of[[0,b.up],[1,b.down]])p(V.filter((W,I)=>I%4===0||I===V.length-1).map(({dec:W,e:I})=>{let X=na(A,oo(n,U*60,I),W*Ve),ae=X[2]>0?Ba(a,r,n,X):null;return!M(ae)||ae[1]<-.52*s?null:((!D||ae[1]<D[1])&&(D=ae),(!H||ae[1]>H[1])&&(H=ae),ae)}),O);P(D,U,H)}else if(m&&Rt(n).raised){let D,H;p(Ga(48,O=>{let V=na(A,G,(O/47-.5)*46.88*Ve),W=V[2]>0?Ba(a,r,n,V):null;return!M(W)||W[1]<-.52*s?null:((!D||W[1]<D[1])&&(D=W),(!H||W[1]>H[1])&&(H=W),W)}),U===12?1:0),P(D,U,H)}else if(m){let D=Rt(n),H=null;for(let W=-23;W<=23;W+=2){let I=na(A,G,W*Ve);if(I[2]>0&&D.transform(I)[2]>0){H=Ba(a,r,n,I);break}}if(!H)continue;let O=Math.min(o/Vt(H[0]),(H[1]>0?.22:.58)*s/Vt(H[1]));if(!Number.isFinite(O))continue;p([[0,0,0],H.map(W=>W*O*.84)],U===12?1:0);let V=H.map(W=>W*O*.91);for(let W=0;W<12&&[.22,-.58].some(I=>qt(Vt(V[0])-(o-r.inset),V[1]-(I>0?I*s-r.inset:I*s+r.inset))<.075*s);W++)V=V.map(I=>I*.97);N.every(W=>qt(W[0]-V[0],W[1]-V[1])>4)&&(d(V,U),N.push(V))}else{let D=X=>p(R.filter((ae,ne)=>ne%4===0||ne===R.length-1).map(({dec:ae,e:ne})=>T(oo(n,X,ne),ae*Ve)),X===720?1:0);v?D(U*60):p(Ga(91,X=>T(G,(X-45)*Ve)),U===12?1:0),g&&(v?D(U*60+30):p(Ga(47,X=>T(G+gt/24,(X-23)*Ve))));let H=g?S.j<0:n.latitude<0,O=R.reduce((X,ae)=>(H?ae.dec>X.dec:ae.dec<X.dec)?ae:X),V=v?oo(n,U*60,O.e):G,W=(g?27:28)*Ve*(H?-1:1),I=T(V,-W)||(g?null:T(V,W)||T(V,0));I&&N.every(X=>qt(X[0]-I[0],X[1]-I[1],X[2]-I[2])>4)&&(d(I,U),N.push(I))}}if(Gh(n,v&&!m?i:void 0).forEach(({dec:U,t:G,own:D},H)=>{let O=Ga(361,Z=>{let j=na(A,(Z-180)*Ve,U*Ve);if(m&&j[2]<=0)return null;let L=m?Ba(a,r,n,j):T((Z-180)*Ve,U*Ve);return m&&!M(L)?null:L});p(O,D||U===0||Vt(U)>23.4?1:0);let V=O.filter(Boolean),W=m||g?.62:.78,I=W*s*(m?.036:g?.04:.032),X=G.length*I*.52,ae=Z=>N.some(j=>Vt(j[0]-Z[0])<(X+(j.wide||s*.035))/2&&qt(j[1]-Z[1],(j[2]||0)-(Z[2]||0))<I*1.02)||!!m&&[-1,1].some(j=>qt(Z[0]-j*(o-r.inset),Z[1]+.58*s-r.inset)<s*.08),ne=Z=>m?M(Z)&&Vt(Z[0])+X/2<o*.96:qt(Z[0],Z[1])+X*.3<o*.95,pe=[],fe=g?Math.floor(V.length*.2):0;for(let Z of H%2?[V.slice().reverse(),V]:[V,V.slice().reverse()]){!g&&Z.length>3&&pe.push([Z[0][0]+Math.sign(Z[0][0])*(X/2+I*.3),Z[0][1],0]);for(let j of Z.slice(fe)){if(pe.length>700)break;qt(...j.map((L,te)=>L-Z[0][te]))>X*.62&&pe.push(m?[j[0],j[1]+I*.6,0]:j)}}if(F.length){let[Z,j]=Rt(n).node;pe.sort((L,te)=>qt(te[0]-Z,te[1]-j)-qt(L[0]-Z,L[1]-j))}let le=pe.find(Z=>(g||ne(Z))&&!ae(Z)&&!k(Z));le&&(d(le,G,W),N.push(Object.assign([...le],{wide:X})))}),m){let U=Rt(n),[G,D]=U.raised?U.node:[0,0];p([[G-2,D,0],[G+2,D,0]],1),p([[G,D+2,0],[G,D-2,0]],1)}else g||d([0,o-2.5,0],"N");return{lines:l,labels:u}}function qa(n,e=[]){let t=n.model,i=Rn(t,n.size,n),{R:a,D:r,H:o,b:s,aperture:c}=i,l=[],u=t==="polaris",h=t==="cielo"||t==="chronos",p=t==="vetro",d=t==="subsolaris",f=n.latitude<0?180:0,x=n.dome==="esfera completa",g=t==="cielo"?eh(n):0,m=(A,T,y,M,N,F,k,P=2.4,C=()=>0)=>{let U=[],G=[];for(let{points:H,type:O,rim:V}of N.lines){let W=[],I=()=>{W.length>1&&U.push({points:W,type:O,rim:V}),W=[]};for(let X of H){let ae=F(X);ae?W.push(ae):I()}I()}for(let{p:H,t:O,rim:V,big:W}of N.labels){let I=F(H);I&&G.push({x:I[0],y:I[1],t:O,rim:V,size:(W||1)*P,rot:C(I,V)})}let D={name:A,title:T,w:y,h:M,paths:U,texts:G,outline:k};return l.push(D),D},_=(A,T=a,y=a)=>({r:A,x:T,y}),v=(A,T)=>({points:[[0,0],[A,0],[A,T],[0,T]]});if(vt[t])return S();if(Bt(n)){let A=r/160;for(let C of qa({...n,size:160,stand:"de mesa",ring:!1,table:!1},e))(C.name==="norte"||C.name==="sur")&&l.push(Am(C,A));let{low:T,span:y,radius:M}=i.floorRod,N=T[0]-T[1]+8,F=Math.max(30,2*gt*M),k={lines:[],labels:[]};for(let C=y[0];C<=y[1];C++){let U=T[0]+4-i.floorRod.reach(C);k.lines.push({points:[[0,U],[C%5?3:6,U]],type:C%5?0:1}),C%5===0&&k.labels.push({p:[10,U],t:C+"\xB0"})}let P=[];for(let C of y_)if(C.latitude*n.latitude>0){let U=T[0]+4-i.floorRod.reach(Vt(C.latitude));if(Vt(C.latitude)<y[0]||Vt(C.latitude)>y[1]||P.some(G=>Vt(G-U)<3))continue;P.push(U),k.labels.push({p:[21,U],t:C.name,big:.8})}return m("varilla-latitud","Escala de latitud de la varilla",F,N,k,C=>C,[v(F,N)],2.6),S()}let b=at(n)&&(d||t==="orbis"),R=gi(n);for(let[A,T]of u?[[1,R],[-1,R]]:b?[[1,R],[1,!R]]:[[1,R]]){let y=Em(n,A,e,T),M=b?T?"diciembre-junio":"junio-diciembre":"",N=b?" \xB7 "+Lh[T?"up":"down"]:"";if(d){let F=Pi(n.latitude,ui(n.latitude,pn(n.date||"2026-06-08")),x);y.lines.push({points:Ga(241,k=>{let P=k*gt/120;return F.at(P,F.reach(P)*.999).map(C=>C*a)}),type:1}),y.labels.push({p:F.at(gt/2,F.reach(gt/2)*.9).map(k=>k*a),t:F.j>0?"N":"S"})}if(h){let F=(t==="cielo"?2:1)*gt*a;m("banda-interior","Banda horaria interior",F,s,y,k=>{let P=k[3]-g;return[F/2+(g?Math.atan2(Li(P),Wa(P)):P)*a,s/2-k[2]]},[v(F,s)],Math.min(s*.36,gt*a/12*.36),()=>f)}else if(d)for(let F=0;F<24;F++){let k=gt/24,P=(2*F+1)*k,C=2*a*k,U=D=>{let H=Math.atan2(D[0],D[1])-P,O=Math.atan2(Li(H),Wa(H));if(Vt(O)>k+1e-8)return null;let V=Math.atan2(qt(D[0],D[1]),D[2]);return[C/2+a*O*Li(V),a*V]},G=Ga(101,D=>{let H=gt/2*(D<51?D:101-D)/50;return[C/2+(D<51?1:-1)*a*k*Li(H),a*H]});y.lines.some(D=>D.points.some(U))&&m((M&&M+"-")+"huso-"+String(F+1).padStart(2,"0"),"Huso "+(F+1)+" de 24"+N,C,a*gt/2,y,U,[{points:G}],2.3)}else if(p){let F=Rt(n),k=m("fachada","Fachada",r,i.h,y,P=>[a+P[0],r*.22-P[1]],[v(r,i.h),...[-1,1].flatMap(P=>[i.inset,i.h-i.inset].map(C=>_(2.6,a+P*(a-i.inset),C))),...F.raised?fo(F).map(P=>({points:P.map(([C,U])=>[a+C,r*.22-U])})):[]],r*.036);if(nt(n,"table")){let P=hp(n,.13*r,.022*r,.74*r,.155*r,r*.0165,at(n)?"Ecuaci\xF3n del tiempo \xB7 los ochos ya la incluyen":nr(n));k.paths.push(...P.paths),k.texts.push(...P.texts)}}else m(u?A>0?"norte":"sur":"difusor"+(M&&"-"+M),u?"Cara "+(A>0?"norte":"sur"):"Escala del difusor"+N,r,r,y,F=>[a+A*F[0],a-F[1]],[_(a),...u?[_(A>0?a-6:a-7.25),_(A>0?a-6.25:a-7.5),_(1.12)]:[]],u?3:r*.032,([F,k],P)=>u&&P?Math.atan2(F-a,a-k)/Ve+180:0)}if(i.rim&&(h||u)&&l.push(Xh(i,t==="cielo"&&n.mount==="colgante")),(t==="cielo"||u&&at(n))&&w(),t==="orbis"){let A=i.mask;m("mascara","M\xE1scara del orificio",2*A,2*A,{lines:[],labels:[]},null,[_(A,A,A),_(c/2,A,A)])}return S();function S(){return nt(n,"ring")&&l.push(...yo(n,Xr(n),ka(n)?nt(n,"ring"):Hi)),nt(n,"table")&&!p&&l.push(vo(n,Xr(n),nt(n,"ring"))),l}function w(){let{days:A}=Ft(yt(n)),T="EFMAMJJASOND";if(t==="cielo"){let D=2*a*Math.tan(24.5*Ve),H=16,O={lines:[{points:[[H/2,0],[H/2,D]],type:1}],labels:[]};for(let V of A)if(V.day===1||V.day===15){let W=D/2-a*Math.tan(V.dec*Ve),I=V.month<6?-1:1;O.lines.push({points:[[H/2,W],[H/2+I*(V.day===1?3:1.6),W]],type:0}),V.day===1&&O.labels.push({p:[H/2+I*(V.month%2?6:4.6),W],t:T[V.month]})}for(let V of n.dates||[]){let W=A.find(X=>X.date.slice(5)===V.d),I=D/2-a*Math.tan(W.dec*Ve);O.lines.push({points:[[H/2-3.4,I],[H/2+3.4,I]],type:1}),O.labels.push({p:[H/2+(W.month<6?5:-5),I],t:V.name||V.d.slice(3)+"/"+V.d.slice(0,2),big:Math.min(.8,5/((V.name||"00/00").length||1))})}m("regla-fechas","Regla de fechas",H,D,O,V=>V,[v(H,D)],1.9)}if(!at(n))return;let y=Xn(n),M=122,N=52,F=D=>9+D*109/(A.length-1),k=D=>y-D.e,P=Math.floor((y-17)/5)*5,C=Math.ceil((y+15)/5)*5,U=D=>N-7-(D-P)*(N-13)/(C-P),G={lines:[],labels:[]};for(let D=P;D<=C;D+=5)G.lines.push({points:[[9,U(D)],[118,U(D)]],type:2}),G.labels.push({p:[5,U(D)],t:String(D)});A.forEach((D,H)=>{D.day===1&&G.lines.push({points:[[F(H),U(P)],[F(H),U(C)]],type:2}),D.day===15&&G.labels.push({p:[F(H),N-3.5],t:T[D.month]})}),G.lines.push({points:A.map((D,H)=>[F(H),U(k(D))]),type:1}),m("tarjeta-correccion","Minutos que se suman a la hora solar",M,N,G,D=>D,[v(M,N)],2.4)}}var eh=n=>gt/2+(30-(Os(n)%60+60)%60)*gt/720,y_=ki;function Am(n,e){let t=i=>i.map(a=>a*e);return{...n,w:n.w*e,h:n.h*e,paths:n.paths.map(i=>({...i,points:i.points.map(t)})),texts:n.texts.map(i=>({...i,x:i.x*e,y:i.y*e,size:i.size*e})),outline:n.outline.map(i=>i.points?{points:i.points.map(t)}:{r:i.r*e,x:i.x*e,y:i.y*e}),...n.fills?{fills:n.fills.map(i=>i.map(t))}:{}}}function th(n,e,t){if(Bt(n))return Am(th({...n,size:160,stand:"de mesa"},e,t),n.size/160);let i=n.model,{R:a,D:r}=Rn(i,n.size,n);if(vt[i]){let s=ai(n).A*1.25,c=co(n),l=([h,p])=>[s+h,s-p],u=n.latitude<0?180:0;return{w:2*s,h:2*s,paths:c.lines.map(h=>({...h,points:h.points.map(l)})),texts:c.labels.map(({p:h,t:p,big:d})=>{let[f,x]=l(h);return{x:f,y:x,t:p,size:s*(d?.05:.031),rot:u,big:d}}),outline:[]}}if(i==="subsolaris"){let s=Em(n,1,t),c=l=>{let u=Math.atan2(qt(l[0],l[1]),l[2])/(gt/2)*a,h=Math.atan2(l[0],l[1]);return[a+u*Li(h),a-u*Wa(h)]};return{w:r,h:r,paths:s.lines.map(l=>({...l,points:l.points.map(c)})),texts:s.labels.map(({p:l,t:u,big:h})=>{let[p,d]=c(l),f=Math.atan2(l[0],l[1]);return{x:p,y:d,t:u,size:r*.04*(h||1),rot:0,basis:[Wa(f),Li(f),Li(f),-Wa(f)]}}),outline:[],bold:!0}}let o=qa(n,t)[i==="polaris"&&e<0?1:0];return o.bold=i==="orbis",i==="polaris"&&n.map!==!1&&t&&(o.fills=t.filter(s=>s.some(([,c])=>c*e>0)).map(s=>s.map(([c,l])=>{let u=Math.max(0,l*e)*Ve,h=(n.longitude-c)*Ve,p=(a-8)*(1-u/(gt/2));return[a+e*p*Li(h),a-p*Wa(h)]}))),o}var v_=["#142b2e","#a05b23","#54837f"];function Tm(n,e){let t=vt[n.model]?Nh(n):{};for(let i of[...vt[n.model]?[js(n)]:[],...qa(n,e)])t[i.name+".svg"]=nh(i);return t}function nh({w:n,h:e,paths:t,texts:i,outline:a,fills:r}){let o=s=>s.points?'<path d="M'+s.points.map(c=>c.map(an).join(" ")).join("L")+'Z"/>':'<circle cx="'+an(s.x)+'" cy="'+an(s.y)+'" r="'+an(s.r)+'"/>';return'<svg xmlns="http://www.w3.org/2000/svg" width="'+an(n+4)+'mm" height="'+an(e+4)+'mm" viewBox="-2 -2 '+an(n+4)+" "+an(e+4)+'"><g fill="none" stroke="#146061" stroke-width=".12">'+(r||[]).map(s=>'<path fill="#cfd9e2" stroke="none" d="M'+s.map(c=>c.map(an).join(" ")).join("L")+'Z"/>').join("")+a.map(o).join("")+t.map(s=>'<path stroke="'+v_[s.type]+'" stroke-width="'+[.16,.24,.12][s.type]+'" d="M'+s.points.map(c=>c.map(an).join(" ")).join("L")+'"/>').join("")+'</g><g fill="#172c2a" text-anchor="middle" font-family="Georgia,serif">'+i.map(s=>'<text font-size="'+an(s.size)+'" x="'+an(s.x)+'" y="'+an(s.y)+'" dominant-baseline="central"'+(s.rot?' transform="rotate('+an(s.rot)+" "+an(s.x)+" "+an(s.y)+')"':"")+">"+s.t+"</text>").join("")+"</g></svg>"}var Cm={magic:"0.19.0",dial:"0.9.0",digital:"0.12.0",video:"0.8.0",picture:"0.8.0",poem:"0.8.0",calendar:"0.8.0",ring:"0.10.0",engine:"0.6.0",custom:"0.8.0",planar:"0.13.0",shadow:"0.5.0"};var Nl=n=>Math.abs(n.latitude).toFixed(2).replace(".",",")+"\xB0 "+(n.latitude<0?"S":"N")+" \xB7 "+Math.abs(n.longitude).toFixed(2).replace(".",",")+"\xB0 "+(n.longitude<0?"O":"E"),Ul="No mires nunca al Sol, ni directamente ni a trav\xE9s de una pieza \xF3ptica.";function zl(n,e,t,i){let a=(r,o)=>r.toUpperCase()+`
`+o.join(`
`);return["SunDial \xB7 "+e.name+" \xB7 "+e.label+`
Prototipo `+Cm.dial+" \xB7 medidas en mm",a("Este ejemplar",[(n.locality?n.locality+" \xB7 ":"")+Nl(n),"Fecha de ajuste "+n.date+" \xB7 UTC "+(n.zone>=0?"+":"")+n.zone,...n.model==="vetro"?["Pared que mira al "+Hs(n)]:e.adjust?[e.adjust+": "+n.setting]:[],t]),a("Piezas",i.map(r=>r.qty+" \xD7 "+r.label+" \xB7 "+r.material+" \xB7 "+r.size.map(o=>o.toFixed(1)).join(" \xD7 ")+(r.note?`
    `+r.note:""))),a("Contenido",["piezas/   s\xF3lidos STL en su orientaci\xF3n de impresi\xF3n","corte/    contornos SVG a escala real para l\xE1ser o fresadora","escalas/  graduaciones SVG a escala real","piezas.csv y cuaderno.pdf  lista de materiales y gu\xEDa ilustrada"]),a("Montaje",e.steps.map((r,o)=>o+1+". "+r)),a("Orientaci\xF3n",[e.set]),a("Lectura",[e.use]),a("Comprobaci\xF3n",[e.check]),a("Geometr\xEDa",[e.math]),a("Antes de fabricar",["Imprime las escalas al 100 %, sin ajustar a la p\xE1gina, y mide una de ellas.","Haz una probeta de cada encaje. Las muescas tienen 0,1 mm de holgura por lado. Compensa el ancho de corte de tu m\xE1quina.","Los s\xF3lidos son nominales. No hay validaci\xF3n f\xEDsica ni garant\xEDa de precisi\xF3n.","Torniller\xEDa, adhesivos, pel\xEDculas y acabado \xF3ptico no se incluyen."]),Ul,"Dise\xF1o propio"+(n.model?" inspirado en un principio de lectura conocido \xB7 "+Cl(n.model):"")+`.
Costas de Natural Earth. C\xE1lculo solar de SunEngine, sin refracci\xF3n atmosf\xE9rica.`].join(`

`)+`
`}var{sin:ni,cos:Di,PI:et,max:zt,min:Pn,sqrt:Rm,tan:Pm}=Math,jr=n=>new q(...n),hi=(n=0)=>new Ne().set(0,0,1,n,1,0,0,0,0,1,0,0,0,0,0,1),Xt=(n,e,t)=>new Ne().makeTranslation(n,e,t),Et=4,Fl=3;function Im(n,e,t,i){let{inner:a,rim:r}=n,o=e+zt(2.6,n.D*.022),s=[],c=1.1,l=Pn(3.4,(r-a)*.62),u=(b,R,S)=>Ut(a,b,R,S),h=b=>{let R=t[0],S=t[1],w=Math.asin(o/a),A=[[R,-o],[R,-e],[S,-e],[S,e],[R,e],[R,o]];return{a:w,pts:b>0?A:A.map(([T,y])=>[-T,-y])}},p=b=>[[b*c,b*Rm(a*a-c*c)],[b*c,b*(a+l)],[-b*c,b*(a+l)],[-b*c,b*Rm(a*a-c*c)]],d=Math.acos(c/a),f=h(1);if(i){let b=h(-1);return s.push(...f.pts,...u(f.a,d,40),...p(1).slice(1,3),...u(et-d,et-b.a,40),...b.pts,...u(et+b.a,et+d,40),...p(-1).slice(1,3),...u(2*et-d,2*et-f.a,40)),{outline:kt(r,180),holes:[Ni(s)]}}let x=.3,g=(a+r)/2,m=(r-a)/2,_=et/2+x,v=(b,R)=>Ut(m,R,R+et,14,g*Di(b),g*ni(b)).slice(1,-1);return s.push(...Ut(r,-_,_,160),...v(_,_),...u(_,et-d,8),...p(1).slice(1,3).reverse(),...u(d,f.a,40),...f.pts.slice().reverse(),...u(-f.a,-d,40),...p(-1).slice(1,3).reverse(),...u(-(et-d),-_,8),...v(-_,et-_)),{outline:Ni(s),holes:[]}}function Ni(n){return n.filter((e,t)=>{let i=n[(t+1)%n.length];return Math.hypot(e[0]-i[0],e[1]-i[1])>.02})}function Ys(n){let e=n.model,t=Rn(e,n.size,n),{R:i,D:a,t:r,b:o,L:s,H:c,inner:l,rim:u,aperture:h}=t,p=[],d=a/120,f=(S,w,A,T,{place:y,split:M=[0,0,1],opacity:N=1,frame:F="local",qty:k=1,flat:P,contour:C,note:U="",spare:G,context:D,length:H}={})=>{let O=A.clone();y&&A.applyMatrix4(y),p.push({name:S,label:w,geo:A,print:O,flat:P,material:T,split:M,opacity:N,frame:F,qty:k,contour:C,note:U,spare:G,context:D,length:H})},x=(S,w,A,T,y,M,N={})=>{f(S,w,ia(A,T,y,N.edge??Pn(.5,y*.12)),M,{...N,contour:{outline:A,holes:T,thick:y}})},g=(S,w,A,T,y={})=>{let M=A,N=l-Pn(3,.04*a),F=Pn(2.6,1.4+.01*a),k=[[1,M],[1,N+1.6],[F,N+.7],[F,N-.7],[1.35,N-1.7],[1.75,N-2.6],[1,N-4]],P=T?2*zt(...T.map(C=>C[0])):2;f(S,w,Je([[0,-M],...k.map(([C,U])=>[C,-U]),...T||[],...k.slice().reverse(),[0,M]]),"acero",{split:[0,0,1.9],note:(T&&P>2.5?"Torneado de una pieza \xB7 \xD8 m\xE1ximo "+P.toFixed(1)+" mm \xB7 ":"\xD8 2 mm \xB7 ")+"largo "+(2*M).toFixed(1)+" mm",...y})},m=()=>{let S=u-l,w=u+zt(11,.15*a),A=.42,T=zt(4,.045*a),y=ka(n)?Xr(n):.415*a,M=Va(ka(n)?n:{...n,ring:!1},y,T),N=[.115*a,.07*a,.062*a,.105*a],F=.075*a;t.floor=-w-T-M;let k=H=>{let O=H*ni(A),V=-H*Di(A),W=[(u+2.4*d+1.2)*ni(A+.035),-(u+2.4*d+1.2)*Di(A+.035)],I=ra([W,[N[1]+.05*a,-u-.035*a],[N[2],-w+.055*a],[N[3],-w]],12),X=[[O,V],...I,[F,-w],[F,-w-T-M]];return Ni([...Ut(H,-et/2-A,-et/2+A,36),...X.slice(1),...X.slice(1).reverse().map(([ae,ne])=>[-ae,ne])])},P=[0,-u-zt(4.6,.045*a)],C=kt(1.65,24,...P);for(let H of[-1,1])x(H<0?"mejilla-izquierda":"mejilla-derecha","Mejilla de la cuna",k(u-.72*S),[C],Fl,"nogal",{place:hi(H<0?-Et/2-Fl-.1:Et/2+.1),frame:"world",split:[H*.75,0,-.35],note:"Placa de 3 mm. Se cortan dos iguales"});x("separador","Separador y tope del aro",k(u+.15),[C],Et,"laton",{place:hi(-Et/2),frame:"world",split:[0,0,-.75],note:"Placa de 4 mm. El arco superior apoya el canto del aro"});let U=aa(Et+2*Fl+.4,2*F+.3),G=.36*a;x("base","Base con caja para la cuna",kt(G,144),[U],T,"nogal",{place:Xt(0,0,-w-T),frame:"world",split:[0,0,-1.25],edge:T*.28}),x("zocalo","Z\xF3calo",kt(y,144),[U],M,"patina",{place:Xt(0,0,-w-T-M),frame:"world",split:[0,0,-1.75],edge:T*.28});let D=[[1.65,0],[4.6,0],[5,.5],[5,2.6],[4.2,3.4],[2.6,3.4],[2.6,4.4],[1.65,4.4]];for(let H of[-1,1]){let O=Et/2+Fl+.1;f(H<0?"pomo-izquierdo":"pomo-derecho","Pomo de apriete M3",Je(D),"laton",{frame:"world",split:[H*1.35,0,-.35],note:"\xD8 10 \xD7 4,4 mm. Pasador M3 \xD7 25",place:new Ne().set(0,0,H,H*O,0,H,0,P[0],-1,0,0,P[1],0,0,0,1)})}},_=()=>{let S=u-l,w=.2,A=u+7,T=A+7;t.floor=-u-.42*a;let y=k=>Ni([...Ut(k,et/2-w,et/2+w,20),...ra([[-(u+2)*ni(w),(u+2)*Di(w)],[-5,A-1.5],[-3.6,A+2.4],[0,A+3.8],[3.6,A+2.4],[5,A-1.5],[(u+2)*ni(w),(u+2)*Di(w)]],7)]),M=kt(1.65,24,0,A);for(let k of[-1,1])x(k<0?"abrazadera-izquierda":"abrazadera-derecha","Mejilla de la argolla",y(u-.6*S),[M],2,"laton",{place:hi(k<0?-Et/2-2.1:Et/2+.1),frame:"world",split:[k*.5,0,.5],note:"Placa de 2 mm. Se cortan dos iguales. El eje de simetr\xEDa es el \xEDndice de latitud"});x("corredera","Separador de la argolla",y(u+.15),[M],Et,"patina",{place:hi(-Et/2),frame:"world",split:[0,0,.7],note:"Placa de 4 mm. Desliza sobre el canto"});let N=5.6,F=Array.from({length:20},(k,P)=>{let C=P*et/10;return[N+1.1*Di(C),1.1*ni(C)]});f("argolla","Argolla de suspensi\xF3n",Je(F),"oro",{place:new Ne().makeTranslation(0,0,A+N-.4).multiply(new Ne().makeRotationX(et/2)),frame:"world",split:[0,0,.95],note:"Aro abierto de alambre \xD8 2,2 mm. Pasa por el taladro de las tres placas"}),f("cordon","Cord\xF3n",Gs(0,.7,0,.34*a),"nogal",{place:Xt(0,0,A+2*N-1.5),frame:"world",split:[0,0,1.2],context:!0})},v=(S,w,A)=>{let T=zt(12,.15*a),y=Ii(n)?0:zt(0,(Va(n,S+.08*a,0)-3)/T-.26),M=F=>-T+T*(F<.5?F+y:F+y*(.9-F)/.4);t.floor=-T-3;let N=[[0,-T],[S+.07*a,-T],[S+.08*a,-T+1],[S+.08*a,M(.26)],[S+.065*a,M(.34)],...ra([[S+.05*a,M(.4)],[S+.027*a,M(.55)],[S+.027*a,M(.75)],[S+.045*a,M(.88)]],6),[S+.05*a,-T+.9*T],[S+.05*a,-.6],[S+.045*a,0],...w];f(A,"Peana torneada",Je(N),"nogal",{split:[0,0,-1],frame:"world",note:"\xD8 "+(2*(S+.08*a)).toFixed(1)+" \xD7 "+T.toFixed(1)+" mm"});for(let F=0;F<3;F++){let k=F*2*et/3-et/2,P=S*.86;f("pie-"+(F+1),"Pie de nivelaci\xF3n",Je([[0,0],[4.2,0],[5,.7],[5,2.3],[4,3],[0,3]]),"laton",{place:Xt(P*Di(k),P*ni(k),-T-3),split:[0,0,-1.45],frame:"world",note:"\xD8 10 \xD7 3 mm. Tres unidades iguales"})}};if(vt[e]){let{hour:S,hours:w}=ai(n),A=a*.009,T=.024*a;for(let y of w)f("marca-"+y,"Baldosa horaria",Je([[0,-A],[T,-A],[T,-.22*A],[T*.93,0],[0,0]]),"laton",{place:Xt(...S(y*60)),split:[0,0,.32],frame:"world",note:"\xD8 "+(2*T).toFixed(0)+" \xD7 "+A.toFixed(0)+" mm. "+w.length+" unidades iguales"});x("calendario","Losa del calendario",di(-.1225*a,-.23*a,.1225*a,.23*a,.02*a),[],A,"piedra",{place:Xt(0,0,-A),split:[0,0,.7],frame:"world",edge:A*.2}),t.floor=-A}else if(e==="cielo"||e==="chronos"){let S=e==="cielo",w=Pn(.8,o*.09),A=[[i,-o/2],[i+r,-o/2],[i+r,-o/2+w],[i+r-.5,-o/2+2*w],[i+r-.5,o/2-2*w],[i+r,o/2-w],[i+r,o/2],[i,o/2]];f(S?"ecuador":"limbo",S?"Aro ecuatorial":"Limbo semicil\xEDndrico",S?Je(A):Je(A,et),"laton",{place:S?null:new Ne().makeRotationZ(et),split:[0,-.55,0],note:"Banda de "+o.toFixed(1)+" mm \xB7 radio interior "+i.toFixed(1)+" mm"});let{outline:T,holes:y}=Im(t,o/2+.12,[i+.05,i+r+.12],S);x("meridiano",S?"Aro meridiano":"Arco meridiano",T,y,Et,"patina",{place:hi(-Et/2),split:[0,.55,0],note:"Placa de 4 mm con muescas para la banda y el eje"});let M=l+Pn(3.4,(u-l)*.62)-.15,N=Rl(n);if(N){let F=gi(n),k=C=>"Usillo de "+(C?"diciembre a junio":"junio a diciembre"),P=C=>C?"usillo-diciembre-junio":"usillo-junio-diciembre";g(P(F),k(F),M,N.body),g(P(!F),k(!F),M,_o(i,yt(n),!F).body,{split:[-1.5,0,.9],spare:!0})}else if(S){let F=Ft(yt(n)).days.filter(k=>k.day===1).map(k=>i*Pm(k.dec*Ve)).sort((k,P)=>k-P);g("estilo","Eje con las fechas",M,F.flatMap(k=>[[1,k-.2],[.72,k-.08],[.72,k+.08],[1,k+.2]]))}else g("estilo","Eje de sombra",M);if(S){let F=(n.ball||5)/2,k=Math.acos(1.15/F);f("esfera","Esfera deslizante",Je(Array.from({length:37},(P,C)=>{let U=(C/18-1)*k;return[F*Di(U),F*ni(U)]})),"oro",{place:Xt(0,0,i*Pm(n.setting*Ve)),split:[-1.1,0,0],note:"\xD8 "+2*F+" mm \xB7 taladro \xD8 2,3 mm"})}S&&n.mount==="colgante"?_():m()}else if(Bt(n)){let S=a/160,{th:w,radius:A,span:T,reach:y,total:M}=t.floorRod,N=n.latitude<0?-1:1,F=Math.abs(n.latitude);if(F<T[0]||F>T[1])throw RangeError("La varilla de suelo sirve de "+T[0]+"\xB0 a "+T[1]+"\xB0 de latitud.");let k=y(F),P=w/2,C=zt(10,.055*a),U=zt(8,.03*a),G=k*ni(F*Ve);f("mapa","Disco de los dos mapas",Je([[A+.15,-P],[i-7.5*S,-P],[i-7.5*S,0],[i-6.25*S,0],[i-6.25*S,P],[A+.15,P]]),"patina",{split:[0,0,.75],note:"\xD8 "+(a-12.5*S).toFixed(0)+" \xD7 "+w.toFixed(0)+" mm \xB7 canto escalonado"}),f("limbo","Aro horario giratorio",Je([[i-7.25*S,-P],[i,-P],[i,P],[i-6*S,P],[i-6*S,0],[i-7.25*S,0]]),"laton",{split:[0,0,-.45],note:"\xD8 "+a+" mm \xB7 gira sobre el canto del mapa"}),f("estilo","Varilla deslizante",Je([[0,-k],[A,-k+2*A],[A,M-k-A],[A*.6,M-k],[0,M-k]].map(([W,I])=>[W,N*I]).sort((W,I)=>W[1]-I[1])),"acero",{split:[0,0,1.6],note:"\xD8 "+(2*A).toFixed(1)+" mm \xB7 largo "+M.toFixed(0)+" mm \xB7 lleva grabada la latitud"});let D=N>0?[[A+.15,-P-.6*C],[C*.55,-P-.6*C],[C,-P],[A+.15,-P]]:[[A+.15,P],[C,P],[C*.55,P+.6*C],[A+.15,P+.6*C]];f("buje","Buje con mordaza",Je(D),"laton",{split:[0,0,-N*.9],note:"Fija la varilla con un prisionero M"+(A>3?6:4)});let H=-N*k*Math.cos(F*Ve),O=i*ni(F*Ve)-P*Math.cos(F*Ve);f("apoyo-punta","Apoyo de la punta",Je(((W,I)=>[[0,-I],[W,-I],[W,-.35*I],[W*.86,0],[0,0]])(U*1.5,U)),"laton",{place:Xt(0,H,-G),frame:"ground",split:[0,0,-.4],note:"\xD8 "+(3*U).toFixed(0)+" mm. Se ancla al suelo con un perno"}),x("apoyo-borde","Apoyo del borde",di(-.22*a,-U,.22*a,U,U*.4),[],U,"laton",{place:Xt(0,N*O,-G-U),frame:"ground",split:[0,0,-.4],note:"Con una ranura para el canto del disco. Dos pernos"}),t.floor=-G-U,t.stake={tip:H,edge:N*O,base:Math.abs(O*N-H)}}else if(e==="polaris"){f("mapa","Disco de los dos mapas",Je([[1.12,-1],[i-7.5,-1],[i-7.5,0],[i-6.25,0],[i-6.25,1],[1.12,1]]),"patina",{split:[0,0,.75],note:"\xD8 "+(a-12.5).toFixed(1)+" \xD7 2 mm \xB7 canto escalonado"}),f("limbo","Aro horario giratorio",Je([[i-7.25,-1],[i,-1],[i,1],[i-6,1],[i-6,0],[i-7.25,0]]),"laton",{split:[0,0,-.45],note:"\xD8 "+a+" mm \xB7 solape interior de 1,25 mm"});let{outline:S}=Im(t,1.2,[i-1.8,i+.15],!1);x("meridiano","Arco meridiano",S,[],Et,"patina",{place:hi(-Et/2),split:[0,.7,0],note:"Placa de 4 mm con muescas para el disco y el eje"}),g("estilo","Eje polar",l+Pn(3.4,(u-l)*.62)-.15),m()}else if(e==="vetro"){let k=function(){let V=xi*S.node[2]+Yn.thick*.5+2.5,W=Math.asin(1/N),I=Ut(N,-et/2+W,et/2-W,14);f("estilo","Estilo polar con nodo",Je([[0,-V],[1,-V],...I,[1,V],[0,V]]),"laton",{place:Xt(...S.node).multiply(new Ne().makeRotationFromQuaternion(F)),split:[0,0,1.5],note:"Varilla \xD8 2 \xD7 "+(2*V).toFixed(1).replace(".",",")+" mm \xB7 nodo \xD8 "+(2*N).toFixed(1)+" mm en el centro"});let X=er(S),ae=Math.abs(X[0].height-X[1].height)<.01;X.forEach(({x:ne,y:pe,height:fe,along:[le,Z],slot:j,head:L},te)=>{let Y=zt(4.2,L+1),$=ra([[Y,0],[L*.6,fe*.4],[L*.97,fe-L*.3]],8),ie=Yn.tab/2,ge=Ni([[-ie,-Yn.plate],[ie,-Yn.plate],[ie,0],...$,...Ut(L,-.1,et+.1,28,0,fe),...$.map(([J,oe])=>[-J,oe]).reverse(),[-ie,0]]),ce=j-1.05,B=[...Ut(1.05,0,et,14,0,fe+ce),...Ut(1.05,et,2*et,14,0,fe-ce)],E=new Ne().makeBasis(new q(-Z,le,0),new q(0,0,1),new q(le,Z,0)).setPosition(ne-le*Yn.thick/2,pe-Z*Yn.thick/2,0);x("soporte-"+(te+1),"Soporte del estilo",ge,[Ni(B)],Yn.thick,"laton",{place:E,split:[0,0,.75],length:ae?0:fe,note:(ae?"Dos iguales":te?"El de arriba":"El de abajo")+" \xB7 chapa de 2 mm \xB7 eje de la varilla a "+fe.toFixed(1).replace(".",",")+" mm de la placa"})})},P=function(){let{foot:V,neck:W}=fc(M.z,a),I=8,X=Array.from({length:I+1},(le,Z)=>{let j=Z/I;return[1+(V-1)*(1-j)**2.2,j*W]}),ae=Array.from({length:15},(le,Z)=>{let j=-et/2+Math.asin(1/N)+(et-Math.asin(1/N))*Z/14;return[Z===14?0:N*Di(j),s+N*ni(j)]}),ne=Je([[0,0],...X,...ae]),pe=ne.attributes.position,fe=new q;for(let le=0;le<pe.count;le++){fe.fromBufferAttribute(pe,le);let Z=fe.z;fe.z=0,fe.applyQuaternion(F);let j=Z<W?-fe.z/M.z*(1-Z/W):0;fe.addScaledVector(M,Z+j),Z===0&&(fe.z=0),pe.setXYZ(le,fe.x,fe.y,fe.z)}ne.computeVertexNormals(),f("estilo","Estilo polar con nodo",ne,"laton",{split:[0,0,1.1],note:"Varilla \xD8 2 mm \xB7 nodo \xD8 "+(2*N).toFixed(1)+" mm \xB7 base cortada a la pared"})},S=Rt(n),w=t.inset,A=i-w,T=.22*a-w,y=-.58*a+w;x("placa","Placa del cuadrante",di(-i,-.58*a,i,.22*a,.035*a),[...[[A,T],[-A,T],[A,y],[-A,y]].map(([V,W])=>kt(2.6,32,V,W)),...S.raised?fo(S):[]],3,"cristal",{place:Xt(0,0,-3),split:[0,0,.1],note:"Metacrilato de 3 mm, color a elegir"});let M=jr(S.axis),N=Pn(2.4,1.5+.006*a),F=new cn().setFromUnitVectors(new q(0,0,1),M);S.raised?k():P();let C=[[A,T],[-A,T],[A,y],[-A,y]],{rel:U,depth:G,legs:D,roll:H}=__(n,C),O=D.every(V=>Math.abs(V-D[0])<.01);p.wall={rel:U,depth:G,legs:D,roll:H},C.forEach(([V,W],I)=>{let X=D[I];f("separador-"+(I+1),"Separador de pared",Je([[1.7,0],[5,0],[5,X],[1.7,X]]),"acero",{place:Xt(V,W,-3.1-X),split:[0,0,-.7],qty:1,length:O?0:X,note:O?"\xD8 10 \xD7 "+X.toFixed(0)+" mm \xB7 paso M3. Cuatro iguales":["Arriba, derecha","Arriba, izquierda","Abajo, derecha","Abajo, izquierda"][I]+" \xB7 \xD8 10 \xD7 "+X.toFixed(1)+" mm, con pie de r\xF3tula"}),f("embellecedor-"+(I+1),"Embellecedor",Je([[0,0],[5,0],[5,1.3],[4,2.2],[0,2.6]]),"laton",{place:Xt(V,W,.05),split:[0,0,.75],note:"\xD8 10 mm. Cuatro iguales"})}),t.floor=-.58*a-.2*a}else if(e==="subsolaris"){let S=n.shell||1.5,w=i+S,A=n.setting/2,T=Pi(n.latitude,ui(n.latitude,pn(n.date||"2026-06-08")),n.dome==="esfera completa"),y=rm(T),M=T.j;f("pantalla",T.full?"Media esfera":"Pantalla recortada",nm(T,i,w),"vidrio",{split:[0,M*.35,.75],opacity:.34,note:"Radio interior "+i.toFixed(1)+" \xB7 pared "+S+" mm. El STL sirve de molde"});let N=w*y.height,F=w*y.radius,k=T.full?2*et:2*y.half+.16,P=new Ne().makeBasis(new q(1,0,0),T.full?new q(0,1,0):jr(T.out),T.full?new q(0,0,1):jr(T.pole));!T.full&&P.determinant()<0&&P.makeBasis(new q(-1,0,0),jr(T.out),jr(T.pole)),f("aro","Aro de la pantalla",Je([[F+.1,N-1.6],[F+3.6,N-1.6],[F+3.6,N+1.6],[F+.1,N+1.6]],k),"laton",{place:P.multiply(new Ne().makeRotationZ(et/2+et-k/2)),split:[0,M*.75,.2],note:"Secci\xF3n 3,5 \xD7 3,2 mm. Sigue "+(T.full?"el borde":"el paralelo de invierno")});let C=T.full?.03:zt(.02,(59-M*n.latitude)*Ve),U=w+.3,G=.86*i,D=Ii(n)?zt(4,.05*a):Va(n,.37*a,zt(4,.05*a)),H=.62*i,O=.74*i;t.floor=-G-D;let V=-Math.acos(Pn(1,(H+3.5)/(U+7))),W=Ut(U+7,V,C+.03,40),I=Ut(U,-Math.acos(Pn(1,(H-3.5)/U)),C+.03,40),X=Ni([...W,...I.reverse(),[H-3.5,-G-D],[H+3.5,-G-D]]).map(([fe,le])=>[M*fe,le]);x("mensula","M\xE9nsula de la pantalla",M<0?X.reverse():X,[],Et,"patina",{place:hi(-Et/2),frame:"world",split:[0,M*.55,-.3],note:"Placa de 4 mm. Sostiene el aro y encaja en la base"}),T.full&&x("mensula-2","M\xE9nsula de la pantalla",(M<0?X.slice():X.slice().reverse()).map(([fe,le])=>[-fe,le]),[],Et,"patina",{place:hi(-Et/2),frame:"world",split:[0,-M*.55,-.3],note:"Placa de 4 mm. Dos iguales, una a cada lado"});let ae=aa(Et+.3,7.3,0,M*H);x("base","Base de Lucida",kt(O,144),[ae,...T.full?[aa(Et+.3,7.3,0,-M*H)]:[],kt(4.1,40)],D,"nogal",{place:Xt(0,0,-G-D),frame:"world",split:[0,0,-.95],edge:D*.25});let ne=A+5,pe=zt(3.6,.055*a);f("columna","Columna del espejo",Je([[0,-G-D],[4,-G-D],[4,-G],[pe+5,-G],[pe+5,-G+1.6],...ra([[pe+2.6,-G+3.2],[pe,-G+.3*G],[pe*.86,-.45*G],[pe,-.2*G],[ne-.6,-6.4]],7),[ne,-5.8],[ne,-4.6],[ne-.7,-4.2],[ne-.7,-3.6],[ne,-3.2],[ne,-.6],[ne-.6,0],[A+.1,0],[A+.1,-1],[0,-1]]),"laton",{split:[0,0,-.2],frame:"world",note:"Torneada. Rebaje de 1 mm para enrasar el espejo"}),f("espejo","Espejo de primera superficie",Gs(0,A,-1,0),"espejo",{split:[0,0,.42],note:"\xD8 "+n.setting+" \xD7 1 mm"})}else if(e==="orbis"){let{top:S,mask:w}=t,A=(i-S)/c,T=zt(3.5,.05*a),y=.15,M=F=>i-A*F+y,N=S>i;f("bloque","Bloque \xF3ptico",Je([[0,0],[i,0],[S,c],[0,c]]),"vidrio",{split:[0,0,.6],opacity:.36,note:"Caras plana y pulida \xB7 \xEDndice "+n.setting}),f("difusor","Difusor con la escala",Gs(0,i,-2,0),"opalo",{split:[0,0,-.3],note:"Metacrilato opal de 2 mm"}),N||f("montura","Montura del diafragma",Je([[M(c-T),c-T],[M(c-T)+1.6,c-T],[M(c)+1.6,c-.4],[M(c)+1.2,c],[M(c),c]]),"laton",{split:[0,0,1.05],note:"Ajusta sobre el cono. No sobresale de la cara superior"}),f("diafragma",N?"Disco negro con orificio":"M\xE1scara con orificio",Gs(h/2,w,c,c+(N?.4:.1)),"negro",{split:[0,0,1.45],note:"Orificio \xD8 "+h+" mm \xB7 pel\xEDcula opaca"}),N?f("aro","Asiento del cono",Je([[M(0),0],[i+.05*a,0],[i+.05*a,3],[M(6)+1.2,6],[M(6),6]]),"laton",{split:[0,0,.2],note:"Centra el bloque sobre el difusor. El peso lo mantiene en su sitio"}):f("aro","Aro de retenci\xF3n",Je([[M(3),0],[i+.05*a,0],[i+.05*a,1.6],[i+.035*a,3],[M(3),3]]),"laton",{split:[0,0,.2],note:"Sujeta el bloque contra el difusor"}),v(i,[[i+.15,0],[i+.15,-2],[0,-2]],"peana")}else throw Error("Modelo desconocido");Ii(n)&&R(),p.engraved=[];let b=ka(n)||t.rim&&!Bt(n)?Object.fromEntries(qa(n).map(S=>[S.name,S])):{};ka(n)&&p.engraved.push(...Ll(n,{put:f,sheet:x,drawn:b,z:t.floor,radius:Xr(n)})),b["latitud-ciudades"]&&p.engraved.push({sheet:b["latitud-ciudades"],frame:"local",tone:"patina",place:new Ne().set(0,0,-1,-Et/2-.04,-1,0,0,0,0,1,0,0,0,0,0,1)});function R(){let{rb:S,cheek:w,foot:A,clear:T,top:y,ground:M}=Wd(n),N=t.floor+3,F=t.floor-T,k=Va(n,M,5),P=4,C=Ni([[-A,F-k-N],[A,F-k-N],[A,F-N],...ra([[A,F-N],[A*.72,F-N+T*.45],[y*1.02,-y*.3]],8).slice(1),...Ut(y,-.15,et+.15,40),...ra([[-y*1.02,-y*.3],[-A*.72,F-N+T*.45],[-A,F-N]],8)]);for(let D of[-1,1])x(D<0?"horquilla-izquierda":"horquilla-derecha","Mejilla de la horquilla",C,[kt(1.65,24)],P,"patina",{place:hi(D<0?-w-P:w).multiply(Xt(0,N,0)),frame:"ground",split:[D*.7,0,-.5],note:"Placa de 4 mm. La oeste lleva el sector de latitud"});x("suelo","Base de la horquilla",kt(M,144),[-1,1].map(D=>aa(P+.3,2*A+.3+.04*D,D*(w+P/2),0)),k,"nogal",{place:Xt(0,0,F-k),frame:"ground",split:[0,0,-2],edge:.4});let U=Ni([[-1.6,-2.4],[1.6,-2.4],[1.6,0],[.25,y-3.4],[-.25,y-3.4],[-1.6,0]]);x("indice","\xCDndice de latitud",U,[],1,"oro",{place:hi(-w-P-1.15).multiply(Xt(0,N,0)),split:[-.9,0,-.5],frame:"world",note:"Gira con la peana y se\xF1ala la latitud"});for(let D of[-1,1])f(D<0?"perno-izquierdo":"perno-derecho","Perno de giro M3",Je([[0,0],[4.6,0],[5,.5],[5,2.6],[4,3.4],[0,3.4]]),"laton",{frame:"ground",split:[D*1.1,0,-.5],note:"Se rosca en el canto de la peana. Aprieta para fijar",place:new Ne().set(0,0,D,D*(w+P+1.2),0,D,0,0,-1,0,0,N,0,0,0,1)});let G=jh(n.latitude,y);p.sector={sheet:G,frame:"ground",tone:"patina",place:new Ne().set(0,0,-1,-w-P-.05,-1,0,0,0,0,1,0,N,0,0,0,1)},p.pivot=N,t.floor=F-k}return p.sector&&p.engraved.push(p.sector),p.stake=t.stake,p.floor=t.floor,p}function __(n,e){let t=p=>new Ne().makeBasis(...Oa(p).map(jr)),i=new Ne().makeRotationX((n.tilt||0)*Ve),a=t({...n,fix:"a la pared"}).transpose().multiply(i).multiply(t(n)),r=a.elements,o=n.size,s=o/2,c=(p,d,f)=>r[2]*p+r[6]*d+r[10]*f,l=[[s,.22*o],[-s,.22*o],[s,-.58*o],[-s,-.58*o]],h=Math.abs(r[10]-1)<1e-9?12.1:zt(...l.map(([p,d])=>-c(p,d,-3.1)))+4;return{rel:a,depth:h,roll:Math.atan2(r[1],r[0])/Ve,legs:e.map(([p,d])=>(c(p,d,-3.1)+h)/r[10])}}var ih=n=>n.toFixed(2).replace(".",",");function Ol(n){let{R:e,D:t,b:i,L:a,H:r,inner:o,rim:s}=Rn(n.model,n.size,n),c=l=>ih(l)+" mm";if(vt[n.model])return"Eje este\u2013oeste "+c(t)+" \xB7 eje norte\u2013sur "+c(2*Math.abs(ai(n).B))+" \xB7 estatura "+n.setting+" mm";switch(n.model){case"cielo":return"Radio interior "+c(e)+" \xB7 banda "+c(i)+" \xB7 \xD8 exterior "+c(2*s)+" \xB7 esfera \xD8 "+c(n.ball||5)+" a "+c(e*Math.tan(n.setting*Ve))+" del centro";case"chronos":return"Radio de lectura "+c(e)+" \xB7 banda "+c(i)+" \xB7 un minuto ocupa "+c(et*e/720)+" \xB7 arco \xD8 "+c(2*s);case"polaris":if(Bt(n)){let{total:l,span:u,reach:h}=Rn(n.model,n.size,n).floorRod,p=h(Pn(u[1],zt(u[0],Math.abs(n.latitude))));return"Disco \xD8 "+c(t)+" \xB7 varilla de "+c(l)+" \xB7 asoman "+c(p)+" bajo el centro \xB7 "+c(Math.hypot(p,e))+" entre los dos apoyos"}return"Disco \xD8 "+c(t)+" \xB7 arco \xD8 "+c(2*s)+" \xB7 eje \xD8 2 mm \xB7 juego radial del aro 0,25 mm";case"vetro":return"Placa "+t+" \xD7 "+(.8*t).toFixed(1).replace(".",",")+" \xD7 3 mm \xB7 "+(Rt(n).raised?"nodo a "+c(Rt(n).node[2])+" de la placa, sobre la cruz \xB7 ejes de los soportes a "+er(Rt(n)).map(l=>ih(l.height)).join(" y ")+" mm de altura":"punta del estilo desde la cruz: derecha, arriba y fuera "+Rt(n).axis.map(l=>ih(l*a)).join(" / ")+" mm");case"subsolaris":return"Radio interior "+c(e)+" \xB7 pared "+c(n.shell||1.5)+" \xB7 espejo \xD8 "+c(n.setting);case"orbis":return"\xD8 de base "+c(t)+" \xB7 altura "+c(r)+" \xB7 \xD8 superior "+c(2*Rn(n.model,n.size,n).top)+" \xB7 orificio \xD8 "+c(n.aperture||1.2)}}var M_={marfil:"Cer\xE1mica o PETG marfil",laton:"Lat\xF3n",patina:"Lat\xF3n patinado",acero:"Acero inoxidable",nogal:"Nogal o PETG",vidrio:"Metacrilato",cristal:"Metacrilato de color",espejo:"Espejo de primera cara",negro:"Pel\xEDcula opaca",opalo:"Metacrilato opal",piedra:"Piedra u hormig\xF3n",oro:"Lat\xF3n pulido"};function ah(n){let e=[];for(let t of Ys(n)){if(t.context){t.geo.dispose(),t.print.dispose();continue}let i=t.name.replace(/-(izquierd[ao]|derech[ao]|\d+)$/,""),a=e.find(o=>o.id===i&&(o.length||0)===(t.length||0));if(a){a.qty++,t.geo.dispose(),t.print.dispose();continue}t.print.computeBoundingBox();let r=t.print.boundingBox.getSize(new q).toArray();e.push({id:t.length?t.name:i,length:t.length,qty:1,label:t.label,material:M_[t.material],size:r,note:t.note,contour:t.contour,geo:t.print}),t.geo.dispose()}return e}var S_=n=>"M"+n.map(([e,t])=>+e.toFixed(3)+" "+ +(-t).toFixed(3)).join("L")+"Z";function rh({outline:n,holes:e}){let t=n.map(c=>c[0]),i=n.map(c=>-c[1]),a=Pn(...t)-2,r=Pn(...i)-2,o=zt(...t)-a+2,s=zt(...i)-r+2;return'<svg xmlns="http://www.w3.org/2000/svg" width="'+o.toFixed(3)+'mm" height="'+s.toFixed(3)+'mm" viewBox="'+[a,r,o,s].map(c=>c.toFixed(3)).join(" ")+'"><path fill="none" stroke="#d00000" stroke-width=".1" d="'+[n,...e].map(S_).join("")+'"/></svg>'}function Lm(n,e){let t={},i=new Ha,a=ah(n);for(let r of a){let{min:o}=(r.geo.computeBoundingBox(),r.geo.boundingBox);r.geo.translate(-o.x,-o.y,-o.z),t["piezas/"+r.id+".stl"]=i.parse(new Xe(r.geo),{binary:!0}).buffer,r.geo.dispose(),r.contour&&(t["corte/"+r.id+".svg"]=rh(r.contour))}for(let[r,o]of Object.entries(Tm(n,e)))t[(r.endsWith(".svg")?"escalas/":"")+r]=o;return t["piezas.csv"]=`pieza;cantidad;material;ancho_mm;fondo_mm;alto_mm;nota
`+a.map(r=>[r.label,r.qty,r.material,...r.size.map(o=>o.toFixed(2)),r.note].join(";")).join(`
`),t["proyecto.json"]=JSON.stringify(n,null,2),t["montaje.txt"]=zl(n,sa(n),Ol(n),a),t}var Bl=class extends Lr{constructor(){super();let e=new yn;e.deleteAttribute("uv");let t=new Ua({side:Kt}),i=new Ua,a=new Ml(16777215,900,28,2);a.position.set(.418,16.199,.3),this.add(a);let r=new Xe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Xe(e,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let s=new Xe(e,i);s.position.set(-5.607,-.754,-.758),s.rotation.set(0,.994,0),s.scale.set(1.97,1.534,3.955),this.add(s);let c=new Xe(e,i);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new Xe(e,i);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let u=new Xe(e,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let h=new Xe(e,i);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let p=new Xe(e,Yr(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);let d=new Xe(e,Yr(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let f=new Xe(e,Yr(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let x=new Xe(e,Yr(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let g=new Xe(e,Yr(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let m=new Xe(e,Yr(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Yr(n){let e=new Bn;return e.color.setScalar(n),e}var w_={lat\u00F3n:{laton:14263634,patina:2053971,oro:15779444},acero:{laton:12832466,patina:3425615,oro:15318376},cobre:{laton:13992792,patina:2639450,oro:15841671}},E_={laton:{color:14263634,metalness:.86,roughness:.3},patina:{color:2053971,metalness:.5,roughness:.42},oro:{color:15779444,metalness:.95,roughness:.16},acero:{color:14936554,metalness:.9,roughness:.22},nogal:{color:6041621,metalness:0,roughness:.82},vidrio:{color:8833988,metalness:0,roughness:.05},cristal:{color:1000005,metalness:.1,roughness:.16},espejo:{color:16185588,metalness:1,roughness:.04},negro:{color:1317919,metalness:0,roughness:.7},opalo:{color:15986140,metalness:0,roughness:.8},piedra:{color:14867661,metalness:0,roughness:.92},suelo:{color:13219986,metalness:0,roughness:.95},muro:{color:13022352,metalness:0,roughness:.97},marfil:{color:14273706,metalness:0,roughness:.62},barro:{color:12152650,metalness:.04,roughness:.62}};function In(n,e="lat\xF3n",t={}){let{opacity:i=1,...a}=t,r=new Ua({...E_[n],...a}),o=w_[e]?.[n];return o!==void 0&&a.color===void 0&&r.color.set(o),i<1&&Object.assign(r,{transparent:!0,opacity:i,depthWrite:!1,side:gn}),r}function la(n,e,{shadow:t=!0}={}){let i=new Xe(n.index?pm(n,.62):n,e);return i.castShadow=t&&!e.transparent,i.receiveShadow=!e.transparent,i}function Zs(n,e,t=2048){let i=Math.min(26,t/Math.max(n.w,n.h)),a=document.createElement("canvas");a.width=Math.max(2,Math.round(n.w*i)),a.height=Math.max(2,Math.round(n.h*i));let r=a.getContext("2d");r.scale(a.width/n.w,a.height/n.h);let o=Math.max(n.pen||(n.w>n.h*4?.2:n.h/(n.bold?330:480)),1.1/i),s=l=>{r.beginPath(),l.forEach(([u,h],p)=>p?r.lineTo(u,h):r.moveTo(u,h))};for(let l of n.fills||[])s(l),r.fillStyle=e.land,r.fill();r.lineJoin=r.lineCap="round";for(let{points:l,type:u,rim:h,night:p}of n.paths)s(l),r.lineWidth=o*[1,1.7,.75][u],r.strokeStyle=p?e.night:h?e.rim:[e.line,e.strong,e.map][u],r.stroke();r.textAlign="center",r.textBaseline="middle";for(let{x:l,y:u,t:h,size:p,rot:d,rim:f,basis:x,strong:g,night:m}of n.texts)r.save(),r.translate(l,u),x?r.transform(...x,0,0):d&&r.rotate(d*Math.PI/180),r.font=(g?"700 ":n.light?"400 ":"600 ")+p+'px Georgia,"DejaVu Serif",serif',r.fillStyle=f?e.rim:g?e.strong:m?e.night:e.text,r.fillText(h,0,p*.04),r.restore();let c=new La(a);return c.colorSpace=ln,c.anisotropy=8,new Bn({map:c,transparent:!0,depthWrite:!1,side:gn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}function kl(n,e,t=!1){let i=new St,a=n*.05,r=la(new Ur(n,n*1.012,a,144).rotateX(Math.PI/2).translate(0,0,e-a/2),In("suelo"),{shadow:!1});r.receiveShadow=!0,i.add(r);let o=document.createElement("canvas");o.width=o.height=1536;let s=o.getContext("2d");s.translate(768,768),s.scale(768,768),s.strokeStyle="#5a4a2e",s.fillStyle="#4b3d25";let c=(h,p,d=1)=>{s.globalAlpha=d,s.lineWidth=p,s.beginPath(),s.arc(0,0,h,0,7),s.stroke(),s.globalAlpha=1};if(t){s.strokeStyle="#6d5d3f";for(let h=1;h<9;h++){let p=h*.108;c(p,.0035,.34);let d=6+h*5;for(let f=0;f<d;f++){let x=(f+h%2/2)*2*Math.PI/d;s.globalAlpha=.3,s.lineWidth=.003,s.beginPath(),s.moveTo(p*Math.sin(x),-p*Math.cos(x)),s.lineTo((p+.108)*Math.sin(x),-(p+.108)*Math.cos(x)),s.stroke()}}s.globalAlpha=1}c(.975,.004),s.font='600 .085px Georgia,"DejaVu Serif",serif',s.textAlign="center",s.textBaseline="middle",["N","E","S","O"].forEach((h,p)=>{let d=p*Math.PI/2;s.fillStyle=p?"#4b3d25":"#a4421f",s.save(),s.scale(1/100,1/100),s.font='600 8.5px Georgia,"DejaVu Serif",serif',s.fillText(h,92.7*Math.sin(d),-92.7*Math.cos(d)+.4),s.restore()});let l=new La(o);l.colorSpace=ln,l.anisotropy=8;let u=new Xe(new Tn(2*n,2*n),new Bn({map:l,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));return u.position.z=e+n*6e-4,i.add(u),i}function Dm(n,e,t){let i=new bl(16643298,6258566,t?.3:1.9),a=new Or(16773330,3.4),r=new Or(12574180,.55),o=new Or(15134448,0);if(n.add(i,a,a.target,r,r.target,o,o.target),t){e.shadowMap.enabled=!0,e.shadowMap.type=Ad,e.toneMapping=Td,e.toneMappingExposure=1.02;let s=new Ir(e);n.environment=s.fromScene(new Bl,.04).texture,s.dispose(),n.environmentIntensity=.42,n.environmentRotation.set(Math.PI/2,0,0),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.radius=2.2}return(s,c,l,u=!1)=>{let h=s&&s.z>-.02;a.intensity=h?3.4:.5,a.castShadow=t&&!!h;let p=h?s:new q(-.4,-.6,.7).normalize();a.target.position.copy(c),a.position.copy(c).addScaledVector(p,l*3),Object.assign(a.shadow.camera,{left:-l,right:l,top:l,bottom:-l,near:l*.2,far:l*6}),a.shadow.camera.updateProjectionMatrix(),a.shadow.normalBias=l*.0012,a.shadow.bias=-4e-4,o.intensity=u?1.5:0,o.target.position.copy(c),o.position.copy(c).addScaledVector(p,-l*3),r.target.position.copy(c),r.position.copy(c).add(new q(l*2,-l*2.4,l*1.6))}}function Xa(n){n.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.map?.dispose(),e.material.dispose())}),n.clear()}var sh;function Js(){return!sh&&typeof coast=="string"&&(sh=wm(coast)),sh||[]}var Vl={line:"#e8f0df",strong:"#ffd48a",map:"#8fc3b9",text:"#fff6df",rim:"#2b1b08",land:"#3d8379"},Zr={line:"#33291a",strong:"#8c3b17",map:"#5f7f78",text:"#1f2a26",rim:"#2b1b08",land:"#c9b98f"},A_={cielo:Zr,chronos:Zr,polaris:Vl,vetro:{...Vl,text:"#ffffff",line:"#ffffff"},subsolaris:{...Vl,map:"#a9d8ce"},orbis:{...Zr,line:"#1c1c18",map:"#3f6f67"},patio:Zr},oh={patina:Vl,marfil:{...Zr,line:"#5b4a2c",strong:"#a2561a",map:"#97845c",text:"#3b3020",land:"#24405a",night:"#f3ead0"},laton:{...Zr,line:"#2b1b08",strong:"#7c2f10",text:"#241505"}};function T_(n){let e=u=>u.map(h=>h*n),t=u=>u.map(e),i=[],a=(u,h)=>i.push(la(u,In("barro","",{color:h}),{}));a(Wr(t([[0,0,.47,.05,.05],[0,0,.485,.088,.062],[0,0,.53,.094,.066],[0,0,.6,.08,.057],[0,0,.68,.09,.062],[0,0,.75,.104,.066],[0,0,.8,.1,.058],[0,0,.826,.062,.044],[0,0,.838,.034,.034]]),36),15853263);for(let u of[-1,1])a(Wr(t([[u*.05,0,.5,.05,.056],[u*.051,0,.42,.05,.056],[u*.052,.003,.28,.036,.041],[u*.053,-.006,.19,.034,.04],[u*.054,-.004,.06,.027,.032],[u*.054,-.004,.035,.028,.034]])),3099994),a(new zr(1,28,18).scale(.031*n,.071*n,.03*n).translate(u*.055*n,.028*n,.022*n),5977120),a(Wr(t([[u*.094,0,.785,.03,.032],[u*.122,.004,.84,.029,.03],[u*.122,.012,.93,.024,.025]])),15853263),a(Wr(t([[u*.122,.012,.92,.021,.022],[u*.1,.014,1,.019,.02],[u*.048,.012,1.09,.015,.016],[u*.016,.01,1.135,.014,.017],[u*.007,.01,1.18,.008,.013]])),14723463);return a(Wr(t([[0,.002,.82,.03,.031],[0,.004,.87,.026,.028]])),14723463),a(new zr(1,32,24).scale(.047*n,.058*n,.068*n).translate(0,.006*n,.925*n),14723463),a(new zr(1,32,20,0,2*Math.PI,0,1.75).rotateX(Math.PI/2+.42).scale(.0515*n,.0625*n,.071*n).translate(0,.0015*n,.93*n),3811872),i}function Nm(n,e,t){let i=n.model,{R:a,D:r,b:o}=t,s=th(n,e,Js()),c=A_[i],l=i==="cielo"||i==="chronos",u=Zs(s,c,l?8192:2048),h;if(l){let f=[],x=[],g=[],m=i==="cielo"?2*Math.PI:Math.PI,_=i==="cielo"?eh(n):0;for(let v=0;v<=144;v++){let b=(v/144-.5)*m+_;for(let R of[-1,1])f.push(...Nt(a-.05,b,R*o/2)),x.push(v/144,(R+1)/2)}for(let v=0;v<144;v++){let b=2*v;g.push(b,b+1,b+3,b,b+3,b+2)}h=new wt,h.setAttribute("position",new it(f,3)),h.setAttribute("uv",new it(x,2)),h.setIndex(g)}else i==="subsolaris"?h=im(Pi(n.latitude,ui(n.latitude,pn(n.date||"2026-06-08")),n.dome==="esfera completa"),a-.06):(h=new Tn(s.w,s.h),i==="vetro"?h.translate(0,.22*r-s.h/2,.05):i==="polaris"?(e<0&&h.rotateY(Math.PI),h.translate(0,0,e*(t.floorRod?t.floorRod.th/2+.1:1.04))):h.translate(0,0,i==="patio"?r*4e-4:.03));let p=new Xe(h,u);return p.renderOrder=i==="subsolaris"?3:1,p}function Um(n,e,t,i){let a=new St,r=new St,o=new St,s=new St,c=new St,l=[a,r,o,s,c];e.add(...l);let u=document.createElement("canvas");u.className="tracing",n.after(u);let h=u.getContext("2d"),p=new q,d,f,x,g,m=[],_=[],v=new ei,b=0;function R(T){d=T;for(let O of l)O.visible=!!T;if(!T){u.hidden=!0;return}u.hidden=!1;let{s:y,r:M,explode:N,mounted:F}=T,k=y.model,P=M.m,C=P.D;for(let O of[a,r])O.quaternion.identity(),O.position.set(0,0,0);F&&a.quaternion.setFromRotationMatrix(new Ne().makeBasis(...Oa(y).map(O=>new q(...O))));let U=[JSON.stringify([y.stand,y.fix,y.dome,y.base,y.ring,y.table,y.tilt,y.made,y.locality,y.zone]),k,y.size,y.setting,y.latitude,y.band,y.depth,y.styleLength,y.ball,y.shell,y.aperture,y.finish,y.hour,y.mount,y.gnomon,y.shape,y.longitude,y.hour==="civil"&&y.zone,y.hour==="civil"&&gi(y),M.side,y.date?.slice(0,4)].join("/");if(U!==f){for(let V of l)Xa(V);f=x=null,g=null,m=[];let O=Ys(y);_=[],b=O.pivot;for(let V of O){V.print.dispose();let W=la(V.geo,In(V.material,y.finish,{opacity:V.opacity}));W.name=V.name,W.userData={...V,geo:null,print:null},V.opacity<1&&(W.renderOrder=2),k==="orbis"&&["diafragma","montura"].includes(V.name)&&(W.castShadow=!1),{world:r,ground:o}[V.frame]?.add(W)||a.add(W),_.push(W)}for(let V of O.engraved){let W=new Xe(V.geo||new Tn(V.sheet.w,V.sheet.h),Zs(V.sheet,oh[V.tone],V.sheet.name==="placa-ecuacion"?2048:3072));W.applyMatrix4(V.place),W.renderOrder=1,W.userData={spin:V.spin,rest:W.quaternion.clone()},(V.frame==="ground"?o:a).add(W),m.push(W)}if(k==="patio"&&s.add(...T_(y.setting/1.18)),k==="vetro"){let V=la(ia(di(-2.4*C,-1.5*C,2.4*C,1.2*C,.01*C),[],.05*C,.006*C).translate(0,0,-O.wall.depth-.05*C).applyMatrix4(O.wall.rel.clone().invert()),In("muro"));V.castShadow=!1,V.name="muro",V.userData={context:!0},a.add(V)}else{let V=0,W=new q;for(let I of[...r.children,...o.children]){if(!I.userData.name)continue;I.geometry.computeBoundingBox();let X=I.geometry.boundingBox;V=Math.max(V,X.max.x,X.max.y,-X.min.x,-X.min.y),W.copy(X.max)}c.add(...kl(k==="patio"?C*.625:Bt(y)?V*1.2:Math.max(V*(O.engraved.some(I=>I.frame==="ground")?1.03:1.5),P.R*1.32),O.floor,k==="patio"||Bt(y)).children)}f=U}let G=[U,y.division,y.map,y.seasons,JSON.stringify(y.dates||0),y.longitude,M.face,y.hour==="civil"?y.date+y.zone:"",Js().length].join("/");if(G!==x&&(g&&(g.parent?.remove(g),Xa(new St().add(g))),g=Nm(y,M.face,P),k==="polaris"&&g.add(Nm(y,-M.face,P)),(k==="patio"?r:a).add(g),x=G),F&&y.tilt){let O=new cn().setFromAxisAngle(new q(1,0,0),y.tilt*Math.PI/180);if(a.quaternion.premultiply(O),Ii(y)){let V=new q(0,0,b),W=V.clone().sub(V.clone().applyQuaternion(O));r.quaternion.copy(O),r.position.copy(W),a.position.copy(W)}}for(let O of m)O.visible=!N&&(F||O.parent===a),O.userData.spin&&O.quaternion.copy(O.userData.rest).premultiply(new cn().setFromAxisAngle(new q(0,0,1),-(T.ring||0)*Math.PI/12));let D=!F;for(let O of _)O.position.set(...O.userData.split).multiplyScalar(N?P.R*.62:0),O.visible=(N||!O.userData.spare)&&!(D&&O.userData.frame==="ground")&&!(D&&O.userData.frame==="world"&&k!=="patio"&&k!=="subsolaris"&&k!=="orbis"||N&&O.userData.context);for(let O of a.children)O.userData.context&&(O.visible=F&&!N);g.visible=!N,c.visible=F&&!N,s.visible=k==="patio"&&!N,M.foot&&s.position.set(...M.foot),e.updateMatrixWorld(!0),v.makeEmpty();let H=(O,V)=>{O.visible&&V(O)};for(let O of _)H(O,()=>v.expandByObject(O));s.visible&&(v.expandByObject(s),v.expandByPoint(new q(-.58*C,-.58*C,0)),v.expandByPoint(new q(.58*C,.58*C,0))),i(v,M.active||M.dir[2]>0?new q(...M.src).applyQuaternion(a.quaternion):null,k==="polaris")}function S(T){let y=[];for(let M of[..._,...s.visible?s.children:[]])if(M.visible&&!(T&&M.parent===o)){M.geometry.boundingBox||M.geometry.computeBoundingBox();let{min:N,max:F}=M.geometry.boundingBox;for(let k=0;k<8;k++)y.push(new q(k&1?N.x:F.x,k&2?N.y:F.y,k&4?N.z:F.z).applyMatrix4(M.matrixWorld))}if(s.visible)for(let M=0;M<24;M++)y.push(new q(...Nt(d.r.m.D*.6,M*Math.PI/12)));return y}function w(T,y,M,N,F=h,k=u){if(!d)return;let{s:P,r:C,explode:U,rays:G}=d,D=P.model,{D:H,b:O}=C.m;F===h&&((k.width!==n.width||k.height!==n.height)&&(k.width=n.width,k.height=n.height),F.setTransform(M,0,0,M,0,0),F.clearRect(0,0,T,y));let V=F,W=a.quaternion,I=le=>(p.set(...le).applyQuaternion(W).add(a.position).project(N),[(1+p.x)*T/2,(1-p.y)*y/2]),X=(le,Z,j,L=[])=>{V.beginPath(),le.forEach((te,Y)=>{let[$,ie]=I(te);Y?V.lineTo($,ie):V.moveTo($,ie)}),V.lineCap="round",V.setLineDash(L),V.lineWidth=j,V.strokeStyle=Z,V.stroke(),V.setLineDash([])};if(U)return A(V,T,y,N);if(D==="orbis"){let le=N.getWorldDirection(new q).negate().applyQuaternion(W.clone().invert()),Z=Math.atan2(le.x,le.y),j=-le.z/Math.hypot(le.x,le.y)*(C.m.R-C.m.top)/C.m.H;if(Math.abs(j)<1)for(let L of[-1,1]){let te=Z+L*Math.acos(j);X([Nt(C.m.R,te),Nt(C.m.top,te,C.m.H)],"#e9fffa8c",1.4*Math.max(1,Math.min(T,y)/420))}}if(!C.active)return;if(D==="orbis"&&P.shape==="ancho arriba"){V.beginPath();for(let le=0;le<=48;le++){let Z=le*Math.PI/24,[j,L]=I([C.hit[0]+C.m.mask*Math.cos(Z),C.hit[1]+C.m.mask*Math.sin(Z),.05]);le?V.lineTo(j,L):V.moveTo(j,L)}V.fillStyle="#10191cb0",V.fill()}let ae=D==="subsolaris"||D==="orbis",ne=Math.max(1,Math.min(T,y)/420);if(t||(C.line?X(C.line,"#1a2224aa",3*ne):(D==="chronos"||D==="cielo")&&X([[C.hit[0],C.hit[1],D==="chronos"?-O/2:C.hit[2]-1],[C.hit[0],C.hit[1],D==="chronos"?O/2:C.hit[2]+1]],"#1a2224bb",3*ne)),C.foot&&X([C.foot,C.target],"#b5491f",1.6*ne,[5*ne,5*ne]),G){let le=C.foot?[C.foot[0],C.foot[1],P.setting]:C.shadowSource||C.origin,Z=le.map((Y,$)=>Y+C.src[$]*H*(D==="patio"?.3:.7)),j=I(Z),L=I(le),te=V.createLinearGradient(...j,...L);te.addColorStop(0,"#ffd98200"),te.addColorStop(.45,"#ffd982"),te.addColorStop(1,"#fff0c2"),X([Z,le],te,2*ne),X([le,C.foot?C.target:C.hit],ae?"#fff3b8":"#ffd98299",(ae?2:1.4)*ne,ae?[]:[4*ne,5*ne])}let[pe,fe]=I(C.foot?C.target:C.hit);if(ae){let le=Math.max(5*ne,C.footprint*T/(N.right-N.left)),Z=V.createRadialGradient(pe,fe,0,pe,fe,le*2.6);Z.addColorStop(0,"#fffdf0"),Z.addColorStop(.3,"#ffe59ad0"),Z.addColorStop(1,"#ffc54a00"),V.fillStyle=Z,V.beginPath(),V.arc(pe,fe,le*2.6,0,7),V.fill()}else V.lineWidth=3.4*ne,V.strokeStyle="#1b2320aa",V.beginPath(),V.arc(pe,fe,6*ne,0,7),V.stroke(),V.lineWidth=1.9*ne,V.strokeStyle="#ffd77f",V.stroke()}function A(T,y,M,N){let F=y<500?10.5:13,k=[];for(let P of _){if(!P.visible)continue;let C=P.name.replace(/-(izquierd[ao]|derech[ao]|\d+)$/,"");if(k.some(G=>G.id===C))continue;P.geometry.computeBoundingSphere();let U=P.geometry.boundingSphere.center.clone().applyMatrix4(P.matrixWorld).project(N);k.push({id:C,label:P.userData.label,x:(1+U.x)*y/2,y:(1-U.y)*M/2})}T.textBaseline="middle",T.font="600 "+F+"px system-ui",k.forEach((P,C)=>{for(let U of k.slice(0,C))Math.hypot(U.x-P.x,U.y-P.y)<F*2&&(P.x=U.x+F*2.1);T.beginPath(),T.arc(P.x,P.y,F*.9,0,7),T.fillStyle="#f3cd8a",T.fill(),T.lineWidth=1.5,T.strokeStyle="#12262a",T.stroke(),T.fillStyle="#182a2c",T.textAlign="center",T.fillText(C+1,P.x,P.y+.5)}),T.textAlign="left",T.lineWidth=3,T.strokeStyle="#0f2024",k.forEach((P,C)=>{let U=M-14-(k.length-1-C)*F*1.42;T.strokeText(C+1+"  "+P.label,12,U),T.fillStyle="#fbe6bd",T.fillText(C+1+"  "+P.label,12,U)})}return{set:R,render:w,corners:S}}globalThis.solarTouch=function(n){if(n.dataset.gestures)return;n.dataset.gestures="ready",n.style.touchAction="pan-y",n.style.webkitTouchCallout="none";let e=new Map,t,i=!1,a=!1,r;function o(l,u){n.dispatchEvent(new PointerEvent(l,{pointerId:u.pointerId,pointerType:"touch",clientX:u.clientX,clientY:u.clientY,buttons:l==="pointerdown"?1:0,bubbles:!0}))}function s(){if(clearTimeout(t),!(a||!e.size||!n.isConnected)){i||(r=n.style.outline,n.style.outline="3px solid #d79a45",n.style.outlineOffset="-3px",i=!0);for(let l of e.values())l.sent||(l.sent=!0,o("pointerdown",l.start))}}function c(l){if(l.pointerType!=="touch"||!l.isTrusted)return;let u=l.pointerId,h=e.get(u);if(l.type==="pointerdown"){l.stopImmediatePropagation(),e.set(u,{start:l}),e.size===1?(n.classList.add("touchPending"),t=setTimeout(s,350)):e.size===2&&s();return}if((!h||!h.sent)&&l.stopImmediatePropagation(),!!h){if(l.type==="pointermove"){if(!i&&Math.hypot(l.clientX-h.start.clientX,l.clientY-h.start.clientY)>7){if(!a&&Math.abs(l.clientX-h.start.clientX)>1.4*Math.abs(l.clientY-h.start.clientY)){s();return}clearTimeout(t),n.classList.remove("touchPending"),a=!0}return}clearTimeout(t),!i&&!a&&l.type==="pointerup"&&(o("pointerdown",h.start),o("pointerup",l)),e.delete(u),e.size||(n.classList.remove("touchPending"),i&&(n.style.outline=r),i=a=!1)}}for(let l of["pointerdown","pointermove","pointerup","pointercancel"])n.addEventListener(l,c,!0);n.addEventListener("touchmove",l=>{i&&l.cancelable&&l.preventDefault()},{passive:!1}),n.addEventListener("contextmenu",l=>l.preventDefault()),window.addEventListener("blur",()=>{clearTimeout(t);for(let l of e.values())l.sent&&o("pointercancel",l.start);e.clear(),i&&(n.style.outline=r),n.classList.remove("touchPending"),i=a=!1})};globalThis.solarFrame=function(n,e,t,i,a=1.12){return Math.max(1,i,t*e/Math.max(1,n))*a};globalThis.solarCamera=function(n,e,t,{min:i=.32,max:a=8,low:r=-1.5,high:o=1.5,joint:s,home:c,begin:l,drag:u,finish:h,interrupt:p,pan:d=!0,anchor:f,direction:x=1}={}){let g=(W,I,X)=>Math.max(I,Math.min(W,X)),m=e.active,_=!1,v,b,R,S=0,w=0,A,T=()=>document.getElementById("pan")?.getAttribute("aria-pressed")==="true",y=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function M(){S||(S=requestAnimationFrame(()=>{S=0,t()}))}function N(W,I){if(!d)return;let X=n.clientWidth,ae=n.clientHeight;e.panX=g(e.panX+W,-X*.95,X*.95),e.panY=g(e.panY+I,-ae*.95,ae*.95)}function F(W,I,X){let ae=n.getBoundingClientRect(),ne=g(W,i,a),pe=ne/e.magnify,[fe,le]=f?.()||[ae.width/2,ae.height/2];N((I-ae.left-fe-e.panX)*(1-pe),(X-ae.top-le-e.panY)*(1-pe)),e.magnify=ne}function k(){clearTimeout(A),cancelAnimationFrame(w),w=0,e.wheeling=!1}e.cancelCamera=k;function P(){let[W,I]=m.values();return{x:(W.x+I.x)/2,y:(W.y+I.y)/2,d:Math.hypot(W.x-I.x,W.y-I.y)}}function C(){R!=null&&h?.(R),R=null}function U(){k(),C(),_=!1,m.clear(),b=v=null,n.style.cursor=T()?"move":"grab",M()}globalThis.solarTouch(n),n.style.cursor="grab",n.addEventListener("pointerdown",W=>{if(!(W.button===2||m.size>=2)){if(k(),p?.(),W.pointerType!=="touch"&&n.setPointerCapture(W.pointerId),m.set(W.pointerId,{x:W.clientX,y:W.clientY}),n.style.cursor="grabbing",m.size===2){_=!0,v=b=null,C(),n.dispatchEvent(new Event("panning"));return}v={x:W.clientX,y:W.clientY,t:W.timeStamp,button:W.button},!T()&&W.button===0&&(R=l?.(W))}}),n.addEventListener("pointermove",W=>{let I=m.get(W.pointerId);if(!I)return;let X=m.size===2?P():null,ae=W.clientX,ne=W.clientY,pe=ae-I.x,fe=ne-I.y;if(m.set(W.pointerId,{x:ae,y:ne}),_){if(!X)return;let le=P();N(le.x-X.x,le.y-X.y),X.d>=10&&le.d>=10&&F(e.magnify*le.d/X.d,le.x,le.y)}else{if(!v)return;Math.hypot(ae-v.x,ne-v.y)>5&&(v.moved=!0,b=null);let le=T()||v.button===1,Z=le?null:s?.();if(R!=null&&!le){u?.(R,pe,fe,W);return}if(Z&&Z!=="camera"){let j=document.querySelector('[data-joint="'+Z+'"]');j&&(j.value=String(+j.value+(pe-fe)*.5),j.dispatchEvent(new Event("input",{bubbles:!0})))}else if(d&&(le||W.shiftKey||e.fixed))n.dispatchEvent(new Event("panning")),N(pe,fe);else{let j=2*Math.PI/Math.max(240,n.clientHeight);e.yaw-=x*pe*j,e.pitch=g(e.pitch+fe*j,r,o)}}M()});function G(W){m.delete(W.pointerId)&&(!_&&v&&!v.moved&&v.button===0&&W.type==="pointerup"&&W.timeStamp-v.t<260&&Math.hypot(W.clientX-v.x,W.clientY-v.y)<7?b&&W.timeStamp-b.t<320&&Math.hypot(v.x-b.x,v.y-b.y)<24?(c?.(),b=null):b=v:b=null,v=null,C(),m.size||(_=!1,n.style.cursor=T()?"move":"grab"),M())}for(let W of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(W,G);window.addEventListener("blur",U);let D,H,O;function V(){let W=Math.log(D/e.magnify),I=y()||Math.abs(W)<.002;F(I?D:e.magnify*Math.exp(.46*W),H,O),w=I?0:requestAnimationFrame(V),t()}return n.addEventListener("wheel",W=>{if(W.preventDefault(),m.size)return;p?.();let I=W.deltaY*(W.deltaMode===1?16:W.deltaMode===2?n.clientHeight:1);D=g((w?D:e.magnify)*Math.exp(-g(I,-300,300)*.0015),i,a),H=W.clientX,O=W.clientY,w||(w=requestAnimationFrame(V)),e.wheeling=!0,clearTimeout(A),A=setTimeout(()=>{e.wheeling=!1,M()},160)},{passive:!1}),window.ResizeObserver?(e.observer=new ResizeObserver(M),e.observer.observe(n)):window.addEventListener("resize",M),e};function zm(n){let e=n.getContext("2d");if(!e)throw Error("Canvas 2D no disponible");let t=new WeakMap,i=document.createElement("canvas"),a=i.getContext("2d"),r=1,o,s;function c(u){if(!u)return null;let h=t.get(u);if(!h||h.version!==u.version){let{width:p,height:d}=u.image,f=u.image.getContext("2d").getImageData(0,0,p,d).data;h={w:p,h:d,pixels:f,version:u.version},t.set(u,h)}return h}function l(u,h){let p=n.width*n.height<=42e4?2:1,d=n.width*p,f=n.height*p;(!o||o.width!==d||o.height!==f)&&(o=e.createImageData(d,f),s=new Float32Array(d*f)),s.fill(1/0);let x=o.data;x.fill(0),h.updateMatrixWorld(),u.updateMatrixWorld();let g=new Ne().multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),m=new q(-.5,-.4,.77).normalize(),_=[];u.traverseVisible(v=>{v.isMesh&&_.push(v)}),_.sort((v,b)=>v.renderOrder-b.renderOrder||v.material.transparent-b.material.transparent),_.forEach(v=>{let{geometry:b,material:R}=v,{position:S,uv:w}=b.attributes,A=b.index?.array,T=new Ne().multiplyMatrices(g,v.matrixWorld),y=c(R.map),M=[];for(let U=0;U<S.count;U++){let G=new q().fromBufferAttribute(S,U).applyMatrix4(T);M.push({x:(G.x+1)*d/2,y:(1-G.y)*f/2,z:G.z,u:w?.getX(U)??0,v:1-(w?.getY(U)??0)})}let N=R.color.clone().convertLinearToSRGB(),F=[N.r*255,N.g*255,N.b*255],k=new q,P=new q,C=new q;for(let U=0;U<(A?.length??S.count);U+=3){let G=A?A[U]:U,D=A?A[U+1]:U+1,H=A?A[U+2]:U+2,O=M[G],V=M[D],W=M[H],I=V.x-O.x,X=V.y-O.y,ae=W.x-O.x,ne=W.y-O.y,pe=I*ne-ae*X;if(Math.abs(pe)<1e-6)continue;let fe=Math.max(0,Math.floor(Math.min(O.x,V.x,W.x))),le=Math.min(d,Math.ceil(Math.max(O.x,V.x,W.x))),Z=Math.max(0,Math.floor(Math.min(O.y,V.y,W.y))),j=Math.min(f,Math.ceil(Math.max(O.y,V.y,W.y))),L=1;if(!y&&R.isMeshStandardMaterial){k.fromBufferAttribute(S,G),P.fromBufferAttribute(S,D),C.fromBufferAttribute(S,H);let te=P.sub(k).cross(C.sub(k)).transformDirection(v.matrixWorld);L=.62+.55*Math.max(0,te.dot(m))+.1*te.z}for(let te=Z;te<j;te++)for(let Y=fe;Y<le;Y++){let $=Y+.5-O.x,ie=te+.5-O.y,ge=($*ne-ie*ae)/pe,ce=(ie*I-$*X)/pe;if(ge<0||ce<0||ge+ce>1)continue;let B=O.z+ge*(V.z-O.z)+ce*(W.z-O.z),E=te*d+Y;if(B>=s[E])continue;let J=4*E;if(y){let oe=Math.min(y.w-1,Math.floor(y.w*(O.u+ge*(V.u-O.u)+ce*(W.u-O.u)))),he=Math.min(y.h-1,Math.floor(y.h*(O.v+ge*(V.v-O.v)+ce*(W.v-O.v)))),ue=4*(oe+y.w*he),we=y.pixels[ue+3]/255;if(!we)continue;for(let Me=0;Me<3;Me++)x[J+Me]=y.pixels[ue+Me]*we+x[J+Me]*(1-we);x[J+3]=Math.max(x[J+3],Math.round(255*we)),R.depthWrite&&(s[E]=B);continue}else if(R.opacity<1){let oe=R.opacity;for(let he=0;he<3;he++)x[J+he]=F[he]*L*oe+x[J+he]*(1-oe);x[J+3]=Math.max(x[J+3],Math.round(255*oe));continue}else for(let oe=0;oe<3;oe++)x[J+oe]=F[oe]*L;x[J+3]=Math.round(255*R.opacity),s[E]=B}}}),p===1?e.putImageData(o,0,0):((i.width!==d||i.height!==f)&&(i.width=d,i.height=f),a.putImageData(o,0,0),e.clearRect(0,0,n.width,n.height),e.drawImage(i,0,0,n.width,n.height))}return{render:l,setPixelRatio(u){r=u},setSize(u,h){n.width=Math.floor(u*r),n.height=Math.floor(h*r)}}}function Hl(n,e){let{p:t,aperture:i}=n,a=[],r=(s,c,l)=>a.push([s,-l/2,c,l]),o=(s,c,l,u)=>{for(let h=Math.floor(s/t)-1;h<=Math.ceil(c/t)+1;h++){let p=(h+l)*t,d=Math.max(s,p-t/4),f=Math.min(c,p+t/4);f-d>1e-8&&r(d,f-d,u)}};if(e)o(-16,10,0,i),r(13.8,.4,i);else{o(-15,-3,-.25,10),o(-3,9,.25,10),r(12,4,10);for(let s of[14-t/4,14+t/4])a.push([s-.05,5,.1,1.5],[s-.05,-6.5,.1,1.5])}return a}function Fm(n,e){let{width:t,height:i}=n,a=Hl(n,e).map(([r,o,s,c])=>"M"+r+" "+o+"h"+s+"v"+c+"h-"+s+"Z").join(" ");return Bm(t,i,'<path fill-rule="evenodd" d="M-18 '+-i/2+"h36v"+i+"h-36Z "+a+'"/>')}function Bm(n,e,t){return'<svg xmlns="http://www.w3.org/2000/svg" width="'+n+'mm" height="'+e+'mm" viewBox="'+[-n/2,-e/2,n,e].join(" ")+'">'+t+"</svg>"}function lh(n=5){let e='<circle r="39.9" fill="none" stroke="black" stroke-width=".15"/>';for(let t=0;t<288;t+=n/5){let i=(12+Math.floor(t/12))%24;e+='<g transform="rotate('+t*1.25+')"><path d="M0 32v'+(t%12===0?3.5:t%6===0?2.4:1.3)+'" stroke="black" stroke-width=".18"/>',t%12===0&&(e+='<text y="38.6" font-family="sans-serif" font-size="3" text-anchor="middle">'+i+"</text>"),e+="</g>"}return Bm(80,80,e+'<circle r="31.6" stroke="black" stroke-width=".1" fill="none"/>')}function C_(n,e=0){let t=n*Math.PI/180,{sin:i,cos:a,max:r,min:o,abs:s}=Math,c=34,l=-c*a(t)-9,u=4,h=e?sn(e).height:5,p=N=>[N*i(t),-N*a(t)],d=c*i(t)+3,f=-c*i(t)-r(4,30*a(t)),x=(d+f)/2,g=(d-f)*.28,m=[p(-c),[f,l],[x-g,l],[x-g,l-h],[x+g,l-h],[x+g,l],[d,l],p(c)],_=[p(-c),[f,l],[d,l],p(c)],v=[0,1].map(N=>_.reduce((F,k)=>F+k[N]/4,0)),b=o(..._.map((N,F)=>{let k=_[(F+1)%4],P=k[0]-N[0],C=k[1]-N[1];return s(P*(v[1]-N[1])-C*(v[0]-N[0]))/Math.hypot(P,C)}))*.62,R=b>4?[kt(b,40,...v)]:[],S=20,w=N=>new Ne().set(0,0,1,N-u/2,1,0,0,0,0,1,0,0,0,0,0,1),A=o(f,-30)-6,T=r(d,30)+6,y=[e?kt(e,144):di(-34,A,34,T,7),[-S,S].map(N=>aa(u+.3,2*g+.3,N,x))],M=(N,F,k,P,C,U,G)=>({name:N,label:F,geo:ia(k,P,C,.4),contour:{outline:k,holes:P,thick:C},material:U,at:G});return{floor:l-h,angle:90-n,pieces:[M("cuna-costado","Costado de la cu\xF1a",m,R,u,"patina",[w(-S),w(S)]),M("cuna-base","Base de la cu\xF1a",...y,h,"nogal",[new Ne().makeTranslation(0,0,l-h)])]}}var Ui=n=>qr(n)&&n.base!=="fija"?55:62,$s=45,R_=-47;function P_(n=62,e=5){let i=R_,a=u=>new Ne().set(0,0,1,u,1,0,0,0,0,1,0,0,0,0,0,1),r=[[-14,i-e],[14,i-e],[14,i],[22,i],[10.5,-3],...Ut(10.5,-.29,km-.4,28),[-29,3],[-29,-30],[-22,i],[-14,i]],o=di(-7,-4,7,6,3),s=(u,h,p,d,f,x,g,m)=>({name:u,label:h,geo:ia(p,d,f,.4),contour:{outline:p,holes:d,thick:f},material:x,at:g,moves:m}),c=Je([[0,0],[4.6,0],[5,.5],[5,2.6],[4,3.4],[0,3.4]]),l=u=>new Ne().set(0,0,u,u*($s+4+1.3),0,u,0,0,-1,0,0,0,0,0,0,1);return{floor:i-e,pieces:[s("horquilla-costado","Mejilla de la horquilla",r,[kt(1.65,24)],4,"patina",[a(-$s-4),a($s)]),s("horquilla-base","Base de la horquilla",kt(n,144),[-1,1].map(u=>aa(4+.3,28.3+.04*u,u*($s+4/2),0)),e,"nogal",[new Ne().makeTranslation(0,0,i-e)]),s("yugo","Yugo bajo el limbo",di(-40.9,-8,40.9,8,3),[kt(1.7,24)],4,"laton",[new Ne().makeTranslation(0,0,-4)],!0),s("oreja","Oreja del yugo",o,[kt(1.65,24)],3.8,"laton",[a(-44.8),a(41)],!0),s("indice","\xCDndice de latitud",[[-1.6,2.4],[-1.6,0],[-.25,-21],[.25,-21],[1.6,0],[1.6,2.4]],[],1,"oro",[a($s+4+.15)],!0),{name:"perno",label:"Perno de giro M3",geo:c,material:"laton",at:[l(-1),l(1)]}]}}var km=Math.PI;function ch(){let e={name:"sector-latitud",title:"Sector de latitud",w:60,h:60,outline:[],paths:[],texts:[]},t=(i,a)=>{let r=a*km/180;return[30+i*Math.cos(r),30+i*Math.sin(r)]};for(let i=0;i<=90;i++)if(e.paths.push({points:[t(27.6,i),t(i%5?25.8:24.4,i)],type:i%10?0:1}),i%10===0){let[a,r]=t(22,Math.min(88,Math.max(3,i)));e.texts.push({x:a,y:r,t:String(i),size:3,rot:0})}return e}var Ks=n=>n.base==="fija"?C_(n.latitude,qr(n)?Ui(n):0):P_(Ui(n),Va(n,Ui(n),5)),uh=n=>[...nt(n,"ring")?yo(n,Ui(n),nt(n,"ring")):[],...nt(n,"table")?[vo(n,Ui(n),nt(n,"ring"))]:[],...n.base==="fija"?[]:[ch()]];function Gl(n){let e=[],{floor:t}=Ks(n),i=()=>new Ne,o=Ll(n,{put:(s,c,l,u,{place:h,note:p})=>e.push({name:s,label:c,geo:l,material:u,at:[h||i()],note:p}),sheet:(s,c,l,u,h,p,d)=>e.push({name:s,label:c,geo:ia(l,u,h,d.edge??.2),contour:{outline:l,holes:u,thick:h},material:p,at:[d.place],note:d.note}),z:t,radius:Ui(n),drawn:Object.fromEntries(uh(n).map(s=>[s.name,s]))});return{pieces:e,engraved:o}}function Om(n){let e=[[1.7,0],[n-.35,0],[n,.35],[n,2.65],[n-.35,3],[1.7,3],[1.7,0]];return new Nr(e.map(([t,i])=>new ve(t,i)),192).rotateX(Math.PI/2)}function Wl(n){let e=[];for(let t of[-1,1])for(let i of[-1,2.1])e.push([0,t*(n.L/2+i),6.5]);return[{name:"limbo",geo:Om(40),at:[[0,0,0]],fixed:!0},{name:"rotor",geo:Om(31),at:[[0,0,3.5]]},{name:"guia",geo:new yn(36,2,4).translate(0,0,2),at:e}]}function Vm(n,e){let t=(s,c)=>({title:s,w:n.width,h:n.height,outline:[],paths:[],texts:[],black:Hl(n,c).map(([l,u,h,p])=>[l+n.width/2,u+n.height/2,h,p])}),i=[],a=[],r=(s,c)=>[40+s*Math.sin(c),40-s*Math.cos(c)],o=(e.limbo||5)/5;for(let s=0;s<288;s+=o){let c=Math.PI+s*Math.PI/144;i.push({points:[r(32,c),r(32+(s%12===0?3.5:s%6===0?2.4:1.3),c)],type:0}),s%12===0&&a.push({x:r(37.6,c)[0],y:r(37.6,c)[1],t:String((12+s/12)%24),size:3,rot:s*1.25})}return[t("M\xE1scara de entrada",!0),t("M\xE1scara del analizador",!1),{title:"Escala del limbo",w:80,h:80,outline:[{r:39.9,x:40,y:40},{r:31.6,x:40,y:40}],paths:i,texts:a},...uh(e)]}function dh(n,e){let t=r=>(r.computeBoundingBox(),r.boundingBox.getSize(new q).toArray()),i=[],a={limbo:["Limbo graduado","\xD8 80 \xD7 3 mm \xB7 eje \xD8 3,4"],rotor:["Rotor","\xD8 62 \xD7 3 mm \xB7 gira sobre el limbo"],guia:["Gu\xEDa de placa","Sujetan las placas por parejas"]};for(let r of Wl(n))i.push({label:a[r.name][0],qty:r.at.length,material:r.name==="rotor"?"Lat\xF3n patinado o PETG":"Lat\xF3n o PETG",size:t(r.geo),note:a[r.name][1]}),r.geo.dispose();i.push({label:"Placa con m\xE1scara",qty:2,material:"Transparente con pel\xEDcula",size:[36,1,n.height],note:"entrada.svg y analizador.svg"});for(let r of[...Ks(e).pieces,...Gl(e).pieces])i.push({label:r.label,qty:r.at.length,material:{nogal:"Nogal o PETG",patina:"Lat\xF3n patinado o PETG",marfil:"Cer\xE1mica o PETG marfil"}[r.material]||"Lat\xF3n",size:t(r.geo),note:r.note||(e.base==="fija"?"Cortada para "+e.latitude.toFixed(2).replace(".",",")+"\xB0 de latitud":"Vale para cualquier latitud del hemisferio norte"),contour:r.contour}),r.geo.dispose();return i}function Hm(n,e){let t={"escalas/entrada.svg":Fm(n,!0),"escalas/analizador.svg":Fm(n,!1),"escalas/limbo.svg":lh(e.limbo),"proyecto.json":JSON.stringify(e,null,2)};for(let i of Wl(n)){let a=new Xe(i.geo),r=new Ha().parse(a,{binary:!0});t["piezas/"+i.name+"-x"+i.at.length+".stl"]=r.buffer,i.geo.dispose(),a.material.dispose()}for(let i of uh(e))t["escalas/"+i.name+".svg"]=nh(i);for(let i of[...Ks(e).pieces,...Gl(e).pieces])t["piezas/"+i.name+"-x"+i.at.length+".stl"]=new Ha().parse(new Xe(i.geo),{binary:!0}).buffer,i.contour&&(t["corte/"+i.name+".svg"]=rh(i.contour)),i.geo.dispose();return t["montaje.txt"]=zl({...e,setting:"",zone:e.zone??0},Gr,"Separaci\xF3n entre capas activas "+n.L+" mm \xB7 paso de trama "+n.p+" mm \xB7 abertura "+n.p/2+" mm",dh(n,e))+`
COTAS \xD3PTICAS
Con el analizador hacia ti: X a la derecha, Y hacia el Sol a mediod\xEDa.
Gu\xEDas centradas en X=0, en Y=\xB1${n.L/2-1} e Y=\xB1${n.L/2+2.1}, paralelas a X.
Entrada en +Y y analizador en \u2212Y. Las tramas miran hacia dentro.
No reflejes el patr\xF3n final. Las m\xE1scaras se ven desde el observador.
Cada divisi\xF3n del limbo son ${e.limbo||5} minutos. El ajuste de 1 s del simulador es virtual.
Traza un \xEDndice fino en el rotor, desde el centro hacia el analizador.
`,t}var{sin:Qs,cos:ca,PI:Ln,max:eo,min:Jr}=Math;function ql(n){let e=n.getContext("webgl2",{alpha:!0,antialias:!0,preserveDrawingBuffer:!1}),t=!!e,i=e?new pl({canvas:n,context:e,alpha:!0,antialias:!0}):zm(n),a=new Lr,r=new Pr(-1,1,1,-1,.1,600);r.up.set(0,0,1);let o=Dm(a,i,t),s=new St,c=new St,l=new St;a.add(s,l),s.add(c);let u={active:new Map},h=new q,p=new q,d=!1,f=60,x,g={},m=null,_=Um(n,a,t,(Z,j,L)=>{Z.getCenter(h),f=eo(Z.getSize(p).length()/2,1),o(j,h,f*1.05,L),m=null}),v,b,R,S,w;function A(){if(!x)return{yaw:Ln-.52,pitch:.34};let{s:Z,r:j,mounted:L,explode:te}=x,Y=Z.model,$=Z.latitude<0?Ln:0;return Y==="patio"?{yaw:$-.45,pitch:.66}:Y==="vetro"?L?{yaw:$-(Z.latitude<0?-1:1)*Fs(Z)*Ln/180-.5,pitch:.24}:{yaw:-.5,pitch:1}:Y==="subsolaris"||Y==="orbis"?{yaw:$-.42,pitch:te?.3:Y==="orbis"?.72:.42}:Y==="polaris"?L?{yaw:j.face*(Z.latitude<0?-1:1)>0?$+Ln-.6:$-.55,pitch:j.face*(Z.latitude<0?-1:1)>0?.3:.12}:{yaw:-.35,pitch:j.face*.85}:L?{yaw:$-(Y==="cielo"?.62:.5),pitch:.4}:{yaw:.28,pitch:.5}}let T=Z=>document.getElementById("stage")?.classList.toggle("reading",Z);function y(){d=!1,T(!1),m=null,Object.assign(u,A(),{panX:0,panY:0,magnify:1}),g={yaw:u.yaw,pitch:u.pitch},P()}let M=({yaw:Z,pitch:j})=>new q(Qs(Z)*ca(j),-ca(Z)*ca(j),Qs(j));function N(Z){r.position.copy(h).addScaledVector(M(Z),f*5),r.near=f*.05,r.far=f*12,r.lookAt(h),r.updateMatrixWorld(!0)}function F(Z,j,L){N(Z);let te=r.matrixWorldInverse.copy(r.matrixWorld).invert(),Y=[1e9,-1e9,1e9,-1e9],$=new q;m??(m=x?_.corners(d):H());for(let B of m)$.copy(B).applyMatrix4(te),Y[0]=Jr(Y[0],$.x),Y[1]=eo(Y[1],$.x),Y[2]=Jr(Y[2],$.y),Y[3]=eo(Y[3],$.y);let ie=j<620?54:58,ge=(j-ie*1.35)/(Y[1]-Y[0]),ce=(L-52)/(Y[3]-Y[2]);return{u:Jr(ge,ce),x:(Y[0]+Y[1])/2,y:(Y[2]+Y[3])/2,side:j<620?16:0}}function k(Z,j,L,te){let Y=te.u*L.magnify;r.left=te.x+(-Z/2-L.panX- -te.side)/Y,r.right=te.x+(Z/2-L.panX+te.side)/Y,r.top=te.y+(j/2+L.panY)/Y,r.bottom=te.y+(-j/2+L.panY)/Y,N(L),r.updateProjectionMatrix(),i.render(a,r)}function P(){let{clientWidth:Z,clientHeight:j}=n;if(!Z||!j)return;let L=Jr(devicePixelRatio,t?2:1.25);(n.width!==Math.floor(Z*L)||n.height!==Math.floor(j*L))&&(i.setPixelRatio(L),i.setSize(Z,j,!1));let te=F(g,Z,j);k(Z,j,u,te),_.render(Z,j,L,r)}function C(Z,j={}){let L=Z.width,te=Z.height,Y=x,$={...g};if(x&&(j.explode!==void 0||j.mounted!==void 0)){x={...x,...j},_.set(x);let ce=A();g={yaw:ce.yaw,pitch:ce.pitch}}(n.width!==L||n.height!==te||i.getPixelRatio?.()!==1)&&(i.setPixelRatio(1),i.setSize(L,te,!1));let ie=Z.getContext("2d"),ge=ie.createRadialGradient(L*.48,te*.42,0,L*.5,te*.5,L*.7);if(ie.setTransform(1,0,0,1,0,0),ge.addColorStop(0,"#355357"),ge.addColorStop(.65,"#15292e"),ge.addColorStop(1,"#0d1a1e"),ie.fillStyle=ge,ie.fillRect(0,0,L,te),k(L,te,{...g,panX:0,panY:0,magnify:1,...j.camera},{...F(j.fit||g,L,te),side:0}),ie.drawImage(n,0,0),x){let ce=j.labels||1.9;ie.save(),ie.scale(ce,ce),_.render(L/ce,te/ce,1,r,ie,Z),ie.restore()}x!==Y&&(x=Y,_.set(x)),g=$,m=null}function U(Z=1200,j=760,L={}){let te=document.createElement("canvas");return te.width=Z,te.height=j,C(te,L),n.width=0,P(),te.toDataURL("image/jpeg",.9)}let G=(Z,j,L,te=0,Y=0,$=0)=>{let ie=la(j,L);return Z.add(ie),ie.position.set(te,Y,$),ie};function D(Z,j){let L=document.createElement("canvas");L.width=Math.round(Z*24),L.height=Math.round(j*24);let te=L.getContext("2d");te.translate(L.width/2,L.height/2),te.scale(24,24);let Y=new La(L);return Y.colorSpace=ln,Y.anisotropy=8,{ctx:te,map:Y,mat:new Bn({map:Y,transparent:!0,side:gn})}}function H(){let Z=[];for(let j of[s,l,X])j.traverse(L=>{if(!L.isMesh||!L.visible||L.userData.floor||S.children.includes(L))return;L.geometry.computeBoundingBox();let{min:te,max:Y}=L.geometry.boundingBox;L.updateWorldMatrix(!0,!1);for(let $=0;$<8;$++)Z.push(new q($&1?te.x:Y.x,$&2?te.y:Y.y,$&4?te.z:Y.z).applyMatrix4(L.matrixWorld))});return Z}let O,V,W,I,X=new St;a.add(X);function ae(Z){Xa(s),c.clear(),s.add(c);for(let $ of Wl(Z)){let ie=()=>In({limbo:"laton",rotor:"patina",guia:"laton"}[$.name]);for(let ge of $.at)G($.fixed?s:c,$.geo.clone(),ie(),...ge);$.geo.dispose()}let j=D(80,80),L=new Image;L.onload=()=>{v===Z&&(j.ctx.drawImage(L,-40,-40,80,80),j.map.needsUpdate=!0,P())},L.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(lh(Z.limbo).replace("<svg ",'<svg style="width:1920px;height:1920px" '));let te=V=new Xe(new Tn(80,80),j.mat);te.position.z=3.04,s.add(te),G(c,new yn(.5,9.5,.14),In("oro"),0,-26.2,6.57),G(c,new Nr([[0,0],[4.6,0],[5,.4],[5,1.5],[4.2,2.1],[2.4,2.5],[2.2,3.6],[2.9,4.4],[2.6,5.3],[1.4,5.9],[0,6.1]].map($=>new ve(...$)),64).rotateX(Ln/2),In("oro"),0,0,6.5);let Y=6.5+Z.height/2;for(let $ of[1,-1]){let ie=$*(Z.L/2+.5);G(c,new yn(36,1,Z.height),In("negro"),0,ie,Y);let ge=D(36,Z.height);if($===1){ge.ctx.fillStyle="#ffdc94";for(let ce of Hl(Z,!0))ge.ctx.fillRect(...ce)}else b=ge;for(let ce of[-1,1]){let B=new Xe(new Tn(36,Z.height),ge.mat);c.add(B),B.position.set(0,ie+ce*.515,Y),B.rotation.x=Ln/2}for(let ce of[-1,1])G(c,new yn(1.1,1.7,Z.height+1.1),In("laton"),ce*18.4,ie,Y+.2);G(c,new yn(37.9,1.7,1.1),In("laton"),0,ie,Y+Z.height/2+.4)}R=new Bn({color:16761943,transparent:!0,opacity:.42,depthWrite:!1}),S=new St,c.add(S);for(let $ of[-12,-6,0,6,14]){let ie=new Xe(new Ur(.09,.09,1,8),R);S.add(ie),ie.userData.x=$}w=new q}function ne(Z,j){O=Z,Xa(l),Xa(X),I=null,s.quaternion.setFromRotationMatrix(new Ne().makeBasis(...Oa({model:"chronos",setting:0,latitude:Z}).map((ce,B)=>new q(...ce).multiplyScalar(B<2?-1:1)))),X.quaternion.copy(s.quaternion);let{pieces:L,floor:te}=Ks({...j,latitude:Z}),Y=Gl(j);for(let ce of[...L,...Y.pieces]){for(let B of ce.at){let E=ce.geo.clone().applyMatrix4(B);(ce.moves?X:l).add(la(E,In(ce.material)))}ce.geo.dispose()}let $=[...Y.engraved];j.base!=="fija"&&$.push({sheet:ch(),tone:"patina",place:new Ne().set(0,0,-1,-49.05,-1,0,0,0,0,1,0,0,0,0,0,1)});for(let ce of $){let B=new Xe(ce.geo||new Tn(ce.sheet.w,ce.sheet.h),Zs(ce.sheet,oh[ce.tone],3072));B.applyMatrix4(ce.place),B.renderOrder=1,l.add(B),ce.spin&&(I=B)}let ie=Y.pieces.reduce((ce,B)=>Math.max(ce,B.name==="aro-ano"?ir(Ui(j),nt(j,"ring")).outer+5:B.name==="filete"?sn(Ui(j),nt(j,"ring")).r4+2:0),82),ge=kl(ie,te);for(let ce of[...ge.children])ce.userData.floor=!0,l.add(ce)}function pe(Z,j,L,te,Y=41.65,$=0,ie={base:"fija",ring:!1,table:!1},ge=0){x&&(x=null,_.set(null));let ce=!v||!s.visible;s.visible=l.visible=X.visible=!0,v!==Z&&(v=Z,ae(Z),m=null);let B=[Y,ie.latitude,ie.base,ie.ring,ie.table,ie.hour,ie.zone,ie.locality,ie.date?.slice(0,4)].join("/");B!==W&&(W=B,ne(Y,{...ie,latitude:ie.latitude??Y}),m=null),I&&(I.rotation.z=-ge*Ln/12),V.rotation.z=$*Ln/43200,c.rotation.z=-(L-43200)*Ln/43200;let E=b.ctx;E.clearRect(-18,-Z.height/2,36,Z.height),E.textAlign="center",E.fillStyle="#e9bf80",E.font='600 3px Georgia,"DejaVu Serif",serif',E.fillText("L I B R A",0,-10.4),E.font="1.5px system-ui",E.fillText("S U N D I A L",0,12.6);for(let[ue,we]of[[-15,te.left],[-3,te.right]])E.fillStyle=Xl(we),E.fillRect(ue,-5,12,10);E.fillStyle="#1b2529",E.fillRect(-3.04,-5,.08,10),E.fillStyle="#53605d",E.fillRect(12,-5,4,10),te.visible&&(E.fillStyle="#ffe0a2",E.fillRect(13.8+te.shift,-5,.4,10)),E.fillStyle="#dbb780";for(let ue of[14-Z.p/4,14+Z.p/4])for(let we of[-6.5,5])E.fillRect(ue-.06,we,.12,1.5);if(b.map.needsUpdate=!0,S.visible=te.visible,te.visible){let ue=Z.L*Math.tan(j.dec*Ln/180)/ca(te.error*Ln/43200);w.set(-te.shift,Z.L,ue);for(let we of S.children)we.position.set(we.userData.x-te.shift/2,0,6.5+Z.height/2+ue/2),we.scale.y=w.length(),we.quaternion.setFromUnitVectors(new q(0,1,0),w.clone().normalize())}if(a.updateMatrixWorld(!0),!m){m=H();let ue=new ei().setFromPoints(m);ue.getCenter(h),f=ue.getSize(p).length()/2}let J=(j.solar-43200)*Ln/43200,oe=j.dec*Ln/180,he=new q(ca(oe)*Qs(J),ca(oe)*ca(J),Qs(oe)).applyQuaternion(s.quaternion);o(j.alt>0?he:null,h,f*1.05),ce?y():P()}solarCamera(n,u,P,{home:y});function fe(Z){let j=!x||x.mounted!==Z.mounted||x.explode!==Z.explode||x.s.model!==Z.s.model||x.side!==Z.side||x.s.latitude*Z.s.latitude<0||Z.s.model==="polaris"&&x.r.face!==Z.r.face;x={...Z,s:{...Z.s}},s.visible=l.visible=X.visible=!1,_.set(x),j?y():P()}function le(){if(!x)return;let{s:Z,r:j,mounted:L}=x,te=Z.model,Y;te==="cielo"||te==="chronos"?Y=new q(-Qs(j.h),-ca(j.h),Z.latitude<0?-.35:.35).normalize():te==="polaris"?Y=new q(0,0,j.face):Y=new q(0,te==="vetro"?0:-.06,1).normalize(),L&&Y.applyQuaternion(new cn().setFromRotationMatrix(new Ne().makeBasis(...Oa(Z).map($=>new q(...$))))),Z.latitude<0&&!["cielo","chronos","polaris","vetro"].includes(te)&&(Y.y*=-1),d=!0,m=null,T(!0),Object.assign(u,{panX:0,panY:0,magnify:1.12,yaw:Math.atan2(Y.x,-Y.y),pitch:Math.asin(eo(-1,Jr(1,Y.z)))*.9999}),g={yaw:u.yaw,pitch:u.pitch},P()}return{home:y,update:pe,other:fe,inspect:le,snapshot:U,onto:C,pose:A,zoom(Z){u.magnify=eo(.32,Jr(8,u.magnify*Z)),P()}}}function Xl(n){if(!n)return"#384447";let e=Math.pow(Math.min(1,n/.5),.64);return"rgb("+[255,216,139].map(t=>Math.round(t*e)).join(",")+")"}var Fe=n=>document.getElementById(n),Pt=(n,e)=>Fe(n).textContent=e,jt=(n,e=1)=>n.toFixed(e).replace(".",","),ua=n=>[Math.floor(Gt(n)/3600),Math.floor(Gt(n)/60)%60].map(e=>String(e).padStart(2,"0")).join(":"),$r={libra:Gr,...tn},I_={libra:"grating",cielo:"hanging",chronos:"spindle",polaris:"axis",subsolaris:"sphere",patio:"about",orbis:"prism",vetro:"style"};function to(n){let e=tn[n];return{type:"sundial-collection-1",model:n,size:e.diameter,setting:e.range[3],hour:"civil",...n==="chronos"?{gnomon:"usillo"}:n==="vetro"?{styleLength:34}:{}}}function Gm(n){let e=Object.prototype.hasOwnProperty.call(tn,n.model)&&tn[n.model];if(n.type!=="sundial-collection-1"||!e||!Number.isInteger(n.size)||n.size<(e.min||70)||n.size>(n.stand==="de suelo"?1500:e.max||200)||!hs(n))return!1;let[t,i,a]=e.range;return Number.isFinite(n.setting)&&n.setting>=t&&n.setting<=i&&Math.abs(n.setting/a-Math.round(n.setting/a))<1e-6}var vn;globalThis.sunDialPlate=(n,{kind:e,scene:t,t:i,cam:a,options:r})=>{if(vn===null)return!1;try{if(!vn){let p=document.createElement("div"),d=document.createElement("canvas");p.append(d),vn=ql(d)}let o=Math.sin(2*Math.PI*i),s=r.lat??41.65,c=!!r.model,l=c?{yaw:0,pitch:0}:{};if(e==="dial"){let p={...as(r.L||40,r.p||1.2),limbo:5},d={solar:43200+o*9e3,dec:12,radius:.266,alt:45},f=Gt(d.solar+(t==="overview"?40*Math.cos(2*Math.PI*i):0));(!vn.g||vn.g.L!==p.L||vn.g.p!==p.p)&&(vn.g=p),vn.update(vn.g,d,f,so(vn.g,d,f),Math.max(5,s))}else{let p=!!vt[e],d=p?23.44*Math.cos(2*Math.PI*i):s<0?-18:18,f={model:e,size:tn[e].diameter,latitude:s,longitude:r.lon??0,date:"2026-06-08",setting:e==="cielo"?d:tn[e].range[3]};p&&Math.abs(s)<12&&(f.latitude=s<0?-12:12),vn.other({s:f,r:Bs(f,{solar:43200+o*(e==="cielo"?13e3:10800),dec:d,correction:0}),rays:r.rays!==!1,explode:!!r.explode,mounted:!0})}let u=vn.pose(),h=c?{yaw:u.yaw+a.yaw-.74,pitch:Math.max(-1.5,Math.min(1.5,u.pitch+a.pitch-.36)),magnify:a.magnify/.96,panX:(a.panX||0)*2,panY:(a.panY||0)*2}:{yaw:u.yaw+.12*o,pitch:u.pitch};return vn.onto(n,{camera:h,fit:{yaw:u.yaw,pitch:u.pitch},labels:1.7}),!0}catch(o){return console.warn(o),vn=null,!1}};var hh;function L_(){return hh??(hh=new Promise((n,e)=>{let t=document.createElement("script");t.src="cuaderno.js?v=0190",t.onload=n,t.onerror=()=>{hh=null,e(Error("Cuaderno no disponible"))},document.head.append(t)}))}function Wm(n,e,t,i){let a,r,o=!0,s=!1,c=!0,l,u=0,h=document.querySelector("h1"),p=document.createElement("span");p.className="caption";let d=document.createElement("button");d.id="chooseClock",d.type="button",d.className="modeOpen",d.setAttribute("aria-haspopup","dialog");let f=document.createElement("button");f.id="reference",f.type="button",f.textContent="Restaurar modelo",f.onclick=()=>Fe("reset").click(),h.replaceChildren(d,p,f);let x=SunIdentity.chooser("SunDial \xB7 Elige reloj",()=>Object.entries($r).map(([D,H])=>({key:D,name:H.name,text:H.label})),D=>e(D));x.id="clockList",d.onclick=()=>x.show_(l),Fe("leaveGuide").onclick=()=>Fe("modelGuide").close(),Fe("modelGuide").onclick=D=>{D.target===Fe("modelGuide")&&D.target.close()};function g(D){a=D,l=a.model||"libra";let H=$r[l];document.body.dataset.clock=l,document.title="SunDial \xB7 "+H.name+" | SunMagic",SunIdentity.face(d,l,H.name),d.setAttribute("aria-label","Reloj \xB7 "+H.name),p.textContent=H.accent;for(let I of["instrument","fabrication"])Fe(I).hidden=!!a.model;for(let I of["dialReading","parameters","dialActions"])Fe(I).hidden=!a.model;if(Fe("latitude").min=a.model?-90:0,Fe("hemi").hidden=!!a.model,document.querySelector("#stage small").textContent=(H.name+" \xB7 "+H.label).toUpperCase(),document.querySelector("#stage canvas").setAttribute("aria-label","SunDial \xB7 "+H.name+", visor 3D"),Fe("export").disabled=!1,Fe("stage").querySelectorAll("canvas").forEach(I=>I.style.visibility=""),mc(a,v),b(),Fe("wallPanel").hidden=l!=="vetro",!a.model)return;Pt("familyTitle",H.name),Pt("settingName",H.adjust),u=l==="vetro"?kd(a.setting):0;let[O,V,W]=l==="vetro"?[-Vs,Vs,1]:H.range;for(let I of["setting","adjustment"])Object.assign(Fe(I),{min:O,max:V,step:W,value:a.setting-u});m(),Object.assign(Fe("size"),{min:H.min||70,max:Bt(a)?1500:H.max||200,value:a.size}),Pt("sizeName",vt[l]?"Eje este\u2013oeste":{vetro:"Ancho de la placa",cielo:"Di\xE1metro interior",chronos:"Di\xE1metro interior",subsolaris:"Di\xE1metro interior"}[l]||"Di\xE1metro exterior"),Fe("sizeName").append(" \xB7 mm"),Pt("process",H.steps[0]),Pt("dialNote",H.use),Fe("today").hidden=!["chronos","polaris","cielo"].includes(l),Pt("today",l==="cielo"?"Situar la esfera en la fecha":"Ajustar para la fecha"),c=!0,Fe("mounted").setAttribute("aria-pressed","true"),s=!1,Fe("splitView").setAttribute("aria-pressed","false")}function m(){let D=Fe("wallPick");if(D.hidden=l!=="vetro",D.hidden)return;let H=D.lastElementChild;H.replaceChildren();for(let[V,W]of Bd(a)){let I=document.createElement("button");I.type="button",I.textContent=W,I.setAttribute("aria-pressed",String(V===u)),I.onclick=()=>{u=V,_(V,!0),m()},H.append(I)}let O=Fe("dial-fix")?.options[1];O&&(O.disabled=Qa(a)),Pt("settingName","Ajuste fino \xB7 \xB0 hacia el "+Vd(a,u))}function _(D,H){a.setting=D,Fe("setting").value=Fe("adjustment").value=D-u,Pt("note",""),Qa(a)&&a.fix==="girado al sur"&&(a.fix="a la pared",Fe("dial-fix").value=a.fix,Pt("note","La placa queda plana en la pared. Con m\xE1s de "+Ka+"\xB0 de desv\xEDo no se puede girar al "+(a.latitude<0?"norte":"sur")+"."));let O=H?Hd(a):[];if(O.length&&!O.some(([V,W])=>a.time>=V&&a.time<=W)){let[V,W]=O.reduce((I,X)=>X[1]-X[0]>I[1]-I[0]?X:I);a.time=Math.round((V+W)/1800)*900,Pt("note","A la hora que ten\xEDas no se puede leer en esta pared. Te la muestro a las "+ua(a.time)+".")}t()}function v(){let D=Bt(a),H=D?1500:tn[a.model]?.max||200;a.model==="polaris"&&D!==a.size>=300&&(a.size=D?600:tn.polaris.diameter),a.model&&Object.assign(Fe("size"),{max:H,value:a.size}),t()}function b(){let D=Fe("travel");D.replaceChildren();let H=(I,X={},ae=D)=>{let ne=Object.assign(document.createElement(I),X);return ae.append(ne),ne},O=H("label",{textContent:"Lugar de destino"}),V=H("select",{id:"travelTo"},O);V.add(new Option("Ninguno \xB7 donde se dise\xF1\xF3",""));for(let I of[...ki].sort((X,ae)=>X.name.localeCompare(ae.name,"es")))(l!=="libra"||I.latitude>=0)&&V.add(new Option(I.name,I.name));V.add(new Option("Otro lugar\u2026","*"));let W=a.travel&&!a.travel.tz;if(V.value=a.travel?W?"*":a.travel.name:"",V.onchange=()=>{let I=ki.find(X=>X.name===V.value);I?a.travel={...I}:V.value?a.travel={name:"Otro lugar",latitude:Math.round(a.latitude),longitude:Math.round(a.longitude),zone:a.zone}:delete a.travel,b(),t()},W){let I=H("div",{className:"grid"});for(let[X,ae,ne,pe,fe]of[["latitude","Latitud \xB0 N",l==="libra"?0:-90,90,"any"],["longitude","Longitud \xB0 E",-180,180,"any"],["zone","Desfase UTC (h)",-12,14,.25]]){let le=H("input",{type:"number",min:ne,max:pe,step:fe,value:a.travel[X]},H("label",{textContent:ae},I));le.onchange=()=>{if(!le.value||!le.checkValidity()){le.value=a.travel[X];return}a.travel={...a.travel,[X]:+le.value},t()}}H("p",{className:"hint",textContent:"El desfase admite cuartos de hora. Suma t\xFA la hora de verano si toca."})}H("div",{id:"travelText"})}function R(D,H=a){let O=Fe("travelText"),V=Ja(H);if(!O)return;O.replaceChildren();let W=(le,Z,j=O)=>{let L=document.createElement(le);return L.textContent=Z,j.append(L),L};if(!V){W("p","Elige una ciudad y ver\xE1s c\xF3mo ajustar este mismo reloj para usarlo all\xED: cu\xE1nto se inclina, cu\xE1nto se gira y qu\xE9 hora marca.");return}let I=W("div","");if(I.className="now",W("span","Hora en "+V.place.name,I),W("output",ua(V.time),I),V.reason){W("p",V.reason+". Dise\xF1a otro para ese lugar en Sol y ubicaci\xF3n.").setAttribute("role","status");return}let X=W("ol",""),ae=jt(Math.abs(V.place.latitude))+"\xB0 "+(V.place.latitude<0?"S":"N"),ne=l,pe=le=>W("li",le,X),fe=Math.round(V.minutes);if(ne==="patio")pe("La elipse cambia con la latitud. Vuelve a marcar las horas con la tabla del manual, que ya usa este lugar.");else if(ne==="vetro"&&Math.abs(V.tilt)>.05){let{legs:le,roll:Z}=Ys({...H,tilt:V.tilt}).wall;Math.abs(Z)>.05&&pe("Gira la placa "+jt(Math.abs(Z))+"\xB0 en su plano, en sentido "+(Z>0?"antihorario":"horario")+" mir\xE1ndola de frente."),le.some(j=>Math.abs(j-le[0])>.05)&&pe("Cambia las cuatro patas por otras de "+le.map(j=>jt(j)).join(", ")+" mm (arriba derecha, arriba izquierda, abajo derecha, abajo izquierda).")}else ne==="cielo"&&a.mount==="colgante"?pe("Corre la argolla hasta "+ae+"."):Bt(H)?pe("Desliza la varilla hasta la marca de "+ae+"."):pe(ne==="libra"?a.base==="fija"?"Corta otra cu\xF1a para "+ae+".":"Inclina el reloj hasta que el \xEDndice marque "+ae+".":(ne==="cielo"||ne==="chronos"?"Desliza el arco en la cuna hasta ":ne==="polaris"?"Desliza el arco hasta ":nt(a,"base")==="fija"?"Con base fija, pon una cu\xF1a de "+jt(Math.abs(V.tilt))+"\xB0 bajo la peana. Con base basculante, ll\xE9vala a ":"Inclina la base hasta ")+ae+".");if(ne==="vetro"?pe("El ajuste vale para una pared con el mismo desv\xEDo en el destino."):ne!=="patio"&&a.mount!=="colgante"&&pe("Nivela la base y vuelve a orientar el reloj al norte verdadero."),ne==="polaris")pe("Gira el mapa hasta que la longitud "+jt(Math.abs(V.place.longitude))+"\xB0 "+(V.place.longitude<0?"O":"E")+" quede en el meridiano. Despu\xE9s gira el aro con la tarjeta de ese lugar: hoy, "+nn(-Zt(V.there).correction/60)+" min.");else if(ne==="cielo"||ne==="libra")pe("Gira la escala horaria a la correcci\xF3n de ese lugar: hoy, "+nn(-Zt(V.there).correction/60)+" min.");else if(ne!=="patio"){let le=Math.abs(fe),Z=le<60?le+" min":Math.floor(le/60)+" h "+String(le%60).padStart(2,"0")+" min";pe((fe?(fe<0?"Resta ":"Suma ")+Z+" a la hora que marca el reloj":"No hay que sumar nada a la hora que marca el reloj")+(at(a)?". Este valor sirve todo el a\xF1o, salvo cuando uno de los dos lugares cambia de horario.":" en esta fecha."))}nt(a,"ring")&&ne!=="patio"&&pe("Con el anillo: pon "+(V.place.tz?V.place.name:"la hora del destino")+" en las "+ua(V.time)+" y lee las dem\xE1s ciudades.")}function S(D){let H=Ja(a),O=H&&!H.reason,V=O?H.direct?{...H.there,made:a.latitude,setting:a.model==="cielo"?+H.sun.dec.toFixed(1):a.setting}:{...a,tilt:H.tilt}:a,W=O?H.direct?H.sun:H.sunHere:D,I=r=Bs(V,W),X=a.model;R(D),X==="vetro"&&(m(),G()),O&&!H.direct&&I.active&&(I.reading+=H.minutes*60);let ae=X==="chronos"||X==="polaris",ne=at(a),pe=sa(a);Pt("scaleName",O?"Hora le\xEDda en "+H.place.name:ne?"Hora civil le\xEDda":ae&&a.setting?"Hora del limbo":"Hora solar le\xEDda"),Pt("indicated",I.active?ua(I.reading+30):"\u2014"),p.textContent=pe.accent,Pt("dialNote",pe.use),Pt("process",pe.steps[0]);for(let $ of["settingName","dialSetting","today"])Fe($).hidden=$==="today"?ne&&ae||!["chronos","polaris","cielo"].includes(l):ne&&ae;Pt("civilReading",ua(O?H.time:a.time));let fe="",[le,Z,j]=I.hit||[0,0,0],L="Mediod\xEDa solar ahora en "+jt(Math.abs(I.lat))+"\xB0 "+(I.lat<0?"S":"N")+", "+jt(Math.abs(I.lon))+"\xB0 "+(I.lon<0?"O":"E");if(ae&&(fe="Correcci\xF3n de la fecha: "+nn(I.goal)+" min. "+(X==="polaris"?"Luz en la cara "+(I.face>0?"norte":"sur")+". "+L:I.edge?"Lee en el borde delantero de la sombra.":"Cada hora ocupa 15\xB0.")),X==="cielo"&&(fe="Esfera a "+jt(I.origin[2])+" mm del centro. Declinaci\xF3n del d\xEDa: "+jt(I.goal)+"\xB0."),X==="vetro"){let $=ks(a);fe="La pared mira al "+Hs(a,u)+". "+($.length?"En esta fecha le da el Sol de "+U($)+".":"En esta fecha no le da el Sol.")}(X==="subsolaris"||X==="orbis")&&(fe=L+"."),I.foot&&(fe="Ponte "+jt(Math.abs(I.foot[1])/10)+" cm al "+(I.foot[1]<0?"sur":"norte")+" del centro. Tu sombra mide "+jt(I.reach/1e3,2)+" m."),Pt("dialFact",fe);let te=I.foot?I.short?"La sombra no llega. Prolonga su direcci\xF3n":"La sombra alcanza la hora":X==="vetro"?I.clipped?"La punta sale de la placa. Lee la direcci\xF3n":ne?"Lee donde la punta toca el ocho":"El nodo cae dentro de la placa":X==="cielo"?Math.abs(j)<.6?"Sombra centrada en la banda":"Sombra desviada "+jt(j,1)+" mm":X==="subsolaris"||X==="orbis"?"Punto de luz de "+jt(I.footprint)+" mm":"\xC1ngulo horario "+jt(I.h/Ve)+"\xB0";Pt("dialStatus",s?"Despiece numerado":I.reason||te),Pt("measures",Ol(a)),I.foot&&(Math.abs(a.latitude)<1.15||I.conflict)&&Pt("dialStatus",I.conflict?"El calendario pisa las horas en esta latitud":"Elipse demasiado estrecha en esta latitud");let Y=X==="vetro"&&I.origin[2]<1.5;try{Y||n?.other({s:V,r:I,rays:o,explode:s,mounted:c,side:u,ring:(os(a)/36e5%24+24)%24})}catch($){if(!($ instanceof RangeError))throw $;Y=!0,Pt("dialStatus",$.message)}Fe("export").disabled=Y||!!(I.foot&&(Math.abs(a.latitude)<1.15||I.conflict)),Fe("stage").querySelectorAll("canvas").forEach($=>$.style.visibility=Y?"hidden":""),Fe("stage").querySelector("small").textContent=Y?Bt(a)?"VARILLA FUERA DE RANGO \xB7 REVISA LA LATITUD":"ESTILO INVIABLE \xB7 REVISA LA LATITUD":(tn[X].name+" \xB7 "+tn[X].label).toUpperCase()}for(let D of["setting","adjustment","size"]){let H=Fe(D);H[D==="adjustment"?"oninput":"onchange"]=()=>{let O=D==="size"?"size":"setting";if(!H.value||!H.checkValidity()){H.value=O==="setting"?a.setting-u:a[O];return}if(O==="setting"&&l==="vetro")return _(u+ +H.value);a[O]=+H.value,Fe("setting").value=Fe("adjustment").value=a.setting-u,t()}}Fe("today").onclick=()=>{a.setting=Number(r.goal.toFixed(l==="cielo"?1:0)),Fe("adjustment").value=Fe("setting").value=a.setting,t()},Fe("mounted").onclick=()=>{c=!c,Fe("mounted").setAttribute("aria-pressed",String(c)),t()},Fe("readView").onclick=()=>{s&&Fe("splitView").click(),n?.inspect()},Fe("beamView").onclick=()=>{o=!o,Fe("beamView").setAttribute("aria-pressed",String(o)),t()},Fe("splitView").onclick=()=>{s=!s,Fe("splitView").setAttribute("aria-pressed",String(s)),t()};let w=()=>vt[l]&&Ja(a)?.there||a,A=()=>a.travel?{name:a.travel.name,steps:[...document.querySelectorAll("#travelText li")].map(D=>D.textContent)}:null,T=()=>{let D=a.model?ah(a):dh(i().g,a);for(let H of D)H.geo?.dispose();return D},y=()=>[["Lugar",(w().locality?w().locality+" \xB7 ":"")+Nl(w())],["Fecha",a.date.split("-").reverse().join("/")+" \xB7 UTC "+(a.zone>=0?"+":"")+String(a.zone).replace(".",",")],...a.model?[l==="vetro"?["Pared","Mira al "+Hs(a)]:[$r[l].adjust.replace(/ · .*/,""),String(a.setting).replace(".",",")+($r[l].adjust.split(" \xB7 ")[1]?" "+$r[l].adjust.split(" \xB7 ")[1]:"")],["Medidas",Ol(a)]]:[["\xD3ptica","Placas a "+a.L+" mm \xB7 paso de trama "+jt(a.p)+" mm"]],...mo(l).filter(D=>D!=="finish"&&(D!=="inscription"||a.inscription)).map(D=>{let H=nt(a,D);return[ri[D][0].replace(/ · .*/,""),H===!0?"S\xED":H===!1?"No":String(H).replace(".",",")+(ri[D][0].split(" \xB7 ")[1]?" "+ri[D][0].split(" \xB7 ")[1]:"")]})],M=()=>n?.snapshot?{hero:n.snapshot(1400,860,a.model?{explode:!1,mounted:!0}:{}),split:a.model&&!vt[l]?n.snapshot(1400,940,{explode:!0,mounted:!0}):null}:{};function N(){let D=sa(a),H=Fe("modelText"),{hero:O,split:V}=M();H.replaceChildren(),Fe("guideTitle").textContent=D.name+" \xB7 Manual";let W=(Y,$)=>{let ie=I("table","","",I("div","","wide")),ge=I("tr","","",ie);for(let ce of Y)I("th",ce,"",ge);for(let ce of $){let B=I("tr","","",ie);ce.forEach(E=>I("td",E,"",B))}},I=(Y,$,ie,ge=H)=>{let ce=document.createElement(Y);return $&&(ce.textContent=$),ie&&(ce.className=ie),ge.append(ce),ce},X=(Y,$)=>{Y&&Object.assign(I("img"),{src:Y,alt:$})};X(O,D.name+" en su soporte"),I("p",D.accent,"lead"),I("p",D.why);let ae=I("div","","trio");for(let[Y,$]of[["Ori\xE9ntalo",D.set],["Lee la hora",D.use],["Compru\xE9balo",D.check]]){let ie=I("div","","",ae);I("h3",Y,"",ie),I("p",$,"",ie)}I("h3","Montaje"),X(V,"Despiece numerado de "+D.name);let ne=I("ol");for(let Y of D.steps)I("li",Y,"",ne);I("h3","Piezas");let pe=I("table"),fe=I("tr","","",pe);for(let Y of["Pieza","N.\xBA","Material y medidas"])I("th",Y,"",fe);for(let Y of T()){let $=I("tr","","",pe);I("td",Y.label,"",$),I("td",String(Y.qty),"",$),I("td",Y.material+" \xB7 "+Y.size.map(ie=>jt(ie)).join(" \xD7 ")+" mm. "+Y.note,"",$)}I("h3","Este ejemplar");let le=I("table");for(let[Y,$]of y()){let ie=I("tr","","",le);I("th",Y,"",ie),I("td",$,"",ie)}if(vt[l]){I("h3","Plano y replanteo");let{w:Y,h:$,paths:ie,texts:ge}=js(w()),ce=I("div","","plan"),B=["var(--ink)","var(--gold)","var(--muted)"];ce.innerHTML='<svg viewBox="0 0 '+Y+" "+$+'" style="width:100%;height:auto" role="img" aria-label="Plano acotado">'+ie.map(J=>'<polyline fill="none" stroke="'+B[J.type]+'" stroke-width="'+[.3,.5,.2][J.type]+'" points="'+J.points.map(oe=>oe.map(he=>he.toFixed(2)).join(",")).join(" ")+'"/>').join("")+ge.map(J=>'<text x="'+J.x+'" y="'+J.y+'" font-size="'+J.size+'" fill="var(--ink)" text-anchor="middle" dominant-baseline="central"'+(J.rot?' transform="rotate('+J.rot+" "+J.x+" "+J.y+')"':"")+">"+J.t+"</text>").join("")+"</svg>";let E=I("ol");for(let J of Qd(w(),F()))I("li",J,"",E);W(["Hora","Este, m","Norte, m","Desde O, m","Desde E, m"],Xs(w()).rows.map(J=>[J.h+" h",...[J.x,J.y,J.west,J.east].map(oa)]))}let Z=A();if(Z?.steps.length){I("h3","Usarlo en "+Z.name);let Y=I("ol");for(let $ of Z.steps)I("li",$,"",Y)}let{steps:j,days:L,table:te}=Yd(w());if(I("h3","De la hora del Sol a la del reloj"),I("p","Hay tres horas distintas. La aparente es la de la sombra. La media reparte por igual los d\xEDas del a\xF1o. La civil es la del huso, con el horario de verano si toca. As\xED se pasa de una a otra ahora mismo en "+(w().locality||Nl(w()))+":"),W(["Hora","Valor","C\xF3mo se obtiene"],j),at(a)&&I("p","La escala de este reloj ya incluye estos pasos. Para leer siempre la hora del Sol, elige Hora de la escala \xB7 solar en Personalizaci\xF3n."),H.append($d(document,L,Y=>Y.e,"Ecuaci\xF3n del tiempo \xB7 minutos que adelanta el Sol"),$d(document,L,Y=>Y.total,"Minutos que se suman a la hora solar en "+(a.locality||"este lugar")),Sm(document,L)),W(["Fecha","Ecuaci\xF3n","Hora media","Hora civil"],te.flatMap((Y,$)=>Y.map((ie,ge)=>[(ge?15:1)+" "+"ene feb mar abr may jun jul ago sep oct nov dic".split(" ")[$],nn(ie.e),nn(-ie.e),nn(ie.total)]))),I("p","Las dos \xFAltimas columnas son los minutos que se suman a la hora solar aparente."),I("h3","El mismo mediod\xEDa en otros lugares"),I("p","Cada grado de longitud son 4 minutos. Con la ecuaci\xF3n del tiempo a cero y sin horario de verano, el Sol cruza el meridiano a estas horas:"),W(["Ciudad","Longitud","Huso","Se suman","Mediod\xEDa solar"],Zd.map(Y=>[Y.name,jt(Math.abs(Y.lon),2)+"\xB0 "+(Y.lon<0?"O":"E"),"UTC "+nn(Y.zone),nn(Y.minutes)+" min",Y.noon])),nt(a,"ring")){let Y=I("details");I("summary","Ciudades del anillo","",Y);let $=I("table","","",I("div","","wide",Y)),ie=(ge,ce)=>{let B=I("tr","","",$);ge.forEach(E=>I(ce,E,"",B))};ie(["Ciudad","Normal","Verano"],"th");for(let ge of xc(a))ie(ge,"td")}for(let[Y,$]of[["Geometr\xEDa",D.math],...D.extra||[]])I("h3",Y),I("p",$);if(I("p",Ul,"warn"),a.model){let Y=I("p","Dise\xF1o propio inspirado en un principio conocido. "),$=I("a","Referencia de Helios","",Y);$.href=Cl(l),$.target="_blank",$.rel="noopener"}Fe("modelGuide").showModal(),Fe("modelGuide").scrollTop=0}let F=()=>ua(43200-Zt({...w(),time:43200}).correction+30);async function k(){await L_();let D=sa(a);return globalThis.sunDialBook({mode:l,m:D,s:{...w()},travel:A(),facts:y(),rows:T(),conversion:Yd(w()),ring:nt(a,"ring")?xc(a):[],cities:Zd,plan:vt[l]&&{sheet:js(w()),...Xs(w()),steps:Qd(w(),F())},caution:Ul,...M(),sheets:a.model?qa(a,Js()):Vm(i().g,a),contours:T().filter(H=>H.contour)})}Fe("paper").onclick=async()=>{let D=Fe("paper");D.disabled=!0,D.textContent="Preparando\u2026";try{i().save("sundial-"+$r[l].name.toLowerCase()+"-cuaderno.pdf",new Blob([await k()],{type:"application/pdf"})),D.textContent="Cuaderno PDF"}catch(H){D.textContent="Reintentar PDF",console.warn(H)}finally{D.disabled=!1}};let P=()=>{let D=sa(i().s);SunIdentity.help({title:D.name+" \xB7 "+D.label,art:lt[I_[l]]||lt.about,lead:D.why,rows:[["C\xF3mo se lee",D.use],["C\xF3mo comprobarlo",D.check]]})},C=SunIdentity.infoButton("C\xF3mo funciona",P);C.id="aboutClock",Fe("aboutClock").replaceWith(C),document.querySelector("#parameters summary").append(SunIdentity.infoButton("Geometr\xEDa y fabricaci\xF3n",()=>{let D=sa(i().s);SunIdentity.help({title:"Geometr\xEDa y fabricaci\xF3n",art:lt.mechanics,lead:"El tama\xF1o cambia todas las piezas a la vez. Estos son los pasos de montaje de "+D.name+".",rows:D.steps.map((H,O)=>["Paso "+(O+1),H])})}));let U=D=>D.map(([H,O])=>ua(H)+" a "+ua(O)).join(" y de ");function G(){let D=Fe("wallBox"),H=a.setting,O=a.latitude<0?-1:1,V=((O>0?180:0)+H*O+360)%360,W=um(a),I=dm(a),X=F();D.innerHTML='<svg viewBox="0 0 120 120" role="img" aria-label="La pared mira a '+Math.round(V)+' grados"><circle cx="60" cy="60" r="52" fill="none" stroke="var(--line)"/><g font-size="11" font-weight="600" fill="var(--muted)" text-anchor="middle"><text x="60" y="20">N</text><text x="60" y="108">S</text><text x="102" y="64">E</text><text x="18" y="64">O</text></g><g transform="rotate('+V+' 60 60)"><path d="M28 60h64" stroke="var(--gold,#c98b3a)" stroke-width="7" stroke-linecap="round"/><path d="M60 56V26m-7 9 7-10 7 10" fill="none" stroke="var(--gold,#c98b3a)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g></svg><div></div>';let ae=D.lastChild,ne=(pe,fe=ae,le="")=>{let Z=document.createElement("p");Z.textContent=pe,Z.className=le,fe.append(Z)};ne("La flecha se\xF1ala hacia d\xF3nde mira la pared: "+Math.round(V)+"\xB0 desde el norte verdadero."),ne("Elige la pared y afina el \xE1ngulo arriba, en \xABLa pared mira al\xBB.");for(let[pe,fe,le]of W)ne(pe+": "+(fe.length?"Sol en la placa de "+U(fe)+(U(fe)===U(le)?"":le.length?". Se lee de "+U(le):". La sombra no cae en la placa"):"sin Sol en la placa")+".",D,"full");I&&ne(I,D,"full"),ne("Para medirla, sujeta una escuadra plana y horizontal contra la pared a las "+X+", cuando el Sol est\xE1 justo al "+(O>0?"sur":"norte")+". El \xE1ngulo entre la sombra de una plomada y la perpendicular a la pared es el desv\xEDo: hacia el oeste si la sombra se va a la "+(O>0?"izquierda":"derecha")+" mirando a la pared.",D,"full")}return document.querySelector("#travelPanel summary").append(SunIdentity.infoButton("Usarlo en otro lugar",()=>SunIdentity.help({title:"Usarlo en otro lugar",art:lt.place||lt.about,lead:"Un reloj hecho para tu ciudad puede dar la hora en otra. Solo hay que corregir dos cosas.",rows:[["Latitud","Se inclina el reloj hasta que su eje vuelve a mirar al polo. La base llega a "+Bi+"\xB0 de diferencia."],["Longitud y huso","Se gira la escala. Si la escala es fija, el anillo de zonas hace la suma."],["El anillo","Pon una ciudad frente a su hora y las dem\xE1s quedan frente a la suya. El asterisco es una hora m\xE1s en verano."]]}))),document.querySelector("#wallPanel summary").append(SunIdentity.infoButton("Orientaci\xF3n de la pared",()=>SunIdentity.help({title:"Orientaci\xF3n de la pared",art:lt.style||lt.about,lead:"Casi ninguna pared mira justo al sur. El dibujo se calcula para la tuya.",rows:[["Elige la pared","Sur, este u oeste. El ajuste fino suma hasta "+Vs+"\xB0 a cada lado, as\xED que cubre tambi\xE9n las intermedias."],["A la pared","La placa queda plana y las l\xEDneas se calculan para esa orientaci\xF3n. En las paredes este y oeste la varilla va sobre dos soportes y las horas casi son paralelas."],["Girado al sur","Cuatro patas de distinta longitud giran la placa. Si cambias de pared, cambias las patas. Llega hasta "+Ka+"\xB0 de desv\xEDo."],["Horas perdidas","Una pared que mira al este pierde la tarde y una que mira al oeste, la ma\xF1ana."]]}))),{setup:g,show:S,manual:N,book:k,trip:R,kit:()=>({...Lm(w(),Js()),"proyecto.json":JSON.stringify(a,null,2)})}}var Kr={magic:"0.19.0",dial:"0.9.0",digital:"0.12.0",video:"0.8.0",picture:"0.8.0",poem:"0.8.0",calendar:"0.8.0",ring:"0.10.0",engine:"0.6.0",custom:"0.8.0",planar:"0.13.0",shadow:"0.5.0"};var N_={planar:"Dos l\xE1minas, planas o curvas, con diagn\xF3stico de fugas y corte SVG.",custom:"Editor libre de fotogramas.",magic:"Paneles ajustables, ayuda ilustrada, gu\xEDas imprimibles y control de versiones.",digital:"Reloj editable y tipograf\xEDa global. Programas AM, central, PM, doble y Full Day.",video:"Secuencias de v\xEDdeo, GIF e im\xE1genes con previsualizaci\xF3n independiente.",picture:"Importaci\xF3n de im\xE1genes, edici\xF3n por p\xEDxeles y exposici\xF3n puntual.",poem:"Un verso por estado, con texto y motivos combinables.",calendar:"Fechas y horas solares independientes con control de coincidencias.",ring:"Desplazamiento, panel ajustable, ayuda contextual y cuaderno PDF.",engine:"Conductos con dos pendientes y trazado entre columnas para fechas diferentes."},_e=n=>document.getElementById(n),U_={digital:"SunClock",custom:"Personalizado",magic:"SunMagic",engine:"SunEngine",ring:"SunRing"},qm=n=>U_[n]||"Sun"+n[0].toUpperCase()+n.slice(1),z_=`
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
`;function ph(n,e,t){n.classList.add("adjust");function i(a){let r=document.createElement("div"),o=a?"side":"height",s="solar.layout."+o;r.className=a?"splitter":"sizer",r.role="separator",r.tabIndex=0,r.setAttribute("aria-label",a?"Ancho de par\xE1metros":"Altura del visor"),r.setAttribute("aria-orientation",a?"vertical":"horizontal"),a?(n.querySelector("aside").before(r),r.innerHTML='<button title="Mostrar u ocultar controles">\u203A</button>',r.firstChild.onclick=()=>{r.firstChild.textContent=n.classList.toggle("fold")?"\u2039":"\u203A"}):(e.after(r),r.textContent="\u2501\u2501");let c=()=>a?n.querySelector("aside").offsetWidth:t.offsetHeight;r.setAttribute("aria-valuemin",a?310:240),r.setAttribute("aria-valuenow",Math.round(c()));function l(h,p=!0){let d=Math.round(Math.max(a?310:240,Math.min(h,a?Math.max(310,n.clientWidth-390):innerHeight*1.6)));a?n.style.setProperty("--side",d+"px"):t.style.setProperty("height",d+"px","important"),r.setAttribute("aria-valuenow",d),p&&localStorage.setItem(s,d)}let u=()=>{+localStorage.getItem(s)&&l(+localStorage.getItem(s),!1)};u(),window.addEventListener("resize",u),r.onpointerdown=h=>{if(h.target!==r)return;h.preventDefault(),r.setPointerCapture(h.pointerId);let p=c(),d=a?h.clientX:h.clientY;r.onpointermove=f=>l(p+(a?d-f.clientX:f.clientY-d)),r.onlostpointercapture=()=>r.onpointermove=null},r.onkeydown=h=>{h.key.startsWith("Arrow")&&(h.preventDefault(),l(c()+(/Left|Down/.test(h.key)?16:-16)))},r.ondblclick=()=>{localStorage.removeItem(s),a?n.style.removeProperty("--side"):t.style.removeProperty("height")}}i(!0),i(!1)}function F_(n,e,t,i){let a=n==="ring",r=_e(a?"stage":"viewport"),o=_e(a?"canvas":"scene");document.head.append(Object.assign(document.createElement("style"),{textContent:z_})),ph(document.querySelector(a?".workspace":"main"),r,a?r:o),_e("minus").insertAdjacentHTML("afterend",'<button id="pan" title="Desplazar vista" aria-label="Desplazar vista" aria-pressed="false"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 12V5a1.6 1.6 0 0 1 3.2 0v5M10.7 5V3.5a1.6 1.6 0 0 1 3.2 0V10M13.9 5a1.6 1.6 0 0 1 3.2 0v6M17.1 8a1.6 1.6 0 0 1 3.2 0v6.2c0 5-2.6 7.8-7.1 7.8-3.1 0-5.3-1.6-7-4l-3.3-5.1c-1.1-1.9 1.1-3.5 2.6-1.9l2 2.2V12"/></svg></button>');function s(){_e("follow")?.getAttribute("aria-pressed")==="true"&&_e("follow").click()}_e("pan").onclick=()=>{let P=_e("pan").getAttribute("aria-pressed")!=="true";_e("pan").setAttribute("aria-pressed",P),o.style.cursor=P?"move":"grab",_e("pan").title=P?"Volver a girar":"Desplazar vista",P&&(s(),a&&_e("turn")?.getAttribute("aria-pressed")==="true"&&_e("turn").click())},o.addEventListener("panning",s),document.body.insertAdjacentHTML("beforeend",'<dialog id="infobox"></dialog><div id="working" role="status" hidden><span></span><progress></progress><button>Cancelar</button></div>');let c=_e("infobox"),l=_e("working");l.querySelector("button").onclick=t;function u(P,C){c.innerHTML='<button style="float:right" aria-label="Cerrar">\xD7</button><h2></h2>'+C,c.querySelector("h2").textContent=P,c.querySelector("button").onclick=()=>c.close(),c.showModal()}let h=a?"guia.html":new URL("guia.html?instrument="+n,e).href,p=P=>P.textContent.trim().replace(/^⚠\s*/,""),d=P=>P.parentNode.parentNode.closest("details");function f(){for(let P of document.querySelectorAll("aside summary,#orn summary,#axes summary")){if(P.querySelector(".infoBtn")||d(P))continue;let C=P.textContent.trim();P.append(SunIdentity.infoButton(C,()=>{let U=P.textContent.trim(),G=document.body.dataset.family==="planar",D=oc(U,n,G),H=[...P.parentNode.querySelectorAll("details:not([hidden])>summary")].filter(O=>O!==P&&!O.parentNode.parentNode.closest("[hidden]")).map(O=>({title:p(O),...oc(O.textContent.trim(),n,G)})).filter(O=>O.lead);D&&SunIdentity.help({title:p(P),...D,rows:Uh(D.rows,P.parentNode),more:H,link:["Manual de "+(G?"SunPlanar":qm(n)),h]})}))}}f(),new MutationObserver(f).observe(document.querySelector("aside"),{subtree:!0,childList:!0}),document.addEventListener("change",P=>P.target.classList.add("modified"));let x=document.createElement("div");x.id="history",(a?document.querySelector(".left"):_e("render").parentElement).append(x);function g(P){x.replaceChildren();for(let C of["magic",...P?["planar"]:[],n,...a?[]:["engine"]]){let U=document.createElement("button"),G="read."+C,D=qm(C)+" "+Kr[C];U.textContent=D+(localStorage.getItem(G)===Kr[C]?"":" \u2022"),U.onclick=()=>{localStorage.setItem(G,Kr[C]),U.textContent=D,u(D,"<p>"+(Kr[C]==="0.6.0"?"Cartucho semicil\xEDndrico, pedestal lastrado, p\xEDxeles de 3 \xD7 5 y probeta de fabricaci\xF3n. ":"")+N_[C]+"</p><a href='"+new URL("changelog.html#"+C,e)+"'>Historial completo</a>")},x.append(U)}}g(!1),fetch(new URL("version.json",e),{cache:"no-store"}).then(P=>P.json()).then(P=>{if(P[n]!==Kr[n]){let C=document.createElement("button");C.textContent="Actualizar a "+P[n],C.onclick=()=>location.reload(),x.append(C)}}).catch(()=>{});let m=document.createElement("a");if(m.textContent="Cuaderno de uso \xB7 PDF",m.href=h+"#pdf",a?_e("outputs").before(m):_e("files").append(m),a)return;let _=P=>_e(P).closest("label");for(let P of["finish","lockD","lockW","tracking","trim","offset","lift"])_(P).hidden=!0;_e("dial").hidden=!0;let v=document.createElement("div");v.className="pair",_e("matrix").querySelector("summary").after(v),v.append(...["diam","width","webMin","resolution","mx","my","ratio"].map(_)),v.insertAdjacentHTML("beforeend",'<label>Longitud \xB7 mm<input type="number" step="any" id="lengthMm" min="1"></label>');let b=!1,R=!1,S=1;function w(P,C){let U=document.createElement("button");U.className="lock",U.type="button";function G(){let D=C?_e(C).value==="yes":P==="lengthMm"?b:R;U.title=(D?"Desbloquear ":"Bloquear ")+(P==="mx"?"proporciones":_(P).firstChild.textContent),U.setAttribute("aria-label",U.title),U.setAttribute("aria-pressed",D);let H=P==="mx"?"M9 10L6 13a4 4 0 006 6l3-3M15 14l3-3a4 4 0 00-6-6l-3 3"+(D?"M8 16l8-8":"M4 4l3 3M17 17l3 3"):D?"M5 10H19V21H5ZM8 10V7a4 4 0 018 0v3M12 14v3":"M3 10H17V21H3ZM12 10V6a4 4 0 018 0v1M10 14v3";U.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"><path d="'+H+'"/></svg>'}return U.onclick=D=>{D.preventDefault(),C?_e(C).value=_e(C).value==="yes"?"no":"yes":P==="lengthMm"?b=!b:(R=!R,S=+_e("mx").value/+_e("my").value),G(),C&&_e(C).dispatchEvent(new Event("change",{bubbles:!0}))},_e(P).before(U),G(),G}let A=[w("diam","lockD"),w("width","lockW"),w("lengthMm"),w("mx")];for(let P of["mx","my"])_e(P).addEventListener("change",()=>{R&&(P==="mx"?_e("my").value=Math.round(_e("mx").value/S):_e("mx").value=Math.round(_e("my").value*S))},!0);_e("lengthMm").onchange=()=>{b=!0,A[2]()},_e("ratio").step="any",_e("trim").disabled=!1;let T=_e("align").parentElement;_e("matrix").append(T);for(let[P,C]of[["align","\u2600"],["auto","\u2194"],["fit","\u2699"]]){let U=_e(P);U.hidden=!1,U.title=U.textContent,U.setAttribute("aria-label",U.title),U.textContent=C}r.insertAdjacentHTML("beforeend",'<details id="axes"><summary>Posici\xF3n del instrumento</summary><button id="axisReset">Restaurar posici\xF3n</button><svg viewBox="0 0 170 49" stroke="currentColor" fill="none"><path d="M25 42A60 60 0 01145 42M85 42V1M55 8l4 8M115 8l-4 8"/><path id="needle" d="M85 42V3" stroke-width="3"/></svg><button id="tiltAuto">Autom\xE1tico</button><small id="dims"></small></details>');let y=document.createElement("div");y.className="axisActions",_e("axes").querySelector("summary").after(y),y.append(_e("axisReset"),_e("tiltAuto"));function M(){_e("needle").setAttribute("transform","rotate("+_e("trim").value+" 85 42)"),_e("tiltAuto").setAttribute("aria-pressed",_e("tracking").value==="auto");for(let P of["trim","offset","lift"]){let C=_e(P).value;_e(P+"Range").value=C,_e(P+"Num").textContent=C+(P==="lift"?" mm":"\xB0")+(P==="offset"?" \xB7 "+(+C*4).toFixed(1)+" min":"")}}for(let[P,C]of[["trim","Inclinaci\xF3n estacional"],["offset","Giro polar"],["lift","Elevaci\xF3n"]]){let U=_e(P);_e("axes").insertAdjacentHTML("beforeend","<label>"+C+' <b id="'+P+'Num"></b><input type="range" min="'+U.min+'" max="'+U.max+'" step="'+(P==="lift"?1:.1)+'" id="'+P+'Range"></label>');let G=_e(P+"Range");G.oninput=()=>{U.value=G.value,P==="trim"&&(_e("tracking").value="manual"),M(),i()},G.onchange=()=>U.dispatchEvent(new Event("change",{bubbles:!0}))}_e("axes").querySelector("svg").setAttribute("viewBox","0 -24 170 78");let N=document.createElement("div");N.className="axisGrid",N.append(..._e("axes").querySelectorAll("label")),_e("axes").append(N),r.after(_e("axes")),_e("axisReset").onclick=()=>{for(let P of["trim","offset","lift"])_e(P).value=_e(P).defaultValue;_e("tracking").value="auto",M(),_e("reset").click(),_e("align").click()},_e("tiltAuto").title="Ajustar la inclinaci\xF3n a la fecha",_e("tiltAuto").onclick=()=>_e("align").click(),document.querySelector("aside").prepend(_e("matrix"),_e("sequence"));let F=[_e("matrix"),_e("panel"),document.querySelector("#matrix")];F[2]=[...document.querySelectorAll("aside details")].find(P=>/Mecánica/.test(P.querySelector("summary")?.textContent))||F[0],F.forEach((P,C)=>{for(let U of["pointerenter","pointerleave"])P.addEventListener(U,()=>o.dispatchEvent(new CustomEvent("part",{detail:U==="pointerenter"?C:-1})))}),o.addEventListener("pick",P=>{let C=F[P.detail];C.open=!0,C.scrollIntoView({block:"nearest"}),C.classList.add("lit"),setTimeout(()=>C.classList.remove("lit"),1300)});let k;return{profile(P,C){n=P,h=new URL("guia.html?instrument="+n+(C?"&family=planar":""),e).href,m.href=h+"#pdf",g(C),R=b=!1;for(let U of["diam","ratio","lengthMm"])_(U).hidden=C;_("width").querySelector("button").hidden=C;for(let U of["coupon","fit","auto","reviewLimits"])_e(U).hidden=C;_e("plates").hidden=!C},dimensions(P){if(b){let C=+_e("diam").value,U=(_e("lengthMm").value-.22*C)*100*P.length/(P[0].length*C*.68*.96);if(U<45||U>140)throw Error("Longitud fija incompatible con el paso axial (45\u2013140 %).");_e("ratio").value=U}},sync(P){A.forEach(C=>C()),M(),_e("resolution").value==="native"&&(_e("mx").value=P.cols,_e("my").value=P.rows),_e("lengthMm").value=P.length.toFixed(5),_e("dims").textContent=(P.planar?P.height.toFixed(1):" \xD8 "+P.radius*2)+" \xD7 "+P.length.toFixed(1)+" mm",_e("dimensions").textContent+=" \xB7 Paso "+P.axial.toFixed(3)+" mm \xB7 Tabique transversal "+(P.pitch-P.width).toFixed(3)+" mm"},busy(P,C=!0){l.querySelector("button").hidden=!C,clearInterval(k);let U=performance.now();l.hidden=!1;function G(){l.firstChild.textContent=P+" \xB7 "+((performance.now()-U)/1e3).toFixed(1)+" s"}G(),k=setInterval(G,200)},idle(){clearInterval(k),l.hidden=!0}}}if(_e("stage")&&_e("canvas")){let n=document.createElement("script");n.src="/sunmagic/lessons.js?v=0190",document.head.append(n);let e=_e("tools");if(e&&!e.querySelector('a[href="/sunmagic/dial/"]')){let t=document.createElement("a");t.href="/sunmagic/dial/",t.target="_top",t.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M5 8h6v8H5zM13 8h6v8h-6zM12 2v3m0 14v3"/></svg><span>SunDial</span>',e.append(t);let i=document.createElement("style");i.textContent="nav#tools{grid-template-columns:repeat(5,minmax(0,1fr))}@media(max-width:600px){nav#tools a{font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}",document.head.append(i)}F_("ring",new URL("/sunmagic/",location.href))}function Xm(n){let e=new TextEncoder,t=[],i=[],a=(...s)=>{let c=new Uint8Array(s.reduce((h,p)=>h+(Array.isArray(p)?4:2),0)),l=new DataView(c.buffer),u=0;for(let h of s)Array.isArray(h)?(l.setUint32(u,h[0],!0),u+=4):(l.setUint16(u,h,!0),u+=2);return c},r=0,o=0;for(let[s,c]of Object.entries(n)){let l=e.encode(s),u=typeof c=="string"?e.encode(c):new Uint8Array(c),h=-1;for(let x of u){h^=x;for(let g=0;g<8;g++)h=h>>>1^(h&1?3988292384:0)}let p=[20,2048,0,0,33,[~h],[u.length],[u.length],l.length,0],d=a([67324752],...p),f=a([33639248],20,...p,0,0,0,[0],[r]);t.push(d,l,u),i.push(f,l),r+=d.length+l.length+u.length,o+=f.length+l.length}return new Blob([...t,...i,a([101010256],0,0,i.length/2,i.length/2,[o],[r],0)],{type:"application/zip"})}SunIdentity.mount("dial");SunIdentity.refresh("dial","dial","");var Oe=n=>document.getElementById(n),ut=(n,e)=>Oe(n).textContent=e,Wn=(n,e)=>Oe(n).onclick=e,Gn=(n,e=1)=>n.toFixed(e).replace(".",","),no=n=>[Math.floor(Gt(n)/3600),Math.floor(Gt(n)/60)%60,Gt(n)%60].map(e=>String(e).padStart(2,"0")).join(":"),bn={type:"sundial-libra-1",hour:"civil",latitude:41.65,longitude:-.89,zone:1,date:"2026-03-20",time:47100,L:40,p:1.2,locality:"Zaragoza",elev:200,tz:"Europe/Madrid",autoZone:!0},O_={L:ic,p:nc};for(let[n,e]of Object.entries(O_))for(let t of e)Oe(n).add(new Option(String(t).replace(".",","),t));var ye,Yt,It,ii,rn=!1,jl;try{ii=ql(document.querySelector("canvas"))}catch(n){Oe("lack").hidden=!1,console.warn(n)}var fh=new Map;function Jm(n){return(n.model==="cielo"||n.model==="polaris")&&Math.abs(Zt(n).dec)<3&&(n.date=n.date.slice(0,4)+"-06-08",n.time=41400),n.model==="cielo"&&(n.setting=Number(Zt(n).dec.toFixed(1))),n}var mh=n=>n==="jardin"||n==="mesa"?"patio":n,gh=n=>Object.prototype.hasOwnProperty.call(tn,n),Qr=Wm(ii,$m,_n,()=>({s:ye,g:Yt,solar:It,save:e0}));function $m(n){let{model:e="libra",latitude:t,longitude:i,date:a,time:r,zone:o,autoZone:s,tz:c,locality:l,elev:u}=ye;fh.set(e,{...ye});let h=fh.get(n)||n0(n),p=h?{...h,latitude:t,longitude:i,date:a,time:r,zone:o,autoZone:s,tz:c,locality:l,elev:u}:{...bn,...gh(n)?to(n):{},latitude:t,longitude:i,date:a,time:r,zone:o,autoZone:s,tz:c,locality:l,elev:u};n==="libra"&&p.latitude<0&&Object.assign(p,{latitude:bn.latitude,longitude:bn.longitude,zone:bn.zone,tz:bn.tz,locality:bn.locality,elev:bn.elev}),h||Jm(p),history.replaceState(null,"","#"+n),Yl(p),ut("note",p.date!==a&&!h?"Ejemplo del 8 de junio. En el equinoccio la luz incide de canto.":n==="libra"&&t<0?"Libra se ha abierto en una ubicaci\xF3n del hemisferio norte.":"")}var Km=Mm({root:Oe("placePanel"),name:Oe("locality"),lat:Oe("latitude"),lon:Oe("longitude"),zone:Oe("tz"),select:Oe("city"),elev:Oe("elev"),commit:()=>{Oe("autoZone").checked=!0,Qm()}});ph(document.querySelector("main"),Oe("stage"),Oe("stage"));function Qm(){zi(),rn=!1;for(let e of["locality","latitude","longitude","elev","tz"]){let t=Oe(e);t.type==="number"&&(!t.value||!t.checkValidity())&&(t.value=ye[e]),ye[e]=t.type==="number"?Number(t.value):t.value.trim()}ye.autoZone=Oe("autoZone").checked,_n(),Km();let n={lat:String(ye.latitude),lon:String(ye.longitude),locality:ye.locality,elev:String(ye.elev)};ye.autoZone&&!Oe("zoneNote").textContent&&(n.zone=ye.tz),_m(n)}for(let n of["locality","latitude","longitude","elev","tz","autoZone"])Oe(n).onchange=Qm;function _n(){if(k_(),ut("zoneNote",""),ye.autoZone)try{let a=Dl(ye.date,ye.time,ye.tz);if(a<-12||a>14||!Number.isInteger(a*4))throw Error();ye.zone=a}catch{ut("zoneNote","Zona u hora local no v\xE1lida. Se mantiene el desfase indicado. Revisa el cambio de hora.")}if(Oe("zone").value=ye.zone,It=Zt(ye),ye.model){Oe("day").value=ye.time,Oe("time").value=no(ye.time),ut("alt","Altura "+Gn(It.alt)+"\xB0"),ut("dec","Declinaci\xF3n "+Gn(It.dec)+"\xB0"),ut("eot","Ecuaci\xF3n del tiempo "+Gn(It.equation,2)+" min \xB7 UTC"+(ye.zone>=0?"+":"")+ye.zone),Qr.show(It);return}(!Yt||Yt.L!==ye.L||Yt.p!==ye.p||Yt.limbo!==ye.limbo)&&(Yt={...as(ye.L,ye.p),limbo:ye.limbo}),ut("engraving",ye.limbo||5);let n=Ja(ye),e=n?.reason===""?n.there:ye;e!==ye&&(It=n.sun);let t=so(Yt,It,ye.dial);Oe("day").value=ye.time,Oe("dial").value=ye.dial,Oe("time").value=no(ye.time);let i=ye.hour==="civil"?-It.correction:0;ut("reading",no(ye.dial+i)),ut("target",rn?"\u2014":no(It.solar+i)),ut("limbName",i?"Hora civil en el limbo":"Hora solar en el limbo"),ut("sunName",i?"Reloj de pulsera":"Sol aparente"),ut("alt","Altura "+Gn(It.alt)+"\xB0"),ut("dec","Declinaci\xF3n "+Gn(It.dec)+"\xB0"),ut("eot","Ecuaci\xF3n del tiempo "+Gn(It.equation,2)+" min \xB7 UTC"+(ye.zone>=0?"+":"")+ye.zone),ut("estimate",t.daylight&&!rn?no(ye.dial-It.correction)+(t.error?" \xB7 sin ajustar":""):"\u2014"),ut("result",rn?"Busca el equilibrio":t.status),ut("error",rn||!t.daylight?"":(t.error>0?"+":"")+t.error+" s"),Oe("left").style.background=Xl(t.left),Oe("right").style.background=Xl(t.right),Oe("zoneMark").style.left=50-Yt.p/16*100+"%",Oe("zoneMark").style.width=Yt.p/8*100+"%",Oe("slit").hidden=!t.visible,t.visible&&(Oe("slit").style.left=50+t.shift*25+"%"),ut("sign",rn||!t.visible?"":Gn(t.contrast*100,2)+" %"),ut("instruction",t.daylight?t.central?"Si A brilla m\xE1s, pulsa +. Si B brilla m\xE1s, pulsa \u2212.":"Usa Aproximar. La igualdad fuera de la banda dorada es ambigua.":"Elige una hora con luz solar.");for(let a of["equal","center","blind"])Oe(a).disabled=!t.daylight;ut("blind",rn?"Comprobar":"Practicar"),ut("dims","Placas de 36 \xD7 "+Gn(Yt.height)+" mm \xB7 rendijas de "+Gn(Yt.p/2,2)+" mm"),ut("limit","Zona central \xB1"+Gn(Yt.capture,0)+" s. Primera igualdad falsa a \xB1"+Gn(Yt.firstAlias,0)+" s. Un desajuste de 0,01 mm equivale a "+Gn(Math.atan(.01/Yt.L)*43200/Math.PI)+" s."),ii?.update(Yt,It,ye.dial,t,e.latitude,i,ye,(os(ye)/36e5%24+24)%24),Qr.trip(It,ye)}function zi(){clearInterval(jl),jl=null,ut("play","\u25B6 Simular")}function Yl(n){zi(),rn=!1,ye={...n},n.autoZone===void 0&&(ye.autoZone=!1,ye.locality="",ye.tz="",ye.elev=0),Qr.setup(ye),Oe("autoZone").checked=ye.autoZone;for(let e of["locality","tz","elev"])Oe(e).value=ye[e];for(let e of["date","latitude","longitude","zone","p","L"])Oe(e).value=ye[e];Km(),!ye.model&&ye.dial===void 0&&(ye.dial=0,_n(),ye.dial=Gt(It.solar+10)),_n(),ii?.home()}for(let n of["date","zone","p","L"])Oe(n).onchange=e=>{let t=e.target;if(!t.value||!t.checkValidity()){t.value=ye[n];return}n==="zone"&&(ye.autoZone=!1,Oe("autoZone").checked=!1),zi(),rn=!1,ye[n]=n==="date"?t.value:+t.value,_n()};Oe("time").onchange=n=>{if(zi(),rn=!1,n.target.value){let[e,t,i=0]=n.target.value.split(":").map(Number);ye.time=e*3600+t*60+i}_n()};Oe("day").oninput=n=>{zi(),rn=!1,ye.time=+n.target.value,_n()};Oe("dial").oninput=n=>{ye.dial=+n.target.value,_n()};Wn("plus",()=>ii?.zoom(1.2));Wn("minus",()=>ii?.zoom(1/1.2));Oe("speed").onchange=zi;Wn("play",()=>{if(jl)return zi();rn=!1,ut("play","\u2161 Pausa");let n=performance.now(),e=ye.time;jl=setInterval(()=>{let t=e+Math.floor((performance.now()-n)*Number(Oe("speed").value)/1e3);t>=86400&&zi(),ye.time!==t&&(ye.time=Math.min(86399,t),_n())},200)});Wn("adjust",n=>{n.target.dataset.step&&(ye.dial=Gt(ye.dial+Number(n.target.dataset.step)),_n())});Wn("center",()=>{ye.dial=Gt(Math.round(It.solar/60)*60),_n(),ii?.home()});Wn("equal",()=>{rn=!1,ye.dial=It.solar,_n(),ii?.home()});Wn("blind",()=>{zi(),rn=!rn,rn&&(ye.dial=Gt(It.solar+(Math.random()<.5?-1:1)*(10+Math.floor(Math.random()*(Yt.capture-12))))),_n(),ii?.home()});Wn("pan",()=>{let n=Oe("pan"),e=n.getAttribute("aria-pressed")!=="true";n.setAttribute("aria-pressed",String(e)),Oe("stage").querySelector("canvas").style.cursor=e?"move":"grab"});Wn("home",()=>ii?.home());Wn("reset",()=>{Yl(ye.model?{...bn,...to(ye.model)}:bn),ut("note","")});Wn("help",()=>Qr.manual());function e0(n,e){let t=document.createElement("a");t.href=URL.createObjectURL(e),t.download=n,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)}Wn("export",async()=>{Oe("export").disabled=!0,ut("note","Preparando piezas, escalas y cuaderno\u2026"),await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n)));try{let n={...ye.model?Qr.kit():Hm(Yt,ye),...tp(ye)},e="";try{n["cuaderno.pdf"]=await Qr.book()}catch(t){e=" Falta el cuaderno PDF: vuelve a intentarlo con conexi\xF3n.",console.warn(t)}e0("sundial-"+(ye.model||"libra")+".zip",Xm(n)),ut("note","Kit preparado. Empieza por cuaderno.pdf.".replace(/ Empieza.*/,e||" Empieza por cuaderno.pdf."))}catch(n){ut("note","No se pudo crear el kit."),console.error(n)}finally{Oe("export").disabled=!1}});function t0(n){let e={...n};if(typeof e.seasons=="boolean"&&(e.seasons=e.seasons?"estaciones":"ninguno"),e.travel===void 0||e.travel===null)delete e.travel;else if(!qh(e.travel))throw Error();e.travel&&(e.travel={name:e.travel.name,latitude:e.travel.latitude,longitude:e.travel.longitude,...e.travel.tz?{tz:e.travel.tz}:{zone:e.travel.zone}}),mh(e.model)!==e.model&&Object.assign(e,{...to("patio")}),(e.model==="chronos"||e.model==="polaris")&&delete e.stem;let t=(a,r,o,s=1)=>Number.isFinite(e[a])&&e[a]>=r&&e[a]<=o&&Math.abs(e[a]/s-Math.round(e[a]/s))<1e-8,i=Gm(e);if(!hs(e)||!i&&e.type!==bn.type||!t("time",0,86399)||!i&&!t("dial",0,86399)||!(Number.isFinite(e.latitude)&&e.latitude>=(i?-90:0)&&e.latitude<=90)||!(Number.isFinite(e.longitude)&&Math.abs(e.longitude)<=180)||!t("zone",-12,14,.25)||!/^\d{4}-\d{2}-\d{2}$/.test(e.date)||e.date<Oe("date").min||e.date>Oe("date").max||new Date(e.date+"T00:00Z").toISOString().slice(0,10)!==e.date||e.autoZone!==void 0&&(typeof e.autoZone!="boolean"||typeof e.locality!="string"||typeof e.tz!="string"||!t("elev",-430,6e3)))throw Error();if(i){let a=["date","latitude","longitude","time","zone","locality","tz","elev","autoZone","type","model","size","setting","dates","travel",...Object.keys(ri)];return{...bn,...Object.fromEntries(a.map(r=>[r,e[r]]))}}return as(e.L,e.p),Object.fromEntries([...Object.keys(bn),"dial","inscription","limbo","travel","base","ring","table"].map(a=>[a,e[a]]))}var B_=SunIdentity.project({panel:Oe("project"),here:()=>({family:"dial",mode:ye.model||"libra"}),save:()=>ye,restore:()=>Oe("reset").click(),async open(n){let e=t0(n),{model:t="libra"}=ye;fh.set(t,{...ye}),history.replaceState(null,"","#"+(e.model||"libra")),Yl(e),ut("note","")}}),jm;function k_(){clearTimeout(jm),jm=setTimeout(()=>{try{localStorage.setItem("solar.dial."+(ye.model||"libra"),JSON.stringify(ye))}catch{}},500)}function n0(n){try{let e=t0(JSON.parse(localStorage.getItem("solar.dial."+n)));return(e.model||"libra")===n?e:null}catch{return null}}var At=qd(),pi={...bn};At.lat!==void 0&&+At.lat>=0&&+At.lat<=90&&Math.abs(+At.lon)<=180&&(Object.assign(pi,{latitude:+At.lat,longitude:+At.lon,locality:At.locality||"",tz:At.zone||bn.tz,elev:Math.round(+At.elev||0)}),/^\d{4}-\d\d-\d\d$/.test(At.date)&&(pi.date=At.date));var Ym=mh(location.hash.slice(1));gh(Ym)&&(Object.assign(pi,to(Ym)),+At.lat<0&&+At.lat>=-90&&Math.abs(+At.lon)<=180&&Object.assign(pi,{latitude:+At.lat,longitude:+At.lon,locality:At.locality||"",tz:At.zone||"UTC",elev:+At.elev||0}),Jm(pi));var{latitude:V_,longitude:H_,locality:G_,tz:W_,elev:q_}=pi,Zm=n0(pi.model||"libra");Zm&&Object.assign(pi,Zm,At.lat!==void 0?{latitude:V_,longitude:H_,locality:G_,tz:W_,elev:q_}:{});Yl(pi);B_.resume();document.addEventListener("solar-atlas",()=>_n());window.addEventListener("hashchange",()=>{let n=mh(location.hash.slice(1));(gh(n)||n==="libra")&&$m(n)});typeof ResizeObserver<"u"&&new ResizeObserver(()=>ii?.zoom(1)).observe(Oe("stage"));+At.lat<0&&!pi.model&&ut("note","La ubicaci\xF3n guardada est\xE1 al sur. Se abre el ejemplo de Zaragoza.");})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
