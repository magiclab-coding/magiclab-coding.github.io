(()=>{var Ud=Object.create;var ca=Object.defineProperty;var Nd=Object.getOwnPropertyDescriptor;var Fd=Object.getOwnPropertyNames;var Od=Object.getPrototypeOf,Bd=Object.prototype.hasOwnProperty;var zd=(i,t,e)=>t in i?ca(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var kd=(i=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(i,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):i)(function(i){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+i+'" is not supported')});var Vd=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Fd(t))!Bd.call(i,r)&&r!==e&&ca(i,r,{get:()=>t[r],enumerable:!(n=Nd(t,r))||n.enumerable});return i};var Hd=(i,t,e)=>(e=i!=null?Ud(Od(i)):{},Vd(t||!i||!i.__esModule?ca(e,"default",{value:i,enumerable:!0}):e,i));var Hc=(i,t,e)=>zd(i,typeof t!="symbol"?t+"":t,e);var Ei=Math.PI/180,{sin:mr,cos:gr,tan:Gd,sqrt:Gc,abs:ua,min:ha,max:Us}=Math;function Ds(i,t,e){let n=e*Ei,r=gr(n),s=mr(n),o=(t+1)%3,a=(t+2)%3,l=[...i];return l[o]=r*i[o]-s*i[a],l[a]=s*i[o]+r*i[a],l}function Ns(i,t,e,n,r,s=!1,o=0){let a=(e-720)/4,l=t*Ei,c=Ds(Ds([mr(l),gr(l),0],0,-a),2,i),u=[[1,s?90:0],[2,-r],[0,-(n-720)/4+o],[2,i]],m=_=>u.reduce((v,[x,f])=>Ds(v,x,f),_),g=_=>u.reduceRight((v,[x,f])=>Ds(v,x,-f),_);return{world:c,forward:m,inverse:g,local:g(c),alt:Math.asin(ha(1,Us(-1,c[1])))/Ei}}function da(i,t,e,n,r=!1,s=-1){let o=i[0].length,a=i[0][0].length;if(!(t>0&&e>0&&n>0)||i.some(v=>v.length!==o||v.some(x=>x.length!==a)))throw Error("Matriz o cotas inv\xE1lidas");let l=t*1.36/o,c=l*.96,u=c*.85,m=a*c+t*.44,g=Array.from({length:a},(v,x)=>({x:(x-(a-1)/2)*c,cuts:[]})),_=[];for(let v=0;v<o;v++)for(let x=0;x<a;x++){let f=g[x],p=(v-(o-1)/2)*l,A=v*a+x;_.push({id:A,x:f.x,z:p,col:x}),A!==s&&i.forEach((b,C)=>{b[v][x]&&f.cuts.push({z:p,slope:Gd((C-(i.length-1)/2)*(r?23.44:-n/4)*Ei),id:A,k:C})})}return{rows:o,cols:a,columns:g,cells:_,radius:t,width:e,slot:u,length:m,pitch:l,axial:c,frames:i,block:s}}function is(i,t,e,n=0,r=0){if(e[1]<=0)return{open:!1,end:0};let s=e[0]/e[1],o=e[2]/e[1],a=t.z+r,l=(Gc((1+o*o)*i.radius*i.radius-a*a)-o*a)/(1+o*o),c=ua(s)<1e-10?1/0:(i.slot/2-Math.sign(s)*n)/ua(s),u=0,m=[];for(let _ of i.columns[t.col].cuts){let v=o-_.slope,x=_.z-a-i.width/2,f=x+i.width;if(ua(v)<1e-10){x<=0&&f>=0&&m.push([0,l]);continue}let p=ha(x/v,f/v),A=Us(x/v,f/v);A>=0&&p<=l&&m.push([p,A])}m.sort((_,v)=>_[0]-v[0]);for(let[_,v]of m)if(_>u+1e-8||(u=Us(u,v),u>=l))break;let g=ha(l,c,u);return{open:g>=l-1e-8,end:g}}function fa(i,t=7){let[e,n,r]=i,s=Math.hypot(n,r)||1,o=[0,r/s,-n/s],a=[-s,e*n/s,e*r/s];return Array.from({length:t},(l,c)=>{let u=2.39996323*c,m=Math.tan(.266*Ei)*Gc(c/t);return i.map((g,_)=>g+m*(o[_]*gr(u)+a[_]*mr(u)))})}function ei(i,t,e,n=!0){let r=fa(t.local,n?7:1),s=n?[[0,0],[.32,.32],[-.32,.32],[.32,-.32],[-.32,-.32]]:[[0,0]],o=0,a=0,l=0,c=0,u=0,m=i.frames[e]?.flat()??[];return{flux:i.cells.map(_=>{let v=0;if(t.alt>0)for(let f of r)for(let[p,A]of s)is(i,_,f,p*i.slot,A*i.width).open&&v++;let x=v/(r.length*s.length);return m[_.id]?(o++,a+=x,x<.25&&c++):(l=Us(l,x),x>=.25&&u++),x}),signal:a/(o||1),leak:l,ghosts:u,lost:c}}function Wc(i,t){let{CrossSection:e,Manifold:n}=i,r=[],s=o=>(r.push(o),o);try{let o=t.radius,a=t.length,l=Array.from({length:97},(x,f)=>[o*gr(f*Math.PI/96),o*mr(f*Math.PI/96)]),c=s(new e([l])),u=s(s(c.extrude(a)).translate([0,0,-a/2])),m=[];for(let{x,cuts:f}of t.columns){if(!f.length)continue;let p=f.map(({z:b,slope:C})=>{let N=-b-t.width/2,L=N+t.width,I=o*1.05;return[[N+C,-1],[L+C,-1],[L-I*C,I],[N-I*C,I]]}),A=s(new e(p,"Positive"));m.push(s(s(A.extrude(t.slot)).translate([0,0,x-t.slot/2])))}let g=m.length?s(n.difference([u,...m])):u,_=g.getMesh();if(g.status()!=="NoError")throw Error("Error de s\xF3lido "+g.status());let v=new Float32Array(_.vertProperties.length);for(let x=0;x<v.length;x+=3)v[x]=_.vertProperties[x+2],v[x+1]=_.vertProperties[x+1],v[x+2]=-_.vertProperties[x];return{points:v,indices:new Uint32Array(_.triVerts),volume:g.volume()}}finally{r.reverse().forEach(o=>o.delete())}}function Xc(i,t){let e=i*Ei,n=t*Ei,r=mr(e)*mr(n),s=gr(e)*gr(n);if(r+s<=1e-12)return{start:0,end:1439,kind:"night"};if(r-s>=-1e-12)return{start:0,end:1439,kind:"day"};let o=Math.acos(-r/s)/Ei*4;return{start:Math.max(0,Math.round(720-o)),end:Math.min(1439,Math.round(720+o)),kind:"normal"}}function pa(i,t,e){return i.alt<=0?"night":t.ghosts?"ghost":!e||!t.signal&&!t.leak?"blank":t.lost||t.signal<.6||t.signal-t.leak<.45?"weak":"clear"}function Fs(i,t){let e=Math.PI/180,n=Math.atan(Math.tan(i*e)/Math.cos(t*e/4))/e;return Math.min(30,Math.max(-30,(i+n)*.5))}function ma(i,t,e){let n=(i.frames.length-1)/2,r=Fs(t,n*e),s=i.frames.map((o,a)=>{let[l,c,u]=Ns(0,t,720+(a-n)*e,720,r).local;return u/c});for(let o of i.columns)for(let a of o.cuts)a.slope=s[a.k];return i}async function Wd(i={}){var t,e=i,n=!!globalThis.window,r=!!globalThis.WorkerGlobalScope,s=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(s){let{createRequire:h}=await import("node:module");var o=h(document.currentScript.src)}var a=!1;e.setup=function(){if(a)return;a=!0,e.initTBB();function h(P,O,rt=(ft=>ft)){if(O)for(let ft of O)P.push_back(rt(ft));return P}function d(P=0){return typeof P!="object"&&(P={segments:P}),{...e._DefaultCircularQuality(),...P}}e.segmentsFor=function(P,O){return e._SegmentsFor(d(O),P)},e.forDivisions=function(P,O){return e._ForDivisions(P,O)};function S(P,O=(rt=>rt)){let rt=[],ft=P.size();for(let bt=0;bt<ft;bt++)rt.push(O(P.get(bt)));return rt}function T(P,O,rt){let ft={failed:!1,failure:void 0},bt=zc(P(ft),O),Gt;try{Gt=rt(bt)}finally{kc(bt)}if(ft.failed)throw Gt.delete(),ft.failure;return Gt}function D(P){return P._IsEmpty()?P.status():"NoError"}function V(P){let O=D(P);if(O!=="NoError")throw new e.ManifoldError(O)}function q(P){for(let O of P){let rt=D(O);if(rt!=="NoError"){for(let ft of P)ft.delete();throw new e.ManifoldError(rt)}}return P}function H(P){return q([P])[0]}function st(P){return typeof P?.[0]=="number"||typeof P?.x=="number"}function ct(P){let O=Array.isArray(P)?P:[...P];if(O.length===0)return{points:new Float64Array(0),offsets:new Uint32Array([0])};st(O[0])&&(O=[O]);let rt=O.length,ft=0,bt=O!==P;for(let Ve=0;Ve<rt;Ve++){let Mn=O[Ve];Array.isArray(Mn)||(bt||(O=O.slice(),bt=!0),Mn=[...Mn],O[Ve]=Mn),ft+=Mn.length}let Gt=new Float64Array(ft*2),we=new Uint32Array(rt+1),ce=0,Ue=0;for(let Ve=0;Ve<rt;Ve++){let Mn=O[Ve],Be=Mn.length;for(let es=0;es<Be;es++){let ns=Mn[es];Array.isArray(ns)?(Gt[ce++]=ns[0],Gt[ce++]=ns[1]):(Gt[ce++]=ns.x,Gt[ce++]=ns.y)}Ue+=Be,we[Ve+1]=Ue}return{points:Gt,offsets:we}}function dt(P){return P[0]instanceof Array?{x:P[0][0],y:P[0][1]}:typeof P[0]=="number"?{x:P[0],y:P[1]??0}:P[0]}function vt(P){return P[0]instanceof Array?{x:P[0][0],y:P[0][1],z:P[0][2]}:typeof P[0]=="number"?{x:P[0],y:P[1]??0,z:P[2]??0}:P[0]}function Rt(P){if(P==="Square")return 0;if(P==="Round")return 1;if(P==="Miter")return 2;if(P==="Bevel")return 3;throw new TypeError("Unknown JoinType")}function Ot(P,O){if(P.length!==O)throw new TypeError(`Expected matrix with ${O} elements`)}let Vt=e.CrossSection;function qt(P,O){if(P instanceof Vt)return O(P);let rt=new e.CrossSection(P);try{return O(rt)}finally{rt.delete()}}e.CrossSection.prototype.translate=function(...P){return this._Translate(dt(P))},e.CrossSection.prototype.scale=function(P){return typeof P=="number"?this._Scale({x:P,y:P}):this._Scale(dt([P]))},e.CrossSection.prototype.transform=function(P){return Ot(P,9),this._Transform(P)},e.CrossSection.prototype.mirror=function(P){return this._Mirror(dt([P]))},e.CrossSection.prototype.warp=function(P){return T(O=>function(rt){if(!O.failed)try{let ft=te(rt,"double"),bt=te(rt+8,"double"),Gt=[ft,bt];P(Gt),R(rt,Gt[0],"double"),R(rt+8,Gt[1],"double")}catch(ft){O.failed=!0,O.failure=ft}},"vi",O=>this._Warp(O))},e.CrossSection.prototype.warpBatch=function(P){return T(O=>function(rt,ft){if(!O.failed)try{let bt=e.HEAPF64??lt;if(!bt)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let Gt=new Float64Array(bt.buffer,rt,ft*2).slice();P(Gt,ft);let we=e.HEAPF64??lt;new Float64Array(we.buffer,rt,ft*2).set(Gt)}catch(bt){O.failed=!0,O.failure=bt}},"vii",O=>this._WarpBatch(O))},e.CrossSection.prototype.decompose=function(){let P=this._Decompose(),O=S(P);return P.delete(),O},e.CrossSection.prototype.bounds=function(){let P=this._Bounds();return{min:["x","y"].map(O=>P.min[O]),max:["x","y"].map(O=>P.max[O])}},e.CrossSection.prototype.windingNumber=function(P){let O=new e.Vector_vec2;for(let bt of P)O.push_back(dt([bt]));let rt=this._WindingNumber(O);O.delete();let ft=S(rt);return rt.delete(),ft},e.CrossSection.prototype.offset=function(P,O="Round",rt=2,ft=0){return this._Offset(P,Rt(O),rt,d(ft))},e.CrossSection.prototype.simplify=function(P=0){return this._Simplify(P)},e.CrossSection.prototype.extrude=function(P,O=0,rt=0,ft=[1,1],bt=!1){typeof ft=="number"&&(ft=[ft,ft]),ft=dt([ft]);let Gt=this._ToPolygons(),we=e._Extrude(Gt,P,O,rt,ft);Gt.delete();let ce=H(we);if(!bt)return ce;let Ue=ce._Translate({x:0,y:0,z:-P/2});return ce.delete(),Ue},e.CrossSection.prototype.revolve=function(P=0,O=360){let rt=this._ToPolygons(),ft=e._Revolve(rt,d(P),O);return rt.delete(),H(ft)},e.CrossSection.prototype.add=function(P){return qt(P,O=>this._add(O))},e.CrossSection.prototype.subtract=function(P){return qt(P,O=>this._subtract(O))},e.CrossSection.prototype.intersect=function(P){return qt(P,O=>this._intersect(O))},e.CrossSection.prototype.toPolygons=function(){let{points:P,offsets:O}=this._ToPolygonsPacked(),rt=O.length-1,ft=new Array(rt);for(let bt=0;bt<rt;bt++){let Gt=O[bt],we=O[bt+1],ce=new Array(we-Gt);for(let Ue=Gt,Ve=0;Ue<we;Ue++,Ve++)ce[Ve]=[P[Ue*2],P[Ue*2+1]];ft[bt]=ce}return ft},e.Manifold.prototype.warp=function(P){let O=T(rt=>function(ft){if(!rt.failed)try{let bt=te(ft,"double"),Gt=te(ft+8,"double"),we=te(ft+16,"double"),ce=[bt,Gt,we];P(ce),R(ft,ce[0],"double"),R(ft+8,ce[1],"double"),R(ft+16,ce[2],"double")}catch(bt){rt.failed=!0,rt.failure=bt}},"vi",rt=>this._Warp(rt));return H(O)},e.Manifold.prototype.warpBatch=function(P){let O=T(rt=>function(ft,bt){if(!rt.failed)try{let Gt=e.HEAPF64??lt;if(!Gt)throw new Error("WASM heap is not initialized (HEAPF64 unavailable)");let we=new Float64Array(Gt.buffer,ft,bt*3).slice();P(we,bt);let ce=e.HEAPF64??lt;new Float64Array(ce.buffer,ft,bt*3).set(we)}catch(Gt){rt.failed=!0,rt.failure=Gt}},"vii",rt=>this._WarpBatch(rt));return H(O)};for(let P of["hull","refine","refineToLength","refineToTolerance","minkowskiSum","minkowskiDifference","withPrecision","calculateCurvature","removeDegenerates"]){let O=e.Manifold.prototype["_"+P[0].toUpperCase()+P.slice(1)];e.Manifold.prototype[P]=function(...rt){return H(O.apply(this,rt))}}e.Manifold.prototype.asOriginal=function(P=-1){return H(this._AsOriginal(P))};for(let P of["isEmpty","numVert","numEdge","numTri","numProp","numPropVert","genus","volume","surfaceArea","originalID"]){let O=e.Manifold.prototype["_"+P[0].toUpperCase()+P.slice(1)];e.Manifold.prototype[P]=function(...rt){return V(this),O.apply(this,rt)}}e.Manifold.prototype.getPrecision=function(){let P=this._GetPrecision();return V(this),P},e.Manifold.prototype.minGap=function(P,O){return V(this),V(P),this._MinGap(P,O)},e.Manifold.prototype.calculateNormals=function(P=52.5){return H(this._CalculateNormals(P))},e.Manifold.prototype.smoothByNormals=function(){return H(this._SmoothByNormals())},e.Manifold.prototype.setProperties=function(P,O){let rt=this._NumProp(),ft=T(bt=>function(Gt,we,ce){if(!bt.failed)try{let Ue=[];for(let Be=0;Be<P;++Be)Ue[Be]=te(Gt+8*Be,"double");let Ve=[];for(let Be=0;Be<3;++Be)Ve[Be]=te(we+8*Be,"double");let Mn=[];for(let Be=0;Be<rt;++Be)Mn[Be]=te(ce+8*Be,"double");O(Ue,Ve,Mn);for(let Be=0;Be<P;++Be)R(Gt+8*Be,Ue[Be],"double")}catch(Ue){bt.failed=!0,bt.failure=Ue}},"viii",bt=>this._SetProperties(P,bt));return H(ft)},e.Manifold.prototype.translate=function(...P){return this._Translate(vt(P))},e.Manifold.prototype.rotate=function(P,O,rt){return Array.isArray(P)?this._Rotate(...P):this._Rotate(P,O??0,rt??0)},e.Manifold.prototype.scale=function(P){return typeof P=="number"?this._Scale({x:P,y:P,z:P}):this._Scale(vt([P]))},e.Manifold.prototype.transform=function(P){return Ot(P,16),this._Transform(P)},e.Manifold.prototype.mirror=function(P){return this._Mirror(vt([P]))},e.Manifold.prototype.trimByPlane=function(P,O=0){return this._TrimByPlane(vt([P]),O)},e.Manifold.prototype.slice=function(P=0){V(this);let O=this._Slice(P),rt=new Vt(O);return O.delete(),rt},e.Manifold.prototype.project=function(){V(this);let P=this._Project(),O=new Vt(P);return P.delete(),O},e.Manifold.prototype.windingNumber=function(P){V(this);let O=new e.Vector_vec3;for(let bt of P)O.push_back(vt([bt]));let rt=this._WindingNumber(O);O.delete();let ft=S(rt);return rt.delete(),ft},e.Manifold.prototype.rayCast=function(P,O){V(this);let rt=this._RayCast(vt([P]),vt([O])),ft=S(rt,bt=>({originalID:bt.originalID,faceID:bt.faceID,distance:bt.distance,position:["x","y","z"].map(Gt=>bt.position[Gt]),normal:["x","y","z"].map(Gt=>bt.normal[Gt]),crossing:bt.crossing}));return rt.delete(),ft},e.Manifold.prototype.split=function(P){let O=this._Split(P),rt=S(O);return O.delete(),q(rt)},e.Manifold.prototype.splitByPlane=function(P,O=0){let rt=this._SplitByPlane(vt([P]),O),ft=S(rt);return rt.delete(),q(ft)},e.Manifold.prototype.decompose=function(){let P=this._Decompose(),O=S(P);return P.delete(),q(O)},e.Manifold.prototype.boundingBox=function(){V(this);let P=this._boundingBox();return{min:["x","y","z"].map(O=>P.min[O]),max:["x","y","z"].map(O=>P.max[O])}},e.Manifold.prototype.simplify=function(P=0){return H(this._Simplify(P))};class ie{constructor(O,{numProp:rt=3,triVerts:ft=new Uint32Array,vertProperties:bt=new O,mergeFromVert:Gt=new Uint32Array,mergeToVert:we=new Uint32Array,runIndex:ce=new Uint32Array,runOriginalID:Ue=new Uint32Array,faceID:Ve=new Uint32Array,halfedgeTangent:Mn=new O,runTransform:Be=new O,runFlags:es=new Uint8Array}={}){this.numProp=rt,this.triVerts=ft,this.vertProperties=bt,this.mergeFromVert=Gt,this.mergeToVert=we,this.runIndex=ce,this.runOriginalID=Ue,this.faceID=Ve,this.halfedgeTangent=Mn,this.runTransform=Be,this.runFlags=es}get numTri(){return this.triVerts.length/3}get numVert(){return this.vertProperties.length/this.numProp}get numRun(){return this.runOriginalID.length}verts(O){return this.triVerts.subarray(3*O,3*(O+1))}position(O){return this.vertProperties.subarray(this.numProp*O,this.numProp*O+3)}extras(O){return this.vertProperties.subarray(this.numProp*O+3,this.numProp*(O+1))}tangent(O){return this.halfedgeTangent.subarray(4*O,4*(O+1))}transform(O){let rt=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];if(!(O>=0&&12*(O+1)<=(this.runTransform?.length??0)))return rt;for(let ft of[0,1,2,3])for(let bt of[0,1,2])rt[4*ft+bt]=this.runTransform[12*O+3*ft+bt];return rt}backside(O){return this.runFlags!=null&&O<this.runFlags.length&&(this.runFlags[O]&1)!==0}hasNormals(O){return this.runFlags!=null&&O<this.runFlags.length&&(this.runFlags[O]&2)!==0}}class le extends ie{constructor(O){super(Float32Array,O)}merge(O=0){return new le(e._Merge(this,O))}}class Te extends ie{constructor(O){super(Float64Array,O)}merge(O=0){return new Te(e._Merge64(this,O))}}let Ae=Symbol.for("manifold-3d.Mesh64");Te.prototype[Ae]=!0,e.Mesh=le,e.Mesh64=Te,e.Manifold.prototype.getMesh=function(){return V(this),new le(this._GetMeshJS())},e.Manifold.prototype.getMesh64=function(){return V(this),new Te(this._GetMesh64JS())},e.ManifoldError=function(O,...rt){let ft=e._ErrorMessage(e.status[O]?.value??-1),bt=Error.apply(this,[ft,...rt]);bt.name=this.name="ManifoldError",this.message=bt.message,this.stack=bt.stack,this.code=O},e.ManifoldError.prototype=Object.create(Error.prototype,{constructor:{value:e.ManifoldError,writable:!0,configurable:!0}}),e.CrossSection=function(P){let{points:O,offsets:rt}=ct(P);return e._OfPolygonsPacked(O,rt)},e.CrossSection.evenOdd=function(P){let{points:O,offsets:rt}=ct(P);return e._EvenOdd(O,rt)},e.CrossSection.nonZero=function(P){let{points:O,offsets:rt}=ct(P);return e._NonZero(O,rt)},e.CrossSection.square=function(...P){let O;P.length==0?O={x:1,y:1}:typeof P[0]=="number"?O={x:P[0],y:P[0]}:O=dt(P);let rt=P[1]||!1;return e._Square(O,rt)},e.CrossSection.circle=function(P,O=0){return e._Circle(P,d(O))};function Je(P){return function(...O){O.length==1&&(O=O[0]);let rt=new e.Vector_crossSection;for(let bt of O)qt(bt,Gt=>rt.push_back(Gt));let ft=e["_crossSection"+P](rt);return rt.delete(),ft}}e.CrossSection.union=Je("UnionN"),e.CrossSection.difference=Je("DifferenceN"),e.CrossSection.intersection=Je("IntersectionN");function qe(P,O){h(P,O,rt=>rt instanceof Array?{x:rt[0],y:rt[1]}:rt)}e.CrossSection.hull=function(...P){P.length==1&&(P=P[0]);let O=new e.Vector_vec2;for(let ft of P)if(ft instanceof Vt)e._crossSectionCollectVertices(O,ft);else if(st(ft))qe(O,[ft]);else{let bt=st(ft[0])?[ft]:ft;for(let Gt of bt)qe(O,Gt)}let rt=e._crossSectionHullPoints(O);return O.delete(),rt},e.CrossSection.prototype=Object.create(Vt.prototype),Object.defineProperty(e.CrossSection,Symbol.hasInstance,{get:()=>P=>P instanceof Vt});let Qe=e.Manifold;e.Manifold=function(P){return H(P?.[Ae]?e._FromMesh64(P):e._FromMesh(P))},e.Manifold.tetrahedron=function(){return H(e._Tetrahedron())},e.Manifold.cube=function(...P){let O;P.length==0?O={x:1,y:1,z:1}:typeof P[0]=="number"?O={x:P[0],y:P[0],z:P[0]}:O=vt(P);let rt=P[1]||!1;return H(e._Cube(O,rt))},e.Manifold.cylinder=function(P,O,rt=-1,ft=0,bt=!1){return H(e._Cylinder(P,O,rt,d(ft),bt))},e.Manifold.sphere=function(P,O=0){return H(e._Sphere(P,d(O)))},e.Manifold.extrude=function(P,O,rt=0,ft=0,bt=[1,1],Gt=!1){return qt(P,we=>we.extrude(O,rt,ft,bt,Gt))},e.Manifold.revolve=function(P,O=0,rt=360){return qt(P,ft=>ft.revolve(O,rt))},e.Manifold.reserveIDs=function(P){return e._ReserveIDs(P)};function tn(P){return function(...O){O.length==1&&(O=O[0]);let rt=new e.Vector_manifold;for(let bt of O)rt.push_back(bt);let ft=e["_manifold"+P+"N"](rt);return rt.delete(),ft}}e.Manifold.union=tn("Union"),e.Manifold.difference=tn("Difference"),e.Manifold.intersection=tn("Intersection");function fn(P,O,rt){return T(ft=>function(bt){if(ft.failed)return O-1;try{let Gt=te(bt,"double"),we=te(bt+8,"double"),ce=te(bt+16,"double");return P([Gt,we,ce])}catch(Gt){return ft.failed=!0,ft.failure=Gt,O-1}},"di",rt)}e.Manifold.levelSet=function(P,O,rt,ft=0,bt=-1){let Gt={min:{x:O.min[0],y:O.min[1],z:O.min[2]},max:{x:O.max[0],y:O.max[1],z:O.max[2]}};return H(fn(P,ft,we=>e._LevelSet(we,Gt,rt,ft,bt)))},e.ExecutionContext.prototype.fromMesh=function(P){return H(P?.[Ae]?this._FromMesh64(P):this._FromMesh(P))},e.ExecutionContext.prototype.levelSet=function(P,O,rt,ft=0,bt=-1){let Gt={min:{x:O.min[0],y:O.min[1],z:O.min[2]},max:{x:O.max[0],y:O.max[1],z:O.max[2]}};return H(fn(P,ft,we=>this._LevelSet(we,Gt,rt,ft,bt)))};function xn(P,O){h(P,O,rt=>rt instanceof Array?{x:rt[0],y:rt[1],z:rt[2]}:rt)}e.Manifold.hull=function(...P){P.length==1&&(P=P[0]);let O=[],rt=new e.Vector_vec3;for(let ce of P)ce instanceof Qe?O.push(ce):st(ce)?xn(rt,[ce]):xn(rt,ce);if(rt.size()==0){let ce=new e.Vector_manifold;h(ce,O),rt.delete();let Ue=e._manifoldHull(ce);return ce.delete(),H(Ue)}let ft=1/0;for(let ce of O){let Ue=D(ce);if(Ue!=="NoError")throw rt.delete(),new e.ManifoldError(Ue);e._manifoldCollectVertices(rt,ce),ce._IsEmpty()||(ft=Math.min(ft,ce._GetPrecision()))}let bt=e._manifoldHullPoints(rt);if(rt.delete(),!isFinite(ft)||ft==bt._GetPrecision())return H(bt);let Gt=bt._WithPrecision(ft);bt.delete();let we=Gt._Hull();return Gt.delete(),H(we)},e.Manifold.prototype=Object.create(Qe.prototype),Object.defineProperty(e.Manifold,Symbol.hasInstance,{get:()=>P=>P instanceof Qe}),e.triangulate=function(P,O=-1,rt=!0){let{points:ft,offsets:bt}=ct(P),Gt=e._Triangulate(ft,bt,O,rt),we=Gt.length/3,ce=new Array(we);for(let Ue=0,Ve=0;Ue<we;Ue++,Ve+=3)ce[Ue]=[Gt[Ve],Gt[Ve+1],Gt[Ve+2]];return ce},e.version=function(){let P=e._Version();return[P[0],P[1],P[2]]}};var l=[],c="./this.program",u=(h,d)=>{throw d},m=document.currentScript.src,g="";function _(h){return e.locateFile?e.locateFile(h,g):g+h}var v,x;if(s){var f=o("node:fs");m.startsWith("file:")&&(g=o("node:path").dirname(o("node:url").fileURLToPath(m))+"/"),x=h=>{h=N(h)?new URL(h):h;var d=f.readFileSync(h);return d},v=async(h,d=!0)=>{h=N(h)?new URL(h):h;var S=f.readFileSync(h,d?void 0:"utf8");return S},process.argv.length>1&&(c=process.argv[1].replace(/\\/g,"/")),l=process.argv.slice(2),u=(h,d)=>{throw process.exitCode=h,d}}else if(n||r){try{g=new URL(".",m).href}catch{}r&&(x=h=>{var d=new XMLHttpRequest;return d.open("GET",h,!1),d.responseType="arraybuffer",d.send(null),new Uint8Array(d.response)}),v=async h=>{if(N(h))return new Promise((S,T)=>{var D=new XMLHttpRequest;D.open("GET",h,!0),D.responseType="arraybuffer",D.onload=()=>{if(D.status==200||D.status==0&&D.response){S(D.response);return}T(D.status)},D.onerror=T,D.send(null)});var d=await fetch(h,{credentials:"same-origin"});if(d.ok)return d.arrayBuffer();throw new Error(d.status+" : "+d.url)}}var p=console.log.bind(console),A=console.error.bind(console),b,C=!1,N=h=>h.startsWith("file://"),L,I,B,ot,y,E,Y,G,tt,lt,Z,pt,K=!1;function St(){var h=Ls.buffer;B=new Int8Array(h),y=new Int16Array(h),ot=new Uint8Array(h),E=new Uint16Array(h),Y=new Int32Array(h),G=new Uint32Array(h),tt=new Float32Array(h),lt=new Float64Array(h),Z=new BigInt64Array(h),pt=new BigUint64Array(h)}function yt(){if(e.preRun)for(typeof e.preRun=="function"&&(e.preRun=[e.preRun]);e.preRun.length;)Jt(e.preRun.shift());U(re)}function Et(){K=!0,Zi.K()}function Tt(){if(e.postRun)for(typeof e.postRun=="function"&&(e.postRun=[e.postRun]);e.postRun.length;)Zt(e.postRun.shift());U(fe)}function ne(h){e.onAbort?.(h),h="Aborted("+h+")",A(h),C=!0,h+=". Build with -sASSERTIONS for more info.";var d=new WebAssembly.RuntimeError(h);throw I?.(d),d}var et;function ht(){return e.locateFile?_("manifold.wasm"):new URL("manifold.wasm",document.currentScript.src).href}function Lt(h){if(h==et&&b)return new Uint8Array(b);if(x)return x(h);throw"both async and sync fetching of the wasm failed"}async function _t(h){if(!b)try{var d=await v(h);return new Uint8Array(d)}catch{}return Lt(h)}async function $t(h,d){try{var S=await _t(h),T=await WebAssembly.instantiate(S,d);return T}catch(D){A(`failed to asynchronously prepare wasm: ${D}`),ne(D)}}async function At(h,d,S){if(!h&&!N(d)&&!s)try{var T=fetch(d,{credentials:"same-origin"}),D=await WebAssembly.instantiateStreaming(T,S);return D}catch(V){A(`wasm streaming compile failed: ${V}`),A("falling back to ArrayBuffer instantiation")}return $t(d,S)}function Wt(){var h={a:Id};return h}async function ae(){function h(V,q){return Zi=V.exports,Zi=Ld(Zi),Pd(Zi),St(),Zi}function d(V){return h(V.instance)}var S=Wt();if(e.instantiateWasm)return new Promise((V,q)=>{e.instantiateWasm(S,(H,st)=>{V(h(H,st))})});et??(et=ht());var T=await At(b,et,S),D=d(T);return D}class Yt{constructor(d){Hc(this,"name","ExitStatus");this.message=`Program terminated with exit(${d})`,this.status=d}}var U=h=>{for(;h.length>0;)h.shift()(e)},fe=[],Zt=h=>fe.push(h),re=[],Jt=h=>re.push(h);function te(h,d="i8"){switch(d.endsWith("*")&&(d="*"),d){case"i1":return B[h>>>0];case"i8":return B[h>>>0];case"i16":return y[h>>>1>>>0];case"i32":return Y[h>>>2>>>0];case"i64":return Z[h>>>3>>>0];case"float":return tt[h>>>2>>>0];case"double":return lt[h>>>3>>>0];case"*":return G[h>>>2>>>0];default:ne(`invalid type for getValue: ${d}`)}}var jt=!0;function R(h,d,S="i8"){switch(S.endsWith("*")&&(S="*"),S){case"i1":B[h>>>0]=d;break;case"i8":B[h>>>0]=d;break;case"i16":y[h>>>1>>>0]=d;break;case"i32":Y[h>>>2>>>0]=d;break;case"i64":Z[h>>>3>>>0]=BigInt(d);break;case"float":tt[h>>>2>>>0]=d;break;case"double":lt[h>>>3>>>0]=d;break;case"*":G[h>>>2>>>0]=d;break;default:ne(`invalid type for setValue: ${S}`)}}class M{constructor(d){this.excPtr=d,this.ptr=d-24}set_type(d){G[this.ptr+4>>>2>>>0]=d}get_type(){return G[this.ptr+4>>>2>>>0]}set_destructor(d){G[this.ptr+8>>>2>>>0]=d}get_destructor(){return G[this.ptr+8>>>2>>>0]}set_caught(d){d=d?1:0,B[this.ptr+12>>>0]=d}get_caught(){return B[this.ptr+12>>>0]!=0}set_rethrown(d){d=d?1:0,B[this.ptr+13>>>0]=d}get_rethrown(){return B[this.ptr+13>>>0]!=0}init(d,S){this.set_adjusted_ptr(0),this.set_type(d),this.set_destructor(S)}set_adjusted_ptr(d){G[this.ptr+16>>>2>>>0]=d}get_adjusted_ptr(){return G[this.ptr+16>>>2>>>0]}}var X=0,it=0;function nt(h,d,S){h>>>=0,d>>>=0,S>>>=0;var T=new M(h);throw T.init(d,S),X=h,it++,X}var at=()=>ne(""),Mt={},mt=h=>{for(;h.length;){var d=h.pop(),S=h.pop();S(d)}};function wt(h){return this.fromWireType(G[h>>>2>>>0])}var Qt={},gt={},Pt={},oe=class extends Error{constructor(d){super(d),this.name="InternalError"}},ee=h=>{throw new oe(h)},It=(h,d,S)=>{h.forEach(H=>Pt[H]=d);function T(H){var st=S(H);st.length!==h.length&&ee("Mismatched type converter count");for(var ct=0;ct<h.length;++ct)Q(h[ct],st[ct])}var D=new Array(d.length),V=[],q=0;for(let[H,st]of d.entries())gt.hasOwnProperty(st)?D[H]=gt[st]:(V.push(st),Qt.hasOwnProperty(st)||(Qt[st]=[]),Qt[st].push(()=>{D[H]=gt[st],++q,q===V.length&&T(D)}));V.length===0&&T(D)},me=function(h){h>>>=0;var d=Mt[h];delete Mt[h];var S=d.rawConstructor,T=d.rawDestructor,D=d.fields,V=D.map(q=>q.getterReturnType).concat(D.map(q=>q.setterArgumentType));It([h],V,q=>{var H={};for(var[st,ct]of D.entries()){let dt=q[st],vt=ct.getter,Rt=ct.getterContext,Ot=q[st+D.length],Vt=ct.setter,qt=ct.setterContext;H[ct.fieldName]={read:ie=>dt.fromWireType(vt(Rt,ie)),write:(ie,le)=>{var Te=[];Vt(qt,ie,Ot.toWireType(Te,le)),mt(Te)},optional:dt.optional}}return[{name:d.name,fromWireType:dt=>{var vt={};for(var Rt in H)vt[Rt]=H[Rt].read(dt);return T(dt),vt},toWireType:(dt,vt)=>{for(var Rt in H)if(!(Rt in vt)&&!H[Rt].optional)throw new TypeError(`Missing field: "${Rt}"`);var Ot=S();for(Rt in H)H[Rt].write(Ot,vt[Rt]);return dt!==null&&dt.push(T,Ot),Ot},readValueFromPointer:wt,destructorFunction:T}]})},zt=h=>{h>>>=0;for(var d="";;){var S=ot[h++>>>0];if(!S)return d;d+=String.fromCharCode(S)}},xe=class extends Error{constructor(d){super(d),this.name="BindingError"}},F=h=>{throw new xe(h)};function Nt(h,d,S={}){var T=d.name;if(h||F(`type "${T}" must have a positive integer typeid pointer`),gt.hasOwnProperty(h)){if(S.ignoreDuplicateRegistrations)return;F(`Cannot register type '${T}' twice`)}if(gt[h]=d,delete Pt[h],Qt.hasOwnProperty(h)){var D=Qt[h];delete Qt[h],D.forEach(V=>V())}}function Q(h,d,S={}){return Nt(h,d,S)}var ut=(h,d,S)=>{switch(d){case 1:return S?T=>B[T>>>0]:T=>ot[T>>>0];case 2:return S?T=>y[T>>>1>>>0]:T=>E[T>>>1>>>0];case 4:return S?T=>Y[T>>>2>>>0]:T=>G[T>>>2>>>0];case 8:return S?T=>Z[T>>>3>>>0]:T=>pt[T>>>3>>>0];default:throw new TypeError(`invalid integer width (${d}): ${h}`)}},Dt=function(h,d,S,T,D){h>>>=0,d>>>=0,S>>>=0,d=zt(d);let V=T===0n,q=H=>H;if(V){let H=S*8;q=st=>BigInt.asUintN(H,st),D=q(D)}Q(h,{name:d,fromWireType:q,toWireType:(H,st)=>(typeof st=="number"&&(st=BigInt(st)),st),readValueFromPointer:ut(d,S,!V),destructorFunction:null})};function Ft(h,d,S,T){h>>>=0,d>>>=0,d=zt(d),Q(h,{name:d,fromWireType:function(D){return!!D},toWireType:function(D,V){return V?S:T},readValueFromPointer:function(D){return this.fromWireType(ot[D>>>0])},destructorFunction:null})}var ge=h=>({count:h.count,deleteScheduled:h.deleteScheduled,preservePointerOnDelete:h.preservePointerOnDelete,ptr:h.ptr,ptrType:h.ptrType,smartPtr:h.smartPtr,smartPtrType:h.smartPtrType}),Oe=h=>{function d(S){return S.$$.ptrType.registeredClass.name}F(d(h)+" instance already deleted")},Ze=!1,_e=h=>{},nn=h=>{h.smartPtr?h.smartPtrType.rawDestructor(h.smartPtr):h.ptrType.registeredClass.rawDestructor(h.ptr)},Tn=h=>{h.count.value-=1;var d=h.count.value===0;d&&nn(h)},Si=h=>globalThis.FinalizationRegistry?(Ze=new FinalizationRegistry(d=>{Tn(d.$$)}),Si=d=>{var S=d.$$,T=!!S.smartPtr;if(T){var D={$$:S};Ze.register(d,D,d)}return d},_e=d=>Ze.unregister(d),Si(h)):(Si=d=>d,h),Gi=[],jn=()=>{for(;Gi.length;){var h=Gi.pop();h.$$.deleteScheduled=!1,h.delete()}},fr,Rs=()=>{let h=Wi.prototype;Object.assign(h,{isAliasOf(S){if(!(this instanceof Wi)||!(S instanceof Wi))return!1;var T=this.$$.ptrType.registeredClass,D=this.$$.ptr;S.$$=S.$$;for(var V=S.$$.ptrType.registeredClass,q=S.$$.ptr;T.baseClass;)D=T.upcast(D),T=T.baseClass;for(;V.baseClass;)q=V.upcast(q),V=V.baseClass;return T===V&&D===q},clone(){if(this.$$.ptr||Oe(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var S=Si(Object.create(Object.getPrototypeOf(this),{$$:{value:ge(this.$$)}}));return S.$$.count.value+=1,S.$$.deleteScheduled=!1,S},delete(){this.$$.ptr||Oe(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&F("Object already scheduled for deletion"),_e(this),Tn(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||Oe(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&F("Object already scheduled for deletion"),Gi.push(this),Gi.length===1&&fr&&fr(jn),this.$$.deleteScheduled=!0,this}});let d=Symbol.dispose;d&&(h[d]=h.delete)};function Wi(){}var Qn=(h,d)=>Object.defineProperty(d,"name",{value:h}),jr={},Xi=(h,d,S)=>{if(h[d].overloadTable===void 0){var T=h[d];h[d]=function(...D){return h[d].overloadTable.hasOwnProperty(D.length)||F(`Function '${S}' called with an invalid number of arguments (${D.length}) - expects one of (${h[d].overloadTable})!`),h[d].overloadTable[D.length].apply(this,D)},h[d].overloadTable=[],h[d].overloadTable[T.argCount]=T}},bi=(h,d,S)=>{e.hasOwnProperty(h)?((S===void 0||e[h].overloadTable!==void 0&&e[h].overloadTable[S]!==void 0)&&F(`Cannot register public name '${h}' twice`),Xi(e,h,h),e[h].overloadTable.hasOwnProperty(S)&&F(`Cannot register multiple overloads of a function with the same number of arguments (${S})!`),e[h].overloadTable[S]=d):(e[h]=d,e[h].argCount=S)},Ps=48,Qo=57,ta=h=>{h=h.replace(/[^a-zA-Z0-9_]/g,"$");var d=h.charCodeAt(0);return d>=Ps&&d<=Qo?`_${h}`:h};function ea(h,d,S,T,D,V,q,H){this.name=h,this.constructor=d,this.instancePrototype=S,this.rawDestructor=T,this.baseClass=D,this.getActualType=V,this.upcast=q,this.downcast=H,this.pureVirtualFunctions=[]}var w=(h,d,S)=>{for(;d!==S;)d.upcast||F(`Expected null or instance of ${S.name}, got an instance of ${d.name}`),h=d.upcast(h),d=d.baseClass;return h},k=h=>{if(h===null)return"null";var d=typeof h;return d==="object"||d==="array"||d==="function"?h.toString():""+h};function J(h,d){if(d===null)return this.isReference&&F(`null is not a valid ${this.name}`),0;d.$$||F(`Cannot pass "${k(d)}" as a ${this.name}`),d.$$.ptr||F(`Cannot pass deleted object as a pointer of type ${this.name}`);var S=d.$$.ptrType.registeredClass,T=w(d.$$.ptr,S,this.registeredClass);return T}function j(h,d){var S;if(d===null)return this.isReference&&F(`null is not a valid ${this.name}`),this.isSmartPointer?(S=this.rawConstructor(),h!==null&&h.push(this.rawDestructor,S),S):0;(!d||!d.$$)&&F(`Cannot pass "${k(d)}" as a ${this.name}`),d.$$.ptr||F(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&d.$$.ptrType.isConst&&F(`Cannot convert argument of type ${d.$$.smartPtrType?d.$$.smartPtrType.name:d.$$.ptrType.name} to parameter type ${this.name}`);var T=d.$$.ptrType.registeredClass;if(S=w(d.$$.ptr,T,this.registeredClass),this.isSmartPointer)switch(d.$$.smartPtr===void 0&&F("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:d.$$.smartPtrType===this?S=d.$$.smartPtr:F(`Cannot convert argument of type ${d.$$.smartPtrType?d.$$.smartPtrType.name:d.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:S=d.$$.smartPtr;break;case 2:if(d.$$.smartPtrType===this)S=d.$$.smartPtr;else{var D=d.clone();S=this.rawShare(S,Ge.toHandle(()=>D.delete())),h!==null&&h.push(this.rawDestructor,S)}break;default:F("Unsupported sharing policy")}return S}function W(h,d){if(d===null)return this.isReference&&F(`null is not a valid ${this.name}`),0;d.$$||F(`Cannot pass "${k(d)}" as a ${this.name}`),d.$$.ptr||F(`Cannot pass deleted object as a pointer of type ${this.name}`),d.$$.ptrType.isConst&&F(`Cannot convert argument of type ${d.$$.ptrType.name} to parameter type ${this.name}`);var S=d.$$.ptrType.registeredClass,T=w(d.$$.ptr,S,this.registeredClass);return T}var xt=(h,d,S)=>{if(d===S)return h;if(S.baseClass===void 0)return null;var T=xt(h,d,S.baseClass);return T===null?null:S.downcast(T)},Ut={},kt=(h,d)=>{for(d===void 0&&F("ptr should not be undefined");h.baseClass;)d=h.upcast(d),h=h.baseClass;return d},Ht=(h,d)=>(d=kt(h,d),Ut[d]),Kt=(h,d)=>{(!d.ptrType||!d.ptr)&&ee("makeClassHandle requires ptr and ptrType");var S=!!d.smartPtrType,T=!!d.smartPtr;return S!==T&&ee("Both smartPtrType and smartPtr must be specified"),d.count={value:1},Si(Object.create(h,{$$:{value:d,writable:!0}}))};function se(h){var d=this.getPointee(h);if(!d)return this.destructor(h),null;var S=Ht(this.registeredClass,d);if(S!==void 0){if(S.$$.count.value===0)return S.$$.ptr=d,S.$$.smartPtr=h,S.clone();var T=S.clone();return this.destructor(h),T}function D(){return this.isSmartPointer?Kt(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:d,smartPtrType:this,smartPtr:h}):Kt(this.registeredClass.instancePrototype,{ptrType:this,ptr:h})}var V=this.registeredClass.getActualType(d),q=jr[V];if(!q)return D.call(this);var H;this.isConst?H=q.constPointerType:H=q.pointerType;var st=xt(d,this.registeredClass,H.registeredClass);return st===null?D.call(this):this.isSmartPointer?Kt(H.registeredClass.instancePrototype,{ptrType:H,ptr:st,smartPtrType:this,smartPtr:h}):Kt(H.registeredClass.instancePrototype,{ptrType:H,ptr:st})}var Xt=()=>{Object.assign(ve.prototype,{getPointee(h){return this.rawGetPointee&&(h=this.rawGetPointee(h)),h},destructor(h){this.rawDestructor?.(h)},readValueFromPointer:wt,fromWireType:se})};function ve(h,d,S,T,D,V,q,H,st,ct,dt){this.name=h,this.registeredClass=d,this.isReference=S,this.isConst=T,this.isSmartPointer=D,this.pointeeType=V,this.sharingPolicy=q,this.rawGetPointee=H,this.rawConstructor=st,this.rawShare=ct,this.rawDestructor=dt,!D&&d.baseClass===void 0?T?(this.toWireType=J,this.destructorFunction=null):(this.toWireType=W,this.destructorFunction=null):this.toWireType=j}var Re=(h,d,S)=>{e.hasOwnProperty(h)||ee("Replacing nonexistent public symbol"),e[h].overloadTable!==void 0&&S!==void 0?e[h].overloadTable[S]=d:(e[h]=d,e[h].argCount=S)},Le=h=>ts.get(h),cn=(h,d,S=[],T=!1)=>{var D=Le(d),V=D(...S);function q(H){return h[0]=="p"?H>>>0:H}return q(V)},Me=(h,d,S=!1)=>(...T)=>cn(h,d,T,S),Bt=(h,d,S=!1)=>{h=zt(h);function T(){if(h.includes("p"))return Me(h,d,S);var V=Le(d);return V}var D=T();return typeof D!="function"&&F(`unknown function pointer with signature ${h}: ${d}`),D};class Xe extends Error{}var ye=h=>{var d=Vc(h),S=zt(d);return ti(d),S},rn=(h,d)=>{var S=[],T={};function D(V){if(!T[V]&&!gt[V]){if(Pt[V]){Pt[V].forEach(D);return}S.push(V),T[V]=!0}}throw d.forEach(D),new Xe(`${h}: `+S.map(ye).join([", "]))};function wi(h,d,S,T,D,V,q,H,st,ct,dt,vt,Rt){h>>>=0,d>>>=0,S>>>=0,T>>>=0,D>>>=0,V>>>=0,q>>>=0,H>>>=0,st>>>=0,ct>>>=0,dt>>>=0,vt>>>=0,Rt>>>=0,dt=zt(dt),V=Bt(D,V),H&&(H=Bt(q,H)),ct&&(ct=Bt(st,ct)),Rt=Bt(vt,Rt);var Ot=ta(dt);bi(Ot,function(){rn(`Cannot construct ${dt} due to unbound types`,[T])}),It([h,d,S],T?[T]:[],Vt=>{var tn;Vt=Vt[0];var qt,ie;T?(qt=Vt.registeredClass,ie=qt.instancePrototype):ie=Wi.prototype;var le=Qn(dt,function(...fn){if(Object.getPrototypeOf(this)!==Te)throw new xe(`Use 'new' to construct ${dt}`);if(Ae.constructor_body===void 0)throw new xe(`${dt} has no accessible constructor`);var xn=Ae.constructor_body[fn.length];if(xn===void 0)throw new xe(`Tried to invoke ctor of ${dt} with invalid number of parameters (${fn.length}) - expected (${Object.keys(Ae.constructor_body).toString()}) parameters instead!`);return xn.apply(this,fn)}),Te=Object.create(ie,{constructor:{value:le}});le.prototype=Te;var Ae=new ea(dt,le,Te,Rt,qt,V,H,ct);Ae.baseClass&&((tn=Ae.baseClass).__derivedClasses??(tn.__derivedClasses=[]),Ae.baseClass.__derivedClasses.push(Ae));var Je=new ve(dt,Ae,!0,!1,!1),qe=new ve(dt+"*",Ae,!1,!1,!1),Qe=new ve(dt+" const*",Ae,!1,!0,!1);return jr[h]={pointerType:qe,constPointerType:Qe},Re(Ot,le),[Je,qe,Qe]})}var je=(h,d)=>{for(var S=[],T=0;T<h;T++)S.push(G[d+T*4>>>2>>>0]);return S};function Qr(h){for(var d=1;d<h.length;++d)if(h[d]!==null&&h[d].destructorFunction===void 0)return!0;return!1}var ke={ftfn:function(d,S,T,D,V,q,H,st){return function(ct){var dt=st(null,ct),vt=T(D,dt),Rt=q(vt);return Rt}},ftf:function(d,S,T,D,V,q,H){return function(){var st=T(D),ct=q(st);return ct}},tffn:function(d,S,T,D,V,q,H){return function(){var st=H(null,this);T(D,st)}},ttfn:function(d,S,T,D,V,q,H){return function(){var st=H(null,this),ct=T(D,st),dt=q(ct);return dt}},ttfnn:function(d,S,T,D,V,q,H,st){return function(ct){var dt=H(null,this),vt=st(null,ct),Rt=T(D,dt,vt),Ot=q(Rt);return Ot}},ttfnntnnn:function(d,S,T,D,V,q,H,st,ct,dt,vt,Rt,Ot){return function(Vt,qt,ie,le,Te){var Ae=H(null,this),Je=st(null,Vt),qe=ct(null,qt),Qe=dt(null,ie),tn=vt(null,le),fn=Rt(null,Te),xn=T(D,Ae,Je,qe,Qe,tn,fn);Ot(qe);var P=q(xn);return P}},tffnt:function(d,S,T,D,V,q,H,st,ct){return function(dt){var vt=H(null,this),Rt=st(null,dt);T(D,vt,Rt),ct(Rt)}},tffnnt:function(d,S,T,D,V,q,H,st,ct,dt){return function(vt,Rt){var Ot=H(null,this),Vt=st(null,vt),qt=ct(null,Rt);T(D,Ot,Vt,qt),dt(qt)}},ttfnnt:function(d,S,T,D,V,q,H,st,ct,dt){return function(vt,Rt){var Ot=H(null,this),Vt=st(null,vt),qt=ct(null,Rt),ie=T(D,Ot,Vt,qt);dt(qt);var le=q(ie);return le}},tffnn:function(d,S,T,D,V,q,H,st){return function(ct){var dt=H(null,this),vt=st(null,ct);T(D,dt,vt)}},tffnnn:function(d,S,T,D,V,q,H,st,ct){return function(dt,vt){var Rt=H(null,this),Ot=st(null,dt),Vt=ct(null,vt);T(D,Rt,Ot,Vt)}},ttfnnn:function(d,S,T,D,V,q,H,st,ct){return function(dt,vt){var Rt=H(null,this),Ot=st(null,dt),Vt=ct(null,vt),qt=T(D,Rt,Ot,Vt),ie=q(qt);return ie}},ttfnt:function(d,S,T,D,V,q,H,st,ct){return function(dt){var vt=H(null,this),Rt=st(null,dt),Ot=T(D,vt,Rt);ct(Rt);var Vt=q(Ot);return Vt}},ttfnnnnt:function(d,S,T,D,V,q,H,st,ct,dt,vt,Rt){return function(Ot,Vt,qt,ie){var le=H(null,this),Te=st(null,Ot),Ae=ct(null,Vt),Je=dt(null,qt),qe=vt(null,ie),Qe=T(D,le,Te,Ae,Je,qe);Rt(qe);var tn=q(Qe);return tn}},ftfnn:function(d,S,T,D,V,q,H,st,ct){return function(dt,vt){var Rt=st(null,dt),Ot=ct(null,vt),Vt=T(D,Rt,Ot),qt=q(Vt);return qt}},ftftn:function(d,S,T,D,V,q,H,st,ct,dt){return function(vt,Rt){var Ot=st(null,vt),Vt=ct(null,Rt),qt=T(D,Ot,Vt);dt(Ot);var ie=q(qt);return ie}},ftfnt:function(d,S,T,D,V,q,H,st,ct,dt){return function(vt,Rt){var Ot=st(null,vt),Vt=ct(null,Rt),qt=T(D,Ot,Vt);dt(Vt);var ie=q(qt);return ie}},fffnn:function(d,S,T,D,V,q,H,st,ct){return function(dt,vt){var Rt=st(null,dt),Ot=ct(null,vt);T(D,Rt,Ot)}},ttfntn:function(d,S,T,D,V,q,H,st,ct,dt){return function(vt,Rt){var Ot=H(null,this),Vt=st(null,vt),qt=ct(null,Rt),ie=T(D,Ot,Vt,qt);dt(Vt);var le=q(ie);return le}},ttfnnnn:function(d,S,T,D,V,q,H,st,ct,dt){return function(vt,Rt,Ot){var Vt=H(null,this),qt=st(null,vt),ie=ct(null,Rt),le=dt(null,Ot),Te=T(D,Vt,qt,ie,le),Ae=q(Te);return Ae}},ttfntt:function(d,S,T,D,V,q,H,st,ct,dt,vt){return function(Rt,Ot){var Vt=H(null,this),qt=st(null,Rt),ie=ct(null,Ot),le=T(D,Vt,qt,ie);dt(qt),vt(ie);var Te=q(le);return Te}},ftfnnntn:function(d,S,T,D,V,q,H,st,ct,dt,vt,Rt,Ot){return function(Vt,qt,ie,le,Te){var Ae=st(null,Vt),Je=ct(null,qt),qe=dt(null,ie),Qe=vt(null,le),tn=Rt(null,Te),fn=T(D,Ae,Je,qe,Qe,tn);Ot(Qe);var xn=q(fn);return xn}},ftfnnnnt:function(d,S,T,D,V,q,H,st,ct,dt,vt,Rt,Ot){return function(Vt,qt,ie,le,Te){var Ae=st(null,Vt),Je=ct(null,qt),qe=dt(null,ie),Qe=vt(null,le),tn=Rt(null,Te),fn=T(D,Ae,Je,qe,Qe,tn);Ot(tn);var xn=q(fn);return xn}},ftfnnnn:function(d,S,T,D,V,q,H,st,ct,dt,vt){return function(Rt,Ot,Vt,qt){var ie=st(null,Rt),le=ct(null,Ot),Te=dt(null,Vt),Ae=vt(null,qt),Je=T(D,ie,le,Te,Ae),qe=q(Je);return qe}},ftfntn:function(d,S,T,D,V,q,H,st,ct,dt,vt){return function(Rt,Ot,Vt){var qt=st(null,Rt),ie=ct(null,Ot),le=dt(null,Vt),Te=T(D,qt,ie,le);vt(ie);var Ae=q(Te);return Ae}},ftfntnnn:function(d,S,T,D,V,q,H,st,ct,dt,vt,Rt,Ot){return function(Vt,qt,ie,le,Te){var Ae=st(null,Vt),Je=ct(null,qt),qe=dt(null,ie),Qe=vt(null,le),tn=Rt(null,Te),fn=T(D,Ae,Je,qe,Qe,tn);Ot(Je);var xn=q(fn);return xn}},fff:function(d,S,T,D,V,q,H){return function(){T(D)}}};function Xn(h,d,S,T){let D=[d?"t":"f",S?"t":"f",T?"t":"f"];for(let V=d?1:2;V<h.length;++V){let q=h[V],H="";q.destructorFunction===void 0?H="u":q.destructorFunction===null?H="n":H="t",D.push(H)}return D.join("")}function qi(h,d,S,T,D,V){var q=d.length;q<2&&F("argTypes array size mismatch! Must at least get return value and 'this' types!");for(var H=d[1]!==null&&S!==null,st=Qr(d),ct=!d[0].isVoid,dt=d[0],vt=d[1],Rt=[h,F,T,D,mt,dt.fromWireType.bind(dt),vt?.toWireType.bind(vt)],Ot=2;Ot<q;++Ot){var Vt=d[Ot];Rt.push(Vt.toWireType.bind(Vt))}if(!st)for(var Ot=H?1:2;Ot<d.length;++Ot)d[Ot].destructorFunction!==null&&Rt.push(d[Ot].destructorFunction);var qt=Xn(d,H,ct,V),ie=ke[qt](...Rt);return Qn(h,ie)}var dn=function(h,d,S,T,D,V){h>>>=0,S>>>=0,T>>>=0,D>>>=0,V>>>=0;var q=je(d,S);D=Bt(T,D),It([],[h],H=>{H=H[0];var st=`constructor ${H.name}`;if(H.registeredClass.constructor_body===void 0&&(H.registeredClass.constructor_body=[]),H.registeredClass.constructor_body[d-1]!==void 0)throw new xe(`Cannot register multiple constructors with identical number of parameters (${d-1}) for class '${H.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return H.registeredClass.constructor_body[d-1]=()=>{rn(`Cannot construct ${H.name} due to unbound types`,q)},It([],q,ct=>(ct.splice(1,0,null),H.registeredClass.constructor_body[d-1]=qi(st,ct,null,D,V),[])),[]})},pr=h=>{h=h.trim();let d=h.indexOf("(");return d===-1?h:h.slice(0,d)},na=function(h,d,S,T,D,V,q,H,st,ct){h>>>=0,d>>>=0,T>>>=0,D>>>=0,V>>>=0,q>>>=0;var dt=je(S,T);d=zt(d),d=pr(d),V=Bt(D,V,st),It([],[h],vt=>{vt=vt[0];var Rt=`${vt.name}.${d}`;d.startsWith("@@")&&(d=Symbol[d.substring(2)]),H&&vt.registeredClass.pureVirtualFunctions.push(d);function Ot(){rn(`Cannot call ${Rt} due to unbound types`,dt)}var Vt=vt.registeredClass.instancePrototype,qt=Vt[d];return qt===void 0||qt.overloadTable===void 0&&qt.className!==vt.name&&qt.argCount===S-2?(Ot.argCount=S-2,Ot.className=vt.name,Vt[d]=Ot):(Xi(Vt,d,Rt),Vt[d].overloadTable[S-2]=Ot),It([],dt,ie=>{var le=qi(Rt,ie,vt,V,q,st);return Vt[d].overloadTable===void 0?(le.argCount=S-2,Vt[d]=le):Vt[d].overloadTable[S-2]=le,[]}),[]})},Is=function(h,d,S){h>>>=0,d>>>=0,h=zt(h),It([],[d],T=>(T=T[0],e[h]=T.fromWireType(S),[]))},Pc=[],$i=[0,1,,1,null,1,!0,1,!1,1];function ia(h){h>>>=0,h>9&&--$i[h+1]===0&&($i[h]=void 0,Pc.push(h))}var Ge={toValue:h=>(h||F(`Cannot use deleted val. handle = ${h}`),$i[h]),toHandle:h=>{switch(h){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let d=Pc.pop()||$i.length;return $i[d]=h,$i[d+1]=1,d}}}},Ic={name:"emscripten::val",fromWireType:h=>{var d=Ge.toValue(h);return ia(h),d},toWireType:(h,d)=>Ge.toHandle(d),readValueFromPointer:wt,destructorFunction:null};function Ph(h){return h>>>=0,Q(h,Ic)}var ra=(h,d,S)=>{switch(d){case 1:return S?function(T){return this.fromWireType(B[T>>>0])}:function(T){return this.fromWireType(ot[T>>>0])};case 2:return S?function(T){return this.fromWireType(y[T>>>1>>>0])}:function(T){return this.fromWireType(E[T>>>1>>>0])};case 4:return S?function(T){return this.fromWireType(Y[T>>>2>>>0])}:function(T){return this.fromWireType(G[T>>>2>>>0])};default:throw new TypeError(`invalid integer width (${d}): ${h}`)}};function Ih(h){return h===0?"object":h===1?"number":"string"}function Lh(h,d,S,T,D){h>>>=0,d>>>=0,S>>>=0,d=zt(d);let V=Ih(D);switch(V){case"object":{let ct=function(){};ct.values={},Q(h,{name:d,constructor:ct,valueType:V,fromWireType:function(dt){return this.constructor.values[dt]},toWireType:(dt,vt)=>vt.value,readValueFromPointer:ra(d,S,T),destructorFunction:null}),bi(d,ct);break}case"number":{var q={};Q(h,{name:d,keysMap:q,valueType:V,fromWireType:ct=>ct,toWireType:(ct,dt)=>dt,readValueFromPointer:ra(d,S,T),destructorFunction:null}),bi(d,q),delete e[d].argCount;break}case"string":{var H={},st={},q={};Q(h,{name:d,valuesMap:H,reverseMap:st,keysMap:q,valueType:V,fromWireType:function(dt){return this.reverseMap[dt]},toWireType:function(dt,vt){return this.valuesMap[vt]},readValueFromPointer:ra(d,S,T),destructorFunction:null}),bi(d,q),delete e[d].argCount;break}}}var Lc=(h,d)=>{var S=gt[h];return S===void 0&&F(`${d} has unknown type ${ye(h)}`),S};function Dh(h,d,S){h>>>=0,d>>>=0;var T=Lc(h,"enum");switch(d=zt(d),T.valueType){case"object":{var D=T.constructor,V=Object.create(T.constructor.prototype,{value:{value:S},constructor:{value:Qn(`${T.name}_${d}`,function(){})}});D.values[S]=V,D[d]=V;break}case"number":{T.keysMap[d]=S;break}case"string":{T.valuesMap[d]=S,T.reverseMap[S]=d,T.keysMap[d]=d;break}}}var Uh=(h,d)=>{switch(d){case 4:return function(S){return this.fromWireType(tt[S>>>2>>>0])};case 8:return function(S){return this.fromWireType(lt[S>>>3>>>0])};default:throw new TypeError(`invalid float width (${d}): ${h}`)}},Nh=function(h,d,S){h>>>=0,d>>>=0,S>>>=0,d=zt(d),Q(h,{name:d,fromWireType:T=>T,toWireType:(T,D)=>D,readValueFromPointer:Uh(d,S),destructorFunction:null})};function Fh(h,d,S,T,D,V,q,H){h>>>=0,S>>>=0,T>>>=0,D>>>=0,V>>>=0;var st=je(d,S);h=zt(h),h=pr(h),D=Bt(T,D,q),bi(h,function(){rn(`Cannot call ${h} due to unbound types`,st)},d-1),It([],st,ct=>{var dt=[ct[0],null].concat(ct.slice(1));return Re(h,qi(h,dt,null,D,V,q),d-1),[]})}var Oh=function(h,d,S,T,D){h>>>=0,d>>>=0,S>>>=0,d=zt(d);let V=T===0,q=st=>st;if(V){var H=32-8*S;q=st=>st<<H>>>H,D=q(D)}Q(h,{name:d,fromWireType:q,toWireType:(st,ct)=>ct,readValueFromPointer:ut(d,S,T!==0),destructorFunction:null})},Bh=(h,d,S)=>{let T=(D,V)=>{let q=0;return{next(){if(q>=D)return{done:!0};let H=q;return q++,{value:V(H),done:!1}},[Symbol.iterator](){return this}}};h[Symbol.iterator]||(h[Symbol.iterator]=function(){let D=this[d]();return T(D,V=>this[S](V))})},zh=function(h,d,S,T){h>>>=0,d>>>=0,S>>>=0,T>>>=0,S=zt(S),T=zt(T),It([],[h,d],D=>{let V=D[0];return Bh(V.registeredClass.instancePrototype,S,T),[]})};function kh(h,d,S){h>>>=0,S>>>=0;var T=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],D=T[d];function V(q){var H=G[q>>>2>>>0],st=G[q+4>>>2>>>0];return new D(B.buffer,st,H)}S=zt(S),Q(h,{name:S,fromWireType:V,readValueFromPointer:V},{ignoreDuplicateRegistrations:!0})}var Vh=Object.assign({optional:!0},Ic);function Hh(h,d){h>>>=0,d>>>=0,Q(h,Vh)}var Gh=(h,d,S,T)=>{if(S>>>=0,!(T>0))return 0;for(var D=S,V=S+T-1,q=0;q<h.length;++q){var H=h.codePointAt(q);if(H<=127){if(S>=V)break;d[S++>>>0]=H}else if(H<=2047){if(S+1>=V)break;d[S++>>>0]=192|H>>6,d[S++>>>0]=128|H&63}else if(H<=65535){if(S+2>=V)break;d[S++>>>0]=224|H>>12,d[S++>>>0]=128|H>>6&63,d[S++>>>0]=128|H&63}else{if(S+3>=V)break;d[S++>>>0]=240|H>>18,d[S++>>>0]=128|H>>12&63,d[S++>>>0]=128|H>>6&63,d[S++>>>0]=128|H&63,q++}}return d[S>>>0]=0,S-D},Wh=(h,d,S)=>Gh(h,ot,d,S),Xh=h=>{for(var d=0,S=0;S<h.length;++S){var T=h.charCodeAt(S);T<=127?d++:T<=2047?d+=2:T>=55296&&T<=57343?(d+=4,++S):d+=3}return d},Dc=globalThis.TextDecoder&&new TextDecoder,Uc=(h,d,S,T)=>{var D=d+S;if(T)return D;for(;h[d]&&!(d>=D);)++d;return d},qh=(h,d=0,S,T)=>{d>>>=0;var D=Uc(h,d,S,T);if(D-d>16&&h.buffer&&Dc)return Dc.decode(h.subarray(d,D));for(var V="";d<D;){var q=h[d++];if(!(q&128)){V+=String.fromCharCode(q);continue}var H=h[d++]&63;if((q&224)==192){V+=String.fromCharCode((q&31)<<6|H);continue}var st=h[d++]&63;if((q&240)==224?q=(q&15)<<12|H<<6|st:q=(q&7)<<18|H<<12|st<<6|h[d++]&63,q<65536)V+=String.fromCharCode(q);else{var ct=q-65536;V+=String.fromCharCode(55296|ct>>10,56320|ct&1023)}}return V},$h=(h,d,S)=>(h>>>=0,h?qh(ot,h,d,S):"");function Yh(h,d){h>>>=0,d>>>=0,d=zt(d);var S=!0;Q(h,{name:d,fromWireType(T){var D=G[T>>>2>>>0],V=T+4,q;if(S)q=$h(V,D,!0);else{q="";for(var H=0;H<D;++H)q+=String.fromCharCode(ot[V+H>>>0])}return ti(T),q},toWireType(T,D){D instanceof ArrayBuffer&&(D=new Uint8Array(D));var V,q=typeof D=="string";q||ArrayBuffer.isView(D)&&D.BYTES_PER_ELEMENT==1||F("Cannot pass non-string to std::string"),S&&q?V=Xh(D):V=D.length;var H=la(4+V+1),st=H+4;if(G[H>>>2>>>0]=V,q)if(S)Wh(D,st,V+1);else for(var ct=0;ct<V;++ct){var dt=D.charCodeAt(ct);dt>255&&(ti(H),F("String has UTF-16 code units that do not fit in 8 bits")),ot[st+ct>>>0]=dt}else ot.set(D,st>>>0);return T!==null&&T.push(ti,H),H},readValueFromPointer:wt,destructorFunction(T){ti(T)}})}var Nc=globalThis.TextDecoder?new TextDecoder("utf-16le"):void 0,Zh=(h,d,S)=>{var T=h>>>1,D=Uc(E,T,d/2,S);if(D-T>16&&Nc)return Nc.decode(E.subarray(T>>>0,D>>>0));for(var V="",q=T;q<D;++q){var H=E[q>>>0];V+=String.fromCharCode(H)}return V},Jh=(h,d,S)=>{if(S??(S=2147483647),S<2)return 0;S-=2;for(var T=d,D=S<h.length*2?S/2:h.length,V=0;V<D;++V){var q=h.charCodeAt(V);y[d>>>1>>>0]=q,d+=2}return y[d>>>1>>>0]=0,d-T},Kh=h=>h.length*2,jh=(h,d,S)=>{for(var T="",D=h>>>2,V=0;!(V>=d/4);V++){var q=G[D+V>>>0];if(!q&&!S)break;T+=String.fromCodePoint(q)}return T},Qh=(h,d,S)=>{if(d>>>=0,S??(S=2147483647),S<4)return 0;for(var T=d,D=T+S-4,V=0;V<h.length;++V){var q=h.codePointAt(V);if(q>65535&&V++,Y[d>>>2>>>0]=q,d+=4,d+4>D)break}return Y[d>>>2>>>0]=0,d-T},td=h=>{for(var d=0,S=0;S<h.length;++S){var T=h.codePointAt(S);T>65535&&S++,d+=4}return d};function ed(h,d,S){h>>>=0,d>>>=0,S>>>=0,S=zt(S);var T,D,V;d===2?(T=Zh,D=Jh,V=Kh):(T=jh,D=Qh,V=td),Q(h,{name:S,fromWireType:q=>{var H=G[q>>>2>>>0],st=T(q+4,H*d,!0);return ti(q),st},toWireType:(q,H)=>{typeof H!="string"&&F(`Cannot pass non-string to C++ string type ${S}`);var st=V(H),ct=la(4+st+d);return G[ct>>>2>>>0]=st/d,D(H,ct+4,st+d),q!==null&&q.push(ti,ct),ct},readValueFromPointer:wt,destructorFunction(q){ti(q)}})}function nd(h,d,S,T,D,V){h>>>=0,d>>>=0,S>>>=0,T>>>=0,D>>>=0,V>>>=0,Mt[h]={name:zt(d),rawConstructor:Bt(S,T),rawDestructor:Bt(D,V),fields:[]}}function id(h,d,S,T,D,V,q,H,st,ct){h>>>=0,d>>>=0,S>>>=0,T>>>=0,D>>>=0,V>>>=0,q>>>=0,H>>>=0,st>>>=0,ct>>>=0,Mt[h].fields.push({fieldName:zt(d),getterReturnType:S,getter:Bt(T,D),getterContext:V,setterArgumentType:q,setter:Bt(H,st),setterContext:ct})}var rd=function(h,d){h>>>=0,d>>>=0,d=zt(d),Q(h,{isVoid:!0,name:d,fromWireType:()=>{},toWireType:(S,T)=>{}})};function sd(h,d){h>>>=0,d>>>=0,h=Ge.toValue(h),d=Ge.toValue(d),h.set(d)}var sa=[],od=h=>{var d=sa.length;return sa.push(h),d},ad=(h,d)=>{for(var S=new Array(h),T=0;T<h;++T)S[T]=Lc(G[d+T*4>>>2>>>0],`parameter ${T}`);return S},ld=(h,d,S)=>{var T=[],D=h(T,S);return T.length&&(G[d>>>2>>>0]=Ge.toHandle(T)),D},cd={},Fc=h=>{var d=cd[h];return d===void 0?zt(h):d},ud=function(h,d,S){d>>>=0;var T=8,[D,...V]=ad(h,d),q=D.toWireType.bind(D),H=V.map(vt=>vt.readValueFromPointer.bind(vt));h--;var st=new Array(h),ct=(vt,Rt,Ot,Vt)=>{for(var qt=0,ie=0;ie<h;++ie)st[ie]=H[ie](Vt+qt),qt+=T;var le;switch(S){case 0:le=Ge.toValue(vt).apply(null,st);break;case 2:le=Reflect.construct(Ge.toValue(vt),st);break;case 3:le=st[0];break;case 1:le=Ge.toValue(vt)[Fc(Rt)](...st);break}return ld(q,Ot,le)},dt=`methodCaller<(${V.map(vt=>vt.name)}) => ${D.name}>`;return od(Qn(dt,ct))};function hd(h,d){return h>>>=0,d>>>=0,h=Ge.toValue(h),d=Ge.toValue(d),h==d}function dd(h,d){return h>>>=0,d>>>=0,h=Ge.toValue(h),d=Ge.toValue(d),Ge.toHandle(h[d])}function fd(h){h>>>=0,h>9&&($i[h+1]+=1)}function pd(h,d,S,T,D){return h>>>=0,d>>>=0,S>>>=0,T>>>=0,D>>>=0,sa[h](d,S,T,D)}function md(h){return h>>>=0,Ge.toHandle(Fc(h))}function gd(){return Ge.toHandle({})}function _d(h){h>>>=0;var d=Ge.toValue(h);mt(d),ia(h)}function vd(h,d,S){h>>>=0,d>>>=0,S>>>=0,h=Ge.toValue(h),d=Ge.toValue(d),S=Ge.toValue(S),h[d]=S}var yd=()=>4294901760,xd=(h,d)=>Math.ceil(h/d)*d,Md=h=>{var d=Ls.buffer.byteLength,S=(h-d+65535)/65536|0;try{return Ls.grow(S),St(),1}catch{}};function Sd(h){h>>>=0;var d=ot.length,S=yd();if(h>S)return!1;for(var T=1;T<=4;T*=2){var D=d*(1+.2/T);D=Math.min(D,h+100663296);var V=Math.min(S,xd(Math.max(h,D),65536)),q=Md(V);if(q)return!0}return!1}var bd=(h,d)=>{if(Yi)for(var S=h;S<h+d;S++){var T=Le(S);T&&Yi.set(T,S)}},Yi,wd=h=>(Yi||(Yi=new WeakMap,bd(0,ts.length)),Yi.get(h)||0),oa=[],Ed=()=>oa.length?oa.pop():ts.grow(1),aa=(h,d)=>ts.set(h,d),Oc=h=>{let d=h.length;return[d%128|128,d>>7,...h]},Td={i:127,p:127,j:126,f:125,d:124,e:111},Bc=h=>Oc(Array.from(h,d=>{var S=Td[d];return S})),Ad=(h,d)=>{var S=Uint8Array.of(0,97,115,109,1,0,0,0,1,...Oc([1,96,...Bc(d.slice(1)),...Bc(d[0]==="v"?"":d[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),T=new WebAssembly.Module(S),D=new WebAssembly.Instance(T,{e:{f:h}}),V=D.exports.f;return V},zc=(h,d)=>{var S=wd(h);if(S)return S;var T=Ed();try{aa(T,h)}catch(V){if(!(V instanceof TypeError))throw V;var D=Ad(h,d);aa(T,D)}return Yi.set(h,T),T},kc=h=>{Yi.delete(Le(h)),aa(h,null),oa.push(h)};if(Rs(),Xt(),e.noExitRuntime&&(jt=e.noExitRuntime),e.print&&(p=e.print),e.printErr&&(A=e.printErr),e.wasmBinary&&(b=e.wasmBinary),e.arguments&&(l=e.arguments),e.thisProgram&&(c=e.thisProgram),e.preInit)for(typeof e.preInit=="function"&&(e.preInit=[e.preInit]);e.preInit.length>0;)e.preInit.shift()();e.addFunction=zc,e.removeFunction=kc;var Vc,la,ti,Cd,Rd,Ls,ts;function Pd(h){Vc=h.L,la=h.N,ti=h.O,Cd=Ls=h.J,Rd=ts=h.M}var Id={q:nt,C:at,l:me,x:Dt,F:Ft,i:wi,k:dn,a:na,I:Is,D:Ph,A:Lh,z:Dh,w:Nh,c:Fh,j:Oh,n:zh,d:kh,o:Hh,E:Yh,s:ed,m:nd,h:id,G:rd,r:sd,g:ud,b:ia,p:hd,H:dd,y:fd,f:pd,t:md,u:gd,e:_d,v:vd,B:Sd};function Ld(h){h=Object.assign({},h);var d=T=>D=>T(D)>>>0,S=T=>()=>T()>>>0;return h.L=d(h.L),h.N=d(h.N),h._emscripten_stack_alloc=d(h._emscripten_stack_alloc),h.emscripten_stack_get_current=S(h.emscripten_stack_get_current),h}function Dd(){yt();function h(){e.calledRun=!0,!C&&(Et(),L?.(e),e.onRuntimeInitialized?.(),Tt())}e.setStatus?(e.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>e.setStatus(""),1),h()},1)):h()}var Zi;return Zi=await ae(),Dd(),K?t=e:t=new Promise((h,d)=>{L=h,I=d}),t}var qc=Wd;var Xd=Math.PI/180,{sin:rs,cos:ss,tan:cv,atan2:uv,asin:hv,max:dv,min:fv,abs:pv}=Math;function pn(i){let t=Date.parse(i+"T12:00Z"),e=new Date(t).getUTCFullYear(),n=Date.UTC(e,0,1,12),r=2*Math.PI*(t-n)/(Date.UTC(e+1,0,1,12)-n);return(.006918-.399912*ss(r)+.070257*rs(r)-.006758*ss(2*r)+907e-6*rs(2*r)-.002697*ss(3*r)+.00148*rs(3*r))/Xd}function ga(i,t,e,n){let r=Number(i.slice(0,4)),s=Date.UTC(r,0,1),o=Date.parse(i+"T00:00Z"),a=2*Math.PI*(o-s)/(Date.UTC(r+1,0,1)-s),l=229.18*(75e-6+.001868*ss(a)-.032077*rs(a)-.014615*ss(2*a)-.040849*rs(2*a)),c=new Date(o+Math.round(t-4*e-l)*6e4);return new Intl.DateTimeFormat("es-ES",{timeZone:n,day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(c)}var qd=0,$c=1,$d=2;var Yu=1,Yd=2,ai=3,Ni=0,an=1,Rn=2,Di=0,Lr=1,Yc=2,Zc=3,Jc=4,Zd=5,ir=100,Jd=101,Kd=102,jd=103,Qd=104,tf=200,ef=201,nf=202,rf=203,Ka=204,ja=205,sf=206,of=207,af=208,lf=209,cf=210,uf=211,hf=212,df=213,ff=214,Qa=0,tl=1,el=2,Fr=3,nl=4,il=5,rl=6,sl=7,Zu=0,pf=1,mf=2,Ui=0,gf=1,_f=2,vf=3,dc=4,yf=5,xf=6,Mf=7;var Ju=300,Or=301,Br=302,ol=303,al=304,Bo=306,ll=1e3,ui=1001,cl=1002,Pn=1003,Sf=1004;var Os=1005;var Fn=1006,_a=1007;var sr=1008;var fi=1009,Ku=1010,ju=1011,gs=1012,fc=1013,or=1014,hi=1015,ws=1016,pc=1017,mc=1018,zr=1020,Qu=35902,th=1021,eh=1022,On=1023,nh=1024,ih=1025,Dr=1026,kr=1027,rh=1028,gc=1029,sh=1030,_c=1031;var vc=1033,ao=33776,lo=33777,co=33778,uo=33779,ul=35840,hl=35841,dl=35842,fl=35843,pl=36196,ml=37492,gl=37496,_l=37808,vl=37809,yl=37810,xl=37811,Ml=37812,Sl=37813,bl=37814,wl=37815,El=37816,Tl=37817,Al=37818,Cl=37819,Rl=37820,Pl=37821,ho=36492,Il=36494,Ll=36495,oh=36283,Dl=36284,Ul=36285,Nl=36286;var po=2300,Fl=2301,va=2302,Kc=2400,jc=2401,Qc=2402;var bf=3200,wf=3201;var ah=0,Ef=1,Li="",Cn="srgb",zi="srgb-linear",yc="display-p3",zo="display-p3-linear",mo="linear",Ne="srgb",go="rec709",_o="p3";var _r=7680;var tu=519,Tf=512,Af=513,Cf=514,lh=515,Rf=516,Pf=517,If=518,Lf=519,eu=35044;var nu="300 es",di=2e3,vo=2001,Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let r=this._listeners[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ya=Math.PI/180,Ol=180/Math.PI;function Es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function gn(i,t,e){return Math.max(t,Math.min(e,i))}function Df(i,t){return(i%t+t)%t}function xa(i,t,e){return(1-e)*i+e*t}function os(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Se=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(gn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},he=class i{constructor(t,e,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c)}set(t,e,n,r,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],m=n[7],g=n[2],_=n[5],v=n[8],x=r[0],f=r[3],p=r[6],A=r[1],b=r[4],C=r[7],N=r[2],L=r[5],I=r[8];return s[0]=o*x+a*A+l*N,s[3]=o*f+a*b+l*L,s[6]=o*p+a*C+l*I,s[1]=c*x+u*A+m*N,s[4]=c*f+u*b+m*L,s[7]=c*p+u*C+m*I,s[2]=g*x+_*A+v*N,s[5]=g*f+_*b+v*L,s[8]=g*p+_*C+v*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],m=u*o-a*c,g=a*l-u*s,_=c*s-o*l,v=e*m+n*g+r*_;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return t[0]=m*x,t[1]=(r*c-u*n)*x,t[2]=(a*n-r*o)*x,t[3]=g*x,t[4]=(u*e-r*l)*x,t[5]=(r*s-a*e)*x,t[6]=_*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ma.makeScale(t,e)),this}rotate(t){return this.premultiply(Ma.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ma.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ma=new he;function ch(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function yo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uf(){let i=yo("canvas");return i.style.display="block",i}var iu={};function fo(i){i in iu||(iu[i]=!0,console.warn(i))}function Nf(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Ff(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Of(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ru=new he().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),su=new he().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),as={[zi]:{transfer:mo,primaries:go,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Cn]:{transfer:Ne,primaries:go,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[zo]:{transfer:mo,primaries:_o,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(su),fromReference:i=>i.applyMatrix3(ru)},[yc]:{transfer:Ne,primaries:_o,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(su),fromReference:i=>i.applyMatrix3(ru).convertLinearToSRGB()}},Bf=new Set([zi,zo]),Ce={enabled:!0,_workingColorSpace:zi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Bf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=as[t].toReference,r=as[e].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return as[i].primaries},getTransfer:function(i){return i===Li?mo:as[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(as[t].luminanceCoefficients)}};function Ur(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vr,Bl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vr===void 0&&(vr=yo("canvas")),vr.width=t.width,vr.height=t.height;let n=vr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=vr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ur(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ur(e[n]/255)*255):e[n]=Ur(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zf=0,xo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=Es(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ba(r[o].image)):s.push(ba(r[o]))}else s=ba(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function ba(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kf=0,wn=class i extends Fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ui,r=ui,s=Fn,o=sr,a=On,l=fi,c=i.DEFAULT_ANISOTROPY,u=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Es(),this.name="",this.source=new xo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ju)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ll:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ll:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Ju;wn.DEFAULT_ANISOTROPY=1;var Pe=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],u=l[4],m=l[8],g=l[1],_=l[5],v=l[9],x=l[2],f=l[6],p=l[10];if(Math.abs(u-g)<.01&&Math.abs(m-x)<.01&&Math.abs(v-f)<.01){if(Math.abs(u+g)<.1&&Math.abs(m+x)<.1&&Math.abs(v+f)<.1&&Math.abs(c+_+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,C=(_+1)/2,N=(p+1)/2,L=(u+g)/4,I=(m+x)/4,B=(v+f)/4;return b>C&&b>N?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=L/n,s=I/n):C>N?C<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(C),n=L/r,s=B/r):N<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(N),n=I/s,r=B/s),this.set(n,r,s,e),this}let A=Math.sqrt((f-v)*(f-v)+(m-x)*(m-x)+(g-u)*(g-u));return Math.abs(A)<.001&&(A=1),this.x=(f-v)/A,this.y=(m-x)/A,this.z=(g-u)/A,this.w=Math.acos((c+_+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zl=class extends Fi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);let r={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new wn(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,r=t.textures.length;n<r;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new xo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pi=class extends zl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Mo=class extends wn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var kl=class extends wn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oi=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],m=n[r+3],g=s[o+0],_=s[o+1],v=s[o+2],x=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=m;return}if(a===1){t[e+0]=g,t[e+1]=_,t[e+2]=v,t[e+3]=x;return}if(m!==x||l!==g||c!==_||u!==v){let f=1-a,p=l*g+c*_+u*v+m*x,A=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let N=Math.sqrt(b),L=Math.atan2(N,p*A);f=Math.sin(f*L)/N,a=Math.sin(a*L)/N}let C=a*A;if(l=l*f+g*C,c=c*f+_*C,u=u*f+v*C,m=m*f+x*C,f===1-a){let N=1/Math.sqrt(l*l+c*c+u*u+m*m);l*=N,c*=N,u*=N,m*=N}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],m=s[o],g=s[o+1],_=s[o+2],v=s[o+3];return t[e]=a*v+u*m+l*_-c*g,t[e+1]=l*v+u*g+c*m-a*_,t[e+2]=c*v+u*_+a*g-l*m,t[e+3]=u*v-a*m-l*g-c*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),m=a(s/2),g=l(n/2),_=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=g*u*m+c*_*v,this._y=c*_*m-g*u*v,this._z=c*u*v+g*_*m,this._w=c*u*m-g*_*v;break;case"YXZ":this._x=g*u*m+c*_*v,this._y=c*_*m-g*u*v,this._z=c*u*v-g*_*m,this._w=c*u*m+g*_*v;break;case"ZXY":this._x=g*u*m-c*_*v,this._y=c*_*m+g*u*v,this._z=c*u*v+g*_*m,this._w=c*u*m-g*_*v;break;case"ZYX":this._x=g*u*m-c*_*v,this._y=c*_*m+g*u*v,this._z=c*u*v-g*_*m,this._w=c*u*m+g*_*v;break;case"YZX":this._x=g*u*m+c*_*v,this._y=c*_*m+g*u*v,this._z=c*u*v-g*_*m,this._w=c*u*m-g*_*v;break;case"XZY":this._x=g*u*m-c*_*v,this._y=c*_*m-g*u*v,this._z=c*u*v+g*_*m,this._w=c*u*m+g*_*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],m=e[10],g=n+a+m;if(g>0){let _=.5/Math.sqrt(g+1);this._w=.25/_,this._x=(u-l)*_,this._y=(s-c)*_,this._z=(o-r)*_}else if(n>a&&n>m){let _=2*Math.sqrt(1+n-a-m);this._w=(u-l)/_,this._x=.25*_,this._y=(r+o)/_,this._z=(s+c)/_}else if(a>m){let _=2*Math.sqrt(1+a-n-m);this._w=(s-c)/_,this._x=(r+o)/_,this._y=.25*_,this._z=(l+u)/_}else{let _=2*Math.sqrt(1+m-n-a);this._w=(o-r)/_,this._x=(s+c)/_,this._y=(l+u)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(gn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let _=1-e;return this._w=_*o+e*this._w,this._x=_*n+e*this._x,this._y=_*r+e*this._y,this._z=_*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),m=Math.sin((1-e)*u)/c,g=Math.sin(e*u)/c;return this._w=o*m+this._w*g,this._x=n*m+this._x*g,this._y=r*m+this._y*g,this._z=s*m+this._z*g,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ou.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ou.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*n),u=2*(a*e-s*r),m=2*(s*n-o*e);return this.x=e+l*c+o*m-a*u,this.y=n+l*u+a*c-s*m,this.z=r+l*m+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wa.copy(this).projectOnVector(t),this.sub(wa)}reflect(t){return this.sub(wa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(gn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wa=new z,ou=new Oi,Bn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Dn):Dn.fromBufferAttribute(s,o),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bs.copy(n.boundingBox)),Bs.applyMatrix4(t.matrixWorld),this.union(Bs)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ls),zs.subVectors(this.max,ls),yr.subVectors(t.a,ls),xr.subVectors(t.b,ls),Mr.subVectors(t.c,ls),Ti.subVectors(xr,yr),Ai.subVectors(Mr,xr),Ji.subVectors(yr,Mr);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Ji.z,Ji.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Ji.z,0,-Ji.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Ji.y,Ji.x,0];return!Ea(e,yr,xr,Mr,zs)||(e=[1,0,0,0,1,0,0,0,1],!Ea(e,yr,xr,Mr,zs))?!1:(ks.crossVectors(Ti,Ai),e=[ks.x,ks.y,ks.z],Ea(e,yr,xr,Mr,zs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ni=[new z,new z,new z,new z,new z,new z,new z,new z],Dn=new z,Bs=new Bn,yr=new z,xr=new z,Mr=new z,Ti=new z,Ai=new z,Ji=new z,ls=new z,zs=new z,ks=new z,Ki=new z;function Ea(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ki.fromArray(i,s);let a=r.x*Math.abs(Ki.x)+r.y*Math.abs(Ki.y)+r.z*Math.abs(Ki.z),l=t.dot(Ki),c=e.dot(Ki),u=n.dot(Ki);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Vf=new Bn,cs=new z,Ta=new z,Vr=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vf.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cs.subVectors(t,this.center);let e=cs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(cs,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ta.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cs.copy(t.center).add(Ta)),this.expandByPoint(cs.copy(t.center).sub(Ta))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ii=new z,Aa=new z,Vs=new z,Ci=new z,Ca=new z,Hs=new z,Ra=new z,So=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Aa.copy(t).add(e).multiplyScalar(.5),Vs.copy(e).sub(t).normalize(),Ci.copy(this.origin).sub(Aa);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Vs),a=Ci.dot(this.direction),l=-Ci.dot(Vs),c=Ci.lengthSq(),u=Math.abs(1-o*o),m,g,_,v;if(u>0)if(m=o*l-a,g=o*a-l,v=s*u,m>=0)if(g>=-v)if(g<=v){let x=1/u;m*=x,g*=x,_=m*(m+o*g+2*a)+g*(o*m+g+2*l)+c}else g=s,m=Math.max(0,-(o*g+a)),_=-m*m+g*(g+2*l)+c;else g=-s,m=Math.max(0,-(o*g+a)),_=-m*m+g*(g+2*l)+c;else g<=-v?(m=Math.max(0,-(-o*s+a)),g=m>0?-s:Math.min(Math.max(-s,-l),s),_=-m*m+g*(g+2*l)+c):g<=v?(m=0,g=Math.min(Math.max(-s,-l),s),_=g*(g+2*l)+c):(m=Math.max(0,-(o*s+a)),g=m>0?s:Math.min(Math.max(-s,-l),s),_=-m*m+g*(g+2*l)+c);else g=o>0?-s:s,m=Math.max(0,-(o*g+a)),_=-m*m+g*(g+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(Aa).addScaledVector(Vs,g),_}intersectSphere(t,e){ii.subVectors(t.center,this.origin);let n=ii.dot(this.direction),r=ii.dot(ii)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,m=1/this.direction.z,g=this.origin;return c>=0?(n=(t.min.x-g.x)*c,r=(t.max.x-g.x)*c):(n=(t.max.x-g.x)*c,r=(t.min.x-g.x)*c),u>=0?(s=(t.min.y-g.y)*u,o=(t.max.y-g.y)*u):(s=(t.max.y-g.y)*u,o=(t.min.y-g.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),m>=0?(a=(t.min.z-g.z)*m,l=(t.max.z-g.z)*m):(a=(t.max.z-g.z)*m,l=(t.min.z-g.z)*m),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,r,s){Ca.subVectors(e,t),Hs.subVectors(n,t),Ra.crossVectors(Ca,Hs);let o=this.direction.dot(Ra),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ci.subVectors(this.origin,t);let l=a*this.direction.dot(Hs.crossVectors(Ci,Hs));if(l<0)return null;let c=a*this.direction.dot(Ca.cross(Ci));if(c<0||l+c>o)return null;let u=-a*Ci.dot(Ra);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class i{constructor(t,e,n,r,s,o,a,l,c,u,m,g,_,v,x,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c,u,m,g,_,v,x,f)}set(t,e,n,r,s,o,a,l,c,u,m,g,_,v,x,f){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=m,p[14]=g,p[3]=_,p[7]=v,p[11]=x,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/Sr.setFromMatrixColumn(t,0).length(),s=1/Sr.setFromMatrixColumn(t,1).length(),o=1/Sr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),m=Math.sin(s);if(t.order==="XYZ"){let g=o*u,_=o*m,v=a*u,x=a*m;e[0]=l*u,e[4]=-l*m,e[8]=c,e[1]=_+v*c,e[5]=g-x*c,e[9]=-a*l,e[2]=x-g*c,e[6]=v+_*c,e[10]=o*l}else if(t.order==="YXZ"){let g=l*u,_=l*m,v=c*u,x=c*m;e[0]=g+x*a,e[4]=v*a-_,e[8]=o*c,e[1]=o*m,e[5]=o*u,e[9]=-a,e[2]=_*a-v,e[6]=x+g*a,e[10]=o*l}else if(t.order==="ZXY"){let g=l*u,_=l*m,v=c*u,x=c*m;e[0]=g-x*a,e[4]=-o*m,e[8]=v+_*a,e[1]=_+v*a,e[5]=o*u,e[9]=x-g*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let g=o*u,_=o*m,v=a*u,x=a*m;e[0]=l*u,e[4]=v*c-_,e[8]=g*c+x,e[1]=l*m,e[5]=x*c+g,e[9]=_*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let g=o*l,_=o*c,v=a*l,x=a*c;e[0]=l*u,e[4]=x-g*m,e[8]=v*m+_,e[1]=m,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=_*m+v,e[10]=g-x*m}else if(t.order==="XZY"){let g=o*l,_=o*c,v=a*l,x=a*c;e[0]=l*u,e[4]=-m,e[8]=c*u,e[1]=g*m+x,e[5]=o*u,e[9]=_*m-v,e[2]=v*m-_,e[6]=a*u,e[10]=x*m+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hf,t,Gf)}lookAt(t,e,n){let r=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),Ri.crossVectors(n,Sn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),Ri.crossVectors(n,Sn)),Ri.normalize(),Gs.crossVectors(Sn,Ri),r[0]=Ri.x,r[4]=Gs.x,r[8]=Sn.x,r[1]=Ri.y,r[5]=Gs.y,r[9]=Sn.y,r[2]=Ri.z,r[6]=Gs.z,r[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],m=n[5],g=n[9],_=n[13],v=n[2],x=n[6],f=n[10],p=n[14],A=n[3],b=n[7],C=n[11],N=n[15],L=r[0],I=r[4],B=r[8],ot=r[12],y=r[1],E=r[5],Y=r[9],G=r[13],tt=r[2],lt=r[6],Z=r[10],pt=r[14],K=r[3],St=r[7],yt=r[11],Et=r[15];return s[0]=o*L+a*y+l*tt+c*K,s[4]=o*I+a*E+l*lt+c*St,s[8]=o*B+a*Y+l*Z+c*yt,s[12]=o*ot+a*G+l*pt+c*Et,s[1]=u*L+m*y+g*tt+_*K,s[5]=u*I+m*E+g*lt+_*St,s[9]=u*B+m*Y+g*Z+_*yt,s[13]=u*ot+m*G+g*pt+_*Et,s[2]=v*L+x*y+f*tt+p*K,s[6]=v*I+x*E+f*lt+p*St,s[10]=v*B+x*Y+f*Z+p*yt,s[14]=v*ot+x*G+f*pt+p*Et,s[3]=A*L+b*y+C*tt+N*K,s[7]=A*I+b*E+C*lt+N*St,s[11]=A*B+b*Y+C*Z+N*yt,s[15]=A*ot+b*G+C*pt+N*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],m=t[6],g=t[10],_=t[14],v=t[3],x=t[7],f=t[11],p=t[15];return v*(+s*l*m-r*c*m-s*a*g+n*c*g+r*a*_-n*l*_)+x*(+e*l*_-e*c*g+s*o*g-r*o*_+r*c*u-s*l*u)+f*(+e*c*m-e*a*_-s*o*m+n*o*_+s*a*u-n*c*u)+p*(-r*a*u-e*l*m+e*a*g+r*o*m-n*o*g+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],m=t[9],g=t[10],_=t[11],v=t[12],x=t[13],f=t[14],p=t[15],A=m*f*c-x*g*c+x*l*_-a*f*_-m*l*p+a*g*p,b=v*g*c-u*f*c-v*l*_+o*f*_+u*l*p-o*g*p,C=u*x*c-v*m*c+v*a*_-o*x*_-u*a*p+o*m*p,N=v*m*l-u*x*l-v*a*g+o*x*g+u*a*f-o*m*f,L=e*A+n*b+r*C+s*N;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/L;return t[0]=A*I,t[1]=(x*g*s-m*f*s-x*r*_+n*f*_+m*r*p-n*g*p)*I,t[2]=(a*f*s-x*l*s+x*r*c-n*f*c-a*r*p+n*l*p)*I,t[3]=(m*l*s-a*g*s-m*r*c+n*g*c+a*r*_-n*l*_)*I,t[4]=b*I,t[5]=(u*f*s-v*g*s+v*r*_-e*f*_-u*r*p+e*g*p)*I,t[6]=(v*l*s-o*f*s-v*r*c+e*f*c+o*r*p-e*l*p)*I,t[7]=(o*g*s-u*l*s+u*r*c-e*g*c-o*r*_+e*l*_)*I,t[8]=C*I,t[9]=(v*m*s-u*x*s-v*n*_+e*x*_+u*n*p-e*m*p)*I,t[10]=(o*x*s-v*a*s+v*n*c-e*x*c-o*n*p+e*a*p)*I,t[11]=(u*a*s-o*m*s-u*n*c+e*m*c+o*n*_-e*a*_)*I,t[12]=N*I,t[13]=(u*x*r-v*m*r+v*n*g-e*x*g-u*n*f+e*m*f)*I,t[14]=(v*a*r-o*x*r-v*n*l+e*x*l+o*n*f-e*a*f)*I,t[15]=(o*m*r-u*a*r+u*n*l-e*m*l-o*n*g+e*a*g)*I,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,m=a+a,g=s*c,_=s*u,v=s*m,x=o*u,f=o*m,p=a*m,A=l*c,b=l*u,C=l*m,N=n.x,L=n.y,I=n.z;return r[0]=(1-(x+p))*N,r[1]=(_+C)*N,r[2]=(v-b)*N,r[3]=0,r[4]=(_-C)*L,r[5]=(1-(g+p))*L,r[6]=(f+A)*L,r[7]=0,r[8]=(v+b)*I,r[9]=(f-A)*I,r[10]=(1-(g+x))*I,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,s=Sr.set(r[0],r[1],r[2]).length(),o=Sr.set(r[4],r[5],r[6]).length(),a=Sr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Un.copy(this);let c=1/s,u=1/o,m=1/a;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=u,Un.elements[5]*=u,Un.elements[6]*=u,Un.elements[8]*=m,Un.elements[9]*=m,Un.elements[10]*=m,e.setFromRotationMatrix(Un),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=di){let l=this.elements,c=2*s/(e-t),u=2*s/(n-r),m=(e+t)/(e-t),g=(n+r)/(n-r),_,v;if(a===di)_=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===vo)_=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=u,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=di){let l=this.elements,c=1/(e-t),u=1/(n-r),m=1/(o-s),g=(e+t)*c,_=(n+r)*u,v,x;if(a===di)v=(o+s)*m,x=-2*m;else if(a===vo)v=s*m,x=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-g,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-_,l[2]=0,l[6]=0,l[10]=x,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Sr=new z,Un=new Fe,Hf=new z(0,0,0),Gf=new z(1,1,1),Ri=new z,Gs=new z,Sn=new z,au=new Fe,lu=new Oi,Yn=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],m=r[2],g=r[6],_=r[10];switch(e){case"XYZ":this._y=Math.asin(gn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,_),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(g,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,_),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(gn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-m,_),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-gn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(g,_),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(a,_));break;case"XZY":this._z=Math.asin(-gn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(g,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lu.setFromEuler(this),this.setFromQuaternion(lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var bo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wf=0,cu=new z,br=new Oi,ri=new Fe,Ws=new z,us=new z,Xf=new z,qf=new Oi,uu=new z(1,0,0),hu=new z(0,1,0),du=new z(0,0,1),fu={type:"added"},$f={type:"removed"},wr={type:"childadded",child:null},Pa={type:"childremoved",child:null},ln=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Yn,n=new Oi,r=new z(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Fe},normalMatrix:{value:new he}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.multiply(br),this}rotateOnWorldAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.premultiply(br),this}rotateX(t){return this.rotateOnAxis(uu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(du,t)}translateOnAxis(t,e){return cu.copy(t).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ws.copy(t):Ws.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(us,Ws,this.up):ri.lookAt(Ws,us,this.up),this.quaternion.setFromRotationMatrix(ri),r&&(ri.extractRotation(r.matrixWorld),br.setFromRotationMatrix(ri),this.quaternion.premultiply(br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fu),wr.child=t,this.dispatchEvent(wr),wr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($f),Pa.child=t,this.dispatchEvent(Pa),Pa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fu),wr.child=t,this.dispatchEvent(wr),wr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,t,Xf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,qf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let m=l[c];s(t.shapes,m)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),m=o(t.shapes),g=o(t.skeletons),_=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),m.length>0&&(n.shapes=m),g.length>0&&(n.skeletons=g),_.length>0&&(n.animations=_),v.length>0&&(n.nodes=v)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};ln.DEFAULT_UP=new z(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new z,si=new z,Ia=new z,oi=new z,Er=new z,Tr=new z,pu=new z,La=new z,Da=new z,Ua=new z,Na=new Pe,Fa=new Pe,Oa=new Pe,ci=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Nn.subVectors(t,e),r.cross(Nn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Nn.subVectors(r,e),si.subVectors(n,e),Ia.subVectors(t,e);let o=Nn.dot(Nn),a=Nn.dot(si),l=Nn.dot(Ia),c=si.dot(si),u=si.dot(Ia),m=o*c-a*a;if(m===0)return s.set(0,0,0),null;let g=1/m,_=(c*l-a*u)*g,v=(o*u-a*l)*g;return s.set(1-_-v,v,_)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,r,s,o,a,l){return this.getBarycoord(t,e,n,r,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,oi.x),l.addScaledVector(o,oi.y),l.addScaledVector(a,oi.z),l)}static getInterpolatedAttribute(t,e,n,r,s,o){return Na.setScalar(0),Fa.setScalar(0),Oa.setScalar(0),Na.fromBufferAttribute(t,e),Fa.fromBufferAttribute(t,n),Oa.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Na,s.x),o.addScaledVector(Fa,s.y),o.addScaledVector(Oa,s.z),o}static isFrontFacing(t,e,n,r){return Nn.subVectors(n,e),si.subVectors(t,e),Nn.cross(si).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Nn.cross(si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,a;Er.subVectors(r,n),Tr.subVectors(s,n),La.subVectors(t,n);let l=Er.dot(La),c=Tr.dot(La);if(l<=0&&c<=0)return e.copy(n);Da.subVectors(t,r);let u=Er.dot(Da),m=Tr.dot(Da);if(u>=0&&m<=u)return e.copy(r);let g=l*m-u*c;if(g<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Er,o);Ua.subVectors(t,s);let _=Er.dot(Ua),v=Tr.dot(Ua);if(v>=0&&_<=v)return e.copy(s);let x=_*c-l*v;if(x<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(n).addScaledVector(Tr,a);let f=u*v-_*m;if(f<=0&&m-u>=0&&_-v>=0)return pu.subVectors(s,r),a=(m-u)/(m-u+(_-v)),e.copy(r).addScaledVector(pu,a);let p=1/(f+x+g);return o=x*p,a=g*p,e.copy(n).addScaledVector(Er,o).addScaledVector(Tr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Xs={h:0,s:0,l:0};function Ba(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var de=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=Ce.workingColorSpace){if(t=Df(t,1),e=gn(e,0,1),n=gn(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Ba(o,s,t+1/3),this.g=Ba(o,s,t),this.b=Ba(o,s,t-1/3)}return Ce.toWorkingColorSpace(this,r),this}setStyle(t,e=Cn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Cn){let n=uh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ur(t.r),this.g=Ur(t.g),this.b=Ur(t.b),this}copyLinearToSRGB(t){return this.r=Sa(t.r),this.g=Sa(t.g),this.b=Sa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Cn){return Ce.fromWorkingColorSpace(on.copy(this),t),Math.round(gn(on.r*255,0,255))*65536+Math.round(gn(on.g*255,0,255))*256+Math.round(gn(on.b*255,0,255))}getHexString(t=Cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.fromWorkingColorSpace(on.copy(this),e);let n=on.r,r=on.g,s=on.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let m=o-a;switch(c=u<=.5?m/(o+a):m/(2-o-a),o){case n:l=(r-s)/m+(r<s?6:0);break;case r:l=(s-n)/m+2;break;case s:l=(n-r)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ce.workingColorSpace){return Ce.fromWorkingColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=Cn){Ce.fromWorkingColorSpace(on.copy(this),t);let e=on.r,n=on.g,r=on.b;return t!==Cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(Xs);let n=xa(Pi.h,Xs.h,e),r=xa(Pi.s,Xs.s,e),s=xa(Pi.l,Xs.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new de;de.NAMES=uh;var Yf=0,Bi=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Es(),this.name="",this.type="Material",this.blending=Lr,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ka,this.blendDst=ja,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_r,this.stencilZFail=_r,this.stencilZPass=_r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Lr&&(n.blending=this.blending),this.side!==Ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ka&&(n.blendSrc=this.blendSrc),this.blendDst!==ja&&(n.blendDst=this.blendDst),this.blendEquation!==ir&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_r&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_r&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_r&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},mi=class extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var We=new z,qs=new Se,hn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=eu,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qs.fromBufferAttribute(this,e),qs.applyMatrix3(t),this.setXY(e,qs.x,qs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=os(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=mn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=os(e,this.array)),e}setX(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=os(e,this.array)),e}setY(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=os(e,this.array)),e}setZ(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=os(e,this.array)),e}setW(t,e){return this.normalized&&(e=mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array),r=mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=mn(e,this.array),n=mn(n,this.array),r=mn(r,this.array),s=mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==eu&&(t.usage=this.usage),t}};var wo=class extends hn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Eo=class extends hn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var He=class extends hn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Zf=0,An=new Fe,za=new ln,Ar=new z,bn=new Bn,hs=new Bn,Ke=new z,vn=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ch(t)?Eo:wo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new he().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return za.lookAt(t),za.updateMatrix(),this.applyMatrix4(za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(t){let e=[];for(let n=0,r=t.length;n<r;n++){let s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new He(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];bn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];hs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(bn.min,hs.min),bn.expandByPoint(Ke),Ke.addVectors(bn.max,hs.max),bn.expandByPoint(Ke)):(bn.expandByPoint(hs.min),bn.expandByPoint(hs.max))}bn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Ke.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ke));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ke.fromBufferAttribute(a,c),l&&(Ar.fromBufferAttribute(t,c),Ke.add(Ar)),r=Math.max(r,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let B=0;B<n.count;B++)a[B]=new z,l[B]=new z;let c=new z,u=new z,m=new z,g=new Se,_=new Se,v=new Se,x=new z,f=new z;function p(B,ot,y){c.fromBufferAttribute(n,B),u.fromBufferAttribute(n,ot),m.fromBufferAttribute(n,y),g.fromBufferAttribute(s,B),_.fromBufferAttribute(s,ot),v.fromBufferAttribute(s,y),u.sub(c),m.sub(c),_.sub(g),v.sub(g);let E=1/(_.x*v.y-v.x*_.y);isFinite(E)&&(x.copy(u).multiplyScalar(v.y).addScaledVector(m,-_.y).multiplyScalar(E),f.copy(m).multiplyScalar(_.x).addScaledVector(u,-v.x).multiplyScalar(E),a[B].add(x),a[ot].add(x),a[y].add(x),l[B].add(f),l[ot].add(f),l[y].add(f))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let B=0,ot=A.length;B<ot;++B){let y=A[B],E=y.start,Y=y.count;for(let G=E,tt=E+Y;G<tt;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let b=new z,C=new z,N=new z,L=new z;function I(B){N.fromBufferAttribute(r,B),L.copy(N);let ot=a[B];b.copy(ot),b.sub(N.multiplyScalar(N.dot(ot))).normalize(),C.crossVectors(L,ot);let E=C.dot(l[B])<0?-1:1;o.setXYZW(B,b.x,b.y,b.z,E)}for(let B=0,ot=A.length;B<ot;++B){let y=A[B],E=y.start,Y=y.count;for(let G=E,tt=E+Y;G<tt;G+=3)I(t.getX(G+0)),I(t.getX(G+1)),I(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,_=n.count;g<_;g++)n.setXYZ(g,0,0,0);let r=new z,s=new z,o=new z,a=new z,l=new z,c=new z,u=new z,m=new z;if(t)for(let g=0,_=t.count;g<_;g+=3){let v=t.getX(g+0),x=t.getX(g+1),f=t.getX(g+2);r.fromBufferAttribute(e,v),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,f),u.subVectors(o,s),m.subVectors(r,s),u.cross(m),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,f),a.add(u),l.add(u),c.add(u),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let g=0,_=e.count;g<_;g+=3)r.fromBufferAttribute(e,g+0),s.fromBufferAttribute(e,g+1),o.fromBufferAttribute(e,g+2),u.subVectors(o,s),m.subVectors(r,s),u.cross(m),n.setXYZ(g+0,u.x,u.y,u.z),n.setXYZ(g+1,u.x,u.y,u.z),n.setXYZ(g+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,m=a.normalized,g=new c.constructor(l.length*u),_=0,v=0;for(let x=0,f=l.length;x<f;x++){a.isInterleavedBufferAttribute?_=l[x]*a.data.stride+a.offset:_=l[x]*u;for(let p=0;p<u;p++)g[v++]=c[_++]}return new hn(g,u,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,m=c.length;u<m;u++){let g=c[u],_=t(g,n);l.push(_)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let m=0,g=c.length;m<g;m++){let _=c[m];u.push(_.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let r=t.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],m=s[c];for(let g=0,_=m.length;g<_;g++)u.push(m[g].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let m=o[c];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mu=new Fe,ji=new So,$s=new Vr,gu=new z,Ys=new z,Zs=new z,Js=new z,ka=new z,Ks=new z,_u=new z,js=new z,De=class extends ln{constructor(t=new vn,e=new mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){Ks.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],m=s[l];u!==0&&(ka.fromBufferAttribute(m,t),o?Ks.addScaledVector(ka,u):Ks.addScaledVector(ka.sub(e),u))}e.add(Ks)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(s),ji.copy(t.ray).recast(t.near),!($s.containsPoint(ji.origin)===!1&&(ji.intersectSphere($s,gu)===null||ji.origin.distanceToSquared(gu)>(t.far-t.near)**2))&&(mu.copy(s).invert(),ji.copy(t.ray).applyMatrix4(mu),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,m=s.attributes.normal,g=s.groups,_=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,x=g.length;v<x;v++){let f=g[v],p=o[f.materialIndex],A=Math.max(f.start,_.start),b=Math.min(a.count,Math.min(f.start+f.count,_.start+_.count));for(let C=A,N=b;C<N;C+=3){let L=a.getX(C),I=a.getX(C+1),B=a.getX(C+2);r=Qs(this,p,t,n,c,u,m,L,I,B),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=f.materialIndex,e.push(r))}}else{let v=Math.max(0,_.start),x=Math.min(a.count,_.start+_.count);for(let f=v,p=x;f<p;f+=3){let A=a.getX(f),b=a.getX(f+1),C=a.getX(f+2);r=Qs(this,o,t,n,c,u,m,A,b,C),r&&(r.faceIndex=Math.floor(f/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,x=g.length;v<x;v++){let f=g[v],p=o[f.materialIndex],A=Math.max(f.start,_.start),b=Math.min(l.count,Math.min(f.start+f.count,_.start+_.count));for(let C=A,N=b;C<N;C+=3){let L=C,I=C+1,B=C+2;r=Qs(this,p,t,n,c,u,m,L,I,B),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=f.materialIndex,e.push(r))}}else{let v=Math.max(0,_.start),x=Math.min(l.count,_.start+_.count);for(let f=v,p=x;f<p;f+=3){let A=f,b=f+1,C=f+2;r=Qs(this,o,t,n,c,u,m,A,b,C),r&&(r.faceIndex=Math.floor(f/3),e.push(r))}}}};function Jf(i,t,e,n,r,s,o,a){let l;if(t.side===an?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,t.side===Ni,a),l===null)return null;js.copy(a),js.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(js);return c<e.near||c>e.far?null:{distance:c,point:js.clone(),object:i}}function Qs(i,t,e,n,r,s,o,a,l,c){i.getVertexPosition(a,Ys),i.getVertexPosition(l,Zs),i.getVertexPosition(c,Js);let u=Jf(i,t,e,n,Ys,Zs,Js,_u);if(u){let m=new z;ci.getBarycoord(_u,Ys,Zs,Js,m),r&&(u.uv=ci.getInterpolatedAttribute(r,a,l,c,m,new Se)),s&&(u.uv1=ci.getInterpolatedAttribute(s,a,l,c,m,new Se)),o&&(u.normal=ci.getInterpolatedAttribute(o,a,l,c,m,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let g={a,b:l,c,normal:new z,materialIndex:0};ci.getNormal(Ys,Zs,Js,g.normal),u.face=g,u.barycoord=m}return u}var ar=class i extends vn{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],m=[],g=0,_=0;v("z","y","x",-1,-1,n,e,t,o,s,0),v("z","y","x",1,-1,n,e,-t,o,s,1),v("x","z","y",1,1,t,n,e,r,o,2),v("x","z","y",1,-1,t,n,-e,r,o,3),v("x","y","z",1,-1,t,e,n,r,s,4),v("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(m,2));function v(x,f,p,A,b,C,N,L,I,B,ot){let y=C/I,E=N/B,Y=C/2,G=N/2,tt=L/2,lt=I+1,Z=B+1,pt=0,K=0,St=new z;for(let yt=0;yt<Z;yt++){let Et=yt*E-G;for(let Tt=0;Tt<lt;Tt++){let ne=Tt*y-Y;St[x]=ne*A,St[f]=Et*b,St[p]=tt,c.push(St.x,St.y,St.z),St[x]=0,St[f]=0,St[p]=L>0?1:-1,u.push(St.x,St.y,St.z),m.push(Tt/I),m.push(1-yt/B),pt+=1}}for(let yt=0;yt<B;yt++)for(let Et=0;Et<I;Et++){let Tt=g+Et+lt*yt,ne=g+Et+lt*(yt+1),et=g+(Et+1)+lt*(yt+1),ht=g+(Et+1)+lt*yt;l.push(Tt,ne,ht),l.push(ne,et,ht),K+=6}a.addGroup(_,K,ot),_+=K,g+=pt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Hr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function un(i){let t={};for(let e=0;e<i.length;e++){let n=Hr(i[e]);for(let r in n)t[r]=n[r]}return t}function Kf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function hh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var jf={clone:Hr,merge:un},Qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qf,this.fragmentShader=tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hr(t.uniforms),this.uniformsGroups=Kf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},To=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ii=new z,vu=new Se,yu=new Se,_n=class extends To{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ol*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ya*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ol*2*Math.atan(Math.tan(ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z)}getViewSize(t,e){return this.getViewBounds(t,vu,yu),e.subVectors(yu,vu)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ya*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Cr=-90,Rr=1,Vl=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _n(Cr,Rr,t,e);r.layers=this.layers,this.add(r);let s=new _n(Cr,Rr,t,e);s.layers=this.layers,this.add(s);let o=new _n(Cr,Rr,t,e);o.layers=this.layers,this.add(o);let a=new _n(Cr,Rr,t,e);a.layers=this.layers,this.add(a);let l=new _n(Cr,Rr,t,e);l.layers=this.layers,this.add(l);let c=new _n(Cr,Rr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===di)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,m=t.getRenderTarget(),g=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(m,g,_),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Ao=class extends wn{constructor(t,e,n,r,s,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Or,super(t,e,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hl=class extends pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Ao(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ar(5,5,5),s=new Zn({name:"CubemapFromEquirect",uniforms:Hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Di});s.uniforms.tEquirect.value=e;let o=new De(r,s),a=e.minFilter;return e.minFilter===sr&&(e.minFilter=Fn),new Vl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,r){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},Va=new z,ep=new z,np=new he,li=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Va.subVectors(n,e).cross(ep.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Va),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||np.getNormalMatrix(t),r=this.coplanarPoint(Va).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qi=new Vr,to=new z,_s=class{constructor(t=new li,e=new li,n=new li,r=new li,s=new li,o=new li){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=di){let n=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],m=r[6],g=r[7],_=r[8],v=r[9],x=r[10],f=r[11],p=r[12],A=r[13],b=r[14],C=r[15];if(n[0].setComponents(l-s,g-c,f-_,C-p).normalize(),n[1].setComponents(l+s,g+c,f+_,C+p).normalize(),n[2].setComponents(l+o,g+u,f+v,C+A).normalize(),n[3].setComponents(l-o,g-u,f-v,C-A).normalize(),n[4].setComponents(l-a,g-m,f-x,C-b).normalize(),e===di)n[5].setComponents(l+a,g+m,f+x,C+b).normalize();else if(e===vo)n[5].setComponents(a,m,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(t){return Qi.center.set(0,0,0),Qi.radius=.7071067811865476,Qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(to.x=r.normal.x>0?t.max.x:t.min.x,to.y=r.normal.y>0?t.max.y:t.min.y,to.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(to)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function dh(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function ip(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,m=c.byteLength,g=i.createBuffer();i.bindBuffer(l,g),i.bufferData(l,c,u),a.onUploadCallback();let _;if(c instanceof Float32Array)_=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?_=i.HALF_FLOAT:_=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)_=i.SHORT;else if(c instanceof Uint32Array)_=i.UNSIGNED_INT;else if(c instanceof Int32Array)_=i.INT;else if(c instanceof Int8Array)_=i.BYTE;else if(c instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:g,type:_,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:m}}function n(a,l,c){let u=l.array,m=l.updateRanges;if(i.bindBuffer(c,a),m.length===0)i.bufferSubData(c,0,u);else{m.sort((_,v)=>_.start-v.start);let g=0;for(let _=1;_<m.length;_++){let v=m[g],x=m[_];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++g,m[g]=x)}m.length=g+1;for(let _=0,v=m.length;_<v;_++){let x=m[_];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Gr=class i extends vn{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,m=t/a,g=e/l,_=[],v=[],x=[],f=[];for(let p=0;p<u;p++){let A=p*g-o;for(let b=0;b<c;b++){let C=b*m-s;v.push(C,-A,0),x.push(0,0,1),f.push(b/a),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let A=0;A<a;A++){let b=A+c*p,C=A+c*(p+1),N=A+1+c*(p+1),L=A+1+c*p;_.push(b,C,L),_.push(C,N,L)}this.setIndex(_),this.setAttribute("position",new He(v,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},rp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sp=`#ifdef USE_ALPHAHASH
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
#endif`,op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,up=`#ifdef USE_AOMAP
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
#endif`,hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dp=`#ifdef USE_BATCHING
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
#endif`,fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_p=`#ifdef USE_IRIDESCENCE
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
#endif`,vp=`#ifdef USE_BUMPMAP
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ap=`#define PI 3.141592653589793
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
} // validated`,Cp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rp=`vec3 transformedNormal = objectNormal;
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
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Up="gl_FragColor = linearToOutputTexel( gl_FragColor );",Np=`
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
}`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xp=`#ifdef USE_GRADIENTMAP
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
}`,qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zp=`uniform bool receiveShadow;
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
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,em=`PhysicalMaterial material;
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
#endif`,nm=`struct PhysicalMaterial {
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
}`,im=`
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,om=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,am=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fm=`#if defined( USE_POINTS_UV )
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
#endif`,pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_m=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`#ifdef USE_MORPHTARGETS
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
#endif`,xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tm=`#ifdef USE_NORMALMAP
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
#endif`,Am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Om=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hm=`float getShadowMask() {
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
}`,Gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,Xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,$m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rg=`uniform sampler2D t2D;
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`#include <common>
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
}`,ug=`#if DEPTH_PACKING == 3200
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
}`,hg=`#define DISTANCE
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
}`,dg=`#define DISTANCE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`uniform float scale;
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
}`,gg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,vg=`uniform vec3 diffuse;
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
}`,yg=`#define LAMBERT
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
}`,xg=`#define LAMBERT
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
}`,Mg=`#define MATCAP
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
}`,Sg=`#define MATCAP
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
}`,bg=`#define NORMAL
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
}`,wg=`#define NORMAL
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
}`,Eg=`#define PHONG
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
}`,Tg=`#define PHONG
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
}`,Ag=`#define STANDARD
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
}`,Cg=`#define STANDARD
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
}`,Rg=`#define TOON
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
}`,Pg=`#define TOON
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
}`,Ig=`uniform float size;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Dg=`#include <common>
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
}`,Ug=`uniform vec3 color;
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
}`,Ng=`uniform float rotation;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:rp,alphahash_pars_fragment:sp,alphamap_fragment:op,alphamap_pars_fragment:ap,alphatest_fragment:lp,alphatest_pars_fragment:cp,aomap_fragment:up,aomap_pars_fragment:hp,batching_pars_vertex:dp,batching_vertex:fp,begin_vertex:pp,beginnormal_vertex:mp,bsdfs:gp,iridescence_fragment:_p,bumpmap_pars_fragment:vp,clipping_planes_fragment:yp,clipping_planes_pars_fragment:xp,clipping_planes_pars_vertex:Mp,clipping_planes_vertex:Sp,color_fragment:bp,color_pars_fragment:wp,color_pars_vertex:Ep,color_vertex:Tp,common:Ap,cube_uv_reflection_fragment:Cp,defaultnormal_vertex:Rp,displacementmap_pars_vertex:Pp,displacementmap_vertex:Ip,emissivemap_fragment:Lp,emissivemap_pars_fragment:Dp,colorspace_fragment:Up,colorspace_pars_fragment:Np,envmap_fragment:Fp,envmap_common_pars_fragment:Op,envmap_pars_fragment:Bp,envmap_pars_vertex:zp,envmap_physical_pars_fragment:Jp,envmap_vertex:kp,fog_vertex:Vp,fog_pars_vertex:Hp,fog_fragment:Gp,fog_pars_fragment:Wp,gradientmap_pars_fragment:Xp,lightmap_pars_fragment:qp,lights_lambert_fragment:$p,lights_lambert_pars_fragment:Yp,lights_pars_begin:Zp,lights_toon_fragment:Kp,lights_toon_pars_fragment:jp,lights_phong_fragment:Qp,lights_phong_pars_fragment:tm,lights_physical_fragment:em,lights_physical_pars_fragment:nm,lights_fragment_begin:im,lights_fragment_maps:rm,lights_fragment_end:sm,logdepthbuf_fragment:om,logdepthbuf_pars_fragment:am,logdepthbuf_pars_vertex:lm,logdepthbuf_vertex:cm,map_fragment:um,map_pars_fragment:hm,map_particle_fragment:dm,map_particle_pars_fragment:fm,metalnessmap_fragment:pm,metalnessmap_pars_fragment:mm,morphinstance_vertex:gm,morphcolor_vertex:_m,morphnormal_vertex:vm,morphtarget_pars_vertex:ym,morphtarget_vertex:xm,normal_fragment_begin:Mm,normal_fragment_maps:Sm,normal_pars_fragment:bm,normal_pars_vertex:wm,normal_vertex:Em,normalmap_pars_fragment:Tm,clearcoat_normal_fragment_begin:Am,clearcoat_normal_fragment_maps:Cm,clearcoat_pars_fragment:Rm,iridescence_pars_fragment:Pm,opaque_fragment:Im,packing:Lm,premultiplied_alpha_fragment:Dm,project_vertex:Um,dithering_fragment:Nm,dithering_pars_fragment:Fm,roughnessmap_fragment:Om,roughnessmap_pars_fragment:Bm,shadowmap_pars_fragment:zm,shadowmap_pars_vertex:km,shadowmap_vertex:Vm,shadowmask_pars_fragment:Hm,skinbase_vertex:Gm,skinning_pars_vertex:Wm,skinning_vertex:Xm,skinnormal_vertex:qm,specularmap_fragment:$m,specularmap_pars_fragment:Ym,tonemapping_fragment:Zm,tonemapping_pars_fragment:Jm,transmission_fragment:Km,transmission_pars_fragment:jm,uv_pars_fragment:Qm,uv_pars_vertex:tg,uv_vertex:eg,worldpos_vertex:ng,background_vert:ig,background_frag:rg,backgroundCube_vert:sg,backgroundCube_frag:og,cube_vert:ag,cube_frag:lg,depth_vert:cg,depth_frag:ug,distanceRGBA_vert:hg,distanceRGBA_frag:dg,equirect_vert:fg,equirect_frag:pg,linedashed_vert:mg,linedashed_frag:gg,meshbasic_vert:_g,meshbasic_frag:vg,meshlambert_vert:yg,meshlambert_frag:xg,meshmatcap_vert:Mg,meshmatcap_frag:Sg,meshnormal_vert:bg,meshnormal_frag:wg,meshphong_vert:Eg,meshphong_frag:Tg,meshphysical_vert:Ag,meshphysical_frag:Cg,meshtoon_vert:Rg,meshtoon_frag:Pg,points_vert:Ig,points_frag:Lg,shadow_vert:Dg,shadow_frag:Ug,sprite_vert:Ng,sprite_frag:Fg},Ct={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},qn={basic:{uniforms:un([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:un([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new de(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:un([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:un([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:un([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new de(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:un([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:un([Ct.points,Ct.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:un([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:un([Ct.common,Ct.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:un([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:un([Ct.sprite,Ct.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:un([Ct.common,Ct.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:un([Ct.lights,Ct.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};qn.physical={uniforms:un([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var eo={r:0,b:0,g:0},tr=new Yn,Og=new Fe;function Bg(i,t,e,n,r,s,o){let a=new de(0),l=s===!0?0:1,c,u,m=null,g=0,_=null;function v(A){let b=A.isScene===!0?A.background:null;return b&&b.isTexture&&(b=(A.backgroundBlurriness>0?e:t).get(b)),b}function x(A){let b=!1,C=v(A);C===null?p(a,l):C&&C.isColor&&(p(C,1),b=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(A,b){let C=v(b);C&&(C.isCubeTexture||C.mapping===Bo)?(u===void 0&&(u=new De(new ar(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:Hr(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(N,L,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),tr.copy(b.backgroundRotation),tr.x*=-1,tr.y*=-1,tr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Og.makeRotationFromEuler(tr)),u.material.toneMapped=Ce.getTransfer(C.colorSpace)!==Ne,(m!==C||g!==C.version||_!==i.toneMapping)&&(u.material.needsUpdate=!0,m=C,g=C.version,_=i.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new De(new Gr(2,2),new Zn({name:"BackgroundMaterial",uniforms:Hr(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Ce.getTransfer(C.colorSpace)!==Ne,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(m!==C||g!==C.version||_!==i.toneMapping)&&(c.material.needsUpdate=!0,m=C,g=C.version,_=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function p(A,b){A.getRGB(eo,hh(i)),n.buffers.color.setClear(eo.r,eo.g,eo.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),l=b,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,p(a,l)},render:x,addToRenderList:f}}function zg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=g(null),s=r,o=!1;function a(y,E,Y,G,tt){let lt=!1,Z=m(G,Y,E);s!==Z&&(s=Z,c(s.object)),lt=_(y,G,Y,tt),lt&&v(y,G,Y,tt),tt!==null&&t.update(tt,i.ELEMENT_ARRAY_BUFFER),(lt||o)&&(o=!1,C(y,E,Y,G),tt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function m(y,E,Y){let G=Y.wireframe===!0,tt=n[y.id];tt===void 0&&(tt={},n[y.id]=tt);let lt=tt[E.id];lt===void 0&&(lt={},tt[E.id]=lt);let Z=lt[G];return Z===void 0&&(Z=g(l()),lt[G]=Z),Z}function g(y){let E=[],Y=[],G=[];for(let tt=0;tt<e;tt++)E[tt]=0,Y[tt]=0,G[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:Y,attributeDivisors:G,object:y,attributes:{},index:null}}function _(y,E,Y,G){let tt=s.attributes,lt=E.attributes,Z=0,pt=Y.getAttributes();for(let K in pt)if(pt[K].location>=0){let yt=tt[K],Et=lt[K];if(Et===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(Et=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(Et=y.instanceColor)),yt===void 0||yt.attribute!==Et||Et&&yt.data!==Et.data)return!0;Z++}return s.attributesNum!==Z||s.index!==G}function v(y,E,Y,G){let tt={},lt=E.attributes,Z=0,pt=Y.getAttributes();for(let K in pt)if(pt[K].location>=0){let yt=lt[K];yt===void 0&&(K==="instanceMatrix"&&y.instanceMatrix&&(yt=y.instanceMatrix),K==="instanceColor"&&y.instanceColor&&(yt=y.instanceColor));let Et={};Et.attribute=yt,yt&&yt.data&&(Et.data=yt.data),tt[K]=Et,Z++}s.attributes=tt,s.attributesNum=Z,s.index=G}function x(){let y=s.newAttributes;for(let E=0,Y=y.length;E<Y;E++)y[E]=0}function f(y){p(y,0)}function p(y,E){let Y=s.newAttributes,G=s.enabledAttributes,tt=s.attributeDivisors;Y[y]=1,G[y]===0&&(i.enableVertexAttribArray(y),G[y]=1),tt[y]!==E&&(i.vertexAttribDivisor(y,E),tt[y]=E)}function A(){let y=s.newAttributes,E=s.enabledAttributes;for(let Y=0,G=E.length;Y<G;Y++)E[Y]!==y[Y]&&(i.disableVertexAttribArray(Y),E[Y]=0)}function b(y,E,Y,G,tt,lt,Z){Z===!0?i.vertexAttribIPointer(y,E,Y,tt,lt):i.vertexAttribPointer(y,E,Y,G,tt,lt)}function C(y,E,Y,G){x();let tt=G.attributes,lt=Y.getAttributes(),Z=E.defaultAttributeValues;for(let pt in lt){let K=lt[pt];if(K.location>=0){let St=tt[pt];if(St===void 0&&(pt==="instanceMatrix"&&y.instanceMatrix&&(St=y.instanceMatrix),pt==="instanceColor"&&y.instanceColor&&(St=y.instanceColor)),St!==void 0){let yt=St.normalized,Et=St.itemSize,Tt=t.get(St);if(Tt===void 0)continue;let ne=Tt.buffer,et=Tt.type,ht=Tt.bytesPerElement,Lt=et===i.INT||et===i.UNSIGNED_INT||St.gpuType===fc;if(St.isInterleavedBufferAttribute){let _t=St.data,$t=_t.stride,At=St.offset;if(_t.isInstancedInterleavedBuffer){for(let Wt=0;Wt<K.locationSize;Wt++)p(K.location+Wt,_t.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Wt=0;Wt<K.locationSize;Wt++)f(K.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Wt=0;Wt<K.locationSize;Wt++)b(K.location+Wt,Et/K.locationSize,et,yt,$t*ht,(At+Et/K.locationSize*Wt)*ht,Lt)}else{if(St.isInstancedBufferAttribute){for(let _t=0;_t<K.locationSize;_t++)p(K.location+_t,St.meshPerAttribute);y.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let _t=0;_t<K.locationSize;_t++)f(K.location+_t);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let _t=0;_t<K.locationSize;_t++)b(K.location+_t,Et/K.locationSize,et,yt,Et*ht,Et/K.locationSize*_t*ht,Lt)}}else if(Z!==void 0){let yt=Z[pt];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(K.location,yt);break;case 3:i.vertexAttrib3fv(K.location,yt);break;case 4:i.vertexAttrib4fv(K.location,yt);break;default:i.vertexAttrib1fv(K.location,yt)}}}}A()}function N(){B();for(let y in n){let E=n[y];for(let Y in E){let G=E[Y];for(let tt in G)u(G[tt].object),delete G[tt];delete E[Y]}delete n[y]}}function L(y){if(n[y.id]===void 0)return;let E=n[y.id];for(let Y in E){let G=E[Y];for(let tt in G)u(G[tt].object),delete G[tt];delete E[Y]}delete n[y.id]}function I(y){for(let E in n){let Y=n[E];if(Y[y.id]===void 0)continue;let G=Y[y.id];for(let tt in G)u(G[tt].object),delete G[tt];delete Y[y.id]}}function B(){ot(),o=!0,s!==r&&(s=r,c(s.object))}function ot(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:B,resetDefaultState:ot,dispose:N,releaseStatesOfGeometry:L,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:f,disableUnusedAttributes:A}}function kg(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,m){m!==0&&(i.drawArraysInstanced(n,c,u,m),e.update(u,n,m))}function a(c,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,m);let _=0;for(let v=0;v<m;v++)_+=u[v];e.update(_,n,1)}function l(c,u,m,g){if(m===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let v=0;v<c.length;v++)o(c[v],u[v],g[v]);else{_.multiDrawArraysInstancedWEBGL(n,c,0,u,0,g,0,m);let v=0;for(let x=0;x<m;x++)v+=u[x];for(let x=0;x<g.length;x++)e.update(v,n,g[x])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Vg(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(I){return!(I!==On&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let B=I===ws&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==fi&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==hi&&!B)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let m=e.logarithmicDepthBuffer===!0,g=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(g===!0){let I=t.get("EXT_clip_control");I.clipControlEXT(I.LOWER_LEFT_EXT,I.ZERO_TO_ONE_EXT)}let _=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=v>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:m,reverseDepthBuffer:g,maxTextures:_,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:A,maxVaryings:b,maxFragmentUniforms:C,vertexTextures:N,maxSamples:L}}function Hg(i){let t=this,e=null,n=0,r=!1,s=!1,o=new li,a=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,g){let _=m.length!==0||g||n!==0||r;return r=g,n=m.length,_},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,g){e=u(m,g,0)},this.setState=function(m,g,_){let v=m.clippingPlanes,x=m.clipIntersection,f=m.clipShadows,p=i.get(m);if(!r||v===null||v.length===0||s&&!f)s?u(null):c();else{let A=s?0:n,b=A*4,C=p.clippingState||null;l.value=C,C=u(v,g,b,_);for(let N=0;N!==b;++N)C[N]=e[N];p.clippingState=C,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(m,g,_,v){let x=m!==null?m.length:0,f=null;if(x!==0){if(f=l.value,v!==!0||f===null){let p=_+x*4,A=g.matrixWorldInverse;a.getNormalMatrix(A),(f===null||f.length<p)&&(f=new Float32Array(p));for(let b=0,C=_;b!==x;++b,C+=4)o.copy(m[b]).applyMatrix4(A,a),o.normal.toArray(f,C),f[C+3]=o.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}function Gg(i){let t=new WeakMap;function e(o,a){return a===ol?o.mapping=Or:a===al&&(o.mapping=Br),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ol||a===al)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Hl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var Wr=class extends To{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ir=4,xu=[.125,.215,.35,.446,.526,.582],rr=20,Ha=new Wr,Mu=new de,Ga=null,Wa=0,Xa=0,qa=!1,nr=(1+Math.sqrt(5))/2,Pr=1/nr,Su=[new z(-nr,Pr,0),new z(nr,Pr,0),new z(-Pr,0,nr),new z(Pr,0,nr),new z(0,nr,-Pr),new z(0,nr,Pr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Xr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100){Ga=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel(),qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ga,Wa,Xa),this._renderer.xr.enabled=qa,t.scissorTest=!1,no(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Or||t.mapping===Br?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ga=this._renderer.getRenderTarget(),Wa=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel(),qa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:ws,format:On,colorSpace:zi,depthBuffer:!1},r=bu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bu(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wg(s)),this._blurMaterial=Xg(s,t,e)}return r}_compileMaterial(t){let e=new De(this._lodPlanes[0],t);this._renderer.compile(e,Ha)}_sceneToCubeUV(t,e,n,r){let a=new _n(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,m=u.autoClear,g=u.toneMapping;u.getClearColor(Mu),u.toneMapping=Ui,u.autoClear=!1;let _=new mi({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),v=new De(new ar,_),x=!1,f=t.background;f?f.isColor&&(_.color.copy(f),t.background=null,x=!0):(_.color.copy(Mu),x=!0);for(let p=0;p<6;p++){let A=p%3;A===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):A===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let b=this._cubeSize;no(r,A*b,p>2?b:0,b,b),u.setRenderTarget(r),x&&u.render(v,a),u.render(t,a)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=g,u.autoClear=m,t.background=f}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===Or||t.mapping===Br;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wu());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new De(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;no(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ha)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Su[(r-s-1)%Su.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,m=new De(this._lodPlanes[r],c),g=c.uniforms,_=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*_):2*Math.PI/(2*rr-1),x=s/v,f=isFinite(s)?1+Math.floor(u*x):rr;f>rr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${rr}`);let p=[],A=0;for(let I=0;I<rr;++I){let B=I/x,ot=Math.exp(-B*B/2);p.push(ot),I===0?A+=ot:I<f&&(A+=2*ot)}for(let I=0;I<p.length;I++)p[I]=p[I]/A;g.envMap.value=t.texture,g.samples.value=f,g.weights.value=p,g.latitudinal.value=o==="latitudinal",a&&(g.poleAxis.value=a);let{_lodMax:b}=this;g.dTheta.value=v,g.mipInt.value=b-n;let C=this._sizeLods[r],N=3*C*(r>b-Ir?r-b+Ir:0),L=4*(this._cubeSize-C);no(e,N,L,3*C,2*C),l.setRenderTarget(e),l.render(m,Ha)}};function Wg(i){let t=[],e=[],n=[],r=i,s=i-Ir+1+xu.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>i-Ir?l=xu[o-i+Ir-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,m=1+c,g=[u,u,m,u,m,m,u,u,m,m,u,m],_=6,v=6,x=3,f=2,p=1,A=new Float32Array(x*v*_),b=new Float32Array(f*v*_),C=new Float32Array(p*v*_);for(let L=0;L<_;L++){let I=L%3*2/3-1,B=L>2?0:-1,ot=[I,B,0,I+2/3,B,0,I+2/3,B+1,0,I,B,0,I+2/3,B+1,0,I,B+1,0];A.set(ot,x*v*L),b.set(g,f*v*L);let y=[L,L,L,L,L,L];C.set(y,p*v*L)}let N=new vn;N.setAttribute("position",new hn(A,x)),N.setAttribute("uv",new hn(b,f)),N.setAttribute("faceIndex",new hn(C,p)),t.push(N),r>Ir&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function bu(i,t,e){let n=new pi(i,t,e);return n.texture.mapping=Bo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function no(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function Xg(i,t,e){let n=new Float32Array(rr),r=new z(0,1,0);return new Zn({name:"SphericalGaussianBlur",defines:{n:rr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:xc(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function wu(){return new Zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xc(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Eu(){return new Zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function xc(){return`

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
	`}function qg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ol||l===al,u=l===Or||l===Br;if(c||u){let m=t.get(a),g=m!==void 0?m.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==g)return e===null&&(e=new Xr(i)),m=c?e.fromEquirectangular(a,m):e.fromCubemap(a,m),m.texture.pmremVersion=a.pmremVersion,t.set(a,m),m.texture;if(m!==void 0)return m.texture;{let _=a.image;return c&&_&&_.height>0||u&&_&&r(_)?(e===null&&(e=new Xr(i)),m=c?e.fromEquirectangular(a):e.fromCubemap(a),m.texture.pmremVersion=a.pmremVersion,t.set(a,m),a.addEventListener("dispose",s),m.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function $g(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&fo("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Yg(i,t,e,n){let r={},s=new WeakMap;function o(m){let g=m.target;g.index!==null&&t.remove(g.index);for(let v in g.attributes)t.remove(g.attributes[v]);for(let v in g.morphAttributes){let x=g.morphAttributes[v];for(let f=0,p=x.length;f<p;f++)t.remove(x[f])}g.removeEventListener("dispose",o),delete r[g.id];let _=s.get(g);_&&(t.remove(_),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function a(m,g){return r[g.id]===!0||(g.addEventListener("dispose",o),r[g.id]=!0,e.memory.geometries++),g}function l(m){let g=m.attributes;for(let v in g)t.update(g[v],i.ARRAY_BUFFER);let _=m.morphAttributes;for(let v in _){let x=_[v];for(let f=0,p=x.length;f<p;f++)t.update(x[f],i.ARRAY_BUFFER)}}function c(m){let g=[],_=m.index,v=m.attributes.position,x=0;if(_!==null){let A=_.array;x=_.version;for(let b=0,C=A.length;b<C;b+=3){let N=A[b+0],L=A[b+1],I=A[b+2];g.push(N,L,L,I,I,N)}}else if(v!==void 0){let A=v.array;x=v.version;for(let b=0,C=A.length/3-1;b<C;b+=3){let N=b+0,L=b+1,I=b+2;g.push(N,L,L,I,I,N)}}else return;let f=new(ch(g)?Eo:wo)(g,1);f.version=x;let p=s.get(m);p&&t.remove(p),s.set(m,f)}function u(m){let g=s.get(m);if(g){let _=m.index;_!==null&&g.version<_.version&&c(m)}else c(m);return s.get(m)}return{get:a,update:l,getWireframeAttribute:u}}function Zg(i,t,e){let n;function r(g){n=g}let s,o;function a(g){s=g.type,o=g.bytesPerElement}function l(g,_){i.drawElements(n,_,s,g*o),e.update(_,n,1)}function c(g,_,v){v!==0&&(i.drawElementsInstanced(n,_,s,g*o,v),e.update(_,n,v))}function u(g,_,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,_,0,s,g,0,v);let f=0;for(let p=0;p<v;p++)f+=_[p];e.update(f,n,1)}function m(g,_,v,x){if(v===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<g.length;p++)c(g[p]/o,_[p],x[p]);else{f.multiDrawElementsInstancedWEBGL(n,_,0,s,g,0,x,0,v);let p=0;for(let A=0;A<v;A++)p+=_[A];for(let A=0;A<x.length;A++)e.update(p,n,x[A])}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=m}function Jg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Kg(i,t,e){let n=new WeakMap,r=new Pe;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=u!==void 0?u.length:0,g=n.get(a);if(g===void 0||g.count!==m){let ot=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",ot)};g!==void 0&&g.texture.dispose();let _=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],b=0;_===!0&&(b=1),v===!0&&(b=2),x===!0&&(b=3);let C=a.attributes.position.count*b,N=1;C>t.maxTextureSize&&(N=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let L=new Float32Array(C*N*4*m),I=new Mo(L,C,N,m);I.type=hi,I.needsUpdate=!0;let B=b*4;for(let y=0;y<m;y++){let E=f[y],Y=p[y],G=A[y],tt=C*N*4*y;for(let lt=0;lt<E.count;lt++){let Z=lt*B;_===!0&&(r.fromBufferAttribute(E,lt),L[tt+Z+0]=r.x,L[tt+Z+1]=r.y,L[tt+Z+2]=r.z,L[tt+Z+3]=0),v===!0&&(r.fromBufferAttribute(Y,lt),L[tt+Z+4]=r.x,L[tt+Z+5]=r.y,L[tt+Z+6]=r.z,L[tt+Z+7]=0),x===!0&&(r.fromBufferAttribute(G,lt),L[tt+Z+8]=r.x,L[tt+Z+9]=r.y,L[tt+Z+10]=r.z,L[tt+Z+11]=G.itemSize===4?r.w:1)}}g={count:m,texture:I,size:new Se(C,N)},n.set(a,g),a.addEventListener("dispose",ot)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let _=0;for(let x=0;x<c.length;x++)_+=c[x];let v=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:s}}function jg(i,t,e,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,m=t.get(l,u);if(r.get(m)!==c&&(t.update(m),r.set(m,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let g=l.skeleton;r.get(g)!==c&&(g.update(),r.set(g,c))}return m}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var Co=class extends wn{constructor(t,e,n,r,s,o,a,l,c,u=Dr){if(u!==Dr&&u!==kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Dr&&(n=or),n===void 0&&u===kr&&(n=zr),super(null,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Pn,this.minFilter=l!==void 0?l:Pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},fh=new wn,Tu=new Co(1,1),ph=new Mo,mh=new kl,gh=new Ao,Au=[],Cu=[],Ru=new Float32Array(16),Pu=new Float32Array(9),Iu=new Float32Array(4);function Yr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Au[r];if(s===void 0&&(s=new Float32Array(r),Au[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ko(i,t){let e=Cu[t];e===void 0&&(e=new Int32Array(t),Cu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function t0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function e0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function n0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function i0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if($e(e,n))return;Iu.set(n),i.uniformMatrix2fv(this.addr,!1,Iu),Ye(e,n)}}function r0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if($e(e,n))return;Pu.set(n),i.uniformMatrix3fv(this.addr,!1,Pu),Ye(e,n)}}function s0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if($e(e,n))return;Ru.set(n),i.uniformMatrix4fv(this.addr,!1,Ru),Ye(e,n)}}function o0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function a0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function l0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function c0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function u0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function h0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function d0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function f0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function p0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Tu.compareFunction=lh,s=Tu):s=fh,e.setTexture2D(t||s,r)}function m0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||mh,r)}function g0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||gh,r)}function _0(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||ph,r)}function v0(i){switch(i){case 5126:return Qg;case 35664:return t0;case 35665:return e0;case 35666:return n0;case 35674:return i0;case 35675:return r0;case 35676:return s0;case 5124:case 35670:return o0;case 35667:case 35671:return a0;case 35668:case 35672:return l0;case 35669:case 35673:return c0;case 5125:return u0;case 36294:return h0;case 36295:return d0;case 36296:return f0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return _0}}function y0(i,t){i.uniform1fv(this.addr,t)}function x0(i,t){let e=Yr(t,this.size,2);i.uniform2fv(this.addr,e)}function M0(i,t){let e=Yr(t,this.size,3);i.uniform3fv(this.addr,e)}function S0(i,t){let e=Yr(t,this.size,4);i.uniform4fv(this.addr,e)}function b0(i,t){let e=Yr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function w0(i,t){let e=Yr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function E0(i,t){let e=Yr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function T0(i,t){i.uniform1iv(this.addr,t)}function A0(i,t){i.uniform2iv(this.addr,t)}function C0(i,t){i.uniform3iv(this.addr,t)}function R0(i,t){i.uniform4iv(this.addr,t)}function P0(i,t){i.uniform1uiv(this.addr,t)}function I0(i,t){i.uniform2uiv(this.addr,t)}function L0(i,t){i.uniform3uiv(this.addr,t)}function D0(i,t){i.uniform4uiv(this.addr,t)}function U0(i,t,e){let n=this.cache,r=t.length,s=ko(e,r);$e(n,s)||(i.uniform1iv(this.addr,s),Ye(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||fh,s[o])}function N0(i,t,e){let n=this.cache,r=t.length,s=ko(e,r);$e(n,s)||(i.uniform1iv(this.addr,s),Ye(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||mh,s[o])}function F0(i,t,e){let n=this.cache,r=t.length,s=ko(e,r);$e(n,s)||(i.uniform1iv(this.addr,s),Ye(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||gh,s[o])}function O0(i,t,e){let n=this.cache,r=t.length,s=ko(e,r);$e(n,s)||(i.uniform1iv(this.addr,s),Ye(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||ph,s[o])}function B0(i){switch(i){case 5126:return y0;case 35664:return x0;case 35665:return M0;case 35666:return S0;case 35674:return b0;case 35675:return w0;case 35676:return E0;case 5124:case 35670:return T0;case 35667:case 35671:return A0;case 35668:case 35672:return C0;case 35669:case 35673:return R0;case 5125:return P0;case 36294:return I0;case 36295:return L0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return U0;case 35679:case 36299:case 36307:return N0;case 35680:case 36300:case 36308:case 36293:return F0;case 36289:case 36303:case 36311:case 36292:return O0}}var Gl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=v0(e.type)}},Wl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=B0(e.type)}},Xl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],n)}}},$a=/(\w+)(\])?(\[|\.)?/g;function Lu(i,t){i.seq.push(t),i.map[t.id]=t}function z0(i,t,e){let n=i.name,r=n.length;for($a.lastIndex=0;;){let s=$a.exec(n),o=$a.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Lu(e,c===void 0?new Gl(a,i,t):new Wl(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new Xl(a),Lu(e,m)),e=m}}}var Nr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);z0(s,o,this)}}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};function Du(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var k0=37297,V0=0;function H0(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function G0(i){let t=Ce.getPrimaries(Ce.workingColorSpace),e=Ce.getPrimaries(i),n;switch(t===e?n="":t===_o&&e===go?n="LinearDisplayP3ToLinearSRGB":t===go&&e===_o&&(n="LinearSRGBToLinearDisplayP3"),i){case zi:case zo:return[n,"LinearTransferOETF"];case Cn:case yc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Uu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+H0(i.getShaderSource(t),o)}else return r}function W0(i,t){let e=G0(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function X0(i,t){let e;switch(t){case gf:e="Linear";break;case _f:e="Reinhard";break;case vf:e="Cineon";break;case dc:e="ACESFilmic";break;case xf:e="AgX";break;case Mf:e="Neutral";break;case yf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var io=new z;function q0(){Ce.getLuminanceCoefficients(io);let i=io.x.toFixed(4),t=io.y.toFixed(4),e=io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ps).join(`
`)}function Y0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Z0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ps(i){return i!==""}function Nu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var J0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(i){return i.replace(J0,j0)}var K0=new Map;function j0(i,t){let e=ue[t];if(e===void 0){let n=K0.get(t);if(n!==void 0)e=ue[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ql(e)}var Q0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(i){return i.replace(Q0,t_)}function t_(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Bu(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function e_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Yd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ai&&(t="SHADOWMAP_TYPE_VSM"),t}function n_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Or:case Br:t="ENVMAP_TYPE_CUBE";break;case Bo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function i_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Br&&(t="ENVMAP_MODE_REFRACTION"),t}function r_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Zu:t="ENVMAP_BLENDING_MULTIPLY";break;case pf:t="ENVMAP_BLENDING_MIX";break;case mf:t="ENVMAP_BLENDING_ADD";break}return t}function s_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function o_(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=e_(e),c=n_(e),u=i_(e),m=r_(e),g=s_(e),_=$0(e),v=Y0(s),x=r.createProgram(),f,p,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(ps).join(`
`),f.length>0&&(f+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(ps).join(`
`),p.length>0&&(p+=`
`)):(f=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ps).join(`
`),p=[Bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+m:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?ue.tonemapping_pars_fragment:"",e.toneMapping!==Ui?X0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,W0("linearToOutputTexel",e.outputColorSpace),q0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ps).join(`
`)),o=ql(o),o=Nu(o,e),o=Fu(o,e),a=ql(a),a=Nu(a,e),a=Fu(a,e),o=Ou(o),a=Ou(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,f=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",e.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=A+f+o,C=A+p+a,N=Du(r,r.VERTEX_SHADER,b),L=Du(r,r.FRAGMENT_SHADER,C);r.attachShader(x,N),r.attachShader(x,L),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function I(E){if(i.debug.checkShaderErrors){let Y=r.getProgramInfoLog(x).trim(),G=r.getShaderInfoLog(N).trim(),tt=r.getShaderInfoLog(L).trim(),lt=!0,Z=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(lt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,N,L);else{let pt=Uu(r,N,"vertex"),K=Uu(r,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+Y+`
`+pt+`
`+K)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(G===""||tt==="")&&(Z=!1);Z&&(E.diagnostics={runnable:lt,programLog:Y,vertexShader:{log:G,prefix:f},fragmentShader:{log:tt,prefix:p}})}r.deleteShader(N),r.deleteShader(L),B=new Nr(r,x),ot=Z0(r,x)}let B;this.getUniforms=function(){return B===void 0&&I(this),B};let ot;this.getAttributes=function(){return ot===void 0&&I(this),ot};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(x,k0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=V0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=N,this.fragmentShader=L,this}var a_=0,$l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Yl(t),e.set(t,n)),n}},Yl=class{constructor(t){this.id=a_++,this.code=t,this.usedTimes=0}};function l_(i,t,e,n,r,s,o){let a=new bo,l=new $l,c=new Set,u=[],m=r.logarithmicDepthBuffer,g=r.reverseDepthBuffer,_=r.vertexTextures,v=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,E,Y,G,tt){let lt=G.fog,Z=tt.geometry,pt=y.isMeshStandardMaterial?G.environment:null,K=(y.isMeshStandardMaterial?e:t).get(y.envMap||pt),St=K&&K.mapping===Bo?K.image.height:null,yt=x[y.type];y.precision!==null&&(v=r.getMaxPrecision(y.precision),v!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",v,"instead."));let Et=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Tt=Et!==void 0?Et.length:0,ne=0;Z.morphAttributes.position!==void 0&&(ne=1),Z.morphAttributes.normal!==void 0&&(ne=2),Z.morphAttributes.color!==void 0&&(ne=3);let et,ht,Lt,_t;if(yt){let nn=qn[yt];et=nn.vertexShader,ht=nn.fragmentShader}else et=y.vertexShader,ht=y.fragmentShader,l.update(y),Lt=l.getVertexShaderID(y),_t=l.getFragmentShaderID(y);let $t=i.getRenderTarget(),At=tt.isInstancedMesh===!0,Wt=tt.isBatchedMesh===!0,ae=!!y.map,Yt=!!y.matcap,U=!!K,fe=!!y.aoMap,Zt=!!y.lightMap,re=!!y.bumpMap,Jt=!!y.normalMap,te=!!y.displacementMap,jt=!!y.emissiveMap,R=!!y.metalnessMap,M=!!y.roughnessMap,X=y.anisotropy>0,it=y.clearcoat>0,nt=y.dispersion>0,at=y.iridescence>0,Mt=y.sheen>0,mt=y.transmission>0,wt=X&&!!y.anisotropyMap,Qt=it&&!!y.clearcoatMap,gt=it&&!!y.clearcoatNormalMap,Pt=it&&!!y.clearcoatRoughnessMap,oe=at&&!!y.iridescenceMap,ee=at&&!!y.iridescenceThicknessMap,It=Mt&&!!y.sheenColorMap,me=Mt&&!!y.sheenRoughnessMap,zt=!!y.specularMap,xe=!!y.specularColorMap,F=!!y.specularIntensityMap,Nt=mt&&!!y.transmissionMap,Q=mt&&!!y.thicknessMap,ut=!!y.gradientMap,Dt=!!y.alphaMap,Ft=y.alphaTest>0,ge=!!y.alphaHash,Oe=!!y.extensions,Ze=Ui;y.toneMapped&&($t===null||$t.isXRRenderTarget===!0)&&(Ze=i.toneMapping);let _e={shaderID:yt,shaderType:y.type,shaderName:y.name,vertexShader:et,fragmentShader:ht,defines:y.defines,customVertexShaderID:Lt,customFragmentShaderID:_t,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:v,batching:Wt,batchingColor:Wt&&tt._colorsTexture!==null,instancing:At,instancingColor:At&&tt.instanceColor!==null,instancingMorph:At&&tt.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:$t===null?i.outputColorSpace:$t.isXRRenderTarget===!0?$t.texture.colorSpace:zi,alphaToCoverage:!!y.alphaToCoverage,map:ae,matcap:Yt,envMap:U,envMapMode:U&&K.mapping,envMapCubeUVHeight:St,aoMap:fe,lightMap:Zt,bumpMap:re,normalMap:Jt,displacementMap:_&&te,emissiveMap:jt,normalMapObjectSpace:Jt&&y.normalMapType===Ef,normalMapTangentSpace:Jt&&y.normalMapType===ah,metalnessMap:R,roughnessMap:M,anisotropy:X,anisotropyMap:wt,clearcoat:it,clearcoatMap:Qt,clearcoatNormalMap:gt,clearcoatRoughnessMap:Pt,dispersion:nt,iridescence:at,iridescenceMap:oe,iridescenceThicknessMap:ee,sheen:Mt,sheenColorMap:It,sheenRoughnessMap:me,specularMap:zt,specularColorMap:xe,specularIntensityMap:F,transmission:mt,transmissionMap:Nt,thicknessMap:Q,gradientMap:ut,opaque:y.transparent===!1&&y.blending===Lr&&y.alphaToCoverage===!1,alphaMap:Dt,alphaTest:Ft,alphaHash:ge,combine:y.combine,mapUv:ae&&f(y.map.channel),aoMapUv:fe&&f(y.aoMap.channel),lightMapUv:Zt&&f(y.lightMap.channel),bumpMapUv:re&&f(y.bumpMap.channel),normalMapUv:Jt&&f(y.normalMap.channel),displacementMapUv:te&&f(y.displacementMap.channel),emissiveMapUv:jt&&f(y.emissiveMap.channel),metalnessMapUv:R&&f(y.metalnessMap.channel),roughnessMapUv:M&&f(y.roughnessMap.channel),anisotropyMapUv:wt&&f(y.anisotropyMap.channel),clearcoatMapUv:Qt&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:gt&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&f(y.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:It&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:me&&f(y.sheenRoughnessMap.channel),specularMapUv:zt&&f(y.specularMap.channel),specularColorMapUv:xe&&f(y.specularColorMap.channel),specularIntensityMapUv:F&&f(y.specularIntensityMap.channel),transmissionMapUv:Nt&&f(y.transmissionMap.channel),thicknessMapUv:Q&&f(y.thicknessMap.channel),alphaMapUv:Dt&&f(y.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Jt||X),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:tt.isPoints===!0&&!!Z.attributes.uv&&(ae||Dt),fog:!!lt,useFog:y.fog===!0,fogExp2:!!lt&&lt.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:g,skinning:tt.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:ne,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&Y.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ze,decodeVideoTexture:ae&&y.map.isVideoTexture===!0&&Ce.getTransfer(y.map.colorSpace)===Ne,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Rn,flipSided:y.side===an,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Oe&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&y.extensions.multiDraw===!0||Wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function A(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let Y in y.defines)E.push(Y),E.push(y.defines[Y]);return y.isRawShaderMaterial===!1&&(b(E,y),C(E,y),E.push(i.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function b(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function C(y,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.alphaToCoverage&&a.enable(20),y.push(a.mask)}function N(y){let E=x[y.type],Y;if(E){let G=qn[E];Y=jf.clone(G.uniforms)}else Y=y.uniforms;return Y}function L(y,E){let Y;for(let G=0,tt=u.length;G<tt;G++){let lt=u[G];if(lt.cacheKey===E){Y=lt,++Y.usedTimes;break}}return Y===void 0&&(Y=new o_(i,E,y,s),u.push(Y)),Y}function I(y){if(--y.usedTimes===0){let E=u.indexOf(y);u[E]=u[u.length-1],u.pop(),y.destroy()}}function B(y){l.remove(y)}function ot(){l.dispose()}return{getParameters:p,getProgramCacheKey:A,getUniforms:N,acquireProgram:L,releaseProgram:I,releaseShaderCache:B,programs:u,dispose:ot}}function c_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function u_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function zu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ku(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(m,g,_,v,x,f){let p=i[t];return p===void 0?(p={id:m.id,object:m,geometry:g,material:_,groupOrder:v,renderOrder:m.renderOrder,z:x,group:f},i[t]=p):(p.id=m.id,p.object=m,p.geometry=g,p.material=_,p.groupOrder=v,p.renderOrder=m.renderOrder,p.z=x,p.group=f),t++,p}function a(m,g,_,v,x,f){let p=o(m,g,_,v,x,f);_.transmission>0?n.push(p):_.transparent===!0?r.push(p):e.push(p)}function l(m,g,_,v,x,f){let p=o(m,g,_,v,x,f);_.transmission>0?n.unshift(p):_.transparent===!0?r.unshift(p):e.unshift(p)}function c(m,g){e.length>1&&e.sort(m||u_),n.length>1&&n.sort(g||zu),r.length>1&&r.sort(g||zu)}function u(){for(let m=t,g=i.length;m<g;m++){let _=i[m];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function h_(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new ku,i.set(n,[o])):r>=s.length?(o=new ku,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function d_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new de};break;case"SpotLight":e={position:new z,direction:new z,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new de,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new de,groundColor:new de};break;case"RectAreaLight":e={color:new de,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function f_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var p_=0;function m_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function g_(i){let t=new d_,e=f_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let r=new z,s=new Fe,o=new Fe;function a(c){let u=0,m=0,g=0;for(let ot=0;ot<9;ot++)n.probe[ot].set(0,0,0);let _=0,v=0,x=0,f=0,p=0,A=0,b=0,C=0,N=0,L=0,I=0;c.sort(m_);for(let ot=0,y=c.length;ot<y;ot++){let E=c[ot],Y=E.color,G=E.intensity,tt=E.distance,lt=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=Y.r*G,m+=Y.g*G,g+=Y.b*G;else if(E.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(E.sh.coefficients[Z],G);I++}else if(E.isDirectionalLight){let Z=t.get(E);if(Z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let pt=E.shadow,K=e.get(E);K.shadowIntensity=pt.intensity,K.shadowBias=pt.bias,K.shadowNormalBias=pt.normalBias,K.shadowRadius=pt.radius,K.shadowMapSize=pt.mapSize,n.directionalShadow[_]=K,n.directionalShadowMap[_]=lt,n.directionalShadowMatrix[_]=E.shadow.matrix,A++}n.directional[_]=Z,_++}else if(E.isSpotLight){let Z=t.get(E);Z.position.setFromMatrixPosition(E.matrixWorld),Z.color.copy(Y).multiplyScalar(G),Z.distance=tt,Z.coneCos=Math.cos(E.angle),Z.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),Z.decay=E.decay,n.spot[x]=Z;let pt=E.shadow;if(E.map&&(n.spotLightMap[N]=E.map,N++,pt.updateMatrices(E),E.castShadow&&L++),n.spotLightMatrix[x]=pt.matrix,E.castShadow){let K=e.get(E);K.shadowIntensity=pt.intensity,K.shadowBias=pt.bias,K.shadowNormalBias=pt.normalBias,K.shadowRadius=pt.radius,K.shadowMapSize=pt.mapSize,n.spotShadow[x]=K,n.spotShadowMap[x]=lt,C++}x++}else if(E.isRectAreaLight){let Z=t.get(E);Z.color.copy(Y).multiplyScalar(G),Z.halfWidth.set(E.width*.5,0,0),Z.halfHeight.set(0,E.height*.5,0),n.rectArea[f]=Z,f++}else if(E.isPointLight){let Z=t.get(E);if(Z.color.copy(E.color).multiplyScalar(E.intensity),Z.distance=E.distance,Z.decay=E.decay,E.castShadow){let pt=E.shadow,K=e.get(E);K.shadowIntensity=pt.intensity,K.shadowBias=pt.bias,K.shadowNormalBias=pt.normalBias,K.shadowRadius=pt.radius,K.shadowMapSize=pt.mapSize,K.shadowCameraNear=pt.camera.near,K.shadowCameraFar=pt.camera.far,n.pointShadow[v]=K,n.pointShadowMap[v]=lt,n.pointShadowMatrix[v]=E.shadow.matrix,b++}n.point[v]=Z,v++}else if(E.isHemisphereLight){let Z=t.get(E);Z.skyColor.copy(E.color).multiplyScalar(G),Z.groundColor.copy(E.groundColor).multiplyScalar(G),n.hemi[p]=Z,p++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=m,n.ambient[2]=g;let B=n.hash;(B.directionalLength!==_||B.pointLength!==v||B.spotLength!==x||B.rectAreaLength!==f||B.hemiLength!==p||B.numDirectionalShadows!==A||B.numPointShadows!==b||B.numSpotShadows!==C||B.numSpotMaps!==N||B.numLightProbes!==I)&&(n.directional.length=_,n.spot.length=x,n.rectArea.length=f,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=C,n.spotShadowMap.length=C,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=C+N-L,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=I,B.directionalLength=_,B.pointLength=v,B.spotLength=x,B.rectAreaLength=f,B.hemiLength=p,B.numDirectionalShadows=A,B.numPointShadows=b,B.numSpotShadows=C,B.numSpotMaps=N,B.numLightProbes=I,n.version=p_++)}function l(c,u){let m=0,g=0,_=0,v=0,x=0,f=u.matrixWorldInverse;for(let p=0,A=c.length;p<A;p++){let b=c[p];if(b.isDirectionalLight){let C=n.directional[m];C.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(f),m++}else if(b.isSpotLight){let C=n.spot[_];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(f),C.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(f),_++}else if(b.isRectAreaLight){let C=n.rectArea[v];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(f),o.identity(),s.copy(b.matrixWorld),s.premultiply(f),o.extractRotation(s),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let C=n.point[g];C.position.setFromMatrixPosition(b.matrixWorld),C.position.applyMatrix4(f),g++}else if(b.isHemisphereLight){let C=n.hemi[x];C.direction.setFromMatrixPosition(b.matrixWorld),C.direction.transformDirection(f),x++}}}return{setup:a,setupView:l,state:n}}function Vu(i){let t=new g_(i),e=[],n=[];function r(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function __(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new Vu(i),t.set(r,[a])):s>=o.length?(a=new Vu(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Zl=class extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jl=class extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},v_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y_=`uniform sampler2D shadow_pass;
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
}`;function x_(i,t,e){let n=new _s,r=new Se,s=new Se,o=new Pe,a=new Zl({depthPacking:wf}),l=new Jl,c={},u=e.maxTextureSize,m={[Ni]:an,[an]:Ni,[Rn]:Rn},g=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:v_,fragmentShader:y_}),_=g.clone();_.defines.HORIZONTAL_PASS=1;let v=new vn;v.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new De(v,g),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yu;let p=this.type;this.render=function(L,I,B){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||L.length===0)return;let ot=i.getRenderTarget(),y=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Di),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let G=p!==ai&&this.type===ai,tt=p===ai&&this.type!==ai;for(let lt=0,Z=L.length;lt<Z;lt++){let pt=L[lt],K=pt.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",pt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;r.copy(K.mapSize);let St=K.getFrameExtents();if(r.multiply(St),s.copy(K.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/St.x),r.x=s.x*St.x,K.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/St.y),r.y=s.y*St.y,K.mapSize.y=s.y)),K.map===null||G===!0||tt===!0){let Et=this.type!==ai?{minFilter:Pn,magFilter:Pn}:{};K.map!==null&&K.map.dispose(),K.map=new pi(r.x,r.y,Et),K.map.texture.name=pt.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();let yt=K.getViewportCount();for(let Et=0;Et<yt;Et++){let Tt=K.getViewport(Et);o.set(s.x*Tt.x,s.y*Tt.y,s.x*Tt.z,s.y*Tt.w),Y.viewport(o),K.updateMatrices(pt,Et),n=K.getFrustum(),C(I,B,K.camera,pt,this.type)}K.isPointLightShadow!==!0&&this.type===ai&&A(K,B),K.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(ot,y,E)};function A(L,I){let B=t.update(x);g.defines.VSM_SAMPLES!==L.blurSamples&&(g.defines.VSM_SAMPLES=L.blurSamples,_.defines.VSM_SAMPLES=L.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new pi(r.x,r.y)),g.uniforms.shadow_pass.value=L.map.texture,g.uniforms.resolution.value=L.mapSize,g.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(I,null,B,g,x,null),_.uniforms.shadow_pass.value=L.mapPass.texture,_.uniforms.resolution.value=L.mapSize,_.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(I,null,B,_,x,null)}function b(L,I,B,ot){let y=null,E=B.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(E!==void 0)y=E;else if(y=B.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let Y=y.uuid,G=I.uuid,tt=c[Y];tt===void 0&&(tt={},c[Y]=tt);let lt=tt[G];lt===void 0&&(lt=y.clone(),tt[G]=lt,I.addEventListener("dispose",N)),y=lt}if(y.visible=I.visible,y.wireframe=I.wireframe,ot===ai?y.side=I.shadowSide!==null?I.shadowSide:I.side:y.side=I.shadowSide!==null?I.shadowSide:m[I.side],y.alphaMap=I.alphaMap,y.alphaTest=I.alphaTest,y.map=I.map,y.clipShadows=I.clipShadows,y.clippingPlanes=I.clippingPlanes,y.clipIntersection=I.clipIntersection,y.displacementMap=I.displacementMap,y.displacementScale=I.displacementScale,y.displacementBias=I.displacementBias,y.wireframeLinewidth=I.wireframeLinewidth,y.linewidth=I.linewidth,B.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let Y=i.properties.get(y);Y.light=B}return y}function C(L,I,B,ot,y){if(L.visible===!1)return;if(L.layers.test(I.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&y===ai)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,L.matrixWorld);let G=t.update(L),tt=L.material;if(Array.isArray(tt)){let lt=G.groups;for(let Z=0,pt=lt.length;Z<pt;Z++){let K=lt[Z],St=tt[K.materialIndex];if(St&&St.visible){let yt=b(L,St,ot,y);L.onBeforeShadow(i,L,I,B,G,yt,K),i.renderBufferDirect(B,null,G,yt,L,K),L.onAfterShadow(i,L,I,B,G,yt,K)}}}else if(tt.visible){let lt=b(L,tt,ot,y);L.onBeforeShadow(i,L,I,B,G,lt,null),i.renderBufferDirect(B,null,G,lt,L,null),L.onAfterShadow(i,L,I,B,G,lt,null)}}let Y=L.children;for(let G=0,tt=Y.length;G<tt;G++)C(Y[G],I,B,ot,y)}function N(L){L.target.removeEventListener("dispose",N);for(let B in c){let ot=c[B],y=L.target.uuid;y in ot&&(ot[y].dispose(),delete ot[y])}}}var M_={[Qa]:tl,[el]:rl,[nl]:sl,[Fr]:il,[tl]:Qa,[rl]:el,[sl]:nl,[il]:Fr};function S_(i){function t(){let F=!1,Nt=new Pe,Q=null,ut=new Pe(0,0,0,0);return{setMask:function(Dt){Q!==Dt&&!F&&(i.colorMask(Dt,Dt,Dt,Dt),Q=Dt)},setLocked:function(Dt){F=Dt},setClear:function(Dt,Ft,ge,Oe,Ze){Ze===!0&&(Dt*=Oe,Ft*=Oe,ge*=Oe),Nt.set(Dt,Ft,ge,Oe),ut.equals(Nt)===!1&&(i.clearColor(Dt,Ft,ge,Oe),ut.copy(Nt))},reset:function(){F=!1,Q=null,ut.set(-1,0,0,0)}}}function e(){let F=!1,Nt=!1,Q=null,ut=null,Dt=null;return{setReversed:function(Ft){Nt=Ft},setTest:function(Ft){Ft?Lt(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(Ft){Q!==Ft&&!F&&(i.depthMask(Ft),Q=Ft)},setFunc:function(Ft){if(Nt&&(Ft=M_[Ft]),ut!==Ft){switch(Ft){case Qa:i.depthFunc(i.NEVER);break;case tl:i.depthFunc(i.ALWAYS);break;case el:i.depthFunc(i.LESS);break;case Fr:i.depthFunc(i.LEQUAL);break;case nl:i.depthFunc(i.EQUAL);break;case il:i.depthFunc(i.GEQUAL);break;case rl:i.depthFunc(i.GREATER);break;case sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ut=Ft}},setLocked:function(Ft){F=Ft},setClear:function(Ft){Dt!==Ft&&(i.clearDepth(Ft),Dt=Ft)},reset:function(){F=!1,Q=null,ut=null,Dt=null}}}function n(){let F=!1,Nt=null,Q=null,ut=null,Dt=null,Ft=null,ge=null,Oe=null,Ze=null;return{setTest:function(_e){F||(_e?Lt(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(_e){Nt!==_e&&!F&&(i.stencilMask(_e),Nt=_e)},setFunc:function(_e,nn,Tn){(Q!==_e||ut!==nn||Dt!==Tn)&&(i.stencilFunc(_e,nn,Tn),Q=_e,ut=nn,Dt=Tn)},setOp:function(_e,nn,Tn){(Ft!==_e||ge!==nn||Oe!==Tn)&&(i.stencilOp(_e,nn,Tn),Ft=_e,ge=nn,Oe=Tn)},setLocked:function(_e){F=_e},setClear:function(_e){Ze!==_e&&(i.clearStencil(_e),Ze=_e)},reset:function(){F=!1,Nt=null,Q=null,ut=null,Dt=null,Ft=null,ge=null,Oe=null,Ze=null}}}let r=new t,s=new e,o=new n,a=new WeakMap,l=new WeakMap,c={},u={},m=new WeakMap,g=[],_=null,v=!1,x=null,f=null,p=null,A=null,b=null,C=null,N=null,L=new de(0,0,0),I=0,B=!1,ot=null,y=null,E=null,Y=null,G=null,tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),lt=!1,Z=0,pt=i.getParameter(i.VERSION);pt.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(pt)[1]),lt=Z>=1):pt.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(pt)[1]),lt=Z>=2);let K=null,St={},yt=i.getParameter(i.SCISSOR_BOX),Et=i.getParameter(i.VIEWPORT),Tt=new Pe().fromArray(yt),ne=new Pe().fromArray(Et);function et(F,Nt,Q,ut){let Dt=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(F,Ft),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<Q;ge++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(Nt,0,i.RGBA,1,1,ut,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(Nt+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return Ft}let ht={};ht[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),ht[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ht[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ht[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Lt(i.DEPTH_TEST),s.setFunc(Fr),Zt(!1),re($c),Lt(i.CULL_FACE),U(Di);function Lt(F){c[F]!==!0&&(i.enable(F),c[F]=!0)}function _t(F){c[F]!==!1&&(i.disable(F),c[F]=!1)}function $t(F,Nt){return u[F]!==Nt?(i.bindFramebuffer(F,Nt),u[F]=Nt,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Nt),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Nt),!0):!1}function At(F,Nt){let Q=g,ut=!1;if(F){Q=m.get(Nt),Q===void 0&&(Q=[],m.set(Nt,Q));let Dt=F.textures;if(Q.length!==Dt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,ge=Dt.length;Ft<ge;Ft++)Q[Ft]=i.COLOR_ATTACHMENT0+Ft;Q.length=Dt.length,ut=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,ut=!0);ut&&i.drawBuffers(Q)}function Wt(F){return _!==F?(i.useProgram(F),_=F,!0):!1}let ae={[ir]:i.FUNC_ADD,[Jd]:i.FUNC_SUBTRACT,[Kd]:i.FUNC_REVERSE_SUBTRACT};ae[jd]=i.MIN,ae[Qd]=i.MAX;let Yt={[tf]:i.ZERO,[ef]:i.ONE,[nf]:i.SRC_COLOR,[Ka]:i.SRC_ALPHA,[cf]:i.SRC_ALPHA_SATURATE,[af]:i.DST_COLOR,[sf]:i.DST_ALPHA,[rf]:i.ONE_MINUS_SRC_COLOR,[ja]:i.ONE_MINUS_SRC_ALPHA,[lf]:i.ONE_MINUS_DST_COLOR,[of]:i.ONE_MINUS_DST_ALPHA,[uf]:i.CONSTANT_COLOR,[hf]:i.ONE_MINUS_CONSTANT_COLOR,[df]:i.CONSTANT_ALPHA,[ff]:i.ONE_MINUS_CONSTANT_ALPHA};function U(F,Nt,Q,ut,Dt,Ft,ge,Oe,Ze,_e){if(F===Di){v===!0&&(_t(i.BLEND),v=!1);return}if(v===!1&&(Lt(i.BLEND),v=!0),F!==Zd){if(F!==x||_e!==B){if((f!==ir||b!==ir)&&(i.blendEquation(i.FUNC_ADD),f=ir,b=ir),_e)switch(F){case Lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yc:i.blendFunc(i.ONE,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}p=null,A=null,C=null,N=null,L.set(0,0,0),I=0,x=F,B=_e}return}Dt=Dt||Nt,Ft=Ft||Q,ge=ge||ut,(Nt!==f||Dt!==b)&&(i.blendEquationSeparate(ae[Nt],ae[Dt]),f=Nt,b=Dt),(Q!==p||ut!==A||Ft!==C||ge!==N)&&(i.blendFuncSeparate(Yt[Q],Yt[ut],Yt[Ft],Yt[ge]),p=Q,A=ut,C=Ft,N=ge),(Oe.equals(L)===!1||Ze!==I)&&(i.blendColor(Oe.r,Oe.g,Oe.b,Ze),L.copy(Oe),I=Ze),x=F,B=!1}function fe(F,Nt){F.side===Rn?_t(i.CULL_FACE):Lt(i.CULL_FACE);let Q=F.side===an;Nt&&(Q=!Q),Zt(Q),F.blending===Lr&&F.transparent===!1?U(Di):U(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),s.setFunc(F.depthFunc),s.setTest(F.depthTest),s.setMask(F.depthWrite),r.setMask(F.colorWrite);let ut=F.stencilWrite;o.setTest(ut),ut&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),te(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Lt(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(F){ot!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),ot=F)}function re(F){F!==qd?(Lt(i.CULL_FACE),F!==y&&(F===$c?i.cullFace(i.BACK):F===$d?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),y=F}function Jt(F){F!==E&&(lt&&i.lineWidth(F),E=F)}function te(F,Nt,Q){F?(Lt(i.POLYGON_OFFSET_FILL),(Y!==Nt||G!==Q)&&(i.polygonOffset(Nt,Q),Y=Nt,G=Q)):_t(i.POLYGON_OFFSET_FILL)}function jt(F){F?Lt(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function R(F){F===void 0&&(F=i.TEXTURE0+tt-1),K!==F&&(i.activeTexture(F),K=F)}function M(F,Nt,Q){Q===void 0&&(K===null?Q=i.TEXTURE0+tt-1:Q=K);let ut=St[Q];ut===void 0&&(ut={type:void 0,texture:void 0},St[Q]=ut),(ut.type!==F||ut.texture!==Nt)&&(K!==Q&&(i.activeTexture(Q),K=Q),i.bindTexture(F,Nt||ht[F]),ut.type=F,ut.texture=Nt)}function X(){let F=St[K];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function it(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Mt(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Qt(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function oe(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ee(F){Tt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Tt.copy(F))}function It(F){ne.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ne.copy(F))}function me(F,Nt){let Q=l.get(Nt);Q===void 0&&(Q=new WeakMap,l.set(Nt,Q));let ut=Q.get(F);ut===void 0&&(ut=i.getUniformBlockIndex(Nt,F.name),Q.set(F,ut))}function zt(F,Nt){let ut=l.get(Nt).get(F);a.get(Nt)!==ut&&(i.uniformBlockBinding(Nt,ut,F.__bindingPointIndex),a.set(Nt,ut))}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},K=null,St={},u={},m=new WeakMap,g=[],_=null,v=!1,x=null,f=null,p=null,A=null,b=null,C=null,N=null,L=new de(0,0,0),I=0,B=!1,ot=null,y=null,E=null,Y=null,G=null,Tt.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:Lt,disable:_t,bindFramebuffer:$t,drawBuffers:At,useProgram:Wt,setBlending:U,setMaterial:fe,setFlipSided:Zt,setCullFace:re,setLineWidth:Jt,setPolygonOffset:te,setScissorTest:jt,activeTexture:R,bindTexture:M,unbindTexture:X,compressedTexImage2D:it,compressedTexImage3D:nt,texImage2D:Pt,texImage3D:oe,updateUBOMapping:me,uniformBlockBinding:zt,texStorage2D:Qt,texStorage3D:gt,texSubImage2D:at,texSubImage3D:Mt,compressedTexSubImage2D:mt,compressedTexSubImage3D:wt,scissor:ee,viewport:It,reset:xe}}function Hu(i,t,e,n){let r=b_(n);switch(e){case th:return i*t;case nh:return i*t;case ih:return i*t*2;case rh:return i*t/r.components*r.byteLength;case gc:return i*t/r.components*r.byteLength;case sh:return i*t*2/r.components*r.byteLength;case _c:return i*t*2/r.components*r.byteLength;case eh:return i*t*3/r.components*r.byteLength;case On:return i*t*4/r.components*r.byteLength;case vc:return i*t*4/r.components*r.byteLength;case ao:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case co:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:case fl:return Math.max(i,16)*Math.max(t,8)/4;case ul:case dl:return Math.max(i,8)*Math.max(t,8)/2;case pl:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ho:case Il:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*16;case oh:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ul:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function b_(i){switch(i){case fi:case Ku:return{byteLength:1,components:1};case gs:case ju:case ws:return{byteLength:2,components:1};case pc:case mc:return{byteLength:2,components:4};case or:case fc:case hi:return{byteLength:4,components:1};case Qu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function w_(i,t,e,n,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,u=new WeakMap,m,g=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,M){return _?new OffscreenCanvas(R,M):yo("canvas")}function x(R,M,X){let it=1,nt=jt(R);if((nt.width>X||nt.height>X)&&(it=X/Math.max(nt.width,nt.height)),it<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let at=Math.floor(it*nt.width),Mt=Math.floor(it*nt.height);m===void 0&&(m=v(at,Mt));let mt=M?v(at,Mt):m;return mt.width=at,mt.height=Mt,mt.getContext("2d").drawImage(R,0,0,at,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+at+"x"+Mt+")."),mt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),R;return R}function f(R){return R.generateMipmaps&&R.minFilter!==Pn&&R.minFilter!==Fn}function p(R){i.generateMipmap(R)}function A(R,M,X,it,nt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let at=M;if(M===i.RED&&(X===i.FLOAT&&(at=i.R32F),X===i.HALF_FLOAT&&(at=i.R16F),X===i.UNSIGNED_BYTE&&(at=i.R8)),M===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(at=i.R8UI),X===i.UNSIGNED_SHORT&&(at=i.R16UI),X===i.UNSIGNED_INT&&(at=i.R32UI),X===i.BYTE&&(at=i.R8I),X===i.SHORT&&(at=i.R16I),X===i.INT&&(at=i.R32I)),M===i.RG&&(X===i.FLOAT&&(at=i.RG32F),X===i.HALF_FLOAT&&(at=i.RG16F),X===i.UNSIGNED_BYTE&&(at=i.RG8)),M===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(at=i.RG8UI),X===i.UNSIGNED_SHORT&&(at=i.RG16UI),X===i.UNSIGNED_INT&&(at=i.RG32UI),X===i.BYTE&&(at=i.RG8I),X===i.SHORT&&(at=i.RG16I),X===i.INT&&(at=i.RG32I)),M===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(at=i.RGB8UI),X===i.UNSIGNED_SHORT&&(at=i.RGB16UI),X===i.UNSIGNED_INT&&(at=i.RGB32UI),X===i.BYTE&&(at=i.RGB8I),X===i.SHORT&&(at=i.RGB16I),X===i.INT&&(at=i.RGB32I)),M===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),X===i.UNSIGNED_INT&&(at=i.RGBA32UI),X===i.BYTE&&(at=i.RGBA8I),X===i.SHORT&&(at=i.RGBA16I),X===i.INT&&(at=i.RGBA32I)),M===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),M===i.RGBA){let Mt=nt?mo:Ce.getTransfer(it);X===i.FLOAT&&(at=i.RGBA32F),X===i.HALF_FLOAT&&(at=i.RGBA16F),X===i.UNSIGNED_BYTE&&(at=Mt===Ne?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function b(R,M){let X;return R?M===null||M===or||M===zr?X=i.DEPTH24_STENCIL8:M===hi?X=i.DEPTH32F_STENCIL8:M===gs&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===or||M===zr?X=i.DEPTH_COMPONENT24:M===hi?X=i.DEPTH_COMPONENT32F:M===gs&&(X=i.DEPTH_COMPONENT16),X}function C(R,M){return f(R)===!0||R.isFramebufferTexture&&R.minFilter!==Pn&&R.minFilter!==Fn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function N(R){let M=R.target;M.removeEventListener("dispose",N),I(M),M.isVideoTexture&&u.delete(M)}function L(R){let M=R.target;M.removeEventListener("dispose",L),ot(M)}function I(R){let M=n.get(R);if(M.__webglInit===void 0)return;let X=R.source,it=g.get(X);if(it){let nt=it[M.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&B(R),Object.keys(it).length===0&&g.delete(X)}n.remove(R)}function B(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let X=R.source,it=g.get(X);delete it[M.__cacheKey],o.memory.textures--}function ot(R){let M=n.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(M.__webglFramebuffer[it]))for(let nt=0;nt<M.__webglFramebuffer[it].length;nt++)i.deleteFramebuffer(M.__webglFramebuffer[it][nt]);else i.deleteFramebuffer(M.__webglFramebuffer[it]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[it])}else{if(Array.isArray(M.__webglFramebuffer))for(let it=0;it<M.__webglFramebuffer.length;it++)i.deleteFramebuffer(M.__webglFramebuffer[it]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let it=0;it<M.__webglColorRenderbuffer.length;it++)M.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[it]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let X=R.textures;for(let it=0,nt=X.length;it<nt;it++){let at=n.get(X[it]);at.__webglTexture&&(i.deleteTexture(at.__webglTexture),o.memory.textures--),n.remove(X[it])}n.remove(R)}let y=0;function E(){y=0}function Y(){let R=y;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),y+=1,R}function G(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function tt(R,M){let X=n.get(R);if(R.isVideoTexture&&Jt(R),R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){let it=R.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(X,R,M);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+M)}function lt(R,M){let X=n.get(R);if(R.version>0&&X.__version!==R.version){ne(X,R,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+M)}function Z(R,M){let X=n.get(R);if(R.version>0&&X.__version!==R.version){ne(X,R,M);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+M)}function pt(R,M){let X=n.get(R);if(R.version>0&&X.__version!==R.version){et(X,R,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+M)}let K={[ll]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[cl]:i.MIRRORED_REPEAT},St={[Pn]:i.NEAREST,[Sf]:i.NEAREST_MIPMAP_NEAREST,[Os]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[_a]:i.LINEAR_MIPMAP_NEAREST,[sr]:i.LINEAR_MIPMAP_LINEAR},yt={[Tf]:i.NEVER,[Lf]:i.ALWAYS,[Af]:i.LESS,[lh]:i.LEQUAL,[Cf]:i.EQUAL,[If]:i.GEQUAL,[Rf]:i.GREATER,[Pf]:i.NOTEQUAL};function Et(R,M){if(M.type===hi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Fn||M.magFilter===_a||M.magFilter===Os||M.magFilter===sr||M.minFilter===Fn||M.minFilter===_a||M.minFilter===Os||M.minFilter===sr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,K[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,K[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,K[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,St[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,St[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,yt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Pn||M.minFilter!==Os&&M.minFilter!==sr||M.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Tt(R,M){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",N));let it=M.source,nt=g.get(it);nt===void 0&&(nt={},g.set(it,nt));let at=G(M);if(at!==R.__cacheKey){nt[at]===void 0&&(nt[at]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),nt[at].usedTimes++;let Mt=nt[R.__cacheKey];Mt!==void 0&&(nt[R.__cacheKey].usedTimes--,Mt.usedTimes===0&&B(M)),R.__cacheKey=at,R.__webglTexture=nt[at].texture}return X}function ne(R,M,X){let it=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(it=i.TEXTURE_3D);let nt=Tt(R,M),at=M.source;e.bindTexture(it,R.__webglTexture,i.TEXTURE0+X);let Mt=n.get(at);if(at.version!==Mt.__version||nt===!0){e.activeTexture(i.TEXTURE0+X);let mt=Ce.getPrimaries(Ce.workingColorSpace),wt=M.colorSpace===Li?null:Ce.getPrimaries(M.colorSpace),Qt=M.colorSpace===Li||mt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let gt=x(M.image,!1,r.maxTextureSize);gt=te(M,gt);let Pt=s.convert(M.format,M.colorSpace),oe=s.convert(M.type),ee=A(M.internalFormat,Pt,oe,M.colorSpace,M.isVideoTexture);Et(it,M);let It,me=M.mipmaps,zt=M.isVideoTexture!==!0,xe=Mt.__version===void 0||nt===!0,F=at.dataReady,Nt=C(M,gt);if(M.isDepthTexture)ee=b(M.format===kr,M.type),xe&&(zt?e.texStorage2D(i.TEXTURE_2D,1,ee,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,ee,gt.width,gt.height,0,Pt,oe,null));else if(M.isDataTexture)if(me.length>0){zt&&xe&&e.texStorage2D(i.TEXTURE_2D,Nt,ee,me[0].width,me[0].height);for(let Q=0,ut=me.length;Q<ut;Q++)It=me[Q],zt?F&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,It.width,It.height,Pt,oe,It.data):e.texImage2D(i.TEXTURE_2D,Q,ee,It.width,It.height,0,Pt,oe,It.data);M.generateMipmaps=!1}else zt?(xe&&e.texStorage2D(i.TEXTURE_2D,Nt,ee,gt.width,gt.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt.width,gt.height,Pt,oe,gt.data)):e.texImage2D(i.TEXTURE_2D,0,ee,gt.width,gt.height,0,Pt,oe,gt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){zt&&xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,ee,me[0].width,me[0].height,gt.depth);for(let Q=0,ut=me.length;Q<ut;Q++)if(It=me[Q],M.format!==On)if(Pt!==null)if(zt){if(F)if(M.layerUpdates.size>0){let Dt=Hu(It.width,It.height,M.format,M.type);for(let Ft of M.layerUpdates){let ge=It.data.subarray(Ft*Dt/It.data.BYTES_PER_ELEMENT,(Ft+1)*Dt/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,Ft,It.width,It.height,1,Pt,ge,0,0)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,It.width,It.height,gt.depth,Pt,It.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,ee,It.width,It.height,gt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,It.width,It.height,gt.depth,Pt,oe,It.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,ee,It.width,It.height,gt.depth,0,Pt,oe,It.data)}else{zt&&xe&&e.texStorage2D(i.TEXTURE_2D,Nt,ee,me[0].width,me[0].height);for(let Q=0,ut=me.length;Q<ut;Q++)It=me[Q],M.format!==On?Pt!==null?zt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,It.width,It.height,Pt,It.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,ee,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?F&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,It.width,It.height,Pt,oe,It.data):e.texImage2D(i.TEXTURE_2D,Q,ee,It.width,It.height,0,Pt,oe,It.data)}else if(M.isDataArrayTexture)if(zt){if(xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,ee,gt.width,gt.height,gt.depth),F)if(M.layerUpdates.size>0){let Q=Hu(gt.width,gt.height,M.format,M.type);for(let ut of M.layerUpdates){let Dt=gt.data.subarray(ut*Q/gt.data.BYTES_PER_ELEMENT,(ut+1)*Q/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ut,gt.width,gt.height,1,Pt,oe,Dt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Pt,oe,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,gt.width,gt.height,gt.depth,0,Pt,oe,gt.data);else if(M.isData3DTexture)zt?(xe&&e.texStorage3D(i.TEXTURE_3D,Nt,ee,gt.width,gt.height,gt.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Pt,oe,gt.data)):e.texImage3D(i.TEXTURE_3D,0,ee,gt.width,gt.height,gt.depth,0,Pt,oe,gt.data);else if(M.isFramebufferTexture){if(xe)if(zt)e.texStorage2D(i.TEXTURE_2D,Nt,ee,gt.width,gt.height);else{let Q=gt.width,ut=gt.height;for(let Dt=0;Dt<Nt;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,ee,Q,ut,0,Pt,oe,null),Q>>=1,ut>>=1}}else if(me.length>0){if(zt&&xe){let Q=jt(me[0]);e.texStorage2D(i.TEXTURE_2D,Nt,ee,Q.width,Q.height)}for(let Q=0,ut=me.length;Q<ut;Q++)It=me[Q],zt?F&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Pt,oe,It):e.texImage2D(i.TEXTURE_2D,Q,ee,Pt,oe,It);M.generateMipmaps=!1}else if(zt){if(xe){let Q=jt(gt);e.texStorage2D(i.TEXTURE_2D,Nt,ee,Q.width,Q.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,oe,gt)}else e.texImage2D(i.TEXTURE_2D,0,ee,Pt,oe,gt);f(M)&&p(it),Mt.__version=at.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function et(R,M,X){if(M.image.length!==6)return;let it=Tt(R,M),nt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+X);let at=n.get(nt);if(nt.version!==at.__version||it===!0){e.activeTexture(i.TEXTURE0+X);let Mt=Ce.getPrimaries(Ce.workingColorSpace),mt=M.colorSpace===Li?null:Ce.getPrimaries(M.colorSpace),wt=M.colorSpace===Li||Mt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let Qt=M.isCompressedTexture||M.image[0].isCompressedTexture,gt=M.image[0]&&M.image[0].isDataTexture,Pt=[];for(let ut=0;ut<6;ut++)!Qt&&!gt?Pt[ut]=x(M.image[ut],!0,r.maxCubemapSize):Pt[ut]=gt?M.image[ut].image:M.image[ut],Pt[ut]=te(M,Pt[ut]);let oe=Pt[0],ee=s.convert(M.format,M.colorSpace),It=s.convert(M.type),me=A(M.internalFormat,ee,It,M.colorSpace),zt=M.isVideoTexture!==!0,xe=at.__version===void 0||it===!0,F=nt.dataReady,Nt=C(M,oe);Et(i.TEXTURE_CUBE_MAP,M);let Q;if(Qt){zt&&xe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,me,oe.width,oe.height);for(let ut=0;ut<6;ut++){Q=Pt[ut].mipmaps;for(let Dt=0;Dt<Q.length;Dt++){let Ft=Q[Dt];M.format!==On?ee!==null?zt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Dt,0,0,Ft.width,Ft.height,ee,Ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Dt,me,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Dt,0,0,Ft.width,Ft.height,ee,It,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Dt,me,Ft.width,Ft.height,0,ee,It,Ft.data)}}}else{if(Q=M.mipmaps,zt&&xe){Q.length>0&&Nt++;let ut=jt(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,me,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(gt){zt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Pt[ut].width,Pt[ut].height,ee,It,Pt[ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,me,Pt[ut].width,Pt[ut].height,0,ee,It,Pt[ut].data);for(let Dt=0;Dt<Q.length;Dt++){let ge=Q[Dt].image[ut].image;zt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Dt+1,0,0,ge.width,ge.height,ee,It,ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Dt+1,me,ge.width,ge.height,0,ee,It,ge.data)}}else{zt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,ee,It,Pt[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,me,ee,It,Pt[ut]);for(let Dt=0;Dt<Q.length;Dt++){let Ft=Q[Dt];zt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Dt+1,0,0,ee,It,Ft.image[ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Dt+1,me,ee,It,Ft.image[ut])}}}f(M)&&p(i.TEXTURE_CUBE_MAP),at.__version=nt.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ht(R,M,X,it,nt,at){let Mt=s.convert(X.format,X.colorSpace),mt=s.convert(X.type),wt=A(X.internalFormat,Mt,mt,X.colorSpace);if(!n.get(M).__hasExternalTextures){let gt=Math.max(1,M.width>>at),Pt=Math.max(1,M.height>>at);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,at,wt,gt,Pt,M.depth,0,Mt,mt,null):e.texImage2D(nt,at,wt,gt,Pt,0,Mt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),re(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,nt,n.get(X).__webglTexture,0,Zt(M)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,nt,n.get(X).__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(R,M,X){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let it=M.depthTexture,nt=it&&it.isDepthTexture?it.type:null,at=b(M.stencilBuffer,nt),Mt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=Zt(M);re(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,at,M.width,M.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,at,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,at,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,R)}else{let it=M.textures;for(let nt=0;nt<it.length;nt++){let at=it[nt],Mt=s.convert(at.format,at.colorSpace),mt=s.convert(at.type),wt=A(at.internalFormat,Mt,mt,at.colorSpace),Qt=Zt(M);X&&re(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,wt,M.width,M.height):re(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt,wt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,wt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),tt(M.depthTexture,0);let it=n.get(M.depthTexture).__webglTexture,nt=Zt(M);if(M.depthTexture.format===Dr)re(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(M.depthTexture.format===kr)re(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function $t(R){let M=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let it=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),it){let nt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,it.removeEventListener("dispose",nt)};it.addEventListener("dispose",nt),M.__depthDisposeCallback=nt}M.__boundDepthTexture=it}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");_t(M.__webglFramebuffer,R)}else if(X){M.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[it]),M.__webglDepthbuffer[it]===void 0)M.__webglDepthbuffer[it]=i.createRenderbuffer(),Lt(M.__webglDepthbuffer[it],R,!1);else{let nt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=M.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,at)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Lt(M.__webglDepthbuffer,R,!1);else{let it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(R,M,X){let it=n.get(R);M!==void 0&&ht(it.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&$t(R)}function Wt(R){let M=R.texture,X=n.get(R),it=n.get(M);R.addEventListener("dispose",L);let nt=R.textures,at=R.isWebGLCubeRenderTarget===!0,Mt=nt.length>1;if(Mt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=M.version,o.memory.textures++),at){X.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer[mt]=[];for(let wt=0;wt<M.mipmaps.length;wt++)X.__webglFramebuffer[mt][wt]=i.createFramebuffer()}else X.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer=[];for(let mt=0;mt<M.mipmaps.length;mt++)X.__webglFramebuffer[mt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let mt=0,wt=nt.length;mt<wt;mt++){let Qt=n.get(nt[mt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&re(R)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let mt=0;mt<nt.length;mt++){let wt=nt[mt];X.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[mt]);let Qt=s.convert(wt.format,wt.colorSpace),gt=s.convert(wt.type),Pt=A(wt.internalFormat,Qt,gt,wt.colorSpace,R.isXRRenderTarget===!0),oe=Zt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Pt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,X.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(X.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),Et(i.TEXTURE_CUBE_MAP,M);for(let mt=0;mt<6;mt++)if(M.mipmaps&&M.mipmaps.length>0)for(let wt=0;wt<M.mipmaps.length;wt++)ht(X.__webglFramebuffer[mt][wt],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,wt);else ht(X.__webglFramebuffer[mt],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);f(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let mt=0,wt=nt.length;mt<wt;mt++){let Qt=nt[mt],gt=n.get(Qt);e.bindTexture(i.TEXTURE_2D,gt.__webglTexture),Et(i.TEXTURE_2D,Qt),ht(X.__webglFramebuffer,R,Qt,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),f(Qt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(mt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,it.__webglTexture),Et(mt,M),M.mipmaps&&M.mipmaps.length>0)for(let wt=0;wt<M.mipmaps.length;wt++)ht(X.__webglFramebuffer[wt],R,M,i.COLOR_ATTACHMENT0,mt,wt);else ht(X.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,mt,0);f(M)&&p(mt),e.unbindTexture()}R.depthBuffer&&$t(R)}function ae(R){let M=R.textures;for(let X=0,it=M.length;X<it;X++){let nt=M[X];if(f(nt)){let at=R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Mt=n.get(nt).__webglTexture;e.bindTexture(at,Mt),p(at),e.unbindTexture()}}}let Yt=[],U=[];function fe(R){if(R.samples>0){if(re(R)===!1){let M=R.textures,X=R.width,it=R.height,nt=i.COLOR_BUFFER_BIT,at=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(R),mt=M.length>1;if(mt)for(let wt=0;wt<M.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let wt=0;wt<M.length;wt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[wt]);let Qt=n.get(M[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,X,it,0,0,X,it,nt,i.NEAREST),l===!0&&(Yt.length=0,U.length=0,Yt.push(i.COLOR_ATTACHMENT0+wt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Yt.push(at),U.push(at),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Yt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let wt=0;wt<M.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[wt]);let Qt=n.get(M[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Zt(R){return Math.min(r.maxSamples,R.samples)}function re(R){let M=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Jt(R){let M=o.render.frame;u.get(R)!==M&&(u.set(R,M),R.update())}function te(R,M){let X=R.colorSpace,it=R.format,nt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==zi&&X!==Li&&(Ce.getTransfer(X)===Ne?(it!==On||nt!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),M}function jt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=E,this.setTexture2D=tt,this.setTexture2DArray=lt,this.setTexture3D=Z,this.setTextureCube=pt,this.rebindTextures=At,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=ht,this.useMultisampledRTT=re}function E_(i,t){function e(n,r=Li){let s,o=Ce.getTransfer(r);if(n===fi)return i.UNSIGNED_BYTE;if(n===pc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ku)return i.BYTE;if(n===ju)return i.SHORT;if(n===gs)return i.UNSIGNED_SHORT;if(n===fc)return i.INT;if(n===or)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===ws)return i.HALF_FLOAT;if(n===th)return i.ALPHA;if(n===eh)return i.RGB;if(n===On)return i.RGBA;if(n===nh)return i.LUMINANCE;if(n===ih)return i.LUMINANCE_ALPHA;if(n===Dr)return i.DEPTH_COMPONENT;if(n===kr)return i.DEPTH_STENCIL;if(n===rh)return i.RED;if(n===gc)return i.RED_INTEGER;if(n===sh)return i.RG;if(n===_c)return i.RG_INTEGER;if(n===vc)return i.RGBA_INTEGER;if(n===ao||n===lo||n===co||n===uo)if(o===Ne)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ao)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ao)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===co)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ul||n===hl||n===dl||n===fl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ul)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pl||n===ml||n===gl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===pl||n===ml)return o===Ne?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===gl)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===_l||n===vl||n===yl||n===xl||n===Ml||n===Sl||n===bl||n===wl||n===El||n===Tl||n===Al||n===Cl||n===Rl||n===Pl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===_l)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vl)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ml)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sl)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bl)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wl)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===El)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tl)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Al)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cl)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return o===Ne?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ho||n===Il||n===Ll)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===ho)return o===Ne?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Il)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ll)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oh||n===Dl||n===Ul||n===Nl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ho)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ul)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Kl=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},$n=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},T_={type:"move"},ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let f=e.getJointPose(x,n),p=this._getHandJoint(c,x);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let u=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],g=u.position.distanceTo(m.position),_=.02,v=.005;c.inputState.pinching&&g>_+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&g<=_-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(T_)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},A_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C_=`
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

}`,jl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let r=new wn,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Zn({vertexShader:A_,fragmentShader:C_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new Gr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ql=class extends Fi{constructor(t,e){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,m=null,g=null,_=null,v=null,x=new jl,f=e.getContextAttributes(),p=null,A=null,b=[],C=[],N=new Se,L=null,I=new _n;I.layers.enable(1),I.viewport=new Pe;let B=new _n;B.layers.enable(2),B.viewport=new Pe;let ot=[I,B],y=new Kl;y.layers.enable(1),y.layers.enable(2);let E=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let ht=b[et];return ht===void 0&&(ht=new ms,b[et]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(et){let ht=b[et];return ht===void 0&&(ht=new ms,b[et]=ht),ht.getGripSpace()},this.getHand=function(et){let ht=b[et];return ht===void 0&&(ht=new ms,b[et]=ht),ht.getHandSpace()};function G(et){let ht=C.indexOf(et.inputSource);if(ht===-1)return;let Lt=b[ht];Lt!==void 0&&(Lt.update(et.inputSource,et.frame,c||o),Lt.dispatchEvent({type:et.type,data:et.inputSource}))}function tt(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",tt),r.removeEventListener("inputsourceschange",lt);for(let et=0;et<b.length;et++){let ht=C[et];ht!==null&&(C[et]=null,b[et].disconnect(ht))}E=null,Y=null,x.reset(),t.setRenderTarget(p),_=null,g=null,m=null,r=null,A=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){s=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return g!==null?g:_},this.getBinding=function(){return m},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(et){if(r=et,r!==null){if(p=t.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",tt),r.addEventListener("inputsourceschange",lt),f.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(N),r.renderState.layers===void 0){let ht={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};_=new XRWebGLLayer(r,e,ht),r.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),A=new pi(_.framebufferWidth,_.framebufferHeight,{format:On,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil})}else{let ht=null,Lt=null,_t=null;f.depth&&(_t=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=f.stencil?kr:Dr,Lt=f.stencil?zr:or);let $t={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:s};m=new XRWebGLBinding(r,e),g=m.createProjectionLayer($t),r.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),A=new pi(g.textureWidth,g.textureHeight,{format:On,type:fi,depthTexture:new Co(g.textureWidth,g.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function lt(et){for(let ht=0;ht<et.removed.length;ht++){let Lt=et.removed[ht],_t=C.indexOf(Lt);_t>=0&&(C[_t]=null,b[_t].disconnect(Lt))}for(let ht=0;ht<et.added.length;ht++){let Lt=et.added[ht],_t=C.indexOf(Lt);if(_t===-1){for(let At=0;At<b.length;At++)if(At>=C.length){C.push(Lt),_t=At;break}else if(C[At]===null){C[At]=Lt,_t=At;break}if(_t===-1)break}let $t=b[_t];$t&&$t.connect(Lt)}}let Z=new z,pt=new z;function K(et,ht,Lt){Z.setFromMatrixPosition(ht.matrixWorld),pt.setFromMatrixPosition(Lt.matrixWorld);let _t=Z.distanceTo(pt),$t=ht.projectionMatrix.elements,At=Lt.projectionMatrix.elements,Wt=$t[14]/($t[10]-1),ae=$t[14]/($t[10]+1),Yt=($t[9]+1)/$t[5],U=($t[9]-1)/$t[5],fe=($t[8]-1)/$t[0],Zt=(At[8]+1)/At[0],re=Wt*fe,Jt=Wt*Zt,te=_t/(-fe+Zt),jt=te*-fe;if(ht.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(jt),et.translateZ(te),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),$t[10]===-1)et.projectionMatrix.copy(ht.projectionMatrix),et.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{let R=Wt+te,M=ae+te,X=re-jt,it=Jt+(_t-jt),nt=Yt*ae/M*R,at=U*ae/M*R;et.projectionMatrix.makePerspective(X,it,nt,at,R,M),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function St(et,ht){ht===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(ht.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(r===null)return;let ht=et.near,Lt=et.far;x.texture!==null&&(x.depthNear>0&&(ht=x.depthNear),x.depthFar>0&&(Lt=x.depthFar)),y.near=B.near=I.near=ht,y.far=B.far=I.far=Lt,(E!==y.near||Y!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,Y=y.far);let _t=et.parent,$t=y.cameras;St(y,_t);for(let At=0;At<$t.length;At++)St($t[At],_t);$t.length===2?K(y,I,B):y.projectionMatrix.copy(I.projectionMatrix),yt(et,y,_t)};function yt(et,ht,Lt){Lt===null?et.matrix.copy(ht.matrixWorld):(et.matrix.copy(Lt.matrixWorld),et.matrix.invert(),et.matrix.multiply(ht.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(ht.projectionMatrix),et.projectionMatrixInverse.copy(ht.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Ol*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(g===null&&_===null))return l},this.setFoveation=function(et){l=et,g!==null&&(g.fixedFoveation=et),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=et)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let Et=null;function Tt(et,ht){if(u=ht.getViewerPose(c||o),v=ht,u!==null){let Lt=u.views;_!==null&&(t.setRenderTargetFramebuffer(A,_.framebuffer),t.setRenderTarget(A));let _t=!1;Lt.length!==y.cameras.length&&(y.cameras.length=0,_t=!0);for(let At=0;At<Lt.length;At++){let Wt=Lt[At],ae=null;if(_!==null)ae=_.getViewport(Wt);else{let U=m.getViewSubImage(g,Wt);ae=U.viewport,At===0&&(t.setRenderTargetTextures(A,U.colorTexture,g.ignoreDepthValues?void 0:U.depthStencilTexture),t.setRenderTarget(A))}let Yt=ot[At];Yt===void 0&&(Yt=new _n,Yt.layers.enable(At),Yt.viewport=new Pe,ot[At]=Yt),Yt.matrix.fromArray(Wt.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(Wt.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(ae.x,ae.y,ae.width,ae.height),At===0&&(y.matrix.copy(Yt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),_t===!0&&y.cameras.push(Yt)}let $t=r.enabledFeatures;if($t&&$t.includes("depth-sensing")){let At=m.getDepthInformation(Lt[0]);At&&At.isValid&&At.texture&&x.init(t,At,r.renderState)}}for(let Lt=0;Lt<b.length;Lt++){let _t=C[Lt],$t=b[Lt];_t!==null&&$t!==void 0&&$t.update(_t,ht,c||o)}Et&&Et(et,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),v=null}let ne=new dh;ne.setAnimationLoop(Tt),this.setAnimationLoop=function(et){Et=et},this.dispose=function(){}}},er=new Yn,R_=new Fe;function P_(i,t){function e(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,hh(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function r(f,p,A,b,C){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(f,p):p.isMeshToonMaterial?(s(f,p),m(f,p)):p.isMeshPhongMaterial?(s(f,p),u(f,p)):p.isMeshStandardMaterial?(s(f,p),g(f,p),p.isMeshPhysicalMaterial&&_(f,p,C)):p.isMeshMatcapMaterial?(s(f,p),v(f,p)):p.isMeshDepthMaterial?s(f,p):p.isMeshDistanceMaterial?(s(f,p),x(f,p)):p.isMeshNormalMaterial?s(f,p):p.isLineBasicMaterial?(o(f,p),p.isLineDashedMaterial&&a(f,p)):p.isPointsMaterial?l(f,p,A,b):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,e(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===an&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,e(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===an&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,e(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,e(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let A=t.get(p),b=A.envMap,C=A.envMapRotation;b&&(f.envMap.value=b,er.copy(C),er.x*=-1,er.y*=-1,er.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),f.envMapRotation.value.setFromMatrix4(R_.makeRotationFromEuler(er)),f.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,f.aoMapTransform))}function o(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform))}function a(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,A,b){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*A,f.scale.value=b*.5,p.map&&(f.map.value=p.map,e(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function u(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function m(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function g(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function _(f,p,A){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=A.texture,f.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,f.specularIntensityMapTransform))}function v(f,p){p.matcap&&(f.matcap.value=p.matcap)}function x(f,p){let A=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(A.matrixWorld),f.nearDistance.value=A.shadow.camera.near,f.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function I_(i,t,e,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,b){let C=b.program;n.uniformBlockBinding(A,C)}function c(A,b){let C=r[A.id];C===void 0&&(v(A),C=u(A),r[A.id]=C,A.addEventListener("dispose",f));let N=b.program;n.updateUBOMapping(A,N);let L=t.render.frame;s[A.id]!==L&&(g(A),s[A.id]=L)}function u(A){let b=m();A.__bindingPointIndex=b;let C=i.createBuffer(),N=A.__size,L=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,N,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,C),C}function m(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(A){let b=r[A.id],C=A.uniforms,N=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let L=0,I=C.length;L<I;L++){let B=Array.isArray(C[L])?C[L]:[C[L]];for(let ot=0,y=B.length;ot<y;ot++){let E=B[ot];if(_(E,L,ot,N)===!0){let Y=E.__offset,G=Array.isArray(E.value)?E.value:[E.value],tt=0;for(let lt=0;lt<G.length;lt++){let Z=G[lt],pt=x(Z);typeof Z=="number"||typeof Z=="boolean"?(E.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,Y+tt,E.__data)):Z.isMatrix3?(E.__data[0]=Z.elements[0],E.__data[1]=Z.elements[1],E.__data[2]=Z.elements[2],E.__data[3]=0,E.__data[4]=Z.elements[3],E.__data[5]=Z.elements[4],E.__data[6]=Z.elements[5],E.__data[7]=0,E.__data[8]=Z.elements[6],E.__data[9]=Z.elements[7],E.__data[10]=Z.elements[8],E.__data[11]=0):(Z.toArray(E.__data,tt),tt+=pt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function _(A,b,C,N){let L=A.value,I=b+"_"+C;if(N[I]===void 0)return typeof L=="number"||typeof L=="boolean"?N[I]=L:N[I]=L.clone(),!0;{let B=N[I];if(typeof L=="number"||typeof L=="boolean"){if(B!==L)return N[I]=L,!0}else if(B.equals(L)===!1)return B.copy(L),!0}return!1}function v(A){let b=A.uniforms,C=0,N=16;for(let I=0,B=b.length;I<B;I++){let ot=Array.isArray(b[I])?b[I]:[b[I]];for(let y=0,E=ot.length;y<E;y++){let Y=ot[y],G=Array.isArray(Y.value)?Y.value:[Y.value];for(let tt=0,lt=G.length;tt<lt;tt++){let Z=G[tt],pt=x(Z),K=C%N,St=K%pt.boundary,yt=K+St;C+=St,yt!==0&&N-yt<pt.storage&&(C+=N-yt),Y.__data=new Float32Array(pt.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=C,C+=pt.storage}}}let L=C%N;return L>0&&(C+=N-L),A.__size=C,A.__cache={},this}function x(A){let b={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(b.boundary=4,b.storage=4):A.isVector2?(b.boundary=8,b.storage=8):A.isVector3||A.isColor?(b.boundary=16,b.storage=12):A.isVector4?(b.boundary=16,b.storage=16):A.isMatrix3?(b.boundary=48,b.storage=48):A.isMatrix4?(b.boundary=64,b.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),b}function f(A){let b=A.target;b.removeEventListener("dispose",f);let C=o.indexOf(b.__bindingPointIndex);o.splice(C,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function p(){for(let A in r)i.deleteBuffer(r[A]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var Ro=class{constructor(t={}){let{canvas:e=Uf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:m=!1}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=new Uint32Array(4),v=new Int32Array(4),x=null,f=null,p=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Cn,this.toneMapping=Ui,this.toneMappingExposure=1;let b=this,C=!1,N=0,L=0,I=null,B=-1,ot=null,y=new Pe,E=new Pe,Y=null,G=new de(0),tt=0,lt=e.width,Z=e.height,pt=1,K=null,St=null,yt=new Pe(0,0,lt,Z),Et=new Pe(0,0,lt,Z),Tt=!1,ne=new _s,et=!1,ht=!1,Lt=new Fe,_t=new Fe,$t=new z,At=new Pe,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function Yt(){return I===null?pt:1}let U=n;function fe(w,k){return e.getContext(w,k)}try{let w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r169"),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),U===null){let k="webgl2";if(U=fe(k,w),U===null)throw fe(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Zt,re,Jt,te,jt,R,M,X,it,nt,at,Mt,mt,wt,Qt,gt,Pt,oe,ee,It,me,zt,xe,F;function Nt(){Zt=new $g(U),Zt.init(),zt=new E_(U,Zt),re=new Vg(U,Zt,t,zt),Jt=new S_(U),re.reverseDepthBuffer&&Jt.buffers.depth.setReversed(!0),te=new Jg(U),jt=new c_,R=new w_(U,Zt,Jt,jt,re,zt,te),M=new Gg(b),X=new qg(b),it=new ip(U),xe=new zg(U,it),nt=new Yg(U,it,te,xe),at=new jg(U,nt,it,te),ee=new Kg(U,re,R),gt=new Hg(jt),Mt=new l_(b,M,X,Zt,re,xe,gt),mt=new P_(b,jt),wt=new h_,Qt=new __(Zt),oe=new Bg(b,M,X,Jt,at,g,l),Pt=new x_(b,at,re),F=new I_(U,te,re,Jt),It=new kg(U,Zt,te),me=new Zg(U,Zt,te),te.programs=Mt.programs,b.capabilities=re,b.extensions=Zt,b.properties=jt,b.renderLists=wt,b.shadowMap=Pt,b.state=Jt,b.info=te}Nt();let Q=new Ql(b,U);this.xr=Q,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=Zt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Zt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(w){w!==void 0&&(pt=w,this.setSize(lt,Z,!1))},this.getSize=function(w){return w.set(lt,Z)},this.setSize=function(w,k,J=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}lt=w,Z=k,e.width=Math.floor(w*pt),e.height=Math.floor(k*pt),J===!0&&(e.style.width=w+"px",e.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(lt*pt,Z*pt).floor()},this.setDrawingBufferSize=function(w,k,J){lt=w,Z=k,pt=J,e.width=Math.floor(w*J),e.height=Math.floor(k*J),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(y)},this.getViewport=function(w){return w.copy(yt)},this.setViewport=function(w,k,J,j){w.isVector4?yt.set(w.x,w.y,w.z,w.w):yt.set(w,k,J,j),Jt.viewport(y.copy(yt).multiplyScalar(pt).round())},this.getScissor=function(w){return w.copy(Et)},this.setScissor=function(w,k,J,j){w.isVector4?Et.set(w.x,w.y,w.z,w.w):Et.set(w,k,J,j),Jt.scissor(E.copy(Et).multiplyScalar(pt).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(w){Jt.setScissorTest(Tt=w)},this.setOpaqueSort=function(w){K=w},this.setTransparentSort=function(w){St=w},this.getClearColor=function(w){return w.copy(oe.getClearColor())},this.setClearColor=function(){oe.setClearColor.apply(oe,arguments)},this.getClearAlpha=function(){return oe.getClearAlpha()},this.setClearAlpha=function(){oe.setClearAlpha.apply(oe,arguments)},this.clear=function(w=!0,k=!0,J=!0){let j=0;if(w){let W=!1;if(I!==null){let xt=I.texture.format;W=xt===vc||xt===_c||xt===gc}if(W){let xt=I.texture.type,Ut=xt===fi||xt===or||xt===gs||xt===zr||xt===pc||xt===mc,kt=oe.getClearColor(),Ht=oe.getClearAlpha(),Kt=kt.r,se=kt.g,Xt=kt.b;Ut?(_[0]=Kt,_[1]=se,_[2]=Xt,_[3]=Ht,U.clearBufferuiv(U.COLOR,0,_)):(v[0]=Kt,v[1]=se,v[2]=Xt,v[3]=Ht,U.clearBufferiv(U.COLOR,0,v))}else j|=U.COLOR_BUFFER_BIT}k&&(j|=U.DEPTH_BUFFER_BIT,U.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),J&&(j|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),wt.dispose(),Qt.dispose(),jt.dispose(),M.dispose(),X.dispose(),at.dispose(),xe.dispose(),F.dispose(),Mt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Si),Q.removeEventListener("sessionend",Gi),jn.stop()};function ut(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let w=te.autoReset,k=Pt.enabled,J=Pt.autoUpdate,j=Pt.needsUpdate,W=Pt.type;Nt(),te.autoReset=w,Pt.enabled=k,Pt.autoUpdate=J,Pt.needsUpdate=j,Pt.type=W}function Ft(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ge(w){let k=w.target;k.removeEventListener("dispose",ge),Oe(k)}function Oe(w){Ze(w),jt.remove(w)}function Ze(w){let k=jt.get(w).programs;k!==void 0&&(k.forEach(function(J){Mt.releaseProgram(J)}),w.isShaderMaterial&&Mt.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,J,j,W,xt){k===null&&(k=Wt);let Ut=W.isMesh&&W.matrixWorld.determinant()<0,kt=Qo(w,k,J,j,W);Jt.setMaterial(j,Ut);let Ht=J.index,Kt=1;if(j.wireframe===!0){if(Ht=nt.getWireframeAttribute(J),Ht===void 0)return;Kt=2}let se=J.drawRange,Xt=J.attributes.position,ve=se.start*Kt,Re=(se.start+se.count)*Kt;xt!==null&&(ve=Math.max(ve,xt.start*Kt),Re=Math.min(Re,(xt.start+xt.count)*Kt)),Ht!==null?(ve=Math.max(ve,0),Re=Math.min(Re,Ht.count)):Xt!=null&&(ve=Math.max(ve,0),Re=Math.min(Re,Xt.count));let Le=Re-ve;if(Le<0||Le===1/0)return;xe.setup(W,j,kt,J,Ht);let cn,Me=It;if(Ht!==null&&(cn=it.get(Ht),Me=me,Me.setIndex(cn)),W.isMesh)j.wireframe===!0?(Jt.setLineWidth(j.wireframeLinewidth*Yt()),Me.setMode(U.LINES)):Me.setMode(U.TRIANGLES);else if(W.isLine){let Bt=j.linewidth;Bt===void 0&&(Bt=1),Jt.setLineWidth(Bt*Yt()),W.isLineSegments?Me.setMode(U.LINES):W.isLineLoop?Me.setMode(U.LINE_LOOP):Me.setMode(U.LINE_STRIP)}else W.isPoints?Me.setMode(U.POINTS):W.isSprite&&Me.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Me.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Zt.get("WEBGL_multi_draw"))Me.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Bt=W._multiDrawStarts,Xe=W._multiDrawCounts,ye=W._multiDrawCount,rn=Ht?it.get(Ht).bytesPerElement:1,wi=jt.get(j).currentProgram.getUniforms();for(let je=0;je<ye;je++)wi.setValue(U,"_gl_DrawID",je),Me.render(Bt[je]/rn,Xe[je])}else if(W.isInstancedMesh)Me.renderInstances(ve,Le,W.count);else if(J.isInstancedBufferGeometry){let Bt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Xe=Math.min(J.instanceCount,Bt);Me.renderInstances(ve,Le,Xe)}else Me.render(ve,Le)};function _e(w,k,J){w.transparent===!0&&w.side===Rn&&w.forceSinglePass===!1?(w.side=an,w.needsUpdate=!0,Xi(w,k,J),w.side=Ni,w.needsUpdate=!0,Xi(w,k,J),w.side=Rn):Xi(w,k,J)}this.compile=function(w,k,J=null){J===null&&(J=w),f=Qt.get(J),f.init(k),A.push(f),J.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),w!==J&&w.traverseVisible(function(W){W.isLight&&W.layers.test(k.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),f.setupLights();let j=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let xt=W.material;if(xt)if(Array.isArray(xt))for(let Ut=0;Ut<xt.length;Ut++){let kt=xt[Ut];_e(kt,J,W),j.add(kt)}else _e(xt,J,W),j.add(xt)}),A.pop(),f=null,j},this.compileAsync=function(w,k,J=null){let j=this.compile(w,k,J);return new Promise(W=>{function xt(){if(j.forEach(function(Ut){jt.get(Ut).currentProgram.isReady()&&j.delete(Ut)}),j.size===0){W(w);return}setTimeout(xt,10)}Zt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let nn=null;function Tn(w){nn&&nn(w)}function Si(){jn.stop()}function Gi(){jn.start()}let jn=new dh;jn.setAnimationLoop(Tn),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(w){nn=w,Q.setAnimationLoop(w),w===null?jn.stop():jn.start()},Q.addEventListener("sessionstart",Si),Q.addEventListener("sessionend",Gi),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(k),k=Q.getCamera()),w.isScene===!0&&w.onBeforeRender(b,w,k,I),f=Qt.get(w,A.length),f.init(k),A.push(f),_t.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),ne.setFromProjectionMatrix(_t),ht=this.localClippingEnabled,et=gt.init(this.clippingPlanes,ht),x=wt.get(w,p.length),x.init(),p.push(x),Q.enabled===!0&&Q.isPresenting===!0){let xt=b.xr.getDepthSensingMesh();xt!==null&&fr(xt,k,-1/0,b.sortObjects)}fr(w,k,0,b.sortObjects),x.finish(),b.sortObjects===!0&&x.sort(K,St),ae=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,ae&&oe.addToRenderList(x,w),this.info.render.frame++,et===!0&&gt.beginShadows();let J=f.state.shadowsArray;Pt.render(J,w,k),et===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=x.opaque,W=x.transmissive;if(f.setupLights(),k.isArrayCamera){let xt=k.cameras;if(W.length>0)for(let Ut=0,kt=xt.length;Ut<kt;Ut++){let Ht=xt[Ut];Wi(j,W,w,Ht)}ae&&oe.render(w);for(let Ut=0,kt=xt.length;Ut<kt;Ut++){let Ht=xt[Ut];Rs(x,w,Ht,Ht.viewport)}}else W.length>0&&Wi(j,W,w,k),ae&&oe.render(w),Rs(x,w,k);I!==null&&(R.updateMultisampleRenderTarget(I),R.updateRenderTargetMipmap(I)),w.isScene===!0&&w.onAfterRender(b,w,k),xe.resetDefaultState(),B=-1,ot=null,A.pop(),A.length>0?(f=A[A.length-1],et===!0&&gt.setGlobalState(b.clippingPlanes,f.state.camera)):f=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function fr(w,k,J,j){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ne.intersectsSprite(w)){j&&At.setFromMatrixPosition(w.matrixWorld).applyMatrix4(_t);let Ut=at.update(w),kt=w.material;kt.visible&&x.push(w,Ut,kt,J,At.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ne.intersectsObject(w))){let Ut=at.update(w),kt=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),At.copy(w.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),At.copy(Ut.boundingSphere.center)),At.applyMatrix4(w.matrixWorld).applyMatrix4(_t)),Array.isArray(kt)){let Ht=Ut.groups;for(let Kt=0,se=Ht.length;Kt<se;Kt++){let Xt=Ht[Kt],ve=kt[Xt.materialIndex];ve&&ve.visible&&x.push(w,Ut,ve,J,At.z,Xt)}}else kt.visible&&x.push(w,Ut,kt,J,At.z,null)}}let xt=w.children;for(let Ut=0,kt=xt.length;Ut<kt;Ut++)fr(xt[Ut],k,J,j)}function Rs(w,k,J,j){let W=w.opaque,xt=w.transmissive,Ut=w.transparent;f.setupLightsView(J),et===!0&&gt.setGlobalState(b.clippingPlanes,J),j&&Jt.viewport(y.copy(j)),W.length>0&&Qn(W,k,J),xt.length>0&&Qn(xt,k,J),Ut.length>0&&Qn(Ut,k,J),Jt.buffers.depth.setTest(!0),Jt.buffers.depth.setMask(!0),Jt.buffers.color.setMask(!0),Jt.setPolygonOffset(!1)}function Wi(w,k,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[j.id]===void 0&&(f.state.transmissionRenderTarget[j.id]=new pi(1,1,{generateMipmaps:!0,type:Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float")?ws:fi,minFilter:sr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));let xt=f.state.transmissionRenderTarget[j.id],Ut=j.viewport||y;xt.setSize(Ut.z,Ut.w);let kt=b.getRenderTarget();b.setRenderTarget(xt),b.getClearColor(G),tt=b.getClearAlpha(),tt<1&&b.setClearColor(16777215,.5),b.clear(),ae&&oe.render(J);let Ht=b.toneMapping;b.toneMapping=Ui;let Kt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),f.setupLightsView(j),et===!0&&gt.setGlobalState(b.clippingPlanes,j),Qn(w,J,j),R.updateMultisampleRenderTarget(xt),R.updateRenderTargetMipmap(xt),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Xt=0,ve=k.length;Xt<ve;Xt++){let Re=k[Xt],Le=Re.object,cn=Re.geometry,Me=Re.material,Bt=Re.group;if(Me.side===Rn&&Le.layers.test(j.layers)){let Xe=Me.side;Me.side=an,Me.needsUpdate=!0,jr(Le,J,j,cn,Me,Bt),Me.side=Xe,Me.needsUpdate=!0,se=!0}}se===!0&&(R.updateMultisampleRenderTarget(xt),R.updateRenderTargetMipmap(xt))}b.setRenderTarget(kt),b.setClearColor(G,tt),Kt!==void 0&&(j.viewport=Kt),b.toneMapping=Ht}function Qn(w,k,J){let j=k.isScene===!0?k.overrideMaterial:null;for(let W=0,xt=w.length;W<xt;W++){let Ut=w[W],kt=Ut.object,Ht=Ut.geometry,Kt=j===null?Ut.material:j,se=Ut.group;kt.layers.test(J.layers)&&jr(kt,k,J,Ht,Kt,se)}}function jr(w,k,J,j,W,xt){w.onBeforeRender(b,k,J,j,W,xt),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(b,k,J,j,w,xt),W.transparent===!0&&W.side===Rn&&W.forceSinglePass===!1?(W.side=an,W.needsUpdate=!0,b.renderBufferDirect(J,k,j,W,w,xt),W.side=Ni,W.needsUpdate=!0,b.renderBufferDirect(J,k,j,W,w,xt),W.side=Rn):b.renderBufferDirect(J,k,j,W,w,xt),w.onAfterRender(b,k,J,j,W,xt)}function Xi(w,k,J){k.isScene!==!0&&(k=Wt);let j=jt.get(w),W=f.state.lights,xt=f.state.shadowsArray,Ut=W.state.version,kt=Mt.getParameters(w,W.state,xt,k,J),Ht=Mt.getProgramCacheKey(kt),Kt=j.programs;j.environment=w.isMeshStandardMaterial?k.environment:null,j.fog=k.fog,j.envMap=(w.isMeshStandardMaterial?X:M).get(w.envMap||j.environment),j.envMapRotation=j.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Kt===void 0&&(w.addEventListener("dispose",ge),Kt=new Map,j.programs=Kt);let se=Kt.get(Ht);if(se!==void 0){if(j.currentProgram===se&&j.lightsStateVersion===Ut)return Ps(w,kt),se}else kt.uniforms=Mt.getUniforms(w),w.onBeforeCompile(kt,b),se=Mt.acquireProgram(kt,Ht),Kt.set(Ht,se),j.uniforms=kt.uniforms;let Xt=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Xt.clippingPlanes=gt.uniform),Ps(w,kt),j.needsLights=ea(w),j.lightsStateVersion=Ut,j.needsLights&&(Xt.ambientLightColor.value=W.state.ambient,Xt.lightProbe.value=W.state.probe,Xt.directionalLights.value=W.state.directional,Xt.directionalLightShadows.value=W.state.directionalShadow,Xt.spotLights.value=W.state.spot,Xt.spotLightShadows.value=W.state.spotShadow,Xt.rectAreaLights.value=W.state.rectArea,Xt.ltc_1.value=W.state.rectAreaLTC1,Xt.ltc_2.value=W.state.rectAreaLTC2,Xt.pointLights.value=W.state.point,Xt.pointLightShadows.value=W.state.pointShadow,Xt.hemisphereLights.value=W.state.hemi,Xt.directionalShadowMap.value=W.state.directionalShadowMap,Xt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Xt.spotShadowMap.value=W.state.spotShadowMap,Xt.spotLightMatrix.value=W.state.spotLightMatrix,Xt.spotLightMap.value=W.state.spotLightMap,Xt.pointShadowMap.value=W.state.pointShadowMap,Xt.pointShadowMatrix.value=W.state.pointShadowMatrix),j.currentProgram=se,j.uniformsList=null,se}function bi(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=Nr.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function Ps(w,k){let J=jt.get(w);J.outputColorSpace=k.outputColorSpace,J.batching=k.batching,J.batchingColor=k.batchingColor,J.instancing=k.instancing,J.instancingColor=k.instancingColor,J.instancingMorph=k.instancingMorph,J.skinning=k.skinning,J.morphTargets=k.morphTargets,J.morphNormals=k.morphNormals,J.morphColors=k.morphColors,J.morphTargetsCount=k.morphTargetsCount,J.numClippingPlanes=k.numClippingPlanes,J.numIntersection=k.numClipIntersection,J.vertexAlphas=k.vertexAlphas,J.vertexTangents=k.vertexTangents,J.toneMapping=k.toneMapping}function Qo(w,k,J,j,W){k.isScene!==!0&&(k=Wt),R.resetTextureUnits();let xt=k.fog,Ut=j.isMeshStandardMaterial?k.environment:null,kt=I===null?b.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:zi,Ht=(j.isMeshStandardMaterial?X:M).get(j.envMap||Ut),Kt=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,se=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Xt=!!J.morphAttributes.position,ve=!!J.morphAttributes.normal,Re=!!J.morphAttributes.color,Le=Ui;j.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Le=b.toneMapping);let cn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Me=cn!==void 0?cn.length:0,Bt=jt.get(j),Xe=f.state.lights;if(et===!0&&(ht===!0||w!==ot)){let dn=w===ot&&j.id===B;gt.setState(j,w,dn)}let ye=!1;j.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Xe.state.version||Bt.outputColorSpace!==kt||W.isBatchedMesh&&Bt.batching===!1||!W.isBatchedMesh&&Bt.batching===!0||W.isBatchedMesh&&Bt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Bt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Bt.instancing===!1||!W.isInstancedMesh&&Bt.instancing===!0||W.isSkinnedMesh&&Bt.skinning===!1||!W.isSkinnedMesh&&Bt.skinning===!0||W.isInstancedMesh&&Bt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Bt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Bt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Bt.instancingMorph===!1&&W.morphTexture!==null||Bt.envMap!==Ht||j.fog===!0&&Bt.fog!==xt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==gt.numPlanes||Bt.numIntersection!==gt.numIntersection)||Bt.vertexAlphas!==Kt||Bt.vertexTangents!==se||Bt.morphTargets!==Xt||Bt.morphNormals!==ve||Bt.morphColors!==Re||Bt.toneMapping!==Le||Bt.morphTargetsCount!==Me)&&(ye=!0):(ye=!0,Bt.__version=j.version);let rn=Bt.currentProgram;ye===!0&&(rn=Xi(j,k,W));let wi=!1,je=!1,Qr=!1,ke=rn.getUniforms(),Xn=Bt.uniforms;if(Jt.useProgram(rn.program)&&(wi=!0,je=!0,Qr=!0),j.id!==B&&(B=j.id,je=!0),wi||ot!==w){re.reverseDepthBuffer?(Lt.copy(w.projectionMatrix),Ff(Lt),Of(Lt),ke.setValue(U,"projectionMatrix",Lt)):ke.setValue(U,"projectionMatrix",w.projectionMatrix),ke.setValue(U,"viewMatrix",w.matrixWorldInverse);let dn=ke.map.cameraPosition;dn!==void 0&&dn.setValue(U,$t.setFromMatrixPosition(w.matrixWorld)),re.logarithmicDepthBuffer&&ke.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ke.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),ot!==w&&(ot=w,je=!0,Qr=!0)}if(W.isSkinnedMesh){ke.setOptional(U,W,"bindMatrix"),ke.setOptional(U,W,"bindMatrixInverse");let dn=W.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),ke.setValue(U,"boneTexture",dn.boneTexture,R))}W.isBatchedMesh&&(ke.setOptional(U,W,"batchingTexture"),ke.setValue(U,"batchingTexture",W._matricesTexture,R),ke.setOptional(U,W,"batchingIdTexture"),ke.setValue(U,"batchingIdTexture",W._indirectTexture,R),ke.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&ke.setValue(U,"batchingColorTexture",W._colorsTexture,R));let qi=J.morphAttributes;if((qi.position!==void 0||qi.normal!==void 0||qi.color!==void 0)&&ee.update(W,J,rn),(je||Bt.receiveShadow!==W.receiveShadow)&&(Bt.receiveShadow=W.receiveShadow,ke.setValue(U,"receiveShadow",W.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Xn.envMap.value=Ht,Xn.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&k.environment!==null&&(Xn.envMapIntensity.value=k.environmentIntensity),je&&(ke.setValue(U,"toneMappingExposure",b.toneMappingExposure),Bt.needsLights&&ta(Xn,Qr),xt&&j.fog===!0&&mt.refreshFogUniforms(Xn,xt),mt.refreshMaterialUniforms(Xn,j,pt,Z,f.state.transmissionRenderTarget[w.id]),Nr.upload(U,bi(Bt),Xn,R)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Nr.upload(U,bi(Bt),Xn,R),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ke.setValue(U,"center",W.center),ke.setValue(U,"modelViewMatrix",W.modelViewMatrix),ke.setValue(U,"normalMatrix",W.normalMatrix),ke.setValue(U,"modelMatrix",W.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let dn=j.uniformsGroups;for(let pr=0,na=dn.length;pr<na;pr++){let Is=dn[pr];F.update(Is,rn),F.bind(Is,rn)}}return rn}function ta(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function ea(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(w,k,J){jt.get(w.texture).__webglTexture=k,jt.get(w.depthTexture).__webglTexture=J;let j=jt.get(w);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=J===void 0,j.__autoAllocateDepthBuffer||Zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,k){let J=jt.get(w);J.__webglFramebuffer=k,J.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,J=0){I=w,N=k,L=J;let j=!0,W=null,xt=!1,Ut=!1;if(w){let Ht=jt.get(w);if(Ht.__useDefaultFramebuffer!==void 0)Jt.bindFramebuffer(U.FRAMEBUFFER,null),j=!1;else if(Ht.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(Ht.__hasExternalTextures)R.rebindTextures(w,jt.get(w.texture).__webglTexture,jt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Xt=w.depthTexture;if(Ht.__boundDepthTexture!==Xt){if(Xt!==null&&jt.has(Xt)&&(w.width!==Xt.image.width||w.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}let Kt=w.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Ut=!0);let se=jt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(se[k])?W=se[k][J]:W=se[k],xt=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?W=jt.get(w).__webglMultisampledFramebuffer:Array.isArray(se)?W=se[J]:W=se,y.copy(w.viewport),E.copy(w.scissor),Y=w.scissorTest}else y.copy(yt).multiplyScalar(pt).floor(),E.copy(Et).multiplyScalar(pt).floor(),Y=Tt;if(Jt.bindFramebuffer(U.FRAMEBUFFER,W)&&j&&Jt.drawBuffers(w,W),Jt.viewport(y),Jt.scissor(E),Jt.setScissorTest(Y),xt){let Ht=jt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ht.__webglTexture,J)}else if(Ut){let Ht=jt.get(w.texture),Kt=k||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ht.__webglTexture,J||0,Kt)}B=-1},this.readRenderTargetPixels=function(w,k,J,j,W,xt,Ut){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=jt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ut!==void 0&&(kt=kt[Ut]),kt){Jt.bindFramebuffer(U.FRAMEBUFFER,kt);try{let Ht=w.texture,Kt=Ht.format,se=Ht.type;if(!re.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-j&&J>=0&&J<=w.height-W&&U.readPixels(k,J,j,W,zt.convert(Kt),zt.convert(se),xt)}finally{let Ht=I!==null?jt.get(I).__webglFramebuffer:null;Jt.bindFramebuffer(U.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(w,k,J,j,W,xt,Ut){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=jt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ut!==void 0&&(kt=kt[Ut]),kt){let Ht=w.texture,Kt=Ht.format,se=Ht.type;if(!re.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=w.width-j&&J>=0&&J<=w.height-W){Jt.bindFramebuffer(U.FRAMEBUFFER,kt);let Xt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Xt),U.bufferData(U.PIXEL_PACK_BUFFER,xt.byteLength,U.STREAM_READ),U.readPixels(k,J,j,W,zt.convert(Kt),zt.convert(se),0);let ve=I!==null?jt.get(I).__webglFramebuffer:null;Jt.bindFramebuffer(U.FRAMEBUFFER,ve);let Re=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Nf(U,Re,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Xt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,xt),U.deleteBuffer(Xt),U.deleteSync(Re),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,k=null,J=0){w.isTexture!==!0&&(fo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,w=arguments[1]);let j=Math.pow(2,-J),W=Math.floor(w.image.width*j),xt=Math.floor(w.image.height*j),Ut=k!==null?k.x:0,kt=k!==null?k.y:0;R.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,J,0,0,Ut,kt,W,xt),Jt.unbindTexture()},this.copyTextureToTexture=function(w,k,J=null,j=null,W=0){w.isTexture!==!0&&(fo("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,w=arguments[1],k=arguments[2],W=arguments[3]||0,J=null);let xt,Ut,kt,Ht,Kt,se;J!==null?(xt=J.max.x-J.min.x,Ut=J.max.y-J.min.y,kt=J.min.x,Ht=J.min.y):(xt=w.image.width,Ut=w.image.height,kt=0,Ht=0),j!==null?(Kt=j.x,se=j.y):(Kt=0,se=0);let Xt=zt.convert(k.format),ve=zt.convert(k.type);R.setTexture2D(k,0),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);let Re=U.getParameter(U.UNPACK_ROW_LENGTH),Le=U.getParameter(U.UNPACK_IMAGE_HEIGHT),cn=U.getParameter(U.UNPACK_SKIP_PIXELS),Me=U.getParameter(U.UNPACK_SKIP_ROWS),Bt=U.getParameter(U.UNPACK_SKIP_IMAGES),Xe=w.isCompressedTexture?w.mipmaps[W]:w.image;U.pixelStorei(U.UNPACK_ROW_LENGTH,Xe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Xe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,kt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ht),w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,W,Kt,se,xt,Ut,Xt,ve,Xe.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,W,Kt,se,Xe.width,Xe.height,Xt,Xe.data):U.texSubImage2D(U.TEXTURE_2D,W,Kt,se,xt,Ut,Xt,ve,Xe),U.pixelStorei(U.UNPACK_ROW_LENGTH,Re),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Le),U.pixelStorei(U.UNPACK_SKIP_PIXELS,cn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Me),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Bt),W===0&&k.generateMipmaps&&U.generateMipmap(U.TEXTURE_2D),Jt.unbindTexture()},this.copyTextureToTexture3D=function(w,k,J=null,j=null,W=0){w.isTexture!==!0&&(fo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,j=arguments[1]||null,w=arguments[2],k=arguments[3],W=arguments[4]||0);let xt,Ut,kt,Ht,Kt,se,Xt,ve,Re,Le=w.isCompressedTexture?w.mipmaps[W]:w.image;J!==null?(xt=J.max.x-J.min.x,Ut=J.max.y-J.min.y,kt=J.max.z-J.min.z,Ht=J.min.x,Kt=J.min.y,se=J.min.z):(xt=Le.width,Ut=Le.height,kt=Le.depth,Ht=0,Kt=0,se=0),j!==null?(Xt=j.x,ve=j.y,Re=j.z):(Xt=0,ve=0,Re=0);let cn=zt.convert(k.format),Me=zt.convert(k.type),Bt;if(k.isData3DTexture)R.setTexture3D(k,0),Bt=U.TEXTURE_3D;else if(k.isDataArrayTexture||k.isCompressedArrayTexture)R.setTexture2DArray(k,0),Bt=U.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);let Xe=U.getParameter(U.UNPACK_ROW_LENGTH),ye=U.getParameter(U.UNPACK_IMAGE_HEIGHT),rn=U.getParameter(U.UNPACK_SKIP_PIXELS),wi=U.getParameter(U.UNPACK_SKIP_ROWS),je=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Le.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Le.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ht),U.pixelStorei(U.UNPACK_SKIP_ROWS,Kt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,se),w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Bt,W,Xt,ve,Re,xt,Ut,kt,cn,Me,Le.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Bt,W,Xt,ve,Re,xt,Ut,kt,cn,Le.data):U.texSubImage3D(Bt,W,Xt,ve,Re,xt,Ut,kt,cn,Me,Le),U.pixelStorei(U.UNPACK_ROW_LENGTH,Xe),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ye),U.pixelStorei(U.UNPACK_SKIP_PIXELS,rn),U.pixelStorei(U.UNPACK_SKIP_ROWS,wi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,je),W===0&&k.generateMipmaps&&U.generateMipmap(Bt),Jt.unbindTexture()},this.initRenderTarget=function(w){jt.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),Jt.unbindTexture()},this.resetState=function(){N=0,L=0,I=null,Jt.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===yc?"display-p3":"srgb",e.unpackColorSpace=Ce.workingColorSpace===zo?"display-p3":"srgb"}};var qr=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var vs=class extends Bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new de(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Po=new z,Io=new z,Gu=new Fe,ds=new So,ro=new Vr,Ya=new z,Wu=new z,Lo=class extends ln{constructor(t=new vn,e=new vs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)Po.fromBufferAttribute(e,r-1),Io.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=Po.distanceTo(Io);t.setAttribute("lineDistance",new He(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(r),ro.radius+=s,t.ray.intersectsSphere(ro)===!1)return;Gu.copy(r).invert(),ds.copy(t.ray).applyMatrix4(Gu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,g=n.attributes.position;if(u!==null){let _=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let x=_,f=v-1;x<f;x+=c){let p=u.getX(x),A=u.getX(x+1),b=so(this,t,ds,l,p,A);b&&e.push(b)}if(this.isLineLoop){let x=u.getX(v-1),f=u.getX(_),p=so(this,t,ds,l,x,f);p&&e.push(p)}}else{let _=Math.max(0,o.start),v=Math.min(g.count,o.start+o.count);for(let x=_,f=v-1;x<f;x+=c){let p=so(this,t,ds,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=so(this,t,ds,l,v-1,_);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function so(i,t,e,n,r,s){let o=i.geometry.attributes.position;if(Po.fromBufferAttribute(o,r),Io.fromBufferAttribute(o,s),e.distanceSqToSegment(Po,Io,Ya,Wu)>n)return;Ya.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ya);if(!(l<t.near||l>t.far))return{distance:l,point:Wu.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var Do=class extends wn{constructor(t,e,n,r,s,o,a,l,c){super(t,e,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ys=class i extends vn{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],m=[],g=[],_=[],v=0,x=[],f=n/2,p=0;A(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(g,3)),this.setAttribute("uv",new He(_,2));function A(){let C=new z,N=new z,L=0,I=(e-t)/n;for(let B=0;B<=s;B++){let ot=[],y=B/s,E=y*(e-t)+t;for(let Y=0;Y<=r;Y++){let G=Y/r,tt=G*l+a,lt=Math.sin(tt),Z=Math.cos(tt);N.x=E*lt,N.y=-y*n+f,N.z=E*Z,m.push(N.x,N.y,N.z),C.set(lt,I,Z).normalize(),g.push(C.x,C.y,C.z),_.push(G,1-y),ot.push(v++)}x.push(ot)}for(let B=0;B<r;B++)for(let ot=0;ot<s;ot++){let y=x[ot][B],E=x[ot+1][B],Y=x[ot+1][B+1],G=x[ot][B+1];t>0&&(u.push(y,E,G),L+=3),e>0&&(u.push(E,Y,G),L+=3)}c.addGroup(p,L,0),p+=L}function b(C){let N=v,L=new Se,I=new z,B=0,ot=C===!0?t:e,y=C===!0?1:-1;for(let Y=1;Y<=r;Y++)m.push(0,f*y,0),g.push(0,y,0),_.push(.5,.5),v++;let E=v;for(let Y=0;Y<=r;Y++){let tt=Y/r*l+a,lt=Math.cos(tt),Z=Math.sin(tt);I.x=ot*Z,I.y=f*y,I.z=ot*lt,m.push(I.x,I.y,I.z),g.push(0,y,0),L.x=lt*.5+.5,L.y=Z*.5*y+.5,_.push(L.x,L.y),v++}for(let Y=0;Y<r;Y++){let G=N+Y,tt=E+Y;C===!0?u.push(tt,tt+1,G):u.push(tt+1,tt,G),B+=3}c.addGroup(p,B,C===!0?1:2),p+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var xs=class i extends vn{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],m=new z,g=new z,_=[],v=[],x=[],f=[];for(let p=0;p<=n;p++){let A=[],b=p/n,C=0;p===0&&o===0?C=.5/e:p===n&&l===Math.PI&&(C=-.5/e);for(let N=0;N<=e;N++){let L=N/e;m.x=-t*Math.cos(r+L*s)*Math.sin(o+b*a),m.y=t*Math.cos(o+b*a),m.z=t*Math.sin(r+L*s)*Math.sin(o+b*a),v.push(m.x,m.y,m.z),g.copy(m).normalize(),x.push(g.x,g.y,g.z),f.push(L+C,1-b),A.push(c++)}u.push(A)}for(let p=0;p<n;p++)for(let A=0;A<e;A++){let b=u[p][A+1],C=u[p][A],N=u[p+1][A],L=u[p+1][A+1];(p!==0||o>0)&&_.push(b,C,L),(p!==n-1||l<Math.PI)&&_.push(C,N,L)}this.setIndex(_),this.setAttribute("position",new He(v,3)),this.setAttribute("normal",new He(x,3)),this.setAttribute("uv",new He(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ms=class i extends vn{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new z,m=new z,g=new z;for(let _=0;_<=n;_++)for(let v=0;v<=r;v++){let x=v/r*s,f=_/n*Math.PI*2;m.x=(t+e*Math.cos(f))*Math.cos(x),m.y=(t+e*Math.cos(f))*Math.sin(x),m.z=e*Math.sin(f),a.push(m.x,m.y,m.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),g.subVectors(m,u).normalize(),l.push(g.x,g.y,g.z),c.push(v/r),c.push(_/n)}for(let _=1;_<=n;_++)for(let v=1;v<=r;v++){let x=(r+1)*_+v-1,f=(r+1)*(_-1)+v-1,p=(r+1)*(_-1)+v,A=(r+1)*_+v;o.push(x,f,A),o.push(f,p,A)}this.setIndex(o),this.setAttribute("position",new He(a,3)),this.setAttribute("normal",new He(l,3)),this.setAttribute("uv",new He(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var lr=class extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ah,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function oo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function L_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var $r=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},tc=class extends $r{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kc,endingEnd:Kc}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case jc:s=t,a=2*e-n;break;case Qc:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jc:o=t,l=2*n-e;break;case Qc:o=1,l=n+r[1]-r[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,m=this._offsetNext,g=this._weightPrev,_=this._weightNext,v=(n-e)/(r-e),x=v*v,f=x*v,p=-g*f+2*g*x-g*v,A=(1+g)*f+(-1.5-2*g)*x+(-.5+g)*v+1,b=(-1-_)*f+(1.5+_)*x+.5*v,C=_*f-_*x;for(let N=0;N!==a;++N)s[N]=p*o[u+N]+A*o[c+N]+b*o[l+N]+C*o[m+N];return s}},ec=class extends $r{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(r-e),m=1-u;for(let g=0;g!==a;++g)s[g]=o[c+g]*m+o[l+g]*u;return s}},nc=class extends $r{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},zn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=oo(e,this.TimeBufferType),this.values=oo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:oo(t.times,Array),values:oo(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case po:e=this.InterpolantFactoryMethodDiscrete;break;case Fl:e=this.InterpolantFactoryMethodLinear;break;case va:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return po;case this.InterpolantFactoryMethodLinear:return Fl;case this.InterpolantFactoryMethodSmooth:return va}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&L_(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===va,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(r)l=!0;else{let m=a*n,g=m-n,_=m+n;for(let v=0;v!==n;++v){let x=e[m+v];if(x!==e[g+v]||x!==e[_+v]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let m=a*n,g=o*n;for(let _=0;_!==n;++_)e[g+_]=e[m+_]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Fl;var cr=class extends zn{constructor(t,e,n){super(t,e,n)}};cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=po;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends zn{};ic.prototype.ValueTypeName="color";var rc=class extends zn{};rc.prototype.ValueTypeName="number";var sc=class extends $r{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(r-e),c=t*a;for(let u=c+a;c!==u;c+=4)Oi.slerpFlat(s,0,o,c-a,o,c,l);return s}},Uo=class extends zn{InterpolantFactoryMethodLinear(t){return new sc(this.times,this.values,this.getValueSize(),t)}};Uo.prototype.ValueTypeName="quaternion";Uo.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends zn{constructor(t,e,n){super(t,e,n)}};ur.prototype.ValueTypeName="string";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=po;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends zn{};oc.prototype.ValueTypeName="vector";var ac=class{constructor(t,e,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,m){return c.push(u,m),this},this.removeHandler=function(u){let m=c.indexOf(u);return m!==-1&&c.splice(m,2),this},this.getHandler=function(u){for(let m=0,g=c.length;m<g;m+=2){let _=c[m],v=c[m+1];if(_.global&&(_.lastIndex=0),_.test(u))return v}return null}}},D_=new ac,lc=class{constructor(t){this.manager=t!==void 0?t:D_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ss=class extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new de(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},No=class extends Ss{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Za=new Fe,Xu=new z,qu=new z,Fo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _s,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Xu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xu),qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qu),e.updateMatrixWorld(),Za.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Za),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Za)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var $u=new Fe,fs=new z,Ja=new z,cc=class extends Fo{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Se(4,2),this._viewportCount=6,this._viewports=[new Pe(2,1,1,1),new Pe(0,1,1,1),new Pe(3,1,1,1),new Pe(1,1,1,1),new Pe(3,0,1,1),new Pe(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),fs.setFromMatrixPosition(t.matrixWorld),n.position.copy(fs),Ja.copy(n.position),Ja.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ja),n.updateMatrixWorld(),r.makeTranslation(-fs.x,-fs.y,-fs.z),$u.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($u)}},Oo=class extends Ss{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new cc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},uc=class extends Fo{constructor(){super(new Wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bs=class extends Ss{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new uc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Mc="\\[\\]\\.:\\/",U_=new RegExp("["+Mc+"]","g"),Sc="[^"+Mc+"]",N_="[^"+Mc.replace("\\.","")+"]",F_=/((?:WC+[\/:])*)/.source.replace("WC",Sc),O_=/(WCOD+)?/.source.replace("WCOD",N_),B_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),z_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),k_=new RegExp("^"+F_+O_+B_+z_+"$"),V_=["material","materials","bones","map"],hc=class{constructor(t,e,n){let r=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(U_,"")}static parseTrackName(t){let e=k_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);V_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=hc;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var Vo=class extends qr{constructor(){super();let t=new ar;t.deleteAttribute("uv");let e=new lr({side:an}),n=new lr,r=new Oo(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new De(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new De(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new De(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new De(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new De(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let u=new De(t,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let m=new De(t,n);m.position.set(-2.193,-.369,-5.547),m.rotation.set(0,.516,0),m.scale.set(3.875,3.487,2.986),this.add(m);let g=new De(t,Zr(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let _=new De(t,Zr(50));_.position.set(-16.109,18.021,-8.207),_.scale.set(.1,2.425,2.751),this.add(_);let v=new De(t,Zr(17));v.position.set(14.904,12.198,-1.832),v.scale.set(.15,4.265,6.331),this.add(v);let x=new De(t,Zr(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let f=new De(t,Zr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let p=new De(t,Zr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Zr(i){let t=new mi;return t.color.setScalar(i),t}globalThis.solarCamera=function(i,t,e,{min:n=.4,max:r=4,low:s=-1.42,high:o=1.42,joint:a,pan:l,home:c}={}){let u=(N,L,I)=>Math.max(L,Math.min(N,I)),m=t.active,g=!1,_=null,v=null,x=0,f=1,p,A=()=>{let[N,L]=m.values();return N&&L?Math.hypot(N.x-L.x,N.y-L.y):0},b=()=>{g=!1,m.clear(),_=v=null,i.style.cursor="grab",e()};i.style.touchAction="none",i.style.cursor="grab",i.addEventListener("pointerdown",N=>{N.button===2||m.size>=2||(i.setPointerCapture(N.pointerId),m.set(N.pointerId,{x:N.clientX,y:N.clientY}),i.style.cursor="grabbing",m.size===2?(g=!0,v=_=null,x=A(),f=t.magnify):v={x:N.clientX,y:N.clientY,t:N.timeStamp})}),i.addEventListener("pointermove",N=>{let L=m.get(N.pointerId);if(!L)return;let I=N.clientX,B=N.clientY,ot=I-L.x,y=B-L.y;if(m.set(N.pointerId,{x:I,y:B}),g){if(m.size<2)return;if(x<12){x=A(),f=t.magnify;return}t.magnify=u(f*A()/x,n,r)}else{v&&Math.hypot(I-v.x,B-v.y)>6&&(v=_=null);let E=a?.();if(E&&E!=="camera"){let Y=document.querySelector('[data-joint="'+E+'"]');Y&&(Y.value=String(+Y.value+(ot-y)*.5),Y.dispatchEvent(new Event("input",{bubbles:!0})))}else if(l&&(N.buttons===4||N.shiftKey||t.fixed))t.panX=u(t.panX+ot,-i.clientWidth*.75,i.clientWidth*.75),t.panY=u(t.panY+y,-i.clientHeight*.75,i.clientHeight*.75);else{let Y=u(2.6/Math.max(1,i.clientWidth),.003,.007);t.yaw-=u(ot,-60,60)*Y,t.pitch=u(t.pitch+u(y,-60,60)*Y,s,o)}}e()});function C(N){m.delete(N.pointerId)&&(N.type==="pointerup"&&v&&!g&&N.timeStamp-v.t<230&&Math.hypot(N.clientX-v.x,N.clientY-v.y)<7?_&&N.timeStamp-_.t<300&&Math.hypot(v.x-_.x,v.y-_.y)<24?(c?.(),_=null):_=v:_=null,v=null,m.size||(g=!1,i.style.cursor="grab"),e())}for(let N of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(N,C);return window.addEventListener("blur",b),i.addEventListener("wheel",N=>{N.preventDefault(),t.wheeling=!0,clearTimeout(p),p=setTimeout(()=>{t.wheeling=!1,e()},140),t.magnify=u(t.magnify*Math.exp(-u(N.deltaY,-240,240)*.0012),n,r),e()},{passive:!1}),window.ResizeObserver?(t.observer=new ResizeObserver(()=>e()),t.observer.observe(i)):window.addEventListener("resize",e),t};function _h(i,t){let e={active:new Map,pending:0};function n(){e.pending||(e.pending=requestAnimationFrame(()=>{e.pending=0,t(e)}))}return e.home=()=>{Object.assign(e,{yaw:-.77,pitch:.92,magnify:1,panX:0,panY:0}),n()},e.home(),globalThis.solarCamera(i,e,n,{low:.18,high:1.55,min:.32,max:8,pan:!0,home:e.home}),i.addEventListener("keydown",r=>{r.key==="0"&&e.home(),["+","-"].includes(r.key)&&(e.magnify=Math.max(.32,Math.min(8,e.magnify*(r.key==="+"?1.2:.83)))),n()}),e}var kn=i=>new z(...i),G_=new z(0,1,0),W_=2*Math.PI,vh=(i,t,e)=>Math.max(t,Math.min(i,e));function X_(i,t,e,n,r,s,o){let a=fa(t,o),l=new Uint8Array(e*e),c=new Uint8Array(e*e),u=e/n;for(let[m,g,_]of a){if(g<=0){for(let v=0;v<l.length;v++)l[v]++;continue}c.fill(0);for(let{points:v,indices:x}of i){let f=new Float32Array(v.length);for(let p=0;p<v.length;p+=3)f[p]=(v[p]-v[p+1]*m/g-r)*u+e/2,f[p+1]=(v[p+2]-v[p+1]*_/g-s)*u+e/2;for(let p=0;p<x.length;p+=3){let A=3*x[p],b=3*x[p+1],C=3*x[p+2];f[A+1]>f[b+1]&&([A,b]=[b,A]),f[b+1]>f[C+1]&&([b,C]=[C,b]),f[A+1]>f[b+1]&&([A,b]=[b,A]);let N=f[A+1],L=f[b+1],I=f[C+1];if(!(I<=0||N>=e||N===I))for(let B=Math.max(0,Math.ceil(N-.5));B<Math.min(e,I-.5);B++){let ot=B+.5,y=ot<L?A:b,E=ot<L?b:C,Y=f[A]+(ot-N)*(f[C]-f[A])/(I-N),G=f[y]+(ot-f[y+1])*(f[E]-f[y])/(f[E+1]-f[y+1]),tt=Math.max(0,Math.ceil(Math.min(Y,G)-.5)),lt=Math.min(e,Math.ceil(Math.max(Y,G)-.5));tt<lt&&c.fill(1,B*e+tt,B*e+lt)}}}for(let v=0;v<l.length;v++)l[v]+=c[v]}return l}function Jr(i,t=.34,e=.76){return new lr({color:i,roughness:t,metalness:e,side:Rn})}function bc(i){for(let t of[...i.children])t.geometry?.dispose(),t.material?.dispose(),i.remove(t)}function Vi(i,t,e,n){let r=new De(t,e);return r.position.copy(kn(n)),i.add(r),r}function ki(i,t,e,n,r,s,o=48){let a=kn(t),l=kn(e),c=l.clone().sub(a),u=Vi(i,new ys(r,n,c.length(),o),Jr(s),a.add(l).multiplyScalar(.5).toArray());return u.quaternion.setFromUnitVectors(G_,c.normalize()),u}function q_(i){let t=i.geometry,e=t.attributes.position.clone().applyMatrix4(i.matrixWorld).array;return{points:e,indices:t.index?.array||Uint32Array.from({length:e.length/3},(n,r)=>r),color:i.material.color}}function yh(i){let t=new qr,e=new Wr(-1,1,1,-1,.01,1e4),n,r;if(i.getContext("webgl2",{antialias:!0,preserveDrawingBuffer:!0})){n=new Ro({canvas:i,antialias:!0,preserveDrawingBuffer:!0});let K=new Vo,St=new Xr(n);t.environment=St.fromScene(K,.04).texture,K.dispose(),St.dispose(),t.environmentIntensity=.75,n.toneMapping=dc,n.toneMappingExposure=1.04}else r=i.getContext("2d");let s=new No(16775404,9008482,.9),o=new bs(16770747,3),a=new bs(13891327,2.4);a.position.set(-1,1,-2);let l=new $n,c=new $n,u=new $n;t.add(l,c,u,s,o,a);let m=document.createElement("canvas"),g=m.getContext("2d"),_=new Do(m);_.colorSpace=Cn,_.anisotropy=4;let v=Vi(t,new Gr(1,1),new mi({map:_,toneMapped:!1,side:Rn}),[0,0,0]);v.rotation.x=-Math.PI/2,t.background=new de(1449504);let x=_h(i,pt),f,p,A,b="scene",C=[],N=new z,L=150,I,B,ot,y,E=!1,Y,G=12683846,tt=1516327;function lt(K,St,yt){f=K,p=St,Y=yt,bc(l);let Et=new vn;Et.setAttribute("position",new hn(St.points,3)),Et.setIndex(new hn(St.indices,1));let Tt=Et.toNonIndexed();Tt.computeVertexNormals(),Et.dispose();let ne=new de(yt),et=[],ht=Tt.attributes.position;for(let At=0;At<ht.count;At+=3){let Wt=[At,At+1,At+2].every(Yt=>Math.hypot(ht.getY(Yt),ht.getZ(Yt))>K.radius*.998)||[At,At+1,At+2].every(Yt=>Math.abs(ht.getX(Yt))>K.length/2-.001)||[At,At+1,At+2].every(Yt=>ht.getY(Yt)<.001),ae=ne.clone().multiplyScalar(Wt?1.38:.055);for(let Yt=0;Yt<3;Yt++)et.push(ae.r,ae.g,ae.b)}Tt.setAttribute("color",new He(et,3));let Lt=Jr(16777215,.34,.54);Lt.vertexColors=!0,Lt.envMapIntensity=.48,Vi(l,Tt,Lt,[0,0,0]);let _t=K.radius,$t=K.length/2;for(let At of[-1,1]){let Wt=Vi(l,new Ms(_t*.29,_t*.014,8,42),Jr(G),[At*($t+.025),_t*.435,0]);Wt.rotation.y=Math.PI/2;for(let ae=0;ae<12;ae++){let Yt=W_*ae/12,U=fe=>[At*($t+.04),_t*(.435+fe*Math.cos(Yt)),_t*fe*Math.sin(Yt)];ki(l,U(.325),U(.38),_t*.009,_t*.009,G,6)}ki(l,[At*$t,_t*.435,0],[At*($t+.065),_t*.435,0],_t*.14,_t*.14,G,32);for(let[ae,Yt,U]of[[.06,.08,G],[.17,.022,15977348]]){let fe=At*($t-_t*ae),Zt=new ys(_t*1.013,_t*1.013,Yt*_t,80,1,!1,-Math.PI/2,Math.PI);Vi(l,Zt,Jr(U,.25),[fe,0,0]).rotation.set(-Math.PI/2,0,Math.PI/2)}}}function Z(K,St,yt,Et){(St!==p||Y!==Et.finish)&&lt(K,St,Et.finish),A=yt,A.references=Et.references,b=Et.view,x.fixed=b==="shadow"||b==="sun",E=Et.explode,bc(c),bc(u);let Tt=K.radius,ne=K.length,et=[[1,0,0],[0,1,0],[0,0,1]].map(nt=>kn(yt.forward(nt)));l.quaternion.setFromRotationMatrix(new Fe().makeBasis(...et));let ht=et[0].y>=0?-1:1,Lt=Math.min(...[0,1].map(nt=>nt*et[1].y))-Math.abs(et[2].y),_t=Math.abs(et[0].y)*ne/2+Tt*(1.55-Lt)+Et.lift;B=new z(0,_t,0),l.position.copy(B),E&&(l.position.y+=Tt*1.25);let $t=B.clone().addScaledVector(et[0],ht*ne/2).addScaledVector(et[1],Tt*.38),At=$t.clone().addScaledVector(et[0],ht*Tt*.55),Wt=nt=>[At.x,nt,At.z];ki(c,Wt(0),Wt(Tt*.15),Tt*1.12,Tt*1.12,tt),ki(c,Wt(Tt*.15),Wt(Tt*.19),Tt*1.1,Tt*1.08,G),ki(c,Wt(Tt*.19),Wt(Tt*.32),Tt*1.07,Tt*.91,2699571),ki(c,Wt(Tt*.32),Wt(Tt*.4),Tt*.42,Tt*.34,G),ki(c,Wt(Tt*.4),Wt(At.y),Tt*.24,Tt*.14,tt),ki(c,$t.toArray(),At.toArray(),Tt*.22,Tt*.24,G),Vi(c,new xs(Tt*.28,32,18),Jr(G,.22),At.toArray());let ae=Vi(c,new Ms(Tt*.74,.19,8,72),Jr(G),Wt(Tt*.325));ae.rotation.x=Math.PI/2,o.position.copy(kn(yt.world)).multiplyScalar(200),o.intensity=yt.alt>0?3.5:0,t.updateMatrixWorld(!0),C=[...l.children,...c.children].map(q_);let Yt=kn(yt.world),U=nt=>nt.clone().addScaledVector(Yt,-nt.y/Yt.y);I=yt.alt>.5?U(B):new z;let fe=new Bn;for(let nt of[B,I,new z,At])fe.expandByPoint(nt);let Zt=new Bn;for(let nt of[-ne/2,ne/2])for(let at of[-Tt,Tt]){let Mt=B.clone().addScaledVector(et[0],nt).addScaledVector(et[2],at);fe.expandByPoint(Mt),fe.expandByPoint(Mt.clone().addScaledVector(et[1],Tt)),yt.alt>2&&Zt.expandByPoint(U(Mt))}yt.alt>2&&fe.union(Zt),N=fe.getCenter(new z);let re=fe.getSize(new z);if(L=Math.max(re.x,re.z,re.y,ne)*1.09,b==="detail"&&(N=B.clone().addScaledVector(et[1],Tt*.4),L=ne*1.1),b==="shadow"&&yt.alt>2){N=I.clone();let nt=Zt.getSize(new z);L=Math.max(nt.x,nt.z,Tt*2)*1.12}if(y=N.clone(),y.y=0,ot=L*2.45,b==="scene"&&(N=B.clone().multiplyScalar(.5),L=Math.max(ne*2,_t*2),y=N.clone(),y.y=0,ot=Math.max(L*3.2,...yt.references.filter(nt=>nt.alt>=12).map(nt=>2.35*(_t+ne/2+Tt)/nt.world[1]))),Et.rays&&yt.alt>0&&!E){let nt=0,at=0;for(let Mt of K.cells){let mt=is(K,Mt,yt.local);if(mt.open?nt>=16:at>=5)continue;mt.open?nt++:at++;let wt=B.clone().add(kn(yt.forward([Mt.x,0,Mt.z]))),Qt=mt.open?U(wt):wt,gt=wt.clone().addScaledVector(Yt,mt.open?Tt*2.35:mt.end/Math.max(.001,yt.local[1])),Pt=new Lo(new vn().setFromPoints([gt,Qt]),new vs({color:mt.open?16760392:16736328,transparent:!0,opacity:.8,depthTest:!1}));Pt.renderOrder=5,u.add(Pt),mt.open&&Vi(u,new xs(.31,8,6),new mi({color:16757557}),Qt)}}let Jt=Et.fast,te=Jt?b==="scene"?896:512:i.clientWidth<500?1280:1536,jt=Jt?1:7,R=yt.alt>0?X_(C,yt.world,te,ot,y.x,y.z,jt):null;m.width=m.height=te;let M=g.createImageData(te,te),X=M.data,it=327;for(let nt=0;nt<te*te;nt++){let at=nt%te/te-.5,Mt=Math.floor(nt/te)/te-.5;it=it*16807%2147483647;let mt=(it/2147483647*7-3.5)*vh((.5-Math.max(Math.abs(at),Math.abs(Mt)))*22,0,1),wt=R?1-R[nt]/jt:0,Qt=(R?1:0)+vh((.5-Math.max(Math.abs(at),Math.abs(Mt)))*22,0,1)*(wt-(R?1:0)+.012*Math.sin(75*at+12*Mt));X[4*nt]=38+190*Qt+mt,X[4*nt+1]=42+171*Qt+mt,X[4*nt+2]=41+143*Qt+mt,X[4*nt+3]=255}g.putImageData(M,0,0),_.wrapS=_.wrapT=ui,_.repeat.set(41,41),_.offset.set(-20,-20),v.position.copy(y),v.scale.set(ot*41,ot*41,1),_.needsUpdate=!0,pt()}function pt(){if(!f)return;let K=i.clientWidth,St=i.clientHeight,yt=K/St,{yaw:Et,pitch:Tt}=x,ne=new z(Math.sin(Et)*Math.cos(Tt),Math.sin(Tt),Math.cos(Et)*Math.cos(Tt));b==="shadow"&&ne.set(0,1,1e-5),b==="sun"&&(ne=kn(A.world)),v.visible=b!=="sun",e.up.set(0,1,0),b==="shadow"&&e.up.set(...f.seasonal?[-1,0,0]:[0,0,-1]),e.position.copy(N).addScaledVector(ne,L*3),e.lookAt(N),e.updateMatrixWorld();let et=new Bn,ht=new z,Lt=kn(A.world),_t=U=>et.expandByPoint(U.clone().applyMatrix4(e.matrixWorldInverse));for(let U of C.slice(0,b==="detail"||b==="shadow"?1:C.length)){let fe=U.points;for(let Zt=0;Zt<fe.length;Zt+=3)ht.fromArray(fe,Zt),b!=="shadow"&&_t(ht),b==="shadow"&&A.alt>2&&_t(ht.addScaledVector(Lt,-ht.y/Lt.y))}if(b==="scene")for(let U of A.references){if(U.alt<12)continue;let fe=kn(U.world),Zt=C[0].points;for(let re=0;re<Zt.length;re+=3)ht.fromArray(Zt,re),_t(ht.addScaledVector(fe,-ht.y/fe.y))}et.isEmpty()&&_t(N);let $t=et.getSize(new z),At=et.getCenter(new z),Wt=Math.max(f.radius*1.6,$t.x/yt,$t.y)*1.17/x.magnify,ae=At.x-x.panX*Wt/St,Yt=At.y+x.panY*Wt/St;if(Object.assign(e,{left:ae-Wt*yt/2,right:ae+Wt*yt/2,top:Yt+Wt/2,bottom:Yt-Wt/2}),e.updateProjectionMatrix(),e.updateMatrixWorld(),l.visible=c.visible=b!=="shadow",u.visible=b==="scene",n)n.setPixelRatio(x.active.size?1:Math.min(devicePixelRatio,2)),n.setSize(K,St,!1),n.render(t,e);else{i.width=K,i.height=St;let U=X=>{let it=X.project(e);return[(1+it.x)*K/2,(1-it.y)*St/2,it.z]},fe=(X,it)=>U(y.clone().add(new z(X,0,it))),[Zt,re]=fe(-ot/2,-ot/2),[Jt,te]=fe(ot/2,-ot/2),[jt,R]=fe(-ot/2,ot/2);if(r.fillStyle=A.alt>0?"#e4d5b8":"#262a29",r.fillRect(0,0,K,St),r.save(),r.setTransform(Jt-Zt,te-re,jt-Zt,R-re,Zt,re),v.visible&&r.drawImage(m,0,0,1,1),r.restore(),b==="shadow")return;let M=[];for(let{points:X,indices:it,color:nt}of C){let at=[];for(let Mt=0;Mt<X.length;Mt+=3)at.push(U(new z().fromArray(X,Mt)));for(let Mt=0;Mt<it.length;Mt+=3){let[mt,wt,Qt]=[at[it[Mt]],at[it[Mt+1]],at[it[Mt+2]]];if((wt[0]-mt[0])*(Qt[1]-mt[1])>(Qt[0]-mt[0])*(wt[1]-mt[1]))continue;let gt=new ci(...[0,1,2].map(Pt=>new z().fromArray(X,it[Mt+Pt]*3))).getNormal(new z);M.push([mt,wt,Qt,mt[2]+wt[2]+Qt[2],(X===C[0].points?new de(Y):nt.clone()).multiplyScalar(.45+Math.max(0,gt.dot(kn(A.world)))).getStyle()])}}for(let[X,it,nt,,at]of M.sort((Mt,mt)=>mt[3]-Mt[3]))r.fillStyle=r.strokeStyle=at,r.lineWidth=.55,r.beginPath(),r.moveTo(...X.slice(0,2)),r.lineTo(...it.slice(0,2)),r.lineTo(...nt.slice(0,2)),r.closePath(),r.fill(),r.stroke();if(u.visible)for(let X of u.children.filter(it=>it.isLine)){let it=X.geometry.attributes.position;r.strokeStyle=X.material.color.getStyle(),r.beginPath();for(let nt=0;nt<2;nt++)r.lineTo(...U(new z().fromBufferAttribute(it,nt)).slice(0,2));r.stroke()}}}return{update:Z,state:x,draw:pt,webgl:!!n}}function xh({vertices:i,faces:t}){let e=new ArrayBuffer(84+50*t.length),n=new DataView(e);n.setUint32(80,t.length,!0);let r=84;for(let s of t){let[o,a,l]=s.map(_=>i[_]),c=a.map((_,v)=>_-o[v]),u=l.map((_,v)=>_-o[v]),m=[c[1]*u[2]-c[2]*u[1],c[2]*u[0]-c[0]*u[2],c[0]*u[1]-c[1]*u[0]],g=Math.hypot(...m);if(!g)throw Error("Tri\xE1ngulo degenerado");for(let _ of[...m.map(v=>v/g),...o,...a,...l])n.setFloat32(r,_,!0),r+=4;r+=2}return e}function Mh({vertices:i,faces:t}){let e=[];function n(C){let N="#"+(e.length+1);return e.push(N+"="+C+";"),N}let r=i.map(C=>n("CARTESIAN_POINT('',("+C.map(N=>N.toFixed(8)).join(",")+"))")),s=t.map(C=>{let N=n("POLY_LOOP('',("+C.map(Z=>r[Z]).join(",")+"))"),L=n("FACE_OUTER_BOUND('',"+N+",.T.)"),[I,B,ot]=C.map(Z=>i[Z]),y=B.map((Z,pt)=>Z-I[pt]),E=ot.map((Z,pt)=>Z-I[pt]),Y=[y[1]*E[2]-y[2]*E[1],y[2]*E[0]-y[0]*E[2],y[0]*E[1]-y[1]*E[0]],G=Z=>n("DIRECTION('',("+Z.map(pt=>(pt/Math.hypot(...Z)).toFixed(10)).join(",")+"))"),tt=n("AXIS2_PLACEMENT_3D('',"+r[C[0]]+","+G(Y)+","+G(y)+")"),lt=n("PLANE('',"+tt+")");return n("FACE_SURFACE('',("+L+"),"+lt+",.T.)")}),o=n("CLOSED_SHELL('',("+s.join(",")+"))"),a=n("FACETED_BREP('SunMagic',"+o+")"),l=n("(LENGTH_UNIT()NAMED_UNIT(*)SI_UNIT(.MILLI.,.METRE.))"),c=n("(NAMED_UNIT(*)PLANE_ANGLE_UNIT()SI_UNIT($,.RADIAN.))"),u=n("(NAMED_UNIT(*)SI_UNIT($,.STERADIAN.)SOLID_ANGLE_UNIT())"),m=n("(GEOMETRIC_REPRESENTATION_CONTEXT(3)GLOBAL_UNIT_ASSIGNED_CONTEXT(("+[l,c,u].join(",")+"))REPRESENTATION_CONTEXT('','3D'))"),g=n("FACETED_BREP_SHAPE_REPRESENTATION('',("+a+"),"+m+")"),_=n("APPLICATION_CONTEXT('automotive design')");n("APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,"+_+")");let v=n("PRODUCT_CONTEXT('',"+_+",'mechanical')"),x=n("PRODUCT('Mask','Mask','',("+v+"))"),f=n("PRODUCT_DEFINITION_FORMATION('','',"+x+")"),p=n("PRODUCT_DEFINITION_CONTEXT('part definition',"+_+",'design')"),A=n("PRODUCT_DEFINITION('','',"+f+","+p+")"),b=n("PRODUCT_DEFINITION_SHAPE('','',"+A+")");return n("SHAPE_DEFINITION_REPRESENTATION("+b+","+g+")"),`ISO-10303-21;
HEADER;
FILE_DESCRIPTION(('Mask'),'2;1');
FILE_NAME('mask.step','`+new Date().toISOString()+`',('SunMagic'),('SunMagic'),'SunMagic','SunMagic','');
FILE_SCHEMA(('AUTOMOTIVE_DESIGN'));
ENDSEC;
DATA;
`+e.join(`
`)+`
ENDSEC;
END-ISO-10303-21;`}var $_={digital:["Hora en la sombra","Elige Aplicar 10:00 \u2013 16:00. Con intervalos de 20 minutos se tallan 19 estados, incluidos ambos extremos. La hora central es 13:00 solar. Selecciona Sombra y compara las 12:00, las 12:10 y las 12:20. Las transiciones pueden perder segmentos.","Declinaci\xF3n de dise\xF1o fija la \xE9poca de tallado. Aplicar 10:00 \u2013 16:00 la toma de la fecha elegida, restablece la ranura proporcional al di\xE1metro y ajusta la inclinaci\xF3n entre el centro y los extremos. Ajustar a la fecha mueve solo el soporte. Un cambio de estaci\xF3n puede exigir otra pieza. Para personalizar la ventana usa centro \xB1 (estados \u2212 1) \xD7 intervalo / 2. Admite un m\xE1ximo de ocho horas. Los estados son impares. Para hacer m\xE1s peque\xF1o el cuerpo prueba Optimizar tama\xF1o e intervalo. Compara di\xE1metros y ranuras conservando el horario, penaliza intervalos largos y tabiques inferiores a 0,35 mm quedan excluidos. Verifica la propuesta con Evaluar dise\xF1o."],video:["Secuencia de luz","Usa el ejemplo del sol o carga un v\xEDdeo local. Se extrae una muestra del centro de cada tramo del clip y se convierte en una matriz de 24 \xD7 16 celdas con umbral de luminancia del 50 %. El eje temporal de reproducci\xF3n es la hora solar.","Para empezar configura cinco estados y un clip con un c\xEDrculo blanco que cruza un fondo negro. Compara el primer y \xFAltimo estado. Si cambias la cantidad de estados tras importar, se reutilizan las muestras m\xE1s cercanas. Vuelve a importar para muestrear el original. Guarda JSON para conservar las matrices."],picture:["Im\xE1genes por orientaci\xF3n","Selecciona im\xE1genes en el orden de lectura. El navegador ajusta cada una a 24 \xD7 16 celdas sin deformarla y a\xF1ade fondo negro. La luz pasa por las zonas claras. Una silueta simple da mejor resultado que una fotograf\xEDa con tonos medios.","Prueba tres estados y tres im\xE1genes de luna creciente, llena y menguante. Compara sus contornos en Sombra. Si se repiten dibujos, comprueba el n\xFAmero de originales. Si se mezclan, aumenta el intervalo o reduce el ancho de ranura. Conserva los originales aparte del JSON."],poem:["Versos que aparecen al Sol","Escribe un verso por l\xEDnea, hasta 18 caracteres. Cada l\xEDnea se rasteriza en 14 filas. Cuando se acaban los versos, el ciclo vuelve al primero. La tipograf\xEDa y la longitud del verso m\xE1s largo determinan el tama\xF1o de la matriz.","Prueba tres l\xEDneas cortas con tres estados. Avanza por los botones horarios y comprueba los huecos de las letras en Sombra. Si desaparecen trazos finos, compara Serif y Sans, reduce el texto o ampl\xEDa el di\xE1metro. Revisa las letras tras exportar, especialmente sus centros."],calendar:["Estaciones y declinaci\xF3n","En este taller el cuerpo gira 90\xB0 para seleccionar por declinaci\xF3n. Comprueba los accesos de marzo, junio, septiembre y diciembre al mediod\xEDa solar. Los tres motivos representan aproximadamente \u221223\xB0, 0\xB0 y +23\xB0. La misma declinaci\xF3n puede repetirse en dos fechas.","Prueba junio y diciembre en Zaragoza y despu\xE9s en Buenos Aires. La altura cambia con la latitud y la estaci\xF3n. La gr\xE1fica compara el motivo estacional a lo largo del d\xEDa, aunque la referencia de lectura es el mediod\xEDa. Para calibrar, nivela la mesa y comprueba el motivo de un equinoccio."]};function Sh(i,t,e){let[n,r,s]=$_[t];i.querySelector("h2").textContent=e+" \xB7 Manual",i.querySelector("ol").insertAdjacentHTML("beforebegin",`<h3>${n}</h3><p>${r}</p><p>${s}</p>
 <svg role="img" aria-label="Secci\xF3n del cuerpo con un rayo que cruza el canal y otro que choca contra la pared" viewBox="0 0 360 155">
 <rect width="360" height="155" rx="12" fill="#11191c"/>
 <path d="M66 98 A85 85 0 0 1 236 98Z" fill="#45605c"/>
 <path d="M110 15L150 98H166L126 15" fill="#11191c"/>
 <path stroke="#edc489" stroke-width="3" d="M114 7L178 140M169 134l9 6 1-10"/>
 <path stroke="#ff857c" stroke-width="3" d="M167 6L139 43m-5-5 10 10m0-10-10 10"/>
 <path stroke="#b3bfc1" d="M10 142H350"/>
 <g font-size="12" fill="#f3f4ed"><text x="12" y="21">Entrada</text><text x="242" y="46">Pared</text><text x="242" y="91">Salida</text><text x="194" y="132">Luz en la mesa</text></g></svg>
 <h3>Orientaci\xF3n y ajuste</h3>`),i.insertAdjacentHTML("beforeend",`<h3>Recorrido y lectura</h3><p>El Sol recorre 15\xB0 por hora solar. El \xE1ngulo horario es (minutos solares \u2212 720) / 4 grados. La altura h cumple sen h = sen \u03C6 sen \u03B4 + cos \u03C6 cos \u03B4 cos H, con latitud \u03C6, declinaci\xF3n \u03B4 y \xE1ngulo H. Los l\xEDmites son el cruce geom\xE9trico del horizonte, al minuto. La hora civil incorpora longitud, ecuaci\xF3n del tiempo y zona horaria.</p>
 <p>Simular avanza hasta el ocaso a la velocidad elegida. En equipos lentos puede saltar fotogramas. Si la sombra sale del encuadre fijo, elige Sombra. Por debajo de 2\xB0 puede quedar fuera de la mesa. Usa Detalle para ver el cuerpo y \u27F2 para restablecer la c\xE1mara.</p>
 <h3>C\xF3mo interpretar la gr\xE1fica</h3><p>La franja de fondo marca el programa. Las barras verdes indican transmisi\xF3n media, las marcas rojas la mayor fuga. La banda inferior resume el diagn\xF3stico. Clara exige se\xF1al \u2265 60 %, diferencia con fuga \u2265 45 puntos y ninguna celda perdida o intrusa al umbral del 25 %. Fuera del programa, cualquier luz atravesando las celdas se eval\xFAa como fuga, salvo en el calendario.</p>
 <p>La gr\xE1fica usa el centro de cada celda. Pulsa en ella y pausa para muestrear cinco puntos por celda y siete direcciones solares. Inspecci\xF3n de canales permite cegar una celda y comprobar c\xF3mo cambia la proyecci\xF3n. La luz puede cruzar conductos contiguos. El diagn\xF3stico no garantiza que el ojo distinga las cifras.</p>
 <h3>Fabricaci\xF3n y control</h3><p>Guarda JSON. Exporta el cuerpo en STL, STEP facetado u OpenSCAD en mil\xEDmetros. El pedestal y el acabado son ilustrativos. Fabrica primero una secci\xF3n de prueba en material opaco, sin soportes atrapados en los canales. Mide los tabiques y comprueba la limpieza de las salidas. Monta sobre una mesa mate nivelada y alinea el eje de referencia con el meridiano geogr\xE1fico. Comprueba la lectura central y dos laterales antes de fijar la orientaci\xF3n.</p>`)}var $=i=>document.getElementById(i),gi=i=>document.querySelector(i),En=i=>[Math.floor(i/60),i%60].map(t=>String(t).padStart(2,"0")).join(":"),bh=i=>Math.round(i*100)+" %",Y_=[[41.65,-.89,"Europe/Madrid"],[40.42,-3.7,"Europe/Madrid"],[-.18,-78.47,"America/Guayaquil"],[-34.6,-58.38,"America/Argentina/Buenos_Aires"],[-33.87,151.21,"Australia/Sydney"]],Z_=["75557","26227","71747","71717","55711","74717","74757","71111","75757","75717","01010"];function J_(i){return Array.from({length:5},(t,e)=>Array.from(i).flatMap(n=>{let r=Z_[n===":"?10:+n][e];return n===":"?[+r,0]:[r>>2,r>>1&1,r&1,0]}).slice(0,-1))}function Jo(i,t,e,n){let r=document.createElement("canvas");r.width=t,r.height=e;let s=r.getContext("2d");s.font="bold "+(e-1)+"px "+(n==="Serif"?"Georgia":"Arial"),s.textAlign="center",s.textBaseline="middle",s.fillText(i,t/2,e/2,t-1);let o=s.getImageData(0,0,t,e).data;return Array.from({length:e},(a,l)=>Array.from({length:t},(c,u)=>+(o[4*(l*t+u)+3]>85)))}var Tc={digital:{name:"SunDigital",intro:"Dise\xF1a un reloj de luz y comprueba la separaci\xF3n entre cifras.",frames:i=>i.map(t=>$("font").value==="Digital"?J_(En(t)):Jo(En(t),31,13,$("font").value))},...window.solarModules},Ko=!!window.solarModules,en=Object.prototype.hasOwnProperty.call(Tc,location.hash.slice(1))?location.hash.slice(1):"digital",hr=Tc[en];if(Ko){gi("#brand span").textContent="SunMagic";for(let[i,t]of Object.entries(Tc)){let e=document.createElement("button");e.textContent=t.name,e.setAttribute("aria-pressed",en===i),e.onclick=()=>location.hash=i,gi("nav").append(e)}gi("nav").insertAdjacentHTML("beforeend",'<a class="link" href="/sunring-design/">SunRing</a>'),window.onhashchange=()=>location.reload(),gi("nav").querySelector("[aria-pressed=true]").scrollIntoView({block:"nearest",inline:"nearest"})}gi("h1").textContent=Ko?hr.name:"Gnomon digital";document.title=hr.name+" \xB7 Taller solar";var _i=en==="calendar",Ie=i=>Number($(i).value),Eh=new URL(".",document.currentScript.src);$("old").href=new URL(Ko?"laminas.html":"sundigital/laminas.html",Eh)+location.hash;gi(".intro").textContent=hr.intro;$("date").value=new Date().toISOString().slice(0,10);$("trim").value=_i?0:pn($("date").value).toFixed(2);$("fontLabel").hidden=!["digital","poem"].includes(en);hr.setup?.({$,letters:Jo,refresh:()=>Wn(!1)});_i&&($("trim").value=0,$("trim").disabled=!0,$("align").hidden=!0);$("designLabel").hidden=en!=="digital";en==="digital"?($("designDelta").value=$("trim").value,$("trim").value=Fs(Ie("designDelta"),180).toFixed(2),$("center").value="13:00",$("count").value=19,$("width").value=.66):$("fit").hidden=!0;Ko||($("brand").href="/sunmagic/",gi("#brand span").textContent="SunMagic");en!=="digital"&&($("width").value=_i?.64:.52);var Ac=[...document.querySelectorAll("input:not([type=file]):not([type=range]),select,textarea")].filter(i=>i.id),jo=()=>Object.fromEntries(Ac.map(i=>[i.id,i.value])),Th=jo(),Ah="sunmagic.3."+en;function Kr(i){for(let t of Ac)typeof i?.[t.id]=="string"&&(t.value=i[t.id])}var K_=["lat","lon","city","zone","date"];try{let i=JSON.parse(localStorage.getItem(Ah));i&&!i.designDelta&&($("designDelta").value=0),Kr(i),Kr(JSON.parse(localStorage.getItem("solar.place.3")))}catch{}var vi=yh($("scene"));$("render").textContent=vi.webgl?"WebGL 2":"Canvas 3D";var be,Go=0,Cc=[],Wo,Ee,Hi,wc,In,pe,Vn,Ln,Xo,qo,Jn=!1,yn=-1,Ts="scene",yi=0,wh="",Hn,$o,Yo=i=>$(i).getAttribute("aria-pressed")==="true",xi=(i,t)=>$(i).setAttribute("aria-pressed",String(t));function Kn(){clearTimeout(Xo),Xo=null,$("play").textContent="\u25B6 Simular"}function Cs(){cancelAnimationFrame(qo),qo=null,xi("spin",!1)}function Rc(i){Jn=!1,Go++,Kn(),$("status").hidden=!1,$("status").textContent=i,$("scene").hidden=!0;for(let t of["play","export","audit","block","save","auto","minute"])$(t).disabled=!0}function Wn(i=!0){if(Wo){$("fit").disabled=!1,yi++,Kn(),clearTimeout($o),$("report").textContent="";try{if(Ac.some(n=>!["col","row"].includes(n.id)&&!n.checkValidity()))throw Error("Revisa los valores y l\xEDmites del dise\xF1o.");In=$("center").valueAsNumber/6e4,Vn=parseInt($("interval").value);let t=Ie("count");if(!Number.isInteger(In)||!t||!Vn||t%2===0||t>97||t<3||(t-1)*Vn>480)throw Error("Elige un n\xFAmero impar de estados y un m\xE1ximo de ocho horas.");if(_i&&(t!==3||In!==720||Vn!==30))throw Error("Par\xE1metros de calendario incorrectos.");if(pe=Array.from({length:t},(n,r)=>In+(r-(t-1)/2)*Vn),pe[0]<0||pe[t-1]>=1440)throw Error("La ventana debe caber en el d\xEDa solar.");ga($("date").value,In,Ie("lon"),$("zone").value),wc=hr.frames(pe,{$,letters:Jo,clock:En,declination:pn});let e=JSON.stringify([wc,Ie("diam"),Ie("width"),Vn,yn,Ie("ratio"),Ie("designDelta")]);if(e!==wh){let n=da(wc,Ie("diam")/2,Ie("width"),Vn,_i,yn);en==="digital"&&ma(n,Ie("designDelta"),Vn),n.seasonal=_i;let r=Ie("ratio")/100;n.axial*=r,n.slot*=r,n.length=n.cols*n.axial+n.radius*.44;for(let s of n.columns)s.x*=r;for(let s of n.cells)s.x*=r;if(n.width>=n.pitch*.96)throw Error("Las ranuras se unen en la salida. Reduce su anchura o aumenta el di\xE1metro.");if(n.columns.reduce((s,o)=>s+o.cuts.length,0)>8500)throw Error("M\xE1s de 8500 conductos. Reduce los estados o la resoluci\xF3n.");Hi=Wc(Wo,n),Ee=n,wh=e}for(let[n,r]of[["col",Ee.cols],["row",Ee.rows]])$(n).max=r,$(n).value=Math.max(1,Math.min(r,Math.round(Ie(n))||1));be=Xc(Ie("lat"),pn($("date").value)),$("minute").min=be.start,$("minute").max=be.end,$("rise").textContent=be.kind==="normal"?"\u2191 "+En(be.start):be.kind==="day"?"D\xEDa polar":"Noche polar",$("set").textContent=(be.kind==="normal"?"\u2193 ":"")+En(be.end),$("minute").disabled=$("play").disabled=!1,$("strip").replaceChildren();for(let n of pe){let r=document.createElement("button");r.textContent=En(n),r.disabled=n<be.start||n>be.end||be.kind==="night",r.onclick=()=>{Kn(),Gn(n)},$("strip").append(r)}$("span").textContent=Ee.cols+" \xD7 "+Ee.rows+" celdas \xB7 "+En(pe[0])+" \u2013 "+En(pe[t-1]),$("size").textContent=$("dimensions").textContent=Ee.length.toFixed(1)+" \xD7 "+(2*Ee.radius).toFixed(1)+" \xD7 "+Ee.radius.toFixed(1)+" mm \xB7 Tabique "+(Ee.axial-Ee.slot).toFixed(2)+" mm \xB7 "+(Hi.volume/1e3).toFixed(1)+" cm\xB3",$("status").hidden=!0,$("scene").hidden=!1;for(let n of["play","export","audit","block","save","auto","minute"])$(n).disabled=!1;Jn=!0,Cc=[],tv(++Go),Gn(i?In:Ln??In);try{localStorage.setItem(Ah,JSON.stringify(jo())),localStorage.setItem("solar.place.3",JSON.stringify(Object.fromEntries(K_.map(n=>[n,$(n).value]))))}catch{}}catch(t){Rc(t instanceof RangeError?"Revisa fecha y zona horaria.":t.message)}}}var Mi=(i,t)=>Ns(Ie("lat"),t,i,In,Ie("trim"),_i,Ie("offset")),As=(i,t)=>_i?t<-11.72?0:t>11.72?2:1:Math.round((i-pe[0])/Vn);function j_(i=!1){Jn&&vi.update(Ee,Hi,Hn,{view:Ts,references:[720,In].map(t=>Mi(t,pn($("date").value))),fast:i,rays:Yo("rays"),explode:Yo("explode"),lift:Ie("lift"),finish:$("finish").value})}function Gn(i,t=!1){if(!Jn)return;Ln=i=Math.min(be.end,Math.max(be.start,Math.round(i))),$("minute").value=i;let e=$("date").value,n=pn(e);Hn=Mi(i,n);let r=Rh(i,n),s=ei(Ee,Hn,r,!t);$("state").textContent=Q_[pa(Hn,s,r>=0)],Ec(),gi("output").textContent=En(i),$("civil").textContent=ga(e,i,Ie("lon"),$("zone").value),$("metrics").innerHTML=["Altura "+Hn.alt.toFixed(1)+"\xB0","Se\xF1al "+bh(s.signal),"Fuga "+bh(s.leak),s.ghosts+" intrusos",s.lost+" apagados","\u03B4 "+n.toFixed(1)+"\xB0"].map(a=>"<span>"+a+"</span>").join(""),$("notice").textContent=[r<0?"Fuera del horario del dise\xF1o":"",Hn.alt<=0?"Sol bajo el horizonte":Hn.alt<=2?"Incidencia rasante. La sombra puede salir del receptor.":s.lost||s.ghosts?"Lectura incompleta o mezclada":"",Ee.axial-Ee.slot<.35?"Tabiques menores de 0,35 mm":"",Yo("explode")?"Despiece ilustrativo. Vuelve al montaje para medir la sombra.":"",yn>=0?"P\xEDxel cegado":"",t?"Vista r\xE1pida \xB7 rayo central":""].filter(Boolean).join(" \xB7 "),Array.from($("strip").children).forEach((a,l)=>a.setAttribute("aria-pressed",String(pe[l]===i)));let o=$("strip").querySelector('[aria-pressed="true"]');if(o){let a=$("strip");a.scrollLeft+=o.getBoundingClientRect().left-a.getBoundingClientRect().left-(a.clientWidth-o.offsetWidth)/2}j_(t),Ch()}var Zo=()=>Ee.cells[(Ie("row")-1)*Ee.cols+Ie("col")-1];function Ch(){if(!Jn||!Zo())return;let i=$("cut").getContext("2d"),t=Zo(),e=Ee.radius,n=275/e;i.setTransform(1,0,0,1,0,0),i.fillStyle="#efe5cd",i.fillRect(0,0,600,340),i.translate(300,307),i.scale(n,-n),i.beginPath(),i.arc(0,0,e,0,Math.PI),i.closePath(),i.fillStyle="#263437",i.fill(),i.save(),i.clip(),i.fillStyle="#efe5cd";for(let{z:s,slope:o}of Ee.columns[t.col].cuts)i.beginPath(),i.moveTo(s-Ee.width/2,0),i.lineTo(s+Ee.width/2,0),i.lineTo(s+Ee.width/2+o*e,e),i.lineTo(s-Ee.width/2+o*e,e),i.fill();i.restore();let r=is(Ee,t,Hn.local);i.lineWidth=3/n,i.strokeStyle=r.open?"#c06a00":"#fa5132",i.beginPath(),i.moveTo(t.z,0),i.lineTo(t.z+r.end*Hn.local[2]/Math.max(Hn.local[1],1e-8),r.end),i.stroke(),i.beginPath(),i.arc(t.z,0,5/n,0,Math.PI*2),i.fillStyle=i.strokeStyle,i.fill(),$("probe").textContent=Hn.alt<=0?"Noche":(r.open?"Paso libre":"Bloqueado")+" \xB7 Profundidad Y "+r.end.toFixed(2)+" mm",$("block").textContent=yn>=0?"Restaurar p\xEDxel":"Cegar p\xEDxel"}$("block").onclick=()=>{Zo()&&(yn=yn>=0?-1:Zo().id,Wn(!1))};$("city").onchange=()=>{let i=Y_[$("city").selectedIndex];i&&["lat","lon","zone"].forEach((t,e)=>$(t).value=i[e])};$("date").onchange=()=>Wn(!1);gi("aside").onchange=i=>{if(i.target.type!=="file"){if(i.target.id==="interval"&&en==="digital"){let t=(Ie("count")-1)*Vn/2;$("count").value=1+2*Math.max(1,Math.min(48,Math.floor(t/parseInt($("interval").value))))}if(["lat","lon","zone"].includes(i.target.id)&&($("city").value="Personalizada"),["row","col"].includes(i.target.id))return Ch();["count","center","interval","font"].includes(i.target.id)&&(yn=-1),Wn(["count","center","interval"].includes(i.target.id))}};$("align").onclick=()=>{let i=pn($("date").value);$("trim").value=(en==="digital"&&Ie("designDelta")!==0?Fs(i,(Ie("count")-1)*parseInt($("interval").value)/2):i).toFixed(2),Wn(!1)};$("auto").onclick=async()=>{Kn();let i=++yi,t=pn($("date").value),e=Math.min(6,Ee.pitch*.89,Ee.radius*Math.tan(Vn*Math.PI/720)*1.32),n=-1/0,r=Ee.width;$("auto").disabled=!0,$("audit").disabled=!0,$("fit").disabled=!0;let s=Math.max(1,Math.ceil((pe[pe.length-1]-pe[0])*Ee.cells.length*pe.length/18e4));for(let o=4;o<=13;o++){if($("notice").textContent="Evaluando ranura "+(o-3)+" de 10\u2026",await new Promise(u=>setTimeout(u,0)),i!==yi)return;let a={...Ee,width:Math.max(.05,o*e/13)},l=0,c=new Set(pe);for(let u=pe[0];u<=pe[pe.length-1];u+=s)c.add(u);for(let u of c){let m=ei(a,Mi(u,t),As(u,t),!0);l+=(pe.includes(u)?3:1)*((m.signal>=.6&&!m.ghosts&&!m.lost?1:0)+m.signal*.1-m.leak*.25)}l>n&&(n=l,r=a.width)}$("width").value=r.toFixed(3),Wn(!1),$("notice").textContent+=" \xB7 Ranura elegida "+r.toFixed(3)+" mm entre diez opciones. Paso de prueba "+s+" min."};$("minute").oninput=i=>{Kn(),Gn(+i.target.value,!0),clearTimeout($o),$o=setTimeout(()=>Gn(Ln),160)};$("play").onclick=()=>{if(clearTimeout($o),Xo){Kn(),Gn(Ln);return}Ln>=be.end&&Gn(be.start,!0),$("play").textContent="\u2161 Pausa";let i=performance.now(),t=Ln>=be.end?be.start:Ln;function e(){let n=performance.now();if(t+=Math.min(1,(n-i)/1e3)*Ie("speed"),i=n,t>=be.end){Kn(),Gn(be.end);return}Math.floor(t)!==Ln&&Gn(Math.floor(t),!0),Xo=setTimeout(e,32)}e()};$("scene").addEventListener("pointerdown",Cs);document.addEventListener("visibilitychange",()=>{document.hidden&&(Kn(),Cs())});function dr(i){Ts=i;for(let t of["sceneView","shadow","sun","detail"])xi(t,(t==="sceneView"?"scene":t)===Ts);i!=="scene"&&(Cs(),xi("explode",!1),xi("rays",!1)),vi.state.home(),Gn(Ln)}$("sceneView").onclick=()=>dr("scene");$("detail").onclick=()=>dr("detail");$("shadow").onclick=()=>dr("shadow");$("sun").onclick=()=>dr("sun");for(let i of["rays","explode"])$(i).onclick=()=>{let t=Yo(i);Ts!=="scene"&&dr("scene"),xi(i,!t),xi(i==="rays"?"explode":"rays",!1),Gn(Ln)};$("spin").onclick=()=>{if(qo)return Cs();Ts!=="scene"&&dr("scene"),xi("spin",!0);function i(){vi.state.yaw+=.009,vi.draw(),qo=requestAnimationFrame(i)}i()};$("reset").onclick=()=>{Cs(),xi("explode",!1),xi("rays",!1),dr("scene")};for(let i of["minus","plus"])$(i).onclick=()=>{vi.state.magnify=Math.max(.32,Math.min(8,vi.state.magnify*(i==="plus"?1.25:.8))),vi.draw()};$("audit").onclick=async()=>{let i=++yi,t=+$("date").value.slice(0,4),e=(Date.UTC(t+1,0,1)-Date.UTC(t,0,1))/864e5,n=c=>c.signal>=.6&&!c.ghosts&&!c.lost,r=0,s=0,o=0;$("audit").disabled=!0,$("auto").disabled=!0,$("fit").disabled=!0;let a=()=>new Promise(c=>setTimeout(c,0));for(let c=0;c<e;c++){if(c%8===0&&($("report").textContent="D\xEDa "+(c+1)+" de "+e,await a(),i!==yi))return;let u=pn(new Date(Date.UTC(t,0,c+1)).toISOString().slice(0,10));n(ei(Ee,Mi(In,u),As(In,u),!1))&&r++}let l=pn($("date").value);for(let c=pe[0];c<=pe[pe.length-1];c++){if(c%5===0&&($("report").textContent="Comprobando "+En(c),await a(),i!==yi))return;n(ei(Ee,Mi(c,l),As(c,l),!0))?pe.includes(c)&&o++:s++}$("report").textContent=r+" de "+e+` d\xEDas con paso central correcto (rayo central, ajuste fijo).
`+o+" de "+pe.length+" estados y "+s+" minutos d\xE9biles de "+(pe[pe.length-1]-pe[0]+1)+" en la fecha elegida (35 muestras por celda). Umbral medio 60 %, intrusos y p\xE9rdidas al 25 %.",$("audit").disabled=!1,$("auto").disabled=!1,$("fit").disabled=!1};function Ho(i,t){let e=document.createElement("a");e.href=URL.createObjectURL(new Blob([t])),e.download="sun"+en+"-gnomon."+i,e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),3e4)}Sh($("guide"),en,hr.name);$("help").textContent="Manual";$("help").onclick=()=>{$("guide").showModal(),$("guide").scrollTop=0};$("export").onclick=()=>$("files").showModal();$("save").onclick=()=>Ho("json",JSON.stringify({mode:en,version:3,values:jo(),blocked:yn}));$("formats").onclick=i=>{if(i.target.tagName!=="BUTTON"||!Jn)return;let t=i.target.textContent.toLowerCase();if(t==="json")return $("save").click();if(t==="png")return vi.draw(),$("scene").toBlob(r=>Ho(t,r));if(t==="step"&&Hi.indices.length>95e3)return alert("Malla extensa. Utiliza STL o reduce los estados.");let e=[],n=[];for(let r=0;r<Hi.points.length;r+=3)e.push(Array.from(Hi.points.subarray(r,r+3)));for(let r=0;r<Hi.indices.length;r+=3)n.push(Array.from(Hi.indices.subarray(r,r+3)));if(t==="openscad")return Ho("scad","polyhedron(points="+JSON.stringify(e)+",faces="+JSON.stringify(n.map(r=>r.reverse()))+",convexity=30);");Ho(t,(t==="step"?Mh:xh)({vertices:e,faces:n}))};$("load").onchange=async i=>{let t=jo(),e=yn;try{let n=i.target.files[0];if(!n||n.size>3e6)throw Error();let r=JSON.parse(await n.text());if(r.mode!==en||![2,3].includes(r.version)||typeof r.values!="object"||(r.version===2&&(delete r.values.width,Kr(Th)),r.values.designDelta||($("designDelta").value=0),Kr(r.values),yn=Number.isInteger(r.blocked)?r.blocked:-1,Wn(),!Jn))throw Error();r.version===2&&alert("Se recuperaron los par\xE1metros comunes. Para los planos originales usa el taller de l\xE1minas.")}catch{Kr(t),yn=e,Wn(),alert("Proyecto incompatible. Se conserva el dise\xF1o anterior.")}i.target.value=""};$("defaults").onclick=()=>{Kr(Th),yn=-1,Wn(),$("reset").click()};var Q_={clear:"Clara",weak:"Transici\xF3n",blank:"Sin lectura",night:"Sin Sol",ghost:"Intrusos"},Rh=(i,t)=>_i?As(i,t):i<pe[0]||i>pe[pe.length-1]?-1:As(i,t);function Ec(){let i=$("curve"),t=Math.max(500,Math.round(i.clientWidth*1.8));i.width!==t&&(i.width=t);let e=i.getContext("2d"),n=i.width,r=i.height,s=a=>n*(a-be.start)/Math.max(1,be.end-be.start);e.fillStyle="#10181b",e.fillRect(0,0,n,r),e.fillStyle="#243134",e.fillRect(s(pe[0]),0,s(pe[pe.length-1])-s(pe[0]),r);let o={clear:"#81d6bc",weak:"#edc489",ghost:"#ff857c",night:"#283133",blank:"#566467"};for(let[a,l,c,u,m]of Cc)e.fillStyle=o[u],e.fillRect(s(a),109,Math.ceil(s(a+m)-s(a)),10),e.fillStyle="#81d6bc",e.fillRect(s(a),104-l*96,Math.ceil(s(a+m)-s(a)),l*96),e.fillStyle="#ff857c",c&&e.fillRect(s(a),104-c*96,Math.ceil(s(a+m)-s(a)),4);e.fillStyle="#c7d0cf",e.font="19px system-ui",e.textAlign="center";for(let a=0;a<1440;a+=120)s(a)>29&&s(a)<n-29&&e.fillText(En(a),s(a),145);Number.isFinite(Ln)&&(e.fillStyle="#fff",e.fillRect(Math.min(n-3,s(Ln)),0,3,118))}async function tv(i){let t=pn($("date").value),e=Math.max(1,Math.ceil((be.end-be.start)/350));$("summary").textContent="Calculando el d\xEDa\u2026";let n=[...new Set([...pe.filter(a=>a>=be.start&&a<=be.end),be.end])];for(let a=be.start;a<be.end;a+=e)n.push(a);let r=[...new Set(n)].sort((a,l)=>a-l),s=0,o=performance.now();for(let[a,l]of r.entries()){if(i!==Go)return;let c=Mi(l,t),u=Rh(l,t),m=ei(Ee,c,u,!1),g=pa(c,m,u>=0);Cc.push([l,m.signal,m.leak,g,(r[a+1]??l+1)-l]),g==="clear"&&s++,performance.now()-o>14&&(Ec(),await new Promise(_=>setTimeout(_,10)),o=performance.now())}i===Go&&(Ec(),$("summary").textContent=s+" de "+r.length+" muestras claras \xB7 cada "+e+" min y en los estados. Estimaci\xF3n central. Verde indica se\xF1al y rojo, fuga. Toca la gr\xE1fica para inspeccionar.")}$("curve").onclick=i=>{if(!Jn)return;Kn();let t=i.target.getBoundingClientRect();Gn(be.start+(be.end-be.start)*(i.clientX-t.left)/t.width)};$("six").hidden=en!=="digital";$("six").onclick=()=>{$("center").value="13:00",$("count").value=1+360/parseInt($("interval").value),yn=-1,$("width").value=(.66*Ie("diam")/30).toFixed(3),$("designDelta").value=pn($("date").value).toFixed(2),$("align").click()};$("fit").onclick=async()=>{if(!Jn||en!=="digital")return;Kn();let i=++yi,t=pn($("date").value),e=(pe[pe.length-1]-pe[0])/2,n=[5,10,15,20,30,60].filter(o=>e%o===0&&e/o<=48),r,s=[];$("fit").disabled=!0,$("auto").disabled=$("audit").disabled=!0;try{for(let o of n){let a=Array.from({length:1+2*e/o},(c,u)=>In-e+u*o),l=hr.frames(a,{$,clock:En,letters:Jo,declination:pn});if(!(l.flat(2).reduce((c,u)=>c+u,0)>8500))for(let c of[...new Set([18,24,30,40,Ie("diam")])]){let u=da(l,c/2,.5,o,!1,yn);ma(u,Ie("designDelta"),o);let m=Ie("ratio")/100;if(u.slot*=m,u.axial*=m,!(u.axial-u.slot<.35)){for(let g of[.32,.48,.66,.72,1.05]){if(g>=u.pitch*.9)continue;u.width=g;let _=0,v=0,x=Math.ceil(a.length/13),f=0;for(let p=0;p<a.length;p+=x){let A=ei(u,Mi(a[p],t),p,!1),b=A.signal>=.6&&!A.lost&&!A.ghosts;if(b&&v++,_+=Number(b)+A.signal*.3-A.leak*.45,f++,p+1<a.length){let C=ei(u,Mi(a[p]+o*.35,t),p,!1);_+=.2*C.signal-.15*C.leak}}_=_/f-.003*c-.003*o,s.push({score:_,diameter:c,width:g,interval:o,count:a.length,clear:v,n:f,base:{...u},seq:a})}if($("notice").textContent="Comparando \xD8 "+c+" mm \xB7 "+o+" min\u2026",await new Promise(g=>setTimeout(g,0)),i!==yi)return}}}for(let o of s.sort((a,l)=>l.score-a.score).slice(0,4)){let a=0;for(let[c,u]of o.seq.entries()){let m=ei(o.base,Mi(u,t),c,!0);if(!m.lost&&!m.ghosts&&m.signal>=.6&&a++,c%3===0&&($("notice").textContent="Validando finalistas \xB7 "+En(u),await new Promise(g=>setTimeout(g,0)),i!==yi))return}let l=o.score+2*a/o.count;(!r||l>r.score)&&(r={...o,score:l,clear:a,n:o.count})}if(!r){$("notice").textContent="Ning\xFAn candidato conserva el horario y tabiques de 0,35 mm.";return}$("diam").value=r.diameter,$("width").value=r.width,$("count").value=r.count,$("interval").value=r.interval+" min",Wn(!1),$("notice").textContent+=" \xB7 \xD8 "+r.diameter+" mm \xB7 ranura "+r.width+" mm \xB7 "+r.interval+" min \xB7 "+r.clear+"/"+r.n+" estados correctos con 35 muestras por celda."}finally{Jn&&($("fit").disabled=$("audit").disabled=$("auto").disabled=!1)}};Rc("Preparando geometr\xEDa\u2026");qc({locateFile:()=>new URL("geometry.wasm",Eh).href}).then(i=>{Wo=i,Wo.setup(),Wn()}).catch(i=>{Rc("No se pudo iniciar el motor 3D. Recarga la p\xE1gina."),console.error(i)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
