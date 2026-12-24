(()=>{var jr=Math.PI/180,{sin:Yr,cos:Ha,tan:b_,atan2:__,asin:Om,max:Bm,min:km,abs:M_}=Math;function dn(n){let e=Date.parse(n+"T12:00Z"),t=new Date(e).getUTCFullYear(),i=Date.UTC(t,0,1,12),a=2*Math.PI*(e-i)/(Date.UTC(t+1,0,1,12)-i);return(.006918-.399912*Ha(a)+.070257*Yr(a)-.006758*Ha(2*a)+907e-6*Yr(2*a)-.002697*Ha(3*a)+.00148*Yr(3*a))/jr}function lh(n,e,t){let i=n*jr,a=e*jr;return Om(km(1,Bm(-1,Yr(i)*Yr(a)+Ha(i)*Ha(a)*Ha((t-720)*jr/4))))/jr}var{sin:Jr,cos:pi,tan:Vl,atan:ch,PI:In,abs:Xs,round:hh,max:Vm}=Math,Bl=In/180,kl=In/43200,Bt=n=>(n%86400+86400)%86400,Hm=(n,e)=>Bt(n-e+43200)-43200,Hl=[.8,1,1.2,1.5],Gl=[32,36,40,42];function $r(n,e){if(!Gl.includes(n)||!Hl.includes(e))throw Error("Geometr\xEDa fuera del cat\xE1logo");let t=Math.ceil((10+2*n*Vl(23.75*Bl))*10)/10;return{L:n,p:e,aperture:t,height:t+8,width:36,capture:ch(e/(4*n))/kl,firstAlias:ch(e/(2*n))/kl}}function Gt({date:n,latitude:e,longitude:t,zone:i,time:a}){let r=Number(n.slice(0,4)),o=Date.UTC(r,0,1),s=2*In*(Date.parse(n+"T00:00Z")-o)/(Date.UTC(r+1,0,1)-o),l=229.18*(75e-6+.001868*pi(s)-.032077*Jr(s)-.014615*pi(2*s)-.040849*Jr(2*s)),c=hh(60*(l+4*t-60*i)),u=Bt(a+c),h=dn(n),p=959.63*(1+.0167*pi(s-.05))/3600;return{solar:u,dec:h,radius:p,correction:c,equation:l,alt:lh(e,h,u/60)}}var uh="",Zr=[];function Gm(n,e,t,i){let a=[n,e,t,i].join("/");if(a===uh)return Zr;uh=a,Zr=[];let r=512;for(let o=1;o<=49;o++){let s=0;for(let u=0;u<r;u++){let h=(u+.5)*In/r;s+=2/r*Jr(h)**2*pi(2*In*o*n/e*Vl(i*pi(h)/pi(t)))}let l=0;for(let u=0;u<41;u++){let p=(450+200*(u+.5)/41)*1e-6*n*o/(e*e*pi(t)),d=hh(p),f=.5-Xs(p-d);l+=pi(In*o*d)*Jr(In*o*f)/(In*o*41)}let c=2*s*l;Zr.push({m:o,A:c,B:c*Jr(In*o/2)/(In*o)})}return Zr}function dh(n,e=!1){let t=e?.5:.25;for(let i of Zr)t+=(e?i.A:i.B)*pi(2*In*i.m*n);return Vm(0,t)}function js(n,e,t){let{L:i,p:a}=n,r=Hm(t,e.solar),o=kl*r,s=e.alt>0,c=Xs(o)<In/2?i*Vl(o):Math.sign(r)*(1/0),u=s&&Xs(c)<=1.5,h=u&&Xs(c)<a/4,p=0,d=0;u&&(Gm(i,a,e.dec*Bl,e.radius*Bl),p=dh(c/a+.25),d=dh(c/a-.25));let f=u?(d-p)/(d+p):null,x=s?u?h?r===0?"En equilibrio":r>0?"Atrasa el cabezal":"Adelanta el cabezal":"Fuera de la franja central":"Fuera del campo":"Sol bajo el horizonte";return{daylight:s,visible:u,central:h,error:r,shift:c,left:p,right:d,contrast:f,status:x}}var ph=864e5,at=n=>n.hour==="civil",qn=n=>60*(n.zone||0)-4*(n.longitude||0),ra=n=>Gt({date:n,latitude:0,longitude:0,zone:0,time:43200}).equation,Wm=n=>((n+720)%1440+1440)%1440-720,fh=n=>Wm(qn(n)-ra(n.date)),Wl=new Map;function Ut(n){if(n=Number(n)||2026,!Wl.has(n)){let e=Date.UTC(n,0,1),t=Math.round((Date.UTC(n+1,0,1)-e)/ph),i=Array.from({length:t},(l,c)=>{let u=new Date(e+c*ph).toISOString().slice(0,10);return{date:u,month:+u.slice(5,7)-1,day:+u.slice(8),dec:dn(u),e:ra(u)}}),a=i.reduce((l,c,u)=>c.dec<i[l].dec?u:l,0),r=i.reduce((l,c,u)=>c.dec>i[l].dec?u:l,0),o=[...i.slice(a),...i.slice(0,r+1)],s=i.slice(r,a+1);Wl.set(n,{days:i,up:o,down:s})}return Wl.get(n)}var yt=n=>(n.date||"2026").slice(0,4),fi=n=>Ut(yt(n)).up.some(e=>e.date===n.date),mh={up:"diciembre a junio",down:"junio a diciembre"},Ys=(n,e,t)=>(e-qn(n)+t-720)*Math.PI/720;var Ui=Math.PI/180,{sin:Zs,cos:Kr,tan:qm,hypot:ql}=Math,vt={patio:{name:"Umbra",label:"Analem\xE1tico \xB7 t\xFA eres el gnomon",diameter:3600,min:1200,max:9e3,range:[600,2400,1,1650],adjust:"Estatura \xB7 mm",accent:"Ponte sobre la fecha y tu sombra dar\xE1 la hora.",ref:"analemmatic-sundial?sku=BSU001",why:"Las horas forman una elipse en el suelo y el gnomon eres t\xFA. Como est\xE1s de pie y no inclinado hacia el polo, tu lugar cambia con la fecha. Por eso hay un calendario en el centro.",set:"Traza la l\xEDnea este\u2013oeste y su perpendicular hacia el norte verdadero, no el de la br\xFAjula. Lleva a ese cruce las medidas del fichero de coordenadas. Los valores negativos van al oeste y al sur.",use:"Coloca los pies sobre la fecha, a los lados de la l\xEDnea central. Junta las manos por encima de la cabeza para afilar la sombra. Lee la hora hacia la que apunta. Si no llega, prolonga su direcci\xF3n con la vista o con una cuerda.",steps:["Elige un suelo llano sin sombras. Marca el cruce de los ejes y el norte verdadero en el mediod\xEDa solar.","Sit\xFAa con dos cintas m\xE9tricas las horas en la elipse. Comprueba que las 6 y las 18 equidistan del centro.","Encastra la losa del calendario centrada en el cruce, con junio hacia el polo visible.","Coloca las baldosas horarias enrasadas y antideslizantes. F\xEDjalas despu\xE9s de comprobar dos lecturas."],check:"En los equinoccios te sit\xFAas en el centro. En el mediod\xEDa solar la sombra sigue la l\xEDnea central. En el hemisferio sur las 12 quedan al sur.",math:"La elipse tiene por semieje menor el mayor multiplicado por el seno de la latitud. El calendario se desplaza el semieje por el coseno de la latitud y la tangente de la declinaci\xF3n."}};function ni(n){let e=n.size/2,t=n.latitude*Ui,i=e*Zs(t),a=p=>[e*Zs(p),i*Kr(p),0],r=p=>e*Kr(t)*qm(p*Ui),o=(n.date||"2026").slice(0,4),s=Array.from({length:24},(p,d)=>{let f=o+"-"+String(1+(d>>1)).padStart(2,"0")+"-"+(d%2?"15":"01");return[f,r(dn(f))]}),l=at(n)?-qn(n)*Ui/4:0,c=p=>a((p-720)*Ui/4+l),u=p=>s.some(([d])=>{let f=(p-720)*Ui/4+(at(n)?l+ra(d)*Ui/4:0),x=dn(d)*Ui;return Zs(t)*Zs(x)+Kr(t)*Kr(x)*Kr(f)>0}),h=Array.from({length:24},(p,d)=>d).filter(p=>u(p*60));return{A:e,B:i,point:a,shift:r,dates:s,hour:c,lit:u,hours:h}}function gh(n,e){let{A:t,B:i,point:a,shift:r,hour:o,hours:s}=ni(n),l=r(e.lat),c=[0,l,0],u=[0,l,n.setting],[h,p,d]=e.dir,f=a(e.h),x=ql(h,p),g=d>0?n.setting*x/d:0,m=ql(f[0],f[1]-l),_=s.map(w=>o(w*60)).some(([w,E])=>ql(Math.max(0,Math.abs(w)-t*.245),Math.max(0,Math.abs(E)-t*.46))<t*.038),v=d<=0?"Sol bajo el horizonte":Math.abs(i)<t*.02?"Elipse degenerada cerca del ecuador":x<1e-6||m<t*1e-5?"Sin direcci\xF3n de lectura":"",b=Math.min(g,1.35*t)/(x||1),C=[-h*b,l-p*b,0];return{...e,conflict:_,origin:u,foot:c,src:e.dir,hit:C,line:[c,C],target:f,reach:g,short:g<m,reason:v,active:!v,footprint:t*.025}}var Xl=["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];function Js(n){let{A:e,point:t,dates:i,hour:a,lit:r}=ni(n),o=[],s=[],l=(c,u=0)=>o.push({points:c,type:u});l(Array.from({length:181},(c,u)=>t(u*2*Ui)),2),l([[0,-e*.44,0],[0,e*.44,0]],1);for(let c=0;c<1440;c+=n.division||15){if(!r(c))continue;let u=a(c);c%60?l([u.map(h=>h*1.02),u.map(h=>h*(c%30?.985:.965))]):s.push({p:u,t:String(c/60),big:!0})}return i.forEach(([c,u],h)=>{let p=h<12?-1:1;if(l([[0,u,0],[p*e*(h%2?.04:.07),u,0]],h%2?0:1),h%2===0&&s.push({p:[p*e*(at(n)?.112:.15),u,0],t:Xl[h/2]}),at(n)&&h%2===0){let d=Math.round(-ra(c));s.push({p:[p*e*.197,u,0],t:(d>0?"+":d<0?"\u2212":"")+Math.abs(d)})}}),{lines:o,labels:s}}function xh(n){let{A:e,B:t,dates:i,hour:a,hours:r}=ni(n),o=e*2.4,s=Math.max(e*1.4,Math.abs(t)*2.4),l=n.latitude<0,c=I=>+I.toFixed(3),u=["marca;este_mm;norte_mm"];for(let I of r)u.push(I+":00;"+a(I*60).slice(0,2).map(c).join(";"));for(let[I,y]of i)u.push(I+";0;"+c(y));let{lines:h,labels:p}=Js(n),d=I=>[c(o/2+I[0]),c(s/2-I[1])],f=(I,y,M,z,F=l)=>'<text x="'+c(I)+'" y="'+c(y)+'" font-size="'+c(M)+'" dominant-baseline="central"'+(F?' transform="rotate(180 '+c(I)+" "+c(y)+')"':"")+">"+z+"</text>",x=(I,y,M=[0,0,I,y])=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+c(I)+'mm" height="'+c(y)+'mm" viewBox="'+M.map(c).join(" ")+'">',g=x(o,s)+'<g fill="none" stroke="#154b50" stroke-width="'+c(e*.002)+'">'+h.map(I=>'<polyline points="'+I.points.map(d).join(" ")+'"/>').join("")+p.filter(I=>I.big).map(({p:I})=>{let[y,M]=d(I);return'<circle cx="'+y+'" cy="'+M+'" r="'+c(.048*e)+'"/>'}).join("")+'</g><g font-family="Georgia,serif" text-anchor="middle">'+p.map(({p:I,t:y,big:M})=>f(...d(I),e*(M?.05:.036),y)).join("")+f(o*.94,s*.08,e*.06,"N \u2191",!1)+"</g></svg>",m=.048*e,_=.49*e,v=.92*e,b=(I,y)=>{let M=y%6*2.2*m+1.1*m,z=Math.floor(y/6)*2.2*m+1.1*m;return'<circle fill="none" stroke="#154b50" stroke-width="1" cx="'+c(M)+'" cy="'+c(z)+'" r="'+c(m)+'"/>'+f(M,z,m*1.05,I,!1)},C=x(13.2*m,Math.ceil(r.length/6)*2.2*m)+'<g font-family="Georgia,serif" text-anchor="middle">'+r.map(b).join("")+"</g></svg>",w=I=>I.points.every(([y,M])=>Math.abs(y)<=_/2&&Math.abs(M)<=v/2),E=([I,y])=>[c(_/2+I),c(v/2-y)],R=x(_,v)+'<rect width="'+c(_)+'" height="'+c(v)+'" rx="'+c(.04*e)+'" fill="none" stroke="#154b50"/><g fill="none" stroke="#154b50" stroke-width="'+c(e*.003)+'">'+h.filter(w).map(I=>'<polyline points="'+I.points.map(E).join(" ")+'"/>').join("")+'</g><g font-family="Georgia,serif" text-anchor="middle">'+p.filter(I=>!I.big).map(({p:I,t:y})=>f(...E(I),e*.036,y)).join("")+"</g></svg>";return{"replanteo.svg":g,"calendario.svg":R,"numeros.svg":C,"coordenadas.csv":u.join(`
`)}}var Ze=(n,e=!0)=>"<path"+(e?' class="moving"':"")+' stroke="#edc489" stroke-width="3" d="'+n+'"/>',qe=n=>'<path d="'+n+'"/>',Qr=(n,e,t=4)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" fill="#edc489" stroke="none"/>',ot={place:qe("M96 50a38 38 0 1 0 76 0a38 38 0 1 0-76 0M134 12V88M96 50H172M103 30H165M103 70H165M134 12q-26 38 0 76M134 12q26 38 0 76")+Qr(146,34,5)+Ze("M214 14L156 31"),hours:qe("M44 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M74 24V30M74 70V76M48 50H54M94 50H100M164 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M194 24V30M194 70V76M168 50H174M214 50H220M116 50H150M144 44L150 50 144 56")+Ze("M74 50V33",!1)+Ze("M194 50L208 38"),file:qe("M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108")+Ze("M148 50H196M184 38L196 50 184 62"),library:qe("M60 20H112V48H60ZM68 58H120V86H68ZM60 34H112M68 72H120")+Ze("M136 50H186M174 38L186 50 174 62")+qe("M200 26V74"),matrix:qe("M92 20q42 22 84 0V80q-42 22-84 0ZM92 20q42-22 84 0")+Ze("M106 44H122M130 47H146M154 44H166M106 62H122M130 65H146M154 62H166",!1),planar:qe("M52 78L96 18H172L128 78ZM96 88L140 28H216L172 88Z")+Ze("M66 10L122 50 178 90"),sequence:qe("M34 30H86V70H34ZM108 30H160V70H108ZM182 30H234V70H182ZM92 50H102M166 50H176")+Ze("M60 40V60M126 40H142V60H126M200 40H216V50H202M216 50V60H200",!1),compare:qe("M50 22H106V78H50ZM69 22V78M87 22V78M50 41H106M50 60H106M162 22H218V78H162ZM181 22V78M199 22V78M162 41H218M162 60H218M118 45H150M118 55H150")+Ze("M55 27H64V36H55ZM74 46H82V55H74ZM167 27H176V36H167Z",!1)+'<path class="moving" stroke="#e9826b" stroke-width="3" d="M204 65H213V73H204Z"/>',diagnosis:qe("M38 80H230M38 80V16")+Ze("M46 74Q74 72 88 34T126 24T160 64T222 72")+'<path stroke-dasharray="5 5" d="M38 46H230"/>',receiver:qe("M74 84a60 60 0 0 1 120 0M126 84a8 8 0 0 1 16 0ZM126 82L78 72M142 82L190 72")+Ze("M134 6V68M134 24L118 40M134 24L150 40",!1),engrave:qe("M40 18H228V82H40ZM40 34H52M40 50H58M40 66H52M228 34H216M228 50H210M228 66H216")+Ze("M84 66Q134 20 184 66")+qe("M116 74H152"),mechanics:qe("M58 34H122V66H58ZM146 40H206V60H146ZM206 28V72H218V28Z")+Ze("M142 50H70M80 42L70 50 80 58"),channel:qe("M80 10V36M80 62V90M80 36L188 36M80 62H188M188 10V36M188 62V90")+Ze("M40 34L82 45 186 55 228 66"),warning:qe("M88 14H122V86H88ZM132 14H166V86H132Z")+Ze("M60 50H88M166 50H194M80 43L88 50 80 57M174 43L166 50 174 57"),ring:qe("M94 54a40 34 0 1 0 80 0a40 34 0 1 0-80 0M106 54a28 23 0 1 0 56 0a28 23 0 1 0-56 0M126 20V12H142V20")+Ze("M94 96H174M102 91L94 96M166 91L174 96",!1),aperture:qe("M94 14V42M94 58V86M106 14V46M106 54V86M202 14V86")+Ze("M36 34L98 48M98 50L202 62M98 52L202 74"),heart:qe("M98 50a36 36 0 1 0 72 0a36 36 0 1 0-72 0")+Ze("M134 28V14M134 72V86M112 50H98M156 50H170M118 34L108 24M150 34L160 24M118 66L108 76M150 66L160 76")+Qr(134,50,8),axis:qe("M50 84H218M134 84L190 18M134 84V22")+Ze("M134 40A44 44 0 0 1 162 51"),balance:qe("M64 26H116V74H64ZM152 26H204V74H152Z")+'<path fill="#edc489" fill-opacity=".85" stroke="none" d="M70 32H110V68H70ZM158 32H198V68H158Z"/>'+Ze("M134 18V82"),grating:qe("M70 14V86M84 14V86M98 14V86M112 14V86M170 14V86M184 14V86M198 14V86M212 14V86")+Ze("M40 30L77 40 177 66 232 80"),hanging:qe("M134 4V24M129 24a5 5 0 1 0 10 0a5 5 0 1 0-10 0M106 58a28 30 0 1 0 56 0a28 30 0 1 0-56 0")+Ze("M104 62Q134 78 164 54"),spindle:qe("M134 4V18M134 82V96M134 18C122 34 150 44 144 58C140 70 128 72 134 82M134 18C146 34 158 44 152 58C148 70 140 72 134 82")+Ze("M60 26L128 50"),prism:qe("M102 16H166L196 84H72Z")+Ze("M96 2L134 16 126 84"),ticks:qe("M34 66H234M34 66V34M84 66V34M134 66V34M184 66V34M234 66V34M44 66V54M54 66V54M64 66V54M74 66V54M94 66V54M104 66V54M114 66V54M124 66V54M144 66V54M154 66V54M164 66V54M174 66V54M194 66V54M204 66V54M214 66V54M224 66V54")+Ze("M112 14L120 48"),band:qe("M60 22Q134 82 208 22V58Q134 118 208 58M60 22V58Q134 100 208 58")+Ze("M134 58V80M128 64L134 58 140 64M128 74L134 80 140 74"),sphere:qe("M60 10L208 90")+Qr(134,50,12)+Ze("M92 34L112 44M156 56L176 66",!1),style:qe("M60 12H208V88H60ZM74 80L120 30M100 82L122 30M134 84L126 30M168 82L130 30M194 78L134 30")+Ze("M126 28L150 56"),dome:qe("M62 82a72 72 0 0 1 144 0M72 82a62 62 0 0 1 124 0")+Ze("M190 24L134 82 86 44"),height:qe("M92 20H176V80H92Z")+Ze("M196 22V78M189 30L196 22 203 30M189 70L196 78 203 70"),map:qe("M56 20Q134 2 212 20V80Q134 62 56 80ZM56 50Q134 32 212 50M108 12V72M160 12V72")+Ze("M74 38q14-14 26 0t26-4M150 44q14 12 34-2"),seasons:qe("M56 12V88H216")+Ze("M64 26Q134 58 208 26M64 52H208M64 80Q134 58 208 80"),finish:qe("M104 18H164V82H104Z")+Ze("M114 74L154 26M114 54L138 26M130 74L154 46"),plaque:qe("M54 30H214V70H54ZM64 50h.1M204 50h.1")+Ze("M88 50H180"),silhouette:qe("M24 14H94V86H24ZM36 72Q38 22 58 40T84 30V72ZM150 16Q116 54 146 74T180 32ZM222 26Q178 66 222 82T252 52Z")+Ze("M100 50H124M116 43L124 50 116 57"),lamp:qe("M236 10V90M124 28Q88 56 132 72L146 36Z")+Qr(20,50,8)+Ze("M32 48L232 14M32 52L232 86"),pieces:qe("M134 90V10M76 56H192M112 36Q142 12 162 46T116 72Z")+Ze("M90 30Q146 4 188 42L177 41M188 42L187 31"),suspend:qe("M40 8H236M88 8V42M186 8V42")+qe("M50 66a38 20 0 1 0 76 0a38 20 0 1 0-76 0M150 66a36 20 0 1 0 72 0a36 20 0 1 0-72 0")+Ze("M128 66H148"),about:qe("M42 84H226M134 84V36")+Qr(70,22,9)+Ze("M134 36L200 84")},Xm=n=>[...n.querySelectorAll("label")].filter(e=>!e.closest("[hidden]")).map(e=>e.firstChild?.textContent.trim()||"").filter(Boolean),yh=(n,e)=>{let t=Xm(e);return n.filter(([i,,a])=>a||t.some(r=>r.startsWith(i))).map(i=>i.slice(0,2))},vh={title:"Sol y ubicaci\xF3n",art:ot.place,lead:"Un reloj de sol solo acierta en el lugar para el que se calcul\xF3. Dile d\xF3nde lo vas a usar.",rows:[["Localidad","Escribe tu ciudad o toca el mapa. Rellena las coordenadas por ti."],["Latitud","Decide la inclinaci\xF3n del reloj. Es el dato que m\xE1s conviene acertar."],["Longitud","Cada grado son cuatro minutos de diferencia con el reloj de pulsera. Al oeste es negativa."],["Altitud","Queda anotada en el proyecto."],["Zona horaria","Convierte la hora solar en la oficial, con el cambio de verano incluido. Rev\xEDsala si vives cerca de una frontera."],["UTC","Diferencia con la hora universal. En la Espa\xF1a peninsular es +1 en invierno y +2 en verano."]]},jm=[[/^Secuenciador/,{art:ot.sequence,lead:"Aqu\xED decides qu\xE9 dibuja la luz y a qu\xE9 hora. Cada fotograma es un estado del reloj: el Sol va pasando de uno a otro sin motores.",rows:[["Distribuci\xF3n","Secuencia reparte los fotogramas a intervalos iguales. Puntual da a cada uno su propia fecha y hora."],["Contenido","Reloj escribe las horas. Personalizado te deja dibujar, escribir o importar."],["Fecha de dise\xF1o","El d\xEDa en que la lectura ser\xE1 m\xE1s n\xEDtida."],["Preconfiguraci\xF3n","Recorridos ya preparados: ma\xF1ana, centro del d\xEDa, tarde o el d\xEDa completo."],["Hora central","El momento que queda en el medio de la secuencia."],["Intervalo","Tiempo entre dos fotogramas. Si se mezclan dos cifras, aum\xE9ntalo."],["Estados","Cu\xE1ntos fotogramas caben. M\xE1s estados alargan el recorrido y estrechan los tabiques."],["Tipograf\xEDa","Forma de las cifras. Las sencillas se leen mejor de lejos."],["Texto o versos","Una l\xEDnea por fotograma."],["Im\xE1genes","Las convierte en puntos blancos y negros. Funcionan mejor las muy contrastadas."],["Biblioteca","Ejemplos listos para partir de algo."],["Aplicar","Hasta que no lo pulsas, la pieza no cambia.",!0]]}],[/^Biblioteca/,{art:ot.library,lead:"Guarda tus secuencias para reutilizarlas. Contienen los dibujos y sus horas, no las medidas del reloj.",rows:[["Guardar","La deja en este navegador.",!0],["Exportar JSON","La descarga para compartirla o llevarla a otro ordenador.",!0]]}],[/^Comparar/,{art:ot.compare,lead:"Pon frente a frente lo que quer\xEDas dibujar y lo que la luz dibuja de verdad.",rows:[["Mapa anual","Muestra en qu\xE9 d\xEDas y horas se lee bien. Las zonas flojas suelen ser los extremos del d\xEDa.",!0],["Capturar dise\xF1o","Guarda una foto del estado actual para compararla despu\xE9s de un cambio.",!0]]}],[/^Receptor/,{art:ot.receiver,lead:"Es la pantalla donde se posa la luz. Su forma y su distancia deciden el tama\xF1o de las cifras y su nitidez.",rows:[["Geometr\xEDa","La conc\xE9ntrica envuelve al gnomon y la lectura se mantiene a la misma distancia todo el d\xEDa. Tambi\xE9n puedes proyectar sobre una pared, una esfera o la mesa."],["Di\xE1metro de la pantalla","Cu\xE1ntas veces mide lo que el gnomon, de 3 a 10. M\xE1s grande luce m\xE1s, pero difumina los bordes, porque el Sol no es un punto. El panel avisa si las cifras dejan de leerse."],["Radio o distancia","Separaci\xF3n hasta el centro del gnomon."],["Apertura","Cu\xE1nto rodea al gnomon. Las primeras y las \xFAltimas horas necesitan un arco amplio."],["Espesor","Grosor de la pared. No afecta a la lectura, s\xED a la rigidez y al peso."],["Giro","Gira la pantalla alrededor del eje."],["X norte","Mueve la pantalla respecto al gnomon. Con todo a cero queda centrada."],["Material","La cer\xE1mica es porcelana blanca con el borde dorado. Refleja mucha luz y se lee bien de d\xEDa. El negro da m\xE1s contraste en interiores."],["Acabado","El mate evita reflejos. El transl\xFAcido solo cambia el aspecto en el visor."],["Sujeci\xF3n del receptor","Las pantallas conc\xE9ntricas se apoyan en dos ramas de cer\xE1mica que salen de debajo del gnomon y las abrazan por detr\xE1s, sin dar sombra en las cifras. Las paredes llevan dos pies atornillados."],["Optimizar receptor","Prueba varias formas y elige la que recoge m\xE1s luz.",!0]]}],[/^Inscripciones/,{art:ot.engrave,lead:"L\xEDneas, textos y marcas que se graban en la pantalla. Aqu\xED el reloj se vuelve tuyo.",rows:[["Escala de referencia","A\xF1ade una regla en el borde."],["Trayectorias","Dibuja por d\xF3nde pasa la luz en cada estaci\xF3n o cada mes."],["Intervalo","Separaci\xF3n entre las horas dibujadas."],["Cuadr\xEDcula","Una trama de apoyo para medir."],["Filete","Marco del borde."],["Firma y serie","Tu nombre, una fecha o una dedicatoria."],["Coordenadas","Escribe la latitud y la longitud."],["Trazo","Grosor de las l\xEDneas. Comprueba el m\xEDnimo de tu l\xE1ser o tu fresa."],["Texto","Altura de las letras."],["Franja libre","Zona sin grabar para que nada tape las cifras."],["X \xB7 mm","Posici\xF3n de la firma."],["Tinta","Color en el visor."],["Importar l\xEDneas","Trae tu propio dibujo en SVG."],["Aplicar en 3D","Lleva los cambios a la pantalla. Rep\xEDtelo si mueves el montaje.",!0]]}],[/^Mecánica/,{art:ot.mechanics,lead:"Todo lo que convierte el dibujo en un objeto: base, ejes, tornillos y el margen para que encajen.",rows:[["Proceso","Con qu\xE9 vas a fabricar la matriz. Rellena los dos l\xEDmites siguientes."],["Pared m\xEDnima","Lo m\xE1s fino que resiste tu material. Por debajo, el taller te avisa."],["Detalle m\xEDnimo","La ranura m\xE1s estrecha que tu m\xE1quina deja limpia."],["Colecci\xF3n","Cinco presentaciones de la misma mec\xE1nica."],["Juego radial","Holgura entre piezas que encajan. Si entran forzadas, aum\xE9ntala."],["Pedestal","Altura de la columna."],["Graduaci\xF3n","Separaci\xF3n entre las marcas del limbo."],["Calcular despiece","Crea las piezas, comprueba que no chocan y estima si el conjunto se mantiene en pie.",!0],["Probeta","Un trozo peque\xF1o de la zona m\xE1s densa. Impr\xEDmelo antes que la pieza entera.",!0]]}],[/Revisar/,{art:ot.warning,lead:"Avisa de lo que tu m\xE1quina podr\xEDa no resolver, como paredes o ranuras demasiado finas. No cambia nada por su cuenta.",rows:[["Si aparece un aviso","Aumenta el di\xE1metro, quita filas o reduce estados. Despu\xE9s comprueba que las cifras se siguen leyendo.",!0]]}],[/^Secuencia$|dibujo/i,{art:ot.sequence,lead:"Edita el fotograma elegido punto a punto. Un punto encendido abre un canal para la luz.",rows:[["Tocar un punto","Lo enciende o lo apaga.",!0],["Aplicar","Vuelve a perforar la matriz con tu dibujo.",!0]]}],[/^Sol y ubicación|^Lugar/,vh],[/^Inspección/,{art:ot.channel,lead:"Mira dentro de un solo canal y sigue el rayo desde que entra hasta que sale.",rows:[["Columna","Posici\xF3n a lo largo del reloj."],["Fila","Posici\xF3n a lo alto de la cifra."],["Cegar p\xEDxel","Tapa ese canal en la simulaci\xF3n. As\xED ves qu\xE9 punto de la imagen depend\xEDa de \xE9l.",!0]]}],[/^Diagnóstico/,{art:ot.diagnosis,lead:"Recorre todas las horas del programa y te dice cu\xE1les se leen bien y cu\xE1les no.",rows:[["Se\xF1al","Luz que llega a los puntos encendidos. Cuanta m\xE1s, mejor.",!0],["Rojo","Luz que se cuela donde no debe. Se corrige con tabiques m\xE1s gruesos o menos estados.",!0],["Naranja","Un punto que deber\xEDa brillar y se queda corto. Prueba con una ranura m\xE1s ancha.",!0]]}]],Ym={art:ot.matrix,lead:"El cuerpo del reloj es un cilindro atravesado por canales. Cada punto de la cifra necesita el suyo, as\xED que aqu\xED se reparte el espacio.",rows:[["Di\xE1metro","Un cuerpo mayor deja paredes m\xE1s gruesas y cabe m\xE1s detalle."],["Ranura","Ancho de cada canal. M\xE1s ancho da m\xE1s luz, pero puede mezclar dos horas."],["Tabique m\xEDnimo","Grosor de la pared entre canales. Con 0 se usa el reparto original."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto. M\xE1s filas dejan menos sitio a cada una."],["Paso axial","Qu\xE9 parte de cada paso queda abierta a lo largo del eje."],["Longitud","Largo de la zona con cifras."],["Candados","Fijan una medida para que Optimizar no la cambie.",!0]]},Zm={art:ot.planar,lead:"Dos l\xE1minas perforadas hacen el trabajo. La luz pasa solo cuando un agujero de la primera queda alineado con otro de la segunda.",rows:[["Forma de las l\xE1minas","Planas, o curvas como dos trozos de tubo, uno dentro del otro. En las curvas la parte abombada mira al Sol."],["Arco","Cu\xE1nto se curvan. Autom\xE1tico usa el arco m\xE1s cerrado que conserva todas las horas."],["Abertura","Tama\xF1o de cada ventana. M\xE1s grande da m\xE1s luz y tambi\xE9n m\xE1s fugas."],["Separaci\xF3n","Distancia entre l\xE1minas. Al separarlas, las horas se distinguen mejor."],["Espesor","Grosor de cada l\xE1mina. Si es alto, tapa los rayos inclinados."],["Tabique m\xEDnimo","Material que queda entre dos ventanas."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto."]]},Jm={art:ot.axis,lead:"Mueve el reloj como lo har\xEDas con las manos. El eje apunta al polo y el resto se ajusta a la fecha.",rows:[["Inclinaci\xF3n estacional","Inclina el gnomon para seguir la altura del Sol en cada \xE9poca."],["Giro polar","Gira el gnomon sobre su eje. Un grado son cuatro minutos."],["Elevaci\xF3n","Sube el conjunto sobre la mesa."],["Autom\xE1tico","Busca la posici\xF3n correcta para la fecha elegida.",!0]]},$m=[[/^Sol y aro/,{art:ot.heart,lead:"El adorno que rodea al orificio. Es la parte m\xE1s personal del anillo y no cambia la lectura.",rows:[["Motivo","Elige un sol o trae tu propio dibujo."],["Rayos","Cu\xE1ntas puntas lleva."],["Trazo","Grosor de las l\xEDneas."],["\xD8 aro","Tama\xF1o del c\xEDrculo que rodea al orificio."],["Radio final","Hasta d\xF3nde llegan los rayos."],["Lado","Tama\xF1o de tu dibujo."],["Orientaci\xF3n","Gira el adorno."]]}],[/^Medidas/,{art:ot.ring,lead:"Aqu\xED decides el tama\xF1o del anillo y sus metales. Un anillo m\xE1s grande separa las horas y se lee mejor.",rows:[["\xD8 exterior","Di\xE1metro del anillo. Si lo vas a llevar puesto, empieza por aqu\xED."],["Ancho","Deja sitio a los meses y al grabado."],["Pared total","M\xE1s gruesa resiste mejor y pesa m\xE1s."],["Colgante","La forma del asa por la que pasa el cord\xF3n."],["Cuerpo","Metal de la pieza principal."],["Collar","Metal de la banda que gira. En otro tono se distingue mejor."]]}],[/^Óptica/,{art:ot.aperture,lead:"Un orificio diminuto deja pasar un hilo de luz, y ese punto se\xF1ala la hora en el interior.",rows:[["Juego radial","Holgura del collar giratorio. Con poca se atasca y con mucha baila."],["\xC1ngulo base","Altura del orificio respecto al colgante. Depende de tu latitud."],["Abertura","Tama\xF1o del orificio. M\xE1s grande se encuentra antes, m\xE1s peque\xF1o lee m\xE1s fino."],["Perforaci\xF3n","Forma del orificio, y por tanto del punto de luz."],["Diafragma","El c\xF3nico tapa menos los rayos inclinados."],["Espesor \xF3ptico","Grosor del metal junto al orificio. Cuanto m\xE1s fino, m\xE1s horas entra el Sol."]]}],[/^Lugar|^Sol y ubicación/,vh]];function jl(n,e,t){return e==="ring"?$m.find(([i])=>i.test(n))?.[1]:/^Posición/.test(n)?Jm:/^Instrumento/.test(n)?t?Zm:Ym:jm.find(([i])=>i.test(n))?.[1]}var L_={title:"Simulaci\xF3n solar",art:ot.hours,lead:"Elige un d\xEDa y una hora, y el Sol se coloca en su sitio.",rows:[["Hora civil","La de tu reloj de pulsera en el lugar elegido.",!0],["Hora solar","La que marca la sombra. Se diferencian por la longitud, el horario de verano y la ecuaci\xF3n del tiempo.",!0],["Simular","Pone el Sol en marcha. Elige la velocidad junto al bot\xF3n y p\xE1ralo cuando quieras mirar con calma.",!0]]},D_={title:"Equilibrio",art:ot.balance,lead:"Libra no se\xF1ala la hora con una sombra. La encuentra cuando las dos ventanas brillan igual.",rows:[["Qu\xE9 hacer","Gira el cabezal hasta centrar la l\xEDnea de luz entre las marcas. Despu\xE9s iguala A y B.",!0],["El porcentaje","Diferencia de brillo entre las dos ventanas. Cero es el equilibrio.",!0],["Cuidado","Las ventanas tambi\xE9n se igualan en posiciones falsas. Solo vale la que tiene la rendija centrada.",!0]]},U_={title:"\xD3ptica y fabricaci\xF3n",art:ot.grating,lead:"Dos tramas de l\xEDneas muy finas convierten un giro min\xFAsculo en un cambio de brillo que se ve a simple vista.",rows:[["Separaci\xF3n","Distancia entre las tramas. Al aumentarla, el ajuste es m\xE1s sensible."],["Paso","Distancia entre l\xEDneas. M\xE1s fino es m\xE1s sensible y m\xE1s dif\xEDcil de imprimir."],["Imprimir","Usa pel\xEDcula de alta opacidad al 100 %. Si la impresora ajusta el tama\xF1o, el reloj deja de funcionar.",!0]]};var{PI:$s,sin:$l,cos:Mh,abs:Ln,round:Sh,min:wh,max:k_}=Math,Ga=$s/180,Yl=864e5,Ni=15,zi=[["Pago Pago",-14.28,-170.7,"Pacific/Pago_Pago"],["Honolulu",21.31,-157.86,"Pacific/Honolulu"],["Marquesas",-8.91,-140.1,"Pacific/Marquesas"],["Anchorage",61.22,-149.9,"America/Anchorage"],["Los \xC1ngeles",34.05,-118.24,"America/Los_Angeles"],["Denver",39.74,-104.99,"America/Denver"],["M\xE9xico",19.43,-99.13,"America/Mexico_City"],["Nueva York",40.71,-74.01,"America/New_York"],["Bogot\xE1",4.71,-74.07,"America/Bogota"],["Quito",-.18,-78.47,"America/Guayaquil"],["Lima",-12.05,-77.04,"America/Lima"],["Santiago",-33.45,-70.67,"America/Santiago"],["Caracas",10.48,-66.9,"America/Caracas"],["San Juan T.",47.56,-52.71,"America/St_Johns"],["Buenos Aires",-34.6,-58.38,"America/Argentina/Buenos_Aires"],["S\xE3o Paulo",-23.55,-46.63,"America/Sao_Paulo"],["Noronha",-3.85,-32.42,"America/Noronha"],["Azores",37.74,-25.67,"Atlantic/Azores"],["Londres",51.51,-.13,"Europe/London"],["Las Palmas",28.12,-15.43,"Atlantic/Canary"],["Reikiavik",64.15,-21.94,"Atlantic/Reykjavik"],["Madrid",40.42,-3.7,"Europe/Madrid"],["Par\xEDs",48.86,2.35,"Europe/Paris"],["Berl\xEDn",52.52,13.4,"Europe/Berlin"],["Roma",41.9,12.5,"Europe/Rome"],["Estocolmo",59.33,18.07,"Europe/Stockholm"],["Atenas",37.98,23.73,"Europe/Athens"],["El Cairo",30.04,31.24,"Africa/Cairo"],["Johannesburgo",-26.2,28.05,"Africa/Johannesburg"],["Mosc\xFA",55.76,37.62,"Europe/Moscow"],["Nairobi",-1.29,36.82,"Africa/Nairobi"],["Teher\xE1n",35.69,51.39,"Asia/Tehran"],["Dub\xE1i",25.2,55.27,"Asia/Dubai"],["Kabul",34.56,69.21,"Asia/Kabul"],["Karachi",24.86,67.01,"Asia/Karachi"],["Delhi",28.61,77.21,"Asia/Kolkata"],["Katmand\xFA",27.72,85.32,"Asia/Kathmandu"],["Daca",23.81,90.41,"Asia/Dhaka"],["Rang\xFAn",16.87,96.2,"Asia/Yangon"],["Bangkok",13.76,100.5,"Asia/Bangkok"],["Pek\xEDn",39.9,116.41,"Asia/Shanghai"],["Eucla",-31.68,128.88,"Australia/Eucla"],["Tokio",35.68,139.69,"Asia/Tokyo"],["Adelaida",-34.93,138.6,"Australia/Adelaide"],["S\xEDdney",-33.87,151.21,"Australia/Sydney"],["Lord Howe",-31.55,159.08,"Australia/Lord_Howe"],["Numea",-22.27,166.46,"Pacific/Noumea"],["Auckland",-36.85,174.76,"Pacific/Auckland"],["Chatham",-43.95,-176.56,"Pacific/Chatham"],["Tonga",-21.14,-175.2,"Pacific/Tongatapu"],["Kiritimati",1.87,-157.4,"Pacific/Kiritimati"]].map(([n,e,t,i])=>({name:n,latitude:e,longitude:t,tz:i})),Zl=new Map;function Kl(n,e){Zl.has(e)||Zl.set(e,new Intl.DateTimeFormat("en-GB",{timeZone:e,year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",hourCycle:"h23"}));let t=Object.fromEntries(Zl.get(e).formatToParts(n).map(a=>[a.type,+a.value])),i=n-n%6e4;return(Date.UTC(t.year,t.month-1,t.day,t.hour%24,t.minute)-i)/36e5}var Jl=new Map;function Ks(n){return Jl.has(n)||Jl.set(n,zi.map(e=>{let t=Kl(Date.UTC(n,0,15),e.tz),i=Kl(Date.UTC(n,6,15),e.tz);return{...e,zone:wh(t,i),summer:Ln(t-i)}})),Jl.get(n)}var es=n=>Date.parse(n.date+"T00:00Z")+(n.time||0)*1e3-(n.zone||0)*36e5;function Km(n,e){let t=es(n),i=e.tz?Kl(t,e.tz):e.zone,a=t+i*36e5;return{date:new Date(a).toISOString().slice(0,10),time:(a%Yl+Yl)%Yl/1e3,zone:i}}var Qm=n=>["libra","cielo","polaris"].includes(n||"libra"),bh=n=>n==="patio";function Wa(n){let e=n.travel;if(!e)return null;let t=n.model||"libra",i=Km(n,e),a={...n,...i,latitude:e.latitude,longitude:e.longitude,autoZone:!1,locality:e.name,travel:void 0},r=Gt(a),o=e.latitude-n.latitude,s=Qm(t)||bh(t),l=s?0:60*(i.zone-(at(n)?n.zone:0))-4*(e.longitude-(at(n)?n.longitude:0))-(at(n)?0:r.equation),c=t==="subsolaris"||t==="orbis"||t==="vetro",u=c&&Ln(o)>Ni?"La base solo se inclina "+Ni+"\xB0":t==="subsolaris"&&n.latitude*e.latitude<0?"Lucida no cambia de hemisferio":!c&&!bh(t)&&t!=="libra"&&n.latitude*e.latitude<0?"":t==="libra"&&e.latitude<0?"Libra se lee solo en el hemisferio norte":"";return{place:e,there:a,sun:r,tilt:o,direct:s,minutes:l,reason:u,...i,sunHere:{...r,correction:Sh(60*(r.equation+4*n.longitude-60*n.zone))}}}var sa=(n,e,t,i,a=[])=>({name:n,title:e,w:t,h:i,paths:[],texts:[],outline:a}),Xn=(n,e)=>({r:n,x:e,y:e}),ts=n=>(n>0?"+":n<0?"\u2212":"")+Ln(n),Eh=[["Navidad","12-25"],["A\xF1o Nuevo","01-01"],["Reyes","01-06"],["San Juan","06-24"]],ns="ene feb mar abr may jun jul ago sep oct nov dic".split(" "),Qs=n=>+n.slice(3)+" "+ns[+n.slice(0,2)-1];function Ah(n,e){let t=n.seasons??"todos los meses",{days:i,up:a,down:r}=Ut(yt(n)),o=e===void 0?i:e?a:r,s=[],l=(u,h)=>i.find(p=>p.month===u&&p.day===h),c=u=>o.some(h=>h.date===u.date);if(t==="estaciones"||t===!0)for(let[u,h]of[[-23.44,"dic"],[0,e===void 0?"mar \xB7 sep":e?"mar":"sep"],[23.44,"jun"]])s.push({dec:u,t:h});else if(t!=="ninguno"&&t!==!1)for(let[u,h]of[[11],[0,10],[1,9],[2,8],[3,7],[4,6],[5]]){let p=[u,h].filter(x=>x!==void 0).map(x=>({m:x,q:l(x,21)})),d=p.filter(({q:x,m:g})=>g===5||g===11||c(x)),f=d.length?d:p;s.push({dec:u===11?-23.44:u===5?23.44:u===2?0:f.reduce((x,{q:g})=>x+g.dec,0)/f.length,t:f.map(({m:x})=>ns[x]).join(" \xB7 ")})}for(let{d:u,name:h}of n.dates||[]){let p=i.find(d=>d.date.slice(5)===u);p&&(e===void 0||c(p))&&s.push({dec:p.dec,t:h||Qs(u),own:!0})}return s}function Th(n,e){let{days:t,up:i,down:a}=Ut(e),r=t.find(s=>s.date.slice(5)===n);return r?(i.includes(r)?a:i).reduce((s,l)=>Ln(l.dec-r.dec)<Ln(s.dec-r.dec)?l:s).date.slice(5):""}var Ql=n=>Array.isArray(n)&&n.length<=6&&n.every(e=>e&&typeof e.name=="string"&&e.name.length<=16&&!/[\x00-\x1f<>&]/.test(e.name)&&/^\d\d-\d\d$/.test(e.d)&&Ut(2028).days.some(t=>t.date.slice(5)===e.d)),Ch=n=>!!n&&typeof n.name=="string"&&n.name.length<=64&&!/[\x00-\x1f<>&]/.test(n.name)&&Number.isFinite(n.latitude)&&Ln(n.latitude)<=90&&Number.isFinite(n.longitude)&&Ln(n.longitude)<=180&&(n.tz?zi.some(e=>e.tz===n.tz):Number.isFinite(n.zone)&&n.zone>=-12&&n.zone<=14&&Number.isInteger(n.zone*4)),_h={cuna:.455,argolla:.2};function Rh(n,e){let{inner:t,rim:i}=n,a=sa("latitud-ciudades","Escala de latitud con ciudades",2*i,2*i,[Xn(i,i),Xn(t,i)]),r=i-t,o=wh(1.9,r*.27),s=d=>e?$s-d*Ga+_h.argolla:-d*Ga-_h.cuna,l=(d,f)=>[i-d*Mh(f),i-d*$l(f)],c=d=>90-d/Ga+($l(d)<0?180:0),u=d=>{let[f,x]=l(1,d),g=Math.atan2(x-i,f-i)/Ga+90;return((g+90)%360+360)%360>180?g+180:g};for(let d=-90;d<=90;d++){let f=s(d);if(!(!e&&Ln(f)>$s/2+.25)&&(a.paths.push({points:[l(i-.15,f),l(i-(d%10?d%5?.6:.95:1.4),f)],type:d%10?0:1}),d%10===0)){let[x,g]=l(i-1.5-o*.55,f);a.texts.push({x,y:g,t:String(Ln(d)),size:o,rot:u(f)})}}let h=[],p=o*.88;for(let d of["Madrid","Quito","Londres","El Cairo","Buenos Aires","M\xE9xico","Estocolmo","Johannesburgo","Lima","Caracas","Reikiavik","S\xE3o Paulo"]){let f=zi.find(v=>v.name===d),x=d.length*p*.29/(t+.8+p/2),g=s(f.latitude);if(!e&&Ln(g)>$s/2+.2||h.some(([v,b])=>Ln(v-g)<b+x+.01))continue;h.push([g,x]),a.paths.push({points:[l(t+.15,g),l(t+.7,g)],type:1});let[m,_]=l(t+.9+p/2,g);a.texts.push({x:m,y:_,t:d,size:p,rot:u(g)})}return a}function Ph(n,e){let t=sa("inclinacion","Sector de inclinaci\xF3n",2*e,2*e,[Xn(e,e)]),i=Sh(n);for(let a=-Ni;a<=Ni;a++){let r=(i+a-n)*Ga,o=l=>[e-l*$l(r),e-l*Mh(r)],s=(i+a)%5===0;if(t.paths.push({points:[o(e-.5),o(e-(s?3:1.8))],type:s?1:0}),s){let[l,c]=o(e-4.5);t.texts.push({x:l,y:c,t:String(Ln(i+a)),size:2.3,rot:-r/Ga})}}return t}var ii={hour:["Hora de la escala","solar",["civil","solar"],"\xBFQu\xE9 quieres que marque? La civil coincide con tu reloj de pulsera, pero solo en el lugar elegido. La solar es la del Sol, y sirve para cualquier longitud."],mount:["Montaje","de mesa",["de mesa","colgante"],"De mesa se apoya en su pie. Colgante lleva una argolla que corre por el aro: ponla en tu latitud y el peso lo inclina solo."],stand:["Montaje","de mesa",["de mesa","de suelo"],"De mesa lleva su cuna. De suelo se apoya en el borde del disco y en la punta de la varilla. Al deslizarla por el centro cambia la inclinaci\xF3n."],fix:["Fijaci\xF3n","a la pared",["a la pared","girado al sur"],"A la pared queda plano y sus l\xEDneas se calculan para esa orientaci\xF3n. Girado al sur usa cuatro patas de distinta longitud. La misma placa sirve para otra pared cambiando las patas."],dome:["Pantalla","recortada",["recortada","esfera completa"],"La recortada deja entrar el Sol sin nada delante. La esfera completa es media esfera transparente: da todas las horas, pero el rayo cruza el grabado y el punto pierde algo de brillo."],base:["Base","basculante",["basculante","fija"],"La basculante se inclina para usar el reloj en otra latitud. Elige la fija si no va a moverse."],ring:["Anillo de zonas","en el canto",["en el canto","aro plano",!1],"Dice qu\xE9 hora es en otras ciudades. La escala fija son horas, de 0 a 24, con la noche en azul. La de las ciudades gira. Ejemplo: si lees las 13 en Zaragoza, pon Zaragoza en las 13 h y ver\xE1s Londres en las 12 h. En el canto va grabado en la propia base y ocupa menos. El aro plano la rodea y se lee desde arriba. En los relojes sin base es un disco suelto. El asterisco indica una hora m\xE1s en verano."],table:["Ecuaci\xF3n del tiempo",!1,[!1,"analema","por meses"],"La diferencia entre el Sol y tu reloj, grabada en un aro de la base. El analema es la curva en ocho del a\xF1o. Por meses da la cifra de cada decena. El aro dice si hay que sumarla o si la escala ya la incluye."],gnomon:["Gnomon","varilla",["usillo","varilla"],"La varilla es sencilla y necesita una peque\xF1a correcci\xF3n cada d\xEDa. El usillo la lleva en su silueta, con uno para cada mitad del a\xF1o. Con hora solar solo se usa la varilla."],shape:["Bloque","ancho abajo",["ancho abajo","ancho arriba"],"Cambia el aspecto del cristal, no la hora. Con el lado ancho arriba entra m\xE1s luz y el punto se lee dentro de la sombra de un disco negro."],limbo:["Divisi\xF3n del limbo \xB7 min",5,[5,10,15,30],"Tiempo entre dos marcas del c\xEDrculo. Si al imprimir se juntan, elige un intervalo mayor. La precisi\xF3n del reloj no cambia."],band:["Banda \xB7 % del ancho inicial",100,100,160,5,"Anchura de la cinta donde se leen las horas. M\xE1s ancha deja sitio al grabado. En Pendulum tambi\xE9n tapa algo m\xE1s de Sol en primavera y oto\xF1o."],ball:["Esfera \xB7 \xD8 mm",5,4,8,.5,"Es la bola que da la sombra. Una grande se ve mejor, pero en algunos momentos puede tapar su propia lectura."],styleLength:["Estilo \xB7 % del semiancho",41,20,65,1,"El estilo es la varilla que da la sombra. M\xE1s largo separa las l\xEDneas. Si la punta se sale de la placa, mira la direcci\xF3n de la sombra."],shell:["Pared de la c\xFApula \xB7 mm",1.5,.5,4,.25,"Grosor de la c\xFApula. Hazla m\xE1s gruesa si la vas a imprimir. El dibujo de las horas se mantiene en su sitio."],aperture:["Diafragma \xB7 \xD8 mm",1.2,.4,3,.1,"Agujero por el que entra el rayo. Grande se ve desde lejos, peque\xF1o marca con m\xE1s finura."],depth:["Altura \xB7 % del radio",82,50,98,1,"Distancia que recorre la luz antes de tocar la escala. Con m\xE1s altura las horas se separan, pero las primeras y las \xFAltimas pueden quedarse fuera."],division:["Graduaci\xF3n \xB7 minutos",5,[1,5,10,15,30],"Cada cu\xE1ntos minutos hay una marca. Elige lo que tu grabador pueda dejar limpio. Los n\xFAmeros se\xF1alan las horas enteras."],map:["Mapa geogr\xE1fico",!0,[!0,!1],"Las costas ayudan a ver en qu\xE9 parte del mundo es mediod\xEDa. Qu\xEDtalas si prefieres solo las l\xEDneas de las horas."],seasons:["Curvas del a\xF1o","todos los meses",["todos los meses","estaciones","ninguno"],"L\xEDneas que recorre la luz el d\xEDa 21 de cada mes. Casi todas valen para dos meses, porque el Sol sube y baja por el mismo camino."],finish:["Acabado del visor","lat\xF3n",["lat\xF3n","acero","cobre"],"Prueba c\xF3mo queda en lat\xF3n, acero o cobre. Solo cambia el visor, no las medidas."],inscription:["Inscripci\xF3n","",null,"Un nombre, una fecha o una frase de hasta 28 letras. Sale como una placa aparte de 80 \xD7 14 mm."]},eo=n=>[...{libra:["hour","base","limbo"],cielo:["hour","mount","band","ball","division"],chronos:["hour","gnomon","band","division"],polaris:["hour","stand","map","division"],vetro:["hour","fix","styleLength","seasons"],subsolaris:["hour","dome","base","shell","map","seasons"],orbis:["hour","shape","base","depth","aperture","map","seasons"]}[n]||(vt[n]?["hour","division"]:[]),"ring","table",...n==="libra"?[]:["finish"],"inscription"],e0=(n,e)=>e==="table"?n==="vetro"&&"analema":e==="division"?n==="chronos"?1:vt[n]?15:5:ii[e][1],Ih={ring:"en el canto",table:"analema"},tt=(n,e)=>{let t=n[e]??e0(n.model,e);return t===!0&&Ih[e]||t},Lh=n=>["cielo","vetro","subsolaris","orbis"].includes(n);function is(n){return n.dates!==void 0&&!(Lh(n.model)&&Ql(n.dates))?!1:Object.entries(ii).every(([e,[,t,i,a,r]])=>{let o=n[e];return o===void 0?!0:eo(n.model||"libra").includes(e)?i===null?typeof o=="string"&&o.length<=28&&!/[\x00-\x1f]/.test(o):Array.isArray(i)?i.includes(o)||e in Ih&&o===!0:Number.isFinite(o)&&o>=i&&o<=a&&Math.abs((o-i)/r-Math.round((o-i)/r))<1e-6:!1})}function ec(n,e){let t=document.getElementById("customDial");t.replaceChildren();let i=document.querySelector("#personal summary");i.querySelector(".infoBtn")||i.append(SunIdentity.infoButton("Personalizaci\xF3n",()=>SunIdentity.help({title:"Personalizaci\xF3n",art:ot.finish,lead:"Estos ajustes hacen tuyo el reloj. Lo que cambies se ve al momento en el visor y pasa a los planos.",rows:[...t.querySelectorAll("[id^=dial-]")].map(a=>{let[r,,o,s,,l]=ii[a.id.slice(5)];return[r.split(" \xB7 ")[0],l||s]})})));for(let a of eo(n.model||"libra")){if(a==="gnomon"&&n.hour!=="civil")continue;let[r,o,s,l,c]=ii[a],u=tt(n,a),h=document.createElement("label"),p=document.createElement("span");p.textContent=r,h.append(p);let d=document.createElement(Array.isArray(s)?"select":"input");if(d.id="dial-"+a,s===null)d.maxLength=28,d.placeholder="Nombre o dedicatoria";else if(Array.isArray(s))for(let x of s)d.add(new Option(typeof x=="boolean"?x?"S\xED":"No":String(x),String(x)));else Object.assign(d,{type:"number",min:s,max:l,step:c,required:!0});d.value=u,d.onchange=()=>{let x=Array.isArray(s)?s[d.selectedIndex]:s===null?d.value:d.valueAsNumber;if(!d.checkValidity()||!is({...n,[a]:x})){d.value=n[a]??u;return}n[a]=x,e(),a==="hour"&&ec(n,e)},h.append(d);let f=document.createElement("div");f.append(h),t.append(f)}Lh(n.model)&&t.append(Dh(n,e))}function Dh(n,e){let t=document.createElement("div"),i=(u,h={},p=t)=>{let d=Object.assign(document.createElement(u),h);return p.append(d),d};t.id="ownDates";let a="ene feb mar abr may jun jul ago sep oct nov dic".split(" "),r=u=>String(u).padStart(2,"0"),o=u=>{u.length&&!Ql(u)||(u.length?n.dates=u:delete n.dates,e(),t.replaceWith(Dh(n,e)))},s=n.dates||[];i("b",{textContent:"Fechas propias"}),s.forEach((u,h)=>{let p=i("div",{className:"ownDate"}),d=i("input",{type:"number",min:1,max:31,value:+u.d.slice(3),ariaLabel:"D\xEDa"},p),f=i("select",{ariaLabel:"Mes"},p),x=i("input",{value:u.name,maxLength:16,placeholder:"Nombre",ariaLabel:"Nombre de la fecha"},p);a.forEach((_,v)=>f.add(new Option(_,v+1))),f.value=+u.d.slice(0,2);let g=()=>{let _=new Date(Date.UTC(2028,+f.value,0)).getUTCDate(),v=Math.max(1,Math.min(_,Math.round(+d.value)||1));o(s.map((b,C)=>C===h?{d:r(f.value)+"-"+r(v),name:x.value.replace(/[<>&]/g,"")}:b))};d.onchange=f.onchange=x.onchange=g,i("button",{type:"button",textContent:"\xD7",ariaLabel:"Quitar "+(u.name||Qs(u.d)),onclick:()=>o(s.filter((_,v)=>v!==h))},p);let m=Th(u.d,yt(n));m&&i("small",{textContent:"La misma l\xEDnea vale para el "+Qs(m)+"."})});let l=i("div",{className:"addDates"}),c=s.length<6;for(let[u,h]of Eh)c&&!s.some(p=>p.d===h)&&i("button",{type:"button",textContent:"+ "+u,onclick:()=>o([...s,{d:h,name:u}])},l);return c&&i("button",{type:"button",textContent:"+ Otra fecha",onclick:()=>o([...s,{d:n.date.slice(5),name:""}])},l),t}function Uh(n){if(!n.inscription?.trim())return{};let e=n.inscription.trim().replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");return{"inscripcion.svg":'<svg xmlns="http://www.w3.org/2000/svg" width="80mm" height="14mm" viewBox="0 0 80 14"><rect x=".2" y=".2" width="79.6" height="13.6" rx="2" fill="none" stroke="#264446" stroke-width=".2"/><text x="40" y="9" text-anchor="middle" font-family="sans-serif" font-size="'+Math.min(5,70/n.inscription.length)+'">'+e+"</text></svg>"}}(()=>{let n={dial:"Dial",shadow:"Shadow",planar:"Planar",custom:"Personalizado",digital:"Digital",video:"Video",poem:"Poem",picture:"Picture",calendar:"Calendar",ring:"Ring"},e={dial:'<circle cx="5" cy="5" r="2.4"/><path d="M12 18V7" stroke-width="2.4"/><path d="M12 18l8.5-3"/><ellipse cx="12" cy="18" rx="10" ry="4"/>',shadow:'<circle cx="6" cy="5" r="3"/><path d="M3 11 8 21h14L12 6M7 15l6-6 4 6-7 3z" /><path d="m8 21 9-6 5 6" fill="currentColor"/>',planar:'<path d="m2 8 13-5 7 4-13 5Zm0 4 7 4 13-5M2 16l7 4 13-5M7 8l7-3m-4 4 7-3"/>',custom:'<path d="M3 4h8M3 4v17h17v-8M7 16l1-4L18 2l4 4-10 10-5 1ZM15 5l4 4"/>',magic:'<circle cx="12" cy="12" r="10" stroke-dasharray="1 2.14" stroke-width="3"/><circle cx="12" cy="12" r="7"/><path d="M5 15 18 7 11 19Z" fill="currentColor"/>',digital:'<g transform="rotate(22 12 12)"><path d="M6 5q6-6 12 0v13q-6 6-12 0Z M6 5q6 5 12 0 M9 10v7m3-7v8m3-8v7" stroke-dasharray="65 0"/><path d="M8 12h8m-8 3h8" stroke="#151e21"/></g>',video:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 8h18M3 16h18M7 5v3m5-3v3m5-3v3M7 16v3m5-3v3m5-3v3M10 10l4 2-4 2z"/>',poem:'<path d="M3 21 16 8M6 18Q5 5 21 3q0 6-3 9l-5 1 3 1q-3 4-10 4ZM12 21h9"/>',picture:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 17 6-6 5 5 3-3 5 5"/><circle cx="16" cy="9" r="2"/>',calendar:'<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="11" ry="7" transform="rotate(-36 12 12)"/><circle cx="18" cy="4" r="2" fill="currentColor"/>',ring:'<g transform="rotate(28 12 12)"><ellipse cx="12" cy="13" rx="7" ry="9"/><ellipse cx="13" cy="13" rx="5" ry="8"/><path d="M10 4V2h4v2M2 7l15 10"/><circle cx="17" cy="17" r="1" fill="currentColor"/></g>',lab:'<path d="M3 19 12 3l9 16ZM1 11h10l10 4m-10-4 11-2m-11 2 11 1"/>'},t=f=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+e[f]+"</svg>",i=["digital","planar","shadow","ring","dial"],a=["digital","video","poem","picture","calendar","custom"],r={fijo:"Fijo",movil1:"M\xF3vil",movil2:"Doble"},o=f=>f==="custom"?n[f]:"Sun"+n[f],s=f=>f==="digital"?"SunClock":o(f);function l(f){try{return localStorage.getItem("solar.nav."+f)}catch{}}function c(f,x){try{localStorage.setItem("solar.nav."+f,x)}catch{}}function u(f){let x=l(f);return a.includes(x)?x:"digital"}function h(f,x){return"#"+(f==="ring"?"ring":(f==="planar"?"planar/":"")+x)}function p(){let f=location.hash.slice(1)||new URLSearchParams(location.search).get("mode")||l("last")||"digital",[x,g]=f.split("/"),m=x==="planar"||x==="lab"?"planar":x==="ring"?"ring":"digital",_=m==="planar"||g&&x==="digital"?g:x;return{family:m,mode:a.includes(_)?_:u(m)}}function d(f,x=!1,g=!1){let m=A=>document.querySelector(A),_=x?"lab":f,v=document.createElement("style");v.textContent=`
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
`,document.head.append(v);let b=document.createElement("button"),C=matchMedia("(prefers-color-scheme: light)");b.id="tone",m("#help").before(b);let w="auto";try{w=localStorage.getItem("solar.theme")||w}catch{}function E(){document.documentElement.dataset.theme=w==="auto"?C.matches?"light":"dark":w;let A=U=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;pointer-events:none" aria-hidden="true">'+U+"</svg>";b.innerHTML=A({auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',dark:'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>'}[w]);let S=m("button#reset[aria-label*=Restablecer]");S&&(S.innerHTML=A('<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>')),b.title="Tema \xB7 "+{auto:"Autom\xE1tico",light:"Claro",dark:"Oscuro"}[w]+" \xB7 Cambiar",b.setAttribute("aria-label",b.title)}b.onclick=()=>{w={auto:"light",light:"dark",dark:"auto"}[w];try{localStorage.setItem("solar.theme",w)}catch{}E()},C.addListener(E),E(),document.addEventListener("DOMContentLoaded",E),addEventListener("storage",A=>{A.key==="solar.theme"&&(w=A.newValue||"auto",E())}),m("header").id="bar",m("#brand").href="/sunmagic/",m("#brand").innerHTML=t("magic")+"<span>SunMagic</span>",m("#help").textContent=g?"Taller":"Manual";let R=m("nav");R.id="tools",R.setAttribute("aria-label","Instrumentos");let I=m("h1");I.className=g?"guideTitle":"instrument",v.textContent+=`
#tools a{font:500 clamp(13px,3vw,15px) system-ui;gap:6px;min-height:44px}
.instrument{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:transparent!important}
.instrument select{font:500 15px system-ui;min-height:40px;margin:0;padding:5px 10px;width:auto;max-width:100%;border-radius:9px}
.instrument label{display:flex;align-items:center;gap:8px;margin:0}
.instrument .caption{font:14px/1.45 system-ui;color:var(--muted);max-width:75ch}
#forms .model .tabs,#forms .model h1,#forms .model .eyebrow{display:none}
#bar #brand{cursor:pointer}
@media(max-width:600px){.instrument .caption{display:none}#tools a{flex-direction:row;gap:3px;font-size:12px}#tools a svg{width:18px}}
@media(max-width:600px){#tools a{flex-direction:column;font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}
`;let y=location.pathname.startsWith("/sunring-design/")&&window.parent!==window,M={};for(let A of i){let S=M[A]=document.createElement("a");S.innerHTML=t(A)+"<span>"+o(A)+"</span>",S.onclick=U=>{U.ctrlKey||U.metaKey||U.shiftKey||U.altKey||(A==="shadow"||A==="dial")&&f!==A||(y&&A!=="ring"?(U.preventDefault(),parent.postMessage({sunFamily:A},location.origin)):!g&&S.hasAttribute("aria-current")&&U.preventDefault())},R.append(S)}let z=m("link[rel=icon]")||document.createElement("link");z.rel="icon",document.head.append(z);function F(A,S,U=""){let B=A==="ring";!g&&A!=="shadow"&&A!=="dial"&&(c("last",h(A,S).slice(1)),B||c(A,S));for(let q of i){let P=M[q];P.removeAttribute("aria-current"),q===A&&P.setAttribute("aria-current","page"),P.href=q==="dial"||q==="shadow"?"/sunmagic/"+q+"/":(g||B||f==="shadow"||f==="dial"?"/sunmagic/":"")+h(q,u(q)),y&&(P.target="_top")}I.innerHTML="";let k=B?"ring":S;if(g)I.innerHTML=t(k)+"Manual \xB7 "+(A==="planar"?"SunPlanar \xB7 ":"")+s(k);else if(A==="dial"){I.innerHTML="";let q=document.createElement("span");q.className="caption",q.textContent=U,I.append(q)}else{let q=document.createElement("label"),P=document.createElement("select");q.innerHTML=t(k),P.id="variant",P.setAttribute("aria-label","Modo de "+o(A));for(let X of B?Object.keys(r):a)P.add(new Option(B?r[X]:s(X),X));P.value=S,P.onchange=()=>{B?m('#forms [data-mode="'+P.value+'"]')?.click():location.hash=h(A,P.value)},q.append(P),I.append(q);let V=document.createElement("span");V.className="caption",V.textContent=U,I.append(V)}z.href="data:image/svg+xml,"+encodeURIComponent(t(A).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" color="#e5ac55" '))}SunIdentity.refresh=F,F(f==="dial"?"dial":f==="shadow"?"shadow":f==="ring"?"ring":x?"planar":"digital",f==="ring"?"movil1":f),m("#brand").href="/sunmagic/changelog.html#magic",m("#brand").title="Versiones e historial de SunMagic",g&&y&&(m("#help").href="./")}globalThis.SunIdentity={mount:d,icon:t,route:p,last:u,hash:h,label:o,program:s}})();(()=>{let n={Silueta:["Una luz re\xFAne las sombras de las piezas en una figura.","M5 10L45 22 5 35M32 9V35M55 6V39"],Anamorfosis:["Alinea los fragmentos para ver la imagen desde el foco puntual.","M3 22L57 4M3 22L57 40M21 18V26M39 10V30M56 5V39"],Multisombra:["De dos a cuatro luces alternas proyectan figuras distintas con las mismas piezas.","M3 5L54 37M3 37L54 5M30 13V31M55 4V38"],Articulado:["Gira cada pieza sobre su centro y observa c\xF3mo cambia la sombra.","M8 32L29 21 51 9M24 21a5 5 0 1 0 10 0a5 5 0 1 0-10 0"],Puzle:["Recupera la figura girando los fragmentos. Soluci\xF3n restablece la orientaci\xF3n.","M5 7H25V19H35V34H5ZM38 9H55V26H42"],Solar:["Elige latitud, fecha y hora solar para proyectar sobre el plano.","M4 35Q30 -18 56 35M4 36H58M30 8L42 35"],digital:["Proyecta las horas mediante canales orientados hacia el Sol.","M8 9V34M20 9V34M32 9V34M44 9V34M6 4L54 39"],video:["Convierte el movimiento de un v\xEDdeo en fotogramas solares.","M14 5L47 22 14 39Z"],picture:["Alterna im\xE1genes de alto contraste a distintas horas.","M4 5H55V37H4ZM5 32L21 15 34 29 44 20 55 31"],poem:["Asigna un verso a cada posici\xF3n del Sol.","M7 9H50M7 18H39M7 27H55M7 36H30"],calendar:["Usa la declinaci\xF3n solar para distinguir estaciones.","M4 34Q30 -19 56 34M4 34Q30 5 56 34M4 34H56"],custom:["Dibuja o importa matrices para definir tu secuencia.","M8 6H49V37H8ZM21 6V37M35 6V37M8 21H49"],fijo:["Orificio fijo y escalas interiores para leer cada mes.","M29 4a18 18 0 1 0 .1 0M14 12L43 32"],movil1:["Gira el collar hasta la fecha de uso para leer la hora.","M30 4a18 18 0 1 0 .1 0M4 22H56"],libra:["Centra la rendija e iguala la luz de dos ventanas.","M8 6L27 11V34L8 29ZM33 11L52 6V29L33 34ZM13 15V25M18 16V26M22 17V27"],cielo:["Aros cruzados y una esfera que se\xF1ala la fecha.","M30 4a18 18 0 1 0 .1 0M12 24Q30 34 48 19M20 38L40 6"],chronos:["Escala uniforme en un semicilindro.","M8 12Q12 38 52 30M8 20Q14 46 52 38M8 12V20M52 30V38M23 38L27 31M38 11L42 4M27 31C22 22 29 12 38 11C43 20 36 30 27 31Z"],subsolaris:["Un espejo proyecta el Sol sobre una c\xFApula.","M5 27C9 3 45 -1 56 22C42 10 19 12 5 27ZM25 31H35M30 31V40M21 40H39M50 27L30 31 25 11"],polaris:["Disco ecuatorial con un mapa en cada cara.","M30 8a22 13 0 1 0 .1 0M30 2V40M8 21H52M15 12L45 30M45 12L15 30"],vetro:["Horas y estaciones sobre una pared.","M8 5H52V39H8ZM30 11L14 34M30 11L24 35M30 11L36 35M30 11L46 34"],orbis:["Un rayo refractado cruza un bloque transparente.","M23 8H37L52 34H8ZM18 2L30 8 36 34"],patio:["Tu propia sombra da la hora en el suelo.","M30 5a3 3 0 1 0 .1 0M30 12V24M30 24L25 33M30 24L35 33M24 17H36M30 22a24 9 0 1 0 .1 0"],movil2:["Dos caras de lectura para dos ubicaciones. Elige la cara que corresponde.","M30 4a18 18 0 1 0 .1 0M5 16H55M5 27H55"]},e=document.createElement("style");e.textContent=`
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
`,document.head.append(e);let t=d=>'<svg aria-hidden="true" viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+n[d][1]+'"/></svg>';SunIdentity.glyph=t,SunIdentity.about=d=>n[d]?.[0]||"",SunIdentity.help=function({title:d,art:f,lead:x,rows:g=[],more:m=[],link:_}){let v=document.getElementById("helpBox"),b=(I,y)=>{let M=document.createElement(I);return y&&(M.textContent=y),M};v||(v=b("dialog"),v.id="helpBox",v.onclick=I=>{I.target===v&&v.close()},document.body.append(v));let C=b("div"),w=b("button","\xD7"),E=b("div");if(C.className="helpBar",w.type="button",w.setAttribute("aria-label","Cerrar"),w.onclick=()=>v.close(),C.append(b("h2",d),w),E.className="helpText",f){let I=b("figure");I.innerHTML='<svg aria-hidden="true" viewBox="0 0 268 100" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+f+"</svg>",E.append(I)}for(let I of[x].flat().filter(Boolean))E.append(b("p",I));let R=I=>{let y=b("dl");for(let[M,z]of I)y.append(b("dt",M),b("dd",z));E.append(y)};g.length&&R(g);for(let I of m)E.append(b("h3",I.title),b("p",I.lead)),I.rows?.length&&R(I.rows);if(_){let I=b("a",_[0]);I.href=_[1],E.append(I)}v.setAttribute("aria-label",d),v.replaceChildren(C,E),v.showModal(),v.scrollTop=0},SunIdentity.infoButton=function(d,f){let x=document.createElement("button");return x.type="button",x.className="infoBtn",x.setAttribute("aria-label","Informaci\xF3n \xB7 "+d),x.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.5"/></svg>',x.onclick=g=>{g.preventDefault(),g.stopPropagation(),f()},x};let i="solar.open",a="solar.before",r="/sunmagic/abrir/",o=16e3,s=3e7,l=d=>{let f="";for(let x=0;x<d.length;x+=8192)f+=String.fromCharCode(...d.subarray(x,x+8192));return btoa(f).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")},c=d=>Uint8Array.from(atob(d.replaceAll("-","+").replaceAll("_","/")),f=>f.charCodeAt(0));async function u(d){let f=[],x=d.getReader(),g=0;for(;;){let{done:m,value:_}=await x.read();if(m)break;if(g+=_.length,g>s)throw x.cancel(),Error("tama\xF1o");f.push(_)}return new Uint8Array(await new Blob(f).arrayBuffer())}SunIdentity.pack=async function(d){let f=new TextEncoder().encode(JSON.stringify(d));return globalThis.CompressionStream?"z"+l(await u(new Blob([f]).stream().pipeThrough(new CompressionStream("deflate-raw")))):"j"+l(f)},SunIdentity.unpack=async function(d){let f=c(d.slice(1));if(d[0]==="z")f=await u(new Blob([f]).stream().pipeThrough(new DecompressionStream("deflate-raw")));else if(d[0]!=="j")throw Error("formato");return JSON.parse(new TextDecoder().decode(f))},SunIdentity.receive=async function(d){try{let f=await SunIdentity.unpack(location.hash.slice(1)),x=SunIdentity.owner(f);if(!x)throw Error("tipo");sessionStorage.setItem(i,JSON.stringify(f)),sessionStorage.setItem(i+".shared","1"),location.replace(x.url)}catch(f){console.warn(f),d()}},SunIdentity.owner=function(d){if(!d||typeof d!="object")return null;if(typeof d.type=="string"&&d.type.startsWith("sundial-")){let f=d.model||"libra";return/^[a-z]+$/.test(f)?{family:"dial",mode:f,url:"/sunmagic/dial/#"+f}:null}if(d.type==="sunshadow-1"||d.state?.parts&&Array.isArray(d.solution))return{family:"shadow",mode:"shadow",url:"/sunmagic/shadow/"};if(d.type==="sunring-1")return{family:"ring",mode:"ring",url:"/sunmagic/#ring"};if(typeof d.mode=="string"&&d.values&&typeof d.values=="object"){let f=d.planar?"planar":"digital";return["digital","video","poem","picture","calendar","custom"].includes(d.mode)?{family:f,mode:d.mode,url:"/sunmagic/"+SunIdentity.hash(f,d.mode)}:null}return null},SunIdentity.project=function({panel:d,here:f,save:x,open:g,restore:m,inset:_=!1}){let v=(P,V,X)=>{let G=document.createElement(P);return V&&!document.getElementById(V)&&(G.id=V),X&&(G.textContent=X),G},b=v("summary","","Proyecto"),C=v("div"),w=v("p","projectNote"),E=v("small","","Este navegador recuerda tu \xFAltimo dise\xF1o. El archivo sirve para conservar varios o llevarlos a otro dispositivo."),R=v("button","save","Guardar archivo"),I=v("button","open","Abrir archivo"),y=v("button","","Restaurar modelo"),M=v("button","share","Copiar enlace"),z=v("input","load");for(let P of[R,I,M,y])P.type="button";C.className="projectActions",w.setAttribute("role","status"),z.type="file",z.accept=".json,application/json",z.hidden=!0,z.setAttribute("aria-label","Archivo de proyecto");let F=v("div");F.className=_?"projectInset":"",C.append(R,I,M,y),F.append(C,z,w,E),d.append(b,F);let D=P=>w.textContent=P;b.append(SunIdentity.infoButton("Proyecto",()=>SunIdentity.help({title:"Proyecto",art:'<path d="M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108"/><path class="moving" stroke="#edc489" stroke-width="3" d="M148 50H196M184 38L196 50 184 62"/>',lead:"Tu dise\xF1o cabe en un archivo peque\xF1o. Gu\xE1rdalo antes de hacer pruebas y podr\xE1s volver a este punto.",rows:[["Guardar archivo","Descarga el dise\xF1o completo. Sirve para seguir otro d\xEDa o en otro ordenador."],["Abrir archivo","Recupera un dise\xF1o guardado. Si es de otro instrumento de SunMagic, te lleva a \xE9l."],["Copiar enlace","Prepara una direcci\xF3n con el dise\xF1o dentro, incluido el lugar. Quien la abra lo ver\xE1 en su navegador. No se sube a ning\xFAn servidor."],["Restaurar modelo","Vuelve a las medidas de partida. Guarda antes si quieres conservar lo que tienes."]]}))),R.onclick=()=>{try{let P=f(),V=x(),X=document.createElement("a"),G=new Date,j=se=>String(se).padStart(2,"0");X.href=URL.createObjectURL(new Blob([JSON.stringify(V,null,1)],{type:"application/json"})),X.download="sun"+P.family+(P.mode===P.family?"":"-"+P.mode)+"-"+G.getFullYear()+j(G.getMonth()+1)+j(G.getDate())+".json",X.click(),setTimeout(()=>URL.revokeObjectURL(X.href),3e4),D("Proyecto guardado en "+X.download+".")}catch(P){D("No se pudo guardar el proyecto."),console.error(P)}},I.onclick=()=>z.click(),y.onclick=()=>{m(),D("Modelo restaurado.")};async function A(P){try{return await g(P),D("Proyecto abierto."),!0}catch(V){D("No se pudo abrir. Se conserva el dise\xF1o que ten\xEDas."),console.warn(V)}}z.onchange=async()=>{let P=z.files[0];if(P)try{if(P.size>3e7)throw Error("tama\xF1o");let V=JSON.parse(await P.text()),X=SunIdentity.owner(V),G=f();if(!X)throw Error("tipo");if(X.family===G.family&&(X.mode===G.mode||!["digital","planar"].includes(X.family)))return await A(V);try{sessionStorage.setItem(i,JSON.stringify(V))}catch{return D("Este proyecto es de Sun"+X.family[0].toUpperCase()+X.family.slice(1)+". \xC1brelo desde ese taller.")}let j=window.top,se=new URL(X.url,location.origin).pathname===j.location.pathname;j.location.href=X.url,se&&j.location.reload()}catch(V){D("El archivo no es un proyecto de SunMagic."),console.warn(V)}finally{z.value=""}};async function S(){let P=await SunIdentity.pack(x());if(P.length>o)throw RangeError("largo");return location.origin+r+"#"+P}M.onclick=async()=>{M.disabled=!0;try{let P=S(),V=!0;try{await navigator.clipboard.write([new ClipboardItem({"text/plain":P.then(X=>new Blob([X],{type:"text/plain"}))})])}catch{let X=await P;try{await navigator.clipboard.writeText(X)}catch{V=!1,U(X)}}await P,V&&D("Enlace copiado. Lleva el dise\xF1o completo, incluido el lugar.")}catch(P){D(P instanceof RangeError?"Este dise\xF1o no cabe en un enlace. Usa Guardar archivo y env\xEDalo.":"No se pudo crear el enlace."),P instanceof RangeError||console.error(P)}finally{M.disabled=!1}};function U(P){let V=v("input");V.readOnly=!0,V.value=P,V.setAttribute("aria-label","Enlace del dise\xF1o"),w.replaceChildren("Copia este enlace:",V),V.focus(),V.select()}let B=()=>{let{family:P,mode:V}=f();return a+"."+(["ring","shadow"].includes(P)?P:P+"."+V)};function k(){let P=B(),V;try{V=JSON.parse(localStorage.getItem(P))}catch{}SunIdentity.owner(V)&&q("Est\xE1s viendo un dise\xF1o compartido.",V,P)}function q(P,V,X){document.querySelector(".shareNote")?.remove();let G=v("div"),j=v("span","",P),se=v("button","","Volver al m\xEDo"),ee=v("button","","\xD7");G.className="shareNote",G.setAttribute("role","status"),ee.setAttribute("aria-label",V?"Quedarme con este dise\xF1o":"Cerrar aviso");for(let fe of[se,ee])fe.type="button";let le=()=>{G.remove(),X&&localStorage.removeItem(X)};se.onclick=async()=>{se.disabled=!0,await A(V),le()},ee.onclick=le,G.append(...V?[j,se,ee]:[j,ee]),document.body.append(G)}return{say:D,resume(){let P;try{P=JSON.parse(sessionStorage.getItem(i))}catch{}let V=SunIdentity.owner(P),X=f();if(!V||V.family!==X.family||["digital","planar"].includes(V.family)&&V.mode!==X.mode)return k(),!1;let G=sessionStorage.getItem(i+".shared");if(sessionStorage.removeItem(i),sessionStorage.removeItem(i+".shared"),d.open=!0,G){let j=B();try{localStorage.getItem(j)||localStorage.setItem(j,JSON.stringify(x()))}catch{}A(P).then(se=>{se?k():(localStorage.removeItem(j),q("El enlace no contiene un dise\xF1o v\xE1lido. Se conserva el tuyo."))})}else A(P);return!0}}},SunIdentity.chooser=function(d,f,x){let g=document.createElement("dialog");g.className="modeMenu",g.setAttribute("aria-label",d);let m=document.createElement("div"),_=document.createElement("strong"),v=document.createElement("button"),b=document.createElement("div");return m.className="menuBar",_.textContent=d,v.type="button",v.textContent="\xD7",v.setAttribute("aria-label","Cerrar"),v.onclick=()=>g.close(),m.append(_,v),b.className="menuGrid",g.append(m,b),document.body.append(g),g.onclick=C=>{C.target===g&&g.close()},g.fill=C=>{b.replaceChildren();for(let w of f()){let E=document.createElement("button"),R=document.createElement("span"),I=document.createElement("strong"),y=document.createElement("small"),M=document.createElement("i");E.type="button",E.dataset.model=w.key,M.innerHTML=t(w.key),I.textContent=w.name,y.textContent=w.text||n[w.key][0],R.append(I,y),E.append(M,R),E.setAttribute("aria-pressed",String(w.key===C)),E.onclick=()=>{g.close(),w.key!==C&&x(w.key)},b.append(E)}},g.show_=C=>{g.fill(C),g.showModal(),g.querySelector("[aria-pressed=true]")?.focus()},g},SunIdentity.face=(d,f,x)=>{d.innerHTML=t(f)+'<span></span><em aria-hidden="true">\u25BE</em>',d.children[1].textContent=x};function h(d){let f=document.createElement("button");f.type="button",f.className="modeOpen",f.setAttribute("aria-haspopup","dialog");let x=document.querySelector("#tools [aria-current]")?.textContent.trim()||"SunMagic",g=SunIdentity.chooser(x+" \xB7 Elige modalidad",()=>[...d.options].map(v=>({key:v.value,name:v.text})),v=>{d.value=v,d.dispatchEvent(new Event("change",{bubbles:!0}))});d.after(f),d.classList.add("enhanced"),d.tabIndex=-1,d.setAttribute("aria-hidden","true");function m(){let v=d.selectedOptions[0];!v||!n[v.value]||(SunIdentity.face(f,v.value,v.text),f.setAttribute("aria-label","Modo \xB7 "+v.text))}d.addEventListener("change",()=>queueMicrotask(m)),d.syncMenu=m,m(),f.onclick=v=>{v.preventDefault(),g.show_(d.value)};let _=new MutationObserver(()=>{d.isConnected||(g.remove(),_.disconnect())});_.observe(d.closest("h1")||d.parentNode,{childList:!0,subtree:!0})}function p(){for(let d of document.querySelectorAll("select#variant:not(.enhanced),select#mode:not(.enhanced)"))d.options.length&&[...d.options].every(f=>n[f.value])&&h(d)}addEventListener("DOMContentLoaded",()=>{p(),new MutationObserver(p).observe(document.body,{childList:!0,subtree:!0})})})();var{sin:as,cos:ai,abs:to,min:oa,max:Oh,floor:t0,PI:Dn}=Math,Oi="aro plano",n0={edge:{hours:4.4,cities:4.4,number:1.6,name:2.95,ticks:[1.2,1.5],most:1.2},flat:{hours:4.8,cities:6.4,number:1.7,name:4.15,ticks:[1.4,2],most:1.3}},i0=.2,Nh=1.4,Fi=55*Dn/180;function nn(n,e){let t=e===Oi,i=n0[t?"flat":"edge"],a=oa(i.most,Oh(1,n/50)),r=i.hours*a,o=r+i.cities*a;if(t){let h=n+1.2;return{...i,k:a,r0:h,r1:h,r4:h+o+.9,split:r,end:o,height:2.8,radius:p=>h+p,level:()=>2.4}}let s=n+1.3,l=Nh+o*as(Fi),c=h=>s+h*ai(Fi),u=h=>l-h*as(Fi);return{...i,k:a,r0:s,r1:n+.15,r4:c(o)+.35,split:r,end:o,height:l,rim:Nh,radius:c,level:u}}function a0(n,e,t,i){let r=(1+t-e)/ai(Dn/2*ai(Fi)),o=f=>nn(n).r0/ai(Fi)+f,s=o(e)*ai(Dn/2*ai(Fi)),l=2*o(t)*as(Dn/2*ai(Fi))+2,c=o(t)-s+r+2,u=f=>-f*Dn/12*ai(Fi),h=(f,x,g)=>[l/2+o(g)*as(u(x)),o(g)*ai(u(x))-s+1+f*r],p=f=>{let x=((f-i+6)%24+24)%24,g=t0(x/12);return[g,x-12*g-6]},d=(f,x)=>Array.from({length:61},(g,m)=>h(f,m/5-6,x));return{w:l,h:c,from:e,to:t,centre:i,spot:h,at:(f,x)=>h(...p(x),f),turn:f=>-u(p(f)[1])*180/Dn,outline:[0,1].map(f=>({points:[...d(f,e),...d(f,t).reverse()]})),area:(f,x)=>[-1,0,1,2,3].flatMap(g=>{let m=i+12*g-6,_=Oh(f,m),v=oa(x,m+12);if(v<=_)return[];let b=to(g%2),C=w=>Array.from({length:41},(E,R)=>h(b,_+(v-_)*R/40-m-6,w));return[[...C(e),...C(t).reverse()]]})}}function r0(n,e,t){let{r0:i}=nn(n,Oi),a=i+t,r=(o,s)=>[a+(i+o)*as(s*Dn/12),a-(i+o)*ai(s*Dn/12)];return{w:2*a,h:2*a,at:r,area:(o,s)=>{let l=c=>Array.from({length:81},(u,h)=>r(c,o+(s-o)*h/80));return[[...l(e),...l(t).reverse()]]},turn:o=>o*15+180,outline:[Xn(i+e,a),Xn(a,a)]}}function no(n,e,t){let i=o=>/[Mm]/.test(o)?.92:/[ilj.,·]/.test(o)?.36:/[rtsf ]/.test(o)?.46:.62,r=-[...n].reduce((o,s)=>o+i(s),0)/2;return[...n].map(o=>{let s=(r+i(o)/2)*e/t;return r+=i(o),{c:o,a:s}})}var s0="Londres,Nueva York,Tokio,Delhi,Los \xC1ngeles,S\xEDdney,Dub\xE1i,S\xE3o Paulo,Pek\xEDn,Mosc\xFA,Auckland,Honolulu,M\xE9xico,Bangkok,Atenas,Azores,Denver,Anchorage,Karachi,Daca".split(","),zh=n=>{let e=Math.round(to(n)*60);return"UTC "+(n<0?"\u2212":"+")+Math.floor(e/60)+(e%60?":"+String(e%60).padStart(2,"0"):"")},nc=n=>[...Ks(yt(n))].sort((e,t)=>e.zone-t.zone||e.name.localeCompare(t.name,"es")).map(e=>[e.name,zh(e.zone),e.summer?zh(e.zone+e.summer):"igual"]),rs=n=>(n%24+24)%24;function o0(n,e=34,t){let{split:i,radius:a,k:r,name:o}=nn(e,t),s=2.05*r,l=a(i+o*r),c=[],u={name:n.locality||"Tu lugar",zone:n.zone,summer:0,home:!0},h=Ks(yt(n));for(let p of[u,...s0.map(d=>h.find(f=>f.name===d))]){if(!p||!p.home&&p.name===u.name)continue;let d=p.name.slice(0,15)+(p.summer?"*":""),f=no(d,s,l),x=f.at(-1).a+.62*s/2/l,g=rs(p.zone);c.every(_=>{let v=to(_.t-g);return oa(v,24-v)*Dn/12>_.half+x+2.2*r/l})&&c.push({...p,t:g,letters:f,half:x,size:s,radius:l})}return c}function l0(n){let e=i=>oa(...n.map(a=>{let r=to(a.t-rs(i));return oa(r,24-r)-a.half*12/Dn})),t=0;for(let i=0;i<12;i+=.05)oa(e(i),e(i+12))>oa(e(t),e(t+12))&&(t=i);return t}var tc=[17.58,30.42],Fh=n=>{let e=rs(n);return e>tc[0]||e<tc[1]-24};function io(n,e=34,t){let{split:i,end:a,k:r,number:o,name:s,ticks:l}=nn(e,t),c=o0(n,e,t),u=!at(n)&&n.model!=="cielo"&&n.model!=="polaris"&&n.model,h=u?[{t:rs(n.longitude/15),half:.3*Dn/12}]:[],p=(m,_,v,b,C)=>{let w=t===Oi?r0(e,v,b):a0(e,v,b,C);return{...sa(m,_,w.w,w.h,w.outline),light:!0,pen:.2,plan:w}},d=p("anillo-horas","Anillo de zonas \xB7 horas fijas",0,i,12+7/12),f=p("anillo-ciudades","Anillo de zonas \xB7 ciudades del mundo",i+i0,a,l0([...c,...h])+6);d.fills=d.plan.area(...tc);for(let m=0;m<144;m++){let _=m%6?m%3?.7:1.1:1.5,v=b=>d.plan.at(b,m/6);d.paths.push({points:[v(i-.1),v(i-_*r)],type:m%6?2:0,night:Fh(m/6)})}for(let m=0;m<24;m++){let[_,v]=d.plan.at(o*r,m);d.texts.push({x:_,y:v,t:m+" h",size:2.2*r,rot:d.plan.turn(m),night:Fh(m)})}let x=(m,_,v)=>f.paths.push({points:[i+.3,i+.3+_*r].map(b=>f.plan.at(b,m)),type:v}),g=new Set(Ks(yt(n)).map(m=>rs(m.zone)));for(let m of g)c.some(_=>_.t===m)||x(m,.8,2);for(let m of c){x(m.t,l[m.home?1:0],m.home?1:0);for(let{c:_,a:v}of m.letters){let b=m.t-v*12/Dn,[C,w]=f.plan.at(i+s*r,b);_!==" "&&f.texts.push({x:C,y:w,t:_,size:m.size,rot:f.plan.turn(b),strong:m.home})}}if(u)for(let m=-16;m<=16;m++)x(n.longitude/15-m/60,m?m%5?.6:1:1.5,m?2:1);return[d,f]}var{sin:Vh,cos:Hh,abs:Bh,round:Gh,PI:la,min:c0,max:u0}=Math,qa=n=>{let e=tt(n,"table");return e===!0?"analema":e},kh="EFMAMJJASOND";function d0(n,e,t,i,a,{size:r=1.7,note:o}={}){let{days:s}=Ut(yt(n)),l=[],c=[],u=i*.34,h=r*1.9,p=r*1.5,d=r*1.6,f=C=>e+h+(u-h)*C/(s.length-1),x=C=>t+d+(a-d-p)*(18-C)/36,g=(C,w)=>l.push({points:C,type:w});for(let C of[-15,0,15])g([[f(0),x(C)],[f(s.length-1),x(C)]],C?2:0),c.push({x:e+h*.45,y:x(C),t:ts(C),size:r*.82});s.forEach((C,w)=>{C.day===1&&g([[f(w),x(-17)],[f(w),x(17)]],2),C.day===15&&c.push({x:f(w),y:t+a-p*.45,t:kh[C.month],size:r*.9})}),g(s.filter((C,w)=>w%3===0||w===s.length-1).map(C=>[f(s.indexOf(C)),x(-C.e)]),1),c.push({x:e+i/2,y:t+r*.6,t:o,size:r});let m=e+u+r*3.5,_=(e+i-m)/12,v=[1,11,21],b=(a-d)/4;v.forEach((C,w)=>c.push({x:e+u+r*1.7,y:t+d+b*(w+1.5),t:"d\xEDa "+C,size:r*.72}));for(let C=0;C<12;C++)c.push({x:m+_*(C+.5),y:t+d+b*.5,t:kh[C],size:r*.95}),v.forEach((w,E)=>{let R=s.find(I=>I.month===C&&I.day===w);c.push({x:m+_*(C+.5),y:t+d+b*(E+1.5),t:ts(-Gh(R.e)),size:r*.8})});return g([[e+u+r*.6,t+d+b],[e+i,t+d+b]],0),{paths:l,texts:c}}var Xa=n=>!n.model||n.model==="cielo"||n.model==="polaris"?"Minutos que hay que girar la escala":n.model==="patio"||!at(n)?"Minutos que se suman a la hora del Sol":"Ecuaci\xF3n del tiempo \xB7 la escala ya la incluye";function ja(n,e=!0){let t=e?nn(n,e).r4+.15:n+1.2,i=c0(1.25,u0(1,t/80));return{inner:t,outer:t+19.2*i,k:i}}function h0(n,e=34,t=!0){let{inner:i,outer:a,k:r}=ja(e,t),{days:o}=Ut(yt(n)),s=a-.25,l=sa("aro-ano","Aro del a\xF1o \xB7 ecuaci\xF3n del tiempo",2*s,2*s,[Xn(i,s),Xn(s,s)]),c=(_,v)=>{let b=2*la*v/o.length;return[s-_*Vh(b),s-_*Hh(b)]},u=(_,v)=>l.paths.push({points:Array.from({length:181},(b,C)=>c(_,C*o.length/180)),type:v}),h=(_,v,b,C)=>{let[w,E]=c(_,v);l.texts.push({x:w,y:E,t:b,size:C,rot:180-360*v/o.length})},p=i+3.6*r,d=i+7.1*r,f=i+10*r,x=i+13.9*r,g=i+17.2*r;u(p,2),u(d,0),l.paths.push({points:[...o,o[0]].map((_,v)=>c(p-_.e*2.6*r/17,v)),type:1}),o.forEach((_,v)=>{_.day===1&&l.paths.push({points:[c(d,v),c(x+1.2*r,v)],type:0}),[1,11,21].includes(_.day)&&(_.day>1&&l.paths.push({points:[c(d,v),c(d+.9*r,v)],type:0}),h(f,v+5,ts(-Gh(o[v+5].e)),2.55*r))}),o.forEach((_,v)=>{_.day===16&&h(x,v,ns[_.month].toUpperCase(),2.5*r)});let m=no(Xa(n)+" \xB7 por decenas",1.95*r,g);for(let _ of[0,o.length/2])for(let{c:v,a:b}of m)v!==" "&&h(g,_+b*o.length/(2*la),v,1.95*r);return l}function Wh(n,e,{length:t,minute:i,k:a,at:r,turn:o}){let{days:s}=Ut(yt(n)),l=t/2,c=d=>[l*d.dec/23.44,-d.e*i],u=(d,f)=>e.paths.push({points:d.map(x=>r(...x)),type:f}),h=(d,f,x,g)=>{let[m,_]=r(d,f);e.texts.push({x:m,y:_,t:x,size:g,rot:o(d)})},p=[];u([...s,s[0]].map(c),1),s.forEach((d,f)=>{if(![1,11,21].includes(d.day))return;let[x,g]=c(d),[m,_]=c(s[(f+1)%s.length]),[v,b]=c(s[(f+s.length-1)%s.length]),C=Math.hypot(m-v,_-b),w=-(_-b)/C,E=(m-v)/C,R=(d.day===1?1.1:.6)*a;if(u([[x-R*w,g-R*E],[x+R*w,g+R*E]],d.day===1?1:0),d.day!==1)return;let I=[0,3].includes(d.month)?1:-1,y=[x+I*3.4*a*w,g+I*2.7*a*E];p.push(y),h(...y,ns[d.month],2.15*a)});for(let d=-15;d<=15;d+=5){let f=d*i,x=[];for(let g=0;g<=360;g++){let m=l*1.06*(g/180-1),_=!p.some(v=>Bh(v[1]-f)<1.4*a&&Bh(v[0]-m)<3*a);_&&x.push([m,f]),(!_||g===360)&&x.length&&(x.length>1&&u(x,2),x=[])}if(d%15===0)for(let g of[-1,1])h(g*(l*1.06+3.6*a),f,ts(d),2*a)}}function p0(n,e,t){let{inner:i,outer:a,k:r}=ja(e,t),o=a-.25,s=(i+a)/2,l=sa("aro-ano","Aro del analema \xB7 ecuaci\xF3n del tiempo",2*o,2*o,[Xn(i,o),Xn(o,o)]),c=(p,d)=>[o+p*Vh(d),o+p*Hh(d)];l.bold=!0;for(let p of[0,la])Wh(n,l,{length:124*la*s/180,minute:.44*r,k:r,at:(d,f)=>c(s-f,p+d/s),turn:d=>-(p+d/s)*180/la});let u=Xa(n).split(" "),h=Math.ceil(u.length/2);for(let p of[-1,1])[u.slice(0,h),u.slice(h)].forEach((d,f)=>{let x=s+(f?1.7:-1.7)*r;for(let{c:g,a:m}of no(d.join(" "),2.1*r,x)){let _=p*la/2+m,[v,b]=c(x,_);g!==" "&&l.texts.push({x:v,y:b,t:g,size:2.1*r,rot:-_*180/la})}});return l}var ao=(n,e=34,t=!0)=>(qa(n)==="analema"?p0:h0)(n,e,t);function qh(n,e,t,i,a,r,o){if(qa(n)!=="analema")return d0(n,e,t,i,a,{size:r,note:o});let s={paths:[],texts:[{x:e+i/2,y:t+r*.6,t:o,size:r}]},l=r/2.1,c=r*2.1;return Wh(n,s,{length:i*.82,minute:(a-c)/34,k:l,at:(u,h)=>[e+i/2+u,t+c+(a-c)/2-h],turn:()=>0}),s}var{sin:jh,cos:Yh,tan:Zh,asin:f0,sqrt:m0,min:ss,max:ro,abs:ac,PI:Jh}=Math,$h=Jh/180,Xh=Jh/720,ic=new Map;function so(n,e,t){let i=[n,e,t].join("/");if(ic.has(i))return ic.get(i);let{days:a,...r}=Ut(e),o=r[t?"up":"down"],s=ro(...a.map(v=>v.e)),l=f0(ro(1.5/60,1.3/n)),c=o.map(({dec:v,e:b})=>{let C=l+Xh*(s-b),w=Zh(v*$h);return{q:n*jh(C),z:n*Yh(C)*w,t:w}}),u=[ss(...c.map(v=>v.z)),ro(...c.map(v=>v.z))],h=c.slice().sort((v,b)=>v.z-b.z),p=v=>{let b=1/0;for(let{q:C,z:w,t:E}of c)b=ss(b,ac(E)<1e-4?ac(v-w)<.05?C:1/0:m0(C*C+((v-w)/E)**2));for(let C=1;C<h.length;C++)if(v>=h[C-1].z&&v<=h[C].z){let w=(v-h[C-1].z)/(h[C].z-h[C-1].z||1);b=ss(b,h[C-1].q+w*(h[C].q-h[C-1].q));break}return b},d=90,f=.17*n,x=[];for(let v=0;v<=d;v++){let b=u[0]+(u[1]-u[0])*v/d;x.push([p(b),b])}let g=(v,b)=>Array.from({length:12},(C,w)=>{let E=(w+1)/12,R=v+b*f*E,I=b<0?x[0][0]:x.at(-1)[0];return[ss(p(R),1+(I-1)*(1-E)**2.4),R]}),_={body:[...g(u[0],-1).reverse(),...x,...g(u[1],1)],lead:l/Xh+s,span:[u[0]-f,u[1]+f]};return ic.set(i,_),_}function Kh({body:n},e,t){let i=Zh(t*$h),a=0,r=.5;for(let o=0;o<26;o++){let s=(a+r)/2,l=e*jh(s),c=e*Yh(s)*i,u=!1;for(let h=1;h<n.length&&!u;h++){let[p,d]=n[h-1],[f,x]=n[h];for(let g of[d,(d+x)/2,ro(d,ss(x,c))]){let m=p+(f-p)*(g-d)/(x-d),_=ac(g-c)<1e-9?0:i?(g-c)/i:1/0;if(l*l+_*_<m*m){u=!0;break}}}u?a=s:r=s}return r}var g0=0,Qh=1,x0=2;var nf=1,dd=2,bi=3,Yi=0,Xt=1,fn=2,Xi=0,ur=1,ep=2,tp=3,np=4,y0=5,ga=100,v0=101,b0=102,_0=103,M0=104,S0=200,w0=201,E0=202,A0=203,Vc=204,Hc=205,T0=206,C0=207,R0=208,P0=209,I0=210,L0=211,D0=212,U0=213,N0=214,Gc=0,Wc=1,qc=2,fr=3,Xc=4,jc=5,Yc=6,Zc=7,af=0,z0=1,F0=2,ji=0,O0=1,B0=2,k0=3,hd=4,V0=5,H0=6,G0=7;var rf=300,mr=301,gr=302,Jc=303,$c=304,cl=306,Kc=1e3,va=1001,Qc=1002,Nn=1003,W0=1004;var oo=1005;var Jn=1006,rc=1007;var ba=1008;var wi=1009,sf=1010,of=1011,ys=1012,pd=1013,Ma=1014,Mi=1015,Ts=1016,fd=1017,md=1018,xr=1020,lf=35902,cf=1021,uf=1022,$n=1023,df=1024,hf=1025,dr=1026,yr=1027,pf=1028,gd=1029,ff=1030,xd=1031;var yd=1033,Do=33776,Uo=33777,No=33778,zo=33779,eu=35840,tu=35841,nu=35842,iu=35843,au=36196,ru=37492,su=37496,ou=37808,lu=37809,cu=37810,uu=37811,du=37812,hu=37813,pu=37814,fu=37815,mu=37816,gu=37817,xu=37818,yu=37819,vu=37820,bu=37821,Fo=36492,_u=36494,Mu=36495,mf=36283,Su=36284,wu=36285,Eu=36286;var Bo=2300,Au=2301,sc=2302,ip=2400,ap=2401,rp=2402;var q0=3200,X0=3201;var gf=0,j0=1,qi="",rn="srgb",Ji="srgb-linear",vd="display-p3",ul="display-p3-linear",ko="linear",mt="srgb",Vo="rec709",Ho="p3";var Ya=7680;var sp=519,Y0=512,Z0=513,J0=514,xf=515,$0=516,K0=517,Q0=518,eg=519,op=35044;var lp="300 es",Si=2e3,Go=2001,Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let a=this._listeners[e];if(a!==void 0){let r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let a=i.slice(0);for(let r=0,o=a.length;r<o;r++)a[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var oc=Math.PI/180,Tu=180/Math.PI;function Rr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]).toLowerCase()}function kt(n,e,t){return Math.max(e,Math.min(t,n))}function tg(n,e){return(n%e+e)%e}function lc(n,e,t){return(1-t)*n+t*e}function os(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function hn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ve=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),a=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*a+e.x,this.y=r*a+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class n{constructor(e,t,i,a,r,o,s,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,r,o,s,l,c)}set(e,t,i,a,r,o,s,l,c){let u=this.elements;return u[0]=e,u[1]=a,u[2]=s,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,r=this.elements,o=i[0],s=i[3],l=i[6],c=i[1],u=i[4],h=i[7],p=i[2],d=i[5],f=i[8],x=a[0],g=a[3],m=a[6],_=a[1],v=a[4],b=a[7],C=a[2],w=a[5],E=a[8];return r[0]=o*x+s*_+l*C,r[3]=o*g+s*v+l*w,r[6]=o*m+s*b+l*E,r[1]=c*x+u*_+h*C,r[4]=c*g+u*v+h*w,r[7]=c*m+u*b+h*E,r[2]=p*x+d*_+f*C,r[5]=p*g+d*v+f*w,r[8]=p*m+d*b+f*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],o=e[4],s=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*s*c-i*r*u+i*s*l+a*r*c-a*o*l}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],o=e[4],s=e[5],l=e[6],c=e[7],u=e[8],h=u*o-s*c,p=s*l-u*r,d=c*r-o*l,f=t*h+i*p+a*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/f;return e[0]=h*x,e[1]=(a*c-u*i)*x,e[2]=(s*i-a*o)*x,e[3]=p*x,e[4]=(u*t-a*l)*x,e[5]=(a*r-s*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,r,o,s){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*s)+o+e,-a*c,a*l,-a*(-c*o+l*s)+s+t,0,0,1),this}scale(e,t){return this.premultiply(cc.makeScale(e,t)),this}rotate(e){return this.premultiply(cc.makeRotation(-e)),this}translate(e,t){return this.premultiply(cc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cc=new Ye;function yf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Wo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ng(){let n=Wo("canvas");return n.style.display="block",n}var cp={};function Oo(n){n in cp||(cp[n]=!0,console.warn(n))}function ig(n,e,t){return new Promise(function(i,a){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function ag(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function rg(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var up=new Ye().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),dp=new Ye().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ls={[Ji]:{transfer:ko,primaries:Vo,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[rn]:{transfer:mt,primaries:Vo,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[ul]:{transfer:ko,primaries:Ho,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(dp),fromReference:n=>n.applyMatrix3(up)},[vd]:{transfer:mt,primaries:Ho,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(dp),fromReference:n=>n.applyMatrix3(up).convertLinearToSRGB()}},sg=new Set([Ji,ul]),lt={enabled:!0,_workingColorSpace:Ji,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!sg.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=ls[e].toReference,a=ls[t].fromReference;return a(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return ls[n].primaries},getTransfer:function(n){return n===qi?ko:ls[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(ls[e].luminanceCoefficients)}};function hr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function uc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Za,Cu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Za===void 0&&(Za=Wo("canvas")),Za.width=e.width,Za.height=e.height;let i=Za.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Za}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let a=i.getImageData(0,0,e.width,e.height),r=a.data;for(let o=0;o<r.length;o++)r[o]=hr(r[o]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(hr(t[i]/255)*255):t[i]=hr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},og=0,qo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Rr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let o=0,s=a.length;o<s;o++)a[o].isDataTexture?r.push(dc(a[o].image)):r.push(dc(a[o]))}else r=dc(a);i.url=r}return t||(e.images[this.uuid]=i),i}};function dc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Cu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lg=0,En=class n extends Zi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=va,a=va,r=Jn,o=ba,s=$n,l=wi,c=n.DEFAULT_ANISOTROPY,u=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Rr(),this.name="",this.source=new qo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=s,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kc:e.x=e.x-Math.floor(e.x);break;case va:e.x=e.x<0?0:1;break;case Qc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kc:e.y=e.y-Math.floor(e.y);break;case va:e.y=e.y<0?0:1;break;case Qc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=rf;En.DEFAULT_ANISOTROPY=1;var dt=class n{constructor(e=0,t=0,i=0,a=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*a+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*a+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*a+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*a+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,a,r,l=e.elements,c=l[0],u=l[4],h=l[8],p=l[1],d=l[5],f=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-p)<.01&&Math.abs(h-x)<.01&&Math.abs(f-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+x)<.1&&Math.abs(f+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,b=(d+1)/2,C=(m+1)/2,w=(u+p)/4,E=(h+x)/4,R=(f+g)/4;return v>b&&v>C?v<.01?(i=0,a=.707106781,r=.707106781):(i=Math.sqrt(v),a=w/i,r=E/i):b>C?b<.01?(i=.707106781,a=0,r=.707106781):(a=Math.sqrt(b),i=w/a,r=R/a):C<.01?(i=.707106781,a=.707106781,r=0):(r=Math.sqrt(C),i=E/r,a=R/r),this.set(i,a,r,t),this}let _=Math.sqrt((g-f)*(g-f)+(h-x)*(h-x)+(p-u)*(p-u));return Math.abs(_)<.001&&(_=1),this.x=(g-f)/_,this.y=(h-x)/_,this.z=(p-u)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ru=class extends Zi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let a={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new En(a,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let s=0;s<o;s++)this.textures[s]=r.clone(),this.textures[s].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,a=e.textures.length;i<a;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new qo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ei=class extends Ru{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Xo=class extends En{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=va,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pu=class extends En{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=Nn,this.minFilter=Nn,this.wrapR=va,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var sn=class{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,r,o,s){let l=i[a+0],c=i[a+1],u=i[a+2],h=i[a+3],p=r[o+0],d=r[o+1],f=r[o+2],x=r[o+3];if(s===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(s===1){e[t+0]=p,e[t+1]=d,e[t+2]=f,e[t+3]=x;return}if(h!==x||l!==p||c!==d||u!==f){let g=1-s,m=l*p+c*d+u*f+h*x,_=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let C=Math.sqrt(v),w=Math.atan2(C,m*_);g=Math.sin(g*w)/C,s=Math.sin(s*w)/C}let b=s*_;if(l=l*g+p*b,c=c*g+d*b,u=u*g+f*b,h=h*g+x*b,g===1-s){let C=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=C,c*=C,u*=C,h*=C}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,a,r,o){let s=i[a],l=i[a+1],c=i[a+2],u=i[a+3],h=r[o],p=r[o+1],d=r[o+2],f=r[o+3];return e[t]=s*f+u*h+l*d-c*p,e[t+1]=l*f+u*p+c*h-s*d,e[t+2]=c*f+u*d+s*p-l*h,e[t+3]=u*f-s*h-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,a=e._y,r=e._z,o=e._order,s=Math.cos,l=Math.sin,c=s(i/2),u=s(a/2),h=s(r/2),p=l(i/2),d=l(a/2),f=l(r/2);switch(o){case"XYZ":this._x=p*u*h+c*d*f,this._y=c*d*h-p*u*f,this._z=c*u*f+p*d*h,this._w=c*u*h-p*d*f;break;case"YXZ":this._x=p*u*h+c*d*f,this._y=c*d*h-p*u*f,this._z=c*u*f-p*d*h,this._w=c*u*h+p*d*f;break;case"ZXY":this._x=p*u*h-c*d*f,this._y=c*d*h+p*u*f,this._z=c*u*f+p*d*h,this._w=c*u*h-p*d*f;break;case"ZYX":this._x=p*u*h-c*d*f,this._y=c*d*h+p*u*f,this._z=c*u*f-p*d*h,this._w=c*u*h+p*d*f;break;case"YZX":this._x=p*u*h+c*d*f,this._y=c*d*h+p*u*f,this._z=c*u*f-p*d*h,this._w=c*u*h-p*d*f;break;case"XZY":this._x=p*u*h-c*d*f,this._y=c*d*h-p*u*f,this._z=c*u*f+p*d*h,this._w=c*u*h+p*d*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],a=t[4],r=t[8],o=t[1],s=t[5],l=t[9],c=t[2],u=t[6],h=t[10],p=i+s+h;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-a)*d}else if(i>s&&i>h){let d=2*Math.sqrt(1+i-s-h);this._w=(u-l)/d,this._x=.25*d,this._y=(a+o)/d,this._z=(r+c)/d}else if(s>h){let d=2*Math.sqrt(1+s-i-h);this._w=(r-c)/d,this._x=(a+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-s);this._w=(o-a)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(kt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,a=e._y,r=e._z,o=e._w,s=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*s+a*c-r*l,this._y=a*u+o*l+r*s-i*c,this._z=r*u+o*c+i*l-a*s,this._w=o*u-i*s-a*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,a=this._y,r=this._z,o=this._w,s=o*e._w+i*e._x+a*e._y+r*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=o,this._x=i,this._y=a,this._z=r,this;let l=1-s*s;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*i+t*this._x,this._y=d*a+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,s),h=Math.sin((1-t)*u)/c,p=Math.sin(t*u)/c;return this._w=o*h+this._w*p,this._x=i*h+this._x*p,this._y=a*h+this._y*p,this._z=r*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*a,this.y=r[1]*t+r[4]*i+r[7]*a,this.z=r[2]*t+r[5]*i+r[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*a+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*a+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*a+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*a+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,a=this.z,r=e.x,o=e.y,s=e.z,l=e.w,c=2*(o*a-s*i),u=2*(s*t-r*a),h=2*(r*i-o*t);return this.x=t+l*c+o*h-s*u,this.y=i+l*u+s*c-r*h,this.z=a+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a,this.y=r[1]*t+r[5]*i+r[9]*a,this.z=r[2]*t+r[6]*i+r[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,a=e.y,r=e.z,o=t.x,s=t.y,l=t.z;return this.x=a*l-r*s,this.y=r*o-i*l,this.z=i*s-a*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return hc.copy(this).projectOnVector(e),this.sub(hc)}reflect(e){return this.sub(hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(kt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hc=new H,hp=new sn,Kn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,s=r.count;o<s;o++)e.isMesh===!0?e.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lo.copy(i.boundingBox)),lo.applyMatrix4(e.matrixWorld),this.union(lo)}let a=e.children;for(let r=0,o=a.length;r<o;r++)this.expandByObject(a[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cs),co.subVectors(this.max,cs),Ja.subVectors(e.a,cs),$a.subVectors(e.b,cs),Ka.subVectors(e.c,cs),Bi.subVectors($a,Ja),ki.subVectors(Ka,$a),ca.subVectors(Ja,Ka);let t=[0,-Bi.z,Bi.y,0,-ki.z,ki.y,0,-ca.z,ca.y,Bi.z,0,-Bi.x,ki.z,0,-ki.x,ca.z,0,-ca.x,-Bi.y,Bi.x,0,-ki.y,ki.x,0,-ca.y,ca.x,0];return!pc(t,Ja,$a,Ka,co)||(t=[1,0,0,0,1,0,0,0,1],!pc(t,Ja,$a,Ka,co))?!1:(uo.crossVectors(Bi,ki),t=[uo.x,uo.y,uo.z],pc(t,Ja,$a,Ka,co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},mi=[new H,new H,new H,new H,new H,new H,new H,new H],jn=new H,lo=new Kn,Ja=new H,$a=new H,Ka=new H,Bi=new H,ki=new H,ca=new H,cs=new H,co=new H,uo=new H,ua=new H;function pc(n,e,t,i,a){for(let r=0,o=n.length-3;r<=o;r+=3){ua.fromArray(n,r);let s=a.x*Math.abs(ua.x)+a.y*Math.abs(ua.y)+a.z*Math.abs(ua.z),l=e.dot(ua),c=t.dot(ua),u=i.dot(ua);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>s)return!1}return!0}var cg=new Kn,us=new H,fc=new H,vs=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):cg.setFromPoints(e).getCenter(i);let a=0;for(let r=0,o=e.length;r<o;r++)a=Math.max(a,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;us.subVectors(e,this.center);let t=us.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(us,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(us.copy(e.center).add(fc)),this.expandByPoint(us.copy(e.center).sub(fc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},gi=new H,mc=new H,ho=new H,Vi=new H,gc=new H,po=new H,xc=new H,Iu=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gi.copy(this.origin).addScaledVector(this.direction,t),gi.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){mc.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),Vi.copy(this.origin).sub(mc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ho),s=Vi.dot(this.direction),l=-Vi.dot(ho),c=Vi.lengthSq(),u=Math.abs(1-o*o),h,p,d,f;if(u>0)if(h=o*l-s,p=o*s-l,f=r*u,h>=0)if(p>=-f)if(p<=f){let x=1/u;h*=x,p*=x,d=h*(h+o*p+2*s)+p*(o*h+p+2*l)+c}else p=r,h=Math.max(0,-(o*p+s)),d=-h*h+p*(p+2*l)+c;else p=-r,h=Math.max(0,-(o*p+s)),d=-h*h+p*(p+2*l)+c;else p<=-f?(h=Math.max(0,-(-o*r+s)),p=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+p*(p+2*l)+c):p<=f?(h=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+c):(h=Math.max(0,-(o*r+s)),p=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+p*(p+2*l)+c);else p=o>0?-r:r,h=Math.max(0,-(o*p+s)),d=-h*h+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),a&&a.copy(mc).addScaledVector(ho,p),d}intersectSphere(e,t){gi.subVectors(e.center,this.origin);let i=gi.dot(this.direction),a=gi.dot(gi)-i*i,r=e.radius*e.radius;if(a>r)return null;let o=Math.sqrt(r-a),s=i-o,l=i+o;return l<0?null:s<0?this.at(l,t):this.at(s,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,r,o,s,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,a=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,a=(e.min.x-p.x)*c),u>=0?(r=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),i>o||r>a||((r>i||isNaN(i))&&(i=r),(o<a||isNaN(a))&&(a=o),h>=0?(s=(e.min.z-p.z)*h,l=(e.max.z-p.z)*h):(s=(e.max.z-p.z)*h,l=(e.min.z-p.z)*h),i>l||s>a)||((s>i||i!==i)&&(i=s),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,gi)!==null}intersectTriangle(e,t,i,a,r){gc.subVectors(t,e),po.subVectors(i,e),xc.crossVectors(gc,po);let o=this.direction.dot(xc),s;if(o>0){if(a)return null;s=1}else if(o<0)s=-1,o=-o;else return null;Vi.subVectors(this.origin,e);let l=s*this.direction.dot(po.crossVectors(Vi,po));if(l<0)return null;let c=s*this.direction.dot(gc.cross(Vi));if(c<0||l+c>o)return null;let u=-s*Vi.dot(xc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class n{constructor(e,t,i,a,r,o,s,l,c,u,h,p,d,f,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,r,o,s,l,c,u,h,p,d,f,x,g)}set(e,t,i,a,r,o,s,l,c,u,h,p,d,f,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=a,m[1]=r,m[5]=o,m[9]=s,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=p,m[3]=d,m[7]=f,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,a=1/Qa.setFromMatrixColumn(e,0).length(),r=1/Qa.setFromMatrixColumn(e,1).length(),o=1/Qa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,a=e.y,r=e.z,o=Math.cos(i),s=Math.sin(i),l=Math.cos(a),c=Math.sin(a),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let p=o*u,d=o*h,f=s*u,x=s*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+f*c,t[5]=p-x*c,t[9]=-s*l,t[2]=x-p*c,t[6]=f+d*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*u,d=l*h,f=c*u,x=c*h;t[0]=p+x*s,t[4]=f*s-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-s,t[2]=d*s-f,t[6]=x+p*s,t[10]=o*l}else if(e.order==="ZXY"){let p=l*u,d=l*h,f=c*u,x=c*h;t[0]=p-x*s,t[4]=-o*h,t[8]=f+d*s,t[1]=d+f*s,t[5]=o*u,t[9]=x-p*s,t[2]=-o*c,t[6]=s,t[10]=o*l}else if(e.order==="ZYX"){let p=o*u,d=o*h,f=s*u,x=s*h;t[0]=l*u,t[4]=f*c-d,t[8]=p*c+x,t[1]=l*h,t[5]=x*c+p,t[9]=d*c-f,t[2]=-c,t[6]=s*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,d=o*c,f=s*l,x=s*c;t[0]=l*u,t[4]=x-p*h,t[8]=f*h+d,t[1]=h,t[5]=o*u,t[9]=-s*u,t[2]=-c*u,t[6]=d*h+f,t[10]=p-x*h}else if(e.order==="XZY"){let p=o*l,d=o*c,f=s*l,x=s*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=p*h+x,t[5]=o*u,t[9]=d*h-f,t[2]=f*h-d,t[6]=s*u,t[10]=x*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ug,e,dg)}lookAt(e,t,i){let a=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Hi.crossVectors(i,Sn),Hi.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Hi.crossVectors(i,Sn)),Hi.normalize(),fo.crossVectors(Sn,Hi),a[0]=Hi.x,a[4]=fo.x,a[8]=Sn.x,a[1]=Hi.y,a[5]=fo.y,a[9]=Sn.y,a[2]=Hi.z,a[6]=fo.z,a[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,r=this.elements,o=i[0],s=i[4],l=i[8],c=i[12],u=i[1],h=i[5],p=i[9],d=i[13],f=i[2],x=i[6],g=i[10],m=i[14],_=i[3],v=i[7],b=i[11],C=i[15],w=a[0],E=a[4],R=a[8],I=a[12],y=a[1],M=a[5],z=a[9],F=a[13],D=a[2],A=a[6],S=a[10],U=a[14],B=a[3],k=a[7],q=a[11],P=a[15];return r[0]=o*w+s*y+l*D+c*B,r[4]=o*E+s*M+l*A+c*k,r[8]=o*R+s*z+l*S+c*q,r[12]=o*I+s*F+l*U+c*P,r[1]=u*w+h*y+p*D+d*B,r[5]=u*E+h*M+p*A+d*k,r[9]=u*R+h*z+p*S+d*q,r[13]=u*I+h*F+p*U+d*P,r[2]=f*w+x*y+g*D+m*B,r[6]=f*E+x*M+g*A+m*k,r[10]=f*R+x*z+g*S+m*q,r[14]=f*I+x*F+g*U+m*P,r[3]=_*w+v*y+b*D+C*B,r[7]=_*E+v*M+b*A+C*k,r[11]=_*R+v*z+b*S+C*q,r[15]=_*I+v*F+b*U+C*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],a=e[8],r=e[12],o=e[1],s=e[5],l=e[9],c=e[13],u=e[2],h=e[6],p=e[10],d=e[14],f=e[3],x=e[7],g=e[11],m=e[15];return f*(+r*l*h-a*c*h-r*s*p+i*c*p+a*s*d-i*l*d)+x*(+t*l*d-t*c*p+r*o*p-a*o*d+a*c*u-r*l*u)+g*(+t*c*h-t*s*d-r*o*h+i*o*d+r*s*u-i*c*u)+m*(-a*s*u-t*l*h+t*s*p+a*o*h-i*o*p+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],o=e[4],s=e[5],l=e[6],c=e[7],u=e[8],h=e[9],p=e[10],d=e[11],f=e[12],x=e[13],g=e[14],m=e[15],_=h*g*c-x*p*c+x*l*d-s*g*d-h*l*m+s*p*m,v=f*p*c-u*g*c-f*l*d+o*g*d+u*l*m-o*p*m,b=u*x*c-f*h*c+f*s*d-o*x*d-u*s*m+o*h*m,C=f*h*l-u*x*l-f*s*p+o*x*p+u*s*g-o*h*g,w=t*_+i*v+a*b+r*C;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return e[0]=_*E,e[1]=(x*p*r-h*g*r-x*a*d+i*g*d+h*a*m-i*p*m)*E,e[2]=(s*g*r-x*l*r+x*a*c-i*g*c-s*a*m+i*l*m)*E,e[3]=(h*l*r-s*p*r-h*a*c+i*p*c+s*a*d-i*l*d)*E,e[4]=v*E,e[5]=(u*g*r-f*p*r+f*a*d-t*g*d-u*a*m+t*p*m)*E,e[6]=(f*l*r-o*g*r-f*a*c+t*g*c+o*a*m-t*l*m)*E,e[7]=(o*p*r-u*l*r+u*a*c-t*p*c-o*a*d+t*l*d)*E,e[8]=b*E,e[9]=(f*h*r-u*x*r-f*i*d+t*x*d+u*i*m-t*h*m)*E,e[10]=(o*x*r-f*s*r+f*i*c-t*x*c-o*i*m+t*s*m)*E,e[11]=(u*s*r-o*h*r-u*i*c+t*h*c+o*i*d-t*s*d)*E,e[12]=C*E,e[13]=(u*x*a-f*h*a+f*i*p-t*x*p-u*i*g+t*h*g)*E,e[14]=(f*s*a-o*x*a-f*i*l+t*x*l+o*i*g-t*s*g)*E,e[15]=(o*h*a-u*s*a+u*i*l-t*h*l-o*i*p+t*s*p)*E,this}scale(e){let t=this.elements,i=e.x,a=e.y,r=e.z;return t[0]*=i,t[4]*=a,t[8]*=r,t[1]*=i,t[5]*=a,t[9]*=r,t[2]*=i,t[6]*=a,t[10]*=r,t[3]*=i,t[7]*=a,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),a=Math.sin(t),r=1-i,o=e.x,s=e.y,l=e.z,c=r*o,u=r*s;return this.set(c*o+i,c*s-a*l,c*l+a*s,0,c*s+a*l,u*s+i,u*l-a*o,0,c*l-a*s,u*l+a*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,r,o){return this.set(1,i,r,0,e,1,o,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){let a=this.elements,r=t._x,o=t._y,s=t._z,l=t._w,c=r+r,u=o+o,h=s+s,p=r*c,d=r*u,f=r*h,x=o*u,g=o*h,m=s*h,_=l*c,v=l*u,b=l*h,C=i.x,w=i.y,E=i.z;return a[0]=(1-(x+m))*C,a[1]=(d+b)*C,a[2]=(f-v)*C,a[3]=0,a[4]=(d-b)*w,a[5]=(1-(p+m))*w,a[6]=(g+_)*w,a[7]=0,a[8]=(f+v)*E,a[9]=(g-_)*E,a[10]=(1-(p+x))*E,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){let a=this.elements,r=Qa.set(a[0],a[1],a[2]).length(),o=Qa.set(a[4],a[5],a[6]).length(),s=Qa.set(a[8],a[9],a[10]).length();this.determinant()<0&&(r=-r),e.x=a[12],e.y=a[13],e.z=a[14],Yn.copy(this);let c=1/r,u=1/o,h=1/s;return Yn.elements[0]*=c,Yn.elements[1]*=c,Yn.elements[2]*=c,Yn.elements[4]*=u,Yn.elements[5]*=u,Yn.elements[6]*=u,Yn.elements[8]*=h,Yn.elements[9]*=h,Yn.elements[10]*=h,t.setFromRotationMatrix(Yn),i.x=r,i.y=o,i.z=s,this}makePerspective(e,t,i,a,r,o,s=Si){let l=this.elements,c=2*r/(t-e),u=2*r/(i-a),h=(t+e)/(t-e),p=(i+a)/(i-a),d,f;if(s===Si)d=-(o+r)/(o-r),f=-2*o*r/(o-r);else if(s===Go)d=-o/(o-r),f=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=f,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,a,r,o,s=Si){let l=this.elements,c=1/(t-e),u=1/(i-a),h=1/(o-r),p=(t+e)*c,d=(i+a)*u,f,x;if(s===Si)f=(o+r)*h,x=-2*h;else if(s===Go)f=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-f,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Qa=new H,Yn=new Ne,ug=new H(0,0,0),dg=new H(1,1,1),Hi=new H,fo=new H,Sn=new H,pp=new Ne,fp=new sn,si=class n{constructor(e=0,t=0,i=0,a=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let a=e.elements,r=a[0],o=a[4],s=a[8],l=a[1],c=a[5],u=a[9],h=a[2],p=a[6],d=a[10];switch(t){case"XYZ":this._y=Math.asin(kt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(s,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(kt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(s,d));break;case"XZY":this._z=Math.asin(-kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(s,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return pp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fp.setFromEuler(this),this.setFromQuaternion(fp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var jo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},hg=0,mp=new H,er=new sn,xi=new Ne,mo=new H,ds=new H,pg=new H,fg=new sn,gp=new H(1,0,0),xp=new H(0,1,0),yp=new H(0,0,1),vp={type:"added"},mg={type:"removed"},tr={type:"childadded",child:null},yc={type:"childremoved",child:null},on=class n extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=Rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new si,i=new sn,a=new H(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Ye}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.multiply(er),this}rotateOnWorldAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.premultiply(er),this}rotateX(e){return this.rotateOnAxis(gp,e)}rotateY(e){return this.rotateOnAxis(xp,e)}rotateZ(e){return this.rotateOnAxis(yp,e)}translateOnAxis(e,t){return mp.copy(e).applyQuaternion(this.quaternion),this.position.add(mp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gp,e)}translateY(e){return this.translateOnAxis(xp,e)}translateZ(e){return this.translateOnAxis(yp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?mo.copy(e):mo.set(e,t,i);let a=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(ds,mo,this.up):xi.lookAt(mo,ds,this.up),this.quaternion.setFromRotationMatrix(xi),a&&(xi.extractRotation(a.matrixWorld),er.setFromRotationMatrix(xi),this.quaternion.premultiply(er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vp),tr.child=e,this.dispatchEvent(tr),tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mg),yc.child=e,this.dispatchEvent(yc),yc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vp),tr.child=e,this.dispatchEvent(tr),tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,e,pg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,fg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(s=>({boxInitialized:s.boxInitialized,boxMin:s.box.min.toArray(),boxMax:s.box.max.toArray(),sphereInitialized:s.sphereInitialized,sphereRadius:s.sphere.radius,sphereCenter:s.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function r(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(e.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let l=s.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let l=0,c=this.material.length;l<c;l++)s.push(r(e.materials,this.material[l]));a.material=s}else a.material=r(e.materials,this.material);if(this.children.length>0){a.children=[];for(let s=0;s<this.children.length;s++)a.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let s=0;s<this.animations.length;s++){let l=this.animations[s];a.animations.push(r(e.animations,l))}}if(t){let s=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),p=o(e.skeletons),d=o(e.animations),f=o(e.nodes);s.length>0&&(i.geometries=s),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),d.length>0&&(i.animations=d),f.length>0&&(i.nodes=f)}return i.object=a,i;function o(s){let l=[];for(let c in s){let u=s[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let a=e.children[i];this.add(a.clone())}return this}};on.DEFAULT_UP=new H(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=new H,yi=new H,vc=new H,vi=new H,nr=new H,ir=new H,bp=new H,bc=new H,_c=new H,Mc=new H,Sc=new dt,wc=new dt,Ec=new dt,xa=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),Zn.subVectors(e,t),a.cross(Zn);let r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(e,t,i,a,r){Zn.subVectors(a,t),yi.subVectors(i,t),vc.subVectors(e,t);let o=Zn.dot(Zn),s=Zn.dot(yi),l=Zn.dot(vc),c=yi.dot(yi),u=yi.dot(vc),h=o*c-s*s;if(h===0)return r.set(0,0,0),null;let p=1/h,d=(c*l-s*u)*p,f=(o*u-s*l)*p;return r.set(1-d-f,f,d)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,i,a,r,o,s,l){return this.getBarycoord(e,t,i,a,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(o,vi.y),l.addScaledVector(s,vi.z),l)}static getInterpolatedAttribute(e,t,i,a,r,o){return Sc.setScalar(0),wc.setScalar(0),Ec.setScalar(0),Sc.fromBufferAttribute(e,t),wc.fromBufferAttribute(e,i),Ec.fromBufferAttribute(e,a),o.setScalar(0),o.addScaledVector(Sc,r.x),o.addScaledVector(wc,r.y),o.addScaledVector(Ec,r.z),o}static isFrontFacing(e,t,i,a){return Zn.subVectors(i,t),yi.subVectors(e,t),Zn.cross(yi).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Zn.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,a,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,a=this.b,r=this.c,o,s;nr.subVectors(a,i),ir.subVectors(r,i),bc.subVectors(e,i);let l=nr.dot(bc),c=ir.dot(bc);if(l<=0&&c<=0)return t.copy(i);_c.subVectors(e,a);let u=nr.dot(_c),h=ir.dot(_c);if(u>=0&&h<=u)return t.copy(a);let p=l*h-u*c;if(p<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(nr,o);Mc.subVectors(e,r);let d=nr.dot(Mc),f=ir.dot(Mc);if(f>=0&&d<=f)return t.copy(r);let x=d*c-l*f;if(x<=0&&c>=0&&f<=0)return s=c/(c-f),t.copy(i).addScaledVector(ir,s);let g=u*f-d*h;if(g<=0&&h-u>=0&&d-f>=0)return bp.subVectors(r,a),s=(h-u)/(h-u+(d-f)),t.copy(a).addScaledVector(bp,s);let m=1/(g+x+p);return o=x*m,s=p*m,t.copy(i).addScaledVector(nr,o).addScaledVector(ir,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},go={h:0,s:0,l:0};function Ac(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,a=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.toWorkingColorSpace(this,a),this}setHSL(e,t,i,a=lt.workingColorSpace){if(e=tg(e,1),t=kt(t,0,1),i=kt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Ac(o,r,e+1/3),this.g=Ac(o,r,e),this.b=Ac(o,r,e-1/3)}return lt.toWorkingColorSpace(this,a),this}setStyle(e,t=rn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=a[1],s=a[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=a[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let i=vf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}copyLinearToSRGB(e){return this.r=uc(e.r),this.g=uc(e.g),this.b=uc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return lt.fromWorkingColorSpace(qt.copy(this),e),Math.round(kt(qt.r*255,0,255))*65536+Math.round(kt(qt.g*255,0,255))*256+Math.round(kt(qt.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(qt.copy(this),t);let i=qt.r,a=qt.g,r=qt.b,o=Math.max(i,a,r),s=Math.min(i,a,r),l,c,u=(s+o)/2;if(s===o)l=0,c=0;else{let h=o-s;switch(c=u<=.5?h/(o+s):h/(2-o-s),o){case i:l=(a-r)/h+(a<r?6:0);break;case a:l=(r-i)/h+2;break;case r:l=(i-a)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=rn){lt.fromWorkingColorSpace(qt.copy(this),e);let t=qt.r,i=qt.g,a=qt.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(Gi),this.setHSL(Gi.h+e,Gi.s+t,Gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Gi),e.getHSL(go);let i=lc(Gi.h,go.h,t),a=lc(Gi.s,go.s,t),r=lc(Gi.l,go.l,t);return this.setHSL(i,a,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,a=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*a,this.g=r[1]*t+r[4]*i+r[7]*a,this.b=r[2]*t+r[5]*i+r[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new Qe;Qe.NAMES=vf;var gg=0,Sa=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Rr(),this.name="",this.type="Material",this.blending=ur,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vc,this.blendDst=Hc,this.blendEquation=ga,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ya,this.stencilZFail=Ya,this.stencilZPass=Ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ur&&(i.blending=this.blending),this.side!==Yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Vc&&(i.blendSrc=this.blendSrc),this.blendDst!==Hc&&(i.blendDst=this.blendDst),this.blendEquation!==ga&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==fr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ya&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ya&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ya&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(r){let o=[];for(let s in r){let l=r[s];delete l.metadata,o.push(l)}return o}if(t){let r=a(e.textures),o=a(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let a=t.length;i=new Array(a);for(let r=0;r!==a;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},zn=class extends Sa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=af,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ct=new H,xo=new ve,mn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=op,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix3(e),this.setXY(t,xo.x,xo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=os(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=hn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=os(t,this.array)),t}setX(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=os(t,this.array)),t}setY(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=os(t,this.array)),t}setZ(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=os(t,this.array)),t}setW(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array),a=hn(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,r){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array),a=hn(a,this.array),r=hn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==op&&(e.usage=this.usage),e}};var Yo=class extends mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Zo=class extends mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var nt=class extends mn{constructor(e,t,i){super(new Float32Array(e),t,i)}},xg=0,Un=new Ne,Tc=new on,ar=new H,wn=new Kn,hs=new Kn,Nt=new H,wt=class n extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=Rr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yf(e)?Zo:Yo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,i){return Un.makeTranslation(e,t,i),this.applyMatrix4(Un),this}scale(e,t,i){return Un.makeScale(e,t,i),this.applyMatrix4(Un),this}lookAt(e){return Tc.lookAt(e),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(e){let t=[];for(let i=0,a=e.length;i<a;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new nt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){let r=t[i];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let s=t[r];hs.setFromBufferAttribute(s),this.morphTargetsRelative?(Nt.addVectors(wn.min,hs.min),wn.expandByPoint(Nt),Nt.addVectors(wn.max,hs.max),wn.expandByPoint(Nt)):(wn.expandByPoint(hs.min),wn.expandByPoint(hs.max))}wn.getCenter(i);let a=0;for(let r=0,o=e.count;r<o;r++)Nt.fromBufferAttribute(e,r),a=Math.max(a,i.distanceToSquared(Nt));if(t)for(let r=0,o=t.length;r<o;r++){let s=t[r],l=this.morphTargetsRelative;for(let c=0,u=s.count;c<u;c++)Nt.fromBufferAttribute(s,c),l&&(ar.fromBufferAttribute(e,c),Nt.add(ar)),a=Math.max(a,i.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,a=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),s=[],l=[];for(let R=0;R<i.count;R++)s[R]=new H,l[R]=new H;let c=new H,u=new H,h=new H,p=new ve,d=new ve,f=new ve,x=new H,g=new H;function m(R,I,y){c.fromBufferAttribute(i,R),u.fromBufferAttribute(i,I),h.fromBufferAttribute(i,y),p.fromBufferAttribute(r,R),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,y),u.sub(c),h.sub(c),d.sub(p),f.sub(p);let M=1/(d.x*f.y-f.x*d.y);isFinite(M)&&(x.copy(u).multiplyScalar(f.y).addScaledVector(h,-d.y).multiplyScalar(M),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-f.x).multiplyScalar(M),s[R].add(x),s[I].add(x),s[y].add(x),l[R].add(g),l[I].add(g),l[y].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,I=_.length;R<I;++R){let y=_[R],M=y.start,z=y.count;for(let F=M,D=M+z;F<D;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new H,b=new H,C=new H,w=new H;function E(R){C.fromBufferAttribute(a,R),w.copy(C);let I=s[R];v.copy(I),v.sub(C.multiplyScalar(C.dot(I))).normalize(),b.crossVectors(w,I);let M=b.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,M)}for(let R=0,I=_.length;R<I;++R){let y=_[R],M=y.start,z=y.count;for(let F=M,D=M+z;F<D;F+=3)E(e.getX(F+0)),E(e.getX(F+1)),E(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,d=i.count;p<d;p++)i.setXYZ(p,0,0,0);let a=new H,r=new H,o=new H,s=new H,l=new H,c=new H,u=new H,h=new H;if(e)for(let p=0,d=e.count;p<d;p+=3){let f=e.getX(p+0),x=e.getX(p+1),g=e.getX(p+2);a.fromBufferAttribute(t,f),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(a,r),u.cross(h),s.fromBufferAttribute(i,f),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),s.add(u),l.add(u),c.add(u),i.setXYZ(f,s.x,s.y,s.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)a.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,r),h.subVectors(a,r),u.cross(h),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(s,l){let c=s.array,u=s.itemSize,h=s.normalized,p=new c.constructor(l.length*u),d=0,f=0;for(let x=0,g=l.length;x<g;x++){s.isInterleavedBufferAttribute?d=l[x]*s.data.stride+s.offset:d=l[x]*u;for(let m=0;m<u;m++)p[f++]=c[d++]}return new mn(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,a=this.attributes;for(let s in a){let l=a[s],c=e(l,i);t.setAttribute(s,c)}let r=this.morphAttributes;for(let s in r){let l=[],c=r[s];for(let u=0,h=c.length;u<h;u++){let p=c[u],d=e(p,i);l.push(d)}t.morphAttributes[s]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let s=0,l=o.length;s<l;s++){let c=o[s];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let a={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,p=c.length;h<p;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(a[l]=u,r=!0)}r&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let s=this.boundingSphere;return s!==null&&(e.data.boundingSphere={center:s.center.toArray(),radius:s.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let a=e.attributes;for(let c in a){let u=a[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let p=0,d=h.length;p<d;p++)u.push(h[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_p=new Ne,da=new Iu,yo=new vs,Mp=new H,vo=new H,bo=new H,_o=new H,Cc=new H,Mo=new H,Sp=new H,So=new H,Xe=class extends on{constructor(e=new wt,t=new zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=a.length;r<o;r++){let s=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){let i=this.geometry,a=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(a,e);let s=this.morphTargetInfluences;if(r&&s){Mo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=s[l],h=r[l];u!==0&&(Cc.fromBufferAttribute(h,e),o?Mo.addScaledVector(Cc,u):Mo.addScaledVector(Cc.sub(t),u))}t.add(Mo)}return t}raycast(e,t){let i=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yo.copy(i.boundingSphere),yo.applyMatrix4(r),da.copy(e.ray).recast(e.near),!(yo.containsPoint(da.origin)===!1&&(da.intersectSphere(yo,Mp)===null||da.origin.distanceToSquared(Mp)>(e.far-e.near)**2))&&(_p.copy(r).invert(),da.copy(e.ray).applyMatrix4(_p),!(i.boundingBox!==null&&da.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,da)))}_computeIntersections(e,t,i){let a,r=this.geometry,o=this.material,s=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,p=r.groups,d=r.drawRange;if(s!==null)if(Array.isArray(o))for(let f=0,x=p.length;f<x;f++){let g=p[f],m=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(s.count,Math.min(g.start+g.count,d.start+d.count));for(let b=_,C=v;b<C;b+=3){let w=s.getX(b),E=s.getX(b+1),R=s.getX(b+2);a=wo(this,m,e,i,c,u,h,w,E,R),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{let f=Math.max(0,d.start),x=Math.min(s.count,d.start+d.count);for(let g=f,m=x;g<m;g+=3){let _=s.getX(g),v=s.getX(g+1),b=s.getX(g+2);a=wo(this,o,e,i,c,u,h,_,v,b),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,x=p.length;f<x;f++){let g=p[f],m=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let b=_,C=v;b<C;b+=3){let w=b,E=b+1,R=b+2;a=wo(this,m,e,i,c,u,h,w,E,R),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=g.materialIndex,t.push(a))}}else{let f=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=f,m=x;g<m;g+=3){let _=g,v=g+1,b=g+2;a=wo(this,o,e,i,c,u,h,_,v,b),a&&(a.faceIndex=Math.floor(g/3),t.push(a))}}}};function yg(n,e,t,i,a,r,o,s){let l;if(e.side===Xt?l=i.intersectTriangle(o,r,a,!0,s):l=i.intersectTriangle(a,r,o,e.side===Yi,s),l===null)return null;So.copy(s),So.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(So);return c<t.near||c>t.far?null:{distance:c,point:So.clone(),object:n}}function wo(n,e,t,i,a,r,o,s,l,c){n.getVertexPosition(s,vo),n.getVertexPosition(l,bo),n.getVertexPosition(c,_o);let u=yg(n,e,t,i,vo,bo,_o,Sp);if(u){let h=new H;xa.getBarycoord(Sp,vo,bo,_o,h),a&&(u.uv=xa.getInterpolatedAttribute(a,s,l,c,h,new ve)),r&&(u.uv1=xa.getInterpolatedAttribute(r,s,l,c,h,new ve)),o&&(u.normal=xa.getInterpolatedAttribute(o,s,l,c,h,new H),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a:s,b:l,c,normal:new H,materialIndex:0};xa.getNormal(vo,bo,_o,p.normal),u.face=p,u.barycoord=h}return u}var gn=class n extends wt{constructor(e=1,t=1,i=1,a=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:r,depthSegments:o};let s=this;a=Math.floor(a),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],p=0,d=0;f("z","y","x",-1,-1,i,t,e,o,r,0),f("z","y","x",1,-1,i,t,-e,o,r,1),f("x","z","y",1,1,e,i,t,a,o,2),f("x","z","y",1,-1,e,i,-t,a,o,3),f("x","y","z",1,-1,e,t,i,a,r,4),f("x","y","z",-1,-1,e,t,-i,a,r,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(h,2));function f(x,g,m,_,v,b,C,w,E,R,I){let y=b/E,M=C/R,z=b/2,F=C/2,D=w/2,A=E+1,S=R+1,U=0,B=0,k=new H;for(let q=0;q<S;q++){let P=q*M-F;for(let V=0;V<A;V++){let X=V*y-z;k[x]=X*_,k[g]=P*v,k[m]=D,c.push(k.x,k.y,k.z),k[x]=0,k[g]=0,k[m]=w>0?1:-1,u.push(k.x,k.y,k.z),h.push(V/E),h.push(1-q/R),U+=1}}for(let q=0;q<R;q++)for(let P=0;P<E;P++){let V=p+P+A*q,X=p+P+A*(q+1),G=p+(P+1)+A*(q+1),j=p+(P+1)+A*q;l.push(V,X,j),l.push(X,G,j),B+=6}s.addGroup(d,B,I),d+=B,p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function vr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let a=n[t][i];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone():Array.isArray(a)?e[t][i]=a.slice():e[t][i]=a}}return e}function an(n){let e={};for(let t=0;t<n.length;t++){let i=vr(n[t]);for(let a in i)e[a]=i[a]}return e}function vg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function bf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var bg={clone:vr,merge:an},_g=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends Sa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_g,this.fragmentShader=Mg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vr(e.uniforms),this.uniformsGroups=vg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let o=this.uniforms[a].value;o&&o.isTexture?t.uniforms[a]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[a]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[a]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[a]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[a]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[a]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[a]={type:"m4",value:o.toArray()}:t.uniforms[a]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Jo=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=Si}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Wi=new H,wp=new ve,Ep=new ve,pn=class extends Jo{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Tu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(oc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tu*2*Math.atan(Math.tan(oc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,wp,Ep),t.subVectors(Ep,wp)}setViewOffset(e,t,i,a,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(oc*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,r=-.5*a,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*a/l,t-=o.offsetY*i/c,a*=o.width/l,i*=o.height/c}let s=this.filmOffset;s!==0&&(r+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rr=-90,sr=1,Lu=class extends on{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new pn(rr,sr,e,t);a.layers=this.layers,this.add(a);let r=new pn(rr,sr,e,t);r.layers=this.layers,this.add(r);let o=new pn(rr,sr,e,t);o.layers=this.layers,this.add(o);let s=new pn(rr,sr,e,t);s.layers=this.layers,this.add(s);let l=new pn(rr,sr,e,t);l.layers=this.layers,this.add(l);let c=new pn(rr,sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,a,r,o,s,l]=t;for(let c of t)this.remove(c);if(e===Si)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Go)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,s,l,c,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,a),e.render(t,r),e.setRenderTarget(i,1,a),e.render(t,o),e.setRenderTarget(i,2,a),e.render(t,s),e.setRenderTarget(i,3,a),e.render(t,l),e.setRenderTarget(i,4,a),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,a),e.render(t,u),e.setRenderTarget(h,p,d),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},$o=class extends En{constructor(e,t,i,a,r,o,s,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:mr,super(e,t,i,a,r,o,s,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Du=class extends Ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new $o(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Jn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new gn(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xt,blending:Xi});r.uniforms.tEquirect.value=t;let o=new Xe(a,r),s=t.minFilter;return t.minFilter===ba&&(t.minFilter=Jn),new Lu(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,a){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,a);e.setRenderTarget(r)}},Rc=new H,Sg=new H,wg=new Ye,_i=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let a=Rc.subVectors(i,t).cross(Sg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Rc),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||wg.getNormalMatrix(e),a=this.coplanarPoint(Rc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ha=new vs,Eo=new H,bs=class{constructor(e=new _i,t=new _i,i=new _i,a=new _i,r=new _i,o=new _i){this.planes=[e,t,i,a,r,o]}set(e,t,i,a,r,o){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(a),s[4].copy(r),s[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Si){let i=this.planes,a=e.elements,r=a[0],o=a[1],s=a[2],l=a[3],c=a[4],u=a[5],h=a[6],p=a[7],d=a[8],f=a[9],x=a[10],g=a[11],m=a[12],_=a[13],v=a[14],b=a[15];if(i[0].setComponents(l-r,p-c,g-d,b-m).normalize(),i[1].setComponents(l+r,p+c,g+d,b+m).normalize(),i[2].setComponents(l+o,p+u,g+f,b+_).normalize(),i[3].setComponents(l-o,p-u,g-f,b-_).normalize(),i[4].setComponents(l-s,p-h,g-x,b-v).normalize(),t===Si)i[5].setComponents(l+s,p+h,g+x,b+v).normalize();else if(t===Go)i[5].setComponents(s,h,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ha.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ha.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ha)}intersectsSprite(e){return ha.center.set(0,0,0),ha.radius=.7071067811865476,ha.applyMatrix4(e.matrixWorld),this.intersectsSphere(ha)}intersectsSphere(e){let t=this.planes,i=e.center,a=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let a=t[i];if(Eo.x=a.normal.x>0?e.max.x:e.min.x,Eo.y=a.normal.y>0?e.max.y:e.min.y,Eo.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _f(){let n=null,e=!1,t=null,i=null;function a(r,o){t(r,o),i=n.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Eg(n){let e=new WeakMap;function t(s,l){let c=s.array,u=s.usage,h=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,u),s.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:h}}function i(s,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,s),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,f)=>d.start-f.start);let p=0;for(let d=1;d<h.length;d++){let f=h[p],x=h[d];x.start<=f.start+f.count+1?f.count=Math.max(f.count,x.start+x.count-f.start):(++p,h[p]=x)}h.length=p+1;for(let d=0,f=h.length;d<f;d++){let x=h[d];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function r(s){s.isInterleavedBufferAttribute&&(s=s.data);let l=e.get(s);l&&(n.deleteBuffer(l.buffer),e.delete(s))}function o(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let u=e.get(s);(!u||u.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let c=e.get(s);if(c===void 0)e.set(s,t(s,l));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,s,l),c.version=s.version}}return{get:a,remove:r,update:o}}var An=class n extends wt{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};let r=e/2,o=t/2,s=Math.floor(i),l=Math.floor(a),c=s+1,u=l+1,h=e/s,p=t/l,d=[],f=[],x=[],g=[];for(let m=0;m<u;m++){let _=m*p-o;for(let v=0;v<c;v++){let b=v*h-r;f.push(b,-_,0),x.push(0,0,1),g.push(v/s),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<s;_++){let v=_+c*m,b=_+c*(m+1),C=_+1+c*(m+1),w=_+1+c*m;d.push(v,b,w),d.push(b,C,w)}this.setIndex(d),this.setAttribute("position",new nt(f,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tg=`#ifdef USE_ALPHAHASH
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
#endif`,Cg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lg=`#ifdef USE_AOMAP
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
#endif`,Dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ug=`#ifdef USE_BATCHING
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
#endif`,Ng=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Og=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bg=`#ifdef USE_IRIDESCENCE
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
#endif`,kg=`#ifdef USE_BUMPMAP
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
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zg=`#define PI 3.141592653589793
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
} // validated`,Jg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$g=`vec3 transformedNormal = objectNormal;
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
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ix=`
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
}`,ax=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sx=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lx=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ux=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,px=`#ifdef USE_GRADIENTMAP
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
}`,fx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xx=`uniform bool receiveShadow;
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
#endif`,yx=`#ifdef USE_ENVMAP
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
#endif`,vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_x=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sx=`PhysicalMaterial material;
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
#endif`,wx=`struct PhysicalMaterial {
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
}`,Ex=`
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
#endif`,Ax=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Px=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ux=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nx=`#if defined( USE_POINTS_UV )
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
#endif`,zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vx=`#ifdef USE_MORPHTARGETS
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
#endif`,Hx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yx=`#ifdef USE_NORMALMAP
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
#endif`,Zx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$x=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ey=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ty=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ny=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ay=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ry=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uy=`float getShadowMask() {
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
}`,dy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hy=`#ifdef USE_SKINNING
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
#endif`,py=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fy=`#ifdef USE_SKINNING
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
#endif`,my=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vy=`#ifdef USE_TRANSMISSION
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
#endif`,by=`#ifdef USE_TRANSMISSION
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
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,My=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ey=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ay=`uniform sampler2D t2D;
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
}`,Ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Py=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iy=`#include <common>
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
}`,Ly=`#if DEPTH_PACKING == 3200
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
}`,Dy=`#define DISTANCE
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
}`,Uy=`#define DISTANCE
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
}`,Ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fy=`uniform float scale;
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
}`,Oy=`uniform vec3 diffuse;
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
}`,By=`#include <common>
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
}`,ky=`uniform vec3 diffuse;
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
}`,Vy=`#define LAMBERT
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
}`,Hy=`#define LAMBERT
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
}`,Gy=`#define MATCAP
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
}`,Wy=`#define MATCAP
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
}`,qy=`#define NORMAL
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
}`,Xy=`#define NORMAL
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
}`,jy=`#define PHONG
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
}`,Yy=`#define PHONG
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
}`,Zy=`#define STANDARD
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
}`,Jy=`#define STANDARD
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
}`,$y=`#define TOON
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
}`,Ky=`#define TOON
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
}`,Qy=`uniform float size;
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
}`,ev=`uniform vec3 diffuse;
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
}`,tv=`#include <common>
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
}`,nv=`uniform vec3 color;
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
}`,iv=`uniform float rotation;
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
}`,av=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Ag,alphahash_pars_fragment:Tg,alphamap_fragment:Cg,alphamap_pars_fragment:Rg,alphatest_fragment:Pg,alphatest_pars_fragment:Ig,aomap_fragment:Lg,aomap_pars_fragment:Dg,batching_pars_vertex:Ug,batching_vertex:Ng,begin_vertex:zg,beginnormal_vertex:Fg,bsdfs:Og,iridescence_fragment:Bg,bumpmap_pars_fragment:kg,clipping_planes_fragment:Vg,clipping_planes_pars_fragment:Hg,clipping_planes_pars_vertex:Gg,clipping_planes_vertex:Wg,color_fragment:qg,color_pars_fragment:Xg,color_pars_vertex:jg,color_vertex:Yg,common:Zg,cube_uv_reflection_fragment:Jg,defaultnormal_vertex:$g,displacementmap_pars_vertex:Kg,displacementmap_vertex:Qg,emissivemap_fragment:ex,emissivemap_pars_fragment:tx,colorspace_fragment:nx,colorspace_pars_fragment:ix,envmap_fragment:ax,envmap_common_pars_fragment:rx,envmap_pars_fragment:sx,envmap_pars_vertex:ox,envmap_physical_pars_fragment:yx,envmap_vertex:lx,fog_vertex:cx,fog_pars_vertex:ux,fog_fragment:dx,fog_pars_fragment:hx,gradientmap_pars_fragment:px,lightmap_pars_fragment:fx,lights_lambert_fragment:mx,lights_lambert_pars_fragment:gx,lights_pars_begin:xx,lights_toon_fragment:vx,lights_toon_pars_fragment:bx,lights_phong_fragment:_x,lights_phong_pars_fragment:Mx,lights_physical_fragment:Sx,lights_physical_pars_fragment:wx,lights_fragment_begin:Ex,lights_fragment_maps:Ax,lights_fragment_end:Tx,logdepthbuf_fragment:Cx,logdepthbuf_pars_fragment:Rx,logdepthbuf_pars_vertex:Px,logdepthbuf_vertex:Ix,map_fragment:Lx,map_pars_fragment:Dx,map_particle_fragment:Ux,map_particle_pars_fragment:Nx,metalnessmap_fragment:zx,metalnessmap_pars_fragment:Fx,morphinstance_vertex:Ox,morphcolor_vertex:Bx,morphnormal_vertex:kx,morphtarget_pars_vertex:Vx,morphtarget_vertex:Hx,normal_fragment_begin:Gx,normal_fragment_maps:Wx,normal_pars_fragment:qx,normal_pars_vertex:Xx,normal_vertex:jx,normalmap_pars_fragment:Yx,clearcoat_normal_fragment_begin:Zx,clearcoat_normal_fragment_maps:Jx,clearcoat_pars_fragment:$x,iridescence_pars_fragment:Kx,opaque_fragment:Qx,packing:ey,premultiplied_alpha_fragment:ty,project_vertex:ny,dithering_fragment:iy,dithering_pars_fragment:ay,roughnessmap_fragment:ry,roughnessmap_pars_fragment:sy,shadowmap_pars_fragment:oy,shadowmap_pars_vertex:ly,shadowmap_vertex:cy,shadowmask_pars_fragment:uy,skinbase_vertex:dy,skinning_pars_vertex:hy,skinning_vertex:py,skinnormal_vertex:fy,specularmap_fragment:my,specularmap_pars_fragment:gy,tonemapping_fragment:xy,tonemapping_pars_fragment:yy,transmission_fragment:vy,transmission_pars_fragment:by,uv_pars_fragment:_y,uv_pars_vertex:My,uv_vertex:Sy,worldpos_vertex:wy,background_vert:Ey,background_frag:Ay,backgroundCube_vert:Ty,backgroundCube_frag:Cy,cube_vert:Ry,cube_frag:Py,depth_vert:Iy,depth_frag:Ly,distanceRGBA_vert:Dy,distanceRGBA_frag:Uy,equirect_vert:Ny,equirect_frag:zy,linedashed_vert:Fy,linedashed_frag:Oy,meshbasic_vert:By,meshbasic_frag:ky,meshlambert_vert:Vy,meshlambert_frag:Hy,meshmatcap_vert:Gy,meshmatcap_frag:Wy,meshnormal_vert:qy,meshnormal_frag:Xy,meshphong_vert:jy,meshphong_frag:Yy,meshphysical_vert:Zy,meshphysical_frag:Jy,meshtoon_vert:$y,meshtoon_frag:Ky,points_vert:Qy,points_frag:ev,shadow_vert:tv,shadow_frag:nv,sprite_vert:iv,sprite_frag:av},Se={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},ri={basic:{uniforms:an([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:an([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Qe(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:an([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:an([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:an([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Qe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:an([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:an([Se.points,Se.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:an([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:an([Se.common,Se.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:an([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:an([Se.sprite,Se.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:an([Se.common,Se.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:an([Se.lights,Se.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};ri.physical={uniforms:an([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Ao={r:0,b:0,g:0},pa=new si,rv=new Ne;function sv(n,e,t,i,a,r,o){let s=new Qe(0),l=r===!0?0:1,c,u,h=null,p=0,d=null;function f(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1,b=f(_);b===null?m(s,l):b&&b.isColor&&(m(b,1),v=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,v){let b=f(v);b&&(b.isCubeTexture||b.mapping===cl)?(u===void 0&&(u=new Xe(new gn(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:vr(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(u)),pa.copy(v.backgroundRotation),pa.x*=-1,pa.y*=-1,pa.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(pa.y*=-1,pa.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(rv.makeRotationFromEuler(pa)),u.material.toneMapped=lt.getTransfer(b.colorSpace)!==mt,(h!==b||p!==b.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=b,p=b.version,d=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Xe(new An(2,2),new oi({name:"BackgroundMaterial",uniforms:vr(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=lt.getTransfer(b.colorSpace)!==mt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||p!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,p=b.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,v){_.getRGB(Ao,bf(n)),i.buffers.color.setClear(Ao.r,Ao.g,Ao.b,v,o)}return{getClearColor:function(){return s},setClearColor:function(_,v=1){s.set(_),l=v,m(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(s,l)},render:x,addToRenderList:g}}function ov(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=p(null),r=a,o=!1;function s(y,M,z,F,D){let A=!1,S=h(F,z,M);r!==S&&(r=S,c(r.object)),A=d(y,F,z,D),A&&f(y,F,z,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(A||o)&&(o=!1,b(y,M,z,F),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function h(y,M,z){let F=z.wireframe===!0,D=i[y.id];D===void 0&&(D={},i[y.id]=D);let A=D[M.id];A===void 0&&(A={},D[M.id]=A);let S=A[F];return S===void 0&&(S=p(l()),A[F]=S),S}function p(y){let M=[],z=[],F=[];for(let D=0;D<t;D++)M[D]=0,z[D]=0,F[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:z,attributeDivisors:F,object:y,attributes:{},index:null}}function d(y,M,z,F){let D=r.attributes,A=M.attributes,S=0,U=z.getAttributes();for(let B in U)if(U[B].location>=0){let q=D[B],P=A[B];if(P===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(P=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(P=y.instanceColor)),q===void 0||q.attribute!==P||P&&q.data!==P.data)return!0;S++}return r.attributesNum!==S||r.index!==F}function f(y,M,z,F){let D={},A=M.attributes,S=0,U=z.getAttributes();for(let B in U)if(U[B].location>=0){let q=A[B];q===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(q=y.instanceColor));let P={};P.attribute=q,q&&q.data&&(P.data=q.data),D[B]=P,S++}r.attributes=D,r.attributesNum=S,r.index=F}function x(){let y=r.newAttributes;for(let M=0,z=y.length;M<z;M++)y[M]=0}function g(y){m(y,0)}function m(y,M){let z=r.newAttributes,F=r.enabledAttributes,D=r.attributeDivisors;z[y]=1,F[y]===0&&(n.enableVertexAttribArray(y),F[y]=1),D[y]!==M&&(n.vertexAttribDivisor(y,M),D[y]=M)}function _(){let y=r.newAttributes,M=r.enabledAttributes;for(let z=0,F=M.length;z<F;z++)M[z]!==y[z]&&(n.disableVertexAttribArray(z),M[z]=0)}function v(y,M,z,F,D,A,S){S===!0?n.vertexAttribIPointer(y,M,z,D,A):n.vertexAttribPointer(y,M,z,F,D,A)}function b(y,M,z,F){x();let D=F.attributes,A=z.getAttributes(),S=M.defaultAttributeValues;for(let U in A){let B=A[U];if(B.location>=0){let k=D[U];if(k===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(k=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(k=y.instanceColor)),k!==void 0){let q=k.normalized,P=k.itemSize,V=e.get(k);if(V===void 0)continue;let X=V.buffer,G=V.type,j=V.bytesPerElement,se=G===n.INT||G===n.UNSIGNED_INT||k.gpuType===pd;if(k.isInterleavedBufferAttribute){let ee=k.data,le=ee.stride,fe=k.offset;if(ee.isInstancedInterleavedBuffer){for(let pe=0;pe<B.locationSize;pe++)m(B.location+pe,ee.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let pe=0;pe<B.locationSize;pe++)g(B.location+pe);n.bindBuffer(n.ARRAY_BUFFER,X);for(let pe=0;pe<B.locationSize;pe++)v(B.location+pe,P/B.locationSize,G,q,le*j,(fe+P/B.locationSize*pe)*j,se)}else{if(k.isInstancedBufferAttribute){for(let ee=0;ee<B.locationSize;ee++)m(B.location+ee,k.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ee=0;ee<B.locationSize;ee++)g(B.location+ee);n.bindBuffer(n.ARRAY_BUFFER,X);for(let ee=0;ee<B.locationSize;ee++)v(B.location+ee,P/B.locationSize,G,q,P*j,P/B.locationSize*ee*j,se)}}else if(S!==void 0){let q=S[U];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(B.location,q);break;case 3:n.vertexAttrib3fv(B.location,q);break;case 4:n.vertexAttrib4fv(B.location,q);break;default:n.vertexAttrib1fv(B.location,q)}}}}_()}function C(){R();for(let y in i){let M=i[y];for(let z in M){let F=M[z];for(let D in F)u(F[D].object),delete F[D];delete M[z]}delete i[y]}}function w(y){if(i[y.id]===void 0)return;let M=i[y.id];for(let z in M){let F=M[z];for(let D in F)u(F[D].object),delete F[D];delete M[z]}delete i[y.id]}function E(y){for(let M in i){let z=i[M];if(z[y.id]===void 0)continue;let F=z[y.id];for(let D in F)u(F[D].object),delete F[D];delete z[y.id]}}function R(){I(),o=!0,r!==a&&(r=a,c(r.object))}function I(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:s,reset:R,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function lv(n,e,t){let i;function a(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function s(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let f=0;f<h;f++)d+=u[f];t.update(d,i,1)}function l(c,u,h,p){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<c.length;f++)o(c[f],u[f],p[f]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,p,0,h);let f=0;for(let x=0;x<h;x++)f+=u[x];for(let x=0;x<p.length;x++)t.update(f,i,p[x])}}this.setMode=a,this.render=r,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=l}function cv(n,e,t,i){let a;function r(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(E){return!(E!==$n&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(E){let R=E===Ts&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==wi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Mi&&!R)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(p===!0){let E=e.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=f>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:d,maxVertexTextures:f,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:C,maxSamples:w}}function uv(n){let e=this,t=null,i=0,a=!1,r=!1,o=new _i,s=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let d=h.length!==0||p||i!==0||a;return a=p,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,p){t=u(h,p,0)},this.setState=function(h,p,d){let f=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!a||f===null||f.length===0||r&&!g)r?u(null):c();else{let _=r?0:i,v=_*4,b=m.clippingState||null;l.value=b,b=u(f,p,v,d);for(let C=0;C!==v;++C)b[C]=t[C];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,p,d,f){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,f!==!0||g===null){let m=d+x*4,_=p.matrixWorldInverse;s.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,b=d;v!==x;++v,b+=4)o.copy(h[v]).applyMatrix4(_,s),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function dv(n){let e=new WeakMap;function t(o,s){return s===Jc?o.mapping=mr:s===$c&&(o.mapping=gr),o}function i(o){if(o&&o.isTexture){let s=o.mapping;if(s===Jc||s===$c)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Du(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",a),t(c.texture,o.mapping)}else return null}}return o}function a(o){let s=o.target;s.removeEventListener("dispose",a);let l=e.get(s);l!==void 0&&(e.delete(s),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var br=class extends Jo{constructor(e=-1,t=1,i=1,a=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2,r=i-e,o=i+e,s=a+t,l=a-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,s-=u*this.view.offsetY,l=s-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,s,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lr=4,Ap=[.125,.215,.35,.446,.526,.582],ya=20,Pc=new br,Tp=new Qe,Ic=null,Lc=0,Dc=0,Uc=!1,ma=(1+Math.sqrt(5))/2,or=1/ma,Cp=[new H(-ma,or,0),new H(ma,or,0),new H(-or,0,ma),new H(or,0,ma),new H(0,ma,-or),new H(0,ma,or),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],_r=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,a=100){Ic=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,a,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ip(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ic,Lc,Dc),this._renderer.xr.enabled=Uc,e.scissorTest=!1,To(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mr||e.mapping===gr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ic=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Dc=this._renderer.getActiveMipmapLevel(),Uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Jn,minFilter:Jn,generateMipmaps:!1,type:Ts,format:$n,colorSpace:Ji,depthBuffer:!1},a=Rp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hv(r)),this._blurMaterial=pv(r,e,t)}return a}_compileMaterial(e){let t=new Xe(this._lodPlanes[0],e);this._renderer.compile(t,Pc)}_sceneToCubeUV(e,t,i,a){let s=new pn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,p=u.toneMapping;u.getClearColor(Tp),u.toneMapping=ji,u.autoClear=!1;let d=new zn({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),f=new Xe(new gn,d),x=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,x=!0):(d.color.copy(Tp),x=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(s.up.set(0,l[m],0),s.lookAt(c[m],0,0)):_===1?(s.up.set(0,0,l[m]),s.lookAt(0,c[m],0)):(s.up.set(0,l[m],0),s.lookAt(0,0,c[m]));let v=this._cubeSize;To(a,_*v,m>2?v:0,v,v),u.setRenderTarget(a),x&&u.render(f,s),u.render(e,s)}f.geometry.dispose(),f.material.dispose(),u.toneMapping=p,u.autoClear=h,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,a=e.mapping===mr||e.mapping===gr;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ip()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pp());let r=a?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],r),s=r.uniforms;s.envMap.value=e;let l=this._cubeSize;To(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Pc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let a=this._lodPlanes.length;for(let r=1;r<a;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=Cp[(a-r-1)%Cp.length];this._blur(e,r-1,r,o,s)}t.autoClear=i}_blur(e,t,i,a,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,a,"latitudinal",r),this._halfBlur(o,e,i,i,a,"longitudinal",r)}_halfBlur(e,t,i,a,r,o,s){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Xe(this._lodPlanes[a],c),p=c.uniforms,d=this._sizeLods[i]-1,f=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ya-1),x=r/f,g=isFinite(r)?1+Math.floor(u*x):ya;g>ya&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ya}`);let m=[],_=0;for(let E=0;E<ya;++E){let R=E/x,I=Math.exp(-R*R/2);m.push(I),E===0?_+=I:E<g&&(_+=2*I)}for(let E=0;E<m.length;E++)m[E]=m[E]/_;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=m,p.latitudinal.value=o==="latitudinal",s&&(p.poleAxis.value=s);let{_lodMax:v}=this;p.dTheta.value=f,p.mipInt.value=v-i;let b=this._sizeLods[a],C=3*b*(a>v-lr?a-v+lr:0),w=4*(this._cubeSize-b);To(t,C,w,3*b,2*b),l.setRenderTarget(t),l.render(h,Pc)}};function hv(n){let e=[],t=[],i=[],a=n,r=n-lr+1+Ap.length;for(let o=0;o<r;o++){let s=Math.pow(2,a);t.push(s);let l=1/s;o>n-lr?l=Ap[o-n+lr-1]:o===0&&(l=0),i.push(l);let c=1/(s-2),u=-c,h=1+c,p=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,f=6,x=3,g=2,m=1,_=new Float32Array(x*f*d),v=new Float32Array(g*f*d),b=new Float32Array(m*f*d);for(let w=0;w<d;w++){let E=w%3*2/3-1,R=w>2?0:-1,I=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];_.set(I,x*f*w),v.set(p,g*f*w);let y=[w,w,w,w,w,w];b.set(y,m*f*w)}let C=new wt;C.setAttribute("position",new mn(_,x)),C.setAttribute("uv",new mn(v,g)),C.setAttribute("faceIndex",new mn(b,m)),e.push(C),a>lr&&a--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Rp(n,e,t){let i=new Ei(n,e,t);return i.texture.mapping=cl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function To(n,e,t,i,a){n.viewport.set(e,t,i,a),n.scissor.set(e,t,i,a)}function pv(n,e,t){let i=new Float32Array(ya),a=new H(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:ya,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:bd(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Pp(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bd(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Ip(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function bd(){return`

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
	`}function fv(n){let e=new WeakMap,t=null;function i(s){if(s&&s.isTexture){let l=s.mapping,c=l===Jc||l===$c,u=l===mr||l===gr;if(c||u){let h=e.get(s),p=h!==void 0?h.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==p)return t===null&&(t=new _r(n)),h=c?t.fromEquirectangular(s,h):t.fromCubemap(s,h),h.texture.pmremVersion=s.pmremVersion,e.set(s,h),h.texture;if(h!==void 0)return h.texture;{let d=s.image;return c&&d&&d.height>0||u&&d&&a(d)?(t===null&&(t=new _r(n)),h=c?t.fromEquirectangular(s):t.fromCubemap(s),h.texture.pmremVersion=s.pmremVersion,e.set(s,h),s.addEventListener("dispose",r),h.texture):null}}}return s}function a(s){let l=0,c=6;for(let u=0;u<c;u++)s[u]!==void 0&&l++;return l===c}function r(s){let l=s.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function mv(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let a;switch(i){case"WEBGL_depth_texture":a=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=n.getExtension(i)}return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let a=t(i);return a===null&&Oo("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function gv(n,e,t,i){let a={},r=new WeakMap;function o(h){let p=h.target;p.index!==null&&e.remove(p.index);for(let f in p.attributes)e.remove(p.attributes[f]);for(let f in p.morphAttributes){let x=p.morphAttributes[f];for(let g=0,m=x.length;g<m;g++)e.remove(x[g])}p.removeEventListener("dispose",o),delete a[p.id];let d=r.get(p);d&&(e.remove(d),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function s(h,p){return a[p.id]===!0||(p.addEventListener("dispose",o),a[p.id]=!0,t.memory.geometries++),p}function l(h){let p=h.attributes;for(let f in p)e.update(p[f],n.ARRAY_BUFFER);let d=h.morphAttributes;for(let f in d){let x=d[f];for(let g=0,m=x.length;g<m;g++)e.update(x[g],n.ARRAY_BUFFER)}}function c(h){let p=[],d=h.index,f=h.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let v=0,b=_.length;v<b;v+=3){let C=_[v+0],w=_[v+1],E=_[v+2];p.push(C,w,w,E,E,C)}}else if(f!==void 0){let _=f.array;x=f.version;for(let v=0,b=_.length/3-1;v<b;v+=3){let C=v+0,w=v+1,E=v+2;p.push(C,w,w,E,E,C)}}else return;let g=new(yf(p)?Zo:Yo)(p,1);g.version=x;let m=r.get(h);m&&e.remove(m),r.set(h,g)}function u(h){let p=r.get(h);if(p){let d=h.index;d!==null&&p.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:s,update:l,getWireframeAttribute:u}}function xv(n,e,t){let i;function a(p){i=p}let r,o;function s(p){r=p.type,o=p.bytesPerElement}function l(p,d){n.drawElements(i,d,r,p*o),t.update(d,i,1)}function c(p,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,p*o,f),t.update(d,i,f))}function u(p,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,p,0,f);let g=0;for(let m=0;m<f;m++)g+=d[m];t.update(g,i,1)}function h(p,d,f,x){if(f===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<p.length;m++)c(p[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,p,0,x,0,f);let m=0;for(let _=0;_<f;_++)m+=d[_];for(let _=0;_<x.length;_++)t.update(m,i,x[_])}}this.setMode=a,this.setIndex=s,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function yv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,s){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=s*(r/3);break;case n.LINES:t.lines+=s*(r/2);break;case n.LINE_STRIP:t.lines+=s*(r-1);break;case n.LINE_LOOP:t.lines+=s*r;break;case n.POINTS:t.points+=s*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function vv(n,e,t){let i=new WeakMap,a=new dt;function r(o,s,l){let c=o.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=u!==void 0?u.length:0,p=i.get(s);if(p===void 0||p.count!==h){let I=function(){E.dispose(),i.delete(s),s.removeEventListener("dispose",I)};p!==void 0&&p.texture.dispose();let d=s.morphAttributes.position!==void 0,f=s.morphAttributes.normal!==void 0,x=s.morphAttributes.color!==void 0,g=s.morphAttributes.position||[],m=s.morphAttributes.normal||[],_=s.morphAttributes.color||[],v=0;d===!0&&(v=1),f===!0&&(v=2),x===!0&&(v=3);let b=s.attributes.position.count*v,C=1;b>e.maxTextureSize&&(C=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*C*4*h),E=new Xo(w,b,C,h);E.type=Mi,E.needsUpdate=!0;let R=v*4;for(let y=0;y<h;y++){let M=g[y],z=m[y],F=_[y],D=b*C*4*y;for(let A=0;A<M.count;A++){let S=A*R;d===!0&&(a.fromBufferAttribute(M,A),w[D+S+0]=a.x,w[D+S+1]=a.y,w[D+S+2]=a.z,w[D+S+3]=0),f===!0&&(a.fromBufferAttribute(z,A),w[D+S+4]=a.x,w[D+S+5]=a.y,w[D+S+6]=a.z,w[D+S+7]=0),x===!0&&(a.fromBufferAttribute(F,A),w[D+S+8]=a.x,w[D+S+9]=a.y,w[D+S+10]=a.z,w[D+S+11]=F.itemSize===4?a.w:1)}}p={count:h,texture:E,size:new ve(b,C)},i.set(s,p),s.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let f=s.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function bv(n,e,t,i){let a=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(a.get(h)!==c&&(e.update(h),a.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),a.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),a.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;a.get(p)!==c&&(p.update(),a.set(p,c))}return h}function o(){a=new WeakMap}function s(l){let c=l.target;c.removeEventListener("dispose",s),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ko=class extends En{constructor(e,t,i,a,r,o,s,l,c,u=dr){if(u!==dr&&u!==yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===dr&&(i=Ma),i===void 0&&u===yr&&(i=xr),super(null,a,r,o,s,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s!==void 0?s:Nn,this.minFilter=l!==void 0?l:Nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Mf=new En,Lp=new Ko(1,1),Sf=new Xo,wf=new Pu,Ef=new $o,Dp=[],Up=[],Np=new Float32Array(16),zp=new Float32Array(9),Fp=new Float32Array(4);function Pr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let a=e*t,r=Dp[a];if(r===void 0&&(r=new Float32Array(a),Dp[a]=r),e!==0){i.toArray(r,0);for(let o=1,s=0;o!==e;++o)s+=t,n[o].toArray(r,s)}return r}function Pt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function It(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function dl(n,e){let t=Up[e];t===void 0&&(t=new Int32Array(e),Up[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function _v(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2fv(this.addr,e),It(t,e)}}function Sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;n.uniform3fv(this.addr,e),It(t,e)}}function wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4fv(this.addr,e),It(t,e)}}function Ev(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,i))return;Fp.set(i),n.uniformMatrix2fv(this.addr,!1,Fp),It(t,i)}}function Av(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,i))return;zp.set(i),n.uniformMatrix3fv(this.addr,!1,zp),It(t,i)}}function Tv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,i))return;Np.set(i),n.uniformMatrix4fv(this.addr,!1,Np),It(t,i)}}function Cv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2iv(this.addr,e),It(t,e)}}function Pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3iv(this.addr,e),It(t,e)}}function Iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4iv(this.addr,e),It(t,e)}}function Lv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2uiv(this.addr,e),It(t,e)}}function Uv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3uiv(this.addr,e),It(t,e)}}function Nv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4uiv(this.addr,e),It(t,e)}}function zv(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let r;this.type===n.SAMPLER_2D_SHADOW?(Lp.compareFunction=xf,r=Lp):r=Mf,t.setTexture2D(e||r,a)}function Fv(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||wf,a)}function Ov(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(e||Ef,a)}function Bv(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||Sf,a)}function kv(n){switch(n){case 5126:return _v;case 35664:return Mv;case 35665:return Sv;case 35666:return wv;case 35674:return Ev;case 35675:return Av;case 35676:return Tv;case 5124:case 35670:return Cv;case 35667:case 35671:return Rv;case 35668:case 35672:return Pv;case 35669:case 35673:return Iv;case 5125:return Lv;case 36294:return Dv;case 36295:return Uv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return Fv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return Bv}}function Vv(n,e){n.uniform1fv(this.addr,e)}function Hv(n,e){let t=Pr(e,this.size,2);n.uniform2fv(this.addr,t)}function Gv(n,e){let t=Pr(e,this.size,3);n.uniform3fv(this.addr,t)}function Wv(n,e){let t=Pr(e,this.size,4);n.uniform4fv(this.addr,t)}function qv(n,e){let t=Pr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Xv(n,e){let t=Pr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function jv(n,e){let t=Pr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Yv(n,e){n.uniform1iv(this.addr,e)}function Zv(n,e){n.uniform2iv(this.addr,e)}function Jv(n,e){n.uniform3iv(this.addr,e)}function $v(n,e){n.uniform4iv(this.addr,e)}function Kv(n,e){n.uniform1uiv(this.addr,e)}function Qv(n,e){n.uniform2uiv(this.addr,e)}function e1(n,e){n.uniform3uiv(this.addr,e)}function t1(n,e){n.uniform4uiv(this.addr,e)}function n1(n,e,t){let i=this.cache,a=e.length,r=dl(t,a);Pt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));for(let o=0;o!==a;++o)t.setTexture2D(e[o]||Mf,r[o])}function i1(n,e,t){let i=this.cache,a=e.length,r=dl(t,a);Pt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));for(let o=0;o!==a;++o)t.setTexture3D(e[o]||wf,r[o])}function a1(n,e,t){let i=this.cache,a=e.length,r=dl(t,a);Pt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));for(let o=0;o!==a;++o)t.setTextureCube(e[o]||Ef,r[o])}function r1(n,e,t){let i=this.cache,a=e.length,r=dl(t,a);Pt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));for(let o=0;o!==a;++o)t.setTexture2DArray(e[o]||Sf,r[o])}function s1(n){switch(n){case 5126:return Vv;case 35664:return Hv;case 35665:return Gv;case 35666:return Wv;case 35674:return qv;case 35675:return Xv;case 35676:return jv;case 5124:case 35670:return Yv;case 35667:case 35671:return Zv;case 35668:case 35672:return Jv;case 35669:case 35673:return $v;case 5125:return Kv;case 36294:return Qv;case 36295:return e1;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return n1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return a1;case 36289:case 36303:case 36311:case 36292:return r1}}var Uu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=kv(t.type)}},Nu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=s1(t.type)}},zu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let a=this.seq;for(let r=0,o=a.length;r!==o;++r){let s=a[r];s.setValue(e,t[s.id],i)}}},Nc=/(\w+)(\])?(\[|\.)?/g;function Op(n,e){n.seq.push(e),n.map[e.id]=e}function o1(n,e,t){let i=n.name,a=i.length;for(Nc.lastIndex=0;;){let r=Nc.exec(i),o=Nc.lastIndex,s=r[1],l=r[2]==="]",c=r[3];if(l&&(s=s|0),c===void 0||c==="["&&o+2===a){Op(t,c===void 0?new Uu(s,n,e):new Nu(s,n,e));break}else{let h=t.map[s];h===void 0&&(h=new zu(s),Op(t,h)),t=h}}}var pr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let r=e.getActiveUniform(t,a),o=e.getUniformLocation(t,r.name);o1(r,o,this)}}setValue(e,t,i,a){let r=this.map[t];r!==void 0&&r.setValue(e,i,a)}setOptional(e,t,i){let a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let r=0,o=t.length;r!==o;++r){let s=t[r],l=i[s.id];l.needsUpdate!==!1&&s.setValue(e,l.value,a)}}static seqWithValue(e,t){let i=[];for(let a=0,r=e.length;a!==r;++a){let o=e[a];o.id in t&&i.push(o)}return i}};function Bp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var l1=37297,c1=0;function u1(n,e){let t=n.split(`
`),i=[],a=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=a;o<r;o++){let s=o+1;i.push(`${s===e?">":" "} ${s}: ${t[o]}`)}return i.join(`
`)}function d1(n){let e=lt.getPrimaries(lt.workingColorSpace),t=lt.getPrimaries(n),i;switch(e===t?i="":e===Ho&&t===Vo?i="LinearDisplayP3ToLinearSRGB":e===Vo&&t===Ho&&(i="LinearSRGBToLinearDisplayP3"),n){case Ji:case ul:return[i,"LinearTransferOETF"];case rn:case vd:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function kp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=n.getShaderInfoLog(e).trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+u1(n.getShaderSource(e),o)}else return a}function h1(n,e){let t=d1(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function p1(n,e){let t;switch(e){case O0:t="Linear";break;case B0:t="Reinhard";break;case k0:t="Cineon";break;case hd:t="ACESFilmic";break;case H0:t="AgX";break;case G0:t="Neutral";break;case V0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Co=new H;function f1(){lt.getLuminanceCoefficients(Co);let n=Co.x.toFixed(4),e=Co.y.toFixed(4),t=Co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fs).join(`
`)}function g1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function x1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let r=n.getActiveAttrib(e,a),o=r.name,s=1;r.type===n.FLOAT_MAT2&&(s=2),r.type===n.FLOAT_MAT3&&(s=3),r.type===n.FLOAT_MAT4&&(s=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:s}}return t}function fs(n){return n!==""}function Vp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var y1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fu(n){return n.replace(y1,b1)}var v1=new Map;function b1(n,e){let t=je[e];if(t===void 0){let i=v1.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Fu(t)}var _1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gp(n){return n.replace(_1,M1)}function M1(n,e,t,i){let a="";for(let r=parseInt(e);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function Wp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function S1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===nf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===dd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function w1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case mr:case gr:e="ENVMAP_TYPE_CUBE";break;case cl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function E1(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===gr&&(e="ENVMAP_MODE_REFRACTION"),e}function A1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case af:e="ENVMAP_BLENDING_MULTIPLY";break;case z0:e="ENVMAP_BLENDING_MIX";break;case F0:e="ENVMAP_BLENDING_ADD";break}return e}function T1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function C1(n,e,t,i){let a=n.getContext(),r=t.defines,o=t.vertexShader,s=t.fragmentShader,l=S1(t),c=w1(t),u=E1(t),h=A1(t),p=T1(t),d=m1(t),f=g1(r),x=a.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(fs).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(fs).join(`
`),m.length>0&&(m+=`
`)):(g=[Wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fs).join(`
`),m=[Wp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?je.tonemapping_pars_fragment:"",t.toneMapping!==ji?p1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,h1("linearToOutputTexel",t.outputColorSpace),f1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fs).join(`
`)),o=Fu(o),o=Vp(o,t),o=Hp(o,t),s=Fu(s),s=Vp(s,t),s=Hp(s,t),o=Gp(o),s=Gp(s),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===lp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+g+o,b=_+m+s,C=Bp(a,a.VERTEX_SHADER,v),w=Bp(a,a.FRAGMENT_SHADER,b);a.attachShader(x,C),a.attachShader(x,w),t.index0AttributeName!==void 0?a.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x);function E(M){if(n.debug.checkShaderErrors){let z=a.getProgramInfoLog(x).trim(),F=a.getShaderInfoLog(C).trim(),D=a.getShaderInfoLog(w).trim(),A=!0,S=!0;if(a.getProgramParameter(x,a.LINK_STATUS)===!1)if(A=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,x,C,w);else{let U=kp(a,C,"vertex"),B=kp(a,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(x,a.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+z+`
`+U+`
`+B)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(F===""||D==="")&&(S=!1);S&&(M.diagnostics={runnable:A,programLog:z,vertexShader:{log:F,prefix:g},fragmentShader:{log:D,prefix:m}})}a.deleteShader(C),a.deleteShader(w),R=new pr(a,x),I=x1(a,x)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let I;this.getAttributes=function(){return I===void 0&&E(this),I};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=a.getProgramParameter(x,l1)),y},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=w,this}var R1=0,Ou=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(a)===!1&&(o.add(a),a.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Bu(e),t.set(e,i)),i}},Bu=class{constructor(e){this.id=R1++,this.code=e,this.usedTimes=0}};function P1(n,e,t,i,a,r,o){let s=new jo,l=new Ou,c=new Set,u=[],h=a.logarithmicDepthBuffer,p=a.reverseDepthBuffer,d=a.vertexTextures,f=a.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,M,z,F,D){let A=F.fog,S=D.geometry,U=y.isMeshStandardMaterial?F.environment:null,B=(y.isMeshStandardMaterial?t:e).get(y.envMap||U),k=B&&B.mapping===cl?B.image.height:null,q=x[y.type];y.precision!==null&&(f=a.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let P=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,V=P!==void 0?P.length:0,X=0;S.morphAttributes.position!==void 0&&(X=1),S.morphAttributes.normal!==void 0&&(X=2),S.morphAttributes.color!==void 0&&(X=3);let G,j,se,ee;if(q){let un=ri[q];G=un.vertexShader,j=un.fragmentShader}else G=y.vertexShader,j=y.fragmentShader,l.update(y),se=l.getVertexShaderID(y),ee=l.getFragmentShaderID(y);let le=n.getRenderTarget(),fe=D.isInstancedMesh===!0,pe=D.isBatchedMesh===!0,ne=!!y.map,W=!!y.matcap,L=!!B,Z=!!y.aoMap,Q=!!y.lightMap,te=!!y.bumpMap,ce=!!y.normalMap,ye=!!y.displacementMap,re=!!y.emissiveMap,O=!!y.metalnessMap,T=!!y.roughnessMap,K=y.anisotropy>0,oe=y.clearcoat>0,he=y.dispersion>0,ue=y.iridescence>0,we=y.sheen>0,Me=y.transmission>0,Re=K&&!!y.anisotropyMap,$e=oe&&!!y.clearcoatMap,ge=oe&&!!y.clearcoatNormalMap,Pe=oe&&!!y.clearcoatRoughnessMap,Ve=ue&&!!y.iridescenceMap,He=ue&&!!y.iridescenceThicknessMap,Ie=we&&!!y.sheenColorMap,Ke=we&&!!y.sheenRoughnessMap,We=!!y.specularMap,pt=!!y.specularColorMap,Y=!!y.specularIntensityMap,Te=Me&&!!y.transmissionMap,de=Me&&!!y.thicknessMap,me=!!y.gradientMap,Ee=!!y.alphaMap,Ce=y.alphaTest>0,et=!!y.alphaHash,Tt=!!y.extensions,cn=ji;y.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(cn=n.toneMapping);let it={shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:G,fragmentShader:j,defines:y.defines,customVertexShaderID:se,customFragmentShaderID:ee,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:pe,batchingColor:pe&&D._colorsTexture!==null,instancing:fe,instancingColor:fe&&D.instanceColor!==null,instancingMorph:fe&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:le===null?n.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Ji,alphaToCoverage:!!y.alphaToCoverage,map:ne,matcap:W,envMap:L,envMapMode:L&&B.mapping,envMapCubeUVHeight:k,aoMap:Z,lightMap:Q,bumpMap:te,normalMap:ce,displacementMap:d&&ye,emissiveMap:re,normalMapObjectSpace:ce&&y.normalMapType===j0,normalMapTangentSpace:ce&&y.normalMapType===gf,metalnessMap:O,roughnessMap:T,anisotropy:K,anisotropyMap:Re,clearcoat:oe,clearcoatMap:$e,clearcoatNormalMap:ge,clearcoatRoughnessMap:Pe,dispersion:he,iridescence:ue,iridescenceMap:Ve,iridescenceThicknessMap:He,sheen:we,sheenColorMap:Ie,sheenRoughnessMap:Ke,specularMap:We,specularColorMap:pt,specularIntensityMap:Y,transmission:Me,transmissionMap:Te,thicknessMap:de,gradientMap:me,opaque:y.transparent===!1&&y.blending===ur&&y.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Ce,alphaHash:et,combine:y.combine,mapUv:ne&&g(y.map.channel),aoMapUv:Z&&g(y.aoMap.channel),lightMapUv:Q&&g(y.lightMap.channel),bumpMapUv:te&&g(y.bumpMap.channel),normalMapUv:ce&&g(y.normalMap.channel),displacementMapUv:ye&&g(y.displacementMap.channel),emissiveMapUv:re&&g(y.emissiveMap.channel),metalnessMapUv:O&&g(y.metalnessMap.channel),roughnessMapUv:T&&g(y.roughnessMap.channel),anisotropyMapUv:Re&&g(y.anisotropyMap.channel),clearcoatMapUv:$e&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:ge&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:He&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&g(y.sheenRoughnessMap.channel),specularMapUv:We&&g(y.specularMap.channel),specularColorMapUv:pt&&g(y.specularColorMap.channel),specularIntensityMapUv:Y&&g(y.specularIntensityMap.channel),transmissionMapUv:Te&&g(y.transmissionMap.channel),thicknessMapUv:de&&g(y.thicknessMap.channel),alphaMapUv:Ee&&g(y.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(ce||K),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!S.attributes.uv&&(ne||Ee),fog:!!A,useFog:y.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:p,skinning:D.isSkinnedMesh===!0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:X,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:cn,decodeVideoTexture:ne&&y.map.isVideoTexture===!0&&lt.getTransfer(y.map.colorSpace)===mt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===fn,flipSided:y.side===Xt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Tt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&y.extensions.multiDraw===!0||pe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it}function _(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let z in y.defines)M.push(z),M.push(y.defines[z]);return y.isRawShaderMaterial===!1&&(v(M,y),b(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function v(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function b(y,M){s.disableAll(),M.supportsVertexTextures&&s.enable(0),M.instancing&&s.enable(1),M.instancingColor&&s.enable(2),M.instancingMorph&&s.enable(3),M.matcap&&s.enable(4),M.envMap&&s.enable(5),M.normalMapObjectSpace&&s.enable(6),M.normalMapTangentSpace&&s.enable(7),M.clearcoat&&s.enable(8),M.iridescence&&s.enable(9),M.alphaTest&&s.enable(10),M.vertexColors&&s.enable(11),M.vertexAlphas&&s.enable(12),M.vertexUv1s&&s.enable(13),M.vertexUv2s&&s.enable(14),M.vertexUv3s&&s.enable(15),M.vertexTangents&&s.enable(16),M.anisotropy&&s.enable(17),M.alphaHash&&s.enable(18),M.batching&&s.enable(19),M.dispersion&&s.enable(20),M.batchingColor&&s.enable(21),y.push(s.mask),s.disableAll(),M.fog&&s.enable(0),M.useFog&&s.enable(1),M.flatShading&&s.enable(2),M.logarithmicDepthBuffer&&s.enable(3),M.reverseDepthBuffer&&s.enable(4),M.skinning&&s.enable(5),M.morphTargets&&s.enable(6),M.morphNormals&&s.enable(7),M.morphColors&&s.enable(8),M.premultipliedAlpha&&s.enable(9),M.shadowMapEnabled&&s.enable(10),M.doubleSided&&s.enable(11),M.flipSided&&s.enable(12),M.useDepthPacking&&s.enable(13),M.dithering&&s.enable(14),M.transmission&&s.enable(15),M.sheen&&s.enable(16),M.opaque&&s.enable(17),M.pointsUvs&&s.enable(18),M.decodeVideoTexture&&s.enable(19),M.alphaToCoverage&&s.enable(20),y.push(s.mask)}function C(y){let M=x[y.type],z;if(M){let F=ri[M];z=bg.clone(F.uniforms)}else z=y.uniforms;return z}function w(y,M){let z;for(let F=0,D=u.length;F<D;F++){let A=u[F];if(A.cacheKey===M){z=A,++z.usedTimes;break}}return z===void 0&&(z=new C1(n,M,y,r),u.push(z)),z}function E(y){if(--y.usedTimes===0){let M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function R(y){l.remove(y)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:C,acquireProgram:w,releaseProgram:E,releaseShaderCache:R,programs:u,dispose:I}}function I1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let s=n.get(o);return s===void 0&&(s={},n.set(o,s)),s}function i(o){n.delete(o)}function a(o,s,l){n.get(o)[s]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:r}}function L1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function qp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Xp(){let n=[],e=0,t=[],i=[],a=[];function r(){e=0,t.length=0,i.length=0,a.length=0}function o(h,p,d,f,x,g){let m=n[e];return m===void 0?(m={id:h.id,object:h,geometry:p,material:d,groupOrder:f,renderOrder:h.renderOrder,z:x,group:g},n[e]=m):(m.id=h.id,m.object=h,m.geometry=p,m.material=d,m.groupOrder=f,m.renderOrder=h.renderOrder,m.z=x,m.group=g),e++,m}function s(h,p,d,f,x,g){let m=o(h,p,d,f,x,g);d.transmission>0?i.push(m):d.transparent===!0?a.push(m):t.push(m)}function l(h,p,d,f,x,g){let m=o(h,p,d,f,x,g);d.transmission>0?i.unshift(m):d.transparent===!0?a.unshift(m):t.unshift(m)}function c(h,p){t.length>1&&t.sort(h||L1),i.length>1&&i.sort(p||qp),a.length>1&&a.sort(p||qp)}function u(){for(let h=e,p=n.length;h<p;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:s,unshift:l,finish:u,sort:c}}function D1(){let n=new WeakMap;function e(i,a){let r=n.get(i),o;return r===void 0?(o=new Xp,n.set(i,[o])):a>=r.length?(o=new Xp,r.push(o)):o=r[a],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function U1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Qe};break;case"SpotLight":t={position:new H,direction:new H,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function N1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var z1=0;function F1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function O1(n){let e=new U1,t=N1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);let a=new H,r=new Ne,o=new Ne;function s(c){let u=0,h=0,p=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let d=0,f=0,x=0,g=0,m=0,_=0,v=0,b=0,C=0,w=0,E=0;c.sort(F1);for(let I=0,y=c.length;I<y;I++){let M=c[I],z=M.color,F=M.intensity,D=M.distance,A=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)u+=z.r*F,h+=z.g*F,p+=z.b*F;else if(M.isLightProbe){for(let S=0;S<9;S++)i.probe[S].addScaledVector(M.sh.coefficients[S],F);E++}else if(M.isDirectionalLight){let S=e.get(M);if(S.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let U=M.shadow,B=t.get(M);B.shadowIntensity=U.intensity,B.shadowBias=U.bias,B.shadowNormalBias=U.normalBias,B.shadowRadius=U.radius,B.shadowMapSize=U.mapSize,i.directionalShadow[d]=B,i.directionalShadowMap[d]=A,i.directionalShadowMatrix[d]=M.shadow.matrix,_++}i.directional[d]=S,d++}else if(M.isSpotLight){let S=e.get(M);S.position.setFromMatrixPosition(M.matrixWorld),S.color.copy(z).multiplyScalar(F),S.distance=D,S.coneCos=Math.cos(M.angle),S.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),S.decay=M.decay,i.spot[x]=S;let U=M.shadow;if(M.map&&(i.spotLightMap[C]=M.map,C++,U.updateMatrices(M),M.castShadow&&w++),i.spotLightMatrix[x]=U.matrix,M.castShadow){let B=t.get(M);B.shadowIntensity=U.intensity,B.shadowBias=U.bias,B.shadowNormalBias=U.normalBias,B.shadowRadius=U.radius,B.shadowMapSize=U.mapSize,i.spotShadow[x]=B,i.spotShadowMap[x]=A,b++}x++}else if(M.isRectAreaLight){let S=e.get(M);S.color.copy(z).multiplyScalar(F),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),i.rectArea[g]=S,g++}else if(M.isPointLight){let S=e.get(M);if(S.color.copy(M.color).multiplyScalar(M.intensity),S.distance=M.distance,S.decay=M.decay,M.castShadow){let U=M.shadow,B=t.get(M);B.shadowIntensity=U.intensity,B.shadowBias=U.bias,B.shadowNormalBias=U.normalBias,B.shadowRadius=U.radius,B.shadowMapSize=U.mapSize,B.shadowCameraNear=U.camera.near,B.shadowCameraFar=U.camera.far,i.pointShadow[f]=B,i.pointShadowMap[f]=A,i.pointShadowMatrix[f]=M.shadow.matrix,v++}i.point[f]=S,f++}else if(M.isHemisphereLight){let S=e.get(M);S.skyColor.copy(M.color).multiplyScalar(F),S.groundColor.copy(M.groundColor).multiplyScalar(F),i.hemi[m]=S,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=p;let R=i.hash;(R.directionalLength!==d||R.pointLength!==f||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==m||R.numDirectionalShadows!==_||R.numPointShadows!==v||R.numSpotShadows!==b||R.numSpotMaps!==C||R.numLightProbes!==E)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=f,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=b+C-w,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=E,R.directionalLength=d,R.pointLength=f,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=m,R.numDirectionalShadows=_,R.numPointShadows=v,R.numSpotShadows=b,R.numSpotMaps=C,R.numLightProbes=E,i.version=z1++)}function l(c,u){let h=0,p=0,d=0,f=0,x=0,g=u.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let v=c[m];if(v.isDirectionalLight){let b=i.directional[h];b.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(g),h++}else if(v.isSpotLight){let b=i.spot[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let b=i.rectArea[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),f++}else if(v.isPointLight){let b=i.point[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),p++}else if(v.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),x++}}}return{setup:s,setupView:l,state:i}}function jp(n){let e=new O1(n),t=[],i=[];function a(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function s(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:c,setupLights:s,setupLightsView:l,pushLight:r,pushShadow:o}}function B1(n){let e=new WeakMap;function t(a,r=0){let o=e.get(a),s;return o===void 0?(s=new jp(n),e.set(a,[s])):r>=o.length?(s=new jp(n),o.push(s)):s=o[r],s}function i(){e=new WeakMap}return{get:t,dispose:i}}var ku=class extends Sa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=q0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vu=class extends Sa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},k1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V1=`uniform sampler2D shadow_pass;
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
}`;function H1(n,e,t){let i=new bs,a=new ve,r=new ve,o=new dt,s=new ku({depthPacking:X0}),l=new Vu,c={},u=t.maxTextureSize,h={[Yi]:Xt,[Xt]:Yi,[fn]:fn},p=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:k1,fragmentShader:V1}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let f=new wt;f.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xe(f,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nf;let m=this.type;this.render=function(w,E,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let I=n.getRenderTarget(),y=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Xi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let F=m!==bi&&this.type===bi,D=m===bi&&this.type!==bi;for(let A=0,S=w.length;A<S;A++){let U=w[A],B=U.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;a.copy(B.mapSize);let k=B.getFrameExtents();if(a.multiply(k),r.copy(B.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(r.x=Math.floor(u/k.x),a.x=r.x*k.x,B.mapSize.x=r.x),a.y>u&&(r.y=Math.floor(u/k.y),a.y=r.y*k.y,B.mapSize.y=r.y)),B.map===null||F===!0||D===!0){let P=this.type!==bi?{minFilter:Nn,magFilter:Nn}:{};B.map!==null&&B.map.dispose(),B.map=new Ei(a.x,a.y,P),B.map.texture.name=U.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let q=B.getViewportCount();for(let P=0;P<q;P++){let V=B.getViewport(P);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),z.viewport(o),B.updateMatrices(U,P),i=B.getFrustum(),b(E,R,B.camera,U,this.type)}B.isPointLightShadow!==!0&&this.type===bi&&_(B,R),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(I,y,M)};function _(w,E){let R=e.update(x);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ei(a.x,a.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(E,null,R,p,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(E,null,R,d,x,null)}function v(w,E,R,I){let y=null,M=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(M!==void 0)y=M;else if(y=R.isPointLight===!0?l:s,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let z=y.uuid,F=E.uuid,D=c[z];D===void 0&&(D={},c[z]=D);let A=D[F];A===void 0&&(A=y.clone(),D[F]=A,E.addEventListener("dispose",C)),y=A}if(y.visible=E.visible,y.wireframe=E.wireframe,I===bi?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:h[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let z=n.properties.get(y);z.light=R}return y}function b(w,E,R,I,y){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===bi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let F=e.update(w),D=w.material;if(Array.isArray(D)){let A=F.groups;for(let S=0,U=A.length;S<U;S++){let B=A[S],k=D[B.materialIndex];if(k&&k.visible){let q=v(w,k,I,y);w.onBeforeShadow(n,w,E,R,F,q,B),n.renderBufferDirect(R,null,F,q,w,B),w.onAfterShadow(n,w,E,R,F,q,B)}}}else if(D.visible){let A=v(w,D,I,y);w.onBeforeShadow(n,w,E,R,F,A,null),n.renderBufferDirect(R,null,F,A,w,null),w.onAfterShadow(n,w,E,R,F,A,null)}}let z=w.children;for(let F=0,D=z.length;F<D;F++)b(z[F],E,R,I,y)}function C(w){w.target.removeEventListener("dispose",C);for(let R in c){let I=c[R],y=w.target.uuid;y in I&&(I[y].dispose(),delete I[y])}}}var G1={[Gc]:Wc,[qc]:Yc,[Xc]:Zc,[fr]:jc,[Wc]:Gc,[Yc]:qc,[Zc]:Xc,[jc]:fr};function W1(n){function e(){let Y=!1,Te=new dt,de=null,me=new dt(0,0,0,0);return{setMask:function(Ee){de!==Ee&&!Y&&(n.colorMask(Ee,Ee,Ee,Ee),de=Ee)},setLocked:function(Ee){Y=Ee},setClear:function(Ee,Ce,et,Tt,cn){cn===!0&&(Ee*=Tt,Ce*=Tt,et*=Tt),Te.set(Ee,Ce,et,Tt),me.equals(Te)===!1&&(n.clearColor(Ee,Ce,et,Tt),me.copy(Te))},reset:function(){Y=!1,de=null,me.set(-1,0,0,0)}}}function t(){let Y=!1,Te=!1,de=null,me=null,Ee=null;return{setReversed:function(Ce){Te=Ce},setTest:function(Ce){Ce?se(n.DEPTH_TEST):ee(n.DEPTH_TEST)},setMask:function(Ce){de!==Ce&&!Y&&(n.depthMask(Ce),de=Ce)},setFunc:function(Ce){if(Te&&(Ce=G1[Ce]),me!==Ce){switch(Ce){case Gc:n.depthFunc(n.NEVER);break;case Wc:n.depthFunc(n.ALWAYS);break;case qc:n.depthFunc(n.LESS);break;case fr:n.depthFunc(n.LEQUAL);break;case Xc:n.depthFunc(n.EQUAL);break;case jc:n.depthFunc(n.GEQUAL);break;case Yc:n.depthFunc(n.GREATER);break;case Zc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=Ce}},setLocked:function(Ce){Y=Ce},setClear:function(Ce){Ee!==Ce&&(n.clearDepth(Ce),Ee=Ce)},reset:function(){Y=!1,de=null,me=null,Ee=null}}}function i(){let Y=!1,Te=null,de=null,me=null,Ee=null,Ce=null,et=null,Tt=null,cn=null;return{setTest:function(it){Y||(it?se(n.STENCIL_TEST):ee(n.STENCIL_TEST))},setMask:function(it){Te!==it&&!Y&&(n.stencilMask(it),Te=it)},setFunc:function(it,un,hi){(de!==it||me!==un||Ee!==hi)&&(n.stencilFunc(it,un,hi),de=it,me=un,Ee=hi)},setOp:function(it,un,hi){(Ce!==it||et!==un||Tt!==hi)&&(n.stencilOp(it,un,hi),Ce=it,et=un,Tt=hi)},setLocked:function(it){Y=it},setClear:function(it){cn!==it&&(n.clearStencil(it),cn=it)},reset:function(){Y=!1,Te=null,de=null,me=null,Ee=null,Ce=null,et=null,Tt=null,cn=null}}}let a=new e,r=new t,o=new i,s=new WeakMap,l=new WeakMap,c={},u={},h=new WeakMap,p=[],d=null,f=!1,x=null,g=null,m=null,_=null,v=null,b=null,C=null,w=new Qe(0,0,0),E=0,R=!1,I=null,y=null,M=null,z=null,F=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,S=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(S=parseFloat(/^WebGL (\d)/.exec(U)[1]),A=S>=1):U.indexOf("OpenGL ES")!==-1&&(S=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),A=S>=2);let B=null,k={},q=n.getParameter(n.SCISSOR_BOX),P=n.getParameter(n.VIEWPORT),V=new dt().fromArray(q),X=new dt().fromArray(P);function G(Y,Te,de,me){let Ee=new Uint8Array(4),Ce=n.createTexture();n.bindTexture(Y,Ce),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let et=0;et<de;et++)Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?n.texImage3D(Te,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(Te+et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return Ce}let j={};j[n.TEXTURE_2D]=G(n.TEXTURE_2D,n.TEXTURE_2D,1),j[n.TEXTURE_CUBE_MAP]=G(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[n.TEXTURE_2D_ARRAY]=G(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),j[n.TEXTURE_3D]=G(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),se(n.DEPTH_TEST),r.setFunc(fr),Q(!1),te(Qh),se(n.CULL_FACE),L(Xi);function se(Y){c[Y]!==!0&&(n.enable(Y),c[Y]=!0)}function ee(Y){c[Y]!==!1&&(n.disable(Y),c[Y]=!1)}function le(Y,Te){return u[Y]!==Te?(n.bindFramebuffer(Y,Te),u[Y]=Te,Y===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Te),Y===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Te),!0):!1}function fe(Y,Te){let de=p,me=!1;if(Y){de=h.get(Te),de===void 0&&(de=[],h.set(Te,de));let Ee=Y.textures;if(de.length!==Ee.length||de[0]!==n.COLOR_ATTACHMENT0){for(let Ce=0,et=Ee.length;Ce<et;Ce++)de[Ce]=n.COLOR_ATTACHMENT0+Ce;de.length=Ee.length,me=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,me=!0);me&&n.drawBuffers(de)}function pe(Y){return d!==Y?(n.useProgram(Y),d=Y,!0):!1}let ne={[ga]:n.FUNC_ADD,[v0]:n.FUNC_SUBTRACT,[b0]:n.FUNC_REVERSE_SUBTRACT};ne[_0]=n.MIN,ne[M0]=n.MAX;let W={[S0]:n.ZERO,[w0]:n.ONE,[E0]:n.SRC_COLOR,[Vc]:n.SRC_ALPHA,[I0]:n.SRC_ALPHA_SATURATE,[R0]:n.DST_COLOR,[T0]:n.DST_ALPHA,[A0]:n.ONE_MINUS_SRC_COLOR,[Hc]:n.ONE_MINUS_SRC_ALPHA,[P0]:n.ONE_MINUS_DST_COLOR,[C0]:n.ONE_MINUS_DST_ALPHA,[L0]:n.CONSTANT_COLOR,[D0]:n.ONE_MINUS_CONSTANT_COLOR,[U0]:n.CONSTANT_ALPHA,[N0]:n.ONE_MINUS_CONSTANT_ALPHA};function L(Y,Te,de,me,Ee,Ce,et,Tt,cn,it){if(Y===Xi){f===!0&&(ee(n.BLEND),f=!1);return}if(f===!1&&(se(n.BLEND),f=!0),Y!==y0){if(Y!==x||it!==R){if((g!==ga||v!==ga)&&(n.blendEquation(n.FUNC_ADD),g=ga,v=ga),it)switch(Y){case ur:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ep:n.blendFunc(n.ONE,n.ONE);break;case tp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case np:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ep:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case tp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case np:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}m=null,_=null,b=null,C=null,w.set(0,0,0),E=0,x=Y,R=it}return}Ee=Ee||Te,Ce=Ce||de,et=et||me,(Te!==g||Ee!==v)&&(n.blendEquationSeparate(ne[Te],ne[Ee]),g=Te,v=Ee),(de!==m||me!==_||Ce!==b||et!==C)&&(n.blendFuncSeparate(W[de],W[me],W[Ce],W[et]),m=de,_=me,b=Ce,C=et),(Tt.equals(w)===!1||cn!==E)&&(n.blendColor(Tt.r,Tt.g,Tt.b,cn),w.copy(Tt),E=cn),x=Y,R=!1}function Z(Y,Te){Y.side===fn?ee(n.CULL_FACE):se(n.CULL_FACE);let de=Y.side===Xt;Te&&(de=!de),Q(de),Y.blending===ur&&Y.transparent===!1?L(Xi):L(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),r.setFunc(Y.depthFunc),r.setTest(Y.depthTest),r.setMask(Y.depthWrite),a.setMask(Y.colorWrite);let me=Y.stencilWrite;o.setTest(me),me&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),ye(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(Y){I!==Y&&(Y?n.frontFace(n.CW):n.frontFace(n.CCW),I=Y)}function te(Y){Y!==g0?(se(n.CULL_FACE),Y!==y&&(Y===Qh?n.cullFace(n.BACK):Y===x0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ee(n.CULL_FACE),y=Y}function ce(Y){Y!==M&&(A&&n.lineWidth(Y),M=Y)}function ye(Y,Te,de){Y?(se(n.POLYGON_OFFSET_FILL),(z!==Te||F!==de)&&(n.polygonOffset(Te,de),z=Te,F=de)):ee(n.POLYGON_OFFSET_FILL)}function re(Y){Y?se(n.SCISSOR_TEST):ee(n.SCISSOR_TEST)}function O(Y){Y===void 0&&(Y=n.TEXTURE0+D-1),B!==Y&&(n.activeTexture(Y),B=Y)}function T(Y,Te,de){de===void 0&&(B===null?de=n.TEXTURE0+D-1:de=B);let me=k[de];me===void 0&&(me={type:void 0,texture:void 0},k[de]=me),(me.type!==Y||me.texture!==Te)&&(B!==de&&(n.activeTexture(de),B=de),n.bindTexture(Y,Te||j[Y]),me.type=Y,me.texture=Te)}function K(){let Y=k[B];Y!==void 0&&Y.type!==void 0&&(n.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function oe(){try{n.compressedTexImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function he(){try{n.compressedTexImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ue(){try{n.texSubImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function we(){try{n.texSubImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Me(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Re(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function $e(){try{n.texStorage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ge(){try{n.texStorage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Pe(){try{n.texImage2D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ve(){try{n.texImage3D.apply(n,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function He(Y){V.equals(Y)===!1&&(n.scissor(Y.x,Y.y,Y.z,Y.w),V.copy(Y))}function Ie(Y){X.equals(Y)===!1&&(n.viewport(Y.x,Y.y,Y.z,Y.w),X.copy(Y))}function Ke(Y,Te){let de=l.get(Te);de===void 0&&(de=new WeakMap,l.set(Te,de));let me=de.get(Y);me===void 0&&(me=n.getUniformBlockIndex(Te,Y.name),de.set(Y,me))}function We(Y,Te){let me=l.get(Te).get(Y);s.get(Te)!==me&&(n.uniformBlockBinding(Te,me,Y.__bindingPointIndex),s.set(Te,me))}function pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},B=null,k={},u={},h=new WeakMap,p=[],d=null,f=!1,x=null,g=null,m=null,_=null,v=null,b=null,C=null,w=new Qe(0,0,0),E=0,R=!1,I=null,y=null,M=null,z=null,F=null,V.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:se,disable:ee,bindFramebuffer:le,drawBuffers:fe,useProgram:pe,setBlending:L,setMaterial:Z,setFlipSided:Q,setCullFace:te,setLineWidth:ce,setPolygonOffset:ye,setScissorTest:re,activeTexture:O,bindTexture:T,unbindTexture:K,compressedTexImage2D:oe,compressedTexImage3D:he,texImage2D:Pe,texImage3D:Ve,updateUBOMapping:Ke,uniformBlockBinding:We,texStorage2D:$e,texStorage3D:ge,texSubImage2D:ue,texSubImage3D:we,compressedTexSubImage2D:Me,compressedTexSubImage3D:Re,scissor:He,viewport:Ie,reset:pt}}function Yp(n,e,t,i){let a=q1(i);switch(t){case cf:return n*e;case df:return n*e;case hf:return n*e*2;case pf:return n*e/a.components*a.byteLength;case gd:return n*e/a.components*a.byteLength;case ff:return n*e*2/a.components*a.byteLength;case xd:return n*e*2/a.components*a.byteLength;case uf:return n*e*3/a.components*a.byteLength;case $n:return n*e*4/a.components*a.byteLength;case yd:return n*e*4/a.components*a.byteLength;case Do:case Uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case No:case zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tu:case iu:return Math.max(n,16)*Math.max(e,8)/4;case eu:case nu:return Math.max(n,8)*Math.max(e,8)/2;case au:case ru:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case su:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ou:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case lu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case cu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case uu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case du:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case hu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case pu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case fu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case mu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case gu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case xu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case yu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case vu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case bu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Fo:case _u:case Mu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case mf:case Su:return Math.ceil(n/4)*Math.ceil(e/4)*8;case wu:case Eu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function q1(n){switch(n){case wi:case sf:return{byteLength:1,components:1};case ys:case of:case Ts:return{byteLength:2,components:1};case fd:case md:return{byteLength:2,components:4};case Ma:case pd:case Mi:return{byteLength:4,components:1};case lf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function X1(n,e,t,i,a,r,o){let s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,u=new WeakMap,h,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(O,T){return d?new OffscreenCanvas(O,T):Wo("canvas")}function x(O,T,K){let oe=1,he=re(O);if((he.width>K||he.height>K)&&(oe=K/Math.max(he.width,he.height)),oe<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let ue=Math.floor(oe*he.width),we=Math.floor(oe*he.height);h===void 0&&(h=f(ue,we));let Me=T?f(ue,we):h;return Me.width=ue,Me.height=we,Me.getContext("2d").drawImage(O,0,0,ue,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+ue+"x"+we+")."),Me}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),O;return O}function g(O){return O.generateMipmaps&&O.minFilter!==Nn&&O.minFilter!==Jn}function m(O){n.generateMipmap(O)}function _(O,T,K,oe,he=!1){if(O!==null){if(n[O]!==void 0)return n[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ue=T;if(T===n.RED&&(K===n.FLOAT&&(ue=n.R32F),K===n.HALF_FLOAT&&(ue=n.R16F),K===n.UNSIGNED_BYTE&&(ue=n.R8)),T===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(ue=n.R8UI),K===n.UNSIGNED_SHORT&&(ue=n.R16UI),K===n.UNSIGNED_INT&&(ue=n.R32UI),K===n.BYTE&&(ue=n.R8I),K===n.SHORT&&(ue=n.R16I),K===n.INT&&(ue=n.R32I)),T===n.RG&&(K===n.FLOAT&&(ue=n.RG32F),K===n.HALF_FLOAT&&(ue=n.RG16F),K===n.UNSIGNED_BYTE&&(ue=n.RG8)),T===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(ue=n.RG8UI),K===n.UNSIGNED_SHORT&&(ue=n.RG16UI),K===n.UNSIGNED_INT&&(ue=n.RG32UI),K===n.BYTE&&(ue=n.RG8I),K===n.SHORT&&(ue=n.RG16I),K===n.INT&&(ue=n.RG32I)),T===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(ue=n.RGB8UI),K===n.UNSIGNED_SHORT&&(ue=n.RGB16UI),K===n.UNSIGNED_INT&&(ue=n.RGB32UI),K===n.BYTE&&(ue=n.RGB8I),K===n.SHORT&&(ue=n.RGB16I),K===n.INT&&(ue=n.RGB32I)),T===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(ue=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(ue=n.RGBA16UI),K===n.UNSIGNED_INT&&(ue=n.RGBA32UI),K===n.BYTE&&(ue=n.RGBA8I),K===n.SHORT&&(ue=n.RGBA16I),K===n.INT&&(ue=n.RGBA32I)),T===n.RGB&&K===n.UNSIGNED_INT_5_9_9_9_REV&&(ue=n.RGB9_E5),T===n.RGBA){let we=he?ko:lt.getTransfer(oe);K===n.FLOAT&&(ue=n.RGBA32F),K===n.HALF_FLOAT&&(ue=n.RGBA16F),K===n.UNSIGNED_BYTE&&(ue=we===mt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(ue=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(ue=n.RGB5_A1)}return(ue===n.R16F||ue===n.R32F||ue===n.RG16F||ue===n.RG32F||ue===n.RGBA16F||ue===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function v(O,T){let K;return O?T===null||T===Ma||T===xr?K=n.DEPTH24_STENCIL8:T===Mi?K=n.DEPTH32F_STENCIL8:T===ys&&(K=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ma||T===xr?K=n.DEPTH_COMPONENT24:T===Mi?K=n.DEPTH_COMPONENT32F:T===ys&&(K=n.DEPTH_COMPONENT16),K}function b(O,T){return g(O)===!0||O.isFramebufferTexture&&O.minFilter!==Nn&&O.minFilter!==Jn?Math.log2(Math.max(T.width,T.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?T.mipmaps.length:1}function C(O){let T=O.target;T.removeEventListener("dispose",C),E(T),T.isVideoTexture&&u.delete(T)}function w(O){let T=O.target;T.removeEventListener("dispose",w),I(T)}function E(O){let T=i.get(O);if(T.__webglInit===void 0)return;let K=O.source,oe=p.get(K);if(oe){let he=oe[T.__cacheKey];he.usedTimes--,he.usedTimes===0&&R(O),Object.keys(oe).length===0&&p.delete(K)}i.remove(O)}function R(O){let T=i.get(O);n.deleteTexture(T.__webglTexture);let K=O.source,oe=p.get(K);delete oe[T.__cacheKey],o.memory.textures--}function I(O){let T=i.get(O);if(O.depthTexture&&O.depthTexture.dispose(),O.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(T.__webglFramebuffer[oe]))for(let he=0;he<T.__webglFramebuffer[oe].length;he++)n.deleteFramebuffer(T.__webglFramebuffer[oe][he]);else n.deleteFramebuffer(T.__webglFramebuffer[oe]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[oe])}else{if(Array.isArray(T.__webglFramebuffer))for(let oe=0;oe<T.__webglFramebuffer.length;oe++)n.deleteFramebuffer(T.__webglFramebuffer[oe]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let oe=0;oe<T.__webglColorRenderbuffer.length;oe++)T.__webglColorRenderbuffer[oe]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[oe]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let K=O.textures;for(let oe=0,he=K.length;oe<he;oe++){let ue=i.get(K[oe]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),o.memory.textures--),i.remove(K[oe])}i.remove(O)}let y=0;function M(){y=0}function z(){let O=y;return O>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+a.maxTextures),y+=1,O}function F(O){let T=[];return T.push(O.wrapS),T.push(O.wrapT),T.push(O.wrapR||0),T.push(O.magFilter),T.push(O.minFilter),T.push(O.anisotropy),T.push(O.internalFormat),T.push(O.format),T.push(O.type),T.push(O.generateMipmaps),T.push(O.premultiplyAlpha),T.push(O.flipY),T.push(O.unpackAlignment),T.push(O.colorSpace),T.join()}function D(O,T){let K=i.get(O);if(O.isVideoTexture&&ce(O),O.isRenderTargetTexture===!1&&O.version>0&&K.__version!==O.version){let oe=O.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(K,O,T);return}}t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+T)}function A(O,T){let K=i.get(O);if(O.version>0&&K.__version!==O.version){X(K,O,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+T)}function S(O,T){let K=i.get(O);if(O.version>0&&K.__version!==O.version){X(K,O,T);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+T)}function U(O,T){let K=i.get(O);if(O.version>0&&K.__version!==O.version){G(K,O,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+T)}let B={[Kc]:n.REPEAT,[va]:n.CLAMP_TO_EDGE,[Qc]:n.MIRRORED_REPEAT},k={[Nn]:n.NEAREST,[W0]:n.NEAREST_MIPMAP_NEAREST,[oo]:n.NEAREST_MIPMAP_LINEAR,[Jn]:n.LINEAR,[rc]:n.LINEAR_MIPMAP_NEAREST,[ba]:n.LINEAR_MIPMAP_LINEAR},q={[Y0]:n.NEVER,[eg]:n.ALWAYS,[Z0]:n.LESS,[xf]:n.LEQUAL,[J0]:n.EQUAL,[Q0]:n.GEQUAL,[$0]:n.GREATER,[K0]:n.NOTEQUAL};function P(O,T){if(T.type===Mi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Jn||T.magFilter===rc||T.magFilter===oo||T.magFilter===ba||T.minFilter===Jn||T.minFilter===rc||T.minFilter===oo||T.minFilter===ba)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(O,n.TEXTURE_WRAP_S,B[T.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,B[T.wrapT]),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,B[T.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,k[T.magFilter]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,k[T.minFilter]),T.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,q[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Nn||T.minFilter!==oo&&T.minFilter!==ba||T.type===Mi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(O,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,a.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function V(O,T){let K=!1;O.__webglInit===void 0&&(O.__webglInit=!0,T.addEventListener("dispose",C));let oe=T.source,he=p.get(oe);he===void 0&&(he={},p.set(oe,he));let ue=F(T);if(ue!==O.__cacheKey){he[ue]===void 0&&(he[ue]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,K=!0),he[ue].usedTimes++;let we=he[O.__cacheKey];we!==void 0&&(he[O.__cacheKey].usedTimes--,we.usedTimes===0&&R(T)),O.__cacheKey=ue,O.__webglTexture=he[ue].texture}return K}function X(O,T,K){let oe=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(oe=n.TEXTURE_3D);let he=V(O,T),ue=T.source;t.bindTexture(oe,O.__webglTexture,n.TEXTURE0+K);let we=i.get(ue);if(ue.version!==we.__version||he===!0){t.activeTexture(n.TEXTURE0+K);let Me=lt.getPrimaries(lt.workingColorSpace),Re=T.colorSpace===qi?null:lt.getPrimaries(T.colorSpace),$e=T.colorSpace===qi||Me===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let ge=x(T.image,!1,a.maxTextureSize);ge=ye(T,ge);let Pe=r.convert(T.format,T.colorSpace),Ve=r.convert(T.type),He=_(T.internalFormat,Pe,Ve,T.colorSpace,T.isVideoTexture);P(oe,T);let Ie,Ke=T.mipmaps,We=T.isVideoTexture!==!0,pt=we.__version===void 0||he===!0,Y=ue.dataReady,Te=b(T,ge);if(T.isDepthTexture)He=v(T.format===yr,T.type),pt&&(We?t.texStorage2D(n.TEXTURE_2D,1,He,ge.width,ge.height):t.texImage2D(n.TEXTURE_2D,0,He,ge.width,ge.height,0,Pe,Ve,null));else if(T.isDataTexture)if(Ke.length>0){We&&pt&&t.texStorage2D(n.TEXTURE_2D,Te,He,Ke[0].width,Ke[0].height);for(let de=0,me=Ke.length;de<me;de++)Ie=Ke[de],We?Y&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,Ie.width,Ie.height,Pe,Ve,Ie.data):t.texImage2D(n.TEXTURE_2D,de,He,Ie.width,Ie.height,0,Pe,Ve,Ie.data);T.generateMipmaps=!1}else We?(pt&&t.texStorage2D(n.TEXTURE_2D,Te,He,ge.width,ge.height),Y&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge.width,ge.height,Pe,Ve,ge.data)):t.texImage2D(n.TEXTURE_2D,0,He,ge.width,ge.height,0,Pe,Ve,ge.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){We&&pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,He,Ke[0].width,Ke[0].height,ge.depth);for(let de=0,me=Ke.length;de<me;de++)if(Ie=Ke[de],T.format!==$n)if(Pe!==null)if(We){if(Y)if(T.layerUpdates.size>0){let Ee=Yp(Ie.width,Ie.height,T.format,T.type);for(let Ce of T.layerUpdates){let et=Ie.data.subarray(Ce*Ee/Ie.data.BYTES_PER_ELEMENT,(Ce+1)*Ee/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,Ce,Ie.width,Ie.height,1,Pe,et,0,0)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,Ie.width,Ie.height,ge.depth,Pe,Ie.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,He,Ie.width,Ie.height,ge.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?Y&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,Ie.width,Ie.height,ge.depth,Pe,Ve,Ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,He,Ie.width,Ie.height,ge.depth,0,Pe,Ve,Ie.data)}else{We&&pt&&t.texStorage2D(n.TEXTURE_2D,Te,He,Ke[0].width,Ke[0].height);for(let de=0,me=Ke.length;de<me;de++)Ie=Ke[de],T.format!==$n?Pe!==null?We?Y&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,Ie.width,Ie.height,Pe,Ie.data):t.compressedTexImage2D(n.TEXTURE_2D,de,He,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?Y&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,Ie.width,Ie.height,Pe,Ve,Ie.data):t.texImage2D(n.TEXTURE_2D,de,He,Ie.width,Ie.height,0,Pe,Ve,Ie.data)}else if(T.isDataArrayTexture)if(We){if(pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,He,ge.width,ge.height,ge.depth),Y)if(T.layerUpdates.size>0){let de=Yp(ge.width,ge.height,T.format,T.type);for(let me of T.layerUpdates){let Ee=ge.data.subarray(me*de/ge.data.BYTES_PER_ELEMENT,(me+1)*de/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,me,ge.width,ge.height,1,Pe,Ve,Ee)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Pe,Ve,ge.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,He,ge.width,ge.height,ge.depth,0,Pe,Ve,ge.data);else if(T.isData3DTexture)We?(pt&&t.texStorage3D(n.TEXTURE_3D,Te,He,ge.width,ge.height,ge.depth),Y&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Pe,Ve,ge.data)):t.texImage3D(n.TEXTURE_3D,0,He,ge.width,ge.height,ge.depth,0,Pe,Ve,ge.data);else if(T.isFramebufferTexture){if(pt)if(We)t.texStorage2D(n.TEXTURE_2D,Te,He,ge.width,ge.height);else{let de=ge.width,me=ge.height;for(let Ee=0;Ee<Te;Ee++)t.texImage2D(n.TEXTURE_2D,Ee,He,de,me,0,Pe,Ve,null),de>>=1,me>>=1}}else if(Ke.length>0){if(We&&pt){let de=re(Ke[0]);t.texStorage2D(n.TEXTURE_2D,Te,He,de.width,de.height)}for(let de=0,me=Ke.length;de<me;de++)Ie=Ke[de],We?Y&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,Pe,Ve,Ie):t.texImage2D(n.TEXTURE_2D,de,He,Pe,Ve,Ie);T.generateMipmaps=!1}else if(We){if(pt){let de=re(ge);t.texStorage2D(n.TEXTURE_2D,Te,He,de.width,de.height)}Y&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Pe,Ve,ge)}else t.texImage2D(n.TEXTURE_2D,0,He,Pe,Ve,ge);g(T)&&m(oe),we.__version=ue.version,T.onUpdate&&T.onUpdate(T)}O.__version=T.version}function G(O,T,K){if(T.image.length!==6)return;let oe=V(O,T),he=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+K);let ue=i.get(he);if(he.version!==ue.__version||oe===!0){t.activeTexture(n.TEXTURE0+K);let we=lt.getPrimaries(lt.workingColorSpace),Me=T.colorSpace===qi?null:lt.getPrimaries(T.colorSpace),Re=T.colorSpace===qi||we===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let $e=T.isCompressedTexture||T.image[0].isCompressedTexture,ge=T.image[0]&&T.image[0].isDataTexture,Pe=[];for(let me=0;me<6;me++)!$e&&!ge?Pe[me]=x(T.image[me],!0,a.maxCubemapSize):Pe[me]=ge?T.image[me].image:T.image[me],Pe[me]=ye(T,Pe[me]);let Ve=Pe[0],He=r.convert(T.format,T.colorSpace),Ie=r.convert(T.type),Ke=_(T.internalFormat,He,Ie,T.colorSpace),We=T.isVideoTexture!==!0,pt=ue.__version===void 0||oe===!0,Y=he.dataReady,Te=b(T,Ve);P(n.TEXTURE_CUBE_MAP,T);let de;if($e){We&&pt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Ke,Ve.width,Ve.height);for(let me=0;me<6;me++){de=Pe[me].mipmaps;for(let Ee=0;Ee<de.length;Ee++){let Ce=de[Ee];T.format!==$n?He!==null?We?Y&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ee,0,0,Ce.width,Ce.height,He,Ce.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ee,Ke,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ee,0,0,Ce.width,Ce.height,He,Ie,Ce.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ee,Ke,Ce.width,Ce.height,0,He,Ie,Ce.data)}}}else{if(de=T.mipmaps,We&&pt){de.length>0&&Te++;let me=re(Pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,Ke,me.width,me.height)}for(let me=0;me<6;me++)if(ge){We?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Pe[me].width,Pe[me].height,He,Ie,Pe[me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Ke,Pe[me].width,Pe[me].height,0,He,Ie,Pe[me].data);for(let Ee=0;Ee<de.length;Ee++){let et=de[Ee].image[me].image;We?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ee+1,0,0,et.width,et.height,He,Ie,et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ee+1,Ke,et.width,et.height,0,He,Ie,et.data)}}else{We?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,He,Ie,Pe[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Ke,He,Ie,Pe[me]);for(let Ee=0;Ee<de.length;Ee++){let Ce=de[Ee];We?Y&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ee+1,0,0,He,Ie,Ce.image[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ee+1,Ke,He,Ie,Ce.image[me])}}}g(T)&&m(n.TEXTURE_CUBE_MAP),ue.__version=he.version,T.onUpdate&&T.onUpdate(T)}O.__version=T.version}function j(O,T,K,oe,he,ue){let we=r.convert(K.format,K.colorSpace),Me=r.convert(K.type),Re=_(K.internalFormat,we,Me,K.colorSpace);if(!i.get(T).__hasExternalTextures){let ge=Math.max(1,T.width>>ue),Pe=Math.max(1,T.height>>ue);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,ue,Re,ge,Pe,T.depth,0,we,Me,null):t.texImage2D(he,ue,Re,ge,Pe,0,we,Me,null)}t.bindFramebuffer(n.FRAMEBUFFER,O),te(T)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,he,i.get(K).__webglTexture,0,Q(T)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,he,i.get(K).__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(O,T,K){if(n.bindRenderbuffer(n.RENDERBUFFER,O),T.depthBuffer){let oe=T.depthTexture,he=oe&&oe.isDepthTexture?oe.type:null,ue=v(T.stencilBuffer,he),we=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=Q(T);te(T)?s.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me,ue,T.width,T.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,ue,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ue,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,O)}else{let oe=T.textures;for(let he=0;he<oe.length;he++){let ue=oe[he],we=r.convert(ue.format,ue.colorSpace),Me=r.convert(ue.type),Re=_(ue.internalFormat,we,Me,ue.colorSpace),$e=Q(T);K&&te(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,$e,Re,T.width,T.height):te(T)?s.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$e,Re,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Re,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ee(O,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,O),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(T.depthTexture).__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),D(T.depthTexture,0);let oe=i.get(T.depthTexture).__webglTexture,he=Q(T);if(T.depthTexture.format===dr)te(T)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0);else if(T.depthTexture.format===yr)te(T)?s.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function le(O){let T=i.get(O),K=O.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==O.depthTexture){let oe=O.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),oe){let he=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,oe.removeEventListener("dispose",he)};oe.addEventListener("dispose",he),T.__depthDisposeCallback=he}T.__boundDepthTexture=oe}if(O.depthTexture&&!T.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");ee(T.__webglFramebuffer,O)}else if(K){T.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[oe]),T.__webglDepthbuffer[oe]===void 0)T.__webglDepthbuffer[oe]=n.createRenderbuffer(),se(T.__webglDepthbuffer[oe],O,!1);else{let he=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=T.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,ue)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),se(T.__webglDepthbuffer,O,!1);else{let oe=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(O,T,K){let oe=i.get(O);T!==void 0&&j(oe.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&le(O)}function pe(O){let T=O.texture,K=i.get(O),oe=i.get(T);O.addEventListener("dispose",w);let he=O.textures,ue=O.isWebGLCubeRenderTarget===!0,we=he.length>1;if(we||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=T.version,o.memory.textures++),ue){K.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(T.mipmaps&&T.mipmaps.length>0){K.__webglFramebuffer[Me]=[];for(let Re=0;Re<T.mipmaps.length;Re++)K.__webglFramebuffer[Me][Re]=n.createFramebuffer()}else K.__webglFramebuffer[Me]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){K.__webglFramebuffer=[];for(let Me=0;Me<T.mipmaps.length;Me++)K.__webglFramebuffer[Me]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(we)for(let Me=0,Re=he.length;Me<Re;Me++){let $e=i.get(he[Me]);$e.__webglTexture===void 0&&($e.__webglTexture=n.createTexture(),o.memory.textures++)}if(O.samples>0&&te(O)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Me=0;Me<he.length;Me++){let Re=he[Me];K.__webglColorRenderbuffer[Me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[Me]);let $e=r.convert(Re.format,Re.colorSpace),ge=r.convert(Re.type),Pe=_(Re.internalFormat,$e,ge,Re.colorSpace,O.isXRRenderTarget===!0),Ve=Q(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,Pe,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,K.__webglColorRenderbuffer[Me])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),se(K.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ue){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),P(n.TEXTURE_CUBE_MAP,T);for(let Me=0;Me<6;Me++)if(T.mipmaps&&T.mipmaps.length>0)for(let Re=0;Re<T.mipmaps.length;Re++)j(K.__webglFramebuffer[Me][Re],O,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Re);else j(K.__webglFramebuffer[Me],O,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);g(T)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let Me=0,Re=he.length;Me<Re;Me++){let $e=he[Me],ge=i.get($e);t.bindTexture(n.TEXTURE_2D,ge.__webglTexture),P(n.TEXTURE_2D,$e),j(K.__webglFramebuffer,O,$e,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,0),g($e)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let Me=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Me=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,oe.__webglTexture),P(Me,T),T.mipmaps&&T.mipmaps.length>0)for(let Re=0;Re<T.mipmaps.length;Re++)j(K.__webglFramebuffer[Re],O,T,n.COLOR_ATTACHMENT0,Me,Re);else j(K.__webglFramebuffer,O,T,n.COLOR_ATTACHMENT0,Me,0);g(T)&&m(Me),t.unbindTexture()}O.depthBuffer&&le(O)}function ne(O){let T=O.textures;for(let K=0,oe=T.length;K<oe;K++){let he=T[K];if(g(he)){let ue=O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,we=i.get(he).__webglTexture;t.bindTexture(ue,we),m(ue),t.unbindTexture()}}}let W=[],L=[];function Z(O){if(O.samples>0){if(te(O)===!1){let T=O.textures,K=O.width,oe=O.height,he=n.COLOR_BUFFER_BIT,ue=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(O),Me=T.length>1;if(Me)for(let Re=0;Re<T.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Re=0;Re<T.length;Re++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),Me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[Re]);let $e=i.get(T[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$e,0)}n.blitFramebuffer(0,0,K,oe,0,0,K,oe,he,n.NEAREST),l===!0&&(W.length=0,L.length=0,W.push(n.COLOR_ATTACHMENT0+Re),O.depthBuffer&&O.resolveDepthBuffer===!1&&(W.push(ue),L.push(ue),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,W))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Me)for(let Re=0;Re<T.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,we.__webglColorRenderbuffer[Re]);let $e=i.get(T[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,$e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){let T=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Q(O){return Math.min(a.maxSamples,O.samples)}function te(O){let T=i.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ce(O){let T=o.render.frame;u.get(O)!==T&&(u.set(O,T),O.update())}function ye(O,T){let K=O.colorSpace,oe=O.format,he=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||K!==Ji&&K!==qi&&(lt.getTransfer(K)===mt?(oe!==$n||he!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),T}function re(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=M,this.setTexture2D=D,this.setTexture2DArray=A,this.setTexture3D=S,this.setTextureCube=U,this.rebindTextures=fe,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=j,this.useMultisampledRTT=te}function j1(n,e){function t(i,a=qi){let r,o=lt.getTransfer(a);if(i===wi)return n.UNSIGNED_BYTE;if(i===fd)return n.UNSIGNED_SHORT_4_4_4_4;if(i===md)return n.UNSIGNED_SHORT_5_5_5_1;if(i===lf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===sf)return n.BYTE;if(i===of)return n.SHORT;if(i===ys)return n.UNSIGNED_SHORT;if(i===pd)return n.INT;if(i===Ma)return n.UNSIGNED_INT;if(i===Mi)return n.FLOAT;if(i===Ts)return n.HALF_FLOAT;if(i===cf)return n.ALPHA;if(i===uf)return n.RGB;if(i===$n)return n.RGBA;if(i===df)return n.LUMINANCE;if(i===hf)return n.LUMINANCE_ALPHA;if(i===dr)return n.DEPTH_COMPONENT;if(i===yr)return n.DEPTH_STENCIL;if(i===pf)return n.RED;if(i===gd)return n.RED_INTEGER;if(i===ff)return n.RG;if(i===xd)return n.RG_INTEGER;if(i===yd)return n.RGBA_INTEGER;if(i===Do||i===Uo||i===No||i===zo)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Do)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Do)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===No)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eu||i===tu||i===nu||i===iu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===eu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===iu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===au||i===ru||i===su)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===au||i===ru)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===su)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ou||i===lu||i===cu||i===uu||i===du||i===hu||i===pu||i===fu||i===mu||i===gu||i===xu||i===yu||i===vu||i===bu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ou)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===lu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===cu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===uu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===du)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===fu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===bu)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fo||i===_u||i===Mu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Fo)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_u)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mf||i===Su||i===wu||i===Eu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Su)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Eu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Hu=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},St=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},Y1={type:"move"},ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,r=null,o=null,s=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=u.position.distanceTo(h.position),d=.02,f=.005;c.inputState.pinching&&p>d+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));s!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&r!==null&&(a=r),a!==null&&(s.matrix.fromArray(a.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,a.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(a.linearVelocity)):s.hasLinearVelocity=!1,a.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(a.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Y1)))}return s!==null&&(s.visible=a!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new St;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Z1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J1=`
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

}`,Gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let a=new En,r=e.properties.get(a);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new oi({vertexShader:Z1,fragmentShader:J1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new An(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wu=class extends Zi{constructor(e,t){super();let i=this,a=null,r=1,o=null,s="local-floor",l=1,c=null,u=null,h=null,p=null,d=null,f=null,x=new Gu,g=t.getContextAttributes(),m=null,_=null,v=[],b=[],C=new ve,w=null,E=new pn;E.layers.enable(1),E.viewport=new dt;let R=new pn;R.layers.enable(2),R.viewport=new dt;let I=[E,R],y=new Hu;y.layers.enable(1),y.layers.enable(2);let M=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let j=v[G];return j===void 0&&(j=new ms,v[G]=j),j.getTargetRaySpace()},this.getControllerGrip=function(G){let j=v[G];return j===void 0&&(j=new ms,v[G]=j),j.getGripSpace()},this.getHand=function(G){let j=v[G];return j===void 0&&(j=new ms,v[G]=j),j.getHandSpace()};function F(G){let j=b.indexOf(G.inputSource);if(j===-1)return;let se=v[j];se!==void 0&&(se.update(G.inputSource,G.frame,c||o),se.dispatchEvent({type:G.type,data:G.inputSource}))}function D(){a.removeEventListener("select",F),a.removeEventListener("selectstart",F),a.removeEventListener("selectend",F),a.removeEventListener("squeeze",F),a.removeEventListener("squeezestart",F),a.removeEventListener("squeezeend",F),a.removeEventListener("end",D),a.removeEventListener("inputsourceschange",A);for(let G=0;G<v.length;G++){let j=b[G];j!==null&&(b[G]=null,v[G].disconnect(j))}M=null,z=null,x.reset(),e.setRenderTarget(m),d=null,p=null,h=null,a=null,_=null,X.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){s=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return h},this.getFrame=function(){return f},this.getSession=function(){return a},this.setSession=async function(G){if(a=G,a!==null){if(m=e.getRenderTarget(),a.addEventListener("select",F),a.addEventListener("selectstart",F),a.addEventListener("selectend",F),a.addEventListener("squeeze",F),a.addEventListener("squeezestart",F),a.addEventListener("squeezeend",F),a.addEventListener("end",D),a.addEventListener("inputsourceschange",A),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),a.renderState.layers===void 0){let j={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(a,t,j),a.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ei(d.framebufferWidth,d.framebufferHeight,{format:$n,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let j=null,se=null,ee=null;g.depth&&(ee=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=g.stencil?yr:dr,se=g.stencil?xr:Ma);let le={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};h=new XRWebGLBinding(a,t),p=h.createProjectionLayer(le),a.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),_=new Ei(p.textureWidth,p.textureHeight,{format:$n,type:wi,depthTexture:new Ko(p.textureWidth,p.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await a.requestReferenceSpace(s),X.setContext(a),X.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function A(G){for(let j=0;j<G.removed.length;j++){let se=G.removed[j],ee=b.indexOf(se);ee>=0&&(b[ee]=null,v[ee].disconnect(se))}for(let j=0;j<G.added.length;j++){let se=G.added[j],ee=b.indexOf(se);if(ee===-1){for(let fe=0;fe<v.length;fe++)if(fe>=b.length){b.push(se),ee=fe;break}else if(b[fe]===null){b[fe]=se,ee=fe;break}if(ee===-1)break}let le=v[ee];le&&le.connect(se)}}let S=new H,U=new H;function B(G,j,se){S.setFromMatrixPosition(j.matrixWorld),U.setFromMatrixPosition(se.matrixWorld);let ee=S.distanceTo(U),le=j.projectionMatrix.elements,fe=se.projectionMatrix.elements,pe=le[14]/(le[10]-1),ne=le[14]/(le[10]+1),W=(le[9]+1)/le[5],L=(le[9]-1)/le[5],Z=(le[8]-1)/le[0],Q=(fe[8]+1)/fe[0],te=pe*Z,ce=pe*Q,ye=ee/(-Z+Q),re=ye*-Z;if(j.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(re),G.translateZ(ye),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),le[10]===-1)G.projectionMatrix.copy(j.projectionMatrix),G.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let O=pe+ye,T=ne+ye,K=te-re,oe=ce+(ee-re),he=W*ne/T*O,ue=L*ne/T*O;G.projectionMatrix.makePerspective(K,oe,he,ue,O,T),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function k(G,j){j===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(j.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(a===null)return;let j=G.near,se=G.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(se=x.depthFar)),y.near=R.near=E.near=j,y.far=R.far=E.far=se,(M!==y.near||z!==y.far)&&(a.updateRenderState({depthNear:y.near,depthFar:y.far}),M=y.near,z=y.far);let ee=G.parent,le=y.cameras;k(y,ee);for(let fe=0;fe<le.length;fe++)k(le[fe],ee);le.length===2?B(y,E,R):y.projectionMatrix.copy(E.projectionMatrix),q(G,y,ee)};function q(G,j,se){se===null?G.matrix.copy(j.matrixWorld):(G.matrix.copy(se.matrixWorld),G.matrix.invert(),G.matrix.multiply(j.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(j.projectionMatrix),G.projectionMatrixInverse.copy(j.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Tu*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(G){l=G,p!==null&&(p.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let P=null;function V(G,j){if(u=j.getViewerPose(c||o),f=j,u!==null){let se=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let ee=!1;se.length!==y.cameras.length&&(y.cameras.length=0,ee=!0);for(let fe=0;fe<se.length;fe++){let pe=se[fe],ne=null;if(d!==null)ne=d.getViewport(pe);else{let L=h.getViewSubImage(p,pe);ne=L.viewport,fe===0&&(e.setRenderTargetTextures(_,L.colorTexture,p.ignoreDepthValues?void 0:L.depthStencilTexture),e.setRenderTarget(_))}let W=I[fe];W===void 0&&(W=new pn,W.layers.enable(fe),W.viewport=new dt,I[fe]=W),W.matrix.fromArray(pe.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(pe.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(ne.x,ne.y,ne.width,ne.height),fe===0&&(y.matrix.copy(W.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ee===!0&&y.cameras.push(W)}let le=a.enabledFeatures;if(le&&le.includes("depth-sensing")){let fe=h.getDepthInformation(se[0]);fe&&fe.isValid&&fe.texture&&x.init(e,fe,a.renderState)}}for(let se=0;se<v.length;se++){let ee=b[se],le=v[se];ee!==null&&le!==void 0&&le.update(ee,j,c||o)}P&&P(G,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),f=null}let X=new _f;X.setAnimationLoop(V),this.setAnimationLoop=function(G){P=G},this.dispose=function(){}}},fa=new si,$1=new Ne;function K1(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,bf(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function a(g,m,_,v,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),p(g,m),m.isMeshPhysicalMaterial&&d(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),f(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&s(g,m)):m.isPointsMaterial?l(g,m,_,v):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Xt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Xt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),v=_.envMap,b=_.envMapRotation;v&&(g.envMap.value=v,fa.copy(b),fa.x*=-1,fa.y*=-1,fa.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(fa.y*=-1,fa.z*=-1),g.envMapRotation.value.setFromMatrix4($1.makeRotationFromEuler(fa)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function s(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=v*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function p(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Q1(n,e,t,i){let a={},r={},o=[],s=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let b=v.program;i.uniformBlockBinding(_,b)}function c(_,v){let b=a[_.id];b===void 0&&(f(_),b=u(_),a[_.id]=b,_.addEventListener("dispose",g));let C=v.program;i.updateUBOMapping(_,C);let w=e.render.frame;r[_.id]!==w&&(p(_),r[_.id]=w)}function u(_){let v=h();_.__bindingPointIndex=v;let b=n.createBuffer(),C=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,C,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,b),b}function h(){for(let _=0;_<s;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let v=a[_.id],b=_.uniforms,C=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,E=b.length;w<E;w++){let R=Array.isArray(b[w])?b[w]:[b[w]];for(let I=0,y=R.length;I<y;I++){let M=R[I];if(d(M,w,I,C)===!0){let z=M.__offset,F=Array.isArray(M.value)?M.value:[M.value],D=0;for(let A=0;A<F.length;A++){let S=F[A],U=x(S);typeof S=="number"||typeof S=="boolean"?(M.__data[0]=S,n.bufferSubData(n.UNIFORM_BUFFER,z+D,M.__data)):S.isMatrix3?(M.__data[0]=S.elements[0],M.__data[1]=S.elements[1],M.__data[2]=S.elements[2],M.__data[3]=0,M.__data[4]=S.elements[3],M.__data[5]=S.elements[4],M.__data[6]=S.elements[5],M.__data[7]=0,M.__data[8]=S.elements[6],M.__data[9]=S.elements[7],M.__data[10]=S.elements[8],M.__data[11]=0):(S.toArray(M.__data,D),D+=U.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,z,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,v,b,C){let w=_.value,E=v+"_"+b;if(C[E]===void 0)return typeof w=="number"||typeof w=="boolean"?C[E]=w:C[E]=w.clone(),!0;{let R=C[E];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return C[E]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function f(_){let v=_.uniforms,b=0,C=16;for(let E=0,R=v.length;E<R;E++){let I=Array.isArray(v[E])?v[E]:[v[E]];for(let y=0,M=I.length;y<M;y++){let z=I[y],F=Array.isArray(z.value)?z.value:[z.value];for(let D=0,A=F.length;D<A;D++){let S=F[D],U=x(S),B=b%C,k=B%U.boundary,q=B+k;b+=k,q!==0&&C-q<U.storage&&(b+=C-q),z.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=b,b+=U.storage}}}let w=b%C;return w>0&&(b+=C-w),_.__size=b,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function g(_){let v=_.target;v.removeEventListener("dispose",g);let b=o.indexOf(v.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(a[v.id]),delete a[v.id],delete r[v.id]}function m(){for(let _ in a)n.deleteBuffer(a[_]);o=[],a={},r={}}return{bind:l,update:c,dispose:m}}var Qo=class{constructor(e={}){let{canvas:t=ng(),context:i=null,depth:a=!0,stencil:r=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let d=new Uint32Array(4),f=new Int32Array(4),x=null,g=null,m=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=ji,this.toneMappingExposure=1;let v=this,b=!1,C=0,w=0,E=null,R=-1,I=null,y=new dt,M=new dt,z=null,F=new Qe(0),D=0,A=t.width,S=t.height,U=1,B=null,k=null,q=new dt(0,0,A,S),P=new dt(0,0,A,S),V=!1,X=new bs,G=!1,j=!1,se=new Ne,ee=new Ne,le=new H,fe=new dt,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function W(){return E===null?U:1}let L=i;function Z(N,J){return t.getContext(N,J)}try{let N={alpha:!0,depth:a,stencil:r,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),L===null){let J="webgl2";if(L=Z(J,N),L===null)throw Z(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let Q,te,ce,ye,re,O,T,K,oe,he,ue,we,Me,Re,$e,ge,Pe,Ve,He,Ie,Ke,We,pt,Y;function Te(){Q=new mv(L),Q.init(),We=new j1(L,Q),te=new cv(L,Q,e,We),ce=new W1(L),te.reverseDepthBuffer&&ce.buffers.depth.setReversed(!0),ye=new yv(L),re=new I1,O=new X1(L,Q,ce,re,te,We,ye),T=new dv(v),K=new fv(v),oe=new Eg(L),pt=new ov(L,oe),he=new gv(L,oe,ye,pt),ue=new bv(L,he,oe,ye),He=new vv(L,te,O),ge=new uv(re),we=new P1(v,T,K,Q,te,pt,ge),Me=new K1(v,re),Re=new D1,$e=new B1(Q),Ve=new sv(v,T,K,ce,ue,p,l),Pe=new H1(v,ue,te),Y=new Q1(L,ye,te,ce),Ie=new lv(L,Q,ye),Ke=new xv(L,Q,ye),ye.programs=we.programs,v.capabilities=te,v.extensions=Q,v.properties=re,v.renderLists=Re,v.shadowMap=Pe,v.state=ce,v.info=ye}Te();let de=new Wu(v,L);this.xr=de,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let N=Q.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Q.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(N){N!==void 0&&(U=N,this.setSize(A,S,!1))},this.getSize=function(N){return N.set(A,S)},this.setSize=function(N,J,ie=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}A=N,S=J,t.width=Math.floor(N*U),t.height=Math.floor(J*U),ie===!0&&(t.style.width=N+"px",t.style.height=J+"px"),this.setViewport(0,0,N,J)},this.getDrawingBufferSize=function(N){return N.set(A*U,S*U).floor()},this.setDrawingBufferSize=function(N,J,ie){A=N,S=J,U=ie,t.width=Math.floor(N*ie),t.height=Math.floor(J*ie),this.setViewport(0,0,N,J)},this.getCurrentViewport=function(N){return N.copy(y)},this.getViewport=function(N){return N.copy(q)},this.setViewport=function(N,J,ie,ae){N.isVector4?q.set(N.x,N.y,N.z,N.w):q.set(N,J,ie,ae),ce.viewport(y.copy(q).multiplyScalar(U).round())},this.getScissor=function(N){return N.copy(P)},this.setScissor=function(N,J,ie,ae){N.isVector4?P.set(N.x,N.y,N.z,N.w):P.set(N,J,ie,ae),ce.scissor(M.copy(P).multiplyScalar(U).round())},this.getScissorTest=function(){return V},this.setScissorTest=function(N){ce.setScissorTest(V=N)},this.setOpaqueSort=function(N){B=N},this.setTransparentSort=function(N){k=N},this.getClearColor=function(N){return N.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor.apply(Ve,arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha.apply(Ve,arguments)},this.clear=function(N=!0,J=!0,ie=!0){let ae=0;if(N){let $=!1;if(E!==null){let be=E.texture.format;$=be===yd||be===xd||be===gd}if($){let be=E.texture.type,Ae=be===wi||be===Ma||be===ys||be===xr||be===fd||be===md,Le=Ve.getClearColor(),De=Ve.getClearAlpha(),Be=Le.r,ke=Le.g,Ue=Le.b;Ae?(d[0]=Be,d[1]=ke,d[2]=Ue,d[3]=De,L.clearBufferuiv(L.COLOR,0,d)):(f[0]=Be,f[1]=ke,f[2]=Ue,f[3]=De,L.clearBufferiv(L.COLOR,0,f))}else ae|=L.COLOR_BUFFER_BIT}J&&(ae|=L.DEPTH_BUFFER_BIT,L.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),ie&&(ae|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Re.dispose(),$e.dispose(),re.dispose(),T.dispose(),K.dispose(),ue.dispose(),pt.dispose(),Y.dispose(),we.dispose(),de.dispose(),de.removeEventListener("sessionstart",eh),de.removeEventListener("sessionend",th),aa.stop()};function me(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let N=ye.autoReset,J=Pe.enabled,ie=Pe.autoUpdate,ae=Pe.needsUpdate,$=Pe.type;Te(),ye.autoReset=N,Pe.enabled=J,Pe.autoUpdate=ie,Pe.needsUpdate=ae,Pe.type=$}function Ce(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function et(N){let J=N.target;J.removeEventListener("dispose",et),Tt(J)}function Tt(N){cn(N),re.remove(N)}function cn(N){let J=re.get(N).programs;J!==void 0&&(J.forEach(function(ie){we.releaseProgram(ie)}),N.isShaderMaterial&&we.releaseShaderCache(N))}this.renderBufferDirect=function(N,J,ie,ae,$,be){J===null&&(J=pe);let Ae=$.isMesh&&$.matrixWorld.determinant()<0,Le=Um(N,J,ie,ae,$);ce.setMaterial(ae,Ae);let De=ie.index,Be=1;if(ae.wireframe===!0){if(De=he.getWireframeAttribute(ie),De===void 0)return;Be=2}let ke=ie.drawRange,Ue=ie.attributes.position,ut=ke.start*Be,ft=(ke.start+ke.count)*Be;be!==null&&(ut=Math.max(ut,be.start*Be),ft=Math.min(ft,(be.start+be.count)*Be)),De!==null?(ut=Math.max(ut,0),ft=Math.min(ft,De.count)):Ue!=null&&(ut=Math.max(ut,0),ft=Math.min(ft,Ue.count));let _t=ft-ut;if(_t<0||_t===1/0)return;pt.setup($,ae,Le,ie,De);let _n,rt=Ie;if(De!==null&&(_n=oe.get(De),rt=Ke,rt.setIndex(_n)),$.isMesh)ae.wireframe===!0?(ce.setLineWidth(ae.wireframeLinewidth*W()),rt.setMode(L.LINES)):rt.setMode(L.TRIANGLES);else if($.isLine){let ze=ae.linewidth;ze===void 0&&(ze=1),ce.setLineWidth(ze*W()),$.isLineSegments?rt.setMode(L.LINES):$.isLineLoop?rt.setMode(L.LINE_LOOP):rt.setMode(L.LINE_STRIP)}else $.isPoints?rt.setMode(L.POINTS):$.isSprite&&rt.setMode(L.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)rt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))rt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let ze=$._multiDrawStarts,Ot=$._multiDrawCounts,st=$._multiDrawCount,Wn=De?oe.get(De).bytesPerElement:1,Va=re.get(ae).currentProgram.getUniforms();for(let Mn=0;Mn<st;Mn++)Va.setValue(L,"_gl_DrawID",Mn),rt.render(ze[Mn]/Wn,Ot[Mn])}else if($.isInstancedMesh)rt.renderInstances(ut,_t,$.count);else if(ie.isInstancedBufferGeometry){let ze=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Ot=Math.min(ie.instanceCount,ze);rt.renderInstances(ut,_t,Ot)}else rt.render(ut,_t)};function it(N,J,ie){N.transparent===!0&&N.side===fn&&N.forceSinglePass===!1?(N.side=Xt,N.needsUpdate=!0,qs(N,J,ie),N.side=Yi,N.needsUpdate=!0,qs(N,J,ie),N.side=fn):qs(N,J,ie)}this.compile=function(N,J,ie=null){ie===null&&(ie=N),g=$e.get(ie),g.init(J),_.push(g),ie.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),N!==ie&&N.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),g.setupLights();let ae=new Set;return N.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let be=$.material;if(be)if(Array.isArray(be))for(let Ae=0;Ae<be.length;Ae++){let Le=be[Ae];it(Le,ie,$),ae.add(Le)}else it(be,ie,$),ae.add(be)}),_.pop(),g=null,ae},this.compileAsync=function(N,J,ie=null){let ae=this.compile(N,J,ie);return new Promise($=>{function be(){if(ae.forEach(function(Ae){re.get(Ae).currentProgram.isReady()&&ae.delete(Ae)}),ae.size===0){$(N);return}setTimeout(be,10)}Q.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let un=null;function hi(N){un&&un(N)}function eh(){aa.stop()}function th(){aa.start()}let aa=new _f;aa.setAnimationLoop(hi),typeof self<"u"&&aa.setContext(self),this.setAnimationLoop=function(N){un=N,de.setAnimationLoop(N),N===null?aa.stop():aa.start()},de.addEventListener("sessionstart",eh),de.addEventListener("sessionend",th),this.render=function(N,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(J),J=de.getCamera()),N.isScene===!0&&N.onBeforeRender(v,N,J,E),g=$e.get(N,_.length),g.init(J),_.push(g),ee.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),X.setFromProjectionMatrix(ee),j=this.localClippingEnabled,G=ge.init(this.clippingPlanes,j),x=Re.get(N,m.length),x.init(),m.push(x),de.enabled===!0&&de.isPresenting===!0){let be=v.xr.getDepthSensingMesh();be!==null&&Nl(be,J,-1/0,v.sortObjects)}Nl(N,J,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(B,k),ne=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,ne&&Ve.addToRenderList(x,N),this.info.render.frame++,G===!0&&ge.beginShadows();let ie=g.state.shadowsArray;Pe.render(ie,N,J),G===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=x.opaque,$=x.transmissive;if(g.setupLights(),J.isArrayCamera){let be=J.cameras;if($.length>0)for(let Ae=0,Le=be.length;Ae<Le;Ae++){let De=be[Ae];ih(ae,$,N,De)}ne&&Ve.render(N);for(let Ae=0,Le=be.length;Ae<Le;Ae++){let De=be[Ae];nh(x,N,De,De.viewport)}}else $.length>0&&ih(ae,$,N,J),ne&&Ve.render(N),nh(x,N,J);E!==null&&(O.updateMultisampleRenderTarget(E),O.updateRenderTargetMipmap(E)),N.isScene===!0&&N.onAfterRender(v,N,J),pt.resetDefaultState(),R=-1,I=null,_.pop(),_.length>0?(g=_[_.length-1],G===!0&&ge.setGlobalState(v.clippingPlanes,g.state.camera)):g=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function Nl(N,J,ie,ae){if(N.visible===!1)return;if(N.layers.test(J.layers)){if(N.isGroup)ie=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(J);else if(N.isLight)g.pushLight(N),N.castShadow&&g.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||X.intersectsSprite(N)){ae&&fe.setFromMatrixPosition(N.matrixWorld).applyMatrix4(ee);let Ae=ue.update(N),Le=N.material;Le.visible&&x.push(N,Ae,Le,ie,fe.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||X.intersectsObject(N))){let Ae=ue.update(N),Le=N.material;if(ae&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),fe.copy(N.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),fe.copy(Ae.boundingSphere.center)),fe.applyMatrix4(N.matrixWorld).applyMatrix4(ee)),Array.isArray(Le)){let De=Ae.groups;for(let Be=0,ke=De.length;Be<ke;Be++){let Ue=De[Be],ut=Le[Ue.materialIndex];ut&&ut.visible&&x.push(N,Ae,ut,ie,fe.z,Ue)}}else Le.visible&&x.push(N,Ae,Le,ie,fe.z,null)}}let be=N.children;for(let Ae=0,Le=be.length;Ae<Le;Ae++)Nl(be[Ae],J,ie,ae)}function nh(N,J,ie,ae){let $=N.opaque,be=N.transmissive,Ae=N.transparent;g.setupLightsView(ie),G===!0&&ge.setGlobalState(v.clippingPlanes,ie),ae&&ce.viewport(y.copy(ae)),$.length>0&&Ws($,J,ie),be.length>0&&Ws(be,J,ie),Ae.length>0&&Ws(Ae,J,ie),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function ih(N,J,ie,ae){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ae.id]===void 0&&(g.state.transmissionRenderTarget[ae.id]=new Ei(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Ts:wi,minFilter:ba,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let be=g.state.transmissionRenderTarget[ae.id],Ae=ae.viewport||y;be.setSize(Ae.z,Ae.w);let Le=v.getRenderTarget();v.setRenderTarget(be),v.getClearColor(F),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear(),ne&&Ve.render(ie);let De=v.toneMapping;v.toneMapping=ji;let Be=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),g.setupLightsView(ae),G===!0&&ge.setGlobalState(v.clippingPlanes,ae),Ws(N,ie,ae),O.updateMultisampleRenderTarget(be),O.updateRenderTargetMipmap(be),Q.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Ue=0,ut=J.length;Ue<ut;Ue++){let ft=J[Ue],_t=ft.object,_n=ft.geometry,rt=ft.material,ze=ft.group;if(rt.side===fn&&_t.layers.test(ae.layers)){let Ot=rt.side;rt.side=Xt,rt.needsUpdate=!0,ah(_t,ie,ae,_n,rt,ze),rt.side=Ot,rt.needsUpdate=!0,ke=!0}}ke===!0&&(O.updateMultisampleRenderTarget(be),O.updateRenderTargetMipmap(be))}v.setRenderTarget(Le),v.setClearColor(F,D),Be!==void 0&&(ae.viewport=Be),v.toneMapping=De}function Ws(N,J,ie){let ae=J.isScene===!0?J.overrideMaterial:null;for(let $=0,be=N.length;$<be;$++){let Ae=N[$],Le=Ae.object,De=Ae.geometry,Be=ae===null?Ae.material:ae,ke=Ae.group;Le.layers.test(ie.layers)&&ah(Le,J,ie,De,Be,ke)}}function ah(N,J,ie,ae,$,be){N.onBeforeRender(v,J,ie,ae,$,be),N.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),$.onBeforeRender(v,J,ie,ae,N,be),$.transparent===!0&&$.side===fn&&$.forceSinglePass===!1?($.side=Xt,$.needsUpdate=!0,v.renderBufferDirect(ie,J,ae,$,N,be),$.side=Yi,$.needsUpdate=!0,v.renderBufferDirect(ie,J,ae,$,N,be),$.side=fn):v.renderBufferDirect(ie,J,ae,$,N,be),N.onAfterRender(v,J,ie,ae,$,be)}function qs(N,J,ie){J.isScene!==!0&&(J=pe);let ae=re.get(N),$=g.state.lights,be=g.state.shadowsArray,Ae=$.state.version,Le=we.getParameters(N,$.state,be,J,ie),De=we.getProgramCacheKey(Le),Be=ae.programs;ae.environment=N.isMeshStandardMaterial?J.environment:null,ae.fog=J.fog,ae.envMap=(N.isMeshStandardMaterial?K:T).get(N.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&N.envMap===null?J.environmentRotation:N.envMapRotation,Be===void 0&&(N.addEventListener("dispose",et),Be=new Map,ae.programs=Be);let ke=Be.get(De);if(ke!==void 0){if(ae.currentProgram===ke&&ae.lightsStateVersion===Ae)return sh(N,Le),ke}else Le.uniforms=we.getUniforms(N),N.onBeforeCompile(Le,v),ke=we.acquireProgram(Le,De),Be.set(De,ke),ae.uniforms=Le.uniforms;let Ue=ae.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ue.clippingPlanes=ge.uniform),sh(N,Le),ae.needsLights=zm(N),ae.lightsStateVersion=Ae,ae.needsLights&&(Ue.ambientLightColor.value=$.state.ambient,Ue.lightProbe.value=$.state.probe,Ue.directionalLights.value=$.state.directional,Ue.directionalLightShadows.value=$.state.directionalShadow,Ue.spotLights.value=$.state.spot,Ue.spotLightShadows.value=$.state.spotShadow,Ue.rectAreaLights.value=$.state.rectArea,Ue.ltc_1.value=$.state.rectAreaLTC1,Ue.ltc_2.value=$.state.rectAreaLTC2,Ue.pointLights.value=$.state.point,Ue.pointLightShadows.value=$.state.pointShadow,Ue.hemisphereLights.value=$.state.hemi,Ue.directionalShadowMap.value=$.state.directionalShadowMap,Ue.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ue.spotShadowMap.value=$.state.spotShadowMap,Ue.spotLightMatrix.value=$.state.spotLightMatrix,Ue.spotLightMap.value=$.state.spotLightMap,Ue.pointShadowMap.value=$.state.pointShadowMap,Ue.pointShadowMatrix.value=$.state.pointShadowMatrix),ae.currentProgram=ke,ae.uniformsList=null,ke}function rh(N){if(N.uniformsList===null){let J=N.currentProgram.getUniforms();N.uniformsList=pr.seqWithValue(J.seq,N.uniforms)}return N.uniformsList}function sh(N,J){let ie=re.get(N);ie.outputColorSpace=J.outputColorSpace,ie.batching=J.batching,ie.batchingColor=J.batchingColor,ie.instancing=J.instancing,ie.instancingColor=J.instancingColor,ie.instancingMorph=J.instancingMorph,ie.skinning=J.skinning,ie.morphTargets=J.morphTargets,ie.morphNormals=J.morphNormals,ie.morphColors=J.morphColors,ie.morphTargetsCount=J.morphTargetsCount,ie.numClippingPlanes=J.numClippingPlanes,ie.numIntersection=J.numClipIntersection,ie.vertexAlphas=J.vertexAlphas,ie.vertexTangents=J.vertexTangents,ie.toneMapping=J.toneMapping}function Um(N,J,ie,ae,$){J.isScene!==!0&&(J=pe),O.resetTextureUnits();let be=J.fog,Ae=ae.isMeshStandardMaterial?J.environment:null,Le=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ji,De=(ae.isMeshStandardMaterial?K:T).get(ae.envMap||Ae),Be=ae.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,ke=!!ie.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Ue=!!ie.morphAttributes.position,ut=!!ie.morphAttributes.normal,ft=!!ie.morphAttributes.color,_t=ji;ae.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(_t=v.toneMapping);let _n=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,rt=_n!==void 0?_n.length:0,ze=re.get(ae),Ot=g.state.lights;if(G===!0&&(j===!0||N!==I)){let Pn=N===I&&ae.id===R;ge.setState(ae,N,Pn)}let st=!1;ae.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Ot.state.version||ze.outputColorSpace!==Le||$.isBatchedMesh&&ze.batching===!1||!$.isBatchedMesh&&ze.batching===!0||$.isBatchedMesh&&ze.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&ze.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&ze.instancing===!1||!$.isInstancedMesh&&ze.instancing===!0||$.isSkinnedMesh&&ze.skinning===!1||!$.isSkinnedMesh&&ze.skinning===!0||$.isInstancedMesh&&ze.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ze.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ze.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ze.instancingMorph===!1&&$.morphTexture!==null||ze.envMap!==De||ae.fog===!0&&ze.fog!==be||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ge.numPlanes||ze.numIntersection!==ge.numIntersection)||ze.vertexAlphas!==Be||ze.vertexTangents!==ke||ze.morphTargets!==Ue||ze.morphNormals!==ut||ze.morphColors!==ft||ze.toneMapping!==_t||ze.morphTargetsCount!==rt)&&(st=!0):(st=!0,ze.__version=ae.version);let Wn=ze.currentProgram;st===!0&&(Wn=qs(ae,J,$));let Va=!1,Mn=!1,zl=!1,Mt=Wn.getUniforms(),Di=ze.uniforms;if(ce.useProgram(Wn.program)&&(Va=!0,Mn=!0,zl=!0),ae.id!==R&&(R=ae.id,Mn=!0),Va||I!==N){te.reverseDepthBuffer?(se.copy(N.projectionMatrix),ag(se),rg(se),Mt.setValue(L,"projectionMatrix",se)):Mt.setValue(L,"projectionMatrix",N.projectionMatrix),Mt.setValue(L,"viewMatrix",N.matrixWorldInverse);let Pn=Mt.map.cameraPosition;Pn!==void 0&&Pn.setValue(L,le.setFromMatrixPosition(N.matrixWorld)),te.logarithmicDepthBuffer&&Mt.setValue(L,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Mt.setValue(L,"isOrthographic",N.isOrthographicCamera===!0),I!==N&&(I=N,Mn=!0,zl=!0)}if($.isSkinnedMesh){Mt.setOptional(L,$,"bindMatrix"),Mt.setOptional(L,$,"bindMatrixInverse");let Pn=$.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),Mt.setValue(L,"boneTexture",Pn.boneTexture,O))}$.isBatchedMesh&&(Mt.setOptional(L,$,"batchingTexture"),Mt.setValue(L,"batchingTexture",$._matricesTexture,O),Mt.setOptional(L,$,"batchingIdTexture"),Mt.setValue(L,"batchingIdTexture",$._indirectTexture,O),Mt.setOptional(L,$,"batchingColorTexture"),$._colorsTexture!==null&&Mt.setValue(L,"batchingColorTexture",$._colorsTexture,O));let Fl=ie.morphAttributes;if((Fl.position!==void 0||Fl.normal!==void 0||Fl.color!==void 0)&&He.update($,ie,Wn),(Mn||ze.receiveShadow!==$.receiveShadow)&&(ze.receiveShadow=$.receiveShadow,Mt.setValue(L,"receiveShadow",$.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(Di.envMap.value=De,Di.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&J.environment!==null&&(Di.envMapIntensity.value=J.environmentIntensity),Mn&&(Mt.setValue(L,"toneMappingExposure",v.toneMappingExposure),ze.needsLights&&Nm(Di,zl),be&&ae.fog===!0&&Me.refreshFogUniforms(Di,be),Me.refreshMaterialUniforms(Di,ae,U,S,g.state.transmissionRenderTarget[N.id]),pr.upload(L,rh(ze),Di,O)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(pr.upload(L,rh(ze),Di,O),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Mt.setValue(L,"center",$.center),Mt.setValue(L,"modelViewMatrix",$.modelViewMatrix),Mt.setValue(L,"normalMatrix",$.normalMatrix),Mt.setValue(L,"modelMatrix",$.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let Pn=ae.uniformsGroups;for(let Ol=0,Fm=Pn.length;Ol<Fm;Ol++){let oh=Pn[Ol];Y.update(oh,Wn),Y.bind(oh,Wn)}}return Wn}function Nm(N,J){N.ambientLightColor.needsUpdate=J,N.lightProbe.needsUpdate=J,N.directionalLights.needsUpdate=J,N.directionalLightShadows.needsUpdate=J,N.pointLights.needsUpdate=J,N.pointLightShadows.needsUpdate=J,N.spotLights.needsUpdate=J,N.spotLightShadows.needsUpdate=J,N.rectAreaLights.needsUpdate=J,N.hemisphereLights.needsUpdate=J}function zm(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(N,J,ie){re.get(N.texture).__webglTexture=J,re.get(N.depthTexture).__webglTexture=ie;let ae=re.get(N);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=ie===void 0,ae.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,J){let ie=re.get(N);ie.__webglFramebuffer=J,ie.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(N,J=0,ie=0){E=N,C=J,w=ie;let ae=!0,$=null,be=!1,Ae=!1;if(N){let De=re.get(N);if(De.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(L.FRAMEBUFFER,null),ae=!1;else if(De.__webglFramebuffer===void 0)O.setupRenderTarget(N);else if(De.__hasExternalTextures)O.rebindTextures(N,re.get(N.texture).__webglTexture,re.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Ue=N.depthTexture;if(De.__boundDepthTexture!==Ue){if(Ue!==null&&re.has(Ue)&&(N.width!==Ue.image.width||N.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(N)}}let Be=N.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ae=!0);let ke=re.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(ke[J])?$=ke[J][ie]:$=ke[J],be=!0):N.samples>0&&O.useMultisampledRTT(N)===!1?$=re.get(N).__webglMultisampledFramebuffer:Array.isArray(ke)?$=ke[ie]:$=ke,y.copy(N.viewport),M.copy(N.scissor),z=N.scissorTest}else y.copy(q).multiplyScalar(U).floor(),M.copy(P).multiplyScalar(U).floor(),z=V;if(ce.bindFramebuffer(L.FRAMEBUFFER,$)&&ae&&ce.drawBuffers(N,$),ce.viewport(y),ce.scissor(M),ce.setScissorTest(z),be){let De=re.get(N.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+J,De.__webglTexture,ie)}else if(Ae){let De=re.get(N.texture),Be=J||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,De.__webglTexture,ie||0,Be)}R=-1},this.readRenderTargetPixels=function(N,J,ie,ae,$,be,Ae){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=re.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le){ce.bindFramebuffer(L.FRAMEBUFFER,Le);try{let De=N.texture,Be=De.format,ke=De.type;if(!te.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=N.width-ae&&ie>=0&&ie<=N.height-$&&L.readPixels(J,ie,ae,$,We.convert(Be),We.convert(ke),be)}finally{let De=E!==null?re.get(E).__webglFramebuffer:null;ce.bindFramebuffer(L.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(N,J,ie,ae,$,be,Ae){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=re.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le){let De=N.texture,Be=De.format,ke=De.type;if(!te.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(J>=0&&J<=N.width-ae&&ie>=0&&ie<=N.height-$){ce.bindFramebuffer(L.FRAMEBUFFER,Le);let Ue=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ue),L.bufferData(L.PIXEL_PACK_BUFFER,be.byteLength,L.STREAM_READ),L.readPixels(J,ie,ae,$,We.convert(Be),We.convert(ke),0);let ut=E!==null?re.get(E).__webglFramebuffer:null;ce.bindFramebuffer(L.FRAMEBUFFER,ut);let ft=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await ig(L,ft,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ue),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,be),L.deleteBuffer(Ue),L.deleteSync(ft),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,J=null,ie=0){N.isTexture!==!0&&(Oo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),J=arguments[0]||null,N=arguments[1]);let ae=Math.pow(2,-ie),$=Math.floor(N.image.width*ae),be=Math.floor(N.image.height*ae),Ae=J!==null?J.x:0,Le=J!==null?J.y:0;O.setTexture2D(N,0),L.copyTexSubImage2D(L.TEXTURE_2D,ie,0,0,Ae,Le,$,be),ce.unbindTexture()},this.copyTextureToTexture=function(N,J,ie=null,ae=null,$=0){N.isTexture!==!0&&(Oo("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,N=arguments[1],J=arguments[2],$=arguments[3]||0,ie=null);let be,Ae,Le,De,Be,ke;ie!==null?(be=ie.max.x-ie.min.x,Ae=ie.max.y-ie.min.y,Le=ie.min.x,De=ie.min.y):(be=N.image.width,Ae=N.image.height,Le=0,De=0),ae!==null?(Be=ae.x,ke=ae.y):(Be=0,ke=0);let Ue=We.convert(J.format),ut=We.convert(J.type);O.setTexture2D(J,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,J.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,J.unpackAlignment);let ft=L.getParameter(L.UNPACK_ROW_LENGTH),_t=L.getParameter(L.UNPACK_IMAGE_HEIGHT),_n=L.getParameter(L.UNPACK_SKIP_PIXELS),rt=L.getParameter(L.UNPACK_SKIP_ROWS),ze=L.getParameter(L.UNPACK_SKIP_IMAGES),Ot=N.isCompressedTexture?N.mipmaps[$]:N.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,Ot.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ot.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Le),L.pixelStorei(L.UNPACK_SKIP_ROWS,De),N.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,$,Be,ke,be,Ae,Ue,ut,Ot.data):N.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,$,Be,ke,Ot.width,Ot.height,Ue,Ot.data):L.texSubImage2D(L.TEXTURE_2D,$,Be,ke,be,Ae,Ue,ut,Ot),L.pixelStorei(L.UNPACK_ROW_LENGTH,ft),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_t),L.pixelStorei(L.UNPACK_SKIP_PIXELS,_n),L.pixelStorei(L.UNPACK_SKIP_ROWS,rt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ze),$===0&&J.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),ce.unbindTexture()},this.copyTextureToTexture3D=function(N,J,ie=null,ae=null,$=0){N.isTexture!==!0&&(Oo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ie=arguments[0]||null,ae=arguments[1]||null,N=arguments[2],J=arguments[3],$=arguments[4]||0);let be,Ae,Le,De,Be,ke,Ue,ut,ft,_t=N.isCompressedTexture?N.mipmaps[$]:N.image;ie!==null?(be=ie.max.x-ie.min.x,Ae=ie.max.y-ie.min.y,Le=ie.max.z-ie.min.z,De=ie.min.x,Be=ie.min.y,ke=ie.min.z):(be=_t.width,Ae=_t.height,Le=_t.depth,De=0,Be=0,ke=0),ae!==null?(Ue=ae.x,ut=ae.y,ft=ae.z):(Ue=0,ut=0,ft=0);let _n=We.convert(J.format),rt=We.convert(J.type),ze;if(J.isData3DTexture)O.setTexture3D(J,0),ze=L.TEXTURE_3D;else if(J.isDataArrayTexture||J.isCompressedArrayTexture)O.setTexture2DArray(J,0),ze=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,J.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,J.unpackAlignment);let Ot=L.getParameter(L.UNPACK_ROW_LENGTH),st=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Wn=L.getParameter(L.UNPACK_SKIP_PIXELS),Va=L.getParameter(L.UNPACK_SKIP_ROWS),Mn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,_t.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_t.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,De),L.pixelStorei(L.UNPACK_SKIP_ROWS,Be),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ke),N.isDataTexture||N.isData3DTexture?L.texSubImage3D(ze,$,Ue,ut,ft,be,Ae,Le,_n,rt,_t.data):J.isCompressedArrayTexture?L.compressedTexSubImage3D(ze,$,Ue,ut,ft,be,Ae,Le,_n,_t.data):L.texSubImage3D(ze,$,Ue,ut,ft,be,Ae,Le,_n,rt,_t),L.pixelStorei(L.UNPACK_ROW_LENGTH,Ot),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,st),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Wn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Va),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Mn),$===0&&J.generateMipmaps&&L.generateMipmap(ze),ce.unbindTexture()},this.initRenderTarget=function(N){re.get(N).__webglFramebuffer===void 0&&O.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?O.setTextureCube(N,0):N.isData3DTexture?O.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?O.setTexture2DArray(N,0):O.setTexture2D(N,0),ce.unbindTexture()},this.resetState=function(){C=0,w=0,E=null,ce.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===vd?"display-p3":"srgb",t.unpackColorSpace=lt.workingColorSpace===ul?"display-p3":"srgb"}};var Mr=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var wa=class extends En{constructor(e,t,i,a,r,o,s,l,c){super(e,t,i,a,r,o,s,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,a=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(a),t.push(r),a=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),a=0,r=i.length,o;t?o=t:o=e*i[r-1];let s=0,l=r-1,c;for(;s<=l;)if(a=Math.floor(s+(l-s)/2),c=i[a]-o,c<0)s=a+1;else if(c>0)l=a-1;else{l=a;break}if(a=l,i[a]===o)return a/(r-1);let u=i[a],p=i[a+1]-u,d=(o-u)/p;return(a+d)/(r-1)}getTangent(e,t){let a=e-1e-4,r=e+1e-4;a<0&&(a=0),r>1&&(r=1);let o=this.getPoint(a),s=this.getPoint(r),l=t||(o.isVector2?new ve:new H);return l.copy(s).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new H,a=[],r=[],o=[],s=new H,l=new Ne;for(let d=0;d<=e;d++){let f=d/e;a[d]=this.getTangentAt(f,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,u=Math.abs(a[0].x),h=Math.abs(a[0].y),p=Math.abs(a[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),p<=c&&i.set(0,0,1),s.crossVectors(a[0],i).normalize(),r[0].crossVectors(a[0],s),o[0].crossVectors(a[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),s.crossVectors(a[d-1],a[d]),s.length()>Number.EPSILON){s.normalize();let f=Math.acos(kt(a[d-1].dot(a[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(s,f))}o[d].crossVectors(a[d],r[d])}if(t===!0){let d=Math.acos(kt(r[0].dot(r[e]),-1,1));d/=e,a[0].dot(s.crossVectors(r[0],r[e]))>0&&(d=-d);for(let f=1;f<=e;f++)r[f].applyMatrix4(l.makeRotationAxis(a[f],d*f)),o[f].crossVectors(a[f],r[f])}return{tangents:a,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},_s=class extends Fn{constructor(e=0,t=0,i=1,a=1,r=0,o=Math.PI*2,s=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=a,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=s,this.aRotation=l}getPoint(e,t=new ve){let i=t,a=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=a;for(;r>a;)r-=a;r<Number.EPSILON&&(o?r=0:r=a),this.aClockwise===!0&&!o&&(r===a?r=-a:r=r-a);let s=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(s),c=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*u-d*h+this.aX,c=p*h+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qu=class extends _s{constructor(e,t,i,a,r,o){super(e,t,i,i,a,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function _d(){let n=0,e=0,t=0,i=0;function a(r,o,s,l){n=r,e=s,t=-3*r+3*o-2*s-l,i=2*r-2*o+s+l}return{initCatmullRom:function(r,o,s,l,c){a(o,s,c*(s-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,s,l,c,u,h){let p=(o-r)/c-(s-r)/(c+u)+(s-o)/u,d=(s-o)/u-(l-o)/(u+h)+(l-s)/h;p*=u,d*=u,a(o,s,p,d)},calc:function(r){let o=r*r,s=o*r;return n+e*r+t*o+i*s}}}var Ro=new H,zc=new _d,Fc=new _d,Oc=new _d,Ea=class extends Fn{constructor(e=[],t=!1,i="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=a}getPoint(e,t=new H){let i=t,a=this.points,r=a.length,o=(r-(this.closed?0:1))*e,s=Math.floor(o),l=o-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/r)+1)*r:l===0&&s===r-1&&(s=r-2,l=1);let c,u;this.closed||s>0?c=a[(s-1)%r]:(Ro.subVectors(a[0],a[1]).add(a[0]),c=Ro);let h=a[s%r],p=a[(s+1)%r];if(this.closed||s+2<r?u=a[(s+2)%r]:(Ro.subVectors(a[r-1],a[r-2]).add(a[r-1]),u=Ro),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(p),d),g=Math.pow(p.distanceToSquared(u),d);x<1e-4&&(x=1),f<1e-4&&(f=x),g<1e-4&&(g=x),zc.initNonuniformCatmullRom(c.x,h.x,p.x,u.x,f,x,g),Fc.initNonuniformCatmullRom(c.y,h.y,p.y,u.y,f,x,g),Oc.initNonuniformCatmullRom(c.z,h.z,p.z,u.z,f,x,g)}else this.curveType==="catmullrom"&&(zc.initCatmullRom(c.x,h.x,p.x,u.x,this.tension),Fc.initCatmullRom(c.y,h.y,p.y,u.y,this.tension),Oc.initCatmullRom(c.z,h.z,p.z,u.z,this.tension));return i.set(zc.calc(l),Fc.calc(l),Oc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(new H().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zp(n,e,t,i,a){let r=(i-e)*.5,o=(a-t)*.5,s=n*n,l=n*s;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*s+r*n+t}function eb(n,e){let t=1-n;return t*t*e}function tb(n,e){return 2*(1-n)*n*e}function nb(n,e){return n*n*e}function gs(n,e,t,i){return eb(n,e)+tb(n,t)+nb(n,i)}function ib(n,e){let t=1-n;return t*t*t*e}function ab(n,e){let t=1-n;return 3*t*t*n*e}function rb(n,e){return 3*(1-n)*n*n*e}function sb(n,e){return n*n*n*e}function xs(n,e,t,i,a){return ib(n,e)+ab(n,t)+rb(n,i)+sb(n,a)}var el=class extends Fn{constructor(e=new ve,t=new ve,i=new ve,a=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=a}getPoint(e,t=new ve){let i=t,a=this.v0,r=this.v1,o=this.v2,s=this.v3;return i.set(xs(e,a.x,r.x,o.x,s.x),xs(e,a.y,r.y,o.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xu=class extends Fn{constructor(e=new H,t=new H,i=new H,a=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=a}getPoint(e,t=new H){let i=t,a=this.v0,r=this.v1,o=this.v2,s=this.v3;return i.set(xs(e,a.x,r.x,o.x,s.x),xs(e,a.y,r.y,o.y,s.y),xs(e,a.z,r.z,o.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tl=class extends Fn{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ju=class extends Fn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nl=class extends Fn{constructor(e=new ve,t=new ve,i=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ve){let i=t,a=this.v0,r=this.v1,o=this.v2;return i.set(gs(e,a.x,r.x,o.x),gs(e,a.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yu=class extends Fn{constructor(e=new H,t=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new H){let i=t,a=this.v0,r=this.v1,o=this.v2;return i.set(gs(e,a.x,r.x,o.x),gs(e,a.y,r.y,o.y),gs(e,a.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},il=class extends Fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){let i=t,a=this.points,r=(a.length-1)*e,o=Math.floor(r),s=r-o,l=a[o===0?o:o-1],c=a[o],u=a[o>a.length-2?a.length-1:o+1],h=a[o>a.length-3?a.length-1:o+2];return i.set(Zp(s,l.x,c.x,u.x,h.x),Zp(s,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(new ve().fromArray(a))}return this}},Zu=Object.freeze({__proto__:null,ArcCurve:qu,CatmullRomCurve3:Ea,CubicBezierCurve:el,CubicBezierCurve3:Xu,EllipseCurve:_s,LineCurve:tl,LineCurve3:ju,QuadraticBezierCurve:nl,QuadraticBezierCurve3:Yu,SplineCurve:il}),Ju=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zu[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),a=this.getCurveLengths(),r=0;for(;r<a.length;){if(a[r]>=i){let o=a[r]-i,s=this.curves[r],l=s.getLength(),c=l===0?0:1-o/l;return s.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,a=this.curves.length;i<a;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let a=0,r=this.curves;a<r.length;a++){let o=r[a],s=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(s);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let a=e.curves[t];this.curves.push(a.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let a=this.curves[t];e.curves.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let a=e.curves[t];this.curves.push(new Zu[a.type]().fromJSON(a))}return this}},Sr=class extends Ju{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new tl(this.currentPoint.clone(),new ve(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,a){let r=new nl(this.currentPoint.clone(),new ve(e,t),new ve(i,a));return this.curves.push(r),this.currentPoint.set(i,a),this}bezierCurveTo(e,t,i,a,r,o){let s=new el(this.currentPoint.clone(),new ve(e,t),new ve(i,a),new ve(r,o));return this.curves.push(s),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new il(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,a,r,o){let s=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+s,t+l,i,a,r,o),this}absarc(e,t,i,a,r,o){return this.absellipse(e,t,i,i,a,r,o),this}ellipse(e,t,i,a,r,o,s,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,a,r,o,s,l),this}absellipse(e,t,i,a,r,o,s,l){let c=new _s(e,t,i,a,r,o,s,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},wr=class n extends wt{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,i=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:a},t=Math.floor(t),a=kt(a,0,Math.PI*2);let r=[],o=[],s=[],l=[],c=[],u=1/t,h=new H,p=new ve,d=new H,f=new H,x=new H,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,d.x=m*1,d.y=-g,d.z=m*0,f.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(f)}for(let _=0;_<=t;_++){let v=i+_*u*a,b=Math.sin(v),C=Math.cos(v);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*b,h.y=e[w].y,h.z=e[w].x*C,o.push(h.x,h.y,h.z),p.x=_/t,p.y=w/(e.length-1),s.push(p.x,p.y);let E=l[3*w+0]*b,R=l[3*w+1],I=l[3*w+0]*C;c.push(E,R,I)}}for(let _=0;_<t;_++)for(let v=0;v<e.length-1;v++){let b=v+_*e.length,C=b,w=b+e.length,E=b+e.length+1,R=b+1;r.push(C,w,R),r.push(E,R,w)}this.setIndex(r),this.setAttribute("position",new nt(o,3)),this.setAttribute("uv",new nt(s,2)),this.setAttribute("normal",new nt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Er=class n extends wt{constructor(e=1,t=1,i=1,a=32,r=1,o=!1,s=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:a,heightSegments:r,openEnded:o,thetaStart:s,thetaLength:l};let c=this;a=Math.floor(a),r=Math.floor(r);let u=[],h=[],p=[],d=[],f=0,x=[],g=i/2,m=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new nt(h,3)),this.setAttribute("normal",new nt(p,3)),this.setAttribute("uv",new nt(d,2));function _(){let b=new H,C=new H,w=0,E=(t-e)/i;for(let R=0;R<=r;R++){let I=[],y=R/r,M=y*(t-e)+e;for(let z=0;z<=a;z++){let F=z/a,D=F*l+s,A=Math.sin(D),S=Math.cos(D);C.x=M*A,C.y=-y*i+g,C.z=M*S,h.push(C.x,C.y,C.z),b.set(A,E,S).normalize(),p.push(b.x,b.y,b.z),d.push(F,1-y),I.push(f++)}x.push(I)}for(let R=0;R<a;R++)for(let I=0;I<r;I++){let y=x[I][R],M=x[I+1][R],z=x[I+1][R+1],F=x[I][R+1];e>0&&(u.push(y,M,F),w+=3),t>0&&(u.push(M,z,F),w+=3)}c.addGroup(m,w,0),m+=w}function v(b){let C=f,w=new ve,E=new H,R=0,I=b===!0?e:t,y=b===!0?1:-1;for(let z=1;z<=a;z++)h.push(0,g*y,0),p.push(0,y,0),d.push(.5,.5),f++;let M=f;for(let z=0;z<=a;z++){let D=z/a*l+s,A=Math.cos(D),S=Math.sin(D);E.x=I*S,E.y=g*y,E.z=I*A,h.push(E.x,E.y,E.z),p.push(0,y,0),w.x=A*.5+.5,w.y=S*.5*y+.5,d.push(w.x,w.y),f++}for(let z=0;z<a;z++){let F=C+z,D=M+z;b===!0?u.push(D,D+1,F):u.push(D+1,D,F),R+=3}c.addGroup(m,R,b===!0?1:2),m+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ms=class extends Sr{constructor(e){super(e),this.uuid=Rr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,a=this.holes.length;i<a;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let a=e.holes[t];this.holes.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let a=this.holes[t];e.holes.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let a=e.holes[t];this.holes.push(new Sr().fromJSON(a))}return this}},ob={triangulate:function(n,e,t=2){let i=e&&e.length,a=i?e[0]*t:n.length,r=Af(n,0,a,t,!0),o=[];if(!r||r.next===r.prev)return o;let s,l,c,u,h,p,d;if(i&&(r=hb(n,e,r,t)),n.length>80*t){s=c=n[0],l=u=n[1];for(let f=t;f<a;f+=t)h=n[f],p=n[f+1],h<s&&(s=h),p<l&&(l=p),h>c&&(c=h),p>u&&(u=p);d=Math.max(c-s,u-l),d=d!==0?32767/d:0}return Ss(r,o,t,s,l,d,0),o}};function Af(n,e,t,i,a){let r,o;if(a===Sb(n,e,t,i)>0)for(r=e;r<t;r+=i)o=Jp(r,n[r],n[r+1],o);else for(r=t-i;r>=e;r-=i)o=Jp(r,n[r],n[r+1],o);return o&&hl(o,o.next)&&(Es(o),o=o.next),o}function Aa(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(hl(t,t.next)||bt(t.prev,t,t.next)===0)){if(Es(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ss(n,e,t,i,a,r,o){if(!n)return;!o&&r&&xb(n,i,a,r);let s=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?cb(n,i,a,r):lb(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Es(n),n=c.next,s=c.next;continue}if(n=c,n===s){o?o===1?(n=ub(Aa(n),e,t),Ss(n,e,t,i,a,r,2)):o===2&&db(n,e,t,i,a,r):Ss(Aa(n),e,t,i,a,r,1);break}}}function lb(n){let e=n.prev,t=n,i=n.next;if(bt(e,t,i)>=0)return!1;let a=e.x,r=t.x,o=i.x,s=e.y,l=t.y,c=i.y,u=a<r?a<o?a:o:r<o?r:o,h=s<l?s<c?s:c:l<c?l:c,p=a>r?a>o?a:o:r>o?r:o,d=s>l?s>c?s:c:l>c?l:c,f=i.next;for(;f!==e;){if(f.x>=u&&f.x<=p&&f.y>=h&&f.y<=d&&cr(a,s,r,l,o,c,f.x,f.y)&&bt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function cb(n,e,t,i){let a=n.prev,r=n,o=n.next;if(bt(a,r,o)>=0)return!1;let s=a.x,l=r.x,c=o.x,u=a.y,h=r.y,p=o.y,d=s<l?s<c?s:c:l<c?l:c,f=u<h?u<p?u:p:h<p?h:p,x=s>l?s>c?s:c:l>c?l:c,g=u>h?u>p?u:p:h>p?h:p,m=$u(d,f,e,t,i),_=$u(x,g,e,t,i),v=n.prevZ,b=n.nextZ;for(;v&&v.z>=m&&b&&b.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=f&&v.y<=g&&v!==a&&v!==o&&cr(s,u,l,h,c,p,v.x,v.y)&&bt(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=d&&b.x<=x&&b.y>=f&&b.y<=g&&b!==a&&b!==o&&cr(s,u,l,h,c,p,b.x,b.y)&&bt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=x&&v.y>=f&&v.y<=g&&v!==a&&v!==o&&cr(s,u,l,h,c,p,v.x,v.y)&&bt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=_;){if(b.x>=d&&b.x<=x&&b.y>=f&&b.y<=g&&b!==a&&b!==o&&cr(s,u,l,h,c,p,b.x,b.y)&&bt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ub(n,e,t){let i=n;do{let a=i.prev,r=i.next.next;!hl(a,r)&&Tf(a,i,i.next,r)&&ws(a,r)&&ws(r,a)&&(e.push(a.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Es(i),Es(i.next),i=n=r),i=i.next}while(i!==n);return Aa(i)}function db(n,e,t,i,a,r){let o=n;do{let s=o.next.next;for(;s!==o.prev;){if(o.i!==s.i&&bb(o,s)){let l=Cf(o,s);o=Aa(o,o.next),l=Aa(l,l.next),Ss(o,e,t,i,a,r,0),Ss(l,e,t,i,a,r,0);return}s=s.next}o=o.next}while(o!==n)}function hb(n,e,t,i){let a=[],r,o,s,l,c;for(r=0,o=e.length;r<o;r++)s=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=Af(n,s,l,i,!1),c===c.next&&(c.steiner=!0),a.push(vb(c));for(a.sort(pb),r=0;r<a.length;r++)t=fb(a[r],t);return t}function pb(n,e){return n.x-e.x}function fb(n,e){let t=mb(n,e);if(!t)return e;let i=Cf(t,n);return Aa(i,i.next),Aa(t,t.next)}function mb(n,e){let t=e,i=-1/0,a,r=n.x,o=n.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let p=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=r&&p>i&&(i=p,a=t.x<t.next.x?t:t.next,p===r))return a}t=t.next}while(t!==e);if(!a)return null;let s=a,l=a.x,c=a.y,u=1/0,h;t=a;do r>=t.x&&t.x>=l&&r!==t.x&&cr(o<c?r:i,o,l,c,o<c?i:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),ws(t,n)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&gb(a,t)))&&(a=t,u=h)),t=t.next;while(t!==s);return a}function gb(n,e){return bt(n.prev,n,e.prev)<0&&bt(e.next,n,n.next)<0}function xb(n,e,t,i){let a=n;do a.z===0&&(a.z=$u(a.x,a.y,e,t,i)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==n);a.prevZ.nextZ=null,a.prevZ=null,yb(a)}function yb(n){let e,t,i,a,r,o,s,l,c=1;do{for(t=n,n=null,r=null,o=0;t;){for(o++,i=t,s=0,e=0;e<c&&(s++,i=i.nextZ,!!i);e++);for(l=c;s>0||l>0&&i;)s!==0&&(l===0||!i||t.z<=i.z)?(a=t,t=t.nextZ,s--):(a=i,i=i.nextZ,l--),r?r.nextZ=a:n=a,a.prevZ=r,r=a;t=i}r.nextZ=null,c*=2}while(o>1);return n}function $u(n,e,t,i,a){return n=(n-t)*a|0,e=(e-i)*a|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function vb(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function cr(n,e,t,i,a,r,o,s){return(a-o)*(e-s)>=(n-o)*(r-s)&&(n-o)*(i-s)>=(t-o)*(e-s)&&(t-o)*(r-s)>=(a-o)*(i-s)}function bb(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!_b(n,e)&&(ws(n,e)&&ws(e,n)&&Mb(n,e)&&(bt(n.prev,n,e.prev)||bt(n,e.prev,e))||hl(n,e)&&bt(n.prev,n,n.next)>0&&bt(e.prev,e,e.next)>0)}function bt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function hl(n,e){return n.x===e.x&&n.y===e.y}function Tf(n,e,t,i){let a=Io(bt(n,e,t)),r=Io(bt(n,e,i)),o=Io(bt(t,i,n)),s=Io(bt(t,i,e));return!!(a!==r&&o!==s||a===0&&Po(n,t,e)||r===0&&Po(n,i,e)||o===0&&Po(t,n,i)||s===0&&Po(t,e,i))}function Po(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Io(n){return n>0?1:n<0?-1:0}function _b(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Tf(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ws(n,e){return bt(n.prev,n,n.next)<0?bt(n,e,n.next)>=0&&bt(n,n.prev,e)>=0:bt(n,e,n.prev)<0||bt(n,n.next,e)<0}function Mb(n,e){let t=n,i=!1,a=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&a<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Cf(n,e){let t=new Ku(n.i,n.x,n.y),i=new Ku(e.i,e.x,e.y),a=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=a,a.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Jp(n,e,t,i){let a=new Ku(n,e,t);return i?(a.next=i.next,a.prev=i,i.next.prev=a,i.next=a):(a.prev=a,a.next=a),a}function Es(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ku(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Sb(n,e,t,i){let a=0;for(let r=e,o=t-i;r<t;r+=i)a+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return a}var _a=class n{static area(e){let t=e.length,i=0;for(let a=t-1,r=0;r<t;a=r++)i+=e[a].x*e[r].y-e[r].x*e[a].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],a=[],r=[];$p(e),Kp(i,e);let o=e.length;t.forEach($p);for(let l=0;l<t.length;l++)a.push(o),o+=t[l].length,Kp(i,t[l]);let s=ob.triangulate(i,a);for(let l=0;l<s.length;l+=3)r.push(s.slice(l,l+3));return r}};function $p(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Kp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var al=class n extends wt{constructor(e=new Ms([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,a=[],r=[];for(let s=0,l=e.length;s<l;s++){let c=e[s];o(c)}this.setAttribute("position",new nt(a,3)),this.setAttribute("uv",new nt(r,2)),this.computeVertexNormals();function o(s){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:wb,v,b=!1,C,w,E,R;m&&(v=m.getSpacedPoints(u),b=!0,p=!1,C=m.computeFrenetFrames(u,!1),w=new H,E=new H,R=new H),p||(g=0,d=0,f=0,x=0);let I=s.extractPoints(c),y=I.shape,M=I.holes;if(!_a.isClockWise(y)){y=y.reverse();for(let W=0,L=M.length;W<L;W++){let Z=M[W];_a.isClockWise(Z)&&(M[W]=Z.reverse())}}let F=_a.triangulateShape(y,M),D=y;for(let W=0,L=M.length;W<L;W++){let Z=M[W];y=y.concat(Z)}function A(W,L,Z){return L||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(L,Z)}let S=y.length,U=F.length;function B(W,L,Z){let Q,te,ce,ye=W.x-L.x,re=W.y-L.y,O=Z.x-W.x,T=Z.y-W.y,K=ye*ye+re*re,oe=ye*T-re*O;if(Math.abs(oe)>Number.EPSILON){let he=Math.sqrt(K),ue=Math.sqrt(O*O+T*T),we=L.x-re/he,Me=L.y+ye/he,Re=Z.x-T/ue,$e=Z.y+O/ue,ge=((Re-we)*T-($e-Me)*O)/(ye*T-re*O);Q=we+ye*ge-W.x,te=Me+re*ge-W.y;let Pe=Q*Q+te*te;if(Pe<=2)return new ve(Q,te);ce=Math.sqrt(Pe/2)}else{let he=!1;ye>Number.EPSILON?O>Number.EPSILON&&(he=!0):ye<-Number.EPSILON?O<-Number.EPSILON&&(he=!0):Math.sign(re)===Math.sign(T)&&(he=!0),he?(Q=-re,te=ye,ce=Math.sqrt(K)):(Q=ye,te=re,ce=Math.sqrt(K/2))}return new ve(Q/ce,te/ce)}let k=[];for(let W=0,L=D.length,Z=L-1,Q=W+1;W<L;W++,Z++,Q++)Z===L&&(Z=0),Q===L&&(Q=0),k[W]=B(D[W],D[Z],D[Q]);let q=[],P,V=k.concat();for(let W=0,L=M.length;W<L;W++){let Z=M[W];P=[];for(let Q=0,te=Z.length,ce=te-1,ye=Q+1;Q<te;Q++,ce++,ye++)ce===te&&(ce=0),ye===te&&(ye=0),P[Q]=B(Z[Q],Z[ce],Z[ye]);q.push(P),V=V.concat(P)}for(let W=0;W<g;W++){let L=W/g,Z=d*Math.cos(L*Math.PI/2),Q=f*Math.sin(L*Math.PI/2)+x;for(let te=0,ce=D.length;te<ce;te++){let ye=A(D[te],k[te],Q);ee(ye.x,ye.y,-Z)}for(let te=0,ce=M.length;te<ce;te++){let ye=M[te];P=q[te];for(let re=0,O=ye.length;re<O;re++){let T=A(ye[re],P[re],Q);ee(T.x,T.y,-Z)}}}let X=f+x;for(let W=0;W<S;W++){let L=p?A(y[W],V[W],X):y[W];b?(E.copy(C.normals[0]).multiplyScalar(L.x),w.copy(C.binormals[0]).multiplyScalar(L.y),R.copy(v[0]).add(E).add(w),ee(R.x,R.y,R.z)):ee(L.x,L.y,0)}for(let W=1;W<=u;W++)for(let L=0;L<S;L++){let Z=p?A(y[L],V[L],X):y[L];b?(E.copy(C.normals[W]).multiplyScalar(Z.x),w.copy(C.binormals[W]).multiplyScalar(Z.y),R.copy(v[W]).add(E).add(w),ee(R.x,R.y,R.z)):ee(Z.x,Z.y,h/u*W)}for(let W=g-1;W>=0;W--){let L=W/g,Z=d*Math.cos(L*Math.PI/2),Q=f*Math.sin(L*Math.PI/2)+x;for(let te=0,ce=D.length;te<ce;te++){let ye=A(D[te],k[te],Q);ee(ye.x,ye.y,h+Z)}for(let te=0,ce=M.length;te<ce;te++){let ye=M[te];P=q[te];for(let re=0,O=ye.length;re<O;re++){let T=A(ye[re],P[re],Q);b?ee(T.x,T.y+v[u-1].y,v[u-1].x+Z):ee(T.x,T.y,h+Z)}}}G(),j();function G(){let W=a.length/3;if(p){let L=0,Z=S*L;for(let Q=0;Q<U;Q++){let te=F[Q];le(te[2]+Z,te[1]+Z,te[0]+Z)}L=u+g*2,Z=S*L;for(let Q=0;Q<U;Q++){let te=F[Q];le(te[0]+Z,te[1]+Z,te[2]+Z)}}else{for(let L=0;L<U;L++){let Z=F[L];le(Z[2],Z[1],Z[0])}for(let L=0;L<U;L++){let Z=F[L];le(Z[0]+S*u,Z[1]+S*u,Z[2]+S*u)}}i.addGroup(W,a.length/3-W,0)}function j(){let W=a.length/3,L=0;se(D,L),L+=D.length;for(let Z=0,Q=M.length;Z<Q;Z++){let te=M[Z];se(te,L),L+=te.length}i.addGroup(W,a.length/3-W,1)}function se(W,L){let Z=W.length;for(;--Z>=0;){let Q=Z,te=Z-1;te<0&&(te=W.length-1);for(let ce=0,ye=u+g*2;ce<ye;ce++){let re=S*ce,O=S*(ce+1),T=L+Q+re,K=L+te+re,oe=L+te+O,he=L+Q+O;fe(T,K,oe,he)}}}function ee(W,L,Z){l.push(W),l.push(L),l.push(Z)}function le(W,L,Z){pe(W),pe(L),pe(Z);let Q=a.length/3,te=_.generateTopUV(i,a,Q-3,Q-2,Q-1);ne(te[0]),ne(te[1]),ne(te[2])}function fe(W,L,Z,Q){pe(W),pe(L),pe(Q),pe(L),pe(Z),pe(Q);let te=a.length/3,ce=_.generateSideWallUV(i,a,te-6,te-3,te-2,te-1);ne(ce[0]),ne(ce[1]),ne(ce[3]),ne(ce[1]),ne(ce[2]),ne(ce[3])}function pe(W){a.push(l[W*3+0]),a.push(l[W*3+1]),a.push(l[W*3+2])}function ne(W){r.push(W.x),r.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Eb(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let s=t[e.shapes[r]];i.push(s)}let a=e.options.extrudePath;return a!==void 0&&(e.options.extrudePath=new Zu[a.type]().fromJSON(a)),new n(i,e.options)}},wb={generateTopUV:function(n,e,t,i,a){let r=e[t*3],o=e[t*3+1],s=e[i*3],l=e[i*3+1],c=e[a*3],u=e[a*3+1];return[new ve(r,o),new ve(s,l),new ve(c,u)]},generateSideWallUV:function(n,e,t,i,a,r){let o=e[t*3],s=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],p=e[a*3],d=e[a*3+1],f=e[a*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(s-u)<Math.abs(o-c)?[new ve(o,1-l),new ve(c,1-h),new ve(p,1-f),new ve(x,1-m)]:[new ve(s,1-l),new ve(u,1-h),new ve(d,1-f),new ve(g,1-m)]}};function Eb(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,a=n.length;i<a;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ar=class n extends wt{constructor(e=1,t=32,i=16,a=0,r=Math.PI*2,o=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:a,phiLength:r,thetaStart:o,thetaLength:s},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+s,Math.PI),c=0,u=[],h=new H,p=new H,d=[],f=[],x=[],g=[];for(let m=0;m<=i;m++){let _=[],v=m/i,b=0;m===0&&o===0?b=.5/t:m===i&&l===Math.PI&&(b=-.5/t);for(let C=0;C<=t;C++){let w=C/t;h.x=-e*Math.cos(a+w*r)*Math.sin(o+v*s),h.y=e*Math.cos(o+v*s),h.z=e*Math.sin(a+w*r)*Math.sin(o+v*s),f.push(h.x,h.y,h.z),p.copy(h).normalize(),x.push(p.x,p.y,p.z),g.push(w+b,1-v),_.push(c++)}u.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let v=u[m][_+1],b=u[m][_],C=u[m+1][_],w=u[m+1][_+1];(m!==0||o>0)&&d.push(v,b,w),(m!==i-1||l<Math.PI)&&d.push(b,C,w)}this.setIndex(d),this.setAttribute("position",new nt(f,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ta=class extends Sa{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gf,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Lo(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ab(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Tr=class{constructor(e,t,i,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,a=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<a)){for(let s=i+2;;){if(a===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(r=a,a=t[++i],e<a)break e}o=t.length;break t}if(!(e>=r)){let s=t[1];e<s&&(i=2,r=s);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(a=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let s=i+o>>>1;e<t[s]?o=s:i=s+1}if(a=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,a)}return this.interpolate_(i,r,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,r=e*a;for(let o=0;o!==a;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Qu=class extends Tr{constructor(e,t,i,a){super(e,t,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ip,endingEnd:ip}}intervalChanged_(e,t,i){let a=this.parameterPositions,r=e-2,o=e+1,s=a[r],l=a[o];if(s===void 0)switch(this.getSettings_().endingStart){case ap:r=e,s=2*t-i;break;case rp:r=a.length-2,s=t+a[r]-a[r+1];break;default:r=e,s=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ap:o=e,l=2*i-t;break;case rp:o=1,l=i+a[1]-a[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-s),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,a){let r=this.resultBuffer,o=this.sampleValues,s=this.valueSize,l=e*s,c=l-s,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,d=this._weightNext,f=(i-t)/(a-t),x=f*f,g=x*f,m=-p*g+2*p*x-p*f,_=(1+p)*g+(-1.5-2*p)*x+(-.5+p)*f+1,v=(-1-d)*g+(1.5+d)*x+.5*f,b=d*g-d*x;for(let C=0;C!==s;++C)r[C]=m*o[u+C]+_*o[c+C]+v*o[l+C]+b*o[h+C];return r}},ed=class extends Tr{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let r=this.resultBuffer,o=this.sampleValues,s=this.valueSize,l=e*s,c=l-s,u=(i-t)/(a-t),h=1-u;for(let p=0;p!==s;++p)r[p]=o[c+p]*h+o[l+p]*u;return r}},td=class extends Tr{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e){return this.copySampleValue_(e-1)}},Qn=class{constructor(e,t,i,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Lo(t,this.TimeBufferType),this.values=Lo(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Lo(e.times,Array),values:Lo(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(i.interpolation=a)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new td(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ed(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Bo:t=this.InterpolantFactoryMethodDiscrete;break;case Au:t=this.InterpolantFactoryMethodLinear;break;case sc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bo;case this.InterpolantFactoryMethodLinear:return Au;case this.InterpolantFactoryMethodSmooth:return sc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]*=e}return this}trim(e,t){let i=this.times,a=i.length,r=0,o=a-1;for(;r!==a&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==a){r>=o&&(o=Math.max(o,1),r=o-1);let s=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*s,o*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,a=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let s=0;s!==r;s++){let l=i[s];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,l,o),e=!1;break}o=l}if(a!==void 0&&Ab(a))for(let s=0,l=a.length;s!==l;++s){let c=a[s];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===sc,r=e.length-1,o=1;for(let s=1;s<r;++s){let l=!1,c=e[s],u=e[s+1];if(c!==u&&(s!==1||c!==e[0]))if(a)l=!0;else{let h=s*i,p=h-i,d=h+i;for(let f=0;f!==i;++f){let x=t[h+f];if(x!==t[p+f]||x!==t[d+f]){l=!0;break}}}if(l){if(s!==o){e[o]=e[s];let h=s*i,p=o*i;for(let d=0;d!==i;++d)t[p+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let s=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[s+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,a=new i(this.name,e,t);return a.createInterpolant=this.createInterpolant,a}};Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Au;var Ca=class extends Qn{constructor(e,t,i){super(e,t,i)}};Ca.prototype.ValueTypeName="bool";Ca.prototype.ValueBufferType=Array;Ca.prototype.DefaultInterpolation=Bo;Ca.prototype.InterpolantFactoryMethodLinear=void 0;Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var nd=class extends Qn{};nd.prototype.ValueTypeName="color";var id=class extends Qn{};id.prototype.ValueTypeName="number";var ad=class extends Tr{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let r=this.resultBuffer,o=this.sampleValues,s=this.valueSize,l=(i-t)/(a-t),c=e*s;for(let u=c+s;c!==u;c+=4)sn.slerpFlat(r,0,o,c-s,o,c,l);return r}},rl=class extends Qn{InterpolantFactoryMethodLinear(e){return new ad(this.times,this.values,this.getValueSize(),e)}};rl.prototype.ValueTypeName="quaternion";rl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends Qn{constructor(e,t,i){super(e,t,i)}};Ra.prototype.ValueTypeName="string";Ra.prototype.ValueBufferType=Array;Ra.prototype.DefaultInterpolation=Bo;Ra.prototype.InterpolantFactoryMethodLinear=void 0;Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var rd=class extends Qn{};rd.prototype.ValueTypeName="vector";var sd=class{constructor(e,t,i){let a=this,r=!1,o=0,s=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){s++,r===!1&&a.onStart!==void 0&&a.onStart(u,o,s),r=!0},this.itemEnd=function(u){o++,a.onProgress!==void 0&&a.onProgress(u,o,s),o===s&&(r=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(u){a.onError!==void 0&&a.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=c.length;h<p;h+=2){let d=c[h],f=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return f}return null}}},Tb=new sd,od=class{constructor(e){this.manager=e!==void 0?e:Tb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(a,r){i.load(e,a,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};od.DEFAULT_MATERIAL_NAME="__DEFAULT";var As=class extends on{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},sl=class extends As{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Bc=new Ne,Qp=new H,ef=new H,ol=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Qp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qp),ef.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ef),t.updateMatrixWorld(),Bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Bc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var tf=new Ne,ps=new H,kc=new H,ld=class extends ol{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,a=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ps.setFromMatrixPosition(e.matrixWorld),i.position.copy(ps),kc.copy(i.position),kc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(kc),i.updateMatrixWorld(),a.makeTranslation(-ps.x,-ps.y,-ps.z),tf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tf)}},ll=class extends As{constructor(e,t,i=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=a,this.shadow=new ld}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},cd=class extends ol{constructor(){super(new br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cr=class extends As{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new cd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Md="\\[\\]\\.:\\/",Cb=new RegExp("["+Md+"]","g"),Sd="[^"+Md+"]",Rb="[^"+Md.replace("\\.","")+"]",Pb=/((?:WC+[\/:])*)/.source.replace("WC",Sd),Ib=/(WCOD+)?/.source.replace("WCOD",Rb),Lb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sd),Db=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sd),Ub=new RegExp("^"+Pb+Ib+Lb+Db+"$"),Nb=["material","materials","bones","map"],ud=class{constructor(e,t,i){let a=i||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,r=i.length;a!==r;++a)i[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cb,"")}static parseTrackName(e){let t=Ub.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let r=i.nodeName.substring(a+1);Nb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let s=r[o];if(s.name===t||s.uuid===t)return s;let l=i(s.children);if(l)return l}return null},a=i(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)e[t++]=i[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,a=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[a];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",e);return}let s=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?s=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=ud;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iM=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var{sin:Yt,cos:Tn,PI:Ai,hypot:Df,max:Rf,min:Pf}=Math,On=Ai/180,Ir=31,If=.045,Lr=4,Lf=.075,li=(n,e)=>n-e>=0?1:-1;function Ti(n,e=li(n,0),t=!1){let i=n*On,a=[0,-Tn(i),Yt(i)],r=[0,Yt(i)*e,Tn(i)*e],o=([x,g,m])=>[e*g-If,e*(a[1]*g+a[2]*m)+Yt(Ir*On),m-Yt(Lr*On)],s=t?([,,x])=>x-Yt(Lr*On):x=>{let[g,m,_]=o(x),v=[g,m,_].map(b=>Rf(0,Lf-b));return Pf(g,m,_)<0?Pf(g,m,_):Lf-Df(...v)},l=Rf(Lr,90-Ir-e*n),c=t?Ai/2:(l+89)/2*On,u=[0,e*Tn(c),Yt(c)],h=[1,0,0],p=[0,-e*Yt(c),Tn(c)],d=(x,g)=>u.map((m,_)=>m*Tn(g)+(h[_]*Tn(x)+p[_]*Yt(x))*Yt(g));return{j:e,full:t,low:l,inside:s,at:d,reach:x=>{let g=0,m=Ai;for(let _=.02;_<Ai;_+=.02)if(s(d(x,_))<0){m=_;break}else g=_;for(let _=0;_<24;_++){let v=(g+m)/2;s(d(x,v))<0?m=v:g=v}return g},pole:a,out:r,front:If}}var jt=160,pl=26;function Uf(n){let e=[n.at(0,0)],t=Array.from({length:jt},(a,r)=>n.reach(r*2*Ai/jt));for(let a=1;a<=pl;a++)for(let r=0;r<jt;r++)e.push(n.at(r*2*Ai/jt,t[r]*a/pl));let i=[];for(let a=0;a<jt;a++)i.push([0,1+a,1+(a+1)%jt]);for(let a=0;a<pl-1;a++)for(let r=0;r<jt;r++){let o=1+a*jt+r,s=1+a*jt+(r+1)%jt;i.push([o,o+jt,s+jt],[o,s+jt,s])}return{pts:e,tris:i}}var zb=n=>n>0;function Nf(n,e,t){let{pts:i,tris:a}=Uf(n),r=i.length,o=[],s=[],l=zb(n.j);for(let h of[t,e])for(let p of i)o.push(...p.map(d=>d*h));let c=(h,p,d)=>s.push(...l?[h,d,p]:[h,p,d]);for(let[h,p,d]of a)c(h,p,d),c(h+r,d+r,p+r);let u=1+(pl-1)*jt;for(let h=0;h<jt;h++){let p=u+h,d=u+(h+1)%jt;c(p,p+r,d+r),c(p,d+r,d)}return Ff(o,s)}function zf(n,e){let{pts:t,tris:i}=Uf(n),a=[];for(let[o,s,l]of t){let c=Math.atan2(Df(o,s),l)/(Ai/2)/2,u=Math.atan2(o,s);a.push(.5+c*Yt(u),.5+c*Tn(u))}let r=Ff(t.flatMap(o=>o.map(s=>s*e)),i.flat());return r.setAttribute("uv",new nt(a,2)),r}function Ff(n,e){let t=new wt;return t.setAttribute("position",new nt(n,3)),t.setIndex(e),t.computeVertexNormals(),t}function Of(n){let e=i=>{let a=n.j*-Yt(Ir*On),r=Tn(Ir*On),o=n.out;return[r*Yt(i),a*n.pole[1]+r*Tn(i)*o[1],a*n.pole[2]+r*Tn(i)*o[2]]};if(n.full)return{half:Ai,point:i=>[Yt(i),Tn(i)*n.j,0],height:Yt(Lr*On),radius:Tn(Lr*On)};let t=.05;for(;t<Ai*.62&&n.j*e(t)[1]>n.front&&e(t)[2]>Yt(Lr*On);)t+=.01;return{half:t,point:e,height:-n.j*Yt(Ir*On),radius:Tn(Ir*On)}}var Bf=n=>n.fix==="girado al sur"?0:n.setting,zt=n=>n.model==="polaris"&&n.stand==="de suelo",Zt={...vt,cielo:{name:"Pendulum",label:"Esfera armilar de bolsillo",diameter:80,accent:"Una esfera m\xF3vil marca la fecha y la hora sobre el aro ecuatorial.",adjust:"Declinaci\xF3n de la esfera \xB7 \xB0",range:[-23.5,23.5,.1,0],why:"El aro meridiano sostiene un eje paralelo al de la Tierra. Sobre \xE9l se desliza una peque\xF1a esfera. Cuando est\xE1 a la altura de la fecha, su sombra cae justo en el centro del aro ecuatorial y se\xF1ala la hora solar.",set:"Desliza el aro meridiano en la cuna hasta que tu latitud coincida con el centro del separador. Aprieta los pomos. Coloca la base nivelada y gira el conjunto hasta que el eje apunte al polo celeste.",use:"Lleva la esfera a la declinaci\xF3n del d\xEDa. Busca su sombra en el interior del aro ecuatorial y lee la hora en la escala. Si no conoces el norte, gira la base hasta centrar la sombra en la banda.",steps:["Lija los cantos de las muescas y presenta el aro ecuatorial en las dos horquillas del meridiano. Debe entrar sin forzar.","Pasa la varilla por la esfera. Encaja los extremos del eje en las ranuras de los polos y f\xEDjalos con una gota de adhesivo.","Pega la banda graduada en el interior del aro ecuatorial con las 12 en una horquilla y las 0 en la opuesta.","Pega la escala de latitud en el canto exterior del meridiano. El cero coincide con el aro ecuatorial.","Une las mejillas y el separador con el pasador M3. Encaja la cuna en la base y el z\xF3calo. Introduce el meridiano y aprieta."],check:"En los equinoccios el aro ecuatorial se tapa a s\xED mismo. Alrededor del mediod\xEDa el meridiano puede ocultar la esfera. Ensaya a media ma\xF1ana en junio o en diciembre.",math:"La esfera se sit\xFAa a una altura igual al radio interior por la tangente de la declinaci\xF3n.",ref:"cielo-ring-sundial"},chronos:{name:"Fusus",label:"Cilindro ecuatorial",diameter:120,accent:"La sombra de un eje polar recorre una escala uniforme.",adjust:"Correcci\xF3n del limbo \xB7 min",range:[-720,720,1,0],why:"Una varilla paralela al eje de la Tierra proyecta su sombra sobre una banda semicil\xEDndrica. La sombra avanza 15\xB0 por hora, siempre al mismo ritmo, y por eso las divisiones son iguales durante todo el a\xF1o.",set:"Desliza el arco en la cuna hasta que tu latitud coincida con el centro del separador. Nivela la base. Orienta el eje al norte verdadero, con el extremo del polo visible hacia arriba.",use:"Con la correcci\xF3n a cero, el centro de la sombra se\xF1ala la hora solar. Pulsa Ajustar para la fecha y sustituye la banda, o suma el desfase indicado, para leer la hora civil de ese d\xEDa.",steps:["Presenta el limbo en la horquilla central del arco. El centro de la banda queda en el plano del meridiano.","Comprueba con una escuadra que el limbo y el arco son perpendiculares. Fija la uni\xF3n con adhesivo.","Encaja el eje en las ranuras de los polos. Debe quedar recto y a la misma distancia de toda la banda.","Pega la banda graduada en el interior, con las 12 solares en el arco meridiano. No la estires.","Monta la cuna con el pasador M3. Enc\xE1jala en la base y el z\xF3calo, introduce el arco y aprieta los pomos."],check:"La sombra debe caer sobre las 12 en el mediod\xEDa solar. Repite dos horas antes y dos despu\xE9s. Dos errores iguales y opuestos indican que el eje no est\xE1 centrado.",math:"Un minuto ocupa la longitud de la semicircunferencia dividida entre 720. La escala abarca seis horas a cada lado del mediod\xEDa.",ref:"chronos-precision-sundial"},subsolaris:{name:"Lucida",label:"C\xFApula del mediod\xEDa",diameter:110,accent:"Un espejo dibuja en la c\xFApula el lugar donde el Sol est\xE1 en el cenit.",adjust:"Di\xE1metro del espejo \xB7 mm",range:[2,8,.5,4],why:"Un espejo diminuto en el centro de una c\xFApula refleja el Sol hacia el lado opuesto. El punto de luz recorre un mapa invertido y se posa en el lugar de la Tierra que en ese instante tiene el Sol en la vertical.",set:"Nivela la base. Coloca la m\xE9nsula de la pantalla en el lado opuesto al Sol del mediod\xEDa y gira el conjunto hasta el norte verdadero. La cara del espejo queda a la altura del centro de la c\xFApula.",use:"Busca el punto de luz en el lado de la c\xFApula opuesto al Sol. Lee el meridiano para la hora y el paralelo para la \xE9poca del a\xF1o. Un papel vegetal sobre la c\xFApula facilita la lectura.",steps:["Asienta el espejo en el rebaje de la columna, con la cara reflectante hacia arriba. Encaja la columna en el centro de la base.","Transfiere los gajos numerados al interior de la pantalla. El gajo 1 empieza en el norte y siguen hacia el este vistos desde arriba.","Pega el aro en el borde de la pantalla que sigue el paralelo de invierno. Une el aro a la m\xE9nsula.","Encaja la m\xE9nsula en la ranura de la base. Comprueba con un nivel el espejo en dos direcciones."],check:"A la misma distancia del mediod\xEDa solar, por la ma\xF1ana y por la tarde, los dos puntos deben ser sim\xE9tricos respecto al meridiano. Una mancha doble indica un espejo de segunda superficie.",math:"El rayo reflejado conserva la altura del Sol e invierte su acimut. El recorrido desde el espejo hasta la c\xFApula es siempre el radio.",ref:"helios-subsolaris-sundial"},polaris:{name:"Borealis",label:"Ecuatorial de dos caras",diameter:150,accent:"Verano en la cara norte, invierno en la cara sur.",adjust:"Correcci\xF3n del aro \xB7 min",range:[-720,720,1,0],why:"El disco es paralelo al ecuador y el eje, al de la Tierra. El Sol ilumina la cara norte en primavera y verano, y la cara sur en oto\xF1o e invierno. La sombra del eje se\xF1ala la hora en el aro y, sobre el mapa, el meridiano donde es mediod\xEDa.",set:"Desliza el arco en la cuna hasta tu latitud. Orienta el eje al polo celeste con la cara norte mirando al norte. Nivela la base.",use:"Lee la hora donde la sombra corta el aro. Para la hora civil gira el aro la correcci\xF3n indicada. Sobre el mapa, la sombra recorre el meridiano que est\xE1 en el mediod\xEDa solar.",steps:["Pega cada mapa en su cara. El del sur est\xE1 dibujado para verse desde abajo.","Apoya el disco en el escal\xF3n del aro. El aro debe girar con suavidad para aplicar la correcci\xF3n.","Introduce el borde del aro en la horquilla del arco y pasa el eje por el centro del disco.","Fija el eje en las ranuras de los polos y el disco al eje. Deja libre el aro.","Monta la cuna con el pasador M3 en la base y el z\xF3calo. Introduce el arco y aprieta los pomos."],check:"Cerca de los equinoccios la luz llega de canto y no hay lectura. Comprueba la cara norte en junio y la sur en diciembre.",math:"La longitud del meridiano iluminado es la del lugar menos el \xE1ngulo horario. La latitud se mide desde el centro del mapa.",ref:"polaris-xxl-sundial"},vetro:{name:"Vitrea",label:"Cuadrante de fachada",diameter:120,accent:"Las horas y las estaciones sobre una pared.",adjust:"Desv\xEDo de la pared \xB7 \xB0 hacia el oeste",range:[-65,65,1,0],why:"El estilo es paralelo al eje de la Tierra y proyecta su sombra sobre una placa vertical. Cada hora tiene su recta. El nodo de la punta recorre adem\xE1s las curvas de los solsticios y del equinoccio.",set:"Mide hacia d\xF3nde mira la pared. El desv\xEDo es positivo si gira del sur hacia el oeste. En el hemisferio sur se mide desde el norte. Nivela el borde superior de la placa.",use:"Lee la hora en la direcci\xF3n de la sombra, aunque la punta salga de la placa. La sombra del nodo entre las curvas se\xF1ala la \xE9poca del a\xF1o.",steps:["Imprime la fachada al 100 % y p\xE1sala al dorso o al frente de la placa. Comprueba la cruz de origen.","Fija el estilo en la cruz. La base ya tiene el \xE1ngulo de la pared. Comprueba la punta con las tres cotas.","Marca los cuatro taladros en la pared con la propia placa y un nivel.","Atornilla con los separadores detr\xE1s y los embellecedores delante. No aprietes el metacrilato en exceso."],check:"La recta de las 12 debe ser vertical. Compara una hora de la ma\xF1ana y otra de la tarde. Un error del mismo signo indica un desv\xEDo mal medido.",math:"Todas las rectas horarias nacen en la base del estilo. En el ecuador el estilo queda paralelo a una pared orientada al polo y el cuadrante no sirve.",ref:"vetro-vertical"},orbis:{name:"Prisma",label:"Bloque de refracci\xF3n",diameter:90,accent:"Un rayo cruza el cristal y dibuja la hora en su base.",adjust:"\xCDndice de refracci\xF3n",range:[1.33,1.65,.01,1.49],why:"Un orificio en la cara superior deja pasar un rayo fino. Al entrar en el bloque el rayo se dobla hacia la vertical, de modo que incluso el Sol bajo cae dentro de la base. El punto de luz se\xF1ala la hora y la \xE9poca del a\xF1o sobre un mapa.",set:"Nivela la peana con los tres pies y orienta la N al norte verdadero. Usa el \xEDndice de la ficha del material. Para metacrilato, 1,49.",use:"Mira el punto de luz a trav\xE9s del bloque. La curva horaria da la hora solar y el paralelo, la declinaci\xF3n. Cada paralelo corresponde a dos fechas del a\xF1o.",steps:["Pule las dos caras planas del bloque. Deben ser paralelas y transparentes.","Centra la m\xE1scara en la cara superior y suj\xE9tala con la montura. El orificio queda en el eje.","Apoya el difusor en la peana con la escala hacia arriba y la N alineada.","Coloca el bloque en contacto con el difusor. Suj\xE9talo con el aro de retenci\xF3n, sin adhesivo en la zona de lectura."],check:"En el mediod\xEDa solar el punto debe estar en el meridiano. Si el error crece con la distancia al centro, revisa la altura del bloque y el \xEDndice.",math:"La posici\xF3n del punto sigue la ley de Snell. Con m\xE1s \xEDndice, la trayectoria se acerca al centro.",ref:"orbis-solaris-sonnenuhr"}},Dr={name:"Libra",label:"Equilibrio de dos ventanas",accent:"Centra la rendija e iguala la luz de las dos ventanas.",why:"Un cabezal gira sobre un eje paralelo al de la Tierra. La luz cruza dos tramas de l\xEDneas y llega a dos ventanas. Cuando el cabezal mira al Sol, las dos brillan por igual. Un giro m\xEDnimo rompe el equilibrio y as\xED se afina la lectura.",set:"Apoya la base nivelada y orienta el eje al polo norte celeste. La cu\xF1a ya tiene el \xE1ngulo de tu latitud. Las 12 quedan en la parte baja de la escala, sobre el meridiano.",use:"Mira el difusor desde atr\xE1s. Gira el cabezal hasta que la l\xEDnea de luz de la rendija quede entre las dos marcas. Despu\xE9s iguala A y B. El \xEDndice se\xF1ala la hora solar en el limbo.",steps:["Imprime las dos m\xE1scaras en pel\xEDcula de alta opacidad, al 100 %. P\xE9galas a sus placas transparentes.","Fija las cuatro gu\xEDas en el rotor. Las placas quedan paralelas, con las tramas hacia dentro y la rendija a tu derecha.","Coloca el difusor mate detr\xE1s del analizador, en contacto con la placa.","Une limbo y rotor con un tornillo M3, una arandela de 0,5 mm y una tuerca de fricci\xF3n. El rotor gira sin holgura.","Encaja los dos costados de la cu\xF1a en la base. Pega el limbo sobre los cantos inclinados, con las 12 abajo."],check:"Con la rendija centrada, avanza y atrasa el cabezal 10 segundos. La ventana m\xE1s brillante debe cambiar. Si las dos se igualan con la rendija fuera de las marcas, es una coincidencia falsa.",math:"El desplazamiento de la imagen es la separaci\xF3n entre placas por la tangente del giro. Con 40 mm, una cent\xE9sima de mil\xEDmetro equivale a unos 3,4 segundos.",extra:[["Por qu\xE9 se repite el equilibrio","La trama proyecta l\xEDneas sobre dos campos desplazados un cuarto de paso en sentidos opuestos. La igualdad vuelve a aparecer cada medio paso. Solo vale la que coincide con la rendija centrada."],["Qu\xE9 calcula el simulador","El porcentaje es la diferencia de brillo entre B y A dividida por su suma. Se tienen en cuenta la difracci\xF3n entre tramas, el tama\xF1o del Sol y la luz visible. No se incluyen la dispersi\xF3n del difusor, los reflejos ni la luz ambiente."]]},fl=n=>"https://www.helios-sonnenuhren.de/en/"+Zt[n].ref;var Ge=Math.PI/180,Lt=(n,e,t=0)=>[n*Math.sin(e),n*Math.cos(e),t];function Bn(n,e,t={}){let i=e/2,a=2,r=Math.max(3,.03*e),o=i+(n==="polaris"?0:a)+r,s=o+Math.max(5.5,.055*e),l;if(n==="polaris"&&t.stand==="de suelo"){let c=Math.max(6,.02*e),u=Math.max(2,.008*e),h=Math.abs(t.made??t.latitude??40),p=[Math.max(20,Math.min(60,Math.round(h)-15)),Math.min(75,Math.max(40,Math.round(h)+15))],d=f=>i/Math.tan(f*Ge)+c/2;l={th:c,radius:u,span:p,reach:d,low:p.map(d),total:d(p[0])+.46*i}}return{floorRod:l,R:i,D:e,t:a,b:Math.max(7,e*.09)*(t.band||100)/100,L:(t.styleLength||41)*i/100,H:(t.depth||82)*i/100,top:(t.shape==="ancho arriba"?1.42:.22)*i,mask:(t.shape==="ancho arriba"?.13:.22)*i,w:e,h:e*.8,inner:o,rim:s,inset:Math.max(7,.065*e),aperture:t.aperture||1.2,wall:t.shell||1.5,ball:t.ball||5}}function Ur(n,e,t){let{sin:i,cos:a}=Math;return[-a(t)*i(e),a(n)*i(t)-i(n)*a(t)*a(e),i(n)*i(t)+a(n)*a(t)*a(e)]}function Pa(n){let e=Bf(n)*Ge,t=n.latitude*Ge,i=t<0?-1:1,a=([r,o,s])=>[i*r*Math.cos(e)-o*Math.sin(e),s,-r*Math.sin(e)-i*o*Math.cos(e)];return{transform:a,axis:a([0,-i*Math.cos(t),-i*Math.sin(t),0])}}function Ia(n){let e=Bf(n)*Ge,t=n.latitude<0?-1:1,i=n.latitude*Ge;return n.model==="vetro"?[[t*Math.cos(e),-Math.sin(e),0],[0,0,1],[-Math.sin(e),-t*Math.cos(e),0]]:vt[n.model]||n.model==="subsolaris"||n.model==="orbis"?[[1,0,0],[0,1,0],[0,0,1]]:[[1,0,0],[0,Math.sin(i),-Math.cos(i)],[0,Math.cos(i),Math.sin(i)]]}function Nr(n,e,t,[i,a,r]){if(r<=0)return null;if(n==="orbis"){let c=e.H/Math.sqrt(t.setting**2-1+r*r);return[-i*c,-a*c,0]}if(n==="subsolaris")return[-i*e.R,-a*e.R,r*e.R];let{transform:o,axis:s}=Pa(t),l=o([i,a,r]);return l[2]<=1e-5?null:s.map((c,u)=>e.L*(c-s[2]*l[u]/l[2]))}var ml=n=>n.model==="chronos"&&at(n)&&n.gnomon==="usillo"&&so(n.size/2,yt(n),fi(n));function Cs(n){if(!["cielo","chronos","polaris"].includes(n.model))return 0;if(!at(n))return n.model==="cielo"?0:n.setting;let e=ml(n);return e?qn(n)-e.lead:fh(n)}function Rs(n,e){let{sin:t,cos:i,tan:a,abs:r,hypot:o}=Math,s=n.model,l=Bn(s,n.size,n),{R:c,L:u,b:h}=l,p=(e.solar-43200)*Math.PI/43200,d=e.dec*Ge,f=Ur(n.latitude*Ge,p,d),x=s==="chronos"||s==="polaris",g=(n.tilt||0)*Ge,m=[f[0],f[1]*i(g)-f[2]*t(g),f[1]*t(g)+f[2]*i(g)],_={m:l,h:p,d,dir:f,real:m,solar:e.solar,reading:at(n)?e.solar-e.correction:e.solar+Cs(n)*60,lat:e.dec,lon:(n.longitude-p/Ge+540)%360-180,face:d>=0?1:-1,goal:x?Math.round(((-e.correction/60+720)%1440+1440)%1440-720):e.dec};if(vt[s])return gh(n,_);let v=[0,0,0],b,C="",w,E=f,R;if(s==="cielo"||s==="chronos"){E=Lt(-i(d),p,t(d)),v=[0,0,c*a(s==="cielo"?n.setting*Ge:d)],b=Lt(c,p,v[2]-c*a(d));let I=ml(n);if(I){let y=Kh(I,c,e.dec),M=c*i(y)/i(d);b=Lt(c,p+y),v=b.map((z,F)=>z+M*E[F]),_.reading=((p+y)*720/Math.PI+720+Cs(n))*60,_.edge=y}if(R=s==="cielo"?l.ball:2,s==="cielo"){let y=v[2]+(c+l.t)*a(d);r(y)<=h/2+l.ball/2?C="El aro intercepta el haz":r(t(p))*c<2+l.ball/2?C="Interferencia del meridiano":r(b[2])>h/2&&(C="Sombra fuera del aro")}else r(p+(_.edge||0))>=Math.PI/2&&(C="Fuera del semic\xEDrculo")}else if(s==="polaris")E=Lt(-i(d),p,t(d)),v=[0,0,c*a(d)],b=Lt(c,p),r(e.dec)<1&&(C="Incidencia rasante"),w=[[0,0,0],b],R=2;else if(b=Nr(s,l,n,f),s==="vetro"){let I=Pa(n);v=I.axis.map(z=>z*u),E=I.transform(f);let y=n.setting*Ge,M=n.latitude<0?-1:1;if((!b||-m[0]*t(y)-M*m[1]*i(y)<=0)&&(C=b?"La pared da sombra a la placa":"Fachada sin luz"),b){let z=Math.min(1,c/r(b[0]),(b[1]>0?.22:.58)*n.size/r(b[1]));_.clipped=z<1,z<1&&at(n)&&(C="La punta sale de la placa"),_.shadowSource=v.map(F=>F*z),b=b.map(F=>F*z),w=[[0,0,0],b]}(v[2]<1.5||Math.abs(n.latitude)<.1)&&(C="Estilo casi paralelo o lectura degenerada"),R=2}else s==="orbis"?(v=[0,0,l.H],R=l.aperture,b&&o(...b)+R/2>c&&(C="Fuera del difusor")):(R=n.setting,_.side=li(n.latitude,e.dec),b&&Ti(n.latitude,_.side,n.dome==="esfera completa").inside(b.map(I=>I/c))<0&&(C="El reflejo sale por el frente abierto"));return s==="orbis"&&f[2]>0&&Math.hypot(f[0],f[1])*.1>l.aperture*f[2]&&(C="El diafragma bloquea el Sol rasante"),m[2]<=0&&(C="Sol bajo el horizonte"),{..._,origin:v,src:E,hit:b,line:w,footprint:R,reason:C,active:!C&&!!b}}var wd=(n,e)=>{let t=null,i=null;for(let a=0;a<86400;a+=300)e(a)&&(t??(t=a),i=a);return t===null?null:[t,i]},Ed=(n,e)=>t=>{let i={...n,date:e,time:t};return Rs({...i,travel:void 0},Gt(i)).active},kf=n=>{let e=n.date.slice(0,4);return[["21 de junio",e+"-06-21"],["Equinoccios",e+"-03-20"],["21 de diciembre",e+"-12-21"]]},Vf=n=>kf(n).map(([e,t])=>[e,wd(n,Ed(n,t))]);function Hf(n){if(!n.setting)return"";let[,e]=kf(n)[1],t=wd(n,Ed(n,e)),i=wd(n,Ed({...n,setting:0,fix:"a la pared"},e));if(!t||!i)return"Esta orientaci\xF3n no recibe Sol \xFAtil en los equinoccios.";let a=Math.max(0,(t[0]-i[0])/60),r=Math.max(0,(i[1]-t[1])/60),o=s=>Math.floor(s/60)+" h "+String(Math.round(s%60)).padStart(2,"0")+" min";return a+r<10?"":"Frente a una pared orientada al mediod\xEDa pierde "+[a>=10&&o(a)+" por la ma\xF1ana",r>=10&&o(r)+" por la tarde"].filter(Boolean).join(" y ")+" en los equinoccios."}function Gf(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),a=n.getAttribute("position"),r=i?i.count:a.count,o=0,s=Object.keys(n.attributes),l={},c={},u=[],h=["getX","getY","getZ","getW"],p=["setX","setY","setZ","setW"];for(let _=0,v=s.length;_<v;_++){let b=s[_],C=n.attributes[b];l[b]=new C.constructor(new C.array.constructor(C.count*C.itemSize),C.itemSize,C.normalized);let w=n.morphAttributes[b];w&&(c[b]||(c[b]=[]),w.forEach((E,R)=>{let I=new E.array.constructor(E.count*E.itemSize);c[b][R]=new E.constructor(I,E.itemSize,E.normalized)}))}let d=e*.5,f=Math.log10(1/e),x=Math.pow(10,f),g=d*x;for(let _=0;_<r;_++){let v=i?i.getX(_):_,b="";for(let C=0,w=s.length;C<w;C++){let E=s[C],R=n.getAttribute(E),I=R.itemSize;for(let y=0;y<I;y++)b+=`${~~(R[h[y]](v)*x+g)},`}if(b in t)u.push(t[b]);else{for(let C=0,w=s.length;C<w;C++){let E=s[C],R=n.getAttribute(E),I=n.morphAttributes[E],y=R.itemSize,M=l[E],z=c[E];for(let F=0;F<y;F++){let D=h[F],A=p[F];if(M[A](o,R[D](v)),I)for(let S=0,U=I.length;S<U;S++)z[S][A](o,I[S][D](v))}}t[b]=o,u.push(o),o++}}let m=n.clone();for(let _ in n.attributes){let v=l[_];if(m.setAttribute(_,new v.constructor(v.array.slice(0,o*v.itemSize),v.itemSize,v.normalized)),_ in c)for(let b=0;b<c[_].length;b++){let C=c[_][b];m.morphAttributes[_][b]=new C.constructor(C.array.slice(0,o*C.itemSize),C.itemSize,C.normalized)}}return m.setIndex(u),m}function Wf(n,e=Math.PI/3){let t=Math.cos(e),i=(1+1e-10)*100,a=[new H,new H,new H],r=new H,o=new H,s=new H,l=new H;function c(x){let g=~~(x.x*i),m=~~(x.y*i),_=~~(x.z*i);return`${g},${m},${_}`}let u=n.index?n.toNonIndexed():n,h=u.attributes.position,p={};for(let x=0,g=h.count/3;x<g;x++){let m=3*x,_=a[0].fromBufferAttribute(h,m+0),v=a[1].fromBufferAttribute(h,m+1),b=a[2].fromBufferAttribute(h,m+2);r.subVectors(b,v),o.subVectors(_,v);let C=new H().crossVectors(r,o).normalize();for(let w=0;w<3;w++){let E=a[w],R=c(E);R in p||(p[R]=[]),p[R].push(C)}}let d=new Float32Array(h.count*3),f=new mn(d,3,!1);for(let x=0,g=h.count/3;x<g;x++){let m=3*x,_=a[0].fromBufferAttribute(h,m+0),v=a[1].fromBufferAttribute(h,m+1),b=a[2].fromBufferAttribute(h,m+2);r.subVectors(b,v),o.subVectors(_,v),s.crossVectors(r,o).normalize();for(let C=0;C<3;C++){let w=a[C],E=c(w),R=p[E];l.set(0,0,0);for(let I=0,y=R.length;I<y;I++){let M=R[I];s.dot(M)>t&&l.add(M)}l.normalize(),f.setXYZ(m+C,l.x,l.y,l.z)}}return u.setAttribute("normal",f),u}var{sin:gl,cos:xl,PI:kn,abs:qf}=Math;function Je(n,e=2*kn){let t=e===2*kn,i=t?120:96,a=[],r=[],o=n.map(([u,h])=>Array.from({length:u?i+(t?0:1):1},(p,d)=>{let f=d*e/i+(t?0:-kn);return a.push(u*xl(f),u*gl(f),h)/3-1}));function s(u,h,p){u!==h&&h!==p&&p!==u&&r.push(u,h,p)}let l=(u,h)=>o[u][h%o[u].length];for(let u=0;u<o.length;u++)for(let h=0;h<i;h++){let p=(u+1)%o.length;s(l(u,h),l(u,h+1),l(p,h+1)),s(l(u,h),l(p,h+1),l(p,h))}if(!t){let u=_a.triangulateShape(n.map(([h,p])=>new ve(h,p)),[]);for(let[h,p,d]of u)s(l(h,0),l(p,0),l(d,0)),s(l(h,i),l(d,i),l(p,i))}let c=new wt;return c.setAttribute("position",new nt(a,3)),c.setIndex(r),c.computeVertexNormals(),c}var Ps=(n,e,t,i,a)=>Je([[n,t],[e,t],[e,i],[n,i]],a);function Ki(n,e,t,i=.35){let a=new Ms(n.map(([s,l])=>new ve(s,l)));a.holes=e.map(s=>new Sr(s.map(([l,c])=>new ve(l,c))));let r=new al(a,{depth:t-2*i,bevelEnabled:!0,bevelThickness:i,bevelSize:i,bevelOffset:-i,bevelSegments:1,curveSegments:1});r.deleteAttribute("uv"),r.deleteAttribute("normal");let o=Gf(r,1e-4);return r.dispose(),o.translate(0,0,i),o.computeVertexNormals(),o}var Ft=(n,e=96,t=0,i=0)=>Array.from({length:e},(a,r)=>[t+n*xl(2*kn*r/e),i+n*gl(2*kn*r/e)]),ln=(n,e,t,i=48,a=0,r=0)=>Array.from({length:i+1},(o,s)=>{let l=e+(t-e)*s/i;return[a+n*xl(l),r+n*gl(l)]}),Qi=(n,e,t=0,i=0)=>[[t-n/2,i-e/2],[t+n/2,i-e/2],[t+n/2,i+e/2],[t-n/2,i+e/2]];function ci(n,e,t,i,a,r=8){return[...ln(a,-kn/2,0,r,t-a,e+a),...ln(a,0,kn/2,r,t-a,i-a),...ln(a,kn/2,kn,r,n+a,i-a),...ln(a,kn,1.5*kn,r,n+a,e+a)]}function La(n,e=10){return new Ea(n.map(([i,a])=>new H(i,a,0)),!1,"centripetal").getPoints(e*(n.length-1)).map(i=>[i.x,i.y])}function zr(n,e=28,t=9){let i=new Ea(n.map(d=>new H(d[0],d[1],d[2])),!1,"centripetal"),a=new Ea(n.map(d=>new H(d[3],d[4]??d[3],0)),!1,"catmullrom",.5),r=t*(n.length-1),o=[],s=[];for(let d=0;d<=r;d++){let f=i.getPoint(d/r),x=a.getPoint(d/r);for(let g=0;g<e;g++){let m=2*kn*g/e;o.push(f.x+qf(x.x)*xl(m),f.y+qf(x.y)*gl(m),f.z)}}let l=n.at(-1)[2]>n[0][2],c=(d,f,x)=>l?s.push(d,f,x):s.push(d,x,f);for(let d=0;d<r;d++)for(let f=0;f<e;f++){let x=d*e+f,g=d*e+(f+1)%e;c(x,g,g+e),c(x,g+e,x+e)}let u=o.push(n[0][0],n[0][1],n[0][2])/3-1,h=o.push(...n.at(-1).slice(0,3))/3-1;for(let d=0;d<e;d++)c(u,(d+1)%e,d),c(h,r*e+d,r*e+(d+1)%e);let p=new wt;return p.setAttribute("position",new nt(o,3)),p.setIndex(s),p.computeVertexNormals(),p}var{sin:Xf,cos:Fb,PI:jf,max:Yf}=Math,Fr=n=>tt(n,"ring")==="en el canto",Ci=n=>["subsolaris","orbis"].includes(n.model)&&tt(n,"base")==="basculante",Zf=n=>({subsolaris:.37,orbis:.58})[n.model]*n.size;function Td(n){let e=Zf(n),t=e+2.5,i=.42*e,a=e*Xf(Ni*jf/180)+4;return{rb:e,cheek:t,foot:i,clear:a,top:Yf(13,.3*e),ground:Math.hypot(t+4,i)+(Fr(n)?2.5:6)}}var Or=n=>n.model?Ci(n)?Td(n).ground:n.model==="subsolaris"||n.model==="orbis"?Zf(n):["cielo","chronos","polaris"].includes(n.model)&&n.stand!=="de suelo"&&n.mount!=="colgante"?(Fr(n)?.385:.415)*n.size:34:62,Da=n=>!!n.model&&n.model!=="patio"&&n.model!=="vetro"&&n.mount!=="colgante"&&n.stand!=="de suelo",Ad=(n,e,t)=>new Ne().makeTranslation(n,e,t);var Ua=(n,e,t)=>Fr(n)?Yf(t,nn(e).height):t;function Ob({w:n,h:e,plan:t},i,a){let{radius:r,level:o}=nn(i),s=96,l=.06,c=[],u=[],h=[];for(let d of[0,1])for(let f=0;f<=s;f++){let x=12*f/s-6,g=(t.centre+12*d+x)*jf/12;for(let _ of[t.from,t.to]){let v=r(_)+l,[b,C]=t.spot(d,x,_);c.push(v*Xf(g),v*Fb(g),a+o(_)+l),u.push(b/n,1-C/e)}let m=2*(d*(s+1)+f);f<s&&h.push(m,m+1,m+3,m,m+3,m+2)}let p=new wt;return p.setAttribute("position",new nt(c,3)),p.setAttribute("uv",new nt(u,2)),p.setIndex(h),p}function yl(n,{put:e,sheet:t,drawn:i,z:a,radius:r}){let o=[],s=tt(n,"ring");if(s===Oi)l();else if(s){let{r0:c,r1:u,r4:h,split:p,end:d,height:f,rim:x,radius:g,level:m}=nn(r),_=u+1.6,v=p+.2;e("canto","Canto de las horas",Je([[u,a],[_,a],[_,a+m(p)],[g(p),a+m(p)],[c,a+f],[u,a+f]]),"marfil",{frame:"ground",split:[0,0,-2.5],note:"\xD8 "+(2*g(p)).toFixed(0)+" \xD7 "+f.toFixed(1)+" mm. Se pega al borde de la base. Las 12 h miran al sur"}),e("anillo","Banda de las ciudades",Je([[_+.2,a+x],[g(d),a+x],[g(v),a+m(v)],[_+.2,a+m(v)]]),"marfil",{frame:"ground",split:[0,0,-2.75],note:"Entra por debajo y gira con el dedo, a ras de las horas"}),e("filete","Filete del canto",Je([[_+.05,a],[h,a],[h,a+x-.4],[h-.3,a+x-.1],[_+.05,a+x-.1]]),"oro",{frame:"ground",split:[0,0,-3],note:"\xD8 "+(2*h).toFixed(0)+" mm. Se pega al canto y sujeta la banda"});for(let[b,C]of[["anillo-horas",!1],["anillo-ciudades",!0]])o.push({sheet:i[b],geo:Ob(i[b],r,a),frame:"ground",tone:"marfil",spin:C,place:Ad(0,0,0)})}if(tt(n,"table")){let{inner:c,outer:u}=ja(r,s);e("aro-ano","Aro del a\xF1o",Je([[c,a],[u,a],[u,a+1.8],[u-.8,a+2.6],[c+1.4,a+2.6],[c,a+1.2]]),"marfil",{frame:"ground",split:[0,0,-2.9],note:"\xD8 "+(2*u).toFixed(0)+" \xD7 2,6 mm. Rodea la base con los minutos de cada fecha"}),o.push({sheet:i["aro-ano"],frame:"ground",tone:"marfil",place:Ad(0,0,a+2.64)})}return o;function l(){let{r1:c,r4:u,split:h,end:p}=nn(r,Oi),d=c+h,f=c+p;e("platillo","Platillo de las horas",Je([[c,a],[f,a],[f,a+1.2],[d,a+1.2],[d,a+2.4],[c+.4,a+2.4],[c,a+2]]),"marfil",{frame:"ground",split:[0,0,-2.5],note:"\xD8 "+(2*f).toFixed(0)+" \xD7 2,4 mm. Rodea la base. Las 12 h miran al sur"}),e("filete","Filete del platillo",Je([[f+.05,a],[u,a],[u,a+2.4],[u-.25,a+2.8],[f+.3,a+2.8],[f+.05,a+2.4]]),"oro",{frame:"ground",split:[0,0,-2.75],note:"Aro de alambre o pletina. Se pega al borde del platillo"}),e("anillo","Aro de las ciudades",Je([[d+.15,a+1.3],[f-.15,a+1.3],[f-.15,a+2.4],[d+.15,a+2.4]]),"marfil",{frame:"ground",split:[0,0,-2.15],note:"Gira con el dedo dentro del platillo"});for(let[x,g]of[["anillo-horas",!1],["anillo-ciudades",!0]])o.push({sheet:i[x],frame:"ground",tone:"marfil",spin:g,place:Ad(0,0,a+2.44)})}}var Bb=n=>(n>0?"+":n<0?"\u2212":"")+Math.abs(Math.round(n));function ea(n){let e=n.model||"libra",t={...Zt[e]||Dr};t.steps=[...t.steps],t.extra=[...t.extra||[]];let i=at(n),a=" La escala est\xE1 calculada para UTC "+Bb(n.zone)+". Con el otro horario del a\xF1o, cambia la lectura una hora.";e==="cielo"&&(n.mount==="colgante"&&(t.set="Desliza la argolla por el aro meridiano hasta que su \xEDndice marque tu latitud. Sujeta el cord\xF3n y deja que el reloj cuelgue libre y quieto.",t.steps[4]="Coloca las dos mejillas de la argolla sobre el canto del meridiano, con el separador entre ellas. Pasa el tornillo, el aro y el cord\xF3n. Debe correr con una ligera fricci\xF3n."),t.use="Desliza la esfera hasta la ranura de la fecha. Gira el reloj hasta que su sombra caiga en el centro de la banda y lee la hora."+(i?" La banda gira dentro del aro: ponla antes en la correcci\xF3n del d\xEDa con la tarjeta.":" La escala da la hora solar."),t.steps[1]="Pasa la varilla por la esfera. Las doce ranuras marcan el d\xEDa 1 de cada mes: compru\xE9balas con la regla de fechas. Encaja los extremos en los polos.",i&&(t.steps[2]="Introduce la banda graduada en el aro ecuatorial sin pegarla. Debe girar con el dedo y quedarse quieta.")),e==="chronos"&&(i&&n.gnomon==="usillo"?(t.accent="La silueta del usillo corrige la hora del Sol.",t.why="El Sol adelanta o atrasa hasta un cuarto de hora seg\xFAn la fecha. El usillo es m\xE1s grueso o m\xE1s fino a cada altura, y cada fecha usa una altura distinta. As\xED el borde de su sombra se desplaza justo lo necesario para dar la hora del reloj de pulsera.",t.use="Mira el centro de la banda. Lee la hora en el borde delantero de la sombra, el que avanza hacia las horas siguientes."+a,t.steps[2]="Monta el usillo de la mitad del a\xF1o en curso, con el extremo marcado N hacia el polo norte. Encaja la varilla en las dos ranuras.",t.steps[3]="Pega la banda graduada en el interior, con su centro en el arco meridiano. No la estires.",t.steps.push("Cambia de usillo en los dos solsticios, hacia el 21 de junio y el 21 de diciembre."),t.check="Compara la lectura con un reloj en cuatro fechas separadas. Un usillo montado al rev\xE9s falla sobre todo en noviembre y febrero.",t.math="El cuerpo es la envolvente de los rayos de borde de cada fecha. En el modelo el error no pasa de 1 minuto salvo unos 22 d\xEDas junto a los solsticios, con un m\xE1ximo cercano a 4 minutos."):i?t.use="El centro de la sombra se\xF1ala la hora civil de la fecha elegida. Para otra fecha, gira la banda la diferencia que indica la tabla."+a:t.use="El centro de la sombra se\xF1ala la hora solar. Suma la correcci\xF3n de la tabla para obtener la civil."),e==="polaris"&&i&&(t.use="Gira el aro hasta la correcci\xF3n del d\xEDa con la tarjeta. Despu\xE9s lee la hora civil donde la sombra corta el aro. Sobre el mapa, la sombra recorre el meridiano que est\xE1 en el mediod\xEDa solar."+a),e==="subsolaris"&&(t.use="El frente est\xE1 abierto para que entre el Sol, as\xED que la pantalla da la hora mientras el Sol est\xE9 en la mitad del cielo del mediod\xEDa. Busca el punto de luz. La curva horaria da la hora"+(i?" civil":" solar")+" y el paralelo, la \xE9poca del a\xF1o."+(i?" Hay una pantalla de diciembre a junio y otra de junio a diciembre."+a:""),Math.abs(n.latitude)<23.5&&(t.set+=" Entre los tr\xF3picos, gira la pantalla media vuelta cuando el Sol del mediod\xEDa cambie de lado.")),e==="orbis"&&(t.use="Mira el punto de luz a trav\xE9s del bloque. La curva da la hora"+(i?" civil":" solar")+" y el paralelo, la \xE9poca del a\xF1o."+(i?" Cambia el difusor en los solsticios: hay uno para cada mitad del a\xF1o."+a:""),n.shape==="ancho arriba"&&(t.why="La luz entra por toda la cara superior y se dobla hacia la vertical. Un disco negro da sombra sobre el mapa y su orificio central deja pasar un rayo. El punto brillante se lee dentro de esa sombra.",t.steps[1]="Pega el disco negro en el centro de la cara superior. El orificio queda en el eje del bloque.",t.steps[3]="Asienta el cono en el aro, con la cara ancha hacia arriba. La base apoya en el difusor, sin adhesivo en la zona de lectura.")),e==="vetro"&&i&&(t.why="El estilo es paralelo al eje de la Tierra. La sombra de su punta sube y baja con las estaciones, y la ecuaci\xF3n del tiempo la aparta a los lados. Por eso cada hora civil dibuja un ocho sobre la placa en lugar de una recta.",t.use="Lee con la punta: su sombra debe tocar la curva en ocho de cada hora. La l\xEDnea clara vale de diciembre a junio y la dorada, de junio a diciembre."+a,t.math="Cada ocho re\xFAne los puntos donde cae la sombra de la punta a la misma hora civil durante un a\xF1o. Su altura depende de la declinaci\xF3n y su anchura, de la ecuaci\xF3n del tiempo.",t.check="En el centro de cada ocho las dos ramas casi coinciden, a mediados de abril y a finales de agosto. Son buenas fechas para comprobar la placa."),e==="patio"&&i&&(t.use="Coloca los pies sobre la fecha y junta las manos por encima de la cabeza. Lee la hora hacia la que apunta tu sombra y suma los minutos grabados junto al mes."+a,t.steps[1]="Sit\xFAa las horas con dos cintas m\xE9tricas y el fichero de coordenadas. Las 12 civiles no quedan en la l\xEDnea norte: la separaci\xF3n es de "+Math.abs(Math.round(qn(n)))+" minutos.");let r=" La escala de latitud est\xE1 en la cara oeste del arco. Se lee en el canto sur de la mejilla.";if(e==="cielo"&&n.mount==="colgante"?t.set+=" El \xEDndice es el canto sur de la argolla.":["cielo","chronos","polaris"].includes(e)&&!zt(n)&&(t.set=t.set.replace(/con el centro del separador\./,"con el canto sur de las mejillas.")+r),e==="cielo"&&i&&t.extra.push(["La curva de fechas","En el lado de medianoche la banda lleva grabado un ocho, el analema. Gira la banda hasta que el punto de la fecha quede en el canto del arco: la correcci\xF3n del d\xEDa ya est\xE1 puesta. Las rayas cortas marcan el d\xEDa 1 de cada mes. Para otro lugar, suma adem\xE1s 4 minutos por grado de longitud."]),e==="polaris"&&(t.extra.push(["Girar el mapa y el aro","El canto del mapa lleva las longitudes cada 5\xB0 y los husos cada 15\xB0. Gira el mapa hasta que la longitud del lugar quede en el arco meridiano. Despu\xE9s pon las 12 del aro frente a su huso y mu\xE9velas los minutos de la tabla. Las rayas de un minuto a cada lado de las 12 sirven para eso."]),zt(n))){let{floorRod:o,R:s}=Bn(e,n.size,n),l=Math.min(o.span[1],Math.max(o.span[0],Math.abs(n.latitude))),c=o.reach(l),u=h=>(h/10).toFixed(1).replace(".",",")+" cm";t.set="Traza en el suelo la l\xEDnea norte\u2013sur verdadera. Pon el apoyo del borde al "+(n.latitude<0?"sur":"norte")+" y el de la punta a "+u(Math.hypot(c,s))+", sobre la misma l\xEDnea. Apoya el disco y la varilla, y ancla los dos apoyos.",t.steps=["Encaja el aro horario en el canto del mapa. Debe girar con la mano y quedarse quieto.","Atornilla el buje en el centro del disco, por la cara que mira al suelo.","Pega la escala en la varilla, con la marca de cada latitud medida desde la punta inferior.","Pasa la varilla por el buje hasta la marca de tu latitud: deben asomar "+u(c)+". Aprieta el prisionero.","Ancla los apoyos con pernos y comprueba la inclinaci\xF3n con un transportador: el disco forma "+(90-l).toFixed(1).replace(".",",")+"\xB0 con el suelo."],t.extra.push(["Por qu\xE9 funciona","El disco, la varilla y el suelo forman un tri\xE1ngulo rect\xE1ngulo. La parte de varilla bajo el disco mide el radio dividido por la tangente de la latitud. Al deslizarla cambia la inclinaci\xF3n, de "+o.span[0]+"\xB0 a "+o.span[1]+"\xB0. M\xE1s cerca del ecuador la varilla ser\xEDa demasiado larga."])}return e==="subsolaris"&&n.dome==="esfera completa"&&(t.use=t.use.replace(/^.*?mediodía\. /,"")+" La media esfera recoge el punto a cualquier hora. Tiene que ser transparente, porque el rayo la cruza antes de llegar al espejo.",t.why+=" Con la esfera completa se ve el mundo entero, a cambio de un punto algo menos brillante."),e==="vetro"&&(n.fix==="girado al sur"&&(t.set="Mide el desv\xEDo de la pared y escr\xEDbelo en el taller. Corta las cuatro patas con las longitudes de la lista: as\xED la placa mira al "+(n.latitude<0?"norte":"sur")+" aunque la pared no lo haga. Nivela el borde superior.",t.extra.push(["Cambiar de pared","Las l\xEDneas de la placa no dependen de la pared. Escribe el nuevo desv\xEDo y corta otras cuatro patas. La propia pared puede dar sombra a primera o a \xFAltima hora."])),tt(n,"table")&&t.extra.push([qa(n)==="analema"?"El ocho de arriba":"La gr\xE1fica de arriba",i?"Muestra cu\xE1nto adelanta o atrasa el Sol cada mes. Es una explicaci\xF3n: las curvas horarias ya incluyen esos minutos y no hay que sumarlos.":"Da los minutos que se suman a la hora del Sol seg\xFAn el mes."])),(Ci(n)||e==="libra"&&n.base!=="fija")&&(t.set+=" La base se inclina entre dos mejillas. El \xEDndice se\xF1ala la latitud: en casa, la tuya.",t.extra.push(["La base basculante","El reloj est\xE1 calculado para una latitud. Si lo llevas a otra, incl\xEDnalo la diferencia y volver\xE1 a ver el Sol igual que en casa."+(e==="libra"?" Vale para todo el hemisferio norte.":" Admite 15\xB0 a cada lado.")]),e==="libra"&&(t.steps=t.steps.map(o=>o.replace(/cuña/g,"horquilla")))),tt(n,"ring")&&e!=="patio"&&t.extra.push(["El anillo de zonas","Tiene dos escalas. La fija son horas, de 0 a 24, con una raya cada 10 minutos y la noche en azul. La otra lleva ciudades y gira. No marca grados ni direcciones. G\xEDrala hasta que tu ciudad quede frente a la hora le\xEDda. Cada ciudad queda entonces frente a su propia hora. Ejemplo de invierno: con Zaragoza en las 13 h, Londres est\xE1 en las 12 h y Tokio en las 21 h, de noche. El asterisco indica que en verano all\xED es una hora m\xE1s. Las rayas finas son los dem\xE1s husos: mira el de tu destino en la tabla de ciudades y cu\xE9ntalo desde una ciudad con nombre, con ayuda de las horas"+(i?".":". Con la escala solar, usa el nonio: pon la raya de los minutos del mes frente a la hora le\xEDda y tu ciudad marcar\xE1 la hora civil.")]),e!=="vetro"&&qa(n)&&t.extra.push(["El aro del a\xF1o",(qa(n)==="analema"?"Lleva dos veces el analema, la figura que dibuja el Sol si se mira a la misma hora todo el a\xF1o. Busca la fecha en el ocho: las rayas largas son el d\xEDa 1 de cada mes y las cortas, el 11 y el 21. La l\xEDnea que pasa por ese punto da los minutos, de +15 a \u221215.":"Cada mes tiene tres cifras, una por decena, con los minutos del d\xEDa central. La l\xEDnea dorada dibuja el mismo valor.")+" "+({"Ecuaci\xF3n del tiempo \xB7 la escala ya la incluye":"La escala de este reloj ya cuenta esos minutos: no los sumes.","Minutos que hay que girar la escala":"Son los minutos que se gira la escala ese d\xEDa."}[Xa(n)]||"S\xFAmalos a la hora que marca el Sol.")]),["subsolaris","orbis","vetro"].includes(e)&&tt(n,"seasons")!=="ninguno"&&t.extra.push(["Las curvas del a\xF1o","Cada curva es el camino de la luz el d\xEDa 21 de un mes. El Sol sube y baja por la misma altura, as\xED que casi todas valen para dos meses. Una fecha propia tambi\xE9n se\xF1ala a su d\xEDa gemelo."]),e==="libra"&&i&&(t.use+=" Para leer la hora civil, gira el limbo la correcci\xF3n del d\xEDa antes de fijarlo con la pinza."),t}var kb={ES:"Europe/Madrid",GB:"Europe/London",DE:"Europe/Berlin",FR:"Europe/Paris",IT:"Europe/Rome",JP:"Asia/Tokyo",CN:"Asia/Shanghai",AR:"America/Argentina/Buenos_Aires",EC:"America/Guayaquil",PT:"Europe/Lisbon",IN:"Asia/Kolkata",NL:"Europe/Amsterdam"};function Vb(n,e,t){return e==="ES"&&t<-13?"Atlantic/Canary":{"New York":"America/New_York",Sydney:"Australia/Sydney",S\u00EDdney:"Australia/Sydney","Ciudad de M\xE9xico":"America/Mexico_City","Los Angeles":"America/Los_Angeles"}[n]||kb[e]||""}function vl(n,e,t){let i=Date.parse(n+"T00:00Z")+e*1e3,a=new Intl.DateTimeFormat("en-GB",{timeZone:t,year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"}),r=i;for(let o=0;o<4;o++){let s=Object.fromEntries(a.formatToParts(r).map(c=>[c.type,+c.value])),l=Date.UTC(s.year,s.month-1,s.day,s.hour%24,s.minute,s.second)-i;if(!l)return(i-r)/36e5;r-=l}throw RangeError("Hora local inexistente")}function Cd(){try{return JSON.parse(localStorage.getItem("solar.place.3"))||{}}catch{return{}}}function Kf(n){try{localStorage.setItem("solar.place.3",JSON.stringify({...Cd(),...n,city:"Personalizada"}))}catch{}}var Jf=[["Zaragoza","ES",41.65,-.89],["Madrid","ES",40.42,-3.7],["Quito","EC",-.18,-78.47],["Buenos Aires","AR",-34.6,-58.38],["S\xEDdney","AU",-33.87,151.21]],$f=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");function Qf({root:n,lat:e,lon:t,name:i,elev:a,zone:r,select:o,commit:s}){n.classList.add("sunPlace");let l=n.querySelector("#atlas"),c=n.querySelector("#matches"),u=document.createElement("small");u.setAttribute("role","status"),l.after(u);let h,p=()=>h?.setAttribute("transform","translate("+(180+Number(t.value))+" "+(90-Number(e.value))+")");for(let x of[e,t])x.addEventListener("input",p),x.addEventListener("change",()=>{x.value&&x.checkValidity()&&(i.value="",o.value="Personalizada",u.textContent="Verifica el huso de las coordenadas.")});function d([x,g,m,_]){if(m<Number(e.min)){u.textContent="Libra requiere una latitud del hemisferio norte.",o.value="Personalizada";return}i.value=x,e.value=(+m).toFixed(4),t.value=(+_).toFixed(4),o.value="Personalizada",a.value=0,c.replaceChildren();let v=Vb(x,g,+_);v&&(r.value=v),u.textContent=v?"Comprueba la altitud del lugar.":"Verifica el huso y la altitud del punto elegido.",p(),s()}if(!o.options.length)for(let x of[...Jf.map(g=>g[0]),"Personalizada"])o.add(new Option(x,x));o.value="Personalizada",o.onchange=x=>{x.stopPropagation();let g=Jf[o.selectedIndex];g&&d(g)};function f(){l.innerHTML='<svg class="world" viewBox="0 0 360 180" aria-label="Elige un punto o introduce las coordenadas debajo"><path fill="#557575" fill-rule="evenodd" d="'+coast+'"/><path stroke="#b2d8d5" opacity=".32" d="M0 90H360M180 0V180"/><circle r="4" fill="#ffbf64" stroke="#151b1e" stroke-width="2"/></svg>';let x=l.firstChild;h=x.lastChild,p(),x.onclick=g=>{let m=new DOMPoint(g.clientX,g.clientY).matrixTransform(x.getScreenCTM().inverse());d(["","",Math.max(-90,Math.min(90,90-m.y)),Math.max(-180,Math.min(180,m.x-180))])},i.oninput=()=>{let g=$f(i.value.trim());if(c.replaceChildren(),g.length<2)return;let m={London:"londres",Lisbon:"lisboa",Tokyo:"tokio",Beijing:"pekin","New York":"nueva york",Sydney:"sidney"};for(let _ of cities.filter(v=>$f(v[0]).startsWith(g)||m[v[0]]?.startsWith(g)).slice(0,6)){let v=document.createElement("button");v.type="button",v.textContent=_[0]+" \xB7 "+_[1],v.onclick=()=>d(_),c.append(v)}}}if(typeof coast<"u"&&typeof cities<"u")f();else{let x=document.createElement("script");x.src="/sunring-design/atlas.js",x.onload=()=>{f(),document.dispatchEvent(new Event("solar-atlas"))},x.onerror=()=>u.textContent="Mapa no disponible. Puedes introducir las coordenadas.",document.head.append(x)}return p}var Rd=Math.round,Jt=n=>(Rd(n)>0?"+":Rd(n)<0?"\u2212":"")+Math.abs(Rd(n)),Is=n=>[Math.floor(Bt(n)/3600),Math.floor(Bt(n)/60)%60].map(e=>String(e).padStart(2,"0")).join(":"),Pd=(n,e)=>{if(n.autoZone&&n.tz)try{return vl(e,43200,n.tz)}catch{}return n.zone};function Id(n){let e=yt(n),t=Math.min(Pd(n,e+"-01-01"),Pd(n,e+"-07-01")),i=Gt(n),a=ra(n.date),r=60*t-4*n.longitude,o=60*(n.zone-t),s=i.solar-a*60,l=s+r*60,c=l+o*60,u=Ut(e).days.map(d=>({...d,total:60*Pd(n,d.date)-4*n.longitude-d.e})),h=[["Hora solar aparente",Is(i.solar),"La que marca la sombra. Son las 12 cuando el Sol cruza tu meridiano."],["Hora solar media",Is(s),Jt(-a)+" min \xB7 se resta la ecuaci\xF3n del tiempo del d\xEDa"],["Hora del huso",Is(l),Jt(r)+" min \xB7 4 minutos por cada grado que te separa del meridiano "+(t<0?"\u2212":"")+Math.abs(t*15)+"\xB0"],["Hora civil",Is(c),o?Jt(o)+" min \xB7 horario de verano":"Sin horario de verano en esta fecha"]],p=Array.from({length:12},(d,f)=>[1,15].map(x=>u.find(g=>g.month===f&&g.day===x)));return{steps:h,days:u,table:p,lon:r,winter:t}}var Ld=[["A Coru\xF1a",-8.41,1],["Zaragoza",-.89,1],["Las Palmas",-15.42,0],["Ciudad de M\xE9xico",-99.13,-6],["Quito",-78.47,-5],["Buenos Aires",-58.38,-3]].map(([n,e,t])=>{let i=60*t-4*e;return{name:n,lon:e,zone:t,minutes:i,noon:Is(43200+i*60)}}),Dd="Ene Feb Mar Abr May Jun Jul Ago Sep Oct Nov Dic".split(" ");function Hb(n,e,t,i,a={l:12,r:3,t:4,b:8}){let r=n.map(e),o=Math.floor((Math.min(...r)-2)/10)*10,s=Math.ceil((Math.max(...r)+2)/10)*10,l=s-o>70?20:10,c=d=>a.l+(t-a.l-a.r)*d/(n.length-1),u=d=>i-a.b-(d-o)*(i-a.b-a.t)/(s-o),h=[[]];r.forEach((d,f)=>{f&&Math.abs(d-r[f-1])>20&&h.push([]),h.at(-1).push([c(f),u(d)])});let p=[];for(let d=o;d<=s;d+=l)p.push([d,u(d)]);return{lines:h,ticks:p,x:c,y:u,values:r,w:t,h:i,pad:a,months:n.flatMap((d,f)=>d.day===1?[[Dd[d.month],c(f),c(f+15)]]:[])}}function Gb(n,e,t,i={l:14,r:8,t:6,b:12},a=5){let r=c=>i.l+(e-i.l-i.r)*(c+18)/36,o=c=>t-i.b-(t-i.t-i.b)*(c+25)/50,s=c=>[r(-c.e),o(c.dec)],l=[];return n.forEach((c,u)=>{if(![1,11,21].includes(c.day))return;let h=s(c),p=s(n[(u+n.length-1)%n.length]),d=s(n[(u+1)%n.length]),f=Math.hypot(d[0]-p[0],d[1]-p[1]),x=[-(d[1]-p[1])/f,(d[0]-p[0])/f],g=[0,3].includes(c.month)?1:-1;l.push({day:c.day,at:h,normal:x,label:c.month===8?[h[0]-a*2.2,h[1]]:[h[0]+g*a*1.25*x[0],h[1]+g*a*x[1]],text:"1 "+Dd[c.month].toLowerCase()})}),{w:e,h:t,pad:i,line:[...n,n[0]].map(s),marks:l,xs:[-15,-10,-5,0,5,10,15].map(c=>[c,r(c)]),ys:[-20,-10,0,10,20].map(c=>[c,o(c)])}}function em(n,e){let t=Gb(e,360,420,{l:34,r:14,t:12,b:26},15),{w:i,h:a,pad:r}=t,o=n.createElement("figure"),s=l=>l.toFixed(1);return o.className="timeChart",o.innerHTML='<figcaption>El analema \xB7 altura del Sol y minutos que se suman</figcaption><svg viewBox="0 0 '+i+" "+a+'" role="img" aria-label="Analema del a\xF1o"><g class="net">'+t.xs.map(([,l])=>'<path d="M'+s(l)+" "+r.t+"V"+(a-r.b)+'"/>').join("")+t.ys.map(([,l])=>'<path d="M'+r.l+" "+s(l)+"H"+(i-r.r)+'"/>').join("")+'</g><g class="tags">'+t.xs.map(([l,c])=>'<text x="'+s(c)+'" y="'+(a-9)+'" text-anchor="middle">'+Jt(l)+"</text>").join("")+t.ys.map(([l,c])=>'<text x="'+(r.l-6)+'" y="'+s(c+3.5)+'" text-anchor="end">'+Jt(l)+"\xB0</text>").join("")+t.marks.filter(l=>l.day===1).map(l=>'<text x="'+s(l.label[0])+'" y="'+s(l.label[1]+3.5)+'" text-anchor="middle">'+l.text.slice(2)+"</text>").join("")+'</g><polyline points="'+t.line.map(l=>l.map(s).join(",")).join(" ")+'"/><g class="marks">'+t.marks.map(l=>'<circle cx="'+s(l.at[0])+'" cy="'+s(l.at[1])+'" r="'+(l.day===1?3.6:1.8)+'"/>').join("")+"</g></svg>",o}function Ud(n,e,t,i){let o=Hb(e,t,360,150,{l:34,r:8,t:10,b:22}),s=n.createElement("figure"),l=f=>f.toFixed(1);s.className="timeChart",s.innerHTML='<figcaption></figcaption><svg viewBox="0 0 360 150" role="img"><g class="net">'+o.ticks.map(([,f])=>'<path d="M'+o.pad.l+" "+l(f)+"H"+(360-o.pad.r)+'"/>').join("")+'</g><g class="tags">'+o.ticks.map(([f,x])=>'<text x="'+(o.pad.l-6)+'" y="'+l(x+3.5)+'" text-anchor="end">'+Jt(f)+"</text>").join("")+o.months.map(([f,,x])=>'<text x="'+l(x)+'" y="143" text-anchor="middle">'+f+"</text>").join("")+"</g>"+o.lines.map(f=>'<polyline points="'+f.map(x=>x.map(l).join(",")).join(" ")+'"/>').join("")+'<g class="cursor" visibility="hidden"><path d="M0 '+o.pad.t+"V"+(150-o.pad.b)+'"/><circle r="4"/></g></svg><output></output>';let[c,u,h]=s.children,p=u.querySelector(".cursor");c.textContent=i,u.setAttribute("aria-label",i);let d="Toca o recorre la curva para ver un d\xEDa.";return h.textContent=d,u.onpointermove=u.onpointerdown=f=>{let x=u.getBoundingClientRect(),g=Math.max(0,Math.min(e.length-1,Math.round(((f.clientX-x.left)*360/x.width-o.pad.l)/(360-o.pad.l-o.pad.r)*(e.length-1))));p.setAttribute("visibility","visible"),p.setAttribute("transform","translate("+l(o.x(g))+" 0)"),p.lastChild.setAttribute("cy",l(o.y(o.values[g]))),h.textContent=e[g].day+" "+Dd[e[g].month].toLowerCase()+" \xB7 "+Jt(o.values[g])+" min"},u.onpointerleave=()=>{p.setAttribute("visibility","hidden"),h.textContent=d},s}var{abs:Ls,sqrt:Wb,hypot:Nd,round:qb}=Math,ta=n=>(n/1e3).toFixed(2).replace(".",",");function Ds(n){let{A:e,B:t,hours:i,hour:a,dates:r}=ni(n),o=Wb(Math.max(0,e*e-t*t)),s=i.map(l=>{let[c,u]=a(l*60);return{h:l,x:c,y:u,west:Nd(c+e,u),east:Nd(c-e,u)}});return{A:e,B:Ls(t),c:o,rows:s,dates:r.map(([l,c],u)=>({label:l.slice(8).replace(/^0/,"")+" "+Xl[u>>1],y:c})),rope:2*e+2*o}}function Us(n,e=178){let{A:t,B:i,c:a,rows:r,dates:o}=Ds(n),s=(e-52)/(2*t),l=Math.max(i*s,n.size*.23*s,16),c=2*l+44,u=(e-14)/2,h=16+l,p=(w,E)=>[u+w*s,h-E*s],d=[],f=[],x=(w,E=0)=>d.push({points:w,type:E}),g=(w,E,R,I=3,y=0)=>f.push({x:w,y:E,t:R,size:I,rot:y}),m=(w,E,R=.9)=>x(Array.from({length:17},(I,y)=>[w+R*Math.cos(y*Math.PI/8),E+R*Math.sin(y*Math.PI/8)])),_=(w,E,R,I=0)=>{let y=Ls(w[1]-E[1])<1e-6;x([w,E]);for(let z of[w,E])x([[z[0]-1.1,z[1]+1.1],[z[0]+1.1,z[1]-1.1]]);let M=[(w[0]+E[0])/2,(w[1]+E[1])/2];y?g(M[0]+I,M[1]-2,R,3.2):g(M[0]+2.2,M[1],R,3.2,90)};x(Array.from({length:121},(w,E)=>p(t*Math.sin(E*Math.PI/60),i*Math.cos(E*Math.PI/60))),2),x([p(-t*1.05,0),p(t*1.05,0)],2),x([[u,h+l+3],[u,8]],1),x([[u-1.6,11],[u,7],[u+1.6,11]],1),g(u,4,"N",4.2),x([p(-.1225*2*t,.23*2*t),p(.1225*2*t,.23*2*t),p(.1225*2*t,-.23*2*t),p(-.1225*2*t,-.23*2*t),p(-.1225*2*t,.23*2*t)],2);for(let[w,E]of o.entries())if(w%2===0){let[R,I]=p(0,E.y);x([[R,I],[R+(w<12?-3:3),I]],1)}for(let{h:w,x:E,y:R}of r){let[I,y]=p(E,R),M=Nd(I-u,y-h)||1,z=Ls(I-u)<4;m(I,y,1.1),g(z?I+(I<u?-4.4:4.4):I+(I-u)/M*4.6,y+(y-h)/M*4.6,String(w),3.6)}for(let[w,E]of[[-t,"O"],[t,"E"]]){let[R,I]=p(w,0);x([[R-1.5,I-1.5],[R+1.5,I+1.5]],1),x([[R-1.5,I+1.5],[R+1.5,I-1.5]],1),g(R+(w<0?-13.5:13.5),I,"Estaca "+E,2.7)}for(let w of[-a,a]){let[E,R]=p(w,0);m(E,R,.7),g(E,R+3.6,"F",2.8)}let v=h+l;_([u-t*s,v+17],[u+t*s,v+17],ta(2*t)+" m");for(let w of[-t,t])x([[u+w*s,h+2],[u+w*s,v+18]],2);a*s>4&&(_([u-a*s,v+9],[u,v+9],ta(a)+" m",a*s>30?-a*s*.2:0),_([u,v+9],[u+a*s,v+9],ta(a)+" m",a*s>30?a*s*.2:0));let b=e-8;_([b,h-i*s],[b,h+i*s],ta(2*i)+" m");for(let w of[-i,i])x([p(0,w),[b+1,h-w*s]],2);let[C]=p(-.1225*2*t,0);return g(C-2.4,h,ta(.46*2*t)+" m",2.7,-90),g(e/2,c-3,"Escala aproximada 1:"+qb(1/s)+" \xB7 cotas en metros \xB7 F: focos de la elipse",2.9),{name:"plano-acotado",title:"Plano acotado",w:e,h:c,paths:d,texts:f,outline:[]}}function zd(n,e){let{A:t,c:i,rope:a,rows:r}=Ds(n),o=ta,s=r.reduce((l,c)=>Ls(c.x)<Ls(l.x)?c:l,r[0]);return["Clava una estaca en el centro. Cuelga una plomada de un tr\xEDpode sobre ella. Marca su sombra "+(e?"a las "+e+" del d\xEDa elegido, que es el mediod\xEDa solar":"en el mediod\xEDa solar")+". Esa l\xEDnea va de norte a sur.","Traza la perpendicular con un tri\xE1ngulo de 3, 4 y 5: mide 3 m sobre la l\xEDnea norte y 4 m sobre la otra. La diagonal debe medir 5 m.","Sobre la perpendicular, clava la estaca O a "+o(t)+" m al oeste del centro y la estaca E a "+o(t)+" m al este. Entre ellas hay "+o(2*t)+" m.","Para cada hora, engancha una cinta en cada estaca. Cruza las dos distancias de la tabla en el lado indicado y marca el punto.","Comprueba la curva con el m\xE9todo del jardinero: clava dos piquetes en los focos, a "+o(i)+" m del centro, y pasa una cuerda cerrada de "+o(a)+" m. Tensa la cuerda con una tiza y gira. La tiza pasa por todas las horas.","Mide el calendario desde el centro sobre la l\xEDnea norte\u2013sur. Coloca la losa con junio hacia el norte.","Antes de fijar nada, ponte sobre la fecha y comprueba dos horas separadas. La de las "+s.h+" es la m\xE1s pr\xF3xima a la l\xEDnea norte\u2013sur."]}var Na=class{parse(e,t={}){t=Object.assign({binary:!1},t);let i=t.binary,a=[],r=0;e.traverse(function(m){if(m.isMesh){let _=m.geometry,v=_.index,b=_.getAttribute("position");r+=v!==null?v.count/3:b.count/3,a.push({object3d:m,geometry:_})}});let o,s=80;if(i===!0){let m=r*2+r*3*4*4+80+4,_=new ArrayBuffer(m);o=new DataView(_),o.setUint32(s,r,!0),s+=4}else o="",o+=`solid exported
`;let l=new H,c=new H,u=new H,h=new H,p=new H,d=new H;for(let m=0,_=a.length;m<_;m++){let v=a[m].object3d,b=a[m].geometry,C=b.index,w=b.getAttribute("position");if(C!==null)for(let E=0;E<C.count;E+=3){let R=C.getX(E+0),I=C.getX(E+1),y=C.getX(E+2);f(R,I,y,w,v)}else for(let E=0;E<w.count;E+=3){let R=E+0,I=E+1,y=E+2;f(R,I,y,w,v)}}return i===!1&&(o+=`endsolid exported
`),o;function f(m,_,v,b,C){l.fromBufferAttribute(b,m),c.fromBufferAttribute(b,_),u.fromBufferAttribute(b,v),C.isSkinnedMesh===!0&&(C.applyBoneTransform(m,l),C.applyBoneTransform(_,c),C.applyBoneTransform(v,u)),l.applyMatrix4(C.matrixWorld),c.applyMatrix4(C.matrixWorld),u.applyMatrix4(C.matrixWorld),x(l,c,u),g(l),g(c),g(u),i===!0?(o.setUint16(s,0,!0),s+=2):(o+=`		endloop
`,o+=`	endfacet
`)}function x(m,_,v){h.subVectors(v,_),p.subVectors(m,_),h.cross(p).normalize(),d.copy(h).normalize(),i===!0?(o.setFloat32(s,d.x,!0),s+=4,o.setFloat32(s,d.y,!0),s+=4,o.setFloat32(s,d.z,!0),s+=4):(o+="	facet normal "+d.x+" "+d.y+" "+d.z+`
`,o+=`		outer loop
`)}function g(m){i===!0?(o.setFloat32(s,m.x,!0),s+=4,o.setFloat32(s,m.y,!0),s+=4,o.setFloat32(s,m.z,!0),s+=4):o+="			vertex "+m.x+" "+m.y+" "+m.z+`
`}}};var{PI:gt,abs:Kt,sin:Ri,cos:za,hypot:Cn}=Math,Br=(n,e)=>Array.from({length:n},(t,i)=>e(i)),$t=n=>Number(n.toFixed(3));function tm(n){return(n||"").split("M").slice(1).map(e=>(e.match(/[-.\d]+,[-.\d]+/g)||[]).map(t=>{let[i,a]=t.split(",").map(Number);return[i-180,90-a]}))}function nm(n,e=1,t=[],i=fi(n)){let a=n.model,r=Bn(a,n.size,n),{R:o,D:s,b:l}=r,c=[],u=[];if(vt[a])return Js(n);let h=!1,p=(D,A=0)=>{let S=[];function U(){S.length>1&&c.push({points:S,type:A,rim:h}),S=[]}for(let B of D){if(!B){U();continue}S.length&&Cn(...B.map((k,q)=>k-S[S.length-1][q]))>o*.32&&A===2&&U(),S.push(B)}U()},d=(D,A,S)=>u.push({p:D,t:String(A),rim:h,big:S}),f=a==="cielo"||a==="chronos",x=a==="polaris",g=a==="subsolaris",m=a==="vetro",_=Cs(n),v=at(n),b=Ut(yt(n)),C=b[i?"up":"down"],w=g&&Ti(n.latitude,li(n.latitude,dn(n.date||"2026-06-08")),n.dome==="esfera completa"),E=(D,A,S=0)=>[...Lt(D,A,S),A];if(f||x){h=!0;let D=n.division||(a==="chronos"?1:5);for(let A=0;A<1440;A+=D){let S=((A-_+1440)%1440-720)*gt/720;if(a==="chronos"&&Kt(S)>gt/2+1e-8||a==="cielo"&&v&&gt-Kt(Math.atan2(Ri(S),za(S)))<.17)continue;let U=A%60===0,B=A%15===0,k=(U?.32:B?.24:A%5===0?.16:.1)*(x?6.6:l),q=P=>x?E(o-P,S,e):E(o,S,-l/2+P);p([q(.1),q(.1+k)],U?1:0),U&&d(q(x?4.25:l*.7),A/60)}if(a==="cielo"&&v){let A=at(n)?-_+qn(n):0,S=B=>E(o,gt+(A-B.e)*gt/720,B.dec/23.44*l*.36),U=b.days;p([...U.filter((B,k)=>k%4===0),U[0]].map(S),1);for(let B of U)if(B.day===1){let k=S(B);p([E(o,k[3]-.012,k[2]),E(o,k[3]+.012,k[2])])}}if(x&&v)for(let A=-20;A<=20;A++){let S=(A-_+1440)%1440*gt/720;p([E(o-6.2,S,e),E(o-(A%5?5.6:5),S,e)],A?0:1)}if(!x)return{lines:c,labels:u};h=!1}let R=n.latitude*Ge,I=(D,A)=>{if(x)return A*e<0?null:Lt((o-8)*(1-Kt(A)/(gt/2)),D,e);let S=Ur(R,D,A),U=Nr(a,r,n,S);return!U||(g?w.inside(U.map(B=>B/o))<0:Cn(...U)>o)?null:U};if(!m){if(n.map!==!1)for(let D of t)p(D.map(([A,S])=>I((n.longitude-A)*Ge,S*Ge)),2);if(x){for(let D=0;D<24;D++)p([Lt(1.2,D*gt/12,e),Lt(o-8,D*gt/12,e)]);for(let D=1;D<=5;D++)p(Br(121,A=>Lt((o-8)*D/6,A*gt/60,e)));for(let D=-180;D<180;D+=5){let A=(n.longitude-D)*Ge;p([Lt(o-8,A,e),Lt(o-(D%15?8.9:9.8),A,e)],D%15?0:1),D%15===0&&d(Lt(o-11.4,A,e),D===-180?"12":(D>0?"+":D<0?"\u2212":"")+Kt(D/15),.62)}return{lines:c,labels:u}}}let y=m&&tt(n,"table"),M=D=>D&&Kt(D[0])<o*.95&&D[1]<s*(y?.035:.2)&&D[1]>-s*.56,z=[];for(let D=0;D<24;D++){let A=(D-12)*gt/12;if(m&&v){let S;for(let[U,B]of[[0,b.up],[1,b.down]])p(B.filter((k,q)=>q%4===0||q===B.length-1).map(({dec:k,e:q})=>{let P=Ur(R,Ys(n,D*60,q),k*Ge),V=P[2]>0?Nr(a,r,n,P):null;return!M(V)||V[1]<-.52*s?null:((!S||V[1]<S[1])&&(S=V),V)}),U);if(S){let U=[S[0]*.985,S[1]-s*.028,0],B=()=>[-1,1].every(k=>Cn(U[0]-k*(o-r.inset),U[1]+.58*s-r.inset)>s*.08);for(let k=0;k<8&&!B();k++)U[0]-=Math.sign(U[0])*s*.01;B()&&z.every(k=>Cn(k[0]-U[0],k[1]-U[1])>s*.035)&&(d(U,D),z.push(U))}}else if(m){let S=Pa(n),U=null;for(let q=-23;q<=23;q+=2){let P=Ur(R,A,q*Ge);if(P[2]>0&&S.transform(P)[2]>0){U=Nr(a,r,n,P);break}}if(!U)continue;let B=Math.min(o/Kt(U[0]),(U[1]>0?.22:.58)*s/Kt(U[1]));if(!Number.isFinite(B))continue;p([[0,0,0],U.map(q=>q*B*.84)],D===12?1:0);let k=U.map(q=>q*B*.91);for(let q=0;q<12&&[.22,-.58].some(P=>Cn(Kt(k[0])-(o-r.inset),k[1]-(P>0?P*s-r.inset:P*s+r.inset))<.075*s);q++)k=k.map(P=>P*.97);z.every(q=>Cn(q[0]-k[0],q[1]-k[1])>4)&&(d(k,D),z.push(k))}else{let S=V=>p(C.filter((X,G)=>G%4===0||G===C.length-1).map(({dec:X,e:G})=>I(Ys(n,V,G),X*Ge)),V===720?1:0);v?S(D*60):p(Br(91,V=>I(A,(V-45)*Ge)),D===12?1:0),g&&(v?S(D*60+30):p(Br(47,V=>I(A+gt/24,(V-23)*Ge))));let U=g?w.j<0:n.latitude<0,B=C.reduce((V,X)=>(U?X.dec>V.dec:X.dec<V.dec)?X:V),k=v?Ys(n,D*60,B.e):A,q=(g?27:28)*Ge*(U?-1:1),P=I(k,-q)||(g?null:I(k,q)||I(k,0));P&&z.every(V=>Cn(V[0]-P[0],V[1]-P[1],V[2]-P[2])>4)&&(d(P,D),z.push(P))}}return Ah(n,v&&!m?i:void 0).forEach(({dec:D,t:A,own:S},U)=>{let B=Br(361,le=>{let fe=Ur(R,(le-180)*Ge,D*Ge);if(m&&fe[2]<=0)return null;let pe=m?Nr(a,r,n,fe):I((le-180)*Ge,D*Ge);return m&&!M(pe)?null:pe});p(B,S||D===0||Kt(D)>23.4?1:0);let k=B.filter(Boolean),q=m||g?.62:.78,P=q*s*(m?.036:g?.04:.032),V=A.length*P*.52,X=le=>z.some(fe=>Kt(fe[0]-le[0])<(V+(fe.wide||s*.035))/2&&Cn(fe[1]-le[1],(fe[2]||0)-(le[2]||0))<P*1.02)||!!m&&[-1,1].some(fe=>Cn(le[0]-fe*(o-r.inset),le[1]+.58*s-r.inset)<s*.08),G=le=>m?M(le)&&Kt(le[0])+V/2<o*.96:Cn(le[0],le[1])+V*.3<o*.95,j=[],se=g?Math.floor(k.length*.2):0;for(let le of U%2?[k.slice().reverse(),k]:[k,k.slice().reverse()]){!g&&le.length>3&&j.push([le[0][0]+Math.sign(le[0][0])*(V/2+P*.3),le[0][1],0]);for(let fe of le.slice(se)){if(j.length>700)break;Cn(...fe.map((pe,ne)=>pe-le[0][ne]))>V*.62&&j.push(m?[fe[0],fe[1]+P*.6,0]:fe)}}let ee=j.find(le=>(g||G(le))&&!X(le));ee&&(d(ee,A,q),z.push(Object.assign([...ee],{wide:V})))}),m?(p([[-2,0,0],[2,0,0]],1),p([[0,2,0],[0,-2,0]],1)):g||d([0,o-2.5,0],"N"),{lines:c,labels:u}}function Fa(n,e=[]){let t=n.model,i=Bn(t,n.size,n),{R:a,D:r,H:o,b:s,aperture:l}=i,c=[],u=t==="polaris",h=t==="cielo"||t==="chronos",p=t==="vetro",d=t==="subsolaris",f=n.latitude<0?180:0,x=n.dome==="esfera completa",g=t==="cielo"?Fd(n):0,m=(R,I,y,M,z,F,D,A=2.4,S=()=>0)=>{let U=[],B=[];for(let{points:q,type:P,rim:V}of z.lines){let X=[],G=()=>{X.length>1&&U.push({points:X,type:P,rim:V}),X=[]};for(let j of q){let se=F(j);se?X.push(se):G()}G()}for(let{p:q,t:P,rim:V,big:X}of z.labels){let G=F(q);G&&B.push({x:G[0],y:G[1],t:P,rim:V,size:(X||1)*A,rot:S(G,V)})}let k={name:R,title:I,w:y,h:M,paths:U,texts:B,outline:D};return c.push(k),k},_=(R,I=a,y=a)=>({r:R,x:I,y}),v=(R,I)=>({points:[[0,0],[R,0],[R,I],[0,I]]});if(vt[t])return w();if(zt(n)){let R=r/160;for(let S of Fa({...n,size:160,stand:"de mesa",ring:!1,table:!1},e))(S.name==="norte"||S.name==="sur")&&c.push(im(S,R));let{low:I,span:y,radius:M}=i.floorRod,z=I[0]-I[1]+8,F=Math.max(30,2*gt*M),D={lines:[],labels:[]};for(let S=y[0];S<=y[1];S++){let U=I[0]+4-i.floorRod.reach(S);D.lines.push({points:[[0,U],[S%5?3:6,U]],type:S%5?0:1}),S%5===0&&D.labels.push({p:[10,U],t:S+"\xB0"})}let A=[];for(let S of Xb)if(S.latitude*n.latitude>0){let U=I[0]+4-i.floorRod.reach(Kt(S.latitude));if(Kt(S.latitude)<y[0]||Kt(S.latitude)>y[1]||A.some(B=>Kt(B-U)<3))continue;A.push(U),D.labels.push({p:[21,U],t:S.name,big:.8})}return m("varilla-latitud","Escala de latitud de la varilla",F,z,D,S=>S,[v(F,z)],2.6),w()}let b=at(n)&&(d||t==="orbis"),C=fi(n);for(let[R,I]of u?[[1,C],[-1,C]]:b?[[1,C],[1,!C]]:[[1,C]]){let y=nm(n,R,e,I),M=b?I?"diciembre-junio":"junio-diciembre":"",z=b?" \xB7 "+mh[I?"up":"down"]:"";if(d){let F=Ti(n.latitude,li(n.latitude,dn(n.date||"2026-06-08")),x);y.lines.push({points:Br(241,D=>{let A=D*gt/120;return F.at(A,F.reach(A)*.999).map(S=>S*a)}),type:1}),y.labels.push({p:F.at(gt/2,F.reach(gt/2)*.9).map(D=>D*a),t:F.j>0?"N":"S"})}if(h){let F=(t==="cielo"?2:1)*gt*a;m("banda-interior","Banda horaria interior",F,s,y,D=>{let A=D[3]-g;return[F/2+(g?Math.atan2(Ri(A),za(A)):A)*a,s/2-D[2]]},[v(F,s)],Math.min(s*.36,gt*a/12*.36),()=>f)}else if(d)for(let F=0;F<24;F++){let D=gt/24,A=(2*F+1)*D,S=2*a*D,U=k=>{let q=Math.atan2(k[0],k[1])-A,P=Math.atan2(Ri(q),za(q));if(Kt(P)>D+1e-8)return null;let V=Math.atan2(Cn(k[0],k[1]),k[2]);return[S/2+a*P*Ri(V),a*V]},B=Br(101,k=>{let q=gt/2*(k<51?k:101-k)/50;return[S/2+(k<51?1:-1)*a*D*Ri(q),a*q]});y.lines.some(k=>k.points.some(U))&&m((M&&M+"-")+"huso-"+String(F+1).padStart(2,"0"),"Huso "+(F+1)+" de 24"+z,S,a*gt/2,y,U,[{points:B}],2.3)}else if(p){let F=m("fachada","Fachada",r,i.h,y,D=>[a+D[0],r*.22-D[1]],[v(r,i.h),...[-1,1].flatMap(D=>[i.inset,i.h-i.inset].map(A=>_(2.6,a+D*(a-i.inset),A)))],r*.036);if(tt(n,"table")){let D=qh(n,.13*r,.022*r,.74*r,.155*r,r*.0165,at(n)?"Ecuaci\xF3n del tiempo \xB7 los ochos ya la incluyen":Xa(n));F.paths.push(...D.paths),F.texts.push(...D.texts)}}else m(u?R>0?"norte":"sur":"difusor"+(M&&"-"+M),u?"Cara "+(R>0?"norte":"sur"):"Escala del difusor"+z,r,r,y,F=>[a+R*F[0],a-F[1]],[_(a),...u?[_(R>0?a-6:a-7.25),_(R>0?a-6.25:a-7.5),_(1.12)]:[]],u?3:r*.032,([F,D],A)=>u&&A?Math.atan2(F-a,a-D)/Ge+180:0)}if(i.rim&&(h||u)&&c.push(Rh(i,t==="cielo"&&n.mount==="colgante")),(t==="cielo"||u&&at(n))&&E(),t==="orbis"){let R=i.mask;m("mascara","M\xE1scara del orificio",2*R,2*R,{lines:[],labels:[]},null,[_(R,R,R),_(l/2,R,R)])}return w();function w(){return tt(n,"ring")&&c.push(...io(n,Or(n),Da(n)?tt(n,"ring"):Oi)),tt(n,"table")&&!p&&c.push(ao(n,Or(n),tt(n,"ring"))),c}function E(){let{days:R}=Ut(yt(n)),I="EFMAMJJASOND";if(t==="cielo"){let k=2*a*Math.tan(24.5*Ge),q=16,P={lines:[{points:[[q/2,0],[q/2,k]],type:1}],labels:[]};for(let V of R)if(V.day===1||V.day===15){let X=k/2-a*Math.tan(V.dec*Ge),G=V.month<6?-1:1;P.lines.push({points:[[q/2,X],[q/2+G*(V.day===1?3:1.6),X]],type:0}),V.day===1&&P.labels.push({p:[q/2+G*(V.month%2?6:4.6),X],t:I[V.month]})}for(let V of n.dates||[]){let X=R.find(j=>j.date.slice(5)===V.d),G=k/2-a*Math.tan(X.dec*Ge);P.lines.push({points:[[q/2-3.4,G],[q/2+3.4,G]],type:1}),P.labels.push({p:[q/2+(X.month<6?5:-5),G],t:V.name||V.d.slice(3)+"/"+V.d.slice(0,2),big:Math.min(.8,5/((V.name||"00/00").length||1))})}m("regla-fechas","Regla de fechas",q,k,P,V=>V,[v(q,k)],1.9)}if(!at(n))return;let y=qn(n),M=122,z=52,F=k=>9+k*109/(R.length-1),D=k=>y-k.e,A=Math.floor((y-17)/5)*5,S=Math.ceil((y+15)/5)*5,U=k=>z-7-(k-A)*(z-13)/(S-A),B={lines:[],labels:[]};for(let k=A;k<=S;k+=5)B.lines.push({points:[[9,U(k)],[118,U(k)]],type:2}),B.labels.push({p:[5,U(k)],t:String(k)});R.forEach((k,q)=>{k.day===1&&B.lines.push({points:[[F(q),U(A)],[F(q),U(S)]],type:2}),k.day===15&&B.labels.push({p:[F(q),z-3.5],t:I[k.month]})}),B.lines.push({points:R.map((k,q)=>[F(q),U(D(k))]),type:1}),m("tarjeta-correccion","Minutos que se suman a la hora solar",M,z,B,k=>k,[v(M,z)],2.4)}}var Fd=n=>gt/2+(30-(Cs(n)%60+60)%60)*gt/720,Xb=zi;function im(n,e){let t=i=>i.map(a=>a*e);return{...n,w:n.w*e,h:n.h*e,paths:n.paths.map(i=>({...i,points:i.points.map(t)})),texts:n.texts.map(i=>({...i,x:i.x*e,y:i.y*e,size:i.size*e})),outline:n.outline.map(i=>i.points?{points:i.points.map(t)}:{r:i.r*e,x:i.x*e,y:i.y*e}),...n.fills?{fills:n.fills.map(i=>i.map(t))}:{}}}function Od(n,e,t){if(zt(n))return im(Od({...n,size:160,stand:"de mesa"},e,t),n.size/160);let i=n.model,{R:a,D:r}=Bn(i,n.size,n);if(vt[i]){let s=ni(n).A*1.25,l=Js(n),c=([h,p])=>[s+h,s-p],u=n.latitude<0?180:0;return{w:2*s,h:2*s,paths:l.lines.map(h=>({...h,points:h.points.map(c)})),texts:l.labels.map(({p:h,t:p,big:d})=>{let[f,x]=c(h);return{x:f,y:x,t:p,size:s*(d?.05:.031),rot:u,big:d}}),outline:[]}}if(i==="subsolaris"){let s=nm(n,1,t),l=c=>{let u=Math.atan2(Cn(c[0],c[1]),c[2])/(gt/2)*a,h=Math.atan2(c[0],c[1]);return[a+u*Ri(h),a-u*za(h)]};return{w:r,h:r,paths:s.lines.map(c=>({...c,points:c.points.map(l)})),texts:s.labels.map(({p:c,t:u,big:h})=>{let[p,d]=l(c),f=Math.atan2(c[0],c[1]);return{x:p,y:d,t:u,size:r*.04*(h||1),rot:0,basis:[za(f),Ri(f),Ri(f),-za(f)]}}),outline:[],bold:!0}}let o=Fa(n,t)[i==="polaris"&&e<0?1:0];return o.bold=i==="orbis",i==="polaris"&&n.map!==!1&&t&&(o.fills=t.filter(s=>s.some(([,l])=>l*e>0)).map(s=>s.map(([l,c])=>{let u=Math.max(0,c*e)*Ge,h=(n.longitude-l)*Ge,p=(a-8)*(1-u/(gt/2));return[a+e*p*Ri(h),a-p*za(h)]}))),o}var jb=["#142b2e","#a05b23","#54837f"];function am(n,e){let t=vt[n.model]?xh(n):{};for(let i of[...vt[n.model]?[Us(n)]:[],...Fa(n,e)])t[i.name+".svg"]=Bd(i);return t}function Bd({w:n,h:e,paths:t,texts:i,outline:a,fills:r}){let o=s=>s.points?'<path d="M'+s.points.map(l=>l.map($t).join(" ")).join("L")+'Z"/>':'<circle cx="'+$t(s.x)+'" cy="'+$t(s.y)+'" r="'+$t(s.r)+'"/>';return'<svg xmlns="http://www.w3.org/2000/svg" width="'+$t(n+4)+'mm" height="'+$t(e+4)+'mm" viewBox="-2 -2 '+$t(n+4)+" "+$t(e+4)+'"><g fill="none" stroke="#146061" stroke-width=".12">'+(r||[]).map(s=>'<path fill="#cfd9e2" stroke="none" d="M'+s.map(l=>l.map($t).join(" ")).join("L")+'Z"/>').join("")+a.map(o).join("")+t.map(s=>'<path stroke="'+jb[s.type]+'" stroke-width="'+[.16,.24,.12][s.type]+'" d="M'+s.points.map(l=>l.map($t).join(" ")).join("L")+'"/>').join("")+'</g><g fill="#172c2a" text-anchor="middle" font-family="Georgia,serif">'+i.map(s=>'<text font-size="'+$t(s.size)+'" x="'+$t(s.x)+'" y="'+$t(s.y)+'" dominant-baseline="central"'+(s.rot?' transform="rotate('+$t(s.rot)+" "+$t(s.x)+" "+$t(s.y)+')"':"")+">"+s.t+"</text>").join("")+"</g></svg>"}var rm={magic:"0.18.0",dial:"0.8.0",digital:"0.12.0",video:"0.8.0",picture:"0.8.0",poem:"0.8.0",calendar:"0.8.0",ring:"0.10.0",engine:"0.6.0",custom:"0.8.0",planar:"0.13.0",shadow:"0.5.0"};var bl=n=>Math.abs(n.latitude).toFixed(2).replace(".",",")+"\xB0 "+(n.latitude<0?"S":"N")+" \xB7 "+Math.abs(n.longitude).toFixed(2).replace(".",",")+"\xB0 "+(n.longitude<0?"O":"E"),_l="No mires nunca al Sol, ni directamente ni a trav\xE9s de una pieza \xF3ptica.";function Ml(n,e,t,i){let a=(r,o)=>r.toUpperCase()+`
`+o.join(`
`);return["SunDial \xB7 "+e.name+" \xB7 "+e.label+`
Prototipo `+rm.dial+" \xB7 medidas en mm",a("Este ejemplar",[(n.locality?n.locality+" \xB7 ":"")+bl(n),"Fecha de ajuste "+n.date+" \xB7 UTC "+(n.zone>=0?"+":"")+n.zone,...e.adjust?[e.adjust+": "+n.setting]:[],t]),a("Piezas",i.map(r=>r.qty+" \xD7 "+r.label+" \xB7 "+r.material+" \xB7 "+r.size.map(o=>o.toFixed(1)).join(" \xD7 ")+(r.note?`
    `+r.note:""))),a("Contenido",["piezas/   s\xF3lidos STL en su orientaci\xF3n de impresi\xF3n","corte/    contornos SVG a escala real para l\xE1ser o fresadora","escalas/  graduaciones SVG a escala real","piezas.csv y cuaderno.pdf  lista de materiales y gu\xEDa ilustrada"]),a("Montaje",e.steps.map((r,o)=>o+1+". "+r)),a("Orientaci\xF3n",[e.set]),a("Lectura",[e.use]),a("Comprobaci\xF3n",[e.check]),a("Geometr\xEDa",[e.math]),a("Antes de fabricar",["Imprime las escalas al 100 %, sin ajustar a la p\xE1gina, y mide una de ellas.","Haz una probeta de cada encaje. Las muescas tienen 0,1 mm de holgura por lado. Compensa el ancho de corte de tu m\xE1quina.","Los s\xF3lidos son nominales. No hay validaci\xF3n f\xEDsica ni garant\xEDa de precisi\xF3n.","Torniller\xEDa, adhesivos, pel\xEDculas y acabado \xF3ptico no se incluyen."]),_l,"Dise\xF1o propio"+(n.model?" inspirado en un principio de lectura conocido \xB7 "+fl(n.model):"")+`.
Costas de Natural Earth. C\xE1lculo solar de SunEngine, sin refracci\xF3n atmosf\xE9rica.`].join(`

`)+`
`}var{sin:ei,cos:Pi,PI:ht,max:Dt,min:xn,sqrt:kd,tan:sm}=Math,kr=n=>new H(...n),ui=(n=0)=>new Ne().set(0,0,1,n,1,0,0,0,0,1,0,0,0,0,0,1),Qt=(n,e,t)=>new Ne().makeTranslation(n,e,t),Et=4,Sl=3;function om(n,e,t,i){let{inner:a,rim:r}=n,o=e+Dt(2.6,n.D*.022),s=[],l=1.1,c=xn(3.4,(r-a)*.62),u=(b,C,w)=>ln(a,b,C,w),h=b=>{let C=t[0],w=t[1],E=Math.asin(o/a),R=[[C,-o],[C,-e],[w,-e],[w,e],[C,e],[C,o]];return{a:E,pts:b>0?R:R.map(([I,y])=>[-I,-y])}},p=b=>[[b*l,b*kd(a*a-l*l)],[b*l,b*(a+c)],[-b*l,b*(a+c)],[-b*l,b*kd(a*a-l*l)]],d=Math.acos(l/a),f=h(1);if(i){let b=h(-1);return s.push(...f.pts,...u(f.a,d,40),...p(1).slice(1,3),...u(ht-d,ht-b.a,40),...b.pts,...u(ht+b.a,ht+d,40),...p(-1).slice(1,3),...u(2*ht-d,2*ht-f.a,40)),{outline:Ft(r,180),holes:[Oa(s)]}}let x=.3,g=(a+r)/2,m=(r-a)/2,_=ht/2+x,v=(b,C)=>ln(m,C,C+ht,14,g*Pi(b),g*ei(b)).slice(1,-1);return s.push(...ln(r,-_,_,160),...v(_,_),...u(_,ht-d,8),...p(1).slice(1,3).reverse(),...u(d,f.a,40),...f.pts.slice().reverse(),...u(-f.a,-d,40),...p(-1).slice(1,3).reverse(),...u(-(ht-d),-_,8),...v(-_,ht-_)),{outline:Oa(s),holes:[]}}function Oa(n){return n.filter((e,t)=>{let i=n[(t+1)%n.length];return Math.hypot(e[0]-i[0],e[1]-i[1])>.02})}function Ns(n){let e=n.model,t=Bn(e,n.size,n),{R:i,D:a,t:r,b:o,L:s,H:l,inner:c,rim:u,aperture:h}=t,p=[],d=a/120,f=(w,E,R,I,{place:y,split:M=[0,0,1],opacity:z=1,frame:F="local",qty:D=1,flat:A,contour:S,note:U="",spare:B,context:k,length:q}={})=>{let P=R.clone();y&&R.applyMatrix4(y),p.push({name:w,label:E,geo:R,print:P,flat:A,material:I,split:M,opacity:z,frame:F,qty:D,contour:S,note:U,spare:B,context:k,length:q})},x=(w,E,R,I,y,M,z={})=>{f(w,E,Ki(R,I,y,z.edge??xn(.5,y*.12)),M,{...z,contour:{outline:R,holes:I,thick:y}})},g=(w,E,R,I,y={})=>{let M=R,z=c-xn(3,.04*a),F=xn(2.6,1.4+.01*a),D=[[1,M],[1,z+1.6],[F,z+.7],[F,z-.7],[1.35,z-1.7],[1.75,z-2.6],[1,z-4]],A=I?2*Dt(...I.map(S=>S[0])):2;f(w,E,Je([[0,-M],...D.map(([S,U])=>[S,-U]),...I||[],...D.slice().reverse(),[0,M]]),"acero",{split:[0,0,1.9],note:(I&&A>2.5?"Torneado de una pieza \xB7 \xD8 m\xE1ximo "+A.toFixed(1)+" mm \xB7 ":"\xD8 2 mm \xB7 ")+"largo "+(2*M).toFixed(1)+" mm",...y})},m=()=>{let w=u-c,E=u+Dt(11,.15*a),R=.42,I=Dt(4,.045*a),y=Da(n)?Or(n):.415*a,M=Ua(Da(n)?n:{...n,ring:!1},y,I),z=[.115*a,.07*a,.062*a,.105*a],F=.075*a;t.floor=-E-I-M;let D=q=>{let P=q*ei(R),V=-q*Pi(R),X=[(u+2.4*d+1.2)*ei(R+.035),-(u+2.4*d+1.2)*Pi(R+.035)],G=La([X,[z[1]+.05*a,-u-.035*a],[z[2],-E+.055*a],[z[3],-E]],12),j=[[P,V],...G,[F,-E],[F,-E-I-M]];return Oa([...ln(q,-ht/2-R,-ht/2+R,36),...j.slice(1),...j.slice(1).reverse().map(([se,ee])=>[-se,ee])])},A=[0,-u-Dt(4.6,.045*a)],S=Ft(1.65,24,...A);for(let q of[-1,1])x(q<0?"mejilla-izquierda":"mejilla-derecha","Mejilla de la cuna",D(u-.72*w),[S],Sl,"nogal",{place:ui(q<0?-Et/2-Sl-.1:Et/2+.1),frame:"world",split:[q*.75,0,-.35],note:"Placa de 3 mm. Se cortan dos iguales"});x("separador","Separador y tope del aro",D(u+.15),[S],Et,"laton",{place:ui(-Et/2),frame:"world",split:[0,0,-.75],note:"Placa de 4 mm. El arco superior apoya el canto del aro"});let U=Qi(Et+2*Sl+.4,2*F+.3),B=.36*a;x("base","Base con caja para la cuna",Ft(B,144),[U],I,"nogal",{place:Qt(0,0,-E-I),frame:"world",split:[0,0,-1.25],edge:I*.28}),x("zocalo","Z\xF3calo",Ft(y,144),[U],M,"patina",{place:Qt(0,0,-E-I-M),frame:"world",split:[0,0,-1.75],edge:I*.28});let k=[[1.65,0],[4.6,0],[5,.5],[5,2.6],[4.2,3.4],[2.6,3.4],[2.6,4.4],[1.65,4.4]];for(let q of[-1,1]){let P=Et/2+Sl+.1;f(q<0?"pomo-izquierdo":"pomo-derecho","Pomo de apriete M3",Je(k),"laton",{frame:"world",split:[q*1.35,0,-.35],note:"\xD8 10 \xD7 4,4 mm. Pasador M3 \xD7 25",place:new Ne().set(0,0,q,q*P,0,q,0,A[0],-1,0,0,A[1],0,0,0,1)})}},_=()=>{let w=u-c,E=.2,R=u+7,I=R+7;t.floor=-u-.42*a;let y=D=>Oa([...ln(D,ht/2-E,ht/2+E,20),...La([[-(u+2)*ei(E),(u+2)*Pi(E)],[-5,R-1.5],[-3.6,R+2.4],[0,R+3.8],[3.6,R+2.4],[5,R-1.5],[(u+2)*ei(E),(u+2)*Pi(E)]],7)]),M=Ft(1.65,24,0,R);for(let D of[-1,1])x(D<0?"abrazadera-izquierda":"abrazadera-derecha","Mejilla de la argolla",y(u-.6*w),[M],2,"laton",{place:ui(D<0?-Et/2-2.1:Et/2+.1),frame:"world",split:[D*.5,0,.5],note:"Placa de 2 mm. Se cortan dos iguales. El eje de simetr\xEDa es el \xEDndice de latitud"});x("corredera","Separador de la argolla",y(u+.15),[M],Et,"patina",{place:ui(-Et/2),frame:"world",split:[0,0,.7],note:"Placa de 4 mm. Desliza sobre el canto"});let z=5.6,F=Array.from({length:20},(D,A)=>{let S=A*ht/10;return[z+1.1*Pi(S),1.1*ei(S)]});f("argolla","Argolla de suspensi\xF3n",Je(F),"oro",{place:new Ne().makeTranslation(0,0,R+z-.4).multiply(new Ne().makeRotationX(ht/2)),frame:"world",split:[0,0,.95],note:"Aro abierto de alambre \xD8 2,2 mm. Pasa por el taladro de las tres placas"}),f("cordon","Cord\xF3n",Ps(0,.7,0,.34*a),"nogal",{place:Qt(0,0,R+2*z-1.5),frame:"world",split:[0,0,1.2],context:!0})},v=(w,E,R)=>{let I=Dt(12,.15*a),y=Ci(n)?0:Dt(0,(Ua(n,w+.08*a,0)-3)/I-.26),M=F=>-I+I*(F<.5?F+y:F+y*(.9-F)/.4);t.floor=-I-3;let z=[[0,-I],[w+.07*a,-I],[w+.08*a,-I+1],[w+.08*a,M(.26)],[w+.065*a,M(.34)],...La([[w+.05*a,M(.4)],[w+.027*a,M(.55)],[w+.027*a,M(.75)],[w+.045*a,M(.88)]],6),[w+.05*a,-I+.9*I],[w+.05*a,-.6],[w+.045*a,0],...E];f(R,"Peana torneada",Je(z),"nogal",{split:[0,0,-1],frame:"world",note:"\xD8 "+(2*(w+.08*a)).toFixed(1)+" \xD7 "+I.toFixed(1)+" mm"});for(let F=0;F<3;F++){let D=F*2*ht/3-ht/2,A=w*.86;f("pie-"+(F+1),"Pie de nivelaci\xF3n",Je([[0,0],[4.2,0],[5,.7],[5,2.3],[4,3],[0,3]]),"laton",{place:Qt(A*Pi(D),A*ei(D),-I-3),split:[0,0,-1.45],frame:"world",note:"\xD8 10 \xD7 3 mm. Tres unidades iguales"})}};if(vt[e]){let{hour:w,hours:E}=ni(n),R=a*.009,I=.024*a;for(let y of E)f("marca-"+y,"Baldosa horaria",Je([[0,-R],[I,-R],[I,-.22*R],[I*.93,0],[0,0]]),"laton",{place:Qt(...w(y*60)),split:[0,0,.32],frame:"world",note:"\xD8 "+(2*I).toFixed(0)+" \xD7 "+R.toFixed(0)+" mm. "+E.length+" unidades iguales"});x("calendario","Losa del calendario",ci(-.1225*a,-.23*a,.1225*a,.23*a,.02*a),[],R,"piedra",{place:Qt(0,0,-R),split:[0,0,.7],frame:"world",edge:R*.2}),t.floor=-R}else if(e==="cielo"||e==="chronos"){let w=e==="cielo",E=xn(.8,o*.09),R=[[i,-o/2],[i+r,-o/2],[i+r,-o/2+E],[i+r-.5,-o/2+2*E],[i+r-.5,o/2-2*E],[i+r,o/2-E],[i+r,o/2],[i,o/2]];f(w?"ecuador":"limbo",w?"Aro ecuatorial":"Limbo semicil\xEDndrico",w?Je(R):Je(R,ht),"laton",{place:w?null:new Ne().makeRotationZ(ht),split:[0,-.55,0],note:"Banda de "+o.toFixed(1)+" mm \xB7 radio interior "+i.toFixed(1)+" mm"});let{outline:I,holes:y}=om(t,o/2+.12,[i+.05,i+r+.12],w);x("meridiano",w?"Aro meridiano":"Arco meridiano",I,y,Et,"patina",{place:ui(-Et/2),split:[0,.55,0],note:"Placa de 4 mm con muescas para la banda y el eje"});let M=c+xn(3.4,(u-c)*.62)-.15,z=ml(n);if(z){let F=fi(n),D=S=>"Usillo de "+(S?"diciembre a junio":"junio a diciembre"),A=S=>S?"usillo-diciembre-junio":"usillo-junio-diciembre";g(A(F),D(F),M,z.body),g(A(!F),D(!F),M,so(i,yt(n),!F).body,{split:[-1.5,0,.9],spare:!0})}else if(w){let F=Ut(yt(n)).days.filter(D=>D.day===1).map(D=>i*sm(D.dec*Ge)).sort((D,A)=>D-A);g("estilo","Eje con las fechas",M,F.flatMap(D=>[[1,D-.2],[.72,D-.08],[.72,D+.08],[1,D+.2]]))}else g("estilo","Eje de sombra",M);if(w){let F=(n.ball||5)/2,D=Math.acos(1.15/F);f("esfera","Esfera deslizante",Je(Array.from({length:37},(A,S)=>{let U=(S/18-1)*D;return[F*Pi(U),F*ei(U)]})),"oro",{place:Qt(0,0,i*sm(n.setting*Ge)),split:[-1.1,0,0],note:"\xD8 "+2*F+" mm \xB7 taladro \xD8 2,3 mm"})}w&&n.mount==="colgante"?_():m()}else if(zt(n)){let w=a/160,{th:E,radius:R,span:I,reach:y,total:M}=t.floorRod,z=n.latitude<0?-1:1,F=Math.abs(n.latitude);if(F<I[0]||F>I[1])throw RangeError("La varilla de suelo sirve de "+I[0]+"\xB0 a "+I[1]+"\xB0 de latitud.");let D=y(F),A=E/2,S=Dt(10,.055*a),U=Dt(8,.03*a),B=D*ei(F*Ge);f("mapa","Disco de los dos mapas",Je([[R+.15,-A],[i-7.5*w,-A],[i-7.5*w,0],[i-6.25*w,0],[i-6.25*w,A],[R+.15,A]]),"patina",{split:[0,0,.75],note:"\xD8 "+(a-12.5*w).toFixed(0)+" \xD7 "+E.toFixed(0)+" mm \xB7 canto escalonado"}),f("limbo","Aro horario giratorio",Je([[i-7.25*w,-A],[i,-A],[i,A],[i-6*w,A],[i-6*w,0],[i-7.25*w,0]]),"laton",{split:[0,0,-.45],note:"\xD8 "+a+" mm \xB7 gira sobre el canto del mapa"}),f("estilo","Varilla deslizante",Je([[0,-D],[R,-D+2*R],[R,M-D-R],[R*.6,M-D],[0,M-D]].map(([X,G])=>[X,z*G]).sort((X,G)=>X[1]-G[1])),"acero",{split:[0,0,1.6],note:"\xD8 "+(2*R).toFixed(1)+" mm \xB7 largo "+M.toFixed(0)+" mm \xB7 lleva grabada la latitud"});let k=z>0?[[R+.15,-A-.6*S],[S*.55,-A-.6*S],[S,-A],[R+.15,-A]]:[[R+.15,A],[S,A],[S*.55,A+.6*S],[R+.15,A+.6*S]];f("buje","Buje con mordaza",Je(k),"laton",{split:[0,0,-z*.9],note:"Fija la varilla con un prisionero M"+(R>3?6:4)});let q=-z*D*Math.cos(F*Ge),P=i*ei(F*Ge)-A*Math.cos(F*Ge);f("apoyo-punta","Apoyo de la punta",Je(((X,G)=>[[0,-G],[X,-G],[X,-.35*G],[X*.86,0],[0,0]])(U*1.5,U)),"laton",{place:Qt(0,q,-B),frame:"ground",split:[0,0,-.4],note:"\xD8 "+(3*U).toFixed(0)+" mm. Se ancla al suelo con un perno"}),x("apoyo-borde","Apoyo del borde",ci(-.22*a,-U,.22*a,U,U*.4),[],U,"laton",{place:Qt(0,z*P,-B-U),frame:"ground",split:[0,0,-.4],note:"Con una ranura para el canto del disco. Dos pernos"}),t.floor=-B-U,t.stake={tip:q,edge:z*P,base:Math.abs(P*z-q)}}else if(e==="polaris"){f("mapa","Disco de los dos mapas",Je([[1.12,-1],[i-7.5,-1],[i-7.5,0],[i-6.25,0],[i-6.25,1],[1.12,1]]),"patina",{split:[0,0,.75],note:"\xD8 "+(a-12.5).toFixed(1)+" \xD7 2 mm \xB7 canto escalonado"}),f("limbo","Aro horario giratorio",Je([[i-7.25,-1],[i,-1],[i,1],[i-6,1],[i-6,0],[i-7.25,0]]),"laton",{split:[0,0,-.45],note:"\xD8 "+a+" mm \xB7 solape interior de 1,25 mm"});let{outline:w}=om(t,1.2,[i-1.8,i+.15],!1);x("meridiano","Arco meridiano",w,[],Et,"patina",{place:ui(-Et/2),split:[0,.7,0],note:"Placa de 4 mm con muescas para el disco y el eje"}),g("estilo","Eje polar",c+xn(3.4,(u-c)*.62)-.15),m()}else if(e==="vetro"){let w=t.inset,E=i-w,R=.22*a-w,I=-.58*a+w;x("placa","Placa del cuadrante",ci(-i,-.58*a,i,.22*a,.035*a),[[E,R],[-E,R],[E,I],[-E,I]].map(([ee,le])=>Ft(2.6,32,ee,le)),3,"cristal",{place:Qt(0,0,-3),split:[0,0,.1],note:"Metacrilato de 3 mm, color a elegir"});let y=kr(Pa(n).axis),M=kd(1-y.z**2)/y.z,z=xn(3,1.9+.008*a),F=Dt(9*d,3*z*M+2);if(!(y.z>0)||F>s*.8)throw RangeError("El estilo queda demasiado paralelo a la placa.");let D=8,A=Array.from({length:D+1},(ee,le)=>{let fe=le/D;return[1+(z-1)*(1-fe)**2.2,fe*F]}),S=xn(2.4,1.5+.006*a),U=Array.from({length:15},(ee,le)=>{let fe=-ht/2+Math.asin(1/S)+(ht-Math.asin(1/S))*le/14;return[le===14?0:S*Pi(fe),s+S*ei(fe)]}),B=Je([[0,0],...A,...U]),k=B.attributes.position,q=new sn().setFromUnitVectors(new H(0,0,1),y),P=new H;for(let ee=0;ee<k.count;ee++){P.fromBufferAttribute(k,ee);let le=P.z;P.z=0,P.applyQuaternion(q);let fe=le<F?-P.z/y.z*(1-le/F):0;P.addScaledVector(y,le+fe),le===0&&(P.z=0),k.setXYZ(ee,P.x,P.y,P.z)}B.computeVertexNormals(),f("estilo","Estilo polar con nodo",B,"laton",{split:[0,0,1.1],note:"Varilla \xD8 2 mm \xB7 nodo \xD8 "+(2*S).toFixed(1)+" mm \xB7 base cortada a la pared"});let V=[[E,R],[-E,R],[E,I],[-E,I]],{rel:X,depth:G,legs:j}=Zb(n,V),se=j.every(ee=>Math.abs(ee-j[0])<.01);p.wall={rel:X,depth:G,legs:j},V.forEach(([ee,le],fe)=>{let pe=j[fe];f("separador-"+(fe+1),"Separador de pared",Je([[1.7,0],[5,0],[5,pe],[1.7,pe]]),"acero",{place:Qt(ee,le,-3.1-pe),split:[0,0,-.7],qty:1,length:se?0:pe,note:se?"\xD8 10 \xD7 "+pe.toFixed(0)+" mm \xB7 paso M3. Cuatro iguales":["Arriba, derecha","Arriba, izquierda","Abajo, derecha","Abajo, izquierda"][fe]+" \xB7 \xD8 10 \xD7 "+pe.toFixed(1)+" mm, con pie de r\xF3tula"}),f("embellecedor-"+(fe+1),"Embellecedor",Je([[0,0],[5,0],[5,1.3],[4,2.2],[0,2.6]]),"laton",{place:Qt(ee,le,.05),split:[0,0,.75],note:"\xD8 10 mm. Cuatro iguales"})}),t.floor=-.58*a-.2*a}else if(e==="subsolaris"){let w=n.shell||1.5,E=i+w,R=n.setting/2,I=Ti(n.latitude,li(n.latitude,dn(n.date||"2026-06-08")),n.dome==="esfera completa"),y=Of(I),M=I.j;f("pantalla",I.full?"Media esfera":"Pantalla recortada",Nf(I,i,E),"vidrio",{split:[0,M*.35,.75],opacity:.34,note:"Radio interior "+i.toFixed(1)+" \xB7 pared "+w+" mm. El STL sirve de molde"});let z=E*y.height,F=E*y.radius,D=I.full?2*ht:2*y.half+.16,A=new Ne().makeBasis(new H(1,0,0),I.full?new H(0,1,0):kr(I.out),I.full?new H(0,0,1):kr(I.pole));!I.full&&A.determinant()<0&&A.makeBasis(new H(-1,0,0),kr(I.out),kr(I.pole)),f("aro","Aro de la pantalla",Je([[F+.1,z-1.6],[F+3.6,z-1.6],[F+3.6,z+1.6],[F+.1,z+1.6]],D),"laton",{place:A.multiply(new Ne().makeRotationZ(ht/2+ht-D/2)),split:[0,M*.75,.2],note:"Secci\xF3n 3,5 \xD7 3,2 mm. Sigue "+(I.full?"el borde":"el paralelo de invierno")});let S=I.full?.03:Dt(.02,(59-M*n.latitude)*Ge),U=E+.3,B=.86*i,k=Ci(n)?Dt(4,.05*a):Ua(n,.37*a,Dt(4,.05*a)),q=.62*i,P=.74*i;t.floor=-B-k;let V=-Math.acos(xn(1,(q+3.5)/(U+7))),X=ln(U+7,V,S+.03,40),G=ln(U,-Math.acos(xn(1,(q-3.5)/U)),S+.03,40),j=Oa([...X,...G.reverse(),[q-3.5,-B-k],[q+3.5,-B-k]]).map(([fe,pe])=>[M*fe,pe]);x("mensula","M\xE9nsula de la pantalla",M<0?j.reverse():j,[],Et,"patina",{place:ui(-Et/2),frame:"world",split:[0,M*.55,-.3],note:"Placa de 4 mm. Sostiene el aro y encaja en la base"}),I.full&&x("mensula-2","M\xE9nsula de la pantalla",(M<0?j.slice():j.slice().reverse()).map(([fe,pe])=>[-fe,pe]),[],Et,"patina",{place:ui(-Et/2),frame:"world",split:[0,-M*.55,-.3],note:"Placa de 4 mm. Dos iguales, una a cada lado"});let se=Qi(Et+.3,7.3,0,M*q);x("base","Base de Lucida",Ft(P,144),[se,...I.full?[Qi(Et+.3,7.3,0,-M*q)]:[],Ft(4.1,40)],k,"nogal",{place:Qt(0,0,-B-k),frame:"world",split:[0,0,-.95],edge:k*.25});let ee=R+5,le=Dt(3.6,.055*a);f("columna","Columna del espejo",Je([[0,-B-k],[4,-B-k],[4,-B],[le+5,-B],[le+5,-B+1.6],...La([[le+2.6,-B+3.2],[le,-B+.3*B],[le*.86,-.45*B],[le,-.2*B],[ee-.6,-6.4]],7),[ee,-5.8],[ee,-4.6],[ee-.7,-4.2],[ee-.7,-3.6],[ee,-3.2],[ee,-.6],[ee-.6,0],[R+.1,0],[R+.1,-1],[0,-1]]),"laton",{split:[0,0,-.2],frame:"world",note:"Torneada. Rebaje de 1 mm para enrasar el espejo"}),f("espejo","Espejo de primera superficie",Ps(0,R,-1,0),"espejo",{split:[0,0,.42],note:"\xD8 "+n.setting+" \xD7 1 mm"})}else if(e==="orbis"){let{top:w,mask:E}=t,R=(i-w)/l,I=Dt(3.5,.05*a),y=.15,M=F=>i-R*F+y,z=w>i;f("bloque","Bloque \xF3ptico",Je([[0,0],[i,0],[w,l],[0,l]]),"vidrio",{split:[0,0,.6],opacity:.36,note:"Caras plana y pulida \xB7 \xEDndice "+n.setting}),f("difusor","Difusor con la escala",Ps(0,i,-2,0),"opalo",{split:[0,0,-.3],note:"Metacrilato opal de 2 mm"}),z||f("montura","Montura del diafragma",Je([[M(l-I),l-I],[M(l-I)+1.6,l-I],[M(l)+1.6,l-.4],[M(l)+1.2,l],[M(l),l]]),"laton",{split:[0,0,1.05],note:"Ajusta sobre el cono. No sobresale de la cara superior"}),f("diafragma",z?"Disco negro con orificio":"M\xE1scara con orificio",Ps(h/2,E,l,l+(z?.4:.1)),"negro",{split:[0,0,1.45],note:"Orificio \xD8 "+h+" mm \xB7 pel\xEDcula opaca"}),z?f("aro","Asiento del cono",Je([[M(0),0],[i+.05*a,0],[i+.05*a,3],[M(6)+1.2,6],[M(6),6]]),"laton",{split:[0,0,.2],note:"Centra el bloque sobre el difusor. El peso lo mantiene en su sitio"}):f("aro","Aro de retenci\xF3n",Je([[M(3),0],[i+.05*a,0],[i+.05*a,1.6],[i+.035*a,3],[M(3),3]]),"laton",{split:[0,0,.2],note:"Sujeta el bloque contra el difusor"}),v(i,[[i+.15,0],[i+.15,-2],[0,-2]],"peana")}else throw Error("Modelo desconocido");Ci(n)&&C(),p.engraved=[];let b=Da(n)||t.rim&&!zt(n)?Object.fromEntries(Fa(n).map(w=>[w.name,w])):{};Da(n)&&p.engraved.push(...yl(n,{put:f,sheet:x,drawn:b,z:t.floor,radius:Or(n)})),b["latitud-ciudades"]&&p.engraved.push({sheet:b["latitud-ciudades"],frame:"local",tone:"patina",place:new Ne().set(0,0,-1,-Et/2-.04,-1,0,0,0,0,1,0,0,0,0,0,1)});function C(){let{rb:w,cheek:E,foot:R,clear:I,top:y,ground:M}=Td(n),z=t.floor+3,F=t.floor-I,D=Ua(n,M,5),A=4,S=Oa([[-R,F-D-z],[R,F-D-z],[R,F-z],...La([[R,F-z],[R*.72,F-z+I*.45],[y*1.02,-y*.3]],8).slice(1),...ln(y,-.15,ht+.15,40),...La([[-y*1.02,-y*.3],[-R*.72,F-z+I*.45],[-R,F-z]],8)]);for(let k of[-1,1])x(k<0?"horquilla-izquierda":"horquilla-derecha","Mejilla de la horquilla",S,[Ft(1.65,24)],A,"patina",{place:ui(k<0?-E-A:E).multiply(Qt(0,z,0)),frame:"ground",split:[k*.7,0,-.5],note:"Placa de 4 mm. La oeste lleva el sector de latitud"});x("suelo","Base de la horquilla",Ft(M,144),[-1,1].map(k=>Qi(A+.3,2*R+.3+.04*k,k*(E+A/2),0)),D,"nogal",{place:Qt(0,0,F-D),frame:"ground",split:[0,0,-2],edge:.4});let U=Oa([[-1.6,-2.4],[1.6,-2.4],[1.6,0],[.25,y-3.4],[-.25,y-3.4],[-1.6,0]]);x("indice","\xCDndice de latitud",U,[],1,"oro",{place:ui(-E-A-1.15).multiply(Qt(0,z,0)),split:[-.9,0,-.5],frame:"world",note:"Gira con la peana y se\xF1ala la latitud"});for(let k of[-1,1])f(k<0?"perno-izquierdo":"perno-derecho","Perno de giro M3",Je([[0,0],[4.6,0],[5,.5],[5,2.6],[4,3.4],[0,3.4]]),"laton",{frame:"ground",split:[k*1.1,0,-.5],note:"Se rosca en el canto de la peana. Aprieta para fijar",place:new Ne().set(0,0,k,k*(E+A+1.2),0,k,0,0,-1,0,0,z,0,0,0,1)});let B=Ph(n.latitude,y);p.sector={sheet:B,frame:"ground",tone:"patina",place:new Ne().set(0,0,-1,-E-A-.05,-1,0,0,0,0,1,0,z,0,0,0,1)},p.pivot=z,t.floor=F-D}return p.sector&&p.engraved.push(p.sector),p.stake=t.stake,p.floor=t.floor,p}function Zb(n,e){let t=p=>new Ne().makeBasis(...Ia(p).map(kr)),i=new Ne().makeRotationX((n.tilt||0)*Ge),a=t({...n,fix:"a la pared"}).transpose().multiply(i).multiply(t(n)),r=a.elements,o=n.size,s=o/2,l=(p,d,f)=>r[2]*p+r[6]*d+r[10]*f,c=[[s,.22*o],[-s,.22*o],[s,-.58*o],[-s,-.58*o]],h=Math.abs(r[10]-1)<1e-9?12.1:Dt(...c.map(([p,d])=>-l(p,d,-3.1)))+4;return{rel:a,depth:h,legs:e.map(([p,d])=>(l(p,d,-3.1)+h)/r[10])}}var lm=n=>n.toFixed(2).replace(".",",");function wl(n){let{R:e,D:t,b:i,L:a,H:r,inner:o,rim:s}=Bn(n.model,n.size,n),l=c=>lm(c)+" mm";if(vt[n.model])return"Eje este\u2013oeste "+l(t)+" \xB7 eje norte\u2013sur "+l(2*Math.abs(ni(n).B))+" \xB7 estatura "+n.setting+" mm";switch(n.model){case"cielo":return"Radio interior "+l(e)+" \xB7 banda "+l(i)+" \xB7 \xD8 exterior "+l(2*s)+" \xB7 esfera \xD8 "+l(n.ball||5)+" a "+l(e*Math.tan(n.setting*Ge))+" del centro";case"chronos":return"Radio de lectura "+l(e)+" \xB7 banda "+l(i)+" \xB7 un minuto ocupa "+l(ht*e/720)+" \xB7 arco \xD8 "+l(2*s);case"polaris":if(zt(n)){let{total:c,span:u,reach:h}=Bn(n.model,n.size,n).floorRod,p=h(xn(u[1],Dt(u[0],Math.abs(n.latitude))));return"Disco \xD8 "+l(t)+" \xB7 varilla de "+l(c)+" \xB7 asoman "+l(p)+" bajo el centro \xB7 "+l(Math.hypot(p,e))+" entre los dos apoyos"}return"Disco \xD8 "+l(t)+" \xB7 arco \xD8 "+l(2*s)+" \xB7 eje \xD8 2 mm \xB7 juego radial del aro 0,25 mm";case"vetro":return"Placa "+t+" \xD7 "+(.8*t).toFixed(1).replace(".",",")+" \xD7 3 mm \xB7 punta del estilo desde la cruz: derecha, arriba y fuera "+Pa(n).axis.map(c=>lm(c*a)).join(" / ")+" mm";case"subsolaris":return"Radio interior "+l(e)+" \xB7 pared "+l(n.shell||1.5)+" \xB7 espejo \xD8 "+l(n.setting);case"orbis":return"\xD8 de base "+l(t)+" \xB7 altura "+l(r)+" \xB7 \xD8 superior "+l(2*Bn(n.model,n.size,n).top)+" \xB7 orificio \xD8 "+l(n.aperture||1.2)}}var Jb={marfil:"Cer\xE1mica o PETG marfil",laton:"Lat\xF3n",patina:"Lat\xF3n patinado",acero:"Acero inoxidable",nogal:"Nogal o PETG",vidrio:"Metacrilato",cristal:"Metacrilato de color",espejo:"Espejo de primera cara",negro:"Pel\xEDcula opaca",opalo:"Metacrilato opal",piedra:"Piedra u hormig\xF3n",oro:"Lat\xF3n pulido"};function Vd(n){let e=[];for(let t of Ns(n)){if(t.context){t.geo.dispose(),t.print.dispose();continue}let i=t.name.replace(/-(izquierd[ao]|derech[ao]|\d+)$/,""),a=e.find(o=>o.id===i&&(o.length||0)===(t.length||0));if(a){a.qty++,t.geo.dispose(),t.print.dispose();continue}t.print.computeBoundingBox();let r=t.print.boundingBox.getSize(new H).toArray();e.push({id:t.length?t.name:i,length:t.length,qty:1,label:t.label,material:Jb[t.material],size:r,note:t.note,contour:t.contour,geo:t.print}),t.geo.dispose()}return e}var $b=n=>"M"+n.map(([e,t])=>+e.toFixed(3)+" "+ +(-t).toFixed(3)).join("L")+"Z";function Hd({outline:n,holes:e}){let t=n.map(l=>l[0]),i=n.map(l=>-l[1]),a=xn(...t)-2,r=xn(...i)-2,o=Dt(...t)-a+2,s=Dt(...i)-r+2;return'<svg xmlns="http://www.w3.org/2000/svg" width="'+o.toFixed(3)+'mm" height="'+s.toFixed(3)+'mm" viewBox="'+[a,r,o,s].map(l=>l.toFixed(3)).join(" ")+'"><path fill="none" stroke="#d00000" stroke-width=".1" d="'+[n,...e].map($b).join("")+'"/></svg>'}function cm(n,e){let t={},i=new Na,a=Vd(n);for(let r of a){let{min:o}=(r.geo.computeBoundingBox(),r.geo.boundingBox);r.geo.translate(-o.x,-o.y,-o.z),t["piezas/"+r.id+".stl"]=i.parse(new Xe(r.geo),{binary:!0}).buffer,r.geo.dispose(),r.contour&&(t["corte/"+r.id+".svg"]=Hd(r.contour))}for(let[r,o]of Object.entries(am(n,e)))t[(r.endsWith(".svg")?"escalas/":"")+r]=o;return t["piezas.csv"]=`pieza;cantidad;material;ancho_mm;fondo_mm;alto_mm;nota
`+a.map(r=>[r.label,r.qty,r.material,...r.size.map(o=>o.toFixed(2)),r.note].join(";")).join(`
`),t["proyecto.json"]=JSON.stringify(n,null,2),t["montaje.txt"]=Ml(n,ea(n),wl(n),a),t}var El=class extends Mr{constructor(){super();let e=new gn;e.deleteAttribute("uv");let t=new Ta({side:Xt}),i=new Ta,a=new ll(16777215,900,28,2);a.position.set(.418,16.199,.3),this.add(a);let r=new Xe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Xe(e,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let s=new Xe(e,i);s.position.set(-5.607,-.754,-.758),s.rotation.set(0,.994,0),s.scale.set(1.97,1.534,3.955),this.add(s);let l=new Xe(e,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Xe(e,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let u=new Xe(e,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let h=new Xe(e,i);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let p=new Xe(e,Vr(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);let d=new Xe(e,Vr(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let f=new Xe(e,Vr(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let x=new Xe(e,Vr(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let g=new Xe(e,Vr(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let m=new Xe(e,Vr(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Vr(n){let e=new zn;return e.color.setScalar(n),e}var Kb={lat\u00F3n:{laton:14263634,patina:2053971,oro:15779444},acero:{laton:12832466,patina:3425615,oro:15318376},cobre:{laton:13992792,patina:2639450,oro:15841671}},Qb={laton:{color:14263634,metalness:.86,roughness:.3},patina:{color:2053971,metalness:.5,roughness:.42},oro:{color:15779444,metalness:.95,roughness:.16},acero:{color:14936554,metalness:.9,roughness:.22},nogal:{color:6041621,metalness:0,roughness:.82},vidrio:{color:8833988,metalness:0,roughness:.05},cristal:{color:1000005,metalness:.1,roughness:.16},espejo:{color:16185588,metalness:1,roughness:.04},negro:{color:1317919,metalness:0,roughness:.7},opalo:{color:15986140,metalness:0,roughness:.8},piedra:{color:14867661,metalness:0,roughness:.92},suelo:{color:13219986,metalness:0,roughness:.95},muro:{color:13022352,metalness:0,roughness:.97},marfil:{color:14273706,metalness:0,roughness:.62},barro:{color:12152650,metalness:.04,roughness:.62}};function Rn(n,e="lat\xF3n",t={}){let{opacity:i=1,...a}=t,r=new Ta({...Qb[n],...a}),o=Kb[e]?.[n];return o!==void 0&&a.color===void 0&&r.color.set(o),i<1&&Object.assign(r,{transparent:!0,opacity:i,depthWrite:!1,side:fn}),r}function na(n,e,{shadow:t=!0}={}){let i=new Xe(n.index?Wf(n,.62):n,e);return i.castShadow=t&&!e.transparent,i.receiveShadow=!e.transparent,i}function zs(n,e,t=2048){let i=Math.min(26,t/Math.max(n.w,n.h)),a=document.createElement("canvas");a.width=Math.max(2,Math.round(n.w*i)),a.height=Math.max(2,Math.round(n.h*i));let r=a.getContext("2d");r.scale(a.width/n.w,a.height/n.h);let o=Math.max(n.pen||(n.w>n.h*4?.2:n.h/(n.bold?330:480)),1.1/i),s=c=>{r.beginPath(),c.forEach(([u,h],p)=>p?r.lineTo(u,h):r.moveTo(u,h))};for(let c of n.fills||[])s(c),r.fillStyle=e.land,r.fill();r.lineJoin=r.lineCap="round";for(let{points:c,type:u,rim:h,night:p}of n.paths)s(c),r.lineWidth=o*[1,1.7,.75][u],r.strokeStyle=p?e.night:h?e.rim:[e.line,e.strong,e.map][u],r.stroke();r.textAlign="center",r.textBaseline="middle";for(let{x:c,y:u,t:h,size:p,rot:d,rim:f,basis:x,strong:g,night:m}of n.texts)r.save(),r.translate(c,u),x?r.transform(...x,0,0):d&&r.rotate(d*Math.PI/180),r.font=(g?"700 ":n.light?"400 ":"600 ")+p+'px Georgia,"DejaVu Serif",serif',r.fillStyle=f?e.rim:g?e.strong:m?e.night:e.text,r.fillText(h,0,p*.04),r.restore();let l=new wa(a);return l.colorSpace=rn,l.anisotropy=8,new zn({map:l,transparent:!0,depthWrite:!1,side:fn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}function Al(n,e,t=!1){let i=new St,a=n*.05,r=na(new Er(n,n*1.012,a,144).rotateX(Math.PI/2).translate(0,0,e-a/2),Rn("suelo"),{shadow:!1});r.receiveShadow=!0,i.add(r);let o=document.createElement("canvas");o.width=o.height=1536;let s=o.getContext("2d");s.translate(768,768),s.scale(768,768),s.strokeStyle="#5a4a2e",s.fillStyle="#4b3d25";let l=(h,p,d=1)=>{s.globalAlpha=d,s.lineWidth=p,s.beginPath(),s.arc(0,0,h,0,7),s.stroke(),s.globalAlpha=1};if(t){s.strokeStyle="#6d5d3f";for(let h=1;h<9;h++){let p=h*.108;l(p,.0035,.34);let d=6+h*5;for(let f=0;f<d;f++){let x=(f+h%2/2)*2*Math.PI/d;s.globalAlpha=.3,s.lineWidth=.003,s.beginPath(),s.moveTo(p*Math.sin(x),-p*Math.cos(x)),s.lineTo((p+.108)*Math.sin(x),-(p+.108)*Math.cos(x)),s.stroke()}}s.globalAlpha=1}l(.975,.004),s.font='600 .085px Georgia,"DejaVu Serif",serif',s.textAlign="center",s.textBaseline="middle",["N","E","S","O"].forEach((h,p)=>{let d=p*Math.PI/2;s.fillStyle=p?"#4b3d25":"#a4421f",s.save(),s.scale(1/100,1/100),s.font='600 8.5px Georgia,"DejaVu Serif",serif',s.fillText(h,92.7*Math.sin(d),-92.7*Math.cos(d)+.4),s.restore()});let c=new wa(o);c.colorSpace=rn,c.anisotropy=8;let u=new Xe(new An(2*n,2*n),new zn({map:c,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));return u.position.z=e+n*6e-4,i.add(u),i}function um(n,e,t){let i=new sl(16643298,6258566,t?.3:1.9),a=new Cr(16773330,3.4),r=new Cr(12574180,.55),o=new Cr(15134448,0);if(n.add(i,a,a.target,r,r.target,o,o.target),t){e.shadowMap.enabled=!0,e.shadowMap.type=dd,e.toneMapping=hd,e.toneMappingExposure=1.02;let s=new _r(e);n.environment=s.fromScene(new El,.04).texture,s.dispose(),n.environmentIntensity=.42,n.environmentRotation.set(Math.PI/2,0,0),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.radius=2.2}return(s,l,c,u=!1)=>{let h=s&&s.z>-.02;a.intensity=h?3.4:.5,a.castShadow=t&&!!h;let p=h?s:new H(-.4,-.6,.7).normalize();a.target.position.copy(l),a.position.copy(l).addScaledVector(p,c*3),Object.assign(a.shadow.camera,{left:-c,right:c,top:c,bottom:-c,near:c*.2,far:c*6}),a.shadow.camera.updateProjectionMatrix(),a.shadow.normalBias=c*.0012,a.shadow.bias=-4e-4,o.intensity=u?1.5:0,o.target.position.copy(l),o.position.copy(l).addScaledVector(p,-c*3),r.target.position.copy(l),r.position.copy(l).add(new H(c*2,-c*2.4,c*1.6))}}function Ba(n){n.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.map?.dispose(),e.material.dispose())}),n.clear()}var Gd;function Fs(){return!Gd&&typeof coast=="string"&&(Gd=tm(coast)),Gd||[]}var Tl={line:"#e8f0df",strong:"#ffd48a",map:"#8fc3b9",text:"#fff6df",rim:"#2b1b08",land:"#3d8379"},Hr={line:"#33291a",strong:"#8c3b17",map:"#5f7f78",text:"#1f2a26",rim:"#2b1b08",land:"#c9b98f"},e_={cielo:Hr,chronos:Hr,polaris:Tl,vetro:{...Tl,text:"#ffffff",line:"#ffffff"},subsolaris:{...Tl,map:"#a9d8ce"},orbis:{...Hr,line:"#1c1c18",map:"#3f6f67"},patio:Hr},Wd={patina:Tl,marfil:{...Hr,line:"#5b4a2c",strong:"#a2561a",map:"#97845c",text:"#3b3020",land:"#24405a",night:"#f3ead0"},laton:{...Hr,line:"#2b1b08",strong:"#7c2f10",text:"#241505"}};function t_(n){let e=u=>u.map(h=>h*n),t=u=>u.map(e),i=[],a=(u,h)=>i.push(na(u,Rn("barro","",{color:h}),{}));a(zr(t([[0,0,.47,.05,.05],[0,0,.485,.088,.062],[0,0,.53,.094,.066],[0,0,.6,.08,.057],[0,0,.68,.09,.062],[0,0,.75,.104,.066],[0,0,.8,.1,.058],[0,0,.826,.062,.044],[0,0,.838,.034,.034]]),36),15853263);for(let u of[-1,1])a(zr(t([[u*.05,0,.5,.05,.056],[u*.051,0,.42,.05,.056],[u*.052,.003,.28,.036,.041],[u*.053,-.006,.19,.034,.04],[u*.054,-.004,.06,.027,.032],[u*.054,-.004,.035,.028,.034]])),3099994),a(new Ar(1,28,18).scale(.031*n,.071*n,.03*n).translate(u*.055*n,.028*n,.022*n),5977120),a(zr(t([[u*.094,0,.785,.03,.032],[u*.122,.004,.84,.029,.03],[u*.122,.012,.93,.024,.025]])),15853263),a(zr(t([[u*.122,.012,.92,.021,.022],[u*.1,.014,1,.019,.02],[u*.048,.012,1.09,.015,.016],[u*.016,.01,1.135,.014,.017],[u*.007,.01,1.18,.008,.013]])),14723463);return a(zr(t([[0,.002,.82,.03,.031],[0,.004,.87,.026,.028]])),14723463),a(new Ar(1,32,24).scale(.047*n,.058*n,.068*n).translate(0,.006*n,.925*n),14723463),a(new Ar(1,32,20,0,2*Math.PI,0,1.75).rotateX(Math.PI/2+.42).scale(.0515*n,.0625*n,.071*n).translate(0,.0015*n,.93*n),3811872),i}function dm(n,e,t){let i=n.model,{R:a,D:r,b:o}=t,s=Od(n,e,Fs()),l=e_[i],c=i==="cielo"||i==="chronos",u=zs(s,l,c?8192:2048),h;if(c){let f=[],x=[],g=[],m=i==="cielo"?2*Math.PI:Math.PI,_=i==="cielo"?Fd(n):0;for(let v=0;v<=144;v++){let b=(v/144-.5)*m+_;for(let C of[-1,1])f.push(...Lt(a-.05,b,C*o/2)),x.push(v/144,(C+1)/2)}for(let v=0;v<144;v++){let b=2*v;g.push(b,b+1,b+3,b,b+3,b+2)}h=new wt,h.setAttribute("position",new nt(f,3)),h.setAttribute("uv",new nt(x,2)),h.setIndex(g)}else i==="subsolaris"?h=zf(Ti(n.latitude,li(n.latitude,dn(n.date||"2026-06-08")),n.dome==="esfera completa"),a-.06):(h=new An(s.w,s.h),i==="vetro"?h.translate(0,.22*r-s.h/2,.05):i==="polaris"?(e<0&&h.rotateY(Math.PI),h.translate(0,0,e*(t.floorRod?t.floorRod.th/2+.1:1.04))):h.translate(0,0,i==="patio"?r*4e-4:.03));let p=new Xe(h,u);return p.renderOrder=i==="subsolaris"?3:1,p}function hm(n,e,t,i){let a=new St,r=new St,o=new St,s=new St,l=new St,c=[a,r,o,s,l];e.add(...c);let u=document.createElement("canvas");u.className="tracing",n.after(u);let h=u.getContext("2d"),p=new H,d,f,x,g,m=[],_=[],v=new Kn,b=0;function C(I){d=I;for(let P of c)P.visible=!!I;if(!I){u.hidden=!0;return}u.hidden=!1;let{s:y,r:M,explode:z,mounted:F}=I,D=y.model,A=M.m,S=A.D;for(let P of[a,r])P.quaternion.identity(),P.position.set(0,0,0);F&&a.quaternion.setFromRotationMatrix(new Ne().makeBasis(...Ia(y).map(P=>new H(...P))));let U=[JSON.stringify([y.stand,y.fix,y.dome,y.base,y.ring,y.table,y.tilt,y.made,y.locality,y.zone]),D,y.size,y.setting,y.latitude,y.band,y.depth,y.styleLength,y.ball,y.shell,y.aperture,y.finish,y.hour,y.mount,y.gnomon,y.shape,y.longitude,y.hour==="civil"&&y.zone,y.hour==="civil"&&fi(y),M.side,y.date?.slice(0,4)].join("/");if(U!==f){for(let V of c)Ba(V);f=x=null,g=null,m=[];let P=Ns(y);_=[],b=P.pivot;for(let V of P){V.print.dispose();let X=na(V.geo,Rn(V.material,y.finish,{opacity:V.opacity}));X.name=V.name,X.userData={...V,geo:null,print:null},V.opacity<1&&(X.renderOrder=2),D==="orbis"&&["diafragma","montura"].includes(V.name)&&(X.castShadow=!1),{world:r,ground:o}[V.frame]?.add(X)||a.add(X),_.push(X)}for(let V of P.engraved){let X=new Xe(V.geo||new An(V.sheet.w,V.sheet.h),zs(V.sheet,Wd[V.tone],V.sheet.name==="placa-ecuacion"?2048:3072));X.applyMatrix4(V.place),X.renderOrder=1,X.userData={spin:V.spin,rest:X.quaternion.clone()},(V.frame==="ground"?o:a).add(X),m.push(X)}if(D==="patio"&&s.add(...t_(y.setting/1.18)),D==="vetro"){let V=na(Ki(ci(-2.4*S,-1.5*S,2.4*S,1.2*S,.01*S),[],.05*S,.006*S).translate(0,0,-P.wall.depth-.05*S).applyMatrix4(P.wall.rel.clone().invert()),Rn("muro"));V.castShadow=!1,V.name="muro",V.userData={context:!0},a.add(V)}else{let V=0,X=new H;for(let G of[...r.children,...o.children]){if(!G.userData.name)continue;G.geometry.computeBoundingBox();let j=G.geometry.boundingBox;V=Math.max(V,j.max.x,j.max.y,-j.min.x,-j.min.y),X.copy(j.max)}l.add(...Al(D==="patio"?S*.625:zt(y)?V*1.2:Math.max(V*(P.engraved.some(G=>G.frame==="ground")?1.03:1.5),A.R*1.32),P.floor,D==="patio"||zt(y)).children)}f=U}let B=[U,y.division,y.map,y.seasons,JSON.stringify(y.dates||0),y.longitude,M.face,y.hour==="civil"?y.date+y.zone:"",Fs().length].join("/");if(B!==x&&(g&&(g.parent?.remove(g),Ba(new St().add(g))),g=dm(y,M.face,A),D==="polaris"&&g.add(dm(y,-M.face,A)),(D==="patio"?r:a).add(g),x=B),F&&y.tilt){let P=new sn().setFromAxisAngle(new H(1,0,0),y.tilt*Math.PI/180);if(a.quaternion.premultiply(P),Ci(y)){let V=new H(0,0,b),X=V.clone().sub(V.clone().applyQuaternion(P));r.quaternion.copy(P),r.position.copy(X),a.position.copy(X)}}for(let P of m)P.visible=!z&&(F||P.parent===a),P.userData.spin&&P.quaternion.copy(P.userData.rest).premultiply(new sn().setFromAxisAngle(new H(0,0,1),-(I.ring||0)*Math.PI/12));let k=!F;for(let P of _)P.position.set(...P.userData.split).multiplyScalar(z?A.R*.62:0),P.visible=(z||!P.userData.spare)&&!(k&&P.userData.frame==="ground")&&!(k&&P.userData.frame==="world"&&D!=="patio"&&D!=="subsolaris"&&D!=="orbis"||z&&P.userData.context);for(let P of a.children)P.userData.context&&(P.visible=F&&!z);g.visible=!z,l.visible=F&&!z,s.visible=D==="patio"&&!z,M.foot&&s.position.set(...M.foot),e.updateMatrixWorld(!0),v.makeEmpty();let q=(P,V)=>{P.visible&&V(P)};for(let P of _)q(P,()=>v.expandByObject(P));s.visible&&(v.expandByObject(s),v.expandByPoint(new H(-.58*S,-.58*S,0)),v.expandByPoint(new H(.58*S,.58*S,0))),i(v,M.active||M.dir[2]>0?new H(...M.src).applyQuaternion(a.quaternion):null,D==="polaris")}function w(I){let y=[];for(let M of[..._,...s.visible?s.children:[]])if(M.visible&&!(I&&M.parent===o)){M.geometry.boundingBox||M.geometry.computeBoundingBox();let{min:z,max:F}=M.geometry.boundingBox;for(let D=0;D<8;D++)y.push(new H(D&1?z.x:F.x,D&2?z.y:F.y,D&4?z.z:F.z).applyMatrix4(M.matrixWorld))}if(s.visible)for(let M=0;M<24;M++)y.push(new H(...Lt(d.r.m.D*.6,M*Math.PI/12)));return y}function E(I,y,M,z,F=h,D=u){if(!d)return;let{s:A,r:S,explode:U,rays:B}=d,k=A.model,{D:q,b:P}=S.m;F===h&&((D.width!==n.width||D.height!==n.height)&&(D.width=n.width,D.height=n.height),F.setTransform(M,0,0,M,0,0),F.clearRect(0,0,I,y));let V=F,X=a.quaternion,G=pe=>(p.set(...pe).applyQuaternion(X).add(a.position).project(z),[(1+p.x)*I/2,(1-p.y)*y/2]),j=(pe,ne,W,L=[])=>{V.beginPath(),pe.forEach((Z,Q)=>{let[te,ce]=G(Z);Q?V.lineTo(te,ce):V.moveTo(te,ce)}),V.lineCap="round",V.setLineDash(L),V.lineWidth=W,V.strokeStyle=ne,V.stroke(),V.setLineDash([])};if(U)return R(V,I,y,z);if(k==="orbis"){let pe=z.getWorldDirection(new H).negate().applyQuaternion(X.clone().invert()),ne=Math.atan2(pe.x,pe.y),W=-pe.z/Math.hypot(pe.x,pe.y)*(S.m.R-S.m.top)/S.m.H;if(Math.abs(W)<1)for(let L of[-1,1]){let Z=ne+L*Math.acos(W);j([Lt(S.m.R,Z),Lt(S.m.top,Z,S.m.H)],"#e9fffa8c",1.4*Math.max(1,Math.min(I,y)/420))}}if(!S.active)return;if(k==="orbis"&&A.shape==="ancho arriba"){V.beginPath();for(let pe=0;pe<=48;pe++){let ne=pe*Math.PI/24,[W,L]=G([S.hit[0]+S.m.mask*Math.cos(ne),S.hit[1]+S.m.mask*Math.sin(ne),.05]);pe?V.lineTo(W,L):V.moveTo(W,L)}V.fillStyle="#10191cb0",V.fill()}let se=k==="subsolaris"||k==="orbis",ee=Math.max(1,Math.min(I,y)/420);if(t||(S.line?j(S.line,"#1a2224aa",3*ee):(k==="chronos"||k==="cielo")&&j([[S.hit[0],S.hit[1],k==="chronos"?-P/2:S.hit[2]-1],[S.hit[0],S.hit[1],k==="chronos"?P/2:S.hit[2]+1]],"#1a2224bb",3*ee)),S.foot&&j([S.foot,S.target],"#b5491f",1.6*ee,[5*ee,5*ee]),B){let pe=S.foot?[S.foot[0],S.foot[1],A.setting]:S.shadowSource||S.origin,ne=pe.map((Q,te)=>Q+S.src[te]*q*(k==="patio"?.3:.7)),W=G(ne),L=G(pe),Z=V.createLinearGradient(...W,...L);Z.addColorStop(0,"#ffd98200"),Z.addColorStop(.45,"#ffd982"),Z.addColorStop(1,"#fff0c2"),j([ne,pe],Z,2*ee),j([pe,S.foot?S.target:S.hit],se?"#fff3b8":"#ffd98299",(se?2:1.4)*ee,se?[]:[4*ee,5*ee])}let[le,fe]=G(S.foot?S.target:S.hit);if(se){let pe=Math.max(5*ee,S.footprint*I/(z.right-z.left)),ne=V.createRadialGradient(le,fe,0,le,fe,pe*2.6);ne.addColorStop(0,"#fffdf0"),ne.addColorStop(.3,"#ffe59ad0"),ne.addColorStop(1,"#ffc54a00"),V.fillStyle=ne,V.beginPath(),V.arc(le,fe,pe*2.6,0,7),V.fill()}else V.lineWidth=3.4*ee,V.strokeStyle="#1b2320aa",V.beginPath(),V.arc(le,fe,6*ee,0,7),V.stroke(),V.lineWidth=1.9*ee,V.strokeStyle="#ffd77f",V.stroke()}function R(I,y,M,z){let F=y<500?10.5:13,D=[];for(let A of _){if(!A.visible)continue;let S=A.name.replace(/-(izquierd[ao]|derech[ao]|\d+)$/,"");if(D.some(B=>B.id===S))continue;A.geometry.computeBoundingSphere();let U=A.geometry.boundingSphere.center.clone().applyMatrix4(A.matrixWorld).project(z);D.push({id:S,label:A.userData.label,x:(1+U.x)*y/2,y:(1-U.y)*M/2})}I.textBaseline="middle",I.font="600 "+F+"px system-ui",D.forEach((A,S)=>{for(let U of D.slice(0,S))Math.hypot(U.x-A.x,U.y-A.y)<F*2&&(A.x=U.x+F*2.1);I.beginPath(),I.arc(A.x,A.y,F*.9,0,7),I.fillStyle="#f3cd8a",I.fill(),I.lineWidth=1.5,I.strokeStyle="#12262a",I.stroke(),I.fillStyle="#182a2c",I.textAlign="center",I.fillText(S+1,A.x,A.y+.5)}),I.textAlign="left",I.lineWidth=3,I.strokeStyle="#0f2024",D.forEach((A,S)=>{let U=M-14-(D.length-1-S)*F*1.42;I.strokeText(S+1+"  "+A.label,12,U),I.fillStyle="#fbe6bd",I.fillText(S+1+"  "+A.label,12,U)})}return{set:C,render:E,corners:w}}globalThis.solarTouch=function(n){if(n.dataset.gestures)return;n.dataset.gestures="ready",n.style.touchAction="pan-y",n.style.webkitTouchCallout="none";let e=new Map,t,i=!1,a=!1,r;function o(c,u){n.dispatchEvent(new PointerEvent(c,{pointerId:u.pointerId,pointerType:"touch",clientX:u.clientX,clientY:u.clientY,buttons:c==="pointerdown"?1:0,bubbles:!0}))}function s(){if(clearTimeout(t),!(a||!e.size||!n.isConnected)){i||(r=n.style.outline,n.style.outline="3px solid #d79a45",n.style.outlineOffset="-3px",i=!0);for(let c of e.values())c.sent||(c.sent=!0,o("pointerdown",c.start))}}function l(c){if(c.pointerType!=="touch"||!c.isTrusted)return;let u=c.pointerId,h=e.get(u);if(c.type==="pointerdown"){c.stopImmediatePropagation(),e.set(u,{start:c}),e.size===1?(n.classList.add("touchPending"),t=setTimeout(s,350)):e.size===2&&s();return}if((!h||!h.sent)&&c.stopImmediatePropagation(),!!h){if(c.type==="pointermove"){if(!i&&Math.hypot(c.clientX-h.start.clientX,c.clientY-h.start.clientY)>7){if(!a&&Math.abs(c.clientX-h.start.clientX)>1.4*Math.abs(c.clientY-h.start.clientY)){s();return}clearTimeout(t),n.classList.remove("touchPending"),a=!0}return}clearTimeout(t),!i&&!a&&c.type==="pointerup"&&(o("pointerdown",h.start),o("pointerup",c)),e.delete(u),e.size||(n.classList.remove("touchPending"),i&&(n.style.outline=r),i=a=!1)}}for(let c of["pointerdown","pointermove","pointerup","pointercancel"])n.addEventListener(c,l,!0);n.addEventListener("touchmove",c=>{i&&c.cancelable&&c.preventDefault()},{passive:!1}),n.addEventListener("contextmenu",c=>c.preventDefault()),window.addEventListener("blur",()=>{clearTimeout(t);for(let c of e.values())c.sent&&o("pointercancel",c.start);e.clear(),i&&(n.style.outline=r),n.classList.remove("touchPending"),i=a=!1})};globalThis.solarFrame=function(n,e,t,i,a=1.12){return Math.max(1,i,t*e/Math.max(1,n))*a};globalThis.solarCamera=function(n,e,t,{min:i=.32,max:a=8,low:r=-1.5,high:o=1.5,joint:s,home:l,begin:c,drag:u,finish:h,interrupt:p,pan:d=!0,anchor:f,direction:x=1}={}){let g=(X,G,j)=>Math.max(G,Math.min(X,j)),m=e.active,_=!1,v,b,C,w=0,E=0,R,I=()=>document.getElementById("pan")?.getAttribute("aria-pressed")==="true",y=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function M(){w||(w=requestAnimationFrame(()=>{w=0,t()}))}function z(X,G){if(!d)return;let j=n.clientWidth,se=n.clientHeight;e.panX=g(e.panX+X,-j*.95,j*.95),e.panY=g(e.panY+G,-se*.95,se*.95)}function F(X,G,j){let se=n.getBoundingClientRect(),ee=g(X,i,a),le=ee/e.magnify,[fe,pe]=f?.()||[se.width/2,se.height/2];z((G-se.left-fe-e.panX)*(1-le),(j-se.top-pe-e.panY)*(1-le)),e.magnify=ee}function D(){clearTimeout(R),cancelAnimationFrame(E),E=0,e.wheeling=!1}e.cancelCamera=D;function A(){let[X,G]=m.values();return{x:(X.x+G.x)/2,y:(X.y+G.y)/2,d:Math.hypot(X.x-G.x,X.y-G.y)}}function S(){C!=null&&h?.(C),C=null}function U(){D(),S(),_=!1,m.clear(),b=v=null,n.style.cursor=I()?"move":"grab",M()}globalThis.solarTouch(n),n.style.cursor="grab",n.addEventListener("pointerdown",X=>{if(!(X.button===2||m.size>=2)){if(D(),p?.(),X.pointerType!=="touch"&&n.setPointerCapture(X.pointerId),m.set(X.pointerId,{x:X.clientX,y:X.clientY}),n.style.cursor="grabbing",m.size===2){_=!0,v=b=null,S(),n.dispatchEvent(new Event("panning"));return}v={x:X.clientX,y:X.clientY,t:X.timeStamp,button:X.button},!I()&&X.button===0&&(C=c?.(X))}}),n.addEventListener("pointermove",X=>{let G=m.get(X.pointerId);if(!G)return;let j=m.size===2?A():null,se=X.clientX,ee=X.clientY,le=se-G.x,fe=ee-G.y;if(m.set(X.pointerId,{x:se,y:ee}),_){if(!j)return;let pe=A();z(pe.x-j.x,pe.y-j.y),j.d>=10&&pe.d>=10&&F(e.magnify*pe.d/j.d,pe.x,pe.y)}else{if(!v)return;Math.hypot(se-v.x,ee-v.y)>5&&(v.moved=!0,b=null);let pe=I()||v.button===1,ne=pe?null:s?.();if(C!=null&&!pe){u?.(C,le,fe,X);return}if(ne&&ne!=="camera"){let W=document.querySelector('[data-joint="'+ne+'"]');W&&(W.value=String(+W.value+(le-fe)*.5),W.dispatchEvent(new Event("input",{bubbles:!0})))}else if(d&&(pe||X.shiftKey||e.fixed))n.dispatchEvent(new Event("panning")),z(le,fe);else{let W=2*Math.PI/Math.max(240,n.clientHeight);e.yaw-=x*le*W,e.pitch=g(e.pitch+fe*W,r,o)}}M()});function B(X){m.delete(X.pointerId)&&(!_&&v&&!v.moved&&v.button===0&&X.type==="pointerup"&&X.timeStamp-v.t<260&&Math.hypot(X.clientX-v.x,X.clientY-v.y)<7?b&&X.timeStamp-b.t<320&&Math.hypot(v.x-b.x,v.y-b.y)<24?(l?.(),b=null):b=v:b=null,v=null,S(),m.size||(_=!1,n.style.cursor=I()?"move":"grab"),M())}for(let X of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(X,B);window.addEventListener("blur",U);let k,q,P;function V(){let X=Math.log(k/e.magnify),G=y()||Math.abs(X)<.002;F(G?k:e.magnify*Math.exp(.46*X),q,P),E=G?0:requestAnimationFrame(V),t()}return n.addEventListener("wheel",X=>{if(X.preventDefault(),m.size)return;p?.();let G=X.deltaY*(X.deltaMode===1?16:X.deltaMode===2?n.clientHeight:1);k=g((E?k:e.magnify)*Math.exp(-g(G,-300,300)*.0015),i,a),q=X.clientX,P=X.clientY,E||(E=requestAnimationFrame(V)),e.wheeling=!0,clearTimeout(R),R=setTimeout(()=>{e.wheeling=!1,M()},160)},{passive:!1}),window.ResizeObserver?(e.observer=new ResizeObserver(M),e.observer.observe(n)):window.addEventListener("resize",M),e};function pm(n){let e=n.getContext("2d");if(!e)throw Error("Canvas 2D no disponible");let t=new WeakMap,i=document.createElement("canvas"),a=i.getContext("2d"),r=1,o,s;function l(u){if(!u)return null;let h=t.get(u);if(!h||h.version!==u.version){let{width:p,height:d}=u.image,f=u.image.getContext("2d").getImageData(0,0,p,d).data;h={w:p,h:d,pixels:f,version:u.version},t.set(u,h)}return h}function c(u,h){let p=n.width*n.height<=42e4?2:1,d=n.width*p,f=n.height*p;(!o||o.width!==d||o.height!==f)&&(o=e.createImageData(d,f),s=new Float32Array(d*f)),s.fill(1/0);let x=o.data;x.fill(0),h.updateMatrixWorld(),u.updateMatrixWorld();let g=new Ne().multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),m=new H(-.5,-.4,.77).normalize(),_=[];u.traverseVisible(v=>{v.isMesh&&_.push(v)}),_.sort((v,b)=>v.renderOrder-b.renderOrder||v.material.transparent-b.material.transparent),_.forEach(v=>{let{geometry:b,material:C}=v,{position:w,uv:E}=b.attributes,R=b.index?.array,I=new Ne().multiplyMatrices(g,v.matrixWorld),y=l(C.map),M=[];for(let U=0;U<w.count;U++){let B=new H().fromBufferAttribute(w,U).applyMatrix4(I);M.push({x:(B.x+1)*d/2,y:(1-B.y)*f/2,z:B.z,u:E?.getX(U)??0,v:1-(E?.getY(U)??0)})}let z=C.color.clone().convertLinearToSRGB(),F=[z.r*255,z.g*255,z.b*255],D=new H,A=new H,S=new H;for(let U=0;U<(R?.length??w.count);U+=3){let B=R?R[U]:U,k=R?R[U+1]:U+1,q=R?R[U+2]:U+2,P=M[B],V=M[k],X=M[q],G=V.x-P.x,j=V.y-P.y,se=X.x-P.x,ee=X.y-P.y,le=G*ee-se*j;if(Math.abs(le)<1e-6)continue;let fe=Math.max(0,Math.floor(Math.min(P.x,V.x,X.x))),pe=Math.min(d,Math.ceil(Math.max(P.x,V.x,X.x))),ne=Math.max(0,Math.floor(Math.min(P.y,V.y,X.y))),W=Math.min(f,Math.ceil(Math.max(P.y,V.y,X.y))),L=1;if(!y&&C.isMeshStandardMaterial){D.fromBufferAttribute(w,B),A.fromBufferAttribute(w,k),S.fromBufferAttribute(w,q);let Z=A.sub(D).cross(S.sub(D)).transformDirection(v.matrixWorld);L=.62+.55*Math.max(0,Z.dot(m))+.1*Z.z}for(let Z=ne;Z<W;Z++)for(let Q=fe;Q<pe;Q++){let te=Q+.5-P.x,ce=Z+.5-P.y,ye=(te*ee-ce*se)/le,re=(ce*G-te*j)/le;if(ye<0||re<0||ye+re>1)continue;let O=P.z+ye*(V.z-P.z)+re*(X.z-P.z),T=Z*d+Q;if(O>=s[T])continue;let K=4*T;if(y){let oe=Math.min(y.w-1,Math.floor(y.w*(P.u+ye*(V.u-P.u)+re*(X.u-P.u)))),he=Math.min(y.h-1,Math.floor(y.h*(P.v+ye*(V.v-P.v)+re*(X.v-P.v)))),ue=4*(oe+y.w*he),we=y.pixels[ue+3]/255;if(!we)continue;for(let Me=0;Me<3;Me++)x[K+Me]=y.pixels[ue+Me]*we+x[K+Me]*(1-we);x[K+3]=Math.max(x[K+3],Math.round(255*we)),C.depthWrite&&(s[T]=O);continue}else if(C.opacity<1){let oe=C.opacity;for(let he=0;he<3;he++)x[K+he]=F[he]*L*oe+x[K+he]*(1-oe);x[K+3]=Math.max(x[K+3],Math.round(255*oe));continue}else for(let oe=0;oe<3;oe++)x[K+oe]=F[oe]*L;x[K+3]=Math.round(255*C.opacity),s[T]=O}}}),p===1?e.putImageData(o,0,0):((i.width!==d||i.height!==f)&&(i.width=d,i.height=f),a.putImageData(o,0,0),e.clearRect(0,0,n.width,n.height),e.drawImage(i,0,0,n.width,n.height))}return{render:c,setPixelRatio(u){r=u},setSize(u,h){n.width=Math.floor(u*r),n.height=Math.floor(h*r)}}}function Cl(n,e){let{p:t,aperture:i}=n,a=[],r=(s,l,c)=>a.push([s,-c/2,l,c]),o=(s,l,c,u)=>{for(let h=Math.floor(s/t)-1;h<=Math.ceil(l/t)+1;h++){let p=(h+c)*t,d=Math.max(s,p-t/4),f=Math.min(l,p+t/4);f-d>1e-8&&r(d,f-d,u)}};if(e)o(-16,10,0,i),r(13.8,.4,i);else{o(-15,-3,-.25,10),o(-3,9,.25,10),r(12,4,10);for(let s of[14-t/4,14+t/4])a.push([s-.05,5,.1,1.5],[s-.05,-6.5,.1,1.5])}return a}function fm(n,e){let{width:t,height:i}=n,a=Cl(n,e).map(([r,o,s,l])=>"M"+r+" "+o+"h"+s+"v"+l+"h-"+s+"Z").join(" ");return gm(t,i,'<path fill-rule="evenodd" d="M-18 '+-i/2+"h36v"+i+"h-36Z "+a+'"/>')}function gm(n,e,t){return'<svg xmlns="http://www.w3.org/2000/svg" width="'+n+'mm" height="'+e+'mm" viewBox="'+[-n/2,-e/2,n,e].join(" ")+'">'+t+"</svg>"}function qd(n=5){let e='<circle r="39.9" fill="none" stroke="black" stroke-width=".15"/>';for(let t=0;t<288;t+=n/5){let i=(12+Math.floor(t/12))%24;e+='<g transform="rotate('+t*1.25+')"><path d="M0 32v'+(t%12===0?3.5:t%6===0?2.4:1.3)+'" stroke="black" stroke-width=".18"/>',t%12===0&&(e+='<text y="38.6" font-family="sans-serif" font-size="3" text-anchor="middle">'+i+"</text>"),e+="</g>"}return gm(80,80,e+'<circle r="31.6" stroke="black" stroke-width=".1" fill="none"/>')}function n_(n,e=0){let t=n*Math.PI/180,{sin:i,cos:a,max:r,min:o,abs:s}=Math,l=34,c=-l*a(t)-9,u=4,h=e?nn(e).height:5,p=z=>[z*i(t),-z*a(t)],d=l*i(t)+3,f=-l*i(t)-r(4,30*a(t)),x=(d+f)/2,g=(d-f)*.28,m=[p(-l),[f,c],[x-g,c],[x-g,c-h],[x+g,c-h],[x+g,c],[d,c],p(l)],_=[p(-l),[f,c],[d,c],p(l)],v=[0,1].map(z=>_.reduce((F,D)=>F+D[z]/4,0)),b=o(..._.map((z,F)=>{let D=_[(F+1)%4],A=D[0]-z[0],S=D[1]-z[1];return s(A*(v[1]-z[1])-S*(v[0]-z[0]))/Math.hypot(A,S)}))*.62,C=b>4?[Ft(b,40,...v)]:[],w=20,E=z=>new Ne().set(0,0,1,z-u/2,1,0,0,0,0,1,0,0,0,0,0,1),R=o(f,-30)-6,I=r(d,30)+6,y=[e?Ft(e,144):ci(-34,R,34,I,7),[-w,w].map(z=>Qi(u+.3,2*g+.3,z,x))],M=(z,F,D,A,S,U,B)=>({name:z,label:F,geo:Ki(D,A,S,.4),contour:{outline:D,holes:A,thick:S},material:U,at:B});return{floor:c-h,angle:90-n,pieces:[M("cuna-costado","Costado de la cu\xF1a",m,C,u,"patina",[E(-w),E(w)]),M("cuna-base","Base de la cu\xF1a",...y,h,"nogal",[new Ne().makeTranslation(0,0,c-h)])]}}var Ii=n=>Fr(n)&&n.base!=="fija"?55:62,Os=45,i_=-47;function a_(n=62,e=5){let i=i_,a=u=>new Ne().set(0,0,1,u,1,0,0,0,0,1,0,0,0,0,0,1),r=[[-14,i-e],[14,i-e],[14,i],[22,i],[10.5,-3],...ln(10.5,-.29,xm-.4,28),[-29,3],[-29,-30],[-22,i],[-14,i]],o=ci(-7,-4,7,6,3),s=(u,h,p,d,f,x,g,m)=>({name:u,label:h,geo:Ki(p,d,f,.4),contour:{outline:p,holes:d,thick:f},material:x,at:g,moves:m}),l=Je([[0,0],[4.6,0],[5,.5],[5,2.6],[4,3.4],[0,3.4]]),c=u=>new Ne().set(0,0,u,u*(Os+4+1.3),0,u,0,0,-1,0,0,0,0,0,0,1);return{floor:i-e,pieces:[s("horquilla-costado","Mejilla de la horquilla",r,[Ft(1.65,24)],4,"patina",[a(-Os-4),a(Os)]),s("horquilla-base","Base de la horquilla",Ft(n,144),[-1,1].map(u=>Qi(4+.3,28.3+.04*u,u*(Os+4/2),0)),e,"nogal",[new Ne().makeTranslation(0,0,i-e)]),s("yugo","Yugo bajo el limbo",ci(-40.9,-8,40.9,8,3),[Ft(1.7,24)],4,"laton",[new Ne().makeTranslation(0,0,-4)],!0),s("oreja","Oreja del yugo",o,[Ft(1.65,24)],3.8,"laton",[a(-44.8),a(41)],!0),s("indice","\xCDndice de latitud",[[-1.6,2.4],[-1.6,0],[-.25,-21],[.25,-21],[1.6,0],[1.6,2.4]],[],1,"oro",[a(Os+4+.15)],!0),{name:"perno",label:"Perno de giro M3",geo:l,material:"laton",at:[c(-1),c(1)]}]}}var xm=Math.PI;function Xd(){let e={name:"sector-latitud",title:"Sector de latitud",w:60,h:60,outline:[],paths:[],texts:[]},t=(i,a)=>{let r=a*xm/180;return[30+i*Math.cos(r),30+i*Math.sin(r)]};for(let i=0;i<=90;i++)if(e.paths.push({points:[t(27.6,i),t(i%5?25.8:24.4,i)],type:i%10?0:1}),i%10===0){let[a,r]=t(22,Math.min(88,Math.max(3,i)));e.texts.push({x:a,y:r,t:String(i),size:3,rot:0})}return e}var Bs=n=>n.base==="fija"?n_(n.latitude,Fr(n)?Ii(n):0):a_(Ii(n),Ua(n,Ii(n),5)),jd=n=>[...tt(n,"ring")?io(n,Ii(n),tt(n,"ring")):[],...tt(n,"table")?[ao(n,Ii(n),tt(n,"ring"))]:[],...n.base==="fija"?[]:[Xd()]];function Rl(n){let e=[],{floor:t}=Bs(n),i=()=>new Ne,o=yl(n,{put:(s,l,c,u,{place:h,note:p})=>e.push({name:s,label:l,geo:c,material:u,at:[h||i()],note:p}),sheet:(s,l,c,u,h,p,d)=>e.push({name:s,label:l,geo:Ki(c,u,h,d.edge??.2),contour:{outline:c,holes:u,thick:h},material:p,at:[d.place],note:d.note}),z:t,radius:Ii(n),drawn:Object.fromEntries(jd(n).map(s=>[s.name,s]))});return{pieces:e,engraved:o}}function mm(n){let e=[[1.7,0],[n-.35,0],[n,.35],[n,2.65],[n-.35,3],[1.7,3],[1.7,0]];return new wr(e.map(([t,i])=>new ve(t,i)),192).rotateX(Math.PI/2)}function Pl(n){let e=[];for(let t of[-1,1])for(let i of[-1,2.1])e.push([0,t*(n.L/2+i),6.5]);return[{name:"limbo",geo:mm(40),at:[[0,0,0]],fixed:!0},{name:"rotor",geo:mm(31),at:[[0,0,3.5]]},{name:"guia",geo:new gn(36,2,4).translate(0,0,2),at:e}]}function ym(n,e){let t=(s,l)=>({title:s,w:n.width,h:n.height,outline:[],paths:[],texts:[],black:Cl(n,l).map(([c,u,h,p])=>[c+n.width/2,u+n.height/2,h,p])}),i=[],a=[],r=(s,l)=>[40+s*Math.sin(l),40-s*Math.cos(l)],o=(e.limbo||5)/5;for(let s=0;s<288;s+=o){let l=Math.PI+s*Math.PI/144;i.push({points:[r(32,l),r(32+(s%12===0?3.5:s%6===0?2.4:1.3),l)],type:0}),s%12===0&&a.push({x:r(37.6,l)[0],y:r(37.6,l)[1],t:String((12+s/12)%24),size:3,rot:s*1.25})}return[t("M\xE1scara de entrada",!0),t("M\xE1scara del analizador",!1),{title:"Escala del limbo",w:80,h:80,outline:[{r:39.9,x:40,y:40},{r:31.6,x:40,y:40}],paths:i,texts:a},...jd(e)]}function Yd(n,e){let t=r=>(r.computeBoundingBox(),r.boundingBox.getSize(new H).toArray()),i=[],a={limbo:["Limbo graduado","\xD8 80 \xD7 3 mm \xB7 eje \xD8 3,4"],rotor:["Rotor","\xD8 62 \xD7 3 mm \xB7 gira sobre el limbo"],guia:["Gu\xEDa de placa","Sujetan las placas por parejas"]};for(let r of Pl(n))i.push({label:a[r.name][0],qty:r.at.length,material:r.name==="rotor"?"Lat\xF3n patinado o PETG":"Lat\xF3n o PETG",size:t(r.geo),note:a[r.name][1]}),r.geo.dispose();i.push({label:"Placa con m\xE1scara",qty:2,material:"Transparente con pel\xEDcula",size:[36,1,n.height],note:"entrada.svg y analizador.svg"});for(let r of[...Bs(e).pieces,...Rl(e).pieces])i.push({label:r.label,qty:r.at.length,material:{nogal:"Nogal o PETG",patina:"Lat\xF3n patinado o PETG",marfil:"Cer\xE1mica o PETG marfil"}[r.material]||"Lat\xF3n",size:t(r.geo),note:r.note||(e.base==="fija"?"Cortada para "+e.latitude.toFixed(2).replace(".",",")+"\xB0 de latitud":"Vale para cualquier latitud del hemisferio norte"),contour:r.contour}),r.geo.dispose();return i}function vm(n,e){let t={"escalas/entrada.svg":fm(n,!0),"escalas/analizador.svg":fm(n,!1),"escalas/limbo.svg":qd(e.limbo),"proyecto.json":JSON.stringify(e,null,2)};for(let i of Pl(n)){let a=new Xe(i.geo),r=new Na().parse(a,{binary:!0});t["piezas/"+i.name+"-x"+i.at.length+".stl"]=r.buffer,i.geo.dispose(),a.material.dispose()}for(let i of jd(e))t["escalas/"+i.name+".svg"]=Bd(i);for(let i of[...Bs(e).pieces,...Rl(e).pieces])t["piezas/"+i.name+"-x"+i.at.length+".stl"]=new Na().parse(new Xe(i.geo),{binary:!0}).buffer,i.contour&&(t["corte/"+i.name+".svg"]=Hd(i.contour)),i.geo.dispose();return t["montaje.txt"]=Ml({...e,setting:"",zone:e.zone??0},Dr,"Separaci\xF3n entre capas activas "+n.L+" mm \xB7 paso de trama "+n.p+" mm \xB7 abertura "+n.p/2+" mm",Yd(n,e))+`
COTAS \xD3PTICAS
Con el analizador hacia ti: X a la derecha, Y hacia el Sol a mediod\xEDa.
Gu\xEDas centradas en X=0, en Y=\xB1${n.L/2-1} e Y=\xB1${n.L/2+2.1}, paralelas a X.
Entrada en +Y y analizador en \u2212Y. Las tramas miran hacia dentro.
No reflejes el patr\xF3n final. Las m\xE1scaras se ven desde el observador.
Cada divisi\xF3n del limbo son ${e.limbo||5} minutos. El ajuste de 1 s del simulador es virtual.
Traza un \xEDndice fino en el rotor, desde el centro hacia el analizador.
`,t}var{sin:ks,cos:ia,PI:Vn,max:Vs,min:Gr}=Math;function Il(n){let e=n.getContext("webgl2",{alpha:!0,antialias:!0,preserveDrawingBuffer:!1}),t=!!e,i=e?new Qo({canvas:n,context:e,alpha:!0,antialias:!0}):pm(n),a=new Mr,r=new br(-1,1,1,-1,.1,600);r.up.set(0,0,1);let o=um(a,i,t),s=new St,l=new St,c=new St;a.add(s,c),s.add(l);let u={active:new Map},h=new H,p=new H,d=!1,f=60,x,g={},m=null,_=hm(n,a,t,(ne,W,L)=>{ne.getCenter(h),f=Vs(ne.getSize(p).length()/2,1),o(W,h,f*1.05,L),m=null}),v,b,C,w,E;function R(){if(!x)return{yaw:Vn-.52,pitch:.34};let{s:ne,r:W,mounted:L,explode:Z}=x,Q=ne.model,te=ne.latitude<0?Vn:0;return Q==="patio"?{yaw:te-.45,pitch:.66}:Q==="vetro"?L?{yaw:te-.5,pitch:.24}:{yaw:-.5,pitch:1}:Q==="subsolaris"||Q==="orbis"?{yaw:te-.42,pitch:Z?.3:Q==="orbis"?.72:.42}:Q==="polaris"?L?{yaw:W.face*(ne.latitude<0?-1:1)>0?te+Vn-.6:te-.55,pitch:W.face*(ne.latitude<0?-1:1)>0?.3:.12}:{yaw:-.35,pitch:W.face*.85}:L?{yaw:te-(Q==="cielo"?.62:.5),pitch:.4}:{yaw:.28,pitch:.5}}let I=ne=>document.getElementById("stage")?.classList.toggle("reading",ne);function y(){d=!1,I(!1),m=null,Object.assign(u,R(),{panX:0,panY:0,magnify:1}),g={yaw:u.yaw,pitch:u.pitch},A()}let M=({yaw:ne,pitch:W})=>new H(ks(ne)*ia(W),-ia(ne)*ia(W),ks(W));function z(ne){r.position.copy(h).addScaledVector(M(ne),f*5),r.near=f*.05,r.far=f*12,r.lookAt(h),r.updateMatrixWorld(!0)}function F(ne,W,L){z(ne);let Z=r.matrixWorldInverse.copy(r.matrixWorld).invert(),Q=[1e9,-1e9,1e9,-1e9],te=new H;m??(m=x?_.corners(d):q());for(let O of m)te.copy(O).applyMatrix4(Z),Q[0]=Gr(Q[0],te.x),Q[1]=Vs(Q[1],te.x),Q[2]=Gr(Q[2],te.y),Q[3]=Vs(Q[3],te.y);let ce=W<620?54:58,ye=(W-ce*1.35)/(Q[1]-Q[0]),re=(L-52)/(Q[3]-Q[2]);return{u:Gr(ye,re),x:(Q[0]+Q[1])/2,y:(Q[2]+Q[3])/2,side:W<620?16:0}}function D(ne,W,L,Z){let Q=Z.u*L.magnify;r.left=Z.x+(-ne/2-L.panX- -Z.side)/Q,r.right=Z.x+(ne/2-L.panX+Z.side)/Q,r.top=Z.y+(W/2+L.panY)/Q,r.bottom=Z.y+(-W/2+L.panY)/Q,z(L),r.updateProjectionMatrix(),i.render(a,r)}function A(){let{clientWidth:ne,clientHeight:W}=n;if(!ne||!W)return;let L=Gr(devicePixelRatio,t?2:1.25);(n.width!==Math.floor(ne*L)||n.height!==Math.floor(W*L))&&(i.setPixelRatio(L),i.setSize(ne,W,!1));let Z=F(g,ne,W);D(ne,W,u,Z),_.render(ne,W,L,r)}function S(ne,W={}){let L=ne.width,Z=ne.height,Q=x,te={...g};if(x&&(W.explode!==void 0||W.mounted!==void 0)){x={...x,...W},_.set(x);let re=R();g={yaw:re.yaw,pitch:re.pitch}}(n.width!==L||n.height!==Z||i.getPixelRatio?.()!==1)&&(i.setPixelRatio(1),i.setSize(L,Z,!1));let ce=ne.getContext("2d"),ye=ce.createRadialGradient(L*.48,Z*.42,0,L*.5,Z*.5,L*.7);if(ce.setTransform(1,0,0,1,0,0),ye.addColorStop(0,"#355357"),ye.addColorStop(.65,"#15292e"),ye.addColorStop(1,"#0d1a1e"),ce.fillStyle=ye,ce.fillRect(0,0,L,Z),D(L,Z,{...g,panX:0,panY:0,magnify:1,...W.camera},{...F(W.fit||g,L,Z),side:0}),ce.drawImage(n,0,0),x){let re=W.labels||1.9;ce.save(),ce.scale(re,re),_.render(L/re,Z/re,1,r,ce,ne),ce.restore()}x!==Q&&(x=Q,_.set(x)),g=te,m=null}function U(ne=1200,W=760,L={}){let Z=document.createElement("canvas");return Z.width=ne,Z.height=W,S(Z,L),n.width=0,A(),Z.toDataURL("image/jpeg",.9)}let B=(ne,W,L,Z=0,Q=0,te=0)=>{let ce=na(W,L);return ne.add(ce),ce.position.set(Z,Q,te),ce};function k(ne,W){let L=document.createElement("canvas");L.width=Math.round(ne*24),L.height=Math.round(W*24);let Z=L.getContext("2d");Z.translate(L.width/2,L.height/2),Z.scale(24,24);let Q=new wa(L);return Q.colorSpace=rn,Q.anisotropy=8,{ctx:Z,map:Q,mat:new zn({map:Q,transparent:!0,side:fn})}}function q(){let ne=[];for(let W of[s,c,j])W.traverse(L=>{if(!L.isMesh||!L.visible||L.userData.floor||w.children.includes(L))return;L.geometry.computeBoundingBox();let{min:Z,max:Q}=L.geometry.boundingBox;L.updateWorldMatrix(!0,!1);for(let te=0;te<8;te++)ne.push(new H(te&1?Z.x:Q.x,te&2?Z.y:Q.y,te&4?Z.z:Q.z).applyMatrix4(L.matrixWorld))});return ne}let P,V,X,G,j=new St;a.add(j);function se(ne){Ba(s),l.clear(),s.add(l);for(let te of Pl(ne)){let ce=()=>Rn({limbo:"laton",rotor:"patina",guia:"laton"}[te.name]);for(let ye of te.at)B(te.fixed?s:l,te.geo.clone(),ce(),...ye);te.geo.dispose()}let W=k(80,80),L=new Image;L.onload=()=>{v===ne&&(W.ctx.drawImage(L,-40,-40,80,80),W.map.needsUpdate=!0,A())},L.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(qd(ne.limbo).replace("<svg ",'<svg style="width:1920px;height:1920px" '));let Z=V=new Xe(new An(80,80),W.mat);Z.position.z=3.04,s.add(Z),B(l,new gn(.5,9.5,.14),Rn("oro"),0,-26.2,6.57),B(l,new wr([[0,0],[4.6,0],[5,.4],[5,1.5],[4.2,2.1],[2.4,2.5],[2.2,3.6],[2.9,4.4],[2.6,5.3],[1.4,5.9],[0,6.1]].map(te=>new ve(...te)),64).rotateX(Vn/2),Rn("oro"),0,0,6.5);let Q=6.5+ne.height/2;for(let te of[1,-1]){let ce=te*(ne.L/2+.5);B(l,new gn(36,1,ne.height),Rn("negro"),0,ce,Q);let ye=k(36,ne.height);if(te===1){ye.ctx.fillStyle="#ffdc94";for(let re of Cl(ne,!0))ye.ctx.fillRect(...re)}else b=ye;for(let re of[-1,1]){let O=new Xe(new An(36,ne.height),ye.mat);l.add(O),O.position.set(0,ce+re*.515,Q),O.rotation.x=Vn/2}for(let re of[-1,1])B(l,new gn(1.1,1.7,ne.height+1.1),Rn("laton"),re*18.4,ce,Q+.2);B(l,new gn(37.9,1.7,1.1),Rn("laton"),0,ce,Q+ne.height/2+.4)}C=new zn({color:16761943,transparent:!0,opacity:.42,depthWrite:!1}),w=new St,l.add(w);for(let te of[-12,-6,0,6,14]){let ce=new Xe(new Er(.09,.09,1,8),C);w.add(ce),ce.userData.x=te}E=new H}function ee(ne,W){P=ne,Ba(c),Ba(j),G=null,s.quaternion.setFromRotationMatrix(new Ne().makeBasis(...Ia({model:"chronos",setting:0,latitude:ne}).map((re,O)=>new H(...re).multiplyScalar(O<2?-1:1)))),j.quaternion.copy(s.quaternion);let{pieces:L,floor:Z}=Bs({...W,latitude:ne}),Q=Rl(W);for(let re of[...L,...Q.pieces]){for(let O of re.at){let T=re.geo.clone().applyMatrix4(O);(re.moves?j:c).add(na(T,Rn(re.material)))}re.geo.dispose()}let te=[...Q.engraved];W.base!=="fija"&&te.push({sheet:Xd(),tone:"patina",place:new Ne().set(0,0,-1,-49.05,-1,0,0,0,0,1,0,0,0,0,0,1)});for(let re of te){let O=new Xe(re.geo||new An(re.sheet.w,re.sheet.h),zs(re.sheet,Wd[re.tone],3072));O.applyMatrix4(re.place),O.renderOrder=1,c.add(O),re.spin&&(G=O)}let ce=Q.pieces.reduce((re,O)=>Math.max(re,O.name==="aro-ano"?ja(Ii(W),tt(W,"ring")).outer+5:O.name==="filete"?nn(Ii(W),tt(W,"ring")).r4+2:0),82),ye=Al(ce,Z);for(let re of[...ye.children])re.userData.floor=!0,c.add(re)}function le(ne,W,L,Z,Q=41.65,te=0,ce={base:"fija",ring:!1,table:!1},ye=0){x&&(x=null,_.set(null));let re=!v||!s.visible;s.visible=c.visible=j.visible=!0,v!==ne&&(v=ne,se(ne),m=null);let O=[Q,ce.latitude,ce.base,ce.ring,ce.table,ce.hour,ce.zone,ce.locality,ce.date?.slice(0,4)].join("/");O!==X&&(X=O,ee(Q,{...ce,latitude:ce.latitude??Q}),m=null),G&&(G.rotation.z=-ye*Vn/12),V.rotation.z=te*Vn/43200,l.rotation.z=-(L-43200)*Vn/43200;let T=b.ctx;T.clearRect(-18,-ne.height/2,36,ne.height),T.textAlign="center",T.fillStyle="#e9bf80",T.font='600 3px Georgia,"DejaVu Serif",serif',T.fillText("L I B R A",0,-10.4),T.font="1.5px system-ui",T.fillText("S U N D I A L",0,12.6);for(let[ue,we]of[[-15,Z.left],[-3,Z.right]])T.fillStyle=Ll(we),T.fillRect(ue,-5,12,10);T.fillStyle="#1b2529",T.fillRect(-3.04,-5,.08,10),T.fillStyle="#53605d",T.fillRect(12,-5,4,10),Z.visible&&(T.fillStyle="#ffe0a2",T.fillRect(13.8+Z.shift,-5,.4,10)),T.fillStyle="#dbb780";for(let ue of[14-ne.p/4,14+ne.p/4])for(let we of[-6.5,5])T.fillRect(ue-.06,we,.12,1.5);if(b.map.needsUpdate=!0,w.visible=Z.visible,Z.visible){let ue=ne.L*Math.tan(W.dec*Vn/180)/ia(Z.error*Vn/43200);E.set(-Z.shift,ne.L,ue);for(let we of w.children)we.position.set(we.userData.x-Z.shift/2,0,6.5+ne.height/2+ue/2),we.scale.y=E.length(),we.quaternion.setFromUnitVectors(new H(0,1,0),E.clone().normalize())}if(a.updateMatrixWorld(!0),!m){m=q();let ue=new Kn().setFromPoints(m);ue.getCenter(h),f=ue.getSize(p).length()/2}let K=(W.solar-43200)*Vn/43200,oe=W.dec*Vn/180,he=new H(ia(oe)*ks(K),ia(oe)*ia(K),ks(oe)).applyQuaternion(s.quaternion);o(W.alt>0?he:null,h,f*1.05),re?y():A()}solarCamera(n,u,A,{home:y});function fe(ne){let W=!x||x.mounted!==ne.mounted||x.explode!==ne.explode||x.s.model!==ne.s.model||x.s.latitude*ne.s.latitude<0||ne.s.model==="polaris"&&x.r.face!==ne.r.face;x={...ne,s:{...ne.s}},s.visible=c.visible=j.visible=!1,_.set(x),W?y():A()}function pe(){if(!x)return;let{s:ne,r:W,mounted:L}=x,Z=ne.model,Q;Z==="cielo"||Z==="chronos"?Q=new H(-ks(W.h),-ia(W.h),ne.latitude<0?-.35:.35).normalize():Z==="polaris"?Q=new H(0,0,W.face):Q=new H(0,Z==="vetro"?0:-.06,1).normalize(),L&&Q.applyQuaternion(new sn().setFromRotationMatrix(new Ne().makeBasis(...Ia(ne).map(te=>new H(...te))))),ne.latitude<0&&!["cielo","chronos","polaris","vetro"].includes(Z)&&(Q.y*=-1),d=!0,m=null,I(!0),Object.assign(u,{panX:0,panY:0,magnify:1.12,yaw:Math.atan2(Q.x,-Q.y),pitch:Math.asin(Vs(-1,Gr(1,Q.z)))*.9999}),g={yaw:u.yaw,pitch:u.pitch},A()}return{home:y,update:le,other:fe,inspect:pe,snapshot:U,onto:S,pose:R,zoom(ne){u.magnify=Vs(.32,Gr(8,u.magnify*ne)),A()}}}function Ll(n){if(!n)return"#384447";let e=Math.pow(Math.min(1,n/.5),.64);return"rgb("+[255,216,139].map(t=>Math.round(t*e)).join(",")+")"}var Oe=n=>document.getElementById(n),en=(n,e)=>Oe(n).textContent=e,Vt=(n,e=1)=>n.toFixed(e).replace(".",","),ka=n=>[Math.floor(Bt(n)/3600),Math.floor(Bt(n)/60)%60].map(e=>String(e).padStart(2,"0")).join(":"),Wr={libra:Dr,...Zt},r_={libra:"grating",cielo:"hanging",chronos:"spindle",polaris:"axis",subsolaris:"sphere",patio:"about",orbis:"prism",vetro:"style"};function Hs(n){let e=Zt[n];return{type:"sundial-collection-1",model:n,size:e.diameter,setting:e.range[3],hour:"civil",...n==="chronos"?{gnomon:"usillo"}:n==="vetro"?{styleLength:34}:{}}}function bm(n){let e=Object.prototype.hasOwnProperty.call(Zt,n.model)&&Zt[n.model];if(n.type!=="sundial-collection-1"||!e||!Number.isInteger(n.size)||n.size<(e.min||70)||n.size>(n.stand==="de suelo"?1500:e.max||200)||!is(n))return!1;let[t,i,a]=e.range;return Number.isFinite(n.setting)&&n.setting>=t&&n.setting<=i&&Math.abs(n.setting/a-Math.round(n.setting/a))<1e-6}var yn;globalThis.sunDialPlate=(n,{kind:e,scene:t,t:i,cam:a,options:r})=>{if(yn===null)return!1;try{if(!yn){let p=document.createElement("div"),d=document.createElement("canvas");p.append(d),yn=Il(d)}let o=Math.sin(2*Math.PI*i),s=r.lat??41.65,l=!!r.model,c=l?{yaw:0,pitch:0}:{};if(e==="dial"){let p={...$r(r.L||40,r.p||1.2),limbo:5},d={solar:43200+o*9e3,dec:12,radius:.266,alt:45},f=Bt(d.solar+(t==="overview"?40*Math.cos(2*Math.PI*i):0));(!yn.g||yn.g.L!==p.L||yn.g.p!==p.p)&&(yn.g=p),yn.update(yn.g,d,f,js(yn.g,d,f),Math.max(5,s))}else{let p=!!vt[e],d=p?23.44*Math.cos(2*Math.PI*i):s<0?-18:18,f={model:e,size:Zt[e].diameter,latitude:s,longitude:r.lon??0,date:"2026-06-08",setting:e==="cielo"?d:Zt[e].range[3]};p&&Math.abs(s)<12&&(f.latitude=s<0?-12:12),yn.other({s:f,r:Rs(f,{solar:43200+o*(e==="cielo"?13e3:10800),dec:d,correction:0}),rays:r.rays!==!1,explode:!!r.explode,mounted:!0})}let u=yn.pose(),h=l?{yaw:u.yaw+a.yaw-.74,pitch:Math.max(-1.5,Math.min(1.5,u.pitch+a.pitch-.36)),magnify:a.magnify/.96,panX:(a.panX||0)*2,panY:(a.panY||0)*2}:{yaw:u.yaw+.12*o,pitch:u.pitch};return yn.onto(n,{camera:h,fit:{yaw:u.yaw,pitch:u.pitch},labels:1.7}),!0}catch(o){return console.warn(o),yn=null,!1}};var Zd;function s_(){return Zd??(Zd=new Promise((n,e)=>{let t=document.createElement("script");t.src="cuaderno.js?v=0180",t.onload=n,t.onerror=()=>{Zd=null,e(Error("Cuaderno no disponible"))},document.head.append(t)}))}function _m(n,e,t,i){let a,r,o=!0,s=!1,l=!0,c,u=document.querySelector("h1"),h=document.createElement("span");h.className="caption";let p=document.createElement("button");p.id="chooseClock",p.type="button",p.className="modeOpen",p.setAttribute("aria-haspopup","dialog");let d=document.createElement("button");d.id="reference",d.type="button",d.textContent="Restaurar modelo",d.onclick=()=>Oe("reset").click(),u.replaceChildren(p,h,d);let f=SunIdentity.chooser("SunDial \xB7 Elige reloj",()=>Object.entries(Wr).map(([S,U])=>({key:S,name:U.name,text:U.label})),S=>e(S));f.id="clockList",p.onclick=()=>f.show_(c),Oe("leaveGuide").onclick=()=>Oe("modelGuide").close(),Oe("modelGuide").onclick=S=>{S.target===Oe("modelGuide")&&S.target.close()};function x(S){a=S,c=a.model||"libra";let U=Wr[c];document.body.dataset.clock=c,document.title="SunDial \xB7 "+U.name+" | SunMagic",SunIdentity.face(p,c,U.name),p.setAttribute("aria-label","Reloj \xB7 "+U.name),h.textContent=U.accent;for(let P of["instrument","fabrication"])Oe(P).hidden=!!a.model;for(let P of["dialReading","parameters","dialActions"])Oe(P).hidden=!a.model;if(Oe("latitude").min=a.model?-90:0,Oe("hemi").hidden=!!a.model,document.querySelector("#stage small").textContent=(U.name+" \xB7 "+U.label).toUpperCase(),document.querySelector("#stage canvas").setAttribute("aria-label","SunDial \xB7 "+U.name+", visor 3D"),Oe("export").disabled=!1,Oe("stage").querySelectorAll("canvas").forEach(P=>P.style.visibility=""),ec(a,g),m(),Oe("wallPanel").hidden=c!=="vetro",!a.model)return;en("familyTitle",U.name),en("settingName",U.adjust);let[B,k,q]=U.range;for(let P of["setting","adjustment"])Object.assign(Oe(P),{min:B,max:k,step:q,value:a.setting});Object.assign(Oe("size"),{min:U.min||70,max:zt(a)?1500:U.max||200,value:a.size}),en("sizeName",vt[c]?"Eje este\u2013oeste":{vetro:"Ancho de la placa",cielo:"Di\xE1metro interior",chronos:"Di\xE1metro interior",subsolaris:"Di\xE1metro interior"}[c]||"Di\xE1metro exterior"),Oe("sizeName").append(" \xB7 mm"),en("process",U.steps[0]),en("dialNote",U.use),Oe("today").hidden=!["chronos","polaris","cielo"].includes(c),en("today",c==="cielo"?"Situar la esfera en la fecha":"Ajustar para la fecha"),l=!0,Oe("mounted").setAttribute("aria-pressed","true"),s=!1,Oe("splitView").setAttribute("aria-pressed","false")}function g(){let S=zt(a),U=S?1500:Zt[a.model]?.max||200;a.model==="polaris"&&S!==a.size>=300&&(a.size=S?600:Zt.polaris.diameter),a.model&&Object.assign(Oe("size"),{max:U,value:a.size}),t()}function m(){let S=Oe("travel");S.replaceChildren();let U=(P,V={},X=S)=>{let G=Object.assign(document.createElement(P),V);return X.append(G),G},B=U("label",{textContent:"Lugar de destino"}),k=U("select",{id:"travelTo"},B);k.add(new Option("Ninguno \xB7 donde se dise\xF1\xF3",""));for(let P of[...zi].sort((V,X)=>V.name.localeCompare(X.name,"es")))(c!=="libra"||P.latitude>=0)&&k.add(new Option(P.name,P.name));k.add(new Option("Otro lugar\u2026","*"));let q=a.travel&&!a.travel.tz;if(k.value=a.travel?q?"*":a.travel.name:"",k.onchange=()=>{let P=zi.find(V=>V.name===k.value);P?a.travel={...P}:k.value?a.travel={name:"Otro lugar",latitude:Math.round(a.latitude),longitude:Math.round(a.longitude),zone:a.zone}:delete a.travel,m(),t()},q){let P=U("div",{className:"grid"});for(let[V,X,G,j,se]of[["latitude","Latitud \xB0 N",c==="libra"?0:-90,90,"any"],["longitude","Longitud \xB0 E",-180,180,"any"],["zone","Desfase UTC (h)",-12,14,.25]]){let ee=U("input",{type:"number",min:G,max:j,step:se,value:a.travel[V]},U("label",{textContent:X},P));ee.onchange=()=>{if(!ee.value||!ee.checkValidity()){ee.value=a.travel[V];return}a.travel={...a.travel,[V]:+ee.value},t()}}U("p",{className:"hint",textContent:"El desfase admite cuartos de hora. Suma t\xFA la hora de verano si toca."})}U("div",{id:"travelText"})}function _(S,U=a){let B=Oe("travelText"),k=Wa(U);if(!B)return;B.replaceChildren();let q=(ee,le,fe=B)=>{let pe=document.createElement(ee);return pe.textContent=le,fe.append(pe),pe};if(!k){q("p","Elige una ciudad y ver\xE1s c\xF3mo ajustar este mismo reloj para usarlo all\xED: cu\xE1nto se inclina, cu\xE1nto se gira y qu\xE9 hora marca.");return}let P=q("div","");if(P.className="now",q("span","Hora en "+k.place.name,P),q("output",ka(k.time),P),k.reason){q("p",k.reason+". Dise\xF1a otro para ese lugar en Sol y ubicaci\xF3n.").setAttribute("role","status");return}let V=q("ol",""),X=Vt(Math.abs(k.place.latitude))+"\xB0 "+(k.place.latitude<0?"S":"N"),G=c,j=ee=>q("li",ee,V),se=Math.round(k.minutes);if(G==="patio"?j("La elipse cambia con la latitud. Vuelve a marcar las horas con la tabla del manual, que ya usa este lugar."):G==="vetro"&&Math.abs(k.tilt)>.05?j("Cambia las cuatro patas por otras de "+v(U,k).map(ee=>Vt(ee)).join(", ")+" mm (arriba derecha, arriba izquierda, abajo derecha, abajo izquierda)."):G==="cielo"&&a.mount==="colgante"?j("Corre la argolla hasta "+X+"."):zt(U)?j("Desliza la varilla hasta la marca de "+X+"."):j(G==="libra"?a.base==="fija"?"Corta otra cu\xF1a para "+X+".":"Inclina el reloj hasta que el \xEDndice marque "+X+".":(G==="cielo"||G==="chronos"?"Desliza el arco en la cuna hasta ":G==="polaris"?"Desliza el arco hasta ":tt(a,"base")==="fija"?"Con base fija, pon una cu\xF1a de "+Vt(Math.abs(k.tilt))+"\xB0 bajo la peana. Con base basculante, ll\xE9vala a ":"Inclina la base hasta ")+X+"."),G==="vetro"?j("El ajuste vale para una pared con el mismo desv\xEDo en el destino."):G!=="patio"&&a.mount!=="colgante"&&j("Nivela la base y vuelve a orientar el reloj al norte verdadero."),G==="polaris")j("Gira el mapa hasta que la longitud "+Vt(Math.abs(k.place.longitude))+"\xB0 "+(k.place.longitude<0?"O":"E")+" quede en el meridiano. Despu\xE9s gira el aro con la tarjeta de ese lugar: hoy, "+Jt(-Gt(k.there).correction/60)+" min.");else if(G==="cielo"||G==="libra")j("Gira la escala horaria a la correcci\xF3n de ese lugar: hoy, "+Jt(-Gt(k.there).correction/60)+" min.");else if(G!=="patio"){let ee=Math.abs(se),le=ee<60?ee+" min":Math.floor(ee/60)+" h "+String(ee%60).padStart(2,"0")+" min";j((se?(se<0?"Resta ":"Suma ")+le+" a la hora que marca el reloj":"No hay que sumar nada a la hora que marca el reloj")+(at(a)?". Este valor sirve todo el a\xF1o, salvo cuando uno de los dos lugares cambia de horario.":" en esta fecha."))}tt(a,"ring")&&G!=="patio"&&j("Con el anillo: pon "+(k.place.tz?k.place.name:"la hora del destino")+" en las "+ka(k.time)+" y lee las dem\xE1s ciudades.")}let v=(S,U)=>Ns({...S,tilt:U.tilt}).wall.legs;function b(S){let U=Wa(a),B=U&&!U.reason,k=B?U.direct?{...U.there,made:a.latitude,setting:a.model==="cielo"?+U.sun.dec.toFixed(1):a.setting}:{...a,tilt:U.tilt}:a,q=B?U.direct?U.sun:U.sunHere:S,P=r=Rs(k,q),V=a.model;_(S),V==="vetro"&&A(),B&&!U.direct&&P.active&&(P.reading+=U.minutes*60);let X=V==="chronos"||V==="polaris",G=at(a),j=ea(a);en("scaleName",B?"Hora le\xEDda en "+U.place.name:G?"Hora civil le\xEDda":X&&a.setting?"Hora del limbo":"Hora solar le\xEDda"),en("indicated",P.active?ka(P.reading+30):"\u2014"),h.textContent=j.accent,en("dialNote",j.use),en("process",j.steps[0]);for(let L of["settingName","dialSetting","today"])Oe(L).hidden=L==="today"?G&&X||!["chronos","polaris","cielo"].includes(c):G&&X;en("civilReading",ka(B?U.time:a.time));let se="",[ee,le,fe]=P.hit||[0,0,0],pe="Mediod\xEDa solar ahora en "+Vt(Math.abs(P.lat))+"\xB0 "+(P.lat<0?"S":"N")+", "+Vt(Math.abs(P.lon))+"\xB0 "+(P.lon<0?"O":"E");X&&(se="Correcci\xF3n de la fecha: "+Jt(P.goal)+" min. "+(V==="polaris"?"Luz en la cara "+(P.face>0?"norte":"sur")+". "+pe:P.edge?"Lee en el borde delantero de la sombra.":"Cada hora ocupa 15\xB0.")),V==="cielo"&&(se="Esfera a "+Vt(P.origin[2])+" mm del centro. Declinaci\xF3n del d\xEDa: "+Vt(P.goal)+"\xB0."),V==="vetro"&&(se="La pared mira al "+(a.latitude<0?"norte":"sur")+(a.setting?", girada "+Vt(Math.abs(a.setting))+"\xB0 hacia el "+(a.setting<0?"este":"oeste"):"")+"."),(V==="subsolaris"||V==="orbis")&&(se=pe+"."),P.foot&&(se="Ponte "+Vt(Math.abs(P.foot[1])/10)+" cm al "+(P.foot[1]<0?"sur":"norte")+" del centro. Tu sombra mide "+Vt(P.reach/1e3,2)+" m."),en("dialFact",se);let ne=P.foot?P.short?"La sombra no llega. Prolonga su direcci\xF3n":"La sombra alcanza la hora":V==="vetro"?P.clipped?"La punta sale de la placa. Lee la direcci\xF3n":G?"Lee donde la punta toca el ocho":"El nodo cae dentro de la placa":V==="cielo"?Math.abs(fe)<.6?"Sombra centrada en la banda":"Sombra desviada "+Vt(fe,1)+" mm":V==="subsolaris"||V==="orbis"?"Punto de luz de "+Vt(P.footprint)+" mm":"\xC1ngulo horario "+Vt(P.h/Ge)+"\xB0";en("dialStatus",s?"Despiece numerado":P.reason||ne),en("measures",wl(a)),P.foot&&(Math.abs(a.latitude)<1.15||P.conflict)&&en("dialStatus",P.conflict?"El calendario pisa las horas en esta latitud":"Elipse demasiado estrecha en esta latitud");let W=V==="vetro"&&P.origin[2]<1.5;try{W||n?.other({s:k,r:P,rays:o,explode:s,mounted:l,ring:(es(a)/36e5%24+24)%24})}catch(L){if(!(L instanceof RangeError))throw L;W=!0,en("dialStatus",L.message)}Oe("export").disabled=W||!!(P.foot&&(Math.abs(a.latitude)<1.15||P.conflict)),Oe("stage").querySelectorAll("canvas").forEach(L=>L.style.visibility=W?"hidden":""),Oe("stage").querySelector("small").textContent=W?zt(a)?"VARILLA FUERA DE RANGO \xB7 REVISA LA LATITUD":"ESTILO INVIABLE \xB7 REVISA LATITUD Y PARED":(Zt[V].name+" \xB7 "+Zt[V].label).toUpperCase()}for(let S of["setting","adjustment","size"]){let U=Oe(S);U[S==="adjustment"?"oninput":"onchange"]=()=>{let B=S==="size"?"size":"setting";if(!U.value||!U.checkValidity()){U.value=a[B];return}a[B]=+U.value,Oe("setting").value=Oe("adjustment").value=a.setting,t()}}Oe("today").onclick=()=>{a.setting=Number(r.goal.toFixed(c==="cielo"?1:0)),Oe("adjustment").value=Oe("setting").value=a.setting,t()},Oe("mounted").onclick=()=>{l=!l,Oe("mounted").setAttribute("aria-pressed",String(l)),t()},Oe("readView").onclick=()=>{s&&Oe("splitView").click(),n?.inspect()},Oe("beamView").onclick=()=>{o=!o,Oe("beamView").setAttribute("aria-pressed",String(o)),t()},Oe("splitView").onclick=()=>{s=!s,Oe("splitView").setAttribute("aria-pressed",String(s)),t()};let C=()=>vt[c]&&Wa(a)?.there||a,w=()=>a.travel?{name:a.travel.name,steps:[...document.querySelectorAll("#travelText li")].map(S=>S.textContent)}:null,E=()=>{let S=a.model?Vd(a):Yd(i().g,a);for(let U of S)U.geo?.dispose();return S},R=()=>[["Lugar",(C().locality?C().locality+" \xB7 ":"")+bl(C())],["Fecha",a.date.split("-").reverse().join("/")+" \xB7 UTC "+(a.zone>=0?"+":"")+String(a.zone).replace(".",",")],...a.model?[[Wr[c].adjust.replace(/ · .*/,""),String(a.setting).replace(".",",")+(Wr[c].adjust.split(" \xB7 ")[1]?" "+Wr[c].adjust.split(" \xB7 ")[1]:"")],["Medidas",wl(a)]]:[["\xD3ptica","Placas a "+a.L+" mm \xB7 paso de trama "+Vt(a.p)+" mm"]],...eo(c).filter(S=>S!=="finish"&&(S!=="inscription"||a.inscription)).map(S=>{let U=tt(a,S);return[ii[S][0].replace(/ · .*/,""),U===!0?"S\xED":U===!1?"No":String(U).replace(".",",")+(ii[S][0].split(" \xB7 ")[1]?" "+ii[S][0].split(" \xB7 ")[1]:"")]})],I=()=>n?.snapshot?{hero:n.snapshot(1400,860,a.model?{explode:!1,mounted:!0}:{}),split:a.model&&!vt[c]?n.snapshot(1400,940,{explode:!0,mounted:!0}):null}:{};function y(){let S=ea(a),U=Oe("modelText"),{hero:B,split:k}=I();U.replaceChildren(),Oe("guideTitle").textContent=S.name+" \xB7 Manual";let q=(W,L)=>{let Z=P("table","","",P("div","","wide")),Q=P("tr","","",Z);for(let te of W)P("th",te,"",Q);for(let te of L){let ce=P("tr","","",Z);te.forEach(ye=>P("td",ye,"",ce))}},P=(W,L,Z,Q=U)=>{let te=document.createElement(W);return L&&(te.textContent=L),Z&&(te.className=Z),Q.append(te),te},V=(W,L)=>{W&&Object.assign(P("img"),{src:W,alt:L})};V(B,S.name+" en su soporte"),P("p",S.accent,"lead"),P("p",S.why);let X=P("div","","trio");for(let[W,L]of[["Ori\xE9ntalo",S.set],["Lee la hora",S.use],["Compru\xE9balo",S.check]]){let Z=P("div","","",X);P("h3",W,"",Z),P("p",L,"",Z)}P("h3","Montaje"),V(k,"Despiece numerado de "+S.name);let G=P("ol");for(let W of S.steps)P("li",W,"",G);P("h3","Piezas");let j=P("table"),se=P("tr","","",j);for(let W of["Pieza","N.\xBA","Material y medidas"])P("th",W,"",se);for(let W of E()){let L=P("tr","","",j);P("td",W.label,"",L),P("td",String(W.qty),"",L),P("td",W.material+" \xB7 "+W.size.map(Z=>Vt(Z)).join(" \xD7 ")+" mm. "+W.note,"",L)}P("h3","Este ejemplar");let ee=P("table");for(let[W,L]of R()){let Z=P("tr","","",ee);P("th",W,"",Z),P("td",L,"",Z)}if(vt[c]){P("h3","Plano y replanteo");let{w:W,h:L,paths:Z,texts:Q}=Us(C()),te=P("div","","plan"),ce=["var(--ink)","var(--gold)","var(--muted)"];te.innerHTML='<svg viewBox="0 0 '+W+" "+L+'" style="width:100%;height:auto" role="img" aria-label="Plano acotado">'+Z.map(re=>'<polyline fill="none" stroke="'+ce[re.type]+'" stroke-width="'+[.3,.5,.2][re.type]+'" points="'+re.points.map(O=>O.map(T=>T.toFixed(2)).join(",")).join(" ")+'"/>').join("")+Q.map(re=>'<text x="'+re.x+'" y="'+re.y+'" font-size="'+re.size+'" fill="var(--ink)" text-anchor="middle" dominant-baseline="central"'+(re.rot?' transform="rotate('+re.rot+" "+re.x+" "+re.y+')"':"")+">"+re.t+"</text>").join("")+"</svg>";let ye=P("ol");for(let re of zd(C(),M()))P("li",re,"",ye);q(["Hora","Este, m","Norte, m","Desde O, m","Desde E, m"],Ds(C()).rows.map(re=>[re.h+" h",...[re.x,re.y,re.west,re.east].map(ta)]))}let le=w();if(le?.steps.length){P("h3","Usarlo en "+le.name);let W=P("ol");for(let L of le.steps)P("li",L,"",W)}let{steps:fe,days:pe,table:ne}=Id(C());if(P("h3","De la hora del Sol a la del reloj"),P("p","Hay tres horas distintas. La aparente es la de la sombra. La media reparte por igual los d\xEDas del a\xF1o. La civil es la del huso, con el horario de verano si toca. As\xED se pasa de una a otra ahora mismo en "+(C().locality||bl(C()))+":"),q(["Hora","Valor","C\xF3mo se obtiene"],fe),at(a)&&P("p","La escala de este reloj ya incluye estos pasos. Para leer siempre la hora del Sol, elige Hora de la escala \xB7 solar en Personalizaci\xF3n."),U.append(Ud(document,pe,W=>W.e,"Ecuaci\xF3n del tiempo \xB7 minutos que adelanta el Sol"),Ud(document,pe,W=>W.total,"Minutos que se suman a la hora solar en "+(a.locality||"este lugar")),em(document,pe)),q(["Fecha","Ecuaci\xF3n","Hora media","Hora civil"],ne.flatMap((W,L)=>W.map((Z,Q)=>[(Q?15:1)+" "+"ene feb mar abr may jun jul ago sep oct nov dic".split(" ")[L],Jt(Z.e),Jt(-Z.e),Jt(Z.total)]))),P("p","Las dos \xFAltimas columnas son los minutos que se suman a la hora solar aparente."),P("h3","El mismo mediod\xEDa en otros lugares"),P("p","Cada grado de longitud son 4 minutos. Con la ecuaci\xF3n del tiempo a cero y sin horario de verano, el Sol cruza el meridiano a estas horas:"),q(["Ciudad","Longitud","Huso","Se suman","Mediod\xEDa solar"],Ld.map(W=>[W.name,Vt(Math.abs(W.lon),2)+"\xB0 "+(W.lon<0?"O":"E"),"UTC "+Jt(W.zone),Jt(W.minutes)+" min",W.noon])),tt(a,"ring")){let W=P("details");P("summary","Ciudades del anillo","",W);let L=P("table","","",P("div","","wide",W)),Z=(Q,te)=>{let ce=P("tr","","",L);Q.forEach(ye=>P(te,ye,"",ce))};Z(["Ciudad","Normal","Verano"],"th");for(let Q of nc(a))Z(Q,"td")}for(let[W,L]of[["Geometr\xEDa",S.math],...S.extra||[]])P("h3",W),P("p",L);if(P("p",_l,"warn"),a.model){let W=P("p","Dise\xF1o propio inspirado en un principio conocido. "),L=P("a","Referencia de Helios","",W);L.href=fl(c),L.target="_blank",L.rel="noopener"}Oe("modelGuide").showModal(),Oe("modelGuide").scrollTop=0}let M=()=>ka(43200-Gt({...C(),time:43200}).correction+30);async function z(){await s_();let S=ea(a);return globalThis.sunDialBook({mode:c,m:S,s:{...C()},travel:w(),facts:R(),rows:E(),conversion:Id(C()),ring:tt(a,"ring")?nc(a):[],cities:Ld,plan:vt[c]&&{sheet:Us(C()),...Ds(C()),steps:zd(C(),M())},caution:_l,...I(),sheets:a.model?Fa(a,Fs()):ym(i().g,a),contours:E().filter(U=>U.contour)})}Oe("paper").onclick=async()=>{let S=Oe("paper");S.disabled=!0,S.textContent="Preparando\u2026";try{i().save("sundial-"+Wr[c].name.toLowerCase()+"-cuaderno.pdf",new Blob([await z()],{type:"application/pdf"})),S.textContent="Cuaderno PDF"}catch(U){S.textContent="Reintentar PDF",console.warn(U)}finally{S.disabled=!1}};let F=()=>{let S=ea(i().s);SunIdentity.help({title:S.name+" \xB7 "+S.label,art:ot[r_[c]]||ot.about,lead:S.why,rows:[["C\xF3mo se lee",S.use],["C\xF3mo comprobarlo",S.check]]})},D=SunIdentity.infoButton("C\xF3mo funciona",F);D.id="aboutClock",Oe("aboutClock").replaceWith(D),document.querySelector("#parameters summary").append(SunIdentity.infoButton("Geometr\xEDa y fabricaci\xF3n",()=>{let S=ea(i().s);SunIdentity.help({title:"Geometr\xEDa y fabricaci\xF3n",art:ot.mechanics,lead:"El tama\xF1o cambia todas las piezas a la vez. Estos son los pasos de montaje de "+S.name+".",rows:S.steps.map((U,B)=>["Paso "+(B+1),U])})}));function A(){let S=Oe("wallBox"),U=a.setting,B=a.latitude<0?-1:1,k=((B>0?180:0)+U*B+360)%360,q=Vf(a),P=Hf(a),V=M();S.innerHTML='<svg viewBox="0 0 120 120" role="img" aria-label="La pared mira a '+Math.round(k)+' grados"><circle cx="60" cy="60" r="52" fill="none" stroke="var(--line)"/><g font-size="11" font-weight="600" fill="var(--muted)" text-anchor="middle"><text x="60" y="20">N</text><text x="60" y="108">S</text><text x="102" y="64">E</text><text x="18" y="64">O</text></g><g transform="rotate('+k+' 60 60)"><path d="M28 60h64" stroke="var(--gold,#c98b3a)" stroke-width="7" stroke-linecap="round"/><path d="M60 56V26m-7 9 7-10 7 10" fill="none" stroke="var(--gold,#c98b3a)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g></svg><div></div>';let X=S.lastChild,G=(j,se=X,ee="")=>{let le=document.createElement("p");le.textContent=j,le.className=ee,se.append(le)};G("La flecha se\xF1ala hacia d\xF3nde mira la pared: "+Math.round(k)+"\xB0 desde el norte verdadero."),G("Cambia ese \xE1ngulo en \xABDesv\xEDo de la pared\xBB, arriba.");for(let[j,se]of q)G(j+": "+(se?"Sol en la placa de "+ka(se[0])+" a "+ka(se[1]):"sin Sol en la placa")+".",S,"full");P&&G(P,S,"full"),G("Para medirla, sujeta una escuadra plana y horizontal contra la pared a las "+V+", cuando el Sol est\xE1 justo al "+(B>0?"sur":"norte")+". El \xE1ngulo entre la sombra de una plomada y la perpendicular a la pared es el desv\xEDo: hacia el oeste si la sombra se va a la "+(B>0?"izquierda":"derecha")+" mirando a la pared.",S,"full")}return document.querySelector("#travelPanel summary").append(SunIdentity.infoButton("Usarlo en otro lugar",()=>SunIdentity.help({title:"Usarlo en otro lugar",art:ot.place||ot.about,lead:"Un reloj hecho para tu ciudad puede dar la hora en otra. Solo hay que corregir dos cosas.",rows:[["Latitud","Se inclina el reloj hasta que su eje vuelve a mirar al polo. La base llega a "+Ni+"\xB0 de diferencia."],["Longitud y huso","Se gira la escala. Si la escala es fija, el anillo de zonas hace la suma."],["El anillo","Pon una ciudad frente a su hora y las dem\xE1s quedan frente a la suya. El asterisco es una hora m\xE1s en verano."]]}))),document.querySelector("#wallPanel summary").append(SunIdentity.infoButton("Orientaci\xF3n de la pared",()=>SunIdentity.help({title:"Orientaci\xF3n de la pared",art:ot.style||ot.about,lead:"Casi ninguna pared mira justo al sur. El dibujo se calcula para la tuya.",rows:[["A la pared","La placa queda plana y las l\xEDneas se inclinan. Vale solo para esa orientaci\xF3n."],["Girado al sur","Cuatro patas de distinta longitud giran la placa. Si cambias de pared, cambias las patas."],["Horas perdidas","Una pared que mira al este pierde la tarde y una que mira al oeste, la ma\xF1ana."]]}))),{setup:x,show:b,manual:y,book:z,trip:_,kit:()=>({...cm(C(),Fs()),"proyecto.json":JSON.stringify(a,null,2)})}}var qr={magic:"0.18.0",dial:"0.8.0",digital:"0.12.0",video:"0.8.0",picture:"0.8.0",poem:"0.8.0",calendar:"0.8.0",ring:"0.10.0",engine:"0.6.0",custom:"0.8.0",planar:"0.13.0",shadow:"0.5.0"};var l_={planar:"Dos l\xE1minas, planas o curvas, con diagn\xF3stico de fugas y corte SVG.",custom:"Editor libre de fotogramas.",magic:"Paneles ajustables, ayuda ilustrada, gu\xEDas imprimibles y control de versiones.",digital:"Reloj editable y tipograf\xEDa global. Programas AM, central, PM, doble y Full Day.",video:"Secuencias de v\xEDdeo, GIF e im\xE1genes con previsualizaci\xF3n independiente.",picture:"Importaci\xF3n de im\xE1genes, edici\xF3n por p\xEDxeles y exposici\xF3n puntual.",poem:"Un verso por estado, con texto y motivos combinables.",calendar:"Fechas y horas solares independientes con control de coincidencias.",ring:"Desplazamiento, panel ajustable, ayuda contextual y cuaderno PDF.",engine:"Conductos con dos pendientes y trazado entre columnas para fechas diferentes."},_e=n=>document.getElementById(n),c_={digital:"SunClock",custom:"Personalizado",magic:"SunMagic",engine:"SunEngine",ring:"SunRing"},Mm=n=>c_[n]||"Sun"+n[0].toUpperCase()+n.slice(1),u_=`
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
`;function Jd(n,e,t){n.classList.add("adjust");function i(a){let r=document.createElement("div"),o=a?"side":"height",s="solar.layout."+o;r.className=a?"splitter":"sizer",r.role="separator",r.tabIndex=0,r.setAttribute("aria-label",a?"Ancho de par\xE1metros":"Altura del visor"),r.setAttribute("aria-orientation",a?"vertical":"horizontal"),a?(n.querySelector("aside").before(r),r.innerHTML='<button title="Mostrar u ocultar controles">\u203A</button>',r.firstChild.onclick=()=>{r.firstChild.textContent=n.classList.toggle("fold")?"\u2039":"\u203A"}):(e.after(r),r.textContent="\u2501\u2501");let l=()=>a?n.querySelector("aside").offsetWidth:t.offsetHeight;r.setAttribute("aria-valuemin",a?310:240),r.setAttribute("aria-valuenow",Math.round(l()));function c(h,p=!0){let d=Math.round(Math.max(a?310:240,Math.min(h,a?Math.max(310,n.clientWidth-390):innerHeight*1.6)));a?n.style.setProperty("--side",d+"px"):t.style.setProperty("height",d+"px","important"),r.setAttribute("aria-valuenow",d),p&&localStorage.setItem(s,d)}let u=()=>{+localStorage.getItem(s)&&c(+localStorage.getItem(s),!1)};u(),window.addEventListener("resize",u),r.onpointerdown=h=>{if(h.target!==r)return;h.preventDefault(),r.setPointerCapture(h.pointerId);let p=l(),d=a?h.clientX:h.clientY;r.onpointermove=f=>c(p+(a?d-f.clientX:f.clientY-d)),r.onlostpointercapture=()=>r.onpointermove=null},r.onkeydown=h=>{h.key.startsWith("Arrow")&&(h.preventDefault(),c(l()+(/Left|Down/.test(h.key)?16:-16)))},r.ondblclick=()=>{localStorage.removeItem(s),a?n.style.removeProperty("--side"):t.style.removeProperty("height")}}i(!0),i(!1)}function d_(n,e,t,i){let a=n==="ring",r=_e(a?"stage":"viewport"),o=_e(a?"canvas":"scene");document.head.append(Object.assign(document.createElement("style"),{textContent:u_})),Jd(document.querySelector(a?".workspace":"main"),r,a?r:o),_e("minus").insertAdjacentHTML("afterend",'<button id="pan" title="Desplazar vista" aria-label="Desplazar vista" aria-pressed="false"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 12V5a1.6 1.6 0 0 1 3.2 0v5M10.7 5V3.5a1.6 1.6 0 0 1 3.2 0V10M13.9 5a1.6 1.6 0 0 1 3.2 0v6M17.1 8a1.6 1.6 0 0 1 3.2 0v6.2c0 5-2.6 7.8-7.1 7.8-3.1 0-5.3-1.6-7-4l-3.3-5.1c-1.1-1.9 1.1-3.5 2.6-1.9l2 2.2V12"/></svg></button>');function s(){_e("follow")?.getAttribute("aria-pressed")==="true"&&_e("follow").click()}_e("pan").onclick=()=>{let A=_e("pan").getAttribute("aria-pressed")!=="true";_e("pan").setAttribute("aria-pressed",A),o.style.cursor=A?"move":"grab",_e("pan").title=A?"Volver a girar":"Desplazar vista",A&&(s(),a&&_e("turn")?.getAttribute("aria-pressed")==="true"&&_e("turn").click())},o.addEventListener("panning",s),document.body.insertAdjacentHTML("beforeend",'<dialog id="infobox"></dialog><div id="working" role="status" hidden><span></span><progress></progress><button>Cancelar</button></div>');let l=_e("infobox"),c=_e("working");c.querySelector("button").onclick=t;function u(A,S){l.innerHTML='<button style="float:right" aria-label="Cerrar">\xD7</button><h2></h2>'+S,l.querySelector("h2").textContent=A,l.querySelector("button").onclick=()=>l.close(),l.showModal()}let h=a?"guia.html":new URL("guia.html?instrument="+n,e).href,p=A=>A.textContent.trim().replace(/^⚠\s*/,""),d=A=>A.parentNode.parentNode.closest("details");function f(){for(let A of document.querySelectorAll("aside summary,#orn summary,#axes summary")){if(A.querySelector(".infoBtn")||d(A))continue;let S=A.textContent.trim();A.append(SunIdentity.infoButton(S,()=>{let U=A.textContent.trim(),B=document.body.dataset.family==="planar",k=jl(U,n,B),q=[...A.parentNode.querySelectorAll("details:not([hidden])>summary")].filter(P=>P!==A&&!P.parentNode.parentNode.closest("[hidden]")).map(P=>({title:p(P),...jl(P.textContent.trim(),n,B)})).filter(P=>P.lead);k&&SunIdentity.help({title:p(A),...k,rows:yh(k.rows,A.parentNode),more:q,link:["Manual de "+(B?"SunPlanar":Mm(n)),h]})}))}}f(),new MutationObserver(f).observe(document.querySelector("aside"),{subtree:!0,childList:!0}),document.addEventListener("change",A=>A.target.classList.add("modified"));let x=document.createElement("div");x.id="history",(a?document.querySelector(".left"):_e("render").parentElement).append(x);function g(A){x.replaceChildren();for(let S of["magic",...A?["planar"]:[],n,...a?[]:["engine"]]){let U=document.createElement("button"),B="read."+S,k=Mm(S)+" "+qr[S];U.textContent=k+(localStorage.getItem(B)===qr[S]?"":" \u2022"),U.onclick=()=>{localStorage.setItem(B,qr[S]),U.textContent=k,u(k,"<p>"+(qr[S]==="0.6.0"?"Cartucho semicil\xEDndrico, pedestal lastrado, p\xEDxeles de 3 \xD7 5 y probeta de fabricaci\xF3n. ":"")+l_[S]+"</p><a href='"+new URL("changelog.html#"+S,e)+"'>Historial completo</a>")},x.append(U)}}g(!1),fetch(new URL("version.json",e),{cache:"no-store"}).then(A=>A.json()).then(A=>{if(A[n]!==qr[n]){let S=document.createElement("button");S.textContent="Actualizar a "+A[n],S.onclick=()=>location.reload(),x.append(S)}}).catch(()=>{});let m=document.createElement("a");if(m.textContent="Cuaderno de uso \xB7 PDF",m.href=h+"#pdf",a?_e("outputs").before(m):_e("files").append(m),a)return;let _=A=>_e(A).closest("label");for(let A of["finish","lockD","lockW","tracking","trim","offset","lift"])_(A).hidden=!0;_e("dial").hidden=!0;let v=document.createElement("div");v.className="pair",_e("matrix").querySelector("summary").after(v),v.append(...["diam","width","webMin","resolution","mx","my","ratio"].map(_)),v.insertAdjacentHTML("beforeend",'<label>Longitud \xB7 mm<input type="number" step="any" id="lengthMm" min="1"></label>');let b=!1,C=!1,w=1;function E(A,S){let U=document.createElement("button");U.className="lock",U.type="button";function B(){let k=S?_e(S).value==="yes":A==="lengthMm"?b:C;U.title=(k?"Desbloquear ":"Bloquear ")+(A==="mx"?"proporciones":_(A).firstChild.textContent),U.setAttribute("aria-label",U.title),U.setAttribute("aria-pressed",k);let q=A==="mx"?"M9 10L6 13a4 4 0 006 6l3-3M15 14l3-3a4 4 0 00-6-6l-3 3"+(k?"M8 16l8-8":"M4 4l3 3M17 17l3 3"):k?"M5 10H19V21H5ZM8 10V7a4 4 0 018 0v3M12 14v3":"M3 10H17V21H3ZM12 10V6a4 4 0 018 0v1M10 14v3";U.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"><path d="'+q+'"/></svg>'}return U.onclick=k=>{k.preventDefault(),S?_e(S).value=_e(S).value==="yes"?"no":"yes":A==="lengthMm"?b=!b:(C=!C,w=+_e("mx").value/+_e("my").value),B(),S&&_e(S).dispatchEvent(new Event("change",{bubbles:!0}))},_e(A).before(U),B(),B}let R=[E("diam","lockD"),E("width","lockW"),E("lengthMm"),E("mx")];for(let A of["mx","my"])_e(A).addEventListener("change",()=>{C&&(A==="mx"?_e("my").value=Math.round(_e("mx").value/w):_e("mx").value=Math.round(_e("my").value*w))},!0);_e("lengthMm").onchange=()=>{b=!0,R[2]()},_e("ratio").step="any",_e("trim").disabled=!1;let I=_e("align").parentElement;_e("matrix").append(I);for(let[A,S]of[["align","\u2600"],["auto","\u2194"],["fit","\u2699"]]){let U=_e(A);U.hidden=!1,U.title=U.textContent,U.setAttribute("aria-label",U.title),U.textContent=S}r.insertAdjacentHTML("beforeend",'<details id="axes"><summary>Posici\xF3n del instrumento</summary><button id="axisReset">Restaurar posici\xF3n</button><svg viewBox="0 0 170 49" stroke="currentColor" fill="none"><path d="M25 42A60 60 0 01145 42M85 42V1M55 8l4 8M115 8l-4 8"/><path id="needle" d="M85 42V3" stroke-width="3"/></svg><button id="tiltAuto">Autom\xE1tico</button><small id="dims"></small></details>');let y=document.createElement("div");y.className="axisActions",_e("axes").querySelector("summary").after(y),y.append(_e("axisReset"),_e("tiltAuto"));function M(){_e("needle").setAttribute("transform","rotate("+_e("trim").value+" 85 42)"),_e("tiltAuto").setAttribute("aria-pressed",_e("tracking").value==="auto");for(let A of["trim","offset","lift"]){let S=_e(A).value;_e(A+"Range").value=S,_e(A+"Num").textContent=S+(A==="lift"?" mm":"\xB0")+(A==="offset"?" \xB7 "+(+S*4).toFixed(1)+" min":"")}}for(let[A,S]of[["trim","Inclinaci\xF3n estacional"],["offset","Giro polar"],["lift","Elevaci\xF3n"]]){let U=_e(A);_e("axes").insertAdjacentHTML("beforeend","<label>"+S+' <b id="'+A+'Num"></b><input type="range" min="'+U.min+'" max="'+U.max+'" step="'+(A==="lift"?1:.1)+'" id="'+A+'Range"></label>');let B=_e(A+"Range");B.oninput=()=>{U.value=B.value,A==="trim"&&(_e("tracking").value="manual"),M(),i()},B.onchange=()=>U.dispatchEvent(new Event("change",{bubbles:!0}))}_e("axes").querySelector("svg").setAttribute("viewBox","0 -24 170 78");let z=document.createElement("div");z.className="axisGrid",z.append(..._e("axes").querySelectorAll("label")),_e("axes").append(z),r.after(_e("axes")),_e("axisReset").onclick=()=>{for(let A of["trim","offset","lift"])_e(A).value=_e(A).defaultValue;_e("tracking").value="auto",M(),_e("reset").click(),_e("align").click()},_e("tiltAuto").title="Ajustar la inclinaci\xF3n a la fecha",_e("tiltAuto").onclick=()=>_e("align").click(),document.querySelector("aside").prepend(_e("matrix"),_e("sequence"));let F=[_e("matrix"),_e("panel"),document.querySelector("#matrix")];F[2]=[...document.querySelectorAll("aside details")].find(A=>/Mecánica/.test(A.querySelector("summary")?.textContent))||F[0],F.forEach((A,S)=>{for(let U of["pointerenter","pointerleave"])A.addEventListener(U,()=>o.dispatchEvent(new CustomEvent("part",{detail:U==="pointerenter"?S:-1})))}),o.addEventListener("pick",A=>{let S=F[A.detail];S.open=!0,S.scrollIntoView({block:"nearest"}),S.classList.add("lit"),setTimeout(()=>S.classList.remove("lit"),1300)});let D;return{profile(A,S){n=A,h=new URL("guia.html?instrument="+n+(S?"&family=planar":""),e).href,m.href=h+"#pdf",g(S),C=b=!1;for(let U of["diam","ratio","lengthMm"])_(U).hidden=S;_("width").querySelector("button").hidden=S;for(let U of["coupon","fit","auto","reviewLimits"])_e(U).hidden=S;_e("plates").hidden=!S},dimensions(A){if(b){let S=+_e("diam").value,U=(_e("lengthMm").value-.22*S)*100*A.length/(A[0].length*S*.68*.96);if(U<45||U>140)throw Error("Longitud fija incompatible con el paso axial (45\u2013140 %).");_e("ratio").value=U}},sync(A){R.forEach(S=>S()),M(),_e("resolution").value==="native"&&(_e("mx").value=A.cols,_e("my").value=A.rows),_e("lengthMm").value=A.length.toFixed(5),_e("dims").textContent=(A.planar?A.height.toFixed(1):" \xD8 "+A.radius*2)+" \xD7 "+A.length.toFixed(1)+" mm",_e("dimensions").textContent+=" \xB7 Paso "+A.axial.toFixed(3)+" mm \xB7 Tabique transversal "+(A.pitch-A.width).toFixed(3)+" mm"},busy(A,S=!0){c.querySelector("button").hidden=!S,clearInterval(D);let U=performance.now();c.hidden=!1;function B(){c.firstChild.textContent=A+" \xB7 "+((performance.now()-U)/1e3).toFixed(1)+" s"}B(),D=setInterval(B,200)},idle(){clearInterval(D),c.hidden=!0}}}if(_e("stage")&&_e("canvas")){let n=document.createElement("script");n.src="/sunmagic/lessons.js?v=0180",document.head.append(n);let e=_e("tools");if(e&&!e.querySelector('a[href="/sunmagic/dial/"]')){let t=document.createElement("a");t.href="/sunmagic/dial/",t.target="_top",t.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M5 8h6v8H5zM13 8h6v8h-6zM12 2v3m0 14v3"/></svg><span>SunDial</span>',e.append(t);let i=document.createElement("style");i.textContent="nav#tools{grid-template-columns:repeat(5,minmax(0,1fr))}@media(max-width:600px){nav#tools a{font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}",document.head.append(i)}d_("ring",new URL("/sunmagic/",location.href))}function Sm(n){let e=new TextEncoder,t=[],i=[],a=(...s)=>{let l=new Uint8Array(s.reduce((h,p)=>h+(Array.isArray(p)?4:2),0)),c=new DataView(l.buffer),u=0;for(let h of s)Array.isArray(h)?(c.setUint32(u,h[0],!0),u+=4):(c.setUint16(u,h,!0),u+=2);return l},r=0,o=0;for(let[s,l]of Object.entries(n)){let c=e.encode(s),u=typeof l=="string"?e.encode(l):new Uint8Array(l),h=-1;for(let x of u){h^=x;for(let g=0;g<8;g++)h=h>>>1^(h&1?3988292384:0)}let p=[20,2048,0,0,33,[~h],[u.length],[u.length],c.length,0],d=a([67324752],...p),f=a([33639248],20,...p,0,0,0,[0],[r]);t.push(d,c,u),i.push(f,c),r+=d.length+c.length+u.length,o+=f.length+c.length}return new Blob([...t,...i,a([101010256],0,0,i.length/2,i.length/2,[o],[r],0)],{type:"application/zip"})}SunIdentity.mount("dial");SunIdentity.refresh("dial","dial","");var Fe=n=>document.getElementById(n),ct=(n,e)=>Fe(n).textContent=e,Gn=(n,e)=>Fe(n).onclick=e,Hn=(n,e=1)=>n.toFixed(e).replace(".",","),Gs=n=>[Math.floor(Bt(n)/3600),Math.floor(Bt(n)/60)%60,Bt(n)%60].map(e=>String(e).padStart(2,"0")).join(":"),vn={type:"sundial-libra-1",hour:"civil",latitude:41.65,longitude:-.89,zone:1,date:"2026-03-20",time:47100,L:40,p:1.2,locality:"Zaragoza",elev:200,tz:"Europe/Madrid",autoZone:!0},h_={L:Gl,p:Hl};for(let[n,e]of Object.entries(h_))for(let t of e)Fe(n).add(new Option(String(t).replace(".",","),t));var xe,Ht,Rt,ti,tn=!1,Dl;try{ti=Il(document.querySelector("canvas"))}catch(n){Fe("lack").hidden=!1,console.warn(n)}var $d=new Map;function Tm(n){return(n.model==="cielo"||n.model==="polaris")&&Math.abs(Gt(n).dec)<3&&(n.date=n.date.slice(0,4)+"-06-08",n.time=41400),n.model==="cielo"&&(n.setting=Number(Gt(n).dec.toFixed(1))),n}var Kd=n=>n==="jardin"||n==="mesa"?"patio":n,Qd=n=>Object.prototype.hasOwnProperty.call(Zt,n),Xr=_m(ti,Cm,bn,()=>({s:xe,g:Ht,solar:Rt,save:Im}));function Cm(n){let{model:e="libra",latitude:t,longitude:i,date:a,time:r,zone:o,autoZone:s,tz:l,locality:c,elev:u}=xe;$d.set(e,{...xe});let h=$d.get(n)||Dm(n),p=h?{...h,latitude:t,longitude:i,date:a,time:r,zone:o,autoZone:s,tz:l,locality:c,elev:u}:{...vn,...Qd(n)?Hs(n):{},latitude:t,longitude:i,date:a,time:r,zone:o,autoZone:s,tz:l,locality:c,elev:u};n==="libra"&&p.latitude<0&&Object.assign(p,{latitude:vn.latitude,longitude:vn.longitude,zone:vn.zone,tz:vn.tz,locality:vn.locality,elev:vn.elev}),h||Tm(p),history.replaceState(null,"","#"+n),Ul(p),ct("note",p.date!==a&&!h?"Ejemplo del 8 de junio. En el equinoccio la luz incide de canto.":n==="libra"&&t<0?"Libra se ha abierto en una ubicaci\xF3n del hemisferio norte.":"")}var Rm=Qf({root:Fe("placePanel"),name:Fe("locality"),lat:Fe("latitude"),lon:Fe("longitude"),zone:Fe("tz"),select:Fe("city"),elev:Fe("elev"),commit:()=>{Fe("autoZone").checked=!0,Pm()}});Jd(document.querySelector("main"),Fe("stage"),Fe("stage"));function Pm(){Li(),tn=!1;for(let e of["locality","latitude","longitude","elev","tz"]){let t=Fe(e);t.type==="number"&&(!t.value||!t.checkValidity())&&(t.value=xe[e]),xe[e]=t.type==="number"?Number(t.value):t.value.trim()}xe.autoZone=Fe("autoZone").checked,bn(),Rm();let n={lat:String(xe.latitude),lon:String(xe.longitude),locality:xe.locality,elev:String(xe.elev)};xe.autoZone&&!Fe("zoneNote").textContent&&(n.zone=xe.tz),Kf(n)}for(let n of["locality","latitude","longitude","elev","tz","autoZone"])Fe(n).onchange=Pm;function bn(){if(f_(),ct("zoneNote",""),xe.autoZone)try{let a=vl(xe.date,xe.time,xe.tz);if(a<-12||a>14||!Number.isInteger(a*4))throw Error();xe.zone=a}catch{ct("zoneNote","Zona u hora local no v\xE1lida. Se mantiene el desfase indicado. Revisa el cambio de hora.")}if(Fe("zone").value=xe.zone,Rt=Gt(xe),xe.model){Fe("day").value=xe.time,Fe("time").value=Gs(xe.time),ct("alt","Altura "+Hn(Rt.alt)+"\xB0"),ct("dec","Declinaci\xF3n "+Hn(Rt.dec)+"\xB0"),ct("eot","Ecuaci\xF3n del tiempo "+Hn(Rt.equation,2)+" min \xB7 UTC"+(xe.zone>=0?"+":"")+xe.zone),Xr.show(Rt);return}(!Ht||Ht.L!==xe.L||Ht.p!==xe.p||Ht.limbo!==xe.limbo)&&(Ht={...$r(xe.L,xe.p),limbo:xe.limbo}),ct("engraving",xe.limbo||5);let n=Wa(xe),e=n?.reason===""?n.there:xe;e!==xe&&(Rt=n.sun);let t=js(Ht,Rt,xe.dial);Fe("day").value=xe.time,Fe("dial").value=xe.dial,Fe("time").value=Gs(xe.time);let i=xe.hour==="civil"?-Rt.correction:0;ct("reading",Gs(xe.dial+i)),ct("target",tn?"\u2014":Gs(Rt.solar+i)),ct("limbName",i?"Hora civil en el limbo":"Hora solar en el limbo"),ct("sunName",i?"Reloj de pulsera":"Sol aparente"),ct("alt","Altura "+Hn(Rt.alt)+"\xB0"),ct("dec","Declinaci\xF3n "+Hn(Rt.dec)+"\xB0"),ct("eot","Ecuaci\xF3n del tiempo "+Hn(Rt.equation,2)+" min \xB7 UTC"+(xe.zone>=0?"+":"")+xe.zone),ct("estimate",t.daylight&&!tn?Gs(xe.dial-Rt.correction)+(t.error?" \xB7 sin ajustar":""):"\u2014"),ct("result",tn?"Busca el equilibrio":t.status),ct("error",tn||!t.daylight?"":(t.error>0?"+":"")+t.error+" s"),Fe("left").style.background=Ll(t.left),Fe("right").style.background=Ll(t.right),Fe("zoneMark").style.left=50-Ht.p/16*100+"%",Fe("zoneMark").style.width=Ht.p/8*100+"%",Fe("slit").hidden=!t.visible,t.visible&&(Fe("slit").style.left=50+t.shift*25+"%"),ct("sign",tn||!t.visible?"":Hn(t.contrast*100,2)+" %"),ct("instruction",t.daylight?t.central?"Si A brilla m\xE1s, pulsa +. Si B brilla m\xE1s, pulsa \u2212.":"Usa Aproximar. La igualdad fuera de la banda dorada es ambigua.":"Elige una hora con luz solar.");for(let a of["equal","center","blind"])Fe(a).disabled=!t.daylight;ct("blind",tn?"Comprobar":"Practicar"),ct("dims","Placas de 36 \xD7 "+Hn(Ht.height)+" mm \xB7 rendijas de "+Hn(Ht.p/2,2)+" mm"),ct("limit","Zona central \xB1"+Hn(Ht.capture,0)+" s. Primera igualdad falsa a \xB1"+Hn(Ht.firstAlias,0)+" s. Un desajuste de 0,01 mm equivale a "+Hn(Math.atan(.01/Ht.L)*43200/Math.PI)+" s."),ti?.update(Ht,Rt,xe.dial,t,e.latitude,i,xe,(es(xe)/36e5%24+24)%24),Xr.trip(Rt,xe)}function Li(){clearInterval(Dl),Dl=null,ct("play","\u25B6 Simular")}function Ul(n){Li(),tn=!1,xe={...n},n.autoZone===void 0&&(xe.autoZone=!1,xe.locality="",xe.tz="",xe.elev=0),Xr.setup(xe),Fe("autoZone").checked=xe.autoZone;for(let e of["locality","tz","elev"])Fe(e).value=xe[e];for(let e of["date","latitude","longitude","zone","p","L"])Fe(e).value=xe[e];Rm(),!xe.model&&xe.dial===void 0&&(xe.dial=0,bn(),xe.dial=Bt(Rt.solar+10)),bn(),ti?.home()}for(let n of["date","zone","p","L"])Fe(n).onchange=e=>{let t=e.target;if(!t.value||!t.checkValidity()){t.value=xe[n];return}n==="zone"&&(xe.autoZone=!1,Fe("autoZone").checked=!1),Li(),tn=!1,xe[n]=n==="date"?t.value:+t.value,bn()};Fe("time").onchange=n=>{if(Li(),tn=!1,n.target.value){let[e,t,i=0]=n.target.value.split(":").map(Number);xe.time=e*3600+t*60+i}bn()};Fe("day").oninput=n=>{Li(),tn=!1,xe.time=+n.target.value,bn()};Fe("dial").oninput=n=>{xe.dial=+n.target.value,bn()};Gn("plus",()=>ti?.zoom(1.2));Gn("minus",()=>ti?.zoom(1/1.2));Fe("speed").onchange=Li;Gn("play",()=>{if(Dl)return Li();tn=!1,ct("play","\u2161 Pausa");let n=performance.now(),e=xe.time;Dl=setInterval(()=>{let t=e+Math.floor((performance.now()-n)*Number(Fe("speed").value)/1e3);t>=86400&&Li(),xe.time!==t&&(xe.time=Math.min(86399,t),bn())},200)});Gn("adjust",n=>{n.target.dataset.step&&(xe.dial=Bt(xe.dial+Number(n.target.dataset.step)),bn())});Gn("center",()=>{xe.dial=Bt(Math.round(Rt.solar/60)*60),bn(),ti?.home()});Gn("equal",()=>{tn=!1,xe.dial=Rt.solar,bn(),ti?.home()});Gn("blind",()=>{Li(),tn=!tn,tn&&(xe.dial=Bt(Rt.solar+(Math.random()<.5?-1:1)*(10+Math.floor(Math.random()*(Ht.capture-12))))),bn(),ti?.home()});Gn("pan",()=>{let n=Fe("pan"),e=n.getAttribute("aria-pressed")!=="true";n.setAttribute("aria-pressed",String(e)),Fe("stage").querySelector("canvas").style.cursor=e?"move":"grab"});Gn("home",()=>ti?.home());Gn("reset",()=>{Ul(xe.model?{...vn,...Hs(xe.model)}:vn),ct("note","")});Gn("help",()=>Xr.manual());function Im(n,e){let t=document.createElement("a");t.href=URL.createObjectURL(e),t.download=n,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)}Gn("export",async()=>{Fe("export").disabled=!0,ct("note","Preparando piezas, escalas y cuaderno\u2026"),await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n)));try{let n={...xe.model?Xr.kit():vm(Ht,xe),...Uh(xe)},e="";try{n["cuaderno.pdf"]=await Xr.book()}catch(t){e=" Falta el cuaderno PDF: vuelve a intentarlo con conexi\xF3n.",console.warn(t)}Im("sundial-"+(xe.model||"libra")+".zip",Sm(n)),ct("note","Kit preparado. Empieza por cuaderno.pdf.".replace(/ Empieza.*/,e||" Empieza por cuaderno.pdf."))}catch(n){ct("note","No se pudo crear el kit."),console.error(n)}finally{Fe("export").disabled=!1}});function Lm(n){let e={...n};if(typeof e.seasons=="boolean"&&(e.seasons=e.seasons?"estaciones":"ninguno"),e.travel===void 0||e.travel===null)delete e.travel;else if(!Ch(e.travel))throw Error();e.travel&&(e.travel={name:e.travel.name,latitude:e.travel.latitude,longitude:e.travel.longitude,...e.travel.tz?{tz:e.travel.tz}:{zone:e.travel.zone}}),Kd(e.model)!==e.model&&Object.assign(e,{...Hs("patio")}),(e.model==="chronos"||e.model==="polaris")&&delete e.stem;let t=(a,r,o,s=1)=>Number.isFinite(e[a])&&e[a]>=r&&e[a]<=o&&Math.abs(e[a]/s-Math.round(e[a]/s))<1e-8,i=bm(e);if(!is(e)||!i&&e.type!==vn.type||!t("time",0,86399)||!i&&!t("dial",0,86399)||!(Number.isFinite(e.latitude)&&e.latitude>=(i?-90:0)&&e.latitude<=90)||!(Number.isFinite(e.longitude)&&Math.abs(e.longitude)<=180)||!t("zone",-12,14,.25)||!/^\d{4}-\d{2}-\d{2}$/.test(e.date)||e.date<Fe("date").min||e.date>Fe("date").max||new Date(e.date+"T00:00Z").toISOString().slice(0,10)!==e.date||e.autoZone!==void 0&&(typeof e.autoZone!="boolean"||typeof e.locality!="string"||typeof e.tz!="string"||!t("elev",-430,6e3)))throw Error();if(i){let a=["date","latitude","longitude","time","zone","locality","tz","elev","autoZone","type","model","size","setting","dates","travel",...Object.keys(ii)];return{...vn,...Object.fromEntries(a.map(r=>[r,e[r]]))}}return $r(e.L,e.p),Object.fromEntries([...Object.keys(vn),"dial","inscription","limbo","travel","base","ring","table"].map(a=>[a,e[a]]))}var p_=SunIdentity.project({panel:Fe("project"),here:()=>({family:"dial",mode:xe.model||"libra"}),save:()=>xe,restore:()=>Fe("reset").click(),async open(n){let e=Lm(n),{model:t="libra"}=xe;$d.set(t,{...xe}),history.replaceState(null,"","#"+(e.model||"libra")),Ul(e),ct("note","")}}),wm;function f_(){clearTimeout(wm),wm=setTimeout(()=>{try{localStorage.setItem("solar.dial."+(xe.model||"libra"),JSON.stringify(xe))}catch{}},500)}function Dm(n){try{let e=Lm(JSON.parse(localStorage.getItem("solar.dial."+n)));return(e.model||"libra")===n?e:null}catch{return null}}var At=Cd(),di={...vn};At.lat!==void 0&&+At.lat>=0&&+At.lat<=90&&Math.abs(+At.lon)<=180&&(Object.assign(di,{latitude:+At.lat,longitude:+At.lon,locality:At.locality||"",tz:At.zone||vn.tz,elev:Math.round(+At.elev||0)}),/^\d{4}-\d\d-\d\d$/.test(At.date)&&(di.date=At.date));var Em=Kd(location.hash.slice(1));Qd(Em)&&(Object.assign(di,Hs(Em)),+At.lat<0&&+At.lat>=-90&&Math.abs(+At.lon)<=180&&Object.assign(di,{latitude:+At.lat,longitude:+At.lon,locality:At.locality||"",tz:At.zone||"UTC",elev:+At.elev||0}),Tm(di));var{latitude:m_,longitude:g_,locality:x_,tz:y_,elev:v_}=di,Am=Dm(di.model||"libra");Am&&Object.assign(di,Am,At.lat!==void 0?{latitude:m_,longitude:g_,locality:x_,tz:y_,elev:v_}:{});Ul(di);p_.resume();document.addEventListener("solar-atlas",()=>bn());window.addEventListener("hashchange",()=>{let n=Kd(location.hash.slice(1));(Qd(n)||n==="libra")&&Cm(n)});typeof ResizeObserver<"u"&&new ResizeObserver(()=>ti?.zoom(1)).observe(Fe("stage"));+At.lat<0&&!di.model&&ct("note","La ubicaci\xF3n guardada est\xE1 al sur. Se abre el ejemplo de Zaragoza.");})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
