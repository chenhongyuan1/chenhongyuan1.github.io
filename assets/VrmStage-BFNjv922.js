import{r as e}from"./rolldown-runtime-hePW80VL.js";import{n as t,t as n}from"./jsx-runtime-DE3RlOCf.js";import{$n as r,A as i,An as a,Ar as o,B as s,Bi as c,Bn as l,Cr as u,Dr as d,En as f,Fi as p,Gn as m,H as h,In as g,Jt as ee,Ka as _,Ln as v,Mn as te,Mt as y,Ot as b,Pa as x,Pr as S,Qi as C,Qn as w,Rn as T,Rr as E,S as D,T as O,Tr as ne,Ua as k,Ui as A,Un as re,Vn as j,Vt as M,W as ie,Wa as N,Wt as P,Xi as ae,Xt as oe,Y as se,Yn as F,Yt as ce,Zn as I,_r as le,a as ue,aa as de,ba as fe,br as pe,cn as me,cr as he,dn as ge,dr as _e,ea as ve,en as ye,er as L,fn as be,hr as xe,jn as Se,k as R,ki as Ce,kr as we,ln as Te,mr as Ee,qn as De,rn as Oe,s as ke,sr as Ae,un as je,ur as Me,vr as Ne,wn as Pe,wt as Fe,xr as Ie,y as Le,ya as Re,yt as ze,zr as Be}from"./three.core-D6Nk5u3W.js";import{t as Ve}from"./three.module-CdSsuJ4h.js";import{o as He}from"./index-DrTu5Fut.js";import{a as Ue,s as We,t as Ge}from"./react-three-fiber.esm-BCJujHAJ.js";var z=e(t(),1),Ke=(e,t,n)=>new Promise((r,i)=>{var a=e=>{try{s(n.next(e))}catch(e){i(e)}},o=e=>{try{s(n.throw(e))}catch(e){i(e)}},s=e=>e.done?r(e.value):Promise.resolve(e.value).then(a,o);s((n=n.apply(e,t)).next())}),B=(e,t,n)=>new Promise((r,i)=>{var a=e=>{try{s(n.next(e))}catch(e){i(e)}},o=e=>{try{s(n.throw(e))}catch(e){i(e)}},s=e=>e.done?r(e.value):Promise.resolve(e.value).then(a,o);s((n=n.apply(e,t)).next())}),qe=class extends Ne{constructor(e){super(),this.weight=0,this.isBinary=!1,this.overrideBlink=`none`,this.overrideLookAt=`none`,this.overrideMouth=`none`,this._binds=[],this.name=`VRMExpression_${e}`,this.expressionName=e,this.type=`VRMExpression`,this.visible=!1}get binds(){return this._binds}get overrideBlinkAmount(){return this.overrideBlink===`block`?+(0<this.outputWeight):this.overrideBlink===`blend`?this.outputWeight:0}get overrideLookAtAmount(){return this.overrideLookAt===`block`?+(0<this.outputWeight):this.overrideLookAt===`blend`?this.outputWeight:0}get overrideMouthAmount(){return this.overrideMouth===`block`?+(0<this.outputWeight):this.overrideMouth===`blend`?this.outputWeight:0}get outputWeight(){return this.isBinary?+(this.weight>.5):this.weight}addBind(e){this._binds.push(e)}deleteBind(e){let t=this._binds.indexOf(e);t>=0&&this._binds.splice(t,1)}applyWeight(e){let t=this.outputWeight;t*=e?.multiplier??1,this.isBinary&&t<1&&(t=0),this._binds.forEach(e=>e.applyWeight(t))}clearAppliedWeight(){this._binds.forEach(e=>e.clearAppliedWeight())}};function Je(e,t,n){let r=e.parser.json,i=r.nodes?.[t];if(i==null)return console.warn(`extractPrimitivesInternal: Attempt to use nodes[${t}] of glTF but the node doesn't exist`),null;let a=i.mesh;if(a==null)return null;let o=r.meshes?.[a];if(o==null)return console.warn(`extractPrimitivesInternal: Attempt to use meshes[${a}] of glTF but the mesh doesn't exist`),null;let s=o.primitives.length,c=[];return n.traverse(e=>{c.length<s&&e.isMesh&&c.push(e)}),c}function Ye(e,t){return B(this,null,function*(){return Je(e,t,yield e.parser.getDependency(`node`,t))})}function Xe(e){return B(this,null,function*(){let t=yield e.parser.getDependencies(`node`),n=new Map;return t.forEach((t,r)=>{let i=Je(e,r,t);i!=null&&n.set(r,i)}),n})}var Ze={Aa:`aa`,Ih:`ih`,Ou:`ou`,Ee:`ee`,Oh:`oh`,Blink:`blink`,Happy:`happy`,Angry:`angry`,Sad:`sad`,Relaxed:`relaxed`,LookUp:`lookUp`,Surprised:`surprised`,LookDown:`lookDown`,LookLeft:`lookLeft`,LookRight:`lookRight`,BlinkLeft:`blinkLeft`,BlinkRight:`blinkRight`,Neutral:`neutral`};function Qe(e){return Math.max(Math.min(e,1),0)}var $e=class e{constructor(){this.blinkExpressionNames=[`blink`,`blinkLeft`,`blinkRight`],this.lookAtExpressionNames=[`lookLeft`,`lookRight`,`lookUp`,`lookDown`],this.mouthExpressionNames=[`aa`,`ee`,`ih`,`oh`,`ou`],this._expressions=[],this._expressionMap={}}get expressions(){return this._expressions.concat()}get expressionMap(){return Object.assign({},this._expressionMap)}get presetExpressionMap(){let e={},t=new Set(Object.values(Ze));return Object.entries(this._expressionMap).forEach(([n,r])=>{t.has(n)&&(e[n]=r)}),e}get customExpressionMap(){let e={},t=new Set(Object.values(Ze));return Object.entries(this._expressionMap).forEach(([n,r])=>{t.has(n)||(e[n]=r)}),e}copy(e){return this._expressions.concat().forEach(e=>{this.unregisterExpression(e)}),e._expressions.forEach(e=>{this.registerExpression(e)}),this.blinkExpressionNames=e.blinkExpressionNames.concat(),this.lookAtExpressionNames=e.lookAtExpressionNames.concat(),this.mouthExpressionNames=e.mouthExpressionNames.concat(),this}clone(){return new e().copy(this)}getExpression(e){return this._expressionMap[e]??null}registerExpression(e){this._expressions.push(e),this._expressionMap[e.expressionName]=e}unregisterExpression(e){let t=this._expressions.indexOf(e);t===-1&&console.warn(`VRMExpressionManager: The specified expressions is not registered`),this._expressions.splice(t,1),delete this._expressionMap[e.expressionName]}getValue(e){return this.getExpression(e)?.weight??null}setValue(e,t){let n=this.getExpression(e);n&&(n.weight=Qe(t))}resetValues(){this._expressions.forEach(e=>{e.weight=0})}getExpressionTrackName(e){let t=this.getExpression(e);return t?`${t.name}.weight`:null}update(){let e=this._calculateWeightMultipliers();this._expressions.forEach(e=>{e.clearAppliedWeight()}),this._expressions.forEach(t=>{let n=1,r=t.expressionName;this.blinkExpressionNames.indexOf(r)!==-1&&(n*=e.blink),this.lookAtExpressionNames.indexOf(r)!==-1&&(n*=e.lookAt),this.mouthExpressionNames.indexOf(r)!==-1&&(n*=e.mouth),t.applyWeight({multiplier:n})})}_calculateWeightMultipliers(){let e=1,t=1,n=1;return this._expressions.forEach(r=>{e-=r.overrideBlinkAmount,t-=r.overrideLookAtAmount,n-=r.overrideMouthAmount}),e=Math.max(0,e),t=Math.max(0,t),n=Math.max(0,n),{blink:e,lookAt:t,mouth:n}}},et={Color:`color`,EmissionColor:`emissionColor`,ShadeColor:`shadeColor`,MatcapColor:`matcapColor`,RimColor:`rimColor`,OutlineColor:`outlineColor`},tt={_Color:et.Color,_EmissionColor:et.EmissionColor,_ShadeColor:et.ShadeColor,_RimColor:et.RimColor,_OutlineColor:et.OutlineColor},nt=new h,rt=class e{constructor({material:e,type:t,targetValue:n,targetAlpha:r}){this.material=e,this.type=t,this.targetValue=n,this.targetAlpha=r??1;let i=this._initColorBindState(),a=this._initAlphaBindState();this._state={color:i,alpha:a}}applyWeight(e){let{color:t,alpha:n}=this._state;if(t!=null){let{propertyName:n,deltaValue:r}=t;this.material[n]?.add(nt.copy(r).multiplyScalar(e))}if(n!=null){let{propertyName:t,deltaValue:r}=n;this.material[t]!=null&&(this.material[t]+=r*e)}}clearAppliedWeight(){let{color:e,alpha:t}=this._state;if(e!=null){let{propertyName:t,initialValue:n}=e;this.material[t]?.copy(n)}if(t!=null){let{propertyName:e,initialValue:n}=t;this.material[e]!=null&&(this.material[e]=n)}}_initColorBindState(){let{material:e,type:t,targetValue:n}=this,r=this._getPropertyNameMap()?.[t]?.[0]??null;if(r==null)return console.warn(`Tried to add a material color bind to the material ${e.name??`(no name)`}, the type ${t} but the material or the type is not supported.`),null;let i=e[r].clone();return{propertyName:r,initialValue:i,deltaValue:new h(n.r-i.r,n.g-i.g,n.b-i.b)}}_initAlphaBindState(){let{material:e,type:t,targetAlpha:n}=this,r=this._getPropertyNameMap()?.[t]?.[1]??null;if(r==null&&n!==1)return console.warn(`Tried to add a material alpha bind to the material ${e.name??`(no name)`}, the type ${t} but the material or the type does not support alpha.`),null;if(r==null)return null;let i=e[r];return{propertyName:r,initialValue:i,deltaValue:n-i}}_getPropertyNameMap(){return Object.entries(e._propertyNameMapMap).find(([e])=>this.material[e]===!0)?.[1]??null}};rt._propertyNameMapMap={isMeshStandardMaterial:{color:[`color`,`opacity`],emissionColor:[`emissive`,null]},isMeshBasicMaterial:{color:[`color`,`opacity`]},isMToonMaterial:{color:[`color`,`opacity`],emissionColor:[`emissive`,null],outlineColor:[`outlineColorFactor`,null],matcapColor:[`matcapFactor`,null],rimColor:[`parametricRimColorFactor`,null],shadeColor:[`shadeColorFactor`,null]}};var it=rt,at=class{constructor({primitives:e,index:t,weight:n}){this.primitives=e,this.index=t,this.weight=n}applyWeight(e){this.primitives.forEach(t=>{t.morphTargetInfluences?.[this.index]!=null&&(t.morphTargetInfluences[this.index]+=this.weight*e)})}clearAppliedWeight(){this.primitives.forEach(e=>{e.morphTargetInfluences?.[this.index]!=null&&(e.morphTargetInfluences[this.index]=0)})}},ot=new k,st=class e{constructor({material:t,scale:n,offset:r}){this.material=t,this.scale=n,this.offset=r;let i=Object.entries(e._propertyNamesMap).find(([e])=>t[e]===!0)?.[1];i==null?(console.warn(`Tried to add a texture transform bind to the material ${t.name??`(no name)`} but the material is not supported.`),this._properties=[]):(this._properties=[],i.forEach(e=>{let i=t[e]?.clone();if(!i)return null;t[e]=i;let a=i.offset.clone(),o=i.repeat.clone(),s=r.clone().sub(a),c=n.clone().sub(o);this._properties.push({name:e,initialOffset:a,deltaOffset:s,initialScale:o,deltaScale:c})}))}applyWeight(e){this._properties.forEach(t=>{let n=this.material[t.name];n!==void 0&&(n.offset.add(ot.copy(t.deltaOffset).multiplyScalar(e)),n.repeat.add(ot.copy(t.deltaScale).multiplyScalar(e)))})}clearAppliedWeight(){this._properties.forEach(e=>{let t=this.material[e.name];t!==void 0&&(t.offset.copy(e.initialOffset),t.repeat.copy(e.initialScale))})}};st._propertyNamesMap={isMeshStandardMaterial:[`map`,`emissiveMap`,`bumpMap`,`normalMap`,`displacementMap`,`roughnessMap`,`metalnessMap`,`alphaMap`],isMeshBasicMaterial:[`map`,`specularMap`,`alphaMap`],isMToonMaterial:[`map`,`normalMap`,`emissiveMap`,`shadeMultiplyTexture`,`rimMultiplyTexture`,`outlineWidthMultiplyTexture`,`uvAnimationMaskTexture`]};var ct=st,lt=new Set([`1.0`,`1.0-beta`]),ut=class e{get name(){return`VRMExpressionLoaderPlugin`}constructor(e){this.parser=e}afterRoot(e){return B(this,null,function*(){e.userData.vrmExpressionManager=yield this._import(e)})}_import(e){return B(this,null,function*(){return(yield this._v1Import(e))||(yield this._v0Import(e))||null})}_v1Import(e){return B(this,null,function*(){let t=this.parser.json;if(t.extensionsUsed?.indexOf(`VRMC_vrm`)===-1)return null;let n=t.extensions?.VRMC_vrm;if(!n)return null;let r=n.specVersion;if(!lt.has(r))return console.warn(`VRMExpressionLoaderPlugin: Unknown VRMC_vrm specVersion "${r}"`),null;let i=n.expressions;if(!i)return null;let a=new Set(Object.values(Ze)),o=new Map;i.preset!=null&&Object.entries(i.preset).forEach(([e,t])=>{if(t!=null){if(!a.has(e)){console.warn(`VRMExpressionLoaderPlugin: Unknown preset name "${e}" detected. Ignoring the expression`);return}o.set(e,t)}}),i.custom!=null&&Object.entries(i.custom).forEach(([e,t])=>{if(a.has(e)){console.warn(`VRMExpressionLoaderPlugin: Custom expression cannot have preset name "${e}". Ignoring the expression`);return}o.set(e,t)});let s=new $e;return yield Promise.all(Array.from(o.entries()).map(t=>B(this,[t],function*([t,n]){var r,i,a;let o=new qe(t);if(e.scene.add(o),o.isBinary=n.isBinary??!1,o.overrideBlink=n.overrideBlink??`none`,o.overrideLookAt=n.overrideLookAt??`none`,o.overrideMouth=n.overrideMouth??`none`,(r=n.morphTargetBinds)==null||r.forEach(t=>B(this,null,function*(){if(t.node===void 0||t.index===void 0)return;let r=yield Ye(e,t.node),i=t.index;if(!r.every(e=>Array.isArray(e.morphTargetInfluences)&&i<e.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${n.name} attempts to index morph #${i} but not found.`);return}o.addBind(new at({primitives:r,index:i,weight:t.weight??1}))})),n.materialColorBinds||n.textureTransformBinds){let t=[];e.scene.traverse(e=>{let n=e.material;n&&(Array.isArray(n)?t.push(...n):t.push(n))}),(i=n.materialColorBinds)==null||i.forEach(e=>B(this,null,function*(){t.filter(t=>{let n=this.parser.associations.get(t)?.materials;return e.material===n}).forEach(t=>{o.addBind(new it({material:t,type:e.type,targetValue:new h().fromArray(e.targetValue),targetAlpha:e.targetValue[3]}))})})),(a=n.textureTransformBinds)==null||a.forEach(e=>B(this,null,function*(){t.filter(t=>{let n=this.parser.associations.get(t)?.materials;return e.material===n}).forEach(t=>{o.addBind(new ct({material:t,offset:new k().fromArray(e.offset??[0,0]),scale:new k().fromArray(e.scale??[1,1])}))})}))}s.registerExpression(o)}))),s})}_v0Import(t){return B(this,null,function*(){let n=this.parser.json,r=n.extensions?.VRM;if(!r)return null;let i=r.blendShapeMaster;if(!i)return null;let a=new $e,o=i.blendShapeGroups;if(!o)return a;let s=new Set;return yield Promise.all(o.map(r=>B(this,null,function*(){let i=r.presetName,o=(i!=null&&e.v0v1PresetNameMap[i]||null)??r.name;if(o==null){console.warn(`VRMExpressionLoaderPlugin: One of custom expressions has no name. Ignoring the expression`);return}if(s.has(o)){console.warn(`VRMExpressionLoaderPlugin: An expression preset ${i} has duplicated entries. Ignoring the expression`);return}s.add(o);let c=new qe(o);t.scene.add(c),c.isBinary=r.isBinary??!1,r.binds&&r.binds.forEach(e=>B(this,null,function*(){var i;if(e.mesh===void 0||e.index===void 0)return;let a=[];if((i=n.nodes)==null||i.forEach((t,n)=>{t.mesh===e.mesh&&a.push(n)}),a.length===0){console.warn(`VRMExpressionLoaderPlugin: ${r.name} attempts to bind a morph target to the mesh #${e.mesh} but the mesh is not found or not used in the scene. Ignoring the bind.`);return}let o=e.index;yield Promise.all(a.map(n=>B(this,null,function*(){let i=yield Ye(t,n);if(!i.every(e=>Array.isArray(e.morphTargetInfluences)&&o<e.morphTargetInfluences.length)){console.warn(`VRMExpressionLoaderPlugin: ${r.name} attempts to index ${o}th morph but not found.`);return}c.addBind(new at({primitives:i,index:o,weight:.01*(e.weight??100)}))})))}));let l=r.materialValues;l&&l.length!==0&&l.forEach(e=>{if(e.materialName===void 0||e.propertyName===void 0||e.targetValue===void 0)return;let n=[];t.scene.traverse(t=>{if(t.material){let r=t.material;Array.isArray(r)?n.push(...r.filter(t=>(t.name===e.materialName||t.name===e.materialName+` (Outline)`)&&n.indexOf(t)===-1)):r.name===e.materialName&&n.indexOf(r)===-1&&n.push(r)}});let r=e.propertyName;n.forEach(t=>{if(r===`_MainTex_ST`){let n=new k(e.targetValue[0],e.targetValue[1]),r=new k(e.targetValue[2],e.targetValue[3]);r.y=1-r.y-n.y,c.addBind(new ct({material:t,scale:n,offset:r}));return}let n=tt[r];if(n){c.addBind(new it({material:t,type:n,targetValue:new h().fromArray(e.targetValue),targetAlpha:e.targetValue[3]}));return}console.warn(r+` is not supported`)})}),a.registerExpression(c)}))),a})}};ut.v0v1PresetNameMap={a:`aa`,e:`ee`,i:`ih`,o:`oh`,u:`ou`,blink:`blink`,joy:`happy`,angry:`angry`,sorrow:`sad`,fun:`relaxed`,lookup:`lookUp`,lookdown:`lookDown`,lookleft:`lookLeft`,lookright:`lookRight`,blink_l:`blinkLeft`,blink_r:`blinkRight`,neutral:`neutral`};var dt=ut,ft=class e{constructor(t,n){this._firstPersonOnlyLayer=e.DEFAULT_FIRSTPERSON_ONLY_LAYER,this._thirdPersonOnlyLayer=e.DEFAULT_THIRDPERSON_ONLY_LAYER,this._initializedLayers=!1,this.humanoid=t,this.meshAnnotations=n}copy(e){if(this.humanoid!==e.humanoid)throw Error(`VRMFirstPerson: humanoid must be same in order to copy`);return this.meshAnnotations=e.meshAnnotations.map(e=>({meshes:e.meshes.concat(),type:e.type})),this}clone(){return new e(this.humanoid,this.meshAnnotations).copy(this)}get firstPersonOnlyLayer(){return this._firstPersonOnlyLayer}get thirdPersonOnlyLayer(){return this._thirdPersonOnlyLayer}setup({firstPersonOnlyLayer:t=e.DEFAULT_FIRSTPERSON_ONLY_LAYER,thirdPersonOnlyLayer:n=e.DEFAULT_THIRDPERSON_ONLY_LAYER}={}){this._initializedLayers||=(this._firstPersonOnlyLayer=t,this._thirdPersonOnlyLayer=n,this.meshAnnotations.forEach(e=>{e.meshes.forEach(t=>{e.type===`firstPersonOnly`?(t.layers.set(this._firstPersonOnlyLayer),t.traverse(e=>e.layers.set(this._firstPersonOnlyLayer))):e.type===`thirdPersonOnly`?(t.layers.set(this._thirdPersonOnlyLayer),t.traverse(e=>e.layers.set(this._thirdPersonOnlyLayer))):e.type===`auto`&&this._createHeadlessModel(t)})}),!0)}_excludeTriangles(e,t,n,r){let i=0;if(t!=null&&t.length>0)for(let a=0;a<e.length;a+=3){let o=e[a],s=e[a+1],c=e[a+2],l=t[o],u=n[o];if(l[0]>0&&r.includes(u[0])||l[1]>0&&r.includes(u[1])||l[2]>0&&r.includes(u[2])||l[3]>0&&r.includes(u[3]))continue;let d=t[s],f=n[s];if(d[0]>0&&r.includes(f[0])||d[1]>0&&r.includes(f[1])||d[2]>0&&r.includes(f[2])||d[3]>0&&r.includes(f[3]))continue;let p=t[c],m=n[c];p[0]>0&&r.includes(m[0])||p[1]>0&&r.includes(m[1])||p[2]>0&&r.includes(m[2])||p[3]>0&&r.includes(m[3])||(e[i++]=o,e[i++]=s,e[i++]=c)}return i}_createErasedMesh(e,t){let n=new C(e.geometry.clone(),e.material);n.name=`${e.name}(erase)`,n.frustumCulled=e.frustumCulled,n.layers.set(this._firstPersonOnlyLayer);let r=n.geometry,i=r.getAttribute(`skinIndex`),a=i instanceof M?[]:i.array,o=[];for(let e=0;e<a.length;e+=4)o.push([a[e],a[e+1],a[e+2],a[e+3]]);let s=r.getAttribute(`skinWeight`),c=s instanceof M?[]:s.array,l=[];for(let e=0;e<c.length;e+=4)l.push([c[e],c[e+1],c[e+2],c[e+3]]);let u=r.getIndex();if(!u)throw Error(`The geometry doesn't have an index buffer`);let d=Array.from(u.array),f=this._excludeTriangles(d,l,o,t),p=[];for(let e=0;e<f;e++)p[e]=d[e];return r.setIndex(p),e.onBeforeRender&&(n.onBeforeRender=e.onBeforeRender),n.bind(new ae(e.skeleton.bones,e.skeleton.boneInverses),new w),n}_createHeadlessModelForSkinnedMesh(e,t){let n=[];if(t.skeleton.bones.forEach((e,t)=>{this._isEraseTarget(e)&&n.push(t)}),!n.length){t.layers.enable(this._thirdPersonOnlyLayer),t.layers.enable(this._firstPersonOnlyLayer);return}t.layers.set(this._thirdPersonOnlyLayer);let r=this._createErasedMesh(t,n);e.add(r)}_createHeadlessModel(e){if(e.type===`Group`){if(e.layers.set(this._thirdPersonOnlyLayer),this._isEraseTarget(e))e.traverse(e=>e.layers.set(this._thirdPersonOnlyLayer));else{let t=new P;t.name=`_headless_${e.name}`,t.layers.set(this._firstPersonOnlyLayer),e.parent.add(t),e.children.filter(e=>e.type===`SkinnedMesh`).forEach(e=>{let n=e;this._createHeadlessModelForSkinnedMesh(t,n)})}}else if(e.type===`SkinnedMesh`){let t=e;this._createHeadlessModelForSkinnedMesh(e.parent,t)}else this._isEraseTarget(e)&&(e.layers.set(this._thirdPersonOnlyLayer),e.traverse(e=>e.layers.set(this._thirdPersonOnlyLayer)))}_isEraseTarget(e){return e===this.humanoid.getRawBoneNode(`head`)?!0:e.parent?this._isEraseTarget(e.parent):!1}};ft.DEFAULT_FIRSTPERSON_ONLY_LAYER=9,ft.DEFAULT_THIRDPERSON_ONLY_LAYER=10;var pt=ft,mt=new Set([`1.0`,`1.0-beta`]),ht=class{get name(){return`VRMFirstPersonLoaderPlugin`}constructor(e){this.parser=e}afterRoot(e){return B(this,null,function*(){let t=e.userData.vrmHumanoid;if(t!==null){if(t===void 0)throw Error(`VRMFirstPersonLoaderPlugin: vrmHumanoid is undefined. VRMHumanoidLoaderPlugin have to be used first`);e.userData.vrmFirstPerson=yield this._import(e,t)}})}_import(e,t){return B(this,null,function*(){return t==null?null:(yield this._v1Import(e,t))||(yield this._v0Import(e,t))||null})}_v1Import(e,t){return B(this,null,function*(){let n=this.parser.json;if(n.extensionsUsed?.indexOf(`VRMC_vrm`)===-1)return null;let r=n.extensions?.VRMC_vrm;if(!r)return null;let i=r.specVersion;if(!mt.has(i))return console.warn(`VRMFirstPersonLoaderPlugin: Unknown VRMC_vrm specVersion "${i}"`),null;let a=r.firstPerson,o=[],s=yield Xe(e);return Array.from(s.entries()).forEach(([e,t])=>{let n=(a?.meshAnnotations)?.find(t=>t.node===e);o.push({meshes:t,type:n?.type??`auto`})}),new pt(t,o)})}_v0Import(e,t){return B(this,null,function*(){let n=this.parser.json,r=n.extensions?.VRM;if(!r)return null;let i=r.firstPerson;if(!i)return null;let a=[],o=yield Xe(e);return Array.from(o.entries()).forEach(([e,t])=>{let r=n.nodes[e],o=i.meshAnnotations?i.meshAnnotations.find(e=>e.mesh===r.mesh):void 0;a.push({meshes:t,type:this._convertV0FlagToV1Type(o?.firstPersonFlag)})}),new pt(t,a)})}_convertV0FlagToV1Type(e){return e===`FirstPersonOnly`?`firstPersonOnly`:e===`ThirdPersonOnly`?`thirdPersonOnly`:e===`Both`?`both`:`auto`}},gt=new N,_t=new N,vt=new E,yt=class extends P{constructor(e){super(),this.vrmHumanoid=e,this._boneAxesMap=new Map,Object.values(e.humanBones).forEach(e=>{let t=new Le(1);t.matrixAutoUpdate=!1,t.material.depthTest=!1,t.material.depthWrite=!1,this.add(t),this._boneAxesMap.set(e,t)})}dispose(){Array.from(this._boneAxesMap.values()).forEach(e=>{e.geometry.dispose(),e.material.dispose()})}updateMatrixWorld(e){Array.from(this._boneAxesMap.entries()).forEach(([e,t])=>{e.node.updateWorldMatrix(!0,!1),e.node.matrixWorld.decompose(gt,vt,_t);let n=gt.set(.1,.1,.1).divide(_t);t.matrix.copy(e.node.matrixWorld).scale(n)}),super.updateMatrixWorld(e)}},bt=`hips.spine.chest.upperChest.neck.head.leftEye.rightEye.jaw.leftUpperLeg.leftLowerLeg.leftFoot.leftToes.rightUpperLeg.rightLowerLeg.rightFoot.rightToes.leftShoulder.leftUpperArm.leftLowerArm.leftHand.rightShoulder.rightUpperArm.rightLowerArm.rightHand.leftThumbMetacarpal.leftThumbProximal.leftThumbDistal.leftIndexProximal.leftIndexIntermediate.leftIndexDistal.leftMiddleProximal.leftMiddleIntermediate.leftMiddleDistal.leftRingProximal.leftRingIntermediate.leftRingDistal.leftLittleProximal.leftLittleIntermediate.leftLittleDistal.rightThumbMetacarpal.rightThumbProximal.rightThumbDistal.rightIndexProximal.rightIndexIntermediate.rightIndexDistal.rightMiddleProximal.rightMiddleIntermediate.rightMiddleDistal.rightRingProximal.rightRingIntermediate.rightRingDistal.rightLittleProximal.rightLittleIntermediate.rightLittleDistal`.split(`.`),V={Hips:`hips`,Spine:`spine`,Chest:`chest`,UpperChest:`upperChest`,Neck:`neck`,Head:`head`,LeftEye:`leftEye`,RightEye:`rightEye`,Jaw:`jaw`,LeftUpperLeg:`leftUpperLeg`,LeftLowerLeg:`leftLowerLeg`,LeftFoot:`leftFoot`,LeftToes:`leftToes`,RightUpperLeg:`rightUpperLeg`,RightLowerLeg:`rightLowerLeg`,RightFoot:`rightFoot`,RightToes:`rightToes`,LeftShoulder:`leftShoulder`,LeftUpperArm:`leftUpperArm`,LeftLowerArm:`leftLowerArm`,LeftHand:`leftHand`,RightShoulder:`rightShoulder`,RightUpperArm:`rightUpperArm`,RightLowerArm:`rightLowerArm`,RightHand:`rightHand`,LeftThumbMetacarpal:`leftThumbMetacarpal`,LeftThumbProximal:`leftThumbProximal`,LeftThumbDistal:`leftThumbDistal`,LeftIndexProximal:`leftIndexProximal`,LeftIndexIntermediate:`leftIndexIntermediate`,LeftIndexDistal:`leftIndexDistal`,LeftMiddleProximal:`leftMiddleProximal`,LeftMiddleIntermediate:`leftMiddleIntermediate`,LeftMiddleDistal:`leftMiddleDistal`,LeftRingProximal:`leftRingProximal`,LeftRingIntermediate:`leftRingIntermediate`,LeftRingDistal:`leftRingDistal`,LeftLittleProximal:`leftLittleProximal`,LeftLittleIntermediate:`leftLittleIntermediate`,LeftLittleDistal:`leftLittleDistal`,RightThumbMetacarpal:`rightThumbMetacarpal`,RightThumbProximal:`rightThumbProximal`,RightThumbDistal:`rightThumbDistal`,RightIndexProximal:`rightIndexProximal`,RightIndexIntermediate:`rightIndexIntermediate`,RightIndexDistal:`rightIndexDistal`,RightMiddleProximal:`rightMiddleProximal`,RightMiddleIntermediate:`rightMiddleIntermediate`,RightMiddleDistal:`rightMiddleDistal`,RightRingProximal:`rightRingProximal`,RightRingIntermediate:`rightRingIntermediate`,RightRingDistal:`rightRingDistal`,RightLittleProximal:`rightLittleProximal`,RightLittleIntermediate:`rightLittleIntermediate`,RightLittleDistal:`rightLittleDistal`},xt={hips:null,spine:`hips`,chest:`spine`,upperChest:`chest`,neck:`upperChest`,head:`neck`,leftEye:`head`,rightEye:`head`,jaw:`head`,leftUpperLeg:`hips`,leftLowerLeg:`leftUpperLeg`,leftFoot:`leftLowerLeg`,leftToes:`leftFoot`,rightUpperLeg:`hips`,rightLowerLeg:`rightUpperLeg`,rightFoot:`rightLowerLeg`,rightToes:`rightFoot`,leftShoulder:`upperChest`,leftUpperArm:`leftShoulder`,leftLowerArm:`leftUpperArm`,leftHand:`leftLowerArm`,rightShoulder:`upperChest`,rightUpperArm:`rightShoulder`,rightLowerArm:`rightUpperArm`,rightHand:`rightLowerArm`,leftThumbMetacarpal:`leftHand`,leftThumbProximal:`leftThumbMetacarpal`,leftThumbDistal:`leftThumbProximal`,leftIndexProximal:`leftHand`,leftIndexIntermediate:`leftIndexProximal`,leftIndexDistal:`leftIndexIntermediate`,leftMiddleProximal:`leftHand`,leftMiddleIntermediate:`leftMiddleProximal`,leftMiddleDistal:`leftMiddleIntermediate`,leftRingProximal:`leftHand`,leftRingIntermediate:`leftRingProximal`,leftRingDistal:`leftRingIntermediate`,leftLittleProximal:`leftHand`,leftLittleIntermediate:`leftLittleProximal`,leftLittleDistal:`leftLittleIntermediate`,rightThumbMetacarpal:`rightHand`,rightThumbProximal:`rightThumbMetacarpal`,rightThumbDistal:`rightThumbProximal`,rightIndexProximal:`rightHand`,rightIndexIntermediate:`rightIndexProximal`,rightIndexDistal:`rightIndexIntermediate`,rightMiddleProximal:`rightHand`,rightMiddleIntermediate:`rightMiddleProximal`,rightMiddleDistal:`rightMiddleIntermediate`,rightRingProximal:`rightHand`,rightRingIntermediate:`rightRingProximal`,rightRingDistal:`rightRingIntermediate`,rightLittleProximal:`rightHand`,rightLittleIntermediate:`rightLittleProximal`,rightLittleDistal:`rightLittleIntermediate`};function St(e){return e.invert?e.invert():e.inverse(),e}var Ct=new N,wt=new E,Tt=class{constructor(e){this.humanBones=e,this.restPose=this.getAbsolutePose()}getAbsolutePose(){let e={};return Object.keys(this.humanBones).forEach(t=>{let n=t,r=this.getBoneNode(n);r&&(Ct.copy(r.position),wt.copy(r.quaternion),e[n]={position:Ct.toArray(),rotation:wt.toArray()})}),e}getPose(){let e={};return Object.keys(this.humanBones).forEach(t=>{let n=t,r=this.getBoneNode(n);if(!r)return;Ct.set(0,0,0),wt.identity();let i=this.restPose[n];i?.position&&Ct.fromArray(i.position).negate(),i?.rotation&&St(wt.fromArray(i.rotation)),Ct.add(r.position),wt.premultiply(r.quaternion),e[n]={position:Ct.toArray(),rotation:wt.toArray()}}),e}setPose(e){Object.entries(e).forEach(([e,t])=>{let n=e,r=this.getBoneNode(n);if(!r)return;let i=this.restPose[n];i&&(t?.position&&(r.position.fromArray(t.position),i.position&&r.position.add(Ct.fromArray(i.position))),t?.rotation&&(r.quaternion.fromArray(t.rotation),i.rotation&&r.quaternion.multiply(wt.fromArray(i.rotation))))})}resetPose(){Object.entries(this.restPose).forEach(([e,t])=>{let n=this.getBoneNode(e);n&&(t?.position&&n.position.fromArray(t.position),t?.rotation&&n.quaternion.fromArray(t.rotation))})}getBone(e){return this.humanBones[e]??void 0}getBoneNode(e){return this.humanBones[e]?.node??null}},Et=new N,Dt=new E,Ot=new N,kt=class e extends Tt{static _setupTransforms(e){let t=new Ne;t.name=`VRMHumanoidRig`;let n={},r={},i={},a={};bt.forEach(t=>{var o;let s=e.getBoneNode(t);if(s){let e=new N,c=new E;s.updateWorldMatrix(!0,!1),s.matrixWorld.decompose(e,c,Et),n[t]=e,r[t]=c,i[t]=s.quaternion.clone();let l=new E;(o=s.parent)==null||o.matrixWorld.decompose(Et,l,Et),a[t]=l}});let o={};return bt.forEach(r=>{let i=e.getBoneNode(r);if(i){let e=n[r],a=r,s;for(;s==null&&(a=xt[a],a!=null);)s=n[a];let c=new Ne;c.name=`Normalized_`+i.name,(a?o[a]?.node:t).add(c),c.position.copy(e),s&&c.position.sub(s),o[r]={node:c}}}),{rigBones:o,root:t,parentWorldRotations:a,boneRotations:i}}constructor(t){let{rigBones:n,root:r,parentWorldRotations:i,boneRotations:a}=e._setupTransforms(t);super(n),this.original=t,this.root=r,this._parentWorldRotations=i,this._boneRotations=a}update(){bt.forEach(e=>{let t=this.original.getBoneNode(e);if(t!=null){let n=this.getBoneNode(e),r=this._parentWorldRotations[e],i=Dt.copy(r).invert(),a=this._boneRotations[e];if(t.quaternion.copy(n.quaternion).multiply(r).premultiply(i).multiply(a),e===`hips`){let e=n.getWorldPosition(Ot);t.parent.updateWorldMatrix(!0,!1);let r=t.parent.matrixWorld,i=e.applyMatrix4(r.invert());t.position.copy(i)}}})}},At=class e{get restPose(){return console.warn(`VRMHumanoid: restPose is deprecated. Use either rawRestPose or normalizedRestPose instead.`),this.rawRestPose}get rawRestPose(){return this._rawHumanBones.restPose}get normalizedRestPose(){return this._normalizedHumanBones.restPose}get humanBones(){return this._rawHumanBones.humanBones}get rawHumanBones(){return this._rawHumanBones.humanBones}get normalizedHumanBones(){return this._normalizedHumanBones.humanBones}get normalizedHumanBonesRoot(){return this._normalizedHumanBones.root}constructor(e,t){this.autoUpdateHumanBones=t?.autoUpdateHumanBones??!0,this._rawHumanBones=new Tt(e),this._normalizedHumanBones=new kt(this._rawHumanBones)}copy(e){return this.autoUpdateHumanBones=e.autoUpdateHumanBones,this._rawHumanBones=new Tt(e.humanBones),this._normalizedHumanBones=new kt(this._rawHumanBones),this}clone(){return new e(this.humanBones,{autoUpdateHumanBones:this.autoUpdateHumanBones}).copy(this)}getAbsolutePose(){return console.warn(`VRMHumanoid: getAbsolutePose() is deprecated. Use either getRawAbsolutePose() or getNormalizedAbsolutePose() instead.`),this.getRawAbsolutePose()}getRawAbsolutePose(){return this._rawHumanBones.getAbsolutePose()}getNormalizedAbsolutePose(){return this._normalizedHumanBones.getAbsolutePose()}getPose(){return console.warn(`VRMHumanoid: getPose() is deprecated. Use either getRawPose() or getNormalizedPose() instead.`),this.getRawPose()}getRawPose(){return this._rawHumanBones.getPose()}getNormalizedPose(){return this._normalizedHumanBones.getPose()}setPose(e){return console.warn(`VRMHumanoid: setPose() is deprecated. Use either setRawPose() or setNormalizedPose() instead.`),this.setRawPose(e)}setRawPose(e){return this._rawHumanBones.setPose(e)}setNormalizedPose(e){return this._normalizedHumanBones.setPose(e)}resetPose(){return console.warn(`VRMHumanoid: resetPose() is deprecated. Use either resetRawPose() or resetNormalizedPose() instead.`),this.resetRawPose()}resetRawPose(){return this._rawHumanBones.resetPose()}resetNormalizedPose(){return this._normalizedHumanBones.resetPose()}getBone(e){return console.warn(`VRMHumanoid: getBone() is deprecated. Use either getRawBone() or getNormalizedBone() instead.`),this.getRawBone(e)}getRawBone(e){return this._rawHumanBones.getBone(e)}getNormalizedBone(e){return this._normalizedHumanBones.getBone(e)}getBoneNode(e){return console.warn(`VRMHumanoid: getBoneNode() is deprecated. Use either getRawBoneNode() or getNormalizedBoneNode() instead.`),this.getRawBoneNode(e)}getRawBoneNode(e){return this._rawHumanBones.getBoneNode(e)}getNormalizedBoneNode(e){return this._normalizedHumanBones.getBoneNode(e)}update(){this.autoUpdateHumanBones&&this._normalizedHumanBones.update()}},jt={Hips:`hips`,Spine:`spine`,Head:`head`,LeftUpperLeg:`leftUpperLeg`,LeftLowerLeg:`leftLowerLeg`,LeftFoot:`leftFoot`,RightUpperLeg:`rightUpperLeg`,RightLowerLeg:`rightLowerLeg`,RightFoot:`rightFoot`,LeftUpperArm:`leftUpperArm`,LeftLowerArm:`leftLowerArm`,LeftHand:`leftHand`,RightUpperArm:`rightUpperArm`,RightLowerArm:`rightLowerArm`,RightHand:`rightHand`},Mt=new Set([`1.0`,`1.0-beta`]),Nt={leftThumbProximal:`leftThumbMetacarpal`,leftThumbIntermediate:`leftThumbProximal`,rightThumbProximal:`rightThumbMetacarpal`,rightThumbIntermediate:`rightThumbProximal`},Pt=class{get name(){return`VRMHumanoidLoaderPlugin`}constructor(e,t){this.parser=e,this.helperRoot=t?.helperRoot,this.autoUpdateHumanBones=t?.autoUpdateHumanBones}afterRoot(e){return B(this,null,function*(){e.userData.vrmHumanoid=yield this._import(e)})}_import(e){return B(this,null,function*(){return(yield this._v1Import(e))||(yield this._v0Import(e))||null})}_v1Import(e){return B(this,null,function*(){let t=this.parser.json;if(t.extensionsUsed?.indexOf(`VRMC_vrm`)===-1)return null;let n=t.extensions?.VRMC_vrm;if(!n)return null;let r=n.specVersion;if(!Mt.has(r))return console.warn(`VRMHumanoidLoaderPlugin: Unknown VRMC_vrm specVersion "${r}"`),null;let i=n.humanoid;if(!i)return null;let a=i.humanBones.leftThumbIntermediate!=null||i.humanBones.rightThumbIntermediate!=null,o={};i.humanBones!=null&&(yield Promise.all(Object.entries(i.humanBones).map(e=>B(this,[e],function*([e,t]){let n=e,r=t.node;if(a){let e=Nt[n];e!=null&&(n=e)}let i=yield this.parser.getDependency(`node`,r);if(i==null){console.warn(`A glTF node bound to the humanoid bone ${n} (index = ${r}) does not exist`);return}o[n]={node:i}}))));let s=new At(this._ensureRequiredBonesExist(o),{autoUpdateHumanBones:this.autoUpdateHumanBones});if(e.scene.add(s.normalizedHumanBonesRoot),this.helperRoot){let e=new yt(s);this.helperRoot.add(e),e.renderOrder=this.helperRoot.renderOrder}return s})}_v0Import(e){return B(this,null,function*(){let t=this.parser.json.extensions?.VRM;if(!t)return null;let n=t.humanoid;if(!n)return null;let r={};n.humanBones!=null&&(yield Promise.all(n.humanBones.map(e=>B(this,null,function*(){let t=e.bone,n=e.node;if(t==null||n==null)return;if(n<0){console.warn(`A glTF node index for the humanoid bone ${t} is negative (${n}), ignoring this bone.`);return}let i=yield this.parser.getDependency(`node`,n);if(i==null){console.warn(`A glTF node bound to the humanoid bone ${t} (index = ${n}) does not exist`);return}let a=Nt[t]??t;if(r[a]!=null){console.warn(`Multiple bone entries for ${a} detected (index = ${n}), ignoring duplicated entries.`);return}r[a]={node:i}}))));let i=new At(this._ensureRequiredBonesExist(r),{autoUpdateHumanBones:this.autoUpdateHumanBones});if(e.scene.add(i.normalizedHumanBonesRoot),this.helperRoot){let e=new yt(i);this.helperRoot.add(e),e.renderOrder=this.helperRoot.renderOrder}return i})}_ensureRequiredBonesExist(e){let t=Object.values(jt).filter(t=>e[t]==null);if(t.length>0)throw Error(`VRMHumanoidLoaderPlugin: These humanoid bones are required but not exist: ${t.join(`, `)}`);return e}},Ft=class extends i{constructor(){super(),this._currentTheta=0,this._currentRadius=0,this.theta=0,this.radius=0,this._currentTheta=0,this._currentRadius=0,this._attrPos=new R(new Float32Array(195),3),this.setAttribute(`position`,this._attrPos),this._attrIndex=new R(new Uint16Array(189),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let e=!1;this._currentTheta!==this.theta&&(this._currentTheta=this.theta,e=!0),this._currentRadius!==this.radius&&(this._currentRadius=this.radius,e=!0),e&&this._buildPosition()}_buildPosition(){this._attrPos.setXYZ(0,0,0,0);for(let e=0;e<64;e++){let t=e/63*this._currentTheta;this._attrPos.setXYZ(e+1,this._currentRadius*Math.sin(t),0,this._currentRadius*Math.cos(t))}this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<63;e++)this._attrIndex.setXYZ(e*3,0,e+1,e+2);this._attrIndex.needsUpdate=!0}},It=class extends i{constructor(){super(),this.radius=0,this._currentRadius=0,this.tail=new N,this._currentTail=new N,this._attrPos=new R(new Float32Array(294),3),this.setAttribute(`position`,this._attrPos),this._attrIndex=new R(new Uint16Array(194),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let e=!1;this._currentRadius!==this.radius&&(this._currentRadius=this.radius,e=!0),this._currentTail.equals(this.tail)||(this._currentTail.copy(this.tail),e=!0),e&&this._buildPosition()}_buildPosition(){for(let e=0;e<32;e++){let t=e/16*Math.PI;this._attrPos.setXYZ(e,Math.cos(t),Math.sin(t),0),this._attrPos.setXYZ(32+e,0,Math.cos(t),Math.sin(t)),this._attrPos.setXYZ(64+e,Math.sin(t),0,Math.cos(t))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.setXYZ(96,0,0,0),this._attrPos.setXYZ(97,this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<32;e++){let t=(e+1)%32;this._attrIndex.setXY(e*2,e,t),this._attrIndex.setXY(64+e*2,32+e,32+t),this._attrIndex.setXY(128+e*2,64+e,64+t)}this._attrIndex.setXY(192,96,97),this._attrIndex.needsUpdate=!0}},Lt=new E,Rt=new E,zt=new N,Bt=new N,Vt=Math.sqrt(2)/2,Ht=new E(0,0,-Vt,Vt),Ut=new N(0,1,0),Wt=class extends P{constructor(e){super(),this.matrixAutoUpdate=!1,this.vrmLookAt=e;{let e=new Ft;e.radius=.5;let t=new L({color:65280,transparent:!0,opacity:.5,side:2,depthTest:!1,depthWrite:!1});this._meshPitch=new r(e,t),this.add(this._meshPitch)}{let e=new Ft;e.radius=.5;let t=new L({color:16711680,transparent:!0,opacity:.5,side:2,depthTest:!1,depthWrite:!1});this._meshYaw=new r(e,t),this.add(this._meshYaw)}{let e=new It;e.radius=.1;let t=new f({color:16777215,depthTest:!1,depthWrite:!1});this._lineTarget=new Se(e,t),this._lineTarget.frustumCulled=!1,this.add(this._lineTarget)}}dispose(){this._meshYaw.geometry.dispose(),this._meshYaw.material.dispose(),this._meshPitch.geometry.dispose(),this._meshPitch.material.dispose(),this._lineTarget.geometry.dispose(),this._lineTarget.material.dispose()}updateMatrixWorld(e){let t=F.DEG2RAD*this.vrmLookAt.yaw;this._meshYaw.geometry.theta=t,this._meshYaw.geometry.update();let n=F.DEG2RAD*this.vrmLookAt.pitch;this._meshPitch.geometry.theta=n,this._meshPitch.geometry.update(),this.vrmLookAt.getLookAtWorldPosition(zt),this.vrmLookAt.getLookAtWorldQuaternion(Lt),Lt.multiply(this.vrmLookAt.getFaceFrontQuaternion(Rt)),this._meshYaw.position.copy(zt),this._meshYaw.quaternion.copy(Lt),this._meshPitch.position.copy(zt),this._meshPitch.quaternion.copy(Lt),this._meshPitch.quaternion.multiply(Rt.setFromAxisAngle(Ut,t)),this._meshPitch.quaternion.multiply(Ht);let{target:r,autoUpdate:i}=this.vrmLookAt;r!=null&&i&&(r.getWorldPosition(Bt).sub(zt),this._lineTarget.geometry.tail.copy(Bt),this._lineTarget.geometry.update(),this._lineTarget.position.copy(zt)),super.updateMatrixWorld(e)}},Gt=new N,Kt=new N;function qt(e,t){return e.matrixWorld.decompose(Gt,t,Kt),t}function Jt(e){return[Math.atan2(-e.z,e.x),Math.atan2(e.y,Math.sqrt(e.x*e.x+e.z*e.z))]}function Yt(e){let t=Math.round(e/2/Math.PI);return e-2*Math.PI*t}var Xt=new N(0,0,1),Zt=new N,Qt=new N,$t=new N,en=new E,tn=new E,nn=new E,rn=new E,an=new b,on=class e{constructor(e,t){this.offsetFromHeadBone=new N,this.autoUpdate=!0,this.faceFront=new N(0,0,1),this.humanoid=e,this.applier=t,this._yaw=0,this._pitch=0,this._needsUpdate=!0,this._restHeadWorldQuaternion=this.getLookAtWorldQuaternion(new E)}get yaw(){return this._yaw}set yaw(e){this._yaw=e,this._needsUpdate=!0}get pitch(){return this._pitch}set pitch(e){this._pitch=e,this._needsUpdate=!0}get euler(){return console.warn(`VRMLookAt: euler is deprecated. use getEuler() instead.`),this.getEuler(new b)}getEuler(e){return e.set(F.DEG2RAD*this._pitch,F.DEG2RAD*this._yaw,0,`YXZ`)}copy(e){if(this.humanoid!==e.humanoid)throw Error(`VRMLookAt: humanoid must be same in order to copy`);return this.offsetFromHeadBone.copy(e.offsetFromHeadBone),this.applier=e.applier,this.autoUpdate=e.autoUpdate,this.target=e.target,this.faceFront.copy(e.faceFront),this}clone(){return new e(this.humanoid,this.applier).copy(this)}reset(){this._yaw=0,this._pitch=0,this._needsUpdate=!0}getLookAtWorldPosition(e){let t=this.humanoid.getRawBoneNode(`head`);return e.copy(this.offsetFromHeadBone).applyMatrix4(t.matrixWorld)}getLookAtWorldQuaternion(e){return qt(this.humanoid.getRawBoneNode(`head`),e)}getFaceFrontQuaternion(e){if(this.faceFront.distanceToSquared(Xt)<.01)return e.copy(this._restHeadWorldQuaternion).invert();let[t,n]=Jt(this.faceFront);return an.set(0,.5*Math.PI+t,n,`YZX`),e.setFromEuler(an).premultiply(rn.copy(this._restHeadWorldQuaternion).invert())}getLookAtWorldDirection(e){return this.getLookAtWorldQuaternion(tn),this.getFaceFrontQuaternion(nn),e.copy(Xt).applyQuaternion(tn).applyQuaternion(nn).applyEuler(this.getEuler(an))}lookAt(e){let t=en.copy(this._restHeadWorldQuaternion).multiply(St(this.getLookAtWorldQuaternion(tn))),n=this.getLookAtWorldPosition(Qt),r=$t.copy(e).sub(n).applyQuaternion(t).normalize(),[i,a]=Jt(this.faceFront),[o,s]=Jt(r),c=Yt(o-i),l=Yt(a-s);this._yaw=F.RAD2DEG*c,this._pitch=F.RAD2DEG*l,this._needsUpdate=!0}update(e){this.target!=null&&this.autoUpdate&&this.lookAt(this.target.getWorldPosition(Zt)),this._needsUpdate&&(this._needsUpdate=!1,this.applier.applyYawPitch(this._yaw,this._pitch))}};on.EULER_ORDER=`YXZ`;var sn=on,cn=new N(0,0,1),H=new E,ln=new E,un=new b(0,0,0,`YXZ`),dn=class{constructor(e,t,n,r,i){this.humanoid=e,this.rangeMapHorizontalInner=t,this.rangeMapHorizontalOuter=n,this.rangeMapVerticalDown=r,this.rangeMapVerticalUp=i,this.faceFront=new N(0,0,1),this._restQuatLeftEye=new E,this._restQuatRightEye=new E,this._restLeftEyeParentWorldQuat=new E,this._restRightEyeParentWorldQuat=new E;let a=this.humanoid.getRawBoneNode(`leftEye`),o=this.humanoid.getRawBoneNode(`rightEye`);a&&(this._restQuatLeftEye.copy(a.quaternion),qt(a.parent,this._restLeftEyeParentWorldQuat)),o&&(this._restQuatRightEye.copy(o.quaternion),qt(o.parent,this._restRightEyeParentWorldQuat))}applyYawPitch(e,t){let n=this.humanoid.getRawBoneNode(`leftEye`),r=this.humanoid.getRawBoneNode(`rightEye`),i=this.humanoid.getNormalizedBoneNode(`leftEye`),a=this.humanoid.getNormalizedBoneNode(`rightEye`);n&&(un.x=t<0?-F.DEG2RAD*this.rangeMapVerticalDown.map(-t):F.DEG2RAD*this.rangeMapVerticalUp.map(t),un.y=e<0?-F.DEG2RAD*this.rangeMapHorizontalInner.map(-e):F.DEG2RAD*this.rangeMapHorizontalOuter.map(e),H.setFromEuler(un),this._getWorldFaceFrontQuat(ln),i.quaternion.copy(ln).multiply(H).multiply(ln.invert()),H.copy(this._restLeftEyeParentWorldQuat),n.quaternion.copy(i.quaternion).multiply(H).premultiply(H.invert()).multiply(this._restQuatLeftEye)),r&&(un.x=t<0?-F.DEG2RAD*this.rangeMapVerticalDown.map(-t):F.DEG2RAD*this.rangeMapVerticalUp.map(t),un.y=e<0?-F.DEG2RAD*this.rangeMapHorizontalOuter.map(-e):F.DEG2RAD*this.rangeMapHorizontalInner.map(e),H.setFromEuler(un),this._getWorldFaceFrontQuat(ln),a.quaternion.copy(ln).multiply(H).multiply(ln.invert()),H.copy(this._restRightEyeParentWorldQuat),r.quaternion.copy(a.quaternion).multiply(H).premultiply(H.invert()).multiply(this._restQuatRightEye))}lookAt(e){console.warn(`VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.`);let t=F.RAD2DEG*e.y,n=F.RAD2DEG*e.x;this.applyYawPitch(t,n)}_getWorldFaceFrontQuat(e){if(this.faceFront.distanceToSquared(cn)<.01)return e.identity();let[t,n]=Jt(this.faceFront);return un.set(0,.5*Math.PI+t,n,`YZX`),e.setFromEuler(un)}};dn.type=`bone`;var fn=class{constructor(e,t,n,r,i){this.expressions=e,this.rangeMapHorizontalInner=t,this.rangeMapHorizontalOuter=n,this.rangeMapVerticalDown=r,this.rangeMapVerticalUp=i}applyYawPitch(e,t){t<0?(this.expressions.setValue(`lookDown`,0),this.expressions.setValue(`lookUp`,this.rangeMapVerticalUp.map(-t))):(this.expressions.setValue(`lookUp`,0),this.expressions.setValue(`lookDown`,this.rangeMapVerticalDown.map(t))),e<0?(this.expressions.setValue(`lookLeft`,0),this.expressions.setValue(`lookRight`,this.rangeMapHorizontalOuter.map(-e))):(this.expressions.setValue(`lookRight`,0),this.expressions.setValue(`lookLeft`,this.rangeMapHorizontalOuter.map(e)))}lookAt(e){console.warn(`VRMLookAtBoneApplier: lookAt() is deprecated. use apply() instead.`);let t=F.RAD2DEG*e.y,n=F.RAD2DEG*e.x;this.applyYawPitch(t,n)}};fn.type=`expression`;var pn=class{constructor(e,t){this.inputMaxValue=e,this.outputScale=t}map(e){return this.outputScale*Qe(e/this.inputMaxValue)}},mn=new Set([`1.0`,`1.0-beta`]),hn=.01,gn=class{get name(){return`VRMLookAtLoaderPlugin`}constructor(e,t){this.parser=e,this.helperRoot=t?.helperRoot}afterRoot(e){return B(this,null,function*(){let t=e.userData.vrmHumanoid;if(t===null)return;if(t===void 0)throw Error(`VRMLookAtLoaderPlugin: vrmHumanoid is undefined. VRMHumanoidLoaderPlugin have to be used first`);let n=e.userData.vrmExpressionManager;if(n!==null){if(n===void 0)throw Error(`VRMLookAtLoaderPlugin: vrmExpressionManager is undefined. VRMExpressionLoaderPlugin have to be used first`);e.userData.vrmLookAt=yield this._import(e,t,n)}})}_import(e,t,n){return B(this,null,function*(){return t==null||n==null?null:(yield this._v1Import(e,t,n))||(yield this._v0Import(e,t,n))||null})}_v1Import(e,t,n){return B(this,null,function*(){let e=this.parser.json;if(e.extensionsUsed?.indexOf(`VRMC_vrm`)===-1)return null;let r=e.extensions?.VRMC_vrm;if(!r)return null;let i=r.specVersion;if(!mn.has(i))return console.warn(`VRMLookAtLoaderPlugin: Unknown VRMC_vrm specVersion "${i}"`),null;let a=r.lookAt;if(!a)return null;let o=a.type===`expression`?1:10,s=this._v1ImportRangeMap(a.rangeMapHorizontalInner,o),c=this._v1ImportRangeMap(a.rangeMapHorizontalOuter,o),l=this._v1ImportRangeMap(a.rangeMapVerticalDown,o),u=this._v1ImportRangeMap(a.rangeMapVerticalUp,o),d;d=a.type===`expression`?new fn(n,s,c,l,u):new dn(t,s,c,l,u);let f=this._importLookAt(t,d);return f.offsetFromHeadBone.fromArray(a.offsetFromHeadBone??[0,.06,0]),f})}_v1ImportRangeMap(e,t){let n=e?.inputMaxValue??90,r=e?.outputScale??t;return n<hn&&(console.warn(`VRMLookAtLoaderPlugin: inputMaxValue of a range map is too small. Consider reviewing the range map!`),n=hn),new pn(n,r)}_v0Import(e,t,n){return B(this,null,function*(){let e=this.parser.json.extensions?.VRM;if(!e)return null;let r=e.firstPerson;if(!r)return null;let i=r.lookAtTypeName===`BlendShape`?1:10,a=this._v0ImportDegreeMap(r.lookAtHorizontalInner,i),o=this._v0ImportDegreeMap(r.lookAtHorizontalOuter,i),s=this._v0ImportDegreeMap(r.lookAtVerticalDown,i),c=this._v0ImportDegreeMap(r.lookAtVerticalUp,i),l;l=r.lookAtTypeName===`BlendShape`?new fn(n,a,o,s,c):new dn(t,a,o,s,c);let u=this._importLookAt(t,l);return r.firstPersonBoneOffset?u.offsetFromHeadBone.set(r.firstPersonBoneOffset.x??0,r.firstPersonBoneOffset.y??.06,-(r.firstPersonBoneOffset.z??0)):u.offsetFromHeadBone.set(0,.06,0),u.faceFront.set(0,0,-1),l instanceof dn&&l.faceFront.set(0,0,-1),u})}_v0ImportDegreeMap(e,t){let n=e?.curve;JSON.stringify(n)!==`[0,0,0,1,1,1,1,0]`&&console.warn(`Curves of LookAtDegreeMap defined in VRM 0.0 are not supported`);let r=e?.xRange??90,i=e?.yRange??t;return r<hn&&(console.warn(`VRMLookAtLoaderPlugin: xRange of a degree map is too small. Consider reviewing the degree map!`),r=hn),new pn(r,i)}_importLookAt(e,t){let n=new sn(e,t);if(this.helperRoot){let e=new Wt(n);this.helperRoot.add(e),e.renderOrder=this.helperRoot.renderOrder}return n}};function _n(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}var vn=new Set([`1.0`,`1.0-beta`]),yn=class{get name(){return`VRMMetaLoaderPlugin`}constructor(e,t){this.parser=e,this.needThumbnailImage=t?.needThumbnailImage??!1,this.acceptLicenseUrls=t?.acceptLicenseUrls??[`https://vrm.dev/licenses/1.0/`],this.acceptV0Meta=t?.acceptV0Meta??!0}afterRoot(e){return B(this,null,function*(){e.userData.vrmMeta=yield this._import(e)})}_import(e){return B(this,null,function*(){return(yield this._v1Import(e))??(yield this._v0Import(e))??null})}_v1Import(e){return B(this,null,function*(){let e=this.parser.json;if(e.extensionsUsed?.indexOf(`VRMC_vrm`)===-1)return null;let t=e.extensions?.VRMC_vrm;if(t==null)return null;let n=t.specVersion;if(!vn.has(n))return console.warn(`VRMMetaLoaderPlugin: Unknown VRMC_vrm specVersion "${n}"`),null;let r=t.meta;if(!r)return null;let i=r.licenseUrl;if(!new Set(this.acceptLicenseUrls).has(i))throw Error(`VRMMetaLoaderPlugin: The license url "${i}" is not accepted`);let a;return this.needThumbnailImage&&r.thumbnailImage!=null&&(a=(yield this._extractGLTFImage(r.thumbnailImage))??void 0),{metaVersion:`1`,name:r.name,version:r.version,authors:r.authors,copyrightInformation:r.copyrightInformation,contactInformation:r.contactInformation,references:r.references,thirdPartyLicenses:r.thirdPartyLicenses,thumbnailImage:a,licenseUrl:r.licenseUrl,avatarPermission:r.avatarPermission,allowExcessivelyViolentUsage:r.allowExcessivelyViolentUsage,allowExcessivelySexualUsage:r.allowExcessivelySexualUsage,commercialUsage:r.commercialUsage,allowPoliticalOrReligiousUsage:r.allowPoliticalOrReligiousUsage,allowAntisocialOrHateUsage:r.allowAntisocialOrHateUsage,creditNotation:r.creditNotation,allowRedistribution:r.allowRedistribution,modification:r.modification,otherLicenseUrl:r.otherLicenseUrl}})}_v0Import(e){return B(this,null,function*(){let e=this.parser.json.extensions?.VRM;if(!e)return null;let t=e.meta;if(!t)return null;if(!this.acceptV0Meta)throw Error(`VRMMetaLoaderPlugin: Attempted to load VRM0.0 meta but acceptV0Meta is false`);let n;return this.needThumbnailImage&&t.texture!=null&&t.texture!==-1&&(n=yield this.parser.getDependency(`texture`,t.texture)),{metaVersion:`0`,allowedUserName:t.allowedUserName,author:t.author,commercialUssageName:t.commercialUssageName,contactInformation:t.contactInformation,licenseName:t.licenseName,otherLicenseUrl:t.otherLicenseUrl,otherPermissionUrl:t.otherPermissionUrl,reference:t.reference,sexualUssageName:t.sexualUssageName,texture:n??void 0,title:t.title,version:t.version,violentUssageName:t.violentUssageName}})}_extractGLTFImage(e){return B(this,null,function*(){let t=this.parser.json.images?.[e];if(t==null)return console.warn(`VRMMetaLoaderPlugin: Attempt to use images[${e}] of glTF as a thumbnail but the image doesn't exist`),null;let n=t.uri;if(t.bufferView!=null){let e=yield this.parser.getDependency(`bufferView`,t.bufferView),r=new Blob([e],{type:t.mimeType});n=URL.createObjectURL(r)}return n==null?(console.warn(`VRMMetaLoaderPlugin: Attempt to use images[${e}] of glTF as a thumbnail but the image couldn't load properly`),null):yield new oe().loadAsync(_n(n,this.parser.options.path)).catch(e=>(console.error(e),console.warn(`VRMMetaLoaderPlugin: Failed to load a thumbnail image`),null))})}},bn=class{constructor(e){this.scene=e.scene,this.meta=e.meta,this.humanoid=e.humanoid,this.expressionManager=e.expressionManager,this.firstPerson=e.firstPerson,this.lookAt=e.lookAt}update(e){this.humanoid.update(),this.lookAt&&this.lookAt.update(e),this.expressionManager&&this.expressionManager.update()}},xn=class extends bn{constructor(e){super(e),this.materials=e.materials,this.springBoneManager=e.springBoneManager,this.nodeConstraintManager=e.nodeConstraintManager}update(e){super.update(e),this.nodeConstraintManager&&this.nodeConstraintManager.update(),this.springBoneManager&&this.springBoneManager.update(e),this.materials&&this.materials.forEach(t=>{t.update&&t.update(e)})}},Sn=Object.defineProperty,Cn=Object.getOwnPropertySymbols,wn=Object.prototype.hasOwnProperty,Tn=Object.prototype.propertyIsEnumerable,En=(e,t,n)=>t in e?Sn(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,Dn=(e,t)=>{for(var n in t||={})wn.call(t,n)&&En(e,n,t[n]);if(Cn)for(var n of Cn(t))Tn.call(t,n)&&En(e,n,t[n]);return e},On=(e,t,n)=>new Promise((r,i)=>{var a=e=>{try{s(n.next(e))}catch(e){i(e)}},o=e=>{try{s(n.throw(e))}catch(e){i(e)}},s=e=>e.done?r(e.value):Promise.resolve(e.value).then(a,o);s((n=n.apply(e,t)).next())});function kn(e,t){e.colorSpace=t}var An=class{get pending(){return Promise.all(this._pendings)}constructor(e,t){this._parser=e,this._materialParams=t,this._pendings=[]}assignPrimitive(e,t){t!=null&&(this._materialParams[e]=t)}assignColor(e,t,n){if(t!=null){let r=new h().fromArray(t);n&&r.convertSRGBToLinear(),this._materialParams[e]=r}}assignTexture(e,t,n){return On(this,null,function*(){let r=On(this,null,function*(){if(t!=null){let r=yield this._parser.assignTexture(this._materialParams,e,t);if(r==null){console.warn(`GLTFMToonMaterialParamsAssignHelper: Failed to load texture. The rendering result may be wrong`);return}n&&kn(r,`srgb`)}});return this._pendings.push(r),r})}assignTextureByIndex(e,t,n){return On(this,null,function*(){return this.assignTexture(e,t==null?void 0:{index:t},n)})}},jn=`// #define PHONG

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

}`,Mn=`// #define PHONG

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
`,Nn={None:`none`,Normal:`normal`,LitShadeRate:`litShadeRate`,UV:`uv`},Pn={None:`none`,WorldCoordinates:`worldCoordinates`,ScreenCoordinates:`screenCoordinates`};function Fn(e){return e.colorSpace}var In=class extends A{constructor(e={}){super({vertexShader:jn,fragmentShader:Mn}),this.uvAnimationScrollXSpeedFactor=0,this.uvAnimationScrollYSpeedFactor=0,this.uvAnimationRotationSpeedFactor=0,this.fog=!0,this.normalMapType=0,this._ignoreVertexColor=!0,this._v0CompatShade=!1,this._debugMode=Nn.None,this._outlineWidthMode=Pn.None,this._isOutline=!1,e.transparentWithZWrite&&(e.depthWrite=!0),delete e.transparentWithZWrite,e.fog=!0,e.lights=!0,e.clipping=!0,this.uniforms=x.merge([Ve.common,Ve.normalmap,Ve.emissivemap,Ve.fog,Ve.lights,{litFactor:{value:new h(1,1,1)},mapUvTransform:{value:new I},colorAlpha:{value:1},normalMapUvTransform:{value:new I},shadeColorFactor:{value:new h(0,0,0)},shadeMultiplyTexture:{value:null},shadeMultiplyTextureUvTransform:{value:new I},shadingShiftFactor:{value:0},shadingShiftTexture:{value:null},shadingShiftTextureUvTransform:{value:new I},shadingShiftTextureScale:{value:1},shadingToonyFactor:{value:.9},giEqualizationFactor:{value:.9},matcapFactor:{value:new h(1,1,1)},matcapTexture:{value:null},matcapTextureUvTransform:{value:new I},parametricRimColorFactor:{value:new h(0,0,0)},rimMultiplyTexture:{value:null},rimMultiplyTextureUvTransform:{value:new I},rimLightingMixFactor:{value:1},parametricRimFresnelPowerFactor:{value:5},parametricRimLiftFactor:{value:0},emissive:{value:new h(0,0,0)},emissiveIntensity:{value:1},emissiveMapUvTransform:{value:new I},outlineWidthMultiplyTexture:{value:null},outlineWidthMultiplyTextureUvTransform:{value:new I},outlineWidthFactor:{value:0},outlineColorFactor:{value:new h(0,0,0)},outlineLightingMixFactor:{value:1},uvAnimationMaskTexture:{value:null},uvAnimationMaskTextureUvTransform:{value:new I},uvAnimationScrollXOffset:{value:0},uvAnimationScrollYOffset:{value:0},uvAnimationRotationPhase:{value:0}},e.uniforms??{}]),this.setValues(e),this._uploadUniformsWorkaround(),this.customProgramCacheKey=()=>[...Object.entries(this._generateDefines()).map(([e,t])=>`${e}:${t}`),this.matcapTexture?`matcapTextureColorSpace:${Fn(this.matcapTexture)}`:``,this.shadeMultiplyTexture?`shadeMultiplyTextureColorSpace:${Fn(this.shadeMultiplyTexture)}`:``,this.rimMultiplyTexture?`rimMultiplyTextureColorSpace:${Fn(this.rimMultiplyTexture)}`:``].join(`,`),this.onBeforeCompile=e=>{let t=Object.entries(Dn(Dn({},this._generateDefines()),this.defines)).filter(([e,t])=>!!t).map(([e,t])=>`#define ${e} ${t}`).join(`
`)+`
`;e.vertexShader=t+e.vertexShader,e.fragmentShader=t+e.fragmentShader}}get color(){return this.uniforms.litFactor.value}set color(e){this.uniforms.litFactor.value=e}get map(){return this.uniforms.map.value}set map(e){this.uniforms.map.value=e}get normalMap(){return this.uniforms.normalMap.value}set normalMap(e){this.uniforms.normalMap.value=e}get normalScale(){return this.uniforms.normalScale.value}set normalScale(e){this.uniforms.normalScale.value=e}get emissive(){return this.uniforms.emissive.value}set emissive(e){this.uniforms.emissive.value=e}get emissiveIntensity(){return this.uniforms.emissiveIntensity.value}set emissiveIntensity(e){this.uniforms.emissiveIntensity.value=e}get emissiveMap(){return this.uniforms.emissiveMap.value}set emissiveMap(e){this.uniforms.emissiveMap.value=e}get shadeColorFactor(){return this.uniforms.shadeColorFactor.value}set shadeColorFactor(e){this.uniforms.shadeColorFactor.value=e}get shadeMultiplyTexture(){return this.uniforms.shadeMultiplyTexture.value}set shadeMultiplyTexture(e){this.uniforms.shadeMultiplyTexture.value=e}get shadingShiftFactor(){return this.uniforms.shadingShiftFactor.value}set shadingShiftFactor(e){this.uniforms.shadingShiftFactor.value=e}get shadingShiftTexture(){return this.uniforms.shadingShiftTexture.value}set shadingShiftTexture(e){this.uniforms.shadingShiftTexture.value=e}get shadingShiftTextureScale(){return this.uniforms.shadingShiftTextureScale.value}set shadingShiftTextureScale(e){this.uniforms.shadingShiftTextureScale.value=e}get shadingToonyFactor(){return this.uniforms.shadingToonyFactor.value}set shadingToonyFactor(e){this.uniforms.shadingToonyFactor.value=e}get giEqualizationFactor(){return this.uniforms.giEqualizationFactor.value}set giEqualizationFactor(e){this.uniforms.giEqualizationFactor.value=e}get matcapFactor(){return this.uniforms.matcapFactor.value}set matcapFactor(e){this.uniforms.matcapFactor.value=e}get matcapTexture(){return this.uniforms.matcapTexture.value}set matcapTexture(e){this.uniforms.matcapTexture.value=e}get parametricRimColorFactor(){return this.uniforms.parametricRimColorFactor.value}set parametricRimColorFactor(e){this.uniforms.parametricRimColorFactor.value=e}get rimMultiplyTexture(){return this.uniforms.rimMultiplyTexture.value}set rimMultiplyTexture(e){this.uniforms.rimMultiplyTexture.value=e}get rimLightingMixFactor(){return this.uniforms.rimLightingMixFactor.value}set rimLightingMixFactor(e){this.uniforms.rimLightingMixFactor.value=e}get parametricRimFresnelPowerFactor(){return this.uniforms.parametricRimFresnelPowerFactor.value}set parametricRimFresnelPowerFactor(e){this.uniforms.parametricRimFresnelPowerFactor.value=e}get parametricRimLiftFactor(){return this.uniforms.parametricRimLiftFactor.value}set parametricRimLiftFactor(e){this.uniforms.parametricRimLiftFactor.value=e}get outlineWidthMultiplyTexture(){return this.uniforms.outlineWidthMultiplyTexture.value}set outlineWidthMultiplyTexture(e){this.uniforms.outlineWidthMultiplyTexture.value=e}get outlineWidthFactor(){return this.uniforms.outlineWidthFactor.value}set outlineWidthFactor(e){this.uniforms.outlineWidthFactor.value=e}get outlineColorFactor(){return this.uniforms.outlineColorFactor.value}set outlineColorFactor(e){this.uniforms.outlineColorFactor.value=e}get outlineLightingMixFactor(){return this.uniforms.outlineLightingMixFactor.value}set outlineLightingMixFactor(e){this.uniforms.outlineLightingMixFactor.value=e}get uvAnimationMaskTexture(){return this.uniforms.uvAnimationMaskTexture.value}set uvAnimationMaskTexture(e){this.uniforms.uvAnimationMaskTexture.value=e}get uvAnimationScrollXOffset(){return this.uniforms.uvAnimationScrollXOffset.value}set uvAnimationScrollXOffset(e){this.uniforms.uvAnimationScrollXOffset.value=e}get uvAnimationScrollYOffset(){return this.uniforms.uvAnimationScrollYOffset.value}set uvAnimationScrollYOffset(e){this.uniforms.uvAnimationScrollYOffset.value=e}get uvAnimationRotationPhase(){return this.uniforms.uvAnimationRotationPhase.value}set uvAnimationRotationPhase(e){this.uniforms.uvAnimationRotationPhase.value=e}get ignoreVertexColor(){return this._ignoreVertexColor}set ignoreVertexColor(e){this._ignoreVertexColor=e,this.needsUpdate=!0}get v0CompatShade(){return this._v0CompatShade}set v0CompatShade(e){this._v0CompatShade=e,this.needsUpdate=!0}get debugMode(){return this._debugMode}set debugMode(e){this._debugMode=e,this.needsUpdate=!0}get outlineWidthMode(){return this._outlineWidthMode}set outlineWidthMode(e){this._outlineWidthMode=e,this.needsUpdate=!0}get isOutline(){return this._isOutline}set isOutline(e){this._isOutline=e,this.needsUpdate=!0}get isMToonMaterial(){return!0}update(e){this._uploadUniformsWorkaround(),this._updateUVAnimation(e)}copy(e){return super.copy(e),this.map=e.map,this.normalMap=e.normalMap,this.emissiveMap=e.emissiveMap,this.shadeMultiplyTexture=e.shadeMultiplyTexture,this.shadingShiftTexture=e.shadingShiftTexture,this.matcapTexture=e.matcapTexture,this.rimMultiplyTexture=e.rimMultiplyTexture,this.outlineWidthMultiplyTexture=e.outlineWidthMultiplyTexture,this.uvAnimationMaskTexture=e.uvAnimationMaskTexture,this.normalMapType=e.normalMapType,this.uvAnimationScrollXSpeedFactor=e.uvAnimationScrollXSpeedFactor,this.uvAnimationScrollYSpeedFactor=e.uvAnimationScrollYSpeedFactor,this.uvAnimationRotationSpeedFactor=e.uvAnimationRotationSpeedFactor,this.ignoreVertexColor=e.ignoreVertexColor,this.v0CompatShade=e.v0CompatShade,this.debugMode=e.debugMode,this.outlineWidthMode=e.outlineWidthMode,this.isOutline=e.isOutline,this.needsUpdate=!0,this}_updateUVAnimation(e){this.uniforms.uvAnimationScrollXOffset.value+=e*this.uvAnimationScrollXSpeedFactor,this.uniforms.uvAnimationScrollYOffset.value+=e*this.uvAnimationScrollYSpeedFactor,this.uniforms.uvAnimationRotationPhase.value+=e*this.uvAnimationRotationSpeedFactor,this.uniforms.alphaTest.value=this.alphaTest,this.uniformsNeedUpdate=!0}_uploadUniformsWorkaround(){this.uniforms.opacity.value=this.opacity,this._updateTextureMatrix(this.uniforms.map,this.uniforms.mapUvTransform),this._updateTextureMatrix(this.uniforms.normalMap,this.uniforms.normalMapUvTransform),this._updateTextureMatrix(this.uniforms.emissiveMap,this.uniforms.emissiveMapUvTransform),this._updateTextureMatrix(this.uniforms.shadeMultiplyTexture,this.uniforms.shadeMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.shadingShiftTexture,this.uniforms.shadingShiftTextureUvTransform),this._updateTextureMatrix(this.uniforms.matcapTexture,this.uniforms.matcapTextureUvTransform),this._updateTextureMatrix(this.uniforms.rimMultiplyTexture,this.uniforms.rimMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.outlineWidthMultiplyTexture,this.uniforms.outlineWidthMultiplyTextureUvTransform),this._updateTextureMatrix(this.uniforms.uvAnimationMaskTexture,this.uniforms.uvAnimationMaskTextureUvTransform),this.uniformsNeedUpdate=!0}_generateDefines(){let e=this.outlineWidthMultiplyTexture!==null,t=this.map!==null||this.normalMap!==null||this.emissiveMap!==null||this.shadeMultiplyTexture!==null||this.shadingShiftTexture!==null||this.rimMultiplyTexture!==null||this.uvAnimationMaskTexture!==null;return{THREE_VRM_THREE_REVISION:180,OUTLINE:this._isOutline,MTOON_USE_UV:e||t,MTOON_UVS_VERTEX_ONLY:e&&!t,V0_COMPAT_SHADE:this._v0CompatShade,USE_SHADEMULTIPLYTEXTURE:this.shadeMultiplyTexture!==null,USE_SHADINGSHIFTTEXTURE:this.shadingShiftTexture!==null,USE_MATCAPTEXTURE:this.matcapTexture!==null,USE_RIMMULTIPLYTEXTURE:this.rimMultiplyTexture!==null,USE_OUTLINEWIDTHMULTIPLYTEXTURE:this._isOutline&&this.outlineWidthMultiplyTexture!==null,USE_UVANIMATIONMASKTEXTURE:this.uvAnimationMaskTexture!==null,IGNORE_VERTEX_COLOR:this._ignoreVertexColor===!0,DEBUG_NORMAL:this._debugMode===`normal`,DEBUG_LITSHADERATE:this._debugMode===`litShadeRate`,DEBUG_UV:this._debugMode===`uv`,OUTLINE_WIDTH_SCREEN:this._isOutline&&this._outlineWidthMode===Pn.ScreenCoordinates}}_updateTextureMatrix(e,t){e.value&&(e.value.matrixAutoUpdate&&e.value.updateMatrix(),t.value.copy(e.value.matrix))}},Ln=new Set([`1.0`,`1.0-beta`]),Rn=class e{get name(){return e.EXTENSION_NAME}constructor(e,t={}){this.parser=e,this.materialType=t.materialType??In,this.renderOrderOffset=t.renderOrderOffset??0,this.v0CompatShade=t.v0CompatShade??!1,this.debugMode=t.debugMode??`none`,this._mToonMaterialSet=new Set}beforeRoot(){return On(this,null,function*(){this._removeUnlitExtensionIfMToonExists()})}afterRoot(e){return On(this,null,function*(){e.userData.vrmMToonMaterials=Array.from(this._mToonMaterialSet)})}getMaterialType(e){return this._getMToonExtension(e)?this.materialType:null}extendMaterialParams(e,t){let n=this._getMToonExtension(e);return n?this._extendMaterialParams(n,t):null}loadMesh(e){return On(this,null,function*(){let t=this.parser,n=t.json.meshes?.[e];if(n==null)throw Error(`MToonMaterialLoaderPlugin: Attempt to use meshes[${e}] of glTF but the mesh doesn't exist`);let r=n.primitives,i=yield t.loadMesh(e);if(r.length===1){let e=i,t=r[0].material;t!=null&&this._setupPrimitive(e,t)}else{let e=i;for(let t=0;t<r.length;t++){let n=e.children[t],i=r[t].material;i!=null&&this._setupPrimitive(n,i)}}return i})}_removeUnlitExtensionIfMToonExists(){this.parser.json.materials?.map((e,t)=>{this._getMToonExtension(t)&&e.extensions?.KHR_materials_unlit&&delete e.extensions.KHR_materials_unlit})}_getMToonExtension(t){let n=this.parser.json.materials?.[t];if(n==null){console.warn(`MToonMaterialLoaderPlugin: Attempt to use materials[${t}] of glTF but the material doesn't exist`);return}let r=n.extensions?.[e.EXTENSION_NAME];if(r==null)return;let i=r.specVersion;if(!Ln.has(i)){console.warn(`MToonMaterialLoaderPlugin: Unknown ${e.EXTENSION_NAME} specVersion "${i}"`);return}return r}_extendMaterialParams(e,t){return On(this,null,function*(){delete t.metalness,delete t.roughness;let n=new An(this.parser,t);n.assignPrimitive(`transparentWithZWrite`,e.transparentWithZWrite),n.assignColor(`shadeColorFactor`,e.shadeColorFactor),n.assignTexture(`shadeMultiplyTexture`,e.shadeMultiplyTexture,!0),n.assignPrimitive(`shadingShiftFactor`,e.shadingShiftFactor),n.assignTexture(`shadingShiftTexture`,e.shadingShiftTexture,!0),n.assignPrimitive(`shadingShiftTextureScale`,e.shadingShiftTexture?.scale),n.assignPrimitive(`shadingToonyFactor`,e.shadingToonyFactor),n.assignPrimitive(`giEqualizationFactor`,e.giEqualizationFactor),n.assignColor(`matcapFactor`,e.matcapFactor),n.assignTexture(`matcapTexture`,e.matcapTexture,!0),n.assignColor(`parametricRimColorFactor`,e.parametricRimColorFactor),n.assignTexture(`rimMultiplyTexture`,e.rimMultiplyTexture,!0),n.assignPrimitive(`rimLightingMixFactor`,e.rimLightingMixFactor),n.assignPrimitive(`parametricRimFresnelPowerFactor`,e.parametricRimFresnelPowerFactor),n.assignPrimitive(`parametricRimLiftFactor`,e.parametricRimLiftFactor),n.assignPrimitive(`outlineWidthMode`,e.outlineWidthMode),n.assignPrimitive(`outlineWidthFactor`,e.outlineWidthFactor),n.assignTexture(`outlineWidthMultiplyTexture`,e.outlineWidthMultiplyTexture,!1),n.assignColor(`outlineColorFactor`,e.outlineColorFactor),n.assignPrimitive(`outlineLightingMixFactor`,e.outlineLightingMixFactor),n.assignTexture(`uvAnimationMaskTexture`,e.uvAnimationMaskTexture,!1),n.assignPrimitive(`uvAnimationScrollXSpeedFactor`,e.uvAnimationScrollXSpeedFactor),n.assignPrimitive(`uvAnimationScrollYSpeedFactor`,e.uvAnimationScrollYSpeedFactor),n.assignPrimitive(`uvAnimationRotationSpeedFactor`,e.uvAnimationRotationSpeedFactor),n.assignPrimitive(`v0CompatShade`,this.v0CompatShade),n.assignPrimitive(`debugMode`,this.debugMode),yield n.pending})}_setupPrimitive(e,t){let n=this._getMToonExtension(t);if(n){e.renderOrder=this._parseRenderOrder(n)+this.renderOrderOffset,this._generateOutline(e),this._addToMaterialSet(e);return}}_shouldGenerateOutline(e){return typeof e.outlineWidthMode==`string`&&e.outlineWidthMode!==`none`&&typeof e.outlineWidthFactor==`number`&&e.outlineWidthFactor>0}_generateOutline(e){let t=e.material;if(!(t instanceof De)||!this._shouldGenerateOutline(t))return;e.material=[t];let n=t.clone();n.name+=` (Outline)`,n.isOutline=!0,n.side=1,e.material.push(n);let r=e.geometry,i=r.index?r.index.count:r.attributes.position.count/3;r.addGroup(0,i,0),r.addGroup(0,i,1)}_addToMaterialSet(e){let t=e.material,n=new Set;Array.isArray(t)?t.forEach(e=>n.add(e)):n.add(t);for(let e of n)this._mToonMaterialSet.add(e)}_parseRenderOrder(e){return(e.transparentWithZWrite?0:19)+(e.renderQueueOffsetNumber??0)}};Rn.EXTENSION_NAME=`VRMC_materials_mtoon`;var zn=Rn,Bn=(e,t,n)=>new Promise((r,i)=>{var a=e=>{try{s(n.next(e))}catch(e){i(e)}},o=e=>{try{s(n.throw(e))}catch(e){i(e)}},s=e=>e.done?r(e.value):Promise.resolve(e.value).then(a,o);s((n=n.apply(e,t)).next())}),Vn=class e{get name(){return e.EXTENSION_NAME}constructor(e){this.parser=e}extendMaterialParams(e,t){return Bn(this,null,function*(){let n=this._getHDREmissiveMultiplierExtension(e);n!=null&&(console.warn("VRMMaterialsHDREmissiveMultiplierLoaderPlugin: `VRMC_materials_hdr_emissiveMultiplier` is archived. Use `KHR_materials_emissive_strength` instead."),t.emissiveIntensity=n.emissiveMultiplier)})}_getHDREmissiveMultiplierExtension(t){let n=this.parser.json.materials?.[t];if(n==null){console.warn(`VRMMaterialsHDREmissiveMultiplierLoaderPlugin: Attempt to use materials[${t}] of glTF but the material doesn't exist`);return}let r=n.extensions?.[e.EXTENSION_NAME];if(r!=null)return r}};Vn.EXTENSION_NAME=`VRMC_materials_hdr_emissiveMultiplier`;var Hn=Vn,Un=Object.defineProperty,Wn=Object.defineProperties,Gn=Object.getOwnPropertyDescriptors,Kn=Object.getOwnPropertySymbols,qn=Object.prototype.hasOwnProperty,Jn=Object.prototype.propertyIsEnumerable,Yn=(e,t,n)=>t in e?Un(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,U=(e,t)=>{for(var n in t||={})qn.call(t,n)&&Yn(e,n,t[n]);if(Kn)for(var n of Kn(t))Jn.call(t,n)&&Yn(e,n,t[n]);return e},Xn=(e,t)=>Wn(e,Gn(t)),Zn=(e,t,n)=>new Promise((r,i)=>{var a=e=>{try{s(n.next(e))}catch(e){i(e)}},o=e=>{try{s(n.throw(e))}catch(e){i(e)}},s=e=>e.done?r(e.value):Promise.resolve(e.value).then(a,o);s((n=n.apply(e,t)).next())});function Qn(e){return e**2.2}var $n=class{get name(){return`VRMMaterialsV0CompatPlugin`}constructor(e){this.parser=e,this._renderQueueMapTransparent=new Map,this._renderQueueMapTransparentZWrite=new Map;let t=this.parser.json;t.extensionsUsed=t.extensionsUsed??[],t.extensionsUsed.indexOf(`KHR_texture_transform`)===-1&&t.extensionsUsed.push(`KHR_texture_transform`)}beforeRoot(){return Zn(this,null,function*(){let e=this.parser.json,t=e.extensions?.VRM?.materialProperties;t&&(this._populateRenderQueueMap(t),t.forEach((t,n)=>{let r=e.materials?.[n];if(r==null){console.warn(`VRMMaterialsV0CompatPlugin: Attempt to use materials[${n}] of glTF but the material doesn't exist`);return}if(t.shader===`VRM/MToon`){let i=this._parseV0MToonProperties(t,r);e.materials[n]=i}else if(t.shader?.startsWith(`VRM/Unlit`)){let i=this._parseV0UnlitProperties(t,r);e.materials[n]=i}else t.shader===`VRM_USE_GLTFSHADER`||console.warn(`VRMMaterialsV0CompatPlugin: Unknown shader: ${t.shader}`)}))})}_parseV0MToonProperties(e,t){let n=e.keywordMap?._ALPHABLEND_ON??!1,r=e.floatProperties?._ZWrite===1&&n,i=this._v0ParseRenderQueue(e),a=e.keywordMap?._ALPHATEST_ON??!1,o=n?`BLEND`:a?`MASK`:`OPAQUE`,s=a?e.floatProperties?._Cutoff??.5:void 0,c=(e.floatProperties?._CullMode??2)===0,l=this._portTextureTransform(e),u=(e.vectorProperties?._Color??[1,1,1,1]).map((e,t)=>t===3?e:Qn(e)),d=e.textureProperties?._MainTex,f=d==null?void 0:{index:d,extensions:U({},l)},p=e.floatProperties?._BumpScale??1,m=e.textureProperties?._BumpMap,h=m==null?void 0:{index:m,scale:p,extensions:U({},l)},g=(e.vectorProperties?._EmissionColor??[0,0,0,1]).map(Qn),ee=e.textureProperties?._EmissionMap,_=ee==null?void 0:{index:ee,extensions:U({},l)},v=(e.vectorProperties?._ShadeColor??[.97,.81,.86,1]).map(Qn),te=e.textureProperties?._ShadeTexture,y=te==null?void 0:{index:te,extensions:U({},l)},b=e.floatProperties?._ShadeShift??0,x=e.floatProperties?._ShadeToony??.9;x=F.lerp(x,1,.5+.5*b),b=-b-(1-x);let S=e.floatProperties?._IndirectLightIntensity??.1,C=S?1-S:void 0,w=e.textureProperties?._SphereAdd,T=w==null?void 0:[1,1,1],E=w==null?void 0:{index:w},D=e.floatProperties?._RimLightingMix??0,O=e.textureProperties?._RimTexture,ne=O==null?void 0:{index:O,extensions:U({},l)},k=(e.vectorProperties?._RimColor??[0,0,0,1]).map(Qn),A=e.floatProperties?._RimFresnelPower??1,re=e.floatProperties?._RimLift??0,j=[`none`,`worldCoordinates`,`screenCoordinates`][e.floatProperties?._OutlineWidthMode??0],M=e.floatProperties?._OutlineWidth??0;M=.01*M;let ie=e.textureProperties?._OutlineWidthTexture,N=ie==null?void 0:{index:ie,extensions:U({},l)},P=(e.vectorProperties?._OutlineColor??[0,0,0]).map(Qn),ae=(e.floatProperties?._OutlineColorMode??0)===1?e.floatProperties?._OutlineLightingMix??1:0,oe=e.textureProperties?._UvAnimMaskTexture,se=oe==null?void 0:{index:oe,extensions:U({},l)},ce=e.floatProperties?._UvAnimScrollX??0,I=e.floatProperties?._UvAnimScrollY??0;I!=null&&(I=-I);let le=e.floatProperties?._UvAnimRotation??0,ue={specVersion:`1.0`,transparentWithZWrite:r,renderQueueOffsetNumber:i,shadeColorFactor:v,shadeMultiplyTexture:y,shadingShiftFactor:b,shadingToonyFactor:x,giEqualizationFactor:C,matcapFactor:T,matcapTexture:E,rimLightingMixFactor:D,rimMultiplyTexture:ne,parametricRimColorFactor:k,parametricRimFresnelPowerFactor:A,parametricRimLiftFactor:re,outlineWidthMode:j,outlineWidthFactor:M,outlineWidthMultiplyTexture:N,outlineColorFactor:P,outlineLightingMixFactor:ae,uvAnimationMaskTexture:se,uvAnimationScrollXSpeedFactor:ce,uvAnimationScrollYSpeedFactor:I,uvAnimationRotationSpeedFactor:le};return Xn(U({},t),{pbrMetallicRoughness:{baseColorFactor:u,baseColorTexture:f},normalTexture:h,emissiveTexture:_,emissiveFactor:g,alphaMode:o,alphaCutoff:s,doubleSided:c,extensions:{VRMC_materials_mtoon:ue}})}_parseV0UnlitProperties(e,t){let n=e.shader===`VRM/UnlitTransparentZWrite`,r=e.shader===`VRM/UnlitTransparent`||n,i=this._v0ParseRenderQueue(e),a=e.shader===`VRM/UnlitCutout`,o=r?`BLEND`:a?`MASK`:`OPAQUE`,s=a?e.floatProperties?._Cutoff??.5:void 0,c=this._portTextureTransform(e),l=(e.vectorProperties?._Color??[1,1,1,1]).map(Qn),u=e.textureProperties?._MainTex,d=u==null?void 0:{index:u,extensions:U({},c)},f={specVersion:`1.0`,transparentWithZWrite:n,renderQueueOffsetNumber:i,shadeColorFactor:l,shadeMultiplyTexture:d};return Xn(U({},t),{pbrMetallicRoughness:{baseColorFactor:l,baseColorTexture:d},alphaMode:o,alphaCutoff:s,extensions:{VRMC_materials_mtoon:f}})}_portTextureTransform(e){let t=e.vectorProperties?._MainTex;if(t==null)return{};let n=[t?.[0]??0,t?.[1]??0],r=[t?.[2]??1,t?.[3]??1];return n[1]=1-r[1]-n[1],{KHR_texture_transform:{offset:n,scale:r}}}_v0ParseRenderQueue(e){let t=e.shader===`VRM/UnlitTransparentZWrite`,n=e.keywordMap?._ALPHABLEND_ON!=null||e.shader===`VRM/UnlitTransparent`||t,r=e.floatProperties?._ZWrite===1||t,i=0;if(n){let t=e.renderQueue;t!=null&&(i=r?this._renderQueueMapTransparentZWrite.get(t):this._renderQueueMapTransparent.get(t))}return i}_populateRenderQueueMap(e){let t=new Set,n=new Set;e.forEach(e=>{let r=e.shader===`VRM/UnlitTransparentZWrite`,i=e.keywordMap?._ALPHABLEND_ON!=null||e.shader===`VRM/UnlitTransparent`||r,a=e.floatProperties?._ZWrite===1||r;if(i){let r=e.renderQueue;r!=null&&(a?n.add(r):t.add(r))}}),t.size>10&&console.warn(`VRMMaterialsV0CompatPlugin: This VRM uses ${t.size} render queues for Transparent materials while VRM 1.0 only supports up to 10 render queues. The model might not be rendered correctly.`),n.size>10&&console.warn(`VRMMaterialsV0CompatPlugin: This VRM uses ${n.size} render queues for TransparentZWrite materials while VRM 1.0 only supports up to 10 render queues. The model might not be rendered correctly.`),Array.from(t).sort().forEach((e,n)=>{let r=Math.min(Math.max(n-t.size+1,-9),0);this._renderQueueMapTransparent.set(e,r)}),Array.from(n).sort().forEach((e,t)=>{let n=Math.min(Math.max(t,0),9);this._renderQueueMapTransparentZWrite.set(e,n)})}},er=(e,t,n)=>new Promise((r,i)=>{var a=e=>{try{s(n.next(e))}catch(e){i(e)}},o=e=>{try{s(n.throw(e))}catch(e){i(e)}},s=e=>e.done?r(e.value):Promise.resolve(e.value).then(a,o);s((n=n.apply(e,t)).next())}),tr=new N,nr=class extends P{constructor(e){super(),this._attrPosition=new R(new Float32Array([0,0,0,0,0,0]),3),this._attrPosition.setUsage(Fe);let t=new i;t.setAttribute(`position`,this._attrPosition);let n=new f({color:16711935,depthTest:!1,depthWrite:!1});this._line=new Pe(t,n),this.add(this._line),this.constraint=e}updateMatrixWorld(e){tr.setFromMatrixPosition(this.constraint.destination.matrixWorld),this._attrPosition.setXYZ(0,tr.x,tr.y,tr.z),this.constraint.source&&tr.setFromMatrixPosition(this.constraint.source.matrixWorld),this._attrPosition.setXYZ(1,tr.x,tr.y,tr.z),this._attrPosition.needsUpdate=!0,super.updateMatrixWorld(e)}};function rr(e,t){return t.set(e.elements[12],e.elements[13],e.elements[14])}var ir=new N,ar=new N;function or(e,t){return e.decompose(ir,t,ar),t}function sr(e){return e.invert?e.invert():e.inverse(),e}var cr=class{constructor(e,t){this.destination=e,this.source=t,this.weight=1}},lr=new N,ur=new N,dr=new N,fr=new E,pr=new E,mr=new E,hr=class extends cr{get aimAxis(){return this._aimAxis}set aimAxis(e){this._aimAxis=e,this._v3AimAxis.set(e===`PositiveX`?1:e===`NegativeX`?-1:0,e===`PositiveY`?1:e===`NegativeY`?-1:0,e===`PositiveZ`?1:e===`NegativeZ`?-1:0)}get dependencies(){let e=new Set([this.source]);return this.destination.parent&&e.add(this.destination.parent),e}constructor(e,t){super(e,t),this._aimAxis=`PositiveX`,this._v3AimAxis=new N(1,0,0),this._dstRestQuat=new E}setInitState(){this._dstRestQuat.copy(this.destination.quaternion)}update(){this.destination.updateWorldMatrix(!0,!1),this.source.updateWorldMatrix(!0,!1);let e=fr.identity(),t=pr.identity();this.destination.parent&&(or(this.destination.parent.matrixWorld,e),sr(t.copy(e)));let n=lr.copy(this._v3AimAxis).applyQuaternion(this._dstRestQuat).applyQuaternion(e),r=rr(this.source.matrixWorld,ur).sub(rr(this.destination.matrixWorld,dr)).normalize(),i=mr.setFromUnitVectors(n,r).premultiply(t).multiply(e).multiply(this._dstRestQuat);this.destination.quaternion.copy(this._dstRestQuat).slerp(i,this.weight)}};function gr(e,t){let n=[e],r=e.parent;for(;r!==null;)n.unshift(r),r=r.parent;n.forEach(e=>{t(e)})}var _r=class{constructor(){this._constraints=new Set,this._objectConstraintsMap=new Map}get constraints(){return this._constraints}addConstraint(e){this._constraints.add(e);let t=this._objectConstraintsMap.get(e.destination);t??(t=new Set,this._objectConstraintsMap.set(e.destination,t)),t.add(e)}deleteConstraint(e){this._constraints.delete(e),this._objectConstraintsMap.get(e.destination).delete(e)}setInitState(){let e=new Set,t=new Set;for(let n of this._constraints)this._processConstraint(n,e,t,e=>e.setInitState())}update(){let e=new Set,t=new Set;for(let n of this._constraints)this._processConstraint(n,e,t,e=>e.update())}_processConstraint(e,t,n,r){if(n.has(e))return;if(t.has(e))throw Error(`VRMNodeConstraintManager: Circular dependency detected while updating constraints`);t.add(e);let i=e.dependencies;for(let e of i)gr(e,e=>{let i=this._objectConstraintsMap.get(e);if(i)for(let e of i)this._processConstraint(e,t,n,r)});r(e),n.add(e)}},vr=new E,yr=new E,br=class extends cr{get dependencies(){return new Set([this.source])}constructor(e,t){super(e,t),this._dstRestQuat=new E,this._invSrcRestQuat=new E}setInitState(){this._dstRestQuat.copy(this.destination.quaternion),sr(this._invSrcRestQuat.copy(this.source.quaternion))}update(){let e=vr.copy(this._invSrcRestQuat).multiply(this.source.quaternion),t=yr.copy(this._dstRestQuat).multiply(e);this.destination.quaternion.copy(this._dstRestQuat).slerp(t,this.weight)}},xr=new N,Sr=new E,Cr=new E,wr=class extends cr{get rollAxis(){return this._rollAxis}set rollAxis(e){this._rollAxis=e,this._v3RollAxis.set(+(e===`X`),+(e===`Y`),+(e===`Z`))}get dependencies(){return new Set([this.source])}constructor(e,t){super(e,t),this._rollAxis=`X`,this._v3RollAxis=new N(1,0,0),this._dstRestQuat=new E,this._invDstRestQuat=new E,this._invSrcRestQuatMulDstRestQuat=new E}setInitState(){this._dstRestQuat.copy(this.destination.quaternion),sr(this._invDstRestQuat.copy(this._dstRestQuat)),sr(this._invSrcRestQuatMulDstRestQuat.copy(this.source.quaternion)).multiply(this._dstRestQuat)}update(){let e=Sr.copy(this._invDstRestQuat).multiply(this.source.quaternion).multiply(this._invSrcRestQuatMulDstRestQuat),t=xr.copy(this._v3RollAxis).applyQuaternion(e),n=Cr.setFromUnitVectors(t,this._v3RollAxis).premultiply(this._dstRestQuat).multiply(e);this.destination.quaternion.copy(this._dstRestQuat).slerp(n,this.weight)}},Tr=new Set([`1.0`,`1.0-beta`]),Er=class e{get name(){return e.EXTENSION_NAME}constructor(e,t){this.parser=e,this.helperRoot=t?.helperRoot}afterRoot(e){return er(this,null,function*(){e.userData.vrmNodeConstraintManager=yield this._import(e)})}_import(t){return er(this,null,function*(){let n=this.parser.json;if(n.extensionsUsed?.indexOf(e.EXTENSION_NAME)===-1)return null;let r=new _r,i=yield this.parser.getDependencies(`node`);return i.forEach((t,a)=>{let o=n.nodes[a]?.extensions?.[e.EXTENSION_NAME];if(o==null)return;let s=o.specVersion;if(!Tr.has(s)){console.warn(`VRMNodeConstraintLoaderPlugin: Unknown ${e.EXTENSION_NAME} specVersion "${s}"`);return}let c=o.constraint;if(c.roll!=null){let e=this._importRollConstraint(t,i,c.roll);r.addConstraint(e)}else if(c.aim!=null){let e=this._importAimConstraint(t,i,c.aim);r.addConstraint(e)}else if(c.rotation!=null){let e=this._importRotationConstraint(t,i,c.rotation);r.addConstraint(e)}}),t.scene.updateMatrixWorld(),r.setInitState(),r})}_importRollConstraint(e,t,n){let{source:r,rollAxis:i,weight:a}=n,o=t[r],s=new wr(e,o);if(i!=null&&(s.rollAxis=i),a!=null&&(s.weight=a),this.helperRoot){let e=new nr(s);this.helperRoot.add(e)}return s}_importAimConstraint(e,t,n){let{source:r,aimAxis:i,weight:a}=n,o=t[r],s=new hr(e,o);if(i!=null&&(s.aimAxis=i),a!=null&&(s.weight=a),this.helperRoot){let e=new nr(s);this.helperRoot.add(e)}return s}_importRotationConstraint(e,t,n){let{source:r,weight:i}=n,a=t[r],o=new br(e,a);if(i!=null&&(o.weight=i),this.helperRoot){let e=new nr(o);this.helperRoot.add(e)}return o}};Er.EXTENSION_NAME=`VRMC_node_constraint`;var Dr=Er,Or=(e,t,n)=>new Promise((r,i)=>{var a=e=>{try{s(n.next(e))}catch(e){i(e)}},o=e=>{try{s(n.throw(e))}catch(e){i(e)}},s=e=>e.done?r(e.value):Promise.resolve(e.value).then(a,o);s((n=n.apply(e,t)).next())}),kr=class{},Ar=new N,jr=new N,Mr=class extends kr{get type(){return`capsule`}constructor(e){super(),this.offset=e?.offset??new N(0,0,0),this.tail=e?.tail??new N(0,0,0),this.radius=e?.radius??0,this.inside=e?.inside??!1}calculateCollision(e,t,n,r){Ar.setFromMatrixPosition(e),jr.subVectors(this.tail,this.offset).applyMatrix4(e),jr.sub(Ar);let i=jr.lengthSq();r.copy(t).sub(Ar);let a=jr.dot(r);a<=0||(i<=a||jr.multiplyScalar(a/i),r.sub(jr));let o=r.length(),s=this.inside?this.radius-n-o:o-n-this.radius;return s<0&&(r.multiplyScalar(1/o),this.inside&&r.negate()),s}},Nr=new N,Pr=new I,Fr=class extends kr{get type(){return`plane`}constructor(e){super(),this.offset=e?.offset??new N(0,0,0),this.normal=e?.normal??new N(0,0,1)}calculateCollision(e,t,n,r){r.setFromMatrixPosition(e),r.negate().add(t),Pr.getNormalMatrix(e),Nr.copy(this.normal).applyNormalMatrix(Pr).normalize();let i=r.dot(Nr)-n;return r.copy(Nr),i}},Ir=new N,Lr=class extends kr{get type(){return`sphere`}constructor(e){super(),this.offset=e?.offset??new N(0,0,0),this.radius=e?.radius??0,this.inside=e?.inside??!1}calculateCollision(e,t,n,r){r.subVectors(t,Ir.setFromMatrixPosition(e));let i=r.length(),a=this.inside?this.radius-n-i:i-n-this.radius;return a<0&&(r.multiplyScalar(1/i),this.inside&&r.negate()),a}},W=new N,Rr=class extends i{constructor(e){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new N,this._currentTail=new N,this._shape=e,this._attrPos=new R(new Float32Array(396),3),this.setAttribute(`position`,this._attrPos),this._attrIndex=new R(new Uint16Array(264),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let e=!1,t=this._shape.radius/this.worldScale;this._currentRadius!==t&&(this._currentRadius=t,e=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),e=!0);let n=W.copy(this._shape.tail).divideScalar(this.worldScale);this._currentTail.distanceToSquared(n)>1e-10&&(this._currentTail.copy(n),e=!0),e&&this._buildPosition()}_buildPosition(){W.copy(this._currentTail).sub(this._currentOffset);let e=W.length()/this._currentRadius;for(let t=0;t<=16;t++){let n=t/16*Math.PI;this._attrPos.setXYZ(t,-Math.sin(n),-Math.cos(n),0),this._attrPos.setXYZ(17+t,e+Math.sin(n),Math.cos(n),0),this._attrPos.setXYZ(34+t,-Math.sin(n),0,-Math.cos(n)),this._attrPos.setXYZ(51+t,e+Math.sin(n),0,Math.cos(n))}for(let t=0;t<32;t++){let n=t/16*Math.PI;this._attrPos.setXYZ(68+t,0,Math.sin(n),Math.cos(n)),this._attrPos.setXYZ(100+t,e,Math.sin(n),Math.cos(n))}let t=Math.atan2(W.y,Math.sqrt(W.x*W.x+W.z*W.z)),n=-Math.atan2(W.z,W.x);this.rotateZ(t),this.rotateY(n),this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<34;e++){let t=(e+1)%34;this._attrIndex.setXY(e*2,e,t),this._attrIndex.setXY(68+e*2,34+e,34+t)}for(let e=0;e<32;e++){let t=(e+1)%32;this._attrIndex.setXY(136+e*2,68+e,68+t),this._attrIndex.setXY(200+e*2,100+e,100+t)}this._attrIndex.needsUpdate=!0}},zr=class extends i{constructor(e){super(),this.worldScale=1,this._currentOffset=new N,this._currentNormal=new N,this._shape=e,this._attrPos=new R(new Float32Array(18),3),this.setAttribute(`position`,this._attrPos),this._attrIndex=new R(new Uint16Array(10),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let e=!1;this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),e=!0),this._currentNormal.equals(this._shape.normal)||(this._currentNormal.copy(this._shape.normal),e=!0),e&&this._buildPosition()}_buildPosition(){this._attrPos.setXYZ(0,-.5,-.5,0),this._attrPos.setXYZ(1,.5,-.5,0),this._attrPos.setXYZ(2,.5,.5,0),this._attrPos.setXYZ(3,-.5,.5,0),this._attrPos.setXYZ(4,0,0,0),this._attrPos.setXYZ(5,0,0,.25),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this.lookAt(this._currentNormal),this._attrPos.needsUpdate=!0}_buildIndex(){this._attrIndex.setXY(0,0,1),this._attrIndex.setXY(2,1,2),this._attrIndex.setXY(4,2,3),this._attrIndex.setXY(6,3,0),this._attrIndex.setXY(8,4,5),this._attrIndex.needsUpdate=!0}},Br=class extends i{constructor(e){super(),this.worldScale=1,this._currentRadius=0,this._currentOffset=new N,this._shape=e,this._attrPos=new R(new Float32Array(288),3),this.setAttribute(`position`,this._attrPos),this._attrIndex=new R(new Uint16Array(192),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let e=!1,t=this._shape.radius/this.worldScale;this._currentRadius!==t&&(this._currentRadius=t,e=!0),this._currentOffset.equals(this._shape.offset)||(this._currentOffset.copy(this._shape.offset),e=!0),e&&this._buildPosition()}_buildPosition(){for(let e=0;e<32;e++){let t=e/16*Math.PI;this._attrPos.setXYZ(e,Math.cos(t),Math.sin(t),0),this._attrPos.setXYZ(32+e,0,Math.cos(t),Math.sin(t)),this._attrPos.setXYZ(64+e,Math.sin(t),0,Math.cos(t))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentOffset.x,this._currentOffset.y,this._currentOffset.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<32;e++){let t=(e+1)%32;this._attrIndex.setXY(e*2,e,t),this._attrIndex.setXY(64+e*2,32+e,32+t),this._attrIndex.setXY(128+e*2,64+e,64+t)}this._attrIndex.needsUpdate=!0}},Vr=new N,Hr=class extends P{constructor(e){if(super(),this.matrixAutoUpdate=!1,this.collider=e,this.collider.shape instanceof Lr)this._geometry=new Br(this.collider.shape);else if(this.collider.shape instanceof Mr)this._geometry=new Rr(this.collider.shape);else if(this.collider.shape instanceof Fr)this._geometry=new zr(this.collider.shape);else throw Error(`VRMSpringBoneColliderHelper: Unknown collider shape type detected`);let t=new f({color:16711935,depthTest:!1,depthWrite:!1});this._line=new Se(this._geometry,t),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(e){this.collider.updateWorldMatrix(!0,!1),this.matrix.copy(this.collider.matrixWorld);let t=this.matrix.elements;this._geometry.worldScale=Vr.set(t[0],t[1],t[2]).length(),this._geometry.update(),super.updateMatrixWorld(e)}},Ur=class extends i{constructor(e){super(),this.worldScale=1,this._currentRadius=0,this._currentTail=new N,this._springBone=e,this._attrPos=new R(new Float32Array(294),3),this.setAttribute(`position`,this._attrPos),this._attrIndex=new R(new Uint16Array(194),1),this.setIndex(this._attrIndex),this._buildIndex(),this.update()}update(){let e=!1,t=this._springBone.settings.hitRadius/this.worldScale;this._currentRadius!==t&&(this._currentRadius=t,e=!0),this._currentTail.equals(this._springBone.initialLocalChildPosition)||(this._currentTail.copy(this._springBone.initialLocalChildPosition),e=!0),e&&this._buildPosition()}_buildPosition(){for(let e=0;e<32;e++){let t=e/16*Math.PI;this._attrPos.setXYZ(e,Math.cos(t),Math.sin(t),0),this._attrPos.setXYZ(32+e,0,Math.cos(t),Math.sin(t)),this._attrPos.setXYZ(64+e,Math.sin(t),0,Math.cos(t))}this.scale(this._currentRadius,this._currentRadius,this._currentRadius),this.translate(this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.setXYZ(96,0,0,0),this._attrPos.setXYZ(97,this._currentTail.x,this._currentTail.y,this._currentTail.z),this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<32;e++){let t=(e+1)%32;this._attrIndex.setXY(e*2,e,t),this._attrIndex.setXY(64+e*2,32+e,32+t),this._attrIndex.setXY(128+e*2,64+e,64+t)}this._attrIndex.setXY(192,96,97),this._attrIndex.needsUpdate=!0}},Wr=new N,Gr=class extends P{constructor(e){super(),this.matrixAutoUpdate=!1,this.springBone=e,this._geometry=new Ur(this.springBone);let t=new f({color:16776960,depthTest:!1,depthWrite:!1});this._line=new Se(this._geometry,t),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(e){this.springBone.bone.updateWorldMatrix(!0,!1),this.matrix.copy(this.springBone.bone.matrixWorld);let t=this.matrix.elements;this._geometry.worldScale=Wr.set(t[0],t[1],t[2]).length(),this._geometry.update(),super.updateMatrixWorld(e)}},Kr=new N(1,0,0),qr=new N(0,1,0),Jr=new N(0,-1,0),Yr=new E,Xr=class{get internalTotalRotationCache(){return this._totalRotationCache}constructor(){this.rotation=new E,this._totalRotationCache=new E,this._totalRotationInvCache=new E}internalPrecalcRotation(e,t){t.equals(Jr)?Yr.setFromAxisAngle(Kr,Math.PI):Yr.setFromUnitVectors(qr,t),this._totalRotationCache.copy(e).multiply(Yr).multiply(this.rotation),this._totalRotationInvCache.copy(this._totalRotationCache).invert()}},Zr=Math.sqrt(2**-52),Qr=class extends Xr{constructor(e){super(),this.angle=F.clamp(e?.angle??Math.PI,0,Math.PI),this.rotation=e?.rotation??new E}calculateLimit(e){e.applyQuaternion(this._totalRotationInvCache);let t=Math.cos(this.angle),n=!1;if(e.y<t){n=!0;let r=1-e.y*e.y;if(r<Zr)e.x=0,e.z=Math.sqrt(1-t*t);else{let n=Math.sqrt((1-t*t)/r);e.x*=n,e.z*=n}e.y=t}return e.applyQuaternion(this._totalRotationCache),n}},$r=4,G=4*$r,ei=class extends i{constructor(e){super(),this._limit=e,this._currentAngle=e.angle,this._attrPos=new R(new Float32Array(3*(G+1)),3),this.setAttribute(`position`,this._attrPos),this._attrIndex=new R(new Uint16Array(2*(G+4)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let e=!1;this._currentAngle!==this._limit.angle&&(this._currentAngle=this._limit.angle,e=!0),e&&this._buildPosition()}_buildPosition(){let e=Math.cos(this._currentAngle),t=Math.sin(this._currentAngle);for(let n=0;n<G;n++){let r=2*Math.PI*(n/G);this._attrPos.setXYZ(n,t*Math.cos(r),e,t*Math.sin(r))}this._attrPos.setXYZ(G,0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<G;e++){let t=(e+1)%G;this._attrIndex.setXY(e*2,e,t)}this._attrIndex.setXY(G*2,G,0),this._attrIndex.setXY(G*2+2,G,$r),this._attrIndex.setXY(G*2+4,G,2*$r),this._attrIndex.setXY(G*2+6,G,3*$r),this._attrIndex.needsUpdate=!0}},ti=Math.sqrt(2**-52),ni=class extends Xr{constructor(e){super(),this.angle=F.clamp(e?.angle??Math.PI,0,Math.PI),this.rotation=e?.rotation??new E}calculateLimit(e){e.applyQuaternion(this._totalRotationInvCache);let t=!1,n=e.y*e.y+e.z*e.z;if(n<ti)t=!0,e.set(0,1,0);else{if(e.x!==0){t=!0;let r=1/Math.sqrt(n);e.set(0,e.y*r,e.z*r)}let r=Math.cos(this.angle);if(e.y<r){t=!0;let n=Math.sqrt(1-r*r),i=e.z<0?-1:1;e.y=r,e.z=n*i}}return e.applyQuaternion(this._totalRotationCache),t}},K=17,ri=class extends i{constructor(e){super(),this._limit=e,this._currentAngle=e.angle,this._attrPos=new R(new Float32Array(3*(K+1)),3),this.setAttribute(`position`,this._attrPos),this._attrIndex=new R(new Uint16Array(2*(K+1)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let e=!1;this._currentAngle!==this._limit.angle&&(this._currentAngle=this._limit.angle,e=!0),e&&this._buildPosition()}_buildPosition(){for(let e=0;e<K;e++){let t=this._currentAngle*(2*(e/(K-1))-1);this._attrPos.setXYZ(e,0,Math.cos(t),Math.sin(t))}this._attrPos.setXYZ(K,0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<K-1;e++)this._attrIndex.setXY(e*2,e,e+1);this._attrIndex.setXY(K*2-2,K-1,K),this._attrIndex.setXY(K*2,K,0),this._attrIndex.needsUpdate=!0}},ii=Math.sqrt(2**-52),ai=class extends Xr{constructor(e){super(),this.pitch=F.clamp(e?.pitch??Math.PI,0,Math.PI),this.yaw=F.clamp(e?.yaw??Math.PI/2,0,Math.PI/2),this.rotation=e?.rotation??new E}calculateLimit(e){e.applyQuaternion(this._totalRotationInvCache);let t=!1,n;n=e.y<-1+ii?Math.PI:Math.abs(e.x)>1-ii?0:Math.atan2(e.z,e.y);let r=Math.asin(F.clamp(e.x,-1,1));Math.abs(n)>this.pitch&&(t=!0,n=this.pitch*Math.sign(n)),Math.abs(r)>this.yaw&&(t=!0,r=this.yaw*Math.sign(r));let i=Math.cos(r),a=Math.sin(r);return e.set(a,i*Math.cos(n),i*Math.sin(n)),e.applyQuaternion(this._totalRotationCache),t}},q=17,oi=class extends i{constructor(e){super(),this._limit=e,this._currentPitch=e.pitch,this._currentYaw=e.yaw,this._attrPos=new R(new Float32Array(3*(q+4*(q-1)+1)),3),this.setAttribute(`position`,this._attrPos),this._attrIndex=new R(new Uint16Array(2*(5*(q-1)+6)),1),this.setIndex(this._attrIndex),this._buildIndex(),this._buildPosition()}update(){let e=!1;this._currentPitch!==this._limit.pitch&&(this._currentPitch=this._limit.pitch,e=!0),this._currentYaw!==this._limit.yaw&&(this._currentYaw=this._limit.yaw,e=!0),e&&this._buildPosition()}_buildPosition(){for(let e=0;e<q;e++){let t=this._currentPitch*(2*(e/(q-1))-1);this._attrPos.setXYZ(e,0,Math.cos(t),Math.sin(t))}{let e=Math.cos(this._currentYaw),t=Math.sin(this._currentYaw);for(let n=0;n<q-1;n++){let r=this._currentPitch*(2*(n/(q-1))-1),i=Math.cos(r),a=Math.sin(r);this._attrPos.setXYZ(q+n,t,e*i,e*a),this._attrPos.setXYZ(q+2*(q-1)+n,-t,e*i,-e*a)}}{let e=Math.cos(this._currentPitch),t=Math.sin(this._currentPitch);for(let n=0;n<q-1;n++){let r=this._currentYaw*(2*(n/(q-1))-1),i=Math.cos(r),a=Math.sin(r);this._attrPos.setXYZ(q+q-1+n,-a,i*e,i*t),this._attrPos.setXYZ(q+3*(q-1)+n,a,i*e,-i*t)}}this._attrPos.setXYZ(q+4*(q-1),0,0,0),this._attrPos.needsUpdate=!0}_buildIndex(){for(let e=0;e<q-1;e++)this._attrIndex.setXY(e*2,e,e+1);for(let e=0;e<4*(q-1);e++){let t=(e+1)%(4*(q-1));this._attrIndex.setXY(2*(q-1+e),q+e,q+t)}this._attrIndex.setXY(2*(5*(q-1)),q+4*(q-1),0),this._attrIndex.setXY(2*(5*(q-1)+1),q+4*(q-1),q-1),this._attrIndex.setXY(2*(5*(q-1)+2),q+4*(q-1),q),this._attrIndex.setXY(2*(5*(q-1)+3),q+4*(q-1),q+(q-1)),this._attrIndex.setXY(2*(5*(q-1)+4),q+4*(q-1),q+2*(q-1)),this._attrIndex.setXY(2*(5*(q-1)+5),q+4*(q-1),q+3*(q-1)),this._attrIndex.needsUpdate=!0}},si=new N,ci=new N,li=class extends P{constructor(e,t){if(super(),this.matrixAutoUpdate=!1,this.limit=e,this.joint=t,this.limit instanceof Qr)this._geometry=new ei(this.limit);else if(this.limit instanceof ni)this._geometry=new ri(this.limit);else if(this.limit instanceof ai)this._geometry=new oi(this.limit);else throw Error(`VRMSpringBoneLimitHelper: Unknown limit type detected`);let n=new f({color:65535,depthTest:!1,depthWrite:!1});this._line=new Se(this._geometry,n),this.add(this._line)}dispose(){this._geometry.dispose()}updateMatrixWorld(e){this.joint.bone.updateWorldMatrix(!0,!1),this.joint.bone.getWorldPosition(si),ci.setScalar(.5*this.joint.worldSpaceBoneLength),this.matrix.compose(si,this.limit.internalTotalRotationCache,ci),this._geometry.update(),super.updateMatrixWorld(e)}},ui=class extends Ne{constructor(e){super(),this.colliderMatrix=new w,this.shape=e}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),di(this.colliderMatrix,this.matrixWorld,this.shape.offset)}};function di(e,t,n){let r=t.elements;e.copy(t),n&&(e.elements[12]=r[0]*n.x+r[4]*n.y+r[8]*n.z+r[12],e.elements[13]=r[1]*n.x+r[5]*n.y+r[9]*n.z+r[13],e.elements[14]=r[2]*n.x+r[6]*n.y+r[10]*n.z+r[14])}var fi=new w;function pi(e){return e.invert?e.invert():e.getInverse(fi.copy(e)),e}var mi=class{constructor(e){this._inverseCache=new w,this._shouldUpdateInverse=!0,this.matrix=e;let t={set:(e,t,n)=>(this._shouldUpdateInverse=!0,e[t]=n,!0)};this._originalElements=e.elements,e.elements=new Proxy(e.elements,t)}get inverse(){return this._shouldUpdateInverse&&=(pi(this._inverseCache.copy(this.matrix)),!1),this._inverseCache}revert(){this.matrix.elements=this._originalElements}},hi=new N,gi=new N;function _i(e,t){return e.matrixWorld.decompose(hi,t,gi),t}var vi=new w,yi=new N,bi=new N,xi=new E,Si=new w,Ci=new w,wi=new N,Ti=new N,Ei=class{constructor(e,t,n={},r=[]){this._currentTail=new N,this._prevTail=new N,this._boneAxis=new N,this._worldSpaceBoneLength=0,this._center=null,this._initialLocalMatrix=new w,this._initialLocalRotation=new E,this._initialLocalChildPosition=new N,this.bone=e,this.bone.matrixAutoUpdate=!1,this.child=t,this.settings={hitRadius:n.hitRadius??0,stiffness:n.stiffness??1,gravityPower:n.gravityPower??0,gravityDir:n.gravityDir?.clone()??new N(0,-1,0),dragForce:n.dragForce??.4},this.limit=null,this.colliderGroups=r}get worldSpaceBoneLength(){return this._worldSpaceBoneLength}get dependencies(){let e=new Set,t=this.bone.parent;t&&e.add(t);for(let t=0;t<this.colliderGroups.length;t++)for(let n=0;n<this.colliderGroups[t].colliders.length;n++)e.add(this.colliderGroups[t].colliders[n]);return e}get center(){return this._center}set center(e){this._center?.userData.inverseCacheProxy&&(this._center.userData.inverseCacheProxy.revert(),delete this._center.userData.inverseCacheProxy),this._center=e,this._center&&(this._center.userData.inverseCacheProxy||(this._center.userData.inverseCacheProxy=new mi(this._center.matrixWorld)))}get initialLocalChildPosition(){return this._initialLocalChildPosition}get _parentMatrixWorld(){return this.bone.parent?this.bone.parent.matrixWorld:vi}setInitState(){this._initialLocalMatrix.copy(this.bone.matrix),this._initialLocalRotation.copy(this.bone.quaternion),this.child?this._initialLocalChildPosition.copy(this.child.position):this._initialLocalChildPosition.copy(this.bone.position).normalize().multiplyScalar(.07);let e=this._getMatrixWorldToCenter();this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(e),this._prevTail.copy(this._currentTail),this._boneAxis.copy(this._initialLocalChildPosition).normalize()}reset(){this.bone.quaternion.copy(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix);let e=this._getMatrixWorldToCenter();this.bone.localToWorld(this._currentTail.copy(this._initialLocalChildPosition)).applyMatrix4(e),this._prevTail.copy(this._currentTail)}update(e){var t;if(e<=0)return;this._calcWorldSpaceBoneLength(),Si.copy(this._parentMatrixWorld).multiply(this._initialLocalMatrix),Ci.copy(Si).invert(),wi.setFromMatrixPosition(this.bone.matrixWorld),this.limit&&(this.bone.parent?_i(this.bone.parent,xi):xi.identity(),xi.multiply(this._initialLocalRotation).normalize(),this.limit.internalPrecalcRotation(xi,this._boneAxis));let n=bi.copy(this._boneAxis).transformDirection(Si);Ti.copy(this._currentTail).add(yi.subVectors(this._currentTail,this._prevTail).multiplyScalar(1-this.settings.dragForce)).applyMatrix4(this._getMatrixCenterToWorld()).addScaledVector(n,this.settings.stiffness*e).addScaledVector(this.settings.gravityDir,this.settings.gravityPower*e),Ti.sub(wi).normalize(),(t=this.limit)==null||t.calculateLimit(Ti),Ti.multiplyScalar(this._worldSpaceBoneLength).add(wi),this._collision(Ti),this._prevTail.copy(this._currentTail),this._currentTail.copy(Ti).applyMatrix4(this._getMatrixWorldToCenter()),this.bone.quaternion.setFromUnitVectors(this._boneAxis,yi.copy(Ti).applyMatrix4(Ci).normalize()).premultiply(this._initialLocalRotation),this.bone.updateMatrix(),this.bone.matrixWorld.multiplyMatrices(this._parentMatrixWorld,this.bone.matrix)}_collision(e){var t;for(let n=0;n<this.colliderGroups.length;n++)for(let r=0;r<this.colliderGroups[n].colliders.length;r++){let i=this.colliderGroups[n].colliders[r],a=i.shape.calculateCollision(i.colliderMatrix,e,this.settings.hitRadius,yi);a<0&&(e.addScaledVector(yi,-a),e.sub(wi).normalize(),(t=this.limit)==null||t.calculateLimit(e),e.multiplyScalar(this._worldSpaceBoneLength).add(wi))}}_calcWorldSpaceBoneLength(){yi.setFromMatrixPosition(this.bone.matrixWorld),this.child?bi.setFromMatrixPosition(this.child.matrixWorld):(bi.copy(this._initialLocalChildPosition),bi.applyMatrix4(this.bone.matrixWorld)),this._worldSpaceBoneLength=yi.sub(bi).length()}_getMatrixCenterToWorld(){return this._center?this._center.matrixWorld:vi}_getMatrixWorldToCenter(){return this._center?this._center.userData.inverseCacheProxy.inverse:vi}};function Di(e,t){let n=[],r=e;for(;r!==null;)n.unshift(r),r=r.parent;n.forEach(e=>{t(e)})}function Oi(e,t){e.children.forEach(e=>{t(e)||Oi(e,t)})}function ki(e){let t=new Map;for(let n of e){let r=n;do{let n=(t.get(r)??0)+1;if(n===e.size)return r;t.set(r,n),r=r.parent}while(r!==null)}return null}var Ai=class{constructor(){this._joints=new Set,this._sortedJoints=[],this._hasWarnedCircularDependency=!1,this._ancestors=[],this._objectSpringBonesMap=new Map,this._isSortedJointsDirty=!1,this._relevantChildrenUpdated=this._relevantChildrenUpdated.bind(this)}get joints(){return this._joints}get springBones(){return console.warn(`VRMSpringBoneManager: springBones is deprecated. use joints instead.`),this._joints}get colliderGroups(){let e=new Set;return this._joints.forEach(t=>{t.colliderGroups.forEach(t=>{e.add(t)})}),Array.from(e)}get colliders(){let e=new Set;return this.colliderGroups.forEach(t=>{t.colliders.forEach(t=>{e.add(t)})}),Array.from(e)}addJoint(e){this._joints.add(e);let t=this._objectSpringBonesMap.get(e.bone);t??(t=new Set,this._objectSpringBonesMap.set(e.bone,t)),t.add(e),this._isSortedJointsDirty=!0}addSpringBone(e){console.warn(`VRMSpringBoneManager: addSpringBone() is deprecated. use addJoint() instead.`),this.addJoint(e)}deleteJoint(e){this._joints.delete(e),this._objectSpringBonesMap.get(e.bone).delete(e),this._isSortedJointsDirty=!0}deleteSpringBone(e){console.warn(`VRMSpringBoneManager: deleteSpringBone() is deprecated. use deleteJoint() instead.`),this.deleteJoint(e)}setInitState(){this._sortJoints();for(let e=0;e<this._sortedJoints.length;e++){let t=this._sortedJoints[e];t.bone.updateMatrix(),t.bone.updateWorldMatrix(!1,!1),t.setInitState()}}reset(){this._sortJoints();for(let e=0;e<this._sortedJoints.length;e++){let t=this._sortedJoints[e];t.bone.updateMatrix(),t.bone.updateWorldMatrix(!1,!1),t.reset()}}update(e){this._sortJoints();for(let e=0;e<this._ancestors.length;e++)this._ancestors[e].updateWorldMatrix(e===0,!1);for(let t=0;t<this._sortedJoints.length;t++){let n=this._sortedJoints[t];n.bone.updateMatrix(),n.bone.updateWorldMatrix(!1,!1),n.update(e),Oi(n.bone,this._relevantChildrenUpdated)}}_sortJoints(){if(!this._isSortedJointsDirty)return;let e=[],t=new Set,n=new Set,r=new Set;for(let i of this._joints)this._insertJointSort(i,t,n,e,r);this._sortedJoints=e;let i=ki(r);this._ancestors=[],i&&(this._ancestors.push(i),Oi(i,e=>(this._objectSpringBonesMap.get(e)?.size??0)>0||(this._ancestors.push(e),!1))),this._isSortedJointsDirty=!1}_insertJointSort(e,t,n,r,i){if(n.has(e))return;if(t.has(e)){this._hasWarnedCircularDependency||=(console.warn(`VRMSpringBoneManager: Circular dependency detected`),!0);return}t.add(e);let a=e.dependencies;for(let e of a){let a=!1,o=null;Di(e,e=>{let s=this._objectSpringBonesMap.get(e);if(s)for(let e of s)a=!0,this._insertJointSort(e,t,n,r,i);else a||(o=e)}),o&&i.add(o)}r.push(e),n.add(e)}_relevantChildrenUpdated(e){return(this._objectSpringBonesMap.get(e)?.size??0)>0||(e.updateWorldMatrix(!1,!1),!1)}},ji=`VRMC_springBone_extended_collider`,Mi=`VRMC_springBone_limit`,Ni=new Set([`1.0`,`1.0-beta`]),Pi=new Set([`1.0`]),Fi=new Set([`1.0`,`1.0-draft`]),Ii=class e{get name(){return e.EXTENSION_NAME}constructor(e,t){this.parser=e,this.jointHelperRoot=t?.jointHelperRoot,this.colliderHelperRoot=t?.colliderHelperRoot,this.limitHelperRoot=t?.limitHelperRoot,this.useExtendedColliders=t?.useExtendedColliders??!0,this.useLimits=t?.useLimits??!0}afterRoot(e){return Or(this,null,function*(){e.userData.vrmSpringBoneManager=yield this._import(e)})}_import(e){return Or(this,null,function*(){return(yield this._v1Import(e))??(yield this._v0Import(e))??null})}_v1Import(t){return Or(this,null,function*(){var n;let r=t.parser.json;if(r.extensionsUsed?.indexOf(e.EXTENSION_NAME)===-1)return null;let i=new Ai,a=yield t.parser.getDependencies(`node`),o=r.extensions?.[e.EXTENSION_NAME];if(!o)return null;let s=o.specVersion;if(!Ni.has(s))return console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${e.EXTENSION_NAME} specVersion "${s}"`),null;let c=o.colliders?.map((t,n)=>{let r=a[t.node];if(r==null)return console.warn(`VRMSpringBoneLoaderPlugin: The collider #${n} attempted to reference a node #${t.node} but not found. Skipping the collider`),null;let i=t.shape,o=t.extensions?.[ji];if(this.useExtendedColliders&&o!=null){let t=o.specVersion;if(!Pi.has(t))console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${ji} specVersion "${t}". Fallbacking to the ${e.EXTENSION_NAME} definition`);else{let e=o.shape;if(e.sphere)return this._importSphereCollider(r,{offset:new N().fromArray(e.sphere.offset??[0,0,0]),radius:e.sphere.radius??0,inside:e.sphere.inside??!1});if(e.capsule)return this._importCapsuleCollider(r,{offset:new N().fromArray(e.capsule.offset??[0,0,0]),radius:e.capsule.radius??0,tail:new N().fromArray(e.capsule.tail??[0,0,0]),inside:e.capsule.inside??!1});if(e.plane)return this._importPlaneCollider(r,{offset:new N().fromArray(e.plane.offset??[0,0,0]),normal:new N().fromArray(e.plane.normal??[0,0,1])})}}if(i.sphere)return this._importSphereCollider(r,{offset:new N().fromArray(i.sphere.offset??[0,0,0]),radius:i.sphere.radius??0,inside:!1});if(i.capsule)return this._importCapsuleCollider(r,{offset:new N().fromArray(i.capsule.offset??[0,0,0]),radius:i.capsule.radius??0,tail:new N().fromArray(i.capsule.tail??[0,0,0]),inside:!1});console.warn(`VRMSpringBoneLoaderPlugin: The collider #${n} has no valid shape. Skipping the collider`)}),l=o.colliderGroups?.map((e,t)=>({colliders:(e.colliders??[]).map(e=>c?.[e]??(console.warn(`VRMSpringBoneLoaderPlugin: The collider group #${t} attempted to reference a collider #${e} but not found. Skipping the collider`),null)).filter(e=>e!=null),name:e.name}));return(n=o.springs)==null||n.forEach((e,t)=>{let n=e.joints;if(n==null){console.warn(`VRMSpringBoneLoaderPlugin: The spring #${t} has no joints. Skipping the spring`);return}let r=e.colliderGroups?.map(e=>l?.[e]??(console.warn(`VRMSpringBoneLoaderPlugin: The spring #${t} attempted to reference a collider group #${e} but not found. Skipping the collider group`),null)).filter(e=>e!=null),o=e.center==null?void 0:a[e.center],s;n.forEach(e=>{if(s){let t=s.node,n=a[t],c=e.node,l=a[c],u={hitRadius:s.hitRadius,dragForce:s.dragForce,gravityPower:s.gravityPower,stiffness:s.stiffness,gravityDir:s.gravityDir==null?void 0:new N().fromArray(s.gravityDir)},d=this._importJoint(n,l,u,r);o&&(d.center=o);let f=this._tryImportLimitFromSchema(d,s);f&&(d.limit=f),i.addJoint(d)}s=e})}),i.setInitState(),i})}_v0Import(e){return Or(this,null,function*(){let t=e.parser.json;if(t.extensionsUsed?.indexOf(`VRM`)===-1)return null;let n=t.extensions?.VRM?.secondaryAnimation;if(!n)return null;let r=n?.boneGroups;if(!r)return null;let i=new Ai,a=yield e.parser.getDependencies(`node`),o=n.colliderGroups?.map((e,t)=>{let n=a[e.node];return n==null?(console.warn(`VRMSpringBoneLoaderPlugin: The collider group #${t} attempted to reference a node #${e.node} but not found. Skipping the collider group`),null):{colliders:(e.colliders??[]).map((e,t)=>{let r=new N(0,0,0);return e.offset&&r.set(e.offset.x??0,e.offset.y??0,e.offset.z?-e.offset.z:0),this._importSphereCollider(n,{offset:r,radius:e.radius??0,inside:!1})})}});return r?.forEach((e,t)=>{let n=e.bones;n&&n.forEach(n=>{let r=a[n];if(r==null){console.warn(`VRMSpringBoneLoaderPlugin: The spring bone group #${t} attempted to reference a node #${n} but not found. Skipping the node`);return}let s=new N;e.gravityDir?s.set(e.gravityDir.x??0,e.gravityDir.y??0,e.gravityDir.z??0):s.set(0,-1,0);let c=e.center==null?void 0:a[e.center],l={hitRadius:e.hitRadius,dragForce:e.dragForce,gravityPower:e.gravityPower,stiffness:e.stiffiness,gravityDir:s},u=e.colliderGroups?.map(e=>o?.[e]??(console.warn(`VRMSpringBoneLoaderPlugin: The spring #${t} attempted to reference a collider group #${e} but not found. Skipping the collider group`),null)).filter(e=>e!=null);r.traverse(e=>{let t=e.children[0]??null,n=this._importJoint(e,t,l,u);c&&(n.center=c),i.addJoint(n)})})}),e.scene.updateMatrixWorld(),i.setInitState(),i})}_importJoint(e,t,n,r){let i=new Ei(e,t,n,r);if(this.jointHelperRoot){let e=new Gr(i);this.jointHelperRoot.add(e),e.renderOrder=this.jointHelperRoot.renderOrder}return i}_importSphereCollider(e,t){let n=new ui(new Lr(t));if(e.add(n),this.colliderHelperRoot){let e=new Hr(n);this.colliderHelperRoot.add(e),e.renderOrder=this.colliderHelperRoot.renderOrder}return n}_importCapsuleCollider(e,t){let n=new ui(new Mr(t));if(e.add(n),this.colliderHelperRoot){let e=new Hr(n);this.colliderHelperRoot.add(e),e.renderOrder=this.colliderHelperRoot.renderOrder}return n}_importPlaneCollider(e,t){let n=new ui(new Fr(t));if(e.add(n),this.colliderHelperRoot){let e=new Hr(n);this.colliderHelperRoot.add(e),e.renderOrder=this.colliderHelperRoot.renderOrder}return n}_importLimitCone(e,t){let n=new Qr(t);if(this.limitHelperRoot){let t=new li(n,e);this.limitHelperRoot.add(t),t.renderOrder=this.limitHelperRoot.renderOrder}return n}_importLimitHinge(e,t){let n=new ni(t);if(this.limitHelperRoot){let t=new li(n,e);this.limitHelperRoot.add(t),t.renderOrder=this.limitHelperRoot.renderOrder}return n}_importLimitSpherical(e,t){let n=new ai(t);if(this.limitHelperRoot){let t=new li(n,e);this.limitHelperRoot.add(t),t.renderOrder=this.limitHelperRoot.renderOrder}return n}_tryImportLimitFromSchema(e,t){if(!this.useLimits)return;let n=t.extensions?.[Mi];if(n!=null){let t=n.specVersion;if(!Fi.has(t))console.warn(`VRMSpringBoneLoaderPlugin: Unknown ${Mi} specVersion "${t}". Ignoring the limit`);else{t===`1.0-draft`&&console.warn(`VRMSpringBoneLoaderPlugin: Using a draft spec version of ${Mi}: 1.0-draft. Some behaviors may be different. Consider updating the model file.`);let r=n.limit;if(r.cone)return this._importLimitCone(e,{angle:r.cone.angle,rotation:new E().fromArray(r.cone.rotation??[0,0,0,1])});if(r.hinge)return this._importLimitHinge(e,{angle:r.hinge.angle,rotation:new E().fromArray(r.hinge.rotation??[0,0,0,1])});if(r.spherical)return this._importLimitSpherical(e,{pitch:r.spherical.pitch,yaw:r.spherical.yaw,rotation:new E().fromArray(r.spherical.rotation??[0,0,0,1])});console.warn(`VRMSpringBoneLoaderPlugin: Unknown limit type. Ignoring the limit`);return}}}};Ii.EXTENSION_NAME=`VRMC_springBone`;var Li=Ii,Ri=class{get name(){return`VRMLoaderPlugin`}constructor(e,t){this.parser=e;let n=t?.helperRoot,r=t?.autoUpdateHumanBones;this.expressionPlugin=t?.expressionPlugin??new dt(e),this.firstPersonPlugin=t?.firstPersonPlugin??new ht(e),this.humanoidPlugin=t?.humanoidPlugin??new Pt(e,{helperRoot:n,autoUpdateHumanBones:r}),this.lookAtPlugin=t?.lookAtPlugin??new gn(e,{helperRoot:n}),this.metaPlugin=t?.metaPlugin??new yn(e),this.mtoonMaterialPlugin=t?.mtoonMaterialPlugin??new zn(e),this.materialsHDREmissiveMultiplierPlugin=t?.materialsHDREmissiveMultiplierPlugin??new Hn(e),this.materialsV0CompatPlugin=t?.materialsV0CompatPlugin??new $n(e),this.springBonePlugin=t?.springBonePlugin??new Li(e,{colliderHelperRoot:n,jointHelperRoot:n}),this.nodeConstraintPlugin=t?.nodeConstraintPlugin??new Dr(e,{helperRoot:n})}beforeRoot(){return Ke(this,null,function*(){yield this.materialsV0CompatPlugin.beforeRoot(),yield this.mtoonMaterialPlugin.beforeRoot()})}loadMesh(e){return Ke(this,null,function*(){return yield this.mtoonMaterialPlugin.loadMesh(e)})}getMaterialType(e){return this.mtoonMaterialPlugin.getMaterialType(e)??null}extendMaterialParams(e,t){return Ke(this,null,function*(){yield this.materialsHDREmissiveMultiplierPlugin.extendMaterialParams(e,t),yield this.mtoonMaterialPlugin.extendMaterialParams(e,t)})}afterRoot(e){return Ke(this,null,function*(){yield this.metaPlugin.afterRoot(e),yield this.humanoidPlugin.afterRoot(e),yield this.expressionPlugin.afterRoot(e),yield this.lookAtPlugin.afterRoot(e),yield this.firstPersonPlugin.afterRoot(e),yield this.springBonePlugin.afterRoot(e),yield this.nodeConstraintPlugin.afterRoot(e),yield this.mtoonMaterialPlugin.afterRoot(e);let t=e.userData.vrmMeta,n=e.userData.vrmHumanoid;if(t&&n){let r=new xn({scene:e.scene,expressionManager:e.userData.vrmExpressionManager,firstPerson:e.userData.vrmFirstPerson,humanoid:n,lookAt:e.userData.vrmLookAt,meta:t,materials:e.userData.vrmMToonMaterials,springBoneManager:e.userData.vrmSpringBoneManager,nodeConstraintManager:e.userData.vrmNodeConstraintManager});e.userData.vrm=r}})}};function zi(e){let t=new Set;return e.traverse(e=>{if(!e.isMesh)return;let n=e;t.add(n)}),t}function Bi(e,t,n){if(t.size===1){let n=t.values().next().value;if(n.weight===1)return e[n.index]}let r=new Float32Array(e[0].count*3),i=0;if(n)i=1;else for(let e of t)i+=e.weight;for(let n of t){let t=e[n.index],a=n.weight/i;for(let e=0;e<t.count;e++)r[e*3+0]+=t.getX(e)*a,r[e*3+1]+=t.getY(e)*a,r[e*3+2]+=t.getZ(e)*a}return new R(r,3)}function Vi(e){let t=zi(e.scene),n=new Map,r=e.expressionManager?.expressionMap;if(r!=null)for(let[e,t]of Object.entries(r)){let r=new Set;for(let i of t.binds)if(i instanceof at){if(i.weight!==0)for(let t of i.primitives){let r=n.get(t);r??(r=new Map,n.set(t,r));let a=r.get(e);a??(a=new Set,r.set(e,a)),a.add(i)}r.add(i)}for(let e of r)t.deleteBind(e)}for(let e of t){let t=n.get(e);if(t==null)continue;let i=e.geometry.morphAttributes;e.geometry.morphAttributes={};let a=e.geometry.clone();e.geometry=a;let o=a.morphTargetsRelative,s=i.position!=null,c=i.normal!=null,l={},u={},d=[];if(s||c){s&&(l.position=[]),c&&(l.normal=[]);let n=0;for(let[a,f]of t)s&&(l.position[n]=Bi(i.position,f,o)),c&&(l.normal[n]=Bi(i.normal,f,o)),r?.[a].addBind(new at({index:n,weight:1,primitives:[e]})),u[a]=n,d.push(0),n++}a.morphAttributes=l,e.morphTargetDictionary=u,e.morphTargetInfluences=d}}function Hi(e,t,n){if(e.getComponent)return e.getComponent(t,n);{let r=e.array[t*e.itemSize+n];return e.normalized&&(r=F.denormalize(r,e.array)),r}}function Ui(e,t,n,r){e.setComponent?e.setComponent(t,n,r):(e.normalized&&(r=F.normalize(r,e.array)),e.array[t*e.itemSize+n]=r)}function Wi(e){let t=Gi(e),n=new Set;for(let e of t)n.has(e.geometry)&&(e.geometry=Qi(e.geometry)),n.add(e.geometry);let r=new Map;for(let e of n){let t=e.getAttribute(`skinIndex`),n=r.get(t)??new Map;r.set(t,n);let i=e.getAttribute(`skinWeight`),a=Ki(t,i);n.set(i,a)}let i=new Map;for(let e of t){let t=qi(e,r);i.set(e,t)}let a=[];for(let[e,t]of i){let n=!1;for(let r of a)if(Ji(t,r.boneInverseMap)){n=!0,r.meshes.add(e);for(let[e,n]of t)r.boneInverseMap.set(e,n);break}n||a.push({boneInverseMap:t,meshes:new Set([e])})}let o=new Map,s=new Zi,c=new Zi,l=new Zi;for(let e of a){let{boneInverseMap:t,meshes:n}=e,r=Array.from(t.keys()),i=Array.from(t.values()),a=new ae(r,i),u=c.getOrCreate(a);for(let e of n){let t=e.geometry.getAttribute(`skinIndex`),n=s.getOrCreate(t),i=e.skeleton.bones,a=`${n};${u};${i.map(e=>l.getOrCreate(e)).join(`,`)}`,c=o.get(a);c??(c=t.clone(),Yi(c,i,r),o.set(a,c)),e.geometry.setAttribute(`skinIndex`,c)}for(let e of n)e.bind(a,new w)}}function Gi(e){let t=new Set;return e.traverse(e=>{if(!e.isSkinnedMesh)return;let n=e;t.add(n)}),t}function Ki(e,t){let n=new Set;for(let r=0;r<e.count;r++)for(let i=0;i<e.itemSize;i++){let a=Hi(e,r,i);Hi(t,r,i)!==0&&n.add(a)}return n}function qi(e,t){let n=new Map,r=e.skeleton,i=e.geometry,a=i.getAttribute(`skinIndex`),o=i.getAttribute(`skinWeight`),s=t.get(a)?.get(o);if(!s)throw Error(`Unreachable. attributeUsedIndexSetMap does not know the skin index attribute or the skin weight attribute.`);for(let e of s)n.set(r.bones[e],r.boneInverses[e]);return n}function Ji(e,t){for(let[n,r]of e.entries()){let e=t.get(n);if(e!=null&&!Xi(r,e))return!1}return!0}function Yi(e,t,n){let r=new Map;for(let e of t)r.set(e,r.size);let i=new Map;for(let[e,t]of n.entries()){let n=r.get(t);i.set(n,e)}for(let t=0;t<e.count;t++)for(let n=0;n<e.itemSize;n++){let r=Hi(e,t,n),a=i.get(r);Ui(e,t,n,a)}e.needsUpdate=!0}function Xi(e,t,n){if(n||=1e-4,e.elements.length!=t.elements.length)return!1;for(let r=0,i=e.elements.length;r<i;r++)if(Math.abs(e.elements[r]-t.elements[r])>n)return!1;return!0}var Zi=class{constructor(){this._objectIndexMap=new Map,this._index=0}get(e){return this._objectIndexMap.get(e)}getOrCreate(e){let t=this._objectIndexMap.get(e);return t??(t=this._index,this._objectIndexMap.set(e,t),this._index++),t}};function Qi(e){let t=new i;t.name=e.name,t.setIndex(e.index);for(let[n,r]of Object.entries(e.attributes))t.setAttribute(n,r);for(let[n,r]of Object.entries(e.morphAttributes)){let e=n;t.morphAttributes[e]=r.concat()}t.morphTargetsRelative=e.morphTargetsRelative,t.groups=[];for(let n of e.groups)t.addGroup(n.start,n.count,n.materialIndex);return t.boundingSphere=e.boundingSphere?.clone()??null,t.boundingBox=e.boundingBox?.clone()??null,t.drawRange.start=e.drawRange.start,t.drawRange.count=e.drawRange.count,t.userData=e.userData,t}function $i(e){if(Object.values(e).forEach(e=>{e?.isTexture&&e.dispose()}),e.isShaderMaterial){let t=e.uniforms;t&&Object.values(t).forEach(e=>{let t=e.value;t?.isTexture&&t.dispose()})}e.dispose()}function ea(e){let t=e.geometry;t&&t.dispose();let n=e.skeleton;n&&n.dispose();let r=e.material;r&&(Array.isArray(r)?r.forEach(e=>$i(e)):r&&$i(r))}function ta(e){e.traverse(ea)}function na(e,t){console.warn(`VRMUtils.removeUnnecessaryJoints: removeUnnecessaryJoints is deprecated. Use combineSkeletons instead. combineSkeletons contributes more to the performance improvement. This function will be removed in the next major version.`);let n=t?.experimentalSameBoneCounts??!1,r=[];e.traverse(e=>{e.type===`SkinnedMesh`&&r.push(e)});let i=new Map,a=0;for(let e of r){let t=e.geometry.getAttribute(`skinIndex`);if(i.has(t))continue;let n=new Map,r=new Map;for(let e=0;e<t.count;e++)for(let i=0;i<t.itemSize;i++){let a=Hi(t,e,i),o=n.get(a);o??(o=n.size,n.set(a,o),r.set(o,a)),Ui(t,e,i,o)}t.needsUpdate=!0,i.set(t,r),a=Math.max(a,n.size)}for(let e of r){let t=e.geometry.getAttribute(`skinIndex`),r=i.get(t),o=[],s=[],c=n?a:r.size;for(let t=0;t<c;t++){let n=r.get(t)??0;o.push(e.skeleton.bones[n]),s.push(e.skeleton.boneInverses[n])}let l=new ae(o,s);e.bind(l,new w)}}function ra(e,t){let n=e.position.count,r=Array(n),i=0,a=t.array;for(let e=0;e<a.length;e++){let t=a[e];r[t]||(r[t]=!0,i++)}return{isVertexUsed:r,vertexCount:n,verticesUsed:i}}function ia(e){let t=[],n=[],r=0;for(let i=0;i<e.length;i++)if(e[i]){let e=r++;t[i]=e,n[e]=i}return{originalIndexNewIndexMap:t,newIndexOriginalIndexMap:n}}function aa(e,t){t.name=e.name,t.morphTargetsRelative=e.morphTargetsRelative,e.groups.forEach(e=>{t.addGroup(e.start,e.count,e.materialIndex)}),t.boundingBox=e.boundingBox?.clone()??null,t.boundingSphere=e.boundingSphere?.clone()??null,t.setDrawRange(e.drawRange.start,e.drawRange.count),t.userData=e.userData}function oa(e,t,n){let r=t.array,i=new r.constructor(r.length);for(let e=0;e<r.length;e++){let t=r[e];i[e]=n[t]}e.setIndex(new R(i,t.itemSize,t.normalized))}function sa(e,t,n){let r=e.constructor,i=new r(t.length*n),a=!0;for(let r=0;r<t.length;r++){let o=t[r]*n,s=r*n;for(let t=0;t<n;t++){let n=e[o+t];i[s+t]=n,a&&=n===0}}return[i,a]}function ca(e){let t=new Map,n=[];for(let[r,i]of Object.entries(e))if(i.isInterleavedBufferAttribute){let e=i,n=e.data,a=t.get(n)??[];t.set(n,a),a.push([r,e])}else{let e=i;n.push([r,e])}return[t,n]}function la(e,t,n){let[r,i]=ca(t);for(let[t,i]of r){let r=t.array,{stride:a}=t,[o,s]=sa(r,n,a),c=new me(o,a);c.setUsage(t.usage);for(let[t,n]of i){let{itemSize:r,offset:i,normalized:a}=n,o=new Te(c,r,i,a);e.setAttribute(t,o)}}for(let[t,r]of i){let i=r.array,{itemSize:a,normalized:o}=r,[s,c]=sa(i,n,a);e.setAttribute(t,new R(s,a,o))}}function ua(e){let t=new Map,n=[];for(let[r,i]of Object.entries(e)){let e=r;for(let r=0;r<i.length;r++){let a=i[r];if(a.isInterleavedBufferAttribute){let n=a,i=n.data,o=t.get(i)??[];t.set(i,o),o.push([e,r,n])}else{let t=a;n.push([e,r,t])}}}return[t,n]}function da(e,t,n){let r=!0,[i,a]=ua(t),o={};for(let[e,t]of i){let i=e.array,{stride:a}=e,[s,c]=sa(i,n,a);r&&=c;let l=new me(s,a);l.setUsage(e.usage);for(let[e,n,r]of t){let{itemSize:t,offset:i,normalized:a}=r,s=new Te(l,t,i,a);o[e]??(o[e]=[]),o[e][n]=s}}for(let[e,t,i]of a){let a=i,s=a.array,{itemSize:c,normalized:l}=a,[u,d]=sa(s,n,c);r&&=d,o[e]??(o[e]=[]),o[e][t]=new R(u,c,l)}e.morphAttributes=r?{}:o}function fa(e){let t=new Map;e.traverse(e=>{if(!e.isMesh)return;let n=e,r=n.geometry,a=r.index;if(a==null)return;let o=t.get(r);if(o!=null){n.geometry=o;return}let{isVertexUsed:s,vertexCount:c,verticesUsed:l}=ra(r.attributes,a);if(l===c)return;let{originalIndexNewIndexMap:u,newIndexOriginalIndexMap:d}=ia(s),f=new i;aa(r,f),t.set(r,f),oa(f,a,u),la(f,r.attributes,d),da(f,r.morphAttributes,d),n.geometry=f}),Array.from(t.keys()).forEach(e=>{e.dispose()})}function pa(e){e.meta?.metaVersion===`0`&&(e.scene.rotation.y=Math.PI)}var J=class{constructor(){}};J.combineMorphs=Vi,J.combineSkeletons=Wi,J.deepDispose=ta,J.removeUnnecessaryJoints=na,J.removeUnnecessaryVertices=fa,J.rotateVRM0=pa;var ma=(e,t,n)=>new Promise((r,i)=>{var a=e=>{try{s(n.next(e))}catch(e){i(e)}},o=e=>{try{s(n.throw(e))}catch(e){i(e)}},s=e=>e.done?r(e.value):Promise.resolve(e.value).then(a,o);s((n=n.apply(e,t)).next())}),ha={Aa:`aa`,Ih:`ih`,Ou:`ou`,Ee:`ee`,Oh:`oh`,Blink:`blink`,Happy:`happy`,Angry:`angry`,Sad:`sad`,Relaxed:`relaxed`,LookUp:`lookUp`,Surprised:`surprised`,LookDown:`lookDown`,LookLeft:`lookLeft`,LookRight:`lookRight`,BlinkLeft:`blinkLeft`,BlinkRight:`blinkRight`,Neutral:`neutral`},ga={Color:`color`,EmissionColor:`emissionColor`,ShadeColor:`shadeColor`,MatcapColor:`matcapColor`,RimColor:`rimColor`,OutlineColor:`outlineColor`};ga.Color,ga.EmissionColor,ga.ShadeColor,ga.RimColor,ga.OutlineColor,new h,new k,new N,new N,new E;var _a={hips:null,spine:`hips`,chest:`spine`,upperChest:`chest`,neck:`upperChest`,head:`neck`,leftEye:`head`,rightEye:`head`,jaw:`head`,leftUpperLeg:`hips`,leftLowerLeg:`leftUpperLeg`,leftFoot:`leftLowerLeg`,leftToes:`leftFoot`,rightUpperLeg:`hips`,rightLowerLeg:`rightUpperLeg`,rightFoot:`rightLowerLeg`,rightToes:`rightFoot`,leftShoulder:`upperChest`,leftUpperArm:`leftShoulder`,leftLowerArm:`leftUpperArm`,leftHand:`leftLowerArm`,rightShoulder:`upperChest`,rightUpperArm:`rightShoulder`,rightLowerArm:`rightUpperArm`,rightHand:`rightLowerArm`,leftThumbMetacarpal:`leftHand`,leftThumbProximal:`leftThumbMetacarpal`,leftThumbDistal:`leftThumbProximal`,leftIndexProximal:`leftHand`,leftIndexIntermediate:`leftIndexProximal`,leftIndexDistal:`leftIndexIntermediate`,leftMiddleProximal:`leftHand`,leftMiddleIntermediate:`leftMiddleProximal`,leftMiddleDistal:`leftMiddleIntermediate`,leftRingProximal:`leftHand`,leftRingIntermediate:`leftRingProximal`,leftRingDistal:`leftRingIntermediate`,leftLittleProximal:`leftHand`,leftLittleIntermediate:`leftLittleProximal`,leftLittleDistal:`leftLittleIntermediate`,rightThumbMetacarpal:`rightHand`,rightThumbProximal:`rightThumbMetacarpal`,rightThumbDistal:`rightThumbProximal`,rightIndexProximal:`rightHand`,rightIndexIntermediate:`rightIndexProximal`,rightIndexDistal:`rightIndexIntermediate`,rightMiddleProximal:`rightHand`,rightMiddleIntermediate:`rightMiddleProximal`,rightMiddleDistal:`rightMiddleIntermediate`,rightRingProximal:`rightHand`,rightRingIntermediate:`rightRingProximal`,rightRingDistal:`rightRingIntermediate`,rightLittleProximal:`rightHand`,rightLittleIntermediate:`rightLittleProximal`,rightLittleDistal:`rightLittleIntermediate`};function va(e){return e.invert?e.invert():e.inverse(),e}new N,new E,new N,new E,new N,new E,new E,new N,new N;var ya=Math.sqrt(2)/2;new E(0,0,-ya,ya),new N(0,1,0);var ba=new N,xa=new N;function Sa(e,t){return e.matrixWorld.decompose(ba,t,xa),t}function Ca(e){return[Math.atan2(-e.z,e.x),Math.atan2(e.y,Math.sqrt(e.x*e.x+e.z*e.z))]}function wa(e){let t=Math.round(e/2/Math.PI);return e-2*Math.PI*t}var Ta=new N(0,0,1),Ea=new N,Da=new N,Oa=new N,ka=new E,Aa=new E,ja=new E,Ma=new E,Na=new b,Pa=class e{constructor(e,t){this.offsetFromHeadBone=new N,this.autoUpdate=!0,this.faceFront=new N(0,0,1),this.humanoid=e,this.applier=t,this._yaw=0,this._pitch=0,this._needsUpdate=!0,this._restHeadWorldQuaternion=this.getLookAtWorldQuaternion(new E)}get yaw(){return this._yaw}set yaw(e){this._yaw=e,this._needsUpdate=!0}get pitch(){return this._pitch}set pitch(e){this._pitch=e,this._needsUpdate=!0}get euler(){return console.warn(`VRMLookAt: euler is deprecated. use getEuler() instead.`),this.getEuler(new b)}getEuler(e){return e.set(F.DEG2RAD*this._pitch,F.DEG2RAD*this._yaw,0,`YXZ`)}copy(e){if(this.humanoid!==e.humanoid)throw Error(`VRMLookAt: humanoid must be same in order to copy`);return this.offsetFromHeadBone.copy(e.offsetFromHeadBone),this.applier=e.applier,this.autoUpdate=e.autoUpdate,this.target=e.target,this.faceFront.copy(e.faceFront),this}clone(){return new e(this.humanoid,this.applier).copy(this)}reset(){this._yaw=0,this._pitch=0,this._needsUpdate=!0}getLookAtWorldPosition(e){let t=this.humanoid.getRawBoneNode(`head`);return e.copy(this.offsetFromHeadBone).applyMatrix4(t.matrixWorld)}getLookAtWorldQuaternion(e){return Sa(this.humanoid.getRawBoneNode(`head`),e)}getFaceFrontQuaternion(e){if(this.faceFront.distanceToSquared(Ta)<.01)return e.copy(this._restHeadWorldQuaternion).invert();let[t,n]=Ca(this.faceFront);return Na.set(0,.5*Math.PI+t,n,`YZX`),e.setFromEuler(Na).premultiply(Ma.copy(this._restHeadWorldQuaternion).invert())}getLookAtWorldDirection(e){return this.getLookAtWorldQuaternion(Aa),this.getFaceFrontQuaternion(ja),e.copy(Ta).applyQuaternion(Aa).applyQuaternion(ja).applyEuler(this.getEuler(Na))}lookAt(e){let t=ka.copy(this._restHeadWorldQuaternion).multiply(va(this.getLookAtWorldQuaternion(Aa))),n=this.getLookAtWorldPosition(Da),r=Oa.copy(e).sub(n).applyQuaternion(t).normalize(),[i,a]=Ca(this.faceFront),[o,s]=Ca(r),c=wa(o-i),l=wa(a-s);this._yaw=F.RAD2DEG*c,this._pitch=F.RAD2DEG*l,this._needsUpdate=!0}update(e){this.target!=null&&this.autoUpdate&&this.lookAt(this.target.getWorldPosition(Ea)),this._needsUpdate&&(this._needsUpdate=!1,this.applier.applyYawPitch(this._yaw,this._pitch))}};Pa.EULER_ORDER=`YXZ`;var Fa=Pa;new N(0,0,1),new E,new E,new b(0,0,0,`YXZ`);var Ia=180/Math.PI,La=new b,Ra=class extends Ne{constructor(e){super(),this.vrmLookAt=e,this.type=`VRMLookAtQuaternionProxy`;let t=this.rotation._onChangeCallback;this.rotation._onChange(()=>{t(),this._applyToLookAt()});let n=this.quaternion._onChangeCallback;this.quaternion._onChange(()=>{n(),this._applyToLookAt()})}_applyToLookAt(){La.setFromQuaternion(this.quaternion,Fa.EULER_ORDER),this.vrmLookAt.yaw=Ia*La.y,this.vrmLookAt.pitch=Ia*La.x}};function za(e,t,n){let r=new Map,i=new Map;for(let[r,a]of e.humanoidTracks.rotation.entries()){let e=t.getNormalizedBoneNode(r)?.name;if(e!=null){let t=new Be(`${e}.quaternion`,a.times,a.values.map((e,t)=>n===`0`&&t%2==0?-e:e));i.set(r,t)}}for(let[i,a]of e.humanoidTracks.translation.entries()){let o=t.getNormalizedBoneNode(i)?.name;if(o!=null){let s=e.restHipsPosition.y,c=t.normalizedRestPose.hips.position[1]/s,l=a.clone();l.values=l.values.map((e,t)=>(n===`0`&&t%3!=1?-e:e)*c),l.name=`${o}.position`,r.set(i,l)}}return{translation:r,rotation:i}}function Ba(e,t){let n=new Map,r=new Map;for(let[r,i]of e.expressionTracks.preset.entries()){let e=t.getExpressionTrackName(r);if(e!=null){let t=i.clone();t.name=e,n.set(r,t)}}for(let[n,i]of e.expressionTracks.custom.entries()){let e=t.getExpressionTrackName(n);if(e!=null){let t=i.clone();t.name=e,r.set(n,t)}}return{preset:n,custom:r}}function Va(e,t){if(e.lookAtTrack==null)return null;let n=e.lookAtTrack.clone();return n.name=t,n}function Ha(e,t){let n=[],r=za(e,t.humanoid,t.meta.metaVersion);if(n.push(...r.translation.values()),n.push(...r.rotation.values()),t.expressionManager!=null){let r=Ba(e,t.expressionManager);n.push(...r.preset.values()),n.push(...r.custom.values())}if(t.lookAt!=null){let r=t.scene.children.find(e=>e instanceof Ra);r==null?(console.warn(`createVRMAnimationClip: VRMLookAtQuaternionProxy is not found. Creating a new one automatically. To suppress this warning, create a VRMLookAtQuaternionProxy manually`),r=new Ra(t.lookAt),r.name=`VRMLookAtQuaternionProxy`,t.scene.add(r)):r.name===``&&(console.warn(`createVRMAnimationClip: VRMLookAtQuaternionProxy is found but its name is not set. Setting the name automatically. To suppress this warning, set the name manually`),r.name=`VRMLookAtQuaternionProxy`);let i=Va(e,`${r.name}.quaternion`);i!=null&&n.push(i)}return new ue(`Clip`,e.duration,n)}var Ua=class{constructor(){this.duration=0,this.restHipsPosition=new N,this.humanoidTracks={translation:new Map,rotation:new Map},this.expressionTracks={preset:new Map,custom:new Map},this.lookAtTrack=null}};function Wa(e,t){let n=e.length,r=[],i=[],a=0;for(let o=0;o<n;o++){let n=e[o];a<=0&&(a=t,i=[],r.push(i)),i.push(n),a--}return r}var Ga=new w,Ka=new N,qa=new E,Ja=new E,Ya=new E,Xa=new Set([`1.0`,`1.0-draft`]),Za=new Set(Object.values(ha)),Qa=class{constructor(e){this.parser=e}get name(){return`VRMC_vrm_animation`}afterRoot(e){return ma(this,null,function*(){let t=e.parser.json,n=t.extensionsUsed;if(n==null||n.indexOf(this.name)==-1)return;let r=t.extensions?.[this.name];if(r==null)return;let i=r.specVersion;if(i==null)console.warn(`VRMAnimationLoaderPlugin: specVersion of the VRMA is not defined. Consider updating the animation file. Assuming the spec version is 1.0.`);else{if(!Xa.has(i)){console.warn(`VRMAnimationLoaderPlugin: Unknown VRMC_vrm_animation spec version: ${i}`);return}i===`1.0-draft`&&console.warn(`VRMAnimationLoaderPlugin: Using a draft spec version: 1.0-draft. Some behaviors may be different. Consider updating the animation file.`)}let a=this._createNodeMap(r),o=yield this._createBoneWorldMatrixMap(e,r),s=r.humanoid?.humanBones.hips?.node,c=s==null?null:yield e.parser.getDependency(`node`,s),l=new N;c?.getWorldPosition(l),l.y<.001&&console.warn(`VRMAnimationLoaderPlugin: The loaded VRM Animation might violate the VRM T-pose (The y component of the rest hips position is approximately zero or below.)`);let u=e.animations.map((e,n)=>{let r=t.animations[n],i=this._parseAnimation(e,r,a,o);return i.restHipsPosition=l,i});e.userData.vrmAnimations=u})}_createNodeMap(e){let t=new Map,n=new Map,r=e.humanoid?.humanBones;r&&Object.entries(r).forEach(([e,n])=>{let r=n?.node;r!=null&&t.set(r,e)});let i=e.expressions?.preset;i&&Object.entries(i).forEach(([e,t])=>{let r=t?.node;r!=null&&n.set(r,e)});let a=e.expressions?.custom;return a&&Object.entries(a).forEach(([e,t])=>{let{node:r}=t;n.set(r,e)}),{humanoidIndexToName:t,expressionsIndexToName:n,lookAtIndex:e.lookAt?.node??null}}_createBoneWorldMatrixMap(e,t){return ma(this,null,function*(){e.scene.updateWorldMatrix(!1,!0);let n=yield e.parser.getDependencies(`node`),r=new Map;if(t.humanoid==null)return r;for(let[e,i]of Object.entries(t.humanoid.humanBones)){let t=i?.node;if(t!=null){let i=n[t];r.set(e,i.matrixWorld),e===`hips`&&r.set(`hipsParent`,i.parent?.matrixWorld??Ga)}}return r})}_parseAnimation(e,t,n,r){let i=e.tracks,a=t.channels,o=new Ua;return o.duration=e.duration,a.forEach((e,t)=>{let{node:a,path:s}=e.target,c=i[t];if(a==null)return;let l=n.humanoidIndexToName.get(a);if(l!=null){let e=_a[l];for(;e!=null&&r.get(e)==null;)e=_a[e];if(e??=`hipsParent`,s===`translation`){if(l!==`hips`)console.warn(`The loading animation contains a translation track for ${l}, which is not permitted in the VRMC_vrm_animation spec. ignoring the track`);else{let e=r.get(`hipsParent`),t=Wa(c.values,3).flatMap(t=>Ka.fromArray(t).applyMatrix4(e).toArray()),n=c.clone();n.values=new Float32Array(t),o.humanoidTracks.translation.set(l,n)}}else if(s===`rotation`){let t=r.get(l),n=r.get(e);t.decompose(Ka,qa,Ka),qa.invert(),n.decompose(Ka,Ja,Ka);let i=Wa(c.values,4).flatMap(e=>Ya.fromArray(e).premultiply(Ja).multiply(qa).toArray()),a=c.clone();a.values=new Float32Array(i),o.humanoidTracks.rotation.set(l,a)}else throw Error(`Invalid path "${s}"`);return}let u=n.expressionsIndexToName.get(a);if(u!=null){if(s===`translation`){let e=c.times,t=new Float32Array(c.values.length/3);for(let e=0;e<t.length;e++)t[e]=c.values[3*e];let n=new le(`${u}.weight`,e,t);Za.has(u)?o.expressionTracks.preset.set(u,n):o.expressionTracks.custom.set(u,n)}else throw Error(`Invalid path "${s}"`);return}if(a===n.lookAtIndex){if(s===`rotation`)o.lookAtTrack=c;else throw Error(`Invalid path "${s}"`)}}),o}};function $a(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`);let a=e.clone();return a.setIndex(i),a.clearGroups(),a}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var eo=class extends l{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new ao(e)}),this.register(function(e){return new oo(e)}),this.register(function(e){return new go(e)}),this.register(function(e){return new _o(e)}),this.register(function(e){return new vo(e)}),this.register(function(e){return new co(e)}),this.register(function(e){return new lo(e)}),this.register(function(e){return new uo(e)}),this.register(function(e){return new fo(e)}),this.register(function(e){return new io(e)}),this.register(function(e){return new po(e)}),this.register(function(e){return new so(e)}),this.register(function(e){return new ho(e)}),this.register(function(e){return new mo(e)}),this.register(function(e){return new no(e)}),this.register(function(e){return new yo(e)}),this.register(function(e){return new bo(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=j.extractUrlBase(e);a=j.resolveURL(t,this.path)}else a=j.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new y(this.manager);s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===xo){try{a[Y.KHR_BINARY_GLTF]=new wo(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Y.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new Jo(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Y.KHR_MATERIALS_UNLIT:a[t]=new ro;break;case Y.KHR_DRACO_MESH_COMPRESSION:a[t]=new To(i,this.dracoLoader);break;case Y.KHR_TEXTURE_TRANSFORM:a[t]=new Eo;break;case Y.KHR_MESH_QUANTIZATION:a[t]=new Do;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function to(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}var Y={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},no=class{constructor(e){this.parser=e,this.name=Y.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new h(16777215);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],T);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new ze(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new d(s),o.distance=c;break;case`spot`:o=new de(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),Z(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},ro=class{constructor(){this.name=Y.KHR_MATERIALS_UNLIT}getMaterialType(){return L}extendParams(e,t,n){let r=[];e.color=new h(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],T),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,c))}return Promise.all(r)}},io=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},ao=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ae}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&i.push(n.assignTexture(t,`clearcoatMap`,a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&i.push(n.assignTexture(t,`clearcoatRoughnessMap`,a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(i.push(n.assignTexture(t,`clearcoatNormalMap`,a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let e=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new k(e,e)}return Promise.all(i)}},oo=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_DISPERSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ae}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name];return t.dispersion=r.dispersion===void 0?0:r.dispersion,Promise.resolve()}},so=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ae}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&i.push(n.assignTexture(t,`iridescenceMap`,a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&i.push(n.assignTexture(t,`iridescenceThicknessMap`,a.iridescenceThicknessTexture)),Promise.all(i)}},co=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_SHEEN}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ae}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[];t.sheenColor=new h(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=r.extensions[this.name];if(a.sheenColorFactor!==void 0){let e=a.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],T)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&i.push(n.assignTexture(t,`sheenColorMap`,a.sheenColorTexture,c)),a.sheenRoughnessTexture!==void 0&&i.push(n.assignTexture(t,`sheenRoughnessMap`,a.sheenRoughnessTexture)),Promise.all(i)}},lo=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ae}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&i.push(n.assignTexture(t,`transmissionMap`,a.transmissionTexture)),Promise.all(i)}},uo=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_VOLUME}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ae}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];t.thickness=a.thicknessFactor===void 0?0:a.thicknessFactor,a.thicknessTexture!==void 0&&i.push(n.assignTexture(t,`thicknessMap`,a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new h().setRGB(o[0],o[1],o[2],T),Promise.all(i)}},fo=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_IOR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ae}extendMaterialParams(e,t){let n=this.parser.json.materials[e];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name];return t.ior=r.ior===void 0?1.5:r.ior,Promise.resolve()}},po=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_SPECULAR}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ae}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];t.specularIntensity=a.specularFactor===void 0?1:a.specularFactor,a.specularTexture!==void 0&&i.push(n.assignTexture(t,`specularIntensityMap`,a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new h().setRGB(o[0],o[1],o[2],T),a.specularColorTexture!==void 0&&i.push(n.assignTexture(t,`specularColorMap`,a.specularColorTexture,c)),Promise.all(i)}},mo=class{constructor(e){this.parser=e,this.name=Y.EXT_MATERIALS_BUMP}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ae}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return t.bumpScale=a.bumpFactor===void 0?1:a.bumpFactor,a.bumpTexture!==void 0&&i.push(n.assignTexture(t,`bumpMap`,a.bumpTexture)),Promise.all(i)}},ho=class{constructor(e){this.parser=e,this.name=Y.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let t=this.parser.json.materials[e];return!t.extensions||!t.extensions[this.name]?null:Ae}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let i=[],a=r.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&i.push(n.assignTexture(t,`anisotropyMap`,a.anisotropyTexture)),Promise.all(i)}},go=class{constructor(e){this.parser=e,this.name=Y.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},_o=class{constructor(e){this.parser=e,this.name=Y.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},vo=class{constructor(e){this.parser=e,this.name=Y.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},yo=class{constructor(e){this.name=Y.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},bo=class{constructor(e){this.name=Y.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==X.TRIANGLES&&e.mode!==X.TRIANGLE_STRIP&&e.mode!==X.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new w,n=new N,a=new E,s=new N(1,1,1),c=new Oe(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));for(let t in o)if(t===`_COLOR_0`){let e=o[t];c.instanceColor=new ye(e.array,e.itemSize,e.normalized)}else t!==`TRANSLATION`&&t!==`ROTATION`&&t!==`SCALE`&&e.geometry.setAttribute(t,o[t]);Ne.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},xo=`glTF`,So=12,Co={JSON:1313821514,BIN:5130562},wo=class{constructor(e){this.name=Y.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,So),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==xo)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-So,i=new DataView(e,So),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===Co.JSON){let r=new Uint8Array(e,So+a,t);this.content=n.decode(r)}else if(r===Co.BIN){let n=So+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},To=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Y.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=Fo[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=Fo[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=jo[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,T,n)})})}},Eo=class{constructor(){this.name=Y.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0?e:(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0,e)}},Do=class{constructor(){this.name=Y.KHR_MESH_QUANTIZATION}},Oo=class extends je{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,ee=1-h,_=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=ee*t+_*n+h*r+g*c}return i}},ko=new E,Ao=class extends Oo{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return ko.fromArray(i).normalize().toArray(i),i}},X={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},jo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Mo={9728:_e,9729:te,9984:xe,9985:v,9986:Ee,9987:g},No={33071:s,33648:Me,10497:p},Po={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Fo={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Io={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},Lo={CUBICSPLINE:void 0,LINEAR:be,STEP:ge},Ro={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function zo(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new he({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function Bo(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function Z(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function Vo(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function Ho(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function Uo(e){let t,n=e.extensions&&e.extensions[Y.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+Wo(n.attributes):e.indices+`:`+Wo(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+Wo(e.targets[n]);return t}function Wo(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function Go(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function Ko(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var qo=new w,Jo=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new to,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new fe(this.options.manager):new ce(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new y(this.options.manager),this.fileLoader.setResponseType(`arraybuffer`),this.options.crossOrigin===`use-credentials`&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return Bo(i,a,r),Z(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Y.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(j.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=Po[r.type],t=jo[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new R(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=Po[r.type],o=jo[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new me(f,u/s),t.cache.add(n,c)),p=new Te(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new R(f,a,d);if(r.sparse!==void 0){let t=Po.SCALAR,n=jo[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new R(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=Mo[n.magFilter]||1006,t.minFilter=Mo[n.minFilter]||1008,t.wrapS=No[n.wrapS]||1e3,t.wrapT=No[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1;if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);let l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new Re(e);t.needsUpdate=!0,n(t)}),t.load(j.resolveURL(e,i.path),a,void 0,r)})}).then(function(e){return c===!0&&o.revokeObjectURL(s),Z(e,a),e.userData.mimeType=a.mimeType||Ko(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=l,l}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Y.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Y.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Y.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new o,De.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new f,De.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return he}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},l=[];if(s[Y.KHR_MATERIALS_UNLIT]){let e=r[Y.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),l.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new h(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],T),o.opacity=e[3]}n.baseColorTexture!==void 0&&l.push(t.assignTexture(o,`map`,n.baseColorTexture,c)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),l.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let u=i.alphaMode||Ro.OPAQUE;if(u===Ro.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Ro.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==L&&(l.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new k(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==L&&(l.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==L){let e=i.emissiveFactor;o.emissive=new h().setRGB(e[0],e[1],e[2],T)}return i.emissiveTexture!==void 0&&a!==L&&l.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,c)),Promise.all(l).then(function(){let n=new a(o);return i.name&&(n.name=i.name),Z(n,i),t.associations.set(n,{materials:e}),i.extensions&&Bo(r,n,i),n})}createUniqueName(e){let t=S.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function a(e){return n[Y.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return Xo(n,e,t)})}let o=[];for(let n=0,s=e.length;n<s;n++){let s=e[n],c=Uo(s),l=r[c];if(l)o.push(l.promise);else{let e;e=s.extensions&&s.extensions[Y.KHR_DRACO_MESH_COMPRESSION]?a(s):Xo(new i,s,t),r[c]={primitive:s,promise:e},o.push(e)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,o=n.meshes[e],s=o.primitives,c=[];for(let e=0,t=s.length;e<t;e++){let t=s[e].material===void 0?zo(this.cache):this.getDependency(`material`,s[e].material);c.push(t)}return c.push(t.loadGeometries(s)),Promise.all(c).then(function(n){let c=n.slice(0,n.length-1),l=n[n.length-1],u=[];for(let n=0,d=l.length;n<d;n++){let d=l[n],f=s[n],p,m=c[n];if(f.mode===X.TRIANGLES||f.mode===X.TRIANGLE_STRIP||f.mode===X.TRIANGLE_FAN||f.mode===void 0)p=o.isSkinnedMesh===!0?new C(d,m):new r(d,m),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),f.mode===X.TRIANGLE_STRIP?p.geometry=$a(p.geometry,1):f.mode===X.TRIANGLE_FAN&&(p.geometry=$a(p.geometry,2));else if(f.mode===X.LINES)p=new Se(d,m);else if(f.mode===X.LINE_STRIP)p=new Pe(d,m);else if(f.mode===X.LINE_LOOP)p=new a(d,m);else if(f.mode===X.POINTS)p=new we(d,m);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+f.mode);Object.keys(p.geometry.morphAttributes).length>0&&Ho(p,o),p.name=t.createUniqueName(o.name||`mesh_`+e),Z(p,o),f.extensions&&Bo(i,p,f),t.assignFinalMaterial(p),u.push(p)}for(let n=0,r=u.length;n<r;n++)t.associations.set(u[n],{meshes:e,primitives:n});if(u.length===1)return o.extensions&&Bo(i,u[0],o),u[0];let d=new P;o.extensions&&Bo(i,d,o),t.associations.set(d,{meshes:e});for(let e=0,t=u.length;e<t;e++)d.add(u[e]);return d})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn(`THREE.GLTFLoader: Missing camera parameters.`);return}return n.type===`perspective`?t=new u(F.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Ie(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Z(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new w;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new ae(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new ue(i,void 0,l);return Z(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,qo)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new D:t.length>1?new P:t.length===1?t[0]:new Ne,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),Z(o,i),i.extensions&&Bo(n,o,i),i.matrix!==void 0){let e=new w;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new P;n.name&&(i.name=r.createUniqueName(n.name)),Z(i,n),n.extensions&&Bo(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++)i.add(e[t]);return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof De||e instanceof Re)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];Io[i.path]===Io.weights?e.traverse(function(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}):s.push(o);let c;switch(Io[i.path]){case Io.weights:c=le;break;case Io.rotation:c=Be;break;case Io.translation:case Io.scale:c=_;break;default:switch(n.itemSize){case 1:c=le;break;default:c=_}}let l=r.interpolation===void 0?be:Lo[r.interpolation],u=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+Io[i.path],t.array,u,l);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=Go(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof Be?Ao:Oo)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Yo(e,t,n){let r=t.attributes,i=new O;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new N(t[0],t[1],t[2]),new N(a[0],a[1],a[2])),e.normalized){let t=Go(jo[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new N,t=new N;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=Go(jo[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new ve;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function Xo(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=Fo[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return ie.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ie.workingColorSpace}" not supported.`),Z(e,t),Yo(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:Vo(e,t.targets,n)})}var Q=n(),Zo=`/models/reze.vrm`,Qo={breathe:`/models/vrma/idle_01_gentle_breathe.vrma`,behindBack:`/models/vrma/idle_02_hands_behind_back.vrma`,touchRibbon:`/models/vrma/idle_03_touch_ribbon.vrma`,chokerPull:`/models/vrma/reze_choker_pull.vrma`},$o=[{bone:V.Spine,layer:`body`,maxYaw:F.degToRad(5.5),maxPitch:F.degToRad(2.5),maxRoll:F.degToRad(1.6)},{bone:V.Chest,layer:`body`,maxYaw:F.degToRad(4.2),maxPitch:F.degToRad(2)},{bone:V.UpperChest,layer:`body`,maxYaw:F.degToRad(4),maxPitch:F.degToRad(2.2)},{bone:V.Neck,layer:`head`,maxYaw:F.degToRad(9),maxPitch:F.degToRad(5.5)},{bone:V.Head,layer:`head`,maxYaw:F.degToRad(17),maxPitch:F.degToRad(11),maxRoll:F.degToRad(2.5)},{bone:V.LeftEye,layer:`eye`,maxYaw:F.degToRad(10.5),maxPitch:F.degToRad(7)},{bone:V.RightEye,layer:`eye`,maxYaw:F.degToRad(10.5),maxPitch:F.degToRad(7)}],es=new N(0,1,0),ts=new N(1,0,0),ns=new N(0,0,1),rs=new h(`#ff8a24`),is=new h(`#ff3c12`),as=.062,os=1.18,ss=2.15,cs=.95;function ls(e,t){return e+Math.random()*(t-e)}function us(e,t,n,r){let i=e.material;t>.002?(r.copy(is).lerp(rs,n),i.parametricRimColorFactor.copy(e.baseColor).lerp(r,t),i.parametricRimFresnelPowerFactor=F.lerp(e.basePower,n>.2?3.2:4.4,t),i.parametricRimLiftFactor=F.lerp(e.baseLift,.04+n*.08,t),i.rimLightingMixFactor=F.lerp(e.baseMix,0,t)):(i.parametricRimColorFactor.copy(e.baseColor),i.parametricRimFresnelPowerFactor=e.basePower,i.parametricRimLiftFactor=e.baseLift,i.rimLightingMixFactor=e.baseMix)}function ds({pointer:e,blasted:t,onSyncBlast:n,onDetonate:i,onReady:a,onError:o}){let{camera:s}=We(),c=(0,z.useRef)(null),[l,u]=(0,z.useState)(null),d=(0,z.useRef)(a),f=(0,z.useRef)(o),p=(0,z.useRef)(i),g=(0,z.useRef)(n),ee=(0,z.useRef)(t);(0,z.useEffect)(()=>{d.current=a,f.current=o,p.current=i,g.current=n,ee.current=t},[a,o,i,n,t]);let _=(0,z.useRef)({readyFrames:0,readyFired:!1,mode:`breathe`,activeGesture:null,lastGesture:null,nextGestureTimer:4.2,returnTimer:0,ribbonDamp:0,pullDamp:0,pullDetonated:!1,blastWind:0,aftermathBlend:0,rimFlash:0,bodySmooth:new k(0,0),headSmooth:new k(0,0),eyeSmooth:new k(0,0),blinkWait:2.6,blinkTime:-1,doubleBlinkQueued:!1,hovered:!1,chokerHovered:!1,hoverCheckAccum:0,hoverBlend:0,lastClickSeq:0,clickMood:null,clickTimer:0,clickDuration:1.5,clickTiltSign:1,happyBlend:0,surprisedBlend:0,relaxedBlend:0,angryBlend:0,raycaster:new Ce,ndc:new k,chokerSphere:new ve(new N(-.048,1.38,.044),as),tmpNeck:new N,tmpHead:new N,tmpChoker:new N(-.048,1.38,.044),tmpBodyCenter:new N(0,1.24,0),tmpHitPt:new N,tmpRimColor:new h,qYaw:new E,qPitch:new E,qRoll:new E,qDelta:new E,prevBoneDeltas:new Map});return(0,z.useEffect)(()=>{let e=!1,t=null,n=new eo;n.register(e=>new Ri(e)),n.register(e=>new Qa(e));async function i(){let[i,a,o,s,l]=await Promise.all([n.loadAsync(Zo),n.loadAsync(Qo.breathe),n.loadAsync(Qo.behindBack),n.loadAsync(Qo.touchRibbon),n.loadAsync(Qo.chokerPull)]),d=i.userData.vrm;if(!d)throw Error(`VRM 模型解析失败`);if(e){J.deepDispose(d.scene);return}J.removeUnnecessaryVertices(i.scene),J.rotateVRM0(d);let f=[],p=new Set,h=[],g=null;d.scene.traverse(e=>{if(e instanceof r){e.frustumCulled=!1,f.push(e),!g&&e.morphTargetDictionary&&typeof e.morphTargetDictionary.EA_half_lidded_eye==`number`&&e.morphTargetInfluences&&(g={mesh:e,index:e.morphTargetDictionary.EA_half_lidded_eye});let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)e instanceof In&&!p.has(e)&&(p.add(e),h.push({material:e,baseColor:e.parametricRimColorFactor.clone(),basePower:e.parametricRimFresnelPowerFactor,baseLift:e.parametricRimLiftFactor,baseMix:e.rimLightingMixFactor}))}});let ee=d.expressionManager;if(ee)for(let e of[`relaxed`,`surprised`,`happy`,`angry`]){let t=ee.getExpression(e);t&&(t.overrideLookAt=`none`,e!==`happy`&&(t.overrideBlink=`none`))}let _=new ke(d.scene),v=a.userData.vrmAnimations?.[0],te=o.userData.vrmAnimations?.[0],y=s.userData.vrmAnimations?.[0],b=l.userData.vrmAnimations?.[0];if(!v||!te||!y||!b)throw Error(`VRMA 动作文件解析失败`);let x=Ha(v,d),S=Ha(te,d),C=Ha(y,d),w=Ha(b,d),T=_.clipAction(x);T.setLoop(m,1/0),T.play();let E=_.clipAction(S);E.setLoop(re,1),E.clampWhenFinished=!1;let D=_.clipAction(C);D.setLoop(re,1),D.clampWhenFinished=!1;let O=_.clipAction(w);O.setLoop(re,1),O.clampWhenFinished=!1,_.update(0),d.update(0),d.springBoneManager?.reset();let ne=[];for(let e of $o){let t=d.humanoid.getNormalizedBoneNode(e.bone);t&&ne.push({...e,node:t})}let k=d.humanoid.getRawBoneNode(V.Neck),A=d.humanoid.getRawBoneNode(V.Head),j=d.humanoid.getRawBoneNode(V.UpperChest)??d.humanoid.getRawBoneNode(V.Chest),M=[];if(d.springBoneManager)for(let e of d.springBoneManager.joints)M.push({joint:e,baseDir:e.settings.gravityDir.clone(),basePower:e.settings.gravityPower});t={vrm:d,mixer:_,actions:{breathe:T,behindBack:E,touchRibbon:D,chokerPull:O},durations:{behindBack:Math.max(2,S.duration),touchRibbon:Math.max(2,C.duration),chokerPull:Math.max(2,w.duration)},boneControls:ne,neckRawNode:k,headRawNode:A,chestRawNode:j,hitMeshes:f,mtoonRims:h,halfLiddedTarget:g,springBaseGravity:M},c.current=t,u(t.vrm.scene)}return i().catch(t=>{e||(console.error(`VRM 角色加载失败:`,t),f.current?.(t))}),()=>{e=!0,c.current=null,document.body.style.cursor=`auto`,t&&(t.mixer.stopAllAction(),J.deepDispose(t.vrm.scene))}},[]),Ue((t,n)=>{let r=c.current;if(!r)return;let i=Math.min(n,.05),a=_.current,o=e.current,l=o.reducedMotion,u=ee.current,f=0;r.neckRawNode&&r.headRawNode&&(r.neckRawNode.getWorldPosition(a.tmpNeck),r.headRawNode.getWorldPosition(a.tmpHead),a.tmpChoker.lerpVectors(a.tmpNeck,a.tmpHead,.34),a.tmpChoker.x-=.05,a.tmpChoker.z+=.044,a.chokerSphere.center.copy(a.tmpChoker)),r.chestRawNode&&r.chestRawNode.getWorldPosition(a.tmpBodyCenter);for(let e of r.boneControls){let t=a.prevBoneDeltas.get(e.node);t&&e.node.quaternion.premultiply(t)}if(a.mode===`chokerPull`){let e=r.actions.chokerPull,t=e.time;a.pullDetonated?f=0:(f=F.clamp((t-os)/.97,0,1),t>=ss&&(a.pullDetonated=!0,f=0,a.blastWind=1,a.rimFlash=1,g.current?.(a.tmpChoker,a.tmpBodyCenter,0,!1),p.current?.()));let n=.72;t>=r.durations.chokerPull-.76&&(r.actions.breathe.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).play(),e.crossFadeTo(r.actions.breathe,n,!1),a.mode=`returning`,a.returnTimer=n)}else if(!l){if(a.mode===`breathe`){if(!u&&(a.nextGestureTimer-=i,a.nextGestureTimer<=0)){let e;e=a.lastGesture===`behindBack`?Math.random()<.72?`touchRibbon`:`behindBack`:a.lastGesture===`touchRibbon`?Math.random()<.72?`behindBack`:`touchRibbon`:Math.random()<.5?`behindBack`:`touchRibbon`;let t=r.actions[e];t.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).play(),r.actions.breathe.crossFadeTo(t,.75,!1),a.activeGesture=e,a.lastGesture=e,a.mode=`gesture`}}else if(a.mode===`gesture`&&a.activeGesture){let e=r.actions[a.activeGesture],t=r.durations[a.activeGesture],n=.85;e.time>=t-.9&&(r.actions.breathe.reset().setEffectiveTimeScale(1).setEffectiveWeight(1).play(),e.crossFadeTo(r.actions.breathe,n,!1),a.mode=`returning`,a.returnTimer=n)}else a.mode===`returning`&&(a.returnTimer-=i,a.returnTimer<=0&&(a.activeGesture=null,a.mode=`breathe`,a.nextGestureTimer=ls(6.2,11.2)))}r.mixer.update(l&&a.mode!==`chokerPull`?i*.35:i);let m=a.activeGesture===`touchRibbon`&&a.mode===`gesture`;a.ribbonDamp=F.lerp(a.ribbonDamp,+!!m,1-Math.exp(-i*4.5)),a.pullDamp=F.lerp(a.pullDamp,+(a.mode===`chokerPull`),1-Math.exp(-i*6.5));let h=u&&a.mode!==`chokerPull`;if(a.aftermathBlend=F.lerp(a.aftermathBlend,+!!h,1-Math.exp(-i*2.6)),a.hoverCheckAccum+=i,a.hoverCheckAccum>=.04){if(a.hoverCheckAccum=0,o.canHit){a.ndc.set(o.x,o.y),a.raycaster.setFromCamera(a.ndc,s);let e=a.mode!==`chokerPull`&&a.raycaster.ray.intersectSphere(a.chokerSphere,a.tmpHitPt)!==null,t=e||a.raycaster.intersectObjects(r.hitMeshes,!1).length>0;a.chokerHovered=e,t!==a.hovered&&(a.hovered=t,document.body.style.cursor=t?`pointer`:`auto`)}else a.chokerHovered=!1,a.hovered&&(a.hovered=!1,document.body.style.cursor=`auto`)}if(o.clickSeq!==a.lastClickSeq){if(a.lastClickSeq=o.clickSeq,a.ndc.set(o.clickX,o.clickY),a.raycaster.setFromCamera(a.ndc,s),a.mode!==`chokerPull`&&a.raycaster.ray.intersectSphere(a.chokerSphere,a.tmpHitPt)!==null){let e=a.mode===`gesture`&&a.activeGesture?r.actions[a.activeGesture]:r.actions.breathe,t=r.actions.chokerPull;t.reset().setEffectiveTimeScale(cs).setEffectiveWeight(1).play(),e.crossFadeTo(t,.24,!1),a.mode=`chokerPull`,a.activeGesture=null,a.pullDetonated=!1,a.clickMood=null,a.clickTimer=0,a.chokerHovered=!1,f=0}else if(a.mode!==`chokerPull`&&a.raycaster.intersectObjects(r.hitMeshes,!1).length>0){let e=a.clickMood===`happy`?Math.random()<.7?`surprised`:`happy`:a.clickMood===`surprised`?Math.random()<.7?`happy`:`surprised`:Math.random()<.55?`happy`:`surprised`;a.clickMood=e,a.clickDuration=e===`happy`?1.65:1.25,a.clickTimer=a.clickDuration,a.clickTiltSign=Math.random()<.5?1:-1}}let v=0,te=0,y=0;if(a.clickTimer>0){a.clickTimer=Math.max(0,a.clickTimer-i);let e=a.clickDuration-a.clickTimer,t=F.clamp(e/.16,0,1),n=F.clamp(a.clickTimer/.42,0,1);v=t*t*(3-2*t)*(n*n*(3-2*n)),a.clickMood===`happy`?(y=a.clickTiltSign*F.degToRad(5.8)*v,te=F.degToRad(2.5)*v):a.clickMood===`surprised`&&(te=-F.degToRad(5)*v,y=a.clickTiltSign*F.degToRad(2.2)*v)}else a.clickMood!==null&&(a.clickMood=null);let b=l?0:F.clamp(o.x,-1,1),x=l?0:F.clamp(o.y,-1,1);a.eyeSmooth.x=F.lerp(a.eyeSmooth.x,b,1-Math.exp(-i*18)),a.eyeSmooth.y=F.lerp(a.eyeSmooth.y,x,1-Math.exp(-i*18)),a.headSmooth.x=F.lerp(a.headSmooth.x,b,1-Math.exp(-i*8.5)),a.headSmooth.y=F.lerp(a.headSmooth.y,x,1-Math.exp(-i*8.5)),a.bodySmooth.x=F.lerp(a.bodySmooth.x,b,1-Math.exp(-i*4.2)),a.bodySmooth.y=F.lerp(a.bodySmooth.y,x,1-Math.exp(-i*4.2));let S=a.aftermathBlend,C=(1-a.ribbonDamp*.38)*(1-a.pullDamp*.85)*(1-S*.4),w=(1-a.pullDamp*.62)*(1-S*.32),T=1-a.pullDamp*.35;for(let e of r.boneControls){let t=e.layer===`eye`?a.eyeSmooth:e.layer===`head`?a.headSmooth:a.bodySmooth,n=e.layer===`body`?C:e.layer===`head`?w:T,r=t.x*e.maxYaw*n,i=-t.y*e.maxPitch*n,o=e.maxRoll?-t.x*e.maxRoll*n:0;S>.001&&(e.bone===V.UpperChest?(r-=F.degToRad(6.5)*S,i-=F.degToRad(2.8)*S):e.bone===V.Neck?i-=F.degToRad(3.2)*S:e.bone===V.Head?(i-=F.degToRad(8.5)*S,o+=F.degToRad(4.8)*S,r+=F.degToRad(4.5)*S):e.layer===`eye`&&(i+=F.degToRad(4.5)*S)),e.bone===V.Head&&(i+=te,o+=y,a.blastWind>.05&&(i-=F.degToRad(11)*a.blastWind)),a.qYaw.setFromAxisAngle(es,r),a.qPitch.setFromAxisAngle(ts,i),a.qRoll.setFromAxisAngle(ns,o),a.qDelta.copy(a.qYaw).multiply(a.qPitch).multiply(a.qRoll),e.node.quaternion.premultiply(a.qDelta);let s=a.prevBoneDeltas.get(e.node);s||(s=new E,a.prevBoneDeltas.set(e.node,s)),s.copy(a.qDelta).invert()}let D=0;if(!l){if(a.blinkTime>=0){a.blinkTime+=i;let e=.065;if(a.blinkTime<e)D=a.blinkTime/e;else if(a.blinkTime<.09)D=1;else if(a.blinkTime<.225){let t=(a.blinkTime-e-.025)/.135;D=1-t*t*(3-2*t)}else a.blinkTime=-1,a.doubleBlinkQueued?(a.doubleBlinkQueued=!1,a.blinkWait=.14):(a.blinkWait=ls(2.4,5.6),a.doubleBlinkQueued=Math.random()<.18)}else a.blinkWait-=i,a.blinkWait<=0&&(a.blinkTime=0)}a.hoverBlend=F.lerp(a.hoverBlend,+!!a.hovered,1-Math.exp(-i*7.5));let O=a.mode===`chokerPull`,ne=O?a.pullDetonated?.36:.22:a.clickMood===`happy`?Math.max(a.hoverBlend*.18,v*.82):u?.06:a.hoverBlend*.18,k=!O&&a.clickMood===`surprised`?v*.72:0,A=O?a.pullDetonated?.25:.5:a.clickMood===`surprised`?0:u?.2*S:Math.max(a.hoverBlend*.36,a.clickMood===`happy`?v*.16:0),re=O?.24:u&&!a.clickMood?.2*S:0;a.happyBlend=F.lerp(a.happyBlend,ne,1-Math.exp(-i*11)),a.surprisedBlend=F.lerp(a.surprisedBlend,k,1-Math.exp(-i*14)),a.relaxedBlend=F.lerp(a.relaxedBlend,A,1-Math.exp(-i*9)),a.angryBlend=F.lerp(a.angryBlend,re,1-Math.exp(-i*7));let j=r.vrm.expressionManager;if(j){let e=D*Math.max(0,1-a.happyBlend*.9);j.setValue(`blink`,e),j.setValue(`happy`,a.happyBlend),j.setValue(`surprised`,a.surprisedBlend),j.setValue(`relaxed`,a.relaxedBlend),j.setValue(`angry`,a.angryBlend)}if(a.blastWind>0&&(a.blastWind=Math.max(0,a.blastWind-i*.75)),!l&&r.springBaseGravity.length>0){let e=t.clock.elapsedTime,n=u?1.85:1,i=(Math.sin(e*.85)*.06+Math.sin(e*1.93+1.1)*.03)*n,o=Math.cos(e*.67+.5)*.04*n,s=u?.12*S:0,c=a.blastWind*a.blastWind;for(let e=0;e<r.springBaseGravity.length;e++){let t=r.springBaseGravity[e],n=(e%2==0?1:-1)*.62*c,a=.95*c+s,l=-1.75*c;t.joint.settings.gravityDir.set(t.baseDir.x+i+n,t.baseDir.y+a,t.baseDir.z+o+l).normalize(),t.joint.settings.gravityPower=t.basePower+c*1.65}}a.rimFlash>0&&(a.rimFlash=Math.max(0,a.rimFlash-i*1.15));let M=Math.max(a.rimFlash,S);for(let e of r.mtoonRims)us(e,M,a.rimFlash,a.tmpRimColor);if(g.current?.(a.tmpChoker,a.tmpBodyCenter,f,a.chokerHovered),r.vrm.update(i),r.halfLiddedTarget&&r.halfLiddedTarget.mesh.morphTargetInfluences){let e=(S*.42+(O?.25:0))*Math.max(0,1-D)*Math.max(0,1-a.surprisedBlend),t=r.halfLiddedTarget.mesh.morphTargetInfluences,n=r.halfLiddedTarget.index;t[n]=Math.max(t[n]??0,e)}a.readyFired||(a.readyFrames+=1,a.readyFrames>=2&&(a.readyFired=!0,d.current?.()))}),l?(0,Q.jsx)(`group`,{position:[0,-.02,0],children:(0,Q.jsx)(`primitive`,{object:l,dispose:null})}):null}var fs=`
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
`,ps=`
${fs}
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
`,ms=`
${fs}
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
`,hs=`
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
`,gs=`
${fs}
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
`,_s=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,vs=`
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
`,ys=`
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
`,bs=`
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
`;function $(e){let t=Math.sin(e*91.3458+47.23)*43758.5453;return t-Math.floor(t)}function xs(e,t=5.8){let n=Math.min(1,Math.max(0,e));return(1-Math.exp(-t*n))/(1-Math.exp(-t))}var Ss=44,Cs=5,ws=12,Ts=24,Es=88,Ds=new N(0,1.36,2.62),Os=new N(0,1.32,0);function ks({signal:e}){let{camera:t}=We(),n=(0,z.useRef)(null),r=(0,z.useRef)(null),i=(0,z.useRef)(null),a=(0,z.useRef)(null),o=(0,z.useRef)(null),s=(0,z.useRef)(null),c=(0,z.useRef)(null),l=(0,z.useRef)(null),u=(0,z.useRef)(null),d=(0,z.useRef)(null),f=(0,z.useRef)([]),p=(0,z.useRef)([]),{clouds:m,wisps:g,spears:_,trails:v,particles:te,cloudGeo:y,cloudMaterials:b,wispGeo:x,wispMaterials:S,starMat:C,glowMat:w,shock1Mat:T,shock2Mat:D,spearGeo:O,spearMat:k,trailGeo:re,trailMat:j,headGeo:M,headMat:ie,particleGeo:P,particleMat:ae}=(0,z.useMemo)(()=>{let e=[];for(let t=0;t<Ss;t++){let n=t<10?`core`:t<28?`billow`:`blackSmoke`;if(n===`core`){let r=t/10*Math.PI*2+$(t*3.1)*.4,i=new N(Math.cos(r)*1.15,Math.sin(r)*.92+.08,($(t*5.7)-.5)*.42).normalize();e.push({originOffset:new N(($(t*2.1)-.5)*.16,($(t*4.3)-.45)*.34,($(t*6.7)-.5)*.08),dir:i,maxRadius:.3+$(t*7.1)*.3,startOffset:.02,maxScale:.14+$(t*9.3)*.09,delay:$(t*2.3)*.045,life:1.55+$(t*11.7)*.48,seed:t*1.61+.4,buoyancy:.22+$(t*13.1)*.16,rollSpeed:1.45+$(t*15.3)*.65,smokeBias:.12+$(t*8.9)*.14,layer:n})}else if(n===`billow`){let r=(t-10)/18*Math.PI*2+$(t*4.3)*.28,i=new N(Math.cos(r)*1.24,Math.sin(r)*.94+.1,($(t*6.9)-.58)*.36-.06).normalize();e.push({originOffset:new N(Math.cos(r)*.08,Math.sin(r)*.16-.04,-.04),dir:i,maxRadius:.44+$(t*8.3)*.48,startOffset:.06,maxScale:.16+$(t*12.1)*.11,delay:.04+$(t*3.7)*.14,life:2.65+$(t*17.9)*.95,seed:t*2.37+2.1,buoyancy:.34+$(t*19.3)*.26,rollSpeed:1.15+$(t*21.1)*.65,smokeBias:.64+$(t*9.7)*.18,layer:n})}else{let r=(t-28)/16*Math.PI*2+.22+$(t*5.1)*.28,i=new N(Math.cos(r)*1.35,Math.sin(r)*.85+.22,($(t*7.9)-.62)*.34-.14).normalize();e.push({originOffset:new N(Math.cos(r)*.1,Math.sin(r)*.14,-.1),dir:i,maxRadius:.64+$(t*10.7)*.58,startOffset:.1,maxScale:.19+$(t*14.3)*.12,delay:.1+$(t*5.9)*.22,life:3.25+$(t*23.7)*1.05,seed:t*3.19+5.4,buoyancy:.48+$(t*25.1)*.28,rollSpeed:.9+$(t*27.7)*.5,smokeBias:.92+$(t*11.3)*.08,layer:n})}}let t=[{offset:new N(-.075,.13,-.04),width:.12,height:.58,seed:1.1,speed:1.02,tiltZ:.14},{offset:new N(-.19,.03,-.1),width:.16,height:.72,seed:2.7,speed:.85,tiltZ:.22},{offset:new N(.18,.04,-.1),width:.15,height:.68,seed:4.3,speed:.9,tiltZ:-.19},{offset:new N(-.28,-.09,-.16),width:.19,height:.8,seed:6.1,speed:.74,tiltZ:.26},{offset:new N(.25,-.07,-.16),width:.18,height:.76,seed:8.5,speed:.78,tiltZ:-.23}],n=[];for(let e=0;e<ws;e++){let t=e/ws*Math.PI*2+$(e*6.1)*.3,r=new N(Math.cos(t)*1.15,Math.sin(t)*.95+.08,($(e*9.7)-.55)*.36).normalize();n.push({dir:r,maxLength:.48+$(e*13.3)*.44,width:.044+$(e*17.1)*.036,delay:$(e*3.9)*.06,life:.4+$(e*11.9)*.24})}let r=[];for(let e=0;e<Ts;e++){let t=e/Ts*Math.PI*2+$(e*11.3)*.32,n=($(e*15.7)-.35)*1.25,i=new N(Math.cos(t)*Math.cos(n)*1.22,Math.sin(n)*.96+.16,Math.sin(t)*Math.cos(n)*.45-.05).normalize();r.push({dir:i,speed:2.3+$(e*19.1)*2.2,drag:2.35+$(e*23.3)*1.05,gravity:.72+$(e*29.7)*.45,trailLen:.24+$(e*31.3)*.26,width:.014+$(e*37.1)*.013,delay:$(e*7.9)*.14,life:.95+$(e*41.3)*.85})}let i=[];for(let e=0;e<Es;e++){let t=e>=58,n=$(e*17.3+4)*Math.PI*2,r=($(e*29.1+7)-.42)*Math.PI*.92,a=new N(Math.cos(n)*Math.cos(r)*1.18,Math.sin(r),Math.sin(n)*Math.cos(r)*.55).normalize();i.push({dir:a,speed:t?.16+$(e*13.7)*.14:1.45+$(e*19.3)*2.85,size:t?.009+$(e*23.1)*.009:.013+$(e*23.7)*.02,delay:t?$(e*31.9)*3.5:$(e*13.1)*.16,life:t?2.6+$(e*37.3)*1.6:.85+$(e*37.3)*1.4,swirl:($(e*43.1)-.5)*2.2,isEmber:t,seed:e*1.91+.7})}let a=new ee(1,4),o=e.map(e=>new A({vertexShader:ps,fragmentShader:ms,uniforms:{uSteppedTime:{value:0},uRollTime:{value:0},uSeed:{value:e.seed},uNoiseAmp:{value:.28},uHeat:{value:1},uSmokeBias:{value:e.smokeBias},uDissolve:{value:0},uBlastOrigin:{value:new N(0,1.24,0)}},side:2})),s=new ne(1,1,4,24);s.translate(0,.5,0);let c=t.map(e=>new A({vertexShader:hs,fragmentShader:gs,uniforms:{uTime:{value:0},uSeed:{value:e.seed},uOpacity:{value:0}},transparent:!0,depthWrite:!1,side:2})),l=new A({vertexShader:_s,fragmentShader:vs,uniforms:{uTime:{value:0},uIntensity:{value:0},uCharge:{value:0}},transparent:!0,depthTest:!1,depthWrite:!1,blending:2}),u=new A({vertexShader:_s,fragmentShader:bs,uniforms:{uIntensity:{value:0}},transparent:!0,depthWrite:!1,blending:2}),d=new A({vertexShader:_s,fragmentShader:ys,uniforms:{uProgress:{value:1},uSeed:{value:1.3}},transparent:!0,side:2,depthWrite:!1}),f=new A({vertexShader:_s,fragmentShader:ys,uniforms:{uProgress:{value:1},uSeed:{value:4.9}},transparent:!0,side:2,depthWrite:!1}),p=new se(.5,1,5);p.translate(0,.5,0);let m=new L({color:`#ffffff`,toneMapped:!1}),h=new se(.5,1,6);return h.translate(0,-.5,0),{clouds:e,wisps:t,spears:n,trails:r,particles:i,cloudGeo:a,cloudMaterials:o,wispGeo:s,wispMaterials:c,starMat:l,glowMat:u,shock1Mat:d,shock2Mat:f,spearGeo:p,spearMat:m,trailGeo:h,trailMat:new L({color:`#ffffff`,toneMapped:!1}),headGeo:new pe(.5,1),headMat:new L({color:`#ffffff`,toneMapped:!1}),particleGeo:new pe(.5,0),particleMat:new L({color:`#ffffff`,toneMapped:!1})}},[]);(0,z.useEffect)(()=>()=>{y.dispose(),b.forEach(e=>e.dispose()),x.dispose(),S.forEach(e=>e.dispose()),C.dispose(),w.dispose(),T.dispose(),D.dispose(),O.dispose(),k.dispose(),re.dispose(),j.dispose(),M.dispose(),ie.dispose(),P.dispose(),ae.dispose()},[y,b,x,S,C,w,T,D,O,k,re,j,M,ie,P,ae]);let oe=(0,z.useRef)({lastSeq:0,blastTime:-1,blastBodyOrigin:new N(0,1.24,0),blastPinOrigin:new N(-.05,1.38,.045),hoverGlint:0,wispOpacity:0,camZoom:0,shakeTime:0,aftermathClock:0,dummy:new Ne,upVec:new N(0,1,0),tmpVel:new N,tmpQuat:new E,tmpColor:new h,tmpLook:new N});return Ue((h,ee)=>{let y=Math.min(ee,.05),b=e.current,x=oe.current;if(b.detonationSeq!==x.lastSeq&&(x.lastSeq=b.detonationSeq,x.blastTime=0,x.shakeTime=1,x.blastBodyOrigin.copy(b.bodyCenterPos),x.blastPinOrigin.copy(b.chokerPos)),x.blastTime>=0&&(x.blastTime+=y,x.blastTime>5&&(x.blastTime=-1)),b.blasted&&(x.aftermathClock+=y),x.hoverGlint=F.lerp(x.hoverGlint,b.chokerHovered&&b.chargeProgress===0?1:0,1-Math.exp(-y*12)),n.current){let e=b.chargeProgress,r=x.blastTime>=0&&x.blastTime<.24?1-x.blastTime/.24:0,i=Math.max(x.hoverGlint*.82,e*1.25,r*1.35);if(i>.01){n.current.visible=!0,n.current.position.copy(b.chokerPos),n.current.position.z+=.032,n.current.quaternion.copy(t.quaternion);let a=1+Math.sin(h.clock.elapsedTime*22)*.15,o=r>0?.65+r*.95:e>0?(.14+e**1.25*.62)*a:.14*(.9+Math.sin(h.clock.elapsedTime*6)*.12);n.current.scale.setScalar(o);let s=n.current.material;s.uniforms.uTime.value=h.clock.elapsedTime,s.uniforms.uIntensity.value=Math.min(1,i),s.uniforms.uCharge.value=Math.max(e,r)}else n.current.visible=!1}let S=x.blastTime;if(r.current){if(S>=0&&S<.95){let e=S/.95;r.current.visible=!0,r.current.position.copy(x.blastBodyOrigin),r.current.position.z+=.14,r.current.quaternion.copy(t.quaternion),r.current.scale.setScalar(.75+xs(e,5.2)*1.55),r.current.material.uniforms.uIntensity.value=(1-e)**2.1*.62}else r.current.visible=!1}let C=S>=0?Math.floor(S*15)/15:0;for(let e=0;e<Ss;e++){let t=f.current[e];if(!t)continue;let n=m[e],r=t.material;if(S<0){t.visible=!1;continue}let i=S-n.delay;if(i<=0||i>=n.life){t.visible=!1;continue}let a=i/n.life,o=xs(a,n.layer===`core`?6.8:5),s=n.startOffset+n.maxRadius*o;t.visible=!0,t.position.set(x.blastBodyOrigin.x+n.originOffset.x+n.dir.x*s,x.blastBodyOrigin.y+n.originOffset.y+n.dir.y*s+n.buoyancy*a**1.38,x.blastBodyOrigin.z+n.originOffset.z+n.dir.z*s);let c=Math.sin(Math.min(1,a*4.2)*Math.PI*.5),l=1+a**.72*.34;t.scale.setScalar(Math.max(.001,n.maxScale*c*l));let u=a**.76*n.rollSpeed*1.35;t.rotation.set(n.seed+u*(n.dir.y>=0?-1:1),n.seed*1.3+u*.4,-n.dir.x*u);let d=n.layer===`core`?Math.max(0,1.05-a**.78*1.35):n.layer===`billow`?Math.max(0,.78-a**.7*1.15):Math.max(0,.56-a**.68*.98),p=F.smoothstep(a,n.layer===`core`?.28:.46,.99);r.uniforms.uSteppedTime.value=C,r.uniforms.uRollTime.value=C*n.rollSpeed,r.uniforms.uHeat.value=d,r.uniforms.uDissolve.value=p,r.uniforms.uBlastOrigin.value.copy(x.blastBodyOrigin)}let w=b.blasted&&!b.reducedMotion&&(S<0||S>1.2);x.wispOpacity=F.lerp(x.wispOpacity,+!!w,1-Math.exp(-y*2.2));for(let e=0;e<Cs;e++){let t=p.current[e];if(!t)continue;if(x.wispOpacity<.01){t.visible=!1;continue}let n=g[e];t.visible=!0,t.position.set(b.bodyCenterPos.x+n.offset.x,b.bodyCenterPos.y+n.offset.y,b.bodyCenterPos.z+n.offset.z),t.rotation.set(0,0,n.tiltZ),t.scale.set(n.width,n.height,1);let r=t.material;r.uniforms.uTime.value=x.aftermathClock*n.speed,r.uniforms.uOpacity.value=x.wispOpacity}if(o.current){if(S>=0&&S<.72){o.current.visible=!0;for(let e=0;e<ws;e++){let t=_[e],n=S-t.delay;if(n<=0||n>=t.life){x.dummy.scale.setScalar(0),x.dummy.updateMatrix(),o.current.setMatrixAt(e,x.dummy.matrix);continue}let r=n/t.life,i=xs(r,8.2),a=(1-r)**1.15;x.dummy.position.set(x.blastBodyOrigin.x+t.dir.x*(.14+i*.24),x.blastBodyOrigin.y+t.dir.y*(.14+i*.24),x.blastBodyOrigin.z+t.dir.z*(.14+i*.24)-.05),x.tmpQuat.setFromUnitVectors(x.upVec,t.dir),x.dummy.quaternion.copy(x.tmpQuat),x.dummy.scale.set(t.width*a,t.maxLength*i,t.width*a),x.dummy.updateMatrix(),o.current.setMatrixAt(e,x.dummy.matrix),x.tmpColor.set(r<.5?`#fffdf0`:`#ffab4c`),o.current.setColorAt(e,x.tmpColor)}o.current.instanceMatrix.needsUpdate=!0,o.current.instanceColor&&(o.current.instanceColor.needsUpdate=!0)}else o.current.visible=!1}if(i.current){if(S>=0&&S<.65){let e=xs(S/.65,5.8);i.current.visible=!0,i.current.position.copy(x.blastBodyOrigin),i.current.rotation.set(Math.PI*.43,.07,-.05),i.current.scale.setScalar(.32+e*2.45),i.current.material.uniforms.uProgress.value=e}else i.current.visible=!1}if(a.current){let e=S-.07;if(e>=0&&e<.72){let n=xs(e/.72,5.4);a.current.visible=!0,a.current.position.copy(x.blastBodyOrigin),a.current.position.z+=.04,a.current.quaternion.copy(t.quaternion),a.current.scale.setScalar(.28+n*2.25),a.current.material.uniforms.uProgress.value=n}else a.current.visible=!1}if(s.current&&c.current){if(S>=0&&S<2){s.current.visible=!0,c.current.visible=!0;for(let e=0;e<Ts;e++){let t=v[e],n=S-t.delay;if(n<=0||n>=t.life){x.dummy.scale.setScalar(0),x.dummy.updateMatrix(),s.current.setMatrixAt(e,x.dummy.matrix),c.current.setMatrixAt(e,x.dummy.matrix);continue}let r=n/t.life,i=t.speed/t.drag*(1-Math.exp(-t.drag*n)),a=x.blastBodyOrigin.x+t.dir.x*i,o=x.blastBodyOrigin.y+t.dir.y*i-.5*t.gravity*n*n,l=x.blastBodyOrigin.z+t.dir.z*i,u=Math.exp(-t.drag*n);x.tmpVel.set(t.dir.x*t.speed*u,t.dir.y*t.speed*u-t.gravity*n,t.dir.z*t.speed*u).normalize(),x.tmpQuat.setFromUnitVectors(x.upVec,x.tmpVel);let d=(1-r)**1.15;x.dummy.position.set(a,o,l),x.dummy.quaternion.copy(x.tmpQuat),x.dummy.scale.set(t.width*(.65+r*.85)*d,t.trailLen*(.35+u*.85)*d,t.width*(.65+r*.85)*d),x.dummy.updateMatrix(),s.current.setMatrixAt(e,x.dummy.matrix),x.tmpColor.set(r<.25?`#7a2210`:`#241110`),s.current.setColorAt(e,x.tmpColor),x.dummy.scale.set(t.width*1.25*d,t.width*2.8*d,t.width*1.25*d),x.dummy.updateMatrix(),c.current.setMatrixAt(e,x.dummy.matrix),x.tmpColor.set(r<.45?`#fff8b8`:`#ff6b14`),c.current.setColorAt(e,x.tmpColor)}s.current.instanceMatrix.needsUpdate=!0,c.current.instanceMatrix.needsUpdate=!0,s.current.instanceColor&&(s.current.instanceColor.needsUpdate=!0),c.current.instanceColor&&(c.current.instanceColor.needsUpdate=!0)}else s.current.visible=!1,c.current.visible=!1}if(l.current){let e=S>=0||b.blasted||b.chargeProgress>.25;if(l.current.visible=e,e){for(let e=0;e<Es;e++){let t=te[e];if(t.isEmber){if(!b.blasted||b.reducedMotion){x.dummy.scale.setScalar(0),x.dummy.updateMatrix(),l.current.setMatrixAt(e,x.dummy.matrix);continue}let n=(x.aftermathClock+t.delay)%t.life/t.life,r=Math.sin(x.aftermathClock*2.1+t.seed)*.08,i=($(t.seed*3.1)-.5)*1.15,a=($(t.seed*5.3)-.5)*.45;x.dummy.position.set(b.bodyCenterPos.x+i+r,b.bodyCenterPos.y-.28+n*1.18,b.bodyCenterPos.z+a),x.dummy.rotation.set(x.aftermathClock*2,t.seed,x.aftermathClock*1.5);let o=.65+.35*Math.sin(x.aftermathClock*14+t.seed*7),s=Math.sin(n*Math.PI);x.dummy.scale.setScalar(t.size*s*o),x.dummy.updateMatrix(),l.current.setMatrixAt(e,x.dummy.matrix),x.tmpColor.set(n<.4?`#ffca44`:`#ff4612`),l.current.setColorAt(e,x.tmpColor);continue}if(S<0&&b.chargeProgress>.25&&e<16){let n=(h.clock.elapsedTime*2.4+t.delay*5)%1,r=n*.22*b.chargeProgress;x.dummy.position.set(b.chokerPos.x+t.dir.x*r,b.chokerPos.y+t.dir.y*r-n*n*.06,b.chokerPos.z+.03+t.dir.z*r*.4),x.dummy.rotation.set(0,0,n*6),x.dummy.scale.setScalar(t.size*.72*(1-n)),x.dummy.updateMatrix(),l.current.setMatrixAt(e,x.dummy.matrix),x.tmpColor.set(n<.4?`#ffffff`:`#ff7b14`),l.current.setColorAt(e,x.tmpColor);continue}if(S<0){x.dummy.scale.setScalar(0),x.dummy.updateMatrix(),l.current.setMatrixAt(e,x.dummy.matrix);continue}let n=S-t.delay;if(n<=0||n>=t.life){x.dummy.scale.setScalar(0),x.dummy.updateMatrix(),l.current.setMatrixAt(e,x.dummy.matrix);continue}let r=n/t.life,i=t.speed*(1-Math.exp(-r*4.4))*.34,a=Math.sin(r*6+t.seed)*.06*t.swirl*r,o=r**1.4*.24;x.dummy.position.set(x.blastBodyOrigin.x+t.dir.x*i+a,x.blastBodyOrigin.y+t.dir.y*i+o,x.blastBodyOrigin.z+t.dir.z*i),x.tmpQuat.setFromUnitVectors(x.upVec,t.dir),x.dummy.quaternion.copy(x.tmpQuat);let s=(1-r)**.85;x.dummy.scale.set(t.size*s,t.size*(2.5-r*1.3)*s,t.size*s),x.dummy.updateMatrix(),l.current.setMatrixAt(e,x.dummy.matrix),r<.24?x.tmpColor.set(`#fffdf0`):r<.62?x.tmpColor.set(`#ff8e1c`):x.tmpColor.set(`#ff320a`),l.current.setColorAt(e,x.tmpColor)}l.current.instanceMatrix.needsUpdate=!0,l.current.instanceColor&&(l.current.instanceColor.needsUpdate=!0)}}if(u.current){if(u.current.position.set(x.blastPinOrigin.x,x.blastPinOrigin.y+.14,x.blastPinOrigin.z+.42),S>=0&&S<.95){let e=(1-S/.95)**2.2;u.current.intensity=9.5*e}else b.chargeProgress>0?u.current.intensity=b.chargeProgress*3:u.current.intensity=0}if(d.current){let e=S>=0&&S<1.6?2.4:b.blasted?1.55:0;d.current.intensity=F.lerp(d.current.intensity,e,1-Math.exp(-y*5))}if(!b.reducedMotion){let e=b.chargeProgress>0?b.chargeProgress*.28:0;x.camZoom=F.lerp(x.camZoom,e,1-Math.exp(-y*4.8));let n=0,r=0,i=0;if(x.shakeTime>0){x.shakeTime=Math.max(0,x.shakeTime-y);let e=(x.shakeTime/1)**2.2,t=h.clock.elapsedTime*52;n=Math.sin(t*1.13)*.08*e,r=Math.cos(t*1.47)*.068*e,i=.24*e}else if(b.chargeProgress>.3){let e=(b.chargeProgress-.3)*.01;n=Math.sin(h.clock.elapsedTime*48)*e,r=Math.cos(h.clock.elapsedTime*57)*e}t.position.set(Ds.x+n-x.camZoom*.14,Ds.y+r+x.camZoom*.08,Ds.z-x.camZoom+i),x.tmpLook.set(Os.x-x.camZoom*.12,Os.y+x.camZoom*.11,Os.z),t.lookAt(x.tmpLook)}}),(0,Q.jsxs)(`group`,{children:[(0,Q.jsxs)(`mesh`,{ref:n,visible:!1,renderOrder:24,children:[(0,Q.jsx)(`planeGeometry`,{args:[1,1]}),(0,Q.jsx)(`primitive`,{object:C,attach:`material`})]}),(0,Q.jsxs)(`mesh`,{ref:r,visible:!1,renderOrder:21,children:[(0,Q.jsx)(`planeGeometry`,{args:[1,1]}),(0,Q.jsx)(`primitive`,{object:w,attach:`material`})]}),m.map((e,t)=>(0,Q.jsx)(`mesh`,{ref:e=>{f.current[t]=e},geometry:y,material:b[t],visible:!1,renderOrder:t<10?14:12},t)),g.map((e,t)=>(0,Q.jsx)(`mesh`,{ref:e=>{p.current[t]=e},geometry:x,material:S[t],visible:!1,renderOrder:8},t)),(0,Q.jsx)(`instancedMesh`,{ref:o,args:[O,k,ws],visible:!1,frustumCulled:!1,renderOrder:11}),(0,Q.jsxs)(`mesh`,{ref:i,visible:!1,renderOrder:15,children:[(0,Q.jsx)(`planeGeometry`,{args:[1,1]}),(0,Q.jsx)(`primitive`,{object:T,attach:`material`})]}),(0,Q.jsxs)(`mesh`,{ref:a,visible:!1,renderOrder:16,children:[(0,Q.jsx)(`planeGeometry`,{args:[1,1]}),(0,Q.jsx)(`primitive`,{object:D,attach:`material`})]}),(0,Q.jsx)(`instancedMesh`,{ref:s,args:[re,j,Ts],visible:!1,frustumCulled:!1,renderOrder:17}),(0,Q.jsx)(`instancedMesh`,{ref:c,args:[M,ie,Ts],visible:!1,frustumCulled:!1,renderOrder:18}),(0,Q.jsx)(`instancedMesh`,{ref:l,args:[P,ae,Es],visible:!1,frustumCulled:!1,renderOrder:19}),(0,Q.jsx)(`pointLight`,{ref:u,color:`#ff6a1c`,intensity:0,distance:4.5,decay:2}),(0,Q.jsx)(`directionalLight`,{ref:d,position:[-.8,2.2,-2.6],color:`#ff4214`,intensity:0})]})}var As=He();function js({phase:e}){return e===`idle`||typeof document>`u`?null:(0,As.createPortal)((0,Q.jsxs)(`div`,{className:`blast-impact blast-impact--${e}`,"aria-hidden":`true`,children:[(0,Q.jsx)(`div`,{className:`blast-impact__rays`}),(0,Q.jsx)(`div`,{className:`blast-impact__ring`}),(0,Q.jsx)(`div`,{className:`blast-impact__core`})]}),document.body)}var Ms=`button, a, input, textarea, select, label, [role="button"], .site-nav, .home-page__like, .home-glass, .home-ff, .comment-island, .comment-detail, .comment-capsule, .backdrop-switcher, .scene-controls`;function Ns(e){return document.documentElement.dataset.rezeBlast===`blasted`||!(e instanceof Element)?!1:!!e.closest(Ms)}var Ps=class extends z.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}render(){return this.state.failed?(0,Q.jsx)(`div`,{className:`vrm-stage__message`,children:`3D 角色加载失败，请检查模型文件与浏览器 WebGL 支持。`}):this.props.children}};function Fs({onReady:e}){let[t,n]=(0,z.useState)(!1),[r,i]=(0,z.useState)(!1),[a,o]=(0,z.useState)(`idle`),s=(0,z.useRef)({x:0,y:0,canHit:!1,reducedMotion:!1,clickSeq:0,clickX:0,clickY:0}),c=(0,z.useRef)({detonationSeq:0,chargeProgress:0,chokerHovered:!1,blasted:!1,chokerPos:new N(-.048,1.38,.044),bodyCenterPos:new N(0,1.24,0),reducedMotion:!1}),l=(0,z.useRef)([]),u=(0,z.useRef)(e);(0,z.useEffect)(()=>{u.current=e},[e]);let d=(0,z.useRef)(!1),f=()=>{d.current||(d.current=!0,u.current?.())},p=(0,z.useCallback)(()=>{for(let e of l.current)window.clearTimeout(e);l.current=[]},[]),m=(0,z.useCallback)((e,t,n,r)=>{c.current.chokerPos.copy(e),c.current.bodyCenterPos.copy(t),c.current.chargeProgress=n,c.current.chokerHovered=r},[]),h=(0,z.useCallback)(()=>{c.current.detonationSeq+=1,c.current.blasted=!0,c.current.chargeProgress=0,i(!0),p(),o(`black-cut`),l.current.push(window.setTimeout(()=>{o(`white-flash`),document.documentElement.dataset.rezeBlast=`blasted`},65),window.setTimeout(()=>{o(`crimson-fade`)},145),window.setTimeout(()=>{o(`idle`)},365))},[p]);return(0,z.useEffect)(()=>()=>{p(),delete document.documentElement.dataset.rezeBlast},[p]),(0,z.useEffect)(()=>{let e=window.setTimeout(()=>{d.current||(d.current=!0,u.current?.())},1e4);return()=>window.clearTimeout(e)},[]),(0,z.useEffect)(()=>{let e=window.matchMedia(`(prefers-reduced-motion: reduce)`),t=()=>{s.current.x=0,s.current.y=0,s.current.canHit=!1},n=()=>{s.current.reducedMotion=e.matches,c.current.reducedMotion=e.matches,e.matches&&t()},r=e=>{e.pointerType!==`mouse`||s.current.reducedMotion||(s.current.x=e.clientX/window.innerWidth*2-1,s.current.y=1-e.clientY/window.innerHeight*2,s.current.canHit=!Ns(e.target))},a=e=>{Ns(e.target)||(s.current.clickX=e.clientX/window.innerWidth*2-1,s.current.clickY=1-e.clientY/window.innerHeight*2,s.current.clickSeq+=1)},o=()=>{document.documentElement.dataset.rezeBlast===`blasted`&&(delete document.documentElement.dataset.rezeBlast,c.current.blasted=!1,i(!1))},l=e=>{e.key===`Escape`&&o()},u=()=>{document.documentElement.dataset.rezeBlast===`blasted`&&!c.current.chokerHovered&&o()},d=()=>{document.hidden&&t()};return n(),window.addEventListener(`pointermove`,r,{passive:!0}),window.addEventListener(`click`,a),window.addEventListener(`keydown`,l),window.addEventListener(`dblclick`,u),window.addEventListener(`blur`,t),window.addEventListener(`pointercancel`,t),document.documentElement.addEventListener(`pointerleave`,t),document.addEventListener(`visibilitychange`,d),e.addEventListener(`change`,n),()=>{window.removeEventListener(`pointermove`,r),window.removeEventListener(`click`,a),window.removeEventListener(`keydown`,l),window.removeEventListener(`dblclick`,u),window.removeEventListener(`blur`,t),window.removeEventListener(`pointercancel`,t),document.documentElement.removeEventListener(`pointerleave`,t),document.removeEventListener(`visibilitychange`,d),e.removeEventListener(`change`,n),document.body.style.cursor=`auto`}},[]),(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(`section`,{className:`vrm-section`,children:(0,Q.jsx)(`div`,{className:`vrm-stage`,children:t?(0,Q.jsx)(`p`,{className:`vrm-stage__message`,children:`3D 角色加载失败，请刷新重试。`}):(0,Q.jsx)(Ps,{children:(0,Q.jsxs)(Ge,{camera:{position:[0,1.36,2.62],fov:28,near:.1,far:30},dpr:[1,1.5],gl:{alpha:!0,antialias:!0,toneMapping:7,toneMappingExposure:1},onCreated:({camera:e})=>{e.lookAt(0,1.32,0)},fallback:(0,Q.jsx)(`p`,{className:`vrm-stage__message`,children:`当前浏览器无法显示 3D。`}),children:[(0,Q.jsx)(`ambientLight`,{intensity:r?.48:.65,color:r?`#fff2ea`:`#ffffff`}),(0,Q.jsx)(`hemisphereLight`,{args:[`#ffffff`,r?`#b89a8c`:`#d8e0ef`,r?.32:.42]}),(0,Q.jsx)(`directionalLight`,{position:[1.8,2.6,3.4],intensity:r?1.08:1.38,color:r?`#ffe9db`:`#fffaf5`}),(0,Q.jsx)(`directionalLight`,{position:[-2.2,2,-2],intensity:r?.85:.5,color:r?`#ff6230`:`#dcebff`}),(0,Q.jsx)(ds,{pointer:s,blasted:r,onSyncBlast:m,onDetonate:h,onReady:f,onError:()=>{n(!0),f()}}),(0,Q.jsx)(ks,{signal:c})]})})})}),(0,Q.jsx)(js,{phase:a})]})}export{Fs as default};