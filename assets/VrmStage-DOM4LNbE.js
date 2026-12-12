import{r as e}from"./rolldown-runtime-hePW80VL.js";import{n as t,t as n}from"./jsx-runtime-DE3RlOCf.js";import{m as r,o as i}from"./index-Ds9Jdfnn.js";import{$n as a,A as o,An as s,Ar as c,B as l,Bi as u,Bn as d,Cr as f,Dr as p,En as m,Fi as h,Gn as g,H as _,In as ee,Jt as te,Ka as ne,Ln as v,Mn as y,Mt as b,Ot as x,Pa as S,Pr as C,Qi as re,Qn as w,Rn as T,Rr as E,S as D,T as O,Tr as ie,Ua as k,Ui as A,Un as ae,Vn as j,Vt as oe,W as se,Wa as M,Wt as N,Xi as ce,Xt as le,Y as ue,Yn as P,Yt as de,Zn as F,_r as fe,a as pe,aa as me,ba as he,br as ge,cn as _e,cr as ve,dn as ye,dr as be,ea as xe,en as Se,er as I,fn as Ce,hr as we,jn as Te,k as L,ki as Ee,kr as De,ln as Oe,mr as ke,qn as Ae,rn as je,s as Me,sr as R,un as Ne,ur as Pe,vr as Fe,wn as Ie,wt as Le,xr as Re,y as ze,ya as Be,yt as Ve,zr as He}from"./three.core-D6Nk5u3W.js";import{t as Ue}from"./three.module-CdSsuJ4h.js";import{a as We,s as Ge,t as Ke}from"./react-three-fiber.esm-CYp_EBDX.js";var z=e(t(),1),qe=(e,t,n)=>new Promise((r,i)=>{var a=e=>{try{s(n.next(e))}catch(e){i(e)}},o=e=>{try{s(n.throw(e))}catch(e){i(e)}},s=e=>e.done?r(e.value):Promise.resolve(e.value).then(a,o);s((n=n.apply(e,t)).next())}),B=(e,t,n)=>new Promise((r,i)=>{var a=e=>{try{s(n.next(e))}catch(e){i(e)}},o=e=>{try{s(n.throw(e))}catch(e){i(e)}},s=e=>e.done?r(e.value):Promise.resolve(e.value).then(a,o);s((n=n.apply(e,t)).next())}),Je=class extends Fe{constructor(e){super(),this.weight=0,this.isBinary=!1,this.overrideBlink=`none`,this.overrideLookAt=`none`,this.overrideMouth=`none`,this._binds=[],this.name=`VRMExpression_${e}`,this.expressionName=e,this.type=`VRMExpression`,this.visible=!1}get binds(){return this._binds}get overrideBlinkAmount(){return this.overrideBlink===`block`?+(0<this.outputWeight):this.overrideBlink===`blend`?this.outputWeight:0}get overrideLookAtAmount(){return this.overrideLookAt===`block`?+(0<this.outputWeight):this.overrideLookAt===`blend`?this.outputWeight:0}get overrideMouthAmount(){return this.overrideMouth===`block`?+(0<this.outputWeight):this.overrideMouth===`blend`?this.outputWeight:0}get outputWeight(){return this.isBinary?+(this.weight>.5):this.weight}addBind(e){this._binds.push(e)}deleteBind(e){let t=this._binds.indexOf(e);t>=0&&this._binds.splice(t,1)}applyWeight(e){let t=this.outputWeight;t*=e?.multiplier??1,this.isBinary&&t<1&&(t=0),this._binds.forEach(e=>e.applyWeight(t))}clearAppliedWeight(){this._binds.forEach(e=>e.clearAppliedWeight())}};function Ye(e,t,n){let r=e.parser.json,i=r.nodes?.[t];if(i==null)return console.warn(`extractPrimitivesInternal: Attempt to use nodes[${t}] of glTF but the node doesn't exist`),null;let a=i.mesh;if(a==null)return null;let o=r.meshes?.[a];if(o==null)return console.warn(`extractPrimitivesInternal: Attempt to use meshes[${a}] of glTF but the mesh doesn't exist`),null;let s=o.primitives.length,c=[];return n.traverse(e=>{c.length<s&&e.isMesh&&c.push(e)}),c}function Xe(e,t){return B(this,null,function*(){return Ye(e,t,yield e.parser.getDependency(`node`,t))})}function Ze(e){return B(this,null,function*(){let t=yield e.parser.getDependencies(`node`),n=new Map;return t.forEach((t,r)=>{let i=Ye(e,r,t);i!=null&&n.set(r,i)}),n})}var Qe={Aa:`aa`,Ih:`ih`,Ou:`ou`,Ee:`ee`,Oh:`oh`,Blink:`blink`,Happy:`happy`,Angry:`angry`,Sad:`sad`,Relaxed:`relaxed`,LookUp:`lookUp`,Surprised:`surprised`,LookDown:`lookDown`,LookLeft:`lookLeft`,LookRight:`lookRight`,BlinkLeft:`blinkLeft`,BlinkRight:`blinkRight`,Neutral:`neutral`};function $e(e){return Math.max(Math.min(e,1),0)}var et=class e{constructor(){this.blinkExpressionNames=[`blink`,`blinkLeft`,`blinkRight`],this.lookAtExpressionNames=[`lookLeft`,`lookRight`,`lookUp`,`lookDown`],this.mouthExpressionNames=[`aa`,`ee`,`ih`,`oh`,`ou`],this._expressions=[],this._expressionMap={}}get expressions(){return this._expressions.concat()}get expressionMap(){return Object.assign({},this._expressionMap)}get presetExpressionMap(){let e={},t=new Set(Object.values(Qe));return Object.entries(this._expressionMap).forEach(([n,r])=>{t.has(n)&&(e[n]=r)}),e}get customExpressionMap(){let e={},t=new Set(Object.values(Qe));return Object.entries(this._expressionMap).forEach(([n,r])=>{t.has(n)||(e[n]=r)}),e}copy(e){return this._expressions.concat().forEach(e=>{this.unregisterExpression(e)}),e._expressions.forEach(e=>{this.registerExpression(e)}),this.blinkExpressionNames=e.blinkExpressionNames.concat(),this.lookAtExpressionNames=e.lookAtExpressionNames.concat(),this.mouthExpressionNames=e.mouthExpressionNames.concat(),this}clone(){return new e().copy(this)}getExpression(e){return this._expressionMap[e]??null}registerExpression(e){this._expressions.push(e),this._expressionMap[e.expressionName]=e}unregisterExpression(e){let t=this._expressions.indexOf(e);t===-1&&console.warn(`VRMExpressionManager: The specified expressions is not registered`),this._expressions.splice(t,1),delete this._expressionMap[e.expressionName]}getValue(e){return this.getExpression(e)?.weight??null}setValue(e,t){let n=this.getExpression(e);n&&(n.weight=$e(t))}resetValues(){this._expressions.forEach(e=>{e.weight=0})}getExpressionTrackName(e){let t=this.getExpression(e);return t?`${t.name}.weight`:null}update(){let e=this._calculateWeightMultipliers();this._expressions.forEach(e=>{e.clearAppliedWeight()}),this._expressions.forEach(t=>{let n=1,r=t.expressionName;this.blinkExpressionNames.indexOf(r)!==-1&&(n*=e.blink),this.lookAtExpressionNames.indexOf(r)!==-1&&(n*=e.lookAt),this.mouthExpressionNames.indexOf(r)!==-1&&(n*=e.mouth),t.applyWeight({multiplier:n})})}_calculateWeightMultipliers(){let e=1,t=1,n=1;return this._expressions.forEach(r=>{e-=r.overrideBlinkAmount,t-=r.overrideLookAtAmount,n-=r.overrideMouthAmount}),e=Math.max(0,e),t=Math.max(0,t),n=Math.max(0,n),{blink:e,lookAt:t,mouth:n}}},tt={Color:`color`,EmissionColor:`emissionColor`,ShadeColor:`shadeColor`,MatcapColor:`matcapColor`,RimColor:`rimColor`,OutlineColor:`outlineColor`},nt={_Color:tt.Color,_EmissionColor:tt.EmissionColor,_ShadeColor:tt.ShadeColor,_RimColor:tt.RimColor,_OutlineColor:tt.OutlineColor},rt=new _,it=class e{constructor({material:e,type:t,targetValue:n,targetAlpha:r}){this.material=e,this.type=t,this.targetValue=n,this.targetAlpha=r??1;let i=this._initColorBindState(),a=this._initAlphaBindState();this._state={color:i,alpha:a}}applyWeight(e){let{color:t,alpha:n}=this._state;if(t!=null){let{propertyName:n,deltaValue:r}=t;this.material[n]?.add(rt.copy(r).multiplyScalar(e))}if(n!=null){let{propertyName:t,deltaValue:r}=n;this.material[t]!=null&&(this.material[t]+=r*e)}}clearAppliedWeight(){let{color:e,alpha:t}=this._state;if(e!=null){let{propertyName:t,initialValue:n}=e;this.material[t]?.copy(n)}if(t!=null){let{propertyName:e,initialValue:n}=t;this.material[e]!=null&&(this.material[e]=n)}}_initColorBindState(){let{material:e,type:t,targetValue:n}=this,r=this._getPropertyNameMap()?.[t]?.[0]??null;if(r==null)return console.warn(`Tried to add a material color bind to the material ${e.name??`(no name)`}, the type ${t} but the material or the type is not supported.`),null;let i=e[r].clone();return{propertyName:r,initialValue:i,deltaValue:new _(n.r-i.r,n.g-i.g,n.b-i.b)}}_initAlphaBindState(){let{material:e,type:t,targetAlpha:n}=this,r=this._getPropertyNameMap()?.[t]?.[1]??null;if(r==null&&n!==1)return console.warn(`Tried to add a material alpha bind to the material ${e.name??`(no name)`}, the type ${t} but the material or the type does not support alpha.`),null;if(r==null)return null;let i=e[r];return{propertyName:r,initialValue:i,deltaValue:n-i}}_getPropertyNameMap(){return Object.entries(e._propertyNameMapMap).find(([e])=>this.material[e]===!0)?.[1]??null}};it._propertyNameMapMap={isMeshStandardMaterial:{color:[`color`,`opacity`],emissionColor:[`emissive`,null]},isMeshBasicMaterial:{color:[`color`,`opacity`]},isMToonMaterial:{color:[`color`,`opacity`],emissionColor:[`emissive`,null],outlineColor:[`outlineColorFactor`,null],matcapColor:[`matcapFactor`,null],rimColor:[`parametricRimColorFactor`,null],shadeColor:[`shadeColorFactor`,null]}};var at=it,ot=class{constructor({primitives:e,index:t,weight:n}){this.primitives=e,this.index=t,this.weight=n}applyWeight(e){this.primitives.forEach(t=>{t.morphTargetInfluences?.[this.index]!=null&&(t.morphTargetInfluences[this.index]+=this.weight*e)})}clearAppliedWeight(){this.primitives.forEach(e=>{e.morphTargetInfluences?.[this.index]!=null&&(e.morphTargetInfluences[this.index]=0)})}},st=new k,ct=class e{constructor({material:t,scale:n,offset:r}){this.material=t,this.scale=n,this.offset=r;let i=Object.entries(e._propertyNamesMap).find(([e])=>t[e]===!0)?.[1];i==null?(console.warn(`Tried to add a texture transform bind to the material ${t.name??`(no name)`} but the material is not supported.`),this._properties=[]):(this._properties=[],i.forEach(e=>{let i=t[e]?.clone();if(!i)return null;t[e]=i;let a=i.offset.clone(),o=i.repeat.clone(),s=r.clone().sub(a),c=n.clone().sub(o);this._properties.push({name:e,initialOffset:a,deltaOffset:s,initialScale:o,deltaScale:c})}))}applyWeight(e){this._properties.forEach(t=>{let n=this.material[t.name];n!==void 0&&(n.offset.add(st.copy(t.deltaOffset).multiplyScalar(e)),n.repeat.add(st.copy(t.deltaScale).multiplyScalar(e)))})}clearAppliedWeight(){this._properties.forEach(e=>{let t=this.material[e.name];t!==void 0&&(t.offset.copy(e.initialOffset),t.repeat.copy(e.initialScale))})}};ct._propertyNamesMap={isMeshStandardMaterial:[`map`,`emissiveMap`,`bumpMap`,`normalMap`,`displacementMap`,`roughnessMap`,`metalnessMap`,`alphaMap`],isMeshBasicMaterial:[`map`,`specularMap`,`alphaMap`],isMToonMaterial:[`map`,`normalMap`,`emissiveMap`,`shadeMultiplyTexture`,`rimMultiplyTexture`,`outlineWidthMultiplyTexture`,`uvAnimationMaskTexture`]};var lt=ct,ut=new Set([`1.0`,`1.0-beta`]),dt=class e{get name(){return`VRMExpressionLoaderPlugin`}constructor(e){this.parser=e}afterRoot(e){return B(this,null,function*(){e.userData.vrmExpressionManager=yield this._import(e)})}_import(e){return B(this,null,function*(){return(yield this._v1Import(e))||(yield this._v0Import(e))||null})}_v1Import(e){return B(this,null,function*(){let t=this.parser.json;if(t.extensionsUsed?.indexOf(`VRMC_vrm`)===-1)return null;let n=t.extensions?.VRMC_vrm;if(!n)return null;let r=n.specVersion;if(!ut.has(r))return console.warn(`VRMExpressionLoaderPlugin: Unknown VRMC_vrm specVersion "${r}"`),null;let i=n.expressions;if(!i)return null;let a=new Set(Object.values(Qe)),o=new Map;i.preset!=null&&Object.entries(i.preset).forEach(([e,t])=>{if(t!=null){if(!a.has(e)){console.warn(`VRMExpressionLoaderPlugin: Unknown preset name "${e}" detected. Ignoring the expression`);return}o.set(e,t)}}),i.custom!=null&&Object.entries(i.custom).forEach(([e,t])=>{if(a.has(e)){console.warn(`VRMExpressionLoaderPlugin: Custom expression cannot have preset name "${e}". Ignoring the expression`);return}o.set(e,t)});let s=new et;return yield Promise.all(Array.from(o.entries()).map(t=>B(this,[t],function*([t,n]){var r,i,a;let o=new Je(t);if(e.scene.add(o),o.isBinary=n.isBinary??!1,o.overrideBlink=n.overrideBlink??`none`,o.overrideLookAt=n.overrideLookAt??`none`,o.overrideMouth=n.overrideMouth??`none`,(r=n.morphTargetBinds)==null||r.forEach(t=>B(this,null,function*(){if(t.node===void 0||t.index===void 0)return;let r=yield Xe(e,t.node),i=t.index;if(!r.every(e=>Array.isArray(e.morphTargetInfluences)&&i<e.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${n.name} attempts to index morph #${i} but not found.`);return}o.addBind(new ot({primitives:r,index:i,weight:t.weight??1}))})),n.materialColorBinds||n.textureTransformBinds){let t=[];e.scene.traverse(e=>{let n=e.material;n&&(Array.isArray(n)?t.push(...n):t.push(n))}),(i=n.materialColorBinds)==null||i.forEach(e=>B(this,null,function*(){t.filter(t=>{let n=this.parser.associations.get(t)?.materials;return e.material===n}).forEach(t=>{o.addBind(new at({material:t,type:e.type,targetValue:new _().fromArray(e.targetValue),targetAlpha:e.targetValue[3]}))})})),(a=n.textureTransformBinds)==null||a.forEach(e=>B(this,null,function*(){t.filter(t=>{let n=this.parser.associations.get(t)?.materials;return e.material===n}).forEach(t=>{o.addBind(new lt({material:t,offset:new k().fromArray(e.offset??[0,0]),scale:new k().fromArray(e.scale??[1,1])}))})}))}s.registerExpression(o)}))),s})}_v0Import(t){return B(this,null,function*(){let n=this.parser.json,r=n.extensions?.VRM;if(!r)return null;let i=r.blendShapeMaster;if(!i)return null;let a=new et,o=i.blendShapeGroups;if(!o)return a;let s=new Set;return yield Promise.all(o.map(r=>B(this,null,function*(){let i=r.presetName,o=(i!=null&&e.v0v1PresetNameMap[i]||null)??r.name;if(o==null){console.warn(`VRMExpressionLoaderPlugin: One of custom expressions has no name. Ignoring the expression`);return}if(s.has(o)){console.warn(`VRMExpressionLoaderPlugin: An expression preset ${i} has duplicated entries. Ignoring the expression`);return}s.add(o);let c=new Je(o);t.scene.add(c),c.isBinary=r.isBinary??!1,r.binds&&r.binds.forEach(e=>B(this,null,function*(){var i;if(e.mesh===void 0||e.index===void 0)return;let a=[];if((i=n.nodes)==null||i.forEach((t,n)=>{t.mesh===e.mesh&&a.push(n)}),a.length===0){console.warn(`VRMExpressionLoaderPlugin: ${r.name} attempts to bind a morph target to the mesh #${e.mesh} but the mesh is not found or not used in the scene. Ignoring the bind.`);return}let o=e.index;yield Promise.all(a.map(n=>B(this,null,function*(){let i=yield Xe(t,n);if(!i.every(e=>Array.isArray(e.morphTargetInfluences)&&o<e.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${r.name} attempts to index ${o}th morph but not found.`);return}c.addBind(new ot({primitives:i,index:o,weight:.01*(e.weight??100)}))})))}));let l=r.materialValues;l&&l.length!==0&&l.forEach(e=>{if(e.materialName===void 0||e.propertyName===void 0||e.targetValue===void 0)return;let n=[];t.scene.traverse(t=>{if(t.material){let r=t.material;Array.isArray(r)?n.push(...r.filter(t=>(t.name===e.materialName||t.name===e.materialName+` (Outline)`)&&n.indexOf(t)===-1)):r.name===e.materialName&&n.indexOf(r)===-1&&n.push(r)}});let r=e.propertyName;n.forEach(t=>{if(r===`_MainTex_ST`){let n=new k(e.targetValue[0],e.targetValue[1]),r=new k(e.targetValue[2],e.targetValue[3]);r.y=1-r.y-n.y,c.addBind(new lt({material:t,scale:n,offset:r}));return}let n=nt[r];if(n){c.addBind(new at({material:t,type:n,targetValue:new _().fromArray(e.targetValue),targetAlpha:e.targetValue[3]}));return}console.warn(r+` is not supported`)})}),a.registerExpression(c)}))),a})}};dt.v0v1PresetNameMap={a:`aa`,e:`ee`,i:`ih`,o:`oh`,u:`ou`,blink:`blink`,joy:`happy`,angry:`angry`,sorrow:`sad`,fun:`relaxed`,lookup:`lookUp`,lookdown:`lookDown`,lookleft:`lookLeft`,lookright:`lookRight`,blink_l:`blinkLeft`,blink_r:`blinkRight`,neutral:`neutral`};var ft=dt,pt=class e{constructor(t,n){this._firstPersonOnlyLayer=e.DEFAULT_FIRSTPERSON_ONLY_LAYER,this._thirdPersonOnlyLayer=e.DEFAULT_THIRDPERSON_ONLY_LAYER,this._initializedLayers=!1,this.humanoid=t,this.meshAnnotations=n}copy(e){if(this.humanoid!==e.humanoid)throw Error(`VRMFirstPerson: humanoid must be same in order to copy`);return this.meshAnnotations=e.meshAnnotations.map(e=>({meshes:e.meshes.concat(),type:e.type})),this}clone(){return new e(this.humanoid,this.meshAnnotations).copy(this)}get firstPersonOnlyLayer(){return this._firstPersonOnlyLayer}get thirdPersonOnlyLayer(){return this._thirdPersonOnlyLayer}setup({firstPersonOnlyLayer:t=e.DEFAULT_FIRSTPERSON_ONLY_LAYER,thirdPersonOnlyLayer:n=e.DEFAULT_THIRDPERSON_ONLY_LAYER}={}){this._initializedLayers||=(this._firstPersonOnlyLayer=t,this._thirdPersonOnlyLayer=n,this.meshAnnotations.forEach(e=>{e.meshes.forEach(t=>{e.type===`firstPersonOnly`?(t.layers.set(this._firstPersonOnlyLayer),t.traverse(e=>e.layers.set(this._firstPersonOnlyLayer))):e.type===`thirdPersonOnly`?(t.layers.set(this._thirdPersonOnlyLayer),t.traverse(e=>e.layers.set(this._thirdPersonOnlyLayer))):e.type===`auto`&&this._createHeadlessModel(t)})}),!0)}_excludeTriangles(e,t,n,r){let i=0;if(t!=null&&t.length>0)for(let a=0;a<e.length;a+=3){let o=e[a],s=e[a+1],c=e[a+2],l=t[o],u=n[o];if(l[0]>0&&r.includes(u[0])||l[1]>0&&r.includes(u[1])||l[2]>0&&r.includes(u[2])||l[3]>0&&r.includes(u[3]))continue;let d=t[s],f=n[s];if(d[0]>0&&r.includes(f[0])||d[1]>0&&r.includes(f[1])||d[2]>0&&r.includes(f[2])||d[3]>0&&r.includes(f[3]))continue;let p=t[c],m=n[c];p[0]>0&&r.includes(m[0])||p[1]>0&&r.includes(m[1])||p[2]>0&&r.includes(m[2])||p[3]>0&&r.includes(m[3])||(e[i++]=o,e[i++]=s,e[i++]=c)}return i}_createErasedMesh(e,t){let n=new re(e.geometry.clone(),e.material);n.name=`${e.name}(erase)`,n.frustumCulled=e.frustumCulled,n.layers.set(this._firstPersonOnlyLayer);let r=n.geometry,i=r.getAttribute(`skinIndex`),a=i instanceof oe?[]:i.array,o=[];for(let e=0;e<a.length;e+=4)o.push([a[e],a[e+1],a[e+2],a[e+3]]);let s=r.getAttribute(`skinWeight`),c=s instanceof oe?[]:s.array,l=[];for(let e=0;e<c.length;e+=4)l.push([c[e],c[e+1],c[e+2],c[e+3]]);let u=r.getIndex();if(!u)throw Error(`The geometry doesn't have an index buffer`);let d=Array.from(u.array),f=this._excludeTriangles(d,l,o,t),p=[];for(let e=0;e<f;e++)p[e]=d[e];return r.setIndex(p),e.onBeforeRender&&(n.onBeforeRender=e.onBeforeRender),n.bind(new ce(e.skeleton.bones,e.skeleton.boneInverses),new w),n}_createHeadlessModelForSkinnedMesh(e,t){let n=[];if(t.skeleton.bones.forEach((e,t)=>{this._isEraseTarget(e)&&n.push(t)}),!n.length){t.layers.enable(this._thirdPersonOnlyLayer),t.layers.enable(this._firstPersonOnlyLayer);return}t.layers.set(this._thirdPersonOnlyLayer);let r=this._createErasedMesh(t,n);e.add(r)}_createHeadlessModel(e){if(e.type===`Group`){if(e.layers.set(this._thirdPersonOnlyLayer),this._isEraseTarget(e))e.traverse(e=>e.layers.set(this._thirdPersonOnlyLayer));else{let t=new N;t.name=`_headless_${e.name}`,t.layers.set(this._firstPersonOnlyLayer),e.parent.add(t),e.children.filter(e=>e.type===`SkinnedMesh`).forEach(e=>{let n=e;this._createHeadlessModelForSkinnedMesh(t,n)})}}else if(e.type===`SkinnedMesh`){let t=e;this._createHeadlessModelForSkinnedMesh(e.parent,t)}else this._isEraseTarget(e)&&(e.layers.set(this._thirdPersonOnlyLayer),e.traverse(e=>e.layers.set(this._thirdPersonOnlyLayer)))}_isEraseTarget(e){return e===this.humanoid.getRawBoneNode(`head`)?!0:e.parent?this._isEraseTarget(e.parent):!1}};pt.DEFAULT_FIRSTPERSON_ONLY_LAYER=9,pt.DEFAULT_THIRDPERSON_ONLY_LAYER=10;var mt=pt,ht=new Set([`1.0`,`1.0-beta`]),gt=class{get name(){return`VRMFirstPersonLoaderPlugin`}constructor(e){this.parser=e}afterRoot(e){return B(this,null,function*(){let t=e.userData.vrmHumanoid;if(t!==null){if(t===void 0)throw Error(`VRMFirstPersonLoaderPlugin: vrmHumanoid is undefined. VRMHumanoidLoaderPlugin have to be used first`);e.userData.vrmFirstPerson=yield this._import(e,t)}})}_import(e,t){return B(this,null,function*(){return t==null?null:(yield this._v1Import(e,t))||(yield this._v0Import(e,t))||null})}_v1Import(e,t){return B(this,null,function*(){let n=this.parser.json;if(n.extensionsUsed?.indexOf(`VRMC_vrm`)===-1)return null;let r=n.extensions?.VRMC_vrm;if(!r)return null;let i=r.specVersion;if(!ht.has(i))return console.warn(`VRMFirstPersonLoaderPlugin: Unknown VRMC_vrm specVersion "${i}"`),null;let a=r.firstPerson,o=[],s=yield Ze(e);return Array.from(s.entries()).forEach(([e,t])=>{let n=(a?.meshAnnotations)?.find(t=>t.node===e);o.push({meshes:t,type:n?.type??`auto`})}),new mt(t,o)})}_v0Import(e,t){return B(this,null,function*(){let n=this.parser.json,r=n.extensions?.VRM;if(!r)return null;let i=r.firstPerson;if(!i)return null;let a=[],o=yield Ze(e);return Array.from(o.entries()).forEach(([e,t])=>{let r=n.nodes[e],o=i.meshAnnotations?i.meshAnnotations.find(e=>e.mesh===r.mesh):void 0;a.push({meshes:t,type:this._convertV0FlagToV1Type(o?.firstPersonFlag)})}),new mt(t,a)})}_convertV0FlagToV1Type(e){return e===`FirstPersonOnly`?`firstPersonOnly`:e===`ThirdPersonOnly`?`thirdPersonOnly`:e===`Both`?`both`:`auto`}},_t=new M,vt=new M,yt=new E,bt=class extends N{constructor(e){super(),this.vrmHumanoid=e,this._boneAxesMap=new Map,Object.values(e.humanBones).forEach(e=>{let t=new ze(1);t.matrixAutoUpdate=!1,t.material.depthTest=!1,t.material.depthWrite=!1,this.add(t),this._boneAxesMap.set(e,t)})}dispose(){Array.from(this._boneAxesMap.values()).forEach(e=>{e.geometry.dispose(),e.material.dispose()})}updateMatrixWorld(e){Array.from(this._boneAxesMap.entries()).forEach(([e,t])=>{e.node.updateWorldMatrix(!0,!1),e.node.matrixWorld.decompose(_t,yt,vt);let n=_t.set(.1,.1,.1).divide(vt);t.matrix.copy(e.node.matrixWorld).scale(n)}),super.updateMatrixWorld(e)}},xt=`hips.spine.chest.upperChest.neck.head.leftEye.rightEye.jaw.leftUpperLeg.leftLowerLeg.leftFoot.leftToes.rightUpperLeg.rightLowerLeg.rightFoot.rightToes.leftShoulder.leftUpperArm.leftLowerArm.leftHand.rightShoulder.rightUpperArm.rightLowerArm.rightHand.leftThumbMetacarpal.leftThumbProximal.leftThumbDistal.leftIndexProximal.leftIndexIntermediate.leftIndexDistal.leftMiddleProximal.leftMiddleIntermediate.leftMiddleDistal.leftRingProximal.leftRingIntermediate.leftRingDistal.leftLittleProximal.leftLittleIntermediate.leftLittleDistal.rightThumbMetacarpal.rightThumbProximal.rightThumbDistal.rightIndexProximal.rightIndexIntermediate.rightIndexDistal.rightMiddleProximal.rightMiddleIntermediate.rightMiddleDistal.rightRingProximal.rightRingIntermediate.rightRingDistal.rightLittleProximal.rightLittleIntermediate.rightLittleDistal`.split(`.`),V={Hips:`hips`,Spine:`spine`,Chest:`chest`,UpperChest:`upperChest`,Neck:`neck`,Head:`head`,LeftEye:`leftEye`,RightEye:`rightEye`,Jaw:`jaw`,LeftUpperLeg:`leftUpperLeg`,LeftLowerLeg:`leftLowerLeg`,LeftFoot:`leftFoot`,LeftToes:`leftToes`,RightUpperLeg:`rightUpperLeg`,RightLowerLeg:`rightLowerLeg`,RightFoot:`rightFoot`,RightToes:`rightToes`,LeftShoulder:`leftShoulder`,LeftUpperArm:`leftUpperArm`,LeftLowerArm:`leftLowerArm`,LeftHand:`leftHand`,RightShoulder:`rightShoulder`,RightUpperArm:`rightUpperArm`,RightLowerArm:`rightLowerArm`,RightHand:`rightHand`,LeftThumbMetacarpal:`leftThumbMetacarpal`,LeftThumbProximal:`leftThumbProximal`,LeftThumbDistal:`leftThumbDistal`,LeftIndexProximal:`leftIndexProximal`,LeftIndexIntermediate:`leftIndexIntermediate`,LeftIndexDistal:`leftIndexDistal`,LeftMiddleProximal:`leftMiddleProximal`,LeftMiddleIntermediate:`leftMiddleIntermediate`,LeftMiddleDistal:`leftMiddleDistal`,LeftRingProximal:`leftRingProximal`,LeftRingIntermediate:`leftRingIntermediate`,LeftRingDistal:`leftRingDistal`,LeftLittleProximal:`leftLittleProximal`,LeftLittleIntermediate:`leftLittleIntermediate`,LeftLittleDistal:`leftLittleDistal`,RightThumbMetacarpal:`rightThumbMetacarpal`,RightThumbProximal:`rightThumbProximal`,RightThumbDistal:`rightThumbDistal`,RightIndexProximal:`rightIndexProximal`,RightIndexIntermediate:`rightIndexIntermediate`,RightIndexDistal:`rightIndexDistal`,RightMiddleProximal:`rightMiddleProximal`,RightMiddleIntermediate:`rightMiddleIntermediate`,RightMiddleDistal:`rightMiddleDistal`,RightRingProximal:`rightRingProximal`,RightRingIntermediate:`rightRingIntermediate`,RightRingDistal:`rightRingDistal`,RightLittleProximal:`rightLittleProximal`,RightLittleIntermediate:`rightLittleIntermediate`,RightLittleDistal:`rightLittleDistal`},St={hips:null,spine:`hips`,chest:`spine`,upperChest:`chest`,neck:`upperChest`,head:`neck`,leftEye:`head`,rightEye:`head`,jaw:`head`,leftUpperLeg:`hips`,leftLowerLeg:`leftUpperLeg`,leftFoot:`leftLowerLeg`,leftToes:`leftFoot`,rightUpperLeg:`hips`,rightLowerLeg:`rightUpperLeg`,rightFoot:`rightLowerLeg`,rightToes:`rightFoot`,leftShoulder:`upperChest`,leftUpperArm:`leftShoulder`,leftLowerArm:`leftUpperArm`,leftHand:`leftLowerArm`,rightShoulder:`upperChest`,rightUpperArm:`rightShoulder`,rightLowerArm:`rightUpperArm`,rightHand:`rightLowerArm`,leftThumbMetacarpal:`leftHand`,leftThumbProximal:`leftThumbMetacarpal`,leftThumbDistal:`leftThumbProximal`,leftIndexProximal:`leftHand`,leftIndexIntermediate:`leftIndexProximal`,leftIndexDistal:`leftIndexIntermediate`,leftMiddleProximal:`leftHand`,leftMiddleIntermediate:`leftMiddleProximal`,leftMiddleDistal:`leftMiddleIntermediate`,leftRingProximal:`leftHand`,leftRingIntermediate:`leftRingProximal`,leftRingDistal:`leftRingIntermediate`,leftLittleProximal:`leftHand`,leftLittleIntermediate:`leftLittleProximal`,leftLittleDistal:`leftLittleIntermediate`,rightThumbMetacarpal:`rightHand`,rightThumbProximal:`rightThumbMetacarpal`,rightThumbDistal:`rightThumbProximal`,rightIndexProximal:`rightHand`,rightIndexIntermediate:`rightIndexProximal`,rightIndexDistal:`rightIndexIntermediate`,rightMiddleProximal:`rightHand`,rightMiddleIntermediate:`rightMiddleProximal`,rightMiddleDistal:`rightMiddleIntermediate`,rightRingProximal:`rightHand`,rightRingIntermediate:`rightRingProximal`,rightRingDistal:`rightRingIntermediate`,rightLittleProximal:`rightHand`,rightLittleIntermediate:`rightLittleProximal`,rightLittleDistal:`rightLittleIntermediate`};function Ct(e){return e.invert?e.invert():e.inverse(),e}var wt=new M,Tt=new E,Et=class{constructor(e){this.humanBones=e,this.restPose=this.getAbsolutePose()}getAbsolutePose(){let e={};return Object.keys(this.humanBones).forEach(t=>{let n=t,r=this.getBoneNode(n);r&&(wt.copy(r.position),Tt.copy(r.quaternion),e[n]={position:wt.toArray(),rotation:Tt.toArray()})}),e}getPose(){let e={};return Object.keys(this.humanBones).forEach(t=>{let n=t,r=this.getBoneNode(n);if(!r)return;wt.set(0,0,0),Tt.identity();let i=this.restPose[n];i?.position&&wt.fromArray(i.position).negate(),i?.rotation&&Ct(Tt.fromArray(i.rotation)),wt.add(r.position),Tt.premultiply(r.quaternion),e[n]={position:wt.toArray(),rotation:Tt.toArray()}}),e}setPose(e){Object.entries(e).forEach(([e,t])=>{let n=e,r=this.getBoneNode(n);if(!r)return;let i=this.restPose[n];i&&(t?.position&&(r.position.fromArray(t.position),i.position&&r.position.add(wt.fromArray(i.position))),t?.rotation&&(r.quaternion.fromArray(t.rotation),i.rotation&&r.quaternion.multiply(Tt.fromArray(i.rotation))))})}resetPose(){Object.entries(this.restPose).forEach(([e,t])=>{let n=this.getBoneNode(e);n&&(t?.position&&n.position.fromArray(t.position),t?.rotation&&n.quaternion.fromArray(t.rotation))})}getBone(e){return this.humanBones[e]??void 0}getBoneNode(e){return this.humanBones[e]?.node??null}},Dt=new M,Ot=new E,kt=new M,At=class e extends Et{static _setupTransforms(e){let t=new Fe;t.name=`VRMHumanoidRig`;let n={},r={},i={},a={};xt.forEach(t=>{var o;let s=e.getBoneNode(t);if(s){let e=new M,c=new E;s.updateWorldMatrix(!0,!1),s.matrixWorld.decompose(e,c,Dt),n[t]=e,r[t]=c,i[t]=s.quaternion.clone();let l=new E;(o=s.parent)==null||o.matrixWorld.decompose(Dt,l,Dt),a[t]=l}});let o={};return xt.forEach(r=>{let i=e.getBoneNode(r);if(i){let e=n[r],a=r,s;for(;s==null&&(a=St[a],a!=null);)s=n[a];let c=new Fe;c.name=`Normalized_`+i.name,(a?o[a]?.node:t).add(c),c.position.copy(e),s&&c.position.sub(s),o[r]={node:c}}}),{rigBones:o,root:t,parentWorldRotations:a,boneRotations:i}}constructor(t){let{rigBones:n,root:r,parentWorldRotations:i,boneRotations:a}=e._setupTransforms(t);super(n),this.original=t,this.root=r,this._parentWorldRotations=i,this._boneRotations=a}update(){xt.forEach(e=>{let t=this.original.getBoneNode(e);if(t!=null){let n=this.getBoneNode(e),r=this._parentWorldRotations[e],i=Ot.copy(r).invert(),a=this._boneRotations[e];if(t.quaternion.copy(n.quaternion).multiply(r).premultiply(i).multiply(a),e===`hips`){let e=n.getWorldPosition(kt);t.parent.updateWorldMatrix(!0,!1);let r=t.parent.matrixWorld,i=e.applyMatrix4(r.invert());t.position.copy(i)}}})}},jt=class e{get restPose(){return console.warn(`VRMHumanoid: restPose is deprecated. Use either rawRestPose or normalizedRestPose instead.`),this.rawRestPose}get rawRestPose(){return this._rawHumanBones.restPose}get normalizedRestPose(){return this._normalizedHumanBones.restPose}get humanBones(){return this._rawHumanBones.humanBones}get rawHumanBones(){return this._rawHumanBones.humanBones}get normalizedHumanBones(){return this._normalizedHumanBones.humanBones}get normalizedHumanBonesRoot(){return this._normalizedHumanBones.root}constructor(e,t){this.autoUpdateHumanBones=t?.autoUpdateHumanBones??!0,this._rawHumanBones=new Et(e),this._normalizedHumanBones=new At(this._rawHumanBones)}copy(e){return this.autoUpdateHumanBones=e.autoUpdateHumanBones,this._rawHumanBones=new Et(e.humanBones),this._normalizedHumanBones=new At(this._rawHumanBones),this}clone(){return new e(this.humanBones,{autoUpdateHumanBones:this.autoUpdateHumanBones}).copy(this)}getAbsolutePose(){return console.warn(`VRMHumanoid: getAbsolutePose() is deprecated. Use either getRawAbsolutePose() or getNormalizedAbsolutePose() instead.`),this.getRawAbsolutePose()}getRawAbsolutePose(){return this._rawHumanBones.getAbsolutePose()}getNormalizedAbsolutePose(){return this._normalizedHumanBones.getAbsolutePose()}getPose(){return console.warn(`VRMHumanoid: getPose() is deprecated. Use either getRawPose() or getNormalizedPose() instead.`),this.getRawPose()}getRawPose(){return this._rawHumanBones.getPose()}getNormalizedPose(){return this._normalizedHumanBones.getPose()}setPose(e){return console.warn(`VRMHumanoid: setPose() is deprecated. Use either setRawPose() or setNormalizedPose() instead.`),this.setRawPose(e)}setRawPose(e){return this._rawHumanBones.setPose(e)}setNormalizedPose(e){return this._normalizedHumanBones.setPose(e)}resetPose(){return console.warn(`VRMHumanoid: resetPose() is deprecated. Use either resetRawPose() or resetNormalizedPose() instead.`),this.resetRawPose()}resetRawPose(){return this._rawHumanBones.resetPose()}resetNormalizedPose(){return this._normalizedHumanBones.resetPose()}getBone(e){return console.warn(`VRMHumanoid: getBone() is deprecated. Use either getRawBone() or getNormalizedBone() instead.`),this.getRawBone(e)}getRawBone(e){return this._rawHumanBones.getBone(e)}getNormalizedBone(e){return this._normalizedHumanBones.getBone(e)}getBoneNode(e){return console.warn(`VRMHumanoid: getBoneNode() is deprecated. Use either getRawBoneNode() or getNormalizedBoneNode() instead.`),this.getRawBoneNode(e)}getRawBoneNode(e){return this._rawHumanBones.getBoneNode(e)}getNormalizedBoneNode(e){return this._normalizedHumanBones.getBoneNode(e)}update(){this.autoUpdateHumanBones&&this._normalizedHumanBones.update()}},Mt={Hips:`hips`,Spine:`spine`,Head:`head`,LeftUpperLeg:`leftUpperLeg`,LeftLowerLeg:`leftLowerLeg`,LeftFoot:`leftFoot`,RightUpperLeg:`rightUpperLeg`,RightLowerLeg:`rightLowerLeg`,RightFoot:`rightFoot`,LeftUpperArm:`leftUpperArm`,LeftLowerArm:`leftLowerArm`,LeftHand:`leftHand`,RightUpperArm:`rightUpperArm`,RightLowerArm:`rightLowerArm`,RightHand:`rightHand`},Nt=new Set([`1.0`,`1.0-beta`]),Pt={leftThumbProximal:`leftThumbMetacarpal`,leftThumbIntermediate:`leftThumbProximal`,rightThumbProximal:`rightThumbMetacarpal`,rightThumbIntermediate:`rightThumbProximal`},Ft=class{get name(){return`VRMHumanoidLoaderPlugin`}constructor(e,t){this.parser=e,this.helperRoot=t?.helperRoot,this.autoUpdateHumanBones=t?.autoUpdateHumanBones}afterRoot(e){return B(this,null,function*(){e.userData.vrmHumanoid=yield this._import(e)})}_import(e){return B(this,null,function*(){return(yield this._v1Import(e))||(yield this._v0Import(e))||null})}_v1Import(e){return B(this,null,function*(){let t=this.parser.json;if(t.extensionsUsed?.indexOf(`VRMC_vrm`)===-1)return null;let n=t.extensions?.VRMC_vrm;if(!n)return null;let r=n.specVersion;if(!Nt.has(r))return console.warn(`VRMHumanoidLoaderPlugin: Unknown VRMC_vrm specVersion "${r}"`),null;let i=n.humanoid;if(!i)return null;let a=i.humanBones.leftThumbIntermediate!=null||i.humanBones.rightThumbIntermediate!=null,o={};i.humanBones!=null&&(yield Promise.all(Object.entries(i.humanBones).map(e=>B(this,[e],function*([e,t]){let n=e,r=t.node;if(a){let e=Pt[n];e!=null&&(n=e)}let i=yield this.parser.getDependency(`node`,r);if(i==null){console.warn(`A glTF node bound to the humanoid bone ${n} (index = ${r}) does not exist`);return}o[n]={node:i}}))));let s=new jt(this._ensureRequiredBonesExist(o),{autoUpdateHumanBones:this.autoUpdateHumanBones});if(e.scene.add(s.normalizedHumanBonesRoot),this.helperRoot){let e=new bt(s);this.helperRoot.add(e),e.renderOrder=this.helperRoot.renderOrder}return s})}_v0Import(e){return B(this,null,function*(){let t=this.parser.json.extensions?.VRM;if(!t)return null;let n=t.humanoid;if(!n)return null;let r={};n.humanBones!=null&&(yield Promise.all(n.humanBones.map(e=>B(this,null,function*(){let t=e.bone,n=e.node;if(t==null||n==null)return;if(n<0){console.warn(`A glTF node index for the humanoid bone ${t} is negative (${n}), ignoring this bone.`);return}let i=yield this.parser.getDependency(`node`,n);if(i==null){console.warn(`A glTF node bound to the humanoid bone ${t} (index = ${n}) does not exist`);return}let a=Pt[t]??t;if(r[a]!=null){console.warn(`Multiple bone entries for ${a} detected (index = ${n}), ignoring duplicated entries.`);return}r[a]={node:i}}))));let i=new jt(this._ensureRequiredBonesExist(r),{autoUpdateHumanBones:this.autoUpdateHumanBones});if(e.scene.add(i.normalizedHumanBonesRoot),this.helperRoot){let e=new bt(i);this.helperRoot.add(e),e.renderOrder=this.helperRoot.renderOrder}return i})}_ensureRequiredBonesExist(e){let t=Object.values(Mt).filter(t=>e[t]==null);if(t.length>0)throw Error(`VRMHumanoidLoaderPlugin: These humanoid bones are required but not exist: ${t.join(`, `)}`);return e}},It=class extends o{constructor(){super(),this._currentTheta=0,this._currentRadius=0,this.theta=0,this.radius=0,this._currentTheta=0,this._currentRadius=0,this._attrPos=new L(new Float32Array(195),3),this.setAttribute(`position`,this._attrPos),this._attrIndex=new L(new Uint16Array(189),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let e=!1;this._currentTheta!==this.theta&&(this._currentTheta=this.theta,e=!0),this._currentRadius!==this.radius&&(this._currentRadius=this.radius,e=!0),e&&this._buildPosition()}_buildPosition(){this._attrPos.setXYZ(0,0,0,0);for(let e=0;e<64;e++){let t=e/63*this._currentTheta;this._attrPos.setXYZ(e+1,this._currentRadius*Math.sin(t),0,this._currentRadius*Math.cos(t))}this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<63;e++)this._attrIndex.setXYZ(e*3,0,e+1,e+2);this._attrIndex.needsUpdate=!0}},Lt=class extends o{constructor(){super(),this.radius=0,this._currentRadius=0,this.tail=new M,this._currentTail=new M,this._attrPos=new L(new Float32Array(294),3),this.setAttribute(`position`,this._attrPos),this._attrIndex=new L(new Uint16Array(194),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let e=!1;this._currentRadius!==this.radius&&(this._currentRadius=this.radius,e=!0),this._currentTail.equals(this.tail)||(this._currentTail.copy(this.tail),e=!0),e&&this._buildPosition()}_buildPosition(){for(let e=0;e<32;e++){let t=e/16*Math.PI;this._attrPos.setXYZ(e,Math.cos(t),Math.sin(t),0),this._attrPos.setXYZ(32+e,0,Math.cos(t),Math.sin(t)),this._attrPos.setXYZ(64+e,Math.sin(t),0,Math.cos(t))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.setXYZ(96,0,0,0),this._attrPos.setXYZ(97,this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<32;e++){let t=(e+1)%32;this._attrIndex.setXY(e*2,e,t),this._attrIndex.setXY(64+e*2,32+e,32+t),this._attrIndex.setXY(128+e*2,64+e,64+t)}this._attrIndex.setXY(192,96,97),this._attrIndex.needsUpdate=!0}},Rt=new E,zt=new E,Bt=new M,Vt=new M,Ht=Math.sqrt(2)/2,Ut=new E(0,0,-Ht,Ht),Wt=new M(0,1,0),Gt=class extends N{constructor(e){super(),this.matrixAutoUpdate=!1,this.vrmLookAt=e;{let e=new It;e.radius=.5;let t=new I({color:65280,transparent:!0,opacity:.5,side:2,depthTest:!1,depthWrite:!1});this._meshPitch=new a(e,t),this.add(this._meshPitch)}{let e=new It;e.radius=.5;let t=new I({color:16711680,transparent:!0,opacity:.5,side:2,depthTest:!1,depthWrite:!1});this._meshYaw=new a(e,t),this.add(this._meshYaw)}{let e=new Lt;e.radius=.1;let t=new m({color:16777215,depthTest:!1,depthWrite:!1});this._lineTarget=new Te(e,t),this._lineTarget.frustumCulled=!1,this.add(this._lineTarget)}}dispose(){this._meshYaw.geometry.dispose(),this._meshYaw.material.dispose(),this._meshPitch.geometry.dispose(),this._meshPitch.material.dispose(),this._lineTarget.geometry.dispose(),this._lineTarget.material.dispose()}updateMatrixWorld(e){let t=P.DEG2RAD*this.vrmLookAt.yaw;this._meshYaw.geometry.theta=t,this._meshYaw.geometry.update();let n=P.DEG2RAD*this.vrmLookAt.pitch;this._meshPitch.geometry.theta=n,this._meshPitch.geometry.update(),this.vrmLookAt.getLookAtWorldPosition(Bt),this.vrmLookAt.getLookAtWorldQuaternion(Rt),Rt.multiply(this.vrmLookAt.getFaceFrontQuaternion(zt)),this._meshYaw.position.copy(Bt),this._meshYaw.quaternion.copy(Rt),this._meshPitch.position.copy(Bt),this._meshPitch.quaternion.copy(Rt),this._meshPitch.quaternion.multiply(zt.setFromAxisAngle(Wt,t)),this._meshPitch.quaternion.multiply(Ut);let{target:r,autoUpdate:i}=this.vrmLookAt;r!=null&&i&&(r.getWorldPosition(Vt).sub(Bt),this._lineTarget.geometry.tail.copy(Vt),this._lineTarget.geometry.update(),this._lineTarget.position.copy(Bt)),super.updateMatrixWorld(e)}},Kt=new M,qt=new M;function Jt(e,t){return e.matrixWorld.decompose(Kt,t,qt),t}function Yt(e){return[Math.atan2(-e.z,e.x),Math.atan2(e.y,Math.sqrt(e.x*e.x+e.z*e.z))]}function Xt(e){let t=Math.round(e/2/Math.PI);return e-2*Math.PI*t}var Zt=new M(0,0,1),Qt=new M,$t=new M,en=new M,tn=new E,nn=new E,rn=new E,an=new E,on=new x,sn=class e{constructor(e,t){this.offsetFromHeadBone=new M,this.autoUpdate=!0,this.faceFront=new M(0,0,1),this.humanoid=e,this.applier=t,this._yaw=0,this._pitch=0,this._needsUpdate=!0,this._restHeadWorldQuaternion=this.getLookAtWorldQuaternion(new E)}get yaw(){return this._yaw}set yaw(e){this._yaw=e,this._needsUpdate=!0}get pitch(){return this._pitch}set pitch(e){this._pitch=e,this._needsUpdate=!0}get euler(){return console.warn(`VRMLookAt: euler is deprecated. use getEuler() instead.`),this.getEuler(new x)}getEuler(e){return e.set(P.DEG2RAD*this._pitch,P.DEG2RAD*this._yaw,0,`YXZ`)}copy(e){if(this.humanoid!==e.humanoid)throw Error(`VRMLookAt: humanoid must be same in order to copy`);return this.offsetFromHeadBone.copy(e.offsetFromHeadBone),this.applier=e.applier,this.autoUpdate=e.autoUpdate,this.target=e.target,this.faceFront.copy(e.faceFront),this}clone(){return new e(this.humanoid,this.applier).copy(this)}reset(){this._yaw=0,this._pitch=0,this._needsUpdate=!0}getLookAtWorldPosition(e){let t=this.humanoid.getRawBoneNode(`head`);return e.copy(this.offsetFromHeadBone).applyMatrix4(t.matrixWorld)}getLookAtWorldQuaternion(e){return Jt(this.humanoid.getRawBoneNode(`head`),e)}getFaceFrontQuaternion(e){if(this.faceFront.distanceToSquared(Zt)<.01)return e.copy(this._restHeadWorldQuaternion).invert();let[t,n]=Yt(this.faceFront);return on.set(0,.5*Math.PI+t,n,`YZX`),e.setFromEuler(on).premultiply(an.copy(this._restHeadWorldQuaternion).invert())}getLookAtWorldDirection(e){return this.getLookAtWorldQuaternion(nn),this.getFaceFrontQuaternion(rn),e.copy(Zt).applyQuaternion(nn).applyQuaternion(rn).applyEuler(this.getEuler(on))}lookAt(e){let t=tn.copy(this._restHeadWorldQuaternion).multiply(Ct(this.getLookAtWorldQuaternion(nn))),n=this.getLookAtWorldPosition($t),r=en.copy(e).sub(n).applyQuaternion(t).normalize(),[i,a]=Yt(this.faceFront),[o,s]=Yt(r),c=Xt(o-i),l=Xt(a-s);this._yaw=P.RAD2DEG*c,this._pitch=P.RAD2DEG*l,this._needsUpdate=!0}update(e){this.target!=null&&this.autoUpdate&&this.lookAt(this.target.getWorldPosition(Qt)),this._needsUpdate&&(this._needsUpdate=!1,this.applier.applyYawPitch(this._yaw,this._pitch))}};sn.EULER_ORDER=`YXZ`;var cn=sn,ln=new M(0,0,1),H=new E,un=new E,dn=new x(0,0,0,`YXZ`),fn=class{constructor(e,t,n,r,i){this.humanoid=e,this.rangeMapHorizontalInner=t,this.rangeMapHorizontalOuter=n,this.rangeMapVerticalDown=r,this.rangeMapVerticalUp=i,this.faceFront=new M(0,0,1),this._restQuatLeftEye=new E,this._restQuatRightEye=new E,this._restLeftEyeParentWorldQuat=new E,this._restRightEyeParentWorldQuat=new E;let a=this.humanoid.getRawBoneNode(`leftEye`),o=this.humanoid.getRawBoneNode(`rightEye`);a&&(this._restQuatLeftEye.copy(a.quaternion),Jt(a.parent,this._restLeftEyeParentWorldQuat)),o&&(this._restQuatRightEye.copy(o.quaternion),Jt(o.parent,this._restRightEyeParentWorldQuat))}applyYawPitch(e,t){let n=this.humanoid.getRawBoneNode(`leftEye`),r=this.humanoid.getRawBoneNode(`rightEye`),i=this.humanoid.getNormalizedBoneNode(`leftEye`),a=this.humanoid.getNormalizedBoneNode(`rightEye`);n&&(dn.x=t<0?-P.DEG2RAD*this.rangeMapVerticalDown.map(-t):P.DEG2RAD*this.rangeMapVerticalUp.map(t),dn.y=e<0?-P.DEG2RAD*this.rangeMapHorizontalInner.map(-e):P.DEG2RAD*this.rangeMapHorizontalOuter.map(e),H.setFromEuler(dn),this._getWorldFaceFrontQuat(un),i.quaternion.copy(un).multiply(H).multiply(un.invert()),H.copy(this._restLeftEyeParentWorldQuat),n.quaternion.copy(i.quaternion).multiply(H).premultiply(H.invert()).multiply(this._restQuatLeftEye)),r&&(dn.x=t<0?-P.DEG2RAD*this.rangeMapVerticalDown.map(-t):P.DEG2RAD*this.rangeMapVerticalUp.map(t),dn.y=e<0?-P.DEG2RAD*this.rangeMapHorizontalOuter.map(-e):P.DEG2RAD*this.rangeMapHorizontalInner.map(e),H.setFromEuler(dn),this._getWorldFaceFrontQuat(un),a.quaternion.copy(un).multiply(H).multiply(un.invert()),H.copy(this._restRightEyeParentWorldQuat),r.quaternion.copy(a.quaternion).multiply(H).premultiply(H.invert()).multiply(this._restQuatRightEye))}lookAt(e){console.warn(`VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.`);let t=P.RAD2DEG*e.y,n=P.RAD2DEG*e.x;this.applyYawPitch(t,n)}_getWorldFaceFrontQuat(e){if(this.faceFront.distanceToSquared(ln)<.01)return e.identity();let[t,n]=Yt(this.faceFront);return dn.set(0,.5*Math.PI+t,n,`YZX`),e.setFromEuler(dn)}};fn.type=`bone`;var pn=class{constructor(e,t,n,r,i){this.expressions=e,this.rangeMapHorizontalInner=t,this.rangeMapHorizontalOuter=n,this.rangeMapVerticalDown=r,this.rangeMapVerticalUp=i}applyYawPitch(e,t){t<0?(this.expressions.setValue(`lookDown`,0),this.expressions.setValue(`lookUp`,this.rangeMapVerticalUp.map(-t))):(this.expressions.setValue(`lookUp`,0),this.expressions.setValue(`lookDown`,this.rangeMapVerticalDown.map(t))),e<0?(this.expressions.setValue(`lookLeft`,0),this.expressions.setValue(`lookRight`,this.rangeMapHorizontalOuter.map(-e))):(this.expressions.setValue(`lookRight`,0),this.expressions.setValue(`lookLeft`,this.rangeMapHorizontalOuter.map(e)))}lookAt(e){console.warn(`VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.`);let t=P.RAD2DEG*e.y,n=P.RAD2DEG*e.x;this.applyYawPitch(t,n)}};pn.type=`expression`;var mn=class{constructor(e,t){this.inputMaxValue=e,this.outputScale=t}map(e){return this.outputScale*$e(e/this.inputMaxValue)}},hn=new Set([`1.0`,`1.0-beta`]),gn=.01,_n=class{get name(){return`VRMLookAtLoaderPlugin`}constructor(e,t){this.parser=e,this.helperRoot=t?.helperRoot}afterRoot(e){return B(this,null,function*(){let t=e.userData.vrmHumanoid;if(t===null)return;if(t===void 0)throw Error(`VRMLookAtLoaderPlugin: vrmHumanoid is undefined. VRMHumanoidLoaderPlugin have to be used first`);let n=e.userData.vrmExpressionManager;if(n!==null){if(n===void 0)throw Error(`VRMLookAtLoaderPlugin: vrmExpressionManager is undefined. VRMExpressionLoaderPlugin have to be used first`);e.userData.vrmLookAt=yield this._import(e,t,n)}})}_import(e,t,n){return B(this,null,function*(){return t==null||n==null?null:(yield this._v1Import(e,t,n))||(yield this._v0Import(e,t,n))||null})}_v1Import(e,t,n){return B(this,null,function*(){let e=this.parser.json;if(e.extensionsUsed?.indexOf(`VRMC_vrm`)===-1)return null;let r=e.extensions?.VRMC_vrm;if(!r)return null;let i=r.specVersion;if(!hn.has(i))return console.warn(`VRMLookAtLoaderPlugin: Unknown VRMC_vrm specVersion "${i}"`),null;let a=r.lookAt;if(!a)return null;let o=a.type===`expression`?1:10,s=this._v1ImportRangeMap(a.rangeMapHorizontalInner,o),c=this._v1ImportRangeMap(a.rangeMapHorizontalOuter,o),l=this._v1ImportRangeMap(a.rangeMapVerticalDown,o),u=this._v1ImportRangeMap(a.rangeMapVerticalUp,o),d;d=a.type===`expression`?new pn(n,s,c,l,u):new fn(t,s,c,l,u);let f=this._importLookAt(t,d);return f.offsetFromHeadBone.fromArray(a.offsetFromHeadBone??[0,.06,0]),f})}_v1ImportRangeMap(e,t){let n=e?.inputMaxValue??90,r=e?.outputScale??t;return n<gn&&(console.warn(`VRMLookAtLoaderPlugin: inputMaxValue of a range map is too small. Consider reviewing the range map!`),n=gn),new mn(n,r)}_v0Import(e,t,n){return B(this,null,function*(){let e=this.parser.json.extensions?.VRM;if(!e)return null;let r=e.firstPerson;if(!r)return null;let i=r.lookAtTypeName===`BlendShape`?1:10,a=this._v0ImportDegreeMap(r.lookAtHorizontalInner,i),o=this._v0ImportDegreeMap(r.lookAtHorizontalOuter,i),s=this._v0ImportDegreeMap(r.lookAtVerticalDown,i),c=this._v0ImportDegreeMap(r.lookAtVerticalUp,i),l;l=r.lookAtTypeName===`BlendShape`?new pn(n,a,o,s,c):new fn(t,a,o,s,c);let u=this._importLookAt(t,l);return r.firstPersonBoneOffset?u.offsetFromHeadBone.set(r.firstPersonBoneOffset.x??0,r.firstPersonBoneOffset.y??.06,-(r.firstPersonBoneOffset.z??0)):u.offsetFromHeadBone.set(0,.06,0),u.faceFront.set(0,0,-1),l instanceof fn&&l.faceFront.set(0,0,-1),u})}_v0ImportDegreeMap(e,t){let n=e?.curve;JSON.stringify(n)!==`[0,0,0,1,1,1,1,0]`&&console.warn(`Curves of LookAtDegreeMap defined in VRM 0.0 are not supported`);let r=e?.xRange??90,i=e?.yRange??t;return r<gn&&(console.warn(`VRMLookAtLoaderPlugin: xRange of a degree map is too small. Consider reviewing the degree map!`),r=gn),new mn(r,i)}_importLookAt(e,t){let n=new cn(e,t);if(this.helperRoot){let e=new Gt(n);this.helperRoot.add(e),e.renderOrder=this.helperRoot.renderOrder}return n}};function vn(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}var yn=new Set([`1.0`,`1.0-beta`]),bn=class{get name(){return`VRMMetaLoaderPlugin`}constructor(e,t){this.parser=e,this.needThumbnailImage=t?.needThumbnailImage??!1,this.acceptLicenseUrls=t?.acceptLicenseUrls??[`https://vrm.dev/licenses/1.0/`],this.acceptV0Meta=t?.acceptV0Meta??!0}afterRoot(e){return B(this,null,function*(){e.userData.vrmMeta=yield this._import(e)})}_import(e){return B(this,null,function*(){return(yield this._v1Import(e))??(yield this._v0Import(e))??null})}_v1Import(e){return B(this,null,function*(){let e=this.parser.json;if(e.extensionsUsed?.indexOf(`VRMC_vrm`)===-1)return null;let t=e.extensions?.VRMC_vrm;if(t==null)return null;let n=t.specVersion;if(!yn.has(n))return console.warn(`VRMMetaLoaderPlugin: Unknown VRMC_vrm specVersion "${n}"`),null;let r=t.meta;if(!r)return null;let i=r.licenseUrl;if(!new Set(this.acceptLicenseUrls).has(i))throw Error(`VRMMetaLoaderPlugin: The license url "${i}" is not accepted`);let a;return this.needThumbnailImage&&r.thumbnailImage!=null&&(a=(yield this._extractGLTFImage(r.thumbnailImage))??void 0),{metaVersion:`1`,name:r.name,version:r.version,authors:r.authors,copyrightInformation:r.copyrightInformation,contactInformation:r.contactInformation,references:r.references,thirdPartyLicenses:r.thirdPartyLicenses,thumbnailImage:a,licenseUrl:r.licenseUrl,avatarPermission:r.avatarPermission,allowExcessivelyViolentUsage:r.allowExcessivelyViolentUsage,allowExcessivelySexualUsage:r.allowExcessivelySexualUsage,commercialUsage:r.commercialUsage,allowPoliticalOrReligiousUsage:r.allowPoliticalOrReligiousUsage,allowAntisocialOrHateUsage:r.allowAntisocialOrHateUsage,creditNotation:r.creditNotation,allowRedistribution:r.allowRedistribution,modification:r.modification,otherLicenseUrl:r.otherLicenseUrl}})}_v0Import(e){return B(this,null,function*(){let e=this.parser.json.extensions?.VRM;if(!e)return null;let t=e.meta;if(!t)return null;if(!this.acceptV0Meta)throw Error(`VRMMetaLoaderPlugin: Attempted to load VRM0.0 meta but acceptV0Meta is false`);let n;return this.needThumbnailImage&&t.texture!=null&&t.texture!==-1&&(n=yield this.parser.getDependency(`texture`,t.texture)),{metaVersion:`0`,allowedUserName:t.allowedUserName,author:t.author,commercialUssageName:t.commercialUssageName,contactInformation:t.contactInformation,licenseName:t.licenseName,otherLicenseUrl:t.otherLicenseUrl,otherPermissionUrl:t.otherPermissionUrl,reference:t.reference,sexualUssageName:t.sexualUssageName,texture:n??void 0,title:t.title,version:t.version,violentUssageName:t.violentUssageName}})}_extractGLTFImage(e){return B(this,null,function*(){let t=this.parser.json.images?.[e];if(t==null)return console.warn(`VRMMetaLoaderPlugin: Attempt to use images[${e}] of glTF as a thumbnail but the image doesn't exist`),null;let n=t.uri;if(t.bufferView!=null){let e=yield this.parser.getDependency(`bufferView`,t.bufferView),r=new Blob([e],{type:t.mimeType});n=URL.createObjectURL(r)}return n==null?(console.warn(`VRMMetaLoaderPlugin: Attempt to use images[${e}] of glTF as a thumbnail but the image couldn't load properly`),null):yield new le().loadAsync(vn(n,this.parser.options.path)).catch(e=>(console.error(e),console.warn(`VRMMetaLoaderPlugin: Failed to load a thumbnail image`),null))})}},xn=class{constructor(e){this.scene=e.scene,this.meta=e.meta,this.humanoid=e.humanoid,this.expressionManager=e.expressionManager,this.firstPerson=e.firstPerson,this.lookAt=e.lookAt}update(e){this.humanoid.update(),this.lookAt&&this.lookAt.update(e),this.expressionManager&&this.expressionManager.update()}},Sn=class extends xn{constructor(e){super(e),this.materials=e.materials,this.springBoneManager=e.springBoneManager,this.nodeConstraintManager=e.nodeConstraintManager}update(e){super.update(e),this.nodeConstraintManager&&this.nodeConstraintManager.update(),this.springBoneManager&&this.springBoneManager.update(e),this.materials&&this.materials.forEach(t=>{t.update&&t.update(e)})}},Cn=Object.defineProperty,wn=Object.getOwnPropertySymbols,Tn=Object.prototype.hasOwnProperty,En=Object.prototype.propertyIsEnumerable,Dn=(e,t,n)=>t in e?Cn(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,On=(e,t)=>{for(var n in t||={})Tn.call(t,n)&&Dn(e,n,t[n]);if(wn)for(var n of wn(t))En.call(t,n)&&Dn(e,n,t[n]);return e},kn=(e,t,n)=>new Promise((r,i)=>{var a=e=>{try{s(n.next(e))}catch(e){i(e)}},o=e=>{try{s(n.throw(e))}catch(e){i(e)}},s=e=>e.done?r(e.value):Promise.resolve(e.value).then(a,o);s((n=n.apply(e,t)).next())});function An(e,t){e.colorSpace=t}var jn=class{get pending(){return Promise.all(this._pendings)}constructor(e,t){this._parser=e,this._materialParams=t,this._pendings=[]}assignPrimitive(e,t){t!=null&&(this._materialParams[e]=t)}assignColor(e,t,n){if(t!=null){let r=new _().fromArray(t);n&&r.convertSRGBToLinear(),this._materialParams[e]=r}}assignTexture(e,t,n){return kn(this,null,function*(){let r=kn(this,null,function*(){if(t!=null){let r=yield this._parser.assignTexture(this._materialParams,e,t);if(r==null){console.warn(`GLTFMToonMaterialParamsAssignHelper: Failed to load texture. The rendering result may be wrong`);return}n&&An(r,`srgb`)}});return this._pendings.push(r),r})}assignTextureByIndex(e,t,n){return kn(this,null,function*(){return this.assignTexture(e,t==null?void 0:{index:t},n)})}},Mn=`// #define PHONG

varying vec3 vViewPosition;

#ifndef FLAT_SHADED
  varying vec3 vNormal;
#endif

#include <common>

// #include <uv_pars_vertex>
#ifdef MTOON_USE_UV
  varying vec2 vUv;

  // COMPAT: pre-r151 uses a common uvTransform
  #if THREE_VRM_THREE_REVISION < 151
    uniform mat3 uvTransform;
  #endif
#endif

// #include <uv2_pars_vertex>
// COMAPT: pre-r151 uses uv2 for lightMap and aoMap
#if THREE_VRM_THREE_REVISION < 151
  #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
    attribute vec2 uv2;
    varying vec2 vUv2;
    uniform mat3 uv2Transform;
  #endif
#endif

// #include <displacementmap_pars_vertex>
// #include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

#ifdef USE_OUTLINEWIDTHMULTIPLYTEXTURE
  uniform sampler2D outlineWidthMultiplyTexture;
  uniform mat3 outlineWidthMultiplyTextureUvTransform;
#endif

uniform float outlineWidthFactor;

void main() {

  // #include <uv_vertex>
  #ifdef MTOON_USE_UV
    // COMPAT: pre-r151 uses a common uvTransform
    #if THREE_VRM_THREE_REVISION >= 151
      vUv = uv;
    #else
      vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
    #endif
  #endif

  // #include <uv2_vertex>
  // COMAPT: pre-r151 uses uv2 for lightMap and aoMap
  #if THREE_VRM_THREE_REVISION < 151
    #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
      vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
    #endif
  #endif

  #include <color_vertex>

  #include <beginnormal_vertex>
  #include <morphnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>

  // we need this to compute the outline properly
  objectNormal = normalize( objectNormal );

  #include <defaultnormal_vertex>

  #ifndef FLAT_SHADED // Normal computed with derivatives when FLAT_SHADED
    vNormal = normalize( transformedNormal );
  #endif

  #include <begin_vertex>

  #include <morphtarget_vertex>
  #include <skinning_vertex>
  // #include <displacementmap_vertex>
  #include <project_vertex>
  #include <logdepthbuf_vertex>
  #include <clipping_planes_vertex>

  vViewPosition = - mvPosition.xyz;

  #ifdef OUTLINE
    float worldNormalLength = length( transformedNormal );
    vec3 outlineOffset = outlineWidthFactor * worldNormalLength * objectNormal;

    #ifdef USE_OUTLINEWIDTHMULTIPLYTEXTURE
      vec2 outlineWidthMultiplyTextureUv = ( outlineWidthMultiplyTextureUvTransform * vec3( vUv, 1 ) ).xy;
      float outlineTex = texture2D( outlineWidthMultiplyTexture, outlineWidthMultiplyTextureUv ).g;
      outlineOffset *= outlineTex;
    #endif

    #ifdef OUTLINE_WIDTH_SCREEN
      outlineOffset *= vViewPosition.z / projectionMatrix[ 1 ].y;
    #endif

    gl_Position = projectionMatrix * modelViewMatrix * vec4( outlineOffset + transformed, 1.0 );

    gl_Position.z += 1E-6 * gl_Position.w; // anti-artifact magic
  #endif

  #include <worldpos_vertex>
  // #include <envmap_vertex>
  #include <shadowmap_vertex>
  #include <fog_vertex>

}`,Nn=`// #define PHONG

uniform vec3 litFactor;

uniform float opacity;

uniform vec3 shadeColorFactor;
#ifdef USE_SHADEMULTIPLYTEXTURE
  uniform sampler2D shadeMultiplyTexture;
  uniform mat3 shadeMultiplyTextureUvTransform;
#endif

uniform float shadingShiftFactor;
uniform float shadingToonyFactor;

#ifdef USE_SHADINGSHIFTTEXTURE
  uniform sampler2D shadingShiftTexture;
  uniform mat3 shadingShiftTextureUvTransform;
  uniform float shadingShiftTextureScale;
#endif

uniform float giEqualizationFactor;

uniform vec3 parametricRimColorFactor;
#ifdef USE_RIMMULTIPLYTEXTURE
  uniform sampler2D rimMultiplyTexture;
  uniform mat3 rimMultiplyTextureUvTransform;
#endif
uniform float rimLightingMixFactor;
uniform float parametricRimFresnelPowerFactor;
uniform float parametricRimLiftFactor;

#ifdef USE_MATCAPTEXTURE
  uniform vec3 matcapFactor;
  uniform sampler2D matcapTexture;
  uniform mat3 matcapTextureUvTransform;
#endif

uniform vec3 emissive;
uniform float emissiveIntensity;

uniform vec3 outlineColorFactor;
uniform float outlineLightingMixFactor;

#ifdef USE_UVANIMATIONMASKTEXTURE
  uniform sampler2D uvAnimationMaskTexture;
  uniform mat3 uvAnimationMaskTextureUvTransform;
#endif

uniform float uvAnimationScrollXOffset;
uniform float uvAnimationScrollYOffset;
uniform float uvAnimationRotationPhase;

#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>

// #include <uv_pars_fragment>
#if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
  varying vec2 vUv;
#endif

// #include <uv2_pars_fragment>
// COMAPT: pre-r151 uses uv2 for lightMap and aoMap
#if THREE_VRM_THREE_REVISION < 151
  #if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
    varying vec2 vUv2;
  #endif
#endif

#include <map_pars_fragment>

#ifdef USE_MAP
  uniform mat3 mapUvTransform;
#endif

// #include <alphamap_pars_fragment>

#include <alphatest_pars_fragment>

#include <aomap_pars_fragment>
// #include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>

#ifdef USE_EMISSIVEMAP
  uniform mat3 emissiveMapUvTransform;
#endif

// #include <envmap_common_pars_fragment>
// #include <envmap_pars_fragment>
// #include <cube_uv_reflection_fragment>
#include <fog_pars_fragment>

// #include <bsdfs>
// COMPAT: pre-r151 doesn't have BRDF_Lambert in <common>
#if THREE_VRM_THREE_REVISION < 151
  vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
    return RECIPROCAL_PI * diffuseColor;
  }
#endif

#include <lights_pars_begin>

#include <normal_pars_fragment>

// #include <lights_phong_pars_fragment>
varying vec3 vViewPosition;

struct MToonMaterial {
  vec3 diffuseColor;
  vec3 shadeColor;
  float shadingShift;
};

float linearstep( float a, float b, float t ) {
  return clamp( ( t - a ) / ( b - a ), 0.0, 1.0 );
}

/**
 * Convert NdotL into toon shading factor using shadingShift and shadingToony
 */
float getShading(
  const in float dotNL,
  const in float shadow,
  const in float shadingShift
) {
  float shading = dotNL;
  shading = shading + shadingShift;
  shading = linearstep( -1.0 + shadingToonyFactor, 1.0 - shadingToonyFactor, shading );
  shading *= shadow;
  return shading;
}

/**
 * Mix diffuseColor and shadeColor using shading factor and light color
 */
vec3 getDiffuse(
  const in MToonMaterial material,
  const in float shading,
  in vec3 lightColor
) {
  #ifdef DEBUG_LITSHADERATE
    return vec3( BRDF_Lambert( shading * lightColor ) );
  #endif

  vec3 col = lightColor * BRDF_Lambert( mix( material.shadeColor, material.diffuseColor, shading ) );

  // The "comment out if you want to PBR absolutely" line
  #ifdef V0_COMPAT_SHADE
    col = min( col, material.diffuseColor );
  #endif

  return col;
}

// COMPAT: pre-r156 uses a struct GeometricContext
#if THREE_VRM_THREE_REVISION >= 157
  void RE_Direct_MToon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in MToonMaterial material, const in float shadow, inout ReflectedLight reflectedLight ) {
    float dotNL = clamp( dot( geometryNormal, directLight.direction ), -1.0, 1.0 );
    vec3 irradiance = directLight.color;

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;

    irradiance *= dotNL;

    float shading = getShading( dotNL, shadow, material.shadingShift );

    // toon shaded diffuse
    reflectedLight.directDiffuse += getDiffuse( material, shading, directLight.color );
  }

  void RE_IndirectDiffuse_MToon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in MToonMaterial material, inout ReflectedLight reflectedLight ) {
    // indirect diffuse will use diffuseColor, no shadeColor involved
    reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;
  }
#else
  void RE_Direct_MToon( const in IncidentLight directLight, const in GeometricContext geometry, const in MToonMaterial material, const in float shadow, inout ReflectedLight reflectedLight ) {
    float dotNL = clamp( dot( geometry.normal, directLight.direction ), -1.0, 1.0 );
    vec3 irradiance = directLight.color;

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;

    irradiance *= dotNL;

    float shading = getShading( dotNL, shadow, material.shadingShift );

    // toon shaded diffuse
    reflectedLight.directDiffuse += getDiffuse( material, shading, directLight.color );
  }

  void RE_IndirectDiffuse_MToon( const in vec3 irradiance, const in GeometricContext geometry, const in MToonMaterial material, inout ReflectedLight reflectedLight ) {
    // indirect diffuse will use diffuseColor, no shadeColor involved
    reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );

    // directSpecular will be used for rim lighting, not an actual specular
    reflectedLight.directSpecular += irradiance;
  }
#endif

#define RE_Direct RE_Direct_MToon
#define RE_IndirectDiffuse RE_IndirectDiffuse_MToon
#define Material_LightProbeLOD( material ) (0)

#include <shadowmap_pars_fragment>
// #include <bumpmap_pars_fragment>

// #include <normalmap_pars_fragment>
#ifdef USE_NORMALMAP

  uniform sampler2D normalMap;
  uniform mat3 normalMapUvTransform;
  uniform vec2 normalScale;

#endif

// COMPAT: pre-r151
// USE_NORMALMAP_OBJECTSPACE used to be OBJECTSPACE_NORMALMAP in pre-r151
#if defined( USE_NORMALMAP_OBJECTSPACE ) || defined( OBJECTSPACE_NORMALMAP )

  uniform mat3 normalMatrix;

#endif

// COMPAT: pre-r151
// USE_NORMALMAP_TANGENTSPACE used to be TANGENTSPACE_NORMALMAP in pre-r151
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( TANGENTSPACE_NORMALMAP ) )

  // Per-Pixel Tangent Space Normal Mapping
  // http://hacksoflife.blogspot.ch/2009/11/per-pixel-tangent-space-normal-mapping.html

  // three-vrm specific change: it requires \`uv\` as an input in order to support uv scrolls

  // Temporary compat against shader change @ Three.js r126, r151
  #if THREE_VRM_THREE_REVISION >= 151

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

  #else

    vec3 perturbNormal2Arb( vec2 uv, vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {

      vec3 q0 = vec3( dFdx( eye_pos.x ), dFdx( eye_pos.y ), dFdx( eye_pos.z ) );
      vec3 q1 = vec3( dFdy( eye_pos.x ), dFdy( eye_pos.y ), dFdy( eye_pos.z ) );
      vec2 st0 = dFdx( uv.st );
      vec2 st1 = dFdy( uv.st );

      vec3 N = normalize( surf_norm );

      vec3 q1perp = cross( q1, N );
      vec3 q0perp = cross( N, q0 );

      vec3 T = q1perp * st0.x + q0perp * st1.x;
      vec3 B = q1perp * st0.y + q0perp * st1.y;

      // three-vrm specific change: Workaround for the issue that happens when delta of uv = 0.0
      // TODO: Is this still required? Or shall I make a PR about it?
      if ( length( T ) == 0.0 || length( B ) == 0.0 ) {
        return surf_norm;
      }

      float det = max( dot( T, T ), dot( B, B ) );
      float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );

      return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );

    }

  #endif

#endif

// #include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>

// == post correction ==========================================================
void postCorrection() {
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
  #include <premultiplied_alpha_fragment>
  #include <dithering_fragment>
}

// == main procedure ===========================================================
void main() {
  #include <clipping_planes_fragment>

  vec2 uv = vec2(0.5, 0.5);

  #if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
    uv = vUv;

    float uvAnimMask = 1.0;
    #ifdef USE_UVANIMATIONMASKTEXTURE
      vec2 uvAnimationMaskTextureUv = ( uvAnimationMaskTextureUvTransform * vec3( uv, 1 ) ).xy;
      uvAnimMask = texture2D( uvAnimationMaskTexture, uvAnimationMaskTextureUv ).b;
    #endif

    float uvRotCos = cos( uvAnimationRotationPhase * uvAnimMask );
    float uvRotSin = sin( uvAnimationRotationPhase * uvAnimMask );
    uv = mat2( uvRotCos, -uvRotSin, uvRotSin, uvRotCos ) * ( uv - 0.5 ) + 0.5;
    uv = uv + vec2( uvAnimationScrollXOffset, uvAnimationScrollYOffset ) * uvAnimMask;
  #endif

  #ifdef DEBUG_UV
    gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
    #if ( defined( MTOON_USE_UV ) && !defined( MTOON_UVS_VERTEX_ONLY ) )
      gl_FragColor = vec4( uv, 0.0, 1.0 );
    #endif
    return;
  #endif

  vec4 diffuseColor = vec4( litFactor, opacity );
  ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
  vec3 totalEmissiveRadiance = emissive * emissiveIntensity;

  #include <logdepthbuf_fragment>

  // #include <map_fragment>
  #ifdef USE_MAP
    vec2 mapUv = ( mapUvTransform * vec3( uv, 1 ) ).xy;
    vec4 sampledDiffuseColor = texture2D( map, mapUv );
    #ifdef DECODE_VIDEO_TEXTURE
      sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
    #endif
    diffuseColor *= sampledDiffuseColor;
  #endif

  // #include <color_fragment>
  #if ( defined( USE_COLOR ) && !defined( IGNORE_VERTEX_COLOR ) )
    diffuseColor.rgb *= vColor;
  #endif

  // #include <alphamap_fragment>

  #include <alphatest_fragment>

  // #include <specularmap_fragment>

  // #include <normal_fragment_begin>
  float faceDirection = gl_FrontFacing ? 1.0 : -1.0;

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

  #ifdef USE_NORMALMAP

    vec2 normalMapUv = ( normalMapUvTransform * vec3( uv, 1 ) ).xy;

  #endif

  #ifdef USE_NORMALMAP_TANGENTSPACE

    #ifdef USE_TANGENT

      mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );

    #else

      mat3 tbn = getTangentFrame( - vViewPosition, normal, normalMapUv );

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

  // non perturbed normal for clearcoat among others

  vec3 nonPerturbedNormal = normal;

  #ifdef OUTLINE
    normal *= -1.0;
  #endif

  // #include <normal_fragment_maps>

  // COMPAT: pre-r151
  // USE_NORMALMAP_OBJECTSPACE used to be OBJECTSPACE_NORMALMAP in pre-r151
  #if defined( USE_NORMALMAP_OBJECTSPACE ) || defined( OBJECTSPACE_NORMALMAP )

    normal = texture2D( normalMap, normalMapUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals

    #ifdef FLIP_SIDED

      normal = - normal;

    #endif

    #ifdef DOUBLE_SIDED

      normal = normal * faceDirection;

    #endif

    normal = normalize( normalMatrix * normal );

  // COMPAT: pre-r151
  // USE_NORMALMAP_TANGENTSPACE used to be TANGENTSPACE_NORMALMAP in pre-r151
  #elif defined( USE_NORMALMAP_TANGENTSPACE ) || defined( TANGENTSPACE_NORMALMAP )

    vec3 mapN = texture2D( normalMap, normalMapUv ).xyz * 2.0 - 1.0;
    mapN.xy *= normalScale;

    // COMPAT: pre-r151
    #if THREE_VRM_THREE_REVISION >= 151 || defined( USE_TANGENT )

      normal = normalize( tbn * mapN );

    #else

      normal = perturbNormal2Arb( uv, -vViewPosition, normal, mapN, faceDirection );

    #endif

  #endif

  // #include <emissivemap_fragment>
  #ifdef USE_EMISSIVEMAP
    vec2 emissiveMapUv = ( emissiveMapUvTransform * vec3( uv, 1 ) ).xy;
    totalEmissiveRadiance *= texture2D( emissiveMap, emissiveMapUv ).rgb;
  #endif

  #ifdef DEBUG_NORMAL
    gl_FragColor = vec4( 0.5 + 0.5 * normal, 1.0 );
    return;
  #endif

  // -- MToon: lighting --------------------------------------------------------
  // accumulation
  // #include <lights_phong_fragment>
  MToonMaterial material;

  material.diffuseColor = diffuseColor.rgb;

  material.shadeColor = shadeColorFactor;
  #ifdef USE_SHADEMULTIPLYTEXTURE
    vec2 shadeMultiplyTextureUv = ( shadeMultiplyTextureUvTransform * vec3( uv, 1 ) ).xy;
    material.shadeColor *= texture2D( shadeMultiplyTexture, shadeMultiplyTextureUv ).rgb;
  #endif

  #if ( defined( USE_COLOR ) && !defined( IGNORE_VERTEX_COLOR ) )
    material.shadeColor.rgb *= vColor;
  #endif

  material.shadingShift = shadingShiftFactor;
  #ifdef USE_SHADINGSHIFTTEXTURE
    vec2 shadingShiftTextureUv = ( shadingShiftTextureUvTransform * vec3( uv, 1 ) ).xy;
    material.shadingShift += texture2D( shadingShiftTexture, shadingShiftTextureUv ).r * shadingShiftTextureScale;
  #endif

  // #include <lights_fragment_begin>

  // MToon Specific changes:
  // Since we want to take shadows into account of shading instead of irradiance,
  // we had to modify the codes that multiplies the results of shadowmap into color of direct lights.

  // COMPAT: pre-r156 uses a struct GeometricContext
  #if THREE_VRM_THREE_REVISION >= 157
    vec3 geometryPosition = - vViewPosition;
    vec3 geometryNormal = normal;
    vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

    vec3 geometryClearcoatNormal;

    #ifdef USE_CLEARCOAT

      geometryClearcoatNormal = clearcoatNormal;

    #endif
  #else
    GeometricContext geometry;

    geometry.position = - vViewPosition;
    geometry.normal = normal;
    geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );

    #ifdef USE_CLEARCOAT

      geometry.clearcoatNormal = clearcoatNormal;

    #endif
  #endif

  IncidentLight directLight;

  // since these variables will be used in unrolled loop, we have to define in prior
  float shadow;

  #if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )

    PointLight pointLight;
    #if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
    PointLightShadow pointLightShadow;
    #endif

    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {

      pointLight = pointLights[ i ];

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getPointLightInfo( pointLight, geometryPosition, directLight );
      #else
        getPointLightInfo( pointLight, geometry, directLight );
      #endif

      shadow = 1.0;
      #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
      pointLightShadow = pointLightShadows[ i ];
      // COMPAT: pre-r166
      // r166 introduced shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
      #else
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
      #endif
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

    }
    #pragma unroll_loop_end

  #endif

  #if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )

    SpotLight spotLight;
    // COMPAT: pre-r144 uses NUM_SPOT_LIGHT_SHADOWS, r144+ uses NUM_SPOT_LIGHT_COORDS
    #if THREE_VRM_THREE_REVISION >= 144
      #if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_COORDS > 0
      SpotLightShadow spotLightShadow;
      #endif
    #elif defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
    SpotLightShadow spotLightShadow;
    #endif

    #pragma unroll_loop_start
    for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {

      spotLight = spotLights[ i ];

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getSpotLightInfo( spotLight, geometryPosition, directLight );
      #else
        getSpotLightInfo( spotLight, geometry, directLight );
      #endif

      shadow = 1.0;
      // COMPAT: pre-r144 uses NUM_SPOT_LIGHT_SHADOWS and vSpotShadowCoord, r144+ uses NUM_SPOT_LIGHT_COORDS and vSpotLightCoord
      // COMPAT: pre-r166 does not have shadowIntensity, r166+ has shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_COORDS )
        spotLightShadow = spotLightShadows[ i ];
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
        #endif
      #elif THREE_VRM_THREE_REVISION >= 144
        #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_COORDS )
        spotLightShadow = spotLightShadows[ i ];
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
        #endif
      #elif defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
      spotLightShadow = spotLightShadows[ i ];
      shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotShadowCoord[ i ] ) : 1.0;
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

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

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        getDirectionalLightInfo( directionalLight, directLight );
      #else
        getDirectionalLightInfo( directionalLight, geometry, directLight );
      #endif

      shadow = 1.0;
      #if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
      directionalLightShadow = directionalLightShadows[ i ];
      // COMPAT: pre-r166
      // r166 introduced shadowIntensity
      #if THREE_VRM_THREE_REVISION >= 166
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
      #else
        shadow = all( bvec2( directLight.visible, receiveShadow ) ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
      #endif
      #endif

      // COMPAT: pre-r156 uses a struct GeometricContext
      #if THREE_VRM_THREE_REVISION >= 157
        RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, shadow, reflectedLight );
      #else
        RE_Direct( directLight, geometry, material, shadow, reflectedLight );
      #endif

    }
    #pragma unroll_loop_end

  #endif

  // #if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )

  //   RectAreaLight rectAreaLight;

  //   #pragma unroll_loop_start
  //   for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {

  //     rectAreaLight = rectAreaLights[ i ];
  //     RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );

  //   }
  //   #pragma unroll_loop_end

  // #endif

  #if defined( RE_IndirectDiffuse )

    vec3 iblIrradiance = vec3( 0.0 );

    vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

    // COMPAT: pre-r156 uses a struct GeometricContext
    // COMPAT: pre-r156 doesn't have a define USE_LIGHT_PROBES
    #if THREE_VRM_THREE_REVISION >= 157
      #if defined( USE_LIGHT_PROBES )
        irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
      #endif
    #else
      irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );
    #endif

    #if ( NUM_HEMI_LIGHTS > 0 )

      #pragma unroll_loop_start
      for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

        // COMPAT: pre-r156 uses a struct GeometricContext
        #if THREE_VRM_THREE_REVISION >= 157
          irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
        #else
          irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
        #endif

      }
      #pragma unroll_loop_end

    #endif

  #endif

  // #if defined( RE_IndirectSpecular )

  //   vec3 radiance = vec3( 0.0 );
  //   vec3 clearcoatRadiance = vec3( 0.0 );

  // #endif

  #include <lights_fragment_maps>
  #include <lights_fragment_end>

  // modulation
  #include <aomap_fragment>

  vec3 col = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;

  #ifdef DEBUG_LITSHADERATE
    gl_FragColor = vec4( col, diffuseColor.a );
    postCorrection();
    return;
  #endif

  // -- MToon: rim lighting -----------------------------------------
  vec3 viewDir = normalize( vViewPosition );

  #ifndef PHYSICALLY_CORRECT_LIGHTS
    reflectedLight.directSpecular /= PI;
  #endif
  vec3 rimMix = mix( vec3( 1.0 ), reflectedLight.directSpecular, rimLightingMixFactor );

  vec3 rim = parametricRimColorFactor * pow( saturate( 1.0 - dot( viewDir, normal ) + parametricRimLiftFactor ), parametricRimFresnelPowerFactor );

  #ifdef USE_MATCAPTEXTURE
    {
      vec3 x = normalize( vec3( viewDir.z, 0.0, -viewDir.x ) );
      vec3 y = cross( viewDir, x ); // guaranteed to be normalized
      vec2 sphereUv = 0.5 + 0.5 * vec2( dot( x, normal ), -dot( y, normal ) );
      sphereUv = ( matcapTextureUvTransform * vec3( sphereUv, 1 ) ).xy;
      vec3 matcap = texture2D( matcapTexture, sphereUv ).rgb;
      rim += matcapFactor * matcap;
    }
  #endif

  #ifdef USE_RIMMULTIPLYTEXTURE
    vec2 rimMultiplyTextureUv = ( rimMultiplyTextureUvTransform * vec3( uv, 1 ) ).xy;
    rim *= texture2D( rimMultiplyTexture, rimMultiplyTextureUv ).rgb;
  #endif

  col += rimMix * rim;

  // -- MToon: Emission --------------------------------------------------------
  col += totalEmissiveRadiance;

  // #include <envmap_fragment>

  // -- Almost done! -----------------------------------------------------------
  #if defined( OUTLINE )
    col = outlineColorFactor.rgb * mix( vec3( 1.0 ), col, outlineLightingMixFactor );
  #endif

  #ifdef OPAQUE
    diffuseColor.a = 1.0;
  #endif

  gl_FragColor = vec4( col, diffuseColor.a );
  postCorrection();
}
`,Pn={None:`none`,Normal:`normal`,LitShadeRate:`litShadeRate`,UV:`uv`},Fn={None:`none`,WorldCoordinates:`worldCoordinates`,ScreenCoordinates:`screenCoordinates`};function In(e){return e.colorSpace}var Ln=class extends A{constructor(e={}){super({vertexShader:Mn,fragmentShader:Nn}),this.uvAnimationScrollXSpeedFactor=0,this.uvAnimationScrollYSpeedFactor=0,this.uvAnimationRotationSpeedFactor=0,this.fog=!0,this.normalMapType=0,this._ignoreVertexColor=!0,this._v0CompatShade=!1,this._debugMode=Pn.None,this._outlineWidthMode=Fn.None,this._isOutline=!1,e.transparentWithZWrite&&(e.depthWrite=!0),delete e.transparentWithZWrite,e.fog=!0,e.lights=!0,e.clipping=!0,this.uniforms=S.merge([Ue.common,Ue.normalmap,Ue.emissivemap,Ue.fog,Ue.lights,{litFactor:{value:new _(1,1,1)},mapUvTransform:{value:new F},colorAlpha:{value:1},normalMapUvTransform:{value:new F},shadeColorFactor:{value:new _(0,0,0)},shadeMultiplyTexture:{value:null},shadeMultiplyTextureUvTransform:{value:new F},shadingShiftFactor:{value:0},shadingShiftTexture:{value:null},shadingShiftTextureUvTransform:{value:new F},shadingShiftTextureScale:{value:1},shadingToonyFactor:{value:.9},giEqualizationFactor:{value:.9},matcapFactor:{value:new _(1,1,1)},matcapTexture:{value:null},matcapTextureUvTransform:{value:new F},parametricRimColorFactor:{value:new _(0,0,0)},rimMultiplyTexture:{value:null},rimMultiplyTextureUvTransform:{value:new F},rimLightingMixFactor:{value:1},parametricRimFresnelPowerFactor:{value:5},parametricRimLiftFactor:{value:0},emissive:{value:new _(0,0,0)},emissiveIntensity:{value:1},emissiveMapUvTransform:{value:new F},outlineWidthMultiplyTexture:{value:null},outlineWidthMultiplyTextureUvTransform:{value:new F},outlineWidthFactor:{value:0},outlineColorFactor:{value:new _(0,0,0)},outlineLightingMixFactor:{value:1},uvAnimationMaskTexture:{value:null},uvAnimationMaskTextureUvTransform:{value:new F},uvAnimationScrollXOffset:{value:0},uvAnimationScrollYOffset:{value:0},uvAnimationRotationPhase:{value:0}},e.uniforms??{}]),this.setValues(e),this._uploadUniformsWorkaround(),this.customProgramCacheKey=()=>[...Object.entries(this._generateDefines()).map(([e,t])=>`${e}:${t}`),this.matcapTexture?`matcapTextureColorSpace:${In(this.matcapTexture)}`:``,this.shadeMultiplyTexture?`shadeMultiplyTextureColorSpace:${In(this.shadeMultiplyTexture)}`:``,this.rimMultiplyTexture?`rimMultiplyTextureColorSpace:${In(this.rimMultiplyTexture)}`:``].join(`,`),this.onBeforeCompile=e=>{let t=Object.entries(On(On({},this._generateDefines()),this.defines)).filter(([e,t])=>!!t).map(([e,t])=>`#define ${e} ${t}`).join(`
`)+`
`;e.vertexShader=t+e.vertexShader,e.fragmentShader=t+e.fragmentShader}}get color(){return this.uniforms.litFactor.value}set color(e){this.uniforms.litFactor.value=e}get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}get normalMap(){return this.uniforms.normalMap.value}set normalMap(e){this.uniforms.normalMap.value=e}get normalScale(){return this.uniforms.normalScale.value}set normalScale(e){this.uniforms.normalScale.value=e}get emissive(){return this.uniforms.emissive.value}set emissive(e){this.uniforms.emissive.value=e}get emissiveIntensity(){return this.uniforms.emissiveIntensity.value}set emissiveIntensity(e){this.uniforms.emissiveIntensity.value=e}get emissiveMap(){return this.uniforms.emissiveMap.value}set emissiveMap(e){this.uniforms.emissiveMap.value=e}get shadeColorFactor(){return this.uniforms.shadeColorFactor.value}set shadeColorFactor(e){this.uniforms.shadeColorFactor.value=e}get shadeMultiplyTexture(){return this.uniforms.shadeMultiplyTexture.value}set shadeMultiplyTexture(e){this.uniforms.shadeMultiplyTexture.value=e}get shadingShiftFactor(){return this.uniforms.shadingShiftFactor.value}set shadingShiftFactor(e){this.uniforms.shadingShiftFactor.value=e}get shadingShiftTexture(){return this.uniforms.shadingShiftTexture.value}set shadingShiftTexture(e){this.uniforms.shadingShiftTexture.value=e}get shadingShiftTextureScale(){return this.uniforms.shadingShiftTextureScale.value}set shadingShiftTextureScale(e){this.uniforms.shadingShiftTextureScale.value=e}get shadingToonyFactor(){return this.uniforms.shadingToonyFactor.value}set shadingToonyFactor(e){this.uniforms.shadingToonyFactor.value=e}get giEqualizationFactor(){return this.uniforms.giEqualizationFactor.value}set giEqualizationFactor(e){this.uniforms.giEqualizationFactor.value=e}get matcapFactor(){return this.uniforms.matcapFactor.value}set matcapFactor(e){this.uniforms.matcapFactor.value=e}get matcapTexture(){return this.uniforms.matcapTexture.value}set matcapTexture(e){this.uniforms.matcapTexture.value=e}get parametricRimColorFactor(){return this.uniforms.parametricRimColorFactor.value}set parametricRimColorFactor(e){this.uniforms.parametricRimColorFactor.value=e}get rimMultiplyTexture(){return this.uniforms.rimMultiplyTexture.value}set rimMultiplyTexture(e){this.uniforms.rimMultiplyTexture.value=e}get rimLightingMixFactor(){return this.uniforms.rimLightingMixFactor.value}set rimLightingMixFactor(e){this.uniforms.rimLightingMixFactor.value=e}get parametricRimFresnelPowerFactor(){return this.uniforms.parametricRimFresnelPowerFactor.value}set parametricRimFresnelPowerFactor(e){this.uniforms.parametricRimFresnelPowerFactor.value=e}get parametricRimLiftFactor(){return this.uniforms.parametricRimLiftFactor.value}set parametricRimLiftFactor(e){this.uniforms.parametricRimLiftFactor.value=e}get outlineWidthMultiplyTexture(){return this.uniforms.outlineWidthMultiplyTexture.value}set outlineWidthMultiplyTexture(e){this.uniforms.outlineWidthMultiplyTexture.value=e}get outlineWidthFactor(){return this.uniforms.outlineWidthFactor.value}set outlineWidthFactor(e){this.uniforms.outlineWidthFactor.value=e}get outlineColorFactor(){return this.uniforms.outlineColorFactor.value}set outlineColorFactor(e){this.uniforms.outlineColorFactor.value=e}get outlineLightingMixFactor(){return this.uniforms.outlineLightingMixFactor.value}set outlineLightingMixFactor(e){this.uniforms.outlineLightingMixFactor.value=e}get uvAnimationMaskTexture(){return this.uniforms.uvAnimationMaskTexture.value}set uvAnimationMaskTexture(e){this.uniforms.uvAnimationMaskTexture.value=e}get uvAnimationScrollXOffset(){return this.uniforms.uvAnimationScrollXOffset.value}set uvAnimationScrollXOffset(e){this.uniforms.uvAnimationScrollXOffset.value=e}get uvAnimationScrollYOffset(){return this.uniforms.uvAnimationScrollYOffset.value}set uvAnimationScrollYOffset(e){this.uniforms.uvAnimationScrollYOffset.value=e}get uvAnimationRotationPhase(){return this.uniforms.uvAnimationRotationPhase.value}set uvAnimationRotationPhase(e){this.uniforms.uvAnimationRotationPhase.value=e}get ignoreVertexColor(){return this._ignoreVertexColor}set ignoreVertexColor(e){this._ignoreVertexColor=e,this.needsUpdate=!0}get v0CompatShade(){return this._v0CompatShade}set v0CompatShade(e){this._v0CompatShade=e,this.needsUpdate=!0}get debugMode(){return this._debugMode}set debugMode(e){this._debugMode=e,this.needsUpdate=!0}get outlineWidthMode(){return this._outlineWidthMode}set outlineWidthMode(e){this._outlineWidthMode=e,this.needsUpdate=!0}get isOutline(){return this._isOutline}set isOutline(e){this._isOutline=e,this.needsUpdate=!0}get isMToonMaterial(){return!0}update(e){this._uploadUniformsWorkaround(),this._updateUVAnimation(e)}copy(e){return super.copy(e),this.map=e.map,this.normalMap=e.normalMap,this.emissiveMap=e.emissiveMap,this.shadeMultiplyTexture=e.shadeMultiplyTexture,this.shadingShiftTexture=e.shadingShiftTexture,this.matcapTexture=e.matcapTexture,this.rimMultiplyTexture=e.rimMultiplyTexture,this.outlineWidthMultiplyTexture=e.outlineWidthMultiplyTexture,this.uvAnimationMaskTexture=e.uvAnimationMaskTexture,this.normalMapType=e.normalMapType,this.uvAnimationScrollXSpeedFactor=e.uvAnimationScrollXSpeedFactor,this.uvAnimationScrollYSpeedFactor=e.uvAnimationScrollYSpeedFactor,this.uvAnimationRotationSpeedFactor=e.uvAnimationRotationSpeedFactor,this.ignoreVertexColor=e.ignoreVertexColor,this.v0CompatShade=e.v0CompatShade,this.debugMode=e.debugMode,this.outlineWidthMode=e.outlineWidthMode,this.isOutline=e.isOutline,this.needsUpdate=!0,this}_updateUVAnimation(e){this.uniforms.uvAnimationScrollXOffset.value+=e*this.uvAnimationScrollXSpeedFactor,this.uniforms.uvAnimationScrollYOffset.value+=e*this.uvAnimationScrollYSpeedFactor,this.uniforms.uvAnimationRotationPhase.value+=e*this.uvAnimationRotationSpeedFactor,this.uniforms.alphaTest.value=this.alphaTest,this.uniformsNeedUpdate=!0}_uploadUniformsWorkaround(){this.uniforms.opacity.value=this.opacity,this._updateTextureMatrix(this.uniforms.map,this.uniforms.mapUvTransform),this._updateTextureMatrix(this.uniforms.normalMap,this.uniforms.normalMapUvTransform),this._updateTextureMatrix(this.uniforms.emissiveMap,this.uniforms.emissiveMapUvTransform),this._updateTextureMatrix(this.uniforms.shadeMultiplyTexture,this.uniforms.shadeMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.shadingShiftTexture,this.uniforms.shadingShiftTextureUvTransform),this._updateTextureMatrix(this.uniforms.matcapTexture,this.uniforms.matcapTextureUvTransform),this._updateTextureMatrix(this.uniforms.rimMultiplyTexture,this.uniforms.rimMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.outlineWidthMultiplyTexture,this.uniforms.outlineWidthMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.uvAnimationMaskTexture,this.uniforms.uvAnimationMaskTextureUvTransform),this.uniformsNeedUpdate=!0}_generateDefines(){let e=this.outlineWidthMultiplyTexture!==null,t=this.map!==null||this.normalMap!==null||this.emissiveMap!==null||this.shadeMultiplyTexture!==null||this.shadingShiftTexture!==null||this.rimMultiplyTexture!==null||this.uvAnimationMaskTexture!==null;return{THREE_VRM_THREE_REVISION:180,OUTLINE:this._isOutline,MTOON_USE_UV:e||t,MTOON_UVS_VERTEX_ONLY:e&&!t,V0_COMPAT_SHADE:this._v0CompatShade,USE_SHADEMULTIPLYTEXTURE:this.shadeMultiplyTexture!==null,USE_SHADINGSHIFTTEXTURE:this.shadingShiftTexture!==null,USE_MATCAPTEXTURE:this.matcapTexture!==null,USE_RIMMULTIPLYTEXTURE:this.rimMultiplyTexture!==null,USE_OUTLINEWIDTHMULTIPLYTEXTURE:this._isOutline&&this.outlineWidthMultiplyTexture!==null,USE_UVANIMATIONMASKTEXTURE:this.uvAnimationMaskTexture!==null,IGNORE_VERTEX_COLOR:this._ignoreVertexColor===!0,DEBUG_NORMAL:this._debugMode===`normal`,DEBUG_LITSHADERATE:this._debugMode===`litShadeRate`,DEBUG_UV:this._debugMode===`uv`,OUTLINE_WIDTH_SCREEN:this._isOutline&&this._outlineWidthMode===Fn.ScreenCoordinates}}_updateTextureMatrix(e,t){e.value&&(e.value.matrixAutoUpdate&&e.value.updateMatrix(),t.value.copy(e.value.matrix))}},Rn=new Set([`1.0`,`1.0-beta`]),zn=class e{get name(){return e.EXTENSION_NAME}constructor(e,t={}){this.parser=e,this.materialType=t.materialType??Ln,this.renderOrderOffset=t.renderOrderOffset??0,this.v0CompatShade=t.v0CompatShade??!1,this.debugMode=t.debugMode??`none`,this._mToonMaterialSet=new Set}beforeRoot(){return kn(this,null,function*(){this._removeUnlitExtensionIfMToonExists()})}afterRoot(e){return kn(this,null,function*(){e.userData.vrmMToonMaterials=Array.from(this._mToonMaterialSet)})}getMaterialType(e){return this._getMToonExtension(e)?this.materialType:null}extendMaterialParams(e,t){let n=this._getMToonExtension(e);return n?this._extendMaterialParams(n,t):null}loadMesh(e){return kn(this,null,function*(){let t=this.parser,n=t.json.meshes?.[e];if(n==null)throw Error(`MToonMaterialLoaderPlugin: Attempt to use meshes[${e}] of glTF but the mesh doesn't exist`);let r=n.primitives,i=yield t.loadMesh(e);if(r.length===1){let e=i,t=r[0].material;t!=null&&this._setupPrimitive(e,t)}else{let e=i;for(let t=0;t<r.length;t++){let n=e.children[t],i=r[t].material;i!=null&&this._setupPrimitive(n,i)}}return i})}_removeUnlitExtensionIfMToonExists(){this.parser.json.materials?.map((e,t)=>{this._getMToonExtension(t)&&e.extensions?.KHR_materials_unlit&&delete e.extensions.KHR_materials_unlit})}_getMToonExtension(t){let n=this.parser.json.materials?.[t];if(n==null){console.warn(`MToonMaterialLoaderPlugin: Attempt to use materials[${t}] of glTF but the material doesn't exist`);return}let r=n.extensions?.[e.EXTENSION_NAME];if(r==null)return;let i=r.specVersion;if(!Rn.has(i)){console.warn(`MToonMaterialLoaderPlugin: Unknown ${e.EXTENSION_NAME} specVersion "${i}"`);return}return r}_extendMaterialParams(e,t){return kn(this,null,function*(){delete t.metalness,delete t.roughness;let n=new jn(this.parser,t);n.assignPrimitive(`transparentWithZWrite`,e.transparentWithZWrite),n.assignColor(`shadeColorFactor`,e.shadeColorFactor),n.assignTexture(`shadeMultiplyTexture`,e.shadeMultiplyTexture,!0),n.assignPrimitive(`shadingShiftFactor`,e.shadingShiftFactor),n.assignTexture(`shadingShiftTexture`,e.shadingShiftTexture,!0),n.assignPrimitive(`shadingShiftTextureScale`,e.shadingShiftTexture?.scale),n.assignPrimitive(`shadingToonyFactor`,e.shadingToonyFactor),n.assignPrimitive(`giEqualizationFactor`,e.giEqualizationFactor),n.assignColor(`matcapFactor`,e.matcapFactor),n.assignTexture(`matcapTexture`,e.matcapTexture,!0),n.assignColor(`parametricRimColorFactor`,e.parametricRimColorFactor),n.assignTexture(`rimMultiplyTexture`,e.rimMultiplyTexture,!0),n.assignPrimitive(`rimLightingMixFactor`,e.rimLightingMixFactor),n.assignPrimitive(`parametricRimFresnelPowerFactor`,e.parametricRimFresnelPowerFactor),n.assignPrimitive(`parametricRimLiftFactor`,e.parametricRimLiftFactor),n.assignPrimitive(`outlineWidthMode`,e.outlineWidthMode),n.assignPrimitive(`outlineWidthFactor`,e.outlineWidthFactor),n.assignTexture(`outlineWidthMultiplyTexture`,e.outlineWidthMultiplyTexture,!1),n.assignColor(`outlineColorFactor`,e.outlineColorFactor),n.assignPrimitive(`outlineLightingMixFactor`,e.outlineLightingMixFactor),n.assignTexture(`uvAnimationMaskTexture`,e.uvAnimationMaskTexture,!1),n.assignPrimitive(`uvAnimationScrollXSpeedFactor`,e.uvAnimationScrollXSpeedFactor),n.assignPrimitive(`uvAnimationScrollYSpeedFactor`,e.uvAnimationScrollYSpeedFactor),n.assignPrimitive(`uvAnimationRotationSpeedFactor`,e.uvAnimationRotationSpeedFactor),n.assignPrimitive(`v0CompatShade`,this.v0CompatShade),n.assignPrimitive(`debugMode`,this.debugMode),yield n.pending})}_setupPrimitive(e,t){let n=this._getMToonExtension(t);if(n){e.renderOrder=this._parseRenderOrder(n)+this.renderOrderOffset,this._generateOutline(e),this._addToMaterialSet(e);return}}_shouldGenerateOutline(e){return typeof e.outlineWidthMode==`string`&&e.outlineWidthMode!==`none`&&typeof e.outlineWidthFactor==`number`&&e.outlineWidthFactor>0}_generateOutline(e){let t=e.material;if(!(t instanceof Ae)||!this._shouldGenerateOutline(t))return;e.material=[t];let n=t.clone();n.name+=` (Outline)`,n.isOutline=!0,n.side=1,e.material.push(n);let r=e.geometry,i=r.index?r.index.count:r.attributes.position.count/3;r.addGroup(0,i,0),r.addGroup(0,i,1)}_addToMaterialSet(e){let t=e.material,n=new Set;Array.isArray(t)?t.forEach(e=>n.add(e)):n.add(t);for(let e of n)this._mToonMaterialSet.add(e)}_parseRenderOrder(e){return(e.transparentWithZWrite?0:19)+(e.renderQueueOffsetNumber??0)}};zn.EXTENSION_NAME=`VRMC_materials_mtoon`;var Bn=zn,Vn=(e,t,n)=>new Promise((r,i)=>{var a=e=>{try{s(n.next(e))}catch(e){i(e)}},o=e=>{try{s(n.throw(e))}catch(e){i(e)}},s=e=>e.done?r(e.value):Promise.resolve(e.value).then(a,o);s((n=n.apply(e,t)).next())}),Hn=class e{get name(){return e.EXTENSION_NAME}constructor(e){this.parser=e}extendMaterialParams(e,t){return Vn(this,null,function*(){let n=this._getHDREmissiveMultiplierExtension(e);n!=null&&(console.warn("VRMMaterialsHDREmissiveMultiplierLoaderPlugin: `VRMC_materials_hdr_emissiveMultiplier` is archived. Use `KHR_materials_emissive_strength` instead."),t.emissiveIntensity=n.emissiveMultiplier)})}_getHDREmissiveMultiplierExtension(t){let n=this.parser.json.materials?.[t];if(n==null){console.warn(`VRMMaterialsHDREmissiveMultiplierLoaderPlugin: Attempt to use materials[${t}] of glTF but the material doesn't exist`);return}let r=n.extensions?.[e.EXTENSION_NAME];if(r!=null)return r}};Hn.EXTENSION_NAME=`VRMC_materials_hdr_emissiveMultiplier`;var Un=Hn,Wn=Object.defineProperty,Gn=Object.defineProperties,Kn=Object.getOwnPropertyDescriptors,qn=Object.getOwnPropertySymbols,Jn=Object.prototype.hasOwnProperty,Yn=Object.prototype.propertyIsEnumerable,Xn=(e,t,n)=>t in e?Wn(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,U=(e,t)=>{for(var n in t||={})Jn.call(t,n)&&Xn(e,n,t[n]);if(qn)for(var n of qn(t))Yn.call(t,n)&&Xn(e,n,t[n]);return e},Zn=(e,t)=>Gn(e,Kn(t)),Qn=(e,t,n)=>new Promise((r,i)=>{var a=e=>{try{s(n.next(e))}catch(e){i(e)}},o=e=>{try{s(n.throw(e))}catch(e){i(e)}},s=e=>e.done?r(e.value):Promise.resolve(e.value).then(a,o);s((n=n.apply(e,t)).next())});function $n(e){return e**2.2}var er=class{get name(){return`VRMMaterialsV0CompatPlugin`}constructor(e){this.parser=e,this._renderQueueMapTransparent=new Map,this._renderQueueMapTransparentZWrite=new Map;let t=this.parser.json;t.extensionsUsed=t.extensionsUsed??[],t.extensionsUsed.indexOf(`KHR_texture_transform`)===-1&&t.extensionsUsed.push(`KHR_texture_transform`)}beforeRoot(){return Qn(this,null,function*(){let e=this.parser.json,t=e.extensions?.VRM?.materialProperties;t&&(this._populateRenderQueueMap(t),t.forEach((t,n)=>{let r=e.materials?.[n];if(r==null){console.warn(`VRMMaterialsV0CompatPlugin: Attempt to use materials[${n}] of glTF but the material doesn't exist`);return}if(t.shader===`VRM/MToon`){let i=this._parseV0MToonProperties(t,r);e.materials[n]=i}else if(t.shader?.startsWith(`VRM/Unlit`)){let i=this._parseV0UnlitProperties(t,r);e.materials[n]=i}else t.shader===`VRM_USE_GLTFSHADER`||console.warn(`VRMMaterialsV0CompatPlugin: Unknown shader: ${t.shader}`)}))})}_parseV0MToonProperties(e,t){let n=e.keywordMap?._ALPHABLEND_ON??!1,r=e.floatProperties?._ZWrite===1&&n,i=this._v0ParseRenderQueue(e),a=e.keywordMap?._ALPHATEST_ON??!1,o=n?`BLEND`:a?`MASK`:`OPAQUE`,s=a?e.floatProperties?._Cutoff??.5:void 0,c=(e.floatProperties?._CullMode??2)===0,l=this._portTextureTransform(e),u=(e.vectorProperties?._Color??[1,1,1,1]).map((e,t)=>t===3?e:$n(e)),d=e.textureProperties?._MainTex,f=d==null?void 0:{index:d,extensions:U({},l)},p=e.floatProperties?._BumpScale??1,m=e.textureProperties?._BumpMap,h=m==null?void 0:{index:m,scale:p,extensions:U({},l)},g=(e.vectorProperties?._EmissionColor??[0,0,0,1]).map($n),_=e.textureProperties?._EmissionMap,ee=_==null?void 0:{index:_,extensions:U({},l)},te=(e.vectorProperties?._ShadeColor??[.97,.81,.86,1]).map($n),ne=e.textureProperties?._ShadeTexture,v=ne==null?void 0:{index:ne,extensions:U({},l)},y=e.floatProperties?._ShadeShift??0,b=e.floatProperties?._ShadeToony??.9;b=P.lerp(b,1,.5+.5*y),y=-y-(1-b);let x=e.floatProperties?._IndirectLightIntensity??.1,S=x?1-x:void 0,C=e.textureProperties?._SphereAdd,re=C==null?void 0:[1,1,1],w=C==null?void 0:{index:C},T=e.floatProperties?._RimLightingMix??0,E=e.textureProperties?._RimTexture,D=E==null?void 0:{index:E,extensions:U({},l)},O=(e.vectorProperties?._RimColor??[0,0,0,1]).map($n),ie=e.floatProperties?._RimFresnelPower??1,k=e.floatProperties?._RimLift??0,A=[`none`,`worldCoordinates`,`screenCoordinates`][e.floatProperties?._OutlineWidthMode??0],ae=e.floatProperties?._OutlineWidth??0;ae=.01*ae;let j=e.textureProperties?._OutlineWidthTexture,oe=j==null?void 0:{index:j,extensions:U({},l)},se=(e.vectorProperties?._OutlineColor??[0,0,0]).map($n),M=(e.floatProperties?._OutlineColorMode??0)===1?e.floatProperties?._OutlineLightingMix??1:0,N=e.textureProperties?._UvAnimMaskTexture,ce=N==null?void 0:{index:N,extensions:U({},l)},le=e.floatProperties?._UvAnimScrollX??0,ue=e.floatProperties?._UvAnimScrollY??0;ue!=null&&(ue=-ue);let de=e.floatProperties?._UvAnimRotation??0,F={specVersion:`1.0`,transparentWithZWrite:r,renderQueueOffsetNumber:i,shadeColorFactor:te,shadeMultiplyTexture:v,shadingShiftFactor:y,shadingToonyFactor:b,giEqualizationFactor:S,matcapFactor:re,matcapTexture:w,rimLightingMixFactor:T,rimMultiplyTexture:D,parametricRimColorFactor:O,parametricRimFresnelPowerFactor:ie,parametricRimLiftFactor:k,outlineWidthMode:A,outlineWidthFactor:ae,outlineWidthMultiplyTexture:oe,outlineColorFactor:se,outlineLightingMixFactor:M,uvAnimationMaskTexture:ce,uvAnimationScrollXSpeedFactor:le,uvAnimationScrollYSpeedFactor:ue,uvAnimationRotationSpeedFactor:de};return Zn(U({},t),{pbrMetallicRoughness:{baseColorFactor:u,baseColorTexture:f},normalTexture:h,emissiveTexture:ee,emissiveFactor:g,alphaMode:o,alphaCutoff:s,doubleSided:c,extensions:{VRMC_materials_mtoon:F}})}_parseV0UnlitProperties(e,t){let n=e.shader===`VRM/UnlitTransparentZWrite`,r=e.shader===`VRM/UnlitTransparent`||n,i=this._v0ParseRenderQueue(e),a=e.shader===`VRM/UnlitCutout`,o=r?`BLEND`:a?`MASK`:`OPAQUE`,s=a?e.floatProperties?._Cutoff??.5:void 0,c=this._portTextureTransform(e),l=(e.vectorProperties?._Color??[1,1,1,1]).map($n),u=e.textureProperties?._MainTex,d=u==null?void 0:{index:u,extensions:U({},c)},f={specVersion:`1.0`,transparentWithZWrite:n,renderQueueOffsetNumber:i,shadeColorFactor:l,shadeMultiplyTexture:d};return Zn(U({},t),{pbrMetallicRoughness:{baseColorFactor:l,baseColorTexture:d},alphaMode:o,alphaCutoff:s,extensions:{VRMC_materials_mtoon:f}})}_portTextureTransform(e){let t=e.vectorProperties?._MainTex;if(t==null)return{};let n=[t?.[0]??0,t?.[1]??0],r=[t?.[2]??1,t?.[3]??1];return n[1]=1-r[1]-n[1],{KHR_texture_transform:{offset:n,scale:r}}}_v0ParseRenderQueue(e){let t=e.shader===`VRM/UnlitTransparentZWrite`,n=e.keywordMap?._ALPHABLEND_ON!=null||e.shader===`VRM/UnlitTransparent`||t,r=e.floatProperties?._ZWrite===1||t,i=0;if(n){let t=e.renderQueue;t!=null&&(i=r?this._renderQueueMapTransparentZWrite.get(t):this._renderQueueMapTransparent.get(t))}return i}_populateRenderQueueMap(e){let t=new Set,n=new Set;e.forEach(e=>{let r=e.shader===`VRM/UnlitTransparentZWrite`,i=e.keywordMap?._ALPHABLEND_ON!=null||e.shader===`VRM/UnlitTransparent`||r,a=e.floatProperties?._ZWrite===1||r;if(i){let r=e.renderQueue;r!=null&&(a?n.add(r):t.add(r))}}),t.size>10&&console.warn(`VRMMaterialsV0CompatPlugin: This VRM uses ${t.size} render queues for Transparent materials while VRM 1.0 only supports up to 10 render queues. The model might not be rendered correctly.`),n.size>10&&console.warn(`VRMMaterialsV0CompatPlugin: This VRM uses ${n.size} render queues for TransparentZWrite materials while VRM 1.0 only supports up to 10 render queues. The model might not be rendered correctly.`),Array.from(t).sort().forEach((e,n)=>{let r=Math.min(Math.max(n-t.size+1,-9),0);this._renderQueueMapTransparent.set(e,r)}),Array.from(n).sort().forEach((e,t)=>{let n=Math.min(Math.max(t,0),9);this._renderQueueMapTransparentZWrite.set(e,n)})}},tr=(e,t,n)=>new Promise((r,i)=>{var a=e=>{try{s(n.next(e))}catch(e){i(e)}},o=e=>{try{s(n.throw(e))}catch(e){i(e)}},s=e=>e.done?r(e.value):Promise.resolve(e.value).then(a,o);s((n=n.apply(e,t)).next())}),nr=new M,rr=class extends N{constructor(e){super(),this._attrPosition=new L(new Float32Array([0,0,0,0,0,0]),3),this._attrPosition.setUsage(Le);let t=new o;t.setAttribute(`position`,this._attrPosition);let n=new m({color:16711935,depthTest:!1,depthWrite:!1});this._line=new Ie(t,n),this.add(this._line),this.constraint=e}updateMatrixWorld(e){nr.setFromMatrixPosition(this.constraint.destination.matrixWorld),this._attrPosition.setXYZ(0,nr.x,nr.y,nr.z),this.constraint.source&&nr.setFromMatrixPosition(this.constraint.source.matrixWorld),this._attrPosition.setXYZ(1,nr.x,nr.y,nr.z),this._attrPosition.needsUpdate=!0,super.updateMatrixWorld(e)}};function ir(e,t){return t.set(e.elements[12],e.elements[13],e.elements[14])}var ar=new M,or=new M;function sr(e,t){return e.decompose(ar,t,or),t}function cr(e){return e.invert?e.invert():e.inverse(),e}var lr=class{constructor(e,t){this.destination=e,this.source=t,this.weight=1}},ur=new M,dr=new M,fr=new M,pr=new E,mr=new E,hr=new E,gr=class extends lr{get aimAxis(){return this._aimAxis}set aimAxis(e){this._aimAxis=e,this._v3AimAxis.set(e===`PositiveX`?1:e===`NegativeX`?-1:0,e===`PositiveY`?1:e===`NegativeY`?-1:0,e===`PositiveZ`?1:e===`NegativeZ`?-1:0)}get dependencies(){let e=new Set([this.source]);return this.destination.parent&&e.add(this.destination.parent),e}constructor(e,t){super(e,t),this._aimAxis=`PositiveX`,this._v3AimAxis=new M(1,0,0),this._dstRestQuat=new E}setInitState(){this._dstRestQuat.copy(this.destination.quaternion)}update(){this.destination.updateWorldMatrix(!0,!1),this.source.updateWorldMatrix(!0,!1);let e=pr.identity(),t=mr.identity();this.destination.parent&&(sr(this.destination.parent.matrixWorld,e),cr(t.copy(e)));let n=ur.copy(this._v3AimAxis).applyQuaternion(this._dstRestQuat).applyQuaternion(e),r=ir(this.source.matrixWorld,dr).sub(ir(this.destination.matrixWorld,fr)).normalize(),i=hr.setFromUnitVectors(n,r).premultiply(t).multiply(e).multiply(this._dstRestQuat);this.destination.quaternion.copy(this._dstRestQuat).slerp(i,this.weight)}};function _r(e,t){let n=[e],r=e.parent;for(;r!==null;)n.unshift(r),r=r.parent;n.forEach(e=>{t(e)})}var vr=class{constructor(){this._constraints=new Set,this._objectConstraintsMap=new Map}get constraints(){return this._constraints}addConstraint(e){this._constraints.add(e);let t=this._objectConstraintsMap.get(e.destination);t??(t=new Set,this._objectConstraintsMap.set(e.destination,t)),t.add(e)}deleteConstraint(e){this._constraints.delete(e),this._objectConstraintsMap.get(e.destination).delete(e)}setInitState(){let e=new Set,t=new Set;for(let n of this._constraints)this._processConstraint(n,e,t,e=>e.setInitState())}update(){let e=new Set,t=new Set;for(let n of this._constraints)this._processConstraint(n,e,t,e=>e.update())}_processConstraint(e,t,n,r){if(n.has(e))return;if(t.has(e))throw Error(`VRMNodeConstraintManager: Circular dependency detected while updating constraints`);t.add(e);let i=e.dependencies;for(let e of i)_r(e,e=>{let i=this._objectConstraintsMap.get(e);if(i)for(let e of i)this._processConstraint(e,t,n,r)});r(e),n.add(e)}},yr=new E,br=new E,xr=class extends lr{get dependencies(){return new Set([this.source])}constructor(e,t){super(e,t),this._dstRestQuat=new E,this._invSrcRestQuat=new E}setInitState(){this._dstRestQuat.copy(this.destination.quaternion),cr(this._invSrcRestQuat.copy(this.source.quaternion))}update(){let e=yr.copy(this._invSrcRestQuat).multiply(this.source.quaternion),t=br.copy(this._dstRestQuat).multiply(e);this.destination.quaternion.copy(this._dstRestQuat).slerp(t,this.weight)}},Sr=new M,Cr=new E,wr=new E,Tr=class extends lr{get rollAxis(){return this._rollAxis}set rollAxis(e){this._rollAxis=e,this._v3RollAxis.set(+(e===`X`),+(e===`Y`),+(e===`Z`))}get dependencies(){return new Set([this.source])}constructor(e,t){super(e,t),this._rollAxis=`X`,this._v3RollAxis=new M(1,0,0),this._dstRestQuat=new E,this._invDstRestQuat=new E,this._invSrcRestQuatMulDstRestQuat=new E}setInitState(){this._dstRestQuat.copy(this.destination.quaternion),cr(this._invDstRestQuat.copy(this._dstRestQuat)),cr(this._invSrcRestQuatMulDstRestQuat.copy(this.source.quaternion)).multiply(this._dstRestQuat)}update(){let e=Cr.copy(this._invDstRestQuat).multiply(this.source.quaternion).multiply(this._invSrcRestQuatMulDstRestQuat),t=Sr.copy(this._v3RollAxis).applyQuaternion(e),n=wr.setFromUnitVectors(t,this._v3RollAxis).premultiply(this._dstRestQuat).multiply(e);this.destination.quaternion.copy(this._dstRestQuat).slerp(n,this.weight)}},Er=new Set([`1.0`,`1.0-beta`]),Dr=class e{get name(){return e.EXTENSION_NAME}constructor(e,t){this.parser=e,this.helperRoot=t?.helperRoot}afterRoot(e){return tr(this,null,function*(){e.userData.vrmNodeConstraintManager=yield this._import(e)})}_import(t){return tr(this,null,function*(){let n=this.parser.json;if(n.extensionsUsed?.indexOf(e.EXTENSION_NAME)===-1)return null;let r=new vr,i=yield this.parser.getDependencies(`node`);return i.forEach((t,a)=>{let o=n.nodes[a]?.extensions?.[e.EXTENSION_NAME];if(o==null)return;let s=o.specVersion;if(!Er.has(s)){console.warn(`VRMNodeConstraintLoaderPlugin: Unknown ${e.EXTENSION_NAME} specVersion "${s}"`);return}let c=o.constraint;if(c.roll!=null){let e=this._importRollConstraint(t,i,c.roll);r.addConstraint(e)}else if(c.aim!=null){let e=this._importAimConstraint(t,i,c.aim);r.addConstraint(e)}else if(c.rotation!=null){let e=this._importRotationConstraint(t,i,c.rotation);r.addConstraint(e)}}),t.scene.updateMatrixWorld(),r.setInitState(),r})}_importRollConstraint(e,t,n){let{source:r,rollAxis:i,weight:a}=n,o=t[r],s=new Tr(e,o);if(i!=null&&(s.rollAxis=i),a!=null&&(s.weight=a),this.helperRoot){let e=new rr(s);this.helperRoot.add(e)}return s}_importAimConstraint(e,t,n){let{source:r,aimAxis:i,weight:a}=n,o=t[r],s=new gr(e,o);if(i!=null&&(s.aimAxis=i),a!=null&&(s.weight=a),this.helperRoot){let e=new rr(s);this.helperRoot.add(e)}return s}_importRotationConstraint(e,t,n){let{source:r,weight:i}=n,a=t[r],o=new xr(e,a);if(i!=null&&(o.weight=i),this.helperRoot){let e=new rr(o);this.helperRoot.add(e)}return o}};Dr.EXTENSION_NAME=`VRMC_node_constraint`;var Or=Dr,kr=(e,t,n)=>new Promise((r,i)=>{var a=e=>{try{s(n.next(e))}catch(e){i(e)}},o=e=>{try{s(n.throw(e))}catch(e){i(e)}},s=e=>e.done?r(e.value):Promise.resolve(e.value).then(a,o);s((n=n.apply(e,t)).next())}),Ar=class{},jr=new M,Mr=new M,Nr=class extends Ar{get type(){return`capsule`}constructor(e){super(),this.offset=e?.offset??new M(0,0,0),this.tail=e?.tail??new M(0,0,0),this.radius=e?.radius??0,this.inside=e?.inside??!1}calculateCollision(e,t,n,r){jr.setFromMatrixPosition(e),Mr.subVectors(this.tail,this.offset).applyMatrix4(e),Mr.sub(jr);let i=Mr.lengthSq();r.copy(t).sub(jr);let a=Mr.dot(r);a<=0||(i<=a||Mr.multiplyScalar(a/i),r.sub(Mr));let o=r.length(),s=this.inside?this.radius-n-o:o-n-this.radius;return s<0&&(r.multiplyScalar(1/o),this.inside&&r.negate()),s}},Pr=new M,Fr=new F,Ir=class extends Ar{get type(){return`plane`}constructor(e){super(),this.offset=e?.offset??new M(0,0,0),this.normal=e?.normal??new M(0,0,1)}calculateCollision(e,t,n,r){r.setFromMatrixPosition(e),r.negate().add(t),Fr.getNormalMatrix(e),Pr.copy(this.normal).applyNormalMatrix(Fr).normalize();let i=r.dot(Pr)-n;return r.copy(Pr),i}},Lr=new M,Rr=class extends Ar{get type(){return`sphere`}constructor(e){super(),this.offset=e?.offset??new M(0,0,0),this.radius=e?.radius??0,this.inside=e?.inside??!1}calculateCollision(e,t,n,r){r.subVectors(t,Lr.setFromMatrixPosition(e));let i=r.length(),a=this.inside?this.radius-n-i:i-n-this.radius;return a<0&&(r.multiplyScalar(1/i),this.inside&&r.negate()),a}},W=new M,zr=class extends o{constructor(e){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new M,this._currentTail=new M,this._shape=e,this._attrPos=new L(new Float32Array(396),3),this.setAttribute(`position`,this._attrPos),this._attrIndex=new L(new Uint16Array(264),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let e=!1,t=this._shape.radius/this.worldScale;this._currentRadius!==t&&(this._currentRadius=t,e=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),e=!0);let n=W.copy(this._shape.tail).divideScalar(this.worldScale);this._currentTail.distanceToSquared(n)>1e-10&&(this._currentTail.copy(n),e=!0),e&&this._buildPosition()}_buildPosition(){W.copy(this._currentTail).sub(this._currentOffset);let e=W.length()/this._currentRadius;for(let t=0;t<=16;t++){let n=t/16*Math.PI;this._attrPos.setXYZ(t,-Math.sin(n),-Math.cos(n),0),this._attrPos.setXYZ(17+t,e+Math.sin(n),Math.cos(n),0),this._attrPos.setXYZ(34+t,-Math.sin(n),0,-Math.cos(n)),this._attrPos.setXYZ(51+t,e+Math.sin(n),0,Math.cos(n))}for(let t=0;t<32;t++){let n=t/16*Math.PI;this._attrPos.setXYZ(68+t,0,Math.sin(n),Math.cos(n)),this._attrPos.setXYZ(100+t,e,Math.sin(n),Math.cos(n))}let t=Math.atan2(W.y,Math.sqrt(W.x*W.x+W.z*W.z)),n=-Math.atan2(W.z,W.x);this.rotateZ(t),this.rotateY(n),this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<34;e++){let t=(e+1)%34;this._attrIndex.setXY(e*2,e,t),this._attrIndex.setXY(68+e*2,34+e,34+t)}for(let e=0;e<32;e++){let t=(e+1)%32;this._attrIndex.setXY(136+e*2,68+e,68+t),this._attrIndex.setXY(200+e*2,100+e,100+t)}this._attrIndex.needsUpdate=!0}},Br=class extends o{constructor(e){super(),this.worldScale=1,this._currentOffset=new M,this._currentNormal=new M,this._shape=e,this._attrPos=new L(new Float32Array(18),3),this.setAttribute(`position`,this._attrPos),this._attrIndex=new L(new Uint16Array(10),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let e=!1;this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),e=!0),this._currentNormal.equals(this._shape.normal)||(this._currentNormal.copy(this._shape.normal),e=!0),e&&this._buildPosition()}_buildPosition(){this._attrPos.setXYZ(0,-.5,-.5,0),this._attrPos.setXYZ(1,.5,-.5,0),this._attrPos.setXYZ(2,.5,.5,0),this._attrPos.setXYZ(3,-.5,.5,0),this._attrPos.setXYZ(4,0,0,0),this._attrPos.setXYZ(5,0,0,.25),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this.lookAt(this._currentNormal),this._attrPos.needsUpdate=!0}_buildIndex(){this._attrIndex.setXY(0,0,1),this._attrIndex.setXY(2,1,2),this._attrIndex.setXY(4,2,3),this._attrIndex.setXY(6,3,0),this._attrIndex.setXY(8,4,5),this._attrIndex.needsUpdate=!0}},Vr=class extends o{constructor(e){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new M,this._shape=e,this._attrPos=new L(new Float32Array(288),3),this.setAttribute(`position`,this._attrPos),this._attrIndex=new L(new Uint16Array(192),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let e=!1,t=this._shape.radius/this.worldScale;this._currentRadius!==t&&(this._currentRadius=t,e=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),e=!0),e&&this._buildPosition()}_buildPosition(){for(let e=0;e<32;e++){let t=e/16*Math.PI;this._attrPos.setXYZ(e,Math.cos(t),Math.sin(t),0),this._attrPos.setXYZ(32+e,0,Math.cos(t),Math.sin(t)),this._attrPos.setXYZ(64+e,Math.sin(t),0,Math.cos(t))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<32;e++){let t=(e+1)%32;this._attrIndex.setXY(e*2,e,t),this._attrIndex.setXY(64+e*2,32+e,32+t),this._attrIndex.setXY(128+e*2,64+e,64+t)}this._attrIndex.needsUpdate=!0}},Hr=new M,Ur=class extends N{constructor(e){if(super(),this.matrixAutoUpdate=!1,this.collider=e,this.collider.shape instanceof Rr)this._geometry=new Vr(this.collider.shape);else if(this.collider.shape instanceof Nr)this._geometry=new zr(this.collider.shape);else if(this.collider.shape instanceof Ir)this._geometry=new Br(this.collider.shape);else throw Error(`VRMSpringBoneColliderHelper: Unknown collider shape type detected`);let t=new m({color:16711935,depthTest:!1,depthWrite:!1});this._line=new Te(this._geometry,t),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(e){this.collider.updateWorldMatrix(!0,!1),this.matrix.copy(this.collider.matrixWorld);let t=this.matrix.elements;this._geometry.worldScale=Hr.set(t[0],t[1],t[2]).length(),this._geometry.update(),super.updateMatrixWorld(e)}},Wr=class extends o{constructor(e){super(),this.worldScale=1,this._currentRadius=0,this._currentTail=new M,this._springBone=e,this._attrPos=new L(new Float32Array(294),3),this.setAttribute(`position`,this._attrPos),this._attrIndex=new L(new Uint16Array(194),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let e=!1,t=this._springBone.settings.hitRadius/this.worldScale;this._currentRadius!==t&&(this._currentRadius=t,e=!0),this._currentTail.equals(this._springBone.initialLocalChildPosition)||(this._currentTail.copy(this._springBone.initialLocalChildPosition),e=!0),e&&this._buildPosition()}_buildPosition(){for(let e=0;e<32;e++){let t=e/16*Math.PI;this._attrPos.setXYZ(e,Math.cos(t),Math.sin(t),0),this._attrPos.setXYZ(32+e,0,Math.cos(t),Math.sin(t)),this._attrPos.setXYZ(64+e,Math.sin(t),0,Math.cos(t))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.setXYZ(96,0,0,0),this._attrPos.setXYZ(97,this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<32;e++){let t=(e+1)%32;this._attrIndex.setXY(e*2,e,t),this._attrIndex.setXY(64+e*2,32+e,32+t),this._attrIndex.setXY(128+e*2,64+e,64+t)}this._attrIndex.setXY(192,96,97),this._attrIndex.needsUpdate=!0}},Gr=new M,Kr=class extends N{constructor(e){super(),this.matrixAutoUpdate=!1,this.springBone=e,this._geometry=new Wr(this.springBone);let t=new m({color:16776960,depthTest:!1,depthWrite:!1});this._line=new Te(this._geometry,t),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(e){this.springBone.bone.updateWorldMatrix(!0,!1),this.matrix.copy(this.springBone.bone.matrixWorld);let t=this.matrix.elements;this._geometry.worldScale=Gr.set(t[0],t[1],t[2]).length(),this._geometry.update(),super.updateMatrixWorld(e)}},qr=new M(1,0,0),Jr=new M(0,1,0),Yr=new M(0,-1,0),Xr=new E,Zr=class{get internalTotalRotationCache(){return this._totalRotationCache}constructor(){this.rotation=new E,this._totalRotationCache=new E,this._totalRotationInvCache=new E}internalPrecalcRotation(e,t){t.equals(Yr)?Xr.setFromAxisAngle(qr,Math.PI):Xr.setFromUnitVectors(Jr,t),this._totalRotationCache.copy(e).multiply(Xr).multiply(this.rotation),this._totalRotationInvCache.copy(this._totalRotationCache).invert()}},Qr=Math.sqrt(2**-52),$r=class extends Zr{constructor(e){super(),this.angle=P.clamp(e?.angle??Math.PI,0,Math.PI),this.rotation=e?.rotation??new E}calculateLimit(e){e.applyQuaternion(this._totalRotationInvCache);let t=Math.cos(this.angle),n=!1;if(e.y<t){n=!0;let r=1-e.y*e.y;if(r<Qr)e.x=0,e.z=Math.sqrt(1-t*t);else{let n=Math.sqrt((1-t*t)/r);e.x*=n,e.z*=n}e.y=t}return e.applyQuaternion(this._totalRotationCache),n}},ei=4,G=4*ei,ti=class extends o{constructor(e){super(),this._limit=e,this._currentAngle=e.angle,this._attrPos=new L(new Float32Array(3*(G+1)),3),this.setAttribute(`position`,this._attrPos),this._attrIndex=new L(new Uint16Array(2*(G+4)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let e=!1;this._currentAngle!==this._limit.angle&&(this._currentAngle=this._limit.angle,e=!0),e&&this._buildPosition()}_buildPosition(){let e=Math.cos(this._currentAngle),t=Math.sin(this._currentAngle);for(let n=0;n<G;n++){let r=2*Math.PI*(n/G);this._attrPos.setXYZ(n,t*Math.cos(r),e,t*Math.sin(r))}this._attrPos.setXYZ(G,0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<G;e++){let t=(e+1)%G;this._attrIndex.setXY(e*2,e,t)}this._attrIndex.setXY(G*2,G,0),this._attrIndex.setXY(G*2+2,G,ei),this._attrIndex.setXY(G*2+4,G,2*ei),this._attrIndex.setXY(G*2+6,G,3*ei),this._attrIndex.needsUpdate=!0}},ni=Math.sqrt(2**-52),ri=class extends Zr{constructor(e){super(),this.angle=P.clamp(e?.angle??Math.PI,0,Math.PI),this.rotation=e?.rotation??new E}calculateLimit(e){e.applyQuaternion(this._totalRotationInvCache);let t=!1,n=e.y*e.y+e.z*e.z;if(n<ni)t=!0,e.set(0,1,0);else{if(e.x!==0){t=!0;let r=1/Math.sqrt(n);e.set(0,e.y*r,e.z*r)}let r=Math.cos(this.angle);if(e.y<r){t=!0;let n=Math.sqrt(1-r*r),i=e.z<0?-1:1;e.y=r,e.z=n*i}}return e.applyQuaternion(this._totalRotationCache),t}},K=17,ii=class extends o{constructor(e){super(),this._limit=e,this._currentAngle=e.angle,this._attrPos=new L(new Float32Array(3*(K+1)),3),this.setAttribute(`position`,this._attrPos),this._attrIndex=new L(new Uint16Array(2*(K+1)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let e=!1;this._currentAngle!==this._limit.angle&&(this._currentAngle=this._limit.angle,e=!0),e&&this._buildPosition()}_buildPosition(){for(let e=0;e<K;e++){let t=this._currentAngle*(2*(e/(K-1))-1);this._attrPos.setXYZ(e,0,Math.cos(t),Math.sin(t))}this._attrPos.setXYZ(K,0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<K-1;e++)this._attrIndex.setXY(e*2,e,e+1);this._attrIndex.setXY(K*2-2,K-1,K),this._attrIndex.setXY(K*2,K,0),this._attrIndex.needsUpdate=!0}},ai=Math.sqrt(2**-52),oi=class extends Zr{constructor(e){super(),this.pitch=P.clamp(e?.pitch??Math.PI,0,Math.PI),this.yaw=P.clamp(e?.yaw??Math.PI/2,0,Math.PI/2),this.rotation=e?.rotation??new E}calculateLimit(e){e.applyQuaternion(this._totalRotationInvCache);let t=!1,n;n=e.y<-1+ai?Math.PI:Math.abs(e.x)>1-ai?0:Math.atan2(e.z,e.y);let r=Math.asin(P.clamp(e.x,-1,1));Math.abs(n)>this.pitch&&(t=!0,n=this.pitch*Math.sign(n)),Math.abs(r)>this.yaw&&(t=!0,r=this.yaw*Math.sign(r));let i=Math.cos(r),a=Math.sin(r);return e.set(a,i*Math.cos(n),i*Math.sin(n)),e.applyQuaternion(this._totalRotationCache),t}},q=17,si=class extends o{constructor(e){super(),this._limit=e,this._currentPitch=e.pitch,this._currentYaw=e.yaw,this._attrPos=new L(new Float32Array(3*(q+4*(q-1)+1)),3),this.setAttribute(`position`,this._attrPos),this._attrIndex=new L(new Uint16Array(2*(5*(q-1)+6)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let e=!1;this._currentPitch!==this._limit.pitch&&(this._currentPitch=this._limit.pitch,e=!0),this._currentYaw!==this._limit.yaw&&(this._currentYaw=this._limit.yaw,e=!0),e&&this._buildPosition()}_buildPosition(){for(let e=0;e<q;e++){let t=this._currentPitch*(2*(e/(q-1))-1);this._attrPos.setXYZ(e,0,Math.cos(t),Math.sin(t))}{let e=Math.cos(this._currentYaw),t=Math.sin(this._currentYaw);for(let n=0;n<q-1;n++){let r=this._currentPitch*(2*(n/(q-1))-1),i=Math.cos(r),a=Math.sin(r);this._attrPos.setXYZ(q+n,t,e*i,e*a),this._attrPos.setXYZ(q+2*(q-1)+n,-t,e*i,-e*a)}}{let e=Math.cos(this._currentPitch),t=Math.sin(this._currentPitch);for(let n=0;n<q-1;n++){let r=this._currentYaw*(2*(n/(q-1))-1),i=Math.cos(r),a=Math.sin(r);this._attrPos.setXYZ(q+q-1+n,-a,i*e,i*t),this._attrPos.setXYZ(q+3*(q-1)+n,a,i*e,-i*t)}}this._attrPos.setXYZ(q+4*(q-1),0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<q-1;e++)this._attrIndex.setXY(e*2,e,e+1);for(let e=0;e<4*(q-1);e++){let t=(e+1)%(4*(q-1));this._attrIndex.setXY(2*(q-1+e),q+e,q+t)}this._attrIndex.setXY(2*(5*(q-1)),q+4*(q-1),0),this._attrIndex.setXY(2*(5*(q-1)+1),q+4*(q-1),q-1),this._attrIndex.setXY(2*(5*(q-1)+2),q+4*(q-1),q),this._attrIndex.setXY(2*(5*(q-1)+3),q+4*(q-1),q+(q-1)),this._attrIndex.setXY(2*(5*(q-1)+4),q+4*(q-1),q+2*(q-1)),this._attrIndex.setXY(2*(5*(q-1)+5),q+4*(q-1),q+3*(q-1)),this._attrIndex.needsUpdate=!0}},ci=new M,li=new M,ui=class extends N{constructor(e,t){if(super(),this.matrixAutoUpdate=!1,this.limit=e,this.joint=t,this.limit instanceof $r)this._geometry=new ti(this.limit);else if(this.limit instanceof ri)this._geometry=new ii(this.limit);else if(this.limit instanceof oi)this._geometry=new si(this.limit);else throw Error(`VRMSpringBoneLimitHelper: Unknown limit type detected`);let n=new m({color:65535,depthTest:!1,depthWrite:!1});this._line=new Te(this._geometry,n),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(e){this.joint.bone.updateWorldMatrix(!0,!1),this.joint.bone.getWorldPosition(ci),li.setScalar(.5*this.joint.worldSpaceBoneLength),this.matrix.compose(ci,this.limit.internalTotalRotationCache,li),this._geometry.update(),super.updateMatrixWorld(e)}},di=class extends Fe{constructor(e){super(),this.colliderMatrix=new w,this.shape=e}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),fi(this.colliderMatrix,this.matrixWorld,this.shape.offset)}};function fi(e,t,n){let r=t.elements;e.copy(t),n&&(e.elements[12]=r[0]*n.x+r[4]*n.y+r[8]*n.z+r[12],e.elements[13]=r[1]*n.x+r[5]*n.y+r[9]*n.z+r[13],e.elements[14]=r[2]*n.x+r[6]*n.y+r[10]*n.z+r[14])}var pi=new w;function mi(e){return e.invert?e.invert():e.getInverse(pi.copy(e)),e}var hi=class{constructor(e){this._inverseCache=new w,this._shouldUpdateInverse=!0,this.matrix=e;let t={set:(e,t,n)=>(this._shouldUpdateInverse=!0,e[t]=n,!0)};this._originalElements=e.elements,e.elements=new Proxy(e.elements,t)}get inverse(){return this._shouldUpdateInverse&&=(mi(this._inverseCache.copy(this.matrix)),!1),this._inverseCache}revert(){this.matrix.elements=this._originalElements}},gi=new M,_i=new M;function vi(e,t){return e.matrixWorld.decompose(gi,t,_i),t}var yi=new w,bi=new M,xi=new M,Si=new E,Ci=new w,wi=new w,Ti=new M,Ei=new M,Di=class{constructor(e,t,n={},r=[]){this._currentTail=new M,this._prevTail=new M,this._boneAxis=new M,this._worldSpaceBoneLength=0,this._center=null,this._initialLocalMatrix=new w,this._initialLocalRotation=new E,this._initialLocalChildPosition=new M,this.bone=e,this.bone.matrixAutoUpdate=!1,this.child=t,this.settings={hitRadius:n.hitRadius??0,stiffness:n.stiffness??1,gravityPower:n.gravityPower??0,gravityDir:n.gravityDir?.clone()??new M(0,-1,0),dragForce:n.dragForce??.4},this.limit=null,this.colliderGroups=r}get worldSpaceBoneLength(){return this._worldSpaceBoneLength}get dependencies(){let e=new Set,t=this.bone.parent;t&&e.add(t);for(let t=0;t<this.colliderGroups.length;t++)for(let n=0;n<this.colliderGroups[t].colliders.length;n++)e.add(this.colliderGroups[t].colliders[n]);return e}get center(){return this._center}set center(e){this._center?.userData.inverseCacheProxy&&(this._center.userData.inverseCacheProxy.revert(),delete this._center.userData.inverseCacheProxy),this._center=e,this._center&&(this._center.userData.inverseCacheProxy||(this._center.userData.inverseCacheProxy=new hi(this._center.matrixWorld)))}get initialLocalChildPosition(){return this._initialLocalChildPosition}get _parentMatrixWorld(){return this.bone.parent?this.bone.parent.matrixWorld:yi}setInitState(){this._initialLocalMatrix.copy(this.bone.matrix),this._initialLocalRotation.copy(this.bone.quaternion),this.child?this._initialLocalChildPosition.copy(this.child.position):this._initialLocalChildPosition.copy(this.bone.position).normalize().multiplyScalar(.07);let e=this._getMatrixWorldToCenter();this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(e),this._prevTail.copy(this._currentTail),this._boneAxis.copy(this._initialLocalChildPosition).normalize()}reset(){this.bone.quaternion.copy(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix);let e=this._getMatrixWorldToCenter();this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(e),this._prevTail.copy(this._currentTail)}update(e){var t;if(e<=0)return;this._calcWorldSpaceBoneLength(),Ci.copy(this._parentMatrixWorld).multiply(this._initialLocalMatrix),wi.copy(Ci).invert(),Ti.setFromMatrixPosition(this.bone.matrixWorld),this.limit&&(this.bone.parent?vi(this.bone.parent,Si):Si.identity(),Si.multiply(this._initialLocalRotation).normalize(),this.limit.internalPrecalcRotation(Si,this._boneAxis));let n=xi.copy(this._boneAxis).transformDirection(Ci);Ei.copy(this._currentTail).add(bi.subVectors(this._currentTail,this._prevTail).multiplyScalar(1-this.settings.dragForce)).applyMatrix4(this._getMatrixCenterToWorld()).addScaledVector(n,this.settings.stiffness*e).addScaledVector(this.settings.gravityDir,this.settings.gravityPower*e),Ei.sub(Ti).normalize(),(t=this.limit)==null||t.calculateLimit(Ei),Ei.multiplyScalar(this._worldSpaceBoneLength).add(Ti),this._collision(Ei),this._prevTail.copy(this._currentTail),this._currentTail.copy(Ei).applyMatrix4(this._getMatrixWorldToCenter()),this.bone.quaternion.setFromUnitVectors(this._boneAxis,bi.copy(Ei).applyMatrix4(wi).normalize()).premultiply(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix)}_collision(e){var t;for(let n=0;n<this.colliderGroups.length;n++)for(let r=0;r<this.colliderGroups[n].colliders.length;r++){let i=this.colliderGroups[n].colliders[r],a=i.shape.calculateCollision(i.colliderMatrix,e,this.settings.hitRadius,bi);a<0&&(e.addScaledVector(bi,-a),e.sub(Ti).normalize(),(t=this.limit)==null||t.calculateLimit(e),e.multiplyScalar(this._worldSpaceBoneLength).add(Ti))}}_calcWorldSpaceBoneLength(){bi.setFromMatrixPosition(this.bone.matrixWorld),this.child?xi.setFromMatrixPosition(this.child.matrixWorld):(xi.copy(this._initialLocalChildPosition),xi.applyMatrix4(this.bone.matrixWorld)),this._worldSpaceBoneLength=bi.sub(xi).length()}_getMatrixCenterToWorld(){return this._center?this._center.matrixWorld:yi}_getMatrixWorldToCenter(){return this._center?this._center.userData.inverseCacheProxy.inverse:yi}};function Oi(e,t){let n=[],r=e;for(;r!==null;)n.unshift(r),r=r.parent;n.forEach(e=>{t(e)})}function ki(e,t){e.children.forEach(e=>{t(e)||ki(e,t)})}function Ai(e){let t=new Map;for(let n of e){let r=n;do{let n=(t.get(r)??0)+1;if(n===e.size)return r;t.set(r,n),r=r.parent}while(r!==null)}return null}var ji=class{constructor(){this._joints=new Set,this._sortedJoints=[],this._hasWarnedCircularDependency=!1,this._ancestors=[],this._objectSpringBonesMap=new Map,this._isSortedJointsDirty=!1,this._relevantChildrenUpdated=this._relevantChildrenUpdated.bind(this)}get joints(){return this._joints}get springBones(){return console.warn(`VRMSpringBoneManager: springBones is deprecated. use joints instead.`),this._joints}get colliderGroups(){let e=new Set;return this._joints.forEach(t=>{t.colliderGroups.forEach(t=>{e.add(t)})}),Array.from(e)}get colliders(){let e=new Set;return this.colliderGroups.forEach(t=>{t.colliders.forEach(t=>{e.add(t)})}),Array.from(e)}addJoint(e){this._joints.add(e);let t=this._objectSpringBonesMap.get(e.bone);t??(t=new Set,this._objectSpringBonesMap.set(e.bone,t)),t.add(e),this._isSortedJointsDirty=!0}addSpringBone(e){console.warn(`VRMSpringBoneManager: addSpringBone() is deprecated. use addJoint() instead.`),this.addJoint(e)}deleteJoint(e){this._joints.delete(e),this._objectSpringBonesMap.get(e.bone).delete(e),this._isSortedJointsDirty=!0}deleteSpringBone(e){console.warn(`VRMSpringBoneManager: deleteSpringBone() is deprecated. use deleteJoint() instead.`),this.deleteJoint(e)}setInitState(){this._sortJoints();for(let e=0;e<this._sortedJoints.length;e++){let t=this._sortedJoints[e];t.bone.updateMatrix(),t.bone.updateWorldMatrix(!1,!1),t.setInitState()}}reset(){this._sortJoints();for(let e=0;e<this._sortedJoints.length;e++){let t=this._sortedJoints[e];t.bone.updateMatrix(),t.bone.updateWorldMatrix(!1,!1),t.reset()}}update(e){this._sortJoints();for(let e=0;e<this._ancestors.length;e++)this._ancestors[e].updateWorldMatrix(e===0,!1);for(let t=0;t<this._sortedJoints.length;t++){let n=this._sortedJoints[t];n.bone.updateMatrix(),n.bone.updateWorldMatrix(!1,!1),n.update(e),ki(n.bone,this._relevantChildrenUpdated)}}_sortJoints(){if(!this._isSortedJointsDirty)return;let e=[],t=new Set,n=new Set,r=new Set;for(let i of this._joints)this._insertJointSort(i,t,n,e,r);this._sortedJoints=e;let i=Ai(r);this._ancestors=[],i&&(this._ancestors.push(i),ki(i,e=>(this._objectSpringBonesMap.get(e)?.size??0)>0||(this._ancestors.push(e),!1))),this._isSortedJointsDirty=!1}_insertJointSort(e,t,n,r,i){if(n.has(e))return;if(t.has(e)){this._hasWarnedCircularDependency||=(console.warn(`VRMSpringBoneManager: Circular dependency detected`),!0);return}t.add(e);let a=e.dependencies;for(let e of a){let a=!1,o=null;Oi(e,e=>{let s=this._objectSpringBonesMap.get(e);if(s)for(let e of s)a=!0,this._insertJointSort(e,t,n,r,i);else a||(o=e)}),o&&i.add(o)}r.push(e),n.add(e)}_relevantChildrenUpdated(e){return(this._objectSpringBonesMap.get(e)?.size??0)>0||(e.updateWorldMatrix(!1,!1),!1)}},Mi=`VRMC_springBone_extended_collider`,Ni=`VRMC_springBone_limit`,Pi=new Set([`1.0`,`1.0-beta`]),Fi=new Set([`1.0`]),Ii=new Set([`1.0`,`1.0-draft`]),Li=class e{get name(){return e.EXTENSION_NAME}constructor(e,t){this.parser=e,this.jointHelperRoot=t?.jointHelperRoot,this.colliderHelperRoot=t?.colliderHelperRoot,this.limitHelperRoot=t?.limitHelperRoot,this.useExtendedColliders=t?.useExtendedColliders??!0,this.useLimits=t?.useLimits??!0}afterRoot(e){return kr(this,null,function*(){e.userData.vrmSpringBoneManager=yield this._import(e)})}_import(e){return kr(this,null,function*(){return(yield this._v1Import(e))??(yield this._v0Import(e))??null})}_v1Import(t){return kr(this,null,function*(){var n;let r=t.parser.json;if(r.extensionsUsed?.indexOf(e.EXTENSION_NAME)===-1)return null;let i=new ji,a=yield t.parser.getDependencies(`node`),o=r.extensions?.[e.EXTENSION_NAME];if(!o)return null;let s=o.specVersion;if(!Pi.has(s))return console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${e.EXTENSION_NAME} specVersion "${s}"`),null;let c=o.colliders?.map((t,n)=>{let r=a[t.node];if(r==null)return console.warn(`VRMSpringBoneLoaderPlugin: The collider #${n} attempted to reference a node #${t.node} but not found. Skipping the collider`),null;let i=t.shape,o=t.extensions?.[Mi];if(this.useExtendedColliders&&o!=null){let t=o.specVersion;if(!Fi.has(t))console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${Mi} specVersion "${t}". Fallbacking to the ${e.EXTENSION_NAME} definition`);else{let e=o.shape;if(e.sphere)return this._importSphereCollider(r,{offset:new M().fromArray(e.sphere.offset??[0,0,0]),radius:e.sphere.radius??0,inside:e.sphere.inside??!1});if(e.capsule)return this._importCapsuleCollider(r,{offset:new M().fromArray(e.capsule.offset??[0,0,0]),radius:e.capsule.radius??0,tail:new M().fromArray(e.capsule.tail??[0,0,0]),inside:e.capsule.inside??!1});if(e.plane)return this._importPlaneCollider(r,{offset:new M().fromArray(e.plane.offset??[0,0,0]),normal:new M().fromArray(e.plane.normal??[0,0,1])})}}if(i.sphere)return this._importSphereCollider(r,{offset:new M().fromArray(i.sphere.offset??[0,0,0]),radius:i.sphere.radius??0,inside:!1});if(i.capsule)return this._importCapsuleCollider(r,{offset:new M().fromArray(i.capsule.offset??[0,0,0]),radius:i.capsule.radius??0,tail:new M().fromArray(i.capsule.tail??[0,0,0]),inside:!1});console.warn(`VRMSpringBoneLoaderPlugin: The collider #${n} has no valid shape. Skipping the collider`)}),l=o.colliderGroups?.map((e,t)=>({colliders:(e.colliders??[]).map(e=>c?.[e]??(console.warn(`VRMSpringBoneLoaderPlugin: The collider group #${t} attempted to reference a collider #${e} but not found. Skipping the collider`),null)).filter(e=>e!=null),name:e.name}));return(n=o.springs)==null||n.forEach((e,t)=>{let n=e.joints;if(n==null){console.warn(`VRMSpringBoneLoaderPlugin: The spring #${t} has no joints. Skipping the spring`);return}let r=e.colliderGroups?.map(e=>l?.[e]??(console.warn(`VRMSpringBoneLoaderPlugin: The spring #${t} attempted to reference a collider group #${e} but not found. Skipping the collider group`),null)).filter(e=>e!=null),o=e.center==null?void 0:a[e.center],s;n.forEach(e=>{if(s){let t=s.node,n=a[t],c=e.node,l=a[c],u={hitRadius:s.hitRadius,dragForce:s.dragForce,gravityPower:s.gravityPower,stiffness:s.stiffness,gravityDir:s.gravityDir==null?void 0:new M().fromArray(s.gravityDir)},d=this._importJoint(n,l,u,r);o&&(d.center=o);let f=this._tryImportLimitFromSchema(d,s);f&&(d.limit=f),i.addJoint(d)}s=e})}),i.setInitState(),i})}_v0Import(e){return kr(this,null,function*(){let t=e.parser.json;if(t.extensionsUsed?.indexOf(`VRM`)===-1)return null;let n=t.extensions?.VRM?.secondaryAnimation;if(!n)return null;let r=n?.boneGroups;if(!r)return null;let i=new ji,a=yield e.parser.getDependencies(`node`),o=n.colliderGroups?.map((e,t)=>{let n=a[e.node];return n==null?(console.warn(`VRMSpringBoneLoaderPlugin: The collider group #${t} attempted to reference a node #${e.node} but not found. Skipping the collider group`),null):{colliders:(e.colliders??[]).map((e,t)=>{let r=new M(0,0,0);return e.offset&&r.set(e.offset.x??0,e.offset.y??0,e.offset.z?-e.offset.z:0),this._importSphereCollider(n,{offset:r,radius:e.radius??0,inside:!1})})}});return r?.forEach((e,t)=>{let n=e.bones;n&&n.forEach(n=>{let r=a[n];if(r==null){console.warn(`VRMSpringBoneLoaderPlugin: The spring bone group #${t} attempted to reference a node #${n} but not found. Skipping the node`);return}let s=new M;e.gravityDir?s.set(e.gravityDir.x??0,e.gravityDir.y??0,e.gravityDir.z??0):s.set(0,-1,0);let c=e.center==null?void 0:a[e.center],l={hitRadius:e.hitRadius,dragForce:e.dragForce,gravityPower:e.gravityPower,stiffness:e.stiffiness,gravityDir:s},u=e.colliderGroups?.map(e=>o?.[e]??(console.warn(`VRMSpringBoneLoaderPlugin: The spring #${t} attempted to reference a collider group #${e} but not found. Skipping the collider group`),null)).filter(e=>e!=null);r.traverse(e=>{let t=e.children[0]??null,n=this._importJoint(e,t,l,u);c&&(n.center=c),i.addJoint(n)})})}),e.scene.updateMatrixWorld(),i.setInitState(),i})}_importJoint(e,t,n,r){let i=new Di(e,t,n,r);if(this.jointHelperRoot){let e=new Kr(i);this.jointHelperRoot.add(e),e.renderOrder=this.jointHelperRoot.renderOrder}return i}_importSphereCollider(e,t){let n=new di(new Rr(t));if(e.add(n),this.colliderHelperRoot){let e=new Ur(n);this.colliderHelperRoot.add(e),e.renderOrder=this.colliderHelperRoot.renderOrder}return n}_importCapsuleCollider(e,t){let n=new di(new Nr(t));if(e.add(n),this.colliderHelperRoot){let e=new Ur(n);this.colliderHelperRoot.add(e),e.renderOrder=this.colliderHelperRoot.renderOrder}return n}_importPlaneCollider(e,t){let n=new di(new Ir(t));if(e.add(n),this.colliderHelperRoot){let e=new Ur(n);this.colliderHelperRoot.add(e),e.renderOrder=this.colliderHelperRoot.renderOrder}return n}_importLimitCone(e,t){let n=new $r(t);if(this.limitHelperRoot){let t=new ui(n,e);this.limitHelperRoot.add(t),t.renderOrder=this.limitHelperRoot.renderOrder}return n}_importLimitHinge(e,t){let n=new ri(t);if(this.limitHelperRoot){let t=new ui(n,e);this.limitHelperRoot.add(t),t.renderOrder=this.limitHelperRoot.renderOrder}return n}_importLimitSpherical(e,t){let n=new oi(t);if(this.limitHelperRoot){let t=new ui(n,e);this.limitHelperRoot.add(t),t.renderOrder=this.limitHelperRoot.renderOrder}return n}_tryImportLimitFromSchema(e,t){if(!this.useLimits)return;let n=t.extensions?.[Ni];if(n!=null){let t=n.specVersion;if(!Ii.has(t))console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${Ni} specVersion "${t}". Ignoring the limit`);else{t===`1.0-draft`&&console.warn(`VRMSpringBoneLoaderPlugin: Using a draft spec version of ${Ni}: 1.0-draft. Some behaviors may be different. Consider updating the model file.`);let r=n.limit;if(r.cone)return this._importLimitCone(e,{angle:r.cone.angle,rotation:new E().fromArray(r.cone.rotation??[0,0,0,1])});if(r.hinge)return this._importLimitHinge(e,{angle:r.hinge.angle,rotation:new E().fromArray(r.hinge.rotation??[0,0,0,1])});if(r.spherical)return this._importLimitSpherical(e,{pitch:r.spherical.pitch,yaw:r.spherical.yaw,rotation:new E().fromArray(r.spherical.rotation??[0,0,0,1])});console.warn(`VRMSpringBoneLoaderPlugin: Unknown limit type. Ignoring the limit`);return}}}};Li.EXTENSION_NAME=`VRMC_springBone`;var Ri=Li,zi=class{get name(){return`VRMLoaderPlugin`}constructor(e,t){this.parser=e;let n=t?.helperRoot,r=t?.autoUpdateHumanBones;this.expressionPlugin=t?.expressionPlugin??new ft(e),this.firstPersonPlugin=t?.firstPersonPlugin??new gt(e),this.humanoidPlugin=t?.humanoidPlugin??new Ft(e,{helperRoot:n,autoUpdateHumanBones:r}),this.lookAtPlugin=t?.lookAtPlugin??new _n(e,{helperRoot:n}),this.metaPlugin=t?.metaPlugin??new bn(e),this.mtoonMaterialPlugin=t?.mtoonMaterialPlugin??new Bn(e),this.materialsHDREmissiveMultiplierPlugin=t?.materialsHDREmissiveMultiplierPlugin??new Un(e),this.materialsV0CompatPlugin=t?.materialsV0CompatPlugin??new er(e),this.springBonePlugin=t?.springBonePlugin??new Ri(e,{colliderHelperRoot:n,jointHelperRoot:n}),this.nodeConstraintPlugin=t?.nodeConstraintPlugin??new Or(e,{helperRoot:n})}beforeRoot(){return qe(this,null,function*(){yield this.materialsV0CompatPlugin.beforeRoot(),yield this.mtoonMaterialPlugin.beforeRoot()})}loadMesh(e){return qe(this,null,function*(){return yield this.mtoonMaterialPlugin.loadMesh(e)})}getMaterialType(e){return this.mtoonMaterialPlugin.getMaterialType(e)??null}extendMaterialParams(e,t){return qe(this,null,function*(){yield this.materialsHDREmissiveMultiplierPlugin.extendMaterialParams(e,t),yield this.mtoonMaterialPlugin.extendMaterialParams(e,t)})}afterRoot(e){return qe(this,null,function*(){yield this.metaPlugin.afterRoot(e),yield this.humanoidPlugin.afterRoot(e),yield this.expressionPlugin.afterRoot(e),yield this.lookAtPlugin.afterRoot(e),yield this.firstPersonPlugin.afterRoot(e),yield this.springBonePlugin.afterRoot(e),yield this.nodeConstraintPlugin.afterRoot(e),yield this.mtoonMaterialPlugin.afterRoot(e);let t=e.userData.vrmMeta,n=e.userData.vrmHumanoid;if(t&&n){let r=new Sn({scene:e.scene,expressionManager:e.userData.vrmExpressionManager,firstPerson:e.userData.vrmFirstPerson,humanoid:n,lookAt:e.userData.vrmLookAt,meta:t,materials:e.userData.vrmMToonMaterials,springBoneManager:e.userData.vrmSpringBoneManager,nodeConstraintManager:e.userData.vrmNodeConstraintManager});e.userData.vrm=r}})}};function Bi(e){let t=new Set;return e.traverse(e=>{if(!e.isMesh)return;let n=e;t.add(n)}),t}function Vi(e,t,n){if(t.size===1){let n=t.values().next().value;if(n.weight===1)return e[n.index]}let r=new Float32Array(e[0].count*3),i=0;if(n)i=1;else for(let e of t)i+=e.weight;for(let n of t){let t=e[n.index],a=n.weight/i;for(let e=0;e<t.count;e++)r[e*3+0]+=t.getX(e)*a,r[e*3+1]+=t.getY(e)*a,r[e*3+2]+=t.getZ(e)*a}return new L(r,3)}function Hi(e){let t=Bi(e.scene),n=new Map,r=e.expressionManager?.expressionMap;if(r!=null)for(let[e,t]of Object.entries(r)){let r=new Set;for(let i of t.binds)if(i instanceof ot){if(i.weight!==0)for(let t of i.primitives){let r=n.get(t);r??(r=new Map,n.set(t,r));let a=r.get(e);a??(a=new Set,r.set(e,a)),a.add(i)}r.add(i)}for(let e of r)t.deleteBind(e)}for(let e of t){let t=n.get(e);if(t==null)continue;let i=e.geometry.morphAttributes;e.geometry.morphAttributes={};let a=e.geometry.clone();e.geometry=a;let o=a.morphTargetsRelative,s=i.position!=null,c=i.normal!=null,l={},u={},d=[];if(s||c){s&&(l.position=[]),c&&(l.normal=[]);let n=0;for(let[a,f]of t)s&&(l.position[n]=Vi(i.position,f,o)),c&&(l.normal[n]=Vi(i.normal,f,o)),r?.[a].addBind(new ot({index:n,weight:1,primitives:[e]})),u[a]=n,d.push(0),n++}a.morphAttributes=l,e.morphTargetDictionary=u,e.morphTargetInfluences=d}}function Ui(e,t,n){if(e.getComponent)return e.getComponent(t,n);{let r=e.array[t*e.itemSize+n];return e.normalized&&(r=P.denormalize(r,e.array)),r}}function Wi(e,t,n,r){e.setComponent?e.setComponent(t,n,r):(e.normalized&&(r=P.normalize(r,e.array)),e.array[t*e.itemSize+n]=r)}function Gi(e){let t=Ki(e),n=new Set;for(let e of t)n.has(e.geometry)&&(e.geometry=$i(e.geometry)),n.add(e.geometry);let r=new Map;for(let e of n){let t=e.getAttribute(`skinIndex`),n=r.get(t)??new Map;r.set(t,n);let i=e.getAttribute(`skinWeight`),a=qi(t,i);n.set(i,a)}let i=new Map;for(let e of t){let t=Ji(e,r);i.set(e,t)}let a=[];for(let[e,t]of i){let n=!1;for(let r of a)if(Yi(t,r.boneInverseMap)){n=!0,r.meshes.add(e);for(let[e,n]of t)r.boneInverseMap.set(e,n);break}n||a.push({boneInverseMap:t,meshes:new Set([e])})}let o=new Map,s=new Qi,c=new Qi,l=new Qi;for(let e of a){let{boneInverseMap:t,meshes:n}=e,r=Array.from(t.keys()),i=Array.from(t.values()),a=new ce(r,i),u=c.getOrCreate(a);for(let e of n){let t=e.geometry.getAttribute(`skinIndex`),n=s.getOrCreate(t),i=e.skeleton.bones,a=`${n};${u};${i.map(e=>l.getOrCreate(e)).join(`,`)}`,c=o.get(a);c??(c=t.clone(),Xi(c,i,r),o.set(a,c)),e.geometry.setAttribute(`skinIndex`,c)}for(let e of n)e.bind(a,new w)}}function Ki(e){let t=new Set;return e.traverse(e=>{if(!e.isSkinnedMesh)return;let n=e;t.add(n)}),t}function qi(e,t){let n=new Set;for(let r=0;r<e.count;r++)for(let i=0;i<e.itemSize;i++){let a=Ui(e,r,i);Ui(t,r,i)!==0&&n.add(a)}return n}function Ji(e,t){let n=new Map,r=e.skeleton,i=e.geometry,a=i.getAttribute(`skinIndex`),o=i.getAttribute(`skinWeight`),s=t.get(a)?.get(o);if(!s)throw Error(`Unreachable. attributeUsedIndexSetMap does not know the skin index attribute or the skin weight attribute.`);for(let e of s)n.set(r.bones[e],r.boneInverses[e]);return n}function Yi(e,t){for(let[n,r]of e.entries()){let e=t.get(n);if(e!=null&&!Zi(r,e))return!1}return!0}function Xi(e,t,n){let r=new Map;for(let e of t)r.set(e,r.size);let i=new Map;for(let[e,t]of n.entries()){let n=r.get(t);i.set(n,e)}for(let t=0;t<e.count;t++)for(let n=0;n<e.itemSize;n++){let r=Ui(e,t,n),a=i.get(r);Wi(e,t,n,a)}e.needsUpdate=!0}function Zi(e,t,n){if(n||=1e-4,e.elements.length!=t.elements.length)return!1;for(let r=0,i=e.elements.length;r<i;r++)if(Math.abs(e.elements[r]-t.elements[r])>n)return!1;return!0}var Qi=class{constructor(){this._objectIndexMap=new Map,this._index=0}get(e){return this._objectIndexMap.get(e)}getOrCreate(e){let t=this._objectIndexMap.get(e);return t??(t=this._index,this._objectIndexMap.set(e,t),this._index++),t}};function $i(e){let t=new o;t.name=e.name,t.setIndex(e.index);for(let[n,r]of Object.entries(e.attributes))t.setAttribute(n,r);for(let[n,r]of Object.entries(e.morphAttributes)){let e=n;t.morphAttributes[e]=r.concat()}t.morphTargetsRelative=e.morphTargetsRelative,t.groups=[];for(let n of e.groups)t.addGroup(n.start,n.count,n.materialIndex);return t.boundingSphere=e.boundingSphere?.clone()??null,t.boundingBox=e.boundingBox?.clone()??null,t.drawRange.start=e.drawRange.start,t.drawRange.count=e.drawRange.count,t.userData=e.userData,t}function ea(e){if(Object.values(e).forEach(e=>{e?.isTexture&&e.dispose()}),e.isShaderMaterial){let t=e.uniforms;t&&Object.values(t).forEach(e=>{let t=e.value;t?.isTexture&&t.dispose()})}e.dispose()}function ta(e){let t=e.geometry;t&&t.dispose();let n=e.skeleton;n&&n.dispose();let r=e.material;r&&(Array.isArray(r)?r.forEach(e=>ea(e)):r&&ea(r))}function na(e){e.traverse(ta)}function ra(e,t){console.warn(`VRMUtils.removeUnnecessaryJoints: removeUnnecessaryJoints is deprecated. Use combineSkeletons instead. combineSkeletons contributes more to the performance improvement. This function will be removed in the next major version.`);let n=t?.experimentalSameBoneCounts??!1,r=[];e.traverse(e=>{e.type===`SkinnedMesh`&&r.push(e)});let i=new Map,a=0;for(let e of r){let t=e.geometry.getAttribute(`skinIndex`);if(i.has(t))continue;let n=new Map,r=new Map;for(let e=0;e<t.count;e++)for(let i=0;i<t.itemSize;i++){let a=Ui(t,e,i),o=n.get(a);o??(o=n.size,n.set(a,o),r.set(o,a)),Wi(t,e,i,o)}t.needsUpdate=!0,i.set(t,r),a=Math.max(a,n.size)}for(let e of r){let t=e.geometry.getAttribute(`skinIndex`),r=i.get(t),o=[],s=[],c=n?a:r.size;for(let t=0;t<c;t++){let n=r.get(t)??0;o.push(e.skeleton.bones[n]),s.push(e.skeleton.boneInverses[n])}let l=new ce(o,s);e.bind(l,new w)}}function ia(e,t){let n=e.position.count,r=Array(n),i=0,a=t.array;for(let e=0;e<a.length;e++){let t=a[e];r[t]||(r[t]=!0,i++)}return{isVertexUsed:r,vertexCount:n,verticesUsed:i}}function aa(e){let t=[],n=[],r=0;for(let i=0;i<e.length;i++)if(e[i]){let e=r++;t[i]=e,n[e]=i}return{originalIndexNewIndexMap:t,newIndexOriginalIndexMap:n}}function oa(e,t){t.name=e.name,t.morphTargetsRelative=e.morphTargetsRelative,e.groups.forEach(e=>{t.addGroup(e.start,e.count,e.materialIndex)}),t.boundingBox=e.boundingBox?.clone()??null,t.boundingSphere=e.boundingSphere?.clone()??null,t.setDrawRange(e.drawRange.start,e.drawRange.count),t.userData=e.userData}function sa(e,t,n){let r=t.array,i=new r.constructor(r.length);for(let e=0;e<r.length;e++){let t=r[e];i[e]=n[t]}e.setIndex(new L(i,t.itemSize,t.normalized))}function ca(e,t,n){let r=e.constructor,i=new r(t.length*n),a=!0;for(let r=0;r<t.length;r++){let o=t[r]*n,s=r*n;for(let t=0;t<n;t++){let n=e[o+t];i[s+t]=n,a&&=n===0}}return[i,a]}function la(e){let t=new Map,n=[];for(let[r,i]of Object.entries(e))if(i.isInterleavedBufferAttribute){let e=i,n=e.data,a=t.get(n)??[];t.set(n,a),a.push([r,e])}else{let e=i;n.push([r,e])}return[t,n]}function ua(e,t,n){let[r,i]=la(t);for(let[t,i]of r){let r=t.array,{stride:a}=t,[o,s]=ca(r,n,a),c=new _e(o,a);c.setUsage(t.usage);for(let[t,n]of i){let{itemSize:r,offset:i,normalized:a}=n,o=new Oe(c,r,i,a);e.setAttribute(t,o)}}for(let[t,r]of i){let i=r.array,{itemSize:a,normalized:o}=r,[s,c]=ca(i,n,a);e.setAttribute(t,new L(s,a,o))}}function da(e){let t=new Map,n=[];for(let[r,i]of Object.entries(e)){let e=r;for(let r=0;r<i.length;r++){let a=i[r];if(a.isInterleavedBufferAttribute){let n=a,i=n.data,o=t.get(i)??[];t.set(i,o),o.push([e,r,n])}else{let t=a;n.push([e,r,t])}}}return[t,n]}function fa(e,t,n){let r=!0,[i,a]=da(t),o={};for(let[e,t]of i){let i=e.array,{stride:a}=e,[s,c]=ca(i,n,a);r&&=c;let l=new _e(s,a);l.setUsage(e.usage);for(let[e,n,r]of t){let{itemSize:t,offset:i,normalized:a}=r,s=new Oe(l,t,i,a);o[e]??(o[e]=[]),o[e][n]=s}}for(let[e,t,i]of a){let a=i,s=a.array,{itemSize:c,normalized:l}=a,[u,d]=ca(s,n,c);r&&=d,o[e]??(o[e]=[]),o[e][t]=new L(u,c,l)}e.morphAttributes=r?{}:o}function pa(e){let t=new Map;e.traverse(e=>{if(!e.isMesh)return;let n=e,r=n.geometry,i=r.index;if(i==null)return;let a=t.get(r);if(a!=null){n.geometry=a;return}let{isVertexUsed:s,vertexCount:c,verticesUsed:l}=ia(r.attributes,i);if(l===c)return;let{originalIndexNewIndexMap:u,newIndexOriginalIndexMap:d}=aa(s),f=new o;oa(r,f),t.set(r,f),sa(f,i,u),ua(f,r.attributes,d),fa(f,r.morphAttributes,d),n.geometry=f}),Array.from(t.keys()).forEach(e=>{e.dispose()})}function ma(e){e.meta?.metaVersion===`0`&&(e.scene.rotation.y=Math.PI)}var J=class{constructor(){}};J.combineMorphs=Hi,J.combineSkeletons=Gi,J.deepDispose=na,J.removeUnnecessaryJoints=ra,J.removeUnnecessaryVertices=pa,J.rotateVRM0=ma;var ha=(e,t,n)=>new Promise((r,i)=>{var a=e=>{try{s(n.next(e))}catch(e){i(e)}},o=e=>{try{s(n.throw(e))}catch(e){i(e)}},s=e=>e.done?r(e.value):Promise.resolve(e.value).then(a,o);s((n=n.apply(e,t)).next())}),ga={Aa:`aa`,Ih:`ih`,Ou:`ou`,Ee:`ee`,Oh:`oh`,Blink:`blink`,Happy:`happy`,Angry:`angry`,Sad:`sad`,Relaxed:`relaxed`,LookUp:`lookUp`,Surprised:`surprised`,LookDown:`lookDown`,LookLeft:`lookLeft`,LookRight:`lookRight`,BlinkLeft:`blinkLeft`,BlinkRight:`blinkRight`,Neutral:`neutral`},_a={Color:`color`,EmissionColor:`emissionColor`,ShadeColor:`shadeColor`,MatcapColor:`matcapColor`,RimColor:`rimColor`,OutlineColor:`outlineColor`};_a.Color,_a.EmissionColor,_a.ShadeColor,_a.RimColor,_a.OutlineColor,new _,new k,new M,new M,new E;var va={hips:null,spine:`hips`,chest:`spine`,upperChest:`chest`,neck:`upperChest`,head:`neck`,leftEye:`head`,rightEye:`head`,jaw:`head`,leftUpperLeg:`hips`,leftLowerLeg:`leftUpperLeg`,leftFoot:`leftLowerLeg`,leftToes:`leftFoot`,rightUpperLeg:`hips`,rightLowerLeg:`rightUpperLeg`,rightFoot:`rightLowerLeg`,rightToes:`rightFoot`,leftShoulder:`upperChest`,leftUpperArm:`leftShoulder`,leftLowerArm:`leftUpperArm`,leftHand:`leftLowerArm`,rightShoulder:`upperChest`,rightUpperArm:`rightShoulder`,rightLowerArm:`rightUpperArm`,rightHand:`rightLowerArm`,leftThumbMetacarpal:`leftHand`,leftThumbProximal:`leftThumbMetacarpal`,leftThumbDistal:`leftThumbProximal`,leftIndexProximal:`leftHand`,leftIndexIntermediate:`leftIndexProximal`,leftIndexDistal:`leftIndexIntermediate`,leftMiddleProximal:`leftHand`,leftMiddleIntermediate:`leftMiddleProximal`,leftMiddleDistal:`leftMiddleIntermediate`,leftRingProximal:`leftHand`,leftRingIntermediate:`leftRingProximal`,leftRingDistal:`leftRingIntermediate`,leftLittleProximal:`leftHand`,leftLittleIntermediate:`leftLittleProximal`,leftLittleDistal:`leftLittleIntermediate`,rightThumbMetacarpal:`rightHand`,rightThumbProximal:`rightThumbMetacarpal`,rightThumbDistal:`rightThumbProximal`,rightIndexProximal:`rightHand`,rightIndexIntermediate:`rightIndexProximal`,rightIndexDistal:`rightIndexIntermediate`,rightMiddleProximal:`rightHand`,rightMiddleIntermediate:`rightMiddleProximal`,rightMiddleDistal:`rightMiddleIntermediate`,rightRingProximal:`rightHand`,rightRingIntermediate:`rightRingProximal`,rightRingDistal:`rightRingIntermediate`,rightLittleProximal:`rightHand`,rightLittleIntermediate:`rightLittleProximal`,rightLittleDistal:`rightLittleIntermediate`};function ya(e){return e.invert?e.invert():e.inverse(),e}new M,new E,new M,new E,new M,new E,new E,new M,new M;var ba=Math.sqrt(2)/2;new E(0,0,-ba,ba),new M(0,1,0);var xa=new M,Sa=new M;function Ca(e,t){return e.matrixWorld.decompose(xa,t,Sa),t}function wa(e){return[Math.atan2(-e.z,e.x),Math.atan2(e.y,Math.sqrt(e.x*e.x+e.z*e.z))]}function Ta(e){let t=Math.round(e/2/Math.PI);return e-2*Math.PI*t}var Ea=new M(0,0,1),Da=new M,Oa=new M,ka=new M,Aa=new E,ja=new E,Ma=new E,Na=new E,Pa=new x,Fa=class e{constructor(e,t){this.offsetFromHeadBone=new M,this.autoUpdate=!0,this.faceFront=new M(0,0,1),this.humanoid=e,this.applier=t,this._yaw=0,this._pitch=0,this._needsUpdate=!0,this._restHeadWorldQuaternion=this.getLookAtWorldQuaternion(new E)}get yaw(){return this._yaw}set yaw(e){this._yaw=e,this._needsUpdate=!0}get pitch(){return this._pitch}set pitch(e){this._pitch=e,this._needsUpdate=!0}get euler(){return console.warn(`VRMLookAt: euler is deprecated. use getEuler() instead.`),this.getEuler(new x)}getEuler(e){return e.set(P.DEG2RAD*this._pitch,P.DEG2RAD*this._yaw,0,`YXZ`)}copy(e){if(this.humanoid!==e.humanoid)throw Error(`VRMLookAt: humanoid must be same in order to copy`);return this.offsetFromHeadBone.copy(e.offsetFromHeadBone),this.applier=e.applier,this.autoUpdate=e.autoUpdate,this.target=e.target,this.faceFront.copy(e.faceFront),this}clone(){return new e(this.humanoid,this.applier).copy(this)}reset(){this._yaw=0,this._pitch=0,this._needsUpdate=!0}getLookAtWorldPosition(e){let t=this.humanoid.getRawBoneNode(`head`);return e.copy(this.offsetFromHeadBone).applyMatrix4(t.matrixWorld)}getLookAtWorldQuaternion(e){return Ca(this.humanoid.getRawBoneNode(`head`),e)}getFaceFrontQuaternion(e){if(this.faceFront.distanceToSquared(Ea)<.01)return e.copy(this._restHeadWorldQuaternion).invert();let[t,n]=wa(this.faceFront);return Pa.set(0,.5*Math.PI+t,n,`YZX`),e.setFromEuler(Pa).premultiply(Na.copy(this._restHeadWorldQuaternion).invert())}getLookAtWorldDirection(e){return this.getLookAtWorldQuaternion(ja),this.getFaceFrontQuaternion(Ma),e.copy(Ea).applyQuaternion(ja).applyQuaternion(Ma).applyEuler(this.getEuler(Pa))}lookAt(e){let t=Aa.copy(this._restHeadWorldQuaternion).multiply(ya(this.getLookAtWorldQuaternion(ja))),n=this.getLookAtWorldPosition(Oa),r=ka.copy(e).sub(n).applyQuaternion(t).normalize(),[i,a]=wa(this.faceFront),[o,s]=wa(r),c=Ta(o-i),l=Ta(a-s);this._yaw=P.RAD2DEG*c,this._pitch=P.RAD2DEG*l,this._needsUpdate=!0}update(e){this.target!=null&&this.autoUpdate&&this.lookAt(this.target.getWorldPosition(Da)),this._needsUpdate&&(this._needsUpdate=!1,this.applier.applyYawPitch(this._yaw,this._pitch))}};Fa.EULER_ORDER=`YXZ`;var Ia=Fa;new M(0,0,1),new E,new E,new x(0,0,0,`YXZ`);var La=180/Math.PI,Ra=new x,za=class extends Fe{constructor(e){super(),this.vrmLookAt=e,this.type=`VRMLookAtQuaternionProxy`;let t=this.rotation._onChangeCallback;this.rotation._onChange(()=>{t(),this._applyToLookAt()});let n=this.quaternion._onChangeCallback;this.quaternion._onChange(()=>{n(),this._applyToLookAt()})}_applyToLookAt(){Ra.setFromQuaternion(this.quaternion,Ia.EULER_ORDER),this.vrmLookAt.yaw=La*Ra.y,this.vrmLookAt.pitch=La*Ra.x}};function Ba(e,t,n){let r=new Map,i=new Map;for(let[r,a]of e.humanoidTracks.rotation.entries()){let e=t.getNormalizedBoneNode(r)?.name;if(e!=null){let t=new He(`${e}.quaternion`,a.times,a.values.map((e,t)=>n===`0`&&t%2==0?-e:e));i.set(r,t)}}for(let[i,a]of e.humanoidTracks.translation.entries()){let o=t.getNormalizedBoneNode(i)?.name;if(o!=null){let s=e.restHipsPosition.y,c=t.normalizedRestPose.hips.position[1]/s,l=a.clone();l.values=l.values.map((e,t)=>(n===`0`&&t%3!=1?-e:e)*c),l.name=`${o}.position`,r.set(i,l)}}return{translation:r,rotation:i}}function Va(e,t){let n=new Map,r=new Map;for(let[r,i]of e.expressionTracks.preset.entries()){let e=t.getExpressionTrackName(r);if(e!=null){let t=i.clone();t.name=e,n.set(r,t)}}for(let[n,i]of e.expressionTracks.custom.entries()){let e=t.getExpressionTrackName(n);if(e!=null){let t=i.clone();t.name=e,r.set(n,t)}}return{preset:n,custom:r}}function Ha(e,t){if(e.lookAtTrack==null)return null;let n=e.lookAtTrack.clone();return n.name=t,n}function Ua(e,t){let n=[],r=Ba(e,t.humanoid,t.meta.metaVersion);if(n.push(...r.translation.values()),n.push(...r.rotation.values()),t.expressionManager!=null){let r=Va(e,t.expressionManager);n.push(...r.preset.values()),n.push(...r.custom.values())}if(t.lookAt!=null){let r=t.scene.children.find(e=>e instanceof za);r==null?(console.warn(`createVRMAnimationClip: VRMLookAtQuaternionProxy is not found. Creating a new one automatically. To suppress this warning, create a VRMLookAtQuaternionProxy manually`),r=new za(t.lookAt),r.name=`VRMLookAtQuaternionProxy`,t.scene.add(r)):r.name===``&&(console.warn(`createVRMAnimationClip: VRMLookAtQuaternionProxy is found but its name is not set. Setting the name automatically. To suppress this warning, set the name manually`),r.name=`VRMLookAtQuaternionProxy`);let i=Ha(e,`${r.name}.quaternion`);i!=null&&n.push(i)}return new pe(`Clip`,e.duration,n)}var Wa=class{constructor(){this.duration=0,this.restHipsPosition=new M,this.humanoidTracks={translation:new Map,rotation:new Map},this.expressionTracks={preset:new Map,custom:new Map},this.lookAtTrack=null}};function Ga(e,t){let n=e.length,r=[],i=[],a=0;for(let o=0;o<n;o++){let n=e[o];a<=0&&(a=t,i=[],r.push(i)),i.push(n),a--}return r}var Ka=new w,qa=new M,Ja=new E,Ya=new E,Xa=new E,Za=new Set([`1.0`,`1.0-draft`]),Qa=new Set(Object.values(ga)),$a=class{constructor(e){this.parser=e}get name(){return`VRMC_vrm_animation`}afterRoot(e){return ha(this,null,function*(){let t=e.parser.json,n=t.extensionsUsed;if(n==null||n.indexOf(this.name)==-1)return;let r=t.extensions?.[this.name];if(r==null)return;let i=r.specVersion;if(i==null)console.warn(`VRMAnimationLoaderPlugin: specVersion of the VRMA is not defined. Consider updating the animation file. Assuming the spec version is 1.0.`);else{if(!Za.has(i)){console.warn(`VRMAnimationLoaderPlugin: Unknown VRMC_vrm_animation spec version: ${i}`);return}i===`1.0-draft`&&console.warn(`VRMAnimationLoaderPlugin: Using a draft spec version: 1.0-draft. Some behaviors may be different. Consider updating the animation file.`)}let a=this._createNodeMap(r),o=yield this._createBoneWorldMatrixMap(e,r),s=r.humanoid?.humanBones.hips?.node,c=s==null?null:yield e.parser.getDependency(`node`,s),l=new M;c?.getWorldPosition(l),l.y<.001&&console.warn(`VRMAnimationLoaderPlugin: The loaded VRM Animation might violate the VRM T-pose (The y component of the rest hips position is approximately zero or below.)`);let u=e.animations.map((e,n)=>{let r=t.animations[n],i=this._parseAnimation(e,r,a,o);return i.restHipsPosition=l,i});e.userData.vrmAnimations=u})}_createNodeMap(e){let t=new Map,n=new Map,r=e.humanoid?.humanBones;r&&Object.entries(r).forEach(([e,n])=>{let r=n?.node;r!=null&&t.set(r,e)});let i=e.expressions?.preset;i&&Object.entries(i).forEach(([e,t])=>{let r=t?.node;r!=null&&n.set(r,e)});let a=e.expressions?.custom;return a&&Object.entries(a).forEach(([e,t])=>{let{node:r}=t;n.set(r,e)}),{humanoidIndexToName:t,expressionsIndexToName:n,lookAtIndex:e.lookAt?.node??null}}_createBoneWorldMatrixMap(e,t){return ha(this,null,function*(){e.scene.updateWorldMatrix(!1,!0);let n=yield e.parser.getDependencies(`node`),r=new Map;if(t.humanoid==null)return r;for(let[e,i]of Object.entries(t.humanoid.humanBones)){let t=i?.node;if(t!=null){let i=n[t];r.set(e,i.matrixWorld),e===`hips`&&r.set(`hipsParent`,i.parent?.matrixWorld??Ka)}}return r})}_parseAnimation(e,t,n,r){let i=e.tracks,a=t.channels,o=new Wa;return o.duration=e.duration,a.forEach((e,t)=>{let{node:a,path:s}=e.target,c=i[t];if(a==null)return;let l=n.humanoidIndexToName.get(a);if(l!=null){let e=va[l];for(;e!=null&&r.get(e)==null;)e=va[e];if(e??=`hipsParent`,s===`translation`){if(l!==`hips`)console.warn(`The loading animation contains a translation track for ${l}, which is not permitted in the VRMC_vrm_animation spec. ignoring the track`);else{let e=r.get(`hipsParent`),t=Ga(c.values,3).flatMap(t=>qa.fromArray(t).applyMatrix4(e).toArray()),n=c.clone();n.values=new Float32Array(t),o.humanoidTracks.translation.set(l,n)}}else if(s===`rotation`){let t=r.get(l),n=r.get(e);t.decompose(qa,Ja,qa),Ja.invert(),n.decompose(qa,Ya,qa);let i=Ga(c.values,4).flatMap(e=>Xa.fromArray(e).premultiply(Ya).multiply(Ja).toArray()),a=c.clone();a.values=new Float32Array(i),o.humanoidTracks.rotation.set(l,a)}else throw Error(`Invalid path "${s}"`);return}let u=n.expressionsIndexToName.get(a);if(u!=null){if(s===`translation`){let e=c.times,t=new Float32Array(c.values.length/3);for(let e=0;e<t.length;e++)t[e]=c.values[3*e];let n=new fe(`${u}.weight`,e,t);Qa.has(u)?o.expressionTracks.preset.set(u,n):o.expressionTracks.custom.set(u,n)}else throw Error(`Invalid path "${s}"`);return}if(a===n.lookAtIndex){if(s===`rotation`)o.lookAtTrack=c;else throw Error(`Invalid path "${s}"`)}}),o}};function eo(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`);let a=e.clone();return a.setIndex(i),a.clearGroups(),a}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var to=class extends d{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new oo(e)}),this.register(function(e){return new so(e)}),this.register(function(e){return new _o(e)}),this.register(function(e){return new vo(e)}),this.register(function(e){return new yo(e)}),this.register(function(e){return new lo(e)}),this.register(function(e){return new uo(e)}),this.register(function(e){return new fo(e)}),this.register(function(e){return new po(e)}),this.register(function(e){return new ao(e)}),this.register(function(e){return new mo(e)}),this.register(function(e){return new co(e)}),this.register(function(e){return new go(e)}),this.register(function(e){return new ho(e)}),this.register(function(e){return new ro(e)}),this.register(function(e){return new bo(e)}),this.register(function(e){return new xo(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=j.extractUrlBase(e);a=j.resolveURL(t,this.path)}else a=j.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new b(this.manager);s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===So){try{a[Y.KHR_BINARY_GLTF]=new To(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Y.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new Yo(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Y.KHR_MATERIALS_UNLIT:a[t]=new io;break;case Y.KHR_DRACO_MESH_COMPRESSION:a[t]=new Eo(i,this.dracoLoader);break;case Y.KHR_TEXTURE_TRANSFORM:a[t]=new Do;break;case Y.KHR_MESH_QUANTIZATION:a[t]=new Oo;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function no(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}var Y={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},ro=class{constructor(e){this.parser=e,this.name=Y.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new _(16777215);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],T);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new Ve(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new p(s),o.distance=c;break;case`spot`:o=new me(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),Z(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},io=class{constructor(){this.name=Y.KHR_MATERIALS_UNLIT}getMaterialType(){return I}extendParams(e,t,n){let r=[];e.color=new _(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],T),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,u))}return Promise.all(r)}},ao=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},oo=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:R}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&i.push(n.assignTexture(t,`clearcoatMap`,a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&i.push(n.assignTexture(t,`clearcoatRoughnessMap`,a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(i.push(n.assignTexture(t,`clearcoatNormalMap`,a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let e=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new k(e,e)}return Promise.all(i)}},so=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_DISPERSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:R}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name];return t.dispersion=r.dispersion===void 0?0:r.dispersion,Promise.resolve()}},co=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:R}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&i.push(n.assignTexture(t,`iridescenceMap`,a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&i.push(n.assignTexture(t,`iridescenceThicknessMap`,a.iridescenceThicknessTexture)),Promise.all(i)}},lo=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_SHEEN}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:R}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[];t.sheenColor=new _(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let e=a.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],T)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&i.push(n.assignTexture(t,`sheenColorMap`,a.sheenColorTexture,u)),a.sheenRoughnessTexture!==void 0&&i.push(n.assignTexture(t,`sheenRoughnessMap`,a.sheenRoughnessTexture)),Promise.all(i)}},uo=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:R}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&i.push(n.assignTexture(t,`transmissionMap`,a.transmissionTexture)),Promise.all(i)}},fo=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_VOLUME}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:R}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor===void 0?0:a.thicknessFactor,a.thicknessTexture!==void 0&&i.push(n.assignTexture(t,`thicknessMap`,a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new _().setRGB(o[0],o[1],o[2],T),Promise.all(i)}},po=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_IOR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:R}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name];return t.ior=r.ior===void 0?1.5:r.ior,Promise.resolve()}},mo=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_SPECULAR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:R}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor===void 0?1:a.specularFactor,a.specularTexture!==void 0&&i.push(n.assignTexture(t,`specularIntensityMap`,a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new _().setRGB(o[0],o[1],o[2],T),a.specularColorTexture!==void 0&&i.push(n.assignTexture(t,`specularColorMap`,a.specularColorTexture,u)),Promise.all(i)}},ho=class{constructor(e){this.parser=e,this.name=Y.EXT_MATERIALS_BUMP}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:R}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor===void 0?1:a.bumpFactor,a.bumpTexture!==void 0&&i.push(n.assignTexture(t,`bumpMap`,a.bumpTexture)),Promise.all(i)}},go=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:R}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&i.push(n.assignTexture(t,`anisotropyMap`,a.anisotropyTexture)),Promise.all(i)}},_o=class{constructor(e){this.parser=e,this.name=Y.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},vo=class{constructor(e){this.parser=e,this.name=Y.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},yo=class{constructor(e){this.parser=e,this.name=Y.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},bo=class{constructor(e){this.name=Y.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},xo=class{constructor(e){this.name=Y.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==X.TRIANGLES&&e.mode!==X.TRIANGLE_STRIP&&e.mode!==X.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new w,n=new M,a=new E,s=new M(1,1,1),c=new je(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));for(let t in o)if(t===`_COLOR_0`){let e=o[t];c.instanceColor=new Se(e.array,e.itemSize,e.normalized)}else t!==`TRANSLATION`&&t!==`ROTATION`&&t!==`SCALE`&&e.geometry.setAttribute(t,o[t]);Fe.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},So=`glTF`,Co=12,wo={JSON:1313821514,BIN:5130562},To=class{constructor(e){this.name=Y.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Co),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==So)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Co,i=new DataView(e,Co),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===wo.JSON){let r=new Uint8Array(e,Co+a,t);this.content=n.decode(r)}else if(r===wo.BIN){let n=Co+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Eo=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Y.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Io[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Io[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=Mo[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,T,n)})})}},Do=class{constructor(){this.name=Y.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0?e:(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0,e)}},Oo=class{constructor(){this.name=Y.KHR_MESH_QUANTIZATION}},ko=class extends Ne{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,ee=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+ee*n+h*r+g*c}return i}},Ao=new E,jo=class extends ko{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return Ao.fromArray(i).normalize().toArray(i),i}},X={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Mo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},No={9728:be,9729:y,9984:we,9985:v,9986:ke,9987:ee},Po={33071:l,33648:Pe,10497:h},Fo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Io={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Lo={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},Ro={CUBICSPLINE:void 0,LINEAR:Ce,STEP:ye},zo={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Bo(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new ve({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function Vo(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function Z(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function Ho(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function Uo(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function Wo(e){let t,n=e.extensions&&e.extensions[Y.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+Go(n.attributes):e.indices+`:`+Go(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+Go(e.targets[n]);return t}function Go(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function Ko(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function qo(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var Jo=new w,Yo=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new no,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new he(this.options.manager):new de(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new b(this.options.manager),this.fileLoader.setResponseType(`arraybuffer`),this.options.crossOrigin===`use-credentials`&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return Vo(i,a,r),Z(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Y.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(j.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=Fo[r.type],t=Mo[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new L(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=Fo[r.type],o=Mo[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new _e(f,u/s),t.cache.add(n,c)),p=new Oe(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new L(f,a,d);if(r.sparse!==void 0){let t=Fo.SCALAR,n=Mo[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new L(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=No[n.magFilter]||1006,t.minFilter=No[n.minFilter]||1008,t.wrapS=Po[n.wrapS]||1e3,t.wrapT=Po[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1;if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);let l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new Be(e);t.needsUpdate=!0,n(t)}),t.load(j.resolveURL(e,i.path),a,void 0,r)})}).then(function(e){return c===!0&&o.revokeObjectURL(s),Z(e,a),e.userData.mimeType=a.mimeType||qo(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=l,l}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Y.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Y.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Y.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new c,Ae.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new m,Ae.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return ve}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Y.KHR_MATERIALS_UNLIT]){let e=r[Y.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new _(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],T),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,u)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||zo.OPAQUE;if(l===zo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===zo.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==I&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new k(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==I&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==I){let e=i.emissiveFactor;o.emissive=new _().setRGB(e[0],e[1],e[2],T)}return i.emissiveTexture!==void 0&&a!==I&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,u)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),Z(n,i),t.associations.set(n,{materials:e}),i.extensions&&Vo(r,n,i),n})}createUniqueName(e){let t=C.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Y.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return Zo(n,e,t)})}let a=[];for(let n=0,s=e.length;n<s;n++){let s=e[n],c=Wo(s),l=r[c];if(l)a.push(l.promise);else{let e;e=s.extensions&&s.extensions[Y.KHR_DRACO_MESH_COMPRESSION]?i(s):Zo(new o,s,t),r[c]={primitive:s,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],o=i.primitives,c=[];for(let e=0,t=o.length;e<t;e++){let t=o[e].material===void 0?Bo(this.cache):this.getDependency(`material`,o[e].material);c.push(t)}return c.push(t.loadGeometries(o)),Promise.all(c).then(function(n){let c=n.slice(0,n.length-1),l=n[n.length-1],u=[];for(let n=0,d=l.length;n<d;n++){let d=l[n],f=o[n],p,m=c[n];if(f.mode===X.TRIANGLES||f.mode===X.TRIANGLE_STRIP||f.mode===X.TRIANGLE_FAN||f.mode===void 0)p=i.isSkinnedMesh===!0?new re(d,m):new a(d,m),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),f.mode===X.TRIANGLE_STRIP?p.geometry=eo(p.geometry,1):f.mode===X.TRIANGLE_FAN&&(p.geometry=eo(p.geometry,2));else if(f.mode===X.LINES)p=new Te(d,m);else if(f.mode===X.LINE_STRIP)p=new Ie(d,m);else if(f.mode===X.LINE_LOOP)p=new s(d,m);else if(f.mode===X.POINTS)p=new De(d,m);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+f.mode);Object.keys(p.geometry.morphAttributes).length>0&&Uo(p,i),p.name=t.createUniqueName(i.name||`mesh_`+e),Z(p,i),f.extensions&&Vo(r,p,f),t.assignFinalMaterial(p),u.push(p)}for(let n=0,r=u.length;n<r;n++)t.associations.set(u[n],{meshes:e,primitives:n});if(u.length===1)return i.extensions&&Vo(r,u[0],i),u[0];let d=new N;i.extensions&&Vo(r,d,i),t.associations.set(d,{meshes:e});for(let e=0,t=u.length;e<t;e++)d.add(u[e]);return d})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn(`THREE.GLTFLoader: Missing camera parameters.`);return}return n.type===`perspective`?t=new f(P.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Re(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Z(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new w;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new ce(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new pe(i,void 0,l);return Z(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,Jo)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new D:t.length>1?new N:t.length===1?t[0]:new Fe,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),Z(o,i),i.extensions&&Vo(n,o,i),i.matrix!==void 0){let e=new w;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new N;n.name&&(i.name=r.createUniqueName(n.name)),Z(i,n),n.extensions&&Vo(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++)i.add(e[t]);return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof Ae||e instanceof Be)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];Lo[i.path]===Lo.weights?e.traverse(function(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}):s.push(o);let c;switch(Lo[i.path]){case Lo.weights:c=fe;break;case Lo.rotation:c=He;break;case Lo.translation:case Lo.scale:c=ne;break;default:switch(n.itemSize){case 1:c=fe;break;default:c=ne}}let l=r.interpolation===void 0?Ce:Ro[r.interpolation],u=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+Lo[i.path],t.array,u,l);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=Ko(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof He?jo:ko)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Xo(e,t,n){let r=t.attributes,i=new O;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new M(t[0],t[1],t[2]),new M(a[0],a[1],a[2])),e.normalized){let t=Ko(Mo[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new M,t=new M;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=Ko(Mo[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new xe;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function Zo(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Io[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return se.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${se.workingColorSpace}" not supported.`),Z(e,t),Xo(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:Ho(e,t.targets,n)})}var Q=n(),Qo=[{bone:V.Spine,layer:`body`,maxYaw:P.degToRad(5.5),maxPitch:P.degToRad(2.5),maxRoll:P.degToRad(1.6)},{bone:V.Chest,layer:`body`,maxYaw:P.degToRad(4.2),maxPitch:P.degToRad(2)},{bone:V.UpperChest,layer:`body`,maxYaw:P.degToRad(4),maxPitch:P.degToRad(2.2)},{bone:V.Neck,layer:`head`,maxYaw:P.degToRad(9),maxPitch:P.degToRad(5.5)},{bone:V.Head,layer:`head`,maxYaw:P.degToRad(17),maxPitch:P.degToRad(11),maxRoll:P.degToRad(2.5)},{bone:V.LeftEye,layer:`eye`,maxYaw:P.degToRad(10.5),maxPitch:P.degToRad(7)},{bone:V.RightEye,layer:`eye`,maxYaw:P.degToRad(10.5),maxPitch:P.degToRad(7)}],$o=new M(0,1,0),es=new M(1,0,0),ts=new M(0,0,1),ns=new _(`#ff8a24`),rs=new _(`#ff3c12`),is=.062,as=1.18,os=2.15,ss=.95;function cs(e,t){return e+Math.random()*(t-e)}function ls(e,t,n,r){let i=e.material;t>.002?(r.copy(rs).lerp(ns,n),i.parametricRimColorFactor.copy(e.baseColor).lerp(r,t),i.parametricRimFresnelPowerFactor=P.lerp(e.basePower,n>.2?3.2:4.4,t),i.parametricRimLiftFactor=P.lerp(e.baseLift,.04+n*.08,t),i.rimLightingMixFactor=P.lerp(e.baseMix,0,t)):(i.parametricRimColorFactor.copy(e.baseColor),i.parametricRimFresnelPowerFactor=e.basePower,i.parametricRimLiftFactor=e.baseLift,i.rimLightingMixFactor=e.baseMix)}function us({pointer:e,blasted:t,onSyncBlast:n,onDetonate:r,onReady:o,onError:s}){let{camera:c}=Ge(),l=(0,z.useRef)(null),[u,d]=(0,z.useState)(null),f=(0,z.useRef)(o),p=(0,z.useRef)(s),m=(0,z.useRef)(r),h=(0,z.useRef)(n),ee=(0,z.useRef)(t);(0,z.useEffect)(()=>{f.current=o,p.current=s,m.current=r,h.current=n,ee.current=t},[o,s,r,n,t]);let te=(0,z.useRef)({readyFrames:0,readyFired:!1,mode:`breathe`,activeGesture:null,lastGesture:null,nextGestureTimer:4.2,returnTimer:0,ribbonDamp:0,pullDamp:0,pullDetonated:!1,blastWind:0,aftermathBlend:0,rimFlash:0,bodySmooth:new k(0,0),headSmooth:new k(0,0),eyeSmooth:new k(0,0),blinkWait:2.6,blinkTime:-1,doubleBlinkQueued:!1,hovered:!1,chokerHovered:!1,hoverCheckAccum:0,hoverBlend:0,lastClickSeq:0,clickMood:null,clickTimer:0,clickDuration:1.5,clickTiltSign:1,happyBlend:0,surprisedBlend:0,relaxedBlend:0,angryBlend:0,raycaster:new Ee,ndc:new k,chokerSphere:new xe(new M(-.048,1.38,.044),is),tmpNeck:new M,tmpHead:new M,tmpChoker:new M(-.048,1.38,.044),tmpBodyCenter:new M(0,1.24,0),tmpHitPt:new M,tmpRimColor:new _,qYaw:new E,qPitch:new E,qRoll:new E,qDelta:new E,prevBoneDeltas:new Map});return(0,z.useEffect)(()=>{let e=!1,t=null,n=new to;n.register(e=>new zi(e)),n.register(e=>new $a(e));async function r(e){let t=(await n.parseAsync(e,`/models/vrma/`)).userData.vrmAnimations?.[0];if(!t)throw Error(`VRMA 动作文件解析失败`);return t}async function o(t,n){let a=await i(n);if(e)return;let o=await r(a);if(e)return;let s=Ua(o,t.vrm);t.actions[n]=t.mixer.clipAction(s).setLoop(ae,1)}async function s(){let[s,c]=await Promise.all([i(`model`),i(`breathe`)]);if(e)return;let u=await r(c);if(e)return;let f=(await n.parseAsync(s,`/models/`)).userData.vrm;if(!f)throw Error(`VRM 模型解析失败`);if(e){J.deepDispose(f.scene);return}J.rotateVRM0(f);let p=[],m=new Set,h=[],_=null;f.scene.traverse(e=>{if(e instanceof a){e.frustumCulled=!1,p.push(e),!_&&e.morphTargetDictionary&&typeof e.morphTargetDictionary.EA_half_lidded_eye==`number`&&e.morphTargetInfluences&&(_={mesh:e,index:e.morphTargetDictionary.EA_half_lidded_eye});let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)e instanceof Ln&&!m.has(e)&&(m.add(e),h.push({material:e,baseColor:e.parametricRimColorFactor.clone(),basePower:e.parametricRimFresnelPowerFactor,baseLift:e.parametricRimLiftFactor,baseMix:e.rimLightingMixFactor}))}});let ee=f.expressionManager;if(ee)for(let e of[`relaxed`,`surprised`,`happy`,`angry`]){let t=ee.getExpression(e);t&&(t.overrideLookAt=`none`,e!==`happy`&&(t.overrideBlink=`none`))}let te=new Me(f.scene),ne=Ua(u,f),v=te.clipAction(ne);v.setLoop(g,1/0),v.play(),te.update(0),f.update(0),f.springBoneManager?.reset();let y=[];for(let e of Qo){let t=f.humanoid.getNormalizedBoneNode(e.bone);t&&y.push({...e,node:t})}let b=f.humanoid.getRawBoneNode(V.Neck),x=f.humanoid.getRawBoneNode(V.Head),S=f.humanoid.getRawBoneNode(V.UpperChest)??f.humanoid.getRawBoneNode(V.Chest),C=[];if(f.springBoneManager)for(let e of f.springBoneManager.joints)C.push({joint:e,baseDir:e.settings.gravityDir.clone(),basePower:e.settings.gravityPower});t={vrm:f,mixer:te,actions:{breathe:v},boneControls:y,neckRawNode:b,headRawNode:x,chestRawNode:S,hitMeshes:p,mtoonRims:h,halfLiddedTarget:_,springBaseGravity:C},l.current=t,d(t.vrm.scene);for(let n of[`chokerPull`,`behindBack`,`touchRibbon`])o(t,n).catch(t=>{e||console.warn(`VRMA 动作 ${n} 加载失败`,t)})}return s().catch(t=>{e||(console.error(`VRM 角色加载失败:`,t),p.current?.(t))}),()=>{e=!0,l.current=null,document.body.style.cursor=`auto`,t&&(t.mixer.stopAllAction(),J.deepDispose(t.vrm.scene))}},[]),We((t,n)=>{let r=l.current;if(!r)return;let i=Math.min(n,.05),a=te.current,o=e.current,s=o.reducedMotion,u=ee.current,d=0;r.neckRawNode&&r.headRawNode&&(r.neckRawNode.getWorldPosition(a.tmpNeck),r.headRawNode.getWorldPosition(a.tmpHead),a.tmpChoker.lerpVectors(a.tmpNeck,a.tmpHead,.34),a.tmpChoker.x-=.05,a.tmpChoker.z+=.044,a.chokerSphere.center.copy(a.tmpChoker)),r.chestRawNode&&r.chestRawNode.getWorldPosition(a.tmpBodyCenter);for(let e of r.boneControls){let t=a.prevBoneDeltas.get(e.node);t&&e.node.quaternion.premultiply(t)}let p=r.actions.chokerPull,g=a.activeGesture&&r.actions[a.activeGesture];if(a.mode===`chokerPull`&&p){let e=p.time;a.pullDetonated?d=0:(d=P.clamp((e-as)/.97,0,1),e>=os&&(a.pullDetonated=!0,d=0,a.blastWind=1,a.rimFlash=1,h.current?.(a.tmpChoker,a.tmpBodyCenter,0,!1),m.current?.()));let t=.72;e>=p.getClip().duration-.76&&(r.actions.breathe.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).play(),p.crossFadeTo(r.actions.breathe,t,!1),a.mode=`returning`,a.returnTimer=t)}else if(!s){if(a.mode===`breathe`){if(!u&&(a.nextGestureTimer-=i,a.nextGestureTimer<=0&&(r.actions.behindBack||r.actions.touchRibbon))){let e;e=r.actions.touchRibbon?r.actions.behindBack?a.lastGesture===`behindBack`?Math.random()<.72?`touchRibbon`:`behindBack`:a.lastGesture===`touchRibbon`?Math.random()<.72?`behindBack`:`touchRibbon`:Math.random()<.5?`behindBack`:`touchRibbon`:`touchRibbon`:`behindBack`;let t=r.actions[e];t.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).play(),r.actions.breathe.crossFadeTo(t,.75,!1),a.activeGesture=e,a.lastGesture=e,a.mode=`gesture`}}else if(a.mode===`gesture`&&g){let e=g.getClip().duration,t=.85;g.time>=e-.9&&(r.actions.breathe.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).play(),g.crossFadeTo(r.actions.breathe,t,!1),a.mode=`returning`,a.returnTimer=t)}else a.mode===`returning`&&(a.returnTimer-=i,a.returnTimer<=0&&(a.activeGesture=null,a.mode=`breathe`,a.nextGestureTimer=cs(6.2,11.2)))}r.mixer.update(s&&a.mode!==`chokerPull`?i*.35:i);let _=a.activeGesture===`touchRibbon`&&a.mode===`gesture`;a.ribbonDamp=P.lerp(a.ribbonDamp,+!!_,1-Math.exp(-i*4.5)),a.pullDamp=P.lerp(a.pullDamp,+(a.mode===`chokerPull`),1-Math.exp(-i*6.5));let ne=u&&a.mode!==`chokerPull`;if(a.aftermathBlend=P.lerp(a.aftermathBlend,+!!ne,1-Math.exp(-i*2.6)),a.hoverCheckAccum+=i,a.hoverCheckAccum>=.04){if(a.hoverCheckAccum=0,o.canHit){a.ndc.set(o.x,o.y),a.raycaster.setFromCamera(a.ndc,c);let e=!!p&&a.mode!==`chokerPull`&&a.raycaster.ray.intersectSphere(a.chokerSphere,a.tmpHitPt)!==null,t=e||a.raycaster.intersectObjects(r.hitMeshes,!1).length>0;a.chokerHovered=e,t!==a.hovered&&(a.hovered=t,document.body.style.cursor=t?`pointer`:`auto`)}else a.chokerHovered=!1,a.hovered&&(a.hovered=!1,document.body.style.cursor=`auto`)}if(o.clickSeq!==a.lastClickSeq){if(a.lastClickSeq=o.clickSeq,a.ndc.set(o.clickX,o.clickY),a.raycaster.setFromCamera(a.ndc,c),a.mode!==`chokerPull`&&a.raycaster.ray.intersectSphere(a.chokerSphere,a.tmpHitPt)!==null&&p){let e=a.mode===`gesture`&&a.activeGesture?r.actions[a.activeGesture]??r.actions.breathe:r.actions.breathe;p.reset().setEffectiveTimeScale(ss).setEffectiveWeight(1).play(),e.crossFadeTo(p,.24,!1),a.mode=`chokerPull`,a.activeGesture=null,a.pullDetonated=!1,a.clickMood=null,a.clickTimer=0,a.chokerHovered=!1,d=0}else if(a.mode!==`chokerPull`&&a.raycaster.intersectObjects(r.hitMeshes,!1).length>0){let e=a.clickMood===`happy`?Math.random()<.7?`surprised`:`happy`:a.clickMood===`surprised`?Math.random()<.7?`happy`:`surprised`:Math.random()<.55?`happy`:`surprised`;a.clickMood=e,a.clickDuration=e===`happy`?1.65:1.25,a.clickTimer=a.clickDuration,a.clickTiltSign=Math.random()<.5?1:-1}}let v=0,y=0,b=0;if(a.clickTimer>0){a.clickTimer=Math.max(0,a.clickTimer-i);let e=a.clickDuration-a.clickTimer,t=P.clamp(e/.16,0,1),n=P.clamp(a.clickTimer/.42,0,1);v=t*t*(3-2*t)*(n*n*(3-2*n)),a.clickMood===`happy`?(b=a.clickTiltSign*P.degToRad(5.8)*v,y=P.degToRad(2.5)*v):a.clickMood===`surprised`&&(y=-P.degToRad(5)*v,b=a.clickTiltSign*P.degToRad(2.2)*v)}else a.clickMood!==null&&(a.clickMood=null);let x=s?0:P.clamp(o.x,-1,1),S=s?0:P.clamp(o.y,-1,1);a.eyeSmooth.x=P.lerp(a.eyeSmooth.x,x,1-Math.exp(-i*18)),a.eyeSmooth.y=P.lerp(a.eyeSmooth.y,S,1-Math.exp(-i*18)),a.headSmooth.x=P.lerp(a.headSmooth.x,x,1-Math.exp(-i*8.5)),a.headSmooth.y=P.lerp(a.headSmooth.y,S,1-Math.exp(-i*8.5)),a.bodySmooth.x=P.lerp(a.bodySmooth.x,x,1-Math.exp(-i*4.2)),a.bodySmooth.y=P.lerp(a.bodySmooth.y,S,1-Math.exp(-i*4.2));let C=a.aftermathBlend,re=(1-a.ribbonDamp*.38)*(1-a.pullDamp*.85)*(1-C*.4),w=(1-a.pullDamp*.62)*(1-C*.32),T=1-a.pullDamp*.35;for(let e of r.boneControls){let t=e.layer===`eye`?a.eyeSmooth:e.layer===`head`?a.headSmooth:a.bodySmooth,n=e.layer===`body`?re:e.layer===`head`?w:T,r=t.x*e.maxYaw*n,i=-t.y*e.maxPitch*n,o=e.maxRoll?-t.x*e.maxRoll*n:0;C>.001&&(e.bone===V.UpperChest?(r-=P.degToRad(6.5)*C,i-=P.degToRad(2.8)*C):e.bone===V.Neck?i-=P.degToRad(3.2)*C:e.bone===V.Head?(i-=P.degToRad(8.5)*C,o+=P.degToRad(4.8)*C,r+=P.degToRad(4.5)*C):e.layer===`eye`&&(i+=P.degToRad(4.5)*C)),e.bone===V.Head&&(i+=y,o+=b,a.blastWind>.05&&(i-=P.degToRad(11)*a.blastWind)),a.qYaw.setFromAxisAngle($o,r),a.qPitch.setFromAxisAngle(es,i),a.qRoll.setFromAxisAngle(ts,o),a.qDelta.copy(a.qYaw).multiply(a.qPitch).multiply(a.qRoll),e.node.quaternion.premultiply(a.qDelta);let s=a.prevBoneDeltas.get(e.node);s||(s=new E,a.prevBoneDeltas.set(e.node,s)),s.copy(a.qDelta).invert()}let D=0;if(!s){if(a.blinkTime>=0){a.blinkTime+=i;let e=.065;if(a.blinkTime<e)D=a.blinkTime/e;else if(a.blinkTime<.09)D=1;else if(a.blinkTime<.225){let t=(a.blinkTime-e-.025)/.135;D=1-t*t*(3-2*t)}else a.blinkTime=-1,a.doubleBlinkQueued?(a.doubleBlinkQueued=!1,a.blinkWait=.14):(a.blinkWait=cs(2.4,5.6),a.doubleBlinkQueued=Math.random()<.18)}else a.blinkWait-=i,a.blinkWait<=0&&(a.blinkTime=0)}a.hoverBlend=P.lerp(a.hoverBlend,+!!a.hovered,1-Math.exp(-i*7.5));let O=a.mode===`chokerPull`,ie=O?a.pullDetonated?.36:.22:a.clickMood===`happy`?Math.max(a.hoverBlend*.18,v*.82):u?.06:a.hoverBlend*.18,k=!O&&a.clickMood===`surprised`?v*.72:0,A=O?a.pullDetonated?.25:.5:a.clickMood===`surprised`?0:u?.2*C:Math.max(a.hoverBlend*.36,a.clickMood===`happy`?v*.16:0),ae=O?.24:u&&!a.clickMood?.2*C:0;a.happyBlend=P.lerp(a.happyBlend,ie,1-Math.exp(-i*11)),a.surprisedBlend=P.lerp(a.surprisedBlend,k,1-Math.exp(-i*14)),a.relaxedBlend=P.lerp(a.relaxedBlend,A,1-Math.exp(-i*9)),a.angryBlend=P.lerp(a.angryBlend,ae,1-Math.exp(-i*7));let j=r.vrm.expressionManager;if(j){let e=D*Math.max(0,1-a.happyBlend*.9);j.setValue(`blink`,e),j.setValue(`happy`,a.happyBlend),j.setValue(`surprised`,a.surprisedBlend),j.setValue(`relaxed`,a.relaxedBlend),j.setValue(`angry`,a.angryBlend)}if(a.blastWind>0&&(a.blastWind=Math.max(0,a.blastWind-i*.75)),!s&&r.springBaseGravity.length>0){let e=t.clock.elapsedTime,n=u?1.85:1,i=(Math.sin(e*.85)*.06+Math.sin(e*1.93+1.1)*.03)*n,o=Math.cos(e*.67+.5)*.04*n,s=u?.12*C:0,c=a.blastWind*a.blastWind;for(let e=0;e<r.springBaseGravity.length;e++){let t=r.springBaseGravity[e],n=(e%2==0?1:-1)*.62*c,a=.95*c+s,l=-1.75*c;t.joint.settings.gravityDir.set(t.baseDir.x+i+n,t.baseDir.y+a,t.baseDir.z+o+l).normalize(),t.joint.settings.gravityPower=t.basePower+c*1.65}}a.rimFlash>0&&(a.rimFlash=Math.max(0,a.rimFlash-i*1.15));let oe=Math.max(a.rimFlash,C);for(let e of r.mtoonRims)ls(e,oe,a.rimFlash,a.tmpRimColor);if(h.current?.(a.tmpChoker,a.tmpBodyCenter,d,a.chokerHovered),r.vrm.update(i),r.halfLiddedTarget&&r.halfLiddedTarget.mesh.morphTargetInfluences){let e=(C*.42+(O?.25:0))*Math.max(0,1-D)*Math.max(0,1-a.surprisedBlend),t=r.halfLiddedTarget.mesh.morphTargetInfluences,n=r.halfLiddedTarget.index;t[n]=Math.max(t[n]??0,e)}a.readyFired||(a.readyFrames+=1,a.readyFrames>=2&&(a.readyFired=!0,f.current?.()))}),u?(0,Q.jsx)(`group`,{position:[0,-.02,0],children:(0,Q.jsx)(`primitive`,{object:u,dispose:null})}):null}var ds=`
vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod(i, 289.0);
  vec4 p = permute(permute(permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 1.0 / 7.0;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

// 光滑圆润的积雨云凸包噪声（C∞ 光滑，彻底避免 abs 尖点导致的多边形棱角）
float smoothBillow(vec3 p) {
  float n1 = snoise(p) * 0.5 + 0.5;
  float n2 = snoise(p * 1.92 + vec3(3.1, -2.2, 1.7)) * 0.5 + 0.5;
  return pow(clamp(n1, 0.0, 1.0), 0.72) * 0.68 + pow(clamp(n2, 0.0, 1.0), 0.78) * 0.32;
}
`,fs=`
${ds}
uniform float uSteppedTime;
uniform float uRollTime;
uniform float uSeed;
uniform float uNoiseAmp;
varying vec3 vNormalView;
varying vec3 vViewDir;
varying vec3 vFlowPos;
varying float vBillow;
varying vec3 vWorldDirFromCore;
uniform vec3 uBlastOrigin;

void main() {
  // 随翻滚时间向上/向外滚动噪声，做出圆润饱满的积雨云沸腾翻滚
  vec3 scroll = vec3(uSeed * 2.7, -uRollTime * 1.35, uSeed * 1.9 + uSteppedTime * 0.45);
  vec3 p = position * 1.18 + scroll;
  float b = smoothBillow(p);

  float disp = (b - 0.52) * uNoiseAmp;
  vec3 displaced = position + normal * disp;

  // 平滑有限差分法线扰动，雕刻柔润的赛璐璐云团块面受光
  float eps = 0.12;
  float bx = smoothBillow(p + vec3(eps, 0.0, 0.0)) - b;
  float by = smoothBillow(p + vec3(0.0, eps, 0.0)) - b;
  float bz = smoothBillow(p + vec3(0.0, 0.0, eps)) - b;
  vec3 perturbedN = normalize(normal - vec3(bx, by, bz) * 1.55);

  vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
  vec4 mvPos = viewMatrix * worldPos;
  vNormalView = normalize(normalMatrix * perturbedN);
  vViewDir = normalize(-mvPos.xyz);
  vFlowPos = position * 2.25 + vec3(uSeed * 4.3, -uRollTime * 1.15, uSeed * 2.9);
  vBillow = b;
  vWorldDirFromCore = normalize(worldPos.xyz - uBlastOrigin + vec3(0.0001));
  gl_Position = projectionMatrix * mvPos;
}
`,ps=`
${ds}
precision highp float;
uniform float uHeat;        // 1.0 = 暖白/蜜桃炽核, 0.5 = 浓黑烟+炽黄火脉裂纹, 0.0 = 滚滚焦黑烟
uniform float uSmokeBias;   // 0.0 = 中心炽核火云, 1.0 = 外围翻滚黑烟
uniform float uDissolve;    // 0.0 = 实体, 1.0 = 日漫硬边破洞消散
varying vec3 vNormalView;
varying vec3 vViewDir;
varying vec3 vFlowPos;
varying float vBillow;
varying vec3 vWorldDirFromCore;

void main() {
  // 多尺度破洞溶解噪声
  float n1 = snoise(vFlowPos * 0.95) * 0.5 + 0.5;
  float n2 = snoise(vFlowPos * 2.35 + vec3(1.7, -2.2, 3.4)) * 0.5 + 0.5;
  float dissolveMask = n1 * 0.66 + n2 * 0.34;
  if (dissolveMask < uDissolve) discard;

  vec3 N = normalize(vNormalView);
  vec3 V = normalize(vViewDir);
  vec3 L = normalize(vec3(-0.30, 0.76, 0.58));
  float ndl = dot(N, L) * 0.5 + 0.5;
  float fresnel = 1.0 - max(dot(N, V), 0.0);

  // 域扭曲分支火脉裂纹（像素级锐利精度，复刻参考图 2 黑烟滚缝里迸发的橙黄火脉！）
  vec3 warp = vec3(
    snoise(vFlowPos * 1.05 + vec3(1.2, 0.4, 2.7)),
    snoise(vFlowPos * 1.05 + vec3(-2.1, 1.8, 0.5)),
    snoise(vFlowPos * 1.05 + vec3(0.7, -1.6, -2.3))
  );
  vec3 crackedP = vFlowPos * 1.35 + warp * 0.55;
  float ridgeA = 1.0 - abs(snoise(crackedP));
  float ridgeB = 1.0 - abs(snoise(crackedP * 1.9 + vec3(2.4, -1.3, 0.8)));
  float crackField = pow(clamp(ridgeA * 0.72 + ridgeB * 0.34, 0.0, 1.0), 3.8);

  // 云团面向爆心一侧（内侧与下方）更容易透出炽热内核火光
  float coreFacing = clamp(0.65 - vWorldDirFromCore.y * 0.32 - fresnel * 0.35, 0.0, 1.0);
  float veinMask = crackField * clamp(uHeat * 1.65, 0.0, 1.25) * (0.58 + coreFacing * 0.65);

  // 赛璐璐色板（参考图 1 暖奶油/蜜桃 + 参考图 2 浓焦黑烟/烈焰赤橙/炽黄裂纹）
  vec3 colInk        = vec3(0.065, 0.036, 0.048);
  vec3 colSootDeep   = vec3(0.115, 0.056, 0.064); // 浓重深黑烟暗部
  vec3 colSootMid    = vec3(0.245, 0.118, 0.105); // 翻滚浓烟深褐中调
  vec3 colSootWarm   = vec3(0.365, 0.165, 0.125); // 贴近火光处的暗红烟面
  vec3 colCrimson    = vec3(0.88,  0.19,  0.045); // 烈焰赤红
  vec3 colOrange     = vec3(1.0,   0.46,  0.10);  // 高饱和亮橙
  vec3 colPeachCream = vec3(0.97,  0.70,  0.44);  // 参考图 1 暖蜜桃体积暗面
  vec3 colYellow     = vec3(1.0,   0.92,  0.38);  // 炽黄火脉中心
  vec3 colWhite      = vec3(1.0,   0.985, 0.90);  // 参考图 1 奶油炽白亮块

  vec3 color;

  // 模式 A：高温炽核期（参考图 1 —— 饱满奶油白 + 蜜桃橙赛璐璐体积块面，绝不画脏黑线）
  float hotMode = smoothstep(0.54, 0.82, uHeat - uSmokeBias * 0.45);
  if (hotMode > 0.5) {
    float bulbShade = ndl * 0.58 + vBillow * 0.56;
    if (bulbShade > 0.78) {
      color = colWhite;
    } else if (bulbShade > 0.54) {
      color = colPeachCream;
    } else if (bulbShade > 0.36) {
      color = colOrange;
    } else {
      color = colCrimson;
    }
    if (fresnel > 0.74) {
      color = colWhite;
    }
  } else {
    // 模式 B：翻滚浓黑烟 + 贯穿云腹的炽热火脉裂纹（参考图 2 —— 绝不沦为整颗纯橙圆球！）
    float smokeLight = ndl * 0.68 + vBillow * 0.44;
    if (smokeLight > 0.76 && uHeat > 0.28) {
      color = colSootWarm;
    } else if (smokeLight > 0.48) {
      color = colSootMid;
    } else {
      color = colSootDeep;
    }

    // 仅在云团面向爆心内部区域 & 高频裂纹缝隙处亮起熔岩橙黄火光
    float innerEmber = clamp((uHeat - uSmokeBias * 0.55) * 1.15 - fresnel * 0.55 + (1.0 - vBillow) * 0.25, 0.0, 1.0);
    float fireEnergy = max(veinMask, innerEmber * 0.88);

    if (fireEnergy > 0.86) {
      color = colWhite;
    } else if (fireEnergy > 0.64) {
      color = colYellow;
    } else if (fireEnergy > 0.45) {
      color = colOrange;
    } else if (fireEnergy > 0.31) {
      color = colCrimson;
    }

    // 外围烟云细腻手绘黑墨边缘轮廓
    if (fresnel > 0.73) {
      color = fireEnergy > 0.48 ? colCrimson : colInk;
    }
  }

  // 破洞溶解边缘硬切一圈炽橙火星或焦墨细边
  float holeEdge = smoothstep(uDissolve, uDissolve + 0.05, dissolveMask);
  if (holeEdge < 0.45 && uDissolve > 0.02) {
    color = uHeat > 0.36 ? colOrange : colInk;
  }

  gl_FragColor = vec4(color, 1.0);
}
`,ms=`
uniform float uTime;
uniform float uSeed;
varying vec2 vUv;

void main() {
  vUv = uv;
  vec3 pos = position;
  // 向上攀升时呈优雅 S 形卷曲飘散，底部收细贴近肩颈，中上段轻盈舒展
  float sway = sin(uv.y * 5.8 - uTime * 1.95 + uSeed * 4.3) * 0.085 * pow(uv.y, 1.15);
  float sway2 = cos(uv.y * 9.4 - uTime * 2.8 + uSeed * 2.1) * 0.024 * uv.y;
  float widthScale = mix(0.28, 1.35, pow(uv.y, 0.92));
  pos.x = pos.x * widthScale + sway + sway2;
  pos.z += sin(uv.y * 4.5 - uTime * 1.6 + uSeed * 3.3) * 0.03 * uv.y;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`,hs=`
${ds}
precision highp float;
uniform float uTime;
uniform float uSeed;
uniform float uOpacity;
varying vec2 vUv;

void main() {
  // 域扭曲卷烟纹理：丝滑轻柔的细烟缕，无硬切块或灰色柱状感
  vec3 flow = vec3(vUv.x * 2.2 + uSeed * 3.1, vUv.y * 3.2 - uTime * 0.85, uSeed * 1.7);
  float warp = snoise(flow * 0.85) * 0.42;
  float n1 = snoise(flow + vec3(warp, warp * 0.55, 0.0)) * 0.5 + 0.5;
  float n2 = snoise(flow * 2.15 + vec3(1.4, -uTime * 0.45, 2.2)) * 0.5 + 0.5;
  float curl = n1 * 0.65 + n2 * 0.35;

  // 纤细的高斯中心脊 + 柔和的底端起烟、顶端淡出
  float cx = abs(vUv.x * 2.0 - 1.0);
  float spine = exp(-cx * cx * 4.8);
  float vertFade = smoothstep(0.0, 0.22, vUv.y) * (1.0 - smoothstep(0.45, 1.0, vUv.y));
  float density = spine * vertFade * smoothstep(0.24, 0.82, curl);

  float alpha = density * 0.30 * uOpacity;
  if (alpha < 0.008) discard;

  // 极底部带一丝暗红焦烟余温，中上段淡雅炭灰烟气
  vec3 baseWarm = vec3(0.42, 0.16, 0.11);
  vec3 upperSmoke = mix(vec3(0.26, 0.21, 0.22), vec3(0.11, 0.08, 0.09), smoothstep(0.25, 0.72, density));
  vec3 col = mix(baseWarm, upperSmoke, smoothstep(0.04, 0.34, vUv.y));

  gl_FragColor = vec4(col, alpha);
}
`,gs=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,_s=`
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform float uIntensity;
uniform float uCharge;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;

  float rot = 0.08 + uTime * (0.35 + uCharge * 1.15);
  float c = cos(rot);
  float s = sin(rot);
  vec2 rp = mat2(c, -s, s, c) * p;

  float taperX = max(0.008, (0.068 + uCharge * 0.032) * pow(max(0.0, 1.0 - abs(rp.x)), 1.5));
  float taperY = max(0.008, (0.068 + uCharge * 0.032) * pow(max(0.0, 1.0 - abs(rp.y)), 1.5));
  float rayH = 1.0 - smoothstep(0.0, taperX, abs(rp.y));
  float rayV = 1.0 - smoothstep(0.0, taperY, abs(rp.x));
  float mainCross = max(
    rayH * (1.0 - smoothstep(0.55, 1.0, abs(rp.x))),
    rayV * (1.0 - smoothstep(0.55, 1.0, abs(rp.y)))
  );

  vec2 dp = mat2(0.7071, -0.7071, 0.7071, 0.7071) * rp;
  float diag = max(
    (1.0 - smoothstep(0.0, 0.038 * max(0.0, 1.0 - abs(dp.x) * 1.6), abs(dp.y))) * (1.0 - smoothstep(0.25, 0.62, abs(dp.x))),
    (1.0 - smoothstep(0.0, 0.038 * max(0.0, 1.0 - abs(dp.y) * 1.6), abs(dp.x))) * (1.0 - smoothstep(0.25, 0.62, abs(dp.y)))
  );

  float core = 1.0 - smoothstep(0.04, 0.22 + uCharge * 0.08, r);

  float ringR = mix(0.82, 0.18, fract(uCharge * 1.8));
  float ring = uCharge > 0.08
    ? (1.0 - smoothstep(0.015, 0.038, abs(r - ringR))) * uCharge * 0.9
    : 0.0;

  float shape = clamp(max(max(core, mainCross), max(diag * 0.75, ring)), 0.0, 1.0);
  float alpha = smoothstep(0.10, 0.30, shape);
  if (alpha < 0.04) discard;

  vec3 outerCol = mix(vec3(1.0, 0.68, 0.14), vec3(1.0, 0.12, 0.0), uCharge);
  vec3 midCol   = mix(vec3(1.0, 0.92, 0.58), vec3(1.0, 0.64, 0.04), uCharge);
  vec3 col = shape > 0.70 ? vec3(1.0, 1.0, 0.98) : (shape > 0.38 ? midCol : outerCol);

  gl_FragColor = vec4(col, alpha * uIntensity);
}
`,vs=`
precision highp float;
varying vec2 vUv;
uniform float uProgress;
uniform float uSeed;

float hash(float n) { return fract(sin(n) * 43758.5453123); }
float noise1(float x) {
  float i = floor(x);
  float f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(hash(i), hash(i + 1.0), f);
}

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  float a = atan(p.y, p.x);

  float microJagged = (noise1(a * 9.0 + uSeed * 5.0) - 0.5) * 0.009;
  float gap = noise1(a * 4.5 + uSeed * 11.0 + uProgress * 1.8);
  if (uProgress > 0.45 && gap < (uProgress - 0.45) * 1.45) discard;

  float rMain = mix(0.16, 0.96, uProgress) + microJagged;
  float tMain = mix(0.032, 0.005, uProgress);
  float dMain = abs(r - rMain);

  float rEcho = max(0.08, rMain - mix(0.085, 0.05, uProgress));
  float tEcho = mix(0.013, 0.003, uProgress);
  float dEcho = abs(r - rEcho);

  bool inMain = dMain <= tMain;
  bool inEcho = dEcho <= tEcho && uProgress < 0.75;
  if ((!inMain && !inEcho) || uProgress >= 0.99) discard;

  vec3 col = inMain
    ? mix(vec3(1.0, 0.99, 0.93), vec3(1.0, 0.76, 0.38), smoothstep(0.25, 0.85, uProgress))
    : vec3(1.0, 0.95, 0.82);
  float alpha = (inMain ? 0.92 : 0.55) * (1.0 - smoothstep(0.68, 1.0, uProgress));
  gl_FragColor = vec4(col, alpha);
}
`,ys=`
precision highp float;
varying vec2 vUv;
uniform float uIntensity;

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  if (r > 1.0) discard;
  float glow = pow(1.0 - r, 2.5);
  vec3 col = mix(vec3(1.0, 0.38, 0.08), vec3(1.0, 0.97, 0.84), pow(1.0 - r, 1.6));
  gl_FragColor = vec4(col, glow * uIntensity);
}
`;function $(e){let t=Math.sin(e*91.3458+47.23)*43758.5453;return t-Math.floor(t)}function bs(e,t=5.8){let n=Math.min(1,Math.max(0,e));return(1-Math.exp(-t*n))/(1-Math.exp(-t))}var xs=44,Ss=5,Cs=12,ws=24,Ts=88,Es=new M(0,1.36,2.62),Ds=new M(0,1.32,0);function Os({signal:e}){let{camera:t}=Ge(),n=(0,z.useRef)(null),r=(0,z.useRef)(null),i=(0,z.useRef)(null),a=(0,z.useRef)(null),o=(0,z.useRef)(null),s=(0,z.useRef)(null),c=(0,z.useRef)(null),l=(0,z.useRef)(null),u=(0,z.useRef)(null),d=(0,z.useRef)(null),f=(0,z.useRef)([]),p=(0,z.useRef)([]),{clouds:m,wisps:h,spears:g,trails:ee,particles:ne,cloudGeo:v,cloudMaterials:y,wispGeo:b,wispMaterials:x,starMat:S,glowMat:C,shock1Mat:re,shock2Mat:w,spearGeo:T,spearMat:D,trailGeo:O,trailMat:k,headGeo:ae,headMat:j,particleGeo:oe,particleMat:se}=(0,z.useMemo)(()=>{let e=[];for(let t=0;t<xs;t++){let n=t<10?`core`:t<28?`billow`:`blackSmoke`;if(n===`core`){let r=t/10*Math.PI*2+$(t*3.1)*.4,i=new M(Math.cos(r)*1.15,Math.sin(r)*.92+.08,($(t*5.7)-.5)*.42).normalize();e.push({originOffset:new M(($(t*2.1)-.5)*.16,($(t*4.3)-.45)*.34,($(t*6.7)-.5)*.08),dir:i,maxRadius:.3+$(t*7.1)*.3,startOffset:.02,maxScale:.14+$(t*9.3)*.09,delay:$(t*2.3)*.045,life:1.55+$(t*11.7)*.48,seed:t*1.61+.4,buoyancy:.22+$(t*13.1)*.16,rollSpeed:1.45+$(t*15.3)*.65,smokeBias:.12+$(t*8.9)*.14,layer:n})}else if(n===`billow`){let r=(t-10)/18*Math.PI*2+$(t*4.3)*.28,i=new M(Math.cos(r)*1.24,Math.sin(r)*.94+.1,($(t*6.9)-.58)*.36-.06).normalize();e.push({originOffset:new M(Math.cos(r)*.08,Math.sin(r)*.16-.04,-.04),dir:i,maxRadius:.44+$(t*8.3)*.48,startOffset:.06,maxScale:.16+$(t*12.1)*.11,delay:.04+$(t*3.7)*.14,life:2.65+$(t*17.9)*.95,seed:t*2.37+2.1,buoyancy:.34+$(t*19.3)*.26,rollSpeed:1.15+$(t*21.1)*.65,smokeBias:.64+$(t*9.7)*.18,layer:n})}else{let r=(t-28)/16*Math.PI*2+.22+$(t*5.1)*.28,i=new M(Math.cos(r)*1.35,Math.sin(r)*.85+.22,($(t*7.9)-.62)*.34-.14).normalize();e.push({originOffset:new M(Math.cos(r)*.1,Math.sin(r)*.14,-.1),dir:i,maxRadius:.64+$(t*10.7)*.58,startOffset:.1,maxScale:.19+$(t*14.3)*.12,delay:.1+$(t*5.9)*.22,life:3.25+$(t*23.7)*1.05,seed:t*3.19+5.4,buoyancy:.48+$(t*25.1)*.28,rollSpeed:.9+$(t*27.7)*.5,smokeBias:.92+$(t*11.3)*.08,layer:n})}}let t=[{offset:new M(-.075,.13,-.04),width:.12,height:.58,seed:1.1,speed:1.02,tiltZ:.14},{offset:new M(-.19,.03,-.1),width:.16,height:.72,seed:2.7,speed:.85,tiltZ:.22},{offset:new M(.18,.04,-.1),width:.15,height:.68,seed:4.3,speed:.9,tiltZ:-.19},{offset:new M(-.28,-.09,-.16),width:.19,height:.8,seed:6.1,speed:.74,tiltZ:.26},{offset:new M(.25,-.07,-.16),width:.18,height:.76,seed:8.5,speed:.78,tiltZ:-.23}],n=[];for(let e=0;e<Cs;e++){let t=e/Cs*Math.PI*2+$(e*6.1)*.3,r=new M(Math.cos(t)*1.15,Math.sin(t)*.95+.08,($(e*9.7)-.55)*.36).normalize();n.push({dir:r,maxLength:.48+$(e*13.3)*.44,width:.044+$(e*17.1)*.036,delay:$(e*3.9)*.06,life:.4+$(e*11.9)*.24})}let r=[];for(let e=0;e<ws;e++){let t=e/ws*Math.PI*2+$(e*11.3)*.32,n=($(e*15.7)-.35)*1.25,i=new M(Math.cos(t)*Math.cos(n)*1.22,Math.sin(n)*.96+.16,Math.sin(t)*Math.cos(n)*.45-.05).normalize();r.push({dir:i,speed:2.3+$(e*19.1)*2.2,drag:2.35+$(e*23.3)*1.05,gravity:.72+$(e*29.7)*.45,trailLen:.24+$(e*31.3)*.26,width:.014+$(e*37.1)*.013,delay:$(e*7.9)*.14,life:.95+$(e*41.3)*.85})}let i=[];for(let e=0;e<Ts;e++){let t=e>=58,n=$(e*17.3+4)*Math.PI*2,r=($(e*29.1+7)-.42)*Math.PI*.92,a=new M(Math.cos(n)*Math.cos(r)*1.18,Math.sin(r),Math.sin(n)*Math.cos(r)*.55).normalize();i.push({dir:a,speed:t?.16+$(e*13.7)*.14:1.45+$(e*19.3)*2.85,size:t?.009+$(e*23.1)*.009:.013+$(e*23.7)*.02,delay:t?$(e*31.9)*3.5:$(e*13.1)*.16,life:t?2.6+$(e*37.3)*1.6:.85+$(e*37.3)*1.4,swirl:($(e*43.1)-.5)*2.2,isEmber:t,seed:e*1.91+.7})}let a=new te(1,4),o=e.map(e=>new A({vertexShader:fs,fragmentShader:ps,uniforms:{uSteppedTime:{value:0},uRollTime:{value:0},uSeed:{value:e.seed},uNoiseAmp:{value:.28},uHeat:{value:1},uSmokeBias:{value:e.smokeBias},uDissolve:{value:0},uBlastOrigin:{value:new M(0,1.24,0)}},side:2})),s=new ie(1,1,4,24);s.translate(0,.5,0);let c=t.map(e=>new A({vertexShader:ms,fragmentShader:hs,uniforms:{uTime:{value:0},uSeed:{value:e.seed},uOpacity:{value:0}},transparent:!0,depthWrite:!1,side:2})),l=new A({vertexShader:gs,fragmentShader:_s,uniforms:{uTime:{value:0},uIntensity:{value:0},uCharge:{value:0}},transparent:!0,depthTest:!1,depthWrite:!1,blending:2}),u=new A({vertexShader:gs,fragmentShader:ys,uniforms:{uIntensity:{value:0}},transparent:!0,depthWrite:!1,blending:2}),d=new A({vertexShader:gs,fragmentShader:vs,uniforms:{uProgress:{value:1},uSeed:{value:1.3}},transparent:!0,side:2,depthWrite:!1}),f=new A({vertexShader:gs,fragmentShader:vs,uniforms:{uProgress:{value:1},uSeed:{value:4.9}},transparent:!0,side:2,depthWrite:!1}),p=new ue(.5,1,5);p.translate(0,.5,0);let m=new I({color:`#ffffff`,toneMapped:!1}),h=new ue(.5,1,6);return h.translate(0,-.5,0),{clouds:e,wisps:t,spears:n,trails:r,particles:i,cloudGeo:a,cloudMaterials:o,wispGeo:s,wispMaterials:c,starMat:l,glowMat:u,shock1Mat:d,shock2Mat:f,spearGeo:p,spearMat:m,trailGeo:h,trailMat:new I({color:`#ffffff`,toneMapped:!1}),headGeo:new ge(.5,1),headMat:new I({color:`#ffffff`,toneMapped:!1}),particleGeo:new ge(.5,0),particleMat:new I({color:`#ffffff`,toneMapped:!1})}},[]);(0,z.useEffect)(()=>()=>{v.dispose(),y.forEach(e=>e.dispose()),b.dispose(),x.forEach(e=>e.dispose()),S.dispose(),C.dispose(),re.dispose(),w.dispose(),T.dispose(),D.dispose(),O.dispose(),k.dispose(),ae.dispose(),j.dispose(),oe.dispose(),se.dispose()},[v,y,b,x,S,C,re,w,T,D,O,k,ae,j,oe,se]);let N=(0,z.useRef)({lastSeq:0,blastTime:-1,blastBodyOrigin:new M(0,1.24,0),blastPinOrigin:new M(-.05,1.38,.045),hoverGlint:0,wispOpacity:0,camZoom:0,shakeTime:0,aftermathClock:0,dummy:new Fe,upVec:new M(0,1,0),tmpVel:new M,tmpQuat:new E,tmpColor:new _,tmpLook:new M});return We((_,te)=>{let v=Math.min(te,.05),y=e.current,b=N.current;if(y.detonationSeq!==b.lastSeq&&(b.lastSeq=y.detonationSeq,b.blastTime=0,b.shakeTime=1,b.blastBodyOrigin.copy(y.bodyCenterPos),b.blastPinOrigin.copy(y.chokerPos)),b.blastTime>=0&&(b.blastTime+=v,b.blastTime>5&&(b.blastTime=-1)),y.blasted&&(b.aftermathClock+=v),b.hoverGlint=P.lerp(b.hoverGlint,y.chokerHovered&&y.chargeProgress===0?1:0,1-Math.exp(-v*12)),n.current){let e=y.chargeProgress,r=b.blastTime>=0&&b.blastTime<.24?1-b.blastTime/.24:0,i=Math.max(b.hoverGlint*.82,e*1.25,r*1.35);if(i>.01){n.current.visible=!0,n.current.position.copy(y.chokerPos),n.current.position.z+=.032,n.current.quaternion.copy(t.quaternion);let a=1+Math.sin(_.clock.elapsedTime*22)*.15,o=r>0?.65+r*.95:e>0?(.14+e**1.25*.62)*a:.14*(.9+Math.sin(_.clock.elapsedTime*6)*.12);n.current.scale.setScalar(o);let s=n.current.material;s.uniforms.uTime.value=_.clock.elapsedTime,s.uniforms.uIntensity.value=Math.min(1,i),s.uniforms.uCharge.value=Math.max(e,r)}else n.current.visible=!1}let x=b.blastTime;if(r.current){if(x>=0&&x<.95){let e=x/.95;r.current.visible=!0,r.current.position.copy(b.blastBodyOrigin),r.current.position.z+=.14,r.current.quaternion.copy(t.quaternion),r.current.scale.setScalar(.75+bs(e,5.2)*1.55),r.current.material.uniforms.uIntensity.value=(1-e)**2.1*.62}else r.current.visible=!1}let S=x>=0?Math.floor(x*15)/15:0;for(let e=0;e<xs;e++){let t=f.current[e];if(!t)continue;let n=m[e],r=t.material;if(x<0){t.visible=!1;continue}let i=x-n.delay;if(i<=0||i>=n.life){t.visible=!1;continue}let a=i/n.life,o=bs(a,n.layer===`core`?6.8:5),s=n.startOffset+n.maxRadius*o;t.visible=!0,t.position.set(b.blastBodyOrigin.x+n.originOffset.x+n.dir.x*s,b.blastBodyOrigin.y+n.originOffset.y+n.dir.y*s+n.buoyancy*a**1.38,b.blastBodyOrigin.z+n.originOffset.z+n.dir.z*s);let c=Math.sin(Math.min(1,a*4.2)*Math.PI*.5),l=1+a**.72*.34;t.scale.setScalar(Math.max(.001,n.maxScale*c*l));let u=a**.76*n.rollSpeed*1.35;t.rotation.set(n.seed+u*(n.dir.y>=0?-1:1),n.seed*1.3+u*.4,-n.dir.x*u);let d=n.layer===`core`?Math.max(0,1.05-a**.78*1.35):n.layer===`billow`?Math.max(0,.78-a**.7*1.15):Math.max(0,.56-a**.68*.98),p=P.smoothstep(a,n.layer===`core`?.28:.46,.99);r.uniforms.uSteppedTime.value=S,r.uniforms.uRollTime.value=S*n.rollSpeed,r.uniforms.uHeat.value=d,r.uniforms.uDissolve.value=p,r.uniforms.uBlastOrigin.value.copy(b.blastBodyOrigin)}let C=y.blasted&&!y.reducedMotion&&(x<0||x>1.2);b.wispOpacity=P.lerp(b.wispOpacity,+!!C,1-Math.exp(-v*2.2));for(let e=0;e<Ss;e++){let t=p.current[e];if(!t)continue;if(b.wispOpacity<.01){t.visible=!1;continue}let n=h[e];t.visible=!0,t.position.set(y.bodyCenterPos.x+n.offset.x,y.bodyCenterPos.y+n.offset.y,y.bodyCenterPos.z+n.offset.z),t.rotation.set(0,0,n.tiltZ),t.scale.set(n.width,n.height,1);let r=t.material;r.uniforms.uTime.value=b.aftermathClock*n.speed,r.uniforms.uOpacity.value=b.wispOpacity}if(o.current){if(x>=0&&x<.72){o.current.visible=!0;for(let e=0;e<Cs;e++){let t=g[e],n=x-t.delay;if(n<=0||n>=t.life){b.dummy.scale.setScalar(0),b.dummy.updateMatrix(),o.current.setMatrixAt(e,b.dummy.matrix);continue}let r=n/t.life,i=bs(r,8.2),a=(1-r)**1.15;b.dummy.position.set(b.blastBodyOrigin.x+t.dir.x*(.14+i*.24),b.blastBodyOrigin.y+t.dir.y*(.14+i*.24),b.blastBodyOrigin.z+t.dir.z*(.14+i*.24)-.05),b.tmpQuat.setFromUnitVectors(b.upVec,t.dir),b.dummy.quaternion.copy(b.tmpQuat),b.dummy.scale.set(t.width*a,t.maxLength*i,t.width*a),b.dummy.updateMatrix(),o.current.setMatrixAt(e,b.dummy.matrix),b.tmpColor.set(r<.5?`#fffdf0`:`#ffab4c`),o.current.setColorAt(e,b.tmpColor)}o.current.instanceMatrix.needsUpdate=!0,o.current.instanceColor&&(o.current.instanceColor.needsUpdate=!0)}else o.current.visible=!1}if(i.current){if(x>=0&&x<.65){let e=bs(x/.65,5.8);i.current.visible=!0,i.current.position.copy(b.blastBodyOrigin),i.current.rotation.set(Math.PI*.43,.07,-.05),i.current.scale.setScalar(.32+e*2.45),i.current.material.uniforms.uProgress.value=e}else i.current.visible=!1}if(a.current){let e=x-.07;if(e>=0&&e<.72){let n=bs(e/.72,5.4);a.current.visible=!0,a.current.position.copy(b.blastBodyOrigin),a.current.position.z+=.04,a.current.quaternion.copy(t.quaternion),a.current.scale.setScalar(.28+n*2.25),a.current.material.uniforms.uProgress.value=n}else a.current.visible=!1}if(s.current&&c.current){if(x>=0&&x<2){s.current.visible=!0,c.current.visible=!0;for(let e=0;e<ws;e++){let t=ee[e],n=x-t.delay;if(n<=0||n>=t.life){b.dummy.scale.setScalar(0),b.dummy.updateMatrix(),s.current.setMatrixAt(e,b.dummy.matrix),c.current.setMatrixAt(e,b.dummy.matrix);continue}let r=n/t.life,i=t.speed/t.drag*(1-Math.exp(-t.drag*n)),a=b.blastBodyOrigin.x+t.dir.x*i,o=b.blastBodyOrigin.y+t.dir.y*i-.5*t.gravity*n*n,l=b.blastBodyOrigin.z+t.dir.z*i,u=Math.exp(-t.drag*n);b.tmpVel.set(t.dir.x*t.speed*u,t.dir.y*t.speed*u-t.gravity*n,t.dir.z*t.speed*u).normalize(),b.tmpQuat.setFromUnitVectors(b.upVec,b.tmpVel);let d=(1-r)**1.15;b.dummy.position.set(a,o,l),b.dummy.quaternion.copy(b.tmpQuat),b.dummy.scale.set(t.width*(.65+r*.85)*d,t.trailLen*(.35+u*.85)*d,t.width*(.65+r*.85)*d),b.dummy.updateMatrix(),s.current.setMatrixAt(e,b.dummy.matrix),b.tmpColor.set(r<.25?`#7a2210`:`#241110`),s.current.setColorAt(e,b.tmpColor),b.dummy.scale.set(t.width*1.25*d,t.width*2.8*d,t.width*1.25*d),b.dummy.updateMatrix(),c.current.setMatrixAt(e,b.dummy.matrix),b.tmpColor.set(r<.45?`#fff8b8`:`#ff6b14`),c.current.setColorAt(e,b.tmpColor)}s.current.instanceMatrix.needsUpdate=!0,c.current.instanceMatrix.needsUpdate=!0,s.current.instanceColor&&(s.current.instanceColor.needsUpdate=!0),c.current.instanceColor&&(c.current.instanceColor.needsUpdate=!0)}else s.current.visible=!1,c.current.visible=!1}if(l.current){let e=x>=0||y.blasted||y.chargeProgress>.25;if(l.current.visible=e,e){for(let e=0;e<Ts;e++){let t=ne[e];if(t.isEmber){if(!y.blasted||y.reducedMotion){b.dummy.scale.setScalar(0),b.dummy.updateMatrix(),l.current.setMatrixAt(e,b.dummy.matrix);continue}let n=(b.aftermathClock+t.delay)%t.life/t.life,r=Math.sin(b.aftermathClock*2.1+t.seed)*.08,i=($(t.seed*3.1)-.5)*1.15,a=($(t.seed*5.3)-.5)*.45;b.dummy.position.set(y.bodyCenterPos.x+i+r,y.bodyCenterPos.y-.28+n*1.18,y.bodyCenterPos.z+a),b.dummy.rotation.set(b.aftermathClock*2,t.seed,b.aftermathClock*1.5);let o=.65+.35*Math.sin(b.aftermathClock*14+t.seed*7),s=Math.sin(n*Math.PI);b.dummy.scale.setScalar(t.size*s*o),b.dummy.updateMatrix(),l.current.setMatrixAt(e,b.dummy.matrix),b.tmpColor.set(n<.4?`#ffca44`:`#ff4612`),l.current.setColorAt(e,b.tmpColor);continue}if(x<0&&y.chargeProgress>.25&&e<16){let n=(_.clock.elapsedTime*2.4+t.delay*5)%1,r=n*.22*y.chargeProgress;b.dummy.position.set(y.chokerPos.x+t.dir.x*r,y.chokerPos.y+t.dir.y*r-n*n*.06,y.chokerPos.z+.03+t.dir.z*r*.4),b.dummy.rotation.set(0,0,n*6),b.dummy.scale.setScalar(t.size*.72*(1-n)),b.dummy.updateMatrix(),l.current.setMatrixAt(e,b.dummy.matrix),b.tmpColor.set(n<.4?`#ffffff`:`#ff7b14`),l.current.setColorAt(e,b.tmpColor);continue}if(x<0){b.dummy.scale.setScalar(0),b.dummy.updateMatrix(),l.current.setMatrixAt(e,b.dummy.matrix);continue}let n=x-t.delay;if(n<=0||n>=t.life){b.dummy.scale.setScalar(0),b.dummy.updateMatrix(),l.current.setMatrixAt(e,b.dummy.matrix);continue}let r=n/t.life,i=t.speed*(1-Math.exp(-r*4.4))*.34,a=Math.sin(r*6+t.seed)*.06*t.swirl*r,o=r**1.4*.24;b.dummy.position.set(b.blastBodyOrigin.x+t.dir.x*i+a,b.blastBodyOrigin.y+t.dir.y*i+o,b.blastBodyOrigin.z+t.dir.z*i),b.tmpQuat.setFromUnitVectors(b.upVec,t.dir),b.dummy.quaternion.copy(b.tmpQuat);let s=(1-r)**.85;b.dummy.scale.set(t.size*s,t.size*(2.5-r*1.3)*s,t.size*s),b.dummy.updateMatrix(),l.current.setMatrixAt(e,b.dummy.matrix),r<.24?b.tmpColor.set(`#fffdf0`):r<.62?b.tmpColor.set(`#ff8e1c`):b.tmpColor.set(`#ff320a`),l.current.setColorAt(e,b.tmpColor)}l.current.instanceMatrix.needsUpdate=!0,l.current.instanceColor&&(l.current.instanceColor.needsUpdate=!0)}}if(u.current){if(u.current.position.set(b.blastPinOrigin.x,b.blastPinOrigin.y+.14,b.blastPinOrigin.z+.42),x>=0&&x<.95){let e=(1-x/.95)**2.2;u.current.intensity=9.5*e}else y.chargeProgress>0?u.current.intensity=y.chargeProgress*3:u.current.intensity=0}if(d.current){let e=x>=0&&x<1.6?2.4:y.blasted?1.55:0;d.current.intensity=P.lerp(d.current.intensity,e,1-Math.exp(-v*5))}if(!y.reducedMotion){let e=y.chargeProgress>0?y.chargeProgress*.28:0;b.camZoom=P.lerp(b.camZoom,e,1-Math.exp(-v*4.8));let n=0,r=0,i=0;if(b.shakeTime>0){b.shakeTime=Math.max(0,b.shakeTime-v);let e=(b.shakeTime/1)**2.2,t=_.clock.elapsedTime*52;n=Math.sin(t*1.13)*.08*e,r=Math.cos(t*1.47)*.068*e,i=.24*e}else if(y.chargeProgress>.3){let e=(y.chargeProgress-.3)*.01;n=Math.sin(_.clock.elapsedTime*48)*e,r=Math.cos(_.clock.elapsedTime*57)*e}t.position.set(Es.x+n-b.camZoom*.14,Es.y+r+b.camZoom*.08,Es.z-b.camZoom+i),b.tmpLook.set(Ds.x-b.camZoom*.12,Ds.y+b.camZoom*.11,Ds.z),t.lookAt(b.tmpLook)}}),(0,Q.jsxs)(`group`,{children:[(0,Q.jsxs)(`mesh`,{ref:n,visible:!1,renderOrder:24,children:[(0,Q.jsx)(`planeGeometry`,{args:[1,1]}),(0,Q.jsx)(`primitive`,{object:S,attach:`material`})]}),(0,Q.jsxs)(`mesh`,{ref:r,visible:!1,renderOrder:21,children:[(0,Q.jsx)(`planeGeometry`,{args:[1,1]}),(0,Q.jsx)(`primitive`,{object:C,attach:`material`})]}),m.map((e,t)=>(0,Q.jsx)(`mesh`,{ref:e=>{f.current[t]=e},geometry:v,material:y[t],visible:!1,renderOrder:t<10?14:12},t)),h.map((e,t)=>(0,Q.jsx)(`mesh`,{ref:e=>{p.current[t]=e},geometry:b,material:x[t],visible:!1,renderOrder:8},t)),(0,Q.jsx)(`instancedMesh`,{ref:o,args:[T,D,Cs],visible:!1,frustumCulled:!1,renderOrder:11}),(0,Q.jsxs)(`mesh`,{ref:i,visible:!1,renderOrder:15,children:[(0,Q.jsx)(`planeGeometry`,{args:[1,1]}),(0,Q.jsx)(`primitive`,{object:re,attach:`material`})]}),(0,Q.jsxs)(`mesh`,{ref:a,visible:!1,renderOrder:16,children:[(0,Q.jsx)(`planeGeometry`,{args:[1,1]}),(0,Q.jsx)(`primitive`,{object:w,attach:`material`})]}),(0,Q.jsx)(`instancedMesh`,{ref:s,args:[O,k,ws],visible:!1,frustumCulled:!1,renderOrder:17}),(0,Q.jsx)(`instancedMesh`,{ref:c,args:[ae,j,ws],visible:!1,frustumCulled:!1,renderOrder:18}),(0,Q.jsx)(`instancedMesh`,{ref:l,args:[oe,se,Ts],visible:!1,frustumCulled:!1,renderOrder:19}),(0,Q.jsx)(`pointLight`,{ref:u,color:`#ff6a1c`,intensity:0,distance:4.5,decay:2}),(0,Q.jsx)(`directionalLight`,{ref:d,position:[-.8,2.2,-2.6],color:`#ff4214`,intensity:0})]})}var ks=r();function As({phase:e}){return e===`idle`||typeof document>`u`?null:(0,ks.createPortal)((0,Q.jsxs)(`div`,{className:`blast-impact blast-impact--${e}`,"aria-hidden":`true`,children:[(0,Q.jsx)(`div`,{className:`blast-impact__rays`}),(0,Q.jsx)(`div`,{className:`blast-impact__ring`}),(0,Q.jsx)(`div`,{className:`blast-impact__core`})]}),document.body)}var js=`button, a, input, textarea, select, label, [role="button"], .site-nav, .home-page__like, .home-glass, .home-ff, .comment-island, .comment-detail, .comment-capsule, .backdrop-switcher`;function Ms(e){return document.documentElement.dataset.rezeBlast===`blasted`||!(e instanceof Element)?!1:!!e.closest(js)}var Ns=class extends z.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}render(){return this.state.failed?(0,Q.jsx)(`div`,{className:`vrm-stage__message`,children:`3D 角色加载失败，请检查模型文件与浏览器 WebGL 支持。`}):this.props.children}};function Ps({onReady:e}){let[t,n]=(0,z.useState)(!1),[r,i]=(0,z.useState)(!1),[a,o]=(0,z.useState)(`idle`),s=(0,z.useRef)({x:0,y:0,canHit:!1,reducedMotion:!1,clickSeq:0,clickX:0,clickY:0}),c=(0,z.useRef)({detonationSeq:0,chargeProgress:0,chokerHovered:!1,blasted:!1,chokerPos:new M(-.048,1.38,.044),bodyCenterPos:new M(0,1.24,0),reducedMotion:!1}),l=(0,z.useRef)([]),u=(0,z.useRef)(e);(0,z.useEffect)(()=>{u.current=e},[e]);let d=(0,z.useRef)(!1),f=()=>{d.current||(d.current=!0,u.current?.())},p=(0,z.useCallback)(()=>{for(let e of l.current)window.clearTimeout(e);l.current=[]},[]),m=(0,z.useCallback)((e,t,n,r)=>{c.current.chokerPos.copy(e),c.current.bodyCenterPos.copy(t),c.current.chargeProgress=n,c.current.chokerHovered=r},[]),h=(0,z.useCallback)(()=>{c.current.detonationSeq+=1,c.current.blasted=!0,c.current.chargeProgress=0,i(!0),p(),o(`black-cut`),l.current.push(window.setTimeout(()=>{o(`white-flash`),document.documentElement.dataset.rezeBlast=`blasted`},65),window.setTimeout(()=>{o(`crimson-fade`)},145),window.setTimeout(()=>{o(`idle`)},365))},[p]);return(0,z.useEffect)(()=>()=>{p(),delete document.documentElement.dataset.rezeBlast},[p]),(0,z.useEffect)(()=>{let e=window.setTimeout(()=>{d.current||(d.current=!0,u.current?.())},1e4);return()=>window.clearTimeout(e)},[]),(0,z.useEffect)(()=>{let e=window.matchMedia(`(prefers-reduced-motion: reduce)`),t=()=>{s.current.x=0,s.current.y=0,s.current.canHit=!1},n=()=>{s.current.reducedMotion=e.matches,c.current.reducedMotion=e.matches,e.matches&&t()},r=e=>{e.pointerType!==`mouse`||s.current.reducedMotion||(s.current.x=e.clientX/window.innerWidth*2-1,s.current.y=1-e.clientY/window.innerHeight*2,s.current.canHit=!Ms(e.target))},a=e=>{Ms(e.target)||(s.current.clickX=e.clientX/window.innerWidth*2-1,s.current.clickY=1-e.clientY/window.innerHeight*2,s.current.clickSeq+=1)},o=()=>{document.documentElement.dataset.rezeBlast===`blasted`&&(delete document.documentElement.dataset.rezeBlast,c.current.blasted=!1,i(!1))},l=e=>{e.key===`Escape`&&o()},u=()=>{document.documentElement.dataset.rezeBlast===`blasted`&&!c.current.chokerHovered&&o()},d=()=>{document.hidden&&t()};return n(),window.addEventListener(`pointermove`,r,{passive:!0}),window.addEventListener(`click`,a),window.addEventListener(`keydown`,l),window.addEventListener(`dblclick`,u),window.addEventListener(`blur`,t),window.addEventListener(`pointercancel`,t),document.documentElement.addEventListener(`pointerleave`,t),document.addEventListener(`visibilitychange`,d),e.addEventListener(`change`,n),()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`click`,a),window.removeEventListener(`keydown`,l),window.removeEventListener(`dblclick`,u),window.removeEventListener(`blur`,t),window.removeEventListener(`pointercancel`,t),document.documentElement.removeEventListener(`pointerleave`,t),document.removeEventListener(`visibilitychange`,d),e.removeEventListener(`change`,n),document.body.style.cursor=`auto`}},[]),(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`section`,{className:`vrm-section`,children:(0,Q.jsx)(`div`,{className:`vrm-stage`,children:t?(0,Q.jsx)(`p`,{className:`vrm-stage__message`,children:`3D 角色加载失败，请刷新重试。`}):(0,Q.jsx)(Ns,{children:(0,Q.jsxs)(Ke,{camera:{position:[0,1.36,2.62],fov:28,near:.1,far:30},dpr:[1,1.5],gl:{alpha:!0,antialias:!0,toneMapping:7,toneMappingExposure:1},onCreated:({camera:e})=>{e.lookAt(0,1.32,0)},fallback:(0,Q.jsx)(`p`,{className:`vrm-stage__message`,children:`当前浏览器无法显示 3D。`}),children:[(0,Q.jsx)(`ambientLight`,{intensity:r?.48:.65,color:r?`#fff2ea`:`#ffffff`}),(0,Q.jsx)(`hemisphereLight`,{args:[`#ffffff`,r?`#b89a8c`:`#d8e0ef`,r?.32:.42]}),(0,Q.jsx)(`directionalLight`,{position:[1.8,2.6,3.4],intensity:r?1.08:1.38,color:r?`#ffe9db`:`#fffaf5`}),(0,Q.jsx)(`directionalLight`,{position:[-2.2,2,-2],intensity:r?.85:.5,color:r?`#ff6230`:`#dcebff`}),(0,Q.jsx)(us,{pointer:s,blasted:r,onSyncBlast:m,onDetonate:h,onReady:f,onError:()=>{n(!0),f()}}),(0,Q.jsx)(Os,{signal:c})]})})})}),(0,Q.jsx)(As,{phase:a})]})}export{Ps as default};