(()=>{var kr=Math.PI/180,{sin:Vr,cos:Na,tan:Y_,atan2:Z_,asin:ym,max:vm,min:_m,abs:J_}=Math;function un(n){let e=Date.parse(n+"T12:00Z"),t=new Date(e).getUTCFullYear(),i=Date.UTC(t,0,1,12),a=2*Math.PI*(e-i)/(Date.UTC(t+1,0,1,12)-i);return(.006918-.399912*Na(a)+.070257*Vr(a)-.006758*Na(2*a)+907e-6*Vr(2*a)-.002697*Na(3*a)+.00148*Vr(3*a))/kr}function $d(n,e,t){let i=n*kr,a=e*kr;return ym(_m(1,vm(-1,Vr(i)*Vr(a)+Na(i)*Na(a)*Na((t-720)*kr/4))))/kr}var{sin:Gr,cos:ui,tan:Il,atan:Kd,PI:In,abs:Bs,round:th,max:bm}=Math,Rl=In/180,Pl=In/43200,Ft=n=>(n%86400+86400)%86400,Mm=(n,e)=>Ft(n-e+43200)-43200,Ll=[.8,1,1.2,1.5],Dl=[32,36,40,42];function Wr(n,e){if(!Dl.includes(n)||!Ll.includes(e))throw Error("Geometr\xEDa fuera del cat\xE1logo");let t=Math.ceil((10+2*n*Il(23.75*Rl))*10)/10;return{L:n,p:e,aperture:t,height:t+8,width:36,capture:Kd(e/(4*n))/Pl,firstAlias:Kd(e/(2*n))/Pl}}function Gt({date:n,latitude:e,longitude:t,zone:i,time:a}){let r=Number(n.slice(0,4)),s=Date.UTC(r,0,1),o=2*In*(Date.parse(n+"T00:00Z")-s)/(Date.UTC(r+1,0,1)-s),l=229.18*(75e-6+.001868*ui(o)-.032077*Gr(o)-.014615*ui(2*o)-.040849*Gr(2*o)),c=th(60*(l+4*t-60*i)),u=Ft(a+c),h=un(n),d=959.63*(1+.0167*ui(o-.05))/3600;return{solar:u,dec:h,radius:d,correction:c,equation:l,alt:$d(e,h,u/60)}}var Qd="",Hr=[];function Sm(n,e,t,i){let a=[n,e,t,i].join("/");if(a===Qd)return Hr;Qd=a,Hr=[];let r=512;for(let s=1;s<=49;s++){let o=0;for(let u=0;u<r;u++){let h=(u+.5)*In/r;o+=2/r*Gr(h)**2*ui(2*In*s*n/e*Il(i*ui(h)/ui(t)))}let l=0;for(let u=0;u<41;u++){let d=(450+200*(u+.5)/41)*1e-6*n*s/(e*e*ui(t)),f=th(d),g=.5-Bs(d-f);l+=ui(In*s*f)*Gr(In*s*g)/(In*s*41)}let c=2*o*l;Hr.push({m:s,A:c,B:c*Gr(In*s/2)/(In*s)})}return Hr}function eh(n,e=!1){let t=e?.5:.25;for(let i of Hr)t+=(e?i.A:i.B)*ui(2*In*i.m*n);return bm(0,t)}function ks(n,e,t){let{L:i,p:a}=n,r=Mm(t,e.solar),s=Pl*r,o=e.alt>0,c=Bs(s)<In/2?i*Il(s):Math.sign(r)*(1/0),u=o&&Bs(c)<=1.5,h=u&&Bs(c)<a/4,d=0,f=0;u&&(Sm(i,a,e.dec*Rl,e.radius*Rl),d=eh(c/a+.25),f=eh(c/a-.25));let g=u?(f-d)/(f+d):null,x=o?u?h?r===0?"En equilibrio":r>0?"Atrasa el cabezal":"Adelanta el cabezal":"Fuera de la franja central":"Fuera del campo":"Sol bajo el horizonte";return{daylight:o,visible:u,central:h,error:r,shift:c,left:d,right:f,contrast:g,status:x}}var nh=864e5,at=n=>n.hour==="civil",Wn=n=>60*(n.zone||0)-4*(n.longitude||0),Qi=n=>Gt({date:n,latitude:0,longitude:0,zone:0,time:43200}).equation,wm=n=>((n+720)%1440+1440)%1440-720,ih=n=>wm(Wn(n)-Qi(n.date)),Ul=new Map;function Dt(n){if(n=Number(n)||2026,!Ul.has(n)){let e=Date.UTC(n,0,1),t=Math.round((Date.UTC(n+1,0,1)-e)/nh),i=Array.from({length:t},(l,c)=>{let u=new Date(e+c*nh).toISOString().slice(0,10);return{date:u,month:+u.slice(5,7)-1,day:+u.slice(8),dec:un(u),e:Qi(u)}}),a=i.reduce((l,c,u)=>c.dec<i[l].dec?u:l,0),r=i.reduce((l,c,u)=>c.dec>i[l].dec?u:l,0),s=[...i.slice(a),...i.slice(0,r+1)],o=i.slice(r,a+1);Ul.set(n,{days:i,up:s,down:o})}return Ul.get(n)}var At=n=>(n.date||"2026").slice(0,4),di=n=>Dt(At(n)).up.some(e=>e.date===n.date),ah={up:"diciembre a junio",down:"junio a diciembre"},Vs=(n,e,t)=>(e-Wn(n)+t-720)*Math.PI/720;var Ri=Math.PI/180,{sin:Hs,cos:qr,tan:Em,hypot:Nl}=Math,yt={patio:{name:"Umbra",label:"Analem\xE1tico \xB7 t\xFA eres el gnomon",diameter:3600,min:1200,max:9e3,range:[600,2400,1,1650],adjust:"Estatura \xB7 mm",accent:"Ponte sobre la fecha y tu sombra dar\xE1 la hora.",ref:"analemmatic-sundial?sku=BSU001",why:"Las horas forman una elipse en el suelo y el gnomon eres t\xFA. Como est\xE1s de pie y no inclinado hacia el polo, tu lugar cambia con la fecha. Por eso hay un calendario en el centro.",set:"Traza la l\xEDnea este\u2013oeste y su perpendicular hacia el norte verdadero, no el de la br\xFAjula. Lleva a ese cruce las medidas del fichero de coordenadas. Los valores negativos van al oeste y al sur.",use:"Coloca los pies sobre la fecha, a los lados de la l\xEDnea central. Junta las manos por encima de la cabeza para afilar la sombra. Lee la hora hacia la que apunta. Si no llega, prolonga su direcci\xF3n con la vista o con una cuerda.",steps:["Elige un suelo llano sin sombras. Marca el cruce de los ejes y el norte verdadero en el mediod\xEDa solar.","Sit\xFAa con dos cintas m\xE9tricas las horas en la elipse. Comprueba que las 6 y las 18 equidistan del centro.","Encastra la losa del calendario centrada en el cruce, con junio hacia el polo visible.","Coloca las baldosas horarias enrasadas y antideslizantes. F\xEDjalas despu\xE9s de comprobar dos lecturas."],check:"En los equinoccios te sit\xFAas en el centro. En el mediod\xEDa solar la sombra sigue la l\xEDnea central. En el hemisferio sur las 12 quedan al sur.",math:"La elipse tiene por semieje menor el mayor multiplicado por el seno de la latitud. El calendario se desplaza el semieje por el coseno de la latitud y la tangente de la declinaci\xF3n."}};function ei(n){let e=n.size/2,t=n.latitude*Ri,i=e*Hs(t),a=d=>[e*Hs(d),i*qr(d),0],r=d=>e*qr(t)*Em(d*Ri),s=(n.date||"2026").slice(0,4),o=Array.from({length:24},(d,f)=>{let g=s+"-"+String(1+(f>>1)).padStart(2,"0")+"-"+(f%2?"15":"01");return[g,r(un(g))]}),l=at(n)?-Wn(n)*Ri/4:0,c=d=>a((d-720)*Ri/4+l),u=d=>o.some(([f])=>{let g=(d-720)*Ri/4+(at(n)?l+Qi(f)*Ri/4:0),x=un(f)*Ri;return Hs(t)*Hs(x)+qr(t)*qr(x)*qr(g)>0}),h=Array.from({length:24},(d,f)=>f).filter(d=>u(d*60));return{A:e,B:i,point:a,shift:r,dates:o,hour:c,lit:u,hours:h}}function rh(n,e){let{A:t,B:i,point:a,shift:r,hour:s,hours:o}=ei(n),l=r(e.lat),c=[0,l,0],u=[0,l,n.setting],[h,d,f]=e.dir,g=a(e.h),x=Nl(h,d),p=f>0?n.setting*x/f:0,m=Nl(g[0],g[1]-l),_=o.map(w=>s(w*60)).some(([w,E])=>Nl(Math.max(0,Math.abs(w)-t*.245),Math.max(0,Math.abs(E)-t*.46))<t*.038),v=f<=0?"Sol bajo el horizonte":Math.abs(i)<t*.02?"Elipse degenerada cerca del ecuador":x<1e-6||m<t*1e-5?"Sin direcci\xF3n de lectura":"",b=Math.min(p,1.35*t)/(x||1),P=[-h*b,l-d*b,0];return{...e,conflict:_,origin:u,foot:c,src:e.dir,hit:P,line:[c,P],target:g,reach:p,short:p<m,reason:v,active:!v,footprint:t*.025}}var zl=["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];function Gs(n){let{A:e,point:t,dates:i,hour:a,lit:r}=ei(n),s=[],o=[],l=(c,u=0)=>s.push({points:c,type:u});l(Array.from({length:181},(c,u)=>t(u*2*Ri)),2),l([[0,-e*.44,0],[0,e*.44,0]],1);for(let c=0;c<1440;c+=n.division||15){if(!r(c))continue;let u=a(c);c%60?l([u.map(h=>h*1.02),u.map(h=>h*(c%30?.985:.965))]):o.push({p:u,t:String(c/60),big:!0})}return i.forEach(([c,u],h)=>{let d=h<12?-1:1;if(l([[0,u,0],[d*e*(h%2?.04:.07),u,0]],h%2?0:1),h%2===0&&o.push({p:[d*e*(at(n)?.112:.15),u,0],t:zl[h/2]}),at(n)&&h%2===0){let f=Math.round(-Qi(c));o.push({p:[d*e*.197,u,0],t:(f>0?"+":f<0?"\u2212":"")+Math.abs(f)})}}),{lines:s,labels:o}}function sh(n){let{A:e,B:t,dates:i,hour:a,hours:r}=ei(n),s=e*2.4,o=Math.max(e*1.4,Math.abs(t)*2.4),l=n.latitude<0,c=R=>+R.toFixed(3),u=["marca;este_mm;norte_mm"];for(let R of r)u.push(R+":00;"+a(R*60).slice(0,2).map(c).join(";"));for(let[R,y]of i)u.push(R+";0;"+c(y));let{lines:h,labels:d}=Gs(n),f=R=>[c(s/2+R[0]),c(o/2-R[1])],g=(R,y,M,O,z=l)=>'<text x="'+c(R)+'" y="'+c(y)+'" font-size="'+c(M)+'" dominant-baseline="central"'+(z?' transform="rotate(180 '+c(R)+" "+c(y)+')"':"")+">"+O+"</text>",x=(R,y,M=[0,0,R,y])=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+c(R)+'mm" height="'+c(y)+'mm" viewBox="'+M.map(c).join(" ")+'">',p=x(s,o)+'<g fill="none" stroke="#154b50" stroke-width="'+c(e*.002)+'">'+h.map(R=>'<polyline points="'+R.points.map(f).join(" ")+'"/>').join("")+d.filter(R=>R.big).map(({p:R})=>{let[y,M]=f(R);return'<circle cx="'+y+'" cy="'+M+'" r="'+c(.048*e)+'"/>'}).join("")+'</g><g font-family="Georgia,serif" text-anchor="middle">'+d.map(({p:R,t:y,big:M})=>g(...f(R),e*(M?.05:.036),y)).join("")+g(s*.94,o*.08,e*.06,"N \u2191",!1)+"</g></svg>",m=.048*e,_=.49*e,v=.92*e,b=(R,y)=>{let M=y%6*2.2*m+1.1*m,O=Math.floor(y/6)*2.2*m+1.1*m;return'<circle fill="none" stroke="#154b50" stroke-width="1" cx="'+c(M)+'" cy="'+c(O)+'" r="'+c(m)+'"/>'+g(M,O,m*1.05,R,!1)},P=x(13.2*m,Math.ceil(r.length/6)*2.2*m)+'<g font-family="Georgia,serif" text-anchor="middle">'+r.map(b).join("")+"</g></svg>",w=R=>R.points.every(([y,M])=>Math.abs(y)<=_/2&&Math.abs(M)<=v/2),E=([R,y])=>[c(_/2+R),c(v/2-y)],A=x(_,v)+'<rect width="'+c(_)+'" height="'+c(v)+'" rx="'+c(.04*e)+'" fill="none" stroke="#154b50"/><g fill="none" stroke="#154b50" stroke-width="'+c(e*.003)+'">'+h.filter(w).map(R=>'<polyline points="'+R.points.map(E).join(" ")+'"/>').join("")+'</g><g font-family="Georgia,serif" text-anchor="middle">'+d.filter(R=>!R.big).map(({p:R,t:y})=>g(...E(R),e*.036,y)).join("")+"</g></svg>";return{"replanteo.svg":p,"calendario.svg":A,"numeros.svg":P,"coordenadas.csv":u.join(`
`)}}var Ze=(n,e=!0)=>"<path"+(e?' class="moving"':"")+' stroke="#edc489" stroke-width="3" d="'+n+'"/>',qe=n=>'<path d="'+n+'"/>',Xr=(n,e,t=4)=>'<circle cx="'+n+'" cy="'+e+'" r="'+t+'" fill="#edc489" stroke="none"/>',rt={place:qe("M96 50a38 38 0 1 0 76 0a38 38 0 1 0-76 0M134 12V88M96 50H172M103 30H165M103 70H165M134 12q-26 38 0 76M134 12q26 38 0 76")+Xr(146,34,5)+Ze("M214 14L156 31"),hours:qe("M44 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M74 24V30M74 70V76M48 50H54M94 50H100M164 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0M194 24V30M194 70V76M168 50H174M214 50H220M116 50H150M144 44L150 50 144 56")+Ze("M74 50V33",!1)+Ze("M194 50L208 38"),file:qe("M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108")+Ze("M148 50H196M184 38L196 50 184 62"),library:qe("M60 20H112V48H60ZM68 58H120V86H68ZM60 34H112M68 72H120")+Ze("M136 50H186M174 38L186 50 174 62")+qe("M200 26V74"),matrix:qe("M92 20q42 22 84 0V80q-42 22-84 0ZM92 20q42-22 84 0")+Ze("M106 44H122M130 47H146M154 44H166M106 62H122M130 65H146M154 62H166",!1),planar:qe("M52 78L96 18H172L128 78ZM96 88L140 28H216L172 88Z")+Ze("M66 10L122 50 178 90"),sequence:qe("M34 30H86V70H34ZM108 30H160V70H108ZM182 30H234V70H182ZM92 50H102M166 50H176")+Ze("M60 40V60M126 40H142V60H126M200 40H216V50H202M216 50V60H200",!1),compare:qe("M50 22H106V78H50ZM69 22V78M87 22V78M50 41H106M50 60H106M162 22H218V78H162ZM181 22V78M199 22V78M162 41H218M162 60H218M118 45H150M118 55H150")+Ze("M55 27H64V36H55ZM74 46H82V55H74ZM167 27H176V36H167Z",!1)+'<path class="moving" stroke="#e9826b" stroke-width="3" d="M204 65H213V73H204Z"/>',diagnosis:qe("M38 80H230M38 80V16")+Ze("M46 74Q74 72 88 34T126 24T160 64T222 72")+'<path stroke-dasharray="5 5" d="M38 46H230"/>',receiver:qe("M74 84a60 60 0 0 1 120 0M126 84a8 8 0 0 1 16 0ZM126 82L78 72M142 82L190 72")+Ze("M134 6V68M134 24L118 40M134 24L150 40",!1),engrave:qe("M40 18H228V82H40ZM40 34H52M40 50H58M40 66H52M228 34H216M228 50H210M228 66H216")+Ze("M84 66Q134 20 184 66")+qe("M116 74H152"),mechanics:qe("M58 34H122V66H58ZM146 40H206V60H146ZM206 28V72H218V28Z")+Ze("M142 50H70M80 42L70 50 80 58"),channel:qe("M80 10V36M80 62V90M80 36L188 36M80 62H188M188 10V36M188 62V90")+Ze("M40 34L82 45 186 55 228 66"),warning:qe("M88 14H122V86H88ZM132 14H166V86H132Z")+Ze("M60 50H88M166 50H194M80 43L88 50 80 57M174 43L166 50 174 57"),ring:qe("M94 54a40 34 0 1 0 80 0a40 34 0 1 0-80 0M106 54a28 23 0 1 0 56 0a28 23 0 1 0-56 0M126 20V12H142V20")+Ze("M94 96H174M102 91L94 96M166 91L174 96",!1),aperture:qe("M94 14V42M94 58V86M106 14V46M106 54V86M202 14V86")+Ze("M36 34L98 48M98 50L202 62M98 52L202 74"),heart:qe("M98 50a36 36 0 1 0 72 0a36 36 0 1 0-72 0")+Ze("M134 28V14M134 72V86M112 50H98M156 50H170M118 34L108 24M150 34L160 24M118 66L108 76M150 66L160 76")+Xr(134,50,8),axis:qe("M50 84H218M134 84L190 18M134 84V22")+Ze("M134 40A44 44 0 0 1 162 51"),balance:qe("M64 26H116V74H64ZM152 26H204V74H152Z")+'<path fill="#edc489" fill-opacity=".85" stroke="none" d="M70 32H110V68H70ZM158 32H198V68H158Z"/>'+Ze("M134 18V82"),grating:qe("M70 14V86M84 14V86M98 14V86M112 14V86M170 14V86M184 14V86M198 14V86M212 14V86")+Ze("M40 30L77 40 177 66 232 80"),hanging:qe("M134 4V24M129 24a5 5 0 1 0 10 0a5 5 0 1 0-10 0M106 58a28 30 0 1 0 56 0a28 30 0 1 0-56 0")+Ze("M104 62Q134 78 164 54"),spindle:qe("M134 4V18M134 82V96M134 18C122 34 150 44 144 58C140 70 128 72 134 82M134 18C146 34 158 44 152 58C148 70 140 72 134 82")+Ze("M60 26L128 50"),prism:qe("M102 16H166L196 84H72Z")+Ze("M96 2L134 16 126 84"),ticks:qe("M34 66H234M34 66V34M84 66V34M134 66V34M184 66V34M234 66V34M44 66V54M54 66V54M64 66V54M74 66V54M94 66V54M104 66V54M114 66V54M124 66V54M144 66V54M154 66V54M164 66V54M174 66V54M194 66V54M204 66V54M214 66V54M224 66V54")+Ze("M112 14L120 48"),band:qe("M60 22Q134 82 208 22V58Q134 118 208 58M60 22V58Q134 100 208 58")+Ze("M134 58V80M128 64L134 58 140 64M128 74L134 80 140 74"),sphere:qe("M60 10L208 90")+Xr(134,50,12)+Ze("M92 34L112 44M156 56L176 66",!1),style:qe("M60 12H208V88H60ZM74 80L120 30M100 82L122 30M134 84L126 30M168 82L130 30M194 78L134 30")+Ze("M126 28L150 56"),dome:qe("M62 82a72 72 0 0 1 144 0M72 82a62 62 0 0 1 124 0")+Ze("M190 24L134 82 86 44"),height:qe("M92 20H176V80H92Z")+Ze("M196 22V78M189 30L196 22 203 30M189 70L196 78 203 70"),map:qe("M56 20Q134 2 212 20V80Q134 62 56 80ZM56 50Q134 32 212 50M108 12V72M160 12V72")+Ze("M74 38q14-14 26 0t26-4M150 44q14 12 34-2"),seasons:qe("M56 12V88H216")+Ze("M64 26Q134 58 208 26M64 52H208M64 80Q134 58 208 80"),finish:qe("M104 18H164V82H104Z")+Ze("M114 74L154 26M114 54L138 26M130 74L154 46"),plaque:qe("M54 30H214V70H54ZM64 50h.1M204 50h.1")+Ze("M88 50H180"),silhouette:qe("M24 14H94V86H24ZM36 72Q38 22 58 40T84 30V72ZM150 16Q116 54 146 74T180 32ZM222 26Q178 66 222 82T252 52Z")+Ze("M100 50H124M116 43L124 50 116 57"),lamp:qe("M236 10V90M124 28Q88 56 132 72L146 36Z")+Xr(20,50,8)+Ze("M32 48L232 14M32 52L232 86"),pieces:qe("M134 90V10M76 56H192M112 36Q142 12 162 46T116 72Z")+Ze("M90 30Q146 4 188 42L177 41M188 42L187 31"),suspend:qe("M40 8H236M88 8V42M186 8V42")+qe("M50 66a38 20 0 1 0 76 0a38 20 0 1 0-76 0M150 66a36 20 0 1 0 72 0a36 20 0 1 0-72 0")+Ze("M128 66H148"),about:qe("M42 84H226M134 84V36")+Xr(70,22,9)+Ze("M134 36L200 84")},Am=n=>[...n.querySelectorAll("label")].filter(e=>!e.closest("[hidden]")).map(e=>e.firstChild?.textContent.trim()||"").filter(Boolean),oh=(n,e)=>{let t=Am(e);return n.filter(([i,,a])=>a||t.some(r=>r.startsWith(i))).map(i=>i.slice(0,2))},lh={title:"Sol y ubicaci\xF3n",art:rt.place,lead:"Un reloj de sol solo acierta en el lugar para el que se calcul\xF3. Dile d\xF3nde lo vas a usar.",rows:[["Localidad","Escribe tu ciudad o toca el mapa. Rellena las coordenadas por ti."],["Latitud","Decide la inclinaci\xF3n del reloj. Es el dato que m\xE1s conviene acertar."],["Longitud","Cada grado son cuatro minutos de diferencia con el reloj de pulsera. Al oeste es negativa."],["Altitud","Queda anotada en el proyecto."],["Zona horaria","Convierte la hora solar en la oficial, con el cambio de verano incluido. Rev\xEDsala si vives cerca de una frontera."],["UTC","Diferencia con la hora universal. En la Espa\xF1a peninsular es +1 en invierno y +2 en verano."]]},Tm=[[/^Secuenciador/,{art:rt.sequence,lead:"Aqu\xED decides qu\xE9 dibuja la luz y a qu\xE9 hora. Cada fotograma es un estado del reloj: el Sol va pasando de uno a otro sin motores.",rows:[["Distribuci\xF3n","Secuencia reparte los fotogramas a intervalos iguales. Puntual da a cada uno su propia fecha y hora."],["Contenido","Reloj escribe las horas. Personalizado te deja dibujar, escribir o importar."],["Fecha de dise\xF1o","El d\xEDa en que la lectura ser\xE1 m\xE1s n\xEDtida."],["Preconfiguraci\xF3n","Recorridos ya preparados: ma\xF1ana, centro del d\xEDa, tarde o el d\xEDa completo."],["Hora central","El momento que queda en el medio de la secuencia."],["Intervalo","Tiempo entre dos fotogramas. Si se mezclan dos cifras, aum\xE9ntalo."],["Estados","Cu\xE1ntos fotogramas caben. M\xE1s estados alargan el recorrido y estrechan los tabiques."],["Tipograf\xEDa","Forma de las cifras. Las sencillas se leen mejor de lejos."],["Texto o versos","Una l\xEDnea por fotograma."],["Im\xE1genes","Las convierte en puntos blancos y negros. Funcionan mejor las muy contrastadas."],["Biblioteca","Ejemplos listos para partir de algo."],["Aplicar","Hasta que no lo pulsas, la pieza no cambia.",!0]]}],[/^Biblioteca/,{art:rt.library,lead:"Guarda tus secuencias para reutilizarlas. Contienen los dibujos y sus horas, no las medidas del reloj.",rows:[["Guardar","La deja en este navegador.",!0],["Exportar JSON","La descarga para compartirla o llevarla a otro ordenador.",!0]]}],[/^Comparar/,{art:rt.compare,lead:"Pon frente a frente lo que quer\xEDas dibujar y lo que la luz dibuja de verdad.",rows:[["Mapa anual","Muestra en qu\xE9 d\xEDas y horas se lee bien. Las zonas flojas suelen ser los extremos del d\xEDa.",!0],["Capturar dise\xF1o","Guarda una foto del estado actual para compararla despu\xE9s de un cambio.",!0]]}],[/^Receptor/,{art:rt.receiver,lead:"Es la pantalla donde se posa la luz. Su forma y su distancia deciden el tama\xF1o de las cifras y su nitidez.",rows:[["Geometr\xEDa","La conc\xE9ntrica envuelve al gnomon y la lectura se mantiene a la misma distancia todo el d\xEDa. Tambi\xE9n puedes proyectar sobre una pared, una esfera o la mesa."],["Di\xE1metro de la pantalla","Cu\xE1ntas veces mide lo que el gnomon, de 3 a 10. M\xE1s grande luce m\xE1s, pero difumina los bordes, porque el Sol no es un punto. El panel avisa si las cifras dejan de leerse."],["Radio o distancia","Separaci\xF3n hasta el centro del gnomon."],["Apertura","Cu\xE1nto rodea al gnomon. Las primeras y las \xFAltimas horas necesitan un arco amplio."],["Espesor","Grosor de la pared. No afecta a la lectura, s\xED a la rigidez y al peso."],["Giro","Gira la pantalla alrededor del eje."],["X norte","Mueve la pantalla respecto al gnomon. Con todo a cero queda centrada."],["Material","La cer\xE1mica es porcelana blanca con el borde dorado. Refleja mucha luz y se lee bien de d\xEDa. El negro da m\xE1s contraste en interiores."],["Acabado","El mate evita reflejos. El transl\xFAcido solo cambia el aspecto en el visor."],["Sujeci\xF3n del receptor","Las pantallas conc\xE9ntricas se apoyan en dos ramas de cer\xE1mica que salen de debajo del gnomon y las abrazan por detr\xE1s, sin dar sombra en las cifras. Las paredes llevan dos pies atornillados."],["Optimizar receptor","Prueba varias formas y elige la que recoge m\xE1s luz.",!0]]}],[/^Inscripciones/,{art:rt.engrave,lead:"L\xEDneas, textos y marcas que se graban en la pantalla. Aqu\xED el reloj se vuelve tuyo.",rows:[["Escala de referencia","A\xF1ade una regla en el borde."],["Trayectorias","Dibuja por d\xF3nde pasa la luz en cada estaci\xF3n o cada mes."],["Intervalo","Separaci\xF3n entre las horas dibujadas."],["Cuadr\xEDcula","Una trama de apoyo para medir."],["Filete","Marco del borde."],["Firma y serie","Tu nombre, una fecha o una dedicatoria."],["Coordenadas","Escribe la latitud y la longitud."],["Trazo","Grosor de las l\xEDneas. Comprueba el m\xEDnimo de tu l\xE1ser o tu fresa."],["Texto","Altura de las letras."],["Franja libre","Zona sin grabar para que nada tape las cifras."],["X \xB7 mm","Posici\xF3n de la firma."],["Tinta","Color en el visor."],["Importar l\xEDneas","Trae tu propio dibujo en SVG."],["Aplicar en 3D","Lleva los cambios a la pantalla. Rep\xEDtelo si mueves el montaje.",!0]]}],[/^Mecánica/,{art:rt.mechanics,lead:"Todo lo que convierte el dibujo en un objeto: base, ejes, tornillos y el margen para que encajen.",rows:[["Proceso","Con qu\xE9 vas a fabricar la matriz. Rellena los dos l\xEDmites siguientes."],["Pared m\xEDnima","Lo m\xE1s fino que resiste tu material. Por debajo, el taller te avisa."],["Detalle m\xEDnimo","La ranura m\xE1s estrecha que tu m\xE1quina deja limpia."],["Colecci\xF3n","Cinco presentaciones de la misma mec\xE1nica."],["Juego radial","Holgura entre piezas que encajan. Si entran forzadas, aum\xE9ntala."],["Pedestal","Altura de la columna."],["Graduaci\xF3n","Separaci\xF3n entre las marcas del limbo."],["Calcular despiece","Crea las piezas, comprueba que no chocan y estima si el conjunto se mantiene en pie.",!0],["Probeta","Un trozo peque\xF1o de la zona m\xE1s densa. Impr\xEDmelo antes que la pieza entera.",!0]]}],[/Revisar/,{art:rt.warning,lead:"Avisa de lo que tu m\xE1quina podr\xEDa no resolver, como paredes o ranuras demasiado finas. No cambia nada por su cuenta.",rows:[["Si aparece un aviso","Aumenta el di\xE1metro, quita filas o reduce estados. Despu\xE9s comprueba que las cifras se siguen leyendo.",!0]]}],[/^Secuencia$|dibujo/i,{art:rt.sequence,lead:"Edita el fotograma elegido punto a punto. Un punto encendido abre un canal para la luz.",rows:[["Tocar un punto","Lo enciende o lo apaga.",!0],["Aplicar","Vuelve a perforar la matriz con tu dibujo.",!0]]}],[/^Sol y ubicación|^Lugar/,lh],[/^Inspección/,{art:rt.channel,lead:"Mira dentro de un solo canal y sigue el rayo desde que entra hasta que sale.",rows:[["Columna","Posici\xF3n a lo largo del reloj."],["Fila","Posici\xF3n a lo alto de la cifra."],["Cegar p\xEDxel","Tapa ese canal en la simulaci\xF3n. As\xED ves qu\xE9 punto de la imagen depend\xEDa de \xE9l.",!0]]}],[/^Diagnóstico/,{art:rt.diagnosis,lead:"Recorre todas las horas del programa y te dice cu\xE1les se leen bien y cu\xE1les no.",rows:[["Se\xF1al","Luz que llega a los puntos encendidos. Cuanta m\xE1s, mejor.",!0],["Rojo","Luz que se cuela donde no debe. Se corrige con tabiques m\xE1s gruesos o menos estados.",!0],["Naranja","Un punto que deber\xEDa brillar y se queda corto. Prueba con una ranura m\xE1s ancha.",!0]]}]],Cm={art:rt.matrix,lead:"El cuerpo del reloj es un cilindro atravesado por canales. Cada punto de la cifra necesita el suyo, as\xED que aqu\xED se reparte el espacio.",rows:[["Di\xE1metro","Un cuerpo mayor deja paredes m\xE1s gruesas y cabe m\xE1s detalle."],["Ranura","Ancho de cada canal. M\xE1s ancho da m\xE1s luz, pero puede mezclar dos horas."],["Tabique m\xEDnimo","Grosor de la pared entre canales. Con 0 se usa el reparto original."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto. M\xE1s filas dejan menos sitio a cada una."],["Paso axial","Qu\xE9 parte de cada paso queda abierta a lo largo del eje."],["Longitud","Largo de la zona con cifras."],["Candados","Fijan una medida para que Optimizar no la cambie.",!0]]},Rm={art:rt.planar,lead:"Dos l\xE1minas perforadas hacen el trabajo. La luz pasa solo cuando un agujero de la primera queda alineado con otro de la segunda.",rows:[["Forma de las l\xE1minas","Planas, o curvas como dos trozos de tubo, uno dentro del otro. En las curvas la parte abombada mira al Sol."],["Arco","Cu\xE1nto se curvan. Autom\xE1tico usa el arco m\xE1s cerrado que conserva todas las horas."],["Abertura","Tama\xF1o de cada ventana. M\xE1s grande da m\xE1s luz y tambi\xE9n m\xE1s fugas."],["Separaci\xF3n","Distancia entre l\xE1minas. Al separarlas, las horas se distinguen mejor."],["Espesor","Grosor de cada l\xE1mina. Si es alto, tapa los rayos inclinados."],["Tabique m\xEDnimo","Material que queda entre dos ventanas."],["Resoluci\xF3n","Tama\xF1o de la cuadr\xEDcula de puntos."],["Columnas","Puntos a lo largo."],["Filas","Puntos a lo alto."]]},Pm={art:rt.axis,lead:"Mueve el reloj como lo har\xEDas con las manos. El eje apunta al polo y el resto se ajusta a la fecha.",rows:[["Inclinaci\xF3n estacional","Inclina el gnomon para seguir la altura del Sol en cada \xE9poca."],["Giro polar","Gira el gnomon sobre su eje. Un grado son cuatro minutos."],["Elevaci\xF3n","Sube el conjunto sobre la mesa."],["Autom\xE1tico","Busca la posici\xF3n correcta para la fecha elegida.",!0]]},Im=[[/^Sol y aro/,{art:rt.heart,lead:"El adorno que rodea al orificio. Es la parte m\xE1s personal del anillo y no cambia la lectura.",rows:[["Motivo","Elige un sol o trae tu propio dibujo."],["Rayos","Cu\xE1ntas puntas lleva."],["Trazo","Grosor de las l\xEDneas."],["\xD8 aro","Tama\xF1o del c\xEDrculo que rodea al orificio."],["Radio final","Hasta d\xF3nde llegan los rayos."],["Lado","Tama\xF1o de tu dibujo."],["Orientaci\xF3n","Gira el adorno."]]}],[/^Medidas/,{art:rt.ring,lead:"Aqu\xED decides el tama\xF1o del anillo y sus metales. Un anillo m\xE1s grande separa las horas y se lee mejor.",rows:[["\xD8 exterior","Di\xE1metro del anillo. Si lo vas a llevar puesto, empieza por aqu\xED."],["Ancho","Deja sitio a los meses y al grabado."],["Pared total","M\xE1s gruesa resiste mejor y pesa m\xE1s."],["Colgante","La forma del asa por la que pasa el cord\xF3n."],["Cuerpo","Metal de la pieza principal."],["Collar","Metal de la banda que gira. En otro tono se distingue mejor."]]}],[/^Óptica/,{art:rt.aperture,lead:"Un orificio diminuto deja pasar un hilo de luz, y ese punto se\xF1ala la hora en el interior.",rows:[["Juego radial","Holgura del collar giratorio. Con poca se atasca y con mucha baila."],["\xC1ngulo base","Altura del orificio respecto al colgante. Depende de tu latitud."],["Abertura","Tama\xF1o del orificio. M\xE1s grande se encuentra antes, m\xE1s peque\xF1o lee m\xE1s fino."],["Perforaci\xF3n","Forma del orificio, y por tanto del punto de luz."],["Diafragma","El c\xF3nico tapa menos los rayos inclinados."],["Espesor \xF3ptico","Grosor del metal junto al orificio. Cuanto m\xE1s fino, m\xE1s horas entra el Sol."]]}],[/^Lugar|^Sol y ubicación/,lh]];function Fl(n,e,t){return e==="ring"?Im.find(([i])=>i.test(n))?.[1]:/^Posición/.test(n)?Pm:/^Instrumento/.test(n)?t?Rm:Cm:Tm.find(([i])=>i.test(n))?.[1]}var sb={title:"Simulaci\xF3n solar",art:rt.hours,lead:"Elige un d\xEDa y una hora, y el Sol se coloca en su sitio.",rows:[["Hora civil","La de tu reloj de pulsera en el lugar elegido.",!0],["Hora solar","La que marca la sombra. Se diferencian por la longitud, el horario de verano y la ecuaci\xF3n del tiempo.",!0],["Simular","Pone el Sol en marcha. Elige la velocidad junto al bot\xF3n y p\xE1ralo cuando quieras mirar con calma.",!0]]},ob={title:"Equilibrio",art:rt.balance,lead:"Libra no se\xF1ala la hora con una sombra. La encuentra cuando las dos ventanas brillan igual.",rows:[["Qu\xE9 hacer","Gira el cabezal hasta centrar la l\xEDnea de luz entre las marcas. Despu\xE9s iguala A y B.",!0],["El porcentaje","Diferencia de brillo entre las dos ventanas. Cero es el equilibrio.",!0],["Cuidado","Las ventanas tambi\xE9n se igualan en posiciones falsas. Solo vale la que tiene la rendija centrada.",!0]]},lb={title:"\xD3ptica y fabricaci\xF3n",art:rt.grating,lead:"Dos tramas de l\xEDneas muy finas convierten un giro min\xFAsculo en un cambio de brillo que se ve a simple vista.",rows:[["Separaci\xF3n","Distancia entre las tramas. Al aumentarla, el ajuste es m\xE1s sensible."],["Paso","Distancia entre l\xEDneas. M\xE1s fino es m\xE1s sensible y m\xE1s dif\xEDcil de imprimir."],["Imprimir","Usa pel\xEDcula de alta opacidad al 100 %. Si la impresora ajusta el tama\xF1o, el reloj deja de funcionar.",!0]]};var{PI:Oa,sin:Ws,cos:Gl,abs:dn,round:dh,min:za,max:Vl}=Math,Fa=Oa/180,Ol=864e5,Pi=15,Ii=[["Pago Pago",-14.28,-170.7,"Pacific/Pago_Pago"],["Honolulu",21.31,-157.86,"Pacific/Honolulu"],["Marquesas",-8.91,-140.1,"Pacific/Marquesas"],["Anchorage",61.22,-149.9,"America/Anchorage"],["Los \xC1ngeles",34.05,-118.24,"America/Los_Angeles"],["Denver",39.74,-104.99,"America/Denver"],["M\xE9xico",19.43,-99.13,"America/Mexico_City"],["Nueva York",40.71,-74.01,"America/New_York"],["Bogot\xE1",4.71,-74.07,"America/Bogota"],["Quito",-.18,-78.47,"America/Guayaquil"],["Lima",-12.05,-77.04,"America/Lima"],["Santiago",-33.45,-70.67,"America/Santiago"],["Caracas",10.48,-66.9,"America/Caracas"],["San Juan T.",47.56,-52.71,"America/St_Johns"],["Buenos Aires",-34.6,-58.38,"America/Argentina/Buenos_Aires"],["S\xE3o Paulo",-23.55,-46.63,"America/Sao_Paulo"],["Noronha",-3.85,-32.42,"America/Noronha"],["Azores",37.74,-25.67,"Atlantic/Azores"],["Londres",51.51,-.13,"Europe/London"],["Las Palmas",28.12,-15.43,"Atlantic/Canary"],["Reikiavik",64.15,-21.94,"Atlantic/Reykjavik"],["Madrid",40.42,-3.7,"Europe/Madrid"],["Par\xEDs",48.86,2.35,"Europe/Paris"],["Berl\xEDn",52.52,13.4,"Europe/Berlin"],["Roma",41.9,12.5,"Europe/Rome"],["Estocolmo",59.33,18.07,"Europe/Stockholm"],["Atenas",37.98,23.73,"Europe/Athens"],["El Cairo",30.04,31.24,"Africa/Cairo"],["Johannesburgo",-26.2,28.05,"Africa/Johannesburg"],["Mosc\xFA",55.76,37.62,"Europe/Moscow"],["Nairobi",-1.29,36.82,"Africa/Nairobi"],["Teher\xE1n",35.69,51.39,"Asia/Tehran"],["Dub\xE1i",25.2,55.27,"Asia/Dubai"],["Kabul",34.56,69.21,"Asia/Kabul"],["Karachi",24.86,67.01,"Asia/Karachi"],["Delhi",28.61,77.21,"Asia/Kolkata"],["Katmand\xFA",27.72,85.32,"Asia/Kathmandu"],["Daca",23.81,90.41,"Asia/Dhaka"],["Rang\xFAn",16.87,96.2,"Asia/Yangon"],["Bangkok",13.76,100.5,"Asia/Bangkok"],["Pek\xEDn",39.9,116.41,"Asia/Shanghai"],["Eucla",-31.68,128.88,"Australia/Eucla"],["Tokio",35.68,139.69,"Asia/Tokyo"],["Adelaida",-34.93,138.6,"Australia/Adelaide"],["S\xEDdney",-33.87,151.21,"Australia/Sydney"],["Lord Howe",-31.55,159.08,"Australia/Lord_Howe"],["Numea",-22.27,166.46,"Pacific/Noumea"],["Auckland",-36.85,174.76,"Pacific/Auckland"],["Chatham",-43.95,-176.56,"Pacific/Chatham"],["Tonga",-21.14,-175.2,"Pacific/Tongatapu"],["Kiritimati",1.87,-157.4,"Pacific/Kiritimati"]].map(([n,e,t,i])=>({name:n,latitude:e,longitude:t,tz:i})),Bl=new Map;function Hl(n,e){Bl.has(e)||Bl.set(e,new Intl.DateTimeFormat("en-GB",{timeZone:e,year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",hourCycle:"h23"}));let t=Object.fromEntries(Bl.get(e).formatToParts(n).map(a=>[a.type,+a.value])),i=n-n%6e4;return(Date.UTC(t.year,t.month-1,t.day,t.hour%24,t.minute)-i)/36e5}var kl=new Map;function Lm(n){return kl.has(n)||kl.set(n,Ii.map(e=>{let t=Hl(Date.UTC(n,0,15),e.tz),i=Hl(Date.UTC(n,6,15),e.tz);return{...e,zone:za(t,i),summer:dn(t-i)}})),kl.get(n)}var jr=n=>Date.parse(n.date+"T00:00Z")+(n.time||0)*1e3-(n.zone||0)*36e5;function Dm(n,e){let t=jr(n),i=e.tz?Hl(t,e.tz):e.zone,a=t+i*36e5;return{date:new Date(a).toISOString().slice(0,10),time:(a%Ol+Ol)%Ol/1e3,zone:i}}var Um=n=>["libra","cielo","polaris"].includes(n||"libra"),ch=n=>n==="patio";function Ba(n){let e=n.travel;if(!e)return null;let t=n.model||"libra",i=Dm(n,e),a={...n,...i,latitude:e.latitude,longitude:e.longitude,autoZone:!1,locality:e.name,travel:void 0},r=Gt(a),s=e.latitude-n.latitude,o=Um(t)||ch(t),l=o?0:60*(i.zone-(at(n)?n.zone:0))-4*(e.longitude-(at(n)?n.longitude:0))-(at(n)?0:r.equation),c=t==="subsolaris"||t==="orbis"||t==="vetro",u=c&&dn(s)>Pi?"La base solo se inclina "+Pi+"\xB0":t==="subsolaris"&&n.latitude*e.latitude<0?"Lucida no cambia de hemisferio":!c&&!ch(t)&&t!=="libra"&&n.latitude*e.latitude<0?"":t==="libra"&&e.latitude<0?"Libra se lee solo en el hemisferio norte":"";return{place:e,there:a,sun:r,tilt:s,direct:o,minutes:l,reason:u,...i,sunHere:{...r,correction:dh(60*(r.equation+4*n.longitude-60*n.zone))}}}var ea=(n,e,t,i,a=[])=>({name:n,title:e,w:t,h:i,paths:[],texts:[],outline:a}),Ln=(n,e)=>({r:n,x:e,y:e}),Yr=n=>(n>0?"+":n<0?"\u2212":"")+dn(n);function Zr(n){let e=n+1.2,t=e+Vl(6,n*.1),i=t+Vl(18,n*.3);return{r1:e,r2:t,r3:i,r4:i+2.2}}function qs(n,e=34){let{r1:t,r2:i,r3:a}=Zr(e),r=a-.25,s=za(1.3,Vl(1,e/50)),o=At(n),l=(_,v,b)=>{let P=b*Oa/12;return[_+v*Ws(P),_-v*Gl(P)]},c=ea("anillo-horas","Anillo de zonas \xB7 horas fijas",2*i,2*i,[Ln(t,i),Ln(i,i)]);for(let _=0;_<288;_++){let v=_/12;c.paths.push({points:[l(i,i-.1,v),l(i,i-(_%12?_%6?.9:1.4:2),v)],type:_%12?0:1})}for(let _=0;_<24;_++){let[v,b]=l(i,(t+i-1.6)/2,_);c.texts.push({x:v,y:b,t:String(_),size:2.5*s,rot:_*15+180})}let u=ea("anillo-ciudades","Anillo de zonas \xB7 ciudades del mundo",2*r,2*r,[Ln(i+.25,r),Ln(r,r)]),h=(_,v=0)=>u.paths.push({points:_,type:v}),d=(_,v,b,P,w)=>{let[E,A]=l(r,_,v);u.texts.push({x:E,y:A,t:b,size:P,rot:w})};for(let _=-180;_<180;_+=5)h([l(r,r-.1,_/15),l(r,r-(_%15?.8:1.5),_/15)]),_%30===0&&d(r-2.9,_/15,_===-180?"180":dn(_)+(_<0?"O":_>0?"E":""),1.7*s,_+180);let f=[],g={name:n.locality||"Tu lugar",zone:n.zone,summer:0,home:!0},x=1.95*s,p=x*1.12/(i+3)*12/Oa,m=_=>_.home?0:"Londres Madrid Atenas Mosc\xFA Delhi Pek\xEDn Tokio S\xEDdney M\xE9xico Nueva York Denver Honolulu Auckland Dub\xE1i".includes(_.name)?1:2;for(let _ of[g,...Lm(o)].sort((v,b)=>m(v)-m(b))){let v=(_.zone%24+24)%24;if(!_.home&&_.name===g.name||f.some(w=>{let E=dn(w-v);return za(E,24-E)<p}))continue;f.push(v),h([l(r,i+.35,v),l(r,i+(_.home?2.6:1.7),v)],_.home?1:0);let b=_.name.slice(0,15)+(_.summer?"*":""),P=b.length*x*.56;d(i+3.1+za(P,r-i-8)/2,v,b,za(x,x*(r-i-7)/P),v*15-90)}if(!at(n)&&n.model!=="cielo"&&n.model!=="polaris"&&n.model)for(let _=-16;_<=16;_++)h([l(r,i+.35,n.longitude/15-_/60),l(r,i+(_?_%5?.9:1.5:2.6),n.longitude/15-_/60)],_?0:1);return[c,u]}var hh=[["Navidad","12-25"],["A\xF1o Nuevo","01-01"],["Reyes","01-06"],["San Juan","06-24"]],Jr="ene feb mar abr may jun jul ago sep oct nov dic".split(" "),Xs=n=>+n.slice(3)+" "+Jr[+n.slice(0,2)-1];function fh(n,e){let t=n.seasons??"todos los meses",{days:i,up:a,down:r}=Dt(At(n)),s=e===void 0?i:e?a:r,o=[],l=(u,h)=>i.find(d=>d.month===u&&d.day===h),c=u=>s.some(h=>h.date===u.date);if(t==="estaciones"||t===!0)for(let[u,h]of[[-23.44,"dic"],[0,e===void 0?"mar \xB7 sep":e?"mar":"sep"],[23.44,"jun"]])o.push({dec:u,t:h});else if(t!=="ninguno"&&t!==!1)for(let[u,h]of[[11],[0,10],[1,9],[2,8],[3,7],[4,6],[5]]){let d=[u,h].filter(x=>x!==void 0).map(x=>({m:x,q:l(x,21)})),f=d.filter(({q:x,m:p})=>p===5||p===11||c(x)),g=f.length?f:d;o.push({dec:u===11?-23.44:u===5?23.44:u===2?0:g.reduce((x,{q:p})=>x+p.dec,0)/g.length,t:g.map(({m:x})=>Jr[x]).join(" \xB7 ")})}for(let{d:u,name:h}of n.dates||[]){let d=i.find(f=>f.date.slice(5)===u);d&&(e===void 0||c(d))&&o.push({dec:d.dec,t:h||Xs(u),own:!0})}return o}function ph(n,e){let{days:t,up:i,down:a}=Dt(e),r=t.find(o=>o.date.slice(5)===n);return r?(i.includes(r)?a:i).reduce((o,l)=>dn(l.dec-r.dec)<dn(o.dec-r.dec)?l:o).date.slice(5):""}var Wl=n=>Array.isArray(n)&&n.length<=6&&n.every(e=>e&&typeof e.name=="string"&&e.name.length<=16&&!/[\x00-\x1f<>&]/.test(e.name)&&/^\d\d-\d\d$/.test(e.d)&&Dt(2028).days.some(t=>t.date.slice(5)===e.d)),mh=n=>!!n&&typeof n.name=="string"&&n.name.length<=64&&!/[\x00-\x1f<>&]/.test(n.name)&&Number.isFinite(n.latitude)&&dn(n.latitude)<=90&&Number.isFinite(n.longitude)&&dn(n.longitude)<=180&&(n.tz?Ii.some(e=>e.tz===n.tz):Number.isFinite(n.zone)&&n.zone>=-12&&n.zone<=14&&Number.isInteger(n.zone*4)),uh={cuna:.455,argolla:.2};function gh(n,e){let{inner:t,rim:i}=n,a=ea("latitud-ciudades","Escala de latitud con ciudades",2*i,2*i,[Ln(i,i),Ln(t,i)]),r=i-t,s=za(1.9,r*.27),o=f=>e?Oa-f*Fa+uh.argolla:-f*Fa-uh.cuna,l=(f,g)=>[i-f*Gl(g),i-f*Ws(g)],c=f=>90-f/Fa+(Ws(f)<0?180:0),u=f=>{let[g,x]=l(1,f),p=Math.atan2(x-i,g-i)/Fa+90;return((p+90)%360+360)%360>180?p+180:p};for(let f=-90;f<=90;f++){let g=o(f);if(!(!e&&dn(g)>Oa/2+.25)&&(a.paths.push({points:[l(i-.15,g),l(i-(f%10?f%5?.6:.95:1.4),g)],type:f%10?0:1}),f%10===0)){let[x,p]=l(i-1.5-s*.55,g);a.texts.push({x,y:p,t:String(dn(f)),size:s,rot:u(g)})}}let h=[],d=s*.88;for(let f of["Madrid","Quito","Londres","El Cairo","Buenos Aires","M\xE9xico","Estocolmo","Johannesburgo","Lima","Caracas","Reikiavik","S\xE3o Paulo"]){let g=Ii.find(v=>v.name===f),x=f.length*d*.29/(t+.8+d/2),p=o(g.latitude);if(!e&&dn(p)>Oa/2+.2||h.some(([v,b])=>dn(v-p)<b+x+.01))continue;h.push([p,x]),a.paths.push({points:[l(t+.15,p),l(t+.7,p)],type:1});let[m,_]=l(t+.9+d/2,p);a.texts.push({x:m,y:_,t:f,size:d,rot:u(p)})}return a}function xh(n,e){let t=ea("inclinacion","Sector de inclinaci\xF3n",2*e,2*e,[Ln(e,e)]),i=dh(n);for(let a=-Pi;a<=Pi;a++){let r=(i+a-n)*Fa,s=l=>[e-l*Ws(r),e-l*Gl(r)],o=(i+a)%5===0;if(t.paths.push({points:[s(e-.5),s(e-(o?3:1.8))],type:o?1:0}),o){let[l,c]=s(e-4.5);t.texts.push({x:l,y:c,t:String(dn(i+a)),size:2.3,rot:-r/Fa})}}return t}var ti={hour:["Hora de la escala","solar",["civil","solar"],"\xBFQu\xE9 quieres que marque? La civil coincide con tu reloj de pulsera, pero solo en el lugar elegido. La solar es la del Sol, y sirve para cualquier longitud."],mount:["Montaje","de mesa",["de mesa","colgante"],"De mesa se apoya en su pie. Colgante lleva una argolla que corre por el aro: ponla en tu latitud y el peso lo inclina solo."],stand:["Montaje","de mesa",["de mesa","de suelo"],"De mesa lleva su cuna. De suelo se apoya en el borde del disco y en la punta de la varilla. Al deslizarla por el centro cambia la inclinaci\xF3n."],fix:["Fijaci\xF3n","a la pared",["a la pared","girado al sur"],"A la pared queda plano y sus l\xEDneas se calculan para esa orientaci\xF3n. Girado al sur usa cuatro patas de distinta longitud. La misma placa sirve para otra pared cambiando las patas."],dome:["Pantalla","recortada",["recortada","esfera completa"],"La recortada deja entrar el Sol sin nada delante. La esfera completa es media esfera transparente: da todas las horas, pero el rayo cruza el grabado y el punto pierde algo de brillo."],base:["Base","basculante",["basculante","fija"],"La basculante se inclina para usar el reloj en otra latitud. Elige la fija si no va a moverse."],ring:["Anillo de zonas",!0,[!0,!1],"Un aro giratorio con ciudades de todos los husos. Pon tu ciudad frente a la hora le\xEDda y ver\xE1s la de las dem\xE1s. El asterisco indica una hora m\xE1s en verano."],table:["Ecuaci\xF3n del tiempo",!1,[!1,"analema","por meses"],"La diferencia entre el Sol y tu reloj, grabada en un aro de la base. El analema es la curva en ocho del a\xF1o. Por meses da la cifra de cada decena. El aro dice si hay que sumarla o si la escala ya la incluye."],gnomon:["Gnomon","varilla",["usillo","varilla"],"La varilla es sencilla y necesita una peque\xF1a correcci\xF3n cada d\xEDa. El usillo la lleva en su silueta, con uno para cada mitad del a\xF1o. Con hora solar solo se usa la varilla."],shape:["Bloque","ancho abajo",["ancho abajo","ancho arriba"],"Cambia el aspecto del cristal, no la hora. Con el lado ancho arriba entra m\xE1s luz y el punto se lee dentro de la sombra de un disco negro."],limbo:["Divisi\xF3n del limbo \xB7 min",5,[5,10,15,30],"Tiempo entre dos marcas del c\xEDrculo. Si al imprimir se juntan, elige un intervalo mayor. La precisi\xF3n del reloj no cambia."],band:["Banda \xB7 % del ancho inicial",100,100,160,5,"Anchura de la cinta donde se leen las horas. M\xE1s ancha deja sitio al grabado. En Pendulum tambi\xE9n tapa algo m\xE1s de Sol en primavera y oto\xF1o."],ball:["Esfera \xB7 \xD8 mm",5,4,8,.5,"Es la bola que da la sombra. Una grande se ve mejor, pero en algunos momentos puede tapar su propia lectura."],styleLength:["Estilo \xB7 % del semiancho",41,20,65,1,"El estilo es la varilla que da la sombra. M\xE1s largo separa las l\xEDneas. Si la punta se sale de la placa, mira la direcci\xF3n de la sombra."],shell:["Pared de la c\xFApula \xB7 mm",1.5,.5,4,.25,"Grosor de la c\xFApula. Hazla m\xE1s gruesa si la vas a imprimir. El dibujo de las horas se mantiene en su sitio."],aperture:["Diafragma \xB7 \xD8 mm",1.2,.4,3,.1,"Agujero por el que entra el rayo. Grande se ve desde lejos, peque\xF1o marca con m\xE1s finura."],depth:["Altura \xB7 % del radio",82,50,98,1,"Distancia que recorre la luz antes de tocar la escala. Con m\xE1s altura las horas se separan, pero las primeras y las \xFAltimas pueden quedarse fuera."],division:["Graduaci\xF3n \xB7 minutos",5,[1,5,10,15,30],"Cada cu\xE1ntos minutos hay una marca. Elige lo que tu grabador pueda dejar limpio. Los n\xFAmeros se\xF1alan las horas enteras."],map:["Mapa geogr\xE1fico",!0,[!0,!1],"Las costas ayudan a ver en qu\xE9 parte del mundo es mediod\xEDa. Qu\xEDtalas si prefieres solo las l\xEDneas de las horas."],seasons:["Curvas del a\xF1o","todos los meses",["todos los meses","estaciones","ninguno"],"L\xEDneas que recorre la luz el d\xEDa 21 de cada mes. Casi todas valen para dos meses, porque el Sol sube y baja por el mismo camino."],finish:["Acabado del visor","lat\xF3n",["lat\xF3n","acero","cobre"],"Prueba c\xF3mo queda en lat\xF3n, acero o cobre. Solo cambia el visor, no las medidas."],inscription:["Inscripci\xF3n","",null,"Un nombre, una fecha o una frase de hasta 28 letras. Sale como una placa aparte de 80 \xD7 14 mm."]},js=n=>[...{libra:["hour","base","limbo"],cielo:["hour","mount","band","ball","division"],chronos:["hour","gnomon","band","division"],polaris:["hour","stand","map","division"],vetro:["hour","fix","styleLength","seasons"],subsolaris:["hour","dome","base","shell","map","seasons"],orbis:["hour","shape","base","depth","aperture","map","seasons"]}[n]||(yt[n]?["hour","division"]:[]),"ring","table",...n==="libra"?[]:["finish"],"inscription"],Ys=(n,e)=>e==="table"?n==="vetro"&&"analema":e==="division"?n==="chronos"?1:yt[n]?15:5:ti[e][1],pt=(n,e)=>n[e]??Ys(n.model,e),yh=n=>["cielo","vetro","subsolaris","orbis"].includes(n);function $r(n){return n.dates!==void 0&&!(yh(n.model)&&Wl(n.dates))?!1:Object.entries(ti).every(([e,[,t,i,a,r]])=>{let s=n[e];return s===void 0?!0:js(n.model||"libra").includes(e)?i===null?typeof s=="string"&&s.length<=28&&!/[\x00-\x1f]/.test(s):Array.isArray(i)?i.includes(s)||e==="table"&&s===!0:Number.isFinite(s)&&s>=i&&s<=a&&Math.abs((s-i)/r-Math.round((s-i)/r))<1e-6:!1})}function ql(n,e){let t=document.getElementById("customDial");t.replaceChildren();let i=document.querySelector("#personal summary");i.querySelector(".infoBtn")||i.append(SunIdentity.infoButton("Personalizaci\xF3n",()=>SunIdentity.help({title:"Personalizaci\xF3n",art:rt.finish,lead:"Estos ajustes hacen tuyo el reloj. Lo que cambies se ve al momento en el visor y pasa a los planos.",rows:[...t.querySelectorAll("[id^=dial-]")].map(a=>{let[r,,s,o,,l]=ti[a.id.slice(5)];return[r.split(" \xB7 ")[0],l||o]})})));for(let a of js(n.model||"libra")){if(a==="gnomon"&&n.hour!=="civil")continue;let[r,s,o,l,c]=ti[a],u=a==="table"&&n[a]===!0?"analema":n[a]??Ys(n.model,a),h=document.createElement("label"),d=document.createElement("span");d.textContent=r,h.append(d);let f=document.createElement(Array.isArray(o)?"select":"input");if(f.id="dial-"+a,o===null)f.maxLength=28,f.placeholder="Nombre o dedicatoria";else if(Array.isArray(o))for(let x of o)f.add(new Option(typeof x=="boolean"?x?"S\xED":"No":String(x),String(x)));else Object.assign(f,{type:"number",min:o,max:l,step:c,required:!0});f.value=u,f.onchange=()=>{let x=Array.isArray(o)?o[f.selectedIndex]:o===null?f.value:f.valueAsNumber;if(!f.checkValidity()||!$r({...n,[a]:x})){f.value=n[a]??u;return}n[a]=x,e(),a==="hour"&&ql(n,e)},h.append(f);let g=document.createElement("div");g.append(h),t.append(g)}yh(n.model)&&t.append(vh(n,e))}function vh(n,e){let t=document.createElement("div"),i=(u,h={},d=t)=>{let f=Object.assign(document.createElement(u),h);return d.append(f),f};t.id="ownDates";let a="ene feb mar abr may jun jul ago sep oct nov dic".split(" "),r=u=>String(u).padStart(2,"0"),s=u=>{u.length&&!Wl(u)||(u.length?n.dates=u:delete n.dates,e(),t.replaceWith(vh(n,e)))},o=n.dates||[];i("b",{textContent:"Fechas propias"}),o.forEach((u,h)=>{let d=i("div",{className:"ownDate"}),f=i("input",{type:"number",min:1,max:31,value:+u.d.slice(3),ariaLabel:"D\xEDa"},d),g=i("select",{ariaLabel:"Mes"},d),x=i("input",{value:u.name,maxLength:16,placeholder:"Nombre",ariaLabel:"Nombre de la fecha"},d);a.forEach((_,v)=>g.add(new Option(_,v+1))),g.value=+u.d.slice(0,2);let p=()=>{let _=new Date(Date.UTC(2028,+g.value,0)).getUTCDate(),v=Math.max(1,Math.min(_,Math.round(+f.value)||1));s(o.map((b,P)=>P===h?{d:r(g.value)+"-"+r(v),name:x.value.replace(/[<>&]/g,"")}:b))};f.onchange=g.onchange=x.onchange=p,i("button",{type:"button",textContent:"\xD7",ariaLabel:"Quitar "+(u.name||Xs(u.d)),onclick:()=>s(o.filter((_,v)=>v!==h))},d);let m=ph(u.d,At(n));m&&i("small",{textContent:"La misma l\xEDnea vale para el "+Xs(m)+"."})});let l=i("div",{className:"addDates"}),c=o.length<6;for(let[u,h]of hh)c&&!o.some(d=>d.d===h)&&i("button",{type:"button",textContent:"+ "+u,onclick:()=>s([...o,{d:h,name:u}])},l);return c&&i("button",{type:"button",textContent:"+ Otra fecha",onclick:()=>s([...o,{d:n.date.slice(5),name:""}])},l),t}function _h(n){if(!n.inscription?.trim())return{};let e=n.inscription.trim().replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");return{"inscripcion.svg":'<svg xmlns="http://www.w3.org/2000/svg" width="80mm" height="14mm" viewBox="0 0 80 14"><rect x=".2" y=".2" width="79.6" height="13.6" rx="2" fill="none" stroke="#264446" stroke-width=".2"/><text x="40" y="9" text-anchor="middle" font-family="sans-serif" font-size="'+Math.min(5,70/n.inscription.length)+'">'+e+"</text></svg>"}}(()=>{let n={dial:"Dial",shadow:"Shadow",planar:"Planar",custom:"Personalizado",digital:"Digital",video:"Video",poem:"Poem",picture:"Picture",calendar:"Calendar",ring:"Ring"},e={dial:'<circle cx="5" cy="5" r="2.4"/><path d="M12 18V7" stroke-width="2.4"/><path d="M12 18l8.5-3"/><ellipse cx="12" cy="18" rx="10" ry="4"/>',shadow:'<circle cx="6" cy="5" r="3"/><path d="M3 11 8 21h14L12 6M7 15l6-6 4 6-7 3z" /><path d="m8 21 9-6 5 6" fill="currentColor"/>',planar:'<path d="m2 8 13-5 7 4-13 5Zm0 4 7 4 13-5M2 16l7 4 13-5M7 8l7-3m-4 4 7-3"/>',custom:'<path d="M3 4h8M3 4v17h17v-8M7 16l1-4L18 2l4 4-10 10-5 1ZM15 5l4 4"/>',magic:'<circle cx="12" cy="12" r="10" stroke-dasharray="1 2.14" stroke-width="3"/><circle cx="12" cy="12" r="7"/><path d="M5 15 18 7 11 19Z" fill="currentColor"/>',digital:'<g transform="rotate(22 12 12)"><path d="M6 5q6-6 12 0v13q-6 6-12 0Z M6 5q6 5 12 0 M9 10v7m3-7v8m3-8v7" stroke-dasharray="65 0"/><path d="M8 12h8m-8 3h8" stroke="#151e21"/></g>',video:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M3 8h18M3 16h18M7 5v3m5-3v3m5-3v3M7 16v3m5-3v3m5-3v3M10 10l4 2-4 2z"/>',poem:'<path d="M3 21 16 8M6 18Q5 5 21 3q0 6-3 9l-5 1 3 1q-3 4-10 4ZM12 21h9"/>',picture:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 17 6-6 5 5 3-3 5 5"/><circle cx="16" cy="9" r="2"/>',calendar:'<circle cx="12" cy="12" r="4"/><ellipse cx="12" cy="12" rx="11" ry="7" transform="rotate(-36 12 12)"/><circle cx="18" cy="4" r="2" fill="currentColor"/>',ring:'<g transform="rotate(28 12 12)"><ellipse cx="12" cy="13" rx="7" ry="9"/><ellipse cx="13" cy="13" rx="5" ry="8"/><path d="M10 4V2h4v2M2 7l15 10"/><circle cx="17" cy="17" r="1" fill="currentColor"/></g>',lab:'<path d="M3 19 12 3l9 16ZM1 11h10l10 4m-10-4 11-2m-11 2 11 1"/>'},t=g=>'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+e[g]+"</svg>",i=["digital","planar","shadow","ring","dial"],a=["digital","video","poem","picture","calendar","custom"],r={fijo:"Fijo",movil1:"M\xF3vil",movil2:"Doble"},s=g=>g==="custom"?n[g]:"Sun"+n[g],o=g=>g==="digital"?"SunClock":s(g);function l(g){try{return localStorage.getItem("solar.nav."+g)}catch{}}function c(g,x){try{localStorage.setItem("solar.nav."+g,x)}catch{}}function u(g){let x=l(g);return a.includes(x)?x:"digital"}function h(g,x){return"#"+(g==="ring"?"ring":(g==="planar"?"planar/":"")+x)}function d(){let g=location.hash.slice(1)||new URLSearchParams(location.search).get("mode")||l("last")||"digital",[x,p]=g.split("/"),m=x==="planar"||x==="lab"?"planar":x==="ring"?"ring":"digital",_=m==="planar"||p&&x==="digital"?p:x;return{family:m,mode:a.includes(_)?_:u(m)}}function f(g,x=!1,p=!1){let m=T=>document.querySelector(T),_=x?"lab":g,v=document.createElement("style");v.textContent=`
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
`,document.head.append(v);let b=document.createElement("button"),P=matchMedia("(prefers-color-scheme: light)");b.id="tone",m("#help").before(b);let w="auto";try{w=localStorage.getItem("solar.theme")||w}catch{}function E(){document.documentElement.dataset.theme=w==="auto"?P.matches?"light":"dark":w;let T=L=>'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;pointer-events:none" aria-hidden="true">'+L+"</svg>";b.innerHTML=T({auto:'<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',dark:'<path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>'}[w]);let S=m("button#reset[aria-label*=Restablecer]");S&&(S.innerHTML=T('<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>')),b.title="Tema \xB7 "+{auto:"Autom\xE1tico",light:"Claro",dark:"Oscuro"}[w]+" \xB7 Cambiar",b.setAttribute("aria-label",b.title)}b.onclick=()=>{w={auto:"light",light:"dark",dark:"auto"}[w];try{localStorage.setItem("solar.theme",w)}catch{}E()},P.addListener(E),E(),document.addEventListener("DOMContentLoaded",E),addEventListener("storage",T=>{T.key==="solar.theme"&&(w=T.newValue||"auto",E())}),m("header").id="bar",m("#brand").href="/sunmagic/",m("#brand").innerHTML=t("magic")+"<span>SunMagic</span>",m("#help").textContent=p?"Taller":"Manual";let A=m("nav");A.id="tools",A.setAttribute("aria-label","Instrumentos");let R=m("h1");R.className=p?"guideTitle":"instrument",v.textContent+=`
#tools a{font:500 clamp(13px,3vw,15px) system-ui;gap:6px;min-height:44px}
.instrument{display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:transparent!important}
.instrument select{font:500 15px system-ui;min-height:40px;margin:0;padding:5px 10px;width:auto;max-width:100%;border-radius:9px}
.instrument label{display:flex;align-items:center;gap:8px;margin:0}
.instrument .caption{font:14px/1.45 system-ui;color:var(--muted);max-width:75ch}
#forms .model .tabs,#forms .model h1,#forms .model .eyebrow{display:none}
#bar #brand{cursor:pointer}
@media(max-width:600px){.instrument .caption{display:none}#tools a{flex-direction:row;gap:3px;font-size:12px}#tools a svg{width:18px}}
@media(max-width:600px){#tools a{flex-direction:column;font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}
`;let y=location.pathname.startsWith("/sunring-design/")&&window.parent!==window,M={};for(let T of i){let S=M[T]=document.createElement("a");S.innerHTML=t(T)+"<span>"+s(T)+"</span>",S.onclick=L=>{L.ctrlKey||L.metaKey||L.shiftKey||L.altKey||(T==="shadow"||T==="dial")&&g!==T||(y&&T!=="ring"?(L.preventDefault(),parent.postMessage({sunFamily:T},location.origin)):!p&&S.hasAttribute("aria-current")&&L.preventDefault())},A.append(S)}let O=m("link[rel=icon]")||document.createElement("link");O.rel="icon",document.head.append(O);function z(T,S,L=""){let B=T==="ring";!p&&T!=="shadow"&&T!=="dial"&&(c("last",h(T,S).slice(1)),B||c(T,S));for(let q of i){let U=M[q];U.removeAttribute("aria-current"),q===T&&U.setAttribute("aria-current","page"),U.href=q==="dial"||q==="shadow"?"/sunmagic/"+q+"/":(p||B||g==="shadow"||g==="dial"?"/sunmagic/":"")+h(q,u(q)),y&&(U.target="_top")}R.innerHTML="";let k=B?"ring":S;if(p)R.innerHTML=t(k)+"Manual \xB7 "+(T==="planar"?"SunPlanar \xB7 ":"")+o(k);else if(T==="dial"){R.innerHTML="";let q=document.createElement("span");q.className="caption",q.textContent=L,R.append(q)}else{let q=document.createElement("label"),U=document.createElement("select");q.innerHTML=t(k),U.id="variant",U.setAttribute("aria-label","Modo de "+s(T));for(let j of B?Object.keys(r):a)U.add(new Option(B?r[j]:o(j),j));U.value=S,U.onchange=()=>{B?m('#forms [data-mode="'+U.value+'"]')?.click():location.hash=h(T,U.value)},q.append(U),R.append(q);let W=document.createElement("span");W.className="caption",W.textContent=L,R.append(W)}O.href="data:image/svg+xml,"+encodeURIComponent(t(T).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" color="#e5ac55" '))}SunIdentity.refresh=z,z(g==="dial"?"dial":g==="shadow"?"shadow":g==="ring"?"ring":x?"planar":"digital",g==="ring"?"movil1":g),m("#brand").href="/sunmagic/changelog.html#magic",m("#brand").title="Versiones e historial de SunMagic",p&&y&&(m("#help").href="./")}globalThis.SunIdentity={mount:f,icon:t,route:d,last:u,hash:h,label:s,program:o}})();(()=>{let n={Silueta:["Una luz re\xFAne las sombras de las piezas en una figura.","M5 10L45 22 5 35M32 9V35M55 6V39"],Anamorfosis:["Alinea los fragmentos para ver la imagen desde el foco puntual.","M3 22L57 4M3 22L57 40M21 18V26M39 10V30M56 5V39"],Multisombra:["De dos a cuatro luces alternas proyectan figuras distintas con las mismas piezas.","M3 5L54 37M3 37L54 5M30 13V31M55 4V38"],Articulado:["Gira cada pieza sobre su centro y observa c\xF3mo cambia la sombra.","M8 32L29 21 51 9M24 21a5 5 0 1 0 10 0a5 5 0 1 0-10 0"],Puzle:["Recupera la figura girando los fragmentos. Soluci\xF3n restablece la orientaci\xF3n.","M5 7H25V19H35V34H5ZM38 9H55V26H42"],Solar:["Elige latitud, fecha y hora solar para proyectar sobre el plano.","M4 35Q30 -18 56 35M4 36H58M30 8L42 35"],digital:["Proyecta las horas mediante canales orientados hacia el Sol.","M8 9V34M20 9V34M32 9V34M44 9V34M6 4L54 39"],video:["Convierte el movimiento de un v\xEDdeo en fotogramas solares.","M14 5L47 22 14 39Z"],picture:["Alterna im\xE1genes de alto contraste a distintas horas.","M4 5H55V37H4ZM5 32L21 15 34 29 44 20 55 31"],poem:["Asigna un verso a cada posici\xF3n del Sol.","M7 9H50M7 18H39M7 27H55M7 36H30"],calendar:["Usa la declinaci\xF3n solar para distinguir estaciones.","M4 34Q30 -19 56 34M4 34Q30 5 56 34M4 34H56"],custom:["Dibuja o importa matrices para definir tu secuencia.","M8 6H49V37H8ZM21 6V37M35 6V37M8 21H49"],fijo:["Orificio fijo y escalas interiores para leer cada mes.","M29 4a18 18 0 1 0 .1 0M14 12L43 32"],movil1:["Gira el collar hasta la fecha de uso para leer la hora.","M30 4a18 18 0 1 0 .1 0M4 22H56"],libra:["Centra la rendija e iguala la luz de dos ventanas.","M8 6L27 11V34L8 29ZM33 11L52 6V29L33 34ZM13 15V25M18 16V26M22 17V27"],cielo:["Aros cruzados y una esfera que se\xF1ala la fecha.","M30 4a18 18 0 1 0 .1 0M12 24Q30 34 48 19M20 38L40 6"],chronos:["Escala uniforme en un semicilindro.","M8 12Q12 38 52 30M8 20Q14 46 52 38M8 12V20M52 30V38M23 38L27 31M38 11L42 4M27 31C22 22 29 12 38 11C43 20 36 30 27 31Z"],subsolaris:["Un espejo proyecta el Sol sobre una c\xFApula.","M5 27C9 3 45 -1 56 22C42 10 19 12 5 27ZM25 31H35M30 31V40M21 40H39M50 27L30 31 25 11"],polaris:["Disco ecuatorial con un mapa en cada cara.","M30 8a22 13 0 1 0 .1 0M30 2V40M8 21H52M15 12L45 30M45 12L15 30"],vetro:["Horas y estaciones sobre una pared.","M8 5H52V39H8ZM30 11L14 34M30 11L24 35M30 11L36 35M30 11L46 34"],orbis:["Un rayo refractado cruza un bloque transparente.","M23 8H37L52 34H8ZM18 2L30 8 36 34"],patio:["Tu propia sombra da la hora en el suelo.","M30 5a3 3 0 1 0 .1 0M30 12V24M30 24L25 33M30 24L35 33M24 17H36M30 22a24 9 0 1 0 .1 0"],movil2:["Dos caras de lectura para dos ubicaciones. Elige la cara que corresponde.","M30 4a18 18 0 1 0 .1 0M5 16H55M5 27H55"]},e=document.createElement("style");e.textContent=`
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
`,document.head.append(e);let t=s=>'<svg aria-hidden="true" viewBox="0 0 60 44" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+n[s][1]+'"/></svg>';SunIdentity.glyph=t,SunIdentity.about=s=>n[s]?.[0]||"",SunIdentity.help=function({title:s,art:o,lead:l,rows:c=[],more:u=[],link:h}){let d=document.getElementById("helpBox"),f=(_,v)=>{let b=document.createElement(_);return v&&(b.textContent=v),b};d||(d=f("dialog"),d.id="helpBox",d.onclick=_=>{_.target===d&&d.close()},document.body.append(d));let g=f("div"),x=f("button","\xD7"),p=f("div");if(g.className="helpBar",x.type="button",x.setAttribute("aria-label","Cerrar"),x.onclick=()=>d.close(),g.append(f("h2",s),x),p.className="helpText",o){let _=f("figure");_.innerHTML='<svg aria-hidden="true" viewBox="0 0 268 100" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+o+"</svg>",p.append(_)}for(let _ of[l].flat().filter(Boolean))p.append(f("p",_));let m=_=>{let v=f("dl");for(let[b,P]of _)v.append(f("dt",b),f("dd",P));p.append(v)};c.length&&m(c);for(let _ of u)p.append(f("h3",_.title),f("p",_.lead)),_.rows?.length&&m(_.rows);if(h){let _=f("a",h[0]);_.href=h[1],p.append(_)}d.setAttribute("aria-label",s),d.replaceChildren(g,p),d.showModal(),d.scrollTop=0},SunIdentity.infoButton=function(s,o){let l=document.createElement("button");return l.type="button",l.className="infoBtn",l.setAttribute("aria-label","Informaci\xF3n \xB7 "+s),l.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.5"/></svg>',l.onclick=c=>{c.preventDefault(),c.stopPropagation(),o()},l};let i="solar.open";SunIdentity.owner=function(s){if(!s||typeof s!="object")return null;if(typeof s.type=="string"&&s.type.startsWith("sundial-")){let o=s.model||"libra";return/^[a-z]+$/.test(o)?{family:"dial",mode:o,url:"/sunmagic/dial/#"+o}:null}if(s.type==="sunshadow-1"||s.state?.parts&&Array.isArray(s.solution))return{family:"shadow",mode:"shadow",url:"/sunmagic/shadow/"};if(s.type==="sunring-1")return{family:"ring",mode:"ring",url:"/sunmagic/#ring"};if(typeof s.mode=="string"&&s.values&&typeof s.values=="object"){let o=s.planar?"planar":"digital";return["digital","video","poem","picture","calendar","custom"].includes(s.mode)?{family:o,mode:s.mode,url:"/sunmagic/"+SunIdentity.hash(o,s.mode)}:null}return null},SunIdentity.project=function({panel:s,here:o,save:l,open:c,restore:u,inset:h=!1}){let d=(A,R,y)=>{let M=document.createElement(A);return R&&!document.getElementById(R)&&(M.id=R),y&&(M.textContent=y),M},f=d("summary","","Proyecto"),g=d("div"),x=d("p","projectNote"),p=d("small","","Este navegador recuerda tu \xFAltimo dise\xF1o. El archivo sirve para conservar varios o llevarlos a otro dispositivo."),m=d("button","save","Guardar archivo"),_=d("button","open","Abrir archivo"),v=d("button","","Restaurar modelo"),b=d("input","load");for(let A of[m,_,v])A.type="button";g.className="projectActions",x.setAttribute("role","status"),b.type="file",b.accept=".json,application/json",b.hidden=!0,b.setAttribute("aria-label","Archivo de proyecto");let P=d("div");P.className=h?"projectInset":"",g.append(m,_,v),P.append(g,b,x,p),s.append(f,P);let w=A=>x.textContent=A;f.append(SunIdentity.infoButton("Proyecto",()=>SunIdentity.help({title:"Proyecto",art:'<path d="M74 12H116L132 28V88H74ZM116 12V28H132M86 44H120M86 56H120M86 68H108"/><path class="moving" stroke="#edc489" stroke-width="3" d="M148 50H196M184 38L196 50 184 62"/>',lead:"Tu dise\xF1o cabe en un archivo peque\xF1o. Gu\xE1rdalo antes de hacer pruebas y podr\xE1s volver a este punto.",rows:[["Guardar archivo","Descarga el dise\xF1o completo. Sirve para seguir otro d\xEDa o en otro ordenador."],["Abrir archivo","Recupera un dise\xF1o guardado. Si es de otro instrumento de SunMagic, te lleva a \xE9l."],["Restaurar modelo","Vuelve a las medidas de partida. Guarda antes si quieres conservar lo que tienes."]]}))),m.onclick=()=>{try{let A=o(),R=l(),y=document.createElement("a"),M=new Date,O=z=>String(z).padStart(2,"0");y.href=URL.createObjectURL(new Blob([JSON.stringify(R,null,1)],{type:"application/json"})),y.download="sun"+A.family+(A.mode===A.family?"":"-"+A.mode)+"-"+M.getFullYear()+O(M.getMonth()+1)+O(M.getDate())+".json",y.click(),setTimeout(()=>URL.revokeObjectURL(y.href),3e4),w("Proyecto guardado en "+y.download+".")}catch(A){w("No se pudo guardar el proyecto."),console.error(A)}},_.onclick=()=>b.click(),v.onclick=()=>{u(),w("Modelo restaurado.")};async function E(A){try{await c(A),w("Proyecto abierto.")}catch(R){w("No se pudo abrir. Se conserva el dise\xF1o que ten\xEDas."),console.warn(R)}}return b.onchange=async()=>{let A=b.files[0];if(A)try{if(A.size>3e7)throw Error("tama\xF1o");let R=JSON.parse(await A.text()),y=SunIdentity.owner(R),M=o();if(!y)throw Error("tipo");if(y.family===M.family&&(y.mode===M.mode||!["digital","planar"].includes(y.family)))return await E(R);try{sessionStorage.setItem(i,JSON.stringify(R))}catch{return w("Este proyecto es de Sun"+y.family[0].toUpperCase()+y.family.slice(1)+". \xC1brelo desde ese taller.")}let O=window.top,z=new URL(y.url,location.origin).pathname===O.location.pathname;O.location.href=y.url,z&&O.location.reload()}catch(R){w("El archivo no es un proyecto de SunMagic."),console.warn(R)}finally{b.value=""}},{say:w,resume(){let A;try{A=JSON.parse(sessionStorage.getItem(i))}catch{}let R=SunIdentity.owner(A),y=o();return!R||R.family!==y.family||["digital","planar"].includes(R.family)&&R.mode!==y.mode?!1:(sessionStorage.removeItem(i),s.open=!0,E(A),!0)}}},SunIdentity.chooser=function(s,o,l){let c=document.createElement("dialog");c.className="modeMenu",c.setAttribute("aria-label",s);let u=document.createElement("div"),h=document.createElement("strong"),d=document.createElement("button"),f=document.createElement("div");return u.className="menuBar",h.textContent=s,d.type="button",d.textContent="\xD7",d.setAttribute("aria-label","Cerrar"),d.onclick=()=>c.close(),u.append(h,d),f.className="menuGrid",c.append(u,f),document.body.append(c),c.onclick=g=>{g.target===c&&c.close()},c.fill=g=>{f.replaceChildren();for(let x of o()){let p=document.createElement("button"),m=document.createElement("span"),_=document.createElement("strong"),v=document.createElement("small"),b=document.createElement("i");p.type="button",p.dataset.model=x.key,b.innerHTML=t(x.key),_.textContent=x.name,v.textContent=x.text||n[x.key][0],m.append(_,v),p.append(b,m),p.setAttribute("aria-pressed",String(x.key===g)),p.onclick=()=>{c.close(),x.key!==g&&l(x.key)},f.append(p)}},c.show_=g=>{c.fill(g),c.showModal(),c.querySelector("[aria-pressed=true]")?.focus()},c},SunIdentity.face=(s,o,l)=>{s.innerHTML=t(o)+'<span></span><em aria-hidden="true">\u25BE</em>',s.children[1].textContent=l};function a(s){let o=document.createElement("button");o.type="button",o.className="modeOpen",o.setAttribute("aria-haspopup","dialog");let l=document.querySelector("#tools [aria-current]")?.textContent.trim()||"SunMagic",c=SunIdentity.chooser(l+" \xB7 Elige modalidad",()=>[...s.options].map(d=>({key:d.value,name:d.text})),d=>{s.value=d,s.dispatchEvent(new Event("change",{bubbles:!0}))});s.after(o),s.classList.add("enhanced"),s.tabIndex=-1,s.setAttribute("aria-hidden","true");function u(){let d=s.selectedOptions[0];!d||!n[d.value]||(SunIdentity.face(o,d.value,d.text),o.setAttribute("aria-label","Modo \xB7 "+d.text))}s.addEventListener("change",()=>queueMicrotask(u)),s.syncMenu=u,u(),o.onclick=d=>{d.preventDefault(),c.show_(s.value)};let h=new MutationObserver(()=>{s.isConnected||(c.remove(),h.disconnect())});h.observe(s.closest("h1")||s.parentNode,{childList:!0,subtree:!0})}function r(){for(let s of document.querySelectorAll("select#variant:not(.enhanced),select#mode:not(.enhanced)"))s.options.length&&[...s.options].every(o=>n[o.value])&&a(s)}addEventListener("DOMContentLoaded",()=>{r(),new MutationObserver(r).observe(document.body,{childList:!0,subtree:!0})})})();var{sin:Sh,cos:wh,abs:bh,round:Eh,PI:ta,min:Nm,max:zm}=Math,Li=n=>{let e=pt(n,"table");return e===!0?"analema":e},Mh="EFMAMJJASOND";function Fm(n,e,t,i,a,{size:r=1.7,note:s}={}){let{days:o}=Dt(At(n)),l=[],c=[],u=i*.34,h=r*1.9,d=r*1.5,f=r*1.6,g=P=>e+h+(u-h)*P/(o.length-1),x=P=>t+f+(a-f-d)*(18-P)/36,p=(P,w)=>l.push({points:P,type:w});for(let P of[-15,0,15])p([[g(0),x(P)],[g(o.length-1),x(P)]],P?2:0),c.push({x:e+h*.45,y:x(P),t:Yr(P),size:r*.82});o.forEach((P,w)=>{P.day===1&&p([[g(w),x(-17)],[g(w),x(17)]],2),P.day===15&&c.push({x:g(w),y:t+a-d*.45,t:Mh[P.month],size:r*.9})}),p(o.filter((P,w)=>w%3===0||w===o.length-1).map(P=>[g(o.indexOf(P)),x(-P.e)]),1),c.push({x:e+i/2,y:t+r*.6,t:s,size:r});let m=e+u+r*3.5,_=(e+i-m)/12,v=[1,11,21],b=(a-f)/4;v.forEach((P,w)=>c.push({x:e+u+r*1.7,y:t+f+b*(w+1.5),t:"d\xEDa "+P,size:r*.72}));for(let P=0;P<12;P++)c.push({x:m+_*(P+.5),y:t+f+b*.5,t:Mh[P],size:r*.95}),v.forEach((w,E)=>{let A=o.find(R=>R.month===P&&R.day===w);c.push({x:m+_*(P+.5),y:t+f+b*(E+1.5),t:Yr(-Eh(A.e)),size:r*.8})});return p([[e+u+r*.6,t+f+b],[e+i,t+f+b]],0),{paths:l,texts:c}}var ka=n=>!n.model||n.model==="cielo"||n.model==="polaris"?"Minutos que hay que girar la escala":n.model==="patio"||!at(n)?"Minutos que se suman a la hora del Sol":"Ecuaci\xF3n del tiempo \xB7 la escala ya la incluye";function Ah(n,e,t){let i=s=>/[Mm]/.test(s)?.92:/[ilj.,·]/.test(s)?.36:/[rtsf ]/.test(s)?.46:.62,r=-[...n].reduce((s,o)=>s+i(o),0)/2;return[...n].map(s=>{let o=(r+i(s)/2)*e/t;return r+=i(s),{c:s,a:o}})}function Va(n,e=!0){let t=e?Zr(n).r4+.15:n+1.2,i=Nm(1.25,zm(1,t/80));return{inner:t,outer:t+19.2*i,k:i}}function Om(n,e=34,t=!0){let{inner:i,outer:a,k:r}=Va(e,t),{days:s}=Dt(At(n)),o=a-.25,l=ea("aro-ano","Aro del a\xF1o \xB7 ecuaci\xF3n del tiempo",2*o,2*o,[Ln(i,o),Ln(o,o)]),c=(_,v)=>{let b=2*ta*v/s.length;return[o-_*Sh(b),o-_*wh(b)]},u=(_,v)=>l.paths.push({points:Array.from({length:181},(b,P)=>c(_,P*s.length/180)),type:v}),h=(_,v,b,P)=>{let[w,E]=c(_,v);l.texts.push({x:w,y:E,t:b,size:P,rot:180-360*v/s.length})},d=i+3.6*r,f=i+7.1*r,g=i+10*r,x=i+13.9*r,p=i+17.2*r;u(d,2),u(f,0),l.paths.push({points:[...s,s[0]].map((_,v)=>c(d-_.e*2.6*r/17,v)),type:1}),s.forEach((_,v)=>{_.day===1&&l.paths.push({points:[c(f,v),c(x+1.2*r,v)],type:0}),[1,11,21].includes(_.day)&&(_.day>1&&l.paths.push({points:[c(f,v),c(f+.9*r,v)],type:0}),h(g,v+5,Yr(-Eh(s[v+5].e)),2.55*r))}),s.forEach((_,v)=>{_.day===16&&h(x,v,Jr[_.month].toUpperCase(),2.5*r)});let m=Ah(ka(n)+" \xB7 por decenas",1.95*r,p);for(let _ of[0,s.length/2])for(let{c:v,a:b}of m)v!==" "&&h(p,_+b*s.length/(2*ta),v,1.95*r);return l}function Th(n,e,{length:t,minute:i,k:a,at:r,turn:s}){let{days:o}=Dt(At(n)),l=t/2,c=f=>[l*f.dec/23.44,-f.e*i],u=(f,g)=>e.paths.push({points:f.map(x=>r(...x)),type:g}),h=(f,g,x,p)=>{let[m,_]=r(f,g);e.texts.push({x:m,y:_,t:x,size:p,rot:s(f)})},d=[];u([...o,o[0]].map(c),1),o.forEach((f,g)=>{if(![1,11,21].includes(f.day))return;let[x,p]=c(f),[m,_]=c(o[(g+1)%o.length]),[v,b]=c(o[(g+o.length-1)%o.length]),P=Math.hypot(m-v,_-b),w=-(_-b)/P,E=(m-v)/P,A=(f.day===1?1.1:.6)*a;if(u([[x-A*w,p-A*E],[x+A*w,p+A*E]],f.day===1?1:0),f.day!==1)return;let R=[0,3].includes(f.month)?1:-1,y=[x+R*3.4*a*w,p+R*2.7*a*E];d.push(y),h(...y,Jr[f.month],2.15*a)});for(let f=-15;f<=15;f+=5){let g=f*i,x=[];for(let p=0;p<=360;p++){let m=l*1.06*(p/180-1),_=!d.some(v=>bh(v[1]-g)<1.4*a&&bh(v[0]-m)<3*a);_&&x.push([m,g]),(!_||p===360)&&x.length&&(x.length>1&&u(x,2),x=[])}if(f%15===0)for(let p of[-1,1])h(p*(l*1.06+3.6*a),g,Yr(f),2*a)}}function Bm(n,e,t){let{inner:i,outer:a,k:r}=Va(e,t),s=a-.25,o=(i+a)/2,l=ea("aro-ano","Aro del analema \xB7 ecuaci\xF3n del tiempo",2*s,2*s,[Ln(i,s),Ln(s,s)]),c=(d,f)=>[s+d*Sh(f),s+d*wh(f)];l.bold=!0;for(let d of[0,ta])Th(n,l,{length:124*ta*o/180,minute:.44*r,k:r,at:(f,g)=>c(o-g,d+f/o),turn:f=>-(d+f/o)*180/ta});let u=ka(n).split(" "),h=Math.ceil(u.length/2);for(let d of[-1,1])[u.slice(0,h),u.slice(h)].forEach((f,g)=>{let x=o+(g?1.7:-1.7)*r;for(let{c:p,a:m}of Ah(f.join(" "),2.1*r,x)){let _=d*ta/2+m,[v,b]=c(x,_);p!==" "&&l.texts.push({x:v,y:b,t:p,size:2.1*r,rot:-_*180/ta})}});return l}var Zs=(n,e=34,t=!0)=>(Li(n)==="analema"?Bm:Om)(n,e,t);function Ch(n,e,t,i,a,r,s){if(Li(n)!=="analema")return Fm(n,e,t,i,a,{size:r,note:s});let o={paths:[],texts:[{x:e+i/2,y:t+r*.6,t:s,size:r}]},l=r/2.1,c=r*2.1;return Th(n,o,{length:i*.82,minute:(a-c)/34,k:l,at:(u,h)=>[e+i/2+u,t+c+(a-c)/2-h],turn:()=>0}),o}var{sin:Ph,cos:Ih,tan:Lh,asin:km,sqrt:Vm,min:Kr,max:Js,abs:jl,PI:Dh}=Math,Uh=Dh/180,Rh=Dh/720,Xl=new Map;function $s(n,e,t){let i=[n,e,t].join("/");if(Xl.has(i))return Xl.get(i);let{days:a,...r}=Dt(e),s=r[t?"up":"down"],o=Js(...a.map(v=>v.e)),l=km(Js(1.5/60,1.3/n)),c=s.map(({dec:v,e:b})=>{let P=l+Rh*(o-b),w=Lh(v*Uh);return{q:n*Ph(P),z:n*Ih(P)*w,t:w}}),u=[Kr(...c.map(v=>v.z)),Js(...c.map(v=>v.z))],h=c.slice().sort((v,b)=>v.z-b.z),d=v=>{let b=1/0;for(let{q:P,z:w,t:E}of c)b=Kr(b,jl(E)<1e-4?jl(v-w)<.05?P:1/0:Vm(P*P+((v-w)/E)**2));for(let P=1;P<h.length;P++)if(v>=h[P-1].z&&v<=h[P].z){let w=(v-h[P-1].z)/(h[P].z-h[P-1].z||1);b=Kr(b,h[P-1].q+w*(h[P].q-h[P-1].q));break}return b},f=90,g=.17*n,x=[];for(let v=0;v<=f;v++){let b=u[0]+(u[1]-u[0])*v/f;x.push([d(b),b])}let p=(v,b)=>Array.from({length:12},(P,w)=>{let E=(w+1)/12,A=v+b*g*E,R=b<0?x[0][0]:x.at(-1)[0];return[Kr(d(A),1+(R-1)*(1-E)**2.4),A]}),_={body:[...p(u[0],-1).reverse(),...x,...p(u[1],1)],lead:l/Rh+o,span:[u[0]-g,u[1]+g]};return Xl.set(i,_),_}function Nh({body:n},e,t){let i=Lh(t*Uh),a=0,r=.5;for(let s=0;s<26;s++){let o=(a+r)/2,l=e*Ph(o),c=e*Ih(o)*i,u=!1;for(let h=1;h<n.length&&!u;h++){let[d,f]=n[h-1],[g,x]=n[h];for(let p of[f,(f+x)/2,Js(f,Kr(x,c))]){let m=d+(g-d)*(p-f)/(x-f),_=jl(p-c)<1e-9?0:i?(p-c)/i:1/0;if(l*l+_*_<m*m){u=!0;break}}}u?a=o:r=o}return r}var Hm=0,zh=1,Gm=2;var kf=1,ed=2,xi=3,Hi=0,Xt=1,pn=2,ki=0,ar=1,Fh=2,Oh=3,Bh=4,Wm=5,ca=100,qm=101,Xm=102,jm=103,Ym=104,Zm=200,Jm=201,$m=202,Km=203,Pc=204,Ic=205,Qm=206,e0=207,t0=208,n0=209,i0=210,a0=211,r0=212,s0=213,o0=214,Lc=0,Dc=1,Uc=2,lr=3,Nc=4,zc=5,Fc=6,Oc=7,Vf=0,l0=1,c0=2,Vi=0,u0=1,d0=2,h0=3,td=4,f0=5,p0=6,m0=7;var Hf=300,cr=301,ur=302,Bc=303,kc=304,el=306,Vc=1e3,ha=1001,Hc=1002,Un=1003,g0=1004;var Ks=1005;var Yn=1006,Yl=1007;var fa=1008;var bi=1009,Gf=1010,Wf=1011,us=1012,nd=1013,ma=1014,vi=1015,vs=1016,id=1017,ad=1018,dr=1020,qf=35902,Xf=1021,jf=1022,Zn=1023,Yf=1024,Zf=1025,rr=1026,hr=1027,Jf=1028,rd=1029,$f=1030,sd=1031;var od=1033,wo=33776,Eo=33777,Ao=33778,To=33779,Gc=35840,Wc=35841,qc=35842,Xc=35843,jc=36196,Yc=37492,Zc=37496,Jc=37808,$c=37809,Kc=37810,Qc=37811,eu=37812,tu=37813,nu=37814,iu=37815,au=37816,ru=37817,su=37818,ou=37819,lu=37820,cu=37821,Co=36492,uu=36494,du=36495,Kf=36283,hu=36284,fu=36285,pu=36286;var Po=2300,mu=2301,Zl=2302,kh=2400,Vh=2401,Hh=2402;var x0=3200,y0=3201;var Qf=0,v0=1,Bi="",nn="srgb",Wi="srgb-linear",ld="display-p3",tl="display-p3-linear",Io="linear",mt="srgb",Lo="rec709",Do="p3";var Ha=7680;var Gh=519,_0=512,b0=513,M0=514,ep=515,S0=516,w0=517,E0=518,A0=519,Wh=35044;var qh="300 es",_i=2e3,Uo=2001,Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let a=this._listeners[e];if(a!==void 0){let r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let a=i.slice(0);for(let r=0,s=a.length;r<s;r++)a[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jl=Math.PI/180,gu=180/Math.PI;function Sr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]).toLowerCase()}function Ot(n,e,t){return Math.max(e,Math.min(t,n))}function T0(n,e){return(n%e+e)%e}function $l(n,e,t){return(1-t)*n+t*e}function Qr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function hn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ye=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6],this.y=a[1]*t+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),a=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*i-s*a+e.x,this.y=r*a+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class n{constructor(e,t,i,a,r,s,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,a,r,s,o,l,c)}set(e,t,i,a,r,s,o,l,c){let u=this.elements;return u[0]=e,u[1]=a,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,r=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],f=i[5],g=i[8],x=a[0],p=a[3],m=a[6],_=a[1],v=a[4],b=a[7],P=a[2],w=a[5],E=a[8];return r[0]=s*x+o*_+l*P,r[3]=s*p+o*v+l*w,r[6]=s*m+o*b+l*E,r[1]=c*x+u*_+h*P,r[4]=c*p+u*v+h*w,r[7]=c*m+u*b+h*E,r[2]=d*x+f*_+g*P,r[5]=d*p+f*v+g*w,r[8]=d*m+f*b+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*o*c-i*r*u+i*o*l+a*r*c-a*s*l}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*s-o*c,d=o*l-u*r,f=c*r-s*l,g=t*h+i*d+a*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(a*c-u*i)*x,e[2]=(o*i-a*s)*x,e[3]=d*x,e[4]=(u*t-a*l)*x,e[5]=(a*r-o*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(s*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,a,r,s,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-a*c,a*l,-a*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Kl.makeScale(e,t)),this}rotate(e){return this.premultiply(Kl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<9;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kl=new Ye;function tp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function No(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function C0(){let n=No("canvas");return n.style.display="block",n}var Xh={};function Ro(n){n in Xh||(Xh[n]=!0,console.warn(n))}function R0(n,e,t){return new Promise(function(i,a){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function P0(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function I0(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var jh=new Ye().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Yh=new Ye().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),es={[Wi]:{transfer:Io,primaries:Lo,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[nn]:{transfer:mt,primaries:Lo,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[tl]:{transfer:Io,primaries:Do,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Yh),fromReference:n=>n.applyMatrix3(jh)},[ld]:{transfer:mt,primaries:Do,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Yh),fromReference:n=>n.applyMatrix3(jh).convertLinearToSRGB()}},L0=new Set([Wi,tl]),st={enabled:!0,_workingColorSpace:Wi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!L0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=es[e].toReference,a=es[t].fromReference;return a(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return es[n].primaries},getTransfer:function(n){return n===Bi?Io:es[n].transfer},getLuminanceCoefficients:function(n,e=this._workingColorSpace){return n.fromArray(es[e].luminanceCoefficients)}};function sr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ql(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ga,xu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ga===void 0&&(Ga=No("canvas")),Ga.width=e.width,Ga.height=e.height;let i=Ga.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ga}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=No("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let a=i.getImageData(0,0,e.width,e.height),r=a.data;for(let s=0;s<r.length;s++)r[s]=sr(r[s]/255)*255;return i.putImageData(a,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(sr(t[i]/255)*255):t[i]=sr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},D0=0,zo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=Sr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let s=0,o=a.length;s<o;s++)a[s].isDataTexture?r.push(ec(a[s].image)):r.push(ec(a[s]))}else r=ec(a);i.url=r}return t||(e.images[this.uuid]=i),i}};function ec(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var U0=0,En=class n extends Gi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ha,a=ha,r=Yn,s=fa,o=Zn,l=bi,c=n.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Sr(),this.name="",this.source=new zo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=r,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vc:e.x=e.x-Math.floor(e.x);break;case ha:e.x=e.x<0?0:1;break;case Hc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vc:e.y=e.y-Math.floor(e.y);break;case ha:e.y=e.y<0?0:1;break;case Hc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Hf;En.DEFAULT_ANISOTROPY=1;var ut=class n{constructor(e=0,t=0,i=0,a=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,a){return this.x=e,this.y=t,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*a+s[12]*r,this.y=s[1]*t+s[5]*i+s[9]*a+s[13]*r,this.z=s[2]*t+s[6]*i+s[10]*a+s[14]*r,this.w=s[3]*t+s[7]*i+s[11]*a+s[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,a,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,b=(f+1)/2,P=(m+1)/2,w=(u+d)/4,E=(h+x)/4,A=(g+p)/4;return v>b&&v>P?v<.01?(i=0,a=.707106781,r=.707106781):(i=Math.sqrt(v),a=w/i,r=E/i):b>P?b<.01?(i=.707106781,a=0,r=.707106781):(a=Math.sqrt(b),i=w/a,r=A/a):P<.01?(i=.707106781,a=.707106781,r=0):(r=Math.sqrt(P),i=E/r,a=A/r),this.set(i,a,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(h-x)/_,this.z=(d-u)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yu=class extends Gi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let a={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new En(a,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,a=e.textures.length;i<a;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new zo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mi=class extends yu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Fo=class extends En{constructor(e=null,t=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=Un,this.minFilter=Un,this.wrapR=ha,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var vu=class extends En{constructor(e=null,t=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:a},this.magFilter=Un,this.minFilter=Un,this.wrapR=ha,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var an=class{constructor(e=0,t=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=a}static slerpFlat(e,t,i,a,r,s,o){let l=i[a+0],c=i[a+1],u=i[a+2],h=i[a+3],d=r[s+0],f=r[s+1],g=r[s+2],x=r[s+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==d||c!==f||u!==g){let p=1-o,m=l*d+c*f+u*g+h*x,_=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let P=Math.sqrt(v),w=Math.atan2(P,m*_);p=Math.sin(p*w)/P,o=Math.sin(o*w)/P}let b=o*_;if(l=l*p+d*b,c=c*p+f*b,u=u*p+g*b,h=h*p+x*b,p===1-o){let P=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=P,c*=P,u*=P,h*=P}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,a,r,s){let o=i[a],l=i[a+1],c=i[a+2],u=i[a+3],h=r[s],d=r[s+1],f=r[s+2],g=r[s+3];return e[t]=o*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-o*f,e[t+2]=c*g+u*f+o*d-l*h,e[t+3]=u*g-o*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,a){return this._x=e,this._y=t,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,a=e._y,r=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(a/2),h=o(r/2),d=l(i/2),f=l(a/2),g=l(r/2);switch(s){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],a=t[4],r=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(s-a)*f}else if(i>o&&i>h){let f=2*Math.sqrt(1+i-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(a+s)/f,this._z=(r+c)/f}else if(o>h){let f=2*Math.sqrt(1+o-i-h);this._w=(r-c)/f,this._x=(a+s)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-i-o);this._w=(s-a)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let a=Math.min(1,t/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,a=e._y,r=e._z,s=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+s*o+a*c-r*l,this._y=a*u+s*l+r*o-i*c,this._z=r*u+s*c+i*l-a*o,this._w=s*u-i*o-a*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,a=this._y,r=this._z,s=this._w,o=s*e._w+i*e._x+a*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=i,this._y=a,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*s+t*this._w,this._x=f*i+t*this._x,this._y=f*a+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=s*h+this._w*d,this._x=i*h+this._x*d,this._y=a*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*a,this.y=r[1]*t+r[4]*i+r[7]*a,this.z=r[2]*t+r[5]*i+r[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,a=this.z,r=e.elements,s=1/(r[3]*t+r[7]*i+r[11]*a+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*a+r[12])*s,this.y=(r[1]*t+r[5]*i+r[9]*a+r[13])*s,this.z=(r[2]*t+r[6]*i+r[10]*a+r[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,a=this.z,r=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*a-o*i),u=2*(o*t-r*a),h=2*(r*i-s*t);return this.x=t+l*c+s*h-o*u,this.y=i+l*u+o*c-r*h,this.z=a+l*h+r*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*a,this.y=r[1]*t+r[5]*i+r[9]*a,this.z=r[2]*t+r[6]*i+r[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,a=e.y,r=e.z,s=t.x,o=t.y,l=t.z;return this.x=a*l-r*o,this.y=r*s-i*l,this.z=i*o-a*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return tc.copy(this).projectOnVector(e),this.sub(tc)}reflect(e){return this.sub(tc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return t*t+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let a=Math.sin(t)*e;return this.x=a*Math.sin(i),this.y=Math.cos(t)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tc=new V,Zh=new an,Jn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=r.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,qn):qn.fromBufferAttribute(r,s),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qs.copy(i.boundingBox)),Qs.applyMatrix4(e.matrixWorld),this.union(Qs)}let a=e.children;for(let r=0,s=a.length;r<s;r++)this.expandByObject(a[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ts),eo.subVectors(this.max,ts),Wa.subVectors(e.a,ts),qa.subVectors(e.b,ts),Xa.subVectors(e.c,ts),Di.subVectors(qa,Wa),Ui.subVectors(Xa,qa),na.subVectors(Wa,Xa);let t=[0,-Di.z,Di.y,0,-Ui.z,Ui.y,0,-na.z,na.y,Di.z,0,-Di.x,Ui.z,0,-Ui.x,na.z,0,-na.x,-Di.y,Di.x,0,-Ui.y,Ui.x,0,-na.y,na.x,0];return!nc(t,Wa,qa,Xa,eo)||(t=[1,0,0,0,1,0,0,0,1],!nc(t,Wa,qa,Xa,eo))?!1:(to.crossVectors(Di,Ui),t=[to.x,to.y,to.z],nc(t,Wa,qa,Xa,eo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},hi=[new V,new V,new V,new V,new V,new V,new V,new V],qn=new V,Qs=new Jn,Wa=new V,qa=new V,Xa=new V,Di=new V,Ui=new V,na=new V,ts=new V,eo=new V,to=new V,ia=new V;function nc(n,e,t,i,a){for(let r=0,s=n.length-3;r<=s;r+=3){ia.fromArray(n,r);let o=a.x*Math.abs(ia.x)+a.y*Math.abs(ia.y)+a.z*Math.abs(ia.z),l=e.dot(ia),c=t.dot(ia),u=i.dot(ia);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var N0=new Jn,ns=new V,ic=new V,ds=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):N0.setFromPoints(e).getCenter(i);let a=0;for(let r=0,s=e.length;r<s;r++)a=Math.max(a,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ns.subVectors(e,this.center);let t=ns.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),a=(i-this.radius)*.5;this.center.addScaledVector(ns,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ic.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ns.copy(e.center).add(ic)),this.expandByPoint(ns.copy(e.center).sub(ic))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},fi=new V,ac=new V,no=new V,Ni=new V,rc=new V,io=new V,sc=new V,_u=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,i,a){ac.copy(e).add(t).multiplyScalar(.5),no.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub(ac);let r=e.distanceTo(t)*.5,s=-this.direction.dot(no),o=Ni.dot(this.direction),l=-Ni.dot(no),c=Ni.lengthSq(),u=Math.abs(1-s*s),h,d,f,g;if(u>0)if(h=s*l-o,d=s*o-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+s*d+2*o)+d*(s*h+d+2*l)+c}else d=r,h=Math.max(0,-(s*d+o)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(s*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-s*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(s*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=s>0?-r:r,h=Math.max(0,-(s*d+o)),f=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),a&&a.copy(ac).addScaledVector(no,d),f}intersectSphere(e,t){fi.subVectors(e.center,this.origin);let i=fi.dot(this.direction),a=fi.dot(fi)-i*i,r=e.radius*e.radius;if(a>r)return null;let s=Math.sqrt(r-a),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,a,r,s,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,a=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,a=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,s=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,s=(e.min.y-d.y)*u),i>s||r>a||((r>i||isNaN(i))&&(i=r),(s<a||isNaN(a))&&(a=s),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>a)||((o>i||i!==i)&&(i=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,i,a,r){rc.subVectors(t,e),io.subVectors(i,e),sc.crossVectors(rc,io);let s=this.direction.dot(sc),o;if(s>0){if(a)return null;o=1}else if(s<0)o=-1,s=-s;else return null;Ni.subVectors(this.origin,e);let l=o*this.direction.dot(io.crossVectors(Ni,io));if(l<0)return null;let c=o*this.direction.dot(rc.cross(Ni));if(c<0||l+c>s)return null;let u=-o*Ni.dot(sc);return u<0?null:this.at(u/s,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ne=class n{constructor(e,t,i,a,r,s,o,l,c,u,h,d,f,g,x,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,a,r,s,o,l,c,u,h,d,f,g,x,p)}set(e,t,i,a,r,s,o,l,c,u,h,d,f,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=a,m[1]=r,m[5]=s,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,a=1/ja.setFromMatrixColumn(e,0).length(),r=1/ja.setFromMatrixColumn(e,1).length(),s=1/ja.setFromMatrixColumn(e,2).length();return t[0]=i[0]*a,t[1]=i[1]*a,t[2]=i[2]*a,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,a=e.y,r=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(a),c=Math.sin(a),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=s*u,f=s*h,g=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d+x*o,t[4]=g*o-f,t[8]=s*c,t[1]=s*h,t[5]=s*u,t[9]=-o,t[2]=f*o-g,t[6]=x+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d-x*o,t[4]=-s*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=s*u,t[9]=x-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*u,f=s*h,g=o*u,x=o*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,f=s*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=s*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=s*l,f=s*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=s*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(z0,e,F0)}lookAt(e,t,i){let a=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),zi.crossVectors(i,Sn),zi.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),zi.crossVectors(i,Sn)),zi.normalize(),ao.crossVectors(Sn,zi),a[0]=zi.x,a[4]=ao.x,a[8]=Sn.x,a[1]=zi.y,a[5]=ao.y,a[9]=Sn.y,a[2]=zi.z,a[6]=ao.z,a[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,a=t.elements,r=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],f=i[13],g=i[2],x=i[6],p=i[10],m=i[14],_=i[3],v=i[7],b=i[11],P=i[15],w=a[0],E=a[4],A=a[8],R=a[12],y=a[1],M=a[5],O=a[9],z=a[13],D=a[2],T=a[6],S=a[10],L=a[14],B=a[3],k=a[7],q=a[11],U=a[15];return r[0]=s*w+o*y+l*D+c*B,r[4]=s*E+o*M+l*T+c*k,r[8]=s*A+o*O+l*S+c*q,r[12]=s*R+o*z+l*L+c*U,r[1]=u*w+h*y+d*D+f*B,r[5]=u*E+h*M+d*T+f*k,r[9]=u*A+h*O+d*S+f*q,r[13]=u*R+h*z+d*L+f*U,r[2]=g*w+x*y+p*D+m*B,r[6]=g*E+x*M+p*T+m*k,r[10]=g*A+x*O+p*S+m*q,r[14]=g*R+x*z+p*L+m*U,r[3]=_*w+v*y+b*D+P*B,r[7]=_*E+v*M+b*T+P*k,r[11]=_*A+v*O+b*S+P*q,r[15]=_*R+v*z+b*L+P*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],a=e[8],r=e[12],s=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+r*l*h-a*c*h-r*o*d+i*c*d+a*o*f-i*l*f)+x*(+t*l*f-t*c*d+r*s*d-a*s*f+a*c*u-r*l*u)+p*(+t*c*h-t*o*f-r*s*h+i*s*f+r*o*u-i*c*u)+m*(-a*o*u-t*l*h+t*o*d+a*s*h-i*s*d+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],a=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],_=h*p*c-x*d*c+x*l*f-o*p*f-h*l*m+o*d*m,v=g*d*c-u*p*c-g*l*f+s*p*f+u*l*m-s*d*m,b=u*x*c-g*h*c+g*o*f-s*x*f-u*o*m+s*h*m,P=g*h*l-u*x*l-g*o*d+s*x*d+u*o*p-s*h*p,w=t*_+i*v+a*b+r*P;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return e[0]=_*E,e[1]=(x*d*r-h*p*r-x*a*f+i*p*f+h*a*m-i*d*m)*E,e[2]=(o*p*r-x*l*r+x*a*c-i*p*c-o*a*m+i*l*m)*E,e[3]=(h*l*r-o*d*r-h*a*c+i*d*c+o*a*f-i*l*f)*E,e[4]=v*E,e[5]=(u*p*r-g*d*r+g*a*f-t*p*f-u*a*m+t*d*m)*E,e[6]=(g*l*r-s*p*r-g*a*c+t*p*c+s*a*m-t*l*m)*E,e[7]=(s*d*r-u*l*r+u*a*c-t*d*c-s*a*f+t*l*f)*E,e[8]=b*E,e[9]=(g*h*r-u*x*r-g*i*f+t*x*f+u*i*m-t*h*m)*E,e[10]=(s*x*r-g*o*r+g*i*c-t*x*c-s*i*m+t*o*m)*E,e[11]=(u*o*r-s*h*r-u*i*c+t*h*c+s*i*f-t*o*f)*E,e[12]=P*E,e[13]=(u*x*a-g*h*a+g*i*d-t*x*d-u*i*p+t*h*p)*E,e[14]=(g*o*a-s*x*a-g*i*l+t*x*l+s*i*p-t*o*p)*E,e[15]=(s*h*a-u*o*a+u*i*l-t*h*l-s*i*d+t*o*d)*E,this}scale(e){let t=this.elements,i=e.x,a=e.y,r=e.z;return t[0]*=i,t[4]*=a,t[8]*=r,t[1]*=i,t[5]*=a,t[9]*=r,t[2]*=i,t[6]*=a,t[10]*=r,t[3]*=i,t[7]*=a,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,a))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),a=Math.sin(t),r=1-i,s=e.x,o=e.y,l=e.z,c=r*s,u=r*o;return this.set(c*s+i,c*o-a*l,c*l+a*o,0,c*o+a*l,u*o+i,u*l-a*s,0,c*l-a*o,u*l+a*s,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,a,r,s){return this.set(1,i,r,0,e,1,s,0,t,a,1,0,0,0,0,1),this}compose(e,t,i){let a=this.elements,r=t._x,s=t._y,o=t._z,l=t._w,c=r+r,u=s+s,h=o+o,d=r*c,f=r*u,g=r*h,x=s*u,p=s*h,m=o*h,_=l*c,v=l*u,b=l*h,P=i.x,w=i.y,E=i.z;return a[0]=(1-(x+m))*P,a[1]=(f+b)*P,a[2]=(g-v)*P,a[3]=0,a[4]=(f-b)*w,a[5]=(1-(d+m))*w,a[6]=(p+_)*w,a[7]=0,a[8]=(g+v)*E,a[9]=(p-_)*E,a[10]=(1-(d+x))*E,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,i){let a=this.elements,r=ja.set(a[0],a[1],a[2]).length(),s=ja.set(a[4],a[5],a[6]).length(),o=ja.set(a[8],a[9],a[10]).length();this.determinant()<0&&(r=-r),e.x=a[12],e.y=a[13],e.z=a[14],Xn.copy(this);let c=1/r,u=1/s,h=1/o;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=u,Xn.elements[5]*=u,Xn.elements[6]*=u,Xn.elements[8]*=h,Xn.elements[9]*=h,Xn.elements[10]*=h,t.setFromRotationMatrix(Xn),i.x=r,i.y=s,i.z=o,this}makePerspective(e,t,i,a,r,s,o=_i){let l=this.elements,c=2*r/(t-e),u=2*r/(i-a),h=(t+e)/(t-e),d=(i+a)/(i-a),f,g;if(o===_i)f=-(s+r)/(s-r),g=-2*s*r/(s-r);else if(o===Uo)f=-s/(s-r),g=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,a,r,s,o=_i){let l=this.elements,c=1/(t-e),u=1/(i-a),h=1/(s-r),d=(t+e)*c,f=(i+a)*u,g,x;if(o===_i)g=(s+r)*h,x=-2*h;else if(o===Uo)g=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let a=0;a<16;a++)if(t[a]!==i[a])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ja=new V,Xn=new Ne,z0=new V(0,0,0),F0=new V(1,1,1),zi=new V,ao=new V,Sn=new V,Jh=new Ne,$h=new an,ii=class n{constructor(e=0,t=0,i=0,a=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,a=this._order){return this._x=e,this._y=t,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let a=e.elements,r=a[0],s=a[4],o=a[8],l=a[1],c=a[5],u=a[9],h=a[2],d=a[6],f=a[10];switch(t){case"XYZ":this._y=Math.asin(Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ot(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ot(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Jh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $h.setFromEuler(this),this.setFromQuaternion($h,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var Oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},O0=0,Kh=new V,Ya=new an,pi=new Ne,ro=new V,is=new V,B0=new V,k0=new an,Qh=new V(1,0,0),ef=new V(0,1,0),tf=new V(0,0,1),nf={type:"added"},V0={type:"removed"},Za={type:"childadded",child:null},oc={type:"childremoved",child:null},rn=class n extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new ii,i=new an,a=new V(1,1,1);function r(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Ye}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ya.setFromAxisAngle(e,t),this.quaternion.multiply(Ya),this}rotateOnWorldAxis(e,t){return Ya.setFromAxisAngle(e,t),this.quaternion.premultiply(Ya),this}rotateX(e){return this.rotateOnAxis(Qh,e)}rotateY(e){return this.rotateOnAxis(ef,e)}rotateZ(e){return this.rotateOnAxis(tf,e)}translateOnAxis(e,t){return Kh.copy(e).applyQuaternion(this.quaternion),this.position.add(Kh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qh,e)}translateY(e){return this.translateOnAxis(ef,e)}translateZ(e){return this.translateOnAxis(tf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ro.copy(e):ro.set(e,t,i);let a=this.parent;this.updateWorldMatrix(!0,!1),is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(is,ro,this.up):pi.lookAt(ro,is,this.up),this.quaternion.setFromRotationMatrix(pi),a&&(pi.extractRotation(a.matrixWorld),Ya.setFromRotationMatrix(pi),this.quaternion.premultiply(Ya.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nf),Za.child=e,this.dispatchEvent(Za),Za.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(V0),oc.child=e,this.dispatchEvent(oc),oc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nf),Za.child=e,this.dispatchEvent(Za),Za.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,a=this.children.length;i<a;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,e,B0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,k0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,a=t.length;i<a;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let a=this.children;for(let r=0,s=a.length;r<s;r++)a[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));a.material=o}else a.material=r(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(r(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),h=s(e.shapes),d=s(e.skeletons),f=s(e.animations),g=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=a,i;function s(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let a=e.children[i];this.add(a.clone())}return this}};rn.DEFAULT_UP=new V(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new V,mi=new V,lc=new V,gi=new V,Ja=new V,$a=new V,af=new V,cc=new V,uc=new V,dc=new V,hc=new ut,fc=new ut,pc=new ut,ua=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,a){a.subVectors(i,t),jn.subVectors(e,t),a.cross(jn);let r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(e,t,i,a,r){jn.subVectors(a,t),mi.subVectors(i,t),lc.subVectors(e,t);let s=jn.dot(jn),o=jn.dot(mi),l=jn.dot(lc),c=mi.dot(mi),u=mi.dot(lc),h=s*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-o*u)*d,g=(s*u-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,a){return this.getBarycoord(e,t,i,a,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,i,a,r,s,o,l){return this.getBarycoord(e,t,i,a,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(s,gi.y),l.addScaledVector(o,gi.z),l)}static getInterpolatedAttribute(e,t,i,a,r,s){return hc.setScalar(0),fc.setScalar(0),pc.setScalar(0),hc.fromBufferAttribute(e,t),fc.fromBufferAttribute(e,i),pc.fromBufferAttribute(e,a),s.setScalar(0),s.addScaledVector(hc,r.x),s.addScaledVector(fc,r.y),s.addScaledVector(pc,r.z),s}static isFrontFacing(e,t,i,a){return jn.subVectors(i,t),mi.subVectors(e,t),jn.cross(mi).dot(a)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,a){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,i,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),jn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,a,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,a,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,a=this.b,r=this.c,s,o;Ja.subVectors(a,i),$a.subVectors(r,i),cc.subVectors(e,i);let l=Ja.dot(cc),c=$a.dot(cc);if(l<=0&&c<=0)return t.copy(i);uc.subVectors(e,a);let u=Ja.dot(uc),h=$a.dot(uc);if(u>=0&&h<=u)return t.copy(a);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return s=l/(l-u),t.copy(i).addScaledVector(Ja,s);dc.subVectors(e,r);let f=Ja.dot(dc),g=$a.dot(dc);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector($a,o);let p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return af.subVectors(r,a),o=(h-u)/(h-u+(f-g)),t.copy(a).addScaledVector(af,o);let m=1/(p+x+d);return s=x*m,o=d*m,t.copy(i).addScaledVector(Ja,s).addScaledVector($a,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},so={h:0,s:0,l:0};function mc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,i,a=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.toWorkingColorSpace(this,a),this}setHSL(e,t,i,a=st.workingColorSpace){if(e=T0(e,1),t=Ot(t,0,1),i=Ot(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,s=2*i-r;this.r=mc(s,r,e+1/3),this.g=mc(s,r,e),this.b=mc(s,r,e-1/3)}return st.toWorkingColorSpace(this,a),this}setStyle(e,t=nn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=a[1],o=a[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=a[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let i=np[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=Ql(e.r),this.g=Ql(e.g),this.b=Ql(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return st.fromWorkingColorSpace(qt.copy(this),e),Math.round(Ot(qt.r*255,0,255))*65536+Math.round(Ot(qt.g*255,0,255))*256+Math.round(Ot(qt.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(qt.copy(this),t);let i=qt.r,a=qt.g,r=qt.b,s=Math.max(i,a,r),o=Math.min(i,a,r),l,c,u=(o+s)/2;if(o===s)l=0,c=0;else{let h=s-o;switch(c=u<=.5?h/(s+o):h/(2-s-o),s){case i:l=(a-r)/h+(a<r?6:0);break;case a:l=(r-i)/h+2;break;case r:l=(i-a)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=nn){st.fromWorkingColorSpace(qt.copy(this),e);let t=qt.r,i=qt.g,a=qt.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,t,i){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(so);let i=$l(Fi.h,so.h,t),a=$l(Fi.s,so.s,t),r=$l(Fi.l,so.l,t);return this.setHSL(i,a,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,a=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*a,this.g=r[1]*t+r[4]*i+r[7]*a,this.b=r[2]*t+r[5]*i+r[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new Ke;Ke.NAMES=np;var H0=0,ga=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Sr(),this.name="",this.type="Material",this.blending=ar,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=Ic,this.blendEquation=ca,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ha,this.stencilZFail=Ha,this.stencilZPass=Ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ar&&(i.blending=this.blending),this.side!==Hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Pc&&(i.blendSrc=this.blendSrc),this.blendDst!==Ic&&(i.blendDst=this.blendDst),this.blendEquation!==ca&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==lr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ha&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ha&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ha&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(r){let s=[];for(let o in r){let l=r[o];delete l.metadata,s.push(l)}return s}if(t){let r=a(e.textures),s=a(e.images);r.length>0&&(i.textures=r),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let a=t.length;i=new Array(a);for(let r=0;r!==a;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Nn=class extends ga{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Vf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Tt=new V,oo=new ye,mn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Wh,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[e+a]=t.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXY(t,oo.x,oo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Qr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=hn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qr(t,this.array)),t}setX(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qr(t,this.array)),t}setY(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qr(t,this.array)),t}setW(e,t){return this.normalized&&(t=hn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,a){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array),a=hn(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,t,i,a,r){return e*=this.itemSize,this.normalized&&(t=hn(t,this.array),i=hn(i,this.array),a=hn(a,this.array),r=hn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wh&&(e.usage=this.usage),e}};var Bo=class extends mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ko=class extends mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ot=class extends mn{constructor(e,t,i){super(new Float32Array(e),t,i)}},G0=0,Dn=new Ne,gc=new rn,Ka=new V,wn=new Jn,as=new Jn,Ut=new V,Rt=class n extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tp(e)?ko:Bo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ye().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,i){return Dn.makeTranslation(e,t,i),this.applyMatrix4(Dn),this}scale(e,t,i){return Dn.makeScale(e,t,i),this.applyMatrix4(Dn),this}lookAt(e){return gc.lookAt(e),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ka).negate(),this.translate(Ka.x,Ka.y,Ka.z),this}setFromPoints(e){let t=[];for(let i=0,a=e.length;i<a;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ot(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,a=t.length;i<a;i++){let r=t[i];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){let o=t[r];as.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(wn.min,as.min),wn.expandByPoint(Ut),Ut.addVectors(wn.max,as.max),wn.expandByPoint(Ut)):(wn.expandByPoint(as.min),wn.expandByPoint(as.max))}wn.getCenter(i);let a=0;for(let r=0,s=e.count;r<s;r++)Ut.fromBufferAttribute(e,r),a=Math.max(a,i.distanceToSquared(Ut));if(t)for(let r=0,s=t.length;r<s;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ut.fromBufferAttribute(o,c),l&&(Ka.fromBufferAttribute(e,c),Ut.add(Ka)),a=Math.max(a,i.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,a=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mn(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<i.count;A++)o[A]=new V,l[A]=new V;let c=new V,u=new V,h=new V,d=new ye,f=new ye,g=new ye,x=new V,p=new V;function m(A,R,y){c.fromBufferAttribute(i,A),u.fromBufferAttribute(i,R),h.fromBufferAttribute(i,y),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,R),g.fromBufferAttribute(r,y),u.sub(c),h.sub(c),f.sub(d),g.sub(d);let M=1/(f.x*g.y-g.x*f.y);isFinite(M)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(M),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(M),o[A].add(x),o[R].add(x),o[y].add(x),l[A].add(p),l[R].add(p),l[y].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,R=_.length;A<R;++A){let y=_[A],M=y.start,O=y.count;for(let z=M,D=M+O;z<D;z+=3)m(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let v=new V,b=new V,P=new V,w=new V;function E(A){P.fromBufferAttribute(a,A),w.copy(P);let R=o[A];v.copy(R),v.sub(P.multiplyScalar(P.dot(R))).normalize(),b.crossVectors(w,R);let M=b.dot(l[A])<0?-1:1;s.setXYZW(A,v.x,v.y,v.z,M)}for(let A=0,R=_.length;A<R;++A){let y=_[A],M=y.start,O=y.count;for(let z=M,D=M+O;z<D;z+=3)E(e.getX(z+0)),E(e.getX(z+1)),E(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let a=new V,r=new V,s=new V,o=new V,l=new V,c=new V,u=new V,h=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);a.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,p),u.subVectors(s,r),h.subVectors(a,r),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)a.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),u.subVectors(s,r),h.subVectors(a,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let m=0;m<u;m++)d[g++]=c[f++]}return new mn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,a=this.attributes;for(let o in a){let l=a[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let a={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(a[l]=u,r=!0)}r&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let a=e.attributes;for(let c in a){let u=a[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,u=s.length;c<u;c++){let h=s[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rf=new Ne,aa=new _u,lo=new ds,sf=new V,co=new V,uo=new V,ho=new V,xc=new V,fo=new V,of=new V,po=new V,Xe=class extends rn{constructor(e=new Rt,t=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let a=t[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=a.length;r<s;r++){let o=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,a=i.attributes.position,r=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(a,e);let o=this.morphTargetInfluences;if(r&&o){fo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(xc.fromBufferAttribute(h,e),s?fo.addScaledVector(xc,u):fo.addScaledVector(xc.sub(t),u))}t.add(fo)}return t}raycast(e,t){let i=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lo.copy(i.boundingSphere),lo.applyMatrix4(r),aa.copy(e.ray).recast(e.near),!(lo.containsPoint(aa.origin)===!1&&(aa.intersectSphere(lo,sf)===null||aa.origin.distanceToSquared(sf)>(e.far-e.near)**2))&&(rf.copy(r).invert(),aa.copy(e.ray).applyMatrix4(rf),!(i.boundingBox!==null&&aa.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,aa)))}_computeIntersections(e,t,i){let a,r=this.geometry,s=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(s))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=s[p.materialIndex],_=Math.max(p.start,f.start),v=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let b=_,P=v;b<P;b+=3){let w=o.getX(b),E=o.getX(b+1),A=o.getX(b+2);a=mo(this,m,e,i,c,u,h,w,E,A),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=p.materialIndex,t.push(a))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let _=o.getX(p),v=o.getX(p+1),b=o.getX(p+2);a=mo(this,s,e,i,c,u,h,_,v,b),a&&(a.faceIndex=Math.floor(p/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(s))for(let g=0,x=d.length;g<x;g++){let p=d[g],m=s[p.materialIndex],_=Math.max(p.start,f.start),v=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let b=_,P=v;b<P;b+=3){let w=b,E=b+1,A=b+2;a=mo(this,m,e,i,c,u,h,w,E,A),a&&(a.faceIndex=Math.floor(b/3),a.face.materialIndex=p.materialIndex,t.push(a))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let _=p,v=p+1,b=p+2;a=mo(this,s,e,i,c,u,h,_,v,b),a&&(a.faceIndex=Math.floor(p/3),t.push(a))}}}};function W0(n,e,t,i,a,r,s,o){let l;if(e.side===Xt?l=i.intersectTriangle(s,r,a,!0,o):l=i.intersectTriangle(a,r,s,e.side===Hi,o),l===null)return null;po.copy(o),po.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(po);return c<t.near||c>t.far?null:{distance:c,point:po.clone(),object:n}}function mo(n,e,t,i,a,r,s,o,l,c){n.getVertexPosition(o,co),n.getVertexPosition(l,uo),n.getVertexPosition(c,ho);let u=W0(n,e,t,i,co,uo,ho,of);if(u){let h=new V;ua.getBarycoord(of,co,uo,ho,h),a&&(u.uv=ua.getInterpolatedAttribute(a,o,l,c,h,new ye)),r&&(u.uv1=ua.getInterpolatedAttribute(r,o,l,c,h,new ye)),s&&(u.normal=ua.getInterpolatedAttribute(s,o,l,c,h,new V),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new V,materialIndex:0};ua.getNormal(co,uo,ho,d.normal),u.face=d,u.barycoord=h}return u}var gn=class n extends Rt{constructor(e=1,t=1,i=1,a=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:a,heightSegments:r,depthSegments:s};let o=this;a=Math.floor(a),r=Math.floor(r),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,s,r,0),g("z","y","x",1,-1,i,t,-e,s,r,1),g("x","z","y",1,1,e,i,t,a,s,2),g("x","z","y",1,-1,e,i,-t,a,s,3),g("x","y","z",1,-1,e,t,i,a,r,4),g("x","y","z",-1,-1,e,t,-i,a,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(h,2));function g(x,p,m,_,v,b,P,w,E,A,R){let y=b/E,M=P/A,O=b/2,z=P/2,D=w/2,T=E+1,S=A+1,L=0,B=0,k=new V;for(let q=0;q<S;q++){let U=q*M-z;for(let W=0;W<T;W++){let j=W*y-O;k[x]=j*_,k[p]=U*v,k[m]=D,c.push(k.x,k.y,k.z),k[x]=0,k[p]=0,k[m]=w>0?1:-1,u.push(k.x,k.y,k.z),h.push(W/E),h.push(1-q/A),L+=1}}for(let q=0;q<A;q++)for(let U=0;U<E;U++){let W=d+U+T*q,j=d+U+T*(q+1),G=d+(U+1)+T*(q+1),J=d+(U+1)+T*q;l.push(W,j,J),l.push(j,G,J),B+=6}o.addGroup(f,B,R),f+=B,d+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let a=n[t][i];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=a.clone():Array.isArray(a)?e[t][i]=a.slice():e[t][i]=a}}return e}function tn(n){let e={};for(let t=0;t<n.length;t++){let i=fr(n[t]);for(let a in i)e[a]=i[a]}return e}function q0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ip(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var X0={clone:fr,merge:tn},j0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends ga{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=j0,this.fragmentShader=Y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=q0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let a in this.uniforms){let s=this.uniforms[a].value;s&&s.isTexture?t.uniforms[a]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[a]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[a]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[a]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[a]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[a]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[a]={type:"m4",value:s.toArray()}:t.uniforms[a]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Vo=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=_i}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new V,lf=new ye,cf=new ye,fn=class extends Vo{constructor(e=50,t=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gu*2*Math.atan(Math.tan(Jl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,lf,cf),t.subVectors(cf,lf)}setViewOffset(e,t,i,a,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jl*.5*this.fov)/this.zoom,i=2*t,a=this.aspect*i,r=-.5*a,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;r+=s.offsetX*a/l,t-=s.offsetY*i/c,a*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qa=-90,er=1,bu=class extends rn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let a=new fn(Qa,er,e,t);a.layers=this.layers,this.add(a);let r=new fn(Qa,er,e,t);r.layers=this.layers,this.add(r);let s=new fn(Qa,er,e,t);s.layers=this.layers,this.add(s);let o=new fn(Qa,er,e,t);o.layers=this.layers,this.add(o);let l=new fn(Qa,er,e,t);l.layers=this.layers,this.add(l);let c=new fn(Qa,er,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,a,r,s,o,l]=t;for(let c of t)this.remove(c);if(e===_i)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,s,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,a),e.render(t,r),e.setRenderTarget(i,1,a),e.render(t,s),e.setRenderTarget(i,2,a),e.render(t,o),e.setRenderTarget(i,3,a),e.render(t,l),e.setRenderTarget(i,4,a),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,a),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ho=class extends En{constructor(e,t,i,a,r,s,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:cr,super(e,t,i,a,r,s,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mu=class extends Mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new Ho(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Yn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new gn(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xt,blending:ki});r.uniforms.tEquirect.value=t;let s=new Xe(a,r),o=t.minFilter;return t.minFilter===fa&&(t.minFilter=Yn),new bu(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,i,a){let r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,a);e.setRenderTarget(r)}},yc=new V,Z0=new V,J0=new Ye,yi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,a){return this.normal.set(e,t,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let a=yc.subVectors(i,t).cross(Z0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(yc),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||J0.getNormalMatrix(e),a=this.coplanarPoint(yc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ra=new ds,go=new V,hs=class{constructor(e=new yi,t=new yi,i=new yi,a=new yi,r=new yi,s=new yi){this.planes=[e,t,i,a,r,s]}set(e,t,i,a,r,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(a),o[4].copy(r),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=_i){let i=this.planes,a=e.elements,r=a[0],s=a[1],o=a[2],l=a[3],c=a[4],u=a[5],h=a[6],d=a[7],f=a[8],g=a[9],x=a[10],p=a[11],m=a[12],_=a[13],v=a[14],b=a[15];if(i[0].setComponents(l-r,d-c,p-f,b-m).normalize(),i[1].setComponents(l+r,d+c,p+f,b+m).normalize(),i[2].setComponents(l+s,d+u,p+g,b+_).normalize(),i[3].setComponents(l-s,d-u,p-g,b-_).normalize(),i[4].setComponents(l-o,d-h,p-x,b-v).normalize(),t===_i)i[5].setComponents(l+o,d+h,p+x,b+v).normalize();else if(t===Uo)i[5].setComponents(o,h,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ra.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ra.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ra)}intersectsSprite(e){return ra.center.set(0,0,0),ra.radius=.7071067811865476,ra.applyMatrix4(e.matrixWorld),this.intersectsSphere(ra)}intersectsSphere(e){let t=this.planes,i=e.center,a=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let a=t[i];if(go.x=a.normal.x>0?e.max.x:e.min.x,go.y=a.normal.y>0?e.max.y:e.min.y,go.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ap(){let n=null,e=!1,t=null,i=null;function a(r,s){t(r,s),i=n.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(a),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function $0(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let x=h[f];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:a,remove:r,update:s}}var An=class n extends Rt{constructor(e=1,t=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:a};let r=e/2,s=t/2,o=Math.floor(i),l=Math.floor(a),c=o+1,u=l+1,h=e/o,d=t/l,f=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let _=m*d-s;for(let v=0;v<c;v++){let b=v*h-r;g.push(b,-_,0),x.push(0,0,1),p.push(v/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let v=_+c*m,b=_+c*(m+1),P=_+1+c*(m+1),w=_+1+c*m;f.push(v,b,w),f.push(b,P,w)}this.setIndex(f),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},K0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Q0=`#ifdef USE_ALPHAHASH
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
#endif`,eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ag=`#ifdef USE_AOMAP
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
#endif`,rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sg=`#ifdef USE_BATCHING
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
#endif`,og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dg=`#ifdef USE_IRIDESCENCE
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
#endif`,hg=`#ifdef USE_BUMPMAP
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bg=`#define PI 3.141592653589793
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
} // validated`,Mg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sg=`vec3 transformedNormal = objectNormal;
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
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rg=`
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
}`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bg=`#ifdef USE_GRADIENTMAP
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
}`,kg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gg=`uniform bool receiveShadow;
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
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zg=`PhysicalMaterial material;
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
#endif`,Jg=`struct PhysicalMaterial {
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
}`,$g=`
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
#endif`,Kg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ex=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ax=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ox=`#if defined( USE_POINTS_UV )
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
#endif`,lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fx=`#ifdef USE_MORPHTARGETS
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
#endif`,px=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_x=`#ifdef USE_NORMALMAP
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
#endif`,bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Tx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Px=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ix=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zx=`float getShadowMask() {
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
}`,Fx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ox=`#ifdef USE_SKINNING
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
#endif`,Bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kx=`#ifdef USE_SKINNING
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
#endif`,Vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qx=`#ifdef USE_TRANSMISSION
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
#endif`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kx=`uniform sampler2D t2D;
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
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ey=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ny=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iy=`#include <common>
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
}`,ay=`#if DEPTH_PACKING == 3200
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
}`,ry=`#define DISTANCE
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
}`,sy=`#define DISTANCE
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ly=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cy=`uniform float scale;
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
}`,uy=`uniform vec3 diffuse;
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
}`,dy=`#include <common>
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
}`,hy=`uniform vec3 diffuse;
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
}`,fy=`#define LAMBERT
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
}`,py=`#define LAMBERT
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
}`,my=`#define MATCAP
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
}`,gy=`#define MATCAP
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
}`,xy=`#define NORMAL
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
}`,yy=`#define NORMAL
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
}`,vy=`#define PHONG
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
}`,_y=`#define PHONG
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
}`,by=`#define STANDARD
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
}`,My=`#define STANDARD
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
}`,Sy=`#define TOON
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
}`,wy=`#define TOON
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
}`,Ey=`uniform float size;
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
}`,Ay=`uniform vec3 diffuse;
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
}`,Ty=`#include <common>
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
}`,Cy=`uniform vec3 color;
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
}`,Ry=`uniform float rotation;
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
}`,Py=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:K0,alphahash_pars_fragment:Q0,alphamap_fragment:eg,alphamap_pars_fragment:tg,alphatest_fragment:ng,alphatest_pars_fragment:ig,aomap_fragment:ag,aomap_pars_fragment:rg,batching_pars_vertex:sg,batching_vertex:og,begin_vertex:lg,beginnormal_vertex:cg,bsdfs:ug,iridescence_fragment:dg,bumpmap_pars_fragment:hg,clipping_planes_fragment:fg,clipping_planes_pars_fragment:pg,clipping_planes_pars_vertex:mg,clipping_planes_vertex:gg,color_fragment:xg,color_pars_fragment:yg,color_pars_vertex:vg,color_vertex:_g,common:bg,cube_uv_reflection_fragment:Mg,defaultnormal_vertex:Sg,displacementmap_pars_vertex:wg,displacementmap_vertex:Eg,emissivemap_fragment:Ag,emissivemap_pars_fragment:Tg,colorspace_fragment:Cg,colorspace_pars_fragment:Rg,envmap_fragment:Pg,envmap_common_pars_fragment:Ig,envmap_pars_fragment:Lg,envmap_pars_vertex:Dg,envmap_physical_pars_fragment:Wg,envmap_vertex:Ug,fog_vertex:Ng,fog_pars_vertex:zg,fog_fragment:Fg,fog_pars_fragment:Og,gradientmap_pars_fragment:Bg,lightmap_pars_fragment:kg,lights_lambert_fragment:Vg,lights_lambert_pars_fragment:Hg,lights_pars_begin:Gg,lights_toon_fragment:qg,lights_toon_pars_fragment:Xg,lights_phong_fragment:jg,lights_phong_pars_fragment:Yg,lights_physical_fragment:Zg,lights_physical_pars_fragment:Jg,lights_fragment_begin:$g,lights_fragment_maps:Kg,lights_fragment_end:Qg,logdepthbuf_fragment:ex,logdepthbuf_pars_fragment:tx,logdepthbuf_pars_vertex:nx,logdepthbuf_vertex:ix,map_fragment:ax,map_pars_fragment:rx,map_particle_fragment:sx,map_particle_pars_fragment:ox,metalnessmap_fragment:lx,metalnessmap_pars_fragment:cx,morphinstance_vertex:ux,morphcolor_vertex:dx,morphnormal_vertex:hx,morphtarget_pars_vertex:fx,morphtarget_vertex:px,normal_fragment_begin:mx,normal_fragment_maps:gx,normal_pars_fragment:xx,normal_pars_vertex:yx,normal_vertex:vx,normalmap_pars_fragment:_x,clearcoat_normal_fragment_begin:bx,clearcoat_normal_fragment_maps:Mx,clearcoat_pars_fragment:Sx,iridescence_pars_fragment:wx,opaque_fragment:Ex,packing:Ax,premultiplied_alpha_fragment:Tx,project_vertex:Cx,dithering_fragment:Rx,dithering_pars_fragment:Px,roughnessmap_fragment:Ix,roughnessmap_pars_fragment:Lx,shadowmap_pars_fragment:Dx,shadowmap_pars_vertex:Ux,shadowmap_vertex:Nx,shadowmask_pars_fragment:zx,skinbase_vertex:Fx,skinning_pars_vertex:Ox,skinning_vertex:Bx,skinnormal_vertex:kx,specularmap_fragment:Vx,specularmap_pars_fragment:Hx,tonemapping_fragment:Gx,tonemapping_pars_fragment:Wx,transmission_fragment:qx,transmission_pars_fragment:Xx,uv_pars_fragment:jx,uv_pars_vertex:Yx,uv_vertex:Zx,worldpos_vertex:Jx,background_vert:$x,background_frag:Kx,backgroundCube_vert:Qx,backgroundCube_frag:ey,cube_vert:ty,cube_frag:ny,depth_vert:iy,depth_frag:ay,distanceRGBA_vert:ry,distanceRGBA_frag:sy,equirect_vert:oy,equirect_frag:ly,linedashed_vert:cy,linedashed_frag:uy,meshbasic_vert:dy,meshbasic_frag:hy,meshlambert_vert:fy,meshlambert_frag:py,meshmatcap_vert:my,meshmatcap_frag:gy,meshnormal_vert:xy,meshnormal_frag:yy,meshphong_vert:vy,meshphong_frag:_y,meshphysical_vert:by,meshphysical_frag:My,meshtoon_vert:Sy,meshtoon_frag:wy,points_vert:Ey,points_frag:Ay,shadow_vert:Ty,shadow_frag:Cy,sprite_vert:Ry,sprite_frag:Py},Se={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},ni={basic:{uniforms:tn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:tn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ke(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:tn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:tn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:tn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Ke(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:tn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:tn([Se.points,Se.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:tn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:tn([Se.common,Se.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:tn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:tn([Se.sprite,Se.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:tn([Se.common,Se.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:tn([Se.lights,Se.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};ni.physical={uniforms:tn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var xo={r:0,b:0,g:0},sa=new ii,Iy=new Ne;function Ly(n,e,t,i,a,r,s){let o=new Ke(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1,b=g(_);b===null?m(o,l):b&&b.isColor&&(m(b,1),v=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,s):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(_,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===el)?(u===void 0&&(u=new Xe(new gn(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:fr(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(P,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(u)),sa.copy(v.backgroundRotation),sa.x*=-1,sa.y*=-1,sa.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(sa.y*=-1,sa.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Iy.makeRotationFromEuler(sa)),u.material.toneMapped=st.getTransfer(b.colorSpace)!==mt,(h!==b||d!==b.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,h=b,d=b.version,f=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Xe(new An(2,2),new ai({name:"BackgroundMaterial",uniforms:fr(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=st.getTransfer(b.colorSpace)!==mt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,f=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,v){_.getRGB(xo,ip(n)),i.buffers.color.setClear(xo.r,xo.g,xo.b,v,s)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),l=v,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(o,l)},render:x,addToRenderList:p}}function Dy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=d(null),r=a,s=!1;function o(y,M,O,z,D){let T=!1,S=h(z,O,M);r!==S&&(r=S,c(r.object)),T=f(y,z,O,D),T&&g(y,z,O,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(T||s)&&(s=!1,b(y,M,O,z),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function h(y,M,O){let z=O.wireframe===!0,D=i[y.id];D===void 0&&(D={},i[y.id]=D);let T=D[M.id];T===void 0&&(T={},D[M.id]=T);let S=T[z];return S===void 0&&(S=d(l()),T[z]=S),S}function d(y){let M=[],O=[],z=[];for(let D=0;D<t;D++)M[D]=0,O[D]=0,z[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:O,attributeDivisors:z,object:y,attributes:{},index:null}}function f(y,M,O,z){let D=r.attributes,T=M.attributes,S=0,L=O.getAttributes();for(let B in L)if(L[B].location>=0){let q=D[B],U=T[B];if(U===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(U=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(U=y.instanceColor)),q===void 0||q.attribute!==U||U&&q.data!==U.data)return!0;S++}return r.attributesNum!==S||r.index!==z}function g(y,M,O,z){let D={},T=M.attributes,S=0,L=O.getAttributes();for(let B in L)if(L[B].location>=0){let q=T[B];q===void 0&&(B==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),B==="instanceColor"&&y.instanceColor&&(q=y.instanceColor));let U={};U.attribute=q,q&&q.data&&(U.data=q.data),D[B]=U,S++}r.attributes=D,r.attributesNum=S,r.index=z}function x(){let y=r.newAttributes;for(let M=0,O=y.length;M<O;M++)y[M]=0}function p(y){m(y,0)}function m(y,M){let O=r.newAttributes,z=r.enabledAttributes,D=r.attributeDivisors;O[y]=1,z[y]===0&&(n.enableVertexAttribArray(y),z[y]=1),D[y]!==M&&(n.vertexAttribDivisor(y,M),D[y]=M)}function _(){let y=r.newAttributes,M=r.enabledAttributes;for(let O=0,z=M.length;O<z;O++)M[O]!==y[O]&&(n.disableVertexAttribArray(O),M[O]=0)}function v(y,M,O,z,D,T,S){S===!0?n.vertexAttribIPointer(y,M,O,D,T):n.vertexAttribPointer(y,M,O,z,D,T)}function b(y,M,O,z){x();let D=z.attributes,T=O.getAttributes(),S=M.defaultAttributeValues;for(let L in T){let B=T[L];if(B.location>=0){let k=D[L];if(k===void 0&&(L==="instanceMatrix"&&y.instanceMatrix&&(k=y.instanceMatrix),L==="instanceColor"&&y.instanceColor&&(k=y.instanceColor)),k!==void 0){let q=k.normalized,U=k.itemSize,W=e.get(k);if(W===void 0)continue;let j=W.buffer,G=W.type,J=W.bytesPerElement,de=G===n.INT||G===n.UNSIGNED_INT||k.gpuType===nd;if(k.isInterleavedBufferAttribute){let te=k.data,ce=te.stride,me=k.offset;if(te.isInstancedInterleavedBuffer){for(let fe=0;fe<B.locationSize;fe++)m(B.location+fe,te.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let fe=0;fe<B.locationSize;fe++)p(B.location+fe);n.bindBuffer(n.ARRAY_BUFFER,j);for(let fe=0;fe<B.locationSize;fe++)v(B.location+fe,U/B.locationSize,G,q,ce*J,(me+U/B.locationSize*fe)*J,de)}else{if(k.isInstancedBufferAttribute){for(let te=0;te<B.locationSize;te++)m(B.location+te,k.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let te=0;te<B.locationSize;te++)p(B.location+te);n.bindBuffer(n.ARRAY_BUFFER,j);for(let te=0;te<B.locationSize;te++)v(B.location+te,U/B.locationSize,G,q,U*J,U/B.locationSize*te*J,de)}}else if(S!==void 0){let q=S[L];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(B.location,q);break;case 3:n.vertexAttrib3fv(B.location,q);break;case 4:n.vertexAttrib4fv(B.location,q);break;default:n.vertexAttrib1fv(B.location,q)}}}}_()}function P(){A();for(let y in i){let M=i[y];for(let O in M){let z=M[O];for(let D in z)u(z[D].object),delete z[D];delete M[O]}delete i[y]}}function w(y){if(i[y.id]===void 0)return;let M=i[y.id];for(let O in M){let z=M[O];for(let D in z)u(z[D].object),delete z[D];delete M[O]}delete i[y.id]}function E(y){for(let M in i){let O=i[M];if(O[y.id]===void 0)continue;let z=O[y.id];for(let D in z)u(z[D].object),delete z[D];delete O[y.id]}}function A(){R(),s=!0,r!==a&&(r=a,c(r.object))}function R(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:A,resetDefaultState:R,dispose:P,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function Uy(n,e,t){let i;function a(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function s(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,i,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)s(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x];for(let x=0;x<d.length;x++)t.update(g,i,d[x])}}this.setMode=a,this.render=r,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ny(n,e,t,i){let a;function r(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");a=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(E){return!(E!==Zn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let A=E===vs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==bi&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==vi&&!A)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(d===!0){let E=e.get("EXT_clip_control");E.clipControlEXT(E.LOWER_LEFT_EXT,E.ZERO_TO_ONE_EXT)}let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:P,maxSamples:w}}function zy(n){let e=this,t=null,i=0,a=!1,r=!1,s=new yi,o=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||i!==0||a;return a=d,i=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!a||g===null||g.length===0||r&&!p)r?u(null):c();else{let _=r?0:i,v=_*4,b=m.clippingState||null;l.value=b,b=u(g,d,v,f);for(let P=0;P!==v;++P)b[P]=t[P];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=f+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,b=f;v!==x;++v,b+=4)s.copy(h[v]).applyMatrix4(_,o),s.normal.toArray(p,b),p[b+3]=s.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function Fy(n){let e=new WeakMap;function t(s,o){return o===Bc?s.mapping=cr:o===kc&&(s.mapping=ur),s}function i(s){if(s&&s.isTexture){let o=s.mapping;if(o===Bc||o===kc)if(e.has(s)){let l=e.get(s).texture;return t(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let c=new Mu(l.height);return c.fromEquirectangularTexture(n,s),e.set(s,c),s.addEventListener("dispose",a),t(c.texture,s.mapping)}else return null}}return s}function a(s){let o=s.target;o.removeEventListener("dispose",a);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var pr=class extends Vo{constructor(e=-1,t=1,i=1,a=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=a,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,a,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=a,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2,r=i-e,s=i+e,o=a+t,l=a-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,s=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nr=4,uf=[.125,.215,.35,.446,.526,.582],da=20,vc=new pr,df=new Ke,_c=null,bc=0,Mc=0,Sc=!1,la=(1+Math.sqrt(5))/2,tr=1/la,hf=[new V(-la,tr,0),new V(la,tr,0),new V(-tr,0,la),new V(tr,0,la),new V(0,la,-tr),new V(0,la,tr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],mr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,a=100){_c=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),Sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,a,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_c,bc,Mc),this._renderer.xr.enabled=Sc,e.scissorTest=!1,yo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cr||e.mapping===ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_c=this._renderer.getRenderTarget(),bc=this._renderer.getActiveCubeFace(),Mc=this._renderer.getActiveMipmapLevel(),Sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Yn,minFilter:Yn,generateMipmaps:!1,type:vs,format:Zn,colorSpace:Wi,depthBuffer:!1},a=ff(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ff(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Oy(r)),this._blurMaterial=By(r,e,t)}return a}_compileMaterial(e){let t=new Xe(this._lodPlanes[0],e);this._renderer.compile(t,vc)}_sceneToCubeUV(e,t,i,a){let o=new fn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(df),u.toneMapping=Vi,u.autoClear=!1;let f=new Nn({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),g=new Xe(new gn,f),x=!1,p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,x=!0):(f.color.copy(df),x=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):_===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let v=this._cubeSize;yo(a,_*v,m>2?v:0,v,v),u.setRenderTarget(a),x&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let i=this._renderer,a=e.mapping===cr||e.mapping===ur;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=mf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pf());let r=a?this._cubemapMaterial:this._equirectMaterial,s=new Xe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;yo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(s,vc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let a=this._lodPlanes.length;for(let r=1;r<a;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=hf[(a-r-1)%hf.length];this._blur(e,r-1,r,s,o)}t.autoClear=i}_blur(e,t,i,a,r){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,a,"latitudinal",r),this._halfBlur(s,e,i,i,a,"longitudinal",r)}_halfBlur(e,t,i,a,r,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Xe(this._lodPlanes[a],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*da-1),x=r/g,p=isFinite(r)?1+Math.floor(u*x):da;p>da&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${da}`);let m=[],_=0;for(let E=0;E<da;++E){let A=E/x,R=Math.exp(-A*A/2);m.push(R),E===0?_+=R:E<p&&(_+=2*R)}for(let E=0;E<m.length;E++)m[E]=m[E]/_;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=s==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-i;let b=this._sizeLods[a],P=3*b*(a>v-nr?a-v+nr:0),w=4*(this._cubeSize-b);yo(t,P,w,3*b,2*b),l.setRenderTarget(t),l.render(h,vc)}};function Oy(n){let e=[],t=[],i=[],a=n,r=n-nr+1+uf.length;for(let s=0;s<r;s++){let o=Math.pow(2,a);t.push(o);let l=1/o;s>n-nr?l=uf[s-n+nr-1]:s===0&&(l=0),i.push(l);let c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,p=2,m=1,_=new Float32Array(x*g*f),v=new Float32Array(p*g*f),b=new Float32Array(m*g*f);for(let w=0;w<f;w++){let E=w%3*2/3-1,A=w>2?0:-1,R=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];_.set(R,x*g*w),v.set(d,p*g*w);let y=[w,w,w,w,w,w];b.set(y,m*g*w)}let P=new Rt;P.setAttribute("position",new mn(_,x)),P.setAttribute("uv",new mn(v,p)),P.setAttribute("faceIndex",new mn(b,m)),e.push(P),a>nr&&a--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function ff(n,e,t){let i=new Mi(n,e,t);return i.texture.mapping=el,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yo(n,e,t,i,a){n.viewport.set(e,t,i,a),n.scissor.set(e,t,i,a)}function By(n,e,t){let i=new Float32Array(da),a=new V(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:da,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:cd(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function pf(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cd(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function mf(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function cd(){return`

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
	`}function ky(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Bc||l===kc,u=l===cr||l===ur;if(c||u){let h=e.get(o),d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new mr(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let f=o.image;return c&&f&&f.height>0||u&&f&&a(f)?(t===null&&(t=new mr(n)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function a(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:s}}function Vy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let a;switch(i){case"WEBGL_depth_texture":a=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=n.getExtension(i)}return e[i]=a,a}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let a=t(i);return a===null&&Ro("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function Hy(n,e,t,i){let a={},r=new WeakMap;function s(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)e.remove(x[p])}d.removeEventListener("dispose",s),delete a[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return a[d.id]===!0||(d.addEventListener("dispose",s),a[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let g in d)e.update(d[g],n.ARRAY_BUFFER);let f=h.morphAttributes;for(let g in f){let x=f[g];for(let p=0,m=x.length;p<m;p++)e.update(x[p],n.ARRAY_BUFFER)}}function c(h){let d=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let v=0,b=_.length;v<b;v+=3){let P=_[v+0],w=_[v+1],E=_[v+2];d.push(P,w,w,E,E,P)}}else if(g!==void 0){let _=g.array;x=g.version;for(let v=0,b=_.length/3-1;v<b;v+=3){let P=v+0,w=v+1,E=v+2;d.push(P,w,w,E,E,P)}}else return;let p=new(tp(d)?ko:Bo)(d,1);p.version=x;let m=r.get(h);m&&e.remove(m),r.set(h,p)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function Gy(n,e,t){let i;function a(d){i=d}let r,s;function o(d){r=d.type,s=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*s),t.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*s,g),t.update(f,i,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,i,1)}function h(d,f,g,x){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/s,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,g);let m=0;for(let _=0;_<g;_++)m+=f[_];for(let _=0;_<x.length;_++)t.update(m,i,x[_])}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Wy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:i}}function qy(n,e,t){let i=new WeakMap,a=new ut;function r(s,o,l){let c=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let R=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let b=o.attributes.position.count*v,P=1;b>e.maxTextureSize&&(P=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*P*4*h),E=new Fo(w,b,P,h);E.type=vi,E.needsUpdate=!0;let A=v*4;for(let y=0;y<h;y++){let M=p[y],O=m[y],z=_[y],D=b*P*4*y;for(let T=0;T<M.count;T++){let S=T*A;f===!0&&(a.fromBufferAttribute(M,T),w[D+S+0]=a.x,w[D+S+1]=a.y,w[D+S+2]=a.z,w[D+S+3]=0),g===!0&&(a.fromBufferAttribute(O,T),w[D+S+4]=a.x,w[D+S+5]=a.y,w[D+S+6]=a.z,w[D+S+7]=0),x===!0&&(a.fromBufferAttribute(z,T),w[D+S+8]=a.x,w[D+S+9]=a.y,w[D+S+10]=a.z,w[D+S+11]=z.itemSize===4?a.w:1)}}d={count:h,texture:E,size:new ye(b,P)},i.set(o,d),o.addEventListener("dispose",R)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Xy(n,e,t,i){let a=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(a.get(h)!==c&&(e.update(h),a.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),a.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;a.get(d)!==c&&(d.update(),a.set(d,c))}return h}function s(){a=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:s}}var Go=class extends En{constructor(e,t,i,a,r,s,o,l,c,u=rr){if(u!==rr&&u!==hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===rr&&(i=ma),i===void 0&&u===hr&&(i=dr),super(null,a,r,s,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Un,this.minFilter=l!==void 0?l:Un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},rp=new En,gf=new Go(1,1),sp=new Fo,op=new vu,lp=new Ho,xf=[],yf=[],vf=new Float32Array(16),_f=new Float32Array(9),bf=new Float32Array(4);function wr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let a=e*t,r=xf[a];if(r===void 0&&(r=new Float32Array(a),xf[a]=r),e!==0){i.toArray(r,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(r,o)}return r}function Pt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function It(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function nl(n,e){let t=yf[e];t===void 0&&(t=new Int32Array(e),yf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function jy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2fv(this.addr,e),It(t,e)}}function Zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;n.uniform3fv(this.addr,e),It(t,e)}}function Jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4fv(this.addr,e),It(t,e)}}function $y(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,i))return;bf.set(i),n.uniformMatrix2fv(this.addr,!1,bf),It(t,i)}}function Ky(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,i))return;_f.set(i),n.uniformMatrix3fv(this.addr,!1,_f),It(t,i)}}function Qy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Pt(t,i))return;vf.set(i),n.uniformMatrix4fv(this.addr,!1,vf),It(t,i)}}function ev(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function tv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2iv(this.addr,e),It(t,e)}}function nv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3iv(this.addr,e),It(t,e)}}function iv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4iv(this.addr,e),It(t,e)}}function av(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function rv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2uiv(this.addr,e),It(t,e)}}function sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3uiv(this.addr,e),It(t,e)}}function ov(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4uiv(this.addr,e),It(t,e)}}function lv(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let r;this.type===n.SAMPLER_2D_SHADOW?(gf.compareFunction=ep,r=gf):r=rp,t.setTexture2D(e||r,a)}function cv(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture3D(e||op,a)}function uv(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTextureCube(e||lp,a)}function dv(n,e,t){let i=this.cache,a=t.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),t.setTexture2DArray(e||sp,a)}function hv(n){switch(n){case 5126:return jy;case 35664:return Yy;case 35665:return Zy;case 35666:return Jy;case 35674:return $y;case 35675:return Ky;case 35676:return Qy;case 5124:case 35670:return ev;case 35667:case 35671:return tv;case 35668:case 35672:return nv;case 35669:case 35673:return iv;case 5125:return av;case 36294:return rv;case 36295:return sv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return uv;case 36289:case 36303:case 36311:case 36292:return dv}}function fv(n,e){n.uniform1fv(this.addr,e)}function pv(n,e){let t=wr(e,this.size,2);n.uniform2fv(this.addr,t)}function mv(n,e){let t=wr(e,this.size,3);n.uniform3fv(this.addr,t)}function gv(n,e){let t=wr(e,this.size,4);n.uniform4fv(this.addr,t)}function xv(n,e){let t=wr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function yv(n,e){let t=wr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function vv(n,e){let t=wr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function _v(n,e){n.uniform1iv(this.addr,e)}function bv(n,e){n.uniform2iv(this.addr,e)}function Mv(n,e){n.uniform3iv(this.addr,e)}function Sv(n,e){n.uniform4iv(this.addr,e)}function wv(n,e){n.uniform1uiv(this.addr,e)}function Ev(n,e){n.uniform2uiv(this.addr,e)}function Av(n,e){n.uniform3uiv(this.addr,e)}function Tv(n,e){n.uniform4uiv(this.addr,e)}function Cv(n,e,t){let i=this.cache,a=e.length,r=nl(t,a);Pt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));for(let s=0;s!==a;++s)t.setTexture2D(e[s]||rp,r[s])}function Rv(n,e,t){let i=this.cache,a=e.length,r=nl(t,a);Pt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));for(let s=0;s!==a;++s)t.setTexture3D(e[s]||op,r[s])}function Pv(n,e,t){let i=this.cache,a=e.length,r=nl(t,a);Pt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));for(let s=0;s!==a;++s)t.setTextureCube(e[s]||lp,r[s])}function Iv(n,e,t){let i=this.cache,a=e.length,r=nl(t,a);Pt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));for(let s=0;s!==a;++s)t.setTexture2DArray(e[s]||sp,r[s])}function Lv(n){switch(n){case 5126:return fv;case 35664:return pv;case 35665:return mv;case 35666:return gv;case 35674:return xv;case 35675:return yv;case 35676:return vv;case 5124:case 35670:return _v;case 35667:case 35671:return bv;case 35668:case 35672:return Mv;case 35669:case 35673:return Sv;case 5125:return wv;case 36294:return Ev;case 36295:return Av;case 36296:return Tv;case 35678:case 36198:case 36298:case 36306:case 35682:return Cv;case 35679:case 36299:case 36307:return Rv;case 35680:case 36300:case 36308:case 36293:return Pv;case 36289:case 36303:case 36311:case 36292:return Iv}}var Su=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=hv(t.type)}},wu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lv(t.type)}},Eu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let a=this.seq;for(let r=0,s=a.length;r!==s;++r){let o=a[r];o.setValue(e,t[o.id],i)}}},wc=/(\w+)(\])?(\[|\.)?/g;function Mf(n,e){n.seq.push(e),n.map[e.id]=e}function Dv(n,e,t){let i=n.name,a=i.length;for(wc.lastIndex=0;;){let r=wc.exec(i),s=wc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===a){Mf(t,c===void 0?new Su(o,n,e):new wu(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Eu(o),Mf(t,h)),t=h}}}var or=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let r=e.getActiveUniform(t,a),s=e.getUniformLocation(t,r.name);Dv(r,s,this)}}setValue(e,t,i,a){let r=this.map[t];r!==void 0&&r.setValue(e,i,a)}setOptional(e,t,i){let a=t[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,t,i,a){for(let r=0,s=t.length;r!==s;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,t){let i=[];for(let a=0,r=e.length;a!==r;++a){let s=e[a];s.id in t&&i.push(s)}return i}};function Sf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Uv=37297,Nv=0;function zv(n,e){let t=n.split(`
`),i=[],a=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let s=a;s<r;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}function Fv(n){let e=st.getPrimaries(st.workingColorSpace),t=st.getPrimaries(n),i;switch(e===t?i="":e===Do&&t===Lo?i="LinearDisplayP3ToLinearSRGB":e===Lo&&t===Do&&(i="LinearSRGBToLinearDisplayP3"),n){case Wi:case tl:return[i,"LinearTransferOETF"];case nn:case ld:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function wf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=n.getShaderInfoLog(e).trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let s=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+zv(n.getShaderSource(e),s)}else return a}function Ov(n,e){let t=Fv(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Bv(n,e){let t;switch(e){case u0:t="Linear";break;case d0:t="Reinhard";break;case h0:t="Cineon";break;case td:t="ACESFilmic";break;case p0:t="AgX";break;case m0:t="Neutral";break;case f0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vo=new V;function kv(){st.getLuminanceCoefficients(vo);let n=vo.x.toFixed(4),e=vo.y.toFixed(4),t=vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ss).join(`
`)}function Hv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Gv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){let r=n.getActiveAttrib(e,a),s=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[s]={type:r.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function ss(n){return n!==""}function Ef(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Af(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Wv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Au(n){return n.replace(Wv,Xv)}var qv=new Map;function Xv(n,e){let t=je[e];if(t===void 0){let i=qv.get(e);if(i!==void 0)t=je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Au(t)}var jv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tf(n){return n.replace(jv,Yv)}function Yv(n,e,t,i){let a="";for(let r=parseInt(e);r<parseInt(t);r++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function Cf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Zv(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===kf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ed?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===xi&&(e="SHADOWMAP_TYPE_VSM"),e}function Jv(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case cr:case ur:e="ENVMAP_TYPE_CUBE";break;case el:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $v(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ur&&(e="ENVMAP_MODE_REFRACTION"),e}function Kv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Vf:e="ENVMAP_BLENDING_MULTIPLY";break;case l0:e="ENVMAP_BLENDING_MIX";break;case c0:e="ENVMAP_BLENDING_ADD";break}return e}function Qv(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function e1(n,e,t,i){let a=n.getContext(),r=t.defines,s=t.vertexShader,o=t.fragmentShader,l=Zv(t),c=Jv(t),u=$v(t),h=Kv(t),d=Qv(t),f=Vv(t),g=Hv(r),x=a.createProgram(),p,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ss).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ss).join(`
`),m.length>0&&(m+=`
`)):(p=[Cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ss).join(`
`),m=[Cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?je.tonemapping_pars_fragment:"",t.toneMapping!==Vi?Bv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Ov("linearToOutputTexel",t.outputColorSpace),kv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ss).join(`
`)),s=Au(s),s=Ef(s,t),s=Af(s,t),o=Au(o),o=Ef(o,t),o=Af(o,t),s=Tf(s),o=Tf(o),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+p+s,b=_+m+o,P=Sf(a,a.VERTEX_SHADER,v),w=Sf(a,a.FRAGMENT_SHADER,b);a.attachShader(x,P),a.attachShader(x,w),t.index0AttributeName!==void 0?a.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x);function E(M){if(n.debug.checkShaderErrors){let O=a.getProgramInfoLog(x).trim(),z=a.getShaderInfoLog(P).trim(),D=a.getShaderInfoLog(w).trim(),T=!0,S=!0;if(a.getProgramParameter(x,a.LINK_STATUS)===!1)if(T=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,x,P,w);else{let L=wf(a,P,"vertex"),B=wf(a,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(x,a.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+O+`
`+L+`
`+B)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(z===""||D==="")&&(S=!1);S&&(M.diagnostics={runnable:T,programLog:O,vertexShader:{log:z,prefix:p},fragmentShader:{log:D,prefix:m}})}a.deleteShader(P),a.deleteShader(w),A=new or(a,x),R=Gv(a,x)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let R;this.getAttributes=function(){return R===void 0&&E(this),R};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=a.getProgramParameter(x,Uv)),y},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=w,this}var t1=0,Tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(a)===!1&&(s.add(a),a.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Cu(e),t.set(e,i)),i}},Cu=class{constructor(e){this.id=t1++,this.code=e,this.usedTimes=0}};function n1(n,e,t,i,a,r,s){let o=new Oo,l=new Tu,c=new Set,u=[],h=a.logarithmicDepthBuffer,d=a.reverseDepthBuffer,f=a.vertexTextures,g=a.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,M,O,z,D){let T=z.fog,S=D.geometry,L=y.isMeshStandardMaterial?z.environment:null,B=(y.isMeshStandardMaterial?t:e).get(y.envMap||L),k=B&&B.mapping===el?B.image.height:null,q=x[y.type];y.precision!==null&&(g=a.getMaxPrecision(y.precision),g!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",g,"instead."));let U=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,W=U!==void 0?U.length:0,j=0;S.morphAttributes.position!==void 0&&(j=1),S.morphAttributes.normal!==void 0&&(j=2),S.morphAttributes.color!==void 0&&(j=3);let G,J,de,te;if(q){let cn=ni[q];G=cn.vertexShader,J=cn.fragmentShader}else G=y.vertexShader,J=y.fragmentShader,l.update(y),de=l.getVertexShaderID(y),te=l.getFragmentShaderID(y);let ce=n.getRenderTarget(),me=D.isInstancedMesh===!0,fe=D.isBatchedMesh===!0,ne=!!y.map,H=!!y.matcap,I=!!B,Z=!!y.aoMap,Q=!!y.lightMap,ee=!!y.bumpMap,ue=!!y.normalMap,_e=!!y.displacementMap,re=!!y.emissiveMap,F=!!y.metalnessMap,C=!!y.roughnessMap,K=y.anisotropy>0,se=y.clearcoat>0,he=y.dispersion>0,oe=y.iridescence>0,we=y.sheen>0,Me=y.transmission>0,Re=K&&!!y.anisotropyMap,Je=se&&!!y.clearcoatMap,ge=se&&!!y.clearcoatNormalMap,Pe=se&&!!y.clearcoatRoughnessMap,Ve=oe&&!!y.iridescenceMap,He=oe&&!!y.iridescenceThicknessMap,Ie=we&&!!y.sheenColorMap,$e=we&&!!y.sheenRoughnessMap,We=!!y.specularMap,ht=!!y.specularColorMap,X=!!y.specularIntensityMap,Te=Me&&!!y.transmissionMap,le=Me&&!!y.thicknessMap,pe=!!y.gradientMap,Ee=!!y.alphaMap,Ce=y.alphaTest>0,et=!!y.alphaHash,Et=!!y.extensions,ln=Vi;y.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(ln=n.toneMapping);let tt={shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:G,fragmentShader:J,defines:y.defines,customVertexShaderID:de,customFragmentShaderID:te,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:g,batching:fe,batchingColor:fe&&D._colorsTexture!==null,instancing:me,instancingColor:me&&D.instanceColor!==null,instancingMorph:me&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?n.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Wi,alphaToCoverage:!!y.alphaToCoverage,map:ne,matcap:H,envMap:I,envMapMode:I&&B.mapping,envMapCubeUVHeight:k,aoMap:Z,lightMap:Q,bumpMap:ee,normalMap:ue,displacementMap:f&&_e,emissiveMap:re,normalMapObjectSpace:ue&&y.normalMapType===v0,normalMapTangentSpace:ue&&y.normalMapType===Qf,metalnessMap:F,roughnessMap:C,anisotropy:K,anisotropyMap:Re,clearcoat:se,clearcoatMap:Je,clearcoatNormalMap:ge,clearcoatRoughnessMap:Pe,dispersion:he,iridescence:oe,iridescenceMap:Ve,iridescenceThicknessMap:He,sheen:we,sheenColorMap:Ie,sheenRoughnessMap:$e,specularMap:We,specularColorMap:ht,specularIntensityMap:X,transmission:Me,transmissionMap:Te,thicknessMap:le,gradientMap:pe,opaque:y.transparent===!1&&y.blending===ar&&y.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Ce,alphaHash:et,combine:y.combine,mapUv:ne&&p(y.map.channel),aoMapUv:Z&&p(y.aoMap.channel),lightMapUv:Q&&p(y.lightMap.channel),bumpMapUv:ee&&p(y.bumpMap.channel),normalMapUv:ue&&p(y.normalMap.channel),displacementMapUv:_e&&p(y.displacementMap.channel),emissiveMapUv:re&&p(y.emissiveMap.channel),metalnessMapUv:F&&p(y.metalnessMap.channel),roughnessMapUv:C&&p(y.roughnessMap.channel),anisotropyMapUv:Re&&p(y.anisotropyMap.channel),clearcoatMapUv:Je&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:He&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:$e&&p(y.sheenRoughnessMap.channel),specularMapUv:We&&p(y.specularMap.channel),specularColorMapUv:ht&&p(y.specularColorMap.channel),specularIntensityMapUv:X&&p(y.specularIntensityMap.channel),transmissionMapUv:Te&&p(y.transmissionMap.channel),thicknessMapUv:le&&p(y.thicknessMap.channel),alphaMapUv:Ee&&p(y.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(ue||K),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!S.attributes.uv&&(ne||Ee),fog:!!T,useFog:y.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:d,skinning:D.isSkinnedMesh===!0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:j,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:ln,decodeVideoTexture:ne&&y.map.isVideoTexture===!0&&st.getTransfer(y.map.colorSpace)===mt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===pn,flipSided:y.side===Xt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Et&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&y.extensions.multiDraw===!0||fe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return tt.vertexUv1s=c.has(1),tt.vertexUv2s=c.has(2),tt.vertexUv3s=c.has(3),c.clear(),tt}function _(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let O in y.defines)M.push(O),M.push(y.defines[O]);return y.isRawShaderMaterial===!1&&(v(M,y),b(M,y),M.push(n.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function v(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function b(y,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.alphaToCoverage&&o.enable(20),y.push(o.mask)}function P(y){let M=x[y.type],O;if(M){let z=ni[M];O=X0.clone(z.uniforms)}else O=y.uniforms;return O}function w(y,M){let O;for(let z=0,D=u.length;z<D;z++){let T=u[z];if(T.cacheKey===M){O=T,++O.usedTimes;break}}return O===void 0&&(O=new e1(n,M,y,r),u.push(O)),O}function E(y){if(--y.usedTimes===0){let M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function A(y){l.remove(y)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:P,acquireProgram:w,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:R}}function i1(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function a(s,o,l){n.get(s)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:a,dispose:r}}function a1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Rf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Pf(){let n=[],e=0,t=[],i=[],a=[];function r(){e=0,t.length=0,i.length=0,a.length=0}function s(h,d,f,g,x,p){let m=n[e];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:p},n[e]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=x,m.group=p),e++,m}function o(h,d,f,g,x,p){let m=s(h,d,f,g,x,p);f.transmission>0?i.push(m):f.transparent===!0?a.push(m):t.push(m)}function l(h,d,f,g,x,p){let m=s(h,d,f,g,x,p);f.transmission>0?i.unshift(m):f.transparent===!0?a.unshift(m):t.unshift(m)}function c(h,d){t.length>1&&t.sort(h||a1),i.length>1&&i.sort(d||Rf),a.length>1&&a.sort(d||Rf)}function u(){for(let h=e,d=n.length;h<d;h++){let f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:a,init:r,push:o,unshift:l,finish:u,sort:c}}function r1(){let n=new WeakMap;function e(i,a){let r=n.get(i),s;return r===void 0?(s=new Pf,n.set(i,[s])):a>=r.length?(s=new Pf,r.push(s)):s=r[a],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function s1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Ke};break;case"SpotLight":t={position:new V,direction:new V,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function o1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var l1=0;function c1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function u1(n){let e=new s1,t=o1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let a=new V,r=new Ne,s=new Ne;function o(c){let u=0,h=0,d=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,_=0,v=0,b=0,P=0,w=0,E=0;c.sort(c1);for(let R=0,y=c.length;R<y;R++){let M=c[R],O=M.color,z=M.intensity,D=M.distance,T=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)u+=O.r*z,h+=O.g*z,d+=O.b*z;else if(M.isLightProbe){for(let S=0;S<9;S++)i.probe[S].addScaledVector(M.sh.coefficients[S],z);E++}else if(M.isDirectionalLight){let S=e.get(M);if(S.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let L=M.shadow,B=t.get(M);B.shadowIntensity=L.intensity,B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize=L.mapSize,i.directionalShadow[f]=B,i.directionalShadowMap[f]=T,i.directionalShadowMatrix[f]=M.shadow.matrix,_++}i.directional[f]=S,f++}else if(M.isSpotLight){let S=e.get(M);S.position.setFromMatrixPosition(M.matrixWorld),S.color.copy(O).multiplyScalar(z),S.distance=D,S.coneCos=Math.cos(M.angle),S.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),S.decay=M.decay,i.spot[x]=S;let L=M.shadow;if(M.map&&(i.spotLightMap[P]=M.map,P++,L.updateMatrices(M),M.castShadow&&w++),i.spotLightMatrix[x]=L.matrix,M.castShadow){let B=t.get(M);B.shadowIntensity=L.intensity,B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize=L.mapSize,i.spotShadow[x]=B,i.spotShadowMap[x]=T,b++}x++}else if(M.isRectAreaLight){let S=e.get(M);S.color.copy(O).multiplyScalar(z),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),i.rectArea[p]=S,p++}else if(M.isPointLight){let S=e.get(M);if(S.color.copy(M.color).multiplyScalar(M.intensity),S.distance=M.distance,S.decay=M.decay,M.castShadow){let L=M.shadow,B=t.get(M);B.shadowIntensity=L.intensity,B.shadowBias=L.bias,B.shadowNormalBias=L.normalBias,B.shadowRadius=L.radius,B.shadowMapSize=L.mapSize,B.shadowCameraNear=L.camera.near,B.shadowCameraFar=L.camera.far,i.pointShadow[g]=B,i.pointShadowMap[g]=T,i.pointShadowMatrix[g]=M.shadow.matrix,v++}i.point[g]=S,g++}else if(M.isHemisphereLight){let S=e.get(M);S.skyColor.copy(M.color).multiplyScalar(z),S.groundColor.copy(M.groundColor).multiplyScalar(z),i.hemi[m]=S,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==p||A.hemiLength!==m||A.numDirectionalShadows!==_||A.numPointShadows!==v||A.numSpotShadows!==b||A.numSpotMaps!==P||A.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=b+P-w,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=E,A.directionalLength=f,A.pointLength=g,A.spotLength=x,A.rectAreaLength=p,A.hemiLength=m,A.numDirectionalShadows=_,A.numPointShadows=v,A.numSpotShadows=b,A.numSpotMaps=P,A.numLightProbes=E,i.version=l1++)}function l(c,u){let h=0,d=0,f=0,g=0,x=0,p=u.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let v=c[m];if(v.isDirectionalLight){let b=i.directional[h];b.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(p),h++}else if(v.isSpotLight){let b=i.spot[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(p),f++}else if(v.isRectAreaLight){let b=i.rectArea[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),s.identity(),r.copy(v.matrixWorld),r.premultiply(p),s.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),g++}else if(v.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(p),x++}}}return{setup:o,setupView:l,state:i}}function If(n){let e=new u1(n),t=[],i=[];function a(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function s(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:s}}function d1(n){let e=new WeakMap;function t(a,r=0){let s=e.get(a),o;return s===void 0?(o=new If(n),e.set(a,[o])):r>=s.length?(o=new If(n),s.push(o)):o=s[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Ru=class extends ga{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=x0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pu=class extends ga{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},h1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f1=`uniform sampler2D shadow_pass;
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
}`;function p1(n,e,t){let i=new hs,a=new ye,r=new ye,s=new ut,o=new Ru({depthPacking:y0}),l=new Pu,c={},u=t.maxTextureSize,h={[Hi]:Xt,[Xt]:Hi,[pn]:pn},d=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:h1,fragmentShader:f1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Rt;g.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xe(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kf;let m=this.type;this.render=function(w,E,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;let R=n.getRenderTarget(),y=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),O=n.state;O.setBlending(ki),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let z=m!==xi&&this.type===xi,D=m===xi&&this.type!==xi;for(let T=0,S=w.length;T<S;T++){let L=w[T],B=L.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;a.copy(B.mapSize);let k=B.getFrameExtents();if(a.multiply(k),r.copy(B.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(r.x=Math.floor(u/k.x),a.x=r.x*k.x,B.mapSize.x=r.x),a.y>u&&(r.y=Math.floor(u/k.y),a.y=r.y*k.y,B.mapSize.y=r.y)),B.map===null||z===!0||D===!0){let U=this.type!==xi?{minFilter:Un,magFilter:Un}:{};B.map!==null&&B.map.dispose(),B.map=new Mi(a.x,a.y,U),B.map.texture.name=L.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let q=B.getViewportCount();for(let U=0;U<q;U++){let W=B.getViewport(U);s.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),O.viewport(s),B.updateMatrices(L,U),i=B.getFrustum(),b(E,A,B.camera,L,this.type)}B.isPointLightShadow!==!0&&this.type===xi&&_(B,A),B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(R,y,M)};function _(w,E){let A=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Mi(a.x,a.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(E,null,A,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(E,null,A,f,x,null)}function v(w,E,A,R){let y=null,M=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(M!==void 0)y=M;else if(y=A.isPointLight===!0?l:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let O=y.uuid,z=E.uuid,D=c[O];D===void 0&&(D={},c[O]=D);let T=D[z];T===void 0&&(T=y.clone(),D[z]=T,E.addEventListener("dispose",P)),y=T}if(y.visible=E.visible,y.wireframe=E.wireframe,R===xi?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:h[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,A.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let O=n.properties.get(y);O.light=A}return y}function b(w,E,A,R,y){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===xi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let z=e.update(w),D=w.material;if(Array.isArray(D)){let T=z.groups;for(let S=0,L=T.length;S<L;S++){let B=T[S],k=D[B.materialIndex];if(k&&k.visible){let q=v(w,k,R,y);w.onBeforeShadow(n,w,E,A,z,q,B),n.renderBufferDirect(A,null,z,q,w,B),w.onAfterShadow(n,w,E,A,z,q,B)}}}else if(D.visible){let T=v(w,D,R,y);w.onBeforeShadow(n,w,E,A,z,T,null),n.renderBufferDirect(A,null,z,T,w,null),w.onAfterShadow(n,w,E,A,z,T,null)}}let O=w.children;for(let z=0,D=O.length;z<D;z++)b(O[z],E,A,R,y)}function P(w){w.target.removeEventListener("dispose",P);for(let A in c){let R=c[A],y=w.target.uuid;y in R&&(R[y].dispose(),delete R[y])}}}var m1={[Lc]:Dc,[Uc]:Fc,[Nc]:Oc,[lr]:zc,[Dc]:Lc,[Fc]:Uc,[Oc]:Nc,[zc]:lr};function g1(n){function e(){let X=!1,Te=new ut,le=null,pe=new ut(0,0,0,0);return{setMask:function(Ee){le!==Ee&&!X&&(n.colorMask(Ee,Ee,Ee,Ee),le=Ee)},setLocked:function(Ee){X=Ee},setClear:function(Ee,Ce,et,Et,ln){ln===!0&&(Ee*=Et,Ce*=Et,et*=Et),Te.set(Ee,Ce,et,Et),pe.equals(Te)===!1&&(n.clearColor(Ee,Ce,et,Et),pe.copy(Te))},reset:function(){X=!1,le=null,pe.set(-1,0,0,0)}}}function t(){let X=!1,Te=!1,le=null,pe=null,Ee=null;return{setReversed:function(Ce){Te=Ce},setTest:function(Ce){Ce?de(n.DEPTH_TEST):te(n.DEPTH_TEST)},setMask:function(Ce){le!==Ce&&!X&&(n.depthMask(Ce),le=Ce)},setFunc:function(Ce){if(Te&&(Ce=m1[Ce]),pe!==Ce){switch(Ce){case Lc:n.depthFunc(n.NEVER);break;case Dc:n.depthFunc(n.ALWAYS);break;case Uc:n.depthFunc(n.LESS);break;case lr:n.depthFunc(n.LEQUAL);break;case Nc:n.depthFunc(n.EQUAL);break;case zc:n.depthFunc(n.GEQUAL);break;case Fc:n.depthFunc(n.GREATER);break;case Oc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=Ce}},setLocked:function(Ce){X=Ce},setClear:function(Ce){Ee!==Ce&&(n.clearDepth(Ce),Ee=Ce)},reset:function(){X=!1,le=null,pe=null,Ee=null}}}function i(){let X=!1,Te=null,le=null,pe=null,Ee=null,Ce=null,et=null,Et=null,ln=null;return{setTest:function(tt){X||(tt?de(n.STENCIL_TEST):te(n.STENCIL_TEST))},setMask:function(tt){Te!==tt&&!X&&(n.stencilMask(tt),Te=tt)},setFunc:function(tt,cn,ci){(le!==tt||pe!==cn||Ee!==ci)&&(n.stencilFunc(tt,cn,ci),le=tt,pe=cn,Ee=ci)},setOp:function(tt,cn,ci){(Ce!==tt||et!==cn||Et!==ci)&&(n.stencilOp(tt,cn,ci),Ce=tt,et=cn,Et=ci)},setLocked:function(tt){X=tt},setClear:function(tt){ln!==tt&&(n.clearStencil(tt),ln=tt)},reset:function(){X=!1,Te=null,le=null,pe=null,Ee=null,Ce=null,et=null,Et=null,ln=null}}}let a=new e,r=new t,s=new i,o=new WeakMap,l=new WeakMap,c={},u={},h=new WeakMap,d=[],f=null,g=!1,x=null,p=null,m=null,_=null,v=null,b=null,P=null,w=new Ke(0,0,0),E=0,A=!1,R=null,y=null,M=null,O=null,z=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,S=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(S=parseFloat(/^WebGL (\d)/.exec(L)[1]),T=S>=1):L.indexOf("OpenGL ES")!==-1&&(S=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),T=S>=2);let B=null,k={},q=n.getParameter(n.SCISSOR_BOX),U=n.getParameter(n.VIEWPORT),W=new ut().fromArray(q),j=new ut().fromArray(U);function G(X,Te,le,pe){let Ee=new Uint8Array(4),Ce=n.createTexture();n.bindTexture(X,Ce),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let et=0;et<le;et++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(Te,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(Te+et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return Ce}let J={};J[n.TEXTURE_2D]=G(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=G(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=G(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=G(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),s.setClear(0),de(n.DEPTH_TEST),r.setFunc(lr),Q(!1),ee(zh),de(n.CULL_FACE),I(ki);function de(X){c[X]!==!0&&(n.enable(X),c[X]=!0)}function te(X){c[X]!==!1&&(n.disable(X),c[X]=!1)}function ce(X,Te){return u[X]!==Te?(n.bindFramebuffer(X,Te),u[X]=Te,X===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Te),X===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Te),!0):!1}function me(X,Te){let le=d,pe=!1;if(X){le=h.get(Te),le===void 0&&(le=[],h.set(Te,le));let Ee=X.textures;if(le.length!==Ee.length||le[0]!==n.COLOR_ATTACHMENT0){for(let Ce=0,et=Ee.length;Ce<et;Ce++)le[Ce]=n.COLOR_ATTACHMENT0+Ce;le.length=Ee.length,pe=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,pe=!0);pe&&n.drawBuffers(le)}function fe(X){return f!==X?(n.useProgram(X),f=X,!0):!1}let ne={[ca]:n.FUNC_ADD,[qm]:n.FUNC_SUBTRACT,[Xm]:n.FUNC_REVERSE_SUBTRACT};ne[jm]=n.MIN,ne[Ym]=n.MAX;let H={[Zm]:n.ZERO,[Jm]:n.ONE,[$m]:n.SRC_COLOR,[Pc]:n.SRC_ALPHA,[i0]:n.SRC_ALPHA_SATURATE,[t0]:n.DST_COLOR,[Qm]:n.DST_ALPHA,[Km]:n.ONE_MINUS_SRC_COLOR,[Ic]:n.ONE_MINUS_SRC_ALPHA,[n0]:n.ONE_MINUS_DST_COLOR,[e0]:n.ONE_MINUS_DST_ALPHA,[a0]:n.CONSTANT_COLOR,[r0]:n.ONE_MINUS_CONSTANT_COLOR,[s0]:n.CONSTANT_ALPHA,[o0]:n.ONE_MINUS_CONSTANT_ALPHA};function I(X,Te,le,pe,Ee,Ce,et,Et,ln,tt){if(X===ki){g===!0&&(te(n.BLEND),g=!1);return}if(g===!1&&(de(n.BLEND),g=!0),X!==Wm){if(X!==x||tt!==A){if((p!==ca||v!==ca)&&(n.blendEquation(n.FUNC_ADD),p=ca,v=ca),tt)switch(X){case ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fh:n.blendFunc(n.ONE,n.ONE);break;case Oh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fh:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Oh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Bh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}m=null,_=null,b=null,P=null,w.set(0,0,0),E=0,x=X,A=tt}return}Ee=Ee||Te,Ce=Ce||le,et=et||pe,(Te!==p||Ee!==v)&&(n.blendEquationSeparate(ne[Te],ne[Ee]),p=Te,v=Ee),(le!==m||pe!==_||Ce!==b||et!==P)&&(n.blendFuncSeparate(H[le],H[pe],H[Ce],H[et]),m=le,_=pe,b=Ce,P=et),(Et.equals(w)===!1||ln!==E)&&(n.blendColor(Et.r,Et.g,Et.b,ln),w.copy(Et),E=ln),x=X,A=!1}function Z(X,Te){X.side===pn?te(n.CULL_FACE):de(n.CULL_FACE);let le=X.side===Xt;Te&&(le=!le),Q(le),X.blending===ar&&X.transparent===!1?I(ki):I(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),r.setFunc(X.depthFunc),r.setTest(X.depthTest),r.setMask(X.depthWrite),a.setMask(X.colorWrite);let pe=X.stencilWrite;s.setTest(pe),pe&&(s.setMask(X.stencilWriteMask),s.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),s.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),_e(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):te(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(X){R!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),R=X)}function ee(X){X!==Hm?(de(n.CULL_FACE),X!==y&&(X===zh?n.cullFace(n.BACK):X===Gm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):te(n.CULL_FACE),y=X}function ue(X){X!==M&&(T&&n.lineWidth(X),M=X)}function _e(X,Te,le){X?(de(n.POLYGON_OFFSET_FILL),(O!==Te||z!==le)&&(n.polygonOffset(Te,le),O=Te,z=le)):te(n.POLYGON_OFFSET_FILL)}function re(X){X?de(n.SCISSOR_TEST):te(n.SCISSOR_TEST)}function F(X){X===void 0&&(X=n.TEXTURE0+D-1),B!==X&&(n.activeTexture(X),B=X)}function C(X,Te,le){le===void 0&&(B===null?le=n.TEXTURE0+D-1:le=B);let pe=k[le];pe===void 0&&(pe={type:void 0,texture:void 0},k[le]=pe),(pe.type!==X||pe.texture!==Te)&&(B!==le&&(n.activeTexture(le),B=le),n.bindTexture(X,Te||J[X]),pe.type=X,pe.texture=Te)}function K(){let X=k[B];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function se(){try{n.compressedTexImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function he(){try{n.compressedTexImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function oe(){try{n.texSubImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function we(){try{n.texSubImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Me(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Re(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Je(){try{n.texStorage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ge(){try{n.texStorage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pe(){try{n.texImage2D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ve(){try{n.texImage3D.apply(n,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function He(X){W.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),W.copy(X))}function Ie(X){j.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),j.copy(X))}function $e(X,Te){let le=l.get(Te);le===void 0&&(le=new WeakMap,l.set(Te,le));let pe=le.get(X);pe===void 0&&(pe=n.getUniformBlockIndex(Te,X.name),le.set(X,pe))}function We(X,Te){let pe=l.get(Te).get(X);o.get(Te)!==pe&&(n.uniformBlockBinding(Te,pe,X.__bindingPointIndex),o.set(Te,pe))}function ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},B=null,k={},u={},h=new WeakMap,d=[],f=null,g=!1,x=null,p=null,m=null,_=null,v=null,b=null,P=null,w=new Ke(0,0,0),E=0,A=!1,R=null,y=null,M=null,O=null,z=null,W.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),s.reset()}return{buffers:{color:a,depth:r,stencil:s},enable:de,disable:te,bindFramebuffer:ce,drawBuffers:me,useProgram:fe,setBlending:I,setMaterial:Z,setFlipSided:Q,setCullFace:ee,setLineWidth:ue,setPolygonOffset:_e,setScissorTest:re,activeTexture:F,bindTexture:C,unbindTexture:K,compressedTexImage2D:se,compressedTexImage3D:he,texImage2D:Pe,texImage3D:Ve,updateUBOMapping:$e,uniformBlockBinding:We,texStorage2D:Je,texStorage3D:ge,texSubImage2D:oe,texSubImage3D:we,compressedTexSubImage2D:Me,compressedTexSubImage3D:Re,scissor:He,viewport:Ie,reset:ht}}function Lf(n,e,t,i){let a=x1(i);switch(t){case Xf:return n*e;case Yf:return n*e;case Zf:return n*e*2;case Jf:return n*e/a.components*a.byteLength;case rd:return n*e/a.components*a.byteLength;case $f:return n*e*2/a.components*a.byteLength;case sd:return n*e*2/a.components*a.byteLength;case jf:return n*e*3/a.components*a.byteLength;case Zn:return n*e*4/a.components*a.byteLength;case od:return n*e*4/a.components*a.byteLength;case wo:case Eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ao:case To:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wc:case Xc:return Math.max(n,16)*Math.max(e,8)/4;case Gc:case qc:return Math.max(n,8)*Math.max(e,8)/2;case jc:case Yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $c:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case eu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case tu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case nu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case iu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case au:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ru:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case su:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ou:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case lu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case cu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Co:case uu:case du:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Kf:case hu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case fu:case pu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function x1(n){switch(n){case bi:case Gf:return{byteLength:1,components:1};case us:case Wf:case vs:return{byteLength:2,components:1};case id:case ad:return{byteLength:2,components:4};case ma:case nd:case vi:return{byteLength:4,components:1};case qf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function y1(n,e,t,i,a,r,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,C){return f?new OffscreenCanvas(F,C):No("canvas")}function x(F,C,K){let se=1,he=re(F);if((he.width>K||he.height>K)&&(se=K/Math.max(he.width,he.height)),se<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let oe=Math.floor(se*he.width),we=Math.floor(se*he.height);h===void 0&&(h=g(oe,we));let Me=C?g(oe,we):h;return Me.width=oe,Me.height=we,Me.getContext("2d").drawImage(F,0,0,oe,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+oe+"x"+we+")."),Me}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),F;return F}function p(F){return F.generateMipmaps&&F.minFilter!==Un&&F.minFilter!==Yn}function m(F){n.generateMipmap(F)}function _(F,C,K,se,he=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let oe=C;if(C===n.RED&&(K===n.FLOAT&&(oe=n.R32F),K===n.HALF_FLOAT&&(oe=n.R16F),K===n.UNSIGNED_BYTE&&(oe=n.R8)),C===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(oe=n.R8UI),K===n.UNSIGNED_SHORT&&(oe=n.R16UI),K===n.UNSIGNED_INT&&(oe=n.R32UI),K===n.BYTE&&(oe=n.R8I),K===n.SHORT&&(oe=n.R16I),K===n.INT&&(oe=n.R32I)),C===n.RG&&(K===n.FLOAT&&(oe=n.RG32F),K===n.HALF_FLOAT&&(oe=n.RG16F),K===n.UNSIGNED_BYTE&&(oe=n.RG8)),C===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(oe=n.RG8UI),K===n.UNSIGNED_SHORT&&(oe=n.RG16UI),K===n.UNSIGNED_INT&&(oe=n.RG32UI),K===n.BYTE&&(oe=n.RG8I),K===n.SHORT&&(oe=n.RG16I),K===n.INT&&(oe=n.RG32I)),C===n.RGB_INTEGER&&(K===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),K===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),K===n.UNSIGNED_INT&&(oe=n.RGB32UI),K===n.BYTE&&(oe=n.RGB8I),K===n.SHORT&&(oe=n.RGB16I),K===n.INT&&(oe=n.RGB32I)),C===n.RGBA_INTEGER&&(K===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),K===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),K===n.UNSIGNED_INT&&(oe=n.RGBA32UI),K===n.BYTE&&(oe=n.RGBA8I),K===n.SHORT&&(oe=n.RGBA16I),K===n.INT&&(oe=n.RGBA32I)),C===n.RGB&&K===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),C===n.RGBA){let we=he?Io:st.getTransfer(se);K===n.FLOAT&&(oe=n.RGBA32F),K===n.HALF_FLOAT&&(oe=n.RGBA16F),K===n.UNSIGNED_BYTE&&(oe=we===mt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function v(F,C){let K;return F?C===null||C===ma||C===dr?K=n.DEPTH24_STENCIL8:C===vi?K=n.DEPTH32F_STENCIL8:C===us&&(K=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ma||C===dr?K=n.DEPTH_COMPONENT24:C===vi?K=n.DEPTH_COMPONENT32F:C===us&&(K=n.DEPTH_COMPONENT16),K}function b(F,C){return p(F)===!0||F.isFramebufferTexture&&F.minFilter!==Un&&F.minFilter!==Yn?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function P(F){let C=F.target;C.removeEventListener("dispose",P),E(C),C.isVideoTexture&&u.delete(C)}function w(F){let C=F.target;C.removeEventListener("dispose",w),R(C)}function E(F){let C=i.get(F);if(C.__webglInit===void 0)return;let K=F.source,se=d.get(K);if(se){let he=se[C.__cacheKey];he.usedTimes--,he.usedTimes===0&&A(F),Object.keys(se).length===0&&d.delete(K)}i.remove(F)}function A(F){let C=i.get(F);n.deleteTexture(C.__webglTexture);let K=F.source,se=d.get(K);delete se[C.__cacheKey],s.memory.textures--}function R(F){let C=i.get(F);if(F.depthTexture&&F.depthTexture.dispose(),F.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(C.__webglFramebuffer[se]))for(let he=0;he<C.__webglFramebuffer[se].length;he++)n.deleteFramebuffer(C.__webglFramebuffer[se][he]);else n.deleteFramebuffer(C.__webglFramebuffer[se]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[se])}else{if(Array.isArray(C.__webglFramebuffer))for(let se=0;se<C.__webglFramebuffer.length;se++)n.deleteFramebuffer(C.__webglFramebuffer[se]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let se=0;se<C.__webglColorRenderbuffer.length;se++)C.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[se]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let K=F.textures;for(let se=0,he=K.length;se<he;se++){let oe=i.get(K[se]);oe.__webglTexture&&(n.deleteTexture(oe.__webglTexture),s.memory.textures--),i.remove(K[se])}i.remove(F)}let y=0;function M(){y=0}function O(){let F=y;return F>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+a.maxTextures),y+=1,F}function z(F){let C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function D(F,C){let K=i.get(F);if(F.isVideoTexture&&ue(F),F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){let se=F.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(K,F,C);return}}t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+C)}function T(F,C){let K=i.get(F);if(F.version>0&&K.__version!==F.version){j(K,F,C);return}t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+C)}function S(F,C){let K=i.get(F);if(F.version>0&&K.__version!==F.version){j(K,F,C);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+C)}function L(F,C){let K=i.get(F);if(F.version>0&&K.__version!==F.version){G(K,F,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+C)}let B={[Vc]:n.REPEAT,[ha]:n.CLAMP_TO_EDGE,[Hc]:n.MIRRORED_REPEAT},k={[Un]:n.NEAREST,[g0]:n.NEAREST_MIPMAP_NEAREST,[Ks]:n.NEAREST_MIPMAP_LINEAR,[Yn]:n.LINEAR,[Yl]:n.LINEAR_MIPMAP_NEAREST,[fa]:n.LINEAR_MIPMAP_LINEAR},q={[_0]:n.NEVER,[A0]:n.ALWAYS,[b0]:n.LESS,[ep]:n.LEQUAL,[M0]:n.EQUAL,[E0]:n.GEQUAL,[S0]:n.GREATER,[w0]:n.NOTEQUAL};function U(F,C){if(C.type===vi&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Yn||C.magFilter===Yl||C.magFilter===Ks||C.magFilter===fa||C.minFilter===Yn||C.minFilter===Yl||C.minFilter===Ks||C.minFilter===fa)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,B[C.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,B[C.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,B[C.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,k[C.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,k[C.minFilter]),C.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,q[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Un||C.minFilter!==Ks&&C.minFilter!==fa||C.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");n.texParameterf(F,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,a.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function W(F,C){let K=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",P));let se=C.source,he=d.get(se);he===void 0&&(he={},d.set(se,he));let oe=z(C);if(oe!==F.__cacheKey){he[oe]===void 0&&(he[oe]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,K=!0),he[oe].usedTimes++;let we=he[F.__cacheKey];we!==void 0&&(he[F.__cacheKey].usedTimes--,we.usedTimes===0&&A(C)),F.__cacheKey=oe,F.__webglTexture=he[oe].texture}return K}function j(F,C,K){let se=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(se=n.TEXTURE_3D);let he=W(F,C),oe=C.source;t.bindTexture(se,F.__webglTexture,n.TEXTURE0+K);let we=i.get(oe);if(oe.version!==we.__version||he===!0){t.activeTexture(n.TEXTURE0+K);let Me=st.getPrimaries(st.workingColorSpace),Re=C.colorSpace===Bi?null:st.getPrimaries(C.colorSpace),Je=C.colorSpace===Bi||Me===Re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let ge=x(C.image,!1,a.maxTextureSize);ge=_e(C,ge);let Pe=r.convert(C.format,C.colorSpace),Ve=r.convert(C.type),He=_(C.internalFormat,Pe,Ve,C.colorSpace,C.isVideoTexture);U(se,C);let Ie,$e=C.mipmaps,We=C.isVideoTexture!==!0,ht=we.__version===void 0||he===!0,X=oe.dataReady,Te=b(C,ge);if(C.isDepthTexture)He=v(C.format===hr,C.type),ht&&(We?t.texStorage2D(n.TEXTURE_2D,1,He,ge.width,ge.height):t.texImage2D(n.TEXTURE_2D,0,He,ge.width,ge.height,0,Pe,Ve,null));else if(C.isDataTexture)if($e.length>0){We&&ht&&t.texStorage2D(n.TEXTURE_2D,Te,He,$e[0].width,$e[0].height);for(let le=0,pe=$e.length;le<pe;le++)Ie=$e[le],We?X&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Ie.width,Ie.height,Pe,Ve,Ie.data):t.texImage2D(n.TEXTURE_2D,le,He,Ie.width,Ie.height,0,Pe,Ve,Ie.data);C.generateMipmaps=!1}else We?(ht&&t.texStorage2D(n.TEXTURE_2D,Te,He,ge.width,ge.height),X&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge.width,ge.height,Pe,Ve,ge.data)):t.texImage2D(n.TEXTURE_2D,0,He,ge.width,ge.height,0,Pe,Ve,ge.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){We&&ht&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,He,$e[0].width,$e[0].height,ge.depth);for(let le=0,pe=$e.length;le<pe;le++)if(Ie=$e[le],C.format!==Zn)if(Pe!==null)if(We){if(X)if(C.layerUpdates.size>0){let Ee=Lf(Ie.width,Ie.height,C.format,C.type);for(let Ce of C.layerUpdates){let et=Ie.data.subarray(Ce*Ee/Ie.data.BYTES_PER_ELEMENT,(Ce+1)*Ee/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,Ce,Ie.width,Ie.height,1,Pe,et,0,0)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Ie.width,Ie.height,ge.depth,Pe,Ie.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,He,Ie.width,Ie.height,ge.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?X&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,Ie.width,Ie.height,ge.depth,Pe,Ve,Ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,He,Ie.width,Ie.height,ge.depth,0,Pe,Ve,Ie.data)}else{We&&ht&&t.texStorage2D(n.TEXTURE_2D,Te,He,$e[0].width,$e[0].height);for(let le=0,pe=$e.length;le<pe;le++)Ie=$e[le],C.format!==Zn?Pe!==null?We?X&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,Ie.width,Ie.height,Pe,Ie.data):t.compressedTexImage2D(n.TEXTURE_2D,le,He,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?X&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Ie.width,Ie.height,Pe,Ve,Ie.data):t.texImage2D(n.TEXTURE_2D,le,He,Ie.width,Ie.height,0,Pe,Ve,Ie.data)}else if(C.isDataArrayTexture)if(We){if(ht&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,He,ge.width,ge.height,ge.depth),X)if(C.layerUpdates.size>0){let le=Lf(ge.width,ge.height,C.format,C.type);for(let pe of C.layerUpdates){let Ee=ge.data.subarray(pe*le/ge.data.BYTES_PER_ELEMENT,(pe+1)*le/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pe,ge.width,ge.height,1,Pe,Ve,Ee)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Pe,Ve,ge.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,He,ge.width,ge.height,ge.depth,0,Pe,Ve,ge.data);else if(C.isData3DTexture)We?(ht&&t.texStorage3D(n.TEXTURE_3D,Te,He,ge.width,ge.height,ge.depth),X&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Pe,Ve,ge.data)):t.texImage3D(n.TEXTURE_3D,0,He,ge.width,ge.height,ge.depth,0,Pe,Ve,ge.data);else if(C.isFramebufferTexture){if(ht)if(We)t.texStorage2D(n.TEXTURE_2D,Te,He,ge.width,ge.height);else{let le=ge.width,pe=ge.height;for(let Ee=0;Ee<Te;Ee++)t.texImage2D(n.TEXTURE_2D,Ee,He,le,pe,0,Pe,Ve,null),le>>=1,pe>>=1}}else if($e.length>0){if(We&&ht){let le=re($e[0]);t.texStorage2D(n.TEXTURE_2D,Te,He,le.width,le.height)}for(let le=0,pe=$e.length;le<pe;le++)Ie=$e[le],We?X&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Pe,Ve,Ie):t.texImage2D(n.TEXTURE_2D,le,He,Pe,Ve,Ie);C.generateMipmaps=!1}else if(We){if(ht){let le=re(ge);t.texStorage2D(n.TEXTURE_2D,Te,He,le.width,le.height)}X&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Pe,Ve,ge)}else t.texImage2D(n.TEXTURE_2D,0,He,Pe,Ve,ge);p(C)&&m(se),we.__version=oe.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function G(F,C,K){if(C.image.length!==6)return;let se=W(F,C),he=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+K);let oe=i.get(he);if(he.version!==oe.__version||se===!0){t.activeTexture(n.TEXTURE0+K);let we=st.getPrimaries(st.workingColorSpace),Me=C.colorSpace===Bi?null:st.getPrimaries(C.colorSpace),Re=C.colorSpace===Bi||we===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Je=C.isCompressedTexture||C.image[0].isCompressedTexture,ge=C.image[0]&&C.image[0].isDataTexture,Pe=[];for(let pe=0;pe<6;pe++)!Je&&!ge?Pe[pe]=x(C.image[pe],!0,a.maxCubemapSize):Pe[pe]=ge?C.image[pe].image:C.image[pe],Pe[pe]=_e(C,Pe[pe]);let Ve=Pe[0],He=r.convert(C.format,C.colorSpace),Ie=r.convert(C.type),$e=_(C.internalFormat,He,Ie,C.colorSpace),We=C.isVideoTexture!==!0,ht=oe.__version===void 0||se===!0,X=he.dataReady,Te=b(C,Ve);U(n.TEXTURE_CUBE_MAP,C);let le;if(Je){We&&ht&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,$e,Ve.width,Ve.height);for(let pe=0;pe<6;pe++){le=Pe[pe].mipmaps;for(let Ee=0;Ee<le.length;Ee++){let Ce=le[Ee];C.format!==Zn?He!==null?We?X&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ee,0,0,Ce.width,Ce.height,He,Ce.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ee,$e,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ee,0,0,Ce.width,Ce.height,He,Ie,Ce.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ee,$e,Ce.width,Ce.height,0,He,Ie,Ce.data)}}}else{if(le=C.mipmaps,We&&ht){le.length>0&&Te++;let pe=re(Pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,$e,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(ge){We?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Pe[pe].width,Pe[pe].height,He,Ie,Pe[pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,$e,Pe[pe].width,Pe[pe].height,0,He,Ie,Pe[pe].data);for(let Ee=0;Ee<le.length;Ee++){let et=le[Ee].image[pe].image;We?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ee+1,0,0,et.width,et.height,He,Ie,et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ee+1,$e,et.width,et.height,0,He,Ie,et.data)}}else{We?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,He,Ie,Pe[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,$e,He,Ie,Pe[pe]);for(let Ee=0;Ee<le.length;Ee++){let Ce=le[Ee];We?X&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ee+1,0,0,He,Ie,Ce.image[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ee+1,$e,He,Ie,Ce.image[pe])}}}p(C)&&m(n.TEXTURE_CUBE_MAP),oe.__version=he.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function J(F,C,K,se,he,oe){let we=r.convert(K.format,K.colorSpace),Me=r.convert(K.type),Re=_(K.internalFormat,we,Me,K.colorSpace);if(!i.get(C).__hasExternalTextures){let ge=Math.max(1,C.width>>oe),Pe=Math.max(1,C.height>>oe);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,oe,Re,ge,Pe,C.depth,0,we,Me,null):t.texImage2D(he,oe,Re,ge,Pe,0,we,Me,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),ee(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,he,i.get(K).__webglTexture,0,Q(C)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,he,i.get(K).__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(F,C,K){if(n.bindRenderbuffer(n.RENDERBUFFER,F),C.depthBuffer){let se=C.depthTexture,he=se&&se.isDepthTexture?se.type:null,oe=v(C.stencilBuffer,he),we=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=Q(C);ee(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me,oe,C.width,C.height):K?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me,oe,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,oe,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,F)}else{let se=C.textures;for(let he=0;he<se.length;he++){let oe=se[he],we=r.convert(oe.format,oe.colorSpace),Me=r.convert(oe.type),Re=_(oe.internalFormat,we,Me,oe.colorSpace),Je=Q(C);K&&ee(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Je,Re,C.width,C.height):ee(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Je,Re,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Re,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function te(F,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(C.depthTexture).__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),D(C.depthTexture,0);let se=i.get(C.depthTexture).__webglTexture,he=Q(C);if(C.depthTexture.format===rr)ee(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(C.depthTexture.format===hr)ee(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function ce(F){let C=i.get(F),K=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){let se=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),se){let he=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,se.removeEventListener("dispose",he)};se.addEventListener("dispose",he),C.__depthDisposeCallback=he}C.__boundDepthTexture=se}if(F.depthTexture&&!C.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");te(C.__webglFramebuffer,F)}else if(K){C.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[se]),C.__webglDepthbuffer[se]===void 0)C.__webglDepthbuffer[se]=n.createRenderbuffer(),de(C.__webglDepthbuffer[se],F,!1);else{let he=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=C.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,oe)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),de(C.__webglDepthbuffer,F,!1);else{let se=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function me(F,C,K){let se=i.get(F);C!==void 0&&J(se.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&ce(F)}function fe(F){let C=F.texture,K=i.get(F),se=i.get(C);F.addEventListener("dispose",w);let he=F.textures,oe=F.isWebGLCubeRenderTarget===!0,we=he.length>1;if(we||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=C.version,s.memory.textures++),oe){K.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(C.mipmaps&&C.mipmaps.length>0){K.__webglFramebuffer[Me]=[];for(let Re=0;Re<C.mipmaps.length;Re++)K.__webglFramebuffer[Me][Re]=n.createFramebuffer()}else K.__webglFramebuffer[Me]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){K.__webglFramebuffer=[];for(let Me=0;Me<C.mipmaps.length;Me++)K.__webglFramebuffer[Me]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(we)for(let Me=0,Re=he.length;Me<Re;Me++){let Je=i.get(he[Me]);Je.__webglTexture===void 0&&(Je.__webglTexture=n.createTexture(),s.memory.textures++)}if(F.samples>0&&ee(F)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Me=0;Me<he.length;Me++){let Re=he[Me];K.__webglColorRenderbuffer[Me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[Me]);let Je=r.convert(Re.format,Re.colorSpace),ge=r.convert(Re.type),Pe=_(Re.internalFormat,Je,ge,Re.colorSpace,F.isXRRenderTarget===!0),Ve=Q(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,Pe,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,K.__webglColorRenderbuffer[Me])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),de(K.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),U(n.TEXTURE_CUBE_MAP,C);for(let Me=0;Me<6;Me++)if(C.mipmaps&&C.mipmaps.length>0)for(let Re=0;Re<C.mipmaps.length;Re++)J(K.__webglFramebuffer[Me][Re],F,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Re);else J(K.__webglFramebuffer[Me],F,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);p(C)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let Me=0,Re=he.length;Me<Re;Me++){let Je=he[Me],ge=i.get(Je);t.bindTexture(n.TEXTURE_2D,ge.__webglTexture),U(n.TEXTURE_2D,Je),J(K.__webglFramebuffer,F,Je,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,0),p(Je)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let Me=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Me=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,se.__webglTexture),U(Me,C),C.mipmaps&&C.mipmaps.length>0)for(let Re=0;Re<C.mipmaps.length;Re++)J(K.__webglFramebuffer[Re],F,C,n.COLOR_ATTACHMENT0,Me,Re);else J(K.__webglFramebuffer,F,C,n.COLOR_ATTACHMENT0,Me,0);p(C)&&m(Me),t.unbindTexture()}F.depthBuffer&&ce(F)}function ne(F){let C=F.textures;for(let K=0,se=C.length;K<se;K++){let he=C[K];if(p(he)){let oe=F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,we=i.get(he).__webglTexture;t.bindTexture(oe,we),m(oe),t.unbindTexture()}}}let H=[],I=[];function Z(F){if(F.samples>0){if(ee(F)===!1){let C=F.textures,K=F.width,se=F.height,he=n.COLOR_BUFFER_BIT,oe=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(F),Me=C.length>1;if(Me)for(let Re=0;Re<C.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Re=0;Re<C.length;Re++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),Me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[Re]);let Je=i.get(C[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Je,0)}n.blitFramebuffer(0,0,K,se,0,0,K,se,he,n.NEAREST),l===!0&&(H.length=0,I.length=0,H.push(n.COLOR_ATTACHMENT0+Re),F.depthBuffer&&F.resolveDepthBuffer===!1&&(H.push(oe),I.push(oe),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,I)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,H))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Me)for(let Re=0;Re<C.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,we.__webglColorRenderbuffer[Re]);let Je=i.get(C[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,Je,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let C=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function Q(F){return Math.min(a.maxSamples,F.samples)}function ee(F){let C=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ue(F){let C=s.render.frame;u.get(F)!==C&&(u.set(F,C),F.update())}function _e(F,C){let K=F.colorSpace,se=F.format,he=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||K!==Wi&&K!==Bi&&(st.getTransfer(K)===mt?(se!==Zn||he!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),C}function re(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=M,this.setTexture2D=D,this.setTexture2DArray=T,this.setTexture3D=S,this.setTextureCube=L,this.rebindTextures=me,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=ne,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=J,this.useMultisampledRTT=ee}function v1(n,e){function t(i,a=Bi){let r,s=st.getTransfer(a);if(i===bi)return n.UNSIGNED_BYTE;if(i===id)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ad)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gf)return n.BYTE;if(i===Wf)return n.SHORT;if(i===us)return n.UNSIGNED_SHORT;if(i===nd)return n.INT;if(i===ma)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===vs)return n.HALF_FLOAT;if(i===Xf)return n.ALPHA;if(i===jf)return n.RGB;if(i===Zn)return n.RGBA;if(i===Yf)return n.LUMINANCE;if(i===Zf)return n.LUMINANCE_ALPHA;if(i===rr)return n.DEPTH_COMPONENT;if(i===hr)return n.DEPTH_STENCIL;if(i===Jf)return n.RED;if(i===rd)return n.RED_INTEGER;if(i===$f)return n.RG;if(i===sd)return n.RG_INTEGER;if(i===od)return n.RGBA_INTEGER;if(i===wo||i===Eo||i===Ao||i===To)if(s===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===To)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Gc||i===Wc||i===qc||i===Xc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jc||i===Yc||i===Zc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jc||i===Yc)return s===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Zc)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Jc||i===$c||i===Kc||i===Qc||i===eu||i===tu||i===nu||i===iu||i===au||i===ru||i===su||i===ou||i===lu||i===cu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Jc)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$c)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Kc)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qc)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===eu)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tu)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nu)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===iu)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===au)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ru)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===su)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ou)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lu)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===cu)return s===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Co||i===uu||i===du)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Co)return s===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===du)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kf||i===hu||i===fu||i===pu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Co)return r.COMPRESSED_RED_RGTC1_EXT;if(i===hu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===pu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===dr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Iu=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Mt=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},_1={type:"move"},os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let a=null,r=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(a=t.getPose(e.targetRaySpace,i),a===null&&r!==null&&(a=r),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_1)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Mt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},b1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M1=`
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

}`,Lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let a=new En,r=e.properties.get(a);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ai({vertexShader:b1,fragmentShader:M1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new An(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Du=class extends Gi{constructor(e,t){super();let i=this,a=null,r=1,s=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,x=new Lu,p=t.getContextAttributes(),m=null,_=null,v=[],b=[],P=new ye,w=null,E=new fn;E.layers.enable(1),E.viewport=new ut;let A=new fn;A.layers.enable(2),A.viewport=new ut;let R=[E,A],y=new Iu;y.layers.enable(1),y.layers.enable(2);let M=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let J=v[G];return J===void 0&&(J=new os,v[G]=J),J.getTargetRaySpace()},this.getControllerGrip=function(G){let J=v[G];return J===void 0&&(J=new os,v[G]=J),J.getGripSpace()},this.getHand=function(G){let J=v[G];return J===void 0&&(J=new os,v[G]=J),J.getHandSpace()};function z(G){let J=b.indexOf(G.inputSource);if(J===-1)return;let de=v[J];de!==void 0&&(de.update(G.inputSource,G.frame,c||s),de.dispatchEvent({type:G.type,data:G.inputSource}))}function D(){a.removeEventListener("select",z),a.removeEventListener("selectstart",z),a.removeEventListener("selectend",z),a.removeEventListener("squeeze",z),a.removeEventListener("squeezestart",z),a.removeEventListener("squeezeend",z),a.removeEventListener("end",D),a.removeEventListener("inputsourceschange",T);for(let G=0;G<v.length;G++){let J=b[G];J!==null&&(b[G]=null,v[G].disconnect(J))}M=null,O=null,x.reset(),e.setRenderTarget(m),f=null,d=null,h=null,a=null,_=null,j.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return a},this.setSession=async function(G){if(a=G,a!==null){if(m=e.getRenderTarget(),a.addEventListener("select",z),a.addEventListener("selectstart",z),a.addEventListener("selectend",z),a.addEventListener("squeeze",z),a.addEventListener("squeezestart",z),a.addEventListener("squeezeend",z),a.addEventListener("end",D),a.addEventListener("inputsourceschange",T),p.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(P),a.renderState.layers===void 0){let J={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(a,t,J),a.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Mi(f.framebufferWidth,f.framebufferHeight,{format:Zn,type:bi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let J=null,de=null,te=null;p.depth&&(te=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=p.stencil?hr:rr,de=p.stencil?dr:ma);let ce={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};h=new XRWebGLBinding(a,t),d=h.createProjectionLayer(ce),a.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Mi(d.textureWidth,d.textureHeight,{format:Zn,type:bi,depthTexture:new Go(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await a.requestReferenceSpace(o),j.setContext(a),j.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function T(G){for(let J=0;J<G.removed.length;J++){let de=G.removed[J],te=b.indexOf(de);te>=0&&(b[te]=null,v[te].disconnect(de))}for(let J=0;J<G.added.length;J++){let de=G.added[J],te=b.indexOf(de);if(te===-1){for(let me=0;me<v.length;me++)if(me>=b.length){b.push(de),te=me;break}else if(b[me]===null){b[me]=de,te=me;break}if(te===-1)break}let ce=v[te];ce&&ce.connect(de)}}let S=new V,L=new V;function B(G,J,de){S.setFromMatrixPosition(J.matrixWorld),L.setFromMatrixPosition(de.matrixWorld);let te=S.distanceTo(L),ce=J.projectionMatrix.elements,me=de.projectionMatrix.elements,fe=ce[14]/(ce[10]-1),ne=ce[14]/(ce[10]+1),H=(ce[9]+1)/ce[5],I=(ce[9]-1)/ce[5],Z=(ce[8]-1)/ce[0],Q=(me[8]+1)/me[0],ee=fe*Z,ue=fe*Q,_e=te/(-Z+Q),re=_e*-Z;if(J.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(re),G.translateZ(_e),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ce[10]===-1)G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let F=fe+_e,C=ne+_e,K=ee-re,se=ue+(te-re),he=H*ne/C*F,oe=I*ne/C*F;G.projectionMatrix.makePerspective(K,se,he,oe,F,C),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function k(G,J){J===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(J.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(a===null)return;let J=G.near,de=G.far;x.texture!==null&&(x.depthNear>0&&(J=x.depthNear),x.depthFar>0&&(de=x.depthFar)),y.near=A.near=E.near=J,y.far=A.far=E.far=de,(M!==y.near||O!==y.far)&&(a.updateRenderState({depthNear:y.near,depthFar:y.far}),M=y.near,O=y.far);let te=G.parent,ce=y.cameras;k(y,te);for(let me=0;me<ce.length;me++)k(ce[me],te);ce.length===2?B(y,E,A):y.projectionMatrix.copy(E.projectionMatrix),q(G,y,te)};function q(G,J,de){de===null?G.matrix.copy(J.matrixWorld):(G.matrix.copy(de.matrixWorld),G.matrix.invert(),G.matrix.multiply(J.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=gu*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let U=null;function W(G,J){if(u=J.getViewerPose(c||s),g=J,u!==null){let de=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let te=!1;de.length!==y.cameras.length&&(y.cameras.length=0,te=!0);for(let me=0;me<de.length;me++){let fe=de[me],ne=null;if(f!==null)ne=f.getViewport(fe);else{let I=h.getViewSubImage(d,fe);ne=I.viewport,me===0&&(e.setRenderTargetTextures(_,I.colorTexture,d.ignoreDepthValues?void 0:I.depthStencilTexture),e.setRenderTarget(_))}let H=R[me];H===void 0&&(H=new fn,H.layers.enable(me),H.viewport=new ut,R[me]=H),H.matrix.fromArray(fe.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(fe.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(ne.x,ne.y,ne.width,ne.height),me===0&&(y.matrix.copy(H.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),te===!0&&y.cameras.push(H)}let ce=a.enabledFeatures;if(ce&&ce.includes("depth-sensing")){let me=h.getDepthInformation(de[0]);me&&me.isValid&&me.texture&&x.init(e,me,a.renderState)}}for(let de=0;de<v.length;de++){let te=b[de],ce=v[de];te!==null&&ce!==void 0&&ce.update(te,J,c||s)}U&&U(G,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}let j=new ap;j.setAnimationLoop(W),this.setAnimationLoop=function(G){U=G},this.dispose=function(){}}},oa=new ii,S1=new Ne;function w1(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,ip(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function a(p,m,_,v,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(s(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,_,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Xt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Xt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let _=e.get(m),v=_.envMap,b=_.envMapRotation;v&&(p.envMap.value=v,oa.copy(b),oa.x*=-1,oa.y*=-1,oa.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(oa.y*=-1,oa.z*=-1),p.envMapRotation.value.setFromMatrix4(S1.makeRotationFromEuler(oa)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function s(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=v*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function E1(n,e,t,i){let a={},r={},s=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let b=v.program;i.uniformBlockBinding(_,b)}function c(_,v){let b=a[_.id];b===void 0&&(g(_),b=u(_),a[_.id]=b,_.addEventListener("dispose",p));let P=v.program;i.updateUBOMapping(_,P);let w=e.render.frame;r[_.id]!==w&&(d(_),r[_.id]=w)}function u(_){let v=h();_.__bindingPointIndex=v;let b=n.createBuffer(),P=_.__size,w=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,P,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,b),b}function h(){for(let _=0;_<o;_++)if(s.indexOf(_)===-1)return s.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let v=a[_.id],b=_.uniforms,P=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,E=b.length;w<E;w++){let A=Array.isArray(b[w])?b[w]:[b[w]];for(let R=0,y=A.length;R<y;R++){let M=A[R];if(f(M,w,R,P)===!0){let O=M.__offset,z=Array.isArray(M.value)?M.value:[M.value],D=0;for(let T=0;T<z.length;T++){let S=z[T],L=x(S);typeof S=="number"||typeof S=="boolean"?(M.__data[0]=S,n.bufferSubData(n.UNIFORM_BUFFER,O+D,M.__data)):S.isMatrix3?(M.__data[0]=S.elements[0],M.__data[1]=S.elements[1],M.__data[2]=S.elements[2],M.__data[3]=0,M.__data[4]=S.elements[3],M.__data[5]=S.elements[4],M.__data[6]=S.elements[5],M.__data[7]=0,M.__data[8]=S.elements[6],M.__data[9]=S.elements[7],M.__data[10]=S.elements[8],M.__data[11]=0):(S.toArray(M.__data,D),D+=L.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,M.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,v,b,P){let w=_.value,E=v+"_"+b;if(P[E]===void 0)return typeof w=="number"||typeof w=="boolean"?P[E]=w:P[E]=w.clone(),!0;{let A=P[E];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return P[E]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function g(_){let v=_.uniforms,b=0,P=16;for(let E=0,A=v.length;E<A;E++){let R=Array.isArray(v[E])?v[E]:[v[E]];for(let y=0,M=R.length;y<M;y++){let O=R[y],z=Array.isArray(O.value)?O.value:[O.value];for(let D=0,T=z.length;D<T;D++){let S=z[D],L=x(S),B=b%P,k=B%L.boundary,q=B+k;b+=k,q!==0&&P-q<L.storage&&(b+=P-q),O.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=b,b+=L.storage}}}let w=b%P;return w>0&&(b+=P-w),_.__size=b,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function p(_){let v=_.target;v.removeEventListener("dispose",p);let b=s.indexOf(v.__bindingPointIndex);s.splice(b,1),n.deleteBuffer(a[v.id]),delete a[v.id],delete r[v.id]}function m(){for(let _ in a)n.deleteBuffer(a[_]);s=[],a={},r={}}return{bind:l,update:c,dispose:m}}var Wo=class{constructor(e={}){let{canvas:t=C0(),context:i=null,depth:a=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=s;let f=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,m=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this.toneMapping=Vi,this.toneMappingExposure=1;let v=this,b=!1,P=0,w=0,E=null,A=-1,R=null,y=new ut,M=new ut,O=null,z=new Ke(0),D=0,T=t.width,S=t.height,L=1,B=null,k=null,q=new ut(0,0,T,S),U=new ut(0,0,T,S),W=!1,j=new hs,G=!1,J=!1,de=new Ne,te=new Ne,ce=new V,me=new ut,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function H(){return E===null?L:1}let I=i;function Z(N,Y){return t.getContext(N,Y)}try{let N={alpha:!0,depth:a,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),I===null){let Y="webgl2";if(I=Z(Y,N),I===null)throw Z(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let Q,ee,ue,_e,re,F,C,K,se,he,oe,we,Me,Re,Je,ge,Pe,Ve,He,Ie,$e,We,ht,X;function Te(){Q=new Vy(I),Q.init(),We=new v1(I,Q),ee=new Ny(I,Q,e,We),ue=new g1(I),ee.reverseDepthBuffer&&ue.buffers.depth.setReversed(!0),_e=new Wy(I),re=new i1,F=new y1(I,Q,ue,re,ee,We,_e),C=new Fy(v),K=new ky(v),se=new $0(I),ht=new Dy(I,se),he=new Hy(I,se,_e,ht),oe=new Xy(I,he,se,_e),He=new qy(I,ee,F),ge=new zy(re),we=new n1(v,C,K,Q,ee,ht,ge),Me=new w1(v,re),Re=new r1,Je=new d1(Q),Ve=new Ly(v,C,K,ue,oe,d,l),Pe=new p1(v,oe,ee),X=new E1(I,_e,ee,ue),Ie=new Uy(I,Q,_e),$e=new Gy(I,Q,_e),_e.programs=we.programs,v.capabilities=ee,v.extensions=Q,v.properties=re,v.renderLists=Re,v.shadowMap=Pe,v.state=ue,v.info=_e}Te();let le=new Du(v,I);this.xr=le,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let N=Q.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Q.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(N){N!==void 0&&(L=N,this.setSize(T,S,!1))},this.getSize=function(N){return N.set(T,S)},this.setSize=function(N,Y,ie=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=N,S=Y,t.width=Math.floor(N*L),t.height=Math.floor(Y*L),ie===!0&&(t.style.width=N+"px",t.style.height=Y+"px"),this.setViewport(0,0,N,Y)},this.getDrawingBufferSize=function(N){return N.set(T*L,S*L).floor()},this.setDrawingBufferSize=function(N,Y,ie){T=N,S=Y,L=ie,t.width=Math.floor(N*ie),t.height=Math.floor(Y*ie),this.setViewport(0,0,N,Y)},this.getCurrentViewport=function(N){return N.copy(y)},this.getViewport=function(N){return N.copy(q)},this.setViewport=function(N,Y,ie,ae){N.isVector4?q.set(N.x,N.y,N.z,N.w):q.set(N,Y,ie,ae),ue.viewport(y.copy(q).multiplyScalar(L).round())},this.getScissor=function(N){return N.copy(U)},this.setScissor=function(N,Y,ie,ae){N.isVector4?U.set(N.x,N.y,N.z,N.w):U.set(N,Y,ie,ae),ue.scissor(M.copy(U).multiplyScalar(L).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(N){ue.setScissorTest(W=N)},this.setOpaqueSort=function(N){B=N},this.setTransparentSort=function(N){k=N},this.getClearColor=function(N){return N.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor.apply(Ve,arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha.apply(Ve,arguments)},this.clear=function(N=!0,Y=!0,ie=!0){let ae=0;if(N){let $=!1;if(E!==null){let ve=E.texture.format;$=ve===od||ve===sd||ve===rd}if($){let ve=E.texture.type,Ae=ve===bi||ve===ma||ve===us||ve===dr||ve===id||ve===ad,Le=Ve.getClearColor(),De=Ve.getClearAlpha(),Be=Le.r,ke=Le.g,Ue=Le.b;Ae?(f[0]=Be,f[1]=ke,f[2]=Ue,f[3]=De,I.clearBufferuiv(I.COLOR,0,f)):(g[0]=Be,g[1]=ke,g[2]=Ue,g[3]=De,I.clearBufferiv(I.COLOR,0,g))}else ae|=I.COLOR_BUFFER_BIT}Y&&(ae|=I.DEPTH_BUFFER_BIT,I.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),ie&&(ae|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Re.dispose(),Je.dispose(),re.dispose(),C.dispose(),K.dispose(),oe.dispose(),ht.dispose(),X.dispose(),we.dispose(),le.dispose(),le.removeEventListener("sessionstart",Gd),le.removeEventListener("sessionend",Wd),Ki.stop()};function pe(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let N=_e.autoReset,Y=Pe.enabled,ie=Pe.autoUpdate,ae=Pe.needsUpdate,$=Pe.type;Te(),_e.autoReset=N,Pe.enabled=Y,Pe.autoUpdate=ie,Pe.needsUpdate=ae,Pe.type=$}function Ce(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function et(N){let Y=N.target;Y.removeEventListener("dispose",et),Et(Y)}function Et(N){ln(N),re.remove(N)}function ln(N){let Y=re.get(N).programs;Y!==void 0&&(Y.forEach(function(ie){we.releaseProgram(ie)}),N.isShaderMaterial&&we.releaseShaderCache(N))}this.renderBufferDirect=function(N,Y,ie,ae,$,ve){Y===null&&(Y=fe);let Ae=$.isMesh&&$.matrixWorld.determinant()<0,Le=pm(N,Y,ie,ae,$);ue.setMaterial(ae,Ae);let De=ie.index,Be=1;if(ae.wireframe===!0){if(De=he.getWireframeAttribute(ie),De===void 0)return;Be=2}let ke=ie.drawRange,Ue=ie.attributes.position,ct=ke.start*Be,ft=(ke.start+ke.count)*Be;ve!==null&&(ct=Math.max(ct,ve.start*Be),ft=Math.min(ft,(ve.start+ve.count)*Be)),De!==null?(ct=Math.max(ct,0),ft=Math.min(ft,De.count)):Ue!=null&&(ct=Math.max(ct,0),ft=Math.min(ft,Ue.count));let _t=ft-ct;if(_t<0||_t===1/0)return;ht.setup($,ae,Le,ie,De);let bn,nt=Ie;if(De!==null&&(bn=se.get(De),nt=$e,nt.setIndex(bn)),$.isMesh)ae.wireframe===!0?(ue.setLineWidth(ae.wireframeLinewidth*H()),nt.setMode(I.LINES)):nt.setMode(I.TRIANGLES);else if($.isLine){let ze=ae.linewidth;ze===void 0&&(ze=1),ue.setLineWidth(ze*H()),$.isLineSegments?nt.setMode(I.LINES):$.isLineLoop?nt.setMode(I.LINE_LOOP):nt.setMode(I.LINE_STRIP)}else $.isPoints?nt.setMode(I.POINTS):$.isSprite&&nt.setMode(I.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)nt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))nt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let ze=$._multiDrawStarts,zt=$._multiDrawCounts,it=$._multiDrawCount,Gn=De?se.get(De).bytesPerElement:1,Ua=re.get(ae).currentProgram.getUniforms();for(let Mn=0;Mn<it;Mn++)Ua.setValue(I,"_gl_DrawID",Mn),nt.render(ze[Mn]/Gn,zt[Mn])}else if($.isInstancedMesh)nt.renderInstances(ct,_t,$.count);else if(ie.isInstancedBufferGeometry){let ze=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,zt=Math.min(ie.instanceCount,ze);nt.renderInstances(ct,_t,zt)}else nt.render(ct,_t)};function tt(N,Y,ie){N.transparent===!0&&N.side===pn&&N.forceSinglePass===!1?(N.side=Xt,N.needsUpdate=!0,Os(N,Y,ie),N.side=Hi,N.needsUpdate=!0,Os(N,Y,ie),N.side=pn):Os(N,Y,ie)}this.compile=function(N,Y,ie=null){ie===null&&(ie=N),p=Je.get(ie),p.init(Y),_.push(p),ie.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),N!==ie&&N.traverseVisible(function($){$.isLight&&$.layers.test(Y.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights();let ae=new Set;return N.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let ve=$.material;if(ve)if(Array.isArray(ve))for(let Ae=0;Ae<ve.length;Ae++){let Le=ve[Ae];tt(Le,ie,$),ae.add(Le)}else tt(ve,ie,$),ae.add(ve)}),_.pop(),p=null,ae},this.compileAsync=function(N,Y,ie=null){let ae=this.compile(N,Y,ie);return new Promise($=>{function ve(){if(ae.forEach(function(Ae){re.get(Ae).currentProgram.isReady()&&ae.delete(Ae)}),ae.size===0){$(N);return}setTimeout(ve,10)}Q.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let cn=null;function ci(N){cn&&cn(N)}function Gd(){Ki.stop()}function Wd(){Ki.start()}let Ki=new ap;Ki.setAnimationLoop(ci),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(N){cn=N,le.setAnimationLoop(N),N===null?Ki.stop():Ki.start()},le.addEventListener("sessionstart",Gd),le.addEventListener("sessionend",Wd),this.render=function(N,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(Y),Y=le.getCamera()),N.isScene===!0&&N.onBeforeRender(v,N,Y,E),p=Je.get(N,_.length),p.init(Y),_.push(p),te.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),j.setFromProjectionMatrix(te),J=this.localClippingEnabled,G=ge.init(this.clippingPlanes,J),x=Re.get(N,m.length),x.init(),m.push(x),le.enabled===!0&&le.isPresenting===!0){let ve=v.xr.getDepthSensingMesh();ve!==null&&El(ve,Y,-1/0,v.sortObjects)}El(N,Y,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(B,k),ne=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,ne&&Ve.addToRenderList(x,N),this.info.render.frame++,G===!0&&ge.beginShadows();let ie=p.state.shadowsArray;Pe.render(ie,N,Y),G===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=x.opaque,$=x.transmissive;if(p.setupLights(),Y.isArrayCamera){let ve=Y.cameras;if($.length>0)for(let Ae=0,Le=ve.length;Ae<Le;Ae++){let De=ve[Ae];Xd(ae,$,N,De)}ne&&Ve.render(N);for(let Ae=0,Le=ve.length;Ae<Le;Ae++){let De=ve[Ae];qd(x,N,De,De.viewport)}}else $.length>0&&Xd(ae,$,N,Y),ne&&Ve.render(N),qd(x,N,Y);E!==null&&(F.updateMultisampleRenderTarget(E),F.updateRenderTargetMipmap(E)),N.isScene===!0&&N.onAfterRender(v,N,Y),ht.resetDefaultState(),A=-1,R=null,_.pop(),_.length>0?(p=_[_.length-1],G===!0&&ge.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?x=m[m.length-1]:x=null};function El(N,Y,ie,ae){if(N.visible===!1)return;if(N.layers.test(Y.layers)){if(N.isGroup)ie=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(Y);else if(N.isLight)p.pushLight(N),N.castShadow&&p.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||j.intersectsSprite(N)){ae&&me.setFromMatrixPosition(N.matrixWorld).applyMatrix4(te);let Ae=oe.update(N),Le=N.material;Le.visible&&x.push(N,Ae,Le,ie,me.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||j.intersectsObject(N))){let Ae=oe.update(N),Le=N.material;if(ae&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),me.copy(N.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),me.copy(Ae.boundingSphere.center)),me.applyMatrix4(N.matrixWorld).applyMatrix4(te)),Array.isArray(Le)){let De=Ae.groups;for(let Be=0,ke=De.length;Be<ke;Be++){let Ue=De[Be],ct=Le[Ue.materialIndex];ct&&ct.visible&&x.push(N,Ae,ct,ie,me.z,Ue)}}else Le.visible&&x.push(N,Ae,Le,ie,me.z,null)}}let ve=N.children;for(let Ae=0,Le=ve.length;Ae<Le;Ae++)El(ve[Ae],Y,ie,ae)}function qd(N,Y,ie,ae){let $=N.opaque,ve=N.transmissive,Ae=N.transparent;p.setupLightsView(ie),G===!0&&ge.setGlobalState(v.clippingPlanes,ie),ae&&ue.viewport(y.copy(ae)),$.length>0&&Fs($,Y,ie),ve.length>0&&Fs(ve,Y,ie),Ae.length>0&&Fs(Ae,Y,ie),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Xd(N,Y,ie,ae){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ae.id]===void 0&&(p.state.transmissionRenderTarget[ae.id]=new Mi(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?vs:bi,minFilter:fa,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let ve=p.state.transmissionRenderTarget[ae.id],Ae=ae.viewport||y;ve.setSize(Ae.z,Ae.w);let Le=v.getRenderTarget();v.setRenderTarget(ve),v.getClearColor(z),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear(),ne&&Ve.render(ie);let De=v.toneMapping;v.toneMapping=Vi;let Be=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),p.setupLightsView(ae),G===!0&&ge.setGlobalState(v.clippingPlanes,ae),Fs(N,ie,ae),F.updateMultisampleRenderTarget(ve),F.updateRenderTargetMipmap(ve),Q.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Ue=0,ct=Y.length;Ue<ct;Ue++){let ft=Y[Ue],_t=ft.object,bn=ft.geometry,nt=ft.material,ze=ft.group;if(nt.side===pn&&_t.layers.test(ae.layers)){let zt=nt.side;nt.side=Xt,nt.needsUpdate=!0,jd(_t,ie,ae,bn,nt,ze),nt.side=zt,nt.needsUpdate=!0,ke=!0}}ke===!0&&(F.updateMultisampleRenderTarget(ve),F.updateRenderTargetMipmap(ve))}v.setRenderTarget(Le),v.setClearColor(z,D),Be!==void 0&&(ae.viewport=Be),v.toneMapping=De}function Fs(N,Y,ie){let ae=Y.isScene===!0?Y.overrideMaterial:null;for(let $=0,ve=N.length;$<ve;$++){let Ae=N[$],Le=Ae.object,De=Ae.geometry,Be=ae===null?Ae.material:ae,ke=Ae.group;Le.layers.test(ie.layers)&&jd(Le,Y,ie,De,Be,ke)}}function jd(N,Y,ie,ae,$,ve){N.onBeforeRender(v,Y,ie,ae,$,ve),N.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),$.onBeforeRender(v,Y,ie,ae,N,ve),$.transparent===!0&&$.side===pn&&$.forceSinglePass===!1?($.side=Xt,$.needsUpdate=!0,v.renderBufferDirect(ie,Y,ae,$,N,ve),$.side=Hi,$.needsUpdate=!0,v.renderBufferDirect(ie,Y,ae,$,N,ve),$.side=pn):v.renderBufferDirect(ie,Y,ae,$,N,ve),N.onAfterRender(v,Y,ie,ae,$,ve)}function Os(N,Y,ie){Y.isScene!==!0&&(Y=fe);let ae=re.get(N),$=p.state.lights,ve=p.state.shadowsArray,Ae=$.state.version,Le=we.getParameters(N,$.state,ve,Y,ie),De=we.getProgramCacheKey(Le),Be=ae.programs;ae.environment=N.isMeshStandardMaterial?Y.environment:null,ae.fog=Y.fog,ae.envMap=(N.isMeshStandardMaterial?K:C).get(N.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&N.envMap===null?Y.environmentRotation:N.envMapRotation,Be===void 0&&(N.addEventListener("dispose",et),Be=new Map,ae.programs=Be);let ke=Be.get(De);if(ke!==void 0){if(ae.currentProgram===ke&&ae.lightsStateVersion===Ae)return Zd(N,Le),ke}else Le.uniforms=we.getUniforms(N),N.onBeforeCompile(Le,v),ke=we.acquireProgram(Le,De),Be.set(De,ke),ae.uniforms=Le.uniforms;let Ue=ae.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ue.clippingPlanes=ge.uniform),Zd(N,Le),ae.needsLights=gm(N),ae.lightsStateVersion=Ae,ae.needsLights&&(Ue.ambientLightColor.value=$.state.ambient,Ue.lightProbe.value=$.state.probe,Ue.directionalLights.value=$.state.directional,Ue.directionalLightShadows.value=$.state.directionalShadow,Ue.spotLights.value=$.state.spot,Ue.spotLightShadows.value=$.state.spotShadow,Ue.rectAreaLights.value=$.state.rectArea,Ue.ltc_1.value=$.state.rectAreaLTC1,Ue.ltc_2.value=$.state.rectAreaLTC2,Ue.pointLights.value=$.state.point,Ue.pointLightShadows.value=$.state.pointShadow,Ue.hemisphereLights.value=$.state.hemi,Ue.directionalShadowMap.value=$.state.directionalShadowMap,Ue.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ue.spotShadowMap.value=$.state.spotShadowMap,Ue.spotLightMatrix.value=$.state.spotLightMatrix,Ue.spotLightMap.value=$.state.spotLightMap,Ue.pointShadowMap.value=$.state.pointShadowMap,Ue.pointShadowMatrix.value=$.state.pointShadowMatrix),ae.currentProgram=ke,ae.uniformsList=null,ke}function Yd(N){if(N.uniformsList===null){let Y=N.currentProgram.getUniforms();N.uniformsList=or.seqWithValue(Y.seq,N.uniforms)}return N.uniformsList}function Zd(N,Y){let ie=re.get(N);ie.outputColorSpace=Y.outputColorSpace,ie.batching=Y.batching,ie.batchingColor=Y.batchingColor,ie.instancing=Y.instancing,ie.instancingColor=Y.instancingColor,ie.instancingMorph=Y.instancingMorph,ie.skinning=Y.skinning,ie.morphTargets=Y.morphTargets,ie.morphNormals=Y.morphNormals,ie.morphColors=Y.morphColors,ie.morphTargetsCount=Y.morphTargetsCount,ie.numClippingPlanes=Y.numClippingPlanes,ie.numIntersection=Y.numClipIntersection,ie.vertexAlphas=Y.vertexAlphas,ie.vertexTangents=Y.vertexTangents,ie.toneMapping=Y.toneMapping}function pm(N,Y,ie,ae,$){Y.isScene!==!0&&(Y=fe),F.resetTextureUnits();let ve=Y.fog,Ae=ae.isMeshStandardMaterial?Y.environment:null,Le=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Wi,De=(ae.isMeshStandardMaterial?K:C).get(ae.envMap||Ae),Be=ae.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,ke=!!ie.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Ue=!!ie.morphAttributes.position,ct=!!ie.morphAttributes.normal,ft=!!ie.morphAttributes.color,_t=Vi;ae.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(_t=v.toneMapping);let bn=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,nt=bn!==void 0?bn.length:0,ze=re.get(ae),zt=p.state.lights;if(G===!0&&(J===!0||N!==R)){let Pn=N===R&&ae.id===A;ge.setState(ae,N,Pn)}let it=!1;ae.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==zt.state.version||ze.outputColorSpace!==Le||$.isBatchedMesh&&ze.batching===!1||!$.isBatchedMesh&&ze.batching===!0||$.isBatchedMesh&&ze.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&ze.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&ze.instancing===!1||!$.isInstancedMesh&&ze.instancing===!0||$.isSkinnedMesh&&ze.skinning===!1||!$.isSkinnedMesh&&ze.skinning===!0||$.isInstancedMesh&&ze.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ze.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ze.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ze.instancingMorph===!1&&$.morphTexture!==null||ze.envMap!==De||ae.fog===!0&&ze.fog!==ve||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ge.numPlanes||ze.numIntersection!==ge.numIntersection)||ze.vertexAlphas!==Be||ze.vertexTangents!==ke||ze.morphTargets!==Ue||ze.morphNormals!==ct||ze.morphColors!==ft||ze.toneMapping!==_t||ze.morphTargetsCount!==nt)&&(it=!0):(it=!0,ze.__version=ae.version);let Gn=ze.currentProgram;it===!0&&(Gn=Os(ae,Y,$));let Ua=!1,Mn=!1,Al=!1,bt=Gn.getUniforms(),Ci=ze.uniforms;if(ue.useProgram(Gn.program)&&(Ua=!0,Mn=!0,Al=!0),ae.id!==A&&(A=ae.id,Mn=!0),Ua||R!==N){ee.reverseDepthBuffer?(de.copy(N.projectionMatrix),P0(de),I0(de),bt.setValue(I,"projectionMatrix",de)):bt.setValue(I,"projectionMatrix",N.projectionMatrix),bt.setValue(I,"viewMatrix",N.matrixWorldInverse);let Pn=bt.map.cameraPosition;Pn!==void 0&&Pn.setValue(I,ce.setFromMatrixPosition(N.matrixWorld)),ee.logarithmicDepthBuffer&&bt.setValue(I,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&bt.setValue(I,"isOrthographic",N.isOrthographicCamera===!0),R!==N&&(R=N,Mn=!0,Al=!0)}if($.isSkinnedMesh){bt.setOptional(I,$,"bindMatrix"),bt.setOptional(I,$,"bindMatrixInverse");let Pn=$.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),bt.setValue(I,"boneTexture",Pn.boneTexture,F))}$.isBatchedMesh&&(bt.setOptional(I,$,"batchingTexture"),bt.setValue(I,"batchingTexture",$._matricesTexture,F),bt.setOptional(I,$,"batchingIdTexture"),bt.setValue(I,"batchingIdTexture",$._indirectTexture,F),bt.setOptional(I,$,"batchingColorTexture"),$._colorsTexture!==null&&bt.setValue(I,"batchingColorTexture",$._colorsTexture,F));let Tl=ie.morphAttributes;if((Tl.position!==void 0||Tl.normal!==void 0||Tl.color!==void 0)&&He.update($,ie,Gn),(Mn||ze.receiveShadow!==$.receiveShadow)&&(ze.receiveShadow=$.receiveShadow,bt.setValue(I,"receiveShadow",$.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(Ci.envMap.value=De,Ci.flipEnvMap.value=De.isCubeTexture&&De.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&Y.environment!==null&&(Ci.envMapIntensity.value=Y.environmentIntensity),Mn&&(bt.setValue(I,"toneMappingExposure",v.toneMappingExposure),ze.needsLights&&mm(Ci,Al),ve&&ae.fog===!0&&Me.refreshFogUniforms(Ci,ve),Me.refreshMaterialUniforms(Ci,ae,L,S,p.state.transmissionRenderTarget[N.id]),or.upload(I,Yd(ze),Ci,F)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(or.upload(I,Yd(ze),Ci,F),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&bt.setValue(I,"center",$.center),bt.setValue(I,"modelViewMatrix",$.modelViewMatrix),bt.setValue(I,"normalMatrix",$.normalMatrix),bt.setValue(I,"modelMatrix",$.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let Pn=ae.uniformsGroups;for(let Cl=0,xm=Pn.length;Cl<xm;Cl++){let Jd=Pn[Cl];X.update(Jd,Gn),X.bind(Jd,Gn)}}return Gn}function mm(N,Y){N.ambientLightColor.needsUpdate=Y,N.lightProbe.needsUpdate=Y,N.directionalLights.needsUpdate=Y,N.directionalLightShadows.needsUpdate=Y,N.pointLights.needsUpdate=Y,N.pointLightShadows.needsUpdate=Y,N.spotLights.needsUpdate=Y,N.spotLightShadows.needsUpdate=Y,N.rectAreaLights.needsUpdate=Y,N.hemisphereLights.needsUpdate=Y}function gm(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(N,Y,ie){re.get(N.texture).__webglTexture=Y,re.get(N.depthTexture).__webglTexture=ie;let ae=re.get(N);ae.__hasExternalTextures=!0,ae.__autoAllocateDepthBuffer=ie===void 0,ae.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ae.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,Y){let ie=re.get(N);ie.__webglFramebuffer=Y,ie.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(N,Y=0,ie=0){E=N,P=Y,w=ie;let ae=!0,$=null,ve=!1,Ae=!1;if(N){let De=re.get(N);if(De.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(I.FRAMEBUFFER,null),ae=!1;else if(De.__webglFramebuffer===void 0)F.setupRenderTarget(N);else if(De.__hasExternalTextures)F.rebindTextures(N,re.get(N.texture).__webglTexture,re.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Ue=N.depthTexture;if(De.__boundDepthTexture!==Ue){if(Ue!==null&&re.has(Ue)&&(N.width!==Ue.image.width||N.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(N)}}let Be=N.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ae=!0);let ke=re.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(ke[Y])?$=ke[Y][ie]:$=ke[Y],ve=!0):N.samples>0&&F.useMultisampledRTT(N)===!1?$=re.get(N).__webglMultisampledFramebuffer:Array.isArray(ke)?$=ke[ie]:$=ke,y.copy(N.viewport),M.copy(N.scissor),O=N.scissorTest}else y.copy(q).multiplyScalar(L).floor(),M.copy(U).multiplyScalar(L).floor(),O=W;if(ue.bindFramebuffer(I.FRAMEBUFFER,$)&&ae&&ue.drawBuffers(N,$),ue.viewport(y),ue.scissor(M),ue.setScissorTest(O),ve){let De=re.get(N.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+Y,De.__webglTexture,ie)}else if(Ae){let De=re.get(N.texture),Be=Y||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,De.__webglTexture,ie||0,Be)}A=-1},this.readRenderTargetPixels=function(N,Y,ie,ae,$,ve,Ae){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=re.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le){ue.bindFramebuffer(I.FRAMEBUFFER,Le);try{let De=N.texture,Be=De.format,ke=De.type;if(!ee.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=N.width-ae&&ie>=0&&ie<=N.height-$&&I.readPixels(Y,ie,ae,$,We.convert(Be),We.convert(ke),ve)}finally{let De=E!==null?re.get(E).__webglFramebuffer:null;ue.bindFramebuffer(I.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(N,Y,ie,ae,$,ve,Ae){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=re.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le){let De=N.texture,Be=De.format,ke=De.type;if(!ee.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Y>=0&&Y<=N.width-ae&&ie>=0&&ie<=N.height-$){ue.bindFramebuffer(I.FRAMEBUFFER,Le);let Ue=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ue),I.bufferData(I.PIXEL_PACK_BUFFER,ve.byteLength,I.STREAM_READ),I.readPixels(Y,ie,ae,$,We.convert(Be),We.convert(ke),0);let ct=E!==null?re.get(E).__webglFramebuffer:null;ue.bindFramebuffer(I.FRAMEBUFFER,ct);let ft=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await R0(I,ft,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ue),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ve),I.deleteBuffer(Ue),I.deleteSync(ft),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,Y=null,ie=0){N.isTexture!==!0&&(Ro("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Y=arguments[0]||null,N=arguments[1]);let ae=Math.pow(2,-ie),$=Math.floor(N.image.width*ae),ve=Math.floor(N.image.height*ae),Ae=Y!==null?Y.x:0,Le=Y!==null?Y.y:0;F.setTexture2D(N,0),I.copyTexSubImage2D(I.TEXTURE_2D,ie,0,0,Ae,Le,$,ve),ue.unbindTexture()},this.copyTextureToTexture=function(N,Y,ie=null,ae=null,$=0){N.isTexture!==!0&&(Ro("WebGLRenderer: copyTextureToTexture function signature has changed."),ae=arguments[0]||null,N=arguments[1],Y=arguments[2],$=arguments[3]||0,ie=null);let ve,Ae,Le,De,Be,ke;ie!==null?(ve=ie.max.x-ie.min.x,Ae=ie.max.y-ie.min.y,Le=ie.min.x,De=ie.min.y):(ve=N.image.width,Ae=N.image.height,Le=0,De=0),ae!==null?(Be=ae.x,ke=ae.y):(Be=0,ke=0);let Ue=We.convert(Y.format),ct=We.convert(Y.type);F.setTexture2D(Y,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,Y.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,Y.unpackAlignment);let ft=I.getParameter(I.UNPACK_ROW_LENGTH),_t=I.getParameter(I.UNPACK_IMAGE_HEIGHT),bn=I.getParameter(I.UNPACK_SKIP_PIXELS),nt=I.getParameter(I.UNPACK_SKIP_ROWS),ze=I.getParameter(I.UNPACK_SKIP_IMAGES),zt=N.isCompressedTexture?N.mipmaps[$]:N.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,zt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,zt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Le),I.pixelStorei(I.UNPACK_SKIP_ROWS,De),N.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,$,Be,ke,ve,Ae,Ue,ct,zt.data):N.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,$,Be,ke,zt.width,zt.height,Ue,zt.data):I.texSubImage2D(I.TEXTURE_2D,$,Be,ke,ve,Ae,Ue,ct,zt),I.pixelStorei(I.UNPACK_ROW_LENGTH,ft),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,_t),I.pixelStorei(I.UNPACK_SKIP_PIXELS,bn),I.pixelStorei(I.UNPACK_SKIP_ROWS,nt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ze),$===0&&Y.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),ue.unbindTexture()},this.copyTextureToTexture3D=function(N,Y,ie=null,ae=null,$=0){N.isTexture!==!0&&(Ro("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ie=arguments[0]||null,ae=arguments[1]||null,N=arguments[2],Y=arguments[3],$=arguments[4]||0);let ve,Ae,Le,De,Be,ke,Ue,ct,ft,_t=N.isCompressedTexture?N.mipmaps[$]:N.image;ie!==null?(ve=ie.max.x-ie.min.x,Ae=ie.max.y-ie.min.y,Le=ie.max.z-ie.min.z,De=ie.min.x,Be=ie.min.y,ke=ie.min.z):(ve=_t.width,Ae=_t.height,Le=_t.depth,De=0,Be=0,ke=0),ae!==null?(Ue=ae.x,ct=ae.y,ft=ae.z):(Ue=0,ct=0,ft=0);let bn=We.convert(Y.format),nt=We.convert(Y.type),ze;if(Y.isData3DTexture)F.setTexture3D(Y,0),ze=I.TEXTURE_3D;else if(Y.isDataArrayTexture||Y.isCompressedArrayTexture)F.setTexture2DArray(Y,0),ze=I.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,Y.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,Y.unpackAlignment);let zt=I.getParameter(I.UNPACK_ROW_LENGTH),it=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Gn=I.getParameter(I.UNPACK_SKIP_PIXELS),Ua=I.getParameter(I.UNPACK_SKIP_ROWS),Mn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,_t.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,_t.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,De),I.pixelStorei(I.UNPACK_SKIP_ROWS,Be),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ke),N.isDataTexture||N.isData3DTexture?I.texSubImage3D(ze,$,Ue,ct,ft,ve,Ae,Le,bn,nt,_t.data):Y.isCompressedArrayTexture?I.compressedTexSubImage3D(ze,$,Ue,ct,ft,ve,Ae,Le,bn,_t.data):I.texSubImage3D(ze,$,Ue,ct,ft,ve,Ae,Le,bn,nt,_t),I.pixelStorei(I.UNPACK_ROW_LENGTH,zt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,it),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Gn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ua),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Mn),$===0&&Y.generateMipmaps&&I.generateMipmap(ze),ue.unbindTexture()},this.initRenderTarget=function(N){re.get(N).__webglFramebuffer===void 0&&F.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?F.setTextureCube(N,0):N.isData3DTexture?F.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?F.setTexture2DArray(N,0):F.setTexture2D(N,0),ue.unbindTexture()},this.resetState=function(){P=0,w=0,E=null,ue.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===ld?"display-p3":"srgb",t.unpackColorSpace=st.workingColorSpace===tl?"display-p3":"srgb"}};var gr=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var xa=class extends En{constructor(e,t,i,a,r,s,o,l,c){super(e,t,i,a,r,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,a=this.getPoint(0),r=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),r+=i.distanceTo(a),t.push(r),a=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),a=0,r=i.length,s;t?s=t:s=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(a=Math.floor(o+(l-o)/2),c=i[a]-s,c<0)o=a+1;else if(c>0)l=a-1;else{l=a;break}if(a=l,i[a]===s)return a/(r-1);let u=i[a],d=i[a+1]-u,f=(s-u)/d;return(a+f)/(r-1)}getTangent(e,t){let a=e-1e-4,r=e+1e-4;a<0&&(a=0),r>1&&(r=1);let s=this.getPoint(a),o=this.getPoint(r),l=t||(s.isVector2?new ye:new V);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new V,a=[],r=[],s=[],o=new V,l=new Ne;for(let f=0;f<=e;f++){let g=f/e;a[f]=this.getTangentAt(g,new V)}r[0]=new V,s[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(a[0].x),h=Math.abs(a[0].y),d=Math.abs(a[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(a[0],i).normalize(),r[0].crossVectors(a[0],o),s[0].crossVectors(a[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),s[f]=s[f-1].clone(),o.crossVectors(a[f-1],a[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ot(a[f-1].dot(a[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}s[f].crossVectors(a[f],r[f])}if(t===!0){let f=Math.acos(Ot(r[0].dot(r[e]),-1,1));f/=e,a[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(a[g],f*g)),s[g].crossVectors(a[g],r[g])}return{tangents:a,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},fs=class extends zn{constructor(e=0,t=0,i=1,a=1,r=0,s=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=a,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ye){let i=t,a=Math.PI*2,r=this.aEndAngle-this.aStartAngle,s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=a;for(;r>a;)r-=a;r<Number.EPSILON&&(s?r=0:r=a),this.aClockwise===!0&&!s&&(r===a?r=-a:r=r-a);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Uu=class extends fs{constructor(e,t,i,a,r,s){super(e,t,i,i,a,r,s),this.isArcCurve=!0,this.type="ArcCurve"}};function ud(){let n=0,e=0,t=0,i=0;function a(r,s,o,l){n=r,e=o,t=-3*r+3*s-2*o-l,i=2*r-2*s+o+l}return{initCatmullRom:function(r,s,o,l,c){a(s,o,c*(o-r),c*(l-s))},initNonuniformCatmullRom:function(r,s,o,l,c,u,h){let d=(s-r)/c-(o-r)/(c+u)+(o-s)/u,f=(o-s)/u-(l-s)/(u+h)+(l-o)/h;d*=u,f*=u,a(s,o,d,f)},calc:function(r){let s=r*r,o=s*r;return n+e*r+t*s+i*o}}}var _o=new V,Ec=new ud,Ac=new ud,Tc=new ud,ya=class extends zn{constructor(e=[],t=!1,i="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=a}getPoint(e,t=new V){let i=t,a=this.points,r=a.length,s=(r-(this.closed?0:1))*e,o=Math.floor(s),l=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=a[(o-1)%r]:(_o.subVectors(a[0],a[1]).add(a[0]),c=_o);let h=a[o%r],d=a[(o+1)%r];if(this.closed||o+2<r?u=a[(o+2)%r]:(_o.subVectors(a[r-1],a[r-2]).add(a[r-1]),u=_o),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Ec.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,x,p),Ac.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,x,p),Tc.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,x,p)}else this.curveType==="catmullrom"&&(Ec.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Ac.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Tc.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(Ec.calc(l),Ac.calc(l),Tc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(new V().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Df(n,e,t,i,a){let r=(i-e)*.5,s=(a-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+s)*l+(-3*t+3*i-2*r-s)*o+r*n+t}function A1(n,e){let t=1-n;return t*t*e}function T1(n,e){return 2*(1-n)*n*e}function C1(n,e){return n*n*e}function ls(n,e,t,i){return A1(n,e)+T1(n,t)+C1(n,i)}function R1(n,e){let t=1-n;return t*t*t*e}function P1(n,e){let t=1-n;return 3*t*t*n*e}function I1(n,e){return 3*(1-n)*n*n*e}function L1(n,e){return n*n*n*e}function cs(n,e,t,i,a){return R1(n,e)+P1(n,t)+I1(n,i)+L1(n,a)}var qo=class extends zn{constructor(e=new ye,t=new ye,i=new ye,a=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=a}getPoint(e,t=new ye){let i=t,a=this.v0,r=this.v1,s=this.v2,o=this.v3;return i.set(cs(e,a.x,r.x,s.x,o.x),cs(e,a.y,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nu=class extends zn{constructor(e=new V,t=new V,i=new V,a=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=a}getPoint(e,t=new V){let i=t,a=this.v0,r=this.v1,s=this.v2,o=this.v3;return i.set(cs(e,a.x,r.x,s.x,o.x),cs(e,a.y,r.y,s.y,o.y),cs(e,a.z,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xo=class extends zn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zu=class extends zn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends zn{constructor(e=new ye,t=new ye,i=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ye){let i=t,a=this.v0,r=this.v1,s=this.v2;return i.set(ls(e,a.x,r.x,s.x),ls(e,a.y,r.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fu=class extends zn{constructor(e=new V,t=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new V){let i=t,a=this.v0,r=this.v1,s=this.v2;return i.set(ls(e,a.x,r.x,s.x),ls(e,a.y,r.y,s.y),ls(e,a.z,r.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yo=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let i=t,a=this.points,r=(a.length-1)*e,s=Math.floor(r),o=r-s,l=a[s===0?s:s-1],c=a[s],u=a[s>a.length-2?a.length-1:s+1],h=a[s>a.length-3?a.length-1:s+2];return i.set(Df(o,l.x,c.x,u.x,h.x),Df(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let a=e.points[t];this.points.push(new ye().fromArray(a))}return this}},Ou=Object.freeze({__proto__:null,ArcCurve:Uu,CatmullRomCurve3:ya,CubicBezierCurve:qo,CubicBezierCurve3:Nu,EllipseCurve:fs,LineCurve:Xo,LineCurve3:zu,QuadraticBezierCurve:jo,QuadraticBezierCurve3:Fu,SplineCurve:Yo}),Bu=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ou[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),a=this.getCurveLengths(),r=0;for(;r<a.length;){if(a[r]>=i){let s=a[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,a=this.curves.length;i<a;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let a=0,r=this.curves;a<r.length;a++){let s=r[a],o=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let a=e.curves[t];this.curves.push(a.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let a=this.curves[t];e.curves.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let a=e.curves[t];this.curves.push(new Ou[a.type]().fromJSON(a))}return this}},xr=class extends Bu{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Xo(this.currentPoint.clone(),new ye(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,a){let r=new jo(this.currentPoint.clone(),new ye(e,t),new ye(i,a));return this.curves.push(r),this.currentPoint.set(i,a),this}bezierCurveTo(e,t,i,a,r,s){let o=new qo(this.currentPoint.clone(),new ye(e,t),new ye(i,a),new ye(r,s));return this.curves.push(o),this.currentPoint.set(r,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Yo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,a,r,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,a,r,s),this}absarc(e,t,i,a,r,s){return this.absellipse(e,t,i,i,a,r,s),this}ellipse(e,t,i,a,r,s,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,a,r,s,o,l),this}absellipse(e,t,i,a,r,s,o,l){let c=new fs(e,t,i,a,r,s,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},yr=class n extends Rt{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,i=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:a},t=Math.floor(t),a=Ot(a,0,Math.PI*2);let r=[],s=[],o=[],l=[],c=[],u=1/t,h=new V,d=new ye,f=new V,g=new V,x=new V,p=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let _=0;_<=t;_++){let v=i+_*u*a,b=Math.sin(v),P=Math.cos(v);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*b,h.y=e[w].y,h.z=e[w].x*P,s.push(h.x,h.y,h.z),d.x=_/t,d.y=w/(e.length-1),o.push(d.x,d.y);let E=l[3*w+0]*b,A=l[3*w+1],R=l[3*w+0]*P;c.push(E,A,R)}}for(let _=0;_<t;_++)for(let v=0;v<e.length-1;v++){let b=v+_*e.length,P=b,w=b+e.length,E=b+e.length+1,A=b+1;r.push(P,w,A),r.push(E,A,w)}this.setIndex(r),this.setAttribute("position",new ot(s,3)),this.setAttribute("uv",new ot(o,2)),this.setAttribute("normal",new ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var vr=class n extends Rt{constructor(e=1,t=1,i=1,a=32,r=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:a,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:l};let c=this;a=Math.floor(a),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,x=[],p=i/2,m=0;_(),s===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new ot(h,3)),this.setAttribute("normal",new ot(d,3)),this.setAttribute("uv",new ot(f,2));function _(){let b=new V,P=new V,w=0,E=(t-e)/i;for(let A=0;A<=r;A++){let R=[],y=A/r,M=y*(t-e)+e;for(let O=0;O<=a;O++){let z=O/a,D=z*l+o,T=Math.sin(D),S=Math.cos(D);P.x=M*T,P.y=-y*i+p,P.z=M*S,h.push(P.x,P.y,P.z),b.set(T,E,S).normalize(),d.push(b.x,b.y,b.z),f.push(z,1-y),R.push(g++)}x.push(R)}for(let A=0;A<a;A++)for(let R=0;R<r;R++){let y=x[R][A],M=x[R+1][A],O=x[R+1][A+1],z=x[R][A+1];e>0&&(u.push(y,M,z),w+=3),t>0&&(u.push(M,O,z),w+=3)}c.addGroup(m,w,0),m+=w}function v(b){let P=g,w=new ye,E=new V,A=0,R=b===!0?e:t,y=b===!0?1:-1;for(let O=1;O<=a;O++)h.push(0,p*y,0),d.push(0,y,0),f.push(.5,.5),g++;let M=g;for(let O=0;O<=a;O++){let D=O/a*l+o,T=Math.cos(D),S=Math.sin(D);E.x=R*S,E.y=p*y,E.z=R*T,h.push(E.x,E.y,E.z),d.push(0,y,0),w.x=T*.5+.5,w.y=S*.5*y+.5,f.push(w.x,w.y),g++}for(let O=0;O<a;O++){let z=P+O,D=M+O;b===!0?u.push(D,D+1,z):u.push(D+1,D,z),A+=3}c.addGroup(m,A,b===!0?1:2),m+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ps=class extends xr{constructor(e){super(e),this.uuid=Sr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,a=this.holes.length;i<a;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let a=e.holes[t];this.holes.push(a.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let a=this.holes[t];e.holes.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let a=e.holes[t];this.holes.push(new xr().fromJSON(a))}return this}},D1={triangulate:function(n,e,t=2){let i=e&&e.length,a=i?e[0]*t:n.length,r=cp(n,0,a,t,!0),s=[];if(!r||r.next===r.prev)return s;let o,l,c,u,h,d,f;if(i&&(r=O1(n,e,r,t)),n.length>80*t){o=c=n[0],l=u=n[1];for(let g=t;g<a;g+=t)h=n[g],d=n[g+1],h<o&&(o=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-o,u-l),f=f!==0?32767/f:0}return ms(r,s,t,o,l,f,0),s}};function cp(n,e,t,i,a){let r,s;if(a===Z1(n,e,t,i)>0)for(r=e;r<t;r+=i)s=Uf(r,n[r],n[r+1],s);else for(r=t-i;r>=e;r-=i)s=Uf(r,n[r],n[r+1],s);return s&&il(s,s.next)&&(xs(s),s=s.next),s}function va(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(il(t,t.next)||vt(t.prev,t,t.next)===0)){if(xs(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ms(n,e,t,i,a,r,s){if(!n)return;!s&&r&&G1(n,i,a,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?N1(n,i,a,r):U1(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),xs(n),n=c.next,o=c.next;continue}if(n=c,n===o){s?s===1?(n=z1(va(n),e,t),ms(n,e,t,i,a,r,2)):s===2&&F1(n,e,t,i,a,r):ms(va(n),e,t,i,a,r,1);break}}}function U1(n){let e=n.prev,t=n,i=n.next;if(vt(e,t,i)>=0)return!1;let a=e.x,r=t.x,s=i.x,o=e.y,l=t.y,c=i.y,u=a<r?a<s?a:s:r<s?r:s,h=o<l?o<c?o:c:l<c?l:c,d=a>r?a>s?a:s:r>s?r:s,f=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&ir(a,o,r,l,s,c,g.x,g.y)&&vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function N1(n,e,t,i){let a=n.prev,r=n,s=n.next;if(vt(a,r,s)>=0)return!1;let o=a.x,l=r.x,c=s.x,u=a.y,h=r.y,d=s.y,f=o<l?o<c?o:c:l<c?l:c,g=u<h?u<d?u:d:h<d?h:d,x=o>l?o>c?o:c:l>c?l:c,p=u>h?u>d?u:d:h>d?h:d,m=ku(f,g,e,t,i),_=ku(x,p,e,t,i),v=n.prevZ,b=n.nextZ;for(;v&&v.z>=m&&b&&b.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=p&&v!==a&&v!==s&&ir(o,u,l,h,c,d,v.x,v.y)&&vt(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=f&&b.x<=x&&b.y>=g&&b.y<=p&&b!==a&&b!==s&&ir(o,u,l,h,c,d,b.x,b.y)&&vt(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=p&&v!==a&&v!==s&&ir(o,u,l,h,c,d,v.x,v.y)&&vt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=_;){if(b.x>=f&&b.x<=x&&b.y>=g&&b.y<=p&&b!==a&&b!==s&&ir(o,u,l,h,c,d,b.x,b.y)&&vt(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function z1(n,e,t){let i=n;do{let a=i.prev,r=i.next.next;!il(a,r)&&up(a,i,i.next,r)&&gs(a,r)&&gs(r,a)&&(e.push(a.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),xs(i),xs(i.next),i=n=r),i=i.next}while(i!==n);return va(i)}function F1(n,e,t,i,a,r){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&X1(s,o)){let l=dp(s,o);s=va(s,s.next),l=va(l,l.next),ms(s,e,t,i,a,r,0),ms(l,e,t,i,a,r,0);return}o=o.next}s=s.next}while(s!==n)}function O1(n,e,t,i){let a=[],r,s,o,l,c;for(r=0,s=e.length;r<s;r++)o=e[r]*i,l=r<s-1?e[r+1]*i:n.length,c=cp(n,o,l,i,!1),c===c.next&&(c.steiner=!0),a.push(q1(c));for(a.sort(B1),r=0;r<a.length;r++)t=k1(a[r],t);return t}function B1(n,e){return n.x-e.x}function k1(n,e){let t=V1(n,e);if(!t)return e;let i=dp(t,n);return va(i,i.next),va(t,t.next)}function V1(n,e){let t=e,i=-1/0,a,r=n.x,s=n.y;do{if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>i&&(i=d,a=t.x<t.next.x?t:t.next,d===r))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0,h;t=a;do r>=t.x&&t.x>=l&&r!==t.x&&ir(s<c?r:i,s,l,c,s<c?i:r,s,t.x,t.y)&&(h=Math.abs(s-t.y)/(r-t.x),gs(t,n)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&H1(a,t)))&&(a=t,u=h)),t=t.next;while(t!==o);return a}function H1(n,e){return vt(n.prev,n,e.prev)<0&&vt(e.next,n,n.next)<0}function G1(n,e,t,i){let a=n;do a.z===0&&(a.z=ku(a.x,a.y,e,t,i)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==n);a.prevZ.nextZ=null,a.prevZ=null,W1(a)}function W1(n){let e,t,i,a,r,s,o,l,c=1;do{for(t=n,n=null,r=null,s=0;t;){for(s++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(a=t,t=t.nextZ,o--):(a=i,i=i.nextZ,l--),r?r.nextZ=a:n=a,a.prevZ=r,r=a;t=i}r.nextZ=null,c*=2}while(s>1);return n}function ku(n,e,t,i,a){return n=(n-t)*a|0,e=(e-i)*a|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function q1(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ir(n,e,t,i,a,r,s,o){return(a-s)*(e-o)>=(n-s)*(r-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(r-o)>=(a-s)*(i-o)}function X1(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!j1(n,e)&&(gs(n,e)&&gs(e,n)&&Y1(n,e)&&(vt(n.prev,n,e.prev)||vt(n,e.prev,e))||il(n,e)&&vt(n.prev,n,n.next)>0&&vt(e.prev,e,e.next)>0)}function vt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function il(n,e){return n.x===e.x&&n.y===e.y}function up(n,e,t,i){let a=Mo(vt(n,e,t)),r=Mo(vt(n,e,i)),s=Mo(vt(t,i,n)),o=Mo(vt(t,i,e));return!!(a!==r&&s!==o||a===0&&bo(n,t,e)||r===0&&bo(n,i,e)||s===0&&bo(t,n,i)||o===0&&bo(t,e,i))}function bo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Mo(n){return n>0?1:n<0?-1:0}function j1(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&up(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function gs(n,e){return vt(n.prev,n,n.next)<0?vt(n,e,n.next)>=0&&vt(n,n.prev,e)>=0:vt(n,e,n.prev)<0||vt(n,n.next,e)<0}function Y1(n,e){let t=n,i=!1,a=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&a<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function dp(n,e){let t=new Vu(n.i,n.x,n.y),i=new Vu(e.i,e.x,e.y),a=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=a,a.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Uf(n,e,t,i){let a=new Vu(n,e,t);return i?(a.next=i.next,a.prev=i,i.next.prev=a,i.next=a):(a.prev=a,a.next=a),a}function xs(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Vu(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Z1(n,e,t,i){let a=0;for(let r=e,s=t-i;r<t;r+=i)a+=(n[s]-n[r])*(n[r+1]+n[s+1]),s=r;return a}var pa=class n{static area(e){let t=e.length,i=0;for(let a=t-1,r=0;r<t;a=r++)i+=e[a].x*e[r].y-e[r].x*e[a].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],a=[],r=[];Nf(e),zf(i,e);let s=e.length;t.forEach(Nf);for(let l=0;l<t.length;l++)a.push(s),s+=t[l].length,zf(i,t[l]);let o=D1.triangulate(i,a);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Nf(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function zf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Zo=class n extends Rt{constructor(e=new ps([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,a=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];s(c)}this.setAttribute("position",new ot(a,3)),this.setAttribute("uv",new ot(r,2)),this.computeVertexNormals();function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:J1,v,b=!1,P,w,E,A;m&&(v=m.getSpacedPoints(u),b=!0,d=!1,P=m.computeFrenetFrames(u,!1),w=new V,E=new V,A=new V),d||(p=0,f=0,g=0,x=0);let R=o.extractPoints(c),y=R.shape,M=R.holes;if(!pa.isClockWise(y)){y=y.reverse();for(let H=0,I=M.length;H<I;H++){let Z=M[H];pa.isClockWise(Z)&&(M[H]=Z.reverse())}}let z=pa.triangulateShape(y,M),D=y;for(let H=0,I=M.length;H<I;H++){let Z=M[H];y=y.concat(Z)}function T(H,I,Z){return I||console.error("THREE.ExtrudeGeometry: vec does not exist"),H.clone().addScaledVector(I,Z)}let S=y.length,L=z.length;function B(H,I,Z){let Q,ee,ue,_e=H.x-I.x,re=H.y-I.y,F=Z.x-H.x,C=Z.y-H.y,K=_e*_e+re*re,se=_e*C-re*F;if(Math.abs(se)>Number.EPSILON){let he=Math.sqrt(K),oe=Math.sqrt(F*F+C*C),we=I.x-re/he,Me=I.y+_e/he,Re=Z.x-C/oe,Je=Z.y+F/oe,ge=((Re-we)*C-(Je-Me)*F)/(_e*C-re*F);Q=we+_e*ge-H.x,ee=Me+re*ge-H.y;let Pe=Q*Q+ee*ee;if(Pe<=2)return new ye(Q,ee);ue=Math.sqrt(Pe/2)}else{let he=!1;_e>Number.EPSILON?F>Number.EPSILON&&(he=!0):_e<-Number.EPSILON?F<-Number.EPSILON&&(he=!0):Math.sign(re)===Math.sign(C)&&(he=!0),he?(Q=-re,ee=_e,ue=Math.sqrt(K)):(Q=_e,ee=re,ue=Math.sqrt(K/2))}return new ye(Q/ue,ee/ue)}let k=[];for(let H=0,I=D.length,Z=I-1,Q=H+1;H<I;H++,Z++,Q++)Z===I&&(Z=0),Q===I&&(Q=0),k[H]=B(D[H],D[Z],D[Q]);let q=[],U,W=k.concat();for(let H=0,I=M.length;H<I;H++){let Z=M[H];U=[];for(let Q=0,ee=Z.length,ue=ee-1,_e=Q+1;Q<ee;Q++,ue++,_e++)ue===ee&&(ue=0),_e===ee&&(_e=0),U[Q]=B(Z[Q],Z[ue],Z[_e]);q.push(U),W=W.concat(U)}for(let H=0;H<p;H++){let I=H/p,Z=f*Math.cos(I*Math.PI/2),Q=g*Math.sin(I*Math.PI/2)+x;for(let ee=0,ue=D.length;ee<ue;ee++){let _e=T(D[ee],k[ee],Q);te(_e.x,_e.y,-Z)}for(let ee=0,ue=M.length;ee<ue;ee++){let _e=M[ee];U=q[ee];for(let re=0,F=_e.length;re<F;re++){let C=T(_e[re],U[re],Q);te(C.x,C.y,-Z)}}}let j=g+x;for(let H=0;H<S;H++){let I=d?T(y[H],W[H],j):y[H];b?(E.copy(P.normals[0]).multiplyScalar(I.x),w.copy(P.binormals[0]).multiplyScalar(I.y),A.copy(v[0]).add(E).add(w),te(A.x,A.y,A.z)):te(I.x,I.y,0)}for(let H=1;H<=u;H++)for(let I=0;I<S;I++){let Z=d?T(y[I],W[I],j):y[I];b?(E.copy(P.normals[H]).multiplyScalar(Z.x),w.copy(P.binormals[H]).multiplyScalar(Z.y),A.copy(v[H]).add(E).add(w),te(A.x,A.y,A.z)):te(Z.x,Z.y,h/u*H)}for(let H=p-1;H>=0;H--){let I=H/p,Z=f*Math.cos(I*Math.PI/2),Q=g*Math.sin(I*Math.PI/2)+x;for(let ee=0,ue=D.length;ee<ue;ee++){let _e=T(D[ee],k[ee],Q);te(_e.x,_e.y,h+Z)}for(let ee=0,ue=M.length;ee<ue;ee++){let _e=M[ee];U=q[ee];for(let re=0,F=_e.length;re<F;re++){let C=T(_e[re],U[re],Q);b?te(C.x,C.y+v[u-1].y,v[u-1].x+Z):te(C.x,C.y,h+Z)}}}G(),J();function G(){let H=a.length/3;if(d){let I=0,Z=S*I;for(let Q=0;Q<L;Q++){let ee=z[Q];ce(ee[2]+Z,ee[1]+Z,ee[0]+Z)}I=u+p*2,Z=S*I;for(let Q=0;Q<L;Q++){let ee=z[Q];ce(ee[0]+Z,ee[1]+Z,ee[2]+Z)}}else{for(let I=0;I<L;I++){let Z=z[I];ce(Z[2],Z[1],Z[0])}for(let I=0;I<L;I++){let Z=z[I];ce(Z[0]+S*u,Z[1]+S*u,Z[2]+S*u)}}i.addGroup(H,a.length/3-H,0)}function J(){let H=a.length/3,I=0;de(D,I),I+=D.length;for(let Z=0,Q=M.length;Z<Q;Z++){let ee=M[Z];de(ee,I),I+=ee.length}i.addGroup(H,a.length/3-H,1)}function de(H,I){let Z=H.length;for(;--Z>=0;){let Q=Z,ee=Z-1;ee<0&&(ee=H.length-1);for(let ue=0,_e=u+p*2;ue<_e;ue++){let re=S*ue,F=S*(ue+1),C=I+Q+re,K=I+ee+re,se=I+ee+F,he=I+Q+F;me(C,K,se,he)}}}function te(H,I,Z){l.push(H),l.push(I),l.push(Z)}function ce(H,I,Z){fe(H),fe(I),fe(Z);let Q=a.length/3,ee=_.generateTopUV(i,a,Q-3,Q-2,Q-1);ne(ee[0]),ne(ee[1]),ne(ee[2])}function me(H,I,Z,Q){fe(H),fe(I),fe(Q),fe(I),fe(Z),fe(Q);let ee=a.length/3,ue=_.generateSideWallUV(i,a,ee-6,ee-3,ee-2,ee-1);ne(ue[0]),ne(ue[1]),ne(ue[3]),ne(ue[1]),ne(ue[2]),ne(ue[3])}function fe(H){a.push(l[H*3+0]),a.push(l[H*3+1]),a.push(l[H*3+2])}function ne(H){r.push(H.x),r.push(H.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return $1(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}let a=e.options.extrudePath;return a!==void 0&&(e.options.extrudePath=new Ou[a.type]().fromJSON(a)),new n(i,e.options)}},J1={generateTopUV:function(n,e,t,i,a){let r=e[t*3],s=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[a*3],u=e[a*3+1];return[new ye(r,s),new ye(o,l),new ye(c,u)]},generateSideWallUV:function(n,e,t,i,a,r){let s=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],d=e[a*3],f=e[a*3+1],g=e[a*3+2],x=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-u)<Math.abs(s-c)?[new ye(s,1-l),new ye(c,1-h),new ye(d,1-g),new ye(x,1-m)]:[new ye(o,1-l),new ye(u,1-h),new ye(f,1-g),new ye(p,1-m)]}};function $1(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,a=n.length;i<a;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var _r=class n extends Rt{constructor(e=1,t=32,i=16,a=0,r=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:a,phiLength:r,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,u=[],h=new V,d=new V,f=[],g=[],x=[],p=[];for(let m=0;m<=i;m++){let _=[],v=m/i,b=0;m===0&&s===0?b=.5/t:m===i&&l===Math.PI&&(b=-.5/t);for(let P=0;P<=t;P++){let w=P/t;h.x=-e*Math.cos(a+w*r)*Math.sin(s+v*o),h.y=e*Math.cos(s+v*o),h.z=e*Math.sin(a+w*r)*Math.sin(s+v*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),p.push(w+b,1-v),_.push(c++)}u.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let v=u[m][_+1],b=u[m][_],P=u[m+1][_],w=u[m+1][_+1];(m!==0||s>0)&&f.push(v,b,w),(m!==i-1||l<Math.PI)&&f.push(b,P,w)}this.setIndex(f),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(x,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _a=class extends ga{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qf,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function So(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function K1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var br=class{constructor(e,t,i,a){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=a!==void 0?a:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,a=t[i],r=t[i-1];n:{e:{let s;t:{i:if(!(e<a)){for(let o=i+2;;){if(a===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=a,a=t[++i],e<a)break e}s=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(a=r,r=t[--i-1],e>=r)break e}s=i,i=0;break t}break n}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(a=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,a)}return this.interpolate_(i,r,e,a)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,a=this.valueSize,r=e*a;for(let s=0;s!==a;++s)t[s]=i[r+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hu=class extends br{constructor(e,t,i,a){super(e,t,i,a),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kh,endingEnd:kh}}intervalChanged_(e,t,i){let a=this.parameterPositions,r=e-2,s=e+1,o=a[r],l=a[s];if(o===void 0)switch(this.getSettings_().endingStart){case Vh:r=e,o=2*t-i;break;case Hh:r=a.length-2,o=t+a[r]-a[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Vh:s=e,l=2*i-t;break;case Hh:s=1,l=i+a[1]-a[0];break;default:s=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=s*u}interpolate_(e,t,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(a-t),x=g*g,p=x*g,m=-d*p+2*d*x-d*g,_=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-f)*p+(1.5+f)*x+.5*g,b=f*p-f*x;for(let P=0;P!==o;++P)r[P]=m*s[u+P]+_*s[c+P]+v*s[l+P]+b*s[h+P];return r}},Gu=class extends br{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(a-t),h=1-u;for(let d=0;d!==o;++d)r[d]=s[c+d]*h+s[l+d]*u;return r}},Wu=class extends br{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e){return this.copySampleValue_(e-1)}},$n=class{constructor(e,t,i,a){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=So(t,this.TimeBufferType),this.values=So(i,this.ValueBufferType),this.setInterpolation(a||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:So(e.times,Array),values:So(e.values,Array)};let a=e.getInterpolation();a!==e.DefaultInterpolation&&(i.interpolation=a)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Wu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Po:t=this.InterpolantFactoryMethodDiscrete;break;case mu:t=this.InterpolantFactoryMethodLinear;break;case Zl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Po;case this.InterpolantFactoryMethodLinear:return mu;case this.InterpolantFactoryMethodSmooth:return Zl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,a=t.length;i!==a;++i)t[i]*=e}return this}trim(e,t){let i=this.times,a=i.length,r=0,s=a-1;for(;r!==a&&i[r]<e;)++r;for(;s!==-1&&i[s]>t;)--s;if(++s,r!==0||s!==a){r>=s&&(s=Math.max(s,1),r=s-1);let o=this.getValueSize();this.times=i.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,a=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(a!==void 0&&K1(a))for(let o=0,l=a.length;o!==l;++o){let c=a[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),a=this.getInterpolation()===Zl,r=e.length-1,s=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(a)l=!0;else{let h=o*i,d=h-i,f=h+i;for(let g=0;g!==i;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*i,d=s*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++s}}if(r>0){e[s]=e[r];for(let o=r*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,a=new i(this.name,e,t);return a.createInterpolant=this.createInterpolant,a}};$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=mu;var ba=class extends $n{constructor(e,t,i){super(e,t,i)}};ba.prototype.ValueTypeName="bool";ba.prototype.ValueBufferType=Array;ba.prototype.DefaultInterpolation=Po;ba.prototype.InterpolantFactoryMethodLinear=void 0;ba.prototype.InterpolantFactoryMethodSmooth=void 0;var qu=class extends $n{};qu.prototype.ValueTypeName="color";var Xu=class extends $n{};Xu.prototype.ValueTypeName="number";var ju=class extends br{constructor(e,t,i,a){super(e,t,i,a)}interpolate_(e,t,i,a){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(a-t),c=e*o;for(let u=c+o;c!==u;c+=4)an.slerpFlat(r,0,s,c-o,s,c,l);return r}},Jo=class extends $n{InterpolantFactoryMethodLinear(e){return new ju(this.times,this.values,this.getValueSize(),e)}};Jo.prototype.ValueTypeName="quaternion";Jo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends $n{constructor(e,t,i){super(e,t,i)}};Ma.prototype.ValueTypeName="string";Ma.prototype.ValueBufferType=Array;Ma.prototype.DefaultInterpolation=Po;Ma.prototype.InterpolantFactoryMethodLinear=void 0;Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Yu=class extends $n{};Yu.prototype.ValueTypeName="vector";var Zu=class{constructor(e,t,i){let a=this,r=!1,s=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,r===!1&&a.onStart!==void 0&&a.onStart(u,s,o),r=!0},this.itemEnd=function(u){s++,a.onProgress!==void 0&&a.onProgress(u,s,o),s===o&&(r=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(u){a.onError!==void 0&&a.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},Q1=new Zu,Ju=class{constructor(e){this.manager=e!==void 0?e:Q1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(a,r){i.load(e,a,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ju.DEFAULT_MATERIAL_NAME="__DEFAULT";var ys=class extends rn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},$o=class extends ys{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Cc=new Ne,Ff=new V,Of=new V,Ko=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hs,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Ff.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ff),Of.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Of),t.updateMatrixWorld(),Cc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Cc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Bf=new Ne,rs=new V,Rc=new V,$u=class extends Ko{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ye(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,a=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),rs.setFromMatrixPosition(e.matrixWorld),i.position.copy(rs),Rc.copy(i.position),Rc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Rc),i.updateMatrixWorld(),a.makeTranslation(-rs.x,-rs.y,-rs.z),Bf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bf)}},Qo=class extends ys{constructor(e,t,i=0,a=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=a,this.shadow=new $u}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ku=class extends Ko{constructor(){super(new pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mr=class extends ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Ku}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var dd="\\[\\]\\.:\\/",e_=new RegExp("["+dd+"]","g"),hd="[^"+dd+"]",t_="[^"+dd.replace("\\.","")+"]",n_=/((?:WC+[\/:])*)/.source.replace("WC",hd),i_=/(WCOD+)?/.source.replace("WCOD",t_),a_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hd),r_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hd),s_=new RegExp("^"+n_+i_+a_+r_+"$"),o_=["material","materials","bones","map"],Qu=class{constructor(e,t,i){let a=i||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,a)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,a=this._bindings[i];a!==void 0&&a.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let a=this._targetGroup.nCachedObjects_,r=i.length;a!==r;++a)i[a].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},xt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(e_,"")}static parseTrackName(e){let t=s_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},a=i.nodeName&&i.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let r=i.nodeName.substring(a+1);o_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,a),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},a=i(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)e[t++]=i[a]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let a=0,r=i.length;a!==r;++a)i[a]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,a=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let s=e[a];if(s===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=Qu;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ab=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var{sin:Yt,cos:Tn,PI:Si,hypot:gp,max:hp,min:fp}=Math,Fn=Si/180,Er=31,pp=.045,Ar=4,mp=.075,ri=(n,e)=>n-e>=0?1:-1;function wi(n,e=ri(n,0),t=!1){let i=n*Fn,a=[0,-Tn(i),Yt(i)],r=[0,Yt(i)*e,Tn(i)*e],s=([x,p,m])=>[e*p-pp,e*(a[1]*p+a[2]*m)+Yt(Er*Fn),m-Yt(Ar*Fn)],o=t?([,,x])=>x-Yt(Ar*Fn):x=>{let[p,m,_]=s(x),v=[p,m,_].map(b=>hp(0,mp-b));return fp(p,m,_)<0?fp(p,m,_):mp-gp(...v)},l=hp(Ar,90-Er-e*n),c=t?Si/2:(l+89)/2*Fn,u=[0,e*Tn(c),Yt(c)],h=[1,0,0],d=[0,-e*Yt(c),Tn(c)],f=(x,p)=>u.map((m,_)=>m*Tn(p)+(h[_]*Tn(x)+d[_]*Yt(x))*Yt(p));return{j:e,full:t,low:l,inside:o,at:f,reach:x=>{let p=0,m=Si;for(let _=.02;_<Si;_+=.02)if(o(f(x,_))<0){m=_;break}else p=_;for(let _=0;_<24;_++){let v=(p+m)/2;o(f(x,v))<0?m=v:p=v}return p},pole:a,out:r,front:pp}}var jt=160,al=26;function xp(n){let e=[n.at(0,0)],t=Array.from({length:jt},(a,r)=>n.reach(r*2*Si/jt));for(let a=1;a<=al;a++)for(let r=0;r<jt;r++)e.push(n.at(r*2*Si/jt,t[r]*a/al));let i=[];for(let a=0;a<jt;a++)i.push([0,1+a,1+(a+1)%jt]);for(let a=0;a<al-1;a++)for(let r=0;r<jt;r++){let s=1+a*jt+r,o=1+a*jt+(r+1)%jt;i.push([s,s+jt,o+jt],[s,o+jt,o])}return{pts:e,tris:i}}var l_=n=>n>0;function yp(n,e,t){let{pts:i,tris:a}=xp(n),r=i.length,s=[],o=[],l=l_(n.j);for(let h of[t,e])for(let d of i)s.push(...d.map(f=>f*h));let c=(h,d,f)=>o.push(...l?[h,f,d]:[h,d,f]);for(let[h,d,f]of a)c(h,d,f),c(h+r,f+r,d+r);let u=1+(al-1)*jt;for(let h=0;h<jt;h++){let d=u+h,f=u+(h+1)%jt;c(d,d+r,f+r),c(d,f+r,f)}return _p(s,o)}function vp(n,e){let{pts:t,tris:i}=xp(n),a=[];for(let[s,o,l]of t){let c=Math.atan2(gp(s,o),l)/(Si/2)/2,u=Math.atan2(s,o);a.push(.5+c*Yt(u),.5+c*Tn(u))}let r=_p(t.flatMap(s=>s.map(o=>o*e)),i.flat());return r.setAttribute("uv",new ot(a,2)),r}function _p(n,e){let t=new Rt;return t.setAttribute("position",new ot(n,3)),t.setIndex(e),t.computeVertexNormals(),t}function bp(n){let e=i=>{let a=n.j*-Yt(Er*Fn),r=Tn(Er*Fn),s=n.out;return[r*Yt(i),a*n.pole[1]+r*Tn(i)*s[1],a*n.pole[2]+r*Tn(i)*s[2]]};if(n.full)return{half:Si,point:i=>[Yt(i),Tn(i)*n.j,0],height:Yt(Ar*Fn),radius:Tn(Ar*Fn)};let t=.05;for(;t<Si*.62&&n.j*e(t)[1]>n.front&&e(t)[2]>Yt(Ar*Fn);)t+=.01;return{half:t,point:e,height:-n.j*Yt(Er*Fn),radius:Tn(Er*Fn)}}var Mp=n=>n.fix==="girado al sur"?0:n.setting,Nt=n=>n.model==="polaris"&&n.stand==="de suelo",Zt={...yt,cielo:{name:"Pendulum",label:"Esfera armilar de bolsillo",diameter:80,accent:"Una esfera m\xF3vil marca la fecha y la hora sobre el aro ecuatorial.",adjust:"Declinaci\xF3n de la esfera \xB7 \xB0",range:[-23.5,23.5,.1,0],why:"El aro meridiano sostiene un eje paralelo al de la Tierra. Sobre \xE9l se desliza una peque\xF1a esfera. Cuando est\xE1 a la altura de la fecha, su sombra cae justo en el centro del aro ecuatorial y se\xF1ala la hora solar.",set:"Desliza el aro meridiano en la cuna hasta que tu latitud coincida con el centro del separador. Aprieta los pomos. Coloca la base nivelada y gira el conjunto hasta que el eje apunte al polo celeste.",use:"Lleva la esfera a la declinaci\xF3n del d\xEDa. Busca su sombra en el interior del aro ecuatorial y lee la hora en la escala. Si no conoces el norte, gira la base hasta centrar la sombra en la banda.",steps:["Lija los cantos de las muescas y presenta el aro ecuatorial en las dos horquillas del meridiano. Debe entrar sin forzar.","Pasa la varilla por la esfera. Encaja los extremos del eje en las ranuras de los polos y f\xEDjalos con una gota de adhesivo.","Pega la banda graduada en el interior del aro ecuatorial con las 12 en una horquilla y las 0 en la opuesta.","Pega la escala de latitud en el canto exterior del meridiano. El cero coincide con el aro ecuatorial.","Une las mejillas y el separador con el pasador M3. Encaja la cuna en la base y el z\xF3calo. Introduce el meridiano y aprieta."],check:"En los equinoccios el aro ecuatorial se tapa a s\xED mismo. Alrededor del mediod\xEDa el meridiano puede ocultar la esfera. Ensaya a media ma\xF1ana en junio o en diciembre.",math:"La esfera se sit\xFAa a una altura igual al radio interior por la tangente de la declinaci\xF3n.",ref:"cielo-ring-sundial"},chronos:{name:"Fusus",label:"Cilindro ecuatorial",diameter:120,accent:"La sombra de un eje polar recorre una escala uniforme.",adjust:"Correcci\xF3n del limbo \xB7 min",range:[-720,720,1,0],why:"Una varilla paralela al eje de la Tierra proyecta su sombra sobre una banda semicil\xEDndrica. La sombra avanza 15\xB0 por hora, siempre al mismo ritmo, y por eso las divisiones son iguales durante todo el a\xF1o.",set:"Desliza el arco en la cuna hasta que tu latitud coincida con el centro del separador. Nivela la base. Orienta el eje al norte verdadero, con el extremo del polo visible hacia arriba.",use:"Con la correcci\xF3n a cero, el centro de la sombra se\xF1ala la hora solar. Pulsa Ajustar para la fecha y sustituye la banda, o suma el desfase indicado, para leer la hora civil de ese d\xEDa.",steps:["Presenta el limbo en la horquilla central del arco. El centro de la banda queda en el plano del meridiano.","Comprueba con una escuadra que el limbo y el arco son perpendiculares. Fija la uni\xF3n con adhesivo.","Encaja el eje en las ranuras de los polos. Debe quedar recto y a la misma distancia de toda la banda.","Pega la banda graduada en el interior, con las 12 solares en el arco meridiano. No la estires.","Monta la cuna con el pasador M3. Enc\xE1jala en la base y el z\xF3calo, introduce el arco y aprieta los pomos."],check:"La sombra debe caer sobre las 12 en el mediod\xEDa solar. Repite dos horas antes y dos despu\xE9s. Dos errores iguales y opuestos indican que el eje no est\xE1 centrado.",math:"Un minuto ocupa la longitud de la semicircunferencia dividida entre 720. La escala abarca seis horas a cada lado del mediod\xEDa.",ref:"chronos-precision-sundial"},subsolaris:{name:"Lucida",label:"C\xFApula del mediod\xEDa",diameter:110,accent:"Un espejo dibuja en la c\xFApula el lugar donde el Sol est\xE1 en el cenit.",adjust:"Di\xE1metro del espejo \xB7 mm",range:[2,8,.5,4],why:"Un espejo diminuto en el centro de una c\xFApula refleja el Sol hacia el lado opuesto. El punto de luz recorre un mapa invertido y se posa en el lugar de la Tierra que en ese instante tiene el Sol en la vertical.",set:"Nivela la base. Coloca la m\xE9nsula de la pantalla en el lado opuesto al Sol del mediod\xEDa y gira el conjunto hasta el norte verdadero. La cara del espejo queda a la altura del centro de la c\xFApula.",use:"Busca el punto de luz en el lado de la c\xFApula opuesto al Sol. Lee el meridiano para la hora y el paralelo para la \xE9poca del a\xF1o. Un papel vegetal sobre la c\xFApula facilita la lectura.",steps:["Asienta el espejo en el rebaje de la columna, con la cara reflectante hacia arriba. Encaja la columna en el centro de la base.","Transfiere los gajos numerados al interior de la pantalla. El gajo 1 empieza en el norte y siguen hacia el este vistos desde arriba.","Pega el aro en el borde de la pantalla que sigue el paralelo de invierno. Une el aro a la m\xE9nsula.","Encaja la m\xE9nsula en la ranura de la base. Comprueba con un nivel el espejo en dos direcciones."],check:"A la misma distancia del mediod\xEDa solar, por la ma\xF1ana y por la tarde, los dos puntos deben ser sim\xE9tricos respecto al meridiano. Una mancha doble indica un espejo de segunda superficie.",math:"El rayo reflejado conserva la altura del Sol e invierte su acimut. El recorrido desde el espejo hasta la c\xFApula es siempre el radio.",ref:"helios-subsolaris-sundial"},polaris:{name:"Borealis",label:"Ecuatorial de dos caras",diameter:150,accent:"Verano en la cara norte, invierno en la cara sur.",adjust:"Correcci\xF3n del aro \xB7 min",range:[-720,720,1,0],why:"El disco es paralelo al ecuador y el eje, al de la Tierra. El Sol ilumina la cara norte en primavera y verano, y la cara sur en oto\xF1o e invierno. La sombra del eje se\xF1ala la hora en el aro y, sobre el mapa, el meridiano donde es mediod\xEDa.",set:"Desliza el arco en la cuna hasta tu latitud. Orienta el eje al polo celeste con la cara norte mirando al norte. Nivela la base.",use:"Lee la hora donde la sombra corta el aro. Para la hora civil gira el aro la correcci\xF3n indicada. Sobre el mapa, la sombra recorre el meridiano que est\xE1 en el mediod\xEDa solar.",steps:["Pega cada mapa en su cara. El del sur est\xE1 dibujado para verse desde abajo.","Apoya el disco en el escal\xF3n del aro. El aro debe girar con suavidad para aplicar la correcci\xF3n.","Introduce el borde del aro en la horquilla del arco y pasa el eje por el centro del disco.","Fija el eje en las ranuras de los polos y el disco al eje. Deja libre el aro.","Monta la cuna con el pasador M3 en la base y el z\xF3calo. Introduce el arco y aprieta los pomos."],check:"Cerca de los equinoccios la luz llega de canto y no hay lectura. Comprueba la cara norte en junio y la sur en diciembre.",math:"La longitud del meridiano iluminado es la del lugar menos el \xE1ngulo horario. La latitud se mide desde el centro del mapa.",ref:"polaris-xxl-sundial"},vetro:{name:"Vitrea",label:"Cuadrante de fachada",diameter:120,accent:"Las horas y las estaciones sobre una pared.",adjust:"Desv\xEDo de la pared \xB7 \xB0 hacia el oeste",range:[-65,65,1,0],why:"El estilo es paralelo al eje de la Tierra y proyecta su sombra sobre una placa vertical. Cada hora tiene su recta. El nodo de la punta recorre adem\xE1s las curvas de los solsticios y del equinoccio.",set:"Mide hacia d\xF3nde mira la pared. El desv\xEDo es positivo si gira del sur hacia el oeste. En el hemisferio sur se mide desde el norte. Nivela el borde superior de la placa.",use:"Lee la hora en la direcci\xF3n de la sombra, aunque la punta salga de la placa. La sombra del nodo entre las curvas se\xF1ala la \xE9poca del a\xF1o.",steps:["Imprime la fachada al 100 % y p\xE1sala al dorso o al frente de la placa. Comprueba la cruz de origen.","Fija el estilo en la cruz. La base ya tiene el \xE1ngulo de la pared. Comprueba la punta con las tres cotas.","Marca los cuatro taladros en la pared con la propia placa y un nivel.","Atornilla con los separadores detr\xE1s y los embellecedores delante. No aprietes el metacrilato en exceso."],check:"La recta de las 12 debe ser vertical. Compara una hora de la ma\xF1ana y otra de la tarde. Un error del mismo signo indica un desv\xEDo mal medido.",math:"Todas las rectas horarias nacen en la base del estilo. En el ecuador el estilo queda paralelo a una pared orientada al polo y el cuadrante no sirve.",ref:"vetro-vertical"},orbis:{name:"Prisma",label:"Bloque de refracci\xF3n",diameter:90,accent:"Un rayo cruza el cristal y dibuja la hora en su base.",adjust:"\xCDndice de refracci\xF3n",range:[1.33,1.65,.01,1.49],why:"Un orificio en la cara superior deja pasar un rayo fino. Al entrar en el bloque el rayo se dobla hacia la vertical, de modo que incluso el Sol bajo cae dentro de la base. El punto de luz se\xF1ala la hora y la \xE9poca del a\xF1o sobre un mapa.",set:"Nivela la peana con los tres pies y orienta la N al norte verdadero. Usa el \xEDndice de la ficha del material. Para metacrilato, 1,49.",use:"Mira el punto de luz a trav\xE9s del bloque. La curva horaria da la hora solar y el paralelo, la declinaci\xF3n. Cada paralelo corresponde a dos fechas del a\xF1o.",steps:["Pule las dos caras planas del bloque. Deben ser paralelas y transparentes.","Centra la m\xE1scara en la cara superior y suj\xE9tala con la montura. El orificio queda en el eje.","Apoya el difusor en la peana con la escala hacia arriba y la N alineada.","Coloca el bloque en contacto con el difusor. Suj\xE9talo con el aro de retenci\xF3n, sin adhesivo en la zona de lectura."],check:"En el mediod\xEDa solar el punto debe estar en el meridiano. Si el error crece con la distancia al centro, revisa la altura del bloque y el \xEDndice.",math:"La posici\xF3n del punto sigue la ley de Snell. Con m\xE1s \xEDndice, la trayectoria se acerca al centro.",ref:"orbis-solaris-sonnenuhr"}},Tr={name:"Libra",label:"Equilibrio de dos ventanas",accent:"Centra la rendija e iguala la luz de las dos ventanas.",why:"Un cabezal gira sobre un eje paralelo al de la Tierra. La luz cruza dos tramas de l\xEDneas y llega a dos ventanas. Cuando el cabezal mira al Sol, las dos brillan por igual. Un giro m\xEDnimo rompe el equilibrio y as\xED se afina la lectura.",set:"Apoya la base nivelada y orienta el eje al polo norte celeste. La cu\xF1a ya tiene el \xE1ngulo de tu latitud. Las 12 quedan en la parte baja de la escala, sobre el meridiano.",use:"Mira el difusor desde atr\xE1s. Gira el cabezal hasta que la l\xEDnea de luz de la rendija quede entre las dos marcas. Despu\xE9s iguala A y B. El \xEDndice se\xF1ala la hora solar en el limbo.",steps:["Imprime las dos m\xE1scaras en pel\xEDcula de alta opacidad, al 100 %. P\xE9galas a sus placas transparentes.","Fija las cuatro gu\xEDas en el rotor. Las placas quedan paralelas, con las tramas hacia dentro y la rendija a tu derecha.","Coloca el difusor mate detr\xE1s del analizador, en contacto con la placa.","Une limbo y rotor con un tornillo M3, una arandela de 0,5 mm y una tuerca de fricci\xF3n. El rotor gira sin holgura.","Encaja los dos costados de la cu\xF1a en la base. Pega el limbo sobre los cantos inclinados, con las 12 abajo."],check:"Con la rendija centrada, avanza y atrasa el cabezal 10 segundos. La ventana m\xE1s brillante debe cambiar. Si las dos se igualan con la rendija fuera de las marcas, es una coincidencia falsa.",math:"El desplazamiento de la imagen es la separaci\xF3n entre placas por la tangente del giro. Con 40 mm, una cent\xE9sima de mil\xEDmetro equivale a unos 3,4 segundos.",extra:[["Por qu\xE9 se repite el equilibrio","La trama proyecta l\xEDneas sobre dos campos desplazados un cuarto de paso en sentidos opuestos. La igualdad vuelve a aparecer cada medio paso. Solo vale la que coincide con la rendija centrada."],["Qu\xE9 calcula el simulador","El porcentaje es la diferencia de brillo entre B y A dividida por su suma. Se tienen en cuenta la difracci\xF3n entre tramas, el tama\xF1o del Sol y la luz visible. No se incluyen la dispersi\xF3n del difusor, los reflejos ni la luz ambiente."]]},rl=n=>"https://www.helios-sonnenuhren.de/en/"+Zt[n].ref;var Ge=Math.PI/180,Lt=(n,e,t=0)=>[n*Math.sin(e),n*Math.cos(e),t];function On(n,e,t={}){let i=e/2,a=2,r=Math.max(3,.03*e),s=i+(n==="polaris"?0:a)+r,o=s+Math.max(5.5,.055*e),l;if(n==="polaris"&&t.stand==="de suelo"){let c=Math.max(6,.02*e),u=Math.max(2,.008*e),h=Math.abs(t.made??t.latitude??40),d=[Math.max(20,Math.min(60,Math.round(h)-15)),Math.min(75,Math.max(40,Math.round(h)+15))],f=g=>i/Math.tan(g*Ge)+c/2;l={th:c,radius:u,span:d,reach:f,low:d.map(f),total:f(d[0])+.46*i}}return{floorRod:l,R:i,D:e,t:a,b:Math.max(7,e*.09)*(t.band||100)/100,L:(t.styleLength||41)*i/100,H:(t.depth||82)*i/100,top:(t.shape==="ancho arriba"?1.42:.22)*i,mask:(t.shape==="ancho arriba"?.13:.22)*i,w:e,h:e*.8,inner:s,rim:o,inset:Math.max(7,.065*e),aperture:t.aperture||1.2,wall:t.shell||1.5,ball:t.ball||5}}function Cr(n,e,t){let{sin:i,cos:a}=Math;return[-a(t)*i(e),a(n)*i(t)-i(n)*a(t)*a(e),i(n)*i(t)+a(n)*a(t)*a(e)]}function Sa(n){let e=Mp(n)*Ge,t=n.latitude*Ge,i=t<0?-1:1,a=([r,s,o])=>[i*r*Math.cos(e)-s*Math.sin(e),o,-r*Math.sin(e)-i*s*Math.cos(e)];return{transform:a,axis:a([0,-i*Math.cos(t),-i*Math.sin(t),0])}}function wa(n){let e=Mp(n)*Ge,t=n.latitude<0?-1:1,i=n.latitude*Ge;return n.model==="vetro"?[[t*Math.cos(e),-Math.sin(e),0],[0,0,1],[-Math.sin(e),-t*Math.cos(e),0]]:yt[n.model]||n.model==="subsolaris"||n.model==="orbis"?[[1,0,0],[0,1,0],[0,0,1]]:[[1,0,0],[0,Math.sin(i),-Math.cos(i)],[0,Math.cos(i),Math.sin(i)]]}function Rr(n,e,t,[i,a,r]){if(r<=0)return null;if(n==="orbis"){let c=e.H/Math.sqrt(t.setting**2-1+r*r);return[-i*c,-a*c,0]}if(n==="subsolaris")return[-i*e.R,-a*e.R,r*e.R];let{transform:s,axis:o}=Sa(t),l=s([i,a,r]);return l[2]<=1e-5?null:o.map((c,u)=>e.L*(c-o[2]*l[u]/l[2]))}var sl=n=>n.model==="chronos"&&at(n)&&n.gnomon==="usillo"&&$s(n.size/2,At(n),di(n));function _s(n){if(!["cielo","chronos","polaris"].includes(n.model))return 0;if(!at(n))return n.model==="cielo"?0:n.setting;let e=sl(n);return e?Wn(n)-e.lead:ih(n)}function bs(n,e){let{sin:t,cos:i,tan:a,abs:r,hypot:s}=Math,o=n.model,l=On(o,n.size,n),{R:c,L:u,b:h}=l,d=(e.solar-43200)*Math.PI/43200,f=e.dec*Ge,g=Cr(n.latitude*Ge,d,f),x=o==="chronos"||o==="polaris",p=(n.tilt||0)*Ge,m=[g[0],g[1]*i(p)-g[2]*t(p),g[1]*t(p)+g[2]*i(p)],_={m:l,h:d,d:f,dir:g,real:m,solar:e.solar,reading:at(n)?e.solar-e.correction:e.solar+_s(n)*60,lat:e.dec,lon:(n.longitude-d/Ge+540)%360-180,face:f>=0?1:-1,goal:x?Math.round(((-e.correction/60+720)%1440+1440)%1440-720):e.dec};if(yt[o])return rh(n,_);let v=[0,0,0],b,P="",w,E=g,A;if(o==="cielo"||o==="chronos"){E=Lt(-i(f),d,t(f)),v=[0,0,c*a(o==="cielo"?n.setting*Ge:f)],b=Lt(c,d,v[2]-c*a(f));let R=sl(n);if(R){let y=Nh(R,c,e.dec),M=c*i(y)/i(f);b=Lt(c,d+y),v=b.map((O,z)=>O+M*E[z]),_.reading=((d+y)*720/Math.PI+720+_s(n))*60,_.edge=y}if(A=o==="cielo"?l.ball:2,o==="cielo"){let y=v[2]+(c+l.t)*a(f);r(y)<=h/2+l.ball/2?P="El aro intercepta el haz":r(t(d))*c<2+l.ball/2?P="Interferencia del meridiano":r(b[2])>h/2&&(P="Sombra fuera del aro")}else r(d+(_.edge||0))>=Math.PI/2&&(P="Fuera del semic\xEDrculo")}else if(o==="polaris")E=Lt(-i(f),d,t(f)),v=[0,0,c*a(f)],b=Lt(c,d),r(e.dec)<1&&(P="Incidencia rasante"),w=[[0,0,0],b],A=2;else if(b=Rr(o,l,n,g),o==="vetro"){let R=Sa(n);v=R.axis.map(O=>O*u),E=R.transform(g);let y=n.setting*Ge,M=n.latitude<0?-1:1;if((!b||-m[0]*t(y)-M*m[1]*i(y)<=0)&&(P=b?"La pared da sombra a la placa":"Fachada sin luz"),b){let O=Math.min(1,c/r(b[0]),(b[1]>0?.22:.58)*n.size/r(b[1]));_.clipped=O<1,O<1&&at(n)&&(P="La punta sale de la placa"),_.shadowSource=v.map(z=>z*O),b=b.map(z=>z*O),w=[[0,0,0],b]}(v[2]<1.5||Math.abs(n.latitude)<.1)&&(P="Estilo casi paralelo o lectura degenerada"),A=2}else o==="orbis"?(v=[0,0,l.H],A=l.aperture,b&&s(...b)+A/2>c&&(P="Fuera del difusor")):(A=n.setting,_.side=ri(n.latitude,e.dec),b&&wi(n.latitude,_.side,n.dome==="esfera completa").inside(b.map(R=>R/c))<0&&(P="El reflejo sale por el frente abierto"));return o==="orbis"&&g[2]>0&&Math.hypot(g[0],g[1])*.1>l.aperture*g[2]&&(P="El diafragma bloquea el Sol rasante"),m[2]<=0&&(P="Sol bajo el horizonte"),{..._,origin:v,src:E,hit:b,line:w,footprint:A,reason:P,active:!P&&!!b}}var fd=(n,e)=>{let t=null,i=null;for(let a=0;a<86400;a+=300)e(a)&&(t??(t=a),i=a);return t===null?null:[t,i]},pd=(n,e)=>t=>{let i={...n,date:e,time:t};return bs({...i,travel:void 0},Gt(i)).active},Sp=n=>{let e=n.date.slice(0,4);return[["21 de junio",e+"-06-21"],["Equinoccios",e+"-03-20"],["21 de diciembre",e+"-12-21"]]},wp=n=>Sp(n).map(([e,t])=>[e,fd(n,pd(n,t))]);function Ep(n){if(!n.setting)return"";let[,e]=Sp(n)[1],t=fd(n,pd(n,e)),i=fd(n,pd({...n,setting:0,fix:"a la pared"},e));if(!t||!i)return"Esta orientaci\xF3n no recibe Sol \xFAtil en los equinoccios.";let a=Math.max(0,(t[0]-i[0])/60),r=Math.max(0,(i[1]-t[1])/60),s=o=>Math.floor(o/60)+" h "+String(Math.round(o%60)).padStart(2,"0")+" min";return a+r<10?"":"Frente a una pared orientada al mediod\xEDa pierde "+[a>=10&&s(a)+" por la ma\xF1ana",r>=10&&s(r)+" por la tarde"].filter(Boolean).join(" y ")+" en los equinoccios."}function Ap(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),a=n.getAttribute("position"),r=i?i.count:a.count,s=0,o=Object.keys(n.attributes),l={},c={},u=[],h=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let _=0,v=o.length;_<v;_++){let b=o[_],P=n.attributes[b];l[b]=new P.constructor(new P.array.constructor(P.count*P.itemSize),P.itemSize,P.normalized);let w=n.morphAttributes[b];w&&(c[b]||(c[b]=[]),w.forEach((E,A)=>{let R=new E.array.constructor(E.count*E.itemSize);c[b][A]=new E.constructor(R,E.itemSize,E.normalized)}))}let f=e*.5,g=Math.log10(1/e),x=Math.pow(10,g),p=f*x;for(let _=0;_<r;_++){let v=i?i.getX(_):_,b="";for(let P=0,w=o.length;P<w;P++){let E=o[P],A=n.getAttribute(E),R=A.itemSize;for(let y=0;y<R;y++)b+=`${~~(A[h[y]](v)*x+p)},`}if(b in t)u.push(t[b]);else{for(let P=0,w=o.length;P<w;P++){let E=o[P],A=n.getAttribute(E),R=n.morphAttributes[E],y=A.itemSize,M=l[E],O=c[E];for(let z=0;z<y;z++){let D=h[z],T=d[z];if(M[T](s,A[D](v)),R)for(let S=0,L=R.length;S<L;S++)O[S][T](s,R[S][D](v))}}t[b]=s,u.push(s),s++}}let m=n.clone();for(let _ in n.attributes){let v=l[_];if(m.setAttribute(_,new v.constructor(v.array.slice(0,s*v.itemSize),v.itemSize,v.normalized)),_ in c)for(let b=0;b<c[_].length;b++){let P=c[_][b];m.morphAttributes[_][b]=new P.constructor(P.array.slice(0,s*P.itemSize),P.itemSize,P.normalized)}}return m.setIndex(u),m}function Tp(n,e=Math.PI/3){let t=Math.cos(e),i=(1+1e-10)*100,a=[new V,new V,new V],r=new V,s=new V,o=new V,l=new V;function c(x){let p=~~(x.x*i),m=~~(x.y*i),_=~~(x.z*i);return`${p},${m},${_}`}let u=n.index?n.toNonIndexed():n,h=u.attributes.position,d={};for(let x=0,p=h.count/3;x<p;x++){let m=3*x,_=a[0].fromBufferAttribute(h,m+0),v=a[1].fromBufferAttribute(h,m+1),b=a[2].fromBufferAttribute(h,m+2);r.subVectors(b,v),s.subVectors(_,v);let P=new V().crossVectors(r,s).normalize();for(let w=0;w<3;w++){let E=a[w],A=c(E);A in d||(d[A]=[]),d[A].push(P)}}let f=new Float32Array(h.count*3),g=new mn(f,3,!1);for(let x=0,p=h.count/3;x<p;x++){let m=3*x,_=a[0].fromBufferAttribute(h,m+0),v=a[1].fromBufferAttribute(h,m+1),b=a[2].fromBufferAttribute(h,m+2);r.subVectors(b,v),s.subVectors(_,v),o.crossVectors(r,s).normalize();for(let P=0;P<3;P++){let w=a[P],E=c(w),A=d[E];l.set(0,0,0);for(let R=0,y=A.length;R<y;R++){let M=A[R];o.dot(M)>t&&l.add(M)}l.normalize(),g.setXYZ(m+P,l.x,l.y,l.z)}}return u.setAttribute("normal",g),u}var{sin:ol,cos:ll,PI:Bn,abs:Cp}=Math;function Qe(n,e=2*Bn){let t=e===2*Bn,i=t?120:96,a=[],r=[],s=n.map(([u,h])=>Array.from({length:u?i+(t?0:1):1},(d,f)=>{let g=f*e/i+(t?0:-Bn);return a.push(u*ll(g),u*ol(g),h)/3-1}));function o(u,h,d){u!==h&&h!==d&&d!==u&&r.push(u,h,d)}let l=(u,h)=>s[u][h%s[u].length];for(let u=0;u<s.length;u++)for(let h=0;h<i;h++){let d=(u+1)%s.length;o(l(u,h),l(u,h+1),l(d,h+1)),o(l(u,h),l(d,h+1),l(d,h))}if(!t){let u=pa.triangulateShape(n.map(([h,d])=>new ye(h,d)),[]);for(let[h,d,f]of u)o(l(h,0),l(d,0),l(f,0)),o(l(h,i),l(f,i),l(d,i))}let c=new Rt;return c.setAttribute("position",new ot(a,3)),c.setIndex(r),c.computeVertexNormals(),c}var Ms=(n,e,t,i,a)=>Qe([[n,t],[e,t],[e,i],[n,i]],a);function Xi(n,e,t,i=.35){let a=new ps(n.map(([o,l])=>new ye(o,l)));a.holes=e.map(o=>new xr(o.map(([l,c])=>new ye(l,c))));let r=new Zo(a,{depth:t-2*i,bevelEnabled:!0,bevelThickness:i,bevelSize:i,bevelOffset:-i,bevelSegments:1,curveSegments:1});r.deleteAttribute("uv"),r.deleteAttribute("normal");let s=Ap(r,1e-4);return r.dispose(),s.translate(0,0,i),s.computeVertexNormals(),s}var Bt=(n,e=96,t=0,i=0)=>Array.from({length:e},(a,r)=>[t+n*ll(2*Bn*r/e),i+n*ol(2*Bn*r/e)]),sn=(n,e,t,i=48,a=0,r=0)=>Array.from({length:i+1},(s,o)=>{let l=e+(t-e)*o/i;return[a+n*ll(l),r+n*ol(l)]}),ji=(n,e,t=0,i=0)=>[[t-n/2,i-e/2],[t+n/2,i-e/2],[t+n/2,i+e/2],[t-n/2,i+e/2]];function si(n,e,t,i,a,r=8){return[...sn(a,-Bn/2,0,r,t-a,e+a),...sn(a,0,Bn/2,r,t-a,i-a),...sn(a,Bn/2,Bn,r,n+a,i-a),...sn(a,Bn,1.5*Bn,r,n+a,e+a)]}function Ea(n,e=10){return new ya(n.map(([i,a])=>new V(i,a,0)),!1,"centripetal").getPoints(e*(n.length-1)).map(i=>[i.x,i.y])}function Pr(n,e=28,t=9){let i=new ya(n.map(f=>new V(f[0],f[1],f[2])),!1,"centripetal"),a=new ya(n.map(f=>new V(f[3],f[4]??f[3],0)),!1,"catmullrom",.5),r=t*(n.length-1),s=[],o=[];for(let f=0;f<=r;f++){let g=i.getPoint(f/r),x=a.getPoint(f/r);for(let p=0;p<e;p++){let m=2*Bn*p/e;s.push(g.x+Cp(x.x)*ll(m),g.y+Cp(x.y)*ol(m),g.z)}}let l=n.at(-1)[2]>n[0][2],c=(f,g,x)=>l?o.push(f,g,x):o.push(f,x,g);for(let f=0;f<r;f++)for(let g=0;g<e;g++){let x=f*e+g,p=f*e+(g+1)%e;c(x,p,p+e),c(x,p+e,x+e)}let u=s.push(n[0][0],n[0][1],n[0][2])/3-1,h=s.push(...n.at(-1).slice(0,3))/3-1;for(let f=0;f<e;f++)c(u,(f+1)%e,f),c(h,r*e+f,r*e+(f+1)%e);let d=new Rt;return d.setAttribute("position",new ot(s,3)),d.setIndex(o),d.computeVertexNormals(),d}var{sin:c_,PI:u_,max:d_}=Math,Aa=n=>["subsolaris","orbis"].includes(n.model)&&pt(n,"base")==="basculante",Rp=n=>({subsolaris:.37,orbis:.58})[n.model]*n.size;function gd(n){let e=Rp(n),t=e+2.5,i=.42*e,a=e*c_(Pi*u_/180)+4;return{rb:e,cheek:t,foot:i,clear:a,top:d_(13,.3*e),ground:Math.hypot(t+4,i)+6}}var Ss=n=>n.model?Aa(n)?gd(n).ground:n.model==="subsolaris"||n.model==="orbis"?Rp(n):["cielo","chronos","polaris"].includes(n.model)&&n.stand!=="de suelo"&&n.mount!=="colgante"?.415*n.size:34:62,xd=n=>!!n.model&&n.model!=="patio"&&n.model!=="vetro"&&n.mount!=="colgante"&&n.stand!=="de suelo",md=(n,e,t)=>new Ne().makeTranslation(n,e,t);function cl(n,{put:e,sheet:t,drawn:i,z:a,radius:r}){let s=[],o=pt(n,"ring");if(o){let{r1:l,r2:c,r3:u,r4:h}=Zr(r);e("platillo","Platillo de las horas",Qe([[l,a],[h,a],[h,a+3.6],[h-.5,a+4.1],[u+.4,a+4.1],[u,a+3.6],[u,a+1.8],[c,a+1.8],[c,a+4],[l,a+4]]),"patina",{frame:"ground",split:[0,0,-2.5],note:"\xD8 "+(2*h).toFixed(0)+" \xD7 4 mm. Rodea la base. Las 12 h miran al sur"}),e("anillo","Aro de las ciudades",Qe([[c+.25,a+1.95],[u-.25,a+1.95],[u-.25,a+3.5],[u-.7,a+3.9],[c+.7,a+3.9],[c+.25,a+3.5]]),"laton",{frame:"ground",split:[0,0,-2.15],note:"Gira con el dedo dentro del platillo"}),s.push({sheet:i["anillo-horas"],frame:"ground",tone:"patina",place:md(0,0,a+4.05)},{sheet:i["anillo-ciudades"],frame:"ground",tone:"laton",spin:!0,place:md(0,0,a+3.95)})}if(pt(n,"table")){let{inner:l,outer:c}=Va(r,o);e("aro-ano","Aro del a\xF1o",Qe([[l,a],[c,a],[c,a+1.8],[c-.8,a+2.6],[l,a+2.6]]),"patina",{frame:"ground",split:[0,0,-2.9],note:"\xD8 "+(2*c).toFixed(0)+" \xD7 2,6 mm. Rodea la base con los minutos de cada fecha"}),s.push({sheet:i["aro-ano"],frame:"ground",tone:"patina",place:md(0,0,a+2.64)})}return s}var h_=n=>(n>0?"+":n<0?"\u2212":"")+Math.abs(Math.round(n));function Yi(n){let e=n.model||"libra",t={...Zt[e]||Tr};t.steps=[...t.steps],t.extra=[...t.extra||[]];let i=at(n),a=" La escala est\xE1 calculada para UTC "+h_(n.zone)+". Con el otro horario del a\xF1o, cambia la lectura una hora.";e==="cielo"&&(n.mount==="colgante"&&(t.set="Desliza la argolla por el aro meridiano hasta que su \xEDndice marque tu latitud. Sujeta el cord\xF3n y deja que el reloj cuelgue libre y quieto.",t.steps[4]="Coloca las dos mejillas de la argolla sobre el canto del meridiano, con el separador entre ellas. Pasa el tornillo, el aro y el cord\xF3n. Debe correr con una ligera fricci\xF3n."),t.use="Desliza la esfera hasta la ranura de la fecha. Gira el reloj hasta que su sombra caiga en el centro de la banda y lee la hora."+(i?" La banda gira dentro del aro: ponla antes en la correcci\xF3n del d\xEDa con la tarjeta.":" La escala da la hora solar."),t.steps[1]="Pasa la varilla por la esfera. Las doce ranuras marcan el d\xEDa 1 de cada mes: compru\xE9balas con la regla de fechas. Encaja los extremos en los polos.",i&&(t.steps[2]="Introduce la banda graduada en el aro ecuatorial sin pegarla. Debe girar con el dedo y quedarse quieta.")),e==="chronos"&&(i&&n.gnomon==="usillo"?(t.accent="La silueta del usillo corrige la hora del Sol.",t.why="El Sol adelanta o atrasa hasta un cuarto de hora seg\xFAn la fecha. El usillo es m\xE1s grueso o m\xE1s fino a cada altura, y cada fecha usa una altura distinta. As\xED el borde de su sombra se desplaza justo lo necesario para dar la hora del reloj de pulsera.",t.use="Mira el centro de la banda. Lee la hora en el borde delantero de la sombra, el que avanza hacia las horas siguientes."+a,t.steps[2]="Monta el usillo de la mitad del a\xF1o en curso, con el extremo marcado N hacia el polo norte. Encaja la varilla en las dos ranuras.",t.steps[3]="Pega la banda graduada en el interior, con su centro en el arco meridiano. No la estires.",t.steps.push("Cambia de usillo en los dos solsticios, hacia el 21 de junio y el 21 de diciembre."),t.check="Compara la lectura con un reloj en cuatro fechas separadas. Un usillo montado al rev\xE9s falla sobre todo en noviembre y febrero.",t.math="El cuerpo es la envolvente de los rayos de borde de cada fecha. En el modelo el error no pasa de 1 minuto salvo unos 22 d\xEDas junto a los solsticios, con un m\xE1ximo cercano a 4 minutos."):i?t.use="El centro de la sombra se\xF1ala la hora civil de la fecha elegida. Para otra fecha, gira la banda la diferencia que indica la tabla."+a:t.use="El centro de la sombra se\xF1ala la hora solar. Suma la correcci\xF3n de la tabla para obtener la civil."),e==="polaris"&&i&&(t.use="Gira el aro hasta la correcci\xF3n del d\xEDa con la tarjeta. Despu\xE9s lee la hora civil donde la sombra corta el aro. Sobre el mapa, la sombra recorre el meridiano que est\xE1 en el mediod\xEDa solar."+a),e==="subsolaris"&&(t.use="El frente est\xE1 abierto para que entre el Sol, as\xED que la pantalla da la hora mientras el Sol est\xE9 en la mitad del cielo del mediod\xEDa. Busca el punto de luz. La curva horaria da la hora"+(i?" civil":" solar")+" y el paralelo, la \xE9poca del a\xF1o."+(i?" Hay una pantalla de diciembre a junio y otra de junio a diciembre."+a:""),Math.abs(n.latitude)<23.5&&(t.set+=" Entre los tr\xF3picos, gira la pantalla media vuelta cuando el Sol del mediod\xEDa cambie de lado.")),e==="orbis"&&(t.use="Mira el punto de luz a trav\xE9s del bloque. La curva da la hora"+(i?" civil":" solar")+" y el paralelo, la \xE9poca del a\xF1o."+(i?" Cambia el difusor en los solsticios: hay uno para cada mitad del a\xF1o."+a:""),n.shape==="ancho arriba"&&(t.why="La luz entra por toda la cara superior y se dobla hacia la vertical. Un disco negro da sombra sobre el mapa y su orificio central deja pasar un rayo. El punto brillante se lee dentro de esa sombra.",t.steps[1]="Pega el disco negro en el centro de la cara superior. El orificio queda en el eje del bloque.",t.steps[3]="Asienta el cono en el aro, con la cara ancha hacia arriba. La base apoya en el difusor, sin adhesivo en la zona de lectura.")),e==="vetro"&&i&&(t.why="El estilo es paralelo al eje de la Tierra. La sombra de su punta sube y baja con las estaciones, y la ecuaci\xF3n del tiempo la aparta a los lados. Por eso cada hora civil dibuja un ocho sobre la placa en lugar de una recta.",t.use="Lee con la punta: su sombra debe tocar la curva en ocho de cada hora. La l\xEDnea clara vale de diciembre a junio y la dorada, de junio a diciembre."+a,t.math="Cada ocho re\xFAne los puntos donde cae la sombra de la punta a la misma hora civil durante un a\xF1o. Su altura depende de la declinaci\xF3n y su anchura, de la ecuaci\xF3n del tiempo.",t.check="En el centro de cada ocho las dos ramas casi coinciden, a mediados de abril y a finales de agosto. Son buenas fechas para comprobar la placa."),e==="patio"&&i&&(t.use="Coloca los pies sobre la fecha y junta las manos por encima de la cabeza. Lee la hora hacia la que apunta tu sombra y suma los minutos grabados junto al mes."+a,t.steps[1]="Sit\xFAa las horas con dos cintas m\xE9tricas y el fichero de coordenadas. Las 12 civiles no quedan en la l\xEDnea norte: la separaci\xF3n es de "+Math.abs(Math.round(Wn(n)))+" minutos.");let r=" La escala de latitud est\xE1 en la cara oeste del arco. Se lee en el canto sur de la mejilla.";if(e==="cielo"&&n.mount==="colgante"?t.set+=" El \xEDndice es el canto sur de la argolla.":["cielo","chronos","polaris"].includes(e)&&!Nt(n)&&(t.set=t.set.replace(/con el centro del separador\./,"con el canto sur de las mejillas.")+r),e==="cielo"&&i&&t.extra.push(["La curva de fechas","En el lado de medianoche la banda lleva grabado un ocho, el analema. Gira la banda hasta que el punto de la fecha quede en el canto del arco: la correcci\xF3n del d\xEDa ya est\xE1 puesta. Las rayas cortas marcan el d\xEDa 1 de cada mes. Para otro lugar, suma adem\xE1s 4 minutos por grado de longitud."]),e==="polaris"&&(t.extra.push(["Girar el mapa y el aro","El canto del mapa lleva las longitudes cada 5\xB0 y los husos cada 15\xB0. Gira el mapa hasta que la longitud del lugar quede en el arco meridiano. Despu\xE9s pon las 12 del aro frente a su huso y mu\xE9velas los minutos de la tabla. Las rayas de un minuto a cada lado de las 12 sirven para eso."]),Nt(n))){let{floorRod:s,R:o}=On(e,n.size,n),l=Math.min(s.span[1],Math.max(s.span[0],Math.abs(n.latitude))),c=s.reach(l),u=h=>(h/10).toFixed(1).replace(".",",")+" cm";t.set="Traza en el suelo la l\xEDnea norte\u2013sur verdadera. Pon el apoyo del borde al "+(n.latitude<0?"sur":"norte")+" y el de la punta a "+u(Math.hypot(c,o))+", sobre la misma l\xEDnea. Apoya el disco y la varilla, y ancla los dos apoyos.",t.steps=["Encaja el aro horario en el canto del mapa. Debe girar con la mano y quedarse quieto.","Atornilla el buje en el centro del disco, por la cara que mira al suelo.","Pega la escala en la varilla, con la marca de cada latitud medida desde la punta inferior.","Pasa la varilla por el buje hasta la marca de tu latitud: deben asomar "+u(c)+". Aprieta el prisionero.","Ancla los apoyos con pernos y comprueba la inclinaci\xF3n con un transportador: el disco forma "+(90-l).toFixed(1).replace(".",",")+"\xB0 con el suelo."],t.extra.push(["Por qu\xE9 funciona","El disco, la varilla y el suelo forman un tri\xE1ngulo rect\xE1ngulo. La parte de varilla bajo el disco mide el radio dividido por la tangente de la latitud. Al deslizarla cambia la inclinaci\xF3n, de "+s.span[0]+"\xB0 a "+s.span[1]+"\xB0. M\xE1s cerca del ecuador la varilla ser\xEDa demasiado larga."])}return e==="subsolaris"&&n.dome==="esfera completa"&&(t.use=t.use.replace(/^.*?mediodía\. /,"")+" La media esfera recoge el punto a cualquier hora. Tiene que ser transparente, porque el rayo la cruza antes de llegar al espejo.",t.why+=" Con la esfera completa se ve el mundo entero, a cambio de un punto algo menos brillante."),e==="vetro"&&(n.fix==="girado al sur"&&(t.set="Mide el desv\xEDo de la pared y escr\xEDbelo en el taller. Corta las cuatro patas con las longitudes de la lista: as\xED la placa mira al "+(n.latitude<0?"norte":"sur")+" aunque la pared no lo haga. Nivela el borde superior.",t.extra.push(["Cambiar de pared","Las l\xEDneas de la placa no dependen de la pared. Escribe el nuevo desv\xEDo y corta otras cuatro patas. La propia pared puede dar sombra a primera o a \xFAltima hora."])),pt(n,"table")&&t.extra.push([Li(n)==="analema"?"El ocho de arriba":"La gr\xE1fica de arriba",i?"Muestra cu\xE1nto adelanta o atrasa el Sol cada mes. Es una explicaci\xF3n: las curvas horarias ya incluyen esos minutos y no hay que sumarlos.":"Da los minutos que se suman a la hora del Sol seg\xFAn el mes."])),(Aa(n)||e==="libra"&&n.base!=="fija")&&(t.set+=" La base se inclina entre dos mejillas. El \xEDndice se\xF1ala la latitud: en casa, la tuya.",t.extra.push(["La base basculante","El reloj est\xE1 calculado para una latitud. Si lo llevas a otra, incl\xEDnalo la diferencia y volver\xE1 a ver el Sol igual que en casa."+(e==="libra"?" Vale para todo el hemisferio norte.":" Admite 15\xB0 a cada lado.")]),e==="libra"&&(t.steps=t.steps.map(s=>s.replace(/cuña/g,"horquilla")))),pt(n,"ring")&&e!=="patio"&&t.extra.push(["El anillo de zonas","Gira el aro hasta que tu ciudad quede frente a la hora le\xEDda. Cada ciudad queda entonces frente a su propia hora. El asterisco indica que en verano all\xED es una hora m\xE1s"+(i?".":". Con la escala solar, usa el nonio: pon la raya de los minutos del mes frente a la hora le\xEDda y tu ciudad marcar\xE1 la hora civil.")]),e!=="vetro"&&Li(n)&&t.extra.push(["El aro del a\xF1o",(Li(n)==="analema"?"Lleva dos veces el analema, la figura que dibuja el Sol si se mira a la misma hora todo el a\xF1o. Busca la fecha en el ocho: las rayas largas son el d\xEDa 1 de cada mes y las cortas, el 11 y el 21. La l\xEDnea que pasa por ese punto da los minutos, de +15 a \u221215.":"Cada mes tiene tres cifras, una por decena, con los minutos del d\xEDa central. La l\xEDnea dorada dibuja el mismo valor.")+" "+({"Ecuaci\xF3n del tiempo \xB7 la escala ya la incluye":"La escala de este reloj ya cuenta esos minutos: no los sumes.","Minutos que hay que girar la escala":"Son los minutos que se gira la escala ese d\xEDa."}[ka(n)]||"S\xFAmalos a la hora que marca el Sol.")]),["subsolaris","orbis","vetro"].includes(e)&&pt(n,"seasons")!=="ninguno"&&t.extra.push(["Las curvas del a\xF1o","Cada curva es el camino de la luz el d\xEDa 21 de un mes. El Sol sube y baja por la misma altura, as\xED que casi todas valen para dos meses. Una fecha propia tambi\xE9n se\xF1ala a su d\xEDa gemelo."]),e==="libra"&&i&&(t.use+=" Para leer la hora civil, gira el limbo la correcci\xF3n del d\xEDa antes de fijarlo con la pinza."),t}var f_={ES:"Europe/Madrid",GB:"Europe/London",DE:"Europe/Berlin",FR:"Europe/Paris",IT:"Europe/Rome",JP:"Asia/Tokyo",CN:"Asia/Shanghai",AR:"America/Argentina/Buenos_Aires",EC:"America/Guayaquil",PT:"Europe/Lisbon",IN:"Asia/Kolkata",NL:"Europe/Amsterdam"};function p_(n,e,t){return e==="ES"&&t<-13?"Atlantic/Canary":{"New York":"America/New_York",Sydney:"Australia/Sydney",S\u00EDdney:"Australia/Sydney","Ciudad de M\xE9xico":"America/Mexico_City","Los Angeles":"America/Los_Angeles"}[n]||f_[e]||""}function ul(n,e,t){let i=Date.parse(n+"T00:00Z")+e*1e3,a=new Intl.DateTimeFormat("en-GB",{timeZone:t,year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric",second:"numeric",hourCycle:"h23"}),r=i;for(let s=0;s<4;s++){let o=Object.fromEntries(a.formatToParts(r).map(c=>[c.type,+c.value])),l=Date.UTC(o.year,o.month-1,o.day,o.hour%24,o.minute,o.second)-i;if(!l)return(i-r)/36e5;r-=l}throw RangeError("Hora local inexistente")}function yd(){try{return JSON.parse(localStorage.getItem("solar.place.3"))||{}}catch{return{}}}function Lp(n){try{localStorage.setItem("solar.place.3",JSON.stringify({...yd(),...n,city:"Personalizada"}))}catch{}}var Pp=[["Zaragoza","ES",41.65,-.89],["Madrid","ES",40.42,-3.7],["Quito","EC",-.18,-78.47],["Buenos Aires","AR",-34.6,-58.38],["S\xEDdney","AU",-33.87,151.21]],Ip=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");function Dp({root:n,lat:e,lon:t,name:i,elev:a,zone:r,select:s,commit:o}){n.classList.add("sunPlace");let l=n.querySelector("#atlas"),c=n.querySelector("#matches"),u=document.createElement("small");u.setAttribute("role","status"),l.after(u);let h,d=()=>h?.setAttribute("transform","translate("+(180+Number(t.value))+" "+(90-Number(e.value))+")");for(let x of[e,t])x.addEventListener("input",d),x.addEventListener("change",()=>{x.value&&x.checkValidity()&&(i.value="",s.value="Personalizada",u.textContent="Verifica el huso de las coordenadas.")});function f([x,p,m,_]){if(m<Number(e.min)){u.textContent="Libra requiere una latitud del hemisferio norte.",s.value="Personalizada";return}i.value=x,e.value=(+m).toFixed(4),t.value=(+_).toFixed(4),s.value="Personalizada",a.value=0,c.replaceChildren();let v=p_(x,p,+_);v&&(r.value=v),u.textContent=v?"Comprueba la altitud del lugar.":"Verifica el huso y la altitud del punto elegido.",d(),o()}if(!s.options.length)for(let x of[...Pp.map(p=>p[0]),"Personalizada"])s.add(new Option(x,x));s.value="Personalizada",s.onchange=x=>{x.stopPropagation();let p=Pp[s.selectedIndex];p&&f(p)};function g(){l.innerHTML='<svg class="world" viewBox="0 0 360 180" aria-label="Elige un punto o introduce las coordenadas debajo"><path fill="#557575" fill-rule="evenodd" d="'+coast+'"/><path stroke="#b2d8d5" opacity=".32" d="M0 90H360M180 0V180"/><circle r="4" fill="#ffbf64" stroke="#151b1e" stroke-width="2"/></svg>';let x=l.firstChild;h=x.lastChild,d(),x.onclick=p=>{let m=new DOMPoint(p.clientX,p.clientY).matrixTransform(x.getScreenCTM().inverse());f(["","",Math.max(-90,Math.min(90,90-m.y)),Math.max(-180,Math.min(180,m.x-180))])},i.oninput=()=>{let p=Ip(i.value.trim());if(c.replaceChildren(),p.length<2)return;let m={London:"londres",Lisbon:"lisboa",Tokyo:"tokio",Beijing:"pekin","New York":"nueva york",Sydney:"sidney"};for(let _ of cities.filter(v=>Ip(v[0]).startsWith(p)||m[v[0]]?.startsWith(p)).slice(0,6)){let v=document.createElement("button");v.type="button",v.textContent=_[0]+" \xB7 "+_[1],v.onclick=()=>f(_),c.append(v)}}}if(typeof coast<"u"&&typeof cities<"u")g();else{let x=document.createElement("script");x.src="/sunring-design/atlas.js",x.onload=()=>{g(),document.dispatchEvent(new Event("solar-atlas"))},x.onerror=()=>u.textContent="Mapa no disponible. Puedes introducir las coordenadas.",document.head.append(x)}return d}var vd=Math.round,Jt=n=>(vd(n)>0?"+":vd(n)<0?"\u2212":"")+Math.abs(vd(n)),ws=n=>[Math.floor(Ft(n)/3600),Math.floor(Ft(n)/60)%60].map(e=>String(e).padStart(2,"0")).join(":"),_d=(n,e)=>{if(n.autoZone&&n.tz)try{return ul(e,43200,n.tz)}catch{}return n.zone};function bd(n){let e=At(n),t=Math.min(_d(n,e+"-01-01"),_d(n,e+"-07-01")),i=Gt(n),a=Qi(n.date),r=60*t-4*n.longitude,s=60*(n.zone-t),o=i.solar-a*60,l=o+r*60,c=l+s*60,u=Dt(e).days.map(f=>({...f,total:60*_d(n,f.date)-4*n.longitude-f.e})),h=[["Hora solar aparente",ws(i.solar),"La que marca la sombra. Son las 12 cuando el Sol cruza tu meridiano."],["Hora solar media",ws(o),Jt(-a)+" min \xB7 se resta la ecuaci\xF3n del tiempo del d\xEDa"],["Hora del huso",ws(l),Jt(r)+" min \xB7 4 minutos por cada grado que te separa del meridiano "+(t<0?"\u2212":"")+Math.abs(t*15)+"\xB0"],["Hora civil",ws(c),s?Jt(s)+" min \xB7 horario de verano":"Sin horario de verano en esta fecha"]],d=Array.from({length:12},(f,g)=>[1,15].map(x=>u.find(p=>p.month===g&&p.day===x)));return{steps:h,days:u,table:d,lon:r,winter:t}}var Md=[["A Coru\xF1a",-8.41,1],["Zaragoza",-.89,1],["Las Palmas",-15.42,0],["Ciudad de M\xE9xico",-99.13,-6],["Quito",-78.47,-5],["Buenos Aires",-58.38,-3]].map(([n,e,t])=>{let i=60*t-4*e;return{name:n,lon:e,zone:t,minutes:i,noon:ws(43200+i*60)}}),Sd="Ene Feb Mar Abr May Jun Jul Ago Sep Oct Nov Dic".split(" ");function m_(n,e,t,i,a={l:12,r:3,t:4,b:8}){let r=n.map(e),s=Math.floor((Math.min(...r)-2)/10)*10,o=Math.ceil((Math.max(...r)+2)/10)*10,l=o-s>70?20:10,c=f=>a.l+(t-a.l-a.r)*f/(n.length-1),u=f=>i-a.b-(f-s)*(i-a.b-a.t)/(o-s),h=[[]];r.forEach((f,g)=>{g&&Math.abs(f-r[g-1])>20&&h.push([]),h.at(-1).push([c(g),u(f)])});let d=[];for(let f=s;f<=o;f+=l)d.push([f,u(f)]);return{lines:h,ticks:d,x:c,y:u,values:r,w:t,h:i,pad:a,months:n.flatMap((f,g)=>f.day===1?[[Sd[f.month],c(g),c(g+15)]]:[])}}function g_(n,e,t,i={l:14,r:8,t:6,b:12},a=5){let r=c=>i.l+(e-i.l-i.r)*(c+18)/36,s=c=>t-i.b-(t-i.t-i.b)*(c+25)/50,o=c=>[r(-c.e),s(c.dec)],l=[];return n.forEach((c,u)=>{if(![1,11,21].includes(c.day))return;let h=o(c),d=o(n[(u+n.length-1)%n.length]),f=o(n[(u+1)%n.length]),g=Math.hypot(f[0]-d[0],f[1]-d[1]),x=[-(f[1]-d[1])/g,(f[0]-d[0])/g],p=[0,3].includes(c.month)?1:-1;l.push({day:c.day,at:h,normal:x,label:c.month===8?[h[0]-a*2.2,h[1]]:[h[0]+p*a*1.25*x[0],h[1]+p*a*x[1]],text:"1 "+Sd[c.month].toLowerCase()})}),{w:e,h:t,pad:i,line:[...n,n[0]].map(o),marks:l,xs:[-15,-10,-5,0,5,10,15].map(c=>[c,r(c)]),ys:[-20,-10,0,10,20].map(c=>[c,s(c)])}}function Up(n,e){let t=g_(e,360,420,{l:34,r:14,t:12,b:26},15),{w:i,h:a,pad:r}=t,s=n.createElement("figure"),o=l=>l.toFixed(1);return s.className="timeChart",s.innerHTML='<figcaption>El analema \xB7 altura del Sol y minutos que se suman</figcaption><svg viewBox="0 0 '+i+" "+a+'" role="img" aria-label="Analema del a\xF1o"><g class="net">'+t.xs.map(([,l])=>'<path d="M'+o(l)+" "+r.t+"V"+(a-r.b)+'"/>').join("")+t.ys.map(([,l])=>'<path d="M'+r.l+" "+o(l)+"H"+(i-r.r)+'"/>').join("")+'</g><g class="tags">'+t.xs.map(([l,c])=>'<text x="'+o(c)+'" y="'+(a-9)+'" text-anchor="middle">'+Jt(l)+"</text>").join("")+t.ys.map(([l,c])=>'<text x="'+(r.l-6)+'" y="'+o(c+3.5)+'" text-anchor="end">'+Jt(l)+"\xB0</text>").join("")+t.marks.filter(l=>l.day===1).map(l=>'<text x="'+o(l.label[0])+'" y="'+o(l.label[1]+3.5)+'" text-anchor="middle">'+l.text.slice(2)+"</text>").join("")+'</g><polyline points="'+t.line.map(l=>l.map(o).join(",")).join(" ")+'"/><g class="marks">'+t.marks.map(l=>'<circle cx="'+o(l.at[0])+'" cy="'+o(l.at[1])+'" r="'+(l.day===1?3.6:1.8)+'"/>').join("")+"</g></svg>",s}function wd(n,e,t,i){let s=m_(e,t,360,150,{l:34,r:8,t:10,b:22}),o=n.createElement("figure"),l=g=>g.toFixed(1);o.className="timeChart",o.innerHTML='<figcaption></figcaption><svg viewBox="0 0 360 150" role="img"><g class="net">'+s.ticks.map(([,g])=>'<path d="M'+s.pad.l+" "+l(g)+"H"+(360-s.pad.r)+'"/>').join("")+'</g><g class="tags">'+s.ticks.map(([g,x])=>'<text x="'+(s.pad.l-6)+'" y="'+l(x+3.5)+'" text-anchor="end">'+Jt(g)+"</text>").join("")+s.months.map(([g,,x])=>'<text x="'+l(x)+'" y="143" text-anchor="middle">'+g+"</text>").join("")+"</g>"+s.lines.map(g=>'<polyline points="'+g.map(x=>x.map(l).join(",")).join(" ")+'"/>').join("")+'<g class="cursor" visibility="hidden"><path d="M0 '+s.pad.t+"V"+(150-s.pad.b)+'"/><circle r="4"/></g></svg><output></output>';let[c,u,h]=o.children,d=u.querySelector(".cursor");c.textContent=i,u.setAttribute("aria-label",i);let f="Toca o recorre la curva para ver un d\xEDa.";return h.textContent=f,u.onpointermove=u.onpointerdown=g=>{let x=u.getBoundingClientRect(),p=Math.max(0,Math.min(e.length-1,Math.round(((g.clientX-x.left)*360/x.width-s.pad.l)/(360-s.pad.l-s.pad.r)*(e.length-1))));d.setAttribute("visibility","visible"),d.setAttribute("transform","translate("+l(s.x(p))+" 0)"),d.lastChild.setAttribute("cy",l(s.y(s.values[p]))),h.textContent=e[p].day+" "+Sd[e[p].month].toLowerCase()+" \xB7 "+Jt(s.values[p])+" min"},u.onpointerleave=()=>{d.setAttribute("visibility","hidden"),h.textContent=f},o}var{abs:Es,sqrt:x_,hypot:Ed,round:y_}=Math,Zi=n=>(n/1e3).toFixed(2).replace(".",",");function As(n){let{A:e,B:t,hours:i,hour:a,dates:r}=ei(n),s=x_(Math.max(0,e*e-t*t)),o=i.map(l=>{let[c,u]=a(l*60);return{h:l,x:c,y:u,west:Ed(c+e,u),east:Ed(c-e,u)}});return{A:e,B:Es(t),c:s,rows:o,dates:r.map(([l,c],u)=>({label:l.slice(8).replace(/^0/,"")+" "+zl[u>>1],y:c})),rope:2*e+2*s}}function Ts(n,e=178){let{A:t,B:i,c:a,rows:r,dates:s}=As(n),o=(e-52)/(2*t),l=Math.max(i*o,n.size*.23*o,16),c=2*l+44,u=(e-14)/2,h=16+l,d=(w,E)=>[u+w*o,h-E*o],f=[],g=[],x=(w,E=0)=>f.push({points:w,type:E}),p=(w,E,A,R=3,y=0)=>g.push({x:w,y:E,t:A,size:R,rot:y}),m=(w,E,A=.9)=>x(Array.from({length:17},(R,y)=>[w+A*Math.cos(y*Math.PI/8),E+A*Math.sin(y*Math.PI/8)])),_=(w,E,A,R=0)=>{let y=Es(w[1]-E[1])<1e-6;x([w,E]);for(let O of[w,E])x([[O[0]-1.1,O[1]+1.1],[O[0]+1.1,O[1]-1.1]]);let M=[(w[0]+E[0])/2,(w[1]+E[1])/2];y?p(M[0]+R,M[1]-2,A,3.2):p(M[0]+2.2,M[1],A,3.2,90)};x(Array.from({length:121},(w,E)=>d(t*Math.sin(E*Math.PI/60),i*Math.cos(E*Math.PI/60))),2),x([d(-t*1.05,0),d(t*1.05,0)],2),x([[u,h+l+3],[u,8]],1),x([[u-1.6,11],[u,7],[u+1.6,11]],1),p(u,4,"N",4.2),x([d(-.1225*2*t,.23*2*t),d(.1225*2*t,.23*2*t),d(.1225*2*t,-.23*2*t),d(-.1225*2*t,-.23*2*t),d(-.1225*2*t,.23*2*t)],2);for(let[w,E]of s.entries())if(w%2===0){let[A,R]=d(0,E.y);x([[A,R],[A+(w<12?-3:3),R]],1)}for(let{h:w,x:E,y:A}of r){let[R,y]=d(E,A),M=Ed(R-u,y-h)||1,O=Es(R-u)<4;m(R,y,1.1),p(O?R+(R<u?-4.4:4.4):R+(R-u)/M*4.6,y+(y-h)/M*4.6,String(w),3.6)}for(let[w,E]of[[-t,"O"],[t,"E"]]){let[A,R]=d(w,0);x([[A-1.5,R-1.5],[A+1.5,R+1.5]],1),x([[A-1.5,R+1.5],[A+1.5,R-1.5]],1),p(A+(w<0?-13.5:13.5),R,"Estaca "+E,2.7)}for(let w of[-a,a]){let[E,A]=d(w,0);m(E,A,.7),p(E,A+3.6,"F",2.8)}let v=h+l;_([u-t*o,v+17],[u+t*o,v+17],Zi(2*t)+" m");for(let w of[-t,t])x([[u+w*o,h+2],[u+w*o,v+18]],2);a*o>4&&(_([u-a*o,v+9],[u,v+9],Zi(a)+" m",a*o>30?-a*o*.2:0),_([u,v+9],[u+a*o,v+9],Zi(a)+" m",a*o>30?a*o*.2:0));let b=e-8;_([b,h-i*o],[b,h+i*o],Zi(2*i)+" m");for(let w of[-i,i])x([d(0,w),[b+1,h-w*o]],2);let[P]=d(-.1225*2*t,0);return p(P-2.4,h,Zi(.46*2*t)+" m",2.7,-90),p(e/2,c-3,"Escala aproximada 1:"+y_(1/o)+" \xB7 cotas en metros \xB7 F: focos de la elipse",2.9),{name:"plano-acotado",title:"Plano acotado",w:e,h:c,paths:f,texts:g,outline:[]}}function Ad(n,e){let{A:t,c:i,rope:a,rows:r}=As(n),s=Zi,o=r.reduce((l,c)=>Es(c.x)<Es(l.x)?c:l,r[0]);return["Clava una estaca en el centro. Cuelga una plomada de un tr\xEDpode sobre ella. Marca su sombra "+(e?"a las "+e+" del d\xEDa elegido, que es el mediod\xEDa solar":"en el mediod\xEDa solar")+". Esa l\xEDnea va de norte a sur.","Traza la perpendicular con un tri\xE1ngulo de 3, 4 y 5: mide 3 m sobre la l\xEDnea norte y 4 m sobre la otra. La diagonal debe medir 5 m.","Sobre la perpendicular, clava la estaca O a "+s(t)+" m al oeste del centro y la estaca E a "+s(t)+" m al este. Entre ellas hay "+s(2*t)+" m.","Para cada hora, engancha una cinta en cada estaca. Cruza las dos distancias de la tabla en el lado indicado y marca el punto.","Comprueba la curva con el m\xE9todo del jardinero: clava dos piquetes en los focos, a "+s(i)+" m del centro, y pasa una cuerda cerrada de "+s(a)+" m. Tensa la cuerda con una tiza y gira. La tiza pasa por todas las horas.","Mide el calendario desde el centro sobre la l\xEDnea norte\u2013sur. Coloca la losa con junio hacia el norte.","Antes de fijar nada, ponte sobre la fecha y comprueba dos horas separadas. La de las "+o.h+" es la m\xE1s pr\xF3xima a la l\xEDnea norte\u2013sur."]}var Ta=class{parse(e,t={}){t=Object.assign({binary:!1},t);let i=t.binary,a=[],r=0;e.traverse(function(m){if(m.isMesh){let _=m.geometry,v=_.index,b=_.getAttribute("position");r+=v!==null?v.count/3:b.count/3,a.push({object3d:m,geometry:_})}});let s,o=80;if(i===!0){let m=r*2+r*3*4*4+80+4,_=new ArrayBuffer(m);s=new DataView(_),s.setUint32(o,r,!0),o+=4}else s="",s+=`solid exported
`;let l=new V,c=new V,u=new V,h=new V,d=new V,f=new V;for(let m=0,_=a.length;m<_;m++){let v=a[m].object3d,b=a[m].geometry,P=b.index,w=b.getAttribute("position");if(P!==null)for(let E=0;E<P.count;E+=3){let A=P.getX(E+0),R=P.getX(E+1),y=P.getX(E+2);g(A,R,y,w,v)}else for(let E=0;E<w.count;E+=3){let A=E+0,R=E+1,y=E+2;g(A,R,y,w,v)}}return i===!1&&(s+=`endsolid exported
`),s;function g(m,_,v,b,P){l.fromBufferAttribute(b,m),c.fromBufferAttribute(b,_),u.fromBufferAttribute(b,v),P.isSkinnedMesh===!0&&(P.applyBoneTransform(m,l),P.applyBoneTransform(_,c),P.applyBoneTransform(v,u)),l.applyMatrix4(P.matrixWorld),c.applyMatrix4(P.matrixWorld),u.applyMatrix4(P.matrixWorld),x(l,c,u),p(l),p(c),p(u),i===!0?(s.setUint16(o,0,!0),o+=2):(s+=`		endloop
`,s+=`	endfacet
`)}function x(m,_,v){h.subVectors(v,_),d.subVectors(m,_),h.cross(d).normalize(),f.copy(h).normalize(),i===!0?(s.setFloat32(o,f.x,!0),o+=4,s.setFloat32(o,f.y,!0),o+=4,s.setFloat32(o,f.z,!0),o+=4):(s+="	facet normal "+f.x+" "+f.y+" "+f.z+`
`,s+=`		outer loop
`)}function p(m){i===!0?(s.setFloat32(o,m.x,!0),o+=4,s.setFloat32(o,m.y,!0),o+=4,s.setFloat32(o,m.z,!0),o+=4):s+="			vertex "+m.x+" "+m.y+" "+m.z+`
`}}};var{PI:gt,abs:$t,sin:Ei,cos:Ca,hypot:Cn}=Math,Ir=(n,e)=>Array.from({length:n},(t,i)=>e(i)),on=n=>Number(n.toFixed(3));function Np(n){return(n||"").split("M").slice(1).map(e=>(e.match(/[-.\d]+,[-.\d]+/g)||[]).map(t=>{let[i,a]=t.split(",").map(Number);return[i-180,90-a]}))}function zp(n,e=1,t=[],i=di(n)){let a=n.model,r=On(a,n.size,n),{R:s,D:o,b:l}=r,c=[],u=[];if(yt[a])return Gs(n);let h=!1,d=(D,T=0)=>{let S=[];function L(){S.length>1&&c.push({points:S,type:T,rim:h}),S=[]}for(let B of D){if(!B){L();continue}S.length&&Cn(...B.map((k,q)=>k-S[S.length-1][q]))>s*.32&&T===2&&L(),S.push(B)}L()},f=(D,T,S)=>u.push({p:D,t:String(T),rim:h,big:S}),g=a==="cielo"||a==="chronos",x=a==="polaris",p=a==="subsolaris",m=a==="vetro",_=_s(n),v=at(n),b=Dt(At(n)),P=b[i?"up":"down"],w=p&&wi(n.latitude,ri(n.latitude,un(n.date||"2026-06-08")),n.dome==="esfera completa"),E=(D,T,S=0)=>[...Lt(D,T,S),T];if(g||x){h=!0;let D=n.division||(a==="chronos"?1:5);for(let T=0;T<1440;T+=D){let S=((T-_+1440)%1440-720)*gt/720;if(a==="chronos"&&$t(S)>gt/2+1e-8||a==="cielo"&&v&&gt-$t(Math.atan2(Ei(S),Ca(S)))<.17)continue;let L=T%60===0,B=T%15===0,k=(L?.32:B?.24:T%5===0?.16:.1)*(x?6.6:l),q=U=>x?E(s-U,S,e):E(s,S,-l/2+U);d([q(.1),q(.1+k)],L?1:0),L&&f(q(x?4.25:l*.7),T/60)}if(a==="cielo"&&v){let T=at(n)?-_+Wn(n):0,S=B=>E(s,gt+(T-B.e)*gt/720,B.dec/23.44*l*.36),L=b.days;d([...L.filter((B,k)=>k%4===0),L[0]].map(S),1);for(let B of L)if(B.day===1){let k=S(B);d([E(s,k[3]-.012,k[2]),E(s,k[3]+.012,k[2])])}}if(x&&v)for(let T=-20;T<=20;T++){let S=(T-_+1440)%1440*gt/720;d([E(s-6.2,S,e),E(s-(T%5?5.6:5),S,e)],T?0:1)}if(!x)return{lines:c,labels:u};h=!1}let A=n.latitude*Ge,R=(D,T)=>{if(x)return T*e<0?null:Lt((s-8)*(1-$t(T)/(gt/2)),D,e);let S=Cr(A,D,T),L=Rr(a,r,n,S);return!L||(p?w.inside(L.map(B=>B/s))<0:Cn(...L)>s)?null:L};if(!m){if(n.map!==!1)for(let D of t)d(D.map(([T,S])=>R((n.longitude-T)*Ge,S*Ge)),2);if(x){for(let D=0;D<24;D++)d([Lt(1.2,D*gt/12,e),Lt(s-8,D*gt/12,e)]);for(let D=1;D<=5;D++)d(Ir(121,T=>Lt((s-8)*D/6,T*gt/60,e)));for(let D=-180;D<180;D+=5){let T=(n.longitude-D)*Ge;d([Lt(s-8,T,e),Lt(s-(D%15?8.9:9.8),T,e)],D%15?0:1),D%15===0&&f(Lt(s-11.4,T,e),D===-180?"12":(D>0?"+":D<0?"\u2212":"")+$t(D/15),.62)}return{lines:c,labels:u}}}let y=m&&pt(n,"table"),M=D=>D&&$t(D[0])<s*.95&&D[1]<o*(y?.035:.2)&&D[1]>-o*.56,O=[];for(let D=0;D<24;D++){let T=(D-12)*gt/12;if(m&&v){let S;for(let[L,B]of[[0,b.up],[1,b.down]])d(B.filter((k,q)=>q%4===0||q===B.length-1).map(({dec:k,e:q})=>{let U=Cr(A,Vs(n,D*60,q),k*Ge),W=U[2]>0?Rr(a,r,n,U):null;return!M(W)||W[1]<-.52*o?null:((!S||W[1]<S[1])&&(S=W),W)}),L);if(S){let L=[S[0]*.985,S[1]-o*.028,0],B=()=>[-1,1].every(k=>Cn(L[0]-k*(s-r.inset),L[1]+.58*o-r.inset)>o*.08);for(let k=0;k<8&&!B();k++)L[0]-=Math.sign(L[0])*o*.01;B()&&O.every(k=>Cn(k[0]-L[0],k[1]-L[1])>o*.035)&&(f(L,D),O.push(L))}}else if(m){let S=Sa(n),L=null;for(let q=-23;q<=23;q+=2){let U=Cr(A,T,q*Ge);if(U[2]>0&&S.transform(U)[2]>0){L=Rr(a,r,n,U);break}}if(!L)continue;let B=Math.min(s/$t(L[0]),(L[1]>0?.22:.58)*o/$t(L[1]));if(!Number.isFinite(B))continue;d([[0,0,0],L.map(q=>q*B*.84)],D===12?1:0);let k=L.map(q=>q*B*.91);for(let q=0;q<12&&[.22,-.58].some(U=>Cn($t(k[0])-(s-r.inset),k[1]-(U>0?U*o-r.inset:U*o+r.inset))<.075*o);q++)k=k.map(U=>U*.97);O.every(q=>Cn(q[0]-k[0],q[1]-k[1])>4)&&(f(k,D),O.push(k))}else{let S=W=>d(P.filter((j,G)=>G%4===0||G===P.length-1).map(({dec:j,e:G})=>R(Vs(n,W,G),j*Ge)),W===720?1:0);v?S(D*60):d(Ir(91,W=>R(T,(W-45)*Ge)),D===12?1:0),p&&(v?S(D*60+30):d(Ir(47,W=>R(T+gt/24,(W-23)*Ge))));let L=p?w.j<0:n.latitude<0,B=P.reduce((W,j)=>(L?j.dec>W.dec:j.dec<W.dec)?j:W),k=v?Vs(n,D*60,B.e):T,q=(p?27:28)*Ge*(L?-1:1),U=R(k,-q)||(p?null:R(k,q)||R(k,0));U&&O.every(W=>Cn(W[0]-U[0],W[1]-U[1],W[2]-U[2])>4)&&(f(U,D),O.push(U))}}return fh(n,v&&!m?i:void 0).forEach(({dec:D,t:T,own:S},L)=>{let B=Ir(361,ce=>{let me=Cr(A,(ce-180)*Ge,D*Ge);if(m&&me[2]<=0)return null;let fe=m?Rr(a,r,n,me):R((ce-180)*Ge,D*Ge);return m&&!M(fe)?null:fe});d(B,S||D===0||$t(D)>23.4?1:0);let k=B.filter(Boolean),q=m||p?.62:.78,U=q*o*(m?.036:p?.04:.032),W=T.length*U*.52,j=ce=>O.some(me=>$t(me[0]-ce[0])<(W+(me.wide||o*.035))/2&&Cn(me[1]-ce[1],(me[2]||0)-(ce[2]||0))<U*1.02)||!!m&&[-1,1].some(me=>Cn(ce[0]-me*(s-r.inset),ce[1]+.58*o-r.inset)<o*.08),G=ce=>m?M(ce)&&$t(ce[0])+W/2<s*.96:Cn(ce[0],ce[1])+W*.3<s*.95,J=[],de=p?Math.floor(k.length*.2):0;for(let ce of L%2?[k.slice().reverse(),k]:[k,k.slice().reverse()]){!p&&ce.length>3&&J.push([ce[0][0]+Math.sign(ce[0][0])*(W/2+U*.3),ce[0][1],0]);for(let me of ce.slice(de)){if(J.length>700)break;Cn(...me.map((fe,ne)=>fe-ce[0][ne]))>W*.62&&J.push(m?[me[0],me[1]+U*.6,0]:me)}}let te=J.find(ce=>(p||G(ce))&&!j(ce));te&&(f(te,T,q),O.push(Object.assign([...te],{wide:W})))}),m?(d([[-2,0,0],[2,0,0]],1),d([[0,2,0],[0,-2,0]],1)):p||f([0,s-2.5,0],"N"),{lines:c,labels:u}}function Ra(n,e=[]){let t=n.model,i=On(t,n.size,n),{R:a,D:r,H:s,b:o,aperture:l}=i,c=[],u=t==="polaris",h=t==="cielo"||t==="chronos",d=t==="vetro",f=t==="subsolaris",g=n.latitude<0?180:0,x=n.dome==="esfera completa",p=t==="cielo"?Td(n):0,m=(A,R,y,M,O,z,D,T=2.4,S=()=>0)=>{let L=[],B=[];for(let{points:q,type:U,rim:W}of O.lines){let j=[],G=()=>{j.length>1&&L.push({points:j,type:U,rim:W}),j=[]};for(let J of q){let de=z(J);de?j.push(de):G()}G()}for(let{p:q,t:U,rim:W,big:j}of O.labels){let G=z(q);G&&B.push({x:G[0],y:G[1],t:U,rim:W,size:(j||1)*T,rot:S(G,W)})}let k={name:A,title:R,w:y,h:M,paths:L,texts:B,outline:D};return c.push(k),k},_=(A,R=a,y=a)=>({r:A,x:R,y}),v=(A,R)=>({points:[[0,0],[A,0],[A,R],[0,R]]});if(yt[t])return w();if(Nt(n)){let A=r/160;for(let S of Ra({...n,size:160,stand:"de mesa",ring:!1,table:!1},e))(S.name==="norte"||S.name==="sur")&&c.push(Fp(S,A));let{low:R,span:y,radius:M}=i.floorRod,O=R[0]-R[1]+8,z=Math.max(30,2*gt*M),D={lines:[],labels:[]};for(let S=y[0];S<=y[1];S++){let L=R[0]+4-i.floorRod.reach(S);D.lines.push({points:[[0,L],[S%5?3:6,L]],type:S%5?0:1}),S%5===0&&D.labels.push({p:[10,L],t:S+"\xB0"})}let T=[];for(let S of v_)if(S.latitude*n.latitude>0){let L=R[0]+4-i.floorRod.reach($t(S.latitude));if($t(S.latitude)<y[0]||$t(S.latitude)>y[1]||T.some(B=>$t(B-L)<3))continue;T.push(L),D.labels.push({p:[21,L],t:S.name,big:.8})}return m("varilla-latitud","Escala de latitud de la varilla",z,O,D,S=>S,[v(z,O)],2.6),w()}let b=at(n)&&(f||t==="orbis"),P=di(n);for(let[A,R]of u?[[1,P],[-1,P]]:b?[[1,P],[1,!P]]:[[1,P]]){let y=zp(n,A,e,R),M=b?R?"diciembre-junio":"junio-diciembre":"",O=b?" \xB7 "+ah[R?"up":"down"]:"";if(f){let z=wi(n.latitude,ri(n.latitude,un(n.date||"2026-06-08")),x);y.lines.push({points:Ir(241,D=>{let T=D*gt/120;return z.at(T,z.reach(T)*.999).map(S=>S*a)}),type:1}),y.labels.push({p:z.at(gt/2,z.reach(gt/2)*.9).map(D=>D*a),t:z.j>0?"N":"S"})}if(h){let z=(t==="cielo"?2:1)*gt*a;m("banda-interior","Banda horaria interior",z,o,y,D=>{let T=D[3]-p;return[z/2+(p?Math.atan2(Ei(T),Ca(T)):T)*a,o/2-D[2]]},[v(z,o)],Math.min(o*.36,gt*a/12*.36),()=>g)}else if(f)for(let z=0;z<24;z++){let D=gt/24,T=(2*z+1)*D,S=2*a*D,L=k=>{let q=Math.atan2(k[0],k[1])-T,U=Math.atan2(Ei(q),Ca(q));if($t(U)>D+1e-8)return null;let W=Math.atan2(Cn(k[0],k[1]),k[2]);return[S/2+a*U*Ei(W),a*W]},B=Ir(101,k=>{let q=gt/2*(k<51?k:101-k)/50;return[S/2+(k<51?1:-1)*a*D*Ei(q),a*q]});y.lines.some(k=>k.points.some(L))&&m((M&&M+"-")+"huso-"+String(z+1).padStart(2,"0"),"Huso "+(z+1)+" de 24"+O,S,a*gt/2,y,L,[{points:B}],2.3)}else if(d){let z=m("fachada","Fachada",r,i.h,y,D=>[a+D[0],r*.22-D[1]],[v(r,i.h),...[-1,1].flatMap(D=>[i.inset,i.h-i.inset].map(T=>_(2.6,a+D*(a-i.inset),T)))],r*.036);if(pt(n,"table")){let D=Ch(n,.13*r,.022*r,.74*r,.155*r,r*.0165,at(n)?"Ecuaci\xF3n del tiempo \xB7 los ochos ya la incluyen":ka(n));z.paths.push(...D.paths),z.texts.push(...D.texts)}}else m(u?A>0?"norte":"sur":"difusor"+(M&&"-"+M),u?"Cara "+(A>0?"norte":"sur"):"Escala del difusor"+O,r,r,y,z=>[a+A*z[0],a-z[1]],[_(a),...u?[_(A>0?a-6:a-7.25),_(A>0?a-6.25:a-7.5),_(1.12)]:[]],u?3:r*.032,([z,D],T)=>u&&T?Math.atan2(z-a,a-D)/Ge+180:0)}if(i.rim&&(h||u)&&c.push(gh(i,t==="cielo"&&n.mount==="colgante")),(t==="cielo"||u&&at(n))&&E(),t==="orbis"){let A=i.mask;m("mascara","M\xE1scara del orificio",2*A,2*A,{lines:[],labels:[]},null,[_(A,A,A),_(l/2,A,A)])}return w();function w(){return pt(n,"ring")&&c.push(...qs(n,Ss(n))),pt(n,"table")&&!d&&c.push(Zs(n,Ss(n),pt(n,"ring"))),c}function E(){let{days:A}=Dt(At(n)),R="EFMAMJJASOND";if(t==="cielo"){let k=2*a*Math.tan(24.5*Ge),q=16,U={lines:[{points:[[q/2,0],[q/2,k]],type:1}],labels:[]};for(let W of A)if(W.day===1||W.day===15){let j=k/2-a*Math.tan(W.dec*Ge),G=W.month<6?-1:1;U.lines.push({points:[[q/2,j],[q/2+G*(W.day===1?3:1.6),j]],type:0}),W.day===1&&U.labels.push({p:[q/2+G*(W.month%2?6:4.6),j],t:R[W.month]})}for(let W of n.dates||[]){let j=A.find(J=>J.date.slice(5)===W.d),G=k/2-a*Math.tan(j.dec*Ge);U.lines.push({points:[[q/2-3.4,G],[q/2+3.4,G]],type:1}),U.labels.push({p:[q/2+(j.month<6?5:-5),G],t:W.name||W.d.slice(3)+"/"+W.d.slice(0,2),big:Math.min(.8,5/((W.name||"00/00").length||1))})}m("regla-fechas","Regla de fechas",q,k,U,W=>W,[v(q,k)],1.9)}if(!at(n))return;let y=Wn(n),M=122,O=52,z=k=>9+k*109/(A.length-1),D=k=>y-k.e,T=Math.floor((y-17)/5)*5,S=Math.ceil((y+15)/5)*5,L=k=>O-7-(k-T)*(O-13)/(S-T),B={lines:[],labels:[]};for(let k=T;k<=S;k+=5)B.lines.push({points:[[9,L(k)],[118,L(k)]],type:2}),B.labels.push({p:[5,L(k)],t:String(k)});A.forEach((k,q)=>{k.day===1&&B.lines.push({points:[[z(q),L(T)],[z(q),L(S)]],type:2}),k.day===15&&B.labels.push({p:[z(q),O-3.5],t:R[k.month]})}),B.lines.push({points:A.map((k,q)=>[z(q),L(D(k))]),type:1}),m("tarjeta-correccion","Minutos que se suman a la hora solar",M,O,B,k=>k,[v(M,O)],2.4)}}var Td=n=>gt/2+(30-(_s(n)%60+60)%60)*gt/720,v_=Ii;function Fp(n,e){let t=i=>i.map(a=>a*e);return{...n,w:n.w*e,h:n.h*e,paths:n.paths.map(i=>({...i,points:i.points.map(t)})),texts:n.texts.map(i=>({...i,x:i.x*e,y:i.y*e,size:i.size*e})),outline:n.outline.map(i=>i.points?{points:i.points.map(t)}:{r:i.r*e,x:i.x*e,y:i.y*e}),...n.fills?{fills:n.fills.map(i=>i.map(t))}:{}}}function Cd(n,e,t){if(Nt(n))return Fp(Cd({...n,size:160,stand:"de mesa"},e,t),n.size/160);let i=n.model,{R:a,D:r}=On(i,n.size,n);if(yt[i]){let o=ei(n).A*1.25,l=Gs(n),c=([h,d])=>[o+h,o-d],u=n.latitude<0?180:0;return{w:2*o,h:2*o,paths:l.lines.map(h=>({...h,points:h.points.map(c)})),texts:l.labels.map(({p:h,t:d,big:f})=>{let[g,x]=c(h);return{x:g,y:x,t:d,size:o*(f?.05:.031),rot:u,big:f}}),outline:[]}}if(i==="subsolaris"){let o=zp(n,1,t),l=c=>{let u=Math.atan2(Cn(c[0],c[1]),c[2])/(gt/2)*a,h=Math.atan2(c[0],c[1]);return[a+u*Ei(h),a-u*Ca(h)]};return{w:r,h:r,paths:o.lines.map(c=>({...c,points:c.points.map(l)})),texts:o.labels.map(({p:c,t:u,big:h})=>{let[d,f]=l(c),g=Math.atan2(c[0],c[1]);return{x:d,y:f,t:u,size:r*.04*(h||1),rot:0,basis:[Ca(g),Ei(g),Ei(g),-Ca(g)]}}),outline:[],bold:!0}}let s=Ra(n,t)[i==="polaris"&&e<0?1:0];return s.bold=i==="orbis",i==="polaris"&&n.map!==!1&&t&&(s.fills=t.filter(o=>o.some(([,l])=>l*e>0)).map(o=>o.map(([l,c])=>{let u=Math.max(0,c*e)*Ge,h=(n.longitude-l)*Ge,d=(a-8)*(1-u/(gt/2));return[a+e*d*Ei(h),a-d*Ca(h)]}))),s}var __=["#142b2e","#a05b23","#54837f"];function Op(n,e){let t=yt[n.model]?sh(n):{};for(let i of[...yt[n.model]?[Ts(n)]:[],...Ra(n,e)])t[i.name+".svg"]=Rd(i);return t}function Rd({w:n,h:e,paths:t,texts:i,outline:a}){let r=s=>s.points?'<path d="M'+s.points.map(o=>o.map(on).join(" ")).join("L")+'Z"/>':'<circle cx="'+on(s.x)+'" cy="'+on(s.y)+'" r="'+on(s.r)+'"/>';return'<svg xmlns="http://www.w3.org/2000/svg" width="'+on(n+4)+'mm" height="'+on(e+4)+'mm" viewBox="-2 -2 '+on(n+4)+" "+on(e+4)+'"><g fill="none" stroke="#146061" stroke-width=".12">'+a.map(r).join("")+t.map(s=>'<path stroke="'+__[s.type]+'" stroke-width="'+[.16,.24,.12][s.type]+'" d="M'+s.points.map(o=>o.map(on).join(" ")).join("L")+'"/>').join("")+'</g><g fill="#172c2a" text-anchor="middle" font-family="Georgia,serif">'+i.map(s=>'<text font-size="'+on(s.size)+'" x="'+on(s.x)+'" y="'+on(s.y)+'" dominant-baseline="central"'+(s.rot?' transform="rotate('+on(s.rot)+" "+on(s.x)+" "+on(s.y)+')"':"")+">"+s.t+"</text>").join("")+"</g></svg>"}var Bp={magic:"0.16.0",dial:"0.6.0",digital:"0.11.0",video:"0.8.0",picture:"0.8.0",poem:"0.8.0",calendar:"0.8.0",ring:"0.9.1",engine:"0.6.0",custom:"0.8.0",planar:"0.12.0",shadow:"0.4.1"};var dl=n=>Math.abs(n.latitude).toFixed(2).replace(".",",")+"\xB0 "+(n.latitude<0?"S":"N")+" \xB7 "+Math.abs(n.longitude).toFixed(2).replace(".",",")+"\xB0 "+(n.longitude<0?"O":"E"),hl="No mires nunca al Sol, ni directamente ni a trav\xE9s de una pieza \xF3ptica.";function fl(n,e,t,i){let a=(r,s)=>r.toUpperCase()+`
`+s.join(`
`);return["SunDial \xB7 "+e.name+" \xB7 "+e.label+`
Prototipo `+Bp.dial+" \xB7 medidas en mm",a("Este ejemplar",[(n.locality?n.locality+" \xB7 ":"")+dl(n),"Fecha de ajuste "+n.date+" \xB7 UTC "+(n.zone>=0?"+":"")+n.zone,...e.adjust?[e.adjust+": "+n.setting]:[],t]),a("Piezas",i.map(r=>r.qty+" \xD7 "+r.label+" \xB7 "+r.material+" \xB7 "+r.size.map(s=>s.toFixed(1)).join(" \xD7 ")+(r.note?`
    `+r.note:""))),a("Contenido",["piezas/   s\xF3lidos STL en su orientaci\xF3n de impresi\xF3n","corte/    contornos SVG a escala real para l\xE1ser o fresadora","escalas/  graduaciones SVG a escala real","piezas.csv y cuaderno.pdf  lista de materiales y gu\xEDa ilustrada"]),a("Montaje",e.steps.map((r,s)=>s+1+". "+r)),a("Orientaci\xF3n",[e.set]),a("Lectura",[e.use]),a("Comprobaci\xF3n",[e.check]),a("Geometr\xEDa",[e.math]),a("Antes de fabricar",["Imprime las escalas al 100 %, sin ajustar a la p\xE1gina, y mide una de ellas.","Haz una probeta de cada encaje. Las muescas tienen 0,1 mm de holgura por lado. Compensa el ancho de corte de tu m\xE1quina.","Los s\xF3lidos son nominales. No hay validaci\xF3n f\xEDsica ni garant\xEDa de precisi\xF3n.","Torniller\xEDa, adhesivos, pel\xEDculas y acabado \xF3ptico no se incluyen."]),hl,"Dise\xF1o propio"+(n.model?" inspirado en un principio de lectura conocido \xB7 "+rl(n.model):"")+`.
Costas de Natural Earth. C\xE1lculo solar de SunEngine, sin refracci\xF3n atmosf\xE9rica.`].join(`

`)+`
`}var{sin:Kn,cos:Ai,PI:dt,max:kt,min:xn,sqrt:Pd,tan:kp}=Math,Lr=n=>new V(...n),oi=(n=0)=>new Ne().set(0,0,1,n,1,0,0,0,0,1,0,0,0,0,0,1),Kt=(n,e,t)=>new Ne().makeTranslation(n,e,t),St=4,pl=3;function Vp(n,e,t,i){let{inner:a,rim:r}=n,s=e+kt(2.6,n.D*.022),o=[],l=1.1,c=xn(3.4,(r-a)*.62),u=(b,P,w)=>sn(a,b,P,w),h=b=>{let P=t[0],w=t[1],E=Math.asin(s/a),A=[[P,-s],[P,-e],[w,-e],[w,e],[P,e],[P,s]];return{a:E,pts:b>0?A:A.map(([R,y])=>[-R,-y])}},d=b=>[[b*l,b*Pd(a*a-l*l)],[b*l,b*(a+c)],[-b*l,b*(a+c)],[-b*l,b*Pd(a*a-l*l)]],f=Math.acos(l/a),g=h(1);if(i){let b=h(-1);return o.push(...g.pts,...u(g.a,f,40),...d(1).slice(1,3),...u(dt-f,dt-b.a,40),...b.pts,...u(dt+b.a,dt+f,40),...d(-1).slice(1,3),...u(2*dt-f,2*dt-g.a,40)),{outline:Bt(r,180),holes:[Pa(o)]}}let x=.3,p=(a+r)/2,m=(r-a)/2,_=dt/2+x,v=(b,P)=>sn(m,P,P+dt,14,p*Ai(b),p*Kn(b)).slice(1,-1);return o.push(...sn(r,-_,_,160),...v(_,_),...u(_,dt-f,8),...d(1).slice(1,3).reverse(),...u(f,g.a,40),...g.pts.slice().reverse(),...u(-g.a,-f,40),...d(-1).slice(1,3).reverse(),...u(-(dt-f),-_,8),...v(-_,dt-_)),{outline:Pa(o),holes:[]}}function Pa(n){return n.filter((e,t)=>{let i=n[(t+1)%n.length];return Math.hypot(e[0]-i[0],e[1]-i[1])>.02})}function Cs(n){let e=n.model,t=On(e,n.size,n),{R:i,D:a,t:r,b:s,L:o,H:l,inner:c,rim:u,aperture:h}=t,d=[],f=a/120,g=(w,E,A,R,{place:y,split:M=[0,0,1],opacity:O=1,frame:z="local",qty:D=1,flat:T,contour:S,note:L="",spare:B,context:k,length:q}={})=>{let U=A.clone();y&&A.applyMatrix4(y),d.push({name:w,label:E,geo:A,print:U,flat:T,material:R,split:M,opacity:O,frame:z,qty:D,contour:S,note:L,spare:B,context:k,length:q})},x=(w,E,A,R,y,M,O={})=>{g(w,E,Xi(A,R,y,O.edge??xn(.5,y*.12)),M,{...O,contour:{outline:A,holes:R,thick:y}})},p=(w,E,A,R,y={})=>{let M=A,O=c-xn(3,.04*a),z=xn(2.6,1.4+.01*a),D=[[1,M],[1,O+1.6],[z,O+.7],[z,O-.7],[1.35,O-1.7],[1.75,O-2.6],[1,O-4]],T=R?2*kt(...R.map(S=>S[0])):2;g(w,E,Qe([[0,-M],...D.map(([S,L])=>[S,-L]),...R||[],...D.slice().reverse(),[0,M]]),"acero",{split:[0,0,1.9],note:(R&&T>2.5?"Torneado de una pieza \xB7 \xD8 m\xE1ximo "+T.toFixed(1)+" mm \xB7 ":"\xD8 2 mm \xB7 ")+"largo "+(2*M).toFixed(1)+" mm",...y})},m=()=>{let w=u-c,E=u+kt(11,.15*a),A=.42,R=kt(4,.045*a),y=[.115*a,.07*a,.062*a,.105*a],M=.075*a;t.floor=-E-2*R;let O=B=>{let k=B*Kn(A),q=-B*Ai(A),U=[(u+2.4*f+1.2)*Kn(A+.035),-(u+2.4*f+1.2)*Ai(A+.035)],W=Ea([U,[y[1]+.05*a,-u-.035*a],[y[2],-E+.055*a],[y[3],-E]],12),j=[[k,q],...W,[M,-E],[M,-E-2*R]];return Pa([...sn(B,-dt/2-A,-dt/2+A,36),...j.slice(1),...j.slice(1).reverse().map(([G,J])=>[-G,J])])},z=[0,-u-kt(4.6,.045*a)],D=Bt(1.65,24,...z);for(let B of[-1,1])x(B<0?"mejilla-izquierda":"mejilla-derecha","Mejilla de la cuna",O(u-.72*w),[D],pl,"nogal",{place:oi(B<0?-St/2-pl-.1:St/2+.1),frame:"world",split:[B*.75,0,-.35],note:"Placa de 3 mm. Se cortan dos iguales"});x("separador","Separador y tope del aro",O(u+.15),[D],St,"laton",{place:oi(-St/2),frame:"world",split:[0,0,-.75],note:"Placa de 4 mm. El arco superior apoya el canto del aro"});let T=ji(St+2*pl+.4,2*M+.3),S=.36*a;x("base","Base con caja para la cuna",Bt(S,144),[T],R,"nogal",{place:Kt(0,0,-E-R),frame:"world",split:[0,0,-1.25],edge:R*.28}),x("zocalo","Z\xF3calo",Bt(S+.055*a,144),[T],R,"patina",{place:Kt(0,0,-E-2*R),frame:"world",split:[0,0,-1.75],edge:R*.28});let L=[[1.65,0],[4.6,0],[5,.5],[5,2.6],[4.2,3.4],[2.6,3.4],[2.6,4.4],[1.65,4.4]];for(let B of[-1,1]){let k=St/2+pl+.1;g(B<0?"pomo-izquierdo":"pomo-derecho","Pomo de apriete M3",Qe(L),"laton",{frame:"world",split:[B*1.35,0,-.35],note:"\xD8 10 \xD7 4,4 mm. Pasador M3 \xD7 25",place:new Ne().set(0,0,B,B*k,0,B,0,z[0],-1,0,0,z[1],0,0,0,1)})}},_=()=>{let w=u-c,E=.2,A=u+7,R=A+7;t.floor=-u-.42*a;let y=D=>Pa([...sn(D,dt/2-E,dt/2+E,20),...Ea([[-(u+2)*Kn(E),(u+2)*Ai(E)],[-5,A-1.5],[-3.6,A+2.4],[0,A+3.8],[3.6,A+2.4],[5,A-1.5],[(u+2)*Kn(E),(u+2)*Ai(E)]],7)]),M=Bt(1.65,24,0,A);for(let D of[-1,1])x(D<0?"abrazadera-izquierda":"abrazadera-derecha","Mejilla de la argolla",y(u-.6*w),[M],2,"laton",{place:oi(D<0?-St/2-2.1:St/2+.1),frame:"world",split:[D*.5,0,.5],note:"Placa de 2 mm. Se cortan dos iguales. El eje de simetr\xEDa es el \xEDndice de latitud"});x("corredera","Separador de la argolla",y(u+.15),[M],St,"patina",{place:oi(-St/2),frame:"world",split:[0,0,.7],note:"Placa de 4 mm. Desliza sobre el canto"});let O=5.6,z=Array.from({length:20},(D,T)=>{let S=T*dt/10;return[O+1.1*Ai(S),1.1*Kn(S)]});g("argolla","Argolla de suspensi\xF3n",Qe(z),"oro",{place:new Ne().makeTranslation(0,0,A+O-.4).multiply(new Ne().makeRotationX(dt/2)),frame:"world",split:[0,0,.95],note:"Aro abierto de alambre \xD8 2,2 mm. Pasa por el taladro de las tres placas"}),g("cordon","Cord\xF3n",Ms(0,.7,0,.34*a),"nogal",{place:Kt(0,0,A+2*O-1.5),frame:"world",split:[0,0,1.2],context:!0})},v=(w,E,A)=>{let R=kt(12,.15*a);t.floor=-R-3;let y=[[0,-R],[w+.07*a,-R],[w+.08*a,-R+1],[w+.08*a,-R+.26*R],[w+.065*a,-R+.34*R],...Ea([[w+.05*a,-R+.4*R],[w+.027*a,-R+.55*R],[w+.027*a,-R+.75*R],[w+.045*a,-R+.88*R]],6),[w+.05*a,-R+.9*R],[w+.05*a,-.6],[w+.045*a,0],...E];g(A,"Peana torneada",Qe(y),"nogal",{split:[0,0,-1],frame:"world",note:"\xD8 "+(2*(w+.08*a)).toFixed(1)+" \xD7 "+R.toFixed(1)+" mm"});for(let M=0;M<3;M++){let O=M*2*dt/3-dt/2,z=w*.86;g("pie-"+(M+1),"Pie de nivelaci\xF3n",Qe([[0,0],[4.2,0],[5,.7],[5,2.3],[4,3],[0,3]]),"laton",{place:Kt(z*Ai(O),z*Kn(O),-R-3),split:[0,0,-1.45],frame:"world",note:"\xD8 10 \xD7 3 mm. Tres unidades iguales"})}};if(yt[e]){let{hour:w,hours:E}=ei(n),A=a*.009,R=.024*a;for(let y of E)g("marca-"+y,"Baldosa horaria",Qe([[0,-A],[R,-A],[R,-.22*A],[R*.93,0],[0,0]]),"laton",{place:Kt(...w(y*60)),split:[0,0,.32],frame:"world",note:"\xD8 "+(2*R).toFixed(0)+" \xD7 "+A.toFixed(0)+" mm. "+E.length+" unidades iguales"});x("calendario","Losa del calendario",si(-.1225*a,-.23*a,.1225*a,.23*a,.02*a),[],A,"piedra",{place:Kt(0,0,-A),split:[0,0,.7],frame:"world",edge:A*.2}),t.floor=-A}else if(e==="cielo"||e==="chronos"){let w=e==="cielo",E=xn(.8,s*.09),A=[[i,-s/2],[i+r,-s/2],[i+r,-s/2+E],[i+r-.5,-s/2+2*E],[i+r-.5,s/2-2*E],[i+r,s/2-E],[i+r,s/2],[i,s/2]];g(w?"ecuador":"limbo",w?"Aro ecuatorial":"Limbo semicil\xEDndrico",w?Qe(A):Qe(A,dt),"laton",{place:w?null:new Ne().makeRotationZ(dt),split:[0,-.55,0],note:"Banda de "+s.toFixed(1)+" mm \xB7 radio interior "+i.toFixed(1)+" mm"});let{outline:R,holes:y}=Vp(t,s/2+.12,[i+.05,i+r+.12],w);x("meridiano",w?"Aro meridiano":"Arco meridiano",R,y,St,"patina",{place:oi(-St/2),split:[0,.55,0],note:"Placa de 4 mm con muescas para la banda y el eje"});let M=c+xn(3.4,(u-c)*.62)-.15,O=sl(n);if(O){let z=di(n),D=S=>"Usillo de "+(S?"diciembre a junio":"junio a diciembre"),T=S=>S?"usillo-diciembre-junio":"usillo-junio-diciembre";p(T(z),D(z),M,O.body),p(T(!z),D(!z),M,$s(i,At(n),!z).body,{split:[-1.5,0,.9],spare:!0})}else if(w){let z=Dt(At(n)).days.filter(D=>D.day===1).map(D=>i*kp(D.dec*Ge)).sort((D,T)=>D-T);p("estilo","Eje con las fechas",M,z.flatMap(D=>[[1,D-.2],[.72,D-.08],[.72,D+.08],[1,D+.2]]))}else p("estilo","Eje de sombra",M);if(w){let z=(n.ball||5)/2,D=Math.acos(1.15/z);g("esfera","Esfera deslizante",Qe(Array.from({length:37},(T,S)=>{let L=(S/18-1)*D;return[z*Ai(L),z*Kn(L)]})),"oro",{place:Kt(0,0,i*kp(n.setting*Ge)),split:[-1.1,0,0],note:"\xD8 "+2*z+" mm \xB7 taladro \xD8 2,3 mm"})}w&&n.mount==="colgante"?_():m()}else if(Nt(n)){let w=a/160,{th:E,radius:A,span:R,reach:y,total:M}=t.floorRod,O=n.latitude<0?-1:1,z=Math.abs(n.latitude);if(z<R[0]||z>R[1])throw RangeError("La varilla de suelo sirve de "+R[0]+"\xB0 a "+R[1]+"\xB0 de latitud.");let D=y(z),T=E/2,S=kt(10,.055*a),L=kt(8,.03*a),B=D*Kn(z*Ge);g("mapa","Disco de los dos mapas",Qe([[A+.15,-T],[i-7.5*w,-T],[i-7.5*w,0],[i-6.25*w,0],[i-6.25*w,T],[A+.15,T]]),"patina",{split:[0,0,.75],note:"\xD8 "+(a-12.5*w).toFixed(0)+" \xD7 "+E.toFixed(0)+" mm \xB7 canto escalonado"}),g("limbo","Aro horario giratorio",Qe([[i-7.25*w,-T],[i,-T],[i,T],[i-6*w,T],[i-6*w,0],[i-7.25*w,0]]),"laton",{split:[0,0,-.45],note:"\xD8 "+a+" mm \xB7 gira sobre el canto del mapa"}),g("estilo","Varilla deslizante",Qe([[0,-D],[A,-D+2*A],[A,M-D-A],[A*.6,M-D],[0,M-D]].map(([j,G])=>[j,O*G]).sort((j,G)=>j[1]-G[1])),"acero",{split:[0,0,1.6],note:"\xD8 "+(2*A).toFixed(1)+" mm \xB7 largo "+M.toFixed(0)+" mm \xB7 lleva grabada la latitud"});let k=O>0?[[A+.15,-T-.6*S],[S*.55,-T-.6*S],[S,-T],[A+.15,-T]]:[[A+.15,T],[S,T],[S*.55,T+.6*S],[A+.15,T+.6*S]];g("buje","Buje con mordaza",Qe(k),"laton",{split:[0,0,-O*.9],note:"Fija la varilla con un prisionero M"+(A>3?6:4)});let q=-O*D*Math.cos(z*Ge),U=i*Kn(z*Ge)-T*Math.cos(z*Ge);g("apoyo-punta","Apoyo de la punta",Qe(((j,G)=>[[0,-G],[j,-G],[j,-.35*G],[j*.86,0],[0,0]])(L*1.5,L)),"laton",{place:Kt(0,q,-B),frame:"ground",split:[0,0,-.4],note:"\xD8 "+(3*L).toFixed(0)+" mm. Se ancla al suelo con un perno"}),x("apoyo-borde","Apoyo del borde",si(-.22*a,-L,.22*a,L,L*.4),[],L,"laton",{place:Kt(0,O*U,-B-L),frame:"ground",split:[0,0,-.4],note:"Con una ranura para el canto del disco. Dos pernos"}),t.floor=-B-L,t.stake={tip:q,edge:O*U,base:Math.abs(U*O-q)}}else if(e==="polaris"){g("mapa","Disco de los dos mapas",Qe([[1.12,-1],[i-7.5,-1],[i-7.5,0],[i-6.25,0],[i-6.25,1],[1.12,1]]),"patina",{split:[0,0,.75],note:"\xD8 "+(a-12.5).toFixed(1)+" \xD7 2 mm \xB7 canto escalonado"}),g("limbo","Aro horario giratorio",Qe([[i-7.25,-1],[i,-1],[i,1],[i-6,1],[i-6,0],[i-7.25,0]]),"laton",{split:[0,0,-.45],note:"\xD8 "+a+" mm \xB7 solape interior de 1,25 mm"});let{outline:w}=Vp(t,1.2,[i-1.8,i+.15],!1);x("meridiano","Arco meridiano",w,[],St,"patina",{place:oi(-St/2),split:[0,.7,0],note:"Placa de 4 mm con muescas para el disco y el eje"}),p("estilo","Eje polar",c+xn(3.4,(u-c)*.62)-.15),m()}else if(e==="vetro"){let w=t.inset,E=i-w,A=.22*a-w,R=-.58*a+w;x("placa","Placa del cuadrante",si(-i,-.58*a,i,.22*a,.035*a),[[E,A],[-E,A],[E,R],[-E,R]].map(([te,ce])=>Bt(2.6,32,te,ce)),3,"cristal",{place:Kt(0,0,-3),split:[0,0,.1],note:"Metacrilato de 3 mm, color a elegir"});let y=Lr(Sa(n).axis),M=Pd(1-y.z**2)/y.z,O=xn(3,1.9+.008*a),z=kt(9*f,3*O*M+2);if(!(y.z>0)||z>o*.8)throw RangeError("El estilo queda demasiado paralelo a la placa.");let D=8,T=Array.from({length:D+1},(te,ce)=>{let me=ce/D;return[1+(O-1)*(1-me)**2.2,me*z]}),S=xn(2.4,1.5+.006*a),L=Array.from({length:15},(te,ce)=>{let me=-dt/2+Math.asin(1/S)+(dt-Math.asin(1/S))*ce/14;return[ce===14?0:S*Ai(me),o+S*Kn(me)]}),B=Qe([[0,0],...T,...L]),k=B.attributes.position,q=new an().setFromUnitVectors(new V(0,0,1),y),U=new V;for(let te=0;te<k.count;te++){U.fromBufferAttribute(k,te);let ce=U.z;U.z=0,U.applyQuaternion(q);let me=ce<z?-U.z/y.z*(1-ce/z):0;U.addScaledVector(y,ce+me),ce===0&&(U.z=0),k.setXYZ(te,U.x,U.y,U.z)}B.computeVertexNormals(),g("estilo","Estilo polar con nodo",B,"laton",{split:[0,0,1.1],note:"Varilla \xD8 2 mm \xB7 nodo \xD8 "+(2*S).toFixed(1)+" mm \xB7 base cortada a la pared"});let W=[[E,A],[-E,A],[E,R],[-E,R]],{rel:j,depth:G,legs:J}=M_(n,W),de=J.every(te=>Math.abs(te-J[0])<.01);d.wall={rel:j,depth:G,legs:J},W.forEach(([te,ce],me)=>{let fe=J[me];g("separador-"+(me+1),"Separador de pared",Qe([[1.7,0],[5,0],[5,fe],[1.7,fe]]),"acero",{place:Kt(te,ce,-3.1-fe),split:[0,0,-.7],qty:1,length:de?0:fe,note:de?"\xD8 10 \xD7 "+fe.toFixed(0)+" mm \xB7 paso M3. Cuatro iguales":["Arriba, derecha","Arriba, izquierda","Abajo, derecha","Abajo, izquierda"][me]+" \xB7 \xD8 10 \xD7 "+fe.toFixed(1)+" mm, con pie de r\xF3tula"}),g("embellecedor-"+(me+1),"Embellecedor",Qe([[0,0],[5,0],[5,1.3],[4,2.2],[0,2.6]]),"laton",{place:Kt(te,ce,.05),split:[0,0,.75],note:"\xD8 10 mm. Cuatro iguales"})}),t.floor=-.58*a-.2*a}else if(e==="subsolaris"){let w=n.shell||1.5,E=i+w,A=n.setting/2,R=wi(n.latitude,ri(n.latitude,un(n.date||"2026-06-08")),n.dome==="esfera completa"),y=bp(R),M=R.j;g("pantalla",R.full?"Media esfera":"Pantalla recortada",yp(R,i,E),"vidrio",{split:[0,M*.35,.75],opacity:.34,note:"Radio interior "+i.toFixed(1)+" \xB7 pared "+w+" mm. El STL sirve de molde"});let O=E*y.height,z=E*y.radius,D=R.full?2*dt:2*y.half+.16,T=new Ne().makeBasis(new V(1,0,0),R.full?new V(0,1,0):Lr(R.out),R.full?new V(0,0,1):Lr(R.pole));!R.full&&T.determinant()<0&&T.makeBasis(new V(-1,0,0),Lr(R.out),Lr(R.pole)),g("aro","Aro de la pantalla",Qe([[z+.1,O-1.6],[z+3.6,O-1.6],[z+3.6,O+1.6],[z+.1,O+1.6]],D),"laton",{place:T.multiply(new Ne().makeRotationZ(dt/2+dt-D/2)),split:[0,M*.75,.2],note:"Secci\xF3n 3,5 \xD7 3,2 mm. Sigue "+(R.full?"el borde":"el paralelo de invierno")});let S=R.full?.03:kt(.02,(59-M*n.latitude)*Ge),L=E+.3,B=.86*i,k=kt(4,.05*a),q=.62*i,U=.74*i;t.floor=-B-k;let W=-Math.acos(xn(1,(q+3.5)/(L+7))),j=sn(L+7,W,S+.03,40),G=sn(L,-Math.acos(xn(1,(q-3.5)/L)),S+.03,40),J=Pa([...j,...G.reverse(),[q-3.5,-B-k],[q+3.5,-B-k]]).map(([me,fe])=>[M*me,fe]);x("mensula","M\xE9nsula de la pantalla",M<0?J.reverse():J,[],St,"patina",{place:oi(-St/2),frame:"world",split:[0,M*.55,-.3],note:"Placa de 4 mm. Sostiene el aro y encaja en la base"}),R.full&&x("mensula-2","M\xE9nsula de la pantalla",(M<0?J.slice():J.slice().reverse()).map(([me,fe])=>[-me,fe]),[],St,"patina",{place:oi(-St/2),frame:"world",split:[0,-M*.55,-.3],note:"Placa de 4 mm. Dos iguales, una a cada lado"});let de=ji(St+.3,7.3,0,M*q);x("base","Base de Lucida",Bt(U,144),[de,...R.full?[ji(St+.3,7.3,0,-M*q)]:[],Bt(4.1,40)],k,"nogal",{place:Kt(0,0,-B-k),frame:"world",split:[0,0,-.95],edge:k*.25});let te=A+5,ce=kt(3.6,.055*a);g("columna","Columna del espejo",Qe([[0,-B-k],[4,-B-k],[4,-B],[ce+5,-B],[ce+5,-B+1.6],...Ea([[ce+2.6,-B+3.2],[ce,-B+.3*B],[ce*.86,-.45*B],[ce,-.2*B],[te-.6,-6.4]],7),[te,-5.8],[te,-4.6],[te-.7,-4.2],[te-.7,-3.6],[te,-3.2],[te,-.6],[te-.6,0],[A+.1,0],[A+.1,-1],[0,-1]]),"laton",{split:[0,0,-.2],frame:"world",note:"Torneada. Rebaje de 1 mm para enrasar el espejo"}),g("espejo","Espejo de primera superficie",Ms(0,A,-1,0),"espejo",{split:[0,0,.42],note:"\xD8 "+n.setting+" \xD7 1 mm"})}else if(e==="orbis"){let{top:w,mask:E}=t,A=(i-w)/l,R=kt(3.5,.05*a),y=.15,M=z=>i-A*z+y,O=w>i;g("bloque","Bloque \xF3ptico",Qe([[0,0],[i,0],[w,l],[0,l]]),"vidrio",{split:[0,0,.6],opacity:.36,note:"Caras plana y pulida \xB7 \xEDndice "+n.setting}),g("difusor","Difusor con la escala",Ms(0,i,-2,0),"opalo",{split:[0,0,-.3],note:"Metacrilato opal de 2 mm"}),O||g("montura","Montura del diafragma",Qe([[M(l-R),l-R],[M(l-R)+1.6,l-R],[M(l)+1.6,l-.4],[M(l)+1.2,l],[M(l),l]]),"laton",{split:[0,0,1.05],note:"Ajusta sobre el cono. No sobresale de la cara superior"}),g("diafragma",O?"Disco negro con orificio":"M\xE1scara con orificio",Ms(h/2,E,l,l+(O?.4:.1)),"negro",{split:[0,0,1.45],note:"Orificio \xD8 "+h+" mm \xB7 pel\xEDcula opaca"}),O?g("aro","Asiento del cono",Qe([[M(0),0],[i+.05*a,0],[i+.05*a,3],[M(6)+1.2,6],[M(6),6]]),"laton",{split:[0,0,.2],note:"Centra el bloque sobre el difusor. El peso lo mantiene en su sitio"}):g("aro","Aro de retenci\xF3n",Qe([[M(3),0],[i+.05*a,0],[i+.05*a,1.6],[i+.035*a,3],[M(3),3]]),"laton",{split:[0,0,.2],note:"Sujeta el bloque contra el difusor"}),v(i,[[i+.15,0],[i+.15,-2],[0,-2]],"peana")}else throw Error("Modelo desconocido");Aa(n)&&P(),d.engraved=[];let b=xd(n)||t.rim&&!Nt(n)?Object.fromEntries(Ra(n).map(w=>[w.name,w])):{};xd(n)&&d.engraved.push(...cl(n,{put:g,sheet:x,drawn:b,z:t.floor,radius:Ss(n)})),b["latitud-ciudades"]&&d.engraved.push({sheet:b["latitud-ciudades"],frame:"local",tone:"patina",place:new Ne().set(0,0,-1,-St/2-.04,-1,0,0,0,0,1,0,0,0,0,0,1)});function P(){let{rb:w,cheek:E,foot:A,clear:R,top:y,ground:M}=gd(n),O=t.floor+3,z=t.floor-R,D=5,T=4,S=Pa([[-A,z-D-O],[A,z-D-O],[A,z-O],...Ea([[A,z-O],[A*.72,z-O+R*.45],[y*1.02,-y*.3]],8).slice(1),...sn(y,-.15,dt+.15,40),...Ea([[-y*1.02,-y*.3],[-A*.72,z-O+R*.45],[-A,z-O]],8)]);for(let k of[-1,1])x(k<0?"horquilla-izquierda":"horquilla-derecha","Mejilla de la horquilla",S,[Bt(1.65,24)],T,"patina",{place:oi(k<0?-E-T:E).multiply(Kt(0,O,0)),frame:"ground",split:[k*.7,0,-.5],note:"Placa de 4 mm. La oeste lleva el sector de latitud"});x("suelo","Base de la horquilla",Bt(M,144),[-1,1].map(k=>ji(T+.3,2*A+.3+.04*k,k*(E+T/2),0)),D,"nogal",{place:Kt(0,0,z-D),frame:"ground",split:[0,0,-2],edge:.4});let L=Pa([[-1.6,-2.4],[1.6,-2.4],[1.6,0],[.25,y-3.4],[-.25,y-3.4],[-1.6,0]]);x("indice","\xCDndice de latitud",L,[],1,"oro",{place:oi(-E-T-1.15).multiply(Kt(0,O,0)),split:[-.9,0,-.5],frame:"world",note:"Gira con la peana y se\xF1ala la latitud"});for(let k of[-1,1])g(k<0?"perno-izquierdo":"perno-derecho","Perno de giro M3",Qe([[0,0],[4.6,0],[5,.5],[5,2.6],[4,3.4],[0,3.4]]),"laton",{frame:"ground",split:[k*1.1,0,-.5],note:"Se rosca en el canto de la peana. Aprieta para fijar",place:new Ne().set(0,0,k,k*(E+T+1.2),0,k,0,0,-1,0,0,O,0,0,0,1)});let B=xh(n.latitude,y);d.sector={sheet:B,frame:"ground",tone:"patina",place:new Ne().set(0,0,-1,-E-T-.05,-1,0,0,0,0,1,0,O,0,0,0,1)},d.pivot=O,t.floor=z-D}return d.sector&&d.engraved.push(d.sector),d.stake=t.stake,d.floor=t.floor,d}function M_(n,e){let t=d=>new Ne().makeBasis(...wa(d).map(Lr)),i=new Ne().makeRotationX((n.tilt||0)*Ge),a=t({...n,fix:"a la pared"}).transpose().multiply(i).multiply(t(n)),r=a.elements,s=n.size,o=s/2,l=(d,f,g)=>r[2]*d+r[6]*f+r[10]*g,c=[[o,.22*s],[-o,.22*s],[o,-.58*s],[-o,-.58*s]],h=Math.abs(r[10]-1)<1e-9?12.1:kt(...c.map(([d,f])=>-l(d,f,-3.1)))+4;return{rel:a,depth:h,legs:e.map(([d,f])=>(l(d,f,-3.1)+h)/r[10])}}var Hp=n=>n.toFixed(2).replace(".",",");function ml(n){let{R:e,D:t,b:i,L:a,H:r,inner:s,rim:o}=On(n.model,n.size,n),l=c=>Hp(c)+" mm";if(yt[n.model])return"Eje este\u2013oeste "+l(t)+" \xB7 eje norte\u2013sur "+l(2*Math.abs(ei(n).B))+" \xB7 estatura "+n.setting+" mm";switch(n.model){case"cielo":return"Radio interior "+l(e)+" \xB7 banda "+l(i)+" \xB7 \xD8 exterior "+l(2*o)+" \xB7 esfera \xD8 "+l(n.ball||5)+" a "+l(e*Math.tan(n.setting*Ge))+" del centro";case"chronos":return"Radio de lectura "+l(e)+" \xB7 banda "+l(i)+" \xB7 un minuto ocupa "+l(dt*e/720)+" \xB7 arco \xD8 "+l(2*o);case"polaris":if(Nt(n)){let{total:c,span:u,reach:h}=On(n.model,n.size,n).floorRod,d=h(xn(u[1],kt(u[0],Math.abs(n.latitude))));return"Disco \xD8 "+l(t)+" \xB7 varilla de "+l(c)+" \xB7 asoman "+l(d)+" bajo el centro \xB7 "+l(Math.hypot(d,e))+" entre los dos apoyos"}return"Disco \xD8 "+l(t)+" \xB7 arco \xD8 "+l(2*o)+" \xB7 eje \xD8 2 mm \xB7 juego radial del aro 0,25 mm";case"vetro":return"Placa "+t+" \xD7 "+(.8*t).toFixed(1).replace(".",",")+" \xD7 3 mm \xB7 punta del estilo desde la cruz: derecha, arriba y fuera "+Sa(n).axis.map(c=>Hp(c*a)).join(" / ")+" mm";case"subsolaris":return"Radio interior "+l(e)+" \xB7 pared "+l(n.shell||1.5)+" \xB7 espejo \xD8 "+l(n.setting);case"orbis":return"\xD8 de base "+l(t)+" \xB7 altura "+l(r)+" \xB7 \xD8 superior "+l(2*On(n.model,n.size,n).top)+" \xB7 orificio \xD8 "+l(n.aperture||1.2)}}var S_={laton:"Lat\xF3n",patina:"Lat\xF3n patinado",acero:"Acero inoxidable",nogal:"Nogal o PETG",vidrio:"Metacrilato",cristal:"Metacrilato de color",espejo:"Espejo de primera cara",negro:"Pel\xEDcula opaca",opalo:"Metacrilato opal",piedra:"Piedra u hormig\xF3n",oro:"Lat\xF3n pulido"};function Id(n){let e=[];for(let t of Cs(n)){if(t.context){t.geo.dispose(),t.print.dispose();continue}let i=t.name.replace(/-(izquierd[ao]|derech[ao]|\d+)$/,""),a=e.find(s=>s.id===i&&(s.length||0)===(t.length||0));if(a){a.qty++,t.geo.dispose(),t.print.dispose();continue}t.print.computeBoundingBox();let r=t.print.boundingBox.getSize(new V).toArray();e.push({id:t.length?t.name:i,length:t.length,qty:1,label:t.label,material:S_[t.material],size:r,note:t.note,contour:t.contour,geo:t.print}),t.geo.dispose()}return e}var w_=n=>"M"+n.map(([e,t])=>+e.toFixed(3)+" "+ +(-t).toFixed(3)).join("L")+"Z";function Ld({outline:n,holes:e}){let t=n.map(l=>l[0]),i=n.map(l=>-l[1]),a=xn(...t)-2,r=xn(...i)-2,s=kt(...t)-a+2,o=kt(...i)-r+2;return'<svg xmlns="http://www.w3.org/2000/svg" width="'+s.toFixed(3)+'mm" height="'+o.toFixed(3)+'mm" viewBox="'+[a,r,s,o].map(l=>l.toFixed(3)).join(" ")+'"><path fill="none" stroke="#d00000" stroke-width=".1" d="'+[n,...e].map(w_).join("")+'"/></svg>'}function Gp(n,e){let t={},i=new Ta,a=Id(n);for(let r of a){let{min:s}=(r.geo.computeBoundingBox(),r.geo.boundingBox);r.geo.translate(-s.x,-s.y,-s.z),t["piezas/"+r.id+".stl"]=i.parse(new Xe(r.geo),{binary:!0}).buffer,r.geo.dispose(),r.contour&&(t["corte/"+r.id+".svg"]=Ld(r.contour))}for(let[r,s]of Object.entries(Op(n,e)))t[(r.endsWith(".svg")?"escalas/":"")+r]=s;return t["piezas.csv"]=`pieza;cantidad;material;ancho_mm;fondo_mm;alto_mm;nota
`+a.map(r=>[r.label,r.qty,r.material,...r.size.map(s=>s.toFixed(2)),r.note].join(";")).join(`
`),t["proyecto.json"]=JSON.stringify(n,null,2),t["montaje.txt"]=fl(n,Yi(n),ml(n),a),t}var gl=class extends gr{constructor(){super();let e=new gn;e.deleteAttribute("uv");let t=new _a({side:Xt}),i=new _a,a=new Qo(16777215,900,28,2);a.position.set(.418,16.199,.3),this.add(a);let r=new Xe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let s=new Xe(e,i);s.position.set(-10.906,2.009,1.846),s.rotation.set(0,-.195,0),s.scale.set(2.328,7.905,4.651),this.add(s);let o=new Xe(e,i);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new Xe(e,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Xe(e,i);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let u=new Xe(e,i);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let h=new Xe(e,i);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let d=new Xe(e,Dr(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new Xe(e,Dr(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let g=new Xe(e,Dr(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new Xe(e,Dr(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let p=new Xe(e,Dr(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let m=new Xe(e,Dr(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Dr(n){let e=new Nn;return e.color.setScalar(n),e}var E_={lat\u00F3n:{laton:14263634,patina:2053971,oro:15779444},acero:{laton:12832466,patina:3425615,oro:15318376},cobre:{laton:13992792,patina:2639450,oro:15841671}},A_={laton:{color:14263634,metalness:.86,roughness:.3},patina:{color:2053971,metalness:.5,roughness:.42},oro:{color:15779444,metalness:.95,roughness:.16},acero:{color:14936554,metalness:.9,roughness:.22},nogal:{color:6041621,metalness:0,roughness:.82},vidrio:{color:8833988,metalness:0,roughness:.05},cristal:{color:1000005,metalness:.1,roughness:.16},espejo:{color:16185588,metalness:1,roughness:.04},negro:{color:1317919,metalness:0,roughness:.7},opalo:{color:15986140,metalness:0,roughness:.8},piedra:{color:14867661,metalness:0,roughness:.92},suelo:{color:13219986,metalness:0,roughness:.95},muro:{color:13022352,metalness:0,roughness:.97},barro:{color:12152650,metalness:.04,roughness:.62}};function Rn(n,e="lat\xF3n",t={}){let{opacity:i=1,...a}=t,r=new _a({...A_[n],...a}),s=E_[e]?.[n];return s!==void 0&&a.color===void 0&&r.color.set(s),i<1&&Object.assign(r,{transparent:!0,opacity:i,depthWrite:!1,side:pn}),r}function Ji(n,e,{shadow:t=!0}={}){let i=new Xe(n.index?Tp(n,.62):n,e);return i.castShadow=t&&!e.transparent,i.receiveShadow=!e.transparent,i}function Rs(n,e,t=2048){let i=Math.min(26,t/Math.max(n.w,n.h)),a=document.createElement("canvas");a.width=Math.max(2,Math.round(n.w*i)),a.height=Math.max(2,Math.round(n.h*i));let r=a.getContext("2d");r.scale(a.width/n.w,a.height/n.h);let s=Math.max(n.w>n.h*4?.2:n.h/(n.bold?330:480),1.1/i),o=c=>{r.beginPath(),c.forEach(([u,h],d)=>d?r.lineTo(u,h):r.moveTo(u,h))};for(let c of n.fills||[])o(c),r.fillStyle=e.land,r.fill();r.lineJoin=r.lineCap="round";for(let{points:c,type:u,rim:h}of n.paths)o(c),r.lineWidth=s*[1,1.7,.75][u],r.strokeStyle=h?e.rim:[e.line,e.strong,e.map][u],r.stroke();r.textAlign="center",r.textBaseline="middle";for(let{x:c,y:u,t:h,size:d,rot:f,rim:g,basis:x}of n.texts)r.save(),r.translate(c,u),x?r.transform(...x,0,0):f&&r.rotate(f*Math.PI/180),r.font="600 "+d+'px Georgia,"DejaVu Serif",serif',r.fillStyle=g?e.rim:e.text,r.fillText(h,0,d*.04),r.restore();let l=new xa(a);return l.colorSpace=nn,l.anisotropy=8,new Nn({map:l,transparent:!0,depthWrite:!1,side:pn,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})}function xl(n,e,t=!1){let i=new Mt,a=n*.05,r=Ji(new vr(n,n*1.012,a,144).rotateX(Math.PI/2).translate(0,0,e-a/2),Rn("suelo"),{shadow:!1});r.receiveShadow=!0,i.add(r);let s=document.createElement("canvas");s.width=s.height=1536;let o=s.getContext("2d");o.translate(768,768),o.scale(768,768),o.strokeStyle="#5a4a2e",o.fillStyle="#4b3d25";let l=(h,d,f=1)=>{o.globalAlpha=f,o.lineWidth=d,o.beginPath(),o.arc(0,0,h,0,7),o.stroke(),o.globalAlpha=1};if(t){o.strokeStyle="#6d5d3f";for(let h=1;h<9;h++){let d=h*.108;l(d,.0035,.34);let f=6+h*5;for(let g=0;g<f;g++){let x=(g+h%2/2)*2*Math.PI/f;o.globalAlpha=.3,o.lineWidth=.003,o.beginPath(),o.moveTo(d*Math.sin(x),-d*Math.cos(x)),o.lineTo((d+.108)*Math.sin(x),-(d+.108)*Math.cos(x)),o.stroke()}}o.globalAlpha=1}l(.975,.004),l(.875,.003);for(let h=0;h<72;h++){let d=h*Math.PI/36,f=h%18===0?0:h%6===0?.05:.026;o.lineWidth=h%6?.0025:.005,o.beginPath(),o.moveTo(.875*Math.sin(d),-.875*Math.cos(d)),o.lineTo((.875+f)*Math.sin(d),-(.875+f)*Math.cos(d)),o.stroke()}o.font='600 .085px Georgia,"DejaVu Serif",serif',o.textAlign="center",o.textBaseline="middle",["N","E","S","O"].forEach((h,d)=>{let f=d*Math.PI/2;o.fillStyle=d?"#4b3d25":"#a4421f",o.save(),o.scale(1/100,1/100),o.font='600 8.5px Georgia,"DejaVu Serif",serif',o.fillText(h,92.7*Math.sin(f),-92.7*Math.cos(f)+.4),o.restore()});let c=new xa(s);c.colorSpace=nn,c.anisotropy=8;let u=new Xe(new An(2*n,2*n),new Nn({map:c,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));return u.position.z=e+n*6e-4,i.add(u),i}function Wp(n,e,t){let i=new $o(16643298,6258566,t?.3:1.9),a=new Mr(16773330,3.4),r=new Mr(12574180,.55),s=new Mr(15134448,0);if(n.add(i,a,a.target,r,r.target,s,s.target),t){e.shadowMap.enabled=!0,e.shadowMap.type=ed,e.toneMapping=td,e.toneMappingExposure=1.02;let o=new mr(e);n.environment=o.fromScene(new gl,.04).texture,o.dispose(),n.environmentIntensity=.42,n.environmentRotation.set(Math.PI/2,0,0),a.castShadow=!0,a.shadow.mapSize.set(2048,2048),a.shadow.radius=2.2}return(o,l,c,u=!1)=>{let h=o&&o.z>-.02;a.intensity=h?3.4:.5,a.castShadow=t&&!!h;let d=h?o:new V(-.4,-.6,.7).normalize();a.target.position.copy(l),a.position.copy(l).addScaledVector(d,c*3),Object.assign(a.shadow.camera,{left:-c,right:c,top:c,bottom:-c,near:c*.2,far:c*6}),a.shadow.camera.updateProjectionMatrix(),a.shadow.normalBias=c*.0012,a.shadow.bias=-4e-4,s.intensity=u?1.5:0,s.target.position.copy(l),s.position.copy(l).addScaledVector(d,-c*3),r.target.position.copy(l),r.position.copy(l).add(new V(c*2,-c*2.4,c*1.6))}}function Ia(n){n.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.map?.dispose(),e.material.dispose())}),n.clear()}var Dd;function Ps(){return!Dd&&typeof coast=="string"&&(Dd=Np(coast)),Dd||[]}var Ur={line:"#e8f0df",strong:"#ffd48a",map:"#8fc3b9",text:"#fff6df",rim:"#2b1b08",land:"#3d8379"},La={line:"#33291a",strong:"#8c3b17",map:"#5f7f78",text:"#1f2a26",rim:"#2b1b08",land:"#c9b98f"},T_={cielo:La,chronos:La,polaris:Ur,vetro:{...Ur,text:"#ffffff",line:"#ffffff"},subsolaris:{...Ur,map:"#a9d8ce"},orbis:{...La,line:"#1c1c18",map:"#3f6f67"},patio:La},C_={patina:Ur,laton:{...La,line:"#2b1b08",strong:"#7c2f10",text:"#241505"}};function R_(n){let e=u=>u.map(h=>h*n),t=u=>u.map(e),i=[],a=(u,h)=>i.push(Ji(u,Rn("barro","",{color:h}),{}));a(Pr(t([[0,0,.47,.05,.05],[0,0,.485,.088,.062],[0,0,.53,.094,.066],[0,0,.6,.08,.057],[0,0,.68,.09,.062],[0,0,.75,.104,.066],[0,0,.8,.1,.058],[0,0,.826,.062,.044],[0,0,.838,.034,.034]]),36),15853263);for(let u of[-1,1])a(Pr(t([[u*.05,0,.5,.05,.056],[u*.051,0,.42,.05,.056],[u*.052,.003,.28,.036,.041],[u*.053,-.006,.19,.034,.04],[u*.054,-.004,.06,.027,.032],[u*.054,-.004,.035,.028,.034]])),3099994),a(new _r(1,28,18).scale(.031*n,.071*n,.03*n).translate(u*.055*n,.028*n,.022*n),5977120),a(Pr(t([[u*.094,0,.785,.03,.032],[u*.122,.004,.84,.029,.03],[u*.122,.012,.93,.024,.025]])),15853263),a(Pr(t([[u*.122,.012,.92,.021,.022],[u*.1,.014,1,.019,.02],[u*.048,.012,1.09,.015,.016],[u*.016,.01,1.135,.014,.017],[u*.007,.01,1.18,.008,.013]])),14723463);return a(Pr(t([[0,.002,.82,.03,.031],[0,.004,.87,.026,.028]])),14723463),a(new _r(1,32,24).scale(.047*n,.058*n,.068*n).translate(0,.006*n,.925*n),14723463),a(new _r(1,32,20,0,2*Math.PI,0,1.75).rotateX(Math.PI/2+.42).scale(.0515*n,.0625*n,.071*n).translate(0,.0015*n,.93*n),3811872),i}function qp(n,e,t){let i=n.model,{R:a,D:r,b:s}=t,o=Cd(n,e,Ps()),l=T_[i],c=i==="cielo"||i==="chronos",u=Rs(o,l,c?8192:2048),h;if(c){let g=[],x=[],p=[],m=i==="cielo"?2*Math.PI:Math.PI,_=i==="cielo"?Td(n):0;for(let v=0;v<=144;v++){let b=(v/144-.5)*m+_;for(let P of[-1,1])g.push(...Lt(a-.05,b,P*s/2)),x.push(v/144,(P+1)/2)}for(let v=0;v<144;v++){let b=2*v;p.push(b,b+1,b+3,b,b+3,b+2)}h=new Rt,h.setAttribute("position",new ot(g,3)),h.setAttribute("uv",new ot(x,2)),h.setIndex(p)}else i==="subsolaris"?h=vp(wi(n.latitude,ri(n.latitude,un(n.date||"2026-06-08")),n.dome==="esfera completa"),a-.06):(h=new An(o.w,o.h),i==="vetro"?h.translate(0,.22*r-o.h/2,.05):i==="polaris"?(e<0&&h.rotateY(Math.PI),h.translate(0,0,e*(t.floorRod?t.floorRod.th/2+.1:1.04))):h.translate(0,0,i==="patio"?r*4e-4:.03));let d=new Xe(h,u);return d.renderOrder=i==="subsolaris"?3:1,d}function Xp(n,e,t,i){let a=new Mt,r=new Mt,s=new Mt,o=new Mt,l=new Mt,c=[a,r,s,o,l];e.add(...c);let u=document.createElement("canvas");u.className="tracing",n.after(u);let h=u.getContext("2d"),d=new V,f,g,x,p,m=[],_=[],v=new Jn,b=0;function P(R){f=R;for(let U of c)U.visible=!!R;if(!R){u.hidden=!0;return}u.hidden=!1;let{s:y,r:M,explode:O,mounted:z}=R,D=y.model,T=M.m,S=T.D;for(let U of[a,r])U.quaternion.identity(),U.position.set(0,0,0);z&&a.quaternion.setFromRotationMatrix(new Ne().makeBasis(...wa(y).map(U=>new V(...U))));let L=[JSON.stringify([y.stand,y.fix,y.dome,y.base,y.ring,y.table,y.tilt,y.made,y.locality,y.zone]),D,y.size,y.setting,y.latitude,y.band,y.depth,y.styleLength,y.ball,y.shell,y.aperture,y.finish,y.hour,y.mount,y.gnomon,y.shape,y.longitude,y.hour==="civil"&&y.zone,y.hour==="civil"&&di(y),M.side,y.date?.slice(0,4)].join("/");if(L!==g){for(let W of c)Ia(W);g=x=null,p=null,m=[];let U=Cs(y);_=[],b=U.pivot;for(let W of U){W.print.dispose();let j=Ji(W.geo,Rn(W.material,y.finish,{opacity:W.opacity}));j.name=W.name,j.userData={...W,geo:null,print:null},W.opacity<1&&(j.renderOrder=2),D==="orbis"&&["diafragma","montura"].includes(W.name)&&(j.castShadow=!1),{world:r,ground:s}[W.frame]?.add(j)||a.add(j),_.push(j)}for(let W of U.engraved){let j=new Xe(new An(W.sheet.w,W.sheet.h),Rs(W.sheet,C_[W.tone],W.sheet.name==="placa-ecuacion"?2048:3072));j.applyMatrix4(W.place),j.renderOrder=1,j.userData={spin:W.spin,rest:j.quaternion.clone()},(W.frame==="ground"?s:a).add(j),m.push(j)}if(D==="patio"&&o.add(...R_(y.setting/1.18)),D==="vetro"){let W=Ji(Xi(si(-2.4*S,-1.5*S,2.4*S,1.2*S,.01*S),[],.05*S,.006*S).translate(0,0,-U.wall.depth-.05*S).applyMatrix4(U.wall.rel.clone().invert()),Rn("muro"));W.castShadow=!1,W.name="muro",W.userData={context:!0},a.add(W)}else{let W=0,j=new V;for(let G of[...r.children,...s.children]){if(!G.userData.name)continue;G.geometry.computeBoundingBox();let J=G.geometry.boundingBox;W=Math.max(W,J.max.x,J.max.y,-J.min.x,-J.min.y),j.copy(J.max)}l.add(...xl(D==="patio"?S*.625:Nt(y)?W*1.2:Math.max(W*(U.engraved.some(G=>G.frame==="ground")?1.03:1.5),T.R*1.32),U.floor,D==="patio"||Nt(y)).children)}g=L}let B=[L,y.division,y.map,y.seasons,JSON.stringify(y.dates||0),y.longitude,M.face,y.hour==="civil"?y.date+y.zone:"",Ps().length].join("/");if(B!==x&&(p&&(p.parent?.remove(p),Ia(new Mt().add(p))),p=qp(y,M.face,T),D==="polaris"&&p.add(qp(y,-M.face,T)),(D==="patio"?r:a).add(p),x=B),z&&y.tilt){let U=new an().setFromAxisAngle(new V(1,0,0),y.tilt*Math.PI/180);if(a.quaternion.premultiply(U),Aa(y)){let W=new V(0,0,b),j=W.clone().sub(W.clone().applyQuaternion(U));r.quaternion.copy(U),r.position.copy(j),a.position.copy(j)}}for(let U of m)U.visible=!O&&(z||U.parent===a),U.userData.spin&&U.quaternion.copy(U.userData.rest).premultiply(new an().setFromAxisAngle(new V(0,0,1),-(R.ring||0)*Math.PI/12));let k=!z;for(let U of _)U.position.set(...U.userData.split).multiplyScalar(O?T.R*.62:0),U.visible=(O||!U.userData.spare)&&!(k&&U.userData.frame==="ground")&&!(k&&U.userData.frame==="world"&&D!=="patio"&&D!=="subsolaris"&&D!=="orbis"||O&&U.userData.context);for(let U of a.children)U.userData.context&&(U.visible=z&&!O);p.visible=!O,l.visible=z&&!O,o.visible=D==="patio"&&!O,M.foot&&o.position.set(...M.foot),e.updateMatrixWorld(!0),v.makeEmpty();let q=(U,W)=>{U.visible&&W(U)};for(let U of _)q(U,()=>v.expandByObject(U));o.visible&&(v.expandByObject(o),v.expandByPoint(new V(-.58*S,-.58*S,0)),v.expandByPoint(new V(.58*S,.58*S,0))),i(v,M.active||M.dir[2]>0?new V(...M.src).applyQuaternion(a.quaternion):null,D==="polaris")}function w(R){let y=[];for(let M of[..._,...o.visible?o.children:[]])if(M.visible&&!(R&&M.parent===s)){M.geometry.boundingBox||M.geometry.computeBoundingBox();let{min:O,max:z}=M.geometry.boundingBox;for(let D=0;D<8;D++)y.push(new V(D&1?O.x:z.x,D&2?O.y:z.y,D&4?O.z:z.z).applyMatrix4(M.matrixWorld))}if(o.visible)for(let M=0;M<24;M++)y.push(new V(...Lt(f.r.m.D*.6,M*Math.PI/12)));return y}function E(R,y,M,O,z=h,D=u){if(!f)return;let{s:T,r:S,explode:L,rays:B}=f,k=T.model,{D:q,b:U}=S.m;z===h&&((D.width!==n.width||D.height!==n.height)&&(D.width=n.width,D.height=n.height),z.setTransform(M,0,0,M,0,0),z.clearRect(0,0,R,y));let W=z,j=a.quaternion,G=fe=>(d.set(...fe).applyQuaternion(j).add(a.position).project(O),[(1+d.x)*R/2,(1-d.y)*y/2]),J=(fe,ne,H,I=[])=>{W.beginPath(),fe.forEach((Z,Q)=>{let[ee,ue]=G(Z);Q?W.lineTo(ee,ue):W.moveTo(ee,ue)}),W.lineCap="round",W.setLineDash(I),W.lineWidth=H,W.strokeStyle=ne,W.stroke(),W.setLineDash([])};if(L)return A(W,R,y,O);if(k==="orbis"){let fe=O.getWorldDirection(new V).negate().applyQuaternion(j.clone().invert()),ne=Math.atan2(fe.x,fe.y),H=-fe.z/Math.hypot(fe.x,fe.y)*(S.m.R-S.m.top)/S.m.H;if(Math.abs(H)<1)for(let I of[-1,1]){let Z=ne+I*Math.acos(H);J([Lt(S.m.R,Z),Lt(S.m.top,Z,S.m.H)],"#e9fffa8c",1.4*Math.max(1,Math.min(R,y)/420))}}if(!S.active)return;if(k==="orbis"&&T.shape==="ancho arriba"){W.beginPath();for(let fe=0;fe<=48;fe++){let ne=fe*Math.PI/24,[H,I]=G([S.hit[0]+S.m.mask*Math.cos(ne),S.hit[1]+S.m.mask*Math.sin(ne),.05]);fe?W.lineTo(H,I):W.moveTo(H,I)}W.fillStyle="#10191cb0",W.fill()}let de=k==="subsolaris"||k==="orbis",te=Math.max(1,Math.min(R,y)/420);if(t||(S.line?J(S.line,"#1a2224aa",3*te):(k==="chronos"||k==="cielo")&&J([[S.hit[0],S.hit[1],k==="chronos"?-U/2:S.hit[2]-1],[S.hit[0],S.hit[1],k==="chronos"?U/2:S.hit[2]+1]],"#1a2224bb",3*te)),S.foot&&J([S.foot,S.target],"#b5491f",1.6*te,[5*te,5*te]),B){let fe=S.foot?[S.foot[0],S.foot[1],T.setting]:S.shadowSource||S.origin,ne=fe.map((Q,ee)=>Q+S.src[ee]*q*(k==="patio"?.3:.7)),H=G(ne),I=G(fe),Z=W.createLinearGradient(...H,...I);Z.addColorStop(0,"#ffd98200"),Z.addColorStop(.45,"#ffd982"),Z.addColorStop(1,"#fff0c2"),J([ne,fe],Z,2*te),J([fe,S.foot?S.target:S.hit],de?"#fff3b8":"#ffd98299",(de?2:1.4)*te,de?[]:[4*te,5*te])}let[ce,me]=G(S.foot?S.target:S.hit);if(de){let fe=Math.max(5*te,S.footprint*R/(O.right-O.left)),ne=W.createRadialGradient(ce,me,0,ce,me,fe*2.6);ne.addColorStop(0,"#fffdf0"),ne.addColorStop(.3,"#ffe59ad0"),ne.addColorStop(1,"#ffc54a00"),W.fillStyle=ne,W.beginPath(),W.arc(ce,me,fe*2.6,0,7),W.fill()}else W.lineWidth=3.4*te,W.strokeStyle="#1b2320aa",W.beginPath(),W.arc(ce,me,6*te,0,7),W.stroke(),W.lineWidth=1.9*te,W.strokeStyle="#ffd77f",W.stroke()}function A(R,y,M,O){let z=y<500?10.5:13,D=[];for(let T of _){if(!T.visible)continue;let S=T.name.replace(/-(izquierd[ao]|derech[ao]|\d+)$/,"");if(D.some(B=>B.id===S))continue;T.geometry.computeBoundingSphere();let L=T.geometry.boundingSphere.center.clone().applyMatrix4(T.matrixWorld).project(O);D.push({id:S,label:T.userData.label,x:(1+L.x)*y/2,y:(1-L.y)*M/2})}R.textBaseline="middle",R.font="600 "+z+"px system-ui",D.forEach((T,S)=>{for(let L of D.slice(0,S))Math.hypot(L.x-T.x,L.y-T.y)<z*2&&(T.x=L.x+z*2.1);R.beginPath(),R.arc(T.x,T.y,z*.9,0,7),R.fillStyle="#f3cd8a",R.fill(),R.lineWidth=1.5,R.strokeStyle="#12262a",R.stroke(),R.fillStyle="#182a2c",R.textAlign="center",R.fillText(S+1,T.x,T.y+.5)}),R.textAlign="left",R.lineWidth=3,R.strokeStyle="#0f2024",D.forEach((T,S)=>{let L=M-14-(D.length-1-S)*z*1.42;R.strokeText(S+1+"  "+T.label,12,L),R.fillStyle="#fbe6bd",R.fillText(S+1+"  "+T.label,12,L)})}return{set:P,render:E,corners:w}}globalThis.solarTouch=function(n){if(n.dataset.gestures)return;n.dataset.gestures="ready",n.style.touchAction="pan-y",n.style.webkitTouchCallout="none";let e=new Map,t,i=!1,a=!1,r;function s(c,u){n.dispatchEvent(new PointerEvent(c,{pointerId:u.pointerId,pointerType:"touch",clientX:u.clientX,clientY:u.clientY,buttons:c==="pointerdown"?1:0,bubbles:!0}))}function o(){if(clearTimeout(t),!(a||!e.size||!n.isConnected)){i||(r=n.style.outline,n.style.outline="3px solid #d79a45",n.style.outlineOffset="-3px",i=!0);for(let c of e.values())c.sent||(c.sent=!0,s("pointerdown",c.start))}}function l(c){if(c.pointerType!=="touch"||!c.isTrusted)return;let u=c.pointerId,h=e.get(u);if(c.type==="pointerdown"){c.stopImmediatePropagation(),e.set(u,{start:c}),e.size===1?(n.classList.add("touchPending"),t=setTimeout(o,350)):e.size===2&&o();return}if((!h||!h.sent)&&c.stopImmediatePropagation(),!!h){if(c.type==="pointermove"){if(!i&&Math.hypot(c.clientX-h.start.clientX,c.clientY-h.start.clientY)>7){if(!a&&Math.abs(c.clientX-h.start.clientX)>1.4*Math.abs(c.clientY-h.start.clientY)){o();return}clearTimeout(t),n.classList.remove("touchPending"),a=!0}return}clearTimeout(t),!i&&!a&&c.type==="pointerup"&&(s("pointerdown",h.start),s("pointerup",c)),e.delete(u),e.size||(n.classList.remove("touchPending"),i&&(n.style.outline=r),i=a=!1)}}for(let c of["pointerdown","pointermove","pointerup","pointercancel"])n.addEventListener(c,l,!0);n.addEventListener("touchmove",c=>{i&&c.cancelable&&c.preventDefault()},{passive:!1}),n.addEventListener("contextmenu",c=>c.preventDefault()),window.addEventListener("blur",()=>{clearTimeout(t);for(let c of e.values())c.sent&&s("pointercancel",c.start);e.clear(),i&&(n.style.outline=r),n.classList.remove("touchPending"),i=a=!1})};globalThis.solarFrame=function(n,e,t,i,a=1.12){return Math.max(1,i,t*e/Math.max(1,n))*a};globalThis.solarCamera=function(n,e,t,{min:i=.32,max:a=8,low:r=-1.5,high:s=1.5,joint:o,home:l,begin:c,drag:u,finish:h,interrupt:d,pan:f=!0,anchor:g,direction:x=1}={}){let p=(j,G,J)=>Math.max(G,Math.min(j,J)),m=e.active,_=!1,v,b,P,w=0,E=0,A,R=()=>document.getElementById("pan")?.getAttribute("aria-pressed")==="true",y=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;function M(){w||(w=requestAnimationFrame(()=>{w=0,t()}))}function O(j,G){if(!f)return;let J=n.clientWidth,de=n.clientHeight;e.panX=p(e.panX+j,-J*.95,J*.95),e.panY=p(e.panY+G,-de*.95,de*.95)}function z(j,G,J){let de=n.getBoundingClientRect(),te=p(j,i,a),ce=te/e.magnify,[me,fe]=g?.()||[de.width/2,de.height/2];O((G-de.left-me-e.panX)*(1-ce),(J-de.top-fe-e.panY)*(1-ce)),e.magnify=te}function D(){clearTimeout(A),cancelAnimationFrame(E),E=0,e.wheeling=!1}e.cancelCamera=D;function T(){let[j,G]=m.values();return{x:(j.x+G.x)/2,y:(j.y+G.y)/2,d:Math.hypot(j.x-G.x,j.y-G.y)}}function S(){P!=null&&h?.(P),P=null}function L(){D(),S(),_=!1,m.clear(),b=v=null,n.style.cursor=R()?"move":"grab",M()}globalThis.solarTouch(n),n.style.cursor="grab",n.addEventListener("pointerdown",j=>{if(!(j.button===2||m.size>=2)){if(D(),d?.(),j.pointerType!=="touch"&&n.setPointerCapture(j.pointerId),m.set(j.pointerId,{x:j.clientX,y:j.clientY}),n.style.cursor="grabbing",m.size===2){_=!0,v=b=null,S(),n.dispatchEvent(new Event("panning"));return}v={x:j.clientX,y:j.clientY,t:j.timeStamp,button:j.button},!R()&&j.button===0&&(P=c?.(j))}}),n.addEventListener("pointermove",j=>{let G=m.get(j.pointerId);if(!G)return;let J=m.size===2?T():null,de=j.clientX,te=j.clientY,ce=de-G.x,me=te-G.y;if(m.set(j.pointerId,{x:de,y:te}),_){if(!J)return;let fe=T();O(fe.x-J.x,fe.y-J.y),J.d>=10&&fe.d>=10&&z(e.magnify*fe.d/J.d,fe.x,fe.y)}else{if(!v)return;Math.hypot(de-v.x,te-v.y)>5&&(v.moved=!0,b=null);let fe=R()||v.button===1,ne=fe?null:o?.();if(P!=null&&!fe){u?.(P,ce,me,j);return}if(ne&&ne!=="camera"){let H=document.querySelector('[data-joint="'+ne+'"]');H&&(H.value=String(+H.value+(ce-me)*.5),H.dispatchEvent(new Event("input",{bubbles:!0})))}else if(f&&(fe||j.shiftKey||e.fixed))n.dispatchEvent(new Event("panning")),O(ce,me);else{let H=2*Math.PI/Math.max(240,n.clientHeight);e.yaw-=x*ce*H,e.pitch=p(e.pitch+me*H,r,s)}}M()});function B(j){m.delete(j.pointerId)&&(!_&&v&&!v.moved&&v.button===0&&j.type==="pointerup"&&j.timeStamp-v.t<260&&Math.hypot(j.clientX-v.x,j.clientY-v.y)<7?b&&j.timeStamp-b.t<320&&Math.hypot(v.x-b.x,v.y-b.y)<24?(l?.(),b=null):b=v:b=null,v=null,S(),m.size||(_=!1,n.style.cursor=R()?"move":"grab"),M())}for(let j of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(j,B);window.addEventListener("blur",L);let k,q,U;function W(){let j=Math.log(k/e.magnify),G=y()||Math.abs(j)<.002;z(G?k:e.magnify*Math.exp(.46*j),q,U),E=G?0:requestAnimationFrame(W),t()}return n.addEventListener("wheel",j=>{if(j.preventDefault(),m.size)return;d?.();let G=j.deltaY*(j.deltaMode===1?16:j.deltaMode===2?n.clientHeight:1);k=p((E?k:e.magnify)*Math.exp(-p(G,-300,300)*.0015),i,a),q=j.clientX,U=j.clientY,E||(E=requestAnimationFrame(W)),e.wheeling=!0,clearTimeout(A),A=setTimeout(()=>{e.wheeling=!1,M()},160)},{passive:!1}),window.ResizeObserver?(e.observer=new ResizeObserver(M),e.observer.observe(n)):window.addEventListener("resize",M),e};function jp(n){let e=n.getContext("2d");if(!e)throw Error("Canvas 2D no disponible");let t=new WeakMap,i=document.createElement("canvas"),a=i.getContext("2d"),r=1,s,o;function l(u){if(!u)return null;let h=t.get(u);if(!h||h.version!==u.version){let{width:d,height:f}=u.image,g=u.image.getContext("2d").getImageData(0,0,d,f).data;h={w:d,h:f,pixels:g,version:u.version},t.set(u,h)}return h}function c(u,h){let d=n.width*n.height<=42e4?2:1,f=n.width*d,g=n.height*d;(!s||s.width!==f||s.height!==g)&&(s=e.createImageData(f,g),o=new Float32Array(f*g)),o.fill(1/0);let x=s.data;x.fill(0),h.updateMatrixWorld(),u.updateMatrixWorld();let p=new Ne().multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse),m=new V(-.5,-.4,.77).normalize(),_=[];u.traverseVisible(v=>{v.isMesh&&_.push(v)}),_.sort((v,b)=>v.renderOrder-b.renderOrder||v.material.transparent-b.material.transparent),_.forEach(v=>{let{geometry:b,material:P}=v,{position:w,uv:E}=b.attributes,A=b.index?.array,R=new Ne().multiplyMatrices(p,v.matrixWorld),y=l(P.map),M=[];for(let L=0;L<w.count;L++){let B=new V().fromBufferAttribute(w,L).applyMatrix4(R);M.push({x:(B.x+1)*f/2,y:(1-B.y)*g/2,z:B.z,u:E?.getX(L)??0,v:1-(E?.getY(L)??0)})}let O=P.color.clone().convertLinearToSRGB(),z=[O.r*255,O.g*255,O.b*255],D=new V,T=new V,S=new V;for(let L=0;L<(A?.length??w.count);L+=3){let B=A?A[L]:L,k=A?A[L+1]:L+1,q=A?A[L+2]:L+2,U=M[B],W=M[k],j=M[q],G=W.x-U.x,J=W.y-U.y,de=j.x-U.x,te=j.y-U.y,ce=G*te-de*J;if(Math.abs(ce)<1e-6)continue;let me=Math.max(0,Math.floor(Math.min(U.x,W.x,j.x))),fe=Math.min(f,Math.ceil(Math.max(U.x,W.x,j.x))),ne=Math.max(0,Math.floor(Math.min(U.y,W.y,j.y))),H=Math.min(g,Math.ceil(Math.max(U.y,W.y,j.y))),I=1;if(!y&&P.isMeshStandardMaterial){D.fromBufferAttribute(w,B),T.fromBufferAttribute(w,k),S.fromBufferAttribute(w,q);let Z=T.sub(D).cross(S.sub(D)).transformDirection(v.matrixWorld);I=.62+.55*Math.max(0,Z.dot(m))+.1*Z.z}for(let Z=ne;Z<H;Z++)for(let Q=me;Q<fe;Q++){let ee=Q+.5-U.x,ue=Z+.5-U.y,_e=(ee*te-ue*de)/ce,re=(ue*G-ee*J)/ce;if(_e<0||re<0||_e+re>1)continue;let F=U.z+_e*(W.z-U.z)+re*(j.z-U.z),C=Z*f+Q;if(F>=o[C])continue;let K=4*C;if(y){let se=Math.min(y.w-1,Math.floor(y.w*(U.u+_e*(W.u-U.u)+re*(j.u-U.u)))),he=Math.min(y.h-1,Math.floor(y.h*(U.v+_e*(W.v-U.v)+re*(j.v-U.v)))),oe=4*(se+y.w*he),we=y.pixels[oe+3]/255;if(!we)continue;for(let Me=0;Me<3;Me++)x[K+Me]=y.pixels[oe+Me]*we+x[K+Me]*(1-we);x[K+3]=Math.max(x[K+3],Math.round(255*we)),P.depthWrite&&(o[C]=F);continue}else if(P.opacity<1){let se=P.opacity;for(let he=0;he<3;he++)x[K+he]=z[he]*I*se+x[K+he]*(1-se);x[K+3]=Math.max(x[K+3],Math.round(255*se));continue}else for(let se=0;se<3;se++)x[K+se]=z[se]*I;x[K+3]=Math.round(255*P.opacity),o[C]=F}}}),d===1?e.putImageData(s,0,0):((i.width!==f||i.height!==g)&&(i.width=f,i.height=g),a.putImageData(s,0,0),e.clearRect(0,0,n.width,n.height),e.drawImage(i,0,0,n.width,n.height))}return{render:c,setPixelRatio(u){r=u},setSize(u,h){n.width=Math.floor(u*r),n.height=Math.floor(h*r)}}}function yl(n,e){let{p:t,aperture:i}=n,a=[],r=(o,l,c)=>a.push([o,-c/2,l,c]),s=(o,l,c,u)=>{for(let h=Math.floor(o/t)-1;h<=Math.ceil(l/t)+1;h++){let d=(h+c)*t,f=Math.max(o,d-t/4),g=Math.min(l,d+t/4);g-f>1e-8&&r(f,g-f,u)}};if(e)s(-16,10,0,i),r(13.8,.4,i);else{s(-15,-3,-.25,10),s(-3,9,.25,10),r(12,4,10);for(let o of[14-t/4,14+t/4])a.push([o-.05,5,.1,1.5],[o-.05,-6.5,.1,1.5])}return a}function Yp(n,e){let{width:t,height:i}=n,a=yl(n,e).map(([r,s,o,l])=>"M"+r+" "+s+"h"+o+"v"+l+"h-"+o+"Z").join(" ");return Jp(t,i,'<path fill-rule="evenodd" d="M-18 '+-i/2+"h36v"+i+"h-36Z "+a+'"/>')}function Jp(n,e,t){return'<svg xmlns="http://www.w3.org/2000/svg" width="'+n+'mm" height="'+e+'mm" viewBox="'+[-n/2,-e/2,n,e].join(" ")+'">'+t+"</svg>"}function Ud(n=5){let e='<circle r="39.9" fill="none" stroke="black" stroke-width=".15"/>';for(let t=0;t<288;t+=n/5){let i=(12+Math.floor(t/12))%24;e+='<g transform="rotate('+t*1.25+')"><path d="M0 32v'+(t%12===0?3.5:t%6===0?2.4:1.3)+'" stroke="black" stroke-width=".18"/>',t%12===0&&(e+='<text y="38.6" font-family="sans-serif" font-size="3" text-anchor="middle">'+i+"</text>"),e+="</g>"}return Jp(80,80,e+'<circle r="31.6" stroke="black" stroke-width=".1" fill="none"/>')}function P_(n){let e=n*Math.PI/180,{sin:t,cos:i,max:a,min:r,abs:s}=Math,o=34,l=-o*i(e)-9,c=4,u=5,h=M=>[M*t(e),-M*i(e)],d=o*t(e)+3,f=-o*t(e)-a(4,30*i(e)),g=(d+f)/2,x=(d-f)*.28,p=[h(-o),[f,l],[g-x,l],[g-x,l-u],[g+x,l-u],[g+x,l],[d,l],h(o)],m=[h(-o),[f,l],[d,l],h(o)],_=[0,1].map(M=>m.reduce((O,z)=>O+z[M]/4,0)),v=r(...m.map((M,O)=>{let z=m[(O+1)%4],D=z[0]-M[0],T=z[1]-M[1];return s(D*(_[1]-M[1])-T*(_[0]-M[0]))/Math.hypot(D,T)}))*.62,b=v>4?[Bt(v,40,..._)]:[],P=20,w=M=>new Ne().set(0,0,1,M-c/2,1,0,0,0,0,1,0,0,0,0,0,1),E=r(f,-30)-6,A=a(d,30)+6,R=[si(-34,E,34,A,7),[-P,P].map(M=>ji(c+.3,2*x+.3,M,g))],y=(M,O,z,D,T,S,L)=>({name:M,label:O,geo:Xi(z,D,T,.4),contour:{outline:z,holes:D,thick:T},material:S,at:L});return{floor:l-u,angle:90-n,pieces:[y("cuna-costado","Costado de la cu\xF1a",p,b,c,"patina",[w(-P),w(P)]),y("cuna-base","Base de la cu\xF1a",...R,u,"nogal",[new Ne().makeTranslation(0,0,l-u)])]}}var Nr=62,Is=45,I_=-47;function L_(){let t=I_,i=c=>new Ne().set(0,0,1,c,1,0,0,0,0,1,0,0,0,0,0,1),a=[[-14,t-5],[14,t-5],[14,t],[22,t],[10.5,-3],...sn(10.5,-.29,$p-.4,28),[-29,3],[-29,-30],[-22,t],[-14,t]],r=si(-7,-4,7,6,3),s=(c,u,h,d,f,g,x,p)=>({name:c,label:u,geo:Xi(h,d,f,.4),contour:{outline:h,holes:d,thick:f},material:g,at:x,moves:p}),o=Qe([[0,0],[4.6,0],[5,.5],[5,2.6],[4,3.4],[0,3.4]]),l=c=>new Ne().set(0,0,c,c*(Is+4+1.3),0,c,0,0,-1,0,0,0,0,0,0,1);return{floor:t-5,pieces:[s("horquilla-costado","Mejilla de la horquilla",a,[Bt(1.65,24)],4,"patina",[i(-Is-4),i(Is)]),s("horquilla-base","Base de la horquilla",Bt(Nr,144),[-1,1].map(c=>ji(4+.3,28.3+.04*c,c*(Is+4/2),0)),5,"nogal",[new Ne().makeTranslation(0,0,t-5)]),s("yugo","Yugo bajo el limbo",si(-40.9,-8,40.9,8,3),[Bt(1.7,24)],4,"laton",[new Ne().makeTranslation(0,0,-4)],!0),s("oreja","Oreja del yugo",r,[Bt(1.65,24)],3.8,"laton",[i(-44.8),i(41)],!0),s("indice","\xCDndice de latitud",[[-1.6,2.4],[-1.6,0],[-.25,-21],[.25,-21],[1.6,0],[1.6,2.4]],[],1,"oro",[i(Is+4+.15)],!0),{name:"perno",label:"Perno de giro M3",geo:o,material:"laton",at:[l(-1),l(1)]}]}}var $p=Math.PI;function Nd(){let e={name:"sector-latitud",title:"Sector de latitud",w:60,h:60,outline:[],paths:[],texts:[]},t=(i,a)=>{let r=a*$p/180;return[30+i*Math.cos(r),30+i*Math.sin(r)]};for(let i=0;i<=90;i++)if(e.paths.push({points:[t(27.6,i),t(i%5?25.8:24.4,i)],type:i%10?0:1}),i%10===0){let[a,r]=t(22,Math.min(88,Math.max(3,i)));e.texts.push({x:a,y:r,t:String(i),size:3,rot:0})}return e}var Ls=n=>n.base==="fija"?P_(n.latitude):L_(),zd=n=>[...pt(n,"ring")?qs(n,Nr):[],...pt(n,"table")?[Zs(n,Nr,pt(n,"ring"))]:[],...n.base==="fija"?[]:[Nd()]];function vl(n){let e=[],{floor:t}=Ls(n),i=()=>new Ne,s=cl(n,{put:(o,l,c,u,{place:h,note:d})=>e.push({name:o,label:l,geo:c,material:u,at:[h||i()],note:d}),sheet:(o,l,c,u,h,d,f)=>e.push({name:o,label:l,geo:Xi(c,u,h,f.edge??.2),contour:{outline:c,holes:u,thick:h},material:d,at:[f.place],note:f.note}),z:t,radius:Nr,drawn:Object.fromEntries(zd(n).map(o=>[o.name,o]))});return{pieces:e,engraved:s}}function Zp(n){let e=[[1.7,0],[n-.35,0],[n,.35],[n,2.65],[n-.35,3],[1.7,3],[1.7,0]];return new yr(e.map(([t,i])=>new ye(t,i)),192).rotateX(Math.PI/2)}function _l(n){let e=[];for(let t of[-1,1])for(let i of[-1,2.1])e.push([0,t*(n.L/2+i),6.5]);return[{name:"limbo",geo:Zp(40),at:[[0,0,0]],fixed:!0},{name:"rotor",geo:Zp(31),at:[[0,0,3.5]]},{name:"guia",geo:new gn(36,2,4).translate(0,0,2),at:e}]}function Kp(n,e){let t=(o,l)=>({title:o,w:n.width,h:n.height,outline:[],paths:[],texts:[],black:yl(n,l).map(([c,u,h,d])=>[c+n.width/2,u+n.height/2,h,d])}),i=[],a=[],r=(o,l)=>[40+o*Math.sin(l),40-o*Math.cos(l)],s=(e.limbo||5)/5;for(let o=0;o<288;o+=s){let l=Math.PI+o*Math.PI/144;i.push({points:[r(32,l),r(32+(o%12===0?3.5:o%6===0?2.4:1.3),l)],type:0}),o%12===0&&a.push({x:r(37.6,l)[0],y:r(37.6,l)[1],t:String((12+o/12)%24),size:3,rot:o*1.25})}return[t("M\xE1scara de entrada",!0),t("M\xE1scara del analizador",!1),{title:"Escala del limbo",w:80,h:80,outline:[{r:39.9,x:40,y:40},{r:31.6,x:40,y:40}],paths:i,texts:a},...zd(e)]}function Fd(n,e){let t=r=>(r.computeBoundingBox(),r.boundingBox.getSize(new V).toArray()),i=[],a={limbo:["Limbo graduado","\xD8 80 \xD7 3 mm \xB7 eje \xD8 3,4"],rotor:["Rotor","\xD8 62 \xD7 3 mm \xB7 gira sobre el limbo"],guia:["Gu\xEDa de placa","Sujetan las placas por parejas"]};for(let r of _l(n))i.push({label:a[r.name][0],qty:r.at.length,material:r.name==="rotor"?"Lat\xF3n patinado o PETG":"Lat\xF3n o PETG",size:t(r.geo),note:a[r.name][1]}),r.geo.dispose();i.push({label:"Placa con m\xE1scara",qty:2,material:"Transparente con pel\xEDcula",size:[36,1,n.height],note:"entrada.svg y analizador.svg"});for(let r of[...Ls(e).pieces,...vl(e).pieces])i.push({label:r.label,qty:r.at.length,material:{nogal:"Nogal o PETG",patina:"Lat\xF3n patinado o PETG"}[r.material]||"Lat\xF3n",size:t(r.geo),note:r.note||(e.base==="fija"?"Cortada para "+e.latitude.toFixed(2).replace(".",",")+"\xB0 de latitud":"Vale para cualquier latitud del hemisferio norte"),contour:r.contour}),r.geo.dispose();return i}function Qp(n,e){let t={"escalas/entrada.svg":Yp(n,!0),"escalas/analizador.svg":Yp(n,!1),"escalas/limbo.svg":Ud(e.limbo),"proyecto.json":JSON.stringify(e,null,2)};for(let i of _l(n)){let a=new Xe(i.geo),r=new Ta().parse(a,{binary:!0});t["piezas/"+i.name+"-x"+i.at.length+".stl"]=r.buffer,i.geo.dispose(),a.material.dispose()}for(let i of zd(e))t["escalas/"+i.name+".svg"]=Rd(i);for(let i of[...Ls(e).pieces,...vl(e).pieces])t["piezas/"+i.name+"-x"+i.at.length+".stl"]=new Ta().parse(new Xe(i.geo),{binary:!0}).buffer,i.contour&&(t["corte/"+i.name+".svg"]=Ld(i.contour)),i.geo.dispose();return t["montaje.txt"]=fl({...e,setting:"",zone:e.zone??0},Tr,"Separaci\xF3n entre capas activas "+n.L+" mm \xB7 paso de trama "+n.p+" mm \xB7 abertura "+n.p/2+" mm",Fd(n,e))+`
COTAS \xD3PTICAS
Con el analizador hacia ti: X a la derecha, Y hacia el Sol a mediod\xEDa.
Gu\xEDas centradas en X=0, en Y=\xB1${n.L/2-1} e Y=\xB1${n.L/2+2.1}, paralelas a X.
Entrada en +Y y analizador en \u2212Y. Las tramas miran hacia dentro.
No reflejes el patr\xF3n final. Las m\xE1scaras se ven desde el observador.
Cada divisi\xF3n del limbo son ${e.limbo||5} minutos. El ajuste de 1 s del simulador es virtual.
Traza un \xEDndice fino en el rotor, desde el centro hacia el analizador.
`,t}var{sin:Ds,cos:$i,PI:kn,max:Us,min:zr}=Math;function bl(n){let e=n.getContext("webgl2",{alpha:!0,antialias:!0,preserveDrawingBuffer:!1}),t=!!e,i=e?new Wo({canvas:n,context:e,alpha:!0,antialias:!0}):jp(n),a=new gr,r=new pr(-1,1,1,-1,.1,600);r.up.set(0,0,1);let s=Wp(a,i,t),o=new Mt,l=new Mt,c=new Mt;a.add(o,c),o.add(l);let u={active:new Map},h=new V,d=new V,f=!1,g=60,x,p={},m=null,_=Xp(n,a,t,(ne,H,I)=>{ne.getCenter(h),g=Us(ne.getSize(d).length()/2,1),s(H,h,g*1.05,I),m=null}),v,b,P,w,E;function A(){if(!x)return{yaw:kn-.52,pitch:.34};let{s:ne,r:H,mounted:I,explode:Z}=x,Q=ne.model,ee=ne.latitude<0?kn:0;return Q==="patio"?{yaw:ee-.45,pitch:.66}:Q==="vetro"?I?{yaw:ee-.5,pitch:.24}:{yaw:-.5,pitch:1}:Q==="subsolaris"||Q==="orbis"?{yaw:ee-.42,pitch:Z?.3:Q==="orbis"?.72:.42}:Q==="polaris"?I?{yaw:H.face*(ne.latitude<0?-1:1)>0?ee+kn-.6:ee-.55,pitch:H.face*(ne.latitude<0?-1:1)>0?.3:.12}:{yaw:-.35,pitch:H.face*.85}:I?{yaw:ee-(Q==="cielo"?.62:.5),pitch:.4}:{yaw:.28,pitch:.5}}let R=ne=>document.getElementById("stage")?.classList.toggle("reading",ne);function y(){f=!1,R(!1),m=null,Object.assign(u,A(),{panX:0,panY:0,magnify:1}),p={yaw:u.yaw,pitch:u.pitch},T()}let M=({yaw:ne,pitch:H})=>new V(Ds(ne)*$i(H),-$i(ne)*$i(H),Ds(H));function O(ne){r.position.copy(h).addScaledVector(M(ne),g*5),r.near=g*.05,r.far=g*12,r.lookAt(h),r.updateMatrixWorld(!0)}function z(ne,H,I){O(ne);let Z=r.matrixWorldInverse.copy(r.matrixWorld).invert(),Q=[1e9,-1e9,1e9,-1e9],ee=new V;m??(m=x?_.corners(f):q());for(let F of m)ee.copy(F).applyMatrix4(Z),Q[0]=zr(Q[0],ee.x),Q[1]=Us(Q[1],ee.x),Q[2]=zr(Q[2],ee.y),Q[3]=Us(Q[3],ee.y);let ue=H<620?54:58,_e=(H-ue*1.35)/(Q[1]-Q[0]),re=(I-52)/(Q[3]-Q[2]);return{u:zr(_e,re),x:(Q[0]+Q[1])/2,y:(Q[2]+Q[3])/2,side:H<620?16:0}}function D(ne,H,I,Z){let Q=Z.u*I.magnify;r.left=Z.x+(-ne/2-I.panX- -Z.side)/Q,r.right=Z.x+(ne/2-I.panX+Z.side)/Q,r.top=Z.y+(H/2+I.panY)/Q,r.bottom=Z.y+(-H/2+I.panY)/Q,O(I),r.updateProjectionMatrix(),i.render(a,r)}function T(){let{clientWidth:ne,clientHeight:H}=n;if(!ne||!H)return;let I=zr(devicePixelRatio,t?2:1.25);(n.width!==Math.floor(ne*I)||n.height!==Math.floor(H*I))&&(i.setPixelRatio(I),i.setSize(ne,H,!1));let Z=z(p,ne,H);D(ne,H,u,Z),_.render(ne,H,I,r)}function S(ne,H={}){let I=ne.width,Z=ne.height,Q=x,ee={...p};if(x&&(H.explode!==void 0||H.mounted!==void 0)){x={...x,...H},_.set(x);let re=A();p={yaw:re.yaw,pitch:re.pitch}}(n.width!==I||n.height!==Z||i.getPixelRatio?.()!==1)&&(i.setPixelRatio(1),i.setSize(I,Z,!1));let ue=ne.getContext("2d"),_e=ue.createRadialGradient(I*.48,Z*.42,0,I*.5,Z*.5,I*.7);if(ue.setTransform(1,0,0,1,0,0),_e.addColorStop(0,"#355357"),_e.addColorStop(.65,"#15292e"),_e.addColorStop(1,"#0d1a1e"),ue.fillStyle=_e,ue.fillRect(0,0,I,Z),D(I,Z,{...p,panX:0,panY:0,magnify:1,...H.camera},{...z(H.fit||p,I,Z),side:0}),ue.drawImage(n,0,0),x){let re=H.labels||1.9;ue.save(),ue.scale(re,re),_.render(I/re,Z/re,1,r,ue,ne),ue.restore()}x!==Q&&(x=Q,_.set(x)),p=ee,m=null}function L(ne=1200,H=760,I={}){let Z=document.createElement("canvas");return Z.width=ne,Z.height=H,S(Z,I),n.width=0,T(),Z.toDataURL("image/jpeg",.9)}let B=(ne,H,I,Z=0,Q=0,ee=0)=>{let ue=Ji(H,I);return ne.add(ue),ue.position.set(Z,Q,ee),ue};function k(ne,H){let I=document.createElement("canvas");I.width=Math.round(ne*24),I.height=Math.round(H*24);let Z=I.getContext("2d");Z.translate(I.width/2,I.height/2),Z.scale(24,24);let Q=new xa(I);return Q.colorSpace=nn,Q.anisotropy=8,{ctx:Z,map:Q,mat:new Nn({map:Q,transparent:!0,side:pn})}}function q(){let ne=[];for(let H of[o,c,J])H.traverse(I=>{if(!I.isMesh||!I.visible||I.userData.floor||w.children.includes(I))return;I.geometry.computeBoundingBox();let{min:Z,max:Q}=I.geometry.boundingBox;I.updateWorldMatrix(!0,!1);for(let ee=0;ee<8;ee++)ne.push(new V(ee&1?Z.x:Q.x,ee&2?Z.y:Q.y,ee&4?Z.z:Q.z).applyMatrix4(I.matrixWorld))});return ne}let U,W,j,G,J=new Mt;a.add(J);function de(ne){Ia(o),l.clear(),o.add(l);for(let ee of _l(ne)){let ue=()=>Rn({limbo:"laton",rotor:"patina",guia:"laton"}[ee.name]);for(let _e of ee.at)B(ee.fixed?o:l,ee.geo.clone(),ue(),..._e);ee.geo.dispose()}let H=k(80,80),I=new Image;I.onload=()=>{v===ne&&(H.ctx.drawImage(I,-40,-40,80,80),H.map.needsUpdate=!0,T())},I.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(Ud(ne.limbo).replace("<svg ",'<svg style="width:1920px;height:1920px" '));let Z=W=new Xe(new An(80,80),H.mat);Z.position.z=3.04,o.add(Z),B(l,new gn(.5,9.5,.14),Rn("oro"),0,-26.2,6.57),B(l,new yr([[0,0],[4.6,0],[5,.4],[5,1.5],[4.2,2.1],[2.4,2.5],[2.2,3.6],[2.9,4.4],[2.6,5.3],[1.4,5.9],[0,6.1]].map(ee=>new ye(...ee)),64).rotateX(kn/2),Rn("oro"),0,0,6.5);let Q=6.5+ne.height/2;for(let ee of[1,-1]){let ue=ee*(ne.L/2+.5);B(l,new gn(36,1,ne.height),Rn("negro"),0,ue,Q);let _e=k(36,ne.height);if(ee===1){_e.ctx.fillStyle="#ffdc94";for(let re of yl(ne,!0))_e.ctx.fillRect(...re)}else b=_e;for(let re of[-1,1]){let F=new Xe(new An(36,ne.height),_e.mat);l.add(F),F.position.set(0,ue+re*.515,Q),F.rotation.x=kn/2}for(let re of[-1,1])B(l,new gn(1.1,1.7,ne.height+1.1),Rn("laton"),re*18.4,ue,Q+.2);B(l,new gn(37.9,1.7,1.1),Rn("laton"),0,ue,Q+ne.height/2+.4)}P=new Nn({color:16761943,transparent:!0,opacity:.42,depthWrite:!1}),w=new Mt,l.add(w);for(let ee of[-12,-6,0,6,14]){let ue=new Xe(new vr(.09,.09,1,8),P);w.add(ue),ue.userData.x=ee}E=new V}function te(ne,H){U=ne,Ia(c),Ia(J),G=null,o.quaternion.setFromRotationMatrix(new Ne().makeBasis(...wa({model:"chronos",setting:0,latitude:ne}).map((re,F)=>new V(...re).multiplyScalar(F<2?-1:1)))),J.quaternion.copy(o.quaternion);let{pieces:I,floor:Z}=Ls({...H,latitude:ne}),Q=vl(H);for(let re of[...I,...Q.pieces]){for(let F of re.at){let C=re.geo.clone().applyMatrix4(F);(re.moves?J:c).add(Ji(C,Rn(re.material)))}re.geo.dispose()}let ee=[...Q.engraved];H.base!=="fija"&&ee.push({sheet:Nd(),tone:"patina",place:new Ne().set(0,0,-1,-49.05,-1,0,0,0,0,1,0,0,0,0,0,1)});for(let re of ee){let F=new Xe(new An(re.sheet.w,re.sheet.h),Rs(re.sheet,re.tone==="laton"?{...La,text:"#241505"}:Ur,3072));F.applyMatrix4(re.place),F.renderOrder=1,c.add(F),re.spin&&(G=F)}let ue=Q.pieces.reduce((re,F)=>Math.max(re,F.name==="aro-ano"?Va(Nr,pt(H,"ring")).outer+5:F.name==="platillo"?90:0),82),_e=xl(ue,Z);for(let re of[..._e.children])re.userData.floor=!0,c.add(re)}function ce(ne,H,I,Z,Q=41.65,ee=0,ue={base:"fija",ring:!1,table:!1},_e=0){x&&(x=null,_.set(null));let re=!v||!o.visible;o.visible=c.visible=J.visible=!0,v!==ne&&(v=ne,de(ne),m=null);let F=[Q,ue.latitude,ue.base,ue.ring,ue.table,ue.hour,ue.zone,ue.locality,ue.date?.slice(0,4)].join("/");F!==j&&(j=F,te(Q,{...ue,latitude:ue.latitude??Q}),m=null),G&&(G.rotation.z=-_e*kn/12),W.rotation.z=ee*kn/43200,l.rotation.z=-(I-43200)*kn/43200;let C=b.ctx;C.clearRect(-18,-ne.height/2,36,ne.height),C.textAlign="center",C.fillStyle="#e9bf80",C.font='600 3px Georgia,"DejaVu Serif",serif',C.fillText("L I B R A",0,-10.4),C.font="1.5px system-ui",C.fillText("S U N D I A L",0,12.6);for(let[oe,we]of[[-15,Z.left],[-3,Z.right]])C.fillStyle=Ml(we),C.fillRect(oe,-5,12,10);C.fillStyle="#1b2529",C.fillRect(-3.04,-5,.08,10),C.fillStyle="#53605d",C.fillRect(12,-5,4,10),Z.visible&&(C.fillStyle="#ffe0a2",C.fillRect(13.8+Z.shift,-5,.4,10)),C.fillStyle="#dbb780";for(let oe of[14-ne.p/4,14+ne.p/4])for(let we of[-6.5,5])C.fillRect(oe-.06,we,.12,1.5);if(b.map.needsUpdate=!0,w.visible=Z.visible,Z.visible){let oe=ne.L*Math.tan(H.dec*kn/180)/$i(Z.error*kn/43200);E.set(-Z.shift,ne.L,oe);for(let we of w.children)we.position.set(we.userData.x-Z.shift/2,0,6.5+ne.height/2+oe/2),we.scale.y=E.length(),we.quaternion.setFromUnitVectors(new V(0,1,0),E.clone().normalize())}if(a.updateMatrixWorld(!0),!m){m=q();let oe=new Jn().setFromPoints(m);oe.getCenter(h),g=oe.getSize(d).length()/2}let K=(H.solar-43200)*kn/43200,se=H.dec*kn/180,he=new V($i(se)*Ds(K),$i(se)*$i(K),Ds(se)).applyQuaternion(o.quaternion);s(H.alt>0?he:null,h,g*1.05),re?y():T()}solarCamera(n,u,T,{home:y});function me(ne){let H=!x||x.mounted!==ne.mounted||x.explode!==ne.explode||x.s.model!==ne.s.model||x.s.latitude*ne.s.latitude<0||ne.s.model==="polaris"&&x.r.face!==ne.r.face;x={...ne,s:{...ne.s}},o.visible=c.visible=J.visible=!1,_.set(x),H?y():T()}function fe(){if(!x)return;let{s:ne,r:H,mounted:I}=x,Z=ne.model,Q;Z==="cielo"||Z==="chronos"?Q=new V(-Ds(H.h),-$i(H.h),ne.latitude<0?-.35:.35).normalize():Z==="polaris"?Q=new V(0,0,H.face):Q=new V(0,Z==="vetro"?0:-.06,1).normalize(),I&&Q.applyQuaternion(new an().setFromRotationMatrix(new Ne().makeBasis(...wa(ne).map(ee=>new V(...ee))))),ne.latitude<0&&!["cielo","chronos","polaris","vetro"].includes(Z)&&(Q.y*=-1),f=!0,m=null,R(!0),Object.assign(u,{panX:0,panY:0,magnify:1.12,yaw:Math.atan2(Q.x,-Q.y),pitch:Math.asin(Us(-1,zr(1,Q.z)))*.9999}),p={yaw:u.yaw,pitch:u.pitch},T()}return{home:y,update:ce,other:me,inspect:fe,snapshot:L,onto:S,pose:A,zoom(ne){u.magnify=Us(.32,zr(8,u.magnify*ne)),T()}}}function Ml(n){if(!n)return"#384447";let e=Math.pow(Math.min(1,n/.5),.64);return"rgb("+[255,216,139].map(t=>Math.round(t*e)).join(",")+")"}var Oe=n=>document.getElementById(n),Qt=(n,e)=>Oe(n).textContent=e,Vt=(n,e=1)=>n.toFixed(e).replace(".",","),Da=n=>[Math.floor(Ft(n)/3600),Math.floor(Ft(n)/60)%60].map(e=>String(e).padStart(2,"0")).join(":"),Fr={libra:Tr,...Zt},D_={libra:"grating",cielo:"hanging",chronos:"spindle",polaris:"axis",subsolaris:"sphere",patio:"about",orbis:"prism",vetro:"style"};function Ns(n){let e=Zt[n];return{type:"sundial-collection-1",model:n,size:e.diameter,setting:e.range[3],hour:"civil",...n==="chronos"?{gnomon:"usillo"}:n==="vetro"?{styleLength:34}:{}}}function em(n){let e=Object.prototype.hasOwnProperty.call(Zt,n.model)&&Zt[n.model];if(n.type!=="sundial-collection-1"||!e||!Number.isInteger(n.size)||n.size<(e.min||70)||n.size>(n.stand==="de suelo"?1500:e.max||200)||!$r(n))return!1;let[t,i,a]=e.range;return Number.isFinite(n.setting)&&n.setting>=t&&n.setting<=i&&Math.abs(n.setting/a-Math.round(n.setting/a))<1e-6}var yn;globalThis.sunDialPlate=(n,{kind:e,scene:t,t:i,cam:a,options:r})=>{if(yn===null)return!1;try{if(!yn){let d=document.createElement("div"),f=document.createElement("canvas");d.append(f),yn=bl(f)}let s=Math.sin(2*Math.PI*i),o=r.lat??41.65,l=!!r.model,c=l?{yaw:0,pitch:0}:{};if(e==="dial"){let d={...Wr(r.L||40,r.p||1.2),limbo:5},f={solar:43200+s*9e3,dec:12,radius:.266,alt:45},g=Ft(f.solar+(t==="overview"?40*Math.cos(2*Math.PI*i):0));(!yn.g||yn.g.L!==d.L||yn.g.p!==d.p)&&(yn.g=d),yn.update(yn.g,f,g,ks(yn.g,f,g),Math.max(5,o))}else{let d=!!yt[e],f=d?23.44*Math.cos(2*Math.PI*i):o<0?-18:18,g={model:e,size:Zt[e].diameter,latitude:o,longitude:r.lon??0,date:"2026-06-08",setting:e==="cielo"?f:Zt[e].range[3]};d&&Math.abs(o)<12&&(g.latitude=o<0?-12:12),yn.other({s:g,r:bs(g,{solar:43200+s*(e==="cielo"?13e3:10800),dec:f,correction:0}),rays:r.rays!==!1,explode:!!r.explode,mounted:!0})}let u=yn.pose(),h=l?{yaw:u.yaw+a.yaw-.74,pitch:Math.max(-1.5,Math.min(1.5,u.pitch+a.pitch-.36)),magnify:a.magnify/.96,panX:(a.panX||0)*2,panY:(a.panY||0)*2}:{yaw:u.yaw+.12*s,pitch:u.pitch};return yn.onto(n,{camera:h,fit:{yaw:u.yaw,pitch:u.pitch},labels:1.7}),!0}catch(s){return console.warn(s),yn=null,!1}};var Od;function U_(){return Od??(Od=new Promise((n,e)=>{let t=document.createElement("script");t.src="cuaderno.js?v=0160",t.onload=n,t.onerror=()=>{Od=null,e(Error("Cuaderno no disponible"))},document.head.append(t)}))}function tm(n,e,t,i){let a,r,s=!0,o=!1,l=!0,c,u=document.querySelector("h1"),h=document.createElement("span");h.className="caption";let d=document.createElement("button");d.id="chooseClock",d.type="button",d.className="modeOpen",d.setAttribute("aria-haspopup","dialog");let f=document.createElement("button");f.id="reference",f.type="button",f.textContent="Restaurar modelo",f.onclick=()=>Oe("reset").click(),u.replaceChildren(d,h,f);let g=SunIdentity.chooser("SunDial \xB7 Elige reloj",()=>Object.entries(Fr).map(([S,L])=>({key:S,name:L.name,text:L.label})),S=>e(S));g.id="clockList",d.onclick=()=>g.show_(c),Oe("leaveGuide").onclick=()=>Oe("modelGuide").close(),Oe("modelGuide").onclick=S=>{S.target===Oe("modelGuide")&&S.target.close()};function x(S){a=S,c=a.model||"libra";let L=Fr[c];document.body.dataset.clock=c,document.title="SunDial \xB7 "+L.name+" | SunMagic",SunIdentity.face(d,c,L.name),d.setAttribute("aria-label","Reloj \xB7 "+L.name),h.textContent=L.accent;for(let U of["instrument","fabrication"])Oe(U).hidden=!!a.model;for(let U of["dialReading","parameters","dialActions"])Oe(U).hidden=!a.model;if(Oe("latitude").min=a.model?-90:0,Oe("hemi").hidden=!!a.model,document.querySelector("#stage small").textContent=(L.name+" \xB7 "+L.label).toUpperCase(),document.querySelector("#stage canvas").setAttribute("aria-label","SunDial \xB7 "+L.name+", visor 3D"),Oe("export").disabled=!1,Oe("stage").querySelectorAll("canvas").forEach(U=>U.style.visibility=""),ql(a,p),m(),Oe("wallPanel").hidden=c!=="vetro",!a.model)return;Qt("familyTitle",L.name),Qt("settingName",L.adjust);let[B,k,q]=L.range;for(let U of["setting","adjustment"])Object.assign(Oe(U),{min:B,max:k,step:q,value:a.setting});Object.assign(Oe("size"),{min:L.min||70,max:Nt(a)?1500:L.max||200,value:a.size}),Qt("sizeName",yt[c]?"Eje este\u2013oeste":{vetro:"Ancho de la placa",cielo:"Di\xE1metro interior",chronos:"Di\xE1metro interior",subsolaris:"Di\xE1metro interior"}[c]||"Di\xE1metro exterior"),Oe("sizeName").append(" \xB7 mm"),Qt("process",L.steps[0]),Qt("dialNote",L.use),Oe("today").hidden=!["chronos","polaris","cielo"].includes(c),Qt("today",c==="cielo"?"Situar la esfera en la fecha":"Ajustar para la fecha"),l=!0,Oe("mounted").setAttribute("aria-pressed","true"),o=!1,Oe("splitView").setAttribute("aria-pressed","false")}function p(){let S=Nt(a),L=S?1500:Zt[a.model]?.max||200;a.model==="polaris"&&S!==a.size>=300&&(a.size=S?600:Zt.polaris.diameter),a.model&&Object.assign(Oe("size"),{max:L,value:a.size}),t()}function m(){let S=Oe("travel");S.replaceChildren();let L=(U,W={},j=S)=>{let G=Object.assign(document.createElement(U),W);return j.append(G),G},B=L("label",{textContent:"Lugar de destino"}),k=L("select",{id:"travelTo"},B);k.add(new Option("Ninguno \xB7 donde se dise\xF1\xF3",""));for(let U of[...Ii].sort((W,j)=>W.name.localeCompare(j.name,"es")))(c!=="libra"||U.latitude>=0)&&k.add(new Option(U.name,U.name));k.add(new Option("Otro lugar\u2026","*"));let q=a.travel&&!a.travel.tz;if(k.value=a.travel?q?"*":a.travel.name:"",k.onchange=()=>{let U=Ii.find(W=>W.name===k.value);U?a.travel={...U}:k.value?a.travel={name:"Otro lugar",latitude:Math.round(a.latitude),longitude:Math.round(a.longitude),zone:a.zone}:delete a.travel,m(),t()},q){let U=L("div",{className:"grid"});for(let[W,j,G,J,de]of[["latitude","Latitud \xB0 N",c==="libra"?0:-90,90,"any"],["longitude","Longitud \xB0 E",-180,180,"any"],["zone","Desfase UTC (h)",-12,14,.25]]){let te=L("input",{type:"number",min:G,max:J,step:de,value:a.travel[W]},L("label",{textContent:j},U));te.onchange=()=>{if(!te.value||!te.checkValidity()){te.value=a.travel[W];return}a.travel={...a.travel,[W]:+te.value},t()}}L("p",{className:"hint",textContent:"El desfase admite cuartos de hora. Suma t\xFA la hora de verano si toca."})}L("div",{id:"travelText"})}function _(S,L=a){let B=Oe("travelText"),k=Ba(L);if(!B)return;B.replaceChildren();let q=(te,ce,me=B)=>{let fe=document.createElement(te);return fe.textContent=ce,me.append(fe),fe};if(!k){q("p","Elige una ciudad y ver\xE1s c\xF3mo ajustar este mismo reloj para usarlo all\xED: cu\xE1nto se inclina, cu\xE1nto se gira y qu\xE9 hora marca.");return}let U=q("div","");if(U.className="now",q("span","Hora en "+k.place.name,U),q("output",Da(k.time),U),k.reason){q("p",k.reason+". Dise\xF1a otro para ese lugar en Sol y ubicaci\xF3n.").setAttribute("role","status");return}let W=q("ol",""),j=Vt(Math.abs(k.place.latitude))+"\xB0 "+(k.place.latitude<0?"S":"N"),G=c,J=te=>q("li",te,W),de=Math.round(k.minutes);if(G==="patio"?J("La elipse cambia con la latitud. Vuelve a marcar las horas con la tabla del manual, que ya usa este lugar."):G==="vetro"&&Math.abs(k.tilt)>.05?J("Cambia las cuatro patas por otras de "+v(L,k).map(te=>Vt(te)).join(", ")+" mm (arriba derecha, arriba izquierda, abajo derecha, abajo izquierda)."):G==="cielo"&&a.mount==="colgante"?J("Corre la argolla hasta "+j+"."):Nt(L)?J("Desliza la varilla hasta la marca de "+j+"."):J(G==="libra"?a.base==="fija"?"Corta otra cu\xF1a para "+j+".":"Inclina el reloj hasta que el \xEDndice marque "+j+".":(G==="cielo"||G==="chronos"?"Desliza el arco en la cuna hasta ":G==="polaris"?"Desliza el arco hasta ":pt(a,"base")==="fija"?"Con base fija, pon una cu\xF1a de "+Vt(Math.abs(k.tilt))+"\xB0 bajo la peana. Con base basculante, ll\xE9vala a ":"Inclina la base hasta ")+j+"."),G==="vetro"?J("El ajuste vale para una pared con el mismo desv\xEDo en el destino."):G!=="patio"&&a.mount!=="colgante"&&J("Nivela la base y vuelve a orientar el reloj al norte verdadero."),G==="polaris")J("Gira el mapa hasta que la longitud "+Vt(Math.abs(k.place.longitude))+"\xB0 "+(k.place.longitude<0?"O":"E")+" quede en el meridiano. Despu\xE9s gira el aro con la tarjeta de ese lugar: hoy, "+Jt(-Gt(k.there).correction/60)+" min.");else if(G==="cielo"||G==="libra")J("Gira la escala horaria a la correcci\xF3n de ese lugar: hoy, "+Jt(-Gt(k.there).correction/60)+" min.");else if(G!=="patio"){let te=Math.abs(de),ce=te<60?te+" min":Math.floor(te/60)+" h "+String(te%60).padStart(2,"0")+" min";J((de?(de<0?"Resta ":"Suma ")+ce+" a la hora que marca el reloj":"No hay que sumar nada a la hora que marca el reloj")+(at(a)?". Este valor sirve todo el a\xF1o, salvo cuando uno de los dos lugares cambia de horario.":" en esta fecha."))}pt(a,"ring")&&G!=="patio"&&J("Con el anillo: pon "+(k.place.tz?k.place.name:"la hora del destino")+" en las "+Da(k.time)+" y lee las dem\xE1s ciudades.")}let v=(S,L)=>Cs({...S,tilt:L.tilt}).wall.legs;function b(S){let L=Ba(a),B=L&&!L.reason,k=B?L.direct?{...L.there,made:a.latitude,setting:a.model==="cielo"?+L.sun.dec.toFixed(1):a.setting}:{...a,tilt:L.tilt}:a,q=B?L.direct?L.sun:L.sunHere:S,U=r=bs(k,q),W=a.model;_(S),W==="vetro"&&T(),B&&!L.direct&&U.active&&(U.reading+=L.minutes*60);let j=W==="chronos"||W==="polaris",G=at(a),J=Yi(a);Qt("scaleName",B?"Hora le\xEDda en "+L.place.name:G?"Hora civil le\xEDda":j&&a.setting?"Hora del limbo":"Hora solar le\xEDda"),Qt("indicated",U.active?Da(U.reading+30):"\u2014"),h.textContent=J.accent,Qt("dialNote",J.use),Qt("process",J.steps[0]);for(let I of["settingName","dialSetting","today"])Oe(I).hidden=I==="today"?G&&j||!["chronos","polaris","cielo"].includes(c):G&&j;Qt("civilReading",Da(B?L.time:a.time));let de="",[te,ce,me]=U.hit||[0,0,0],fe="Mediod\xEDa solar ahora en "+Vt(Math.abs(U.lat))+"\xB0 "+(U.lat<0?"S":"N")+", "+Vt(Math.abs(U.lon))+"\xB0 "+(U.lon<0?"O":"E");j&&(de="Correcci\xF3n de la fecha: "+Jt(U.goal)+" min. "+(W==="polaris"?"Luz en la cara "+(U.face>0?"norte":"sur")+". "+fe:U.edge?"Lee en el borde delantero de la sombra.":"Cada hora ocupa 15\xB0.")),W==="cielo"&&(de="Esfera a "+Vt(U.origin[2])+" mm del centro. Declinaci\xF3n del d\xEDa: "+Vt(U.goal)+"\xB0."),W==="vetro"&&(de="La pared mira al "+(a.latitude<0?"norte":"sur")+(a.setting?", girada "+Vt(Math.abs(a.setting))+"\xB0 hacia el "+(a.setting<0?"este":"oeste"):"")+"."),(W==="subsolaris"||W==="orbis")&&(de=fe+"."),U.foot&&(de="Ponte "+Vt(Math.abs(U.foot[1])/10)+" cm al "+(U.foot[1]<0?"sur":"norte")+" del centro. Tu sombra mide "+Vt(U.reach/1e3,2)+" m."),Qt("dialFact",de);let ne=U.foot?U.short?"La sombra no llega. Prolonga su direcci\xF3n":"La sombra alcanza la hora":W==="vetro"?U.clipped?"La punta sale de la placa. Lee la direcci\xF3n":G?"Lee donde la punta toca el ocho":"El nodo cae dentro de la placa":W==="cielo"?Math.abs(me)<.6?"Sombra centrada en la banda":"Sombra desviada "+Vt(me,1)+" mm":W==="subsolaris"||W==="orbis"?"Punto de luz de "+Vt(U.footprint)+" mm":"\xC1ngulo horario "+Vt(U.h/Ge)+"\xB0";Qt("dialStatus",o?"Despiece numerado":U.reason||ne),Qt("measures",ml(a)),U.foot&&(Math.abs(a.latitude)<1.15||U.conflict)&&Qt("dialStatus",U.conflict?"El calendario pisa las horas en esta latitud":"Elipse demasiado estrecha en esta latitud");let H=W==="vetro"&&U.origin[2]<1.5;try{H||n?.other({s:k,r:U,rays:s,explode:o,mounted:l,ring:(jr(a)/36e5%24+24)%24})}catch(I){if(!(I instanceof RangeError))throw I;H=!0,Qt("dialStatus",I.message)}Oe("export").disabled=H||!!(U.foot&&(Math.abs(a.latitude)<1.15||U.conflict)),Oe("stage").querySelectorAll("canvas").forEach(I=>I.style.visibility=H?"hidden":""),Oe("stage").querySelector("small").textContent=H?Nt(a)?"VARILLA FUERA DE RANGO \xB7 REVISA LA LATITUD":"ESTILO INVIABLE \xB7 REVISA LATITUD Y PARED":(Zt[W].name+" \xB7 "+Zt[W].label).toUpperCase()}for(let S of["setting","adjustment","size"]){let L=Oe(S);L[S==="adjustment"?"oninput":"onchange"]=()=>{let B=S==="size"?"size":"setting";if(!L.value||!L.checkValidity()){L.value=a[B];return}a[B]=+L.value,Oe("setting").value=Oe("adjustment").value=a.setting,t()}}Oe("today").onclick=()=>{a.setting=Number(r.goal.toFixed(c==="cielo"?1:0)),Oe("adjustment").value=Oe("setting").value=a.setting,t()},Oe("mounted").onclick=()=>{l=!l,Oe("mounted").setAttribute("aria-pressed",String(l)),t()},Oe("readView").onclick=()=>{o&&Oe("splitView").click(),n?.inspect()},Oe("beamView").onclick=()=>{s=!s,Oe("beamView").setAttribute("aria-pressed",String(s)),t()},Oe("splitView").onclick=()=>{o=!o,Oe("splitView").setAttribute("aria-pressed",String(o)),t()};let P=()=>yt[c]&&Ba(a)?.there||a,w=()=>a.travel?{name:a.travel.name,steps:[...document.querySelectorAll("#travelText li")].map(S=>S.textContent)}:null,E=()=>{let S=a.model?Id(a):Fd(i().g,a);for(let L of S)L.geo?.dispose();return S},A=()=>[["Lugar",(P().locality?P().locality+" \xB7 ":"")+dl(P())],["Fecha",a.date.split("-").reverse().join("/")+" \xB7 UTC "+(a.zone>=0?"+":"")+String(a.zone).replace(".",",")],...a.model?[[Fr[c].adjust.replace(/ · .*/,""),String(a.setting).replace(".",",")+(Fr[c].adjust.split(" \xB7 ")[1]?" "+Fr[c].adjust.split(" \xB7 ")[1]:"")],["Medidas",ml(a)]]:[["\xD3ptica","Placas a "+a.L+" mm \xB7 paso de trama "+Vt(a.p)+" mm"]],...js(c).filter(S=>S!=="finish"&&(S!=="inscription"||a.inscription)).map(S=>{let L=S==="table"?Li(a):a[S]??Ys(a.model,S);return[ti[S][0].replace(/ · .*/,""),L===!0?"S\xED":L===!1?"No":String(L).replace(".",",")+(ti[S][0].split(" \xB7 ")[1]?" "+ti[S][0].split(" \xB7 ")[1]:"")]})],R=()=>n?.snapshot?{hero:n.snapshot(1400,860,a.model?{explode:!1,mounted:!0}:{}),split:a.model&&!yt[c]?n.snapshot(1400,940,{explode:!0,mounted:!0}):null}:{};function y(){let S=Yi(a),L=Oe("modelText"),{hero:B,split:k}=R();L.replaceChildren(),Oe("guideTitle").textContent=S.name+" \xB7 Manual";let q=(H,I)=>{let Z=U("table","","",U("div","","wide")),Q=U("tr","","",Z);for(let ee of H)U("th",ee,"",Q);for(let ee of I){let ue=U("tr","","",Z);ee.forEach(_e=>U("td",_e,"",ue))}},U=(H,I,Z,Q=L)=>{let ee=document.createElement(H);return I&&(ee.textContent=I),Z&&(ee.className=Z),Q.append(ee),ee},W=(H,I)=>{H&&Object.assign(U("img"),{src:H,alt:I})};W(B,S.name+" en su soporte"),U("p",S.accent,"lead"),U("p",S.why);let j=U("div","","trio");for(let[H,I]of[["Ori\xE9ntalo",S.set],["Lee la hora",S.use],["Compru\xE9balo",S.check]]){let Z=U("div","","",j);U("h3",H,"",Z),U("p",I,"",Z)}U("h3","Montaje"),W(k,"Despiece numerado de "+S.name);let G=U("ol");for(let H of S.steps)U("li",H,"",G);U("h3","Piezas");let J=U("table"),de=U("tr","","",J);for(let H of["Pieza","N.\xBA","Material y medidas"])U("th",H,"",de);for(let H of E()){let I=U("tr","","",J);U("td",H.label,"",I),U("td",String(H.qty),"",I),U("td",H.material+" \xB7 "+H.size.map(Z=>Vt(Z)).join(" \xD7 ")+" mm. "+H.note,"",I)}U("h3","Este ejemplar");let te=U("table");for(let[H,I]of A()){let Z=U("tr","","",te);U("th",H,"",Z),U("td",I,"",Z)}if(yt[c]){U("h3","Plano y replanteo");let{w:H,h:I,paths:Z,texts:Q}=Ts(P()),ee=U("div","","plan"),ue=["var(--ink)","var(--gold)","var(--muted)"];ee.innerHTML='<svg viewBox="0 0 '+H+" "+I+'" style="width:100%;height:auto" role="img" aria-label="Plano acotado">'+Z.map(re=>'<polyline fill="none" stroke="'+ue[re.type]+'" stroke-width="'+[.3,.5,.2][re.type]+'" points="'+re.points.map(F=>F.map(C=>C.toFixed(2)).join(",")).join(" ")+'"/>').join("")+Q.map(re=>'<text x="'+re.x+'" y="'+re.y+'" font-size="'+re.size+'" fill="var(--ink)" text-anchor="middle" dominant-baseline="central"'+(re.rot?' transform="rotate('+re.rot+" "+re.x+" "+re.y+')"':"")+">"+re.t+"</text>").join("")+"</svg>";let _e=U("ol");for(let re of Ad(P(),M()))U("li",re,"",_e);q(["Hora","Este, m","Norte, m","Desde O, m","Desde E, m"],As(P()).rows.map(re=>[re.h+" h",...[re.x,re.y,re.west,re.east].map(Zi)]))}let ce=w();if(ce?.steps.length){U("h3","Usarlo en "+ce.name);let H=U("ol");for(let I of ce.steps)U("li",I,"",H)}let{steps:me,days:fe,table:ne}=bd(P());U("h3","De la hora del Sol a la del reloj"),U("p","Hay tres horas distintas. La aparente es la de la sombra. La media reparte por igual los d\xEDas del a\xF1o. La civil es la del huso, con el horario de verano si toca. As\xED se pasa de una a otra ahora mismo en "+(P().locality||dl(P()))+":"),q(["Hora","Valor","C\xF3mo se obtiene"],me),at(a)&&U("p","La escala de este reloj ya incluye estos pasos. Para leer siempre la hora del Sol, elige Hora de la escala \xB7 solar en Personalizaci\xF3n."),L.append(wd(document,fe,H=>H.e,"Ecuaci\xF3n del tiempo \xB7 minutos que adelanta el Sol"),wd(document,fe,H=>H.total,"Minutos que se suman a la hora solar en "+(a.locality||"este lugar")),Up(document,fe)),q(["Fecha","Ecuaci\xF3n","Hora media","Hora civil"],ne.flatMap((H,I)=>H.map((Z,Q)=>[(Q?15:1)+" "+"ene feb mar abr may jun jul ago sep oct nov dic".split(" ")[I],Jt(Z.e),Jt(-Z.e),Jt(Z.total)]))),U("p","Las dos \xFAltimas columnas son los minutos que se suman a la hora solar aparente."),U("h3","El mismo mediod\xEDa en otros lugares"),U("p","Cada grado de longitud son 4 minutos. Con la ecuaci\xF3n del tiempo a cero y sin horario de verano, el Sol cruza el meridiano a estas horas:"),q(["Ciudad","Longitud","Huso","Se suman","Mediod\xEDa solar"],Md.map(H=>[H.name,Vt(Math.abs(H.lon),2)+"\xB0 "+(H.lon<0?"O":"E"),"UTC "+Jt(H.zone),Jt(H.minutes)+" min",H.noon]));for(let[H,I]of[["Geometr\xEDa",S.math],...S.extra||[]])U("h3",H),U("p",I);if(U("p",hl,"warn"),a.model){let H=U("p","Dise\xF1o propio inspirado en un principio conocido. "),I=U("a","Referencia de Helios","",H);I.href=rl(c),I.target="_blank",I.rel="noopener"}Oe("modelGuide").showModal(),Oe("modelGuide").scrollTop=0}let M=()=>Da(43200-Gt({...P(),time:43200}).correction+30);async function O(){await U_();let S=Yi(a);return globalThis.sunDialBook({mode:c,m:S,s:{...P()},travel:w(),facts:A(),rows:E(),conversion:bd(P()),cities:Md,plan:yt[c]&&{sheet:Ts(P()),...As(P()),steps:Ad(P(),M())},caution:hl,...R(),sheets:a.model?Ra(a,Ps()):Kp(i().g,a),contours:E().filter(L=>L.contour)})}Oe("paper").onclick=async()=>{let S=Oe("paper");S.disabled=!0,S.textContent="Preparando\u2026";try{i().save("sundial-"+Fr[c].name.toLowerCase()+"-cuaderno.pdf",new Blob([await O()],{type:"application/pdf"})),S.textContent="Cuaderno PDF"}catch(L){S.textContent="Reintentar PDF",console.warn(L)}finally{S.disabled=!1}};let z=()=>{let S=Yi(i().s);SunIdentity.help({title:S.name+" \xB7 "+S.label,art:rt[D_[c]]||rt.about,lead:S.why,rows:[["C\xF3mo se lee",S.use],["C\xF3mo comprobarlo",S.check]]})},D=SunIdentity.infoButton("C\xF3mo funciona",z);D.id="aboutClock",Oe("aboutClock").replaceWith(D),document.querySelector("#parameters summary").append(SunIdentity.infoButton("Geometr\xEDa y fabricaci\xF3n",()=>{let S=Yi(i().s);SunIdentity.help({title:"Geometr\xEDa y fabricaci\xF3n",art:rt.mechanics,lead:"El tama\xF1o cambia todas las piezas a la vez. Estos son los pasos de montaje de "+S.name+".",rows:S.steps.map((L,B)=>["Paso "+(B+1),L])})}));function T(){let S=Oe("wallBox"),L=a.setting,B=a.latitude<0?-1:1,k=((B>0?180:0)+L*B+360)%360,q=wp(a),U=Ep(a),W=M();S.innerHTML='<svg viewBox="0 0 120 120" role="img" aria-label="La pared mira a '+Math.round(k)+' grados"><circle cx="60" cy="60" r="52" fill="none" stroke="var(--line)"/><g font-size="11" font-weight="600" fill="var(--muted)" text-anchor="middle"><text x="60" y="20">N</text><text x="60" y="108">S</text><text x="102" y="64">E</text><text x="18" y="64">O</text></g><g transform="rotate('+k+' 60 60)"><path d="M28 60h64" stroke="var(--gold,#c98b3a)" stroke-width="7" stroke-linecap="round"/><path d="M60 56V26m-7 9 7-10 7 10" fill="none" stroke="var(--gold,#c98b3a)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g></svg><div></div>';let j=S.lastChild,G=(J,de=j,te="")=>{let ce=document.createElement("p");ce.textContent=J,ce.className=te,de.append(ce)};G("La flecha se\xF1ala hacia d\xF3nde mira la pared: "+Math.round(k)+"\xB0 desde el norte verdadero."),G("Cambia ese \xE1ngulo en \xABDesv\xEDo de la pared\xBB, arriba.");for(let[J,de]of q)G(J+": "+(de?"Sol en la placa de "+Da(de[0])+" a "+Da(de[1]):"sin Sol en la placa")+".",S,"full");U&&G(U,S,"full"),G("Para medirla, sujeta una escuadra plana y horizontal contra la pared a las "+W+", cuando el Sol est\xE1 justo al "+(B>0?"sur":"norte")+". El \xE1ngulo entre la sombra de una plomada y la perpendicular a la pared es el desv\xEDo: hacia el oeste si la sombra se va a la "+(B>0?"izquierda":"derecha")+" mirando a la pared.",S,"full")}return document.querySelector("#travelPanel summary").append(SunIdentity.infoButton("Usarlo en otro lugar",()=>SunIdentity.help({title:"Usarlo en otro lugar",art:rt.place||rt.about,lead:"Un reloj hecho para tu ciudad puede dar la hora en otra. Solo hay que corregir dos cosas.",rows:[["Latitud","Se inclina el reloj hasta que su eje vuelve a mirar al polo. La base llega a "+Pi+"\xB0 de diferencia."],["Longitud y huso","Se gira la escala. Si la escala es fija, el anillo de zonas hace la suma."],["El anillo","Pon una ciudad frente a su hora y las dem\xE1s quedan frente a la suya. El asterisco es una hora m\xE1s en verano."]]}))),document.querySelector("#wallPanel summary").append(SunIdentity.infoButton("Orientaci\xF3n de la pared",()=>SunIdentity.help({title:"Orientaci\xF3n de la pared",art:rt.style||rt.about,lead:"Casi ninguna pared mira justo al sur. El dibujo se calcula para la tuya.",rows:[["A la pared","La placa queda plana y las l\xEDneas se inclinan. Vale solo para esa orientaci\xF3n."],["Girado al sur","Cuatro patas de distinta longitud giran la placa. Si cambias de pared, cambias las patas."],["Horas perdidas","Una pared que mira al este pierde la tarde y una que mira al oeste, la ma\xF1ana."]]}))),{setup:x,show:b,manual:y,book:O,trip:_,kit:()=>({...Gp(P(),Ps()),"proyecto.json":JSON.stringify(a,null,2)})}}var Or={magic:"0.16.0",dial:"0.6.0",digital:"0.11.0",video:"0.8.0",picture:"0.8.0",poem:"0.8.0",calendar:"0.8.0",ring:"0.9.1",engine:"0.6.0",custom:"0.8.0",planar:"0.12.0",shadow:"0.4.1"};var z_={planar:"Dos l\xE1minas, planas o curvas, con diagn\xF3stico de fugas y corte SVG.",custom:"Editor libre de fotogramas.",magic:"Paneles ajustables, ayuda ilustrada, gu\xEDas imprimibles y control de versiones.",digital:"Reloj editable y tipograf\xEDa global. Programas AM, central, PM, doble y Full Day.",video:"Secuencias de v\xEDdeo, GIF e im\xE1genes con previsualizaci\xF3n independiente.",picture:"Importaci\xF3n de im\xE1genes, edici\xF3n por p\xEDxeles y exposici\xF3n puntual.",poem:"Un verso por estado, con texto y motivos combinables.",calendar:"Fechas y horas solares independientes con control de coincidencias.",ring:"Desplazamiento, panel ajustable, ayuda contextual y cuaderno PDF.",engine:"Conductos con dos pendientes y trazado entre columnas para fechas diferentes."},be=n=>document.getElementById(n),F_={digital:"SunClock",custom:"Personalizado",magic:"SunMagic",engine:"SunEngine",ring:"SunRing"},nm=n=>F_[n]||"Sun"+n[0].toUpperCase()+n.slice(1),O_=`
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
`;function Bd(n,e,t){n.classList.add("adjust");function i(a){let r=document.createElement("div"),s=a?"side":"height",o="solar.layout."+s;r.className=a?"splitter":"sizer",r.role="separator",r.tabIndex=0,r.setAttribute("aria-label",a?"Ancho de par\xE1metros":"Altura del visor"),r.setAttribute("aria-orientation",a?"vertical":"horizontal"),a?(n.querySelector("aside").before(r),r.innerHTML='<button title="Mostrar u ocultar controles">\u203A</button>',r.firstChild.onclick=()=>{r.firstChild.textContent=n.classList.toggle("fold")?"\u2039":"\u203A"}):(e.after(r),r.textContent="\u2501\u2501");let l=()=>a?n.querySelector("aside").offsetWidth:t.offsetHeight;function c(h,d=!0){let f=Math.round(Math.max(a?310:240,Math.min(h,a?Math.max(310,n.clientWidth-390):innerHeight*1.6)));a?n.style.setProperty("--side",f+"px"):t.style.setProperty("height",f+"px","important"),r.setAttribute("aria-valuenow",f),d&&localStorage.setItem(o,f)}let u=()=>{+localStorage.getItem(o)&&c(+localStorage.getItem(o),!1)};u(),window.addEventListener("resize",u),r.onpointerdown=h=>{if(h.target!==r)return;h.preventDefault(),r.setPointerCapture(h.pointerId);let d=l(),f=a?h.clientX:h.clientY;r.onpointermove=g=>c(d+(a?f-g.clientX:g.clientY-f)),r.onlostpointercapture=()=>r.onpointermove=null},r.onkeydown=h=>{h.key.startsWith("Arrow")&&(h.preventDefault(),c(l()+(/Left|Down/.test(h.key)?16:-16)))},r.ondblclick=()=>{localStorage.removeItem(o),a?n.style.removeProperty("--side"):t.style.removeProperty("height")}}i(!0),i(!1)}function B_(n,e,t,i){let a=n==="ring",r=be(a?"stage":"viewport"),s=be(a?"canvas":"scene");document.head.append(Object.assign(document.createElement("style"),{textContent:O_})),Bd(document.querySelector(a?".workspace":"main"),r,a?r:s),be("minus").insertAdjacentHTML("afterend",'<button id="pan" title="Desplazar vista" aria-label="Desplazar vista" aria-pressed="false"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 12V5a1.6 1.6 0 0 1 3.2 0v5M10.7 5V3.5a1.6 1.6 0 0 1 3.2 0V10M13.9 5a1.6 1.6 0 0 1 3.2 0v6M17.1 8a1.6 1.6 0 0 1 3.2 0v6.2c0 5-2.6 7.8-7.1 7.8-3.1 0-5.3-1.6-7-4l-3.3-5.1c-1.1-1.9 1.1-3.5 2.6-1.9l2 2.2V12"/></svg></button>');function o(){be("follow")?.getAttribute("aria-pressed")==="true"&&be("follow").click()}be("pan").onclick=()=>{let T=be("pan").getAttribute("aria-pressed")!=="true";be("pan").setAttribute("aria-pressed",T),s.style.cursor=T?"move":"grab",be("pan").title=T?"Volver a girar":"Desplazar vista",T&&(o(),a&&be("turn")?.getAttribute("aria-pressed")==="true"&&be("turn").click())},s.addEventListener("panning",o),document.body.insertAdjacentHTML("beforeend",'<dialog id="infobox"></dialog><div id="working" role="status" hidden><span></span><progress></progress><button>Cancelar</button></div>');let l=be("infobox"),c=be("working");c.querySelector("button").onclick=t;function u(T,S){l.innerHTML='<button style="float:right" aria-label="Cerrar">\xD7</button><h2></h2>'+S,l.querySelector("h2").textContent=T,l.querySelector("button").onclick=()=>l.close(),l.showModal()}let h=a?"guia.html":new URL("guia.html?instrument="+n,e).href,d=T=>T.textContent.trim().replace(/^⚠\s*/,""),f=T=>T.parentNode.parentNode.closest("details");function g(){for(let T of document.querySelectorAll("aside summary,#orn summary,#axes summary")){if(T.querySelector(".infoBtn")||f(T))continue;let S=T.textContent.trim();T.append(SunIdentity.infoButton(S,()=>{let L=T.textContent.trim(),B=document.body.dataset.family==="planar",k=Fl(L,n,B),q=[...T.parentNode.querySelectorAll("details:not([hidden])>summary")].filter(U=>U!==T&&!U.parentNode.parentNode.closest("[hidden]")).map(U=>({title:d(U),...Fl(U.textContent.trim(),n,B)})).filter(U=>U.lead);k&&SunIdentity.help({title:d(T),...k,rows:oh(k.rows,T.parentNode),more:q,link:["Manual de "+(B?"SunPlanar":nm(n)),h]})}))}}g(),new MutationObserver(g).observe(document.querySelector("aside"),{subtree:!0,childList:!0}),document.addEventListener("change",T=>T.target.classList.add("modified"));let x=document.createElement("div");x.id="history",(a?document.querySelector(".left"):be("render").parentElement).append(x);function p(T){x.replaceChildren();for(let S of["magic",...T?["planar"]:[],n,...a?[]:["engine"]]){let L=document.createElement("button"),B="read."+S,k=nm(S)+" "+Or[S];L.textContent=k+(localStorage.getItem(B)===Or[S]?"":" \u2022"),L.onclick=()=>{localStorage.setItem(B,Or[S]),L.textContent=k,u(k,"<p>"+(Or[S]==="0.6.0"?"Cartucho semicil\xEDndrico, pedestal lastrado, p\xEDxeles de 3 \xD7 5 y probeta de fabricaci\xF3n. ":"")+z_[S]+"</p><a href='"+new URL("changelog.html#"+S,e)+"'>Historial completo</a>")},x.append(L)}}p(!1),fetch(new URL("version.json",e),{cache:"no-store"}).then(T=>T.json()).then(T=>{if(T[n]!==Or[n]){let S=document.createElement("button");S.textContent="Actualizar a "+T[n],S.onclick=()=>location.reload(),x.append(S)}}).catch(()=>{});let m=document.createElement("a");if(m.textContent="Cuaderno de uso \xB7 PDF",m.href=h+"#pdf",a?be("outputs").before(m):be("files").append(m),a)return;let _=T=>be(T).closest("label");for(let T of["finish","lockD","lockW","tracking","trim","offset","lift"])_(T).hidden=!0;be("dial").hidden=!0;let v=document.createElement("div");v.className="pair",be("matrix").querySelector("summary").after(v),v.append(...["diam","width","webMin","resolution","mx","my","ratio"].map(_)),v.insertAdjacentHTML("beforeend",'<label>Longitud \xB7 mm<input type="number" step="any" id="lengthMm" min="1"></label>');let b=!1,P=!1,w=1;function E(T,S){let L=document.createElement("button");L.className="lock",L.type="button";function B(){let k=S?be(S).value==="yes":T==="lengthMm"?b:P;L.title=(k?"Desbloquear ":"Bloquear ")+(T==="mx"?"proporciones":_(T).firstChild.textContent),L.setAttribute("aria-label",L.title),L.setAttribute("aria-pressed",k);let q=T==="mx"?"M9 10L6 13a4 4 0 006 6l3-3M15 14l3-3a4 4 0 00-6-6l-3 3"+(k?"M8 16l8-8":"M4 4l3 3M17 17l3 3"):k?"M5 10H19V21H5ZM8 10V7a4 4 0 018 0v3M12 14v3":"M3 10H17V21H3ZM12 10V6a4 4 0 018 0v1M10 14v3";L.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"><path d="'+q+'"/></svg>'}return L.onclick=k=>{k.preventDefault(),S?be(S).value=be(S).value==="yes"?"no":"yes":T==="lengthMm"?b=!b:(P=!P,w=+be("mx").value/+be("my").value),B(),S&&be(S).dispatchEvent(new Event("change",{bubbles:!0}))},be(T).before(L),B(),B}let A=[E("diam","lockD"),E("width","lockW"),E("lengthMm"),E("mx")];for(let T of["mx","my"])be(T).addEventListener("change",()=>{P&&(T==="mx"?be("my").value=Math.round(be("mx").value/w):be("mx").value=Math.round(be("my").value*w))},!0);be("lengthMm").onchange=()=>{b=!0,A[2]()},be("ratio").step="any",be("trim").disabled=!1;let R=be("align").parentElement;be("matrix").append(R);for(let[T,S]of[["align","\u2600"],["auto","\u2194"],["fit","\u2699"]]){let L=be(T);L.hidden=!1,L.title=L.textContent,L.setAttribute("aria-label",L.title),L.textContent=S}r.insertAdjacentHTML("beforeend",'<details id="axes"><summary>Posici\xF3n del instrumento</summary><button id="axisReset">Restaurar posici\xF3n</button><svg viewBox="0 0 170 49" stroke="currentColor" fill="none"><path d="M25 42A60 60 0 01145 42M85 42V1M55 8l4 8M115 8l-4 8"/><path id="needle" d="M85 42V3" stroke-width="3"/></svg><button id="tiltAuto">Autom\xE1tico</button><small id="dims"></small></details>');let y=document.createElement("div");y.className="axisActions",be("axes").querySelector("summary").after(y),y.append(be("axisReset"),be("tiltAuto"));function M(){be("needle").setAttribute("transform","rotate("+be("trim").value+" 85 42)"),be("tiltAuto").setAttribute("aria-pressed",be("tracking").value==="auto");for(let T of["trim","offset","lift"]){let S=be(T).value;be(T+"Range").value=S,be(T+"Num").textContent=S+(T==="lift"?" mm":"\xB0")+(T==="offset"?" \xB7 "+(+S*4).toFixed(1)+" min":"")}}for(let[T,S]of[["trim","Inclinaci\xF3n estacional"],["offset","Giro polar"],["lift","Elevaci\xF3n"]]){let L=be(T);be("axes").insertAdjacentHTML("beforeend","<label>"+S+' <b id="'+T+'Num"></b><input type="range" min="'+L.min+'" max="'+L.max+'" step="'+(T==="lift"?1:.1)+'" id="'+T+'Range"></label>');let B=be(T+"Range");B.oninput=()=>{L.value=B.value,T==="trim"&&(be("tracking").value="manual"),M(),i()},B.onchange=()=>L.dispatchEvent(new Event("change",{bubbles:!0}))}be("axes").querySelector("svg").setAttribute("viewBox","0 -24 170 78");let O=document.createElement("div");O.className="axisGrid",O.append(...be("axes").querySelectorAll("label")),be("axes").append(O),r.after(be("axes")),be("axisReset").onclick=()=>{for(let T of["trim","offset","lift"])be(T).value=be(T).defaultValue;be("tracking").value="auto",M(),be("reset").click(),be("align").click()},be("tiltAuto").title="Ajustar la inclinaci\xF3n a la fecha",be("tiltAuto").onclick=()=>be("align").click(),document.querySelector("aside").prepend(be("matrix"),be("sequence"));let z=[be("matrix"),be("panel"),document.querySelector("#matrix")];z[2]=[...document.querySelectorAll("aside details")].find(T=>/Mecánica/.test(T.querySelector("summary")?.textContent))||z[0],z.forEach((T,S)=>{for(let L of["pointerenter","pointerleave"])T.addEventListener(L,()=>s.dispatchEvent(new CustomEvent("part",{detail:L==="pointerenter"?S:-1})))}),s.addEventListener("pick",T=>{let S=z[T.detail];S.open=!0,S.scrollIntoView({block:"nearest"}),S.classList.add("lit"),setTimeout(()=>S.classList.remove("lit"),1300)});let D;return{profile(T,S){n=T,h=new URL("guia.html?instrument="+n+(S?"&family=planar":""),e).href,m.href=h+"#pdf",p(S),P=b=!1;for(let L of["diam","ratio","lengthMm"])_(L).hidden=S;_("width").querySelector("button").hidden=S;for(let L of["coupon","fit","auto","reviewLimits"])be(L).hidden=S;be("plates").hidden=!S},dimensions(T){if(b){let S=+be("diam").value,L=(be("lengthMm").value-.22*S)*100*T.length/(T[0].length*S*.68*.96);if(L<45||L>140)throw Error("Longitud fija incompatible con el paso axial (45\u2013140 %).");be("ratio").value=L}},sync(T){A.forEach(S=>S()),M(),be("resolution").value==="native"&&(be("mx").value=T.cols,be("my").value=T.rows),be("lengthMm").value=T.length.toFixed(5),be("dims").textContent=(T.planar?T.height.toFixed(1):" \xD8 "+T.radius*2)+" \xD7 "+T.length.toFixed(1)+" mm",be("dimensions").textContent+=" \xB7 Paso "+T.axial.toFixed(3)+" mm \xB7 Tabique transversal "+(T.pitch-T.width).toFixed(3)+" mm"},busy(T,S=!0){c.querySelector("button").hidden=!S,clearInterval(D);let L=performance.now();c.hidden=!1;function B(){c.firstChild.textContent=T+" \xB7 "+((performance.now()-L)/1e3).toFixed(1)+" s"}B(),D=setInterval(B,200)},idle(){clearInterval(D),c.hidden=!0}}}if(be("stage")&&be("canvas")){let n=document.createElement("script");n.src="/sunmagic/lessons.js?v=0160",document.head.append(n);let e=be("tools");if(e&&!e.querySelector('a[href="/sunmagic/dial/"]')){let t=document.createElement("a");t.href="/sunmagic/dial/",t.target="_top",t.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M5 8h6v8H5zM13 8h6v8h-6zM12 2v3m0 14v3"/></svg><span>SunDial</span>',e.append(t);let i=document.createElement("style");i.textContent="nav#tools{grid-template-columns:repeat(5,minmax(0,1fr))}@media(max-width:600px){nav#tools a{font-size:clamp(9px,2.77vw,12px);letter-spacing:-.025em;padding-inline:0}}",document.head.append(i)}B_("ring",new URL("/sunmagic/",location.href))}function im(n){let e=new TextEncoder,t=[],i=[],a=(...o)=>{let l=new Uint8Array(o.reduce((h,d)=>h+(Array.isArray(d)?4:2),0)),c=new DataView(l.buffer),u=0;for(let h of o)Array.isArray(h)?(c.setUint32(u,h[0],!0),u+=4):(c.setUint16(u,h,!0),u+=2);return l},r=0,s=0;for(let[o,l]of Object.entries(n)){let c=e.encode(o),u=typeof l=="string"?e.encode(l):new Uint8Array(l),h=-1;for(let x of u){h^=x;for(let p=0;p<8;p++)h=h>>>1^(h&1?3988292384:0)}let d=[20,2048,0,0,33,[~h],[u.length],[u.length],c.length,0],f=a([67324752],...d),g=a([33639248],20,...d,0,0,0,[0],[r]);t.push(f,c,u),i.push(g,c),r+=f.length+c.length+u.length,s+=g.length+c.length}return new Blob([...t,...i,a([101010256],0,0,i.length/2,i.length/2,[s],[r],0)],{type:"application/zip"})}SunIdentity.mount("dial");SunIdentity.refresh("dial","dial","");var Fe=n=>document.getElementById(n),lt=(n,e)=>Fe(n).textContent=e,Hn=(n,e)=>Fe(n).onclick=e,Vn=(n,e=1)=>n.toFixed(e).replace(".",","),zs=n=>[Math.floor(Ft(n)/3600),Math.floor(Ft(n)/60)%60,Ft(n)%60].map(e=>String(e).padStart(2,"0")).join(":"),vn={type:"sundial-libra-1",hour:"civil",latitude:41.65,longitude:-.89,zone:1,date:"2026-03-20",time:47100,L:40,p:1.2,locality:"Zaragoza",elev:200,tz:"Europe/Madrid",autoZone:!0},k_={L:Dl,p:Ll};for(let[n,e]of Object.entries(k_))for(let t of e)Fe(n).add(new Option(String(t).replace(".",","),t));var xe,Ht,Ct,Qn,en=!1,Sl;try{Qn=bl(document.querySelector("canvas"))}catch(n){Fe("lack").hidden=!1,console.warn(n)}var kd=new Map;function om(n){return(n.model==="cielo"||n.model==="polaris")&&Math.abs(Gt(n).dec)<3&&(n.date=n.date.slice(0,4)+"-06-08",n.time=41400),n.model==="cielo"&&(n.setting=Number(Gt(n).dec.toFixed(1))),n}var Vd=n=>n==="jardin"||n==="mesa"?"patio":n,Hd=n=>Object.prototype.hasOwnProperty.call(Zt,n),Br=tm(Qn,lm,_n,()=>({s:xe,g:Ht,solar:Ct,save:dm}));function lm(n){let{model:e="libra",latitude:t,longitude:i,date:a,time:r,zone:s,autoZone:o,tz:l,locality:c,elev:u}=xe;kd.set(e,{...xe});let h=kd.get(n)||fm(n),d=h?{...h,latitude:t,longitude:i,date:a,time:r,zone:s,autoZone:o,tz:l,locality:c,elev:u}:{...vn,...Hd(n)?Ns(n):{},latitude:t,longitude:i,date:a,time:r,zone:s,autoZone:o,tz:l,locality:c,elev:u};n==="libra"&&d.latitude<0&&Object.assign(d,{latitude:vn.latitude,longitude:vn.longitude,zone:vn.zone,tz:vn.tz,locality:vn.locality,elev:vn.elev}),h||om(d),history.replaceState(null,"","#"+n),wl(d),lt("note",d.date!==a&&!h?"Ejemplo del 8 de junio. En el equinoccio la luz incide de canto.":n==="libra"&&t<0?"Libra se ha abierto en una ubicaci\xF3n del hemisferio norte.":"")}var cm=Dp({root:Fe("placePanel"),name:Fe("locality"),lat:Fe("latitude"),lon:Fe("longitude"),zone:Fe("tz"),select:Fe("city"),elev:Fe("elev"),commit:()=>{Fe("autoZone").checked=!0,um()}});Bd(document.querySelector("main"),Fe("stage"),Fe("stage"));function um(){Ti(),en=!1;for(let e of["locality","latitude","longitude","elev","tz"]){let t=Fe(e);t.type==="number"&&(!t.value||!t.checkValidity())&&(t.value=xe[e]),xe[e]=t.type==="number"?Number(t.value):t.value.trim()}xe.autoZone=Fe("autoZone").checked,_n(),cm();let n={lat:String(xe.latitude),lon:String(xe.longitude),locality:xe.locality,elev:String(xe.elev)};xe.autoZone&&!Fe("zoneNote").textContent&&(n.zone=xe.tz),Lp(n)}for(let n of["locality","latitude","longitude","elev","tz","autoZone"])Fe(n).onchange=um;function _n(){if(H_(),lt("zoneNote",""),xe.autoZone)try{let a=ul(xe.date,xe.time,xe.tz);if(a<-12||a>14||!Number.isInteger(a*4))throw Error();xe.zone=a}catch{lt("zoneNote","Zona u hora local no v\xE1lida. Se mantiene el desfase indicado. Revisa el cambio de hora.")}if(Fe("zone").value=xe.zone,Ct=Gt(xe),xe.model){Fe("day").value=xe.time,Fe("time").value=zs(xe.time),lt("alt","Altura "+Vn(Ct.alt)+"\xB0"),lt("dec","Declinaci\xF3n "+Vn(Ct.dec)+"\xB0"),lt("eot","Ecuaci\xF3n del tiempo "+Vn(Ct.equation,2)+" min \xB7 UTC"+(xe.zone>=0?"+":"")+xe.zone),Br.show(Ct);return}(!Ht||Ht.L!==xe.L||Ht.p!==xe.p||Ht.limbo!==xe.limbo)&&(Ht={...Wr(xe.L,xe.p),limbo:xe.limbo}),lt("engraving",xe.limbo||5);let n=Ba(xe),e=n?.reason===""?n.there:xe;e!==xe&&(Ct=n.sun);let t=ks(Ht,Ct,xe.dial);Fe("day").value=xe.time,Fe("dial").value=xe.dial,Fe("time").value=zs(xe.time);let i=xe.hour==="civil"?-Ct.correction:0;lt("reading",zs(xe.dial+i)),lt("target",en?"\u2014":zs(Ct.solar+i)),lt("limbName",i?"Hora civil en el limbo":"Hora solar en el limbo"),lt("sunName",i?"Reloj de pulsera":"Sol aparente"),lt("alt","Altura "+Vn(Ct.alt)+"\xB0"),lt("dec","Declinaci\xF3n "+Vn(Ct.dec)+"\xB0"),lt("eot","Ecuaci\xF3n del tiempo "+Vn(Ct.equation,2)+" min \xB7 UTC"+(xe.zone>=0?"+":"")+xe.zone),lt("estimate",t.daylight&&!en?zs(xe.dial-Ct.correction)+(t.error?" \xB7 sin ajustar":""):"\u2014"),lt("result",en?"Busca el equilibrio":t.status),lt("error",en||!t.daylight?"":(t.error>0?"+":"")+t.error+" s"),Fe("left").style.background=Ml(t.left),Fe("right").style.background=Ml(t.right),Fe("zoneMark").style.left=50-Ht.p/16*100+"%",Fe("zoneMark").style.width=Ht.p/8*100+"%",Fe("slit").hidden=!t.visible,t.visible&&(Fe("slit").style.left=50+t.shift*25+"%"),lt("sign",en||!t.visible?"":Vn(t.contrast*100,2)+" %"),lt("instruction",t.daylight?t.central?"Si A brilla m\xE1s, pulsa +. Si B brilla m\xE1s, pulsa \u2212.":"Usa Aproximar. La igualdad fuera de la banda dorada es ambigua.":"Elige una hora con luz solar.");for(let a of["equal","center","blind"])Fe(a).disabled=!t.daylight;lt("blind",en?"Comprobar":"Practicar"),lt("dims","Placas de 36 \xD7 "+Vn(Ht.height)+" mm \xB7 rendijas de "+Vn(Ht.p/2,2)+" mm"),lt("limit","Zona central \xB1"+Vn(Ht.capture,0)+" s. Primera igualdad falsa a \xB1"+Vn(Ht.firstAlias,0)+" s. Un desajuste de 0,01 mm equivale a "+Vn(Math.atan(.01/Ht.L)*43200/Math.PI)+" s."),Qn?.update(Ht,Ct,xe.dial,t,e.latitude,i,xe,(jr(xe)/36e5%24+24)%24),Br.trip(Ct,xe)}function Ti(){clearInterval(Sl),Sl=null,lt("play","\u25B6 Simular")}function wl(n){Ti(),en=!1,xe={...n},n.autoZone===void 0&&(xe.autoZone=!1,xe.locality="",xe.tz="",xe.elev=0),Br.setup(xe),Fe("autoZone").checked=xe.autoZone;for(let e of["locality","tz","elev"])Fe(e).value=xe[e];for(let e of["date","latitude","longitude","zone","p","L"])Fe(e).value=xe[e];cm(),!xe.model&&xe.dial===void 0&&(xe.dial=0,_n(),xe.dial=Ft(Ct.solar+10)),_n(),Qn?.home()}for(let n of["date","zone","p","L"])Fe(n).onchange=e=>{let t=e.target;if(!t.value||!t.checkValidity()){t.value=xe[n];return}n==="zone"&&(xe.autoZone=!1,Fe("autoZone").checked=!1),Ti(),en=!1,xe[n]=n==="date"?t.value:+t.value,_n()};Fe("time").onchange=n=>{if(Ti(),en=!1,n.target.value){let[e,t,i=0]=n.target.value.split(":").map(Number);xe.time=e*3600+t*60+i}_n()};Fe("day").oninput=n=>{Ti(),en=!1,xe.time=+n.target.value,_n()};Fe("dial").oninput=n=>{xe.dial=+n.target.value,_n()};Hn("plus",()=>Qn?.zoom(1.2));Hn("minus",()=>Qn?.zoom(1/1.2));Fe("speed").onchange=Ti;Hn("play",()=>{if(Sl)return Ti();en=!1,lt("play","\u2161 Pausa");let n=performance.now(),e=xe.time;Sl=setInterval(()=>{let t=e+Math.floor((performance.now()-n)*Number(Fe("speed").value)/1e3);t>=86400&&Ti(),xe.time!==t&&(xe.time=Math.min(86399,t),_n())},200)});Hn("adjust",n=>{n.target.dataset.step&&(xe.dial=Ft(xe.dial+Number(n.target.dataset.step)),_n())});Hn("center",()=>{xe.dial=Ft(Math.round(Ct.solar/60)*60),_n(),Qn?.home()});Hn("equal",()=>{en=!1,xe.dial=Ct.solar,_n(),Qn?.home()});Hn("blind",()=>{Ti(),en=!en,en&&(xe.dial=Ft(Ct.solar+(Math.random()<.5?-1:1)*(10+Math.floor(Math.random()*(Ht.capture-12))))),_n(),Qn?.home()});Hn("pan",()=>{let n=Fe("pan"),e=n.getAttribute("aria-pressed")!=="true";n.setAttribute("aria-pressed",String(e)),Fe("stage").querySelector("canvas").style.cursor=e?"move":"grab"});Hn("home",()=>Qn?.home());Hn("reset",()=>{wl(xe.model?{...vn,...Ns(xe.model)}:vn),lt("note","")});Hn("help",()=>Br.manual());function dm(n,e){let t=document.createElement("a");t.href=URL.createObjectURL(e),t.download=n,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)}Hn("export",async()=>{Fe("export").disabled=!0,lt("note","Preparando piezas, escalas y cuaderno\u2026"),await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n)));try{let n={...xe.model?Br.kit():Qp(Ht,xe),..._h(xe)},e="";try{n["cuaderno.pdf"]=await Br.book()}catch(t){e=" Falta el cuaderno PDF: vuelve a intentarlo con conexi\xF3n.",console.warn(t)}dm("sundial-"+(xe.model||"libra")+".zip",im(n)),lt("note","Kit preparado. Empieza por cuaderno.pdf.".replace(/ Empieza.*/,e||" Empieza por cuaderno.pdf."))}catch(n){lt("note","No se pudo crear el kit."),console.error(n)}finally{Fe("export").disabled=!1}});function hm(n){let e={...n};if(typeof e.seasons=="boolean"&&(e.seasons=e.seasons?"estaciones":"ninguno"),e.travel===void 0||e.travel===null)delete e.travel;else if(!mh(e.travel))throw Error();e.travel&&(e.travel={name:e.travel.name,latitude:e.travel.latitude,longitude:e.travel.longitude,...e.travel.tz?{tz:e.travel.tz}:{zone:e.travel.zone}}),Vd(e.model)!==e.model&&Object.assign(e,{...Ns("patio")}),(e.model==="chronos"||e.model==="polaris")&&delete e.stem;let t=(a,r,s,o=1)=>Number.isFinite(e[a])&&e[a]>=r&&e[a]<=s&&Math.abs(e[a]/o-Math.round(e[a]/o))<1e-8,i=em(e);if(!$r(e)||!i&&e.type!==vn.type||!t("time",0,86399)||!i&&!t("dial",0,86399)||!(Number.isFinite(e.latitude)&&e.latitude>=(i?-90:0)&&e.latitude<=90)||!(Number.isFinite(e.longitude)&&Math.abs(e.longitude)<=180)||!t("zone",-12,14,.25)||!/^\d{4}-\d{2}-\d{2}$/.test(e.date)||e.date<Fe("date").min||e.date>Fe("date").max||new Date(e.date+"T00:00Z").toISOString().slice(0,10)!==e.date||e.autoZone!==void 0&&(typeof e.autoZone!="boolean"||typeof e.locality!="string"||typeof e.tz!="string"||!t("elev",-430,6e3)))throw Error();if(i){let a=["date","latitude","longitude","time","zone","locality","tz","elev","autoZone","type","model","size","setting","dates","travel",...Object.keys(ti)];return{...vn,...Object.fromEntries(a.map(r=>[r,e[r]]))}}return Wr(e.L,e.p),Object.fromEntries([...Object.keys(vn),"dial","inscription","limbo","travel","base","ring","table"].map(a=>[a,e[a]]))}var V_=SunIdentity.project({panel:Fe("project"),here:()=>({family:"dial",mode:xe.model||"libra"}),save:()=>xe,restore:()=>Fe("reset").click(),async open(n){let e=hm(n),{model:t="libra"}=xe;kd.set(t,{...xe}),history.replaceState(null,"","#"+(e.model||"libra")),wl(e),lt("note","")}}),am;function H_(){clearTimeout(am),am=setTimeout(()=>{try{localStorage.setItem("solar.dial."+(xe.model||"libra"),JSON.stringify(xe))}catch{}},500)}function fm(n){try{let e=hm(JSON.parse(localStorage.getItem("solar.dial."+n)));return(e.model||"libra")===n?e:null}catch{return null}}var wt=yd(),li={...vn};wt.lat!==void 0&&+wt.lat>=0&&+wt.lat<=90&&Math.abs(+wt.lon)<=180&&(Object.assign(li,{latitude:+wt.lat,longitude:+wt.lon,locality:wt.locality||"",tz:wt.zone||vn.tz,elev:Math.round(+wt.elev||0)}),/^\d{4}-\d\d-\d\d$/.test(wt.date)&&(li.date=wt.date));var rm=Vd(location.hash.slice(1));Hd(rm)&&(Object.assign(li,Ns(rm)),+wt.lat<0&&+wt.lat>=-90&&Math.abs(+wt.lon)<=180&&Object.assign(li,{latitude:+wt.lat,longitude:+wt.lon,locality:wt.locality||"",tz:wt.zone||"UTC",elev:+wt.elev||0}),om(li));var{latitude:G_,longitude:W_,locality:q_,tz:X_,elev:j_}=li,sm=fm(li.model||"libra");sm&&Object.assign(li,sm,wt.lat!==void 0?{latitude:G_,longitude:W_,locality:q_,tz:X_,elev:j_}:{});wl(li);V_.resume();document.addEventListener("solar-atlas",()=>_n());window.addEventListener("hashchange",()=>{let n=Vd(location.hash.slice(1));(Hd(n)||n==="libra")&&lm(n)});typeof ResizeObserver<"u"&&new ResizeObserver(()=>Qn?.zoom(1)).observe(Fe("stage"));+wt.lat<0&&!li.model&&lt("note","La ubicaci\xF3n guardada est\xE1 al sur. Se abre el ejemplo de Zaragoza.");})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
