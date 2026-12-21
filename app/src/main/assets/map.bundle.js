var WorldMap=(()=>{var Vx=Object.create;var al=Object.defineProperty;var Gx=Object.getOwnPropertyDescriptor;var Wx=Object.getOwnPropertyNames;var Xx=Object.getPrototypeOf,qx=Object.prototype.hasOwnProperty;var em=(s,e)=>()=>(e||s((e={exports:{}}).exports,e),e.exports),tm=(s,e)=>{for(var t in e)al(s,t,{get:e[t],enumerable:!0})},nm=(s,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of Wx(e))!qx.call(s,i)&&i!==t&&al(s,i,{get:()=>e[i],enumerable:!(n=Gx(e,i))||n.enumerable});return s};var im=(s,e,t)=>(t=s!=null?Vx(Xx(s)):{},nm(e||!s||!s.__esModule?al(t,"default",{value:s,enumerable:!0}):t,s)),Yx=s=>nm(al({},"__esModule",{value:!0}),s);var Yg=em((ME,Gu)=>{function Hb(s,e,t){let n=e==null?90:e,i=t==null?10:t;if(![s,n,i].every(Number.isFinite)||s<=0||n<=0||i<1)throw new Error("camera pan scaling requires positive finite distances and a finite boost of at least one");return Math.min(i,Math.max(1,Math.sqrt(n/s)))}function Vb(s,e,t){let n=e==null?90:e,i=t==null?.9:t;if(![s,n,i].every(Number.isFinite)||s<=0||n<=0||i<=0)throw new Error("keyboard pan speed requires positive finite inputs");return i*Math.max(s,Math.sqrt(s*n))}function Gb(s,e,t,n){if(![s,e,t,n].every(f=>Array.isArray(f)&&f.length===3&&f.every(Number.isFinite)))throw new Error("camera transforms require four finite 3D vectors");let r=n.map((f,p)=>f-e[p]),o=t.map((f,p)=>f-n[p]),a=s.map((f,p)=>f-e[p]),l=Math.hypot(...a),c=Math.hypot(...o);if(l<1e-9||c<1e-9)throw new Error("camera orbit distance must be non-zero");let u=c-l,h=s.map((f,p)=>f+r[p]+o[p]/c*u),d=h.map((f,p)=>f-o[p]);return{camera:h,target:d}}typeof Gu!="undefined"&&Gu.exports&&(Gu.exports={rebaseOrbitCamera:Gb,panScaleForDistance:Hb,keyboardPanSpeed:Vb})});var Ox=em((YE,Fx)=>{"use strict";function rE(s,e,t,n){if(!(s instanceof Uint8Array)||!(t instanceof Float32Array)||!Number.isInteger(e)||!Number.isInteger(n)||s.length!==e*e||t.length!==n*n)throw new TypeError("Political raster repair received incompatible map arrays.");let i=s.slice(),r=new Uint8Array(i.length),o=(u,h)=>{let d=Math.min(n-1,Math.floor(u*n/e)),f=Math.min(n-1,Math.floor(h*n/e));return t[f*n+d]>0},a=0,l=0,c=0;for(let u=0;u<i.length;u++){if(i[u]!==255||r[u])continue;let h=u%e,d=Math.floor(u/e);if(!o(h,d))continue;let f=[u];r[u]=1;let p=new Set,x=!1,g=!1;for(let m=0;m<f.length;m++){let _=f[m],y=_%e,v=Math.floor(_/e);for(let R=-1;R<=1;R++)for(let b=-1;b<=1;b++){if(!b&&!R)continue;let C=y+b,E=v+R;if(C<0||C>=e||E<0||E>=e){x=!0;continue}let w=E*e+C,M=i[w];if(!o(C,E)){x=!0;continue}M===255?r[w]||(r[w]=1,f.push(w)):M<=7?p.add(M):g=!0}}if(!x&&!g&&p.size===1){let[m]=p;for(let _ of f)s[_]=m;a+=f.length,l++}else c+=f.length}return{filledPixels:a,filledClusters:l,remainingLandPixels:c}}Fx.exports={repairRealmMask:rE}});var yE={};tm(yE,{mount:()=>xE});var bs={};tm(bs,{ACESFilmicToneMapping:()=>ug,AddEquation:()=>ks,AddOperation:()=>og,AdditiveAnimationBlendMode:()=>Af,AdditiveBlending:()=>Hs,AgXToneMapping:()=>dg,AlphaFormat:()=>Mf,AlwaysCompare:()=>Ag,AlwaysDepth:()=>ic,AlwaysStencilFunc:()=>td,AmbientLight:()=>To,AnimationAction:()=>Pu,AnimationClip:()=>ws,AnimationLoader:()=>Id,AnimationMixer:()=>Xd,AnimationObjectGroup:()=>Wd,AnimationUtils:()=>Sb,ArcCurve:()=>qc,ArrayCamera:()=>kc,ArrowHelper:()=>ff,AttachedBindMode:()=>ed,Audio:()=>Cu,AudioAnalyser:()=>Vd,AudioContext:()=>za,AudioListener:()=>zd,AudioLoader:()=>Bd,AxesHelper:()=>pf,BackSide:()=>Rn,BasicDepthPacking:()=>vg,BasicShadowMap:()=>Zx,BatchedMesh:()=>Gc,Bone:()=>Rr,BooleanKeyframeTrack:()=>_s,Box2:()=>Qd,Box3:()=>Gt,Box3Helper:()=>hf,BoxGeometry:()=>Er,BoxHelper:()=>uf,BufferAttribute:()=>Ye,BufferGeometry:()=>Ke,BufferGeometryLoader:()=>Au,ByteType:()=>vf,Cache:()=>as,Camera:()=>mo,CameraHelper:()=>cf,CanvasTexture:()=>Cr,CapsuleGeometry:()=>Jc,CatmullRomCurve3:()=>Yc,CineonToneMapping:()=>cg,CircleGeometry:()=>Qc,ClampToEdgeWrapping:()=>dn,Clock:()=>Ru,Color:()=>de,ColorKeyframeTrack:()=>Ua,ColorManagement:()=>ft,CompressedArrayTexture:()=>Sd,CompressedCubeTexture:()=>Ed,CompressedTexture:()=>Mo,CompressedTextureLoader:()=>Pd,ConeGeometry:()=>eu,ConstantAlphaFactor:()=>ig,ConstantColorFactor:()=>tg,Controls:()=>Va,CubeCamera:()=>Oc,CubeReflectionMapping:()=>fs,CubeRefractionMapping:()=>Vs,CubeTexture:()=>Tr,CubeTextureLoader:()=>Ld,CubeUVReflectionMapping:()=>Co,CubicBezierCurve:()=>Sa,CubicBezierCurve3:()=>Kc,CubicInterpolant:()=>yu,CullFaceBack:()=>jh,CullFaceFront:()=>k0,CullFaceFrontBack:()=>Kx,CullFaceNone:()=>B0,Curve:()=>di,CurvePath:()=>jc,CustomBlending:()=>H0,CustomToneMapping:()=>hg,CylinderGeometry:()=>bo,Cylindrical:()=>jd,Data3DTexture:()=>ga,DataArrayTexture:()=>ms,DataTexture:()=>Wt,DataTextureLoader:()=>Dd,DataUtils:()=>zu,DecrementStencilOp:()=>ov,DecrementWrapStencilOp:()=>lv,DefaultLoadingManager:()=>Xg,DepthFormat:()=>xr,DepthStencilFormat:()=>wr,DepthTexture:()=>_a,DetachedBindMode:()=>pg,DirectionalLight:()=>Xs,DirectionalLightHelper:()=>lf,DiscreteInterpolant:()=>_u,DodecahedronGeometry:()=>tu,DoubleSide:()=>Un,DstAlphaFactor:()=>$0,DstColorFactor:()=>J0,DynamicCopyUsage:()=>wv,DynamicDrawUsage:()=>If,DynamicReadUsage:()=>yv,EdgesGeometry:()=>nu,EllipseCurve:()=>wo,EqualCompare:()=>bg,EqualDepth:()=>rc,EqualStencilFunc:()=>dv,EquirectangularReflectionMapping:()=>ua,EquirectangularRefractionMapping:()=>ha,Euler:()=>ui,EventDispatcher:()=>yi,ExtrudeGeometry:()=>iu,FileLoader:()=>ti,Float16BufferAttribute:()=>ud,Float32BufferAttribute:()=>Be,FloatType:()=>ei,Fog:()=>Hc,FogExp2:()=>zc,FramebufferTexture:()=>bd,FrontSide:()=>Ci,Frustum:()=>gs,GLBufferAttribute:()=>Zd,GLSL1:()=>Sv,GLSL3:()=>nd,GreaterCompare:()=>Sg,GreaterDepth:()=>ac,GreaterEqualCompare:()=>Tg,GreaterEqualDepth:()=>oc,GreaterEqualStencilFunc:()=>gv,GreaterStencilFunc:()=>pv,GridHelper:()=>of,Group:()=>qt,HalfFloatType:()=>Yi,HemisphereLight:()=>wu,HemisphereLightHelper:()=>rf,IcosahedronGeometry:()=>su,ImageBitmapLoader:()=>ka,ImageLoader:()=>Dr,ImageUtils:()=>Uc,IncrementStencilOp:()=>rv,IncrementWrapStencilOp:()=>av,InstancedBufferAttribute:()=>hi,InstancedBufferGeometry:()=>Ao,InstancedInterleavedBuffer:()=>Kd,InstancedMesh:()=>yo,Int16BufferAttribute:()=>ld,Int32BufferAttribute:()=>cd,Int8BufferAttribute:()=>rd,IntType:()=>Nu,InterleavedBuffer:()=>xs,InterleavedBufferAttribute:()=>Vi,Interpolant:()=>ys,InterpolateDiscrete:()=>br,InterpolateLinear:()=>Sr,InterpolateSmooth:()=>Ql,InvertStencilOp:()=>cv,KeepStencilOp:()=>ur,KeyframeTrack:()=>pi,LOD:()=>Vc,LatheGeometry:()=>Ca,Layers:()=>fo,LessCompare:()=>wg,LessDepth:()=>sc,LessEqualCompare:()=>Cf,LessEqualDepth:()=>yr,LessEqualStencilFunc:()=>fv,LessStencilFunc:()=>hv,Light:()=>qi,LightProbe:()=>Eu,Line:()=>Sn,Line3:()=>ef,LineBasicMaterial:()=>zt,LineCurve:()=>Ea,LineCurve3:()=>Zc,LineDashedMaterial:()=>vu,LineLoop:()=>_o,LineSegments:()=>On,LinearFilter:()=>xt,LinearInterpolant:()=>Na,LinearMipMapLinearFilter:()=>Qx,LinearMipMapNearestFilter:()=>Jx,LinearMipmapLinearFilter:()=>on,LinearMipmapNearestFilter:()=>us,LinearSRGBColorSpace:()=>vn,LinearToneMapping:()=>ag,LinearTransfer:()=>Ya,Loader:()=>En,LoaderUtils:()=>Ii,LoadingManager:()=>Fa,LoopOnce:()=>mg,LoopPingPong:()=>xg,LoopRepeat:()=>gg,LuminanceAlphaFormat:()=>Sf,LuminanceFormat:()=>bf,MOUSE:()=>_i,Material:()=>en,MaterialLoader:()=>Tu,MathUtils:()=>Ka,Matrix2:()=>Jd,Matrix3:()=>ot,Matrix4:()=>$e,MaxEquation:()=>X0,Mesh:()=>lt,MeshBasicMaterial:()=>bn,MeshDepthMaterial:()=>Ma,MeshDistanceMaterial:()=>wa,MeshLambertMaterial:()=>Lr,MeshMatcapMaterial:()=>xu,MeshNormalMaterial:()=>gu,MeshPhongMaterial:()=>pu,MeshPhysicalMaterial:()=>Kn,MeshStandardMaterial:()=>Ws,MeshToonMaterial:()=>mu,MinEquation:()=>W0,MirroredRepeatWrapping:()=>_r,MixOperation:()=>rg,MultiplyBlending:()=>Qh,MultiplyOperation:()=>Ga,NearestFilter:()=>Yt,NearestMipMapLinearFilter:()=>jx,NearestMipMapNearestFilter:()=>$x,NearestMipmapLinearFilter:()=>zs,NearestMipmapNearestFilter:()=>Wa,NeutralToneMapping:()=>fg,NeverCompare:()=>Mg,NeverDepth:()=>nc,NeverStencilFunc:()=>uv,NoBlending:()=>ls,NoColorSpace:()=>Fn,NoToneMapping:()=>cs,NormalAnimationBlendMode:()=>ku,NormalBlending:()=>gr,NotEqualCompare:()=>Eg,NotEqualDepth:()=>lc,NotEqualStencilFunc:()=>mv,NumberKeyframeTrack:()=>Gi,Object3D:()=>yt,ObjectLoader:()=>Od,ObjectSpaceNormalMap:()=>_g,OctahedronGeometry:()=>Da,OneFactor:()=>Y0,OneMinusConstantAlphaFactor:()=>sg,OneMinusConstantColorFactor:()=>ng,OneMinusDstAlphaFactor:()=>j0,OneMinusDstColorFactor:()=>Q0,OneMinusSrcAlphaFactor:()=>tc,OneMinusSrcColorFactor:()=>Z0,OrthographicCamera:()=>zi,PCFShadowMap:()=>xf,PCFSoftShadowMap:()=>z0,PMREMGenerator:()=>ya,Path:()=>Ir,PerspectiveCamera:()=>Bt,Plane:()=>vi,PlaneGeometry:()=>ki,PlaneHelper:()=>df,PointLight:()=>Eo,PointLightHelper:()=>sf,Points:()=>Yn,PointsMaterial:()=>vs,PolarGridHelper:()=>af,PolyhedronGeometry:()=>Gs,PositionalAudio:()=>Hd,PropertyBinding:()=>Et,PropertyMixer:()=>Iu,QuadraticBezierCurve:()=>Ta,QuadraticBezierCurve3:()=>Aa,Quaternion:()=>Qt,QuaternionKeyframeTrack:()=>Wi,QuaternionLinearInterpolant:()=>Mu,RED_GREEN_RGTC2_Format:()=>Dc,RED_RGTC1_Format:()=>Tf,REVISION:()=>Lu,RGBADepthPacking:()=>yg,RGBAFormat:()=>Jt,RGBAIntegerFormat:()=>Bu,RGBA_ASTC_10x10_Format:()=>Ac,RGBA_ASTC_10x5_Format:()=>Sc,RGBA_ASTC_10x6_Format:()=>Ec,RGBA_ASTC_10x8_Format:()=>Tc,RGBA_ASTC_12x10_Format:()=>Rc,RGBA_ASTC_12x12_Format:()=>Cc,RGBA_ASTC_4x4_Format:()=>gc,RGBA_ASTC_5x4_Format:()=>xc,RGBA_ASTC_5x5_Format:()=>vc,RGBA_ASTC_6x5_Format:()=>yc,RGBA_ASTC_6x6_Format:()=>_c,RGBA_ASTC_8x5_Format:()=>Mc,RGBA_ASTC_8x6_Format:()=>wc,RGBA_ASTC_8x8_Format:()=>bc,RGBA_BPTC_Format:()=>ra,RGBA_ETC2_EAC_Format:()=>mc,RGBA_PVRTC_2BPPV1_Format:()=>dc,RGBA_PVRTC_4BPPV1_Format:()=>hc,RGBA_S3TC_DXT1_Format:()=>na,RGBA_S3TC_DXT3_Format:()=>ia,RGBA_S3TC_DXT5_Format:()=>sa,RGBDepthPacking:()=>tv,RGBFormat:()=>wf,RGBIntegerFormat:()=>ev,RGB_BPTC_SIGNED_Format:()=>Ic,RGB_BPTC_UNSIGNED_Format:()=>Pc,RGB_ETC1_Format:()=>fc,RGB_ETC2_Format:()=>pc,RGB_PVRTC_2BPPV1_Format:()=>uc,RGB_PVRTC_4BPPV1_Format:()=>cc,RGB_S3TC_DXT1_Format:()=>ta,RGDepthPacking:()=>nv,RGFormat:()=>Ef,RGIntegerFormat:()=>Ou,RawShaderMaterial:()=>fu,Ray:()=>Bi,Raycaster:()=>Ha,RectAreaLight:()=>bu,RedFormat:()=>Mi,RedIntegerFormat:()=>Xa,ReinhardToneMapping:()=>lg,RenderTarget:()=>Fc,RepeatWrapping:()=>Wn,ReplaceStencilOp:()=>sv,ReverseSubtractEquation:()=>G0,RingGeometry:()=>ru,SIGNED_RED_GREEN_RGTC2_Format:()=>Nc,SIGNED_RED_RGTC1_Format:()=>Lc,SRGBColorSpace:()=>hn,SRGBTransfer:()=>Dt,Scene:()=>Hi,ShaderChunk:()=>ct,ShaderLib:()=>Ri,ShaderMaterial:()=>_t,ShadowMaterial:()=>du,Shape:()=>ds,ShapeGeometry:()=>ou,ShapePath:()=>mf,ShapeUtils:()=>Oi,ShortType:()=>yf,Skeleton:()=>vo,SkeletonHelper:()=>nf,SkinnedMesh:()=>xo,Source:()=>os,Sphere:()=>fn,SphereGeometry:()=>fi,Spherical:()=>Ro,SphericalHarmonics3:()=>Su,SplineCurve:()=>Ra,SpotLight:()=>So,SpotLightHelper:()=>tf,Sprite:()=>go,SpriteMaterial:()=>Ar,SrcAlphaFactor:()=>ec,SrcAlphaSaturateFactor:()=>eg,SrcColorFactor:()=>K0,StaticCopyUsage:()=>Mv,StaticDrawUsage:()=>fa,StaticReadUsage:()=>vv,StereoCamera:()=>kd,StreamCopyUsage:()=>bv,StreamDrawUsage:()=>xv,StreamReadUsage:()=>_v,StringKeyframeTrack:()=>Ms,SubtractEquation:()=>V0,SubtractiveBlending:()=>Jh,TOUCH:()=>mi,TangentSpaceNormalMap:()=>qs,TetrahedronGeometry:()=>au,Texture:()=>Kt,TextureLoader:()=>Oa,TextureUtils:()=>Dw,TorusGeometry:()=>lu,TorusKnotGeometry:()=>cu,Triangle:()=>Ui,TriangleFanDrawMode:()=>Io,TriangleStripDrawMode:()=>qa,TrianglesDrawMode:()=>Rf,TubeGeometry:()=>uu,UVMapping:()=>Du,Uint16BufferAttribute:()=>xa,Uint32BufferAttribute:()=>va,Uint8BufferAttribute:()=>od,Uint8ClampedBufferAttribute:()=>ad,Uniform:()=>qd,UniformsGroup:()=>Yd,UniformsLib:()=>Ne,UniformsUtils:()=>Lg,UnsignedByteType:()=>Xn,UnsignedInt248Type:()=>Mr,UnsignedInt5999Type:()=>_f,UnsignedIntType:()=>ps,UnsignedShort4444Type:()=>Uu,UnsignedShort5551Type:()=>Fu,UnsignedShortType:()=>uo,VSMShadowMap:()=>Ni,Vector2:()=>se,Vector3:()=>A,Vector4:()=>st,VectorKeyframeTrack:()=>Xi,VideoTexture:()=>wd,WebGL3DRenderTarget:()=>sd,WebGLArrayRenderTarget:()=>id,WebGLCoordinateSystem:()=>Fi,WebGLCubeRenderTarget:()=>Bc,WebGLMultipleRenderTargets:()=>gf,WebGLRenderTarget:()=>qn,WebGLRenderer:()=>ba,WebGLUtils:()=>Bg,WebGPUCoordinateSystem:()=>pa,WireframeGeometry:()=>hu,WrapAroundEnding:()=>da,ZeroCurvatureEnding:()=>fr,ZeroFactor:()=>q0,ZeroSlopeEnding:()=>pr,ZeroStencilOp:()=>iv,createCanvasElement:()=>Cg});var Lu="170",_i={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},mi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},B0=0,jh=1,k0=2,Kx=3,Zx=0,xf=1,z0=2,Ni=3,Ci=0,Rn=1,Un=2,ls=0,gr=1,Hs=2,Jh=3,Qh=4,H0=5,ks=100,V0=101,G0=102,W0=103,X0=104,q0=200,Y0=201,K0=202,Z0=203,ec=204,tc=205,$0=206,j0=207,J0=208,Q0=209,eg=210,tg=211,ng=212,ig=213,sg=214,nc=0,ic=1,sc=2,yr=3,rc=4,oc=5,ac=6,lc=7,Ga=0,rg=1,og=2,cs=0,ag=1,lg=2,cg=3,ug=4,hg=5,dg=6,fg=7,ed="attached",pg="detached",Du=300,fs=301,Vs=302,ua=303,ha=304,Co=306,Wn=1e3,dn=1001,_r=1002,Yt=1003,Wa=1004,$x=1004,zs=1005,jx=1005,xt=1006,us=1007,Jx=1007,on=1008,Qx=1008,Xn=1009,vf=1010,yf=1011,uo=1012,Nu=1013,ps=1014,ei=1015,Yi=1016,Uu=1017,Fu=1018,Mr=1020,_f=35902,Mf=1021,wf=1022,Jt=1023,bf=1024,Sf=1025,xr=1026,wr=1027,Mi=1028,Xa=1029,Ef=1030,Ou=1031,ev=1032,Bu=1033,ta=33776,na=33777,ia=33778,sa=33779,cc=35840,uc=35841,hc=35842,dc=35843,fc=36196,pc=37492,mc=37496,gc=37808,xc=37809,vc=37810,yc=37811,_c=37812,Mc=37813,wc=37814,bc=37815,Sc=37816,Ec=37817,Tc=37818,Ac=37819,Rc=37820,Cc=37821,ra=36492,Ic=36494,Pc=36495,Tf=36283,Lc=36284,Dc=36285,Nc=36286,mg=2200,gg=2201,xg=2202,br=2300,Sr=2301,Ql=2302,fr=2400,pr=2401,da=2402,ku=2500,Af=2501,Rf=0,qa=1,Io=2,vg=3200,yg=3201,tv=3202,nv=3203,qs=0,_g=1,Fn="",hn="srgb",vn="srgb-linear",Ya="linear",Dt="srgb",iv=0,ur=7680,sv=7681,rv=7682,ov=7683,av=34055,lv=34056,cv=5386,uv=512,hv=513,dv=514,fv=515,pv=516,mv=517,gv=518,td=519,Mg=512,wg=513,bg=514,Cf=515,Sg=516,Eg=517,Tg=518,Ag=519,fa=35044,If=35048,xv=35040,vv=35045,yv=35049,_v=35041,Mv=35046,wv=35050,bv=35042,Sv="100",nd="300 es",Fi=2e3,pa=2001,yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sm=1234567,vr=Math.PI/180,ho=180/Math.PI;function ci(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[s&255]+Ln[s>>8&255]+Ln[s>>16&255]+Ln[s>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function jt(s,e,t){return Math.max(e,Math.min(t,s))}function Pf(s,e){return(s%e+e)%e}function Ev(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Tv(s,e,t){return s!==e?(t-s)/(e-s):0}function oa(s,e,t){return(1-t)*s+t*e}function Av(s,e,t,n){return oa(s,e,1-Math.exp(-t*n))}function Rv(s,e=1){return e-Math.abs(Pf(s,e*2)-e)}function Cv(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Iv(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Pv(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Lv(s,e){return s+Math.random()*(e-s)}function Dv(s){return s*(.5-Math.random())}function Nv(s){s!==void 0&&(sm=s);let e=sm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Uv(s){return s*vr}function Fv(s){return s*ho}function Ov(s){return(s&s-1)===0&&s!==0}function Bv(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function kv(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function zv(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*d,a*c);break;case"YZY":s.set(l*d,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*d,a*u,a*c);break;case"XZX":s.set(a*u,l*p,l*f,a*c);break;case"YXY":s.set(l*f,a*u,l*p,a*c);break;case"ZYZ":s.set(l*p,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Gn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function at(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ka={DEG2RAD:vr,RAD2DEG:ho,generateUUID:ci,clamp:jt,euclideanModulo:Pf,mapLinear:Ev,inverseLerp:Tv,lerp:oa,damp:Av,pingpong:Rv,smoothstep:Cv,smootherstep:Iv,randInt:Pv,randFloat:Lv,randFloatSpread:Dv,seededRandom:Nv,degToRad:Uv,radToDeg:Fv,isPowerOfTwo:Ov,ceilPowerOfTwo:Bv,floorPowerOfTwo:kv,setQuaternionFromProperEuler:zv,normalize:at,denormalize:Gn},se=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ot=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],x=i[0],g=i[3],m=i[6],_=i[1],y=i[4],v=i[7],R=i[2],b=i[5],C=i[8];return r[0]=o*x+a*_+l*R,r[3]=o*g+a*y+l*b,r[6]=o*m+a*v+l*C,r[1]=c*x+u*_+h*R,r[4]=c*g+u*y+h*b,r[7]=c*m+u*v+h*C,r[2]=d*x+f*_+p*R,r[5]=d*g+f*y+p*b,r[8]=d*m+f*v+p*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,p=t*h+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(i*c-u*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(u*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(uh.makeScale(e,t)),this}rotate(e){return this.premultiply(uh.makeRotation(-e)),this}translate(e,t){return this.premultiply(uh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uh=new ot;function Rg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}var Hv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function ro(s,e){return new Hv[s](e)}function ma(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Cg(){let s=ma("canvas");return s.style.display="block",s}var rm={};function Jo(s){s in rm||(rm[s]=!0,console.warn(s))}function Vv(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Gv(s){let e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wv(s){let e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var ft={enabled:!0,workingColorSpace:vn,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Dt&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Dt&&(s.r=lo(s.r),s.g=lo(s.g),s.b=lo(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fn?Ya:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function hs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function lo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var om=[.64,.33,.3,.6,.15,.06],am=[.2126,.7152,.0722],lm=[.3127,.329],cm=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),um=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ft.define({[vn]:{primaries:om,whitePoint:lm,transfer:Ya,toXYZ:cm,fromXYZ:um,luminanceCoefficients:am,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:om,whitePoint:lm,transfer:Dt,toXYZ:cm,fromXYZ:um,luminanceCoefficients:am,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}});var Hr,Uc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Hr===void 0&&(Hr=ma("canvas")),Hr.width=e.width,Hr.height=e.height;let n=Hr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Hr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=ma("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=hs(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hs(t[n]/255)*255):t[n]=hs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xv=0,os=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xv++}),this.uuid=ci(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(hh(i[o].image)):r.push(hh(i[o]))}else r=hh(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function hh(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?Uc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qv=0,Kt=class s extends yi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=dn,i=dn,r=xt,o=on,a=Jt,l=Xn,c=s.DEFAULT_ANISOTROPY,u=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qv++}),this.uuid=ci(),this.name="",this.source=new os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Du)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wn:e.x=e.x-Math.floor(e.x);break;case dn:e.x=e.x<0?0:1;break;case _r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wn:e.y=e.y-Math.floor(e.y);break;case dn:e.y=e.y<0?0:1;break;case _r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Du;Kt.DEFAULT_ANISOTROPY=1;var st=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,v=(f+1)/2,R=(m+1)/2,b=(u+d)/4,C=(h+x)/4,E=(p+g)/4;return y>v&&y>R?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=b/n,r=C/n):v>R?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=b/i,r=E/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=C/r,i=E/r),this.set(n,i,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-x)/_,this.z=(d-u)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fc=class extends yi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);let i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Kt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new os(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends Fc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ms=class extends Kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},id=class extends qn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new ms(null,e,t,n),this.texture.isRenderTargetTexture=!0}},ga=class extends Kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sd=class extends qn{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new ga(null,e,t,n),this.texture.isRenderTargetTexture=!0}},Qt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=x;return}if(h!==x||l!==d||c!==f||u!==p){let g=1-a,m=l*d+c*f+u*p+h*x,_=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let R=Math.sqrt(y),b=Math.atan2(R,m*_);g=Math.sin(g*b)/R,a=Math.sin(a*b)/R}let v=a*_;if(l=l*g+d*v,c=c*g+f*v,u=u*g+p*v,h=h*g+x*v,g===1-a){let R=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=R,c*=R,u*=R,h*=R}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*f-c*d,e[t+1]=l*p+u*d+c*h-a*f,e[t+2]=c*p+u*f+a*d-l*h,e[t+3]=u*p-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h+d*f*p;break;case"YZX":this._x=d*u*h+c*f*p,this._y=c*f*h+d*u*p,this._z=c*u*p-d*f*h,this._w=c*u*h-d*f*p;break;case"XZY":this._x=d*u*h-c*f*p,this._y=c*f*h-d*u*p,this._z=c*u*p+d*f*h,this._w=c*u*h+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(jt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dh.copy(this).projectOnVector(e),this.sub(dh)}reflect(e){return this.sub(dh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dh=new A,hm=new Qt,Gt=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ei):Ei.fromBufferAttribute(r,o),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ll.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ll.copy(n.boundingBox)),ll.applyMatrix4(e.matrixWorld),this.union(ll)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zo),cl.subVectors(this.max,zo),Vr.subVectors(e.a,zo),Gr.subVectors(e.b,zo),Wr.subVectors(e.c,zo),Ls.subVectors(Gr,Vr),Ds.subVectors(Wr,Gr),js.subVectors(Vr,Wr);let t=[0,-Ls.z,Ls.y,0,-Ds.z,Ds.y,0,-js.z,js.y,Ls.z,0,-Ls.x,Ds.z,0,-Ds.x,js.z,0,-js.x,-Ls.y,Ls.x,0,-Ds.y,Ds.x,0,-js.y,js.x,0];return!fh(t,Vr,Gr,Wr,cl)||(t=[1,0,0,0,1,0,0,0,1],!fh(t,Vr,Gr,Wr,cl))?!1:(ul.crossVectors(Ls,Ds),t=[ul.x,ul.y,ul.z],fh(t,Vr,Gr,Wr,cl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Qi=[new A,new A,new A,new A,new A,new A,new A,new A],Ei=new A,ll=new Gt,Vr=new A,Gr=new A,Wr=new A,Ls=new A,Ds=new A,js=new A,zo=new A,cl=new A,ul=new A,Js=new A;function fh(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Js.fromArray(s,r);let a=i.x*Math.abs(Js.x)+i.y*Math.abs(Js.y)+i.z*Math.abs(Js.z),l=e.dot(Js),c=t.dot(Js),u=n.dot(Js);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Yv=new Gt,Ho=new A,ph=new A,fn=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yv.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ho.subVectors(e,this.center);let t=Ho.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ho,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ph.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ho.copy(e.center).add(ph)),this.expandByPoint(Ho.copy(e.center).sub(ph))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},es=new A,mh=new A,hl=new A,Ns=new A,gh=new A,dl=new A,xh=new A,Bi=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){mh.copy(e).add(t).multiplyScalar(.5),hl.copy(t).sub(e).normalize(),Ns.copy(this.origin).sub(mh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(hl),a=Ns.dot(this.direction),l=-Ns.dot(hl),c=Ns.lengthSq(),u=Math.abs(1-o*o),h,d,f,p;if(u>0)if(h=o*l-a,d=o*a-l,p=r*u,h>=0)if(d>=-p)if(d<=p){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(mh).addScaledVector(hl,d),f}intersectSphere(e,t){es.subVectors(e.center,this.origin);let n=es.dot(this.direction),i=es.dot(es)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,n,i,r){gh.subVectors(t,e),dl.subVectors(n,e),xh.crossVectors(gh,dl);let o=this.direction.dot(xh),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ns.subVectors(this.origin,e);let l=a*this.direction.dot(dl.crossVectors(Ns,dl));if(l<0)return null;let c=a*this.direction.dot(gh.cross(Ns));if(c<0||l+c>o)return null;let u=-a*Ns.dot(xh);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class s{constructor(e,t,n,i,r,o,a,l,c,u,h,d,f,p,x,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,d,f,p,x,g)}set(e,t,n,i,r,o,a,l,c,u,h,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Xr.setFromMatrixColumn(e,0).length(),r=1/Xr.setFromMatrixColumn(e,1).length(),o=1/Xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d+x*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,p=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=p*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+p,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kv,e,Zv)}lookAt(e,t,n){let i=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Us.crossVectors(n,ai),Us.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Us.crossVectors(n,ai)),Us.normalize(),fl.crossVectors(ai,Us),i[0]=Us.x,i[4]=fl.x,i[8]=ai.x,i[1]=Us.y,i[5]=fl.y,i[9]=ai.y,i[2]=Us.z,i[6]=fl.z,i[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],y=n[7],v=n[11],R=n[15],b=i[0],C=i[4],E=i[8],w=i[12],M=i[1],L=i[5],H=i[9],F=i[13],V=i[2],k=i[6],B=i[10],J=i[14],O=i[3],$=i[7],he=i[11],me=i[15];return r[0]=o*b+a*M+l*V+c*O,r[4]=o*C+a*L+l*k+c*$,r[8]=o*E+a*H+l*B+c*he,r[12]=o*w+a*F+l*J+c*me,r[1]=u*b+h*M+d*V+f*O,r[5]=u*C+h*L+d*k+f*$,r[9]=u*E+h*H+d*B+f*he,r[13]=u*w+h*F+d*J+f*me,r[2]=p*b+x*M+g*V+m*O,r[6]=p*C+x*L+g*k+m*$,r[10]=p*E+x*H+g*B+m*he,r[14]=p*w+x*F+g*J+m*me,r[3]=_*b+y*M+v*V+R*O,r[7]=_*C+y*L+v*k+R*$,r[11]=_*E+y*H+v*B+R*he,r[15]=_*w+y*F+v*J+R*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15];return p*(+r*l*h-i*c*h-r*a*d+n*c*d+i*a*f-n*l*f)+x*(+t*l*f-t*c*d+r*o*d-i*o*f+i*c*u-r*l*u)+g*(+t*c*h-t*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+m*(-i*a*u-t*l*h+t*a*d+i*o*h-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],_=h*g*c-x*d*c+x*l*f-a*g*f-h*l*m+a*d*m,y=p*d*c-u*g*c-p*l*f+o*g*f+u*l*m-o*d*m,v=u*x*c-p*h*c+p*a*f-o*x*f-u*a*m+o*h*m,R=p*h*l-u*x*l-p*a*d+o*x*d+u*a*g-o*h*g,b=t*_+n*y+i*v+r*R;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/b;return e[0]=_*C,e[1]=(x*d*r-h*g*r-x*i*f+n*g*f+h*i*m-n*d*m)*C,e[2]=(a*g*r-x*l*r+x*i*c-n*g*c-a*i*m+n*l*m)*C,e[3]=(h*l*r-a*d*r-h*i*c+n*d*c+a*i*f-n*l*f)*C,e[4]=y*C,e[5]=(u*g*r-p*d*r+p*i*f-t*g*f-u*i*m+t*d*m)*C,e[6]=(p*l*r-o*g*r-p*i*c+t*g*c+o*i*m-t*l*m)*C,e[7]=(o*d*r-u*l*r+u*i*c-t*d*c-o*i*f+t*l*f)*C,e[8]=v*C,e[9]=(p*h*r-u*x*r-p*n*f+t*x*f+u*n*m-t*h*m)*C,e[10]=(o*x*r-p*a*r+p*n*c-t*x*c-o*n*m+t*a*m)*C,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*f-t*a*f)*C,e[12]=R*C,e[13]=(u*x*i-p*h*i+p*n*d-t*x*d-u*n*g+t*h*g)*C,e[14]=(p*a*i-o*x*i-p*n*l+t*x*l+o*n*g-t*a*g)*C,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*d+t*a*d)*C,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,p=r*h,x=o*u,g=o*h,m=a*h,_=l*c,y=l*u,v=l*h,R=n.x,b=n.y,C=n.z;return i[0]=(1-(x+m))*R,i[1]=(f+v)*R,i[2]=(p-y)*R,i[3]=0,i[4]=(f-v)*b,i[5]=(1-(d+m))*b,i[6]=(g+_)*b,i[7]=0,i[8]=(p+y)*C,i[9]=(g-_)*C,i[10]=(1-(d+x))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Xr.set(i[0],i[1],i[2]).length(),o=Xr.set(i[4],i[5],i[6]).length(),a=Xr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Ti.copy(this);let c=1/r,u=1/o,h=1/a;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=u,Ti.elements[5]*=u,Ti.elements[6]*=u,Ti.elements[8]*=h,Ti.elements[9]*=h,Ti.elements[10]*=h,t.setFromRotationMatrix(Ti),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Fi){let l=this.elements,c=2*r/(t-e),u=2*r/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),f,p;if(a===Fi)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===pa)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Fi){let l=this.elements,c=1/(t-e),u=1/(n-i),h=1/(o-r),d=(t+e)*c,f=(n+i)*u,p,x;if(a===Fi)p=(o+r)*h,x=-2*h;else if(a===pa)p=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xr=new A,Ti=new $e,Kv=new A(0,0,0),Zv=new A(1,1,1),Us=new A,fl=new A,ai=new A,dm=new $e,fm=new Qt,ui=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fm.setFromEuler(this),this.setFromQuaternion(fm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var fo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$v=0,pm=new A,qr=new Qt,ts=new $e,pl=new A,Vo=new A,jv=new A,Jv=new Qt,mm=new A(1,0,0),gm=new A(0,1,0),xm=new A(0,0,1),vm={type:"added"},Qv={type:"removed"},Yr={type:"childadded",child:null},vh={type:"childremoved",child:null},yt=class s extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$v++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new A,t=new ui,n=new Qt,i=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $e},normalMatrix:{value:new ot}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.multiply(qr),this}rotateOnWorldAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.premultiply(qr),this}rotateX(e){return this.rotateOnAxis(mm,e)}rotateY(e){return this.rotateOnAxis(gm,e)}rotateZ(e){return this.rotateOnAxis(xm,e)}translateOnAxis(e,t){return pm.copy(e).applyQuaternion(this.quaternion),this.position.add(pm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mm,e)}translateY(e){return this.translateOnAxis(gm,e)}translateZ(e){return this.translateOnAxis(xm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pl.copy(e):pl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(Vo,pl,this.up):ts.lookAt(pl,Vo,this.up),this.quaternion.setFromRotationMatrix(ts),i&&(ts.extractRotation(i.matrixWorld),qr.setFromRotationMatrix(ts),this.quaternion.premultiply(qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vm),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qv),vh.child=e,this.dispatchEvent(vh),vh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ts.multiply(e.parent.matrixWorld)),e.applyMatrix4(ts),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vm),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,e,jv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,Jv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};yt.DEFAULT_UP=new A(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ai=new A,ns=new A,yh=new A,is=new A,Kr=new A,Zr=new A,ym=new A,_h=new A,Mh=new A,wh=new A,bh=new st,Sh=new st,Eh=new st,Ui=class s{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Ai.subVectors(e,t),i.cross(Ai);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Ai.subVectors(i,t),ns.subVectors(n,t),yh.subVectors(e,t);let o=Ai.dot(Ai),a=Ai.dot(ns),l=Ai.dot(yh),c=ns.dot(ns),u=ns.dot(yh),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,p=(o*u-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,is.x),l.addScaledVector(o,is.y),l.addScaledVector(a,is.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return bh.setScalar(0),Sh.setScalar(0),Eh.setScalar(0),bh.fromBufferAttribute(e,t),Sh.fromBufferAttribute(e,n),Eh.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(bh,r.x),o.addScaledVector(Sh,r.y),o.addScaledVector(Eh,r.z),o}static isFrontFacing(e,t,n,i){return Ai.subVectors(n,t),ns.subVectors(e,t),Ai.cross(ns).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),Ai.cross(ns).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Kr.subVectors(i,n),Zr.subVectors(r,n),_h.subVectors(e,n);let l=Kr.dot(_h),c=Zr.dot(_h);if(l<=0&&c<=0)return t.copy(n);Mh.subVectors(e,i);let u=Kr.dot(Mh),h=Zr.dot(Mh);if(u>=0&&h<=u)return t.copy(i);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Kr,o);wh.subVectors(e,r);let f=Kr.dot(wh),p=Zr.dot(wh);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Zr,a);let g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return ym.subVectors(r,i),a=(h-u)/(h-u+(f-p)),t.copy(i).addScaledVector(ym,a);let m=1/(g+x+d);return o=x*m,a=d*m,t.copy(n).addScaledVector(Kr,o).addScaledVector(Zr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ig={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fs={h:0,s:0,l:0},ml={h:0,s:0,l:0};function Th(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var de=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ft.workingColorSpace){if(e=Pf(e,1),t=jt(t,0,1),n=jt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Th(o,r,e+1/3),this.g=Th(o,r,e),this.b=Th(o,r,e-1/3)}return ft.toWorkingColorSpace(this,i),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=Ig[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return ft.fromWorkingColorSpace(Dn.copy(this),e),Math.round(jt(Dn.r*255,0,255))*65536+Math.round(jt(Dn.g*255,0,255))*256+Math.round(jt(Dn.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.fromWorkingColorSpace(Dn.copy(this),t);let n=Dn.r,i=Dn.g,r=Dn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ft.workingColorSpace){return ft.fromWorkingColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=hn){ft.fromWorkingColorSpace(Dn.copy(this),e);let t=Dn.r,n=Dn.g,i=Dn.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Fs),this.setHSL(Fs.h+e,Fs.s+t,Fs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fs),e.getHSL(ml);let n=oa(Fs.h,ml.h,t),i=oa(Fs.s,ml.s,t),r=oa(Fs.l,ml.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new de;de.NAMES=Ig;var ey=0,en=class extends yi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ey++}),this.uuid=ci(),this.name="",this.blending=gr,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ec,this.blendDst=tc,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gr&&(n.blending=this.blending),this.side!==Ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ec&&(n.blendSrc=this.blendSrc),this.blendDst!==tc&&(n.blendDst=this.blendDst),this.blendEquation!==ks&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==yr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==td&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},bn=class extends en{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rs=ty();function ty(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;!(c&8388608);)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function Qn(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=jt(s,-65504,65504),rs.floatView[0]=s;let e=rs.uint32View[0],t=e>>23&511;return rs.baseTable[t]+((e&8388607)>>rs.shiftTable[t])}function Qo(s){let e=s>>10;return rs.uint32View[0]=rs.mantissaTable[rs.offsetTable[e]+(s&1023)]+rs.exponentTable[e],rs.floatView[0]}var zu={toHalfFloat:Qn,fromHalfFloat:Qo},un=new A,gl=new se,Ye=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fa,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gl.fromBufferAttribute(this,t),gl.applyMatrix3(e),this.setXY(t,gl.x,gl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=at(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array),r=at(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fa&&(e.usage=this.usage),e}},rd=class extends Ye{constructor(e,t,n){super(new Int8Array(e),t,n)}},od=class extends Ye{constructor(e,t,n){super(new Uint8Array(e),t,n)}},ad=class extends Ye{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},ld=class extends Ye{constructor(e,t,n){super(new Int16Array(e),t,n)}},xa=class extends Ye{constructor(e,t,n){super(new Uint16Array(e),t,n)}},cd=class extends Ye{constructor(e,t,n){super(new Int32Array(e),t,n)}},va=class extends Ye{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ud=class extends Ye{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=Qo(this.array[e*this.itemSize]);return this.normalized&&(t=Gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize]=Qn(t),this}getY(e){let t=Qo(this.array[e*this.itemSize+1]);return this.normalized&&(t=Gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+1]=Qn(t),this}getZ(e){let t=Qo(this.array[e*this.itemSize+2]);return this.normalized&&(t=Gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+2]=Qn(t),this}getW(e){let t=Qo(this.array[e*this.itemSize+3]);return this.normalized&&(t=Gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.array[e*this.itemSize+3]=Qn(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.array[e+0]=Qn(t),this.array[e+1]=Qn(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array)),this.array[e+0]=Qn(t),this.array[e+1]=Qn(n),this.array[e+2]=Qn(i),this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array),r=at(r,this.array)),this.array[e+0]=Qn(t),this.array[e+1]=Qn(n),this.array[e+2]=Qn(i),this.array[e+3]=Qn(r),this}},Be=class extends Ye{constructor(e,t,n){super(new Float32Array(e),t,n)}},ny=0,xi=new $e,Ah=new yt,$r=new A,li=new Gt,Go=new Gt,wn=new A,Ke=class s extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ny++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rg(e)?va:xa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,n){return xi.makeTranslation(e,t,n),this.applyMatrix4(xi),this}scale(e,t,n){return xi.makeScale(e,t,n),this.applyMatrix4(xi),this}lookAt(e){return Ah.lookAt(e),Ah.updateMatrix(),this.applyMatrix4(Ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Be(n,3))}else{for(let n=0,i=t.count;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];li.setFromBufferAttribute(r),this.morphTargetsRelative?(wn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(wn),wn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(wn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let n=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Go.setFromBufferAttribute(a),this.morphTargetsRelative?(wn.addVectors(li.min,Go.min),li.expandByPoint(wn),wn.addVectors(li.max,Go.max),li.expandByPoint(wn)):(li.expandByPoint(Go.min),li.expandByPoint(Go.max))}li.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)wn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(wn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)wn.fromBufferAttribute(a,c),l&&($r.fromBufferAttribute(e,c),wn.add($r)),i=Math.max(i,n.distanceToSquared(wn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new A,l[E]=new A;let c=new A,u=new A,h=new A,d=new se,f=new se,p=new se,x=new A,g=new A;function m(E,w,M){c.fromBufferAttribute(n,E),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,M),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,M),u.sub(c),h.sub(c),f.sub(d),p.sub(d);let L=1/(f.x*p.y-p.x*f.y);isFinite(L)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(h,-f.y).multiplyScalar(L),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(L),a[E].add(x),a[w].add(x),a[M].add(x),l[E].add(g),l[w].add(g),l[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let E=0,w=_.length;E<w;++E){let M=_[E],L=M.start,H=M.count;for(let F=L,V=L+H;F<V;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let y=new A,v=new A,R=new A,b=new A;function C(E){R.fromBufferAttribute(i,E),b.copy(R);let w=a[E];y.copy(w),y.sub(R.multiplyScalar(R.dot(w))).normalize(),v.crossVectors(b,w);let L=v.dot(l[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,L)}for(let E=0,w=_.length;E<w;++E){let M=_[E],L=M.start,H=M.count;for(let F=L,V=L+H;F<V;F+=3)C(e.getX(F+0)),C(e.getX(F+1)),C(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new A,r=new A,o=new A,a=new A,l=new A,c=new A,u=new A,h=new A;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let m=0;m<u;m++)d[p++]=c[f++]}return new Ye(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_m=new $e,Qs=new Bi,xl=new fn,Mm=new A,vl=new A,yl=new A,_l=new A,Rh=new A,Ml=new A,wm=new A,wl=new A,lt=class extends yt{constructor(e=new Ke,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Ml.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Rh.fromBufferAttribute(h,e),o?Ml.addScaledVector(Rh,u):Ml.addScaledVector(Rh.sub(t),u))}t.add(Ml)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(r),Qs.copy(e.ray).recast(e.near),!(xl.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(xl,Mm)===null||Qs.origin.distanceToSquared(Mm)>(e.far-e.near)**2))&&(_m.copy(r).invert(),Qs.copy(e.ray).applyMatrix4(_m),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qs)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,R=y;v<R;v+=3){let b=a.getX(v),C=a.getX(v+1),E=a.getX(v+2);i=bl(this,m,e,n,c,u,h,b,C,E),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);i=bl(this,o,e,n,c,u,h,_,y,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,R=y;v<R;v+=3){let b=v,C=v+1,E=v+2;i=bl(this,m,e,n,c,u,h,b,C,E),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=g,y=g+1,v=g+2;i=bl(this,o,e,n,c,u,h,_,y,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function iy(s,e,t,n,i,r,o,a){let l;if(e.side===Rn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Ci,a),l===null)return null;wl.copy(a),wl.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(wl);return c<t.near||c>t.far?null:{distance:c,point:wl.clone(),object:s}}function bl(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,vl),s.getVertexPosition(l,yl),s.getVertexPosition(c,_l);let u=iy(s,e,t,n,vl,yl,_l,wm);if(u){let h=new A;Ui.getBarycoord(wm,vl,yl,_l,h),i&&(u.uv=Ui.getInterpolatedAttribute(i,a,l,c,h,new se)),r&&(u.uv1=Ui.getInterpolatedAttribute(r,a,l,c,h,new se)),o&&(u.normal=Ui.getInterpolatedAttribute(o,a,l,c,h,new A),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new A,materialIndex:0};Ui.getNormal(vl,yl,_l,d.normal),u.face=d,u.barycoord=h}return u}var Er=class s extends Ke{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(u,3)),this.setAttribute("uv",new Be(h,2));function p(x,g,m,_,y,v,R,b,C,E,w){let M=v/C,L=R/E,H=v/2,F=R/2,V=b/2,k=C+1,B=E+1,J=0,O=0,$=new A;for(let he=0;he<B;he++){let me=he*L-F;for(let ce=0;ce<k;ce++){let Ee=ce*M-H;$[x]=Ee*_,$[g]=me*y,$[m]=V,c.push($.x,$.y,$.z),$[x]=0,$[g]=0,$[m]=b>0?1:-1,u.push($.x,$.y,$.z),h.push(ce/C),h.push(1-he/E),J+=1}}for(let he=0;he<E;he++)for(let me=0;me<C;me++){let ce=d+me+k*he,Ee=d+me+k*(he+1),X=d+(me+1)+k*(he+1),le=d+(me+1)+k*he;l.push(ce,Ee,le),l.push(Ee,X,le),O+=6}a.addGroup(f,O,w),f+=O,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function po(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Vn(s){let e={};for(let t=0;t<s.length;t++){let n=po(s[t]);for(let i in n)e[i]=n[i]}return e}function sy(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Pg(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Lg={clone:po,merge:Vn},ry=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,oy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_t=class extends en{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ry,this.fragmentShader=oy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=po(e.uniforms),this.uniformsGroups=sy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},mo=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=Fi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Os=new A,bm=new se,Sm=new se,Bt=class extends mo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Os.x,Os.y).multiplyScalar(-e/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Os.x,Os.y).multiplyScalar(-e/Os.z)}getViewSize(e,t){return this.getViewBounds(e,bm,Sm),t.subVectors(Sm,bm)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jr=-90,Jr=1,Oc=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Bt(jr,Jr,e,t);i.layers=this.layers,this.add(i);let r=new Bt(jr,Jr,e,t);r.layers=this.layers,this.add(r);let o=new Bt(jr,Jr,e,t);o.layers=this.layers,this.add(o);let a=new Bt(jr,Jr,e,t);a.layers=this.layers,this.add(a);let l=new Bt(jr,Jr,e,t);l.layers=this.layers,this.add(l);let c=new Bt(jr,Jr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Fi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Tr=class extends Kt{constructor(e,t,n,i,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:fs,super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Bc=class extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Tr(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:xt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Er(5,5,5),r=new _t({name:"CubemapFromEquirect",uniforms:po(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:ls});r.uniforms.tEquirect.value=t;let o=new lt(i,r),a=t.minFilter;return t.minFilter===on&&(t.minFilter=xt),new Oc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Ch=new A,ay=new A,ly=new ot,vi=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ch.subVectors(n,t).cross(ay.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ch),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ly.getNormalMatrix(e),i=this.coplanarPoint(Ch).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},er=new fn,Sl=new A,gs=class{constructor(e=new vi,t=new vi,n=new vi,i=new vi,r=new vi,o=new vi){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fi){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],h=i[6],d=i[7],f=i[8],p=i[9],x=i[10],g=i[11],m=i[12],_=i[13],y=i[14],v=i[15];if(n[0].setComponents(l-r,d-c,g-f,v-m).normalize(),n[1].setComponents(l+r,d+c,g+f,v+m).normalize(),n[2].setComponents(l+o,d+u,g+p,v+_).normalize(),n[3].setComponents(l-o,d-u,g-p,v-_).normalize(),n[4].setComponents(l-a,d-h,g-x,v-y).normalize(),t===Fi)n[5].setComponents(l+a,d+h,g+x,v+y).normalize();else if(t===pa)n[5].setComponents(a,h,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){return er.center.set(0,0,0),er.radius=.7071067811865476,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Sl.x=i.normal.x>0?e.max.x:e.min.x,Sl.y=i.normal.y>0?e.max.y:e.min.y,Sl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Dg(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function cy(s){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){let p=h[d],x=h[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){let x=h[f];s.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var ki=class s extends Ke{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,d=t/l,f=[],p=[],x=[],g=[];for(let m=0;m<u;m++){let _=m*d-o;for(let y=0;y<c;y++){let v=y*h-r;p.push(v,-_,0),x.push(0,0,1),g.push(y/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let y=_+c*m,v=_+c*(m+1),R=_+1+c*(m+1),b=_+1+c*m;f.push(y,v,b),f.push(v,R,b)}this.setIndex(f),this.setAttribute("position",new Be(p,3)),this.setAttribute("normal",new Be(x,3)),this.setAttribute("uv",new Be(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},uy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hy=`#ifdef USE_ALPHAHASH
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
#endif`,dy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,py=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,my=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gy=`#ifdef USE_AOMAP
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
#endif`,xy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vy=`#ifdef USE_BATCHING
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
#endif`,yy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_y=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,My=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,by=`#ifdef USE_IRIDESCENCE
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
#endif`,Sy=`#ifdef USE_BUMPMAP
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
#endif`,Ey=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ty=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ay=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ry=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Iy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Py=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ly=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Dy=`#define PI 3.141592653589793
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
} // validated`,Ny=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Uy=`vec3 transformedNormal = objectNormal;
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
#endif`,Fy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Oy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,By=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ky=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vy=`#ifdef USE_ENVMAP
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
#endif`,Gy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wy=`#ifdef USE_ENVMAP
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
#endif`,Xy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qy=`#ifdef USE_ENVMAP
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
#endif`,Yy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ky=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$y=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jy=`#ifdef USE_GRADIENTMAP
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
}`,Jy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t_=`uniform bool receiveShadow;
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
#endif`,n_=`#ifdef USE_ENVMAP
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
#endif`,i_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a_=`PhysicalMaterial material;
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
#endif`,l_=`struct PhysicalMaterial {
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
}`,c_=`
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
#endif`,u_=`#if defined( RE_IndirectDiffuse )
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
#endif`,h_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y_=`#if defined( USE_POINTS_UV )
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
#endif`,__=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,S_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E_=`#ifdef USE_MORPHTARGETS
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
#endif`,T_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L_=`#ifdef USE_NORMALMAP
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
#endif`,D_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,G_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K_=`float getShadowMask() {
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
}`,Z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$_=`#ifdef USE_SKINNING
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
#endif`,j_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J_=`#ifdef USE_SKINNING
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
#endif`,Q_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i1=`#ifdef USE_TRANSMISSION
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
#endif`,s1=`#ifdef USE_TRANSMISSION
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u1=`uniform sampler2D t2D;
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m1=`#include <common>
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
}`,g1=`#if DEPTH_PACKING == 3200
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
}`,x1=`#define DISTANCE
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
}`,v1=`#define DISTANCE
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
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M1=`uniform float scale;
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
}`,w1=`uniform vec3 diffuse;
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
}`,b1=`#include <common>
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
}`,S1=`uniform vec3 diffuse;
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
}`,E1=`#define LAMBERT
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
}`,T1=`#define LAMBERT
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
}`,A1=`#define MATCAP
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
}`,R1=`#define MATCAP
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
}`,C1=`#define NORMAL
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
}`,I1=`#define NORMAL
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
}`,P1=`#define PHONG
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
}`,L1=`#define PHONG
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
}`,D1=`#define STANDARD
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
}`,N1=`#define STANDARD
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
}`,U1=`#define TOON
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
}`,F1=`#define TOON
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
}`,O1=`uniform float size;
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
}`,B1=`uniform vec3 diffuse;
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
}`,k1=`#include <common>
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
}`,z1=`uniform vec3 color;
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
}`,H1=`uniform float rotation;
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
}`,V1=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:uy,alphahash_pars_fragment:hy,alphamap_fragment:dy,alphamap_pars_fragment:fy,alphatest_fragment:py,alphatest_pars_fragment:my,aomap_fragment:gy,aomap_pars_fragment:xy,batching_pars_vertex:vy,batching_vertex:yy,begin_vertex:_y,beginnormal_vertex:My,bsdfs:wy,iridescence_fragment:by,bumpmap_pars_fragment:Sy,clipping_planes_fragment:Ey,clipping_planes_pars_fragment:Ty,clipping_planes_pars_vertex:Ay,clipping_planes_vertex:Ry,color_fragment:Cy,color_pars_fragment:Iy,color_pars_vertex:Py,color_vertex:Ly,common:Dy,cube_uv_reflection_fragment:Ny,defaultnormal_vertex:Uy,displacementmap_pars_vertex:Fy,displacementmap_vertex:Oy,emissivemap_fragment:By,emissivemap_pars_fragment:ky,colorspace_fragment:zy,colorspace_pars_fragment:Hy,envmap_fragment:Vy,envmap_common_pars_fragment:Gy,envmap_pars_fragment:Wy,envmap_pars_vertex:Xy,envmap_physical_pars_fragment:n_,envmap_vertex:qy,fog_vertex:Yy,fog_pars_vertex:Ky,fog_fragment:Zy,fog_pars_fragment:$y,gradientmap_pars_fragment:jy,lightmap_pars_fragment:Jy,lights_lambert_fragment:Qy,lights_lambert_pars_fragment:e_,lights_pars_begin:t_,lights_toon_fragment:i_,lights_toon_pars_fragment:s_,lights_phong_fragment:r_,lights_phong_pars_fragment:o_,lights_physical_fragment:a_,lights_physical_pars_fragment:l_,lights_fragment_begin:c_,lights_fragment_maps:u_,lights_fragment_end:h_,logdepthbuf_fragment:d_,logdepthbuf_pars_fragment:f_,logdepthbuf_pars_vertex:p_,logdepthbuf_vertex:m_,map_fragment:g_,map_pars_fragment:x_,map_particle_fragment:v_,map_particle_pars_fragment:y_,metalnessmap_fragment:__,metalnessmap_pars_fragment:M_,morphinstance_vertex:w_,morphcolor_vertex:b_,morphnormal_vertex:S_,morphtarget_pars_vertex:E_,morphtarget_vertex:T_,normal_fragment_begin:A_,normal_fragment_maps:R_,normal_pars_fragment:C_,normal_pars_vertex:I_,normal_vertex:P_,normalmap_pars_fragment:L_,clearcoat_normal_fragment_begin:D_,clearcoat_normal_fragment_maps:N_,clearcoat_pars_fragment:U_,iridescence_pars_fragment:F_,opaque_fragment:O_,packing:B_,premultiplied_alpha_fragment:k_,project_vertex:z_,dithering_fragment:H_,dithering_pars_fragment:V_,roughnessmap_fragment:G_,roughnessmap_pars_fragment:W_,shadowmap_pars_fragment:X_,shadowmap_pars_vertex:q_,shadowmap_vertex:Y_,shadowmask_pars_fragment:K_,skinbase_vertex:Z_,skinning_pars_vertex:$_,skinning_vertex:j_,skinnormal_vertex:J_,specularmap_fragment:Q_,specularmap_pars_fragment:e1,tonemapping_fragment:t1,tonemapping_pars_fragment:n1,transmission_fragment:i1,transmission_pars_fragment:s1,uv_pars_fragment:r1,uv_pars_vertex:o1,uv_vertex:a1,worldpos_vertex:l1,background_vert:c1,background_frag:u1,backgroundCube_vert:h1,backgroundCube_frag:d1,cube_vert:f1,cube_frag:p1,depth_vert:m1,depth_frag:g1,distanceRGBA_vert:x1,distanceRGBA_frag:v1,equirect_vert:y1,equirect_frag:_1,linedashed_vert:M1,linedashed_frag:w1,meshbasic_vert:b1,meshbasic_frag:S1,meshlambert_vert:E1,meshlambert_frag:T1,meshmatcap_vert:A1,meshmatcap_frag:R1,meshnormal_vert:C1,meshnormal_frag:I1,meshphong_vert:P1,meshphong_frag:L1,meshphysical_vert:D1,meshphysical_frag:N1,meshtoon_vert:U1,meshtoon_frag:F1,points_vert:O1,points_frag:B1,shadow_vert:k1,shadow_frag:z1,sprite_vert:H1,sprite_frag:V1},Ne={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Ri={basic:{uniforms:Vn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Vn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new de(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Vn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Vn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Vn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new de(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Vn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Vn([Ne.points,Ne.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Vn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Vn([Ne.common,Ne.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Vn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Vn([Ne.sprite,Ne.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:Vn([Ne.common,Ne.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:Vn([Ne.lights,Ne.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Ri.physical={uniforms:Vn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var El={r:0,b:0,g:0},tr=new ui,G1=new $e;function W1(s,e,t,n,i,r,o){let a=new de(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function p(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function x(_){let y=!1,v=p(_);v===null?m(a,l):v&&v.isColor&&(m(v,1),y=!0);let R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,y){let v=p(y);v&&(v.isCubeTexture||v.mapping===Co)?(u===void 0&&(u=new lt(new Er(1,1,1),new _t({name:"BackgroundCubeMaterial",uniforms:po(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,b,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),tr.copy(y.backgroundRotation),tr.x*=-1,tr.y*=-1,tr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(G1.makeRotationFromEuler(tr)),u.material.toneMapped=ft.getTransfer(v.colorSpace)!==Dt,(h!==v||d!==v.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new lt(new ki(2,2),new _t({name:"BackgroundMaterial",uniforms:po(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ft.getTransfer(v.colorSpace)!==Dt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,y){_.getRGB(El,Pg(s)),n.buffers.color.setClear(El.r,El.g,El.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:x,addToRenderList:g}}function X1(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(M,L,H,F,V){let k=!1,B=h(F,H,L);r!==B&&(r=B,c(r.object)),k=f(M,F,H,V),k&&p(M,F,H,V),V!==null&&e.update(V,s.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,v(M,L,H,F),V!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function u(M){return s.deleteVertexArray(M)}function h(M,L,H){let F=H.wireframe===!0,V=n[M.id];V===void 0&&(V={},n[M.id]=V);let k=V[L.id];k===void 0&&(k={},V[L.id]=k);let B=k[F];return B===void 0&&(B=d(l()),k[F]=B),B}function d(M){let L=[],H=[],F=[];for(let V=0;V<t;V++)L[V]=0,H[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:H,attributeDivisors:F,object:M,attributes:{},index:null}}function f(M,L,H,F){let V=r.attributes,k=L.attributes,B=0,J=H.getAttributes();for(let O in J)if(J[O].location>=0){let he=V[O],me=k[O];if(me===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(me=M.instanceColor)),he===void 0||he.attribute!==me||me&&he.data!==me.data)return!0;B++}return r.attributesNum!==B||r.index!==F}function p(M,L,H,F){let V={},k=L.attributes,B=0,J=H.getAttributes();for(let O in J)if(J[O].location>=0){let he=k[O];he===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(he=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(he=M.instanceColor));let me={};me.attribute=he,he&&he.data&&(me.data=he.data),V[O]=me,B++}r.attributes=V,r.attributesNum=B,r.index=F}function x(){let M=r.newAttributes;for(let L=0,H=M.length;L<H;L++)M[L]=0}function g(M){m(M,0)}function m(M,L){let H=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;H[M]=1,F[M]===0&&(s.enableVertexAttribArray(M),F[M]=1),V[M]!==L&&(s.vertexAttribDivisor(M,L),V[M]=L)}function _(){let M=r.newAttributes,L=r.enabledAttributes;for(let H=0,F=L.length;H<F;H++)L[H]!==M[H]&&(s.disableVertexAttribArray(H),L[H]=0)}function y(M,L,H,F,V,k,B){B===!0?s.vertexAttribIPointer(M,L,H,V,k):s.vertexAttribPointer(M,L,H,F,V,k)}function v(M,L,H,F){x();let V=F.attributes,k=H.getAttributes(),B=L.defaultAttributeValues;for(let J in k){let O=k[J];if(O.location>=0){let $=V[J];if($===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),$!==void 0){let he=$.normalized,me=$.itemSize,ce=e.get($);if(ce===void 0)continue;let Ee=ce.buffer,X=ce.type,le=ce.bytesPerElement,K=X===s.INT||X===s.UNSIGNED_INT||$.gpuType===Nu;if($.isInterleavedBufferAttribute){let re=$.data,_e=re.stride,Y=$.offset;if(re.isInstancedInterleavedBuffer){for(let Ae=0;Ae<O.locationSize;Ae++)m(O.location+Ae,re.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ae=0;Ae<O.locationSize;Ae++)g(O.location+Ae);s.bindBuffer(s.ARRAY_BUFFER,Ee);for(let Ae=0;Ae<O.locationSize;Ae++)y(O.location+Ae,me/O.locationSize,X,he,_e*le,(Y+me/O.locationSize*Ae)*le,K)}else{if($.isInstancedBufferAttribute){for(let re=0;re<O.locationSize;re++)m(O.location+re,$.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let re=0;re<O.locationSize;re++)g(O.location+re);s.bindBuffer(s.ARRAY_BUFFER,Ee);for(let re=0;re<O.locationSize;re++)y(O.location+re,me/O.locationSize,X,he,me*le,me/O.locationSize*re*le,K)}}else if(B!==void 0){let he=B[J];if(he!==void 0)switch(he.length){case 2:s.vertexAttrib2fv(O.location,he);break;case 3:s.vertexAttrib3fv(O.location,he);break;case 4:s.vertexAttrib4fv(O.location,he);break;default:s.vertexAttrib1fv(O.location,he)}}}}_()}function R(){E();for(let M in n){let L=n[M];for(let H in L){let F=L[H];for(let V in F)u(F[V].object),delete F[V];delete L[H]}delete n[M]}}function b(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let H in L){let F=L[H];for(let V in F)u(F[V].object),delete F[V];delete L[H]}delete n[M.id]}function C(M){for(let L in n){let H=n[L];if(H[M.id]===void 0)continue;let F=H[M.id];for(let V in F)u(F[V].object),delete F[V];delete H[M.id]}}function E(){w(),o=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function q1(s,e,t){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let p=0;p<h;p++)f+=u[p];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)o(c[p],u[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x]*d[x];t.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Y1(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==Jt&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let E=C===Yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Xn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ei&&!E)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=p>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:R,maxSamples:b}}function K1(s){let e=this,t=null,n=0,i=!1,r=!1,o=new vi,a=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=s.get(h);if(!i||p===null||p.length===0||r&&!g)r?u(null):c();else{let _=r?0:n,y=_*4,v=m.clippingState||null;l.value=v,v=u(p,d,y,f);for(let R=0;R!==y;++R)v[R]=t[R];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,v=f;y!==x;++y,v+=4)o.copy(h[y]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Z1(s){let e=new WeakMap;function t(o,a){return a===ua?o.mapping=fs:a===ha&&(o.mapping=Vs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ua||a===ha)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Bc(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var zi=class extends mo{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oo=4,Em=[.125,.215,.35,.446,.526,.582],dr=20,Ih=new zi,Tm=new de,Ph=null,Lh=0,Dh=0,Nh=!1,hr=(1+Math.sqrt(5))/2,Qr=1/hr,Am=[new A(-hr,Qr,0),new A(hr,Qr,0),new A(-Qr,0,hr),new A(Qr,0,hr),new A(0,hr,-Qr),new A(0,hr,Qr),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],ya=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Ph=this._renderer.getRenderTarget(),Lh=this._renderer.getActiveCubeFace(),Dh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Im(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ph,Lh,Dh),this._renderer.xr.enabled=Nh,e.scissorTest=!1,Tl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fs||e.mapping===Vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ph=this._renderer.getRenderTarget(),Lh=this._renderer.getActiveCubeFace(),Dh=this._renderer.getActiveMipmapLevel(),Nh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:xt,minFilter:xt,generateMipmaps:!1,type:Yi,format:Jt,colorSpace:vn,depthBuffer:!1},i=Rm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$1(r)),this._blurMaterial=j1(r,e,t)}return i}_compileMaterial(e){let t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,Ih)}_sceneToCubeUV(e,t,n,i){let a=new Bt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Tm),u.toneMapping=cs,u.autoClear=!1;let f=new bn({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),p=new lt(new Er,f),x=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,x=!0):(f.color.copy(Tm),x=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):_===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let y=this._cubeSize;Tl(i,_*y,m>2?y:0,y,y),u.setRenderTarget(i),x&&u.render(p,a),u.render(e,a)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===fs||e.mapping===Vs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Im()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cm());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Tl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ih)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Am[(i-r-1)%Am.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new lt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*dr-1),x=r/p,g=isFinite(r)?1+Math.floor(u*x):dr;g>dr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${dr}`);let m=[],_=0;for(let C=0;C<dr;++C){let E=C/x,w=Math.exp(-E*E/2);m.push(w),C===0?_+=w:C<g&&(_+=2*w)}for(let C=0;C<m.length;C++)m[C]=m[C]/_;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-n;let v=this._sizeLods[i],R=3*v*(i>y-oo?i-y+oo:0),b=4*(this._cubeSize-v);Tl(t,R,b,3*v,2*v),l.setRenderTarget(t),l.render(h,Ih)}};function $1(s){let e=[],t=[],n=[],i=s,r=s-oo+1+Em.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-oo?l=Em[o-s+oo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,p=6,x=3,g=2,m=1,_=new Float32Array(x*p*f),y=new Float32Array(g*p*f),v=new Float32Array(m*p*f);for(let b=0;b<f;b++){let C=b%3*2/3-1,E=b>2?0:-1,w=[C,E,0,C+2/3,E,0,C+2/3,E+1,0,C,E,0,C+2/3,E+1,0,C,E+1,0];_.set(w,x*p*b),y.set(d,g*p*b);let M=[b,b,b,b,b,b];v.set(M,m*p*b)}let R=new Ke;R.setAttribute("position",new Ye(_,x)),R.setAttribute("uv",new Ye(y,g)),R.setAttribute("faceIndex",new Ye(v,m)),e.push(R),i>oo&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Rm(s,e,t){let n=new qn(s,e,t);return n.texture.mapping=Co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Tl(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function j1(s,e,t){let n=new Float32Array(dr),i=new A(0,1,0);return new _t({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Lf(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function Cm(){return new _t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lf(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function Im(){return new _t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ls,depthTest:!1,depthWrite:!1})}function Lf(){return`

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
	`}function J1(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ua||l===ha,u=l===fs||l===Vs;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ya(s)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&i(f)?(t===null&&(t=new ya(s)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Q1(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Jo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function eM(s,e,t,n){let i={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);for(let p in d.morphAttributes){let x=d.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)e.remove(x[g])}d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let p in d)e.update(d[p],s.ARRAY_BUFFER);let f=h.morphAttributes;for(let p in f){let x=f[p];for(let g=0,m=x.length;g<m;g++)e.update(x[g],s.ARRAY_BUFFER)}}function c(h){let d=[],f=h.index,p=h.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let y=0,v=_.length;y<v;y+=3){let R=_[y+0],b=_[y+1],C=_[y+2];d.push(R,b,b,C,C,R)}}else if(p!==void 0){let _=p.array;x=p.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let R=y+0,b=y+1,C=y+2;d.push(R,b,b,C,C,R)}}else return;let g=new(Rg(d)?va:xa)(d,1);g.version=x;let m=r.get(h);m&&e.remove(m),r.set(h,g)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function tM(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,d*o,p),t.update(f,n,p))}function u(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,n,1)}function h(d,f,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/o,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,p);let m=0;for(let _=0;_<p;_++)m+=f[_]*x[_];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function nM(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function iM(s,e,t){let n=new WeakMap,i=new st;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let w=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let b=new Float32Array(v*R*4*h),C=new ms(b,v,R,h);C.type=ei,C.needsUpdate=!0;let E=y*4;for(let M=0;M<h;M++){let L=g[M],H=m[M],F=_[M],V=v*R*4*M;for(let k=0;k<L.count;k++){let B=k*E;f===!0&&(i.fromBufferAttribute(L,k),b[V+B+0]=i.x,b[V+B+1]=i.y,b[V+B+2]=i.z,b[V+B+3]=0),p===!0&&(i.fromBufferAttribute(H,k),b[V+B+4]=i.x,b[V+B+5]=i.y,b[V+B+6]=i.z,b[V+B+7]=0),x===!0&&(i.fromBufferAttribute(F,k),b[V+B+8]=i.x,b[V+B+9]=i.y,b[V+B+10]=i.z,b[V+B+11]=F.itemSize===4?i.w:1)}}d={count:h,texture:C,size:new se(v,R)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function sM(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var _a=class extends Kt{constructor(e,t,n,i,r,o,a,l,c,u=xr){if(u!==xr&&u!==wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===xr&&(n=ps),n===void 0&&u===wr&&(n=Mr),super(null,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Yt,this.minFilter=l!==void 0?l:Yt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ng=new Kt,Pm=new _a(1,1),Ug=new ms,Fg=new ga,Og=new Tr,Lm=[],Dm=[],Nm=new Float32Array(16),Um=new Float32Array(9),Fm=new Float32Array(4);function Po(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Lm[i];if(r===void 0&&(r=new Float32Array(i),Lm[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function gn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function xn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Hu(s,e){let t=Dm[e];t===void 0&&(t=new Int32Array(e),Dm[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function rM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function oM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;s.uniform2fv(this.addr,e),xn(t,e)}}function aM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;s.uniform3fv(this.addr,e),xn(t,e)}}function lM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;s.uniform4fv(this.addr,e),xn(t,e)}}function cM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;Fm.set(n),s.uniformMatrix2fv(this.addr,!1,Fm),xn(t,n)}}function uM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;Um.set(n),s.uniformMatrix3fv(this.addr,!1,Um),xn(t,n)}}function hM(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,n))return;Nm.set(n),s.uniformMatrix4fv(this.addr,!1,Nm),xn(t,n)}}function dM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function fM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;s.uniform2iv(this.addr,e),xn(t,e)}}function pM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;s.uniform3iv(this.addr,e),xn(t,e)}}function mM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;s.uniform4iv(this.addr,e),xn(t,e)}}function gM(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function xM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;s.uniform2uiv(this.addr,e),xn(t,e)}}function vM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;s.uniform3uiv(this.addr,e),xn(t,e)}}function yM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;s.uniform4uiv(this.addr,e),xn(t,e)}}function _M(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Pm.compareFunction=Cf,r=Pm):r=Ng,t.setTexture2D(e||r,i)}function MM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Fg,i)}function wM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Og,i)}function bM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ug,i)}function SM(s){switch(s){case 5126:return rM;case 35664:return oM;case 35665:return aM;case 35666:return lM;case 35674:return cM;case 35675:return uM;case 35676:return hM;case 5124:case 35670:return dM;case 35667:case 35671:return fM;case 35668:case 35672:return pM;case 35669:case 35673:return mM;case 5125:return gM;case 36294:return xM;case 36295:return vM;case 36296:return yM;case 35678:case 36198:case 36298:case 36306:case 35682:return _M;case 35679:case 36299:case 36307:return MM;case 35680:case 36300:case 36308:case 36293:return wM;case 36289:case 36303:case 36311:case 36292:return bM}}function EM(s,e){s.uniform1fv(this.addr,e)}function TM(s,e){let t=Po(e,this.size,2);s.uniform2fv(this.addr,t)}function AM(s,e){let t=Po(e,this.size,3);s.uniform3fv(this.addr,t)}function RM(s,e){let t=Po(e,this.size,4);s.uniform4fv(this.addr,t)}function CM(s,e){let t=Po(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function IM(s,e){let t=Po(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function PM(s,e){let t=Po(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function LM(s,e){s.uniform1iv(this.addr,e)}function DM(s,e){s.uniform2iv(this.addr,e)}function NM(s,e){s.uniform3iv(this.addr,e)}function UM(s,e){s.uniform4iv(this.addr,e)}function FM(s,e){s.uniform1uiv(this.addr,e)}function OM(s,e){s.uniform2uiv(this.addr,e)}function BM(s,e){s.uniform3uiv(this.addr,e)}function kM(s,e){s.uniform4uiv(this.addr,e)}function zM(s,e,t){let n=this.cache,i=e.length,r=Hu(t,i);gn(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Ng,r[o])}function HM(s,e,t){let n=this.cache,i=e.length,r=Hu(t,i);gn(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Fg,r[o])}function VM(s,e,t){let n=this.cache,i=e.length,r=Hu(t,i);gn(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Og,r[o])}function GM(s,e,t){let n=this.cache,i=e.length,r=Hu(t,i);gn(n,r)||(s.uniform1iv(this.addr,r),xn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Ug,r[o])}function WM(s){switch(s){case 5126:return EM;case 35664:return TM;case 35665:return AM;case 35666:return RM;case 35674:return CM;case 35675:return IM;case 35676:return PM;case 5124:case 35670:return LM;case 35667:case 35671:return DM;case 35668:case 35672:return NM;case 35669:case 35673:return UM;case 5125:return FM;case 36294:return OM;case 36295:return BM;case 36296:return kM;case 35678:case 36198:case 36298:case 36306:case 35682:return zM;case 35679:case 36299:case 36307:return HM;case 35680:case 36300:case 36308:case 36293:return VM;case 36289:case 36303:case 36311:case 36292:return GM}}var hd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=SM(t.type)}},dd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=WM(t.type)}},fd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Uh=/(\w+)(\])?(\[|\.)?/g;function Om(s,e){s.seq.push(e),s.map[e.id]=e}function XM(s,e,t){let n=s.name,i=n.length;for(Uh.lastIndex=0;;){let r=Uh.exec(n),o=Uh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Om(t,c===void 0?new hd(a,s,e):new dd(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new fd(a),Om(t,h)),t=h}}}var co=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);XM(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Bm(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var qM=37297,YM=0;function KM(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var km=new ot;function ZM(s){ft._getMatrix(km,ft.workingColorSpace,s);let e=`mat3( ${km.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(s)){case Ya:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function zm(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+KM(s.getShaderSource(e),o)}else return i}function $M(s,e){let t=ZM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function jM(s,e){let t;switch(e){case ag:t="Linear";break;case lg:t="Reinhard";break;case cg:t="Cineon";break;case ug:t="ACESFilmic";break;case dg:t="AgX";break;case fg:t="Neutral";break;case hg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Al=new A;function JM(){ft.getLuminanceCoefficients(Al);let s=Al.x.toFixed(4),e=Al.y.toFixed(4),t=Al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function QM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ea).join(`
`)}function ew(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function tw(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function ea(s){return s!==""}function Hm(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nw=/^[ \t]*#include +<([\w\d./]+)>/gm;function pd(s){return s.replace(nw,sw)}var iw=new Map;function sw(s,e){let t=ct[e];if(t===void 0){let n=iw.get(e);if(n!==void 0)t=ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return pd(t)}var rw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gm(s){return s.replace(rw,ow)}function ow(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Wm(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function aw(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===xf?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===z0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ni&&(e="SHADOWMAP_TYPE_VSM"),e}function lw(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case fs:case Vs:e="ENVMAP_TYPE_CUBE";break;case Co:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cw(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Vs:e="ENVMAP_MODE_REFRACTION";break}return e}function uw(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ga:e="ENVMAP_BLENDING_MULTIPLY";break;case rg:e="ENVMAP_BLENDING_MIX";break;case og:e="ENVMAP_BLENDING_ADD";break}return e}function hw(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function dw(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=aw(t),c=lw(t),u=cw(t),h=uw(t),d=hw(t),f=QM(t),p=ew(r),x=i.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ea).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ea).join(`
`),m.length>0&&(m+=`
`)):(g=[Wm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ea).join(`
`),m=[Wm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cs?"#define TONE_MAPPING":"",t.toneMapping!==cs?ct.tonemapping_pars_fragment:"",t.toneMapping!==cs?jM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,$M("linearToOutputTexel",t.outputColorSpace),JM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ea).join(`
`)),o=pd(o),o=Hm(o,t),o=Vm(o,t),a=pd(a),a=Hm(a,t),a=Vm(a,t),o=Gm(o),a=Gm(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===nd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=_+g+o,v=_+m+a,R=Bm(i,i.VERTEX_SHADER,y),b=Bm(i,i.FRAGMENT_SHADER,v);i.attachShader(x,R),i.attachShader(x,b),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function C(L){if(s.debug.checkShaderErrors){let H=i.getProgramInfoLog(x).trim(),F=i.getShaderInfoLog(R).trim(),V=i.getShaderInfoLog(b).trim(),k=!0,B=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,R,b);else{let J=zm(i,R,"vertex"),O=zm(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+H+`
`+J+`
`+O)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(F===""||V==="")&&(B=!1);B&&(L.diagnostics={runnable:k,programLog:H,vertexShader:{log:F,prefix:g},fragmentShader:{log:V,prefix:m}})}i.deleteShader(R),i.deleteShader(b),E=new co(i,x),w=tw(i,x)}let E;this.getUniforms=function(){return E===void 0&&C(this),E};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,qM)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=YM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=b,this}var fw=0,md=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gd(e),t.set(e,n)),n}},gd=class{constructor(e){this.id=fw++,this.code=e,this.usedTimes=0}};function pw(s,e,t,n,i,r,o){let a=new fo,l=new md,c=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,M,L,H,F){let V=H.fog,k=F.geometry,B=w.isMeshStandardMaterial?H.environment:null,J=(w.isMeshStandardMaterial?t:e).get(w.envMap||B),O=J&&J.mapping===Co?J.image.height:null,$=p[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let he=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,me=he!==void 0?he.length:0,ce=0;k.morphAttributes.position!==void 0&&(ce=1),k.morphAttributes.normal!==void 0&&(ce=2),k.morphAttributes.color!==void 0&&(ce=3);let Ee,X,le,K;if($){let ht=Ri[$];Ee=ht.vertexShader,X=ht.fragmentShader}else Ee=w.vertexShader,X=w.fragmentShader,l.update(w),le=l.getVertexShaderID(w),K=l.getFragmentShaderID(w);let re=s.getRenderTarget(),_e=s.state.buffers.depth.getReversed(),Y=F.isInstancedMesh===!0,Ae=F.isBatchedMesh===!0,Ce=!!w.map,ee=!!w.matcap,fe=!!J,N=!!w.aoMap,be=!!w.lightMap,ue=!!w.bumpMap,ye=!!w.normalMap,Me=!!w.displacementMap,Ue=!!w.emissiveMap,ve=!!w.metalnessMap,P=!!w.roughnessMap,S=w.anisotropy>0,W=w.clearcoat>0,ne=w.dispersion>0,ge=w.iridescence>0,ie=w.sheen>0,Ie=w.transmission>0,Te=S&&!!w.anisotropyMap,Pe=W&&!!w.clearcoatMap,qe=W&&!!w.clearcoatNormalMap,ae=W&&!!w.clearcoatRoughnessMap,Q=ge&&!!w.iridescenceMap,Fe=ge&&!!w.iridescenceThicknessMap,He=ie&&!!w.sheenColorMap,ke=ie&&!!w.sheenRoughnessMap,je=!!w.specularMap,it=!!w.specularColorMap,bt=!!w.specularIntensityMap,D=Ie&&!!w.transmissionMap,xe=Ie&&!!w.thicknessMap,te=!!w.gradientMap,pe=!!w.alphaMap,Re=w.alphaTest>0,Le=!!w.alphaHash,Qe=!!w.extensions,St=cs;w.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(St=s.toneMapping);let _n={shaderID:$,shaderType:w.type,shaderName:w.name,vertexShader:Ee,fragmentShader:X,defines:w.defines,customVertexShaderID:le,customFragmentShaderID:K,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:Ae,batchingColor:Ae&&F._colorsTexture!==null,instancing:Y,instancingColor:Y&&F.instanceColor!==null,instancingMorph:Y&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:re===null?s.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:vn,alphaToCoverage:!!w.alphaToCoverage,map:Ce,matcap:ee,envMap:fe,envMapMode:fe&&J.mapping,envMapCubeUVHeight:O,aoMap:N,lightMap:be,bumpMap:ue,normalMap:ye,displacementMap:d&&Me,emissiveMap:Ue,normalMapObjectSpace:ye&&w.normalMapType===_g,normalMapTangentSpace:ye&&w.normalMapType===qs,metalnessMap:ve,roughnessMap:P,anisotropy:S,anisotropyMap:Te,clearcoat:W,clearcoatMap:Pe,clearcoatNormalMap:qe,clearcoatRoughnessMap:ae,dispersion:ne,iridescence:ge,iridescenceMap:Q,iridescenceThicknessMap:Fe,sheen:ie,sheenColorMap:He,sheenRoughnessMap:ke,specularMap:je,specularColorMap:it,specularIntensityMap:bt,transmission:Ie,transmissionMap:D,thicknessMap:xe,gradientMap:te,opaque:w.transparent===!1&&w.blending===gr&&w.alphaToCoverage===!1,alphaMap:pe,alphaTest:Re,alphaHash:Le,combine:w.combine,mapUv:Ce&&x(w.map.channel),aoMapUv:N&&x(w.aoMap.channel),lightMapUv:be&&x(w.lightMap.channel),bumpMapUv:ue&&x(w.bumpMap.channel),normalMapUv:ye&&x(w.normalMap.channel),displacementMapUv:Me&&x(w.displacementMap.channel),emissiveMapUv:Ue&&x(w.emissiveMap.channel),metalnessMapUv:ve&&x(w.metalnessMap.channel),roughnessMapUv:P&&x(w.roughnessMap.channel),anisotropyMapUv:Te&&x(w.anisotropyMap.channel),clearcoatMapUv:Pe&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:qe&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Q&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:He&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:ke&&x(w.sheenRoughnessMap.channel),specularMapUv:je&&x(w.specularMap.channel),specularColorMapUv:it&&x(w.specularColorMap.channel),specularIntensityMapUv:bt&&x(w.specularIntensityMap.channel),transmissionMapUv:D&&x(w.transmissionMap.channel),thicknessMapUv:xe&&x(w.thicknessMap.channel),alphaMapUv:pe&&x(w.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ye||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!k.attributes.uv&&(Ce||pe),fog:!!V,useFog:w.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:_e,skinning:F.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:ce,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&L.length>0,shadowMapType:s.shadowMap.type,toneMapping:St,decodeVideoTexture:Ce&&w.map.isVideoTexture===!0&&ft.getTransfer(w.map.colorSpace)===Dt,decodeVideoTextureEmissive:Ue&&w.emissiveMap.isVideoTexture===!0&&ft.getTransfer(w.emissiveMap.colorSpace)===Dt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Un,flipSided:w.side===Rn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Qe&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&w.extensions.multiDraw===!0||Ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return _n.vertexUv1s=c.has(1),_n.vertexUv2s=c.has(2),_n.vertexUv3s=c.has(3),c.clear(),_n}function m(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let L in w.defines)M.push(L),M.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(_(M,w),y(M,w),M.push(s.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function _(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function y(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let M=p[w.type],L;if(M){let H=Ri[M];L=Lg.clone(H.uniforms)}else L=w.uniforms;return L}function R(w,M){let L;for(let H=0,F=u.length;H<F;H++){let V=u[H];if(V.cacheKey===M){L=V,++L.usedTimes;break}}return L===void 0&&(L=new dw(s,M,w,r),u.push(L)),L}function b(w){if(--w.usedTimes===0){let M=u.indexOf(w);u[M]=u[u.length-1],u.pop(),w.destroy()}}function C(w){l.remove(w)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:R,releaseProgram:b,releaseShaderCache:C,programs:u,dispose:E}}function mw(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function gw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Xm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function qm(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,d,f,p,x,g){let m=s[e];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:p,renderOrder:h.renderOrder,z:x,group:g},s[e]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=x,m.group=g),e++,m}function a(h,d,f,p,x,g){let m=o(h,d,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):t.push(m)}function l(h,d,f,p,x,g){let m=o(h,d,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):t.unshift(m)}function c(h,d){t.length>1&&t.sort(h||gw),n.length>1&&n.sort(d||Xm),i.length>1&&i.sort(d||Xm)}function u(){for(let h=e,d=s.length;h<d;h++){let f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function xw(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new qm,s.set(n,[o])):i>=r.length?(o=new qm,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function vw(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new de};break;case"SpotLight":t={position:new A,direction:new A,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new de,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new de,groundColor:new de};break;case"RectAreaLight":t={color:new de,position:new A,halfWidth:new A,halfHeight:new A};break}return s[e.id]=t,t}}}function yw(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var _w=0;function Mw(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function ww(s){let e=new vw,t=yw(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);let i=new A,r=new $e,o=new $e;function a(c){let u=0,h=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,_=0,y=0,v=0,R=0,b=0,C=0;c.sort(Mw);for(let w=0,M=c.length;w<M;w++){let L=c[w],H=L.color,F=L.intensity,V=L.distance,k=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)u+=H.r*F,h+=H.g*F,d+=H.b*F;else if(L.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(L.sh.coefficients[B],F);C++}else if(L.isDirectionalLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,O=t.get(L);O.shadowIntensity=J.intensity,O.shadowBias=J.bias,O.shadowNormalBias=J.normalBias,O.shadowRadius=J.radius,O.shadowMapSize=J.mapSize,n.directionalShadow[f]=O,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=L.shadow.matrix,_++}n.directional[f]=B,f++}else if(L.isSpotLight){let B=e.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(H).multiplyScalar(F),B.distance=V,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,n.spot[x]=B;let J=L.shadow;if(L.map&&(n.spotLightMap[R]=L.map,R++,J.updateMatrices(L),L.castShadow&&b++),n.spotLightMatrix[x]=J.matrix,L.castShadow){let O=t.get(L);O.shadowIntensity=J.intensity,O.shadowBias=J.bias,O.shadowNormalBias=J.normalBias,O.shadowRadius=J.radius,O.shadowMapSize=J.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=k,v++}x++}else if(L.isRectAreaLight){let B=e.get(L);B.color.copy(H).multiplyScalar(F),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=B,g++}else if(L.isPointLight){let B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){let J=L.shadow,O=t.get(L);O.shadowIntensity=J.intensity,O.shadowBias=J.bias,O.shadowNormalBias=J.normalBias,O.shadowRadius=J.radius,O.shadowMapSize=J.mapSize,O.shadowCameraNear=J.camera.near,O.shadowCameraFar=J.camera.far,n.pointShadow[p]=O,n.pointShadowMap[p]=k,n.pointShadowMatrix[p]=L.shadow.matrix,y++}n.point[p]=B,p++}else if(L.isHemisphereLight){let B=e.get(L);B.skyColor.copy(L.color).multiplyScalar(F),B.groundColor.copy(L.groundColor).multiplyScalar(F),n.hemi[m]=B,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let E=n.hash;(E.directionalLength!==f||E.pointLength!==p||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==m||E.numDirectionalShadows!==_||E.numPointShadows!==y||E.numSpotShadows!==v||E.numSpotMaps!==R||E.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+R-b,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=C,E.directionalLength=f,E.pointLength=p,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=m,E.numDirectionalShadows=_,E.numPointShadows=y,E.numSpotShadows=v,E.numSpotMaps=R,E.numLightProbes=C,n.version=_w++)}function l(c,u){let h=0,d=0,f=0,p=0,x=0,g=u.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let y=c[m];if(y.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),h++}else if(y.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Ym(s){let e=new ww(s),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function bw(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Ym(s),e.set(i,[a])):r>=o.length?(a=new Ym(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ma=class extends en{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=vg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wa=class extends en{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Sw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ew=`uniform sampler2D shadow_pass;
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
}`;function Tw(s,e,t){let n=new gs,i=new se,r=new se,o=new st,a=new Ma({depthPacking:yg}),l=new wa,c={},u=t.maxTextureSize,h={[Ci]:Rn,[Rn]:Ci,[Un]:Un},d=new _t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:Sw,fragmentShader:Ew}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Ke;p.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new lt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xf;let m=this.type;this.render=function(b,C,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let w=s.getRenderTarget(),M=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),H=s.state;H.setBlending(ls),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let F=m!==Ni&&this.type===Ni,V=m===Ni&&this.type!==Ni;for(let k=0,B=b.length;k<B;k++){let J=b[k],O=J.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let $=O.getFrameExtents();if(i.multiply($),r.copy(O.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/$.x),i.x=r.x*$.x,O.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/$.y),i.y=r.y*$.y,O.mapSize.y=r.y)),O.map===null||F===!0||V===!0){let me=this.type!==Ni?{minFilter:Yt,magFilter:Yt}:{};O.map!==null&&O.map.dispose(),O.map=new qn(i.x,i.y,me),O.map.texture.name=J.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();let he=O.getViewportCount();for(let me=0;me<he;me++){let ce=O.getViewport(me);o.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),H.viewport(o),O.updateMatrices(J,me),n=O.getFrustum(),v(C,E,O.camera,J,this.type)}O.isPointLightShadow!==!0&&this.type===Ni&&_(O,E),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(w,M,L)};function _(b,C){let E=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new qn(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(C,null,E,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(C,null,E,f,x,null)}function y(b,C,E,w){let M=null,L=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)M=L;else if(M=E.isPointLight===!0?l:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let H=M.uuid,F=C.uuid,V=c[H];V===void 0&&(V={},c[H]=V);let k=V[F];k===void 0&&(k=M.clone(),V[F]=k,C.addEventListener("dispose",R)),M=k}if(M.visible=C.visible,M.wireframe=C.wireframe,w===Ni?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:h[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let H=s.properties.get(M);H.light=E}return M}function v(b,C,E,w,M){if(b.visible===!1)return;if(b.layers.test(C.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&M===Ni)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let F=e.update(b),V=b.material;if(Array.isArray(V)){let k=F.groups;for(let B=0,J=k.length;B<J;B++){let O=k[B],$=V[O.materialIndex];if($&&$.visible){let he=y(b,$,w,M);b.onBeforeShadow(s,b,C,E,F,he,O),s.renderBufferDirect(E,null,F,he,b,O),b.onAfterShadow(s,b,C,E,F,he,O)}}}else if(V.visible){let k=y(b,V,w,M);b.onBeforeShadow(s,b,C,E,F,k,null),s.renderBufferDirect(E,null,F,k,b,null),b.onAfterShadow(s,b,C,E,F,k,null)}}let H=b.children;for(let F=0,V=H.length;F<V;F++)v(H[F],C,E,w,M)}function R(b){b.target.removeEventListener("dispose",R);for(let E in c){let w=c[E],M=b.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var Aw={[nc]:ic,[sc]:ac,[rc]:lc,[yr]:oc,[ic]:nc,[ac]:sc,[lc]:rc,[oc]:yr};function Rw(s,e){function t(){let D=!1,xe=new st,te=null,pe=new st(0,0,0,0);return{setMask:function(Re){te!==Re&&!D&&(s.colorMask(Re,Re,Re,Re),te=Re)},setLocked:function(Re){D=Re},setClear:function(Re,Le,Qe,St,_n){_n===!0&&(Re*=St,Le*=St,Qe*=St),xe.set(Re,Le,Qe,St),pe.equals(xe)===!1&&(s.clearColor(Re,Le,Qe,St),pe.copy(xe))},reset:function(){D=!1,te=null,pe.set(-1,0,0,0)}}}function n(){let D=!1,xe=!1,te=null,pe=null,Re=null;return{setReversed:function(Le){if(xe!==Le){let Qe=e.get("EXT_clip_control");xe?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT);let St=Re;Re=null,this.setClear(St)}xe=Le},getReversed:function(){return xe},setTest:function(Le){Le?re(s.DEPTH_TEST):_e(s.DEPTH_TEST)},setMask:function(Le){te!==Le&&!D&&(s.depthMask(Le),te=Le)},setFunc:function(Le){if(xe&&(Le=Aw[Le]),pe!==Le){switch(Le){case nc:s.depthFunc(s.NEVER);break;case ic:s.depthFunc(s.ALWAYS);break;case sc:s.depthFunc(s.LESS);break;case yr:s.depthFunc(s.LEQUAL);break;case rc:s.depthFunc(s.EQUAL);break;case oc:s.depthFunc(s.GEQUAL);break;case ac:s.depthFunc(s.GREATER);break;case lc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pe=Le}},setLocked:function(Le){D=Le},setClear:function(Le){Re!==Le&&(xe&&(Le=1-Le),s.clearDepth(Le),Re=Le)},reset:function(){D=!1,te=null,pe=null,Re=null,xe=!1}}}function i(){let D=!1,xe=null,te=null,pe=null,Re=null,Le=null,Qe=null,St=null,_n=null;return{setTest:function(ht){D||(ht?re(s.STENCIL_TEST):_e(s.STENCIL_TEST))},setMask:function(ht){xe!==ht&&!D&&(s.stencilMask(ht),xe=ht)},setFunc:function(ht,pn,gi){(te!==ht||pe!==pn||Re!==gi)&&(s.stencilFunc(ht,pn,gi),te=ht,pe=pn,Re=gi)},setOp:function(ht,pn,gi){(Le!==ht||Qe!==pn||St!==gi)&&(s.stencilOp(ht,pn,gi),Le=ht,Qe=pn,St=gi)},setLocked:function(ht){D=ht},setClear:function(ht){_n!==ht&&(s.clearStencil(ht),_n=ht)},reset:function(){D=!1,xe=null,te=null,pe=null,Re=null,Le=null,Qe=null,St=null,_n=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,_=null,y=null,v=null,R=null,b=null,C=new de(0,0,0),E=0,w=!1,M=null,L=null,H=null,F=null,V=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,J=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(O)[1]),B=J>=1):O.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),B=J>=2);let $=null,he={},me=s.getParameter(s.SCISSOR_BOX),ce=s.getParameter(s.VIEWPORT),Ee=new st().fromArray(me),X=new st().fromArray(ce);function le(D,xe,te,pe){let Re=new Uint8Array(4),Le=s.createTexture();s.bindTexture(D,Le),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Qe=0;Qe<te;Qe++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(xe,0,s.RGBA,1,1,pe,0,s.RGBA,s.UNSIGNED_BYTE,Re):s.texImage2D(xe+Qe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Re);return Le}let K={};K[s.TEXTURE_2D]=le(s.TEXTURE_2D,s.TEXTURE_2D,1),K[s.TEXTURE_CUBE_MAP]=le(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[s.TEXTURE_2D_ARRAY]=le(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),K[s.TEXTURE_3D]=le(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(s.DEPTH_TEST),o.setFunc(yr),ue(!1),ye(jh),re(s.CULL_FACE),N(ls);function re(D){u[D]!==!0&&(s.enable(D),u[D]=!0)}function _e(D){u[D]!==!1&&(s.disable(D),u[D]=!1)}function Y(D,xe){return h[D]!==xe?(s.bindFramebuffer(D,xe),h[D]=xe,D===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=xe),D===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=xe),!0):!1}function Ae(D,xe){let te=f,pe=!1;if(D){te=d.get(xe),te===void 0&&(te=[],d.set(xe,te));let Re=D.textures;if(te.length!==Re.length||te[0]!==s.COLOR_ATTACHMENT0){for(let Le=0,Qe=Re.length;Le<Qe;Le++)te[Le]=s.COLOR_ATTACHMENT0+Le;te.length=Re.length,pe=!0}}else te[0]!==s.BACK&&(te[0]=s.BACK,pe=!0);pe&&s.drawBuffers(te)}function Ce(D){return p!==D?(s.useProgram(D),p=D,!0):!1}let ee={[ks]:s.FUNC_ADD,[V0]:s.FUNC_SUBTRACT,[G0]:s.FUNC_REVERSE_SUBTRACT};ee[W0]=s.MIN,ee[X0]=s.MAX;let fe={[q0]:s.ZERO,[Y0]:s.ONE,[K0]:s.SRC_COLOR,[ec]:s.SRC_ALPHA,[eg]:s.SRC_ALPHA_SATURATE,[J0]:s.DST_COLOR,[$0]:s.DST_ALPHA,[Z0]:s.ONE_MINUS_SRC_COLOR,[tc]:s.ONE_MINUS_SRC_ALPHA,[Q0]:s.ONE_MINUS_DST_COLOR,[j0]:s.ONE_MINUS_DST_ALPHA,[tg]:s.CONSTANT_COLOR,[ng]:s.ONE_MINUS_CONSTANT_COLOR,[ig]:s.CONSTANT_ALPHA,[sg]:s.ONE_MINUS_CONSTANT_ALPHA};function N(D,xe,te,pe,Re,Le,Qe,St,_n,ht){if(D===ls){x===!0&&(_e(s.BLEND),x=!1);return}if(x===!1&&(re(s.BLEND),x=!0),D!==H0){if(D!==g||ht!==w){if((m!==ks||v!==ks)&&(s.blendEquation(s.FUNC_ADD),m=ks,v=ks),ht)switch(D){case gr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Hs:s.blendFunc(s.ONE,s.ONE);break;case Jh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Qh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case gr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Hs:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Jh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Qh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}_=null,y=null,R=null,b=null,C.set(0,0,0),E=0,g=D,w=ht}return}Re=Re||xe,Le=Le||te,Qe=Qe||pe,(xe!==m||Re!==v)&&(s.blendEquationSeparate(ee[xe],ee[Re]),m=xe,v=Re),(te!==_||pe!==y||Le!==R||Qe!==b)&&(s.blendFuncSeparate(fe[te],fe[pe],fe[Le],fe[Qe]),_=te,y=pe,R=Le,b=Qe),(St.equals(C)===!1||_n!==E)&&(s.blendColor(St.r,St.g,St.b,_n),C.copy(St),E=_n),g=D,w=!1}function be(D,xe){D.side===Un?_e(s.CULL_FACE):re(s.CULL_FACE);let te=D.side===Rn;xe&&(te=!te),ue(te),D.blending===gr&&D.transparent===!1?N(ls):N(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let pe=D.stencilWrite;a.setTest(pe),pe&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ue(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?re(s.SAMPLE_ALPHA_TO_COVERAGE):_e(s.SAMPLE_ALPHA_TO_COVERAGE)}function ue(D){M!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),M=D)}function ye(D){D!==B0?(re(s.CULL_FACE),D!==L&&(D===jh?s.cullFace(s.BACK):D===k0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):_e(s.CULL_FACE),L=D}function Me(D){D!==H&&(B&&s.lineWidth(D),H=D)}function Ue(D,xe,te){D?(re(s.POLYGON_OFFSET_FILL),(F!==xe||V!==te)&&(s.polygonOffset(xe,te),F=xe,V=te)):_e(s.POLYGON_OFFSET_FILL)}function ve(D){D?re(s.SCISSOR_TEST):_e(s.SCISSOR_TEST)}function P(D){D===void 0&&(D=s.TEXTURE0+k-1),$!==D&&(s.activeTexture(D),$=D)}function S(D,xe,te){te===void 0&&($===null?te=s.TEXTURE0+k-1:te=$);let pe=he[te];pe===void 0&&(pe={type:void 0,texture:void 0},he[te]=pe),(pe.type!==D||pe.texture!==xe)&&($!==te&&(s.activeTexture(te),$=te),s.bindTexture(D,xe||K[D]),pe.type=D,pe.texture=xe)}function W(){let D=he[$];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ne(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ge(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ie(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Te(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function qe(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ae(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Fe(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function He(D){Ee.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Ee.copy(D))}function ke(D){X.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),X.copy(D))}function je(D,xe){let te=c.get(xe);te===void 0&&(te=new WeakMap,c.set(xe,te));let pe=te.get(D);pe===void 0&&(pe=s.getUniformBlockIndex(xe,D.name),te.set(D,pe))}function it(D,xe){let pe=c.get(xe).get(D);l.get(xe)!==pe&&(s.uniformBlockBinding(xe,pe,D.__bindingPointIndex),l.set(xe,pe))}function bt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},$=null,he={},h={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,_=null,y=null,v=null,R=null,b=null,C=new de(0,0,0),E=0,w=!1,M=null,L=null,H=null,F=null,V=null,Ee.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:_e,bindFramebuffer:Y,drawBuffers:Ae,useProgram:Ce,setBlending:N,setMaterial:be,setFlipSided:ue,setCullFace:ye,setLineWidth:Me,setPolygonOffset:Ue,setScissorTest:ve,activeTexture:P,bindTexture:S,unbindTexture:W,compressedTexImage2D:ne,compressedTexImage3D:ge,texImage2D:Q,texImage3D:Fe,updateUBOMapping:je,uniformBlockBinding:it,texStorage2D:qe,texStorage3D:ae,texSubImage2D:ie,texSubImage3D:Ie,compressedTexSubImage2D:Te,compressedTexSubImage3D:Pe,scissor:He,viewport:ke,reset:bt}}function Cw(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function Iw(s,e){let t=s.image&&s.image.width?s.image.width/s.image.height:1;return t>e?(s.repeat.x=e/t,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=t/e,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function Pw(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function xd(s,e,t,n){let i=Lw(n);switch(t){case Mf:return s*e;case bf:return s*e;case Sf:return s*e*2;case Mi:return s*e/i.components*i.byteLength;case Xa:return s*e/i.components*i.byteLength;case Ef:return s*e*2/i.components*i.byteLength;case Ou:return s*e*2/i.components*i.byteLength;case wf:return s*e*3/i.components*i.byteLength;case Jt:return s*e*4/i.components*i.byteLength;case Bu:return s*e*4/i.components*i.byteLength;case ta:case na:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ia:case sa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case uc:case dc:return Math.max(s,16)*Math.max(e,8)/4;case cc:case hc:return Math.max(s,8)*Math.max(e,8)/2;case fc:case pc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case mc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case vc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case yc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case _c:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case wc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case bc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ac:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Cc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ra:case Ic:case Pc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Tf:case Lc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Dc:case Nc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lw(s){switch(s){case Xn:case vf:return{byteLength:1,components:1};case uo:case yf:case Yi:return{byteLength:2,components:1};case Uu:case Fu:return{byteLength:2,components:4};case ps:case Nu:case ei:return{byteLength:4,components:1};case _f:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var Dw={contain:Cw,cover:Iw,fill:Pw,getByteLength:xd};function Nw(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,S){return f?new OffscreenCanvas(P,S):ma("canvas")}function x(P,S,W){let ne=1,ge=ve(P);if((ge.width>W||ge.height>W)&&(ne=W/Math.max(ge.width,ge.height)),ne<1)if(typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&P instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&P instanceof ImageBitmap||typeof VideoFrame!="undefined"&&P instanceof VideoFrame){let ie=Math.floor(ne*ge.width),Ie=Math.floor(ne*ge.height);h===void 0&&(h=p(ie,Ie));let Te=S?p(ie,Ie):h;return Te.width=ie,Te.height=Ie,Te.getContext("2d").drawImage(P,0,0,ie,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+ie+"x"+Ie+")."),Te}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),P;return P}function g(P){return P.generateMipmaps}function m(P){s.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(P,S,W,ne,ge=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ie=S;if(S===s.RED&&(W===s.FLOAT&&(ie=s.R32F),W===s.HALF_FLOAT&&(ie=s.R16F),W===s.UNSIGNED_BYTE&&(ie=s.R8)),S===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(ie=s.R8UI),W===s.UNSIGNED_SHORT&&(ie=s.R16UI),W===s.UNSIGNED_INT&&(ie=s.R32UI),W===s.BYTE&&(ie=s.R8I),W===s.SHORT&&(ie=s.R16I),W===s.INT&&(ie=s.R32I)),S===s.RG&&(W===s.FLOAT&&(ie=s.RG32F),W===s.HALF_FLOAT&&(ie=s.RG16F),W===s.UNSIGNED_BYTE&&(ie=s.RG8)),S===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(ie=s.RG8UI),W===s.UNSIGNED_SHORT&&(ie=s.RG16UI),W===s.UNSIGNED_INT&&(ie=s.RG32UI),W===s.BYTE&&(ie=s.RG8I),W===s.SHORT&&(ie=s.RG16I),W===s.INT&&(ie=s.RG32I)),S===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(ie=s.RGB8UI),W===s.UNSIGNED_SHORT&&(ie=s.RGB16UI),W===s.UNSIGNED_INT&&(ie=s.RGB32UI),W===s.BYTE&&(ie=s.RGB8I),W===s.SHORT&&(ie=s.RGB16I),W===s.INT&&(ie=s.RGB32I)),S===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(ie=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(ie=s.RGBA16UI),W===s.UNSIGNED_INT&&(ie=s.RGBA32UI),W===s.BYTE&&(ie=s.RGBA8I),W===s.SHORT&&(ie=s.RGBA16I),W===s.INT&&(ie=s.RGBA32I)),S===s.RGB&&W===s.UNSIGNED_INT_5_9_9_9_REV&&(ie=s.RGB9_E5),S===s.RGBA){let Ie=ge?Ya:ft.getTransfer(ne);W===s.FLOAT&&(ie=s.RGBA32F),W===s.HALF_FLOAT&&(ie=s.RGBA16F),W===s.UNSIGNED_BYTE&&(ie=Ie===Dt?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(ie=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(ie=s.RGB5_A1)}return(ie===s.R16F||ie===s.R32F||ie===s.RG16F||ie===s.RG32F||ie===s.RGBA16F||ie===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function v(P,S){let W;return P?S===null||S===ps||S===Mr?W=s.DEPTH24_STENCIL8:S===ei?W=s.DEPTH32F_STENCIL8:S===uo&&(W=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ps||S===Mr?W=s.DEPTH_COMPONENT24:S===ei?W=s.DEPTH_COMPONENT32F:S===uo&&(W=s.DEPTH_COMPONENT16),W}function R(P,S){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Yt&&P.minFilter!==xt?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function b(P){let S=P.target;S.removeEventListener("dispose",b),E(S),S.isVideoTexture&&u.delete(S)}function C(P){let S=P.target;S.removeEventListener("dispose",C),M(S)}function E(P){let S=n.get(P);if(S.__webglInit===void 0)return;let W=P.source,ne=d.get(W);if(ne){let ge=ne[S.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&w(P),Object.keys(ne).length===0&&d.delete(W)}n.remove(P)}function w(P){let S=n.get(P);s.deleteTexture(S.__webglTexture);let W=P.source,ne=d.get(W);delete ne[S.__cacheKey],o.memory.textures--}function M(P){let S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(S.__webglFramebuffer[ne]))for(let ge=0;ge<S.__webglFramebuffer[ne].length;ge++)s.deleteFramebuffer(S.__webglFramebuffer[ne][ge]);else s.deleteFramebuffer(S.__webglFramebuffer[ne]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[ne])}else{if(Array.isArray(S.__webglFramebuffer))for(let ne=0;ne<S.__webglFramebuffer.length;ne++)s.deleteFramebuffer(S.__webglFramebuffer[ne]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ne=0;ne<S.__webglColorRenderbuffer.length;ne++)S.__webglColorRenderbuffer[ne]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[ne]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let W=P.textures;for(let ne=0,ge=W.length;ne<ge;ne++){let ie=n.get(W[ne]);ie.__webglTexture&&(s.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(W[ne])}n.remove(P)}let L=0;function H(){L=0}function F(){let P=L;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),L+=1,P}function V(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function k(P,S){let W=n.get(P);if(P.isVideoTexture&&Me(P),P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){let ne=P.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(W,P,S);return}}t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+S)}function B(P,S){let W=n.get(P);if(P.version>0&&W.__version!==P.version){X(W,P,S);return}t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+S)}function J(P,S){let W=n.get(P);if(P.version>0&&W.__version!==P.version){X(W,P,S);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+S)}function O(P,S){let W=n.get(P);if(P.version>0&&W.__version!==P.version){le(W,P,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+S)}let $={[Wn]:s.REPEAT,[dn]:s.CLAMP_TO_EDGE,[_r]:s.MIRRORED_REPEAT},he={[Yt]:s.NEAREST,[Wa]:s.NEAREST_MIPMAP_NEAREST,[zs]:s.NEAREST_MIPMAP_LINEAR,[xt]:s.LINEAR,[us]:s.LINEAR_MIPMAP_NEAREST,[on]:s.LINEAR_MIPMAP_LINEAR},me={[Mg]:s.NEVER,[Ag]:s.ALWAYS,[wg]:s.LESS,[Cf]:s.LEQUAL,[bg]:s.EQUAL,[Tg]:s.GEQUAL,[Sg]:s.GREATER,[Eg]:s.NOTEQUAL};function ce(P,S){if(S.type===ei&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===xt||S.magFilter===us||S.magFilter===zs||S.magFilter===on||S.minFilter===xt||S.minFilter===us||S.minFilter===zs||S.minFilter===on)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,$[S.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,$[S.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,$[S.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,he[S.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,he[S.minFilter]),S.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,me[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Yt||S.minFilter!==zs&&S.minFilter!==on||S.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ee(P,S){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",b));let ne=S.source,ge=d.get(ne);ge===void 0&&(ge={},d.set(ne,ge));let ie=V(S);if(ie!==P.__cacheKey){ge[ie]===void 0&&(ge[ie]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ge[ie].usedTimes++;let Ie=ge[P.__cacheKey];Ie!==void 0&&(ge[P.__cacheKey].usedTimes--,Ie.usedTimes===0&&w(S)),P.__cacheKey=ie,P.__webglTexture=ge[ie].texture}return W}function X(P,S,W){let ne=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ne=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ne=s.TEXTURE_3D);let ge=Ee(P,S),ie=S.source;t.bindTexture(ne,P.__webglTexture,s.TEXTURE0+W);let Ie=n.get(ie);if(ie.version!==Ie.__version||ge===!0){t.activeTexture(s.TEXTURE0+W);let Te=ft.getPrimaries(ft.workingColorSpace),Pe=S.colorSpace===Fn?null:ft.getPrimaries(S.colorSpace),qe=S.colorSpace===Fn||Te===Pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let ae=x(S.image,!1,i.maxTextureSize);ae=Ue(S,ae);let Q=r.convert(S.format,S.colorSpace),Fe=r.convert(S.type),He=y(S.internalFormat,Q,Fe,S.colorSpace,S.isVideoTexture);ce(ne,S);let ke,je=S.mipmaps,it=S.isVideoTexture!==!0,bt=Ie.__version===void 0||ge===!0,D=ie.dataReady,xe=R(S,ae);if(S.isDepthTexture)He=v(S.format===wr,S.type),bt&&(it?t.texStorage2D(s.TEXTURE_2D,1,He,ae.width,ae.height):t.texImage2D(s.TEXTURE_2D,0,He,ae.width,ae.height,0,Q,Fe,null));else if(S.isDataTexture)if(je.length>0){it&&bt&&t.texStorage2D(s.TEXTURE_2D,xe,He,je[0].width,je[0].height);for(let te=0,pe=je.length;te<pe;te++)ke=je[te],it?D&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,ke.width,ke.height,Q,Fe,ke.data):t.texImage2D(s.TEXTURE_2D,te,He,ke.width,ke.height,0,Q,Fe,ke.data);S.generateMipmaps=!1}else it?(bt&&t.texStorage2D(s.TEXTURE_2D,xe,He,ae.width,ae.height),D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ae.width,ae.height,Q,Fe,ae.data)):t.texImage2D(s.TEXTURE_2D,0,He,ae.width,ae.height,0,Q,Fe,ae.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){it&&bt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,xe,He,je[0].width,je[0].height,ae.depth);for(let te=0,pe=je.length;te<pe;te++)if(ke=je[te],S.format!==Jt)if(Q!==null)if(it){if(D)if(S.layerUpdates.size>0){let Re=xd(ke.width,ke.height,S.format,S.type);for(let Le of S.layerUpdates){let Qe=ke.data.subarray(Le*Re/ke.data.BYTES_PER_ELEMENT,(Le+1)*Re/ke.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,Le,ke.width,ke.height,1,Q,Qe)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,0,ke.width,ke.height,ae.depth,Q,ke.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,te,He,ke.width,ke.height,ae.depth,0,ke.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?D&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,0,ke.width,ke.height,ae.depth,Q,Fe,ke.data):t.texImage3D(s.TEXTURE_2D_ARRAY,te,He,ke.width,ke.height,ae.depth,0,Q,Fe,ke.data)}else{it&&bt&&t.texStorage2D(s.TEXTURE_2D,xe,He,je[0].width,je[0].height);for(let te=0,pe=je.length;te<pe;te++)ke=je[te],S.format!==Jt?Q!==null?it?D&&t.compressedTexSubImage2D(s.TEXTURE_2D,te,0,0,ke.width,ke.height,Q,ke.data):t.compressedTexImage2D(s.TEXTURE_2D,te,He,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?D&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,ke.width,ke.height,Q,Fe,ke.data):t.texImage2D(s.TEXTURE_2D,te,He,ke.width,ke.height,0,Q,Fe,ke.data)}else if(S.isDataArrayTexture)if(it){if(bt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,xe,He,ae.width,ae.height,ae.depth),D)if(S.layerUpdates.size>0){let te=xd(ae.width,ae.height,S.format,S.type);for(let pe of S.layerUpdates){let Re=ae.data.subarray(pe*te/ae.data.BYTES_PER_ELEMENT,(pe+1)*te/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pe,ae.width,ae.height,1,Q,Fe,Re)}S.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Q,Fe,ae.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,He,ae.width,ae.height,ae.depth,0,Q,Fe,ae.data);else if(S.isData3DTexture)it?(bt&&t.texStorage3D(s.TEXTURE_3D,xe,He,ae.width,ae.height,ae.depth),D&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Q,Fe,ae.data)):t.texImage3D(s.TEXTURE_3D,0,He,ae.width,ae.height,ae.depth,0,Q,Fe,ae.data);else if(S.isFramebufferTexture){if(bt)if(it)t.texStorage2D(s.TEXTURE_2D,xe,He,ae.width,ae.height);else{let te=ae.width,pe=ae.height;for(let Re=0;Re<xe;Re++)t.texImage2D(s.TEXTURE_2D,Re,He,te,pe,0,Q,Fe,null),te>>=1,pe>>=1}}else if(je.length>0){if(it&&bt){let te=ve(je[0]);t.texStorage2D(s.TEXTURE_2D,xe,He,te.width,te.height)}for(let te=0,pe=je.length;te<pe;te++)ke=je[te],it?D&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,Q,Fe,ke):t.texImage2D(s.TEXTURE_2D,te,He,Q,Fe,ke);S.generateMipmaps=!1}else if(it){if(bt){let te=ve(ae);t.texStorage2D(s.TEXTURE_2D,xe,He,te.width,te.height)}D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Q,Fe,ae)}else t.texImage2D(s.TEXTURE_2D,0,He,Q,Fe,ae);g(S)&&m(ne),Ie.__version=ie.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function le(P,S,W){if(S.image.length!==6)return;let ne=Ee(P,S),ge=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+W);let ie=n.get(ge);if(ge.version!==ie.__version||ne===!0){t.activeTexture(s.TEXTURE0+W);let Ie=ft.getPrimaries(ft.workingColorSpace),Te=S.colorSpace===Fn?null:ft.getPrimaries(S.colorSpace),Pe=S.colorSpace===Fn||Ie===Te?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let qe=S.isCompressedTexture||S.image[0].isCompressedTexture,ae=S.image[0]&&S.image[0].isDataTexture,Q=[];for(let pe=0;pe<6;pe++)!qe&&!ae?Q[pe]=x(S.image[pe],!0,i.maxCubemapSize):Q[pe]=ae?S.image[pe].image:S.image[pe],Q[pe]=Ue(S,Q[pe]);let Fe=Q[0],He=r.convert(S.format,S.colorSpace),ke=r.convert(S.type),je=y(S.internalFormat,He,ke,S.colorSpace),it=S.isVideoTexture!==!0,bt=ie.__version===void 0||ne===!0,D=ge.dataReady,xe=R(S,Fe);ce(s.TEXTURE_CUBE_MAP,S);let te;if(qe){it&&bt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,xe,je,Fe.width,Fe.height);for(let pe=0;pe<6;pe++){te=Q[pe].mipmaps;for(let Re=0;Re<te.length;Re++){let Le=te[Re];S.format!==Jt?He!==null?it?D&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re,0,0,Le.width,Le.height,He,Le.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re,je,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re,0,0,Le.width,Le.height,He,ke,Le.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re,je,Le.width,Le.height,0,He,ke,Le.data)}}}else{if(te=S.mipmaps,it&&bt){te.length>0&&xe++;let pe=ve(Q[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,xe,je,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(ae){it?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Q[pe].width,Q[pe].height,He,ke,Q[pe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,je,Q[pe].width,Q[pe].height,0,He,ke,Q[pe].data);for(let Re=0;Re<te.length;Re++){let Qe=te[Re].image[pe].image;it?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re+1,0,0,Qe.width,Qe.height,He,ke,Qe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re+1,je,Qe.width,Qe.height,0,He,ke,Qe.data)}}else{it?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,He,ke,Q[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,je,He,ke,Q[pe]);for(let Re=0;Re<te.length;Re++){let Le=te[Re];it?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re+1,0,0,He,ke,Le.image[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Re+1,je,He,ke,Le.image[pe])}}}g(S)&&m(s.TEXTURE_CUBE_MAP),ie.__version=ge.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function K(P,S,W,ne,ge,ie){let Ie=r.convert(W.format,W.colorSpace),Te=r.convert(W.type),Pe=y(W.internalFormat,Ie,Te,W.colorSpace),qe=n.get(S),ae=n.get(W);if(ae.__renderTarget=S,!qe.__hasExternalTextures){let Q=Math.max(1,S.width>>ie),Fe=Math.max(1,S.height>>ie);ge===s.TEXTURE_3D||ge===s.TEXTURE_2D_ARRAY?t.texImage3D(ge,ie,Pe,Q,Fe,S.depth,0,Ie,Te,null):t.texImage2D(ge,ie,Pe,Q,Fe,0,Ie,Te,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),ye(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ne,ge,ae.__webglTexture,0,ue(S)):(ge===s.TEXTURE_2D||ge>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ne,ge,ae.__webglTexture,ie),t.bindFramebuffer(s.FRAMEBUFFER,null)}function re(P,S,W){if(s.bindRenderbuffer(s.RENDERBUFFER,P),S.depthBuffer){let ne=S.depthTexture,ge=ne&&ne.isDepthTexture?ne.type:null,ie=v(S.stencilBuffer,ge),Ie=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=ue(S);ye(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te,ie,S.width,S.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te,ie,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ie,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ie,s.RENDERBUFFER,P)}else{let ne=S.textures;for(let ge=0;ge<ne.length;ge++){let ie=ne[ge],Ie=r.convert(ie.format,ie.colorSpace),Te=r.convert(ie.type),Pe=y(ie.internalFormat,Ie,Te,ie.colorSpace),qe=ue(S);W&&ye(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qe,Pe,S.width,S.height):ye(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qe,Pe,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Pe,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function _e(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ne=n.get(S.depthTexture);ne.__renderTarget=S,(!ne.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),k(S.depthTexture,0);let ge=ne.__webglTexture,ie=ue(S);if(S.depthTexture.format===xr)ye(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ge,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ge,0);else if(S.depthTexture.format===wr)ye(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ge,0,ie):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function Y(P){let S=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let ne=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ne){let ge=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ne.removeEventListener("dispose",ge)};ne.addEventListener("dispose",ge),S.__depthDisposeCallback=ge}S.__boundDepthTexture=ne}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");_e(S.__webglFramebuffer,P)}else if(W){S.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[ne]),S.__webglDepthbuffer[ne]===void 0)S.__webglDepthbuffer[ne]=s.createRenderbuffer(),re(S.__webglDepthbuffer[ne],P,!1);else{let ge=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=S.__webglDepthbuffer[ne];s.bindRenderbuffer(s.RENDERBUFFER,ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,ie)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),re(S.__webglDepthbuffer,P,!1);else{let ne=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ge),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,ge)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ae(P,S,W){let ne=n.get(P);S!==void 0&&K(ne.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&Y(P)}function Ce(P){let S=P.texture,W=n.get(P),ne=n.get(S);P.addEventListener("dispose",C);let ge=P.textures,ie=P.isWebGLCubeRenderTarget===!0,Ie=ge.length>1;if(Ie||(ne.__webglTexture===void 0&&(ne.__webglTexture=s.createTexture()),ne.__version=S.version,o.memory.textures++),ie){W.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer[Te]=[];for(let Pe=0;Pe<S.mipmaps.length;Pe++)W.__webglFramebuffer[Te][Pe]=s.createFramebuffer()}else W.__webglFramebuffer[Te]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer=[];for(let Te=0;Te<S.mipmaps.length;Te++)W.__webglFramebuffer[Te]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(Ie)for(let Te=0,Pe=ge.length;Te<Pe;Te++){let qe=n.get(ge[Te]);qe.__webglTexture===void 0&&(qe.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&ye(P)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Te=0;Te<ge.length;Te++){let Pe=ge[Te];W.__webglColorRenderbuffer[Te]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[Te]);let qe=r.convert(Pe.format,Pe.colorSpace),ae=r.convert(Pe.type),Q=y(Pe.internalFormat,qe,ae,Pe.colorSpace,P.isXRRenderTarget===!0),Fe=ue(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Fe,Q,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,W.__webglColorRenderbuffer[Te])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),re(W.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ie){t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture),ce(s.TEXTURE_CUBE_MAP,S);for(let Te=0;Te<6;Te++)if(S.mipmaps&&S.mipmaps.length>0)for(let Pe=0;Pe<S.mipmaps.length;Pe++)K(W.__webglFramebuffer[Te][Pe],P,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Pe);else K(W.__webglFramebuffer[Te],P,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);g(S)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let Te=0,Pe=ge.length;Te<Pe;Te++){let qe=ge[Te],ae=n.get(qe);t.bindTexture(s.TEXTURE_2D,ae.__webglTexture),ce(s.TEXTURE_2D,qe),K(W.__webglFramebuffer,P,qe,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,0),g(qe)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let Te=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Te=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Te,ne.__webglTexture),ce(Te,S),S.mipmaps&&S.mipmaps.length>0)for(let Pe=0;Pe<S.mipmaps.length;Pe++)K(W.__webglFramebuffer[Pe],P,S,s.COLOR_ATTACHMENT0,Te,Pe);else K(W.__webglFramebuffer,P,S,s.COLOR_ATTACHMENT0,Te,0);g(S)&&m(Te),t.unbindTexture()}P.depthBuffer&&Y(P)}function ee(P){let S=P.textures;for(let W=0,ne=S.length;W<ne;W++){let ge=S[W];if(g(ge)){let ie=_(P),Ie=n.get(ge).__webglTexture;t.bindTexture(ie,Ie),m(ie),t.unbindTexture()}}}let fe=[],N=[];function be(P){if(P.samples>0){if(ye(P)===!1){let S=P.textures,W=P.width,ne=P.height,ge=s.COLOR_BUFFER_BIT,ie=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=n.get(P),Te=S.length>1;if(Te)for(let Pe=0;Pe<S.length;Pe++)t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Pe=0;Pe<S.length;Pe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ge|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ge|=s.STENCIL_BUFFER_BIT)),Te){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[Pe]);let qe=n.get(S[Pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qe,0)}s.blitFramebuffer(0,0,W,ne,0,0,W,ne,ge,s.NEAREST),l===!0&&(fe.length=0,N.length=0,fe.push(s.COLOR_ATTACHMENT0+Pe),P.depthBuffer&&P.resolveDepthBuffer===!1&&(fe.push(ie),N.push(ie),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Te)for(let Pe=0;Pe<S.length;Pe++){t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[Pe]);let qe=n.get(S[Pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,qe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let S=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function ue(P){return Math.min(i.maxSamples,P.samples)}function ye(P){let S=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Me(P){let S=o.render.frame;u.get(P)!==S&&(u.set(P,S),P.update())}function Ue(P,S){let W=P.colorSpace,ne=P.format,ge=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==vn&&W!==Fn&&(ft.getTransfer(W)===Dt?(ne!==Jt||ge!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),S}function ve(P){return typeof HTMLImageElement!="undefined"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame!="undefined"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=H,this.setTexture2D=k,this.setTexture2DArray=B,this.setTexture3D=J,this.setTextureCube=O,this.rebindTextures=Ae,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=K,this.useMultisampledRTT=ye}function Bg(s,e){function t(n,i=Fn){let r,o=ft.getTransfer(i);if(n===Xn)return s.UNSIGNED_BYTE;if(n===Uu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Fu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===_f)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===vf)return s.BYTE;if(n===yf)return s.SHORT;if(n===uo)return s.UNSIGNED_SHORT;if(n===Nu)return s.INT;if(n===ps)return s.UNSIGNED_INT;if(n===ei)return s.FLOAT;if(n===Yi)return s.HALF_FLOAT;if(n===Mf)return s.ALPHA;if(n===wf)return s.RGB;if(n===Jt)return s.RGBA;if(n===bf)return s.LUMINANCE;if(n===Sf)return s.LUMINANCE_ALPHA;if(n===xr)return s.DEPTH_COMPONENT;if(n===wr)return s.DEPTH_STENCIL;if(n===Mi)return s.RED;if(n===Xa)return s.RED_INTEGER;if(n===Ef)return s.RG;if(n===Ou)return s.RG_INTEGER;if(n===Bu)return s.RGBA_INTEGER;if(n===ta||n===na||n===ia||n===sa)if(o===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cc||n===uc||n===hc||n===dc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fc||n===pc||n===mc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fc||n===pc)return o===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gc||n===xc||n===vc||n===yc||n===_c||n===Mc||n===wc||n===bc||n===Sc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_c)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ec)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ac)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cc)return o===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ra||n===Ic||n===Pc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ra)return o===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tf||n===Lc||n===Dc||n===Nc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ra)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var kc=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},qt=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Uw={type:"move"},aa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Uw)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ow=`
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

}`,vd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let i=new Kt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _t({vertexShader:Fw,fragmentShader:Ow,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new ki(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yd=class extends yi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,p=null,x=new vd,g=t.getContextAttributes(),m=null,_=null,y=[],v=[],R=new se,b=null,C=new Bt;C.viewport=new st;let E=new Bt;E.viewport=new st;let w=[C,E],M=new kc,L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let le=y[X];return le===void 0&&(le=new aa,y[X]=le),le.getTargetRaySpace()},this.getControllerGrip=function(X){let le=y[X];return le===void 0&&(le=new aa,y[X]=le),le.getGripSpace()},this.getHand=function(X){let le=y[X];return le===void 0&&(le=new aa,y[X]=le),le.getHandSpace()};function F(X){let le=v.indexOf(X.inputSource);if(le===-1)return;let K=y[le];K!==void 0&&(K.update(X.inputSource,X.frame,c||o),K.dispatchEvent({type:X.type,data:X.inputSource}))}function V(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",k);for(let X=0;X<y.length;X++){let le=v[X];le!==null&&(v[X]=null,y[X].disconnect(le))}L=null,H=null,x.reset(),e.setRenderTarget(m),f=null,d=null,h=null,i=null,_=null,Ee.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",V),i.addEventListener("inputsourceschange",k),g.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(R),i.renderState.layers===void 0){let le={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,le),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new qn(f.framebufferWidth,f.framebufferHeight,{format:Jt,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let le=null,K=null,re=null;g.depth&&(re=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=g.stencil?wr:xr,K=g.stencil?Mr:ps);let _e={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};h=new XRWebGLBinding(i,t),d=h.createProjectionLayer(_e),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new qn(d.textureWidth,d.textureHeight,{format:Jt,type:Xn,depthTexture:new _a(d.textureWidth,d.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ee.setContext(i),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k(X){for(let le=0;le<X.removed.length;le++){let K=X.removed[le],re=v.indexOf(K);re>=0&&(v[re]=null,y[re].disconnect(K))}for(let le=0;le<X.added.length;le++){let K=X.added[le],re=v.indexOf(K);if(re===-1){for(let Y=0;Y<y.length;Y++)if(Y>=v.length){v.push(K),re=Y;break}else if(v[Y]===null){v[Y]=K,re=Y;break}if(re===-1)break}let _e=y[re];_e&&_e.connect(K)}}let B=new A,J=new A;function O(X,le,K){B.setFromMatrixPosition(le.matrixWorld),J.setFromMatrixPosition(K.matrixWorld);let re=B.distanceTo(J),_e=le.projectionMatrix.elements,Y=K.projectionMatrix.elements,Ae=_e[14]/(_e[10]-1),Ce=_e[14]/(_e[10]+1),ee=(_e[9]+1)/_e[5],fe=(_e[9]-1)/_e[5],N=(_e[8]-1)/_e[0],be=(Y[8]+1)/Y[0],ue=Ae*N,ye=Ae*be,Me=re/(-N+be),Ue=Me*-N;if(le.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ue),X.translateZ(Me),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),_e[10]===-1)X.projectionMatrix.copy(le.projectionMatrix),X.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{let ve=Ae+Me,P=Ce+Me,S=ue-Ue,W=ye+(re-Ue),ne=ee*Ce/P*ve,ge=fe*Ce/P*ve;X.projectionMatrix.makePerspective(S,W,ne,ge,ve,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function $(X,le){le===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(le.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let le=X.near,K=X.far;x.texture!==null&&(x.depthNear>0&&(le=x.depthNear),x.depthFar>0&&(K=x.depthFar)),M.near=E.near=C.near=le,M.far=E.far=C.far=K,(L!==M.near||H!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,H=M.far),C.layers.mask=X.layers.mask|2,E.layers.mask=X.layers.mask|4,M.layers.mask=C.layers.mask|E.layers.mask;let re=X.parent,_e=M.cameras;$(M,re);for(let Y=0;Y<_e.length;Y++)$(_e[Y],re);_e.length===2?O(M,C,E):M.projectionMatrix.copy(C.projectionMatrix),he(X,M,re)};function he(X,le,K){K===null?X.matrix.copy(le.matrixWorld):(X.matrix.copy(K.matrixWorld),X.matrix.invert(),X.matrix.multiply(le.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(le.projectionMatrix),X.projectionMatrixInverse.copy(le.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ho*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let me=null;function ce(X,le){if(u=le.getViewerPose(c||o),p=le,u!==null){let K=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let re=!1;K.length!==M.cameras.length&&(M.cameras.length=0,re=!0);for(let Y=0;Y<K.length;Y++){let Ae=K[Y],Ce=null;if(f!==null)Ce=f.getViewport(Ae);else{let fe=h.getViewSubImage(d,Ae);Ce=fe.viewport,Y===0&&(e.setRenderTargetTextures(_,fe.colorTexture,d.ignoreDepthValues?void 0:fe.depthStencilTexture),e.setRenderTarget(_))}let ee=w[Y];ee===void 0&&(ee=new Bt,ee.layers.enable(Y),ee.viewport=new st,w[Y]=ee),ee.matrix.fromArray(Ae.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Ae.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),Y===0&&(M.matrix.copy(ee.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),re===!0&&M.cameras.push(ee)}let _e=i.enabledFeatures;if(_e&&_e.includes("depth-sensing")){let Y=h.getDepthInformation(K[0]);Y&&Y.isValid&&Y.texture&&x.init(e,Y,i.renderState)}}for(let K=0;K<y.length;K++){let re=v[K],_e=y[K];re!==null&&_e!==void 0&&_e.update(re,le,c||o)}me&&me(X,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),p=null}let Ee=new Dg;Ee.setAnimationLoop(ce),this.setAnimationLoop=function(X){me=X},this.dispose=function(){}}},nr=new ui,Bw=new $e;function kw(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Pg(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,_,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,_,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Rn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Rn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,nr.copy(v),nr.x*=-1,nr.y*=-1,nr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),g.envMapRotation.value.setFromMatrix4(Bw.makeRotationFromEuler(nr)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Rn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function zw(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,y){let v=y.program;n.uniformBlockBinding(_,v)}function c(_,y){let v=i[_.id];v===void 0&&(p(_),v=u(_),i[_.id]=v,_.addEventListener("dispose",g));let R=y.program;n.updateUBOMapping(_,R);let b=e.render.frame;r[_.id]!==b&&(d(_),r[_.id]=b)}function u(_){let y=h();_.__bindingPointIndex=y;let v=s.createBuffer(),R=_.__size,b=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,R,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,v),v}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=i[_.id],v=_.uniforms,R=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let b=0,C=v.length;b<C;b++){let E=Array.isArray(v[b])?v[b]:[v[b]];for(let w=0,M=E.length;w<M;w++){let L=E[w];if(f(L,b,w,R)===!0){let H=L.__offset,F=Array.isArray(L.value)?L.value:[L.value],V=0;for(let k=0;k<F.length;k++){let B=F[k],J=x(B);typeof B=="number"||typeof B=="boolean"?(L.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,H+V,L.__data)):B.isMatrix3?(L.__data[0]=B.elements[0],L.__data[1]=B.elements[1],L.__data[2]=B.elements[2],L.__data[3]=0,L.__data[4]=B.elements[3],L.__data[5]=B.elements[4],L.__data[6]=B.elements[5],L.__data[7]=0,L.__data[8]=B.elements[6],L.__data[9]=B.elements[7],L.__data[10]=B.elements[8],L.__data[11]=0):(B.toArray(L.__data,V),V+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,L.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,y,v,R){let b=_.value,C=y+"_"+v;if(R[C]===void 0)return typeof b=="number"||typeof b=="boolean"?R[C]=b:R[C]=b.clone(),!0;{let E=R[C];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return R[C]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function p(_){let y=_.uniforms,v=0,R=16;for(let C=0,E=y.length;C<E;C++){let w=Array.isArray(y[C])?y[C]:[y[C]];for(let M=0,L=w.length;M<L;M++){let H=w[M],F=Array.isArray(H.value)?H.value:[H.value];for(let V=0,k=F.length;V<k;V++){let B=F[V],J=x(B),O=v%R,$=O%J.boundary,he=O+$;v+=$,he!==0&&R-he<J.storage&&(v+=R-he),H.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=v,v+=J.storage}}}let b=v%R;return b>0&&(v+=R-b),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function m(){for(let _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:l,update:c,dispose:m}}var ba=class{constructor(e={}){let{canvas:t=Cg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hn,this.toneMapping=cs,this.toneMappingExposure=1;let v=this,R=!1,b=0,C=0,E=null,w=-1,M=null,L=new st,H=new st,F=null,V=new de(0),k=0,B=t.width,J=t.height,O=1,$=null,he=null,me=new st(0,0,B,J),ce=new st(0,0,B,J),Ee=!1,X=new gs,le=!1,K=!1,re=new $e,_e=new $e,Y=new A,Ae=new st,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function fe(){return E===null?O:1}let N=n;function be(T,z){return t.getContext(T,z)}try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Lu}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",Le,!1),N===null){let z="webgl2";if(N=be(z,T),N===null)throw be(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ue,ye,Me,Ue,ve,P,S,W,ne,ge,ie,Ie,Te,Pe,qe,ae,Q,Fe,He,ke,je,it,bt,D;function xe(){ue=new Q1(N),ue.init(),it=new Bg(N,ue),ye=new Y1(N,ue,e,it),Me=new Rw(N,ue),ye.reverseDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),Ue=new nM(N),ve=new mw,P=new Nw(N,ue,Me,ve,ye,it,Ue),S=new Z1(v),W=new J1(v),ne=new cy(N),bt=new X1(N,ne),ge=new eM(N,ne,Ue,bt),ie=new sM(N,ge,ne,Ue),He=new iM(N,ye,P),ae=new K1(ve),Ie=new pw(v,S,W,ue,ye,bt,ae),Te=new kw(v,ve),Pe=new xw,qe=new bw(ue),Fe=new W1(v,S,W,Me,ie,f,l),Q=new Tw(v,ie,ye),D=new zw(N,Ue,ye,Me),ke=new q1(N,ue,Ue),je=new tM(N,ue,Ue),Ue.programs=Ie.programs,v.capabilities=ye,v.extensions=ue,v.properties=ve,v.renderLists=Pe,v.shadowMap=Q,v.state=Me,v.info=Ue}xe();let te=new yd(v,N);this.xr=te,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=ue.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ue.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(T){T!==void 0&&(O=T,this.setSize(B,J,!1))},this.getSize=function(T){return T.set(B,J)},this.setSize=function(T,z,j=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=T,J=z,t.width=Math.floor(T*O),t.height=Math.floor(z*O),j===!0&&(t.style.width=T+"px",t.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(B*O,J*O).floor()},this.setDrawingBufferSize=function(T,z,j){B=T,J=z,O=j,t.width=Math.floor(T*j),t.height=Math.floor(z*j),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(me)},this.setViewport=function(T,z,j,Z){T.isVector4?me.set(T.x,T.y,T.z,T.w):me.set(T,z,j,Z),Me.viewport(L.copy(me).multiplyScalar(O).round())},this.getScissor=function(T){return T.copy(ce)},this.setScissor=function(T,z,j,Z){T.isVector4?ce.set(T.x,T.y,T.z,T.w):ce.set(T,z,j,Z),Me.scissor(H.copy(ce).multiplyScalar(O).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(T){Me.setScissorTest(Ee=T)},this.setOpaqueSort=function(T){$=T},this.setTransparentSort=function(T){he=T},this.getClearColor=function(T){return T.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(T=!0,z=!0,j=!0){let Z=0;if(T){let G=!1;if(E!==null){let Se=E.texture.format;G=Se===Bu||Se===Ou||Se===Xa}if(G){let Se=E.texture.type,Oe=Se===Xn||Se===ps||Se===uo||Se===Mr||Se===Uu||Se===Fu,Ge=Fe.getClearColor(),Xe=Fe.getClearAlpha(),Je=Ge.r,et=Ge.g,We=Ge.b;Oe?(p[0]=Je,p[1]=et,p[2]=We,p[3]=Xe,N.clearBufferuiv(N.COLOR,0,p)):(x[0]=Je,x[1]=et,x[2]=We,x[3]=Xe,N.clearBufferiv(N.COLOR,0,x))}else Z|=N.COLOR_BUFFER_BIT}z&&(Z|=N.DEPTH_BUFFER_BIT),j&&(Z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),Pe.dispose(),qe.dispose(),ve.dispose(),S.dispose(),W.dispose(),ie.dispose(),bt.dispose(),D.dispose(),Ie.dispose(),te.dispose(),te.removeEventListener("sessionstart",il),te.removeEventListener("sessionend",Si),Zn.stop()};function pe(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let T=Ue.autoReset,z=Q.enabled,j=Q.autoUpdate,Z=Q.needsUpdate,G=Q.type;xe(),Ue.autoReset=T,Q.enabled=z,Q.autoUpdate=j,Q.needsUpdate=Z,Q.type=G}function Le(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Qe(T){let z=T.target;z.removeEventListener("dispose",Qe),St(z)}function St(T){_n(T),ve.remove(T)}function _n(T){let z=ve.get(T).programs;z!==void 0&&(z.forEach(function(j){Ie.releaseProgram(j)}),T.isShaderMaterial&&Ie.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,j,Z,G,Se){z===null&&(z=Ce);let Oe=G.isMesh&&G.matrixWorld.determinant()<0,Ge=nn(T,z,j,Z,G);Me.setMaterial(Z,Oe);let Xe=j.index,Je=1;if(Z.wireframe===!0){if(Xe=ge.getWireframeAttribute(j),Xe===void 0)return;Je=2}let et=j.drawRange,We=j.attributes.position,vt=et.start*Je,Tt=(et.start+et.count)*Je;Se!==null&&(vt=Math.max(vt,Se.start*Je),Tt=Math.min(Tt,(Se.start+Se.count)*Je)),Xe!==null?(vt=Math.max(vt,0),Tt=Math.min(Tt,Xe.count)):We!=null&&(vt=Math.max(vt,0),Tt=Math.min(Tt,We.count));let Nt=Tt-vt;if(Nt<0||Nt===1/0)return;bt.setup(G,Z,Ge,j,Xe);let Ot,wt=ke;if(Xe!==null&&(Ot=ne.get(Xe),wt=je,wt.setIndex(Ot)),G.isMesh)Z.wireframe===!0?(Me.setLineWidth(Z.wireframeLinewidth*fe()),wt.setMode(N.LINES)):wt.setMode(N.TRIANGLES);else if(G.isLine){let Ve=Z.linewidth;Ve===void 0&&(Ve=1),Me.setLineWidth(Ve*fe()),G.isLineSegments?wt.setMode(N.LINES):G.isLineLoop?wt.setMode(N.LINE_LOOP):wt.setMode(N.LINE_STRIP)}else G.isPoints?wt.setMode(N.POINTS):G.isSprite&&wt.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)wt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))wt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ve=G._multiDrawStarts,sn=G._multiDrawCounts,mt=G._multiDrawCount,mn=Xe?ne.get(Xe).bytesPerElement:1,$n=ve.get(Z).currentProgram.getUniforms();for(let Mn=0;Mn<mt;Mn++)$n.setValue(N,"_gl_DrawID",Mn),wt.render(Ve[Mn]/mn,sn[Mn])}else if(G.isInstancedMesh)wt.renderInstances(vt,Nt,G.count);else if(j.isInstancedBufferGeometry){let Ve=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,sn=Math.min(j.instanceCount,Ve);wt.renderInstances(vt,Nt,sn)}else wt.render(vt,Nt)};function ht(T,z,j){T.transparent===!0&&T.side===Un&&T.forceSinglePass===!1?(T.side=Rn,T.needsUpdate=!0,$i(T,z,j),T.side=Ci,T.needsUpdate=!0,$i(T,z,j),T.side=Un):$i(T,z,j)}this.compile=function(T,z,j=null){j===null&&(j=T),m=qe.get(j),m.init(z),y.push(m),j.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),T!==j&&T.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();let Z=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let Se=G.material;if(Se)if(Array.isArray(Se))for(let Oe=0;Oe<Se.length;Oe++){let Ge=Se[Oe];ht(Ge,j,G),Z.add(Ge)}else ht(Se,j,G),Z.add(Se)}),y.pop(),m=null,Z},this.compileAsync=function(T,z,j=null){let Z=this.compile(T,z,j);return new Promise(G=>{function Se(){if(Z.forEach(function(Oe){ve.get(Oe).currentProgram.isReady()&&Z.delete(Oe)}),Z.size===0){G(T);return}setTimeout(Se,10)}ue.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let pn=null;function gi(T){pn&&pn(T)}function il(){Zn.stop()}function Si(){Zn.start()}let Zn=new Dg;Zn.setAnimationLoop(gi),typeof self!="undefined"&&Zn.setContext(self),this.setAnimationLoop=function(T){pn=T,te.setAnimationLoop(T),T===null?Zn.stop():Zn.start()},te.addEventListener("sessionstart",il),te.addEventListener("sessionend",Si),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(z),z=te.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,z,E),m=qe.get(T,y.length),m.init(z),y.push(m),_e.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),X.setFromProjectionMatrix(_e),K=this.localClippingEnabled,le=ae.init(this.clippingPlanes,K),g=Pe.get(T,_.length),g.init(),_.push(g),te.enabled===!0&&te.isPresenting===!0){let Se=v.xr.getDepthSensingMesh();Se!==null&&Li(Se,z,-1/0,v.sortObjects)}Li(T,z,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort($,he),ee=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,ee&&Fe.addToRenderList(g,T),this.info.render.frame++,le===!0&&ae.beginShadows();let j=m.state.shadowsArray;Q.render(j,T,z),le===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=g.opaque,G=g.transmissive;if(m.setupLights(),z.isArrayCamera){let Se=z.cameras;if(G.length>0)for(let Oe=0,Ge=Se.length;Oe<Ge;Oe++){let Xe=Se[Oe];Cs(Z,G,T,Xe)}ee&&Fe.render(T);for(let Oe=0,Ge=Se.length;Oe<Ge;Oe++){let Xe=Se[Oe];Bn(g,T,Xe,Xe.viewport)}}else G.length>0&&Cs(Z,G,T,z),ee&&Fe.render(T),Bn(g,T,z);E!==null&&(P.updateMultisampleRenderTarget(E),P.updateRenderTargetMipmap(E)),T.isScene===!0&&T.onAfterRender(v,T,z),bt.resetDefaultState(),w=-1,M=null,y.pop(),y.length>0?(m=y[y.length-1],le===!0&&ae.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Li(T,z,j,Z){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||X.intersectsSprite(T)){Z&&Ae.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_e);let Oe=ie.update(T),Ge=T.material;Ge.visible&&g.push(T,Oe,Ge,j,Ae.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||X.intersectsObject(T))){let Oe=ie.update(T),Ge=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ae.copy(T.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),Ae.copy(Oe.boundingSphere.center)),Ae.applyMatrix4(T.matrixWorld).applyMatrix4(_e)),Array.isArray(Ge)){let Xe=Oe.groups;for(let Je=0,et=Xe.length;Je<et;Je++){let We=Xe[Je],vt=Ge[We.materialIndex];vt&&vt.visible&&g.push(T,Oe,vt,j,Ae.z,We)}}else Ge.visible&&g.push(T,Oe,Ge,j,Ae.z,null)}}let Se=T.children;for(let Oe=0,Ge=Se.length;Oe<Ge;Oe++)Li(Se[Oe],z,j,Z)}function Bn(T,z,j,Z){let G=T.opaque,Se=T.transmissive,Oe=T.transparent;m.setupLightsView(j),le===!0&&ae.setGlobalState(v.clippingPlanes,j),Z&&Me.viewport(L.copy(Z)),G.length>0&&Zi(G,z,j),Se.length>0&&Zi(Se,z,j),Oe.length>0&&Zi(Oe,z,j),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Cs(T,z,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Z.id]===void 0&&(m.state.transmissionRenderTarget[Z.id]=new qn(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?Yi:Xn,minFilter:on,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let Se=m.state.transmissionRenderTarget[Z.id],Oe=Z.viewport||L;Se.setSize(Oe.z,Oe.w);let Ge=v.getRenderTarget();v.setRenderTarget(Se),v.getClearColor(V),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear(),ee&&Fe.render(j);let Xe=v.toneMapping;v.toneMapping=cs;let Je=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),m.setupLightsView(Z),le===!0&&ae.setGlobalState(v.clippingPlanes,Z),Zi(T,j,Z),P.updateMultisampleRenderTarget(Se),P.updateRenderTargetMipmap(Se),ue.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let We=0,vt=z.length;We<vt;We++){let Tt=z[We],Nt=Tt.object,Ot=Tt.geometry,wt=Tt.material,Ve=Tt.group;if(wt.side===Un&&Nt.layers.test(Z.layers)){let sn=wt.side;wt.side=Rn,wt.needsUpdate=!0,ri(Nt,j,Z,Ot,wt,Ve),wt.side=sn,wt.needsUpdate=!0,et=!0}}et===!0&&(P.updateMultisampleRenderTarget(Se),P.updateRenderTargetMipmap(Se))}v.setRenderTarget(Ge),v.setClearColor(V,k),Je!==void 0&&(Z.viewport=Je),v.toneMapping=Xe}function Zi(T,z,j){let Z=z.isScene===!0?z.overrideMaterial:null;for(let G=0,Se=T.length;G<Se;G++){let Oe=T[G],Ge=Oe.object,Xe=Oe.geometry,Je=Z===null?Oe.material:Z,et=Oe.group;Ge.layers.test(j.layers)&&ri(Ge,z,j,Xe,Je,et)}}function ri(T,z,j,Z,G,Se){T.onBeforeRender(v,z,j,Z,G,Se),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(v,z,j,Z,T,Se),G.transparent===!0&&G.side===Un&&G.forceSinglePass===!1?(G.side=Rn,G.needsUpdate=!0,v.renderBufferDirect(j,z,Z,G,T,Se),G.side=Ci,G.needsUpdate=!0,v.renderBufferDirect(j,z,Z,G,T,Se),G.side=Un):v.renderBufferDirect(j,z,Z,G,T,Se),T.onAfterRender(v,z,j,Z,G,Se)}function $i(T,z,j){z.isScene!==!0&&(z=Ce);let Z=ve.get(T),G=m.state.lights,Se=m.state.shadowsArray,Oe=G.state.version,Ge=Ie.getParameters(T,G.state,Se,z,j),Xe=Ie.getProgramCacheKey(Ge),Je=Z.programs;Z.environment=T.isMeshStandardMaterial?z.environment:null,Z.fog=z.fog,Z.envMap=(T.isMeshStandardMaterial?W:S).get(T.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Je===void 0&&(T.addEventListener("dispose",Qe),Je=new Map,Z.programs=Je);let et=Je.get(Xe);if(et!==void 0){if(Z.currentProgram===et&&Z.lightsStateVersion===Oe)return Uo(T,Ge),et}else Ge.uniforms=Ie.getUniforms(T),T.onBeforeCompile(Ge,v),et=Ie.acquireProgram(Ge,Xe),Je.set(Xe,et),Z.uniforms=Ge.uniforms;let We=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(We.clippingPlanes=ae.uniform),Uo(T,Ge),Z.needsLights=kt(T),Z.lightsStateVersion=Oe,Z.needsLights&&(We.ambientLightColor.value=G.state.ambient,We.lightProbe.value=G.state.probe,We.directionalLights.value=G.state.directional,We.directionalLightShadows.value=G.state.directionalShadow,We.spotLights.value=G.state.spot,We.spotLightShadows.value=G.state.spotShadow,We.rectAreaLights.value=G.state.rectArea,We.ltc_1.value=G.state.rectAreaLTC1,We.ltc_2.value=G.state.rectAreaLTC2,We.pointLights.value=G.state.point,We.pointLightShadows.value=G.state.pointShadow,We.hemisphereLights.value=G.state.hemi,We.directionalShadowMap.value=G.state.directionalShadowMap,We.directionalShadowMatrix.value=G.state.directionalShadowMatrix,We.spotShadowMap.value=G.state.spotShadowMap,We.spotLightMatrix.value=G.state.spotLightMatrix,We.spotLightMap.value=G.state.spotLightMap,We.pointShadowMap.value=G.state.pointShadowMap,We.pointShadowMatrix.value=G.state.pointShadowMatrix),Z.currentProgram=et,Z.uniformsList=null,et}function Is(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=co.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Uo(T,z){let j=ve.get(T);j.outputColorSpace=z.outputColorSpace,j.batching=z.batching,j.batchingColor=z.batchingColor,j.instancing=z.instancing,j.instancingColor=z.instancingColor,j.instancingMorph=z.instancingMorph,j.skinning=z.skinning,j.morphTargets=z.morphTargets,j.morphNormals=z.morphNormals,j.morphColors=z.morphColors,j.morphTargetsCount=z.morphTargetsCount,j.numClippingPlanes=z.numClippingPlanes,j.numIntersection=z.numClipIntersection,j.vertexAlphas=z.vertexAlphas,j.vertexTangents=z.vertexTangents,j.toneMapping=z.toneMapping}function nn(T,z,j,Z,G){z.isScene!==!0&&(z=Ce),P.resetTextureUnits();let Se=z.fog,Oe=Z.isMeshStandardMaterial?z.environment:null,Ge=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:vn,Xe=(Z.isMeshStandardMaterial?W:S).get(Z.envMap||Oe),Je=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,et=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),We=!!j.morphAttributes.position,vt=!!j.morphAttributes.normal,Tt=!!j.morphAttributes.color,Nt=cs;Z.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Nt=v.toneMapping);let Ot=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,wt=Ot!==void 0?Ot.length:0,Ve=ve.get(Z),sn=m.state.lights;if(le===!0&&(K===!0||T!==M)){let Tn=T===M&&Z.id===w;ae.setState(Z,T,Tn)}let mt=!1;Z.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==sn.state.version||Ve.outputColorSpace!==Ge||G.isBatchedMesh&&Ve.batching===!1||!G.isBatchedMesh&&Ve.batching===!0||G.isBatchedMesh&&Ve.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ve.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ve.instancing===!1||!G.isInstancedMesh&&Ve.instancing===!0||G.isSkinnedMesh&&Ve.skinning===!1||!G.isSkinnedMesh&&Ve.skinning===!0||G.isInstancedMesh&&Ve.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ve.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ve.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ve.instancingMorph===!1&&G.morphTexture!==null||Ve.envMap!==Xe||Z.fog===!0&&Ve.fog!==Se||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ae.numPlanes||Ve.numIntersection!==ae.numIntersection)||Ve.vertexAlphas!==Je||Ve.vertexTangents!==et||Ve.morphTargets!==We||Ve.morphNormals!==vt||Ve.morphColors!==Tt||Ve.toneMapping!==Nt||Ve.morphTargetsCount!==wt)&&(mt=!0):(mt=!0,Ve.__version=Z.version);let mn=Ve.currentProgram;mt===!0&&(mn=$i(Z,z,G));let $n=!1,Mn=!1,ji=!1,Ut=mn.getUniforms(),zn=Ve.uniforms;if(Me.useProgram(mn.program)&&($n=!0,Mn=!0,ji=!0),Z.id!==w&&(w=Z.id,Mn=!0),$n||M!==T){Me.buffers.depth.getReversed()?(re.copy(T.projectionMatrix),Gv(re),Wv(re),Ut.setValue(N,"projectionMatrix",re)):Ut.setValue(N,"projectionMatrix",T.projectionMatrix),Ut.setValue(N,"viewMatrix",T.matrixWorldInverse);let oi=Ut.map.cameraPosition;oi!==void 0&&oi.setValue(N,Y.setFromMatrixPosition(T.matrixWorld)),ye.logarithmicDepthBuffer&&Ut.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ut.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Mn=!0,ji=!0)}if(G.isSkinnedMesh){Ut.setOptional(N,G,"bindMatrix"),Ut.setOptional(N,G,"bindMatrixInverse");let Tn=G.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Ut.setValue(N,"boneTexture",Tn.boneTexture,P))}G.isBatchedMesh&&(Ut.setOptional(N,G,"batchingTexture"),Ut.setValue(N,"batchingTexture",G._matricesTexture,P),Ut.setOptional(N,G,"batchingIdTexture"),Ut.setValue(N,"batchingIdTexture",G._indirectTexture,P),Ut.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&Ut.setValue(N,"batchingColorTexture",G._colorsTexture,P));let Di=j.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&He.update(G,j,mn),(Mn||Ve.receiveShadow!==G.receiveShadow)&&(Ve.receiveShadow=G.receiveShadow,Ut.setValue(N,"receiveShadow",G.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(zn.envMap.value=Xe,zn.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&z.environment!==null&&(zn.envMapIntensity.value=z.environmentIntensity),Mn&&(Ut.setValue(N,"toneMappingExposure",v.toneMappingExposure),Ve.needsLights&&kn(zn,ji),Se&&Z.fog===!0&&Te.refreshFogUniforms(zn,Se),Te.refreshMaterialUniforms(zn,Z,O,J,m.state.transmissionRenderTarget[T.id]),co.upload(N,Is(Ve),zn,P)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(co.upload(N,Is(Ve),zn,P),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ut.setValue(N,"center",G.center),Ut.setValue(N,"modelViewMatrix",G.modelViewMatrix),Ut.setValue(N,"normalMatrix",G.normalMatrix),Ut.setValue(N,"modelMatrix",G.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Tn=Z.uniformsGroups;for(let oi=0,ln=Tn.length;oi<ln;oi++){let Fo=Tn[oi];D.update(Fo,mn),D.bind(Fo,mn)}}return mn}function kn(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function kt(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(T,z,j){ve.get(T.texture).__webglTexture=z,ve.get(T.depthTexture).__webglTexture=j;let Z=ve.get(T);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=j===void 0,Z.__autoAllocateDepthBuffer||ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,z){let j=ve.get(T);j.__webglFramebuffer=z,j.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,j=0){E=T,b=z,C=j;let Z=!0,G=null,Se=!1,Oe=!1;if(T){let Xe=ve.get(T);if(Xe.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(N.FRAMEBUFFER,null),Z=!1;else if(Xe.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(Xe.__hasExternalTextures)P.rebindTextures(T,ve.get(T.texture).__webglTexture,ve.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let We=T.depthTexture;if(Xe.__boundDepthTexture!==We){if(We!==null&&ve.has(We)&&(T.width!==We.image.width||T.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}let Je=T.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Oe=!0);let et=ve.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(et[z])?G=et[z][j]:G=et[z],Se=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?G=ve.get(T).__webglMultisampledFramebuffer:Array.isArray(et)?G=et[j]:G=et,L.copy(T.viewport),H.copy(T.scissor),F=T.scissorTest}else L.copy(me).multiplyScalar(O).floor(),H.copy(ce).multiplyScalar(O).floor(),F=Ee;if(Me.bindFramebuffer(N.FRAMEBUFFER,G)&&Z&&Me.drawBuffers(T,G),Me.viewport(L),Me.scissor(H),Me.setScissorTest(F),Se){let Xe=ve.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+z,Xe.__webglTexture,j)}else if(Oe){let Xe=ve.get(T.texture),Je=z||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Xe.__webglTexture,j||0,Je)}w=-1},this.readRenderTargetPixels=function(T,z,j,Z,G,Se,Oe){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=ve.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ge=Ge[Oe]),Ge){Me.bindFramebuffer(N.FRAMEBUFFER,Ge);try{let Xe=T.texture,Je=Xe.format,et=Xe.type;if(!ye.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ye.textureTypeReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-Z&&j>=0&&j<=T.height-G&&N.readPixels(z,j,Z,G,it.convert(Je),it.convert(et),Se)}finally{let Xe=E!==null?ve.get(E).__webglFramebuffer:null;Me.bindFramebuffer(N.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(T,z,j,Z,G,Se,Oe){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=ve.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ge=Ge[Oe]),Ge){let Xe=T.texture,Je=Xe.format,et=Xe.type;if(!ye.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ye.textureTypeReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=T.width-Z&&j>=0&&j<=T.height-G){Me.bindFramebuffer(N.FRAMEBUFFER,Ge);let We=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,We),N.bufferData(N.PIXEL_PACK_BUFFER,Se.byteLength,N.STREAM_READ),N.readPixels(z,j,Z,G,it.convert(Je),it.convert(et),0);let vt=E!==null?ve.get(E).__webglFramebuffer:null;Me.bindFramebuffer(N.FRAMEBUFFER,vt);let Tt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Vv(N,Tt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,We),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Se),N.deleteBuffer(We),N.deleteSync(Tt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,z=null,j=0){T.isTexture!==!0&&(Jo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,T=arguments[1]);let Z=Math.pow(2,-j),G=Math.floor(T.image.width*Z),Se=Math.floor(T.image.height*Z),Oe=z!==null?z.x:0,Ge=z!==null?z.y:0;P.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,j,0,0,Oe,Ge,G,Se),Me.unbindTexture()},this.copyTextureToTexture=function(T,z,j=null,Z=null,G=0){T.isTexture!==!0&&(Jo("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,T=arguments[1],z=arguments[2],G=arguments[3]||0,j=null);let Se,Oe,Ge,Xe,Je,et,We,vt,Tt,Nt=T.isCompressedTexture?T.mipmaps[G]:T.image;j!==null?(Se=j.max.x-j.min.x,Oe=j.max.y-j.min.y,Ge=j.isBox3?j.max.z-j.min.z:1,Xe=j.min.x,Je=j.min.y,et=j.isBox3?j.min.z:0):(Se=Nt.width,Oe=Nt.height,Ge=Nt.depth||1,Xe=0,Je=0,et=0),Z!==null?(We=Z.x,vt=Z.y,Tt=Z.z):(We=0,vt=0,Tt=0);let Ot=it.convert(z.format),wt=it.convert(z.type),Ve;z.isData3DTexture?(P.setTexture3D(z,0),Ve=N.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(P.setTexture2DArray(z,0),Ve=N.TEXTURE_2D_ARRAY):(P.setTexture2D(z,0),Ve=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,z.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,z.unpackAlignment);let sn=N.getParameter(N.UNPACK_ROW_LENGTH),mt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),mn=N.getParameter(N.UNPACK_SKIP_PIXELS),$n=N.getParameter(N.UNPACK_SKIP_ROWS),Mn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Nt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Nt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Xe),N.pixelStorei(N.UNPACK_SKIP_ROWS,Je),N.pixelStorei(N.UNPACK_SKIP_IMAGES,et);let ji=T.isDataArrayTexture||T.isData3DTexture,Ut=z.isDataArrayTexture||z.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let zn=ve.get(T),Di=ve.get(z),Tn=ve.get(zn.__renderTarget),oi=ve.get(Di.__renderTarget);Me.bindFramebuffer(N.READ_FRAMEBUFFER,Tn.__webglFramebuffer),Me.bindFramebuffer(N.DRAW_FRAMEBUFFER,oi.__webglFramebuffer);for(let ln=0;ln<Ge;ln++)ji&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ve.get(T).__webglTexture,G,et+ln),T.isDepthTexture?(Ut&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ve.get(z).__webglTexture,G,Tt+ln),N.blitFramebuffer(Xe,Je,Se,Oe,We,vt,Se,Oe,N.DEPTH_BUFFER_BIT,N.NEAREST)):Ut?N.copyTexSubImage3D(Ve,G,We,vt,Tt+ln,Xe,Je,Se,Oe):N.copyTexSubImage2D(Ve,G,We,vt,Tt+ln,Xe,Je,Se,Oe);Me.bindFramebuffer(N.READ_FRAMEBUFFER,null),Me.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ut?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(Ve,G,We,vt,Tt,Se,Oe,Ge,Ot,wt,Nt.data):z.isCompressedArrayTexture?N.compressedTexSubImage3D(Ve,G,We,vt,Tt,Se,Oe,Ge,Ot,Nt.data):N.texSubImage3D(Ve,G,We,vt,Tt,Se,Oe,Ge,Ot,wt,Nt):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,G,We,vt,Se,Oe,Ot,wt,Nt.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,G,We,vt,Nt.width,Nt.height,Ot,Nt.data):N.texSubImage2D(N.TEXTURE_2D,G,We,vt,Se,Oe,Ot,wt,Nt);N.pixelStorei(N.UNPACK_ROW_LENGTH,sn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,mt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,mn),N.pixelStorei(N.UNPACK_SKIP_ROWS,$n),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Mn),G===0&&z.generateMipmaps&&N.generateMipmap(Ve),Me.unbindTexture()},this.copyTextureToTexture3D=function(T,z,j=null,Z=null,G=0){return T.isTexture!==!0&&(Jo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,Z=arguments[1]||null,T=arguments[2],z=arguments[3],G=arguments[4]||0),Jo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,z,j,Z,G)},this.initRenderTarget=function(T){ve.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),Me.unbindTexture()},this.resetState=function(){b=0,C=0,E=null,Me.reset(),bt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}},zc=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new de(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Hc=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new de(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Hi=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},xs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fa,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Hn=new A,Vi=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix4(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyNormalMatrix(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.transformDirection(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=at(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=at(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Gn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=at(t,this.array),n=at(n,this.array),i=at(i,this.array),r=at(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ye(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ar=class extends en{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new de(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},eo,Wo=new A,to=new A,no=new A,io=new se,Xo=new se,kg=new $e,Rl=new A,qo=new A,Cl=new A,Km=new se,Fh=new se,Zm=new se,go=class extends yt{constructor(e=new Ar){if(super(),this.isSprite=!0,this.type="Sprite",eo===void 0){eo=new Ke;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xs(t,5);eo.setIndex([0,1,2,0,2,3]),eo.setAttribute("position",new Vi(n,3,0,!1)),eo.setAttribute("uv",new Vi(n,2,3,!1))}this.geometry=eo,this.material=e,this.center=new se(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),to.setFromMatrixScale(this.matrixWorld),kg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),no.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&to.multiplyScalar(-no.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Il(Rl.set(-.5,-.5,0),no,o,to,i,r),Il(qo.set(.5,-.5,0),no,o,to,i,r),Il(Cl.set(.5,.5,0),no,o,to,i,r),Km.set(0,0),Fh.set(1,0),Zm.set(1,1);let a=e.ray.intersectTriangle(Rl,qo,Cl,!1,Wo);if(a===null&&(Il(qo.set(-.5,.5,0),no,o,to,i,r),Fh.set(0,1),a=e.ray.intersectTriangle(Rl,Cl,qo,!1,Wo),a===null))return;let l=e.ray.origin.distanceTo(Wo);l<e.near||l>e.far||t.push({distance:l,point:Wo.clone(),uv:Ui.getInterpolation(Wo,Rl,qo,Cl,Km,Fh,Zm,new se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Il(s,e,t,n,i,r){io.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Xo.x=r*io.x-i*io.y,Xo.y=i*io.x+r*io.y):Xo.copy(io),s.copy(e),s.x+=Xo.x,s.y+=Xo.y,s.applyMatrix4(kg)}var Pl=new A,$m=new A,Vc=class extends yt{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Pl.setFromMatrixPosition(this.matrixWorld);let i=e.ray.origin.distanceTo(Pl);this.getObjectForDistance(i).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Pl.setFromMatrixPosition(e.matrixWorld),$m.setFromMatrixPosition(this.matrixWorld);let n=Pl.distanceTo($m)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let o=t[i].distance;if(t[i].object.visible&&(o-=o*t[i].hysteresis),n>=o)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let o=n[i];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}},jm=new A,Jm=new st,Qm=new st,Hw=new A,e0=new $e,Ll=new A,Oh=new fn,t0=new $e,Bh=new Bi,xo=class extends lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ed,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ll),this.boundingBox.expandByPoint(Ll)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ll),this.boundingSphere.expandByPoint(Ll)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oh.copy(this.boundingSphere),Oh.applyMatrix4(i),e.ray.intersectsSphere(Oh)!==!1&&(t0.copy(i).invert(),Bh.copy(e.ray).applyMatrix4(t0),!(this.boundingBox!==null&&Bh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Bh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new st,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ed?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Jm.fromBufferAttribute(i.attributes.skinIndex,e),Qm.fromBufferAttribute(i.attributes.skinWeight,e),jm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Qm.getComponent(r);if(o!==0){let a=Jm.getComponent(r);e0.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Hw.copy(jm).applyMatrix4(e0),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Rr=class extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Wt=class extends Kt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Yt,u=Yt,h,d){super(null,o,a,l,c,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},n0=new $e,Vw=new $e,vo=class s{constructor(e=[],t=[]){this.uuid=ci(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Vw;n0.multiplyMatrices(a,t[r]),n0.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Wt(t,e,e,Jt,ei);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Rr),this.bones.push(o),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},hi=class extends Ye{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},so=new $e,i0=new $e,Dl=[],s0=new Gt,Gw=new $e,Yo=new lt,Ko=new fn,yo=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Gw)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,so),s0.copy(e.boundingBox).applyMatrix4(so),this.boundingBox.union(s0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,so),Ko.copy(e.boundingSphere).applyMatrix4(so),this.boundingSphere.union(Ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Yo.geometry=this.geometry,Yo.material=this.material,Yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ko.copy(this.boundingSphere),Ko.applyMatrix4(n),e.ray.intersectsSphere(Ko)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,so),i0.multiplyMatrices(n,so),Yo.matrixWorld=i0,Yo.raycast(e,Dl);for(let o=0,a=Dl.length;o<a;o++){let l=Dl[o];l.instanceId=r,l.object=this,t.push(l)}Dl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wt(new Float32Array(i*this.count),i,this.count,Mi,ei));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};function kh(s,e){return s-e}function Ww(s,e){return s.z-e.z}function Xw(s,e){return e.z-s.z}var _d=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},Jn=new $e,qw=new de(1,1,1),zh=new gs,Nl=new Gt,ir=new fn,Zo=new A,r0=new A,Yw=new A,Hh=new _d,Nn=new lt,Ul=[];function Kw(s,e,t=0){let n=e.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==e.array.constructor){let i=s.count;for(let r=0;r<i;r++)for(let o=0;o<n;o++)e.setComponent(r+t,o,s.getComponent(r,o))}else e.array.set(s.array,t*n);e.needsUpdate=!0}function sr(s,e){if(s.constructor!==e.constructor){let t=Math.min(s.length,e.length);for(let n=0;n<t;n++)e[n]=s[n]}else{let t=Math.min(s.length,e.length);e.set(new s.constructor(s.buffer,0,t))}}var Gc=class extends lt{get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}constructor(e,t,n=t*2,i){super(new Ke,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new Wt(t,e,e,Jt,ei);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new Wt(t,e,e,Xa,ps);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new Wt(t,e,e,Jt,ei);n.colorSpace=ft.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let o=e.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,u=new a.constructor(n*l),h=new Ye(u,l,c);t.setAttribute(r,h)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new Ye(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gt);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Jn),this.getBoundingBoxAt(r,Nl).applyMatrix4(Jn),e.union(Nl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Jn),this.getBoundingSphereAt(r,ir).applyMatrix4(Jn),e.union(ir)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},i=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(kh),i=this._availableInstanceIds.shift(),this._instanceInfo[i]=n):(i=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Jn.identity().toArray(r.image.data,i*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(qw.toArray(o.image.data,i*4),o.needsUpdate=!0),this._visibilityChanged=!0,i}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?o.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(kh),l=this._availableGeometryIds.shift(),r[l]=i):(l=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(l,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(i&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let u in n.attributes){let h=t.getAttribute(u),d=n.getAttribute(u);Kw(h,d,l);let f=h.itemSize;for(let p=h.count,x=c;p<x;p++){let g=l+p;for(let m=0;m<f;m++)d.setComponent(g,m,0)}d.needsUpdate=!0,d.addUpdateRange(l*f,c*f)}if(i){let u=a.indexStart,h=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let d=0;d<o.count;d++)r.setX(u+d,l+o.getX(d));for(let d=o.count,f=h;d<f;d++)r.setX(u+d,l);r.needsUpdate=!0,r.addUpdateRange(u,a.reservedIndexCount)}return a.start=i?a.indexStart:a.vertexStart,a.count=i?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){let t=this._instanceInfo;return e>=t.length||t[e].active===!1?this:(t[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this)}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let l=i[o],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:u,vertexStart:h,reservedIndexCount:d}=c,f=r.index,p=f.array,x=e-h;for(let g=u;g<u+d;g++)p[g]=p[g]+x;f.array.copyWithin(t,u,u+d),f.addUpdateRange(t,d),c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:u,reservedVertexCount:h}=c,d=r.attributes;for(let f in d){let p=d[f],{array:x,itemSize:g}=p;x.copyWithin(e*g,u*g,(u+h)*g),p.addUpdateRange(e*g,h*g)}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart,this._nextIndexStart=r.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let r=new Gt,o=n.index,a=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let u=l;o&&(u=o.getX(u)),r.expandByPoint(Zo.fromBufferAttribute(a,u))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let r=new fn;this.getBoundingBoxAt(e,Nl),Nl.getCenter(r.center);let o=n.index,a=n.attributes.position,l=0;for(let c=i.start,u=i.start+i.count;c<u;c++){let h=c;o&&(h=o.getX(h)),Zo.fromBufferAttribute(a,h),l=Math.max(l,r.center.distanceToSquared(Zo))}r.radius=Math.sqrt(l),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){let n=this._instanceInfo,i=this._matricesTexture,r=this._matricesTexture.image.data;return e>=n.length||n[e].active===!1?this:(t.toArray(r,e*16),i.needsUpdate=!0,this)}getMatrixAt(e,t){let n=this._instanceInfo,i=this._matricesTexture.image.data;return e>=n.length||n[e].active===!1?null:t.fromArray(i,e*16)}setColorAt(e,t){this._colorsTexture===null&&this._initColorsTexture();let n=this._colorsTexture,i=this._colorsTexture.image.data,r=this._instanceInfo;return e>=r.length||r[e].active===!1?this:(t.toArray(i,e*4),n.needsUpdate=!0,this)}getColorAt(e,t){let n=this._colorsTexture.image.data,i=this._instanceInfo;return e>=i.length||i[e].active===!1?null:t.fromArray(n,e*4)}setVisibleAt(e,t){let n=this._instanceInfo;return e>=n.length||n[e].active===!1||n[e].visible===t?this:(n[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){let t=this._instanceInfo;return e>=t.length||t[e].active===!1?!1:t[e].visible}setGeometryIdAt(e,t){let n=this._instanceInfo,i=this._geometryInfo;return e>=n.length||n[e].active===!1||t>=i.length||i[t].active===!1?null:(n[e].geometryIndex=t,this)}getGeometryIdAt(e){let t=this._instanceInfo;return e>=t.length||t[e].active===!1?-1:t[e].geometryIndex}getGeometryRangeAt(e,t={}){if(e<0||e>=this._geometryCount)return null;let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(kh);t[t.length-1]===n.length;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),r=new Int32Array(e);sr(this._multiDrawCounts,i),sr(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;o.dispose(),this._initIndirectTexture(),sr(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),sr(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),sr(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ke,this._initializeGeometry(r));let o=this.geometry;r.index&&sr(r.index.array,o.index.array);for(let a in r.attributes)sr(r.attributes[a].array,o.attributes[a].array)}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,o=this.geometry;Nn.material=this.material,Nn.geometry.index=o.index,Nn.geometry.attributes=o.attributes,Nn.geometry.boundingBox===null&&(Nn.geometry.boundingBox=new Gt),Nn.geometry.boundingSphere===null&&(Nn.geometry.boundingSphere=new fn);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,u=i[c];Nn.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,Nn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Nn.geometry.boundingBox),this.getBoundingSphereAt(c,Nn.geometry.boundingSphere),Nn.raycast(e,Ul);for(let h=0,d=Ul.length;h<d;h++){let f=Ul[h];f.object=this,f.batchId=a,t.push(f)}Ul.length=0}Nn.material=null,Nn.geometry.index=null,Nn.geometry.attributes={},Nn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._geometryCount=e._geometryCount,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(e,t,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=i.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,u=this._multiDrawCounts,h=this._geometryInfo,d=this.perObjectFrustumCulled,f=this._indirectTexture,p=f.image.data;d&&(Jn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),zh.setFromProjectionMatrix(Jn,e.coordinateSystem));let x=0;if(this.sortObjects){Jn.copy(this.matrixWorld).invert(),Zo.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Jn),r0.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(Jn);for(let _=0,y=l.length;_<y;_++)if(l[_].visible&&l[_].active){let v=l[_].geometryIndex;this.getMatrixAt(_,Jn),this.getBoundingSphereAt(v,ir).applyMatrix4(Jn);let R=!1;if(d&&(R=!zh.intersectsSphere(ir)),!R){let b=h[v],C=Yw.subVectors(ir.center,Zo).dot(r0);Hh.push(b.start,b.count,C,_)}}let g=Hh.list,m=this.customSort;m===null?g.sort(r.transparent?Xw:Ww):m.call(this,g,n);for(let _=0,y=g.length;_<y;_++){let v=g[_];c[x]=v.start*a,u[x]=v.count,p[x]=v.index,x++}Hh.reset()}else for(let g=0,m=l.length;g<m;g++)if(l[g].visible&&l[g].active){let _=l[g].geometryIndex,y=!1;if(d&&(this.getMatrixAt(g,Jn),this.getBoundingSphereAt(_,ir).applyMatrix4(Jn),y=!zh.intersectsSphere(ir)),!y){let v=h[_];c[x]=v.start*a,u[x]=v.count,p[x]=g,x++}}f.needsUpdate=!0,this._multiDrawCount=x,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,r,o){this.onBeforeRender(e,null,i,r,o)}},zt=class extends en{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new de(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wc=new A,Xc=new A,o0=new $e,$o=new Bi,Fl=new fn,Vh=new A,a0=new A,Sn=class extends yt{constructor(e=new Ke,t=new zt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Wc.fromBufferAttribute(t,i-1),Xc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Wc.distanceTo(Xc);e.setAttribute("lineDistance",new Be(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fl.copy(n.boundingSphere),Fl.applyMatrix4(i),Fl.radius+=r,e.ray.intersectsSphere(Fl)===!1)return;o0.copy(i).invert(),$o.copy(e.ray).applyMatrix4(o0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){let m=u.getX(x),_=u.getX(x+1),y=Ol(this,e,$o,l,m,_);y&&t.push(y)}if(this.isLineLoop){let x=u.getX(p-1),g=u.getX(f),m=Ol(this,e,$o,l,x,g);m&&t.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=c){let m=Ol(this,e,$o,l,x,x+1);m&&t.push(m)}if(this.isLineLoop){let x=Ol(this,e,$o,l,p-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ol(s,e,t,n,i,r){let o=s.geometry.attributes.position;if(Wc.fromBufferAttribute(o,i),Xc.fromBufferAttribute(o,r),t.distanceSqToSegment(Wc,Xc,Vh,a0)>n)return;Vh.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Vh);if(!(l<e.near||l>e.far))return{distance:l,point:a0.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}var l0=new A,c0=new A,On=class extends Sn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)l0.fromBufferAttribute(t,i),c0.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+l0.distanceTo(c0);e.setAttribute("lineDistance",new Be(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},_o=class extends Sn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},vs=class extends en{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new de(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},u0=new $e,Md=new Bi,Bl=new fn,kl=new A,Yn=class extends yt{constructor(e=new Ke,t=new vs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bl.copy(n.boundingSphere),Bl.applyMatrix4(i),Bl.radius+=r,e.ray.intersectsSphere(Bl)===!1)return;u0.copy(i).invert(),Md.copy(e.ray).applyMatrix4(u0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let g=c.getX(p);kl.fromBufferAttribute(h,g),h0(kl,g,l,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,x=f;p<x;p++)kl.fromBufferAttribute(h,p),h0(kl,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function h0(s,e,t,n,i,r,o){let a=Md.distanceSqToPoint(s);if(a<t){let l=new A;Md.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var wd=class extends Kt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isVideoTexture=!0,this.minFilter=o!==void 0?o:xt,this.magFilter=r!==void 0?r:xt,this.generateMipmaps=!1;let u=this;function h(){u.needsUpdate=!0,e.requestVideoFrameCallback(h)}"requestVideoFrameCallback"in e&&e.requestVideoFrameCallback(h)}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}},bd=class extends Kt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Yt,this.minFilter=Yt,this.generateMipmaps=!1,this.needsUpdate=!0}},Mo=class extends Kt{constructor(e,t,n,i,r,o,a,l,c,u,h,d){super(null,o,a,l,c,u,i,r,h,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Sd=class extends Mo{constructor(e,t,n,i,r,o){super(e,t,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=dn,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ed=class extends Mo{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,fs),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Cr=class extends Kt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new se:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new A,i=[],r=[],o=[],a=new A,l=new $e;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(jt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(jt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},wo=class extends di{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new se){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qc=class extends wo{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Df(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var zl=new A,Gh=new Df,Wh=new Df,Xh=new Df,Yc=class extends di{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new A){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(zl.subVectors(i[0],i[1]).add(i[0]),c=zl);let h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(zl.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=zl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Gh.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,x,g),Wh.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,x,g),Xh.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,x,g)}else this.curveType==="catmullrom"&&(Gh.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Wh.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Xh.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Gh.calc(l),Wh.calc(l),Xh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new A().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function d0(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function Zw(s,e){let t=1-s;return t*t*e}function $w(s,e){return 2*(1-s)*s*e}function jw(s,e){return s*s*e}function la(s,e,t,n){return Zw(s,e)+$w(s,t)+jw(s,n)}function Jw(s,e){let t=1-s;return t*t*t*e}function Qw(s,e){let t=1-s;return 3*t*t*s*e}function eb(s,e){return 3*(1-s)*s*s*e}function tb(s,e){return s*s*s*e}function ca(s,e,t,n,i){return Jw(s,e)+Qw(s,t)+eb(s,n)+tb(s,i)}var Sa=class extends di{constructor(e=new se,t=new se,n=new se,i=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new se){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ca(e,i.x,r.x,o.x,a.x),ca(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kc=class extends di{constructor(e=new A,t=new A,n=new A,i=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new A){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ca(e,i.x,r.x,o.x,a.x),ca(e,i.y,r.y,o.y,a.y),ca(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ea=class extends di{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zc=class extends di{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends di{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(la(e,i.x,r.x,o.x),la(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends di{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(la(e,i.x,r.x,o.x),la(e,i.y,r.y,o.y),la(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(d0(a,l.x,c.x,u.x,h.x),d0(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new se().fromArray(i))}return this}},$c=Object.freeze({__proto__:null,ArcCurve:qc,CatmullRomCurve3:Yc,CubicBezierCurve:Sa,CubicBezierCurve3:Kc,EllipseCurve:wo,LineCurve:Ea,LineCurve3:Zc,QuadraticBezierCurve:Ta,QuadraticBezierCurve3:Aa,SplineCurve:Ra}),jc=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $c[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new $c[i.type]().fromJSON(i))}return this}},Ir=class extends jc{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ea(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Ta(this.currentPoint.clone(),new se(e,t),new se(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Sa(this.currentPoint.clone(),new se(e,t),new se(n,i),new se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ra(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new wo(e,t,n,i,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ca=class s extends Ke{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=jt(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new A,d=new se,f=new A,p=new A,x=new A,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let _=0;_<=t;_++){let y=n+_*u*i,v=Math.sin(y),R=Math.cos(y);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*v,h.y=e[b].y,h.z=e[b].x*R,o.push(h.x,h.y,h.z),d.x=_/t,d.y=b/(e.length-1),a.push(d.x,d.y);let C=l[3*b+0]*v,E=l[3*b+1],w=l[3*b+0]*R;c.push(C,E,w)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let v=y+_*e.length,R=v,b=v+e.length,C=v+e.length+1,E=v+1;r.push(R,b,E),r.push(C,E,b)}this.setIndex(r),this.setAttribute("position",new Be(o,3)),this.setAttribute("uv",new Be(a,2)),this.setAttribute("normal",new Be(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Jc=class s extends Ca{constructor(e=1,t=1,n=4,i=8){let r=new Ir;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new s(e.radius,e.length,e.capSegments,e.radialSegments)}},Qc=class s extends Ke{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new A,u=new se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(a,3)),this.setAttribute("uv",new Be(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bo=class s extends Ke{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,x=[],g=n/2,m=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Be(h,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(f,2));function _(){let v=new A,R=new A,b=0,C=(t-e)/n;for(let E=0;E<=r;E++){let w=[],M=E/r,L=M*(t-e)+e;for(let H=0;H<=i;H++){let F=H/i,V=F*l+a,k=Math.sin(V),B=Math.cos(V);R.x=L*k,R.y=-M*n+g,R.z=L*B,h.push(R.x,R.y,R.z),v.set(k,C,B).normalize(),d.push(v.x,v.y,v.z),f.push(F,1-M),w.push(p++)}x.push(w)}for(let E=0;E<i;E++)for(let w=0;w<r;w++){let M=x[w][E],L=x[w+1][E],H=x[w+1][E+1],F=x[w][E+1];(e>0||w!==0)&&(u.push(M,L,F),b+=3),(t>0||w!==r-1)&&(u.push(L,H,F),b+=3)}c.addGroup(m,b,0),m+=b}function y(v){let R=p,b=new se,C=new A,E=0,w=v===!0?e:t,M=v===!0?1:-1;for(let H=1;H<=i;H++)h.push(0,g*M,0),d.push(0,M,0),f.push(.5,.5),p++;let L=p;for(let H=0;H<=i;H++){let V=H/i*l+a,k=Math.cos(V),B=Math.sin(V);C.x=w*B,C.y=g*M,C.z=w*k,h.push(C.x,C.y,C.z),d.push(0,M,0),b.x=k*.5+.5,b.y=B*.5*M+.5,f.push(b.x,b.y),p++}for(let H=0;H<i;H++){let F=R+H,V=L+H;v===!0?u.push(V,V+1,F):u.push(V+1,V,F),E+=3}c.addGroup(m,E,v===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},eu=class s extends bo{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Gs=class s extends Ke{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),u(),this.setAttribute("position",new Be(r,3)),this.setAttribute("normal",new Be(r.slice(),3)),this.setAttribute("uv",new Be(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new A,v=new A,R=new A;for(let b=0;b<t.length;b+=3)f(t[b+0],y),f(t[b+1],v),f(t[b+2],R),l(y,v,R,_)}function l(_,y,v,R){let b=R+1,C=[];for(let E=0;E<=b;E++){C[E]=[];let w=_.clone().lerp(v,E/b),M=y.clone().lerp(v,E/b),L=b-E;for(let H=0;H<=L;H++)H===0&&E===b?C[E][H]=w:C[E][H]=w.clone().lerp(M,H/L)}for(let E=0;E<b;E++)for(let w=0;w<2*(b-E)-1;w++){let M=Math.floor(w/2);w%2===0?(d(C[E][M+1]),d(C[E+1][M]),d(C[E][M])):(d(C[E][M+1]),d(C[E+1][M+1]),d(C[E+1][M]))}}function c(_){let y=new A;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(_),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function u(){let _=new A;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let v=g(_)/2/Math.PI+.5,R=m(_)/Math.PI+.5;o.push(v,1-R)}p(),h()}function h(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],R=o[_+4],b=Math.max(y,v,R),C=Math.min(y,v,R);b>.9&&C<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),R<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,y){let v=_*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function p(){let _=new A,y=new A,v=new A,R=new A,b=new se,C=new se,E=new se;for(let w=0,M=0;w<r.length;w+=9,M+=6){_.set(r[w+0],r[w+1],r[w+2]),y.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),b.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),E.set(o[M+4],o[M+5]),R.copy(_).add(y).add(v).divideScalar(3);let L=g(R);x(b,M+0,_,L),x(C,M+2,y,L),x(E,M+4,v,L)}}function x(_,y,v,R){R<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=R/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},tu=class s extends Gs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Hl=new A,Vl=new A,qh=new A,Gl=new Ui,nu=class extends Ke{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(vr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),d={},f=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:x,b:g,c:m}=Gl;if(x.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),Gl.getNormal(qh),h[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,h[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,h[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let _=0;_<3;_++){let y=(_+1)%3,v=h[_],R=h[y],b=Gl[u[_]],C=Gl[u[y]],E=`${v}_${R}`,w=`${R}_${v}`;w in d&&d[w]?(qh.dot(d[w].normal)<=r&&(f.push(b.x,b.y,b.z),f.push(C.x,C.y,C.z)),d[w]=null):E in d||(d[E]={index0:c[_],index1:c[y],normal:qh.clone()})}}for(let p in d)if(d[p]){let{index0:x,index1:g}=d[p];Hl.fromBufferAttribute(a,x),Vl.fromBufferAttribute(a,g),f.push(Hl.x,Hl.y,Hl.z),f.push(Vl.x,Vl.y,Vl.z)}this.setAttribute("position",new Be(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ds=class extends Ir{constructor(e){super(e),this.uuid=ci(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ir().fromJSON(i))}return this}},nb={triangulate:function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=zg(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,h,d,f;if(n&&(r=ab(s,e,r,t)),s.length>80*t){a=c=s[0],l=u=s[1];for(let p=t;p<i;p+=t)h=s[p],d=s[p+1],h<a&&(a=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-a,u-l),f=f!==0?32767/f:0}return Ia(r,o,t,a,l,f,0),o}};function zg(s,e,t,n,i){let r,o;if(i===vb(s,e,t,n)>0)for(r=e;r<t;r+=n)o=f0(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=f0(r,s[r],s[r+1],o);return o&&Vu(o,o.next)&&(La(o),o=o.next),o}function Pr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Vu(t,t.next)||Xt(t.prev,t,t.next)===0)){if(La(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ia(s,e,t,n,i,r,o){if(!s)return;!o&&r&&db(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?sb(s,n,i,r):ib(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),La(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=rb(Pr(s),e,t),Ia(s,e,t,n,i,r,2)):o===2&&ob(s,e,t,n,i,r):Ia(Pr(s),e,t,n,i,r,1);break}}}function ib(s){let e=s.prev,t=s,n=s.next;if(Xt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=i<r?i<o?i:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&ao(i,a,r,l,o,c,p.x,p.y)&&Xt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function sb(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Xt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,h=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,p=u<h?u<d?u:d:h<d?h:d,x=a>l?a>c?a:c:l>c?l:c,g=u>h?u>d?u:d:h>d?h:d,m=Td(f,p,e,t,n),_=Td(x,g,e,t,n),y=s.prevZ,v=s.nextZ;for(;y&&y.z>=m&&v&&v.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&ao(a,u,l,h,c,d,y.x,y.y)&&Xt(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&ao(a,u,l,h,c,d,v.x,v.y)&&Xt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==i&&y!==o&&ao(a,u,l,h,c,d,y.x,y.y)&&Xt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==i&&v!==o&&ao(a,u,l,h,c,d,v.x,v.y)&&Xt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function rb(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!Vu(i,r)&&Hg(i,n,n.next,r)&&Pa(i,r)&&Pa(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),La(n),La(n.next),n=s=r),n=n.next}while(n!==s);return Pr(n)}function ob(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&mb(o,a)){let l=Vg(o,a);o=Pr(o,o.next),l=Pr(l,l.next),Ia(o,e,t,n,i,r,0),Ia(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function ab(s,e,t,n){let i=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=zg(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(pb(c));for(i.sort(lb),r=0;r<i.length;r++)t=cb(i[r],t);return t}function lb(s,e){return s.x-e.x}function cb(s,e){let t=ub(s,e);if(!t)return e;let n=Vg(t,s);return Pr(n,n.next),Pr(t,t.next)}function ub(s,e){let t=e,n=-1/0,i,r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,l=i.x,c=i.y,u=1/0,h;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&ao(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),Pa(t,s)&&(h<u||h===u&&(t.x>i.x||t.x===i.x&&hb(i,t)))&&(i=t,u=h)),t=t.next;while(t!==a);return i}function hb(s,e){return Xt(s.prev,s,e.prev)<0&&Xt(e.next,s,s.next)<0}function db(s,e,t,n){let i=s;do i.z===0&&(i.z=Td(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,fb(i)}function fb(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function Td(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function pb(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function ao(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function mb(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!gb(s,e)&&(Pa(s,e)&&Pa(e,s)&&xb(s,e)&&(Xt(s.prev,s,e.prev)||Xt(s,e.prev,e))||Vu(s,e)&&Xt(s.prev,s,s.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Vu(s,e){return s.x===e.x&&s.y===e.y}function Hg(s,e,t,n){let i=Xl(Xt(s,e,t)),r=Xl(Xt(s,e,n)),o=Xl(Xt(t,n,s)),a=Xl(Xt(t,n,e));return!!(i!==r&&o!==a||i===0&&Wl(s,t,e)||r===0&&Wl(s,n,e)||o===0&&Wl(t,s,n)||a===0&&Wl(t,e,n))}function Wl(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Xl(s){return s>0?1:s<0?-1:0}function gb(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Hg(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Pa(s,e){return Xt(s.prev,s,s.next)<0?Xt(s,e,s.next)>=0&&Xt(s,s.prev,e)>=0:Xt(s,e,s.prev)<0||Xt(s,s.next,e)<0}function xb(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Vg(s,e){let t=new Ad(s.i,s.x,s.y),n=new Ad(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function f0(s,e,t,n){let i=new Ad(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function La(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ad(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function vb(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Oi=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];p0(e),m0(n,e);let o=e.length;t.forEach(p0);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,m0(n,t[l]);let a=nb.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function p0(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function m0(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var iu=class s extends Ke{constructor(e=new ds([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Be(i,3)),this.setAttribute("uv",new Be(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:yb,y,v=!1,R,b,C,E;m&&(y=m.getSpacedPoints(u),v=!0,d=!1,R=m.computeFrenetFrames(u,!1),b=new A,C=new A,E=new A),d||(g=0,f=0,p=0,x=0);let w=a.extractPoints(c),M=w.shape,L=w.holes;if(!Oi.isClockWise(M)){M=M.reverse();for(let ee=0,fe=L.length;ee<fe;ee++){let N=L[ee];Oi.isClockWise(N)&&(L[ee]=N.reverse())}}let F=Oi.triangulateShape(M,L),V=M;for(let ee=0,fe=L.length;ee<fe;ee++){let N=L[ee];M=M.concat(N)}function k(ee,fe,N){return fe||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(fe,N)}let B=M.length,J=F.length;function O(ee,fe,N){let be,ue,ye,Me=ee.x-fe.x,Ue=ee.y-fe.y,ve=N.x-ee.x,P=N.y-ee.y,S=Me*Me+Ue*Ue,W=Me*P-Ue*ve;if(Math.abs(W)>Number.EPSILON){let ne=Math.sqrt(S),ge=Math.sqrt(ve*ve+P*P),ie=fe.x-Ue/ne,Ie=fe.y+Me/ne,Te=N.x-P/ge,Pe=N.y+ve/ge,qe=((Te-ie)*P-(Pe-Ie)*ve)/(Me*P-Ue*ve);be=ie+Me*qe-ee.x,ue=Ie+Ue*qe-ee.y;let ae=be*be+ue*ue;if(ae<=2)return new se(be,ue);ye=Math.sqrt(ae/2)}else{let ne=!1;Me>Number.EPSILON?ve>Number.EPSILON&&(ne=!0):Me<-Number.EPSILON?ve<-Number.EPSILON&&(ne=!0):Math.sign(Ue)===Math.sign(P)&&(ne=!0),ne?(be=-Ue,ue=Me,ye=Math.sqrt(S)):(be=Me,ue=Ue,ye=Math.sqrt(S/2))}return new se(be/ye,ue/ye)}let $=[];for(let ee=0,fe=V.length,N=fe-1,be=ee+1;ee<fe;ee++,N++,be++)N===fe&&(N=0),be===fe&&(be=0),$[ee]=O(V[ee],V[N],V[be]);let he=[],me,ce=$.concat();for(let ee=0,fe=L.length;ee<fe;ee++){let N=L[ee];me=[];for(let be=0,ue=N.length,ye=ue-1,Me=be+1;be<ue;be++,ye++,Me++)ye===ue&&(ye=0),Me===ue&&(Me=0),me[be]=O(N[be],N[ye],N[Me]);he.push(me),ce=ce.concat(me)}for(let ee=0;ee<g;ee++){let fe=ee/g,N=f*Math.cos(fe*Math.PI/2),be=p*Math.sin(fe*Math.PI/2)+x;for(let ue=0,ye=V.length;ue<ye;ue++){let Me=k(V[ue],$[ue],be);re(Me.x,Me.y,-N)}for(let ue=0,ye=L.length;ue<ye;ue++){let Me=L[ue];me=he[ue];for(let Ue=0,ve=Me.length;Ue<ve;Ue++){let P=k(Me[Ue],me[Ue],be);re(P.x,P.y,-N)}}}let Ee=p+x;for(let ee=0;ee<B;ee++){let fe=d?k(M[ee],ce[ee],Ee):M[ee];v?(C.copy(R.normals[0]).multiplyScalar(fe.x),b.copy(R.binormals[0]).multiplyScalar(fe.y),E.copy(y[0]).add(C).add(b),re(E.x,E.y,E.z)):re(fe.x,fe.y,0)}for(let ee=1;ee<=u;ee++)for(let fe=0;fe<B;fe++){let N=d?k(M[fe],ce[fe],Ee):M[fe];v?(C.copy(R.normals[ee]).multiplyScalar(N.x),b.copy(R.binormals[ee]).multiplyScalar(N.y),E.copy(y[ee]).add(C).add(b),re(E.x,E.y,E.z)):re(N.x,N.y,h/u*ee)}for(let ee=g-1;ee>=0;ee--){let fe=ee/g,N=f*Math.cos(fe*Math.PI/2),be=p*Math.sin(fe*Math.PI/2)+x;for(let ue=0,ye=V.length;ue<ye;ue++){let Me=k(V[ue],$[ue],be);re(Me.x,Me.y,h+N)}for(let ue=0,ye=L.length;ue<ye;ue++){let Me=L[ue];me=he[ue];for(let Ue=0,ve=Me.length;Ue<ve;Ue++){let P=k(Me[Ue],me[Ue],be);v?re(P.x,P.y+y[u-1].y,y[u-1].x+N):re(P.x,P.y,h+N)}}}X(),le();function X(){let ee=i.length/3;if(d){let fe=0,N=B*fe;for(let be=0;be<J;be++){let ue=F[be];_e(ue[2]+N,ue[1]+N,ue[0]+N)}fe=u+g*2,N=B*fe;for(let be=0;be<J;be++){let ue=F[be];_e(ue[0]+N,ue[1]+N,ue[2]+N)}}else{for(let fe=0;fe<J;fe++){let N=F[fe];_e(N[2],N[1],N[0])}for(let fe=0;fe<J;fe++){let N=F[fe];_e(N[0]+B*u,N[1]+B*u,N[2]+B*u)}}n.addGroup(ee,i.length/3-ee,0)}function le(){let ee=i.length/3,fe=0;K(V,fe),fe+=V.length;for(let N=0,be=L.length;N<be;N++){let ue=L[N];K(ue,fe),fe+=ue.length}n.addGroup(ee,i.length/3-ee,1)}function K(ee,fe){let N=ee.length;for(;--N>=0;){let be=N,ue=N-1;ue<0&&(ue=ee.length-1);for(let ye=0,Me=u+g*2;ye<Me;ye++){let Ue=B*ye,ve=B*(ye+1),P=fe+be+Ue,S=fe+ue+Ue,W=fe+ue+ve,ne=fe+be+ve;Y(P,S,W,ne)}}}function re(ee,fe,N){l.push(ee),l.push(fe),l.push(N)}function _e(ee,fe,N){Ae(ee),Ae(fe),Ae(N);let be=i.length/3,ue=_.generateTopUV(n,i,be-3,be-2,be-1);Ce(ue[0]),Ce(ue[1]),Ce(ue[2])}function Y(ee,fe,N,be){Ae(ee),Ae(fe),Ae(be),Ae(fe),Ae(N),Ae(be);let ue=i.length/3,ye=_.generateSideWallUV(n,i,ue-6,ue-3,ue-2,ue-1);Ce(ye[0]),Ce(ye[1]),Ce(ye[3]),Ce(ye[1]),Ce(ye[2]),Ce(ye[3])}function Ae(ee){i.push(l[ee*3+0]),i.push(l[ee*3+1]),i.push(l[ee*3+2])}function Ce(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return _b(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new $c[i.type]().fromJSON(i)),new s(n,e.options)}},yb={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new se(r,o),new se(a,l),new se(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new se(o,1-l),new se(c,1-h),new se(d,1-p),new se(x,1-m)]:[new se(a,1-l),new se(u,1-h),new se(f,1-p),new se(g,1-m)]}};function _b(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var su=class s extends Gs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Da=class s extends Gs{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ru=class s extends Ke{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],u=[],h=e,d=(t-e)/i,f=new A,p=new se;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){let m=r+g/n*o;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}h+=d}for(let x=0;x<i;x++){let g=x*(n+1);for(let m=0;m<n;m++){let _=m+g,y=_,v=_+n+1,R=_+n+2,b=_+1;a.push(y,v,b),a.push(v,R,b)}}this.setIndex(a),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ou=class s extends Ke{constructor(e=new ds([new se(0,.5),new se(-.5,-.5),new se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Be(i,3)),this.setAttribute("normal",new Be(r,3)),this.setAttribute("uv",new Be(o,2));function c(u){let h=i.length/3,d=u.extractPoints(t),f=d.shape,p=d.holes;Oi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let _=p[g];Oi.isClockWise(_)===!0&&(p[g]=_.reverse())}let x=Oi.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let _=p[g];f=f.concat(_)}for(let g=0,m=f.length;g<m;g++){let _=f[g];i.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,m=x.length;g<m;g++){let _=x[g],y=_[0]+h,v=_[1]+h,R=_[2]+h;n.push(y,v,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Mb(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function Mb(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var fi=class s extends Ke{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new A,d=new A,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let _=[],y=m/n,v=0;m===0&&o===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let R=0;R<=t;R++){let b=R/t;h.x=-e*Math.cos(i+b*r)*Math.sin(o+y*a),h.y=e*Math.cos(o+y*a),h.z=e*Math.sin(i+b*r)*Math.sin(o+y*a),p.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(b+v,1-y),_.push(c++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let y=u[m][_+1],v=u[m][_],R=u[m+1][_],b=u[m+1][_+1];(m!==0||o>0)&&f.push(y,v,b),(m!==n-1||l<Math.PI)&&f.push(v,R,b)}this.setIndex(f),this.setAttribute("position",new Be(p,3)),this.setAttribute("normal",new Be(x,3)),this.setAttribute("uv",new Be(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},au=class s extends Gs{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},lu=class s extends Ke{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],u=new A,h=new A,d=new A;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){let x=p/i*r,g=f/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(x),h.y=(e+t*Math.cos(g))*Math.sin(x),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(p/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){let x=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,m=(i+1)*(f-1)+p,_=(i+1)*f+p;o.push(x,g,_),o.push(g,m,_)}this.setIndex(o),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(l,3)),this.setAttribute("uv",new Be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},cu=class s extends Ke{constructor(e=1,t=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],u=[],h=new A,d=new A,f=new A,p=new A,x=new A,g=new A,m=new A;for(let y=0;y<=n;++y){let v=y/n*r*Math.PI*2;_(v,r,o,e,f),_(v+.01,r,o,e,p),g.subVectors(p,f),m.addVectors(p,f),x.crossVectors(g,m),m.crossVectors(x,g),x.normalize(),m.normalize();for(let R=0;R<=i;++R){let b=R/i*Math.PI*2,C=-t*Math.cos(b),E=t*Math.sin(b);h.x=f.x+(C*m.x+E*x.x),h.y=f.y+(C*m.y+E*x.y),h.z=f.z+(C*m.z+E*x.z),l.push(h.x,h.y,h.z),d.subVectors(h,f).normalize(),c.push(d.x,d.y,d.z),u.push(y/n),u.push(R/i)}}for(let y=1;y<=n;y++)for(let v=1;v<=i;v++){let R=(i+1)*(y-1)+(v-1),b=(i+1)*y+(v-1),C=(i+1)*y+v,E=(i+1)*(y-1)+v;a.push(R,b,E),a.push(b,C,E)}this.setIndex(a),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(u,2));function _(y,v,R,b,C){let E=Math.cos(y),w=Math.sin(y),M=R/v*y,L=Math.cos(M);C.x=b*(2+L)*.5*E,C.y=b*(2+L)*w*.5,C.z=b*Math.sin(M)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},uu=class s extends Ke{constructor(e=new Aa(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new A,l=new A,c=new se,u=new A,h=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Be(h,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(f,2));function x(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),_(),m()}function g(y){u=e.getPointAt(y/t,u);let v=o.normals[y],R=o.binormals[y];for(let b=0;b<=i;b++){let C=b/i*Math.PI*2,E=Math.sin(C),w=-Math.cos(C);l.x=w*v.x+E*R.x,l.y=w*v.y+E*R.y,l.z=w*v.z+E*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=t;y++)for(let v=1;v<=i;v++){let R=(i+1)*(y-1)+(v-1),b=(i+1)*y+(v-1),C=(i+1)*y+v,E=(i+1)*(y-1)+v;p.push(R,b,E),p.push(b,C,E)}}function _(){for(let y=0;y<=t;y++)for(let v=0;v<=i;v++)c.x=y/t,c.y=v/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new $c[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},hu=class extends Ke{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new A,r=new A;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let h=l[c],d=h.start,f=h.count;for(let p=d,x=d+f;p<x;p+=3)for(let g=0;g<3;g++){let m=a.getX(p+g),_=a.getX(p+(g+1)%3);i.fromBufferAttribute(o,m),r.fromBufferAttribute(o,_),g0(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let u=3*a+c,h=3*a+(c+1)%3;i.fromBufferAttribute(o,u),r.fromBufferAttribute(o,h),g0(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Be(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function g0(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var x0=Object.freeze({__proto__:null,BoxGeometry:Er,CapsuleGeometry:Jc,CircleGeometry:Qc,ConeGeometry:eu,CylinderGeometry:bo,DodecahedronGeometry:tu,EdgesGeometry:nu,ExtrudeGeometry:iu,IcosahedronGeometry:su,LatheGeometry:Ca,OctahedronGeometry:Da,PlaneGeometry:ki,PolyhedronGeometry:Gs,RingGeometry:ru,ShapeGeometry:ou,SphereGeometry:fi,TetrahedronGeometry:au,TorusGeometry:lu,TorusKnotGeometry:cu,TubeGeometry:uu,WireframeGeometry:hu}),du=class extends en{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new de(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},fu=class extends _t{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},Ws=class extends en{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qs,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Kn=class extends Ws{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new de(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new de(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new de(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},pu=class extends en{static get type(){return"MeshPhongMaterial"}constructor(e){super(),this.isMeshPhongMaterial=!0,this.color=new de(16777215),this.specular=new de(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qs,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mu=class extends en{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new de(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qs,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gu=class extends en{static get type(){return"MeshNormalMaterial"}constructor(e){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qs,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Lr=class extends en{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qs,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=Ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xu=class extends en{static get type(){return"MeshMatcapMaterial"}constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.color=new de(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qs,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}},vu=class extends zt{static get type(){return"LineDashedMaterial"}constructor(e){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function mr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Gg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Wg(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Rd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Nf(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}function wb(s,e,t,n,i=30){let r=s.clone();r.name=e;let o=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],u=c.getValueSize(),h=[],d=[];for(let f=0;f<c.times.length;++f){let p=c.times[f]*i;if(!(p<t||p>=n)){h.push(c.times[f]);for(let x=0;x<u;++x)d.push(c.values[f*u+x])}}h.length!==0&&(c.times=mr(h,c.times.constructor),c.values=mr(d,c.values.constructor),o.push(c))}r.tracks=o;let a=1/0;for(let l=0;l<r.tracks.length;++l)a>r.tracks[l].times[0]&&(a=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*a);return r.resetDuration(),r}function bb(s,e=0,t=s,n=30){n<=0&&(n=30);let i=t.tracks.length,r=e/n;for(let o=0;o<i;++o){let a=t.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;let c=s.tracks.find(function(m){return m.name===a.name&&m.ValueTypeName===l});if(c===void 0)continue;let u=0,h=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=h/3);let d=0,f=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=f/3);let p=a.times.length-1,x;if(r<=a.times[0]){let m=u,_=h-u;x=a.values.slice(m,_)}else if(r>=a.times[p]){let m=p*h+u,_=m+h-u;x=a.values.slice(m,_)}else{let m=a.createInterpolant(),_=u,y=h-u;m.evaluate(r),x=m.resultBuffer.slice(_,y)}l==="quaternion"&&new Qt().fromArray(x).normalize().conjugate().toArray(x);let g=c.times.length;for(let m=0;m<g;++m){let _=m*f+d;if(l==="quaternion")Qt.multiplyQuaternionsFlat(c.values,_,x,0,c.values,_);else{let y=f-d*2;for(let v=0;v<y;++v)c.values[_+v]-=x[v]}}}return s.blendMode=Af,s}var Sb={convertArray:mr,isTypedArray:Gg,getKeyframeOrder:Wg,sortedArray:Rd,flattenJSON:Nf,subclip:wb,makeClipAdditive:bb},ys=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yu=class extends ys{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fr,endingEnd:fr}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case pr:r=e,a=2*t-n;break;case da:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pr:o=e,l=2*n-t;break;case da:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,y=(-1-f)*g+(1.5+f)*x+.5*p,v=f*g-f*x;for(let R=0;R!==a;++R)r[R]=m*o[u+R]+_*o[c+R]+y*o[l+R]+v*o[h+R];return r}},Na=class extends ys{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},_u=class extends ys{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},pi=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mr(t,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mr(e.times,Array),values:mr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _u(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case br:t=this.InterpolantFactoryMethodDiscrete;break;case Sr:t=this.InterpolantFactoryMethodLinear;break;case Ql:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return Sr;case this.InterpolantFactoryMethodSmooth:return Ql}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Gg(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ql,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let x=t[h+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=Sr;var _s=class extends pi{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=br;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends pi{};Ua.prototype.ValueTypeName="color";var Gi=class extends pi{};Gi.prototype.ValueTypeName="number";var Mu=class extends ys{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)Qt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Wi=class extends pi{InterpolantFactoryMethodLinear(e){return new Mu(this.times,this.values,this.getValueSize(),e)}};Wi.prototype.ValueTypeName="quaternion";Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends pi{constructor(e,t,n){super(e,t,n)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=br;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends pi{};Xi.prototype.ValueTypeName="vector";var ws=class{constructor(e="",t=-1,n=[],i=ku){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ci(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Tb(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(pi.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Wg(l);l=Rd(l,1,u),c=Rd(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Gi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=i[h];d||(i[h]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,p,x){if(f.length!==0){let g=[],m=[];Nf(f,g,m,p),g.length!==0&&x.push(new h(d,g,m))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let x=0;x<d[p].morphTargets.length;x++)f[d[p].morphTargets[x]]=-1;for(let x in f){let g=[],m=[];for(let _=0;_!==d[p].morphTargets.length;++_){let y=d[p];g.push(y.time),m.push(y.morphTarget===x?1:0)}i.push(new Gi(".morphTargetInfluence["+x+"]",g,m))}l=f.length*o}else{let f=".bones["+t[h].name+"]";n(Xi,f+".position",d,"pos",i),n(Wi,f+".quaternion",d,"rot",i),n(Xi,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Eb(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gi;case"vector":case"vector2":case"vector3":case"vector4":return Xi;case"color":return Ua;case"quaternion":return Wi;case"bool":case"boolean":return _s;case"string":return Ms}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Tb(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Eb(s.type);if(s.times===void 0){let t=[],n=[];Nf(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var as={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Fa=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null}}},Xg=new Fa,En=class{constructor(e){this.manager=e!==void 0?e:Xg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};En.DEFAULT_MATERIAL_NAME="__DEFAULT";var ss={},Cd=class extends Error{constructor(e,t){super(e),this.response=t}},ti=class extends En{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=as.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ss[e]!==void 0){ss[e].push({onLoad:t,onProgress:n,onError:i});return}ss[e]=[],ss[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let u=ss[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,g=new ReadableStream({start(m){_();function _(){h.read().then(({done:y,value:v})=>{if(y)m.close();else{x+=v.byteLength;let R=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let b=0,C=u.length;b<C;b++){let E=u[b];E.onProgress&&E.onProgress(R)}m.enqueue(v),_()}},y=>{m.error(y)})}}});return new Response(g)}else throw new Cd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{as.add(e,c);let u=ss[e];delete ss[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=ss[e];if(u===void 0)throw this.manager.itemError(e),c;delete ss[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},Id=class extends En{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new ti(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=ws.parse(e[n]);t.push(i)}return t}},Pd=class extends En{constructor(e){super(e)}load(e,t,n,i){let r=this,o=[],a=new Mo,l=new ti(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function u(h){l.load(e[h],function(d){let f=r.parse(d,!0);o[h]={width:f.width,height:f.height,format:f.format,mipmaps:f.mipmaps},c+=1,c===6&&(f.mipmapCount===1&&(a.minFilter=xt),a.image=o,a.format=f.format,a.needsUpdate=!0,t&&t(a))},n,i)}if(Array.isArray(e))for(let h=0,d=e.length;h<d;++h)u(h);else l.load(e,function(h){let d=r.parse(h,!0);if(d.isCubemap){let f=d.mipmaps.length/d.mipmapCount;for(let p=0;p<f;p++){o[p]={mipmaps:[]};for(let x=0;x<d.mipmapCount;x++)o[p].mipmaps.push(d.mipmaps[p*d.mipmapCount+x]),o[p].format=d.format,o[p].width=d.width,o[p].height=d.height}a.image=o}else a.image.width=d.width,a.image.height=d.height,a.mipmaps=d.mipmaps;d.mipmapCount===1&&(a.minFilter=xt),a.format=d.format,a.needsUpdate=!0,t&&t(a)},n,i);return a}},Dr=class extends En{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=as.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=ma("img");function l(){u(),as.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}},Ld=class extends En{constructor(e){super(e)}load(e,t,n,i){let r=new Tr;r.colorSpace=hn;let o=new Dr(this.manager);o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(e[c],function(u){r.images[c]=u,a++,a===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return r}},Dd=class extends En{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new Wt,a=new ti(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(l){let c;try{c=r.parse(l)}catch(u){if(i!==void 0)i(u);else{console.error(u);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:dn,o.wrapT=c.wrapT!==void 0?c.wrapT:dn,o.magFilter=c.magFilter!==void 0?c.magFilter:xt,o.minFilter=c.minFilter!==void 0?c.minFilter:xt,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=on),c.mipmapCount===1&&(o.minFilter=xt),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,t&&t(o,c)},n,i),o}},Oa=class extends En{constructor(e){super(e)}load(e,t,n,i){let r=new Kt,o=new Dr(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},qi=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new de(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},wu=class extends qi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Yh=new $e,v0=new A,y0=new A,Ba=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gs,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;v0.setFromMatrixPosition(e.matrixWorld),t.position.copy(v0),y0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(y0),t.updateMatrixWorld(),Yh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Yh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Nd=class extends Ba{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=ho*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},So=class extends qi{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Nd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},_0=new $e,jo=new A,Kh=new A,Ud=class extends Ba{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new st(2,1,1,1),new st(0,1,1,1),new st(3,1,1,1),new st(1,1,1,1),new st(3,0,1,1),new st(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),jo.setFromMatrixPosition(e.matrixWorld),n.position.copy(jo),Kh.copy(n.position),Kh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Kh),n.updateMatrixWorld(),i.makeTranslation(-jo.x,-jo.y,-jo.z),_0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_0)}},Eo=class extends qi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ud}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Fd=class extends Ba{constructor(){super(new zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xs=class extends qi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new Fd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},To=class extends qi{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},bu=class extends qi{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},Su=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new A)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.282095),t.addScaledVector(o[1],.488603*i),t.addScaledVector(o[2],.488603*r),t.addScaledVector(o[3],.488603*n),t.addScaledVector(o[4],1.092548*(n*i)),t.addScaledVector(o[5],1.092548*(i*r)),t.addScaledVector(o[6],.315392*(3*r*r-1)),t.addScaledVector(o[7],1.092548*(n*r)),t.addScaledVector(o[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,r=e.z,o=this.coefficients;return t.copy(o[0]).multiplyScalar(.886227),t.addScaledVector(o[1],2*.511664*i),t.addScaledVector(o[2],2*.511664*r),t.addScaledVector(o[3],2*.511664*n),t.addScaledVector(o[4],2*.429043*n*i),t.addScaledVector(o[5],2*.429043*i*r),t.addScaledVector(o[6],.743125*r*r-.247708),t.addScaledVector(o[7],2*.429043*n*r),t.addScaledVector(o[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+i*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+i*3);return e}static getBasisAt(e,t){let n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}},Eu=class extends qi{constructor(e=new Su,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}fromJSON(e){return this.intensity=e.intensity,this.sh.fromArray(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},Tu=class s extends En{constructor(e){super(e),this.textures={}}load(e,t,n,i){let r=this,o=new ti(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e){let t=this.textures;function n(r){return t[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),t[r]}let i=this.createMaterialFromType(e.type);if(e.uuid!==void 0&&(i.uuid=e.uuid),e.name!==void 0&&(i.name=e.name),e.color!==void 0&&i.color!==void 0&&i.color.setHex(e.color),e.roughness!==void 0&&(i.roughness=e.roughness),e.metalness!==void 0&&(i.metalness=e.metalness),e.sheen!==void 0&&(i.sheen=e.sheen),e.sheenColor!==void 0&&(i.sheenColor=new de().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(i.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(e.emissive),e.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(e.specular),e.specularIntensity!==void 0&&(i.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(i.shininess=e.shininess),e.clearcoat!==void 0&&(i.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(i.dispersion=e.dispersion),e.iridescence!==void 0&&(i.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(i.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(i.transmission=e.transmission),e.thickness!==void 0&&(i.thickness=e.thickness),e.attenuationDistance!==void 0&&(i.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(i.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(i.fog=e.fog),e.flatShading!==void 0&&(i.flatShading=e.flatShading),e.blending!==void 0&&(i.blending=e.blending),e.combine!==void 0&&(i.combine=e.combine),e.side!==void 0&&(i.side=e.side),e.shadowSide!==void 0&&(i.shadowSide=e.shadowSide),e.opacity!==void 0&&(i.opacity=e.opacity),e.transparent!==void 0&&(i.transparent=e.transparent),e.alphaTest!==void 0&&(i.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(i.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(i.depthFunc=e.depthFunc),e.depthTest!==void 0&&(i.depthTest=e.depthTest),e.depthWrite!==void 0&&(i.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(i.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(i.blendSrc=e.blendSrc),e.blendDst!==void 0&&(i.blendDst=e.blendDst),e.blendEquation!==void 0&&(i.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(i.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(i.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(i.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(i.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(i.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(i.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(i.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(i.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(i.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(i.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(i.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(i.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(i.rotation=e.rotation),e.linewidth!==void 0&&(i.linewidth=e.linewidth),e.dashSize!==void 0&&(i.dashSize=e.dashSize),e.gapSize!==void 0&&(i.gapSize=e.gapSize),e.scale!==void 0&&(i.scale=e.scale),e.polygonOffset!==void 0&&(i.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(i.dithering=e.dithering),e.alphaToCoverage!==void 0&&(i.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(i.forceSinglePass=e.forceSinglePass),e.visible!==void 0&&(i.visible=e.visible),e.toneMapped!==void 0&&(i.toneMapped=e.toneMapped),e.userData!==void 0&&(i.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?i.vertexColors=e.vertexColors>0:i.vertexColors=e.vertexColors),e.uniforms!==void 0)for(let r in e.uniforms){let o=e.uniforms[r];switch(i.uniforms[r]={},o.type){case"t":i.uniforms[r].value=n(o.value);break;case"c":i.uniforms[r].value=new de().setHex(o.value);break;case"v2":i.uniforms[r].value=new se().fromArray(o.value);break;case"v3":i.uniforms[r].value=new A().fromArray(o.value);break;case"v4":i.uniforms[r].value=new st().fromArray(o.value);break;case"m3":i.uniforms[r].value=new ot().fromArray(o.value);break;case"m4":i.uniforms[r].value=new $e().fromArray(o.value);break;default:i.uniforms[r].value=o.value}}if(e.defines!==void 0&&(i.defines=e.defines),e.vertexShader!==void 0&&(i.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(i.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(i.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)i.extensions[r]=e.extensions[r];if(e.lights!==void 0&&(i.lights=e.lights),e.clipping!==void 0&&(i.clipping=e.clipping),e.size!==void 0&&(i.size=e.size),e.sizeAttenuation!==void 0&&(i.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(i.map=n(e.map)),e.matcap!==void 0&&(i.matcap=n(e.matcap)),e.alphaMap!==void 0&&(i.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(i.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(i.bumpScale=e.bumpScale),e.normalMap!==void 0&&(i.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(i.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new se().fromArray(r)}return e.displacementMap!==void 0&&(i.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(i.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(i.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(i.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(i.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(i.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(i.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(i.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(i.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(i.envMap=n(e.envMap)),e.envMapRotation!==void 0&&i.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(i.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(i.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(i.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(i.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(i.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(i.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(i.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(i.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(i.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(i.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(i.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(i.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(i.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(i.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(e.sheenRoughnessMap)),i}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return s.createMaterialFromType(e)}static createMaterialFromType(e){let t={ShadowMaterial:du,SpriteMaterial:Ar,RawShaderMaterial:fu,ShaderMaterial:_t,PointsMaterial:vs,MeshPhysicalMaterial:Kn,MeshStandardMaterial:Ws,MeshPhongMaterial:pu,MeshToonMaterial:mu,MeshNormalMaterial:gu,MeshLambertMaterial:Lr,MeshDepthMaterial:Ma,MeshDistanceMaterial:wa,MeshBasicMaterial:bn,MeshMatcapMaterial:xu,LineDashedMaterial:vu,LineBasicMaterial:zt,Material:en};return new t[e]}},Ii=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder!="undefined")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ao=class extends Ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Au=class extends En{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new ti(r.manager);o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(e,function(a){try{t(r.parse(JSON.parse(a)))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(f,p){if(t[p]!==void 0)return t[p];let g=f.interleavedBuffers[p],m=r(f,g.buffer),_=ro(g.type,m),y=new xs(_,g.stride);return y.uuid=g.uuid,t[p]=y,y}function r(f,p){if(n[p]!==void 0)return n[p];let g=f.arrayBuffers[p],m=new Uint32Array(g).buffer;return n[p]=m,m}let o=e.isInstancedBufferGeometry?new Ao:new Ke,a=e.data.index;if(a!==void 0){let f=ro(a.type,a.array);o.setIndex(new Ye(f,1))}let l=e.data.attributes;for(let f in l){let p=l[f],x;if(p.isInterleavedBufferAttribute){let g=i(e.data,p.data);x=new Vi(g,p.itemSize,p.offset,p.normalized)}else{let g=ro(p.type,p.array),m=p.isInstancedBufferAttribute?hi:Ye;x=new m(g,p.itemSize,p.normalized)}p.name!==void 0&&(x.name=p.name),p.usage!==void 0&&x.setUsage(p.usage),o.setAttribute(f,x)}let c=e.data.morphAttributes;if(c)for(let f in c){let p=c[f],x=[];for(let g=0,m=p.length;g<m;g++){let _=p[g],y;if(_.isInterleavedBufferAttribute){let v=i(e.data,_.data);y=new Vi(v,_.itemSize,_.offset,_.normalized)}else{let v=ro(_.type,_.array);y=new Ye(v,_.itemSize,_.normalized)}_.name!==void 0&&(y.name=_.name),x.push(y)}o.morphAttributes[f]=x}e.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let h=e.data.groups||e.data.drawcalls||e.data.offsets;if(h!==void 0)for(let f=0,p=h.length;f!==p;++f){let x=h[f];o.addGroup(x.start,x.count,x.materialIndex)}let d=e.data.boundingSphere;if(d!==void 0){let f=new A;d.center!==void 0&&f.fromArray(d.center),o.boundingSphere=new fn(f,d.radius)}return e.name&&(o.name=e.name),e.userData&&(o.userData=e.userData),o}},Od=class extends En{constructor(e){super(e)}load(e,t,n,i){let r=this,o=this.path===""?Ii.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||o;let a=new ti(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(h){i!==void 0&&i(h),console.error("THREE:ObjectLoader: Can't parse "+e+".",h.message);return}let u=c.metadata;if(u===void 0||u.type===void 0||u.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),console.error("THREE.ObjectLoader: Can't load "+e);return}r.parse(c,t)},n,i)}async loadAsync(e,t){let n=this,i=this.path===""?Ii.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||i;let r=new ti(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let o=await r.loadAsync(e,t),a=JSON.parse(o),l=a.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(a)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),o=this.parseImages(e.images,function(){t!==void 0&&t(c)}),a=this.parseTextures(e.textures,o),l=this.parseMaterials(e.materials,a),c=this.parseObject(e.object,r,l,a,n),u=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,u),this.bindLightTargets(c),t!==void 0){let h=!1;for(let d in o)if(o[d].data instanceof HTMLImageElement){h=!0;break}h===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),o=this.parseTextures(e.textures,r),a=this.parseMaterials(e.materials,o),l=this.parseObject(e.object,i,a,o,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let r=new ds().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),e!==void 0)for(let r=0,o=e.length;r<o;r++){let a=new vo().fromJSON(e[r],i);n[a.uuid]=a}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new Au;for(let r=0,o=e.length;r<o;r++){let a,l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":a=i.parse(l);break;default:l.type in x0?a=x0[l.type].fromJSON(l,t):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}a.uuid=l.uuid,l.name!==void 0&&(a.name=l.name),l.userData!==void 0&&(a.userData=l.userData),n[l.uuid]=a}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let r=new Tu;r.setTextures(t);for(let o=0,a=e.length;o<a;o++){let l=e[o];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],r=ws.parse(i);t[r.uuid]=r}return t}parseImages(e,t){let n=this,i={},r;function o(l){return n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function a(l){if(typeof l=="string"){let c=l,u=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return o(u)}else return l.data?{data:ro(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new Fa(t);r=new Dr(l),r.setCrossOrigin(this.crossOrigin);for(let c=0,u=e.length;c<u;c++){let h=e[c],d=h.url;if(Array.isArray(d)){let f=[];for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a(g);m!==null&&(m instanceof HTMLImageElement?f.push(m):f.push(new Wt(m.data,m.width,m.height)))}i[h.uuid]=new os(f)}else{let f=a(h.url);i[h.uuid]=new os(f)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function r(o){if(typeof o=="string"){let a=o,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:t.resourcePath+a;return await i.loadAsync(l)}else return o.data?{data:ro(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){i=new Dr(this.manager),i.setCrossOrigin(this.crossOrigin);for(let o=0,a=e.length;o<a;o++){let l=e[o],c=l.url;if(Array.isArray(c)){let u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h],p=await r(f);p!==null&&(p instanceof HTMLImageElement?u.push(p):u.push(new Wt(p.data,p.width,p.height)))}n[l.uuid]=new os(u)}else{let u=await r(l.url);n[l.uuid]=new os(u)}}}return n}parseTextures(e,t){function n(r,o){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),o[r])}let i={};if(e!==void 0)for(let r=0,o=e.length;r<o;r++){let a=e[r];a.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',a.uuid),t[a.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",a.image);let l=t[a.image],c=l.data,u;Array.isArray(c)?(u=new Tr,c.length===6&&(u.needsUpdate=!0)):(c&&c.data?u=new Wt:u=new Kt,c&&(u.needsUpdate=!0)),u.source=l,u.uuid=a.uuid,a.name!==void 0&&(u.name=a.name),a.mapping!==void 0&&(u.mapping=n(a.mapping,Ab)),a.channel!==void 0&&(u.channel=a.channel),a.offset!==void 0&&u.offset.fromArray(a.offset),a.repeat!==void 0&&u.repeat.fromArray(a.repeat),a.center!==void 0&&u.center.fromArray(a.center),a.rotation!==void 0&&(u.rotation=a.rotation),a.wrap!==void 0&&(u.wrapS=n(a.wrap[0],M0),u.wrapT=n(a.wrap[1],M0)),a.format!==void 0&&(u.format=a.format),a.internalFormat!==void 0&&(u.internalFormat=a.internalFormat),a.type!==void 0&&(u.type=a.type),a.colorSpace!==void 0&&(u.colorSpace=a.colorSpace),a.minFilter!==void 0&&(u.minFilter=n(a.minFilter,w0)),a.magFilter!==void 0&&(u.magFilter=n(a.magFilter,w0)),a.anisotropy!==void 0&&(u.anisotropy=a.anisotropy),a.flipY!==void 0&&(u.flipY=a.flipY),a.generateMipmaps!==void 0&&(u.generateMipmaps=a.generateMipmaps),a.premultiplyAlpha!==void 0&&(u.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(u.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(u.compareFunction=a.compareFunction),a.userData!==void 0&&(u.userData=a.userData),i[a.uuid]=u}return i}parseObject(e,t,n,i,r){let o;function a(d){return t[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",d),t[d]}function l(d){if(d!==void 0){if(Array.isArray(d)){let f=[];for(let p=0,x=d.length;p<x;p++){let g=d[p];n[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),f.push(n[g])}return f}return n[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",d),n[d]}}function c(d){return i[d]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",d),i[d]}let u,h;switch(e.type){case"Scene":o=new Hi,e.background!==void 0&&(Number.isInteger(e.background)?o.background=new de(e.background):o.background=c(e.background)),e.environment!==void 0&&(o.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?o.fog=new Hc(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(o.fog=new zc(e.fog.color,e.fog.density)),e.fog.name!==""&&(o.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(o.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(o.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&o.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":o=new Bt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(o.focus=e.focus),e.zoom!==void 0&&(o.zoom=e.zoom),e.filmGauge!==void 0&&(o.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(o.filmOffset=e.filmOffset),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"OrthographicCamera":o=new zi(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(o.zoom=e.zoom),e.view!==void 0&&(o.view=Object.assign({},e.view));break;case"AmbientLight":o=new To(e.color,e.intensity);break;case"DirectionalLight":o=new Xs(e.color,e.intensity),o.target=e.target||"";break;case"PointLight":o=new Eo(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":o=new bu(e.color,e.intensity,e.width,e.height);break;case"SpotLight":o=new So(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),o.target=e.target||"";break;case"HemisphereLight":o=new wu(e.color,e.groundColor,e.intensity);break;case"LightProbe":o=new Eu().fromJSON(e);break;case"SkinnedMesh":u=a(e.geometry),h=l(e.material),o=new xo(u,h),e.bindMode!==void 0&&(o.bindMode=e.bindMode),e.bindMatrix!==void 0&&o.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(o.skeleton=e.skeleton);break;case"Mesh":u=a(e.geometry),h=l(e.material),o=new lt(u,h);break;case"InstancedMesh":u=a(e.geometry),h=l(e.material);let d=e.count,f=e.instanceMatrix,p=e.instanceColor;o=new yo(u,h,d),o.instanceMatrix=new hi(new Float32Array(f.array),16),p!==void 0&&(o.instanceColor=new hi(new Float32Array(p.array),p.itemSize));break;case"BatchedMesh":u=a(e.geometry),h=l(e.material),o=new Gc(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,h),o.geometry=u,o.perObjectFrustumCulled=e.perObjectFrustumCulled,o.sortObjects=e.sortObjects,o._drawRanges=e.drawRanges,o._reservedRanges=e.reservedRanges,o._visibility=e.visibility,o._active=e.active,o._bounds=e.bounds.map(x=>{let g=new Gt;g.min.fromArray(x.boxMin),g.max.fromArray(x.boxMax);let m=new fn;return m.radius=x.sphereRadius,m.center.fromArray(x.sphereCenter),{boxInitialized:x.boxInitialized,box:g,sphereInitialized:x.sphereInitialized,sphere:m}}),o._maxInstanceCount=e.maxInstanceCount,o._maxVertexCount=e.maxVertexCount,o._maxIndexCount=e.maxIndexCount,o._geometryInitialized=e.geometryInitialized,o._geometryCount=e.geometryCount,o._matricesTexture=c(e.matricesTexture.uuid),e.colorsTexture!==void 0&&(o._colorsTexture=c(e.colorsTexture.uuid));break;case"LOD":o=new Vc;break;case"Line":o=new Sn(a(e.geometry),l(e.material));break;case"LineLoop":o=new _o(a(e.geometry),l(e.material));break;case"LineSegments":o=new On(a(e.geometry),l(e.material));break;case"PointCloud":case"Points":o=new Yn(a(e.geometry),l(e.material));break;case"Sprite":o=new go(l(e.material));break;case"Group":o=new qt;break;case"Bone":o=new Rr;break;default:o=new yt}if(o.uuid=e.uuid,e.name!==void 0&&(o.name=e.name),e.matrix!==void 0?(o.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=e.matrixAutoUpdate),o.matrixAutoUpdate&&o.matrix.decompose(o.position,o.quaternion,o.scale)):(e.position!==void 0&&o.position.fromArray(e.position),e.rotation!==void 0&&o.rotation.fromArray(e.rotation),e.quaternion!==void 0&&o.quaternion.fromArray(e.quaternion),e.scale!==void 0&&o.scale.fromArray(e.scale)),e.up!==void 0&&o.up.fromArray(e.up),e.castShadow!==void 0&&(o.castShadow=e.castShadow),e.receiveShadow!==void 0&&(o.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(o.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(o.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(o.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(o.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(o.visible=e.visible),e.frustumCulled!==void 0&&(o.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(o.renderOrder=e.renderOrder),e.userData!==void 0&&(o.userData=e.userData),e.layers!==void 0&&(o.layers.mask=e.layers),e.children!==void 0){let d=e.children;for(let f=0;f<d.length;f++)o.add(this.parseObject(d[f],t,n,i,r))}if(e.animations!==void 0){let d=e.animations;for(let f=0;f<d.length;f++){let p=d[f];o.animations.push(r[p])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(o.autoUpdate=e.autoUpdate);let d=e.levels;for(let f=0;f<d.length;f++){let p=d[f],x=o.getObjectByProperty("uuid",p.object);x!==void 0&&o.addLevel(x,p.distance,p.hysteresis)}}return o}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);i!==void 0?t.target=i:t.target=new yt}})}},Ab={UVMapping:Du,CubeReflectionMapping:fs,CubeRefractionMapping:Vs,EquirectangularReflectionMapping:ua,EquirectangularRefractionMapping:ha,CubeUVReflectionMapping:Co},M0={RepeatWrapping:Wn,ClampToEdgeWrapping:dn,MirroredRepeatWrapping:_r},w0={NearestFilter:Yt,NearestMipmapNearestFilter:Wa,NearestMipmapLinearFilter:zs,LinearFilter:xt,LinearMipmapNearestFilter:us,LinearMipmapLinearFilter:on},ka=class extends En{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=as.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return as.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),as.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});as.add(e,l),r.manager.itemStart(e)}},ql,za=class{static getContext(){return ql===void 0&&(ql=new(window.AudioContext||window.webkitAudioContext)),ql}static setContext(e){ql=e}},Bd=class extends En{constructor(e){super(e)}load(e,t,n,i){let r=this,o=new ti(this.manager);o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){try{let c=l.slice(0);za.getContext().decodeAudioData(c,function(h){t(h)}).catch(a)}catch(c){a(c)}},n,i);function a(l){i?i(l):console.error(l),r.manager.itemError(e)}}},b0=new $e,S0=new $e,rr=new $e,kd=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Bt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Bt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,rr.copy(e.projectionMatrix);let i=t.eyeSep/2,r=i*t.near/t.focus,o=t.near*Math.tan(vr*t.fov*.5)/t.zoom,a,l;S0.elements[12]=-i,b0.elements[12]=i,a=-o*t.aspect+r,l=o*t.aspect+r,rr.elements[0]=2*t.near/(l-a),rr.elements[8]=(l+a)/(l-a),this.cameraL.projectionMatrix.copy(rr),a=-o*t.aspect-r,l=o*t.aspect-r,rr.elements[0]=2*t.near/(l-a),rr.elements[8]=(l+a)/(l-a),this.cameraR.projectionMatrix.copy(rr)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(S0),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(b0)}},Ru=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=E0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=E0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function E0(){return performance.now()}var or=new A,T0=new Qt,Rb=new A,ar=new A,zd=class extends yt{constructor(){super(),this.type="AudioListener",this.context=za.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new Ru}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e);let t=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(or,T0,Rb),ar.set(0,0,-1).applyQuaternion(T0),t.positionX){let i=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(or.x,i),t.positionY.linearRampToValueAtTime(or.y,i),t.positionZ.linearRampToValueAtTime(or.z,i),t.forwardX.linearRampToValueAtTime(ar.x,i),t.forwardY.linearRampToValueAtTime(ar.y,i),t.forwardZ.linearRampToValueAtTime(ar.z,i),t.upX.linearRampToValueAtTime(n.x,i),t.upY.linearRampToValueAtTime(n.y,i),t.upZ.linearRampToValueAtTime(n.z,i)}else t.setPosition(or.x,or.y,or.z),t.setOrientation(ar.x,ar.y,ar.z,n.x,n.y,n.z)}},Cu=class extends yt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}},lr=new A,A0=new Qt,Cb=new A,cr=new A,Hd=class extends Cu{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(lr,A0,Cb),cr.set(0,0,1).applyQuaternion(A0);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(lr.x,n),t.positionY.linearRampToValueAtTime(lr.y,n),t.positionZ.linearRampToValueAtTime(lr.z,n),t.orientationX.linearRampToValueAtTime(cr.x,n),t.orientationY.linearRampToValueAtTime(cr.y,n),t.orientationZ.linearRampToValueAtTime(cr.z,n)}else t.setPosition(lr.x,lr.y,lr.z),t.setOrientation(cr.x,cr.y,cr.z)}},Vd=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},Iu=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Qt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;Qt.multiplyQuaternionsFlat(e,o,e,t,e,n),Qt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Uf="\\[\\]\\.:\\/",Ib=new RegExp("["+Uf+"]","g"),Ff="[^"+Uf+"]",Pb="[^"+Uf.replace("\\.","")+"]",Lb=/((?:WC+[\/:])*)/.source.replace("WC",Ff),Db=/(WCOD+)?/.source.replace("WCOD",Pb),Nb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ff),Ub=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ff),Fb=new RegExp("^"+Lb+Db+Nb+Ub+"$"),Ob=["material","materials","bones","map"],Gd=class{constructor(e,t,n){let i=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ib,"")}static parseTrackName(e){let t=Fb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Ob.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Gd;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wd=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=ci(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,o=r.length,a,l=e.length,c=this.nCachedObjects_;for(let u=0,h=arguments.length;u!==h;++u){let d=arguments[u],f=d.uuid,p=t[f];if(p===void 0){p=l++,t[f]=p,e.push(d);for(let x=0,g=o;x!==g;++x)r[x].push(new Et(d,n[x],i[x]))}else if(p<c){a=e[p];let x=--c,g=e[x];t[g.uuid]=p,e[p]=g,t[f]=x,e[x]=d;for(let m=0,_=o;m!==_;++m){let y=r[m],v=y[x],R=y[p];y[p]=v,R===void 0&&(R=new Et(d,n[m],i[m])),y[x]=R}}else e[p]!==a&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let l=arguments[o],c=l.uuid,u=t[c];if(u!==void 0&&u>=r){let h=r++,d=e[h];t[d.uuid]=u,e[u]=d,t[c]=h,e[h]=l;for(let f=0,p=i;f!==p;++f){let x=n[f],g=x[h],m=x[u];x[u]=g,x[h]=m}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,o=e.length;for(let a=0,l=arguments.length;a!==l;++a){let c=arguments[a],u=c.uuid,h=t[u];if(h!==void 0)if(delete t[u],h<r){let d=--r,f=e[d],p=--o,x=e[p];t[f.uuid]=h,e[h]=f,t[x.uuid]=d,e[d]=x,e.pop();for(let g=0,m=i;g!==m;++g){let _=n[g],y=_[d],v=_[p];_[h]=y,_[d]=v,_.pop()}}else{let d=--o,f=e[d];d>0&&(t[f.uuid]=h),e[h]=f,e.pop();for(let p=0,x=i;p!==x;++p){let g=n[p];g[h]=g[d],g.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],r=this._bindings;if(i!==void 0)return r[i];let o=this._paths,a=this._parsedPaths,l=this._objects,c=l.length,u=this.nCachedObjects_,h=new Array(c);i=r.length,n[e]=i,o.push(e),a.push(t),r.push(h);for(let d=u,f=l.length;d!==f;++d){let p=l[d];h[d]=new Et(p,e,t)}return h}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,r=this._parsedPaths,o=this._bindings,a=o.length-1,l=o[a],c=e[a];t[c]=n,o[n]=l,o.pop(),r[n]=r[a],r.pop(),i[n]=i[a],i.pop()}}},Pu=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:fr,endingEnd:fr};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=gg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Af:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case ku:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===xg;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===mg){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=pr,i.endingEnd=pr):(e?i.endingStart=this.zeroSlopeAtStart?pr:fr:i.endingStart=da,t?i.endingEnd=this.zeroSlopeAtEnd?pr:fr:i.endingEnd=da)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},Bb=new Float32Array(1),Xd=class extends yi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let d=i[h],f=d.name,p=u[f];if(p!==void 0)++p.referenceCount,o[h]=p;else{if(p=o[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;p=new Iu(Et.create(n,f,x),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),o[h]=p}a[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Na(new Float32Array(2),new Float32Array(2),1,Bb),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?ws.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=ku),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new Pu(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?ws.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},qd=class s{constructor(e){this.value=e}clone(){return new s(this.value.clone===void 0?this.value:this.value.clone())}},kb=0,Yd=class extends yi{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:kb++}),this.name="",this.usage=fa,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let r=Array.isArray(t[n])?t[n]:[t[n]];for(let o=0;o<r.length;o++)this.uniforms.push(r[o].clone())}return this}clone(){return new this.constructor().copy(this)}},Kd=class extends xs{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},Zd=class{constructor(e,t,n,i,r){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=r,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},R0=new $e,Ha=class{constructor(e,t,n=0,i=1/0){this.ray=new Bi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new fo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return R0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(R0),this}intersectObject(e,t=!0,n=[]){return $d(e,this,n,t),n.sort(C0),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)$d(e[i],this,n,t);return n.sort(C0),n}};function C0(s,e){return s.distance-e.distance}function $d(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)$d(r[o],e,t,!0)}}var Ro=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(jt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},jd=class{constructor(e=1,t=0,n=0){return this.radius=e,this.theta=t,this.y=n,this}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},Jd=class s{constructor(e,t,n,i){s.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}},I0=new se,Qd=class{constructor(e=new se(1/0,1/0),t=new se(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=I0.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,I0).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},P0=new A,Yl=new A,ef=class{constructor(e=new A,t=new A){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){P0.subVectors(e,this.start),Yl.subVectors(this.end,this.start);let n=Yl.dot(Yl),r=Yl.dot(P0)/n;return t&&(r=jt(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},L0=new A,tf=class extends yt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new Ke,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,l=32;o<l;o++,a++){let c=o/l*Math.PI*2,u=a/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(u),Math.sin(u),1)}n.setAttribute("position",new Be(i,3));let r=new zt({fog:!1,toneMapped:!1});this.cone=new On(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),L0.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(L0),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Bs=new A,Kl=new $e,Zh=new $e,nf=class extends On{constructor(e){let t=qg(e),n=new Ke,i=[],r=[],o=new de(0,0,1),a=new de(0,1,0);for(let c=0;c<t.length;c++){let u=t[c];u.parent&&u.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(o.r,o.g,o.b),r.push(a.r,a.g,a.b))}n.setAttribute("position",new Be(i,3)),n.setAttribute("color",new Be(r,3));let l=new zt({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,l),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");Zh.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<t.length;r++){let a=t[r];a.parent&&a.parent.isBone&&(Kl.multiplyMatrices(Zh,a.matrixWorld),Bs.setFromMatrixPosition(Kl),i.setXYZ(o,Bs.x,Bs.y,Bs.z),Kl.multiplyMatrices(Zh,a.parent.matrixWorld),Bs.setFromMatrixPosition(Kl),i.setXYZ(o+1,Bs.x,Bs.y,Bs.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose()}};function qg(s){let e=[];s.isBone===!0&&e.push(s);for(let t=0;t<s.children.length;t++)e.push.apply(e,qg(s.children[t]));return e}var sf=class extends lt{constructor(e,t,n){let i=new fi(t,4,2),r=new bn({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},zb=new A,D0=new de,N0=new de,rf=class extends yt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new Da(t);i.rotateY(Math.PI*.5),this.material=new bn({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),o=new Float32Array(r.count*3);i.setAttribute("color",new Ye(o,3)),this.add(new lt(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");D0.copy(this.light.color),N0.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let r=n<i/2?D0:N0;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(zb.setFromMatrixPosition(this.light.matrixWorld).negate())}},of=class extends On{constructor(e=10,t=10,n=4473924,i=8947848){n=new de(n),i=new de(i);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let d=0,f=0,p=-a;d<=t;d++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);let x=d===r?n:i;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}let u=new Ke;u.setAttribute("position",new Be(l,3)),u.setAttribute("color",new Be(c,3));let h=new zt({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},af=class extends On{constructor(e=10,t=16,n=8,i=64,r=4473924,o=8947848){r=new de(r),o=new de(o);let a=[],l=[];if(t>1)for(let h=0;h<t;h++){let d=h/t*(Math.PI*2),f=Math.sin(d)*e,p=Math.cos(d)*e;a.push(0,0,0),a.push(f,0,p);let x=h&1?r:o;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let h=0;h<n;h++){let d=h&1?r:o,f=e-e/n*h;for(let p=0;p<i;p++){let x=p/i*(Math.PI*2),g=Math.sin(x)*f,m=Math.cos(x)*f;a.push(g,0,m),l.push(d.r,d.g,d.b),x=(p+1)/i*(Math.PI*2),g=Math.sin(x)*f,m=Math.cos(x)*f,a.push(g,0,m),l.push(d.r,d.g,d.b)}}let c=new Ke;c.setAttribute("position",new Be(a,3)),c.setAttribute("color",new Be(l,3));let u=new zt({vertexColors:!0,toneMapped:!1});super(c,u),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},U0=new A,Zl=new A,F0=new A,lf=class extends yt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new Ke;i.setAttribute("position",new Be([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new zt({fog:!1,toneMapped:!1});this.lightPlane=new Sn(i,r),this.add(this.lightPlane),i=new Ke,i.setAttribute("position",new Be([0,0,0,0,0,1],3)),this.targetLine=new Sn(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),U0.setFromMatrixPosition(this.light.matrixWorld),Zl.setFromMatrixPosition(this.light.target.matrixWorld),F0.subVectors(Zl,U0),this.lightPlane.lookAt(Zl),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Zl),this.targetLine.scale.z=F0.length()}},$l=new A,$t=new mo,cf=class extends On{constructor(e){let t=new Ke,n=new zt({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(p,x){l(p),l(x)}function l(p){i.push(0,0,0),r.push(0,0,0),o[p]===void 0&&(o[p]=[]),o[p].push(i.length/3-1)}t.setAttribute("position",new Be(i,3)),t.setAttribute("color",new Be(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let c=new de(16755200),u=new de(16711680),h=new de(43775),d=new de(16777215),f=new de(3355443);this.setColors(c,u,h,d,f)}setColors(e,t,n,i,r){let a=this.geometry.getAttribute("color");a.setXYZ(0,e.r,e.g,e.b),a.setXYZ(1,e.r,e.g,e.b),a.setXYZ(2,e.r,e.g,e.b),a.setXYZ(3,e.r,e.g,e.b),a.setXYZ(4,e.r,e.g,e.b),a.setXYZ(5,e.r,e.g,e.b),a.setXYZ(6,e.r,e.g,e.b),a.setXYZ(7,e.r,e.g,e.b),a.setXYZ(8,e.r,e.g,e.b),a.setXYZ(9,e.r,e.g,e.b),a.setXYZ(10,e.r,e.g,e.b),a.setXYZ(11,e.r,e.g,e.b),a.setXYZ(12,e.r,e.g,e.b),a.setXYZ(13,e.r,e.g,e.b),a.setXYZ(14,e.r,e.g,e.b),a.setXYZ(15,e.r,e.g,e.b),a.setXYZ(16,e.r,e.g,e.b),a.setXYZ(17,e.r,e.g,e.b),a.setXYZ(18,e.r,e.g,e.b),a.setXYZ(19,e.r,e.g,e.b),a.setXYZ(20,e.r,e.g,e.b),a.setXYZ(21,e.r,e.g,e.b),a.setXYZ(22,e.r,e.g,e.b),a.setXYZ(23,e.r,e.g,e.b),a.setXYZ(24,t.r,t.g,t.b),a.setXYZ(25,t.r,t.g,t.b),a.setXYZ(26,t.r,t.g,t.b),a.setXYZ(27,t.r,t.g,t.b),a.setXYZ(28,t.r,t.g,t.b),a.setXYZ(29,t.r,t.g,t.b),a.setXYZ(30,t.r,t.g,t.b),a.setXYZ(31,t.r,t.g,t.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,i.r,i.g,i.b),a.setXYZ(39,i.r,i.g,i.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0}update(){let e=this.geometry,t=this.pointMap,n=1,i=1;$t.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),rn("c",t,e,$t,0,0,-1),rn("t",t,e,$t,0,0,1),rn("n1",t,e,$t,-n,-i,-1),rn("n2",t,e,$t,n,-i,-1),rn("n3",t,e,$t,-n,i,-1),rn("n4",t,e,$t,n,i,-1),rn("f1",t,e,$t,-n,-i,1),rn("f2",t,e,$t,n,-i,1),rn("f3",t,e,$t,-n,i,1),rn("f4",t,e,$t,n,i,1),rn("u1",t,e,$t,n*.7,i*1.1,-1),rn("u2",t,e,$t,-n*.7,i*1.1,-1),rn("u3",t,e,$t,0,i*2,-1),rn("cf1",t,e,$t,-n,0,1),rn("cf2",t,e,$t,n,0,1),rn("cf3",t,e,$t,0,-i,1),rn("cf4",t,e,$t,0,i,1),rn("cn1",t,e,$t,-n,0,-1),rn("cn2",t,e,$t,n,0,-1),rn("cn3",t,e,$t,0,-i,-1),rn("cn4",t,e,$t,0,i,-1),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function rn(s,e,t,n,i,r,o){$l.set(i,r,o).unproject(n);let a=e[s];if(a!==void 0){let l=t.getAttribute("position");for(let c=0,u=a.length;c<u;c++)l.setXYZ(a[c],$l.x,$l.y,$l.z)}}var jl=new Gt,uf=class extends On{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(8*3),r=new Ke;r.setIndex(new Ye(n,1)),r.setAttribute("position",new Ye(i,3)),super(r,new zt({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(e){if(e!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&jl.setFromObject(this.object),jl.isEmpty())return;let t=jl.min,n=jl.max,i=this.geometry.attributes.position,r=i.array;r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=t.x,r[4]=n.y,r[5]=n.z,r[6]=t.x,r[7]=t.y,r[8]=n.z,r[9]=n.x,r[10]=t.y,r[11]=n.z,r[12]=n.x,r[13]=n.y,r[14]=t.z,r[15]=t.x,r[16]=n.y,r[17]=t.z,r[18]=t.x,r[19]=t.y,r[20]=t.z,r[21]=n.x,r[22]=t.y,r[23]=t.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},hf=class extends On{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Ke;r.setIndex(new Ye(n,1)),r.setAttribute("position",new Be(i,3)),super(r,new zt({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},df=class extends Sn{constructor(e,t=1,n=16776960){let i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new Ke;o.setAttribute("position",new Be(r,3)),o.computeBoundingSphere(),super(o,new zt({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new Ke;l.setAttribute("position",new Be(a,3)),l.computeBoundingSphere(),this.add(new lt(l,new bn({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},O0=new A,Jl,$h,ff=class extends yt{constructor(e=new A(0,0,1),t=new A(0,0,0),n=1,i=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",Jl===void 0&&(Jl=new Ke,Jl.setAttribute("position",new Be([0,0,0,0,1,0],3)),$h=new bo(0,.5,1,5,1),$h.translate(0,-.5,0)),this.position.copy(t),this.line=new Sn(Jl,new zt({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new lt($h,new bn({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{O0.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(O0,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},pf=class extends On{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new Ke;i.setAttribute("position",new Be(t,3)),i.setAttribute("color",new Be(n,3));let r=new zt({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(e,t,n){let i=new de,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},mf=class{constructor(){this.type="ShapePath",this.color=new de,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Ir,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,o){return this.currentPath.bezierCurveTo(e,t,n,i,r,o),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(m){let _=[];for(let y=0,v=m.length;y<v;y++){let R=m[y],b=new ds;b.curves=R.curves,_.push(b)}return _}function n(m,_){let y=_.length,v=!1;for(let R=y-1,b=0;b<y;R=b++){let C=_[R],E=_[b],w=E.x-C.x,M=E.y-C.y;if(Math.abs(M)>Number.EPSILON){if(M<0&&(C=_[b],w=-w,E=_[R],M=-M),m.y<C.y||m.y>E.y)continue;if(m.y===C.y){if(m.x===C.x)return!0}else{let L=M*(m.x-C.x)-w*(m.y-C.y);if(L===0)return!0;if(L<0)continue;v=!v}}else{if(m.y!==C.y)continue;if(E.x<=m.x&&m.x<=C.x||C.x<=m.x&&m.x<=E.x)return!0}}return v}let i=Oi.isClockWise,r=this.subPaths;if(r.length===0)return[];let o,a,l,c=[];if(r.length===1)return a=r[0],l=new ds,l.curves=a.curves,c.push(l),c;let u=!i(r[0].getPoints());u=e?!u:u;let h=[],d=[],f=[],p=0,x;d[p]=void 0,f[p]=[];for(let m=0,_=r.length;m<_;m++)a=r[m],x=a.getPoints(),o=i(x),o=e?!o:o,o?(!u&&d[p]&&p++,d[p]={s:new ds,p:x},d[p].s.curves=a.curves,u&&p++,f[p]=[]):f[p].push({h:a,p:x[0]});if(!d[0])return t(r);if(d.length>1){let m=!1,_=0;for(let y=0,v=d.length;y<v;y++)h[y]=[];for(let y=0,v=d.length;y<v;y++){let R=f[y];for(let b=0;b<R.length;b++){let C=R[b],E=!0;for(let w=0;w<d.length;w++)n(C.p,d[w].p)&&(y!==w&&_++,E?(E=!1,h[w].push(C)):m=!0);E&&h[y].push(C)}}_>0&&m===!1&&(f=h)}let g;for(let m=0,_=d.length;m<_;m++){l=d[m].s,c.push(l),g=f[m];for(let y=0,v=g.length;y<v;y++)l.holes.push(g[y].h)}return c}},Va=class extends yi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}},gf=class extends qn{constructor(e=1,t=1,n=1,i={}){console.warn('THREE.WebGLMultipleRenderTargets has been deprecated and will be removed in r172. Use THREE.WebGLRenderTarget and set the "count" parameter to enable MRT.'),super(e,t,{...i,count:n}),this.isWebGLMultipleRenderTargets=!0}get texture(){return this.textures}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lu}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lu);var No=im(Yg());var Kg={type:"change"},Bf={type:"start"},$g={type:"end"},Wu=new Bi,Zg=new vi,Wb=Math.cos(70*Ka.DEG2RAD),yn=new A,ni=2*Math.PI,Ft={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Of=1e-6,Za=class extends Va{constructor(e,t=null){super(e,t),this.state=Ft.NONE,this.enabled=!0,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_i.ROTATE,MIDDLE:_i.DOLLY,RIGHT:_i.PAN},this.touches={ONE:mi.ROTATE,TWO:mi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new Qt,this._lastTargetPosition=new A,this._quat=new Qt().setFromUnitVectors(e.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ro,this._sphericalDelta=new Ro,this._scale=1,this._panOffset=new A,this._rotateStart=new se,this._rotateEnd=new se,this._rotateDelta=new se,this._panStart=new se,this._panEnd=new se,this._panDelta=new se,this._dollyStart=new se,this._dollyEnd=new se,this._dollyDelta=new se,this._dollyDirection=new A,this._mouse=new se,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=qb.bind(this),this._onPointerDown=Xb.bind(this),this._onPointerUp=Yb.bind(this),this._onContextMenu=eS.bind(this),this._onMouseWheel=$b.bind(this),this._onKeyDown=jb.bind(this),this._onTouchStart=Jb.bind(this),this._onTouchMove=Qb.bind(this),this._onMouseDown=Kb.bind(this),this._onMouseMove=Zb.bind(this),this._interceptControlDown=tS.bind(this),this._interceptControlUp=nS.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Kg),this.update(),this.state=Ft.NONE}update(e=null){let t=this.object.position;yn.copy(t).sub(this.target),yn.applyQuaternion(this._quat),this._spherical.setFromVector3(yn),this.autoRotate&&this.state===Ft.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=ni:n>Math.PI&&(n-=ni),i<-Math.PI?i+=ni:i>Math.PI&&(i-=ni),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(yn.setFromSpherical(this._spherical),yn.applyQuaternion(this._quatInverse),t.copy(this.target).add(yn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=yn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new A(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=yn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Wu.origin.copy(this.object.position),Wu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Wu.direction))<Wb?this.object.lookAt(this.target):(Zg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Wu.intersectPlane(Zg,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Of||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Of||this._lastTargetPosition.distanceToSquared(this.target)>Of?(this.dispatchEvent(Kg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ni/60*this.autoRotateSpeed*e:ni/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){yn.setFromMatrixColumn(t,0),yn.multiplyScalar(-e),this._panOffset.add(yn)}_panUp(e,t){this.screenSpacePanning===!0?yn.setFromMatrixColumn(t,1):(yn.setFromMatrixColumn(t,0),yn.crossVectors(this.object.up,yn)),yn.multiplyScalar(e),this._panOffset.add(yn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;yn.copy(i).sub(this.target);let r=yn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ni*this._rotateDelta.x/t.clientHeight),this._rotateUp(ni*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(ni*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-ni*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(ni*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-ni*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ni*this._rotateDelta.x/t.clientHeight),this._rotateUp(ni*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new se,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Xb(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function qb(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Yb(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent($g),this.state=Ft.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Kb(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case _i.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Ft.DOLLY;break;case _i.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ft.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ft.ROTATE}break;case _i.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ft.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ft.PAN}break;default:this.state=Ft.NONE}this.state!==Ft.NONE&&this.dispatchEvent(Bf)}function Zb(s){switch(this.state){case Ft.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Ft.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Ft.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function $b(s){this.enabled===!1||this.enableZoom===!1||this.state!==Ft.NONE||(s.preventDefault(),this.dispatchEvent(Bf),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent($g))}function jb(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function Jb(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case mi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Ft.TOUCH_ROTATE;break;case mi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Ft.TOUCH_PAN;break;default:this.state=Ft.NONE}break;case 2:switch(this.touches.TWO){case mi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Ft.TOUCH_DOLLY_PAN;break;case mi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Ft.TOUCH_DOLLY_ROTATE;break;default:this.state=Ft.NONE}break;default:this.state=Ft.NONE}this.state!==Ft.NONE&&this.dispatchEvent(Bf)}function Qb(s){switch(this._trackPointer(s),this.state){case Ft.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Ft.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Ft.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Ft.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Ft.NONE}}function eS(s){this.enabled!==!1&&s.preventDefault()}function tS(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function nS(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Yu=69911,$a=940,Es=1e3,SE=(Es-$a)/2,kf=$a/Yu,Xu=Es/Yu,Lo=40*Math.PI/180,Ki=0,Ts=.0165,jg=6.5,iS=(s,e,t)=>Math.max(e,Math.min(t,s)),Jg=(s,e)=>new A(-Math.sin(s)*Math.sin(e),Math.cos(s),-Math.sin(s)*Math.cos(e)),Ss=(s,e,t=new A)=>t.set(Math.cos(s)*Math.sin(e),Math.sin(s),Math.cos(s)*Math.cos(e)),Qg=(s,e)=>new A(-Math.sin(s)*Math.sin(e),Math.cos(s),-Math.sin(s)*Math.cos(e)),qu=Ss(Lo,Ki),zf=new A(Math.cos(Ki),0,-Math.sin(Ki)),Hf=Qg(Lo,Ki),Vf=(s,e)=>qu.clone().addScaledVector(zf,(s-.5)*Xu).addScaledVector(Hf,-(e-.5)*Xu).normalize();function ex(s){let e=s.dot(qu);return{x:.5+s.dot(zf)/e/Xu,y:.5-s.dot(Hf)/e/Xu,front:e>0}}var tx=s=>({lat:Math.asin(iS(s.y,-1,1)),lon:Math.atan2(s.x,s.z)}),Gf=s=>Math.atan2(Math.sin(s),Math.cos(s)),sS=`
float h3(vec3 p){ p = fract(p*0.3183099 + 0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.0-2.0*f);
  return mix(mix(mix(h3(i), h3(i+vec3(1,0,0)), f.x), mix(h3(i+vec3(0,1,0)), h3(i+vec3(1,1,0)), f.x), f.y),
             mix(mix(h3(i+vec3(0,0,1)), h3(i+vec3(1,0,1)), f.x), mix(h3(i+vec3(0,1,1)), h3(i+vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec3 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a*n3(p); p = p*2.03 + vec3(1.7, 9.2, 3.1); a *= 0.5; } return s; }`,rS=`varying vec3 vP; varying vec3 vV;
void main(){ vP = position; vec4 mv = modelViewMatrix*vec4(position,1.0); vV = -mv.xyz; gl_Position = projectionMatrix*mv; }`,oS=`
uniform sampler2D uAlb, uDep, uGlow; uniform vec3 uC, uE, uN, uSun, uSeaNear; uniform float uW, uTime, uClouds, uAlt, uBaked;
uniform vec4 uSign[12]; uniform vec4 uSignF[12];   // where a leviathan's sign is (xyz) and what it is (w); the way it faces (xyz) and its size (w)
varying vec3 vP; varying vec3 vV;
${sS}
void main(){
  vec3 d = normalize(vP);
  float ndl = dot(d, uSun), day = smoothstep(-0.1, 0.2, ndl);
  // the uncharted world: dim and mottled \u2014 nothing here has been written yet
  float m = fbm(d*4.0)*0.7 + fbm(d*19.0 + 3.0)*0.3;
  vec3 unk = mix(vec3(0.030, 0.048, 0.066), vec3(0.085, 0.10, 0.11), smoothstep(0.38, 0.72, m));
  float cd = dot(d, uC);
  vec2 uv = cd > 0.0 ? vec2(dot(d, uE), dot(d, uN)) / cd / uW : vec2(1e3);
  float r = max(abs(uv.x), abs(uv.y));
  vec3 sea = uBaked > 0.5 ? uSeaNear : vec3(0.05, 0.11, 0.15);
  vec3 col = mix(unk, sea, smoothstep(4.0, 0.6, r));
  float known = 0.0, glow = 0.0;
  vec3 prelit = uSeaNear;   // the map's picture is already lit for this moment, so near the known lands it's shown as it is
  if (r < 0.5) {
    vec2 mp = vec2(0.5 + uv.x, 0.5 - uv.y);
    float dep = texture2D(uDep, mp).r;
    vec3 kc;
    if (uBaked > 0.5) {
      prelit = mix(texture2D(uAlb, vec2(mp.x, 1.0 - mp.y)).rgb, uSeaNear, smoothstep(0.455, 0.5, r));
      // the known lands exactly as the 3D map paints them right now (season, snow, ice, rivers), seen from straight above
      kc = mix(texture2D(uAlb, vec2(mp.x, 1.0 - mp.y)).rgb, uSeaNear, smoothstep(0.455, 0.5, r));
    } else {
      vec3 water = mix(mix(vec3(0.20, 0.31, 0.32), sea, smoothstep(0.0, 0.5, dep)), sea, smoothstep(0.3, 0.5, r));
      kc = mix(texture2D(uAlb, mp).rgb, water, smoothstep(0.0, 0.006, dep));
    }
    known = smoothstep(0.5, 0.47, r);
    col = mix(col, kc, known);
    glow = texture2D(uGlow, mp).r * known;
  }
  // the signs of the leviathans out in the uncharted world (kinds: 1 petals, 2 storm, 3 steam, 4 mist, 5 grey water, 6 wake, 7 reef)
  float storm = 0.0, flick = 0.0, steam = 0.0, hot = 0.0, mist = 0.0, foam = 0.0;
  vec3 stainCol = vec3(0.0); float stain = 0.0;
  for (int i = 0; i < 12; i++) {
    vec4 sg = uSign[i];
    if (sg.w < 0.5 || dot(d, sg.xyz) < 0.995) continue;
    vec3 b = sg.xyz, e1 = normalize(cross(vec3(0.0, 1.0, 0.0), b)), n1 = cross(b, e1);
    vec2 q = vec2(dot(d, e1), dot(d, n1));
    vec3 f = uSignF[i].xyz; float k = uSignF[i].w; vec2 fq = normalize(vec2(dot(f, e1), dot(f, n1)) + 1e-6);
    float al = dot(q, fq), sd = dot(q, vec2(-fq.y, fq.x)), bh = max(-al, 0.0);
    if (sg.w < 1.5) {          // Haven: its blossom drifts out behind it, a pale pink slick over a thousand kilometres long
      float a = smoothstep(0.0012, -0.0004, al)*exp(-bh/0.012)*exp(-pow(sd/(0.0012 + bh*0.16), 2.0));
      a *= 0.45 + 0.8*fbm(vec3(al*500.0, sd*1400.0, 2.0));
      if (a > stain) { stain = a; stainCol = vec3(0.80, 0.56, 0.64); }
    } else if (sg.w < 2.5) {   // Fork: a great storm turning round the serpent, about 3,000 km across
      vec2 p = q/0.022; float r = length(p);
      float ang = 2.6*log(max(r, 0.04)) - uTime*0.04;          // twisted tighter toward the eye, so any cloud becomes a spiral arm
      vec2 pr = vec2(cos(ang)*p.x - sin(ang)*p.y, sin(ang)*p.x + cos(ang)*p.y);
      float nz = fbm(vec3(pr*3.0, 4.0) + b*9.0), nz2 = fbm(vec3(pr*9.0, 7.0) + b*5.0);
      float arms = 0.5 + 0.5*sin(atan(pr.y, pr.x)*2.0 + r*1.5);
      float dens = smoothstep(1.25, 0.45, r)*smoothstep(0.05, 0.14, r)*clamp(nz*1.25 + arms*0.4 + nz2*0.25 - 0.38, 0.0, 1.0);
      storm = max(storm, clamp(dens*1.7, 0.0, 1.0));
      vec2 cell = floor(p*14.0), fp = fract(p*14.0) - 0.5;       // lightning: small flashes coming and going across it
      flick = max(flick, step(0.975, h3(vec3(cell, floor(uTime*5.0))))*smoothstep(0.45, 0.0, length(fp))*smoothstep(1.0, 0.3, r));
    } else if (sg.w < 3.5) {   // Brand: a plume of steam off the boiling sea, glowing orange at its root by night
      float a = smoothstep(0.0008, -0.0003, al)*exp(-bh/0.006)*exp(-pow(sd/(0.0009 + bh*0.35), 2.0));
      steam = max(steam, clamp(a*(0.55 + 0.8*fbm(vec3(al*700.0, sd*900.0, 5.0) - vec3(uTime*0.02, 0.0, 0.0))), 0.0, 1.0));
      hot = max(hot, exp(-dot(q, q)/(0.0006*0.0006)));
    } else if (sg.w < 4.5) {   // Drowse: a bank of pale dream-mist lying on the still water, hundreds of kilometres wide
      float r = length(q)/0.008;
      mist = max(mist, smoothstep(1.0, 0.25, r)*(0.4 + 0.8*fbm(vec3(q*600.0, 9.0) + vec3(0.0, uTime*0.004, 0.0))));
    } else if (sg.w < 5.5) {   // Fester: grey dead water round it and along its drift
      float a = max(exp(-dot(q, q)/(0.002*0.002)), smoothstep(0.0012, -0.0004, al)*exp(-bh/0.008)*exp(-pow(sd/(0.0016 + bh*0.2), 2.0)));
      a *= 0.6 + 0.6*fbm(vec3(q*900.0, 3.0));
      if (a > stain) { stain = a; stainCol = vec3(0.17, 0.18, 0.15); }
    } else if (sg.w < 6.5) {   // a wake: the white V and churned water behind something huge swimming
      float L = 0.004*k;
      float kel = abs(abs(sd) - bh*0.36), w0 = 0.00012 + bh*0.02;
      float vee = smoothstep(w0, 0.0, kel)*smoothstep(-0.0002, 0.0004, -al)*exp(-bh/L);
      float trail = smoothstep(-0.0002, 0.0006, -al)*exp(-bh/(L*0.5))*exp(-pow(sd/(0.0003 + bh*0.05), 2.0));
      foam = max(foam, clamp((vee*0.8 + trail)*(0.55 + 0.6*fbm(vec3(q*2500.0, 6.0))), 0.0, 1.0));
    } else {                   // Clutch: turquoise shallows of a reef that moves
      float r = length(q)/0.006;
      float a = smoothstep(1.0, 0.3, r)*smoothstep(0.45, 0.62, fbm(vec3(q*900.0, 1.0) + b*4.0));
      if (a > stain) { stain = a; stainCol = vec3(0.16, 0.50, 0.50); }
    }
  }
  col = mix(col, stainCol, clamp(stain, 0.0, 1.0)*0.85);
  col = mix(col, vec3(0.85, 0.90, 0.95), foam*0.8);
  float nightSign = max(foam, stain)*(1.0 - day);
  // the night side: lit faintly by the moons and stars, so the world is dark there but never quite black
  vec3 lit = col*(vec3(0.08, 0.10, 0.16)*(1.0 - day) + 0.035 + 1.15*max(ndl, 0.0)) + col*vec3(0.30, 0.10, 0.03)*smoothstep(0.22, 0.0, abs(ndl));
  float pre = uBaked*smoothstep(3.5, 0.5, r);
  lit = mix(lit, prelit, pre);
  glow *= 1.0 - pre;
  // weather over the whole world, thinner over the known lands and gone when you're down near the map
  float cl = fbm(d*13.0 + vec3(uTime*0.004, 0.0, uTime*0.002)) * 0.75 + fbm(d*41.0 - vec3(0.0, uTime*0.003, 0.0)) * 0.25;
  float cloud = smoothstep(0.54, 0.72, cl) * uClouds * mix(0.8, 0.15, smoothstep(3.0, 0.4, r)) * smoothstep(0.02, 0.14, uAlt);
  vec3 cc = vec3(0.92, 0.93, 0.95)*(0.03 + 1.05*max(ndl, 0.0)) + vec3(0.40, 0.15, 0.05)*smoothstep(0.22, 0.0, abs(ndl))*0.4;
  lit = mix(lit, cc, cloud*0.85);
  vec3 sc = vec3(0.62, 0.64, 0.70)*(0.03 + 1.0*max(ndl, 0.0)) + vec3(0.40, 0.15, 0.05)*smoothstep(0.22, 0.0, abs(ndl))*0.3;
  lit = mix(lit, sc, storm*0.92);
  lit += vec3(0.62, 0.50, 1.0)*flick*storm*(1.0 - 0.7*day)*1.3;   // lightning in the storm
  lit = mix(lit, cc, steam*0.85);
  lit = mix(lit, vec3(0.80, 0.78, 0.88)*(0.03 + 1.0*max(ndl, 0.0)), clamp(mist, 0.0, 1.0)*0.75);
  lit += vec3(1.0, 0.40, 0.10)*hot*(1.0 - day)*1.2;
  lit += vec3(0.10, 0.12, 0.17)*nightSign*0.9;
  lit += vec3(1.0, 0.35, 0.08)*glow*(1.0 - day)*1.4;            // the Ashward's lava, seen from space at night
  float rim = pow(1.0 - max(dot(normalize(cameraPosition - vP), d), 0.0), 5.0);
  lit = mix(lit, vec3(0.30, 0.48, 0.85)*(0.15 + 0.85*day), rim*0.45*smoothstep(-0.3, 0.3, ndl));
  gl_FragColor = vec4(lit, 1.0);
}`,aS=`varying vec3 vN; varying vec3 vV; varying vec3 vW;
void main(){ vW = normalize(position); vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.0); vV = -mv.xyz; gl_Position = projectionMatrix*mv; }`,lS=`uniform vec3 uSun; varying vec3 vN; varying vec3 vV; varying vec3 vW;
void main(){ float f = 1.0 - max(dot(normalize(vN), normalize(vV)), 0.0); float a = pow(f, 3.0);
  float s = dot(vW, uSun), lit = smoothstep(-0.3, 0.3, s);
  vec3 c = mix(vec3(0.28, 0.48, 0.9), vec3(1.0, 0.55, 0.3), smoothstep(0.35, 0.0, s)*lit);
  gl_FragColor = vec4(c*a*lit*1.3, 1.0); }`,cS=`uniform vec3 uSun; uniform float uVis, uPx; varying float vA;
void main(){ vA = smoothstep(0.05, -0.15, dot(normalize(position), uSun))*uVis; vec4 mv = modelViewMatrix*vec4(position,1.0); gl_PointSize = 3.0*uPx; gl_Position = projectionMatrix*mv; }`,uS="varying float vA; void main(){ vec2 q = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.1, length(q))*vA; if (a < 0.01) discard; gl_FragColor = vec4(vec3(1.0, 0.72, 0.38)*a, 1.0); }";function nx(s,e,t){let n=new Hi,i=new Bt(45,1,.0015,400),r=new A(0,0,1),a={uAlb:{value:e.albedo},uDep:{value:e.depth},uGlow:{value:e.glow},uC:{value:qu},uE:{value:zf},uN:{value:Hf},uSun:{value:r},uW:{value:kf},uTime:{value:0},uClouds:{value:1},uAlt:{value:1},uBaked:{value:0},uSeaNear:{value:new de(.05,.11,.15)},uSign:{value:Array.from({length:12},()=>new st)},uSignF:{value:Array.from({length:12},()=>new st)}},l=new lt(new fi(1,256,128),new _t({vertexShader:rS,fragmentShader:oS,uniforms:a}));n.add(l);let c=new lt(new fi(1.03,128,64),new _t({vertexShader:aS,fragmentShader:lS,uniforms:{uSun:{value:r}},blending:Hs,transparent:!0,depthWrite:!1}));n.add(c);let u=new Xs(16777215,2.2);n.add(u),n.add(new To(16777215,.04));let h=new lt(new fi(.3,48,24),new Lr({color:14276300}));n.add(h);let d=new lt(new fi(.1,32,16),new Lr({color:12080442}));n.add(d);let f=new Ke,p=[],x=[],g=11,m=()=>(g=g*16807%2147483647)/2147483647;for(let w=0;w<2600;w++){let M=new A(m()*2-1,m()*2-1,m()*2-1).normalize().multiplyScalar(150);p.push(M.x,M.y,M.z);let L=.25+m()**3*.9;x.push(L,L,L*(.9+m()*.2))}f.setAttribute("position",new Be(p,3)),f.setAttribute("color",new Be(x,3)),n.add(new Yn(f,new vs({size:1.6,sizeAttenuation:!1,vertexColors:!0,depthWrite:!1})));let _=new Ke,y=[];t.filter(w=>w.kind==="place").forEach(w=>{let M=Vf(w.x,w.y).multiplyScalar(1.0004);y.push(M.x,M.y,M.z)}),_.setAttribute("position",new Be(y,3));let v=new Yn(_,new _t({vertexShader:cS,fragmentShader:uS,uniforms:{uSun:{value:r},uVis:{value:1},uPx:{value:1}},transparent:!0,depthWrite:!1,blending:Hs}));n.add(v);let R={lat:Lo,lon:Ki,alt:2.6,roll:0,anim:null},b=new A;function C(w,M){let L=Ki-(w-.5)*Math.PI*2,H=8*Math.PI/180;Ss(H,L,r),u.position.copy(r).multiplyScalar(10);let F=(V,k,B)=>Ss(B,Ki-(w+V-.5)*Math.PI*2,new A).multiplyScalar(k);h.position.copy(F(.5+M/29.5,4.6,.09)),d.position.copy(F(.42+M/9,2.7,-.05))}function E(){let w=Ss(R.lat,R.lon);i.position.copy(w).multiplyScalar(1+R.alt);let M=Qg(R.lat,R.lon).applyAxisAngle(w,R.roll);i.up.copy(M),i.lookAt(0,0,0)}return{G:R,scene:n,camera:i,C:qu,resize(w,M){i.aspect=w/M,i.updateProjectionMatrix(),v.material.uniforms.uPx.value=s.getPixelRatio()},update(w,M,L,H){if(a.uTime.value+=w,a.uAlt.value=R.alt,a.uClouds.value=H?1:0,R.roll*=Math.exp(-w*1.6),R.anim){let F=R.anim;F.t=Math.min(1,F.t+w/F.dur);let V=F.t<.5?4*F.t**3:1-(-2*F.t+2)**3/2;R.lat=F.from.lat+(F.to.lat-F.from.lat)*V,R.lon=F.from.lon+Gf(F.to.lon-F.from.lon)*V,R.alt=Math.exp(Math.log(F.from.alt)+(Math.log(F.to.alt)-Math.log(F.from.alt))*V),F.t>=1&&(R.anim=null,F.done&&F.done())}C(M,L),v.material.uniforms.uVis.value=Math.min(1,.4/R.alt)*(R.alt<.03?R.alt/.03:1),E(),s.render(n,i)},render(){s.render(n,i)},project(w,M,L){let H=b.copy(i.position).normalize();if(w.dot(H)<.08)return null;let F=w.clone().project(i);return F.z>1?null:{x:(F.x*.5+.5)*M,y:(-F.y*.5+.5)*L}},sunDir:r,setBaked(w,M){a.uAlb.value=w,a.uBaked.value=1,a.uSeaNear.value.copy(M)},setSigns(w){let M={petals:1,storm:2,steam:3,mist:4,grey:5,wake:6,reef:7};a.uSign.value.forEach((L,H)=>{let F=w[H];F?(L.set(F.dir.x,F.dir.y,F.dir.z,M[F.kind]||0),a.uSignF.value[H].set(F.fwd.x,F.fwd.y,F.fwd.z,F.k||1)):L.set(0,0,0,0)})},dispose(){n.traverse(w=>{w.geometry&&w.geometry.dispose(),w.material&&w.material.dispose()})}}}function Wf(s,e){if(e===Rf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Io||e===qa){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Io)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Ku=class extends En{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new jf(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new ap(t)}),this.register(function(t){return new lp(t)}),this.register(function(t){return new cp(t)}),this.register(function(t){return new ep(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new np(t)}),this.register(function(t){return new ip(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new sp(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new op(t)}),this.register(function(t){return new rp(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new up(t)}),this.register(function(t){return new hp(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ii.extractUrlBase(e);o=Ii.resolveURL(c,this.path)}else o=Ii.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ti(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ax){try{o[pt.KHR_BINARY_GLTF]=new dp(e)}catch(h){i&&i(h);return}r=JSON.parse(o[pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new yp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case pt.KHR_MATERIALS_UNLIT:o[h]=new Zf;break;case pt.KHR_DRACO_MESH_COMPRESSION:o[h]=new fp(r,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:o[h]=new pp;break;case pt.KHR_MESH_QUANTIZATION:o[h]=new mp;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function hS(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Kf=class{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new de(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],vn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Xs(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Eo(u),c.distance=h;break;case"spot":c=new So(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,As(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Zf=class{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return bn}extendParams(e,t,n){let i=[];e.color=new de(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],vn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,hn))}return Promise.all(i)}},$f=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},jf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new se(a,a)}return Promise.all(r)}},Jf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Qf=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},ep=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new de(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],vn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,hn)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},tp=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},np=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new de().setRGB(a[0],a[1],a[2],vn),Promise.all(r)}},ip=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},sp=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new de().setRGB(a[0],a[1],a[2],vn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,hn)),Promise.all(r)}},rp=class{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},op=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},ap=class{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},lp=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},cp=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},up=class{constructor(e){this.name=pt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}},hp=class{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==wi.TRIANGLES&&c.mode!==wi.TRIANGLE_STRIP&&c.mode!==wi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let p of h){let x=new $e,g=new A,m=new Qt,_=new A(1,1,1),y=new yo(p.geometry,p.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,v),l.SCALE&&_.fromBufferAttribute(l.SCALE,v),y.setMatrixAt(v,x.compose(g,m,_));for(let v in l)if(v==="_COLOR_0"){let R=l[v];y.instanceColor=new hi(R.array,R.itemSize,R.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&p.geometry.setAttribute(v,l[v]);yt.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),f.push(y)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},ax="glTF",ja=12,ix={JSON:1313821514,BIN:5130562},dp=class{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ja),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ax)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ja,r=new DataView(e,ja),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===ix.JSON){let c=new Uint8Array(e,ja+o,a);this.content=n.decode(c)}else if(l===ix.BIN){let c=ja+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},fp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=xp[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=xp[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Do[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(let p in f.attributes){let x=f.attributes[p],g=l[p];g!==void 0&&(x.normalized=g)}h(f)},a,c,vn,d)})})}},pp=class{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},mp=class{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}},Zu=class extends ys{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,d=h*h,f=d*h,p=e*c,x=p-c,g=-2*f+3*d,m=f-d,_=1-g,y=m-d+h;for(let v=0;v!==a;v++){let R=o[x+v+a],b=o[x+v+l]*u,C=o[p+v+a],E=o[p+v]*u;r[v]=_*R+y*b+g*C+m*E}return r}},dS=new Qt,gp=class extends Zu{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return dS.fromArray(r).normalize().toArray(r),r}},wi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Do={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},sx={9728:Yt,9729:xt,9984:Wa,9985:us,9986:zs,9987:on},rx={33071:dn,33648:_r,10497:Wn},Xf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},xp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ys={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},fS={CUBICSPLINE:void 0,LINEAR:Sr,STEP:br},qf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function pS(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ws({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ci})),s.DefaultMaterial}function Nr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function As(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function mS(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(d)}if(i){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function gS(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function xS(s){let e,t=s.extensions&&s.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Yf(t.attributes):e=s.indices+":"+Yf(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Yf(s.targets[n]);return e}function Yf(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function vp(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function vS(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var yS=new $e,yp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new hS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator!="undefined"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap=="undefined"||n&&i<17||r&&o<98?this.textureLoader=new Oa(this.options.manager):this.textureLoader=new ka(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ti(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Nr(r,a,i),As(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ii.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Xf[i.type],a=Do[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ye(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Xf[i.type],c=Do[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,g;if(f&&f!==h){let m=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,y=t.cache.get(_);y||(x=new c(a,m*f,i.count*f/u),y=new xs(x,f/u),t.cache.add(_,y)),g=new Vi(y,l,d%f/u,p)}else a===null?x=new c(i.count*l):x=new c(a,d,i.count*l),g=new Ye(x,l,p);if(i.sparse!==void 0){let m=Xf.SCALAR,_=Do[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,R=new _(o[1],y,i.sparse.count*m),b=new c(o[2],v,i.sparse.count*l);a!==null&&(g=new Ye(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let C=0,E=R.length;C<E;C++){let w=R[C];if(g.setX(w,b[C*l]),l>=2&&g.setY(w,b[C*l+1]),l>=3&&g.setZ(w,b[C*l+2]),l>=4&&g.setW(w,b[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=sx[d.magFilter]||xt,u.minFilter=sx[d.minFilter]||on,u.wrapS=rx[d.wrapS]||Wn,u.wrapT=rx[d.wrapT]||Wn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Yt&&u.minFilter!==xt,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(x){let g=new Kt(x);g.needsUpdate=!0,d(g)}),t.load(Ii.resolveURL(h,r.path),p,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),As(h,o),h.userData.mimeType=o.mimeType||vS(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[pt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new vs,en.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new zt,en.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ws}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[pt.KHR_MATERIALS_UNLIT]){let h=i[pt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new de(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],vn),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,hn)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Un);let u=r.alphaMode||qf.OPAQUE;if(u===qf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===qf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==bn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new se(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==bn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==bn){let h=r.emissiveFactor;a.emissive=new de().setRGB(h[0],h[1],h[2],vn)}return r.emissiveTexture!==void 0&&o!==bn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,hn)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),As(h,r),t.associations.set(h,{materials:e}),r.extensions&&Nr(i,h,r),h})}createUniqueName(e){let t=Et.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return ox(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=xS(c),h=i[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=ox(new Ke,c,t),i[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?pS(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,p=u.length;f<p;f++){let x=u[f],g=o[f],m,_=c[f];if(g.mode===wi.TRIANGLES||g.mode===wi.TRIANGLE_STRIP||g.mode===wi.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new xo(x,_):new lt(x,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===wi.TRIANGLE_STRIP?m.geometry=Wf(m.geometry,qa):g.mode===wi.TRIANGLE_FAN&&(m.geometry=Wf(m.geometry,Io));else if(g.mode===wi.LINES)m=new On(x,_);else if(g.mode===wi.LINE_STRIP)m=new Sn(x,_);else if(g.mode===wi.LINE_LOOP)m=new _o(x,_);else if(g.mode===wi.POINTS)m=new Yn(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&gS(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),As(m,r),g.extensions&&Nr(i,m,g),t.assignFinalMaterial(m),h.push(m)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Nr(i,h[0],r),h[0];let d=new qt;r.extensions&&Nr(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bt(Ka.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new zi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),As(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new $e;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new vo(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){let f=i.channels[h],p=i.samplers[f.sampler],x=f.target,g=x.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,_=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(p),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],p=h[2],x=h[3],g=h[4],m=[];for(let _=0,y=d.length;_<y;_++){let v=d[_],R=f[_],b=p[_],C=x[_],E=g[_];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let w=n._createAnimationTracks(v,R,b,C,E);if(w)for(let M=0;M<w.length;M++)m.push(w[M])}return new ws(r,void 0,m)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,yS)});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Rr:c.length>1?u=new qt:c.length===1?u=c[0]:u=new yt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),As(u,r),r.extensions&&Nr(n,u,r),r.matrix!==void 0){let h=new $e;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new qt;n.name&&(r.name=i.createUniqueName(n.name)),As(r,n),n.extensions&&Nr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,f]of i.associations)(d instanceof en||d instanceof Kt)&&h.set(d,f);return u.traverse(d=>{let f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];Ys[r.path]===Ys.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Ys[r.path]){case Ys.weights:c=Gi;break;case Ys.rotation:c=Wi;break;case Ys.position:case Ys.scale:c=Xi;break;default:switch(n.itemSize){case 1:c=Gi;break;case 2:case 3:default:c=Xi;break}break}let u=i.interpolation!==void 0?fS[i.interpolation]:Sr,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let p=new c(l[d]+"."+Ys[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=vp(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Wi?gp:Zu;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function _S(s,e,t){let n=e.attributes,i=new Gt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new A(l[0],l[1],l[2]),new A(c[0],c[1],c[2])),a.normalized){let u=vp(Do[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new A,l=new A;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=vp(Do[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new fn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function ox(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=xp[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return ft.workingColorSpace!==vn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),As(s,e),_S(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?mS(s,e.targets,t):s})}var Cn={lowBase:1100,lowTop:2500,mid:4800,high:9500,towerBase:2600,towerTop:11500};function lx(){let e=new Uint8Array(262144),t=(o,a,l)=>{let c=o*374761393+a*668265263+l*982451653|0;return c=Math.imul(c^c>>>13,1274126177),((c^c>>>16)>>>0)/4294967296},n=(o,a,l,c)=>{let u=Math.floor(o),h=Math.floor(a),d=o-u,f=a-h,p=d*d*(3-2*d),x=f*f*(3-2*f),g=(m,_)=>t(((u+m)%l+l)%l,((h+_)%l+l)%l,c);return g(0,0)*(1-p)*(1-x)+g(1,0)*p*(1-x)+g(0,1)*(1-p)*x+g(1,1)*p*x},i=(o,a,l,c,u)=>{let h=0,d=.5,f=0,p=u;for(let x=0;x<l;x++)h+=d*n(o*p,a*p,p,c+x),f+=d,d*=.5,p*=2;return h/f};for(let o=0;o<256;o++)for(let a=0;a<256;a++){let l=a/256,c=o/256,u=(o*256+a)*4,h=i(l,c,5,1,4),d=i(l,c,4,9,8),f=i(l,c,4,17,16),p=1-Math.abs(i(l,c,4,25,4)*2-1);e[u]=Math.min(255,(h*.75+p*.25)*255),e[u+1]=f*255,e[u+2]=d*255,e[u+3]=i(l,c*.25,4,33,8)*255}for(let o=0;o<4;o++){let a=255,l=0;for(let c=o;c<e.length;c+=4)a=Math.min(a,e[c]),l=Math.max(l,e[c]);for(let c=o;c<e.length;c+=4)e[c]=(e[c]-a)*255/Math.max(1,l-a)}let r=new Wt(e,256,256,Jt);return r.wrapS=r.wrapT=Wn,r.magFilter=xt,r.minFilter=on,r.generateMipmaps=!0,r.needsUpdate=!0,r}function _p(s){let e=new Wt(new Uint8Array(s*s*4),s,s,Jt);return e.magFilter=xt,e.minFilter=xt,e.wrapS=e.wrapT=dn,e.needsUpdate=!0,e}function cx(){return{uWxA:{value:null},uWxB:{value:null},uWxNoise:{value:null},uWxOff:{value:new se},uWxOn:{value:1},uWxFlash:{value:new st(0,0,1,0)},uTide:{value:0},uFloodSpill:{value:0}}}var Ja=`
uniform sampler2D uWxA, uWxB, uWxNoise; uniform vec2 uWxOff; uniform float uWxOn, uTide, uFloodSpill; uniform vec4 uWxFlash;
// the weather fields: a = (low, mid, high, storm towers), b = (rain, temperature, fog, ash); xz in km, map centred on 0
vec4 wxA(vec2 xz){ return texture2D(uWxA, xz/1000.0 + 0.5); }
vec4 wxB(vec2 xz){ return texture2D(uWxB, xz/1000.0 + 0.5); }
// cloud shapes ride the wind; finer octaves drop out where they'd be smaller than a pixel
float wxShape(vec2 xz, float scale, float seed, float px){
  vec2 q = (xz + uWxOff)/scale;
  // three scales that never line up, bent by a slow warp, so no pattern ever repeats across the map
  vec2 w = (texture2D(uWxNoise, q*0.067 + seed*0.31 + 0.27).rb - 0.5)*1.8;
  float n = texture2D(uWxNoise, q*0.31 + w*0.45 + seed).r*0.58 + texture2D(uWxNoise, q*0.83 + w + seed*1.3).b*0.42;
  float fine = smoothstep(scale*0.4, scale*0.1, px);
  n = mix(n, n*0.82 + texture2D(uWxNoise, q*2.9 + w*1.5 + seed*1.7).g*0.18, fine);
  return n;
}
// how much cloud of a layer there is at xz, from 0 (clear) to 1 (thick), with a soft edge
float wxCover(float cover, float n, float soft){ return smoothstep(1.0 - cover - soft, 1.0 - cover + soft, n*0.92 + 0.04); }
float wxLow(vec2 xz, float px){ return wxCover(wxA(xz).r, wxShape(xz, 30.0, 0.0, px), 0.1); }
float wxMid(vec2 xz, float px){ return wxCover(wxA(xz).g, wxShape(xz, 85.0, 0.37, px), 0.12); }
float wxTower(vec2 xz, float px){ float t = wxA(xz).a; return smoothstep(0.25, 0.6, t*(0.55 + 0.7*wxShape(xz, 14.0, 0.71, px))); }
// the clouds' shadow on the ground at world point p (y in world units), looking up towards the sun
float wxShadow(vec3 p, float unit){
  if (uWxOn < 0.5) return 1.0;
  float sy = max(uSunDir.y, 0.10);
  vec2 s = uSunDir.xz/sy;
  vec2 q1 = p.xz + s*(1700.0*unit - p.y), q2 = p.xz + s*(4800.0*unit - p.y), q3 = p.xz + s*(6000.0*unit - p.y);
  float px = 2.0;
  float sh = wxLow(q1, px)*0.62 + wxMid(q2, px)*0.28 + wxTower(q3, px)*0.75;
  return 1.0 - clamp(sh, 0.0, 0.82)*smoothstep(0.0, 0.12, uSunDir.y);
}
`;var rt=1e3,wp=2.6,si=wp/1e3,ii=32,$u=8,MS=5,ux=2.6,mx=`
uniform sampler2D uPages, uPageTab;
uniform vec4 uTileInfo;            // tiles per side, samples per tile, border, atlas size in texels
uniform float uFineOn, uFullN;
float Hc(vec2 p){ return textureLod(uH, p, 0.0).r; }
float Hf(vec2 p, out float w){
  vec2 t = clamp(p, 0.0, 0.99999)*uTileInfo.x, ti = floor(t);
  vec4 e = textureLod(uPageTab, (ti + 0.5)/uTileInfo.x, 0.0);
  w = e.b*uFineOn;
  if (w < 0.004) { w = 0.0; return 0.0; }
  vec2 slot = floor(e.rg*255.0 + 0.5);
  vec2 q = (slot*(uTileInfo.y + 2.0*uTileInfo.z) + uTileInfo.z + (t - ti)*uTileInfo.y)/uTileInfo.w;
  return textureLod(uPages, q, 0.0).r;
}
// how rough the ground is at a finer scale than the data: rock and badlands most, farmland less, marsh and water none
float roughAt(vec4 m1, vec4 m2, vec4 m3){
  return (0.75 + 2.2*m1.b + 1.3*m2.b + 0.8*m2.g + 0.35*m1.r - 0.35*m1.g + 0.3*m2.a)*(1.0 - m1.a)*(1.0 - m3.r)*(1.0 - 0.6*m3.a);
}
// relief finer than the data, in metres; px is the ground size (km) of one pixel or vertex here
float Hd(vec2 p, float px, float rough){
  vec2 k = (p - 0.5)*uS;
  float d = (texture(uNoise, k/32.0).g - 0.5)*26.0*smoothstep(1.3, 0.55, px);
  d += (texture(uNoise, k/11.0 + 0.31).g - 0.5)*11.0*smoothstep(0.5, 0.2, px);
  d += (texture(uNoise, k/4.0 + 0.67).a - 0.5)*4.5*smoothstep(0.18, 0.07, px);
  d += (texture(uNoise, k/1.6 + 0.13).g - 0.5)*1.7*smoothstep(0.07, 0.028, px);
  return d*rough;
}`,Fr=`
uniform vec3 uSunDir, uSunCol, uAmbSky, uAmbGround, uMoonDir, uMoonCol, uFogCol, uHazeCol;
uniform float uFogDensity, uTime, uNight;
vec3 haze(vec3 c, vec3 wp){
  vec3 d = wp - cameraPosition; float dist = length(d);
  float f = 1.0 - exp(-uFogDensity*uFogDensity*dist*dist);
  float low = exp(-max(wp.y, 0.0)*0.18);                         // thicker near the sea
  f = clamp(f*(0.75 + 0.35*low), 0.0, 1.0);
  vec3 hc = mix(uHazeCol, uFogCol, smoothstep(0.0, 0.7, f));
  return mix(c, hc, f);
}
vec3 sat(vec3 c, float k){ float l = dot(c, vec3(0.299, 0.587, 0.114)); return mix(vec3(l), c, k); }
// a soft shoulder instead of a hard clip, so snow in full sun keeps its shading
vec3 shoulder(vec3 c){ vec3 o = max(c - 0.78, 0.0); return min(c, 0.78) + 0.22*(1.0 - exp(-o/0.3)); }
// painted light: a soft terminator, warm sun, cool blue-violet shade (never black)
vec3 paint(vec3 alb, vec3 n, float shadow, float ao){
  float ndl = dot(n, uSunDir);
  // flat ground gets the sun's full light; slopes facing it get more, slopes turned away fall into cool shade
  float lit = smoothstep(-0.12, 0.25, ndl)*(0.55 + 0.45*clamp(ndl/max(uSunDir.y, 0.25), 0.0, 1.5))*shadow;
  vec3 amb = mix(uAmbGround, uAmbSky, n.y*0.5 + 0.5) * ao;
  vec3 c = alb*amb*vec3(0.86, 0.92, 1.12)*0.62 + sat(alb, 1.25)*uSunCol*lit*0.95;
  c += alb*uMoonCol*max(dot(n, uMoonDir), 0.0)*shadow;
  // a painted-map relief light from the north-west, so the land keeps its shape even when the sun is behind you
  float rel = dot(n, normalize(vec3(-0.62, 0.72, -0.55)))/0.72;
  c *= mix(1.0, clamp(rel, 0.5, 1.35), 0.42);
  return c;
}`,bp=`
uniform sampler2D uNoise;
vec3 waterNormal(vec2 p, float calm){
  float t = uTime;
  vec2 a = p*0.9 + vec2(t*0.020, t*0.013), b = p*2.3 - vec2(t*0.031, -t*0.017);
  float e = 0.004;
  float h0 = texture2D(uNoise, a).g + 0.5*texture2D(uNoise, b).r;
  float hx = texture2D(uNoise, a + vec2(e, 0.0)).g + 0.5*texture2D(uNoise, b + vec2(e, 0.0)).r;
  float hz = texture2D(uNoise, a + vec2(0.0, e)).g + 0.5*texture2D(uNoise, b + vec2(0.0, e)).r;
  return normalize(vec3((h0 - hx)*calm*6.0, 1.0, (h0 - hz)*calm*6.0));
}
vec3 seaColour(float d, vec3 wp, float calm, float foamAmt){
  vec3 shallow = vec3(0.17, 0.53, 0.52), mid = vec3(0.05, 0.27, 0.35), deep = vec3(0.022, 0.085, 0.16);
  vec3 c = mix(shallow, mid, smoothstep(1.5, 110.0, d));
  c = mix(c, deep, smoothstep(110.0, 2200.0, d));
  float cont = fract(log2(d + 1.0)*1.5);                          // faint painted depth contours
  c *= 1.0 - 0.06*smoothstep(0.85, 1.0, cont)*smoothstep(4.0, 30.0, d);
  vec3 n = waterNormal(wp.xz*0.06, calm);
  vec3 v = normalize(cameraPosition - wp);
  vec3 amb = mix(uAmbGround, uAmbSky, 0.85);
  vec3 col = c*(amb*0.9 + uSunCol*max(uSunDir.y, 0.0)*0.75);
  float fr = pow(1.0 - max(dot(n, v), 0.0), 4.0);
  col = mix(col, uFogCol*0.95, fr*0.6);
  col += uSunCol*pow(max(dot(reflect(-uSunDir, n), v), 0.0), 120.0)*0.9;
  col += uMoonCol*pow(max(dot(reflect(-uMoonDir, n), v), 0.0), 70.0)*2.2;
  // breaking surf along the shore, drawn in painted strokes
  float foam = smoothstep(4.0, 0.3, d) * smoothstep(0.35, 0.75, texture2D(uNoise, wp.xz*0.5 + vec2(uTime*0.03, 0.0)).b + 0.25*sin(uTime*1.3 + d*2.0));
  col = mix(col, (amb + uSunCol*max(uSunDir.y, 0.0))*0.82, clamp(foam*foamAmt, 0.0, 0.8));
  return col;
}`,wS=`
attribute vec3 aTile;
uniform sampler2D uH, uM1, uM2, uM3, uNoise; uniform float uUnit, uS, uSplit, uG;
varying vec2 vUv; varying vec3 vW;
${mx}
void main(){
  // CDLOD: near the far edge of its range a tile's odd vertices slide onto its parent's grid, so neighbouring
  // tiles of different sizes meet exactly and nothing pops when a tile splits or joins
  vec2 g = position.xz*uG;
  vec2 uv0 = aTile.xy + position.xz*aTile.z;
  float w = aTile.z*uS;
  vec3 p0 = vec3((uv0.x - 0.5)*uS, max(Hc(uv0), 0.0)*uUnit, (uv0.y - 0.5)*uS);
  float far = uSplit*2.0*w;
  float morph = clamp((distance(cameraPosition, p0) - far*0.68)/(far*0.27), 0.0, 1.0);
  vec2 gm = g - fract(g*0.5)*2.0*morph;
  vec2 uv = aTile.xy + gm/uG*aTile.z;
  float wf; float hf = Hf(uv, wf);
  float h = mix(Hc(uv), hf, wf);
  if (h > 0.0) {
    float rough = roughAt(textureLod(uM1, uv, 0.0), textureLod(uM2, uv, 0.0), textureLod(uM3, uv, 0.0));
    h += Hd(uv, w/uG*(1.0 + morph), rough*smoothstep(0.0, 8.0, h));
  }
  float y = max(h, 0.0)*uUnit - position.y*aTile.z*uS*0.03;      // the skirt hangs below each tile's edge
  vUv = uv;
  vW = vec3((uv.x - 0.5)*uS, y, (uv.y - 0.5)*uS);
  gl_Position = projectionMatrix*viewMatrix*vec4(vW, 1.0);
}`,bS=`
uniform sampler2D uH, uM1, uM2, uM3, uCells;
uniform vec2 uTexel; uniform float uUnit, uS, uShadowSteps;
uniform vec3 uGrass, uLeaf, uField0, uField1, uField2;
uniform float uSnowLine, uLowSnow, uPaleSnow, uFlood, uPackIce, uLava, uLights, uFields, uAsh;
uniform vec4 uGrey; uniform float uDebug;
uniform sampler2D uRealm; uniform vec2 uRealmTexel; uniform float uBorders; uniform vec3 uRealmCol[8];
varying vec2 vUv; varying vec3 vW;
\${SKY}
\${WX}
\${WATER}
${mx}
float Hm(vec2 p){ return texture2D(uH, p).r; }      // the whole-map heights, mipmapped for distance
// hand-painted materials (a texture array): two scales, one turned, so no repeat shows
uniform highp sampler2DArray uMat; uniform vec3 uMatAvg[11]; uniform float uMatOn;
vec4 matS(float l, vec2 k, float sz){
  vec4 a = texture(uMat, vec3(k/sz, l));
  vec4 b = texture(uMat, vec3(mat2(0.80, 0.60, -0.60, 0.80)*k/(sz*5.3) + 0.37, l));
  return mix(a, b, 0.4);
}
// on slopes every material is also projected from the side, so nothing smears down a hillside (biplanar mapping)
vec4 matRock(float l, vec3 wp, vec3 n, float sz){
  vec4 top = matS(l, wp.xz, sz);
  float ws = smoothstep(0.8, 0.4, n.y);
  if (ws < 0.01) return top;
  vec2 sd = abs(n.x) > abs(n.z) ? wp.zy : wp.xy;
  return mix(top, matS(l, sd*vec2(1.0, 0.8), sz), ws);
}
// layers meet along their painted heights: the higher-standing paint shows through first
float hmix(float a, float hNew, float hOld){ return clamp(a + (hNew - hOld)*a*(1.0 - a)*2.6, 0.0, 1.0); }
vec3 tint(vec3 want, int l, float k){ return mix(vec3(1.0), clamp(want/max(uMatAvg[l], vec3(0.02)), 0.3, 2.6), k); }
float Hx(vec2 p, float fine, float px, float rough){
  float h = Hm(p);
  if (fine > 0.0) { float w; float hf = Hf(p, w); h = mix(h, hf, w*fine); }
  if (h > 0.0 && px < 1.3) h += Hd(p, px, rough*smoothstep(0.0, 8.0, h));
  return h;
}
float realmAt(vec2 p){ return floor(texture2D(uRealm, p).r*255.0 + 0.5); }
float sunShadow(vec2 uv, float y0){
  vec2 d2 = uSunDir.xz; float l = length(d2);
  if (uSunDir.y <= 0.0) return 0.0;
  if (l < 1e-3) return 1.0;
  d2 /= l; float rise = uSunDir.y/l;
  float s = 1.0, dist = 0.6;
  for (int i = 0; i < 7; i++){
    if (float(i) >= uShadowSteps) break;
    float hh = max(Hm(uv + d2*dist/uS), 0.0)*uUnit;
    float ray = y0 + rise*dist + 0.015*dist;
    s = min(s, clamp(1.0 - (hh - ray)/(0.04 + 0.05*dist), 0.0, 1.0));
    dist *= 2.0;
  }
  return s;
}
void main(){
  vec2 uv = vUv;
  vec2 fw = fwidth(uv);
  float fwm = max(fw.x, fw.y), px = fwm*uS;
  vec4 m1 = texture2D(uM1, uv), m2 = texture2D(uM2, uv), m3 = texture2D(uM3, uv);
  float rough = roughAt(m1, m2, m3);
  // the full-resolution heights, where they've streamed in and a pixel is small enough to see them
  float fineW; Hf(uv, fineW);
  fineW *= smoothstep(3.0, 1.5, fwm*uFullN);
  float e = max(mix(uTexel.x, 1.0/uFullN, step(0.01, fineW)), fwm*0.9);
  float hc = Hx(uv, fineW, px, rough);
  float hl = Hx(uv - vec2(e, 0.0), fineW, px, rough), hr = Hx(uv + vec2(e, 0.0), fineW, px, rough);
  float hu = Hx(uv - vec2(0.0, e), fineW, px, rough), hd = Hx(uv + vec2(0.0, e), fineW, px, rough);
  float span = 2.0*e*uS;
  vec3 n = normalize(vec3((max(hl, 0.0) - max(hr, 0.0))*uUnit, span, (max(hu, 0.0) - max(hd, 0.0))*uUnit));
  float lap = (hl + hr + hu + hd - 4.0*hc)/(e*uS*1000.0);          // + in hollows, \u2212 on ridges
  float slope = 1.0 - n.y;
  float forest = m1.r, farm = m1.g, rock = m1.b, marsh = m1.a, sand = m2.r, volc = m2.g, barren = m2.b, tundra = m2.a;
  float river = m3.r, glow = m3.g, ice = m3.b, urban = m3.a;
  // rivers are thinner than a texel in places: take the strongest of a few nearby samples so they don't break into dashes
  vec2 rt = max(fw, uTexel*0.6);
  river = max(river, max(max(texture2D(uM3, uv + vec2(rt.x, 0.0)).r, texture2D(uM3, uv - vec2(rt.x, 0.0)).r), max(texture2D(uM3, uv + vec2(0.0, rt.y)).r, texture2D(uM3, uv - vec2(0.0, rt.y)).r))*0.9);

  // painted texture: big washes of colour, then brushwork, both pinned to the ground
  float wash = texture2D(uNoise, uv*5.0).r, wash2 = texture2D(uNoise, uv*23.0).r;
  // brushwork at whatever scale you're looking from: strokes stay a few dozen pixels long as you zoom
  float kmpp = max(max(fw.x, fw.y)*uS, 0.002);
  float lv = log2(kmpp*90.0), lf = floor(lv), lt = lv - lf;
  vec2 bp = vW.xz/exp2(lf), bp2 = bp*0.5;            // this scale and the next, blended so nothing jumps
  vec2 wo = vec2(wash*0.7, 0.0);
  float brush = mix(texture2D(uNoise, bp*vec2(0.06, 0.12) + wo).b, texture2D(uNoise, bp2*vec2(0.06, 0.12) + wo).b, lt);
  float fine = mix(texture2D(uNoise, bp*0.6).g, texture2D(uNoise, bp2*0.6).g, lt);
  float detail = smoothstep(0.0004, 0.00012, max(fw.x, fw.y));     // close enough to see fields and treetops

  // ground cover
  vec3 grass = uGrass*(0.86 + 0.28*wash) * (0.94 + 0.12*brush);
  grass = mix(grass, grass*vec3(1.06, 1.0, 0.84), wash2*0.7);
  vec3 col = grass;
  // farmland: a patchwork of fields with dark hedgerows
  float fa = floor(texture2D(uCells, vW.xz*0.012).r*4.0)*0.785 + 0.3;   // each district's fields run their own way
  vec2 fp = mat2(cos(fa), sin(fa), -sin(fa), cos(fa))*vW.xz;
  vec4 cell = texture2D(uCells, fp*vec2(0.07, 0.16) + vec2(fine, brush)*0.04);   // strips of field, turned this way and that
  float pick = cell.r;
  vec3 fieldC = pick < 0.33 ? uField0 : pick < 0.66 ? uField1 : uField2;
  fieldC *= 0.9 + 0.2*fine;
  float hedge = smoothstep(0.05, 0.012, cell.g)*detail;
  fieldC = mix(fieldC, mix(uLeaf, grass, 0.4)*0.8, hedge*0.3);
  col = mix(col, mix(grass, fieldC, 0.35 + 0.65*detail), farm);
  // forests: dark clumped canopy; pines stay green, the broadleaf trees turn with the season
  vec4 can = texture2D(uCells, vW.xz*0.5 + 0.37);
  float pine = smoothstep(0.45, 0.62, wash2 + 0.25*slope*4.0 + 0.0005*hc);
  vec3 tree = mix(uLeaf, vec3(0.10, 0.20, 0.12), pine);
  float inGrey = step(uGrey.x, uv.x)*step(uv.x, uGrey.z)*step(uGrey.y, uv.y)*step(uv.y, uGrey.w);
  tree = mix(tree, mix(vec3(0.19, 0.26, 0.20), vec3(0.42, 0.16, 0.12), smoothstep(0.78, 0.95, fine)), inGrey*0.45);
  tree *= 0.72 + 0.5*mix(0.6, smoothstep(0.0, 0.5, can.b), detail);
  col = mix(col, tree, forest);
  // marsh: olive reeds and black pools
  vec3 reed = vec3(0.34, 0.37, 0.20)*(0.85 + 0.3*brush);
  reed = mix(reed, vec3(0.10, 0.17, 0.16), smoothstep(0.62, 0.72, fine*0.7 + wash2*0.3)*0.6);
  col = mix(col, reed, marsh);
  col = mix(col, vec3(0.80, 0.72, 0.53)*(0.9 + 0.2*fine), sand);
  vec3 barC = mix(vec3(0.70, 0.42, 0.20), vec3(0.85, 0.60, 0.33), smoothstep(0.3, 0.7, fract(hc*0.012 + wash*0.6)));
  col = mix(col, barC*(0.9 + 0.15*brush), barren);
  col = mix(col, vec3(0.55, 0.55, 0.45)*(0.88 + 0.24*wash2), tundra);
  // black basalt and obsidian, weathered flows going brown-grey, red scoria round the vents
  vec3 basalt = mix(vec3(0.075, 0.07, 0.072), vec3(0.20, 0.18, 0.165), smoothstep(0.3, 0.85, wash2*0.6 + fine*0.4));
  basalt = mix(basalt, vec3(0.34, 0.13, 0.07), smoothstep(0.25, 0.9, glow*2.0)*0.6);
  col = mix(col, basalt*(0.85 + 0.3*brush), volc);
  // bare rock on steep ground and high peaks, banded like painted strata
  vec3 rockC = mix(vec3(0.40, 0.37, 0.35), vec3(0.52, 0.47, 0.41), 0.5 + 0.5*sin(hc*0.025 + wash*9.0));
  rockC = mix(rockC, basalt*1.3, volc);
  float rk = clamp(rock + smoothstep(0.55, 0.78, slope*1.6 + 0.2*brush)*(1.0 - 0.75*forest), 0.0, 1.0);   // forest holds steep ground; only near-cliffs go bare
  col = mix(col, rockC*(0.85 + 0.3*brush), rk);
  // towns: a warm jumble of roofs
  vec3 roofs = mix(vec3(0.47, 0.30, 0.24), vec3(0.58, 0.56, 0.52), step(0.55, fine));
  col = mix(col, roofs*(0.8 + 0.4*can.r), urban*0.9);
  // snow and ice: the snow line moves with the season; the Pale has its own winter
  float snowN = wash*420.0 + brush*160.0;
  float warm = clamp(volc + barren + smoothstep(0.74, 0.80, uv.y), 0.0, 1.0);   // the Ashward and the Barrens rarely see snow
  float snowLine = uSnowLine + 2200.0*warm;
  float snow = smoothstep(snowLine - 140.0, snowLine + 160.0, hc + snowN - 200.0) * (1.0 - smoothstep(0.55, 0.85, slope*1.7));
  snow = max(snow, tundra*uPaleSnow*smoothstep(0.2, 0.5, wash*0.6 + uPaleSnow*0.6));
  snow = max(snow, 0.75*uLowSnow*smoothstep(0.62 - uLowSnow*0.45, 0.9 - uLowSnow*0.45, wash2*0.55 + wash*0.3 + fine*0.15)*(1.0 - marsh)*(1.0 - warm)*step(4.0, hc));
  snow = max(snow, ice);
  col = mix(col, mix(vec3(0.80, 0.84, 0.90), vec3(0.88, 0.90, 0.93), fine), clamp(snow, 0.0, 1.0)*(1.0 - glow));
  // the ash season: the rain brings the volcanoes' ash down over the Ashward like a grey snow
  float ashfall = uAsh*smoothstep(0.76, 0.81, uv.y)*(1.0 - glow)*smoothstep(0.3, 0.55, fine*0.4 + wash2*0.3 + 0.3*uAsh)*smoothstep(0.16, 0.04, slope);   // it settles on the gentle ground; steep gully walls stay black
  col = mix(col, vec3(0.42, 0.41, 0.40)*(0.85 + 0.3*fine), ashfall*0.8);

  // up close, hand-painted materials take over from the broad colours (terrain splatting, as real games do): the same
  // masks, slope and snow decide each layer; layers meet along their painted heights; the vegetation keeps the season
  float close = uMatOn*smoothstep(0.10, 0.025, px);
  if (close > 0.001) {
    vec2 k = vW.xz;
    vec4 t = matRock(0.0, vW, n, 0.06);
    vec3 tc = t.rgb*tint(grass, 0, 1.0); float th = t.a, a;
    if (farm > 0.01) { t = matS(2.0, fp, 0.05); a = hmix(farm, t.a, th); tc = mix(tc, t.rgb*tint(fieldC, 2, 0.9), a); th = mix(th, t.a, a); }
    if (forest > 0.01) { t = matRock(3.0, vW + 0.21, n, 0.14); a = hmix(forest, t.a, th); tc = mix(tc, t.rgb*tint(tree, 3, 1.0), a); th = mix(th, t.a, a); }
    if (marsh > 0.01) { t = matS(10.0, k, 0.10); a = hmix(marsh, t.a, th); tc = mix(tc, t.rgb*tint(reed, 10, 0.4), a); th = mix(th, t.a, a); }
    if (sand > 0.01) { t = matS(7.0, k, 0.08); a = hmix(sand, t.a, th); tc = mix(tc, t.rgb, a); th = mix(th, t.a, a); }
    if (barren > 0.01) { t = matRock(9.0, vW, n, 0.10); a = hmix(barren, t.a, th); tc = mix(tc, t.rgb*tint(barC, 9, 0.3), a); th = mix(th, t.a, a); }
    if (tundra > 0.01) { t = matRock(1.0, vW, n, 0.08); a = hmix(tundra, t.a, th); tc = mix(tc, t.rgb, a); th = mix(th, t.a, a); }
    if (volc > 0.01) { t = matRock(8.0, vW, n, 0.10); a = hmix(volc, t.a, th); tc = mix(tc, t.rgb, a); th = mix(th, t.a, a); }
    if (rk > 0.01) {
      vec4 r = matRock(4.0, vW, n, 0.16);
      vec4 sc = matRock(5.0, vW, n, 0.10);
      t = mix(r, sc, smoothstep(0.5, 0.25, slope*1.6)*0.85);        // loose scree on the gentler rocky ground, cliff faces on the steep
      t.rgb = mix(t.rgb, t.rgb*tint(basalt*1.6, 4, 1.0), volc);
      a = hmix(rk, t.a, th); tc = mix(tc, t.rgb, a); th = mix(th, t.a, a);
    }
    float sn = clamp(snow, 0.0, 1.0)*(1.0 - glow);
    if (sn > 0.01) { t = matRock(6.0, vW, n, 0.12); a = hmix(sn, t.a + 0.2, th); tc = mix(tc, t.rgb, a); }
    tc = mix(tc, tc*vec3(0.78, 0.77, 0.76), ashfall*0.6);
    col = mix(col, tc, close);
  }

  col *= 0.9 + 0.2*brush;   // brushwork over everything
  // light: cast shadows from the hills, darker hollows and brighter ridges
  float sh = sunShadow(uv, max(hc, 0.0)*uUnit);
  sh *= wxShadow(vW, uUnit);                                  // the clouds' shadows
  float ao = clamp(1.0 - lap*0.9, 0.55, 1.15);
  // shading only: gentle hills are lit as if a little steeper, the way relief maps and terrain renderers bring out
  // low relief, so rolling country reads even under a high sun; steep ground is lit as it is
  vec3 ns = normalize(vec3(n.x*2.0, n.y, n.z*2.0));
  ns = mix(ns, n, smoothstep(0.10, 0.35, slope));
  vec3 c = paint(col, ns, sh, ao);
  c *= 1.0 + clamp(-lap, 0.0, 0.6)*0.25*smoothstep(-0.05, 0.3, uSunDir.y);

  // rivers (wider in the spring floods)
  float rv = smoothstep(0.45 - uFlood*0.3, 0.7 - uFlood*0.3, river)*(1.0 - 0.9*clamp(snow, 0.0, 1.0));
  float frozen = smoothstep(800.0, 300.0, uSnowLine)*0.6;
  vec3 rcol = mix(seaColour(2.5, vW, 0.4, 0.0), vec3(0.85, 0.9, 0.95)*mix(uAmbSky, uSunCol, 0.5), frozen);
  c = mix(c, rcol, rv);
  // the Spring Floods: the Vell spills over the low, flat fields beside it \u2014 brown water, worst in a bad year [[03 > The Spring Floods]]
  float nearRiver = max(texture2D(uM3, uv, 4.5).r*2.2, texture2D(uM3, uv, 6.0).r*3.5);
  float spill = uFloodSpill*smoothstep(0.035, 0.18, nearRiver)*smoothstep(0.05, 0.015, slope)*(1.0 - rv)*step(0.5, hc)*smoothstep(0.3, 0.55, wash*0.7 + wash2*0.3 + 0.15);
  c = mix(c, mix(rcol, vec3(0.40, 0.34, 0.25)*mix(uAmbSky, uSunCol, 0.5)*1.4, 0.55), spill*0.85);
  // the Widow's Tides: the sea comes up over the Drownland flats when the moons line up [[03 > The Widow's Tides]]
  float flats = 1.0 + 6.0*marsh*smoothstep(0.04, 0.01, slope)*smoothstep(1.8, 3.6, uTide);   // on the Widow's Night the marsh flats go under, and far
  float tideW = (1.0 - step(0.5, abs(realmAt(uv) - 4.0)))*smoothstep(uTide*flats, uTide*flats - 0.6, hc)*step(-0.2, hc);
  c = mix(c, seaColour(0.6 + max(uTide - hc, 0.0), vW, 0.6, 0.6), tideW*0.9);
  c *= 1.0 - 0.12*wxB(vW.xz).r*uWxOn;                         // rain-dark ground

  // the sea, with a beach of shallow water over the sand
  float cw = fwidth(hc)*0.8 + 0.4;
  float wet = 1.0 - smoothstep(-cw, cw*0.5, hc);
  if (wet > 0.0) {
    float d = max(-hc, 0.0);
    vec3 sc = seaColour(d, vW, 1.0, 1.0);
    vec3 bed = paint(mix(vec3(0.62, 0.55, 0.42), col, 0.3), vec3(0.0, 1.0, 0.0), sh, 1.0);
    sc = mix(sc, bed, smoothstep(9.0, 0.0, d)*0.45);
    // the Rime Freeze: pack ice spreads out from the north shore over the shallows, past sight of land, with a ragged
    // edge that follows the sea floor \u2014 not a sheet to the horizon [[03 > The Rime Freeze]]
    float north = smoothstep(0.30, 0.08, uv.y)*smoothstep(0.0, 0.03, uv.y + (wash - 0.5)*0.02)*smoothstep(0.0, 0.03, min(uv.x, 1.0 - uv.x) + (wash2 - 0.5)*0.02);
    float reach = uPackIce*1000.0*north + (texture2D(uNoise, uv*1.3 + 0.37).g - 0.5)*1100.0 + (wash - 0.5)*420.0 + (wash2 - 0.5)*180.0;   // big lobes and bays, then ragged edges
    float iceEdge = north > 0.001 ? (reach - d)/8000.0 : -1.0;
    float pack = smoothstep(0.0, 0.012, iceEdge);
    vec4 floe = texture2D(uCells, vW.xz*0.25);
    vec3 iceC = paint(vec3(0.80, 0.87, 0.93)*(0.9 + 0.1*fine), vec3(0.0, 1.0, 0.0), sh, 1.0);
    iceC = mix(iceC, sc, smoothstep(0.05, 0.0, floe.g)*smoothstep(0.03, 0.0, iceEdge - 0.01));
    sc = mix(sc, iceC, pack);
    c = mix(c, sc, wet);
  }
  // lava and hot ground glow, brighter at night; town lights after dark
  float flick = 0.8 + 0.2*sin(uTime*5.0 + vW.x*1.7)*sin(uTime*2.3 + vW.z*1.3);
  c += vec3(1.0, 0.33, 0.06)*glow*uLava*flick*(0.7 + 1.2*(0.6 + 0.4*brush));
  // realm borders: each realm inks its own side of the line in its colours; claimed-but-unheld ground is hatched
  if (uBorders > 0.0) {
    vec2 wob = (texture2D(uNoise, uv*37.0).rg - 0.5)*uRealmTexel*3.0;
    vec2 q = uv + wob;
    float r0 = realmAt(q);
    if (r0 < 254.5) {
      float px = max(max(fw.x, fw.y)*1.6, uRealmTexel.x*0.5);
      float edge = 0.0;
      for (int k = 0; k < 4; k++) {
        vec2 d = k == 0 ? vec2(1.0, 0.0) : k == 1 ? vec2(-1.0, 0.0) : k == 2 ? vec2(0.0, 1.0) : vec2(0.0, -1.0);
        float r1 = realmAt(q + d*px);
        if (r1 < 254.5 && abs(r1 - r0) > 0.5) edge = 1.0;
      }
      vec3 rc = uRealmCol[int(r0)];
      c = mix(c, c*0.7 + rc*0.3*(0.5 + 0.5*dot(c, vec3(0.33))), 0.25*uBorders);
      if (r0 > 5.5) c = mix(c, c*0.78, step(0.55, fract((gl_FragCoord.x + gl_FragCoord.y)/10.0))*0.4*uBorders);
      c = mix(c, rc*(0.85 + 0.3*brush), edge*0.9*uBorders);
    }
  }
  float lamp = urban*smoothstep(0.62, 0.8, can.r*0.7 + fine*0.5)*uLights;
  c += vec3(1.0, 0.70, 0.35)*lamp*1.4;
  gl_FragColor = vec4(shoulder(haze(c, vW)), 1.0);
  if (uDebug > 0.5) gl_FragColor = vec4(uDebug > 1.5 ? vec3(hc/3000.0) : n*0.5 + 0.5, 1.0);
}`,SS="varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",ES=`uniform float uPackIce; varying vec3 vW;
\${SKY}
\${WX}
\${WATER}
void main(){
  vec2 uv = vW.xz/${rt.toFixed(1)} + 0.5;
  vec3 c = seaColour(2400.0, vW, 1.0, 0.0);
  c *= 0.6 + 0.4*wxShadow(vW, 0.0026);
  float wash = texture2D(uNoise, uv*5.0).r;
  gl_FragColor = vec4(shoulder(haze(c, vW)), 1.0);
}`,hx=s=>s.split("${SKY}").join(Fr).split("${WATER}").join(bp).split("${WX}").join(Ja);function gx(s){let e=s>>>0||1;return()=>(e=e*16807%2147483647)/2147483647}function TS(s=256){let e=gx(17),t=l=>{let c=new Float32Array(l*l);for(let u=0;u<c.length;u++)c[u]=e();return c},n=(l,c,u,h)=>{let d=Math.floor(u),f=Math.floor(h),p=u-d,x=h-f,g=p*p*(3-2*p),m=x*x*(3-2*x),_=(d%c+c)%c,y=(f%c+c)%c,v=(_+1)%c,R=(y+1)%c,b=l[y*c+_],C=l[y*c+v],E=l[R*c+_],w=l[R*c+v];return(b+(C-b)*g)*(1-m)+(E+(w-E)*g)*m},i=[4,8,16,32,64].map(l=>({p:l,g:t(l)})),r=[16,32,64,128].map(l=>({p:l,g:t(l)})),o=[{px:8,py:64},{px:16,py:128},{px:32,py:256}].map(l=>({...l,g:t(l.px*l.py)})),a=new Uint8Array(s*s*4);for(let l=0;l<s;l++)for(let c=0;c<s;c++){let u=c/s,h=l/s,d=0,f=.5,p=0;for(let v of i)d+=f*n(v.g,v.p,u*v.p,h*v.p),p+=f,f*=.5;d/=p;let x=0;f=.5,p=0;for(let v of r)x+=f*n(v.g,v.p,u*v.p,h*v.p),p+=f,f*=.55;x/=p;let g=0;f=.6,p=0;for(let v of o){let R=u*v.px,b=h*v.py,C=Math.floor(R),E=Math.floor(b),w=R-C,M=b-E,L=(k,B)=>v.g[(B%v.py+v.py)%v.py*v.px+(k%v.px+v.px)%v.px],H=w*w*(3-2*w),F=M*M*(3-2*M),V=(L(C,E)*(1-H)+L(C+1,E)*H)*(1-F)+(L(C,E+1)*(1-H)+L(C+1,E+1)*H)*F;g+=f*V,p+=f,f*=.5}g/=p;let m=0;f=.5,p=0;for(let v of r)m+=f*(1-Math.abs(n(v.g,v.p,u*v.p+7.3,h*v.p)*2-1)),p+=f,f*=.5;m/=p;let _=(l*s+c)*4,y=v=>Math.max(0,Math.min(255,Math.round(v*255)));a[_]=y((d-.5)*1.8+.5),a[_+1]=y((x-.5)*1.8+.5),a[_+2]=y((g-.5)*2+.5),a[_+3]=y(m)}return Sp(a,s,4,!0)}function AS(s=256,e=16){let t=gx(91),n=[];for(let o=0;o<e;o++)for(let a=0;a<e;a++)n.push([(a+.15+.7*t())/e,(o+.15+.7*t())/e,t()]);let i=new Uint8Array(s*s*4);for(let o=0;o<s;o++)for(let a=0;a<s;a++){let l=(a+.5)/s,c=(o+.5)/s,u=Math.floor(l*e),h=Math.floor(c*e),d=9,f=9,p=0;for(let g=-1;g<=1;g++)for(let m=-1;m<=1;m++){let _=(u+m+e)%e,y=(h+g+e)%e,v=n[y*e+_],R=v[0]+(u+m<0?-1:u+m>=e?1:0),b=v[1]+(h+g<0?-1:h+g>=e?1:0),C=Math.hypot(R-l,b-c)*e;C<d?(f=d,d=C,p=v[2]):C<f&&(f=C)}let x=(o*s+a)*4;i[x]=Math.round(p*255),i[x+1]=Math.min(255,Math.round((f-d)*.5*255)),i[x+2]=Math.min(255,Math.round(d*255)),i[x+3]=255}let r=Sp(i,s,4,!0);return r.minFilter=on,r}function Sp(s,e,t,n,i){let r=new Wt(s,e,e,t===4?Jt:Mi,i||Xn);return r.magFilter=xt,r.minFilter=on,r.generateMipmaps=!0,n?r.wrapS=r.wrapT=Wn:r.wrapS=r.wrapT=dn,r.anisotropy=4,r.needsUpdate=!0,r}function RS(s,e){let t=zu.toHalfFloat,n=[],i=s,r=e;for(;;){let a=new Uint16Array(r*r);for(let u=0;u<a.length;u++)a[u]=t(i[u]);if(n.push({data:a,width:r,height:r}),r===1)break;let l=r>>1,c=new Float32Array(l*l);for(let u=0;u<l;u++)for(let h=0;h<l;h++){let d=2*u*r+2*h;c[u*l+h]=(i[d]+i[d+1]+i[d+r]+i[d+r+1])*.25}i=c,r=l}let o=new Wt(n[0].data,e,e,Mi,Yi);return o.mipmaps=n,o.generateMipmaps=!1,o.magFilter=xt,o.minFilter=us,o.wrapS=o.wrapT=dn,o.needsUpdate=!0,o}function Mp(s,e,t){let n=new Uint8Array(e*e*4);for(let i=0;i<4;i++){let r=s[t*4+i];for(let o=0;o<e*e;o++)n[o*4+i]=r[o]}return Sp(n,e,4,!1)}var dx=11,fx=512;function CS(){let s=new ms(new Uint8Array(4),1,1,1);return s.needsUpdate=!0,s}function IS(s){return new Promise((e,t)=>{let n=new Image;n.onload=()=>e(n),n.onerror=t,n.src=s})}function px(s){let e=atob(s),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);let n=URL.createObjectURL(new Blob([t],{type:"image/jpeg"}));return IS(n).then(i=>(URL.revokeObjectURL(n),i),i=>{throw URL.revokeObjectURL(n),i})}function PS(s,e,t=!1){return e=typeof e=="function"?e:()=>!0,(window.MARROW_MATERIALS?Promise.resolve():new Promise((i,r)=>{let o=document.createElement("script");o.src="map/materials.js",o.onload=()=>{o.remove(),i()},o.onerror=a=>{o.remove(),r(a)},document.head.appendChild(o)})).then(()=>Promise.all([px(window.MARROW_MATERIALS.c),px(window.MARROW_MATERIALS.h)])).then(([i,r])=>{if(!e())return;let o=fx,a=fx*dx,l=document.createElement("canvas");l.width=o,l.height=a;let c=l.getContext("2d",{willReadFrequently:!0});c.drawImage(i,0,0);let u=c.getImageData(0,0,o,a).data,h=new Uint8Array(o*a*4);for(let g=0;g<o*a;g++)h[g*4]=u[g*4],h[g*4+1]=u[g*4+1],h[g*4+2]=u[g*4+2];u=null,i=null,c.clearRect(0,0,o,a),c.drawImage(r,0,0);let d=c.getImageData(0,0,o,a).data;for(let g=0;g<o*a;g++)h[g*4+3]=d[g*4];d=null,r=null;let f=o*o;s.uMatAvg.value.forEach((g,m)=>{let _=0,y=0,v=0;for(let b=m*f;b<(m+1)*f;b+=7)_+=h[b*4],y+=h[b*4+1],v+=h[b*4+2];let R=Math.ceil(f/7)*255;g.setRGB(_/R,y/R,v/R)});let p=new ms(h,o,o,dx);if(p.format=Jt,p.colorSpace=Fn,p.wrapS=p.wrapT=Wn,p.magFilter=xt,p.minFilter=on,p.generateMipmaps=!0,p.anisotropy=t?2:8,p.needsUpdate=!0,!e()){p.dispose();return}let x=s.uMat.value;s.uMat.value=p,s.uMatOn.value=1,x.dispose()})}function LS(s,e,t){if(!e.tiles||!e.tileHave)return null;let n=e.tiles,i=e.tileN,r=e.tileBorder,o=i+2*r,a=8,l=o*a,c=e.tileHave,u=new Wt(new Uint16Array(l*l),l,l,Mi,Yi);u.magFilter=u.minFilter=xt,u.generateMipmaps=!1,u.wrapS=u.wrapT=dn,u.needsUpdate=!0;let h=new Uint8Array(n*n*4),d=new Wt(h,n,n,Jt);d.magFilter=d.minFilter=Yt,d.generateMipmaps=!1,d.needsUpdate=!0,s.initTexture(u),Object.assign(t.uPages,{value:u}),t.uPageTab.value=d,t.uTileInfo.value.set(n,i,r,l),t.uFineOn.value=1;let f=new Map,p=new Array(a*a).fill(-1),x=new Map,g=0,m=0,_=[],y={loaded:0,resident:0,requests:0},v=new Map,R=(k,B,J)=>{let O=B*n+k,$=v.get(O);$&&(v.delete(O),$(J))};window.MARROW_TILE=R;function b(k){let B=k%n,J=k/n|0;return new Promise((O,$)=>{v.set(k,O);let he=document.createElement("script");he.src=`map/tiles/t_${B}_${J}.js`,he.async=!0,he.onload=()=>he.remove(),he.onerror=()=>{he.remove(),v.delete(k),$(new Error("tile "+k))},document.head.appendChild(he)})}let C=`
    const f32 = new Float32Array(1), u32 = new Uint32Array(f32.buffer);
    function toHalf(v){ f32[0] = v; const x = u32[0], s = (x >>> 16) & 0x8000; let e = ((x >>> 23) & 0xff) - 112, m = x & 0x7fffff;
      if (e <= 0) return s; if (e >= 31) return s | 0x7c00; return s | (e << 10) | ((m + 0x1000) >>> 13); }
    onmessage = async (ev) => {
      const { id, b64, P } = ev.data;
      try {
        const bin = atob(b64), raw = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) raw[i] = bin.charCodeAt(i);
        const st = new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate'));
        const r = new Uint16Array(await new Response(st).arrayBuffer());
        const out = new Uint16Array(P * P);
        let prev = new Int32Array(P), row = new Int32Array(P);
        for (let y = 0; y < P; y++) {
          for (let x = 0; x < P; x++) {
            const p = y && x ? row[x - 1] + prev[x] - prev[x - 1] : x ? row[x - 1] : y ? prev[x] : 0;
            const q = (r[y * P + x] + p) & 65535; row[x] = q; out[y * P + x] = toHalf(q * 0.2 - 6000);
          }
          const t = prev; prev = row; row = t;
        }
        postMessage({ id, out }, [out.buffer]);
      } catch (e) { postMessage({ id, err: String(e) }); }
    };`,E=null,w=0,M=new Map;try{E=new Worker(URL.createObjectURL(new Blob([C],{type:"text/javascript"}))),E.onmessage=k=>{let B=M.get(k.data.id);B&&(M.delete(k.data.id),k.data.err?B[1](new Error(k.data.err)):B[0](k.data.out))}}catch{E=null}async function L(k){let B=atob(k),J=new Uint8Array(B.length);for(let X=0;X<B.length;X++)J[X]=B.charCodeAt(X);let O=new Blob([J]).stream().pipeThrough(new DecompressionStream("deflate")),$=new Uint16Array(await new Response(O).arrayBuffer()),he=new Uint16Array(o*o),me=zu.toHalfFloat,ce=new Int32Array(o),Ee=new Int32Array(o);for(let X=0;X<o;X++){for(let K=0;K<o;K++){let re=X&&K?Ee[K-1]+ce[K]-ce[K-1]:K?Ee[K-1]:X?ce[K]:0,_e=$[X*o+K]+re&65535;Ee[K]=_e,he[X*o+K]=me(_e*.2-6e3)}let le=ce;ce=Ee,Ee=le}return he}function H(k){return E?new Promise((B,J)=>{let O=++w;M.set(O,[B,J]),E.postMessage({id:O,b64:k,P:o})}).catch(()=>(E=null,L(k))):L(k)}function F(k,B){let J=p.indexOf(-1);if(J<0){let he=-1,me=1/0;if(p.forEach((X,le)=>{let K=f.get(X);K&&K.used<g&&K.used<me&&(me=K.used,he=le)}),he<0)return!1;let ce=p[he],Ee=f.get(ce);Ee&&(Ee.slot=-1,h[ce*4+2]=0),J=he}p[J]=k;let O=new Wt(B,o,o,Mi,Yi);s.copyTextureToTexture(O,u,null,new se(J%a*o,(J/a|0)*o));let $=f.get(k);return $.slot=J,$.t0=performance.now(),h[k*4]=J%a,h[k*4+1]=J/a|0,h[k*4+2]=1,d.needsUpdate=!0,!0}function V(k){let B={half:null,slot:-1,used:g,t0:0,loading:!0};f.set(k,B),m++,y.requests++;let J=_.find($=>$.k===k);(J?Promise.resolve(J.half):b(k).then(H)).then($=>{m--,B.loading=!1,B.half=$,y.loaded++,J||(_.push({k,half:$}),_.length>40&&_.shift()),B.used>=g-2&&F(k,$)}).catch(()=>{m--,B.loading=!1,B.failed=!0})}return{stats:y,begin(){g++,x.clear()},want(k,B,J){let O=Math.min(n-1,Math.floor(B*n+1e-6))*n+Math.min(n-1,Math.floor(k*n+1e-6));if(c[O]!=="1")return;let $=x.get(O);($===void 0||J<$)&&x.set(O,J)},end(){let k=[...x.entries()].sort((O,$)=>O[1]-$[1]),B=performance.now();for(let[O]of k){let $=f.get(O);$?($.used=g,!$.loading&&$.slot<0&&$.half&&!$.failed&&F(O,$.half)):m<3&&V(O)}let J=!1;y.resident=0,p.forEach(O=>{if(O<0)return;let $=f.get(O);if(!$||$.slot<0)return;y.resident++;let he=Math.min(255,Math.round((B-$.t0)/350*255));h[O*4+2]!==Math.max(1,he)&&(h[O*4+2]=Math.max(1,he),J=!0)}),J&&(d.needsUpdate=!0);for(let[O,$]of f)$.slot<0&&!$.loading&&$.used<g-60&&f.delete(O)},dispose(){u.dispose(),d.dispose(),window.MARROW_TILE===R&&(window.MARROW_TILE=()=>{}),v.clear(),E&&E.terminate()}}}function DS(){let s=[],e=[],t=(a,l,c)=>(s.push(a/ii,c,l/ii),s.length/3-1),n=[];for(let a=0;a<=ii;a++)for(let l=0;l<=ii;l++)n.push(t(l,a,0));for(let a=0;a<ii;a++)for(let l=0;l<ii;l++){let c=n[a*(ii+1)+l],u=c+1,h=c+ii+1,d=h+1;e.push(c,h,u,u,h,d)}let i=a=>{for(let l=0;l<a.length-1;l++){let c=a[l],u=a[l+1],[h,d]=c,[f,p]=u,x=n[d*(ii+1)+h],g=n[p*(ii+1)+f],m=t(h,d,1),_=t(f,p,1);e.push(x,m,g,g,m,_,x,g,m,g,_,m)}},r=a=>{let l=[];for(let c=0;c<=ii;c++)l.push(a(c));return l};i(r(a=>[a,0])),i(r(a=>[a,ii])),i(r(a=>[0,a])),i(r(a=>[ii,a]));let o=new Ao;return o.setAttribute("position",new Be(s,3)),o.setIndex(e),o}function xx(s,e,t,n,i=!1){let r=TS(),o=AS(),a=Object.assign({uH:{value:null},uM1:{value:null},uM2:{value:null},uM3:{value:null},uNoise:{value:r},uCells:{value:o},uTexel:{value:new se},uUnit:{value:si},uS:{value:rt},uShadowSteps:{value:i?4:7},uGrass:{value:new de},uLeaf:{value:new de},uField0:{value:new de},uField1:{value:new de},uField2:{value:new de},uSnowLine:{value:3e3},uAsh:{value:0},uLowSnow:{value:0},uPaleSnow:{value:0},uFlood:{value:0},uPackIce:{value:0},uFields:{value:2},uLava:{value:1},uLights:{value:0},uDebug:{value:0},uRealm:{value:null},uRealmTexel:{value:new se(1/1024,1/1024)},uBorders:{value:0},uRealmCol:{value:Ep.map(ce=>new de(...ce))},uGrey:{value:new st(...t.greyroot||[0,0,0,0])},uSplit:{value:ux},uG:{value:ii},uMat:{value:CS()},uMatAvg:{value:Array.from({length:11},()=>new de(.5,.5,.5))},uMatOn:{value:0},uPages:{value:null},uPageTab:{value:null},uTileInfo:{value:new st(1,1,0,1)},uFineOn:{value:0},uFullN:{value:t.fullN||2048}},n),l=LS(s,t,a),c=!1,u=!1,h=0;function d(){u||c||Date.now()<h||(u=!0,PS(a,()=>!c,i).catch(()=>{u=!1,h=Date.now()+5e3}))}i||d();let f=new _t({vertexShader:wS,fragmentShader:hx(bS),uniforms:a}),p=DS(),x=i?420:900,g=new Float32Array(x*3),m=new hi(g,3);m.setUsage(If),p.setAttribute("aTile",m),p.instanceCount=0;let _=new lt(p,f);_.frustumCulled=!1;let y=6e4,v=-rt/2,R=rt/2,b=new Ke,C=[[-y,-y],[y,-y],[y,y],[-y,y],[v,v],[R,v],[R,R],[v,R]];b.setAttribute("position",new Be(C.flatMap(([ce,Ee])=>[ce,0,Ee]),3)),b.setIndex([0,4,1,1,4,5,1,5,2,2,5,6,2,6,3,3,6,7,3,7,0,0,7,4]);let E=new lt(b,new _t({vertexShader:SS,fragmentShader:hx(ES),uniforms:a}));E.frustumCulled=!1;let w=null,M=null;function L(ce){let Ee=[a.uH.value,a.uM1.value,a.uM2.value,a.uM3.value];w=ce,a.uH.value=RS(ce.h,ce.n),a.uTexel.value.set(1/ce.n,1/ce.n),a.uM1.value=Mp(ce.planes,ce.sn,0),a.uM2.value=Mp(ce.planes,ce.sn,1),a.uM3.value=Mp(ce.planes,ce.sn,2),Ee.forEach(_e=>_e&&_e.dispose()),M=[];let X=1<<$u,le=ce.n/X,K=new Float32Array(X*X),re=new Float32Array(X*X);for(let _e=0;_e<X;_e++)for(let Y=0;Y<X;Y++){let Ae=1e9,Ce=-1e9,ee=Math.max(0,Math.floor(Y*le)-1),fe=Math.min(ce.n-1,Math.ceil((Y+1)*le)+1),N=Math.max(0,Math.floor(_e*le)-1),be=Math.min(ce.n-1,Math.ceil((_e+1)*le)+1);for(let ue=N;ue<=be;ue++)for(let ye=ee;ye<=fe;ye++){let Me=Math.max(0,ce.h[ue*ce.n+ye])*si;Me<Ae&&(Ae=Me),Me>Ce&&(Ce=Me)}K[_e*X+Y]=Ae,re[_e*X+Y]=Ce}M[$u]={lo:K,hi:re};for(let _e=$u-1;_e>=0;_e--){let Y=1<<_e,Ae=M[_e+1],Ce=new Float32Array(Y*Y),ee=new Float32Array(Y*Y),fe=Y*2;for(let N=0;N<Y;N++)for(let be=0;be<Y;be++){let ue=[2*N*fe+2*be,2*N*fe+2*be+1,(2*N+1)*fe+2*be,(2*N+1)*fe+2*be+1];Ce[N*Y+be]=Math.min(...ue.map(ye=>Ae.lo[ye])),ee[N*Y+be]=Math.max(...ue.map(ye=>Ae.hi[ye]))}M[_e]={lo:Ce,hi:ee}}}if(L(e),e.realm){let ce=new Wt(e.realm,e.rn,e.rn,Mi,Xn);ce.magFilter=ce.minFilter=Yt,ce.generateMipmaps=!1,ce.needsUpdate=!0,a.uRealm.value=ce,a.uRealmTexel.value.set(1/e.rn,1/e.rn)}let H=new Gt,F=new gs,V=new $e,k=0;function B(ce,Ee,X,le){let K=1<<ce,re=1/K,_e=X*K+Ee,Y=(Ee*re-.5)*rt,Ae=(X*re-.5)*rt,Ce=re*rt;if(H.min.set(Y,M[ce].lo[_e]-Ce*.03,Ae),H.max.set(Y+Ce,M[ce].hi[_e]+.01,Ae+Ce),!!F.intersectsBox(H)){if(ce<$u&&H.distanceToPoint(le)<ux*Ce){B(ce+1,2*Ee,2*X,le),B(ce+1,2*Ee+1,2*X,le),B(ce+1,2*Ee,2*X+1,le),B(ce+1,2*Ee+1,2*X+1,le);return}k>=x||(g[k*3]=Ee*re,g[k*3+1]=X*re,g[k*3+2]=re,k++,l&&ce>=MS&&!J&&l.want(Y/rt+.5,Ae/rt+.5,H.distanceToPoint(le)))}}let J=!1;function O(ce,Ee){if(V.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),F.setFromProjectionMatrix(V),k=0,J=Ee!=null,l&&!J&&l.begin(),Ee!=null){let X=1<<Ee;for(let le=0;le<X&&k<x;le++)for(let K=0;K<X&&k<x;K++)g[k*3]=K/X,g[k*3+1]=le/X,g[k*3+2]=1/X,k++}else B(0,0,0,ce.position);return l&&!J&&l.end(),p.instanceCount=k,m.addUpdateRange(0,k*3),m.needsUpdate=!0,k}let $=(ce,Ee)=>w.at(ce,Ee),he=(ce,Ee)=>Math.max(0,w.at(ce,Ee))*si;function me(ce){let Ee=ce.origin,X=ce.direction,le=0,K=null,re=ee=>{let fe=Ee.clone().addScaledVector(X,ee);return fe.y-he(fe.x/rt+.5,fe.z/rt+.5)},_e=2e4,Y=Math.max(.2,Ee.y*.01),Ae=Y;if(re(0)<0)return null;for(;le<_e;){let ee=le+Ae,fe=re(ee);if(fe<=0){let N=le,be=ee;for(let ue=0;ue<24;ue++){let ye=(N+be)/2;re(ye)>0?N=ye:be=ye}return Ee.clone().addScaledVector(X,be)}if(le=ee,Ae=Math.max(Y,Math.min(fe*.5,40)),Ee.y+X.y*le<-1)break}return null}return{mesh:_,ocean:E,uniforms:a,update:O,setData:L,heightAt:$,groundY:he,hit:me,requestMaterials:d,get data(){return w},stream:l&&l.stats,dispose(){c=!0,l&&l.dispose(),a.uMat.value.dispose(),[a.uH.value,a.uM1.value,a.uM2.value,a.uM3.value,a.uRealm.value,r,o].forEach(ce=>ce&&ce.dispose()),p.dispose(),b.dispose(),f.dispose(),E.material.dispose()}}}var Ep=[[.55,.48,.4],[.62,.66,.72],[.8,.88,1],[.95,.68,.18],[.3,.82,.66],[.88,.16,.1],[.8,.7,.45],[.66,.7,.62]],vx=["The Warm Barrens \u2014 no one's","Kingdom of Varrow","The Pale Holds","The Deep Clans","The Tide Courts","The Ash Concord","The Sink \u2014 claimed by Varrow and the Deep Clans","Greyroot \u2014 claimed by Varrow, held by the Mycel"],Ur=(s,e,t)=>s.map((n,i)=>n+(e[i]-n)*t);function yx(s){let e=[.4,.52,.22],t=[.56,.52,.28],i=Ur([.45,.42,.32],e,Math.min(1,s.leaf*1.2));i=Ur(i,t,s.autumn*.7);let r=[.2,.38,.14],o=[.72,.45,.12],a=[.62,.22,.1],c=Ur([.33,.27,.23],r,s.leaf);c=Ur(c,Ur(o,a,.4),s.autumn*Math.min(1,s.leaf*2+.2));let u=[.4,.31,.22],x=[u,[.45,.55,.25],[.36,.53,.2],[.8,.66,.3],[.62,.52,.34],u],g=s.fields,m=Math.floor(g),_=g-m,y=C=>{let E=Math.floor(C)%5;return Ur(x[E],x[E+1],C-Math.floor(C))},v=y(g),R=y((g+.45)%5),b=Ur(y((g+4.6)%5),u,.25);return{grass:i,leaf:c,f0:v,f1:R,f2:b,_k:m+_}}var Ju={Haven:{kind:0,waveK:.55,freq:.1,swim:.05,limb:.35,limbFreq:.08},Fork:{kind:2,waveK:1.3,freq:.12,swim:.05,limb:.2,limbFreq:.3,coil:.25},Brand:{kind:0,waveK:.5,freq:.07,swim:.04,limb:.25,limbFreq:.06},Clutch:{kind:0,waveK:.5,freq:.08,swim:.02,limb:.9,limbFreq:.18},Drowse:{kind:0,waveK:.4,freq:.035,swim:.012,limb:.1,limbFreq:.04,breath:1},Fester:{kind:0,waveK:.4,freq:.05,swim:.015,limb:.05,limbFreq:.05},Kith:{kind:0,waveK:.6,freq:.14,swim:.06,limb:.5,limbFreq:.16},Rush:{kind:1,waveK:.9,freq:.45,swim:.07,limb:.2,limbFreq:.45},Yore:{kind:4,waveK:0,freq:.05,swim:.5,limb:.6,limbFreq:.06},Span:{kind:3,waveK:0,freq:.02,swim:0,limb:0,limbFreq:0}},NS={Haven:[4,10,2],Fork:[9,2,9],Brand:[7,4,5],Clutch:[6,5,6],Drowse:[2,6,1],Fester:[5,2,4],Kith:[7,5,6],Rush:[8,3,10],Yore:[3,6,1],Span:[5,4,1]},Qa=(s,e,t)=>{let n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)},tn=s=>Qa(0,.18,s)*Qa(1,.82,s),Rt=s=>Math.sin(Math.PI*Math.min(1,Math.max(0,s))),ju={cruise:{dur:[18,40],cd:0,w:()=>1,apply:()=>{}},rest:{dur:[20,45],cd:30,w:(s,e)=>(1.1-s.rash)*(e.night?1.6:1),apply:(s,e,t)=>{let n=tn(s);t.speed*=1-.6*n,t.swim*=1-.5*n}},turn:{dur:[10,18],cd:25,w:s=>.25+.6*s.rash,on:(s,e)=>{s.a=(e()<.5?-1:1)*(.25+.6*e())},apply:(s,e,t)=>{t.yawTo+=e.a*Qa(0,1,s)*.02,t.speed*=1+.3*Rt(s),t.head+=e.a*.6*Rt(s)}},look:{dur:[6,12],cd:20,w:()=>.5,on:(s,e)=>{s.a=e()<.5?-1:1,s.u=e()*.6-.1},apply:(s,e,t)=>{let n=Rt(s);t.head+=e.a*.9*n,t.headUp+=e.u*n}},roll:{dur:[10,16],cd:40,w:s=>.15+.5*s.kind,on:(s,e)=>{s.a=e()<.5?-1:1},apply:(s,e,t)=>{t.roll+=e.a*1.15*Rt(s),t.limb*=1+Rt(s)},fx:[[.5,"splash","side"]]},spout:{dur:[5,8],cd:22,w:()=>.55,apply:(s,e,t)=>{t.headUp+=.15*Rt(s)},fx:[[.25,"spout","blowhole"]]},dive:{dur:[28,50],cd:70,w:s=>.2+.4*(1-s.bold),apply:(s,e,t)=>{let n=tn(s);t.dy-=.42*n,t.pitch-=.18*(Rt(s*2)-Rt(s*2-1)),t.speed*=1+.3*n},fx:[[.06,"splash","tail"],[.95,"spout","blowhole"]]},tailslap:{dur:[6,9],cd:45,w:s=>.1+.5*s.bold,apply:(s,e,t)=>{t.pitch-=.28*Rt(s),t.dy-=.05*Rt(s)},fx:[[.55,"splash","tail"]]},breach:{dur:[7,10],cd:120,w:s=>.05+.5*s.bold*(.3+s.rash),apply:(s,e,t)=>{let n=s<.45?Qa(0,.45,s):1-Qa(.45,.9,s);t.dy+=.55*n,t.pitch+=.6*(Rt(s*1.6)-.6*Rt((s-.55)*2.2)),t.roll+=.4*Rt(s),t.speed*=1.8},fx:[[.05,"splash","body"],[.88,"splash","body"],[.92,"splash","body"]]},shed:{dur:[8,14],cd:35,w:s=>.2+.4*s.kind,apply:()=>{},fx:[[.2,"petals","back"],[.5,"petals","back"],[.8,"petals","back"]]},coil:{dur:[12,22],cd:25,w:s=>.3+.5*s.rash,apply:(s,e,t)=>{let n=tn(s);t.coil*=1+2.2*n,t.swim*=1+.8*n,t.speed*=1+.7*n}},strike:{dur:[4,8],cd:8,w:(s,e)=>(.2+.8*s.bold*s.rash)*(e.storm?1.6:.4),apply:(s,e,t)=>{t.headUp+=.35*Rt(s),t.shiver+=Rt(s)},fx:[[.3,"bolt","head"],[.55,"bolt","body"],[.75,"bolt","head"]]},rise:{dur:[20,35],cd:60,w:s=>.15+.4*s.bold,apply:(s,e,t)=>{t.dy+=1.8*tn(s),t.pitch+=.2*(Rt(s*2)-Rt(s*2-1)),t.speed*=1.4}},plunge:{dur:[20,35],cd:60,w:s=>.1+.3*s.rash,apply:(s,e,t)=>{t.dy-=2.2*tn(s),t.pitch-=.25*(Rt(s*2)-Rt(s*2-1))}},lash:{dur:[5,9],cd:18,w:s=>.2+.6*s.rash,apply:(s,e,t)=>{t.swim*=1+2*Rt(s),t.speed*=1+2.5*Rt(s)},fx:[[.5,"bolt","tail"]]},steam:{dur:[9,15],cd:30,w:s=>.3+.4*s.bold,apply:(s,e,t)=>{t.glow+=tn(s),t.shiver+=.4*tn(s)},fx:[[.1,"steam","back"],[.3,"steam","back"],[.5,"steam","back"],[.7,"steam","back"]]},sink:{dur:[25,45],cd:80,w:s=>.15+.3*(1-s.bold),apply:(s,e,t)=>{t.dy-=.5*tn(s)},fx:[[.1,"steam","back"],[.9,"steam","back"]]},surge:{dur:[8,14],cd:40,w:s=>.15+.4*s.rash,apply:(s,e,t)=>{t.speed*=1+1.6*tn(s),t.swim*=1+.8*tn(s)},fx:[[.3,"steam","head"],[.6,"splash","head"]]},rumble:{dur:[5,9],cd:25,w:()=>.35,apply:(s,e,t)=>{t.shiver+=1.5*Rt(s),t.glow+=.6*Rt(s)},fx:[[.5,"steam","back"]]},tentacles:{dur:[10,18],cd:20,w:()=>.6,apply:(s,e,t)=>{t.limb*=1+1.6*tn(s)}},spawn:{dur:[8,12],cd:45,w:s=>.2+.3*s.rash,apply:(s,e,t)=>{t.shiver+=.5*Rt(s)},fx:[[.3,"splash","back"],[.6,"splash","side"]]},breathe:{dur:[10,16],cd:25,w:()=>.7,apply:(s,e,t)=>{t.breath+=3.5*Rt(s),t.headUp+=.05*Rt(s)},fx:[[.45,"mist","blowhole"]]},dream:{dur:[12,20],cd:30,w:()=>.6,apply:()=>{},fx:[[.1,"mist","back"],[.35,"mist","back"],[.6,"mist","back"],[.85,"mist","back"]]},stir:{dur:[12,18],cd:60,w:()=>.25,on:(s,e)=>{s.a=e()<.5?-1:1},apply:(s,e,t)=>{t.roll+=e.a*.25*Rt(s),t.limb*=1+2*Rt(s)}},gasburst:{dur:[6,10],cd:25,w:()=>.55,apply:(s,e,t)=>{t.breath+=1.5*Rt(s*2),t.shiver+=.6*Rt(s)},fx:[[.25,"spores","back"],[.4,"spores","back"],[.6,"spores","side"]]},list:{dur:[18,30],cd:50,w:()=>.35,on:(s,e)=>{s.a=e()<.5?-1:1},apply:(s,e,t)=>{t.roll+=e.a*.22*tn(s),t.dy-=.03*tn(s)}},calves:{dur:[12,20],cd:25,w:s=>.4+.3*s.kind,apply:(s,e,t)=>{t.limb*=1+1.5*tn(s),t.speed*=.8}},burst:{dur:[8,14],cd:15,w:s=>.4+.6*s.rash,apply:(s,e,t)=>{let n=tn(s);t.speed*=1+1.8*n,t.swim*=1+.5*n},fx:[[.2,"splash","head"],[.5,"splash","head"]]},stroke:{dur:[14,24],cd:20,w:()=>.6,apply:(s,e,t)=>{t.limb*=1+.9*tn(s),t.speed*=1+.8*tn(s)}},backward:{dur:[16,26],cd:90,w:()=>.3,apply:(s,e,t)=>{t.speed*=1-2*tn(s),t.reverse=tn(s)}},wade:{dur:[30,60],cd:0,w:()=>1,apply:(s,e,t)=>{t.step=1}},pause:{dur:[15,40],cd:30,w:()=>.5,apply:(s,e,t)=>{t.step=1-tn(s)}},lean:{dur:[12,20],cd:40,w:()=>.3,on:(s,e)=>{s.a=e()*2-1},apply:(s,e,t)=>{t.head+=e.a*.6*tn(s),t.pitch+=.03*tn(s)}}},US={Haven:["cruise","rest","turn","look","roll","spout","dive","tailslap","breach","shed"],Fork:["cruise","turn","look","coil","strike","rise","plunge","lash"],Brand:["cruise","rest","turn","look","steam","sink","surge","rumble","spout"],Clutch:["cruise","rest","turn","look","tentacles","spawn","roll"],Drowse:["rest","breathe","dream","stir"],Fester:["cruise","rest","gasburst","list","turn","rumble"],Kith:["cruise","rest","turn","look","calves","spout","dive","tailslap","breach","roll"],Rush:["cruise","turn","burst","breach","look"],Yore:["cruise","rest","look","stroke","backward","spout"],Span:["wade","pause","lean","look"]};function FS(s){let e=s>>>0||7;return()=>(e=e*16807%2147483647)/2147483647}var OS=s=>[...s].reduce((e,t)=>e*131+t.charCodeAt(0)>>>0,7);function Qu(s){let e=NS[s.name]||[5,5,5],t={bold:e[0]/10,kind:e[1]/10,rash:e[2]/10},n=US[s.name]||["cruise"],i=FS(OS(s.name)^Date.now()&65535),r={},o=null,a=0,l=[],c={name:s.name,events:l,T:t,now:()=>o&&o.name,force:null};c.act=d=>{ju[d]&&h(d)};function u(d){if(c.force&&ju[c.force]){let m=c.force;return c.force=null,h(m)}let f=0,p=[];for(let m of n){let _=ju[m];if(!_||r[m]!=null&&a-r[m]<_.cd)continue;let y=_.w(t,d)*(.6+.8*i());o&&o.name===m&&(y*=.3),y>0&&(p.push([m,y]),f+=y)}let x=i()*f,g="cruise";for(let[m,_]of p)if((x-=_)<=0){g=m;break}return h(g)}function h(d){let f=ju[d],p={},x=f.dur[0]+(f.dur[1]-f.dur[0])*i();return f.on&&f.on(p,i),o={name:d,a:f,s:p,t:0,dur:x*(1.15-.3*t.rash),fired:new Set},r[d]=a,o}return c.update=(d,f,p)=>{a+=d,(!o||o.t>=o.dur)&&u(f),o.t+=d;let x=Math.min(1,o.t/o.dur);o.a.apply(x,o.s,p),(o.a.fx||[]).forEach(([g,m,_],y)=>{x>=g&&!o.fired.has(y)&&(o.fired.add(y),l.push({type:m,where:_}))})},c}function eh(s,e){let t=Ju[e.name]||Ju.Haven,n={phase:0,limbPhase:0,stepPhase:0,yaw:0},i=s.userData.pose,r={};function o(){Object.assign(r,{speed:1,swim:1,limb:1,coil:1,head:0,headUp:0,breath:0,shiver:0,glow:0,roll:0,pitch:0,yawTo:0,dy:0,step:0,reverse:0})}return{P:r,B:t,st:n,begin:o,end(a,l){let c=1-2*Math.min(1,r.reverse);n.phase+=a*2*Math.PI*t.freq*Math.max(.05,Math.abs(r.speed))*c,n.limbPhase+=a*2*Math.PI*t.limbFreq*Math.max(.2,Math.abs(r.speed)),n.stepPhase+=a*2*Math.PI*.025*r.step,n.yaw=(n.yaw+r.yawTo)*Math.exp(-a/90);let u=[0,1,2,3].map(h=>r.step*Math.max(0,Math.sin(n.stepPhase+h*Math.PI/2))**2);s.userData.mats.forEach(h=>{let d=h.uniforms;d.uPhase&&(d.uPhase.value=n.phase,d.uLimbPhase.value=n.limbPhase,d.uSwim.value=t.swim*r.swim,d.uLimb.value=t.limb*r.limb,d.uCoil.value=(t.coil||0)*r.coil,d.uHead.value=r.head,d.uHeadUp.value=r.headUp,d.uBreath.value=(t.breath||.3)*(1+r.breath)*Math.sin(l*.5)+r.breath*.5,d.uShiver.value=r.shiver,d.uLegs.value.set(...u),d.uGlowPulse.value=r.glow)}),i&&(i.rotation.set(r.pitch,n.yaw,r.roll,"YXZ"),i.position.y=r.dy*e.size*.5)}}}var BS=`
attribute float aSize, aAlpha, aSeed; attribute vec3 aCol;
uniform float uScale; varying float vA, vSeed; varying vec3 vC;
void main(){ vec4 mv = modelViewMatrix*vec4(position, 1.0); gl_PointSize = aSize*uScale/max(-mv.z, 0.01); gl_Position = projectionMatrix*mv; vA = aAlpha; vC = aCol; vSeed = aSeed; }`,kS=`
uniform vec3 uSunCol, uAmbSky, uSunDir; uniform float uTime; varying float vA, vSeed; varying vec3 vC;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7)))*43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0 - 2.0*f);
  return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ return 0.5*n(p) + 0.25*n(p*2.03 + 1.7) + 0.125*n(p*4.01 + 3.1) + 0.0625*n(p*8.1 + 5.3); }
void main(){
  vec2 q = gl_PointCoord - 0.5; float d = length(q);
  float w = fbm(q*3.2 + vSeed*17.0 + vec2(0.0, uTime*0.15));
  float a = smoothstep(0.5, 0.05, d + (0.5 - w)*0.55)*vA;
  if (a < 0.01) discard;
  float shade = 0.75 + 0.35*(w - 0.5) + 0.25*(-q.y);          // lit from above, darker in the folds
  vec3 lit = vC*(uAmbSky*0.85 + uSunCol*(0.3 + 0.6*max(uSunDir.y, 0.0)))*shade;
  gl_FragColor = vec4(lit, a); }`,zS={spout:{n:220,col:[.93,.95,1],life:[2.5,4.5],size:[.04,.12],up:[.22,.4],spread:.03,grav:.06,grow:4,alpha:.45},splash:{n:180,col:[.95,.97,1],life:[1.2,2.6],size:[.008,.03],up:[.04,.12],spread:.09,grav:.07,grow:1.5,alpha:.75},steam:{n:110,col:[.82,.82,.85],life:[7,12],size:[.05,.14],up:[.05,.11],spread:.04,grav:-.004,grow:5,alpha:.32},spores:{n:160,col:[.46,.5,.34],life:[8,14],size:[.05,.14],up:[.02,.06],spread:.05,grav:-.002,grow:3.5,alpha:.45},petals:{n:90,col:[.98,.72,.84],life:[9,15],size:[.006,.016],up:[.01,.04],spread:.05,grav:.006,grow:.2,alpha:.95},mist:{n:80,col:[.84,.8,.96],life:[9,14],size:[.06,.16],up:[.02,.05],spread:.03,grav:-.002,grow:3,alpha:.28}};function _x(s,e){let n=new Float32Array(7200),i=new Float32Array(2400*3),r=new Float32Array(2400),o=new Float32Array(2400),a=new Float32Array(2400*3),l=new Float32Array(2400),c=new Float32Array(2400),u=new Float32Array(2400),h=new Float32Array(2400),d=new Float32Array(2400),f=new Float32Array(2400),p=new Float32Array(2400),x=0,g=new Ke;g.setAttribute("position",new Ye(n,3)),g.setAttribute("aSize",new Ye(r,1)),g.setAttribute("aAlpha",new Ye(o,1)),g.setAttribute("aCol",new Ye(a,3)),g.setAttribute("aSeed",new Ye(p,1));let m=new _t({vertexShader:BS,fragmentShader:kS,transparent:!0,depthWrite:!1,uniforms:{uScale:{value:800},uSunCol:e.uSunCol,uAmbSky:e.uAmbSky,uSunDir:e.uSunDir,uTime:e.uTime}}),_=new Yn(g,m);_.frustumCulled=!1,s.add(_);let y=(v,R)=>v+(R-v)*Math.random();return{emit(v,R,b=1,C){let E=zS[v];if(E)for(let w=0;w<E.n;w++){let M=x;x=(x+1)%2400;let L=Math.random()*Math.PI*2,H=E.spread*b*Math.sqrt(Math.random());n[M*3]=R.x+Math.cos(L)*H*.3,n[M*3+1]=R.y,n[M*3+2]=R.z+Math.sin(L)*H*.3;let F=y(E.up[0],E.up[1])*b;i[M*3]=Math.cos(L)*H*(v==="splash"?1.2:.4)+(C?C.x*.02*b:0),i[M*3+1]=F,i[M*3+2]=Math.sin(L)*H*(v==="splash"?1.2:.4)+(C?C.z*.02*b:0),l[M]=y(E.life[0],E.life[1]),c[M]=0,u[M]=y(E.size[0],E.size[1])*b,h[M]=E.grow,d[M]=E.grav*b,f[M]=E.alpha,p[M]=Math.random(),a[M*3]=E.col[0],a[M*3+1]=E.col[1],a[M*3+2]=E.col[2]}},update(v,R){m.uniforms.uScale.value=R*1.2;for(let b=0;b<2400;b++){if(c[b]>=l[b]){o[b]=0;continue}c[b]+=v;let C=c[b]/l[b];i[b*3+1]-=d[b]*v,i[b*3]*=1-v*.4,i[b*3+2]*=1-v*.4,n[b*3]+=i[b*3]*v,n[b*3+1]+=i[b*3+1]*v,n[b*3+2]+=i[b*3+2]*v,n[b*3+1]<0&&d[b]>0&&(n[b*3+1]=0,i[b*3+1]=0),r[b]=u[b]*(1+h[b]*C),o[b]=Math.sin(Math.PI*Math.min(1,C*1.3))*(1-C)*f[b]}g.attributes.position.needsUpdate=!0,g.attributes.aSize.needsUpdate=!0,g.attributes.aAlpha.needsUpdate=!0,g.attributes.aCol.needsUpdate=!0,g.attributes.aSeed.needsUpdate=!0},dispose(){g.dispose(),m.dispose(),s.remove(_)}}}function Mx(s){let e=new zt({color:14865663,transparent:!0,opacity:1,blending:Hs,depthWrite:!1}),t=[];return{strike(n,i){let r=[];for(let c=0;c<=18;c++){let u=c/18,h=c===0||c===18?0:1,d=n.distanceTo(i);r.push(new A().lerpVectors(n,i,u).add(new A((Math.random()-.5)*d*.12*h,(Math.random()-.5)*d*.05*h,(Math.random()-.5)*d*.12*h)))}let a=new Ke().setFromPoints(r),l=new Sn(a,e.clone());l.frustumCulled=!1,s.add(l),t.push({line:l,t:0})},update(n){for(let i=t.length-1;i>=0;i--){let r=t[i];r.t+=n,r.line.material.opacity=r.t<.25?.6+.4*Math.random():Math.max(0,1-(r.t-.25)/.2),r.t>.45&&(s.remove(r.line),r.line.geometry.dispose(),r.line.material.dispose(),t.splice(i,1))}},dispose(){t.forEach(n=>{s.remove(n.line),n.line.geometry.dispose(),n.line.material.dispose()}),e.dispose()}}}var Pp=[{name:"Haven",file:"haven",lat:-14,lon:36,wander:[3,5,140,90],size:2,y:.17,axis:[0,0,1],front:1,flex:-1,motion:"swim",sign:"petals",slick:"petals",sea:!0,blurb:"Merci's companion, two kilometres long \u2014 a drifting grove on the warm seas of the uncharted south."},{name:"Fork",file:"fork",lat:17,lon:-58,wander:[9,14,40,53],size:9,y:6.5,axis:[0,0,1],front:1,flex:-1,motion:"coil",sign:"storm",sea:!0,storm:!0,puffs:"storm",wakeK:0,blurb:"Arc's companion, a storm serpent miles long, riding a storm over the uncharted ocean."},{name:"Brand",file:"brand",lat:-33,lon:72,wander:[2,3,200,170],size:3,y:-.15,axis:[0,0,1],front:1,flex:-1,motion:"swim",speed:.5,amp:.06,width:.4,sign:"steam",slick:"boil",puffs:"steam",glow:1,wakeK:.3,sea:!0,blurb:"Kiln's companion, a whale of slag that never cools, risen over a rift in the uncharted south. The sea boils on its back."},{name:"Clutch",file:"clutch",lat:6,lon:112,wander:[3,4,120,95],size:1.4,y:-.05,axis:[0,0,1],front:1,flex:-1,motion:"swim",speed:.6,amp:.06,width:.6,sign:"reef",slick:"reef",wakeK:.4,sea:!0,blurb:"Brood's companion, crusted with its own young, drifting over a reef in the warm shallows of the uncharted east."},{name:"Drowse",file:"drowse",lat:-1,lon:-24,wander:[.6,1,300,260],size:2.6,y:.07,axis:[0,0,1],front:1,flex:-1,motion:"swim",speed:.2,amp:.025,width:.32,sign:"mist",puffs:"mist",wakeK:0,calm:.35,sea:!0,blurb:"Lull's companion, asleep since the Creation on the still water near the equator. Dreams rise off it as mist."},{name:"Fester",file:"fester",lat:29,lon:141,wander:[5,7,90,70],size:1.6,y:.04,axis:[0,0,1],front:1,flex:-1,motion:"swim",speed:.3,amp:.03,width:.42,sign:"grey",slick:"grey",wakeK:.2,calm:.7,sea:!0,blurb:"Blight's companion, a living whale-fall of mould and spores. The water goes grey around it, and fish die in its wake."},{name:"Kith",file:"kith",lat:-42,lon:-104,wander:[6,9,60,75],size:2,y:.06,axis:[0,0,1],front:1,flex:-1,motion:"swim",speed:1,amp:.08,width:.45,sign:"wake",signK:1,wakeK:1,sea:!0,blurb:"Kin's companion: a mother and her calves who have never parted, every ancestor's face in their hides."},{name:"Rush",file:"rush",lat:11,lon:163,wander:[14,28,25,33],size:3.2,y:.2,axis:[0,0,1],front:1,flex:-1,motion:"swim",speed:2.4,amp:.12,width:.3,sign:"wake",signK:4,wakeK:3,calm:1.3,sea:!0,blurb:"Surge's companion, which has never stopped swimming. Its wake runs for a thousand kilometres, and currents bend round where it has been."},{name:"Yore",file:"yore",lat:-56,lon:152,wander:[4,6,400,350],size:6,y:.19,axis:[0,0,1],front:1,flex:-1,motion:"swim",speed:.4,amp:.04,width:.62,sign:"wake",signK:.6,wakeK:.5,sea:!0,drift:!0,blurb:"Ebb's companion, a turtle the size of an island, carrying the ruins of things that sank long ago. Near it, clocks drift."},{name:"Span",file:"span",mapX:-.32,mapY:.52,size:10,y:5,axis:[0,1,0],front:1,flex:1,motion:"wade",heading:90,sign:null,sea:!1,blurb:"Reach's companion, wading the edge of the Western Deep with its head in the clouds."}],Ip=Math.PI/180;function wx(s,e,t){if(s.mapX!=null)return{mapX:s.mapX,mapY:s.mapY,heading:s.heading||0};let n=c=>{let[u,h,d,f]=s.wander;return[s.lat+u*(Math.sin(2*Math.PI*c/d+1.3)-Math.sin(1.3)),s.lon+h*(Math.sin(2*Math.PI*c/f+.4)-Math.sin(.4))]},i=e-t,r=n(i),o=n(i+.01),a=o[0]-r[0],l=(o[1]-r[1])*Math.cos(r[0]*Ip);return{lat:r[0],lon:r[1],heading:Math.atan2(l,a)/Ip}}var HS=`
attribute vec4 aRigA, aRigB, aRigC;
uniform float uTime, uRig, uKind, uPhase, uSwim, uWaveK, uLimb, uLimbPhase, uHead, uHeadUp, uBreath, uShiver, uCoil, uLen;
uniform vec4 uLegs;
uniform float uMotion, uAmp, uFlex, uSpeed; uniform vec3 uAxis, uMid;     // the simple sway, for a body with no rig
varying vec2 vUv; varying vec3 vN; varying vec3 vW;
void main(){
  vec3 p = position;
  if (uRig > 0.5) {
    float t = aRigA.x, L = aRigA.y, lat = aRigA.z*2.0 - 1.0, s = aRigA.w;
    vec3 S = aRigB.xyz, U = aRigC.xyz;
    float tail = 1.0 - t;
    if (uKind < 2.5) {
      // a wave runs down the real spine, growing toward the tail: whales beat up and down, fish and serpents sweep sideways
      float env = uKind < 1.5 ? (0.10 + 0.90*tail*tail) : (0.40 + 0.60*tail);
      float w = sin(uPhase - t*uWaveK*6.2832);
      p += (uKind < 0.5 ? U : S)*(uSwim*env*w*uLen);
      p += U*(uCoil*sin(uPhase*0.5 - t*4.0)*uLen*0.25);
      // fins, flippers, tentacles and calves move on their own beat, most at their tips
      p += U*(uLimb*L*sin(uLimbPhase + t*2.5 + lat*0.8)*uLen*0.10);
    } else if (uKind < 3.5) {
      // standing: each leg lifts and swings forward in turn
      float id = floor(aRigB.w*127.0 + 0.5);
      float lift = id < 0.5 ? 0.0 : id < 1.5 ? uLegs.x : id < 2.5 ? uLegs.y : id < 3.5 ? uLegs.z : uLegs.w;
      p.y += lift*s*s*uLen*0.10;
      p.z += lift*s*uLen*0.06;
      p.x += sin(uTime*0.25 + id*1.7)*s*uLen*0.01;
    } else {
      // a turtle: the front flippers stroke against the back pair; the shell hardly moves
      float front = step(0.5, t);
      p += U*(uLimb*L*sin(uLimbPhase + front*3.1416)*uLen*0.12);
      p += S*(uLimb*L*cos(uLimbPhase + front*3.1416)*lat*uLen*0.04);
      p += U*(uSwim*sin(uPhase)*uLen*0.01);
    }
    float hw = smoothstep(0.75, 1.0, t);
    if (uKind > 2.5 && uKind < 3.5) p += vec3(uHead, uHeadUp, 0.0)*smoothstep(0.8, 1.0, t)*uLen*0.06;
    else p += (S*uHead + U*uHeadUp)*hw*hw*uLen*0.22;
    p += normal*(uBreath*(1.0 - L)*uLen*0.012);
    p += normal*(uShiver*sin(uTime*37.0 + t*80.0)*uLen*0.003);
  } else {
    float along = dot(p - uMid, uAxis);
    float t = clamp(along*uFlex, 0.0, 1.0);
    if (uMotion < 1.5) p.y += uAmp*t*t*sin(uTime*0.8*uSpeed - along*2.2);
    else if (uMotion < 2.5) p.x += uAmp*sin(uTime*0.6 + along*3.0)*(0.35 + 0.65*abs(along));
    else { float low = clamp(0.5 - along*0.5, 0.0, 1.0); p.x += uAmp*low*low*sin(uTime*0.3 + p.z*3.0); }
  }
  vUv = uv;
  vN = normalize(mat3(modelMatrix)*normal);
  vec4 w = modelMatrix*vec4(p, 1.0); vW = w.xyz;
  gl_Position = projectionMatrix*viewMatrix*w;
}`,VS=`
uniform sampler2D uMap; uniform float uFlash, uSea, uGlow, uGlowPulse;
varying vec2 vUv; varying vec3 vN; varying vec3 vW;
${Fr}
void main(){
  if (uSea > 0.5 && vW.y < -0.004) discard;          // under the water line (the sea is drawn over it)
  vec3 alb = texture2D(uMap, vUv).rgb;
  alb = pow(alb, vec3(1.12));                         // the painted texture carries some light of its own; take a little out
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  vec3 c = paint(alb, n, 1.0, 1.0);
  vec3 v = normalize(cameraPosition - vW);
  float rim = pow(1.0 - max(dot(n, v), 0.0), 3.0);     // a painted rim of sky light round the silhouette
  c += uFogCol*rim*0.32*(0.35 + 0.65*max(uSunDir.y, 0.0));
  c += alb*uFlash*1.6 + vec3(0.55, 0.42, 1.0)*uFlash*rim*1.2;   // lightning, from inside and around
  float hot = clamp(smoothstep(0.55, 0.9, alb.r - alb.b*0.6)*uGlow*(1.0 + 0.7*uGlowPulse), 0.0, 1.0);   // Brand's slag glows by its own heat, more when it stirs
  c = mix(c, alb*1.25 + vec3(0.25, 0.08, 0.0), hot);
  gl_FragColor = vec4(shoulder(haze(c, vW)), 1.0);
}`,Tp={},Ap={};function GS(s){return Ap[s]||(Ap[s]=new Promise(e=>{if(window.MARROW_RIGS&&window.MARROW_RIGS[s])return e(window.MARROW_RIGS[s]);let t=document.createElement("script");t.src="map/beasts/"+s+".rig.js",t.onload=()=>e((window.MARROW_RIGS||{})[s]||null),t.onerror=()=>e(null),document.head.appendChild(t)})),Ap[s]}function Rp(s){let e=atob(s),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function WS(s,e){if(!e||s.attributes.aRigA||s.attributes.position.count!==e.n)return!!s.attributes.aRigA;let t=Rp(e.a),n=Rp(e.b),i=Rp(e.c);return s.setAttribute("aRigA",new Ye(t,4,!0)),s.setAttribute("aRigB",new Ye(new Int8Array(n.buffer),4,!0)),s.setAttribute("aRigC",new Ye(new Int8Array(i.buffer),4,!0)),!0}function XS(s){return new Promise((e,t)=>{if(window.MARROW_BEASTS&&window.MARROW_BEASTS[s])return e();let n=document.createElement("script");n.src="map/beasts/"+s+".js",n.onload=()=>e(),n.onerror=t,document.head.appendChild(n)})}function Lp(s,e){return Tp[s.file]||(Tp[s.file]=Promise.all([XS(s.file).then(()=>new Promise((t,n)=>{let i=atob(window.MARROW_BEASTS[s.file]),r=new Uint8Array(i.length);for(let o=0;o<i.length;o++)r[o]=i.charCodeAt(o);new Ku().parse(r.buffer,"",t,n)})),GS(s.file)])),Tp[s.file].then(([t,n])=>{let i=Ju[s.name]||{},r=t.scene.clone(!0),o=[];r.updateMatrixWorld(!0);let a=new Gt().setFromObject(r),l=a.getSize(new A),c=a.getCenter(new A),u=s.size/Math.max(l.x,l.y,l.z),h=new A(...s.axis).normalize();r.traverse(g=>{if(!g.isMesh)return;let m=g.material.emissiveMap||g.material.map;m&&(m.colorSpace=Fn,m.anisotropy=4,m.needsUpdate=!0),g.geometry.computeBoundingBox();let _=g.geometry.boundingBox,y=_.getSize(new A),v=Math.abs(y.dot(h))/2||1,R=WS(g.geometry,n),b=new _t({vertexShader:HS,fragmentShader:VS,side:Un,uniforms:Object.assign({uMap:{value:m},uMotion:{value:s.motion==="swim"?1:s.motion==="coil"?2:3},uAmp:{value:(s.amp||(s.motion==="swim"?.1:s.motion==="coil"?.05:.015))*v},uFlex:{value:s.flex||1},uAxis:{value:h.clone().divideScalar(v)},uMid:{value:_.getCenter(new A)},uFlash:{value:0},uGlow:{value:s.glow||0},uGlowPulse:{value:0},uSpeed:{value:s.speed||1},uSea:{value:s.y<s.size/2?1:0},uRig:{value:R?1:0},uKind:{value:i.kind||0},uWaveK:{value:i.waveK||.5},uLen:{value:Math.max(y.x,y.y,y.z)/2},uPhase:{value:0},uSwim:{value:0},uLimb:{value:0},uLimbPhase:{value:0},uHead:{value:0},uHeadUp:{value:0},uBreath:{value:0},uShiver:{value:0},uCoil:{value:0},uLegs:{value:new st}},e)});g.material=b,o.push(b),g.frustumCulled=!1}),r.position.sub(c);let d=new qt;d.add(r),d.scale.setScalar(u),s.axis[2]&&(d.rotation.y=s.front>0?Math.PI:0);let f=new qt;f.add(d);let p=new qt;p.add(f);let x=new Gt().setFromObject(d);return p.userData={def:s,mats:o,pose:f,box:x},p})}function Dp(s,e){s.rotation.y=-e*Ip}var qS="varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",YS=`
uniform vec4 uWake;      // the beast's x, z, and the way it faces (x, z)
uniform vec3 uBody;      // its length, its width at the water, and whether its body is in the water at all
uniform float uSlick, uStorm, uWakeK, uCalm;   // slick: 1 petals, 2 grey rot, 3 reef, 4 boiling
varying vec3 vW;
${Fr}
${bp}
void main(){
  float calm = (1.0 + uStorm*1.6)*uCalm;
  vec3 c = vec3(0.022, 0.085, 0.16);
  float fd = length(cameraPosition - vW);
  vec3 n = normalize(waterNormal(vW.xz*0.06, calm) + (waterNormal(vW.xz*0.8, calm) - vec3(0.0, 1.0, 0.0))*0.9*smoothstep(40.0, 4.0, fd));   // fine waves fade out with distance, so they don't glitter
  vec3 v = normalize(cameraPosition - vW);
  vec3 amb = mix(uAmbGround, uAmbSky, 0.85);
  vec2 r = vW.xz - uWake.xy, f = uWake.zw, s = vec2(-f.y, f.x);
  float al = dot(r, f), sd = dot(r, s), L = uBody.x, Wd = uBody.y;
  float e = length(vec2(al/(L*0.5), sd/(Wd*0.5)));
  float behind = -al - L*0.42, bh = max(behind, 0.0);
  float nz = texture2D(uNoise, vW.xz*1.7 + vec2(uTime*0.05, 0.0)).b;
  // what the beast does to the water near it, under the surface colour
  if (uSlick > 2.5 && uSlick < 3.5) {   // Clutch: the shallows of its reef, turquoise over pale sand and coral
    float reef = smoothstep(4.5, 1.2, e)*smoothstep(0.35, 0.6, texture2D(uNoise, vW.xz*0.45).g*0.8 + texture2D(uNoise, vW.xz*2.1).r*0.4);
    c = mix(c, mix(vec3(0.10, 0.42, 0.44), vec3(0.42, 0.30, 0.34), smoothstep(0.62, 0.8, texture2D(uNoise, vW.xz*1.3).b)), reef*0.8);
  }
  if (uSlick > 1.5 && uSlick < 2.5) {   // Fester: the water goes grey round it, and stays grey along its drift
    float g = max(exp(-max(e - 1.0, 0.0)*0.45), smoothstep(-0.1, 0.3, behind)*exp(-bh/(L*9.0))*exp(-pow(sd/(Wd*(1.2 + bh/L*0.9)), 2.0)));
    c = mix(c, vec3(0.16, 0.17, 0.14), clamp(g, 0.0, 1.0)*0.85);
  }
  vec3 col = c*(amb*0.9 + uSunCol*max(uSunDir.y, 0.0)*0.75);
  float fr = pow(1.0 - max(dot(n, v), 0.0), 4.0);
  col = mix(col, uFogCol*0.95, fr*0.6);
  vec3 nl = waterNormal(vW.xz*0.06, calm);
  col += uSunCol*pow(max(dot(reflect(-uSunDir, nl), v), 0.0), 90.0)*0.55;
  col += uMoonCol*pow(max(dot(reflect(-uMoonDir, nl), v), 0.0), 40.0)*1.6;
  vec3 foamCol = (amb + uSunCol*max(uSunDir.y, 0.0))*0.82;
  float caps = smoothstep(0.62, 0.8, texture2D(uNoise, vW.xz*0.35 + vec2(uTime*0.02, 0.0)).b) * uStorm;   // whitecaps in a storm
  col = mix(col, foamCol, caps*0.5);
  if (uBody.z > 0.5) {
    // the beast's body breaks the water: surf round it, and its wake behind
    float surf = smoothstep(0.7, 0.98, e)*smoothstep(1.5, 1.02, e)*smoothstep(0.25, 0.65, nz + 0.3*sin(uTime*1.1 + e*9.0))*min(1.0, 0.35 + uWakeK);
    float trail = smoothstep(-0.05, 0.25, behind)*exp(-bh/(L*2.5*uWakeK + 1e-3))*exp(-pow(sd/(Wd*(0.45 + bh/L*0.4)), 2.0));
    float kel = abs(abs(sd) - bh*0.36);                                    // the V of the wake, about 19.5\xB0 each side
    float vee = smoothstep(Wd*0.12, 0.0, kel)*smoothstep(-0.05, 0.2, behind)*exp(-bh/(L*5.0*uWakeK + 1e-3));
    float foam = clamp(surf + (trail*smoothstep(0.3, 0.7, nz)*0.9 + vee*smoothstep(0.2, 0.6, nz)*0.7)*step(0.01, uWakeK), 0.0, 1.0);
    col = mix(col, foamCol, foam*0.85);
    if (uSlick > 0.5 && uSlick < 1.5) {   // Haven's petals: blossom shed from its back drifts out on the water in pale pink slicks
      float pd = exp(-max(e - 1.0, 0.0)*1.1);
      float tr = smoothstep(-0.1, 0.3, behind)*exp(-bh/(L*7.0))*exp(-pow(sd/(Wd*(0.8 + bh/L*0.7)), 2.0));
      vec2 q = vec2(al*0.9, sd*3.0);
      float streak = smoothstep(0.45, 0.75, texture2D(uNoise, q*0.35 + vec2(uTime*0.004, 0.0)).g*0.7 + texture2D(uNoise, vW.xz*2.4).r*0.5);
      float pa = clamp(max(pd*0.8, tr)*streak, 0.0, 1.0)*smoothstep(0.95, 1.08, e);
      col = mix(col, paint(vec3(0.96, 0.74, 0.82), vec3(0.0, 1.0, 0.0), 1.0, 1.0), pa*0.75);
    }
    if (uSlick > 1.5 && uSlick < 2.5) {   // scum and spores floating on the grey water
      float scum = smoothstep(0.55, 0.8, texture2D(uNoise, vec2(al*0.6, sd*1.8)*0.5 + vec2(uTime*0.003, 0.0)).g + texture2D(uNoise, vW.xz*3.0).r*0.3)*exp(-max(e - 1.0, 0.0)*0.6);
      col = mix(col, paint(vec3(0.46, 0.48, 0.36), vec3(0.0, 1.0, 0.0), 1.0, 1.0), scum*0.6);
    }
    if (uSlick > 3.5) {                    // Brand: the sea boils where it lies, lit orange from the slag under the water
      float boil = smoothstep(2.2, 0.9, e)*smoothstep(0.35, 0.7, texture2D(uNoise, vW.xz*0.35 + vec2(0.0, uTime*0.05)).g + texture2D(uNoise, vW.xz*0.8 - vec2(uTime*0.07, 0.0)).r*0.45 - 0.1);
      col = mix(col, foamCol*1.05, boil*0.8);
      col += vec3(1.0, 0.38, 0.08)*smoothstep(1.9, 0.8, e)*(0.25 + 0.75*uNight)*(0.55 + 0.45*sin(uTime*0.7 + e*4.0))*0.55;
    }
  }
  gl_FragColor = vec4(shoulder(haze(col, vW)), 1.0);
}`;function Cp(s,e){let t=document.createElement("canvas");t.width=256,t.height=160;let n=t.getContext("2d"),i=s,r=()=>(i=i*16807%2147483647)/2147483647;for(let l=0;l<34;l++){let c=256*(.15+r()*.7),u=160*(.3+r()*.42),h=18+r()*46,d=n.createRadialGradient(c,u,0,c,u,h);d.addColorStop(0,`rgba(255,255,255,${e?.7:.55})`),d.addColorStop(.6,`rgba(255,255,255,${e?.32:.2})`),d.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=d,n.fillRect(0,0,256,160)}n.globalCompositeOperation="destination-in",n.setTransform(1,0,0,160/256,0,0);let o=n.createRadialGradient(128,128,20,128,128,126);o.addColorStop(0,"rgba(0,0,0,1)"),o.addColorStop(.7,"rgba(0,0,0,0.85)"),o.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=o,n.fillRect(0,0,256,256);let a=new Cr(t);return a.colorSpace=Fn,a}var KS={petals:1,grey:2,reef:3,boil:4};function bx(s,e,t){let n=new Hi,i=new lt(t.geometry,t.material);i.renderOrder=-1,i.frustumCulled=!1,n.add(i);let r=Object.assign({uNoise:{value:e},uWake:{value:new st(0,0,0,-1)},uBody:{value:new A(1,.3,0)},uSlick:{value:0},uStorm:{value:0},uWakeK:{value:1},uCalm:{value:1}},s),o=6e4,a=new lt(new ki(o*2,o*2).rotateX(-Math.PI/2),new _t({vertexShader:qS,fragmentShader:YS,uniforms:r}));a.frustumCulled=!1,n.add(a);let l=new qt;n.add(l);let c=[Cp(7,!0),Cp(19,!0),Cp(41,!0)];for(let E=0;E<70;E++){let w=new Ar({map:c[E%3],transparent:!0,depthWrite:!1,opacity:.7,fog:!1}),M=new go(w);M.userData={},l.add(M)}let u=null,h=null,d=0,f=2,p=null,x=null,g=null,m=0,_=_x(n,s),y=Mx(n),v=new A;function R(E){let w=u.userData.box,M=u.userData.pose,L=w.max.z-w.min.z,H=w.max.x-w.min.x,F=Math.random,V=E==="head"?[0,w.max.y*.5,w.min.z*.85]:E==="blowhole"?[0,w.max.y*.9,w.min.z*.5]:E==="tail"?[0,0,w.max.z*.9]:E==="back"?[(F()-.5)*H*.4,w.max.y*.8,w.min.z+L*(.2+.6*F())]:E==="side"?[(F()<.5?-1:1)*H*.45,0,w.min.z+L*(.3+.4*F())]:[0,0,0];return u.updateMatrixWorld(!0),M.localToWorld(v.set(...V)).clone()}function b(){let E=3,w=()=>(E=E*16807%2147483647)/2147483647,M=h.size;l.children.forEach((L,H)=>{let F=L.userData;if(p==="storm"){let V=4+w()*9;L.scale.set(V,V*.55,1),Object.assign(F,{a:w()*Math.PI*2,d:7+w()*26,h:1.5+w()*9.5,w:.012+w()*.02,base:.45+w()*.4})}else if(p==="mist"){let V=H<30;F.rise=V,F.age=w(),F.x=(w()-.5)*M*.7,F.z=(w()-.5)*M*.25,F.a=w()*Math.PI*2,F.d=M*(.6+w()*2.5),F.base=V?.22+w()*.2:.16+w()*.16,F.sc=V?M*(.07+w()*.12):M*(.35+w()*.6)}else p==="steam"&&(F.age=w(),F.x=(w()-.5)*M*.8,F.z=(w()-.5)*M*.3,F.base=.22+w()*.22,F.sc=M*(.07+w()*.12))})}return{scene:n,sky:i,sea:a,puffs:l,uniforms:r,get beast(){return u},get def(){return h},get flash(){return d},set(E){u&&n.remove(u),u=E,h=E.userData.def,n.add(E),E.position.set(0,h.y,0);let w=h.y<h.size/2;r.uBody.value.set(h.size*.92,h.size*(h.width||.34),w?1:0);let M=new A(0,0,-1).applyAxisAngle(new A(0,1,0),E.rotation.y);r.uWake.value.set(0,0,M.x,M.z),r.uSlick.value=KS[h.slick]||0,r.uStorm.value=h.storm?1:0,r.uWakeK.value=h.wakeK==null?1:h.wakeK,r.uCalm.value=h.calm==null?1:h.calm,p=h.puffs||null,l.visible=!!p,p&&b(),x=Qu(h),g=eh(E,h)},update(E,w,M,L){if(i.position.copy(M.position),!h)return;h.storm?(f-=E,f<=0&&(d=.7+Math.random()*.5,f=.6+Math.random()*3.5),d*=Math.exp(-E*9)):d=0;let H=d>.05?d:0,F=.18+.5*Math.max(0,s.uSunDir.value.y),V=.25+.75*Math.max(0,Math.min(1,s.uSunDir.value.y*3+.3));if(p&&l.children.forEach(k=>{let B=k.userData,J=M.position.distanceTo(k.position);if(p==="storm")B.a+=B.w*E,k.position.set(Math.cos(B.a)*B.d,B.h,Math.sin(B.a)*B.d),k.material.color.setRGB(F*.82+H*.28,F*.84+H*.24,F*.92+H*.4),k.material.opacity=B.base*Math.min(1,Math.max(0,J-2)/8);else if(p==="mist"){if(B.rise){B.age=(B.age+E/40)%1;let O=new A(B.x,h.size*.12+B.age*h.size*.9,B.z).applyAxisAngle(new A(0,1,0),u.rotation.y);k.position.copy(O);let $=B.sc*(.6+B.age*1.6);k.scale.set($,$*.7,1),k.material.opacity=B.base*Math.sin(Math.PI*B.age)*Math.min(1,J/(h.size*.3))}else B.a+=E*.004,k.position.set(Math.cos(B.a)*B.d,h.size*.04,Math.sin(B.a)*B.d),k.scale.set(B.sc,B.sc*.3,1),k.material.opacity=B.base*Math.min(1,J/(h.size*.5));k.material.color.setRGB(.86*V+.05,.82*V+.06,.95*V+.08)}else if(p==="steam"){B.age=(B.age+E/14)%1;let O=new A(B.x,.05+B.age*h.size*1.1,B.z+B.age*h.size*.4).applyAxisAngle(new A(0,1,0),u.rotation.y);k.position.copy(O);let $=B.sc*(.5+B.age*1.7);k.scale.set($,$*.8,1),k.material.opacity=B.base*Math.sin(Math.PI*Math.min(1,B.age*1.4))*Math.min(1,J/(h.size*.3));let he=1-B.age;k.material.color.setRGB(.92*V+he*.35*(.3+s.uNight.value),.92*V+he*.12*(.3+s.uNight.value),.94*V)}}),x){g.begin(),x.update(E,{night:s.uNight.value>.5,storm:!!h.storm},g.P),g.end(E,w);let k=h.size/2;for(;x.events.length;){let J=x.events.shift(),O=R(J.where);if(J.type==="bolt"){let $=Math.random()<.6,he=h.size*(.3+Math.random()*.5),me=Math.random()*6.283;y.strike(O,$?new A(O.x+Math.cos(me)*he,0,O.z+Math.sin(me)*he):new A(O.x+Math.cos(me)*he*.5,O.y+3+Math.random()*3,O.z+Math.sin(me)*he*.5)),d=Math.max(d,1.1),f=1+Math.random()*2}else J.type==="splash"&&(O.y=0),_.emit(J.type,O,k)}h.sign==="petals"&&(m+=E,m>1.5&&(m=0,_.emit("petals",R("back"),k*.5)));let B=new A(0,0,-1).applyAxisAngle(new A(0,1,0),u.rotation.y+u.userData.pose.rotation.y);r.uWake.value.set(0,0,B.x,B.z)}_.update(E,L||800),y.update(E),u.userData.mats.forEach(k=>{k.uniforms.uFlash.value=d*.5,k.uniforms.uGlow.value=h.glow||0})},get mind(){return x},dispose(){a.geometry.dispose(),a.material.dispose(),c.forEach(E=>E.dispose()),l.children.forEach(E=>E.material.dispose()),_.dispose(),y.dispose()}}}var ZS=["Frostwake","Thaw","Seedfall","Greening","Bloom","Highsun","Ember","Harvest","Rot","Ashfall","Longdark","Deepcold"];var Sx=40*Math.PI/180,$S=23.4*Math.PI/180,th={year:1312,month:10,day:9,hour:13},Br=(s,e)=>(s>=12?384:s*32)+e-1,Ex=(s,e,t)=>s*388+Br(e,t);function nh(s){let e=Math.floor(s),t=Math.floor(e/388),n=e-t*388,i=n>=384?12:Math.floor(n/32),r=i===12?n-383:n%32+1,o=(s-e)*26;return{year:t,month:i,day:r,doy:n,hour:o,monthName:i===12?"the Dead Days":ZS[i]}}function ih(s){let e=nh(s),t=Math.floor(e.hour),n=Math.floor((e.hour-t)*60);return`${e.month===12?`Dead Day ${e.day}`:`${e.day} ${e.monthName}`}, ${e.year} AV \xB7 ${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}`}var Fp=()=>Ex(th.year,th.month,th.day)+th.hour/26,Tx=Ex(1312,11,16)+.5,Op=s=>s-Math.floor(s),Bp=s=>Op(.5+(s-Tx)/32),kp=s=>Op(.5+(s-Tx)/9);function Np(s,e,t,n=Sx){let i=-Math.cos(e)*Math.sin(s),r=Math.cos(n)*Math.sin(e)-Math.sin(n)*Math.cos(e)*Math.cos(s),o=Math.sin(n)*Math.sin(e)+Math.cos(n)*Math.cos(e)*Math.cos(s);return t=t||[0,0,0],t[0]=i,t[1]=o,t[2]=-r,t}function sh(s,e,t){let n=Op(s),i=Math.floor(s)-Math.floor(Math.floor(s)/388)*388+n,r=$S*Math.sin(2*Math.PI*(i-79)/388),o=e==null?Sx:e*Math.PI/180,a=2*Math.PI*(n+(t||0)/360-.5),l=Bp(s),c=kp(s);return{sun:Np(a,r,null,o),widow:Np(a-2*Math.PI*l,r*.9+.05,null,o),ember:Np(a-2*Math.PI*c,r*.6-.08,null,o),widowPhase:l,emberPhase:c,doy:i}}var Up=[[700,0,0,0,.45,1,0,1,1],[1200,.1,0,.5,.12,1,.75,.95,.6],[1700,.45,0,1,0,.65,1,.8,0],[2300,.85,0,1.5,0,.35,.65,.55,0],[2900,1,0,2,0,.12,.1,.3,0],[3600,1,0,2.6,0,0,0,0,0],[3900,1,.05,3,0,0,0,0,0],[3600,.95,.3,3.6,0,.08,0,0,0],[2800,.75,.8,4,0,.4,0,.35,0],[2e3,.4,1,4.3,.05,.8,0,.6,.15],[1200,.08,.45,4.6,.3,1,0,.85,.9],[650,0,.1,4.9,.55,1,0,1,1],[600,0,0,0,.6,1,0,1,1]],Or=Up.map((s,e)=>e<12?e*32+16:386);function Ax(s){let e=Or.length-1;for(let u=0;u<Or.length;u++)s>=Or[u]&&(e=u);let t=(e+1)%Or.length,n=Or[t]-Or[e];n<=0&&(n+=388);let i=s-Or[e];i<0&&(i+=388);let r=Math.min(1,i/n),o=r*r*(3-2*r),a=Up[e],l=Up[t],c=a.map((u,h)=>{let d=l[h]-u;return h===3?(d<-2.5&&(d+=5),(u+d*o)%5):u+d*o});return{snowLine:c[0],leaf:c[1],autumn:c[2],fields:c[3],lowSnow:c[4],paleSnow:c[5],flood:c[6],packIce:c[7],ash:c[8]}}var Rx={spring:Br(2,16),summer:Br(5,16),autumn:Br(8,16),winter:Br(11,8)};var Ct=64,Ks=10,zp=[{name:"Warm Barrens",cover:[.1,.1,.22,.22,.1,.05,.05,.05,.05,.1,.15,.15,.15],wet:[.02,.02,.03,.03,.01,0,0,0,0,.01,.02,.02,.02],conv:[0,0,.05,.05,.02,0,0,0,0,0,0,0,0],fog:[0,0,0,0,0,0,0,0,0,0,0,0,0],t:[6,10,18,24,32,40,42,36,28,20,10,5,5]},{name:"Heartlands",cover:[.62,.6,.66,.66,.5,.45,.45,.32,.32,.6,.66,.66,.66],wet:[.35,.45,.6,.6,.4,.35,.35,.12,.12,.5,.4,.35,.35],conv:[0,0,.1,.2,.4,.65,.65,.3,.1,0,0,0,0],fog:[.3,.3,.2,.15,.1,.05,.05,.15,.25,.35,.35,.3,.3],t:[-2,3,9,13,18,25,27,20,13,7,0,-3,-3]},{name:"Pale",cover:[.72,.7,.65,.6,.55,.55,.55,.6,.65,.7,.75,.76,.76],wet:[.45,.4,.35,.3,.3,.3,.3,.35,.4,.45,.45,.45,.45],conv:[0,0,0,0,0,0,0,0,0,0,0,0,0],fog:[.1,.1,.15,.2,.35,.5,.5,.3,.2,.1,.1,.1,.1],t:[-28,-18,-10,-4,3,9,11,4,-4,-10,-20,-30,-30]},{name:"Spine",cover:[.76,.72,.7,.65,.55,.5,.5,.5,.55,.66,.76,.8,.8],wet:[.5,.5,.5,.45,.4,.35,.35,.3,.35,.45,.55,.6,.6],conv:[0,0,.05,.1,.25,.35,.35,.15,.05,0,0,0,0],fog:[.2,.2,.2,.2,.15,.1,.1,.15,.2,.25,.25,.2,.2],t:[-10,-6,-2,3,7,11,12,8,3,-2,-7,-11,-11]},{name:"Drownlands",cover:[.25,.3,.4,.5,.55,.62,.66,.66,.6,.4,.25,.2,.2],wet:[.08,.15,.3,.4,.45,.5,.55,.55,.5,.3,.1,.08,.08],conv:[0,0,.05,.15,.3,.45,.5,.45,.3,.1,0,0,0],fog:[.2,.25,.3,.3,.2,.15,.15,.15,.2,.25,.2,.2,.2],t:[13,16,21,25,29,33,35,31,26,20,15,12,12]},{name:"Ashward",cover:[.6,.55,.3,.25,.2,.15,.15,.2,.25,.35,.6,.66,.66],wet:[.5,.45,.1,.05,.03,.02,.02,.03,.05,.1,.5,.55,.55],conv:[0,0,0,0,0,0,0,0,0,0,0,0,0],fog:[0,0,0,0,0,0,0,0,0,0,0,0,0],t:[16,19,24,27,33,39,41,33,28,24,17,15,15]},{name:"Sink country",cover:[.66,.66,.66,.6,.55,.5,.5,.5,.6,.66,.7,.7,.7],wet:[.35,.4,.5,.5,.35,.3,.3,.3,.35,.4,.35,.35,.35],conv:[0,0,.05,.1,.2,.3,.3,.15,.05,0,0,0,0],fog:[.8,.7,.6,.55,.5,.45,.45,.55,.7,.85,.9,.9,.9],t:[-2,2,7,11,15,20,22,17,11,6,1,-3,-3]},{name:"Greyroot",cover:[.7,.7,.7,.65,.6,.55,.55,.7,.8,.8,.75,.7,.7],wet:[.4,.45,.5,.5,.4,.4,.4,.65,.75,.75,.5,.4,.4],conv:[0,0,0,.05,.1,.15,.15,.05,0,0,0,0,0],fog:[.3,.3,.3,.25,.2,.2,.25,.45,.55,.55,.4,.3,.3],t:[-10,-4,3,8,13,18,20,14,8,3,-5,-11,-11]},{name:"Rimewater",cover:[.72,.72,.7,.66,.62,.62,.62,.66,.7,.72,.74,.74,.74],wet:[.4,.38,.34,.3,.3,.3,.3,.34,.38,.4,.4,.4,.4],conv:[0,0,0,0,0,0,0,0,0,0,0,0,0],fog:[.15,.15,.2,.3,.45,.55,.55,.4,.25,.15,.15,.15,.15],t:[-20,-16,-10,-4,1,5,6,2,-3,-8,-14,-20,-20]},{name:"Open sea",cover:[.46,.46,.44,.42,.4,.36,.36,.4,.44,.46,.48,.48,.48],wet:[.3,.3,.3,.28,.25,.25,.25,.28,.3,.32,.32,.3,.3],conv:[0,0,.05,.1,.15,.2,.2,.15,.1,.05,0,0,0],fog:[.1,.1,.12,.12,.1,.08,.08,.1,.12,.12,.12,.1,.1],t:[10,11,13,16,19,22,23,21,18,15,12,10,10]}],jS=s=>s-Math.floor(s),In=(s,e,t)=>{let n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)},bi=s=>Math.min(1,Math.max(0,s));function Rs(s,e=0,t=0){let n=s*374761393+e*668265263+t*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function el(s){let e=s*2654435761>>>0||1;return()=>(e=Math.imul(e^e>>>15,2246822519)+2654435769>>>0)/4294967296}function tl(s,e){let t=Math.floor(s),n=s-t,i=n*n*(3-2*n);return Rs(t,e)*(1-i)+Rs(t+1,e)*i}function Hp(s,e,t){let n=Math.floor(s),i=Math.floor(e),r=s-n,o=e-i,a=r*r*(3-2*r),l=o*o*(3-2*o),c=Rs(n,i,t),u=Rs(n+1,i,t),h=Rs(n,i+1,t),d=Rs(n+1,i+1,t);return c+(u-c)*a+(h-c)*l+(c-u-h+d)*a*l}var rh=(s,e,t)=>.55*Hp(s,e,t)+.3*Hp(s*2.1+5.2,e*2.1-1.3,t+1)+.15*Hp(s*4.3-2.7,e*4.3+3.1,t+2);function oh(s,e){if(e>=384)return s[12];let t=(e-16)/32,n=Math.floor(t),i=t-n,r=i*i*(3-2*i),o=s[(n+12)%12],a=s[(n+13)%12];return o+(a-o)*r}var $s=(s,e)=>Br(s,e);function JS(s){let e=[];{let t=el(s*31+7),n=4+Math.floor(t()*5),i=$s(5,1),r=$s(8,31)-5;for(let o=0;o<n;o++){let a=i+Math.floor((r-i)*(o+t()*.8)/n);e.push({kind:"drownStorm",start:s*388+a+1,len:2+t()*2,calm:1})}}{let t=el(s*37+11),n=3+Math.floor(t()*4),i=$s(10,1),r=$s(12,3)+31;for(let o=0;o<n;o++){let a=i+Math.floor((r-i)*(o+t()*.7)/n);e.push({kind:"passStorm",start:s*388+a,len:2+t()*3})}}{let t=el(s*41+13),n=s*388+$s(11,1),i=21+t()*21,r=n+6+t()*24;e.push({kind:"whiteout",start:r,len:i});let o=2+Math.floor(t()*3);for(let a=0;a<o;a++){let l=n+t()*75;(l+10<r||l>r+i+2)&&e.push({kind:"whiteout",start:l,len:3+t()*7})}}{let t=el(s*43+17);if(t()>.15){let n=3+Math.floor(t()*3);for(let i=0;i<n;i++){let r=$s(2,1)+Math.floor(t()*64);e.push({kind:"cloudburst",start:s*388+r+(14+t()*4)/26,len:3/26,x:.6+t()*.28,y:.55+t()*.18})}}}return e.push({kind:"floodYear",start:s*388,len:388,bad:el(s*47+19)()<.25}),e}var Vp=new Map;function QS(s){let e=Math.floor(s/388),t=[];for(let n of[e-1,e])Vp.has(n)||Vp.set(n,JS(n)),t.push(...Vp.get(n));return t}function eE(s,e){let t=e-s.start;return t<-.2||t>s.len+.2?0:In(-.2,.15,t)*In(s.len+.2,s.len-.15,t)}function Cx({realm:s,rn:e,sink:t,pins:n}){let i=new Float32Array(Ct*Ct*Ks),r=(d,f)=>{if(!s)return 9;let p=Math.min(e-1,Math.max(0,Math.floor(d*e))),x=Math.min(e-1,Math.max(0,Math.floor(f*e))),g=s[x*e+p];return g===255?f<.3?8:9:g};for(let d=0;d<Ct;d++)for(let f=0;f<Ct;f++){let p=(f+.5)/Ct,x=(d+.5)/Ct,g=(d*Ct+f)*Ks,m=0;for(let _=-3;_<=3;_++)for(let y=-3;y<=3;y++){let v=Math.exp(-(y*y+_*_)/6),R=r(p+y*.015,x+_*.015);i[g+R]+=v,m+=v}for(let _=0;_<Ks;_++)i[g+_]/=m}let o=n&&n.find(d=>d.name==="Lastlight"),a=o?{x:o.x,y:o.y}:{x:.641,y:.418},l=t?{x:t[0],y:t[1],r:t[2]}:{x:.62,y:.44,r:.032};function c(d,f){let p=nh(f),x=p.doy,g=(f-Math.floor(f))*26,m=zp[d],_=w=>oh(w,x),y=tl(f/2.6,101+d*17),v=_(m.wet),R=In(1-v-.12,1-v+.12,y),b=bi(_(m.cover)*(.55+.7*y)+R*.35),C=Math.exp(-Math.pow((g-15.5)/3.2,2)),E=Math.exp(-Math.pow((g-7)/2.4,2));return{cover:b,wet:R,conv:_(m.conv)*C*(.4+.9*tl(f*1.3,77+d)),fog:_(m.fog)*(.35+.65*E)*(.5+.8*tl(f/1.7,55+d)),t:_(m.t)+6*Math.sin((g-9)/26*2*Math.PI)*.5,regime:y}}function u(d){let f=QS(d).map(K=>({...K,s:eE(K,d)})).filter(K=>K.s>0||K.kind==="floodYear"&&d>=K.start&&d<K.start+K.len),p=Array.from({length:Ks},(K,re)=>c(re,d)),x=nh(d),g=x.doy,m=(d-Math.floor(d))*26,_=In(30,0,Math.min(Math.abs(g-$s(11,16)),388-Math.abs(g-$s(11,16)))),y=[Math.cos(-.25-_*1.1),Math.sin(-.25-_*1.1)],v=220+160*tl(d/1.9,9),R=f.filter(K=>K.kind==="drownStorm"),b=f.filter(K=>K.kind==="passStorm"),C=f.filter(K=>K.kind==="whiteout"),E=f.filter(K=>K.kind==="cloudburst"),w=f.find(K=>K.kind==="floodYear"),M=R.reduce((K,re)=>Math.max(K,In(-1,-.6,d-re.start)*In(.05,-.1,d-re.start)),0),L=R.reduce((K,re)=>Math.max(K,re.s),0),H=b.reduce((K,re)=>Math.max(K,re.s),0),F=C.reduce((K,re)=>Math.max(K,re.s),0),V=R.length?bi((d-R[0].start)/R[0].len):0,k=[0,1,2].map(K=>{let _e=d/.42+K/3,Y=jS(_e),Ae=Math.floor(_e),Ce=d*2*Math.PI/.36+K*2.1+Rs(Ae,K)*3,ee=.01+.006*Rs(Ae,K,3);return{x:a.x+Math.cos(Ce)*ee,y:a.y+Math.sin(Ce)*ee*.85,s:In(0,.25,Y)*In(1,.7,Y),rad:.011+.006*Rs(Ae,K,5)}}),B=[y[0]*v*d,y[1]*v*d],J=new Uint8Array(Ct*Ct*4),O=new Uint8Array(Ct*Ct*4);for(let K=0;K<Ct;K++)for(let re=0;re<Ct;re++){let _e=(re+.5)/Ct,Y=(K+.5)/Ct,Ae=(K*Ct+re)*Ks,Ce=(K*Ct+re)*4,ee=0,fe=0,N=0,be=0,ue=0;for(let Q=0;Q<Ks;Q++){let Fe=i[Ae+Q];if(Fe<.001)continue;let He=p[Q];ee+=Fe*He.cover,fe+=Fe*He.wet,N+=Fe*He.conv,be+=Fe*He.fog,ue+=Fe*He.t}let ye=(_e*1e3-B[0])/260,Me=(Y*1e3-B[1])/260,Ue=rh(ye,Me,3)-.5;ee=bi(ee+Ue*.55),fe=bi(fe+Ue*.6);let ve=ee,P=bi(ee*.8+Ue*.3-.15),S=bi(.25+(rh(ye*.7+9,Me*.7,8)-.5)*1.2+ee*.2),W=bi(N*1.4*In(.45,.75,rh(_e*34-B[0]/40,Y*34-B[1]/40,21))),ne=fe*(.35+.65*ee),ge=0,ie=i[Ae+4]+(_e<.35?i[Ae+9]*In(.35,.05,_e):0),Ie=i[Ae+3],Te=i[Ae+2],Pe=i[Ae+5],qe=i[Ae+0];if(ie>.05){let Q=L*In(V*.45-.25,V*.45+.05,_e)*ie;ve=Math.max(ve*(1-M*ie),Q),P=Math.max(P*(1-M*ie),Q*.9),ne=Math.max(ne*(1-M*ie),Q),W=Math.max(W,Q*.45*In(.4,.7,rh(_e*20,Y*20+d,5))),M>0&&(S*=1-.7*M*ie,W*=1-M*ie)}if(Ie>.05&&H>0){let Q=H*Ie;ve=Math.max(ve,Q),P=Math.max(P,Q*.8),ne=Math.max(ne,Q*.9),be=Math.max(be,Q*.6)}if(Te>.05&&F>0){let Q=F*Te*In(.35,.15,Y);ve=Math.max(ve,Q),ne=Math.max(ne,Q*.8),be=Math.max(be,Q)}if(Pe>.05){let Q=oh([1,.8,.1,0,0,0,0,0,0,.1,.8,1,1],g);ge=bi(Pe*(.25+.75*Q*(.4+.6*fe))+Pe*oh([0,0,0,.1,.2,.5,.6,.4,.2,0,0,0,0],g)*.5)}for(let Q of E){let Fe=Math.hypot(_e-Q.x,(Y-Q.y)*.9),He=Q.s*qe*In(.03,.008,Fe);ve=Math.max(ve,He),W=Math.max(W,He),ne=Math.max(ne,He)}for(let Q of k){let Fe=Math.hypot(_e-Q.x,Y-Q.y),He=Q.s*In(Q.rad*1.6,Q.rad*.4,Fe);ve=Math.max(ve,He*.95),P=Math.max(P,He*.8),W=Math.max(W,He),ne=Math.max(ne,He)}let ae=Math.hypot(_e-l.x,Y-l.y)/l.r;if(ae<1.4){let Q=In(.55,.8,tl(d/3.1,66)),Fe=In(1.25,.75,ae)*bi(p[6].fog*1.3+Q*oh(zp[6].fog,g));be=Math.max(be,Fe)}J[Ce]=ve*255,J[Ce+1]=P*255,J[Ce+2]=S*255,J[Ce+3]=W*255,O[Ce]=bi(ne)*255,O[Ce+1]=bi((ue+40)/85)*255,O[Ce+2]=bi(be)*255,O[Ce+3]=ge*255}let $=Bp(d),he=kp(d),me=(1+Math.cos(4*Math.PI*($-.5)))/2,ce=Math.exp(-Math.pow(($-.5)/.035,2))*Math.exp(-Math.pow((he-.5)/.08,2)),Ee=.5+.5*Math.cos(2*Math.PI*2*(d*(1-1/32)-.3)),X=(.3+1.1*me+(3.2+.03*Math.max(0,x.year-1300))*ce)*(.35+.65*Ee),le=w&&w.bad?1:0;return{A:J,B:O,abs:d,wind:y,windSpeed:v,off:B,arc:k,tide:X,widowNight:ce,flood:le,events:{drown:L,calm:M,pass:H,whiteout:F,bursts:E.filter(K=>K.s>0)},hour:m,doy:g}}function h(d,f,p){let x=Math.min(Ct-1.001,Math.max(0,f*Ct-.5)),g=Math.min(Ct-1.001,Math.max(0,p*Ct-.5)),m=Math.floor(x),_=Math.floor(g),y=x-m,v=g-_,R=(b,C)=>{let E=(w,M)=>b[((_+M)*Ct+m+w)*4+C]/255;return E(0,0)*(1-y)*(1-v)+E(1,0)*y*(1-v)+E(0,1)*(1-y)*v+E(1,1)*y*v};return{low:R(d.A,0),mid:R(d.A,1),high:R(d.A,2),tower:R(d.A,3),rain:R(d.B,0),tempC:R(d.B,1)*85-40,fog:R(d.B,2),ash:R(d.B,3)}}return{state:u,at:h,climateOf:(d,f)=>{let p=Math.min(Ct-1,Math.floor(d*Ct)),x=Math.min(Ct-1,Math.floor(f*Ct)),g=(x*Ct+p)*Ks,m=0;for(let _=1;_<Ks;_++)i[g+_]>i[g+m]&&(m=_);return zp[m].name}}}var Pi=(s,e,t)=>{let n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)},Ix=`
uniform float uH; varying vec3 vW; varying vec2 vQ;
void main(){ vec4 w = modelMatrix*vec4(position, 1.0); w.y = uH; vW = w.xyz; vQ = position.xz*2.0; gl_Position = projectionMatrix*viewMatrix*w; }`,tE=`
uniform float uLayer, uFrac, uAlpha, uDeck;
varying vec3 vW; varying vec2 vQ;
${Fr}
${Ja}
void main(){
  vec2 xz = vW.xz; vec4 a = wxA(xz), b = wxB(xz);
  vec2 shear = normalize(uWxOff + vec2(0.001))*uFrac*(uLayer > 2.5 ? 7.0 : 2.2);   // higher up, the cloud leans downwind
  // nothing of this layer here: stop before the costly part (most of the sky, most of the time)
  if (uLayer > 2.5 ? a.a < 0.08 : uLayer > 1.5 ? a.b < 0.03 : uLayer > 0.5 ? a.g < 0.03 : (a.r < 0.03 && b.b < 0.5)) discard;
  float px = length(fwidth(xz));
  float n, d, lit;
  vec3 tint = vec3(1.0);
  if (uLayer < 0.5) {                     // low: cumulus and stratocumulus, flat bases and heaped tops
    n = wxShape(xz - shear, 30.0, 0.0, px);
    float c = a.r;
    d = n*0.92 + 0.04 - (1.0 - c)*0.95 - 0.05 - uFrac*uFrac*0.34;   // even under full cover the tops heap and break
    lit = mix(0.42, 1.0, uFrac);
    tint = mix(vec3(1.0), vec3(0.62, 0.58, 0.55), b.a*0.9);           // ash-grey over the Ashward in the ash season
  } else if (uLayer < 1.5) {              // mid: altostratus sheets
    n = wxShape(xz, 85.0, 0.37, px);
    d = (n*0.92 + 0.04 - (1.0 - a.g) - uFrac*0.05)*smoothstep(0.03, 0.2, a.g);   // thins to nothing at its edge, no seam
    lit = 0.8;
  } else if (uLayer < 2.5) {              // high: cirrus, combed out by the wind
    vec2 wd = normalize(uWxOff + vec2(0.001));                      // combed out along the wind
    vec2 q = (xz + uWxOff*1.6)/38.0; q = vec2(dot(q, wd), dot(q, vec2(-wd.y, wd.x)));
    n = texture2D(uWxNoise, q*vec2(0.16, 1.0) + 0.13).a*0.6 + texture2D(uWxNoise, q*vec2(0.45, 2.8)).r*0.4;   // fine streaks, not a milky sheet
    d = (n - (1.0 - a.b*0.8))*smoothstep(0.03, 0.22, a.b);
    lit = 1.0;
  } else {                                // storm towers: a narrowing column, then the anvil spreading at the top
    float t = a.a; n = wxShape(xz - shear, 14.0, 0.71, px);
    float width = mix(1.0, 0.62, smoothstep(0.0, 0.8, uFrac)) + 0.75*smoothstep(0.78, 1.0, uFrac);
    d = pow(t, 0.6)*width*(0.6 + 0.6*n) - 0.40;
    lit = mix(0.38, 1.0, uFrac);
  }
  float al = smoothstep(0.0, uLayer > 2.5 ? 0.18 : 0.14, d)*uAlpha*uDeck*(uLayer > 1.5 && uLayer < 2.5 ? 0.7 : 1.0);   // cirrus stays a veil
  if (al < 0.004) discard;
  // painted light: a warm lit side towards the sun, cool blue-violet in the folds and underneath, a silver rim
  float e = wxShape(xz - uSunDir.xz*4.0, uLayer > 2.5 ? 14.0 : 30.0, uLayer > 2.5 ? 0.71 : 0.0, px);
  float sunSide = clamp((n - e)*7.0 + 0.5, 0.0, 1.0);
  float day = smoothstep(-0.1, 0.25, uSunDir.y);
  float body = smoothstep(-0.02, 0.22, d);                            // deep in a cloud is bright; thin edges and folds are in shade
  float L = clamp(lit*(0.35 + 0.65*body)*(0.55 + 0.6*sunSide), 0.0, 1.15);
  vec3 shade = uAmbSky*vec3(0.62, 0.64, 0.92)*0.9 + uAmbGround*0.18;
  vec3 light = uSunCol*1.08 + uAmbSky*0.45;
  vec3 col = mix(shade, light, smoothstep(0.15, 0.95, L)*day) + uMoonCol*0.7*L;
  col = mix(col, col*vec3(1.04, 0.98, 0.92), 0.5*day);                 // warm the lit tops, like paint
  float rimL = smoothstep(0.06, 0.0, d)*sunSide*day;
  col += uSunCol*rimL*0.4;
  // seen from underneath, a cloud is its own shadow: the thicker and wetter, the darker the base
  if (cameraPosition.y < vW.y) {
    float under = clamp((0.30 + 0.30*(1.0 - body))*(1.0 - 0.5*a.a)*(1.0 - 0.35*b.r), 0.0, 1.0);
    col = mix(shade*0.9, light*0.8, under*day) + uMoonCol*0.3;
  }
  col *= tint*mix(1.0, 0.5, b.r*(1.0 - uFrac)*step(uLayer, 0.5)*(1.0 - b.b));    // rain clouds are dark underneath
  // blowing snow and fog in the low deck read white, not grey: a whiteout is ground and sky one white
  col = mix(col, vec3(0.86, 0.89, 0.95)*(0.35 + 0.75*max(day, 0.15))*(0.8 + 0.2*n), smoothstep(0.5, 0.95, b.b)*step(uLayer, 0.5)*0.85);
  col *= mix(1.0, 0.55, smoothstep(0.3, 0.9, a.a)*(1.0 - uFrac)*step(2.5, uLayer));
  // lightning lights the cloud from inside
  col += vec3(0.75, 0.8, 1.0)*uWxFlash.w*smoothstep(uWxFlash.z, 0.0, distance(xz, uWxFlash.xy))*(1.0 - 0.5*uFrac);
  // fly through a deck and it opens round you instead of going blank
  float dc = distance(vW, cameraPosition);
  al *= smoothstep(0.4, 2.6, dc)*smoothstep(1.0, 0.75, max(abs(vQ.x), abs(vQ.y)));   // and the deck never shows an edge
  gl_FragColor = vec4(haze(col, vW), al);
}`,nE=`
uniform float uAlpha, uFloor, uTop; varying vec3 vW; varying vec2 vQ;
${Fr}
${Ja}
void main(){
  vec2 xz = vW.xz; float f = wxB(xz).b;
  float n = wxShape(xz*1.6 + vec2(uTime*0.05, 0.0), 12.0, 0.53, length(fwidth(xz)));
  float al = smoothstep(0.25, 0.6, f*(0.65 + 0.55*n))*uAlpha;
  if (al < 0.004) discard;
  float day = smoothstep(-0.1, 0.25, uSunDir.y);
  vec3 col = mix(uAmbSky*0.9 + uAmbGround*0.2, uSunCol*0.85 + uAmbSky*0.6, (0.55 + 0.45*n)*day) + uMoonCol*0.5;
  float dc = distance(vW, cameraPosition);
  al *= smoothstep(0.15, 1.6, dc)*smoothstep(1.0, 0.75, max(abs(vQ.x), abs(vQ.y)));
  gl_FragColor = vec4(haze(col, vW), al);
}`,Px=`
attribute vec3 aBase; attribute float aEnd;
uniform vec3 uCam; uniform float uTime, uBox, uFall, uLen, uSize, uKind; uniform vec2 uWind;
varying float vEnd, vFade;
void main(){
  float t = uTime;
  vec3 drift = vec3(uWind.x, -uFall, uWind.y)*t;
  vec3 wob = uKind > 0.5 ? vec3(sin(t*1.3 + aBase.x*40.0), 0.0, cos(t*1.1 + aBase.z*40.0))*0.06*uBox : vec3(0.0);
  vec3 p = mod(aBase*uBox + drift + wob - uCam + uBox*0.5, vec3(uBox)) - uBox*0.5;
  vec3 dir = normalize(vec3(uWind.x, -uFall, uWind.y));
  p += dir*aEnd*uLen;
  vec4 mv = viewMatrix*vec4(p + uCam, 1.0);
  vEnd = aEnd; vFade = smoothstep(uBox*0.5, uBox*0.15, length(p));
  gl_Position = projectionMatrix*mv;
  gl_PointSize = uSize/max(-mv.z, 0.001);
}`,iE=`uniform vec3 uCol; uniform float uAlpha; varying float vEnd, vFade;
void main(){ gl_FragColor = vec4(uCol, uAlpha*vFade*mix(0.15, 1.0, vEnd)); }`,sE=`uniform vec3 uCol; uniform float uAlpha; varying float vEnd, vFade;
void main(){ vec2 q = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.1, length(q))*uAlpha*vFade; if (a < 0.01) discard; gl_FragColor = vec4(uCol, a); }`;function Lx(s,e,{lowPower:t=!1,groundAt:n}={}){let i=lx(),r=_p(Ct),o=_p(Ct);e.uWxA.value=r,e.uWxB.value=o,e.uWxNoise.value=i;let a=new qt;s.add(a);let l=new ki(1,1).rotateX(-Math.PI/2),c=[],u={value:1};function h(O,$,he,me){let ce=new _t({vertexShader:Ix,fragmentShader:tE,transparent:!0,depthWrite:!1,uniforms:Object.assign({uLayer:{value:O},uFrac:{value:he},uAlpha:{value:me},uH:{value:$*si},uDeck:u},e)}),Ee=new lt(l,ce);Ee.frustumCulled=!1,Ee.userData={layer:O,h:$*si},a.add(Ee),c.push(Ee)}let d=t?3:6,f=t?5:14;for(let O=0;O<d;O++){let $=O/(d-1);h(0,Cn.lowBase+$*(Cn.lowTop-Cn.lowBase),$,t?.62:.45)}h(1,Cn.mid,0,.42),t||h(1,Cn.mid+600,1,.3),h(2,Cn.high,0,.3);for(let O=0;O<f;O++){let $=O/(f-1);h(3,Cn.towerBase+$*(Cn.towerTop-Cn.towerBase),$,t?.8:.6)}let p=[];function x(O,$){let he=new _t({vertexShader:Ix,fragmentShader:nE,transparent:!0,depthWrite:!1,uniforms:Object.assign({uAlpha:{value:$},uFloor:{value:0},uTop:{value:0},uH:{value:O*si}},e)}),me=new lt(l,he);return me.frustumCulled=!1,a.add(me),p.push(me),me}let g=x(90,.75),m=null,_=t?1400:3200,y=t?1200:2600,v=new Ke,R=new Float32Array(_*2*3),b=new Float32Array(_*2);for(let O=0;O<_;O++){let $=Math.random(),he=Math.random(),me=Math.random();for(let ce=0;ce<2;ce++)R.set([$,he,me],(O*2+ce)*3),b[O*2+ce]=ce}v.setAttribute("position",new Ye(new Float32Array(_*2*3),3)),v.setAttribute("aBase",new Ye(R,3)),v.setAttribute("aEnd",new Ye(b,1));let C=()=>({uCam:{value:new A},uTime:{value:0},uBox:{value:1},uFall:{value:1},uLen:{value:.02},uSize:{value:1},uKind:{value:0},uWind:{value:new se},uCol:{value:new de(.75,.8,.88)},uAlpha:{value:.5}}),E=new On(v,new _t({vertexShader:Px,fragmentShader:iE,transparent:!0,depthWrite:!1,uniforms:C()}));E.frustumCulled=!1,a.add(E);let w=new Ke,M=new Float32Array(y*3);for(let O=0;O<y*3;O++)M[O]=Math.random();w.setAttribute("position",new Ye(new Float32Array(y*3),3)),w.setAttribute("aBase",new Ye(M,3)),w.setAttribute("aEnd",new Ye(new Float32Array(y),1));let L=new Yn(w,new _t({vertexShader:Px,fragmentShader:sE,transparent:!0,depthWrite:!1,uniforms:Object.assign(C(),{uKind:{value:1}})}));L.frustumCulled=!1,a.add(L);let H=[],F=new zt({color:15262975,transparent:!0,depthWrite:!1});function V(O,$,he){let me=n?n(O/rt+.5,$/rt+.5):0,ce=Cn.lowBase*si*1.1,Ee=[],X=O,le=$;for(let re=0;re<=14;re++){let _e=re/14;Ee.push(new A(X,ce+(me-ce)*_e,le)),X+=(Math.random()-.5)*.5,le+=(Math.random()-.5)*.5}let K=new Sn(new Ke().setFromPoints(Ee),F.clone());K.frustumCulled=!1,a.add(K),H.push({line:K,t:0}),e.uWxFlash.value.set(O,$,9,1.4),he&&he(O,$)}let k=null,B=0;return{group:a,_parts:()=>({shells:c,fogs:p,group:a}),set(O){k=O,r.image.data.set(O.A),r.needsUpdate=!0,o.image.data.set(O.B),o.needsUpdate=!0,e.uWxOff.value.set(O.off[0]%1e5,O.off[1]%1e5),e.uTide.value=O.tide},update(O,$,he,me){let ce=me.on&&!!k;if(a.visible=ce,e.uWxOn.value=ce?1:0,!ce)return null;let Ee=$.position,X=Ee.distanceTo(he),le=Math.min(3200,Math.max(300,X*8+400));c.concat(p).forEach(qe=>{qe.position.set(Math.round(he.x),0,Math.round(he.z)),qe.scale.set(le,1,le)}),c.forEach(qe=>{qe.renderOrder=10+Math.round(1e3-Math.abs(Ee.y-qe.userData.h)*20)}),u.value=1-.3*Pi(500,1100,X),me.sink&&!m&&(m=x(me.sink.floor+320,.92)),m&&(m.renderOrder=5),g.renderOrder=4;let K=me.weather.at(k,Ee.x/rt+.5,Ee.z/rt+.5),re=Ee.y/si,_e=(me.groundY||0)/si,Y=re-_e,Ae=K.tempC-6.5*re/1e3,Ce=Pi(Cn.lowBase+600,Cn.lowBase-200,re),ee=Pi(3500,600,Y),fe=K.rain*Math.max(K.low,K.tower)*ee*Math.max(Ce,.35),N=Pi(1.5,-1,Ae),be=K.ash>.35&&K.rain>.2?K.ash:0,ue=k.wind,ye=k.windSpeed/86400*1e3*.004,Me=Math.max(.4,Math.min(2.5,Y*si*1.4+.4)),Ue=me.time;[E,L].forEach(qe=>{let ae=qe.material.uniforms;ae.uCam.value.copy(Ee),ae.uTime.value=Ue,ae.uBox.value=Me,ae.uWind.value.set(ue[0]*ye,ue[1]*ye)});let ve=fe*(1-N)*(be?.4:1),P=fe*N+be*ee+me.whiteout*ee*1.5;E.visible=ve>.02,E.geometry.setDrawRange(0,Math.floor(_*Math.min(1,ve*1.2))*2);let S=E.material.uniforms;S.uFall.value=.55*Me,S.uLen.value=.03*Me,S.uAlpha.value=.4+.4*ve,S.uCol.value.copy(e.uAmbSky.value).multiplyScalar(.9).add(new de(.25,.27,.3)),L.visible=P>.02,L.geometry.setDrawRange(0,Math.floor(y*Math.min(1,P*1.1)));let W=L.material.uniforms;W.uFall.value=(be?.06:.1)*Me*(1+me.whiteout*1.5),W.uSize.value=(t?5:6.5)*Me*.25*(me.pxHigh/800),W.uWind.value.multiplyScalar(1+me.whiteout*6),W.uAlpha.value=.75,W.uCol.value.copy(be?new de(.42,.4,.38):new de(.92,.94,.98)).multiply(new de().copy(e.uAmbSky.value).multiplyScalar(.6).addScalar(.45));let ne=(k.arc.reduce((qe,ae)=>qe+ae.s,0)*.35+K.tower*.6)*(X<900?1:.3);if(Math.random()<ne*O){let qe=k.arc.filter(Fe=>Fe.s>.3),ae,Q;if(qe.length&&Math.random()<.7){let Fe=qe[Math.floor(Math.random()*qe.length)];ae=(Fe.x-.5)*rt+(Math.random()-.5)*Fe.rad*rt,Q=(Fe.y-.5)*rt+(Math.random()-.5)*Fe.rad*rt}else for(let Fe=0;Fe<8;Fe++){let He=he.x+(Math.random()-.5)*Math.min(X,300),ke=he.z+(Math.random()-.5)*Math.min(X,300);if(me.weather.at(k,He/rt+.5,ke/rt+.5).tower>.45){ae=He,Q=ke;break}}ae!==void 0&&V(ae,Q,me.onThunder)}for(let qe=H.length-1;qe>=0;qe--){let ae=H[qe];ae.t+=O,ae.line.material.opacity=ae.t<.18?.6+.4*Math.random():Math.max(0,1-(ae.t-.18)/.2),ae.t>.4&&(a.remove(ae.line),ae.line.geometry.dispose(),ae.line.material.dispose(),H.splice(qe,1))}e.uWxFlash.value.w*=Math.exp(-O*9),B=e.uWxFlash.value.w;let ge=me.sink?Pi(me.sink.floor+360,me.sink.floor+220,re)*Pi(me.sink.r*1.1,me.sink.r*.8,Math.hypot(Ee.x/rt+.5-me.sink.x,Ee.z/rt+.5-me.sink.y))*K.fog:0,ie=Pi(260,60,Y)*K.fog*.8,Ie=Pi(Cn.lowBase-100,Cn.lowBase+200,re)*Pi(Cn.lowTop+300,Cn.lowTop-100,re)*Pi(.55,.9,K.low),Te=me.whiteout*Pi(2500,800,Y),Pe=Math.min(1,Math.max(ge,ie,Ie,Te));return{fogIn:Pe,white:Pe>0?Te/Pe:0,flash:B,wet:fe,snowy:P,rainAmt:ve,here:K,overcast:Math.max(K.low,K.mid*.6)*Ce,wind:k.windSpeed,tower:K.tower,aboveM:Y}},dispose(){a.traverse(O=>{O.geometry&&O.geometry!==l&&O.geometry.dispose(),O.material&&O.material.dispose()}),l.dispose(),i.dispose(),r.dispose(),o.dispose(),s.remove(a)}}}var Dx=(s,e,t)=>{let n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)};function Nx(){let s=null,e=null,t=null,n=!0,i=!0,r={},o={};function a(){return window.MARROW_SOUNDS?Promise.resolve():new Promise((h,d)=>{let f=document.createElement("script");f.src="map/sounds.js",f.onload=()=>{f.remove(),h()},f.onerror=p=>{f.remove(),d(p)},document.head.appendChild(f)})}function l(h){let d=atob(h),f=new Uint8Array(d.length);for(let p=0;p<d.length;p++)f[p]=d.charCodeAt(p);return new Promise((p,x)=>s.decodeAudioData(f.buffer,p,x))}function c(){if(t||!n)return t;let h=window.AudioContext||window.webkitAudioContext;return h?(s=new h,e=s.createGain(),e.gain.value=i?1:0,e.connect(s.destination),t=a().then(()=>Promise.all(Object.entries(window.MARROW_SOUNDS).map(([d,f])=>l(f).then(p=>{r[d]=p})))).then(()=>{n&&["rain","storm","wind"].forEach(d=>{let f=s.createBufferSource();f.buffer=r[d],f.loop=!0;let p=s.createGain();p.gain.value=0;let x=s.createBiquadFilter();x.type="lowpass",x.frequency.value=18e3,f.connect(x),x.connect(p),p.connect(e),f.start(0,Math.random()*r[d].duration),o[d]={src:f,g:p,f:x}})}).catch(()=>{t=null}),t):null}let u={unlock(){i&&(c(),s&&s.state==="suspended"&&s.resume())},setEnabled(h){i=h,e&&e.gain.setTargetAtTime(h?1:0,s.currentTime,.2),h&&u.unlock()},update(h,d,f){if(!s||!o.rain)return;if(!f||!i){s.state==="running"&&s.suspend();return}s.state==="suspended"&&s.resume();let p=s.currentTime,x=d?Dx(800,9e3,d.aboveM):1,g=d?Math.min(1,d.rainAmt*1.1)*(1-x):0,m=d?Math.min(1,d.tower*1.3*Math.max(d.wet,.3))*(1-x*.7):0,_=d?d.white*d.fogIn:0,y=d?.1+.22*Dx(0,1,(d.wind-200)/200)+.28*x+.5*_+.25*m+.15*(d.snowy||0):.1;o.rain.g.gain.setTargetAtTime(g*(1-m*.5)*.75,p,.6),o.storm.g.gain.setTargetAtTime(m*.7,p,.8),o.wind.g.gain.setTargetAtTime(Math.min(.85,y),p,.8);let v=18e3-15e3*x;o.rain.f.frequency.setTargetAtTime(v,p,.5),o.storm.f.frequency.setTargetAtTime(v,p,.5),o.wind.f.frequency.setTargetAtTime(_>.3?9e3:4500+6e3*x,p,.8)},thunder(h){if(!s||!i||!r.thunder1||s.state!=="running")return;let d=Math.min(12,h/.343),f=s.currentTime+d,p=s.createBufferSource();p.buffer=Math.random()<.5?r.thunder1:r.thunder2,p.playbackRate.value=.8+Math.random()*.3;let x=s.createBiquadFilter();x.type="lowpass",x.frequency.value=Math.max(250,9e3/(1+h/1.5));let g=s.createGain();g.gain.value=Math.min(1,1.1/(1+h/2.5)),p.connect(x),x.connect(g),g.connect(e),p.start(f)},_state(){return{ctx:s&&s.state,loaded:Object.keys(r),gains:Object.fromEntries(Object.entries(o).map(([h,d])=>[h,+d.g.gain.value.toFixed(3)]))}},suspend(){s&&s.state==="running"&&s.suspend()},dispose(){n=!1,s&&s.close()}};return u}var Ux="Weather sounds from freesound.org: rain by alex36917 and storm by Digifish music (CC BY 4.0); wind by felix.blume (CC0).";var Bx=im(Ox()),Xp=["forest","farm","rock","marsh","sand","volcanic","barrens","tundra","water","glow","ice","urban"];async function Gp(s){let e=atob(s),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);let n=new Blob([t]).stream().pipeThrough(new DecompressionStream("deflate"));return new Uint8Array(await new Response(n).arrayBuffer())}function Wp(s,e,t,n){let i=t-1;for(let r=0;r<e;r++)for(let o=0;o<e;o++){let a=r*e+o,l=0;r&&o?l=n[a-1]+n[a-e]-n[a-e-1]:o?l=n[a-1]:r&&(l=n[a-e]),n[a]=s[a]+l&i}return n}async function qp(s){let e=s.n,t=s.sn,n=await Gp(s.heights),i=Wp(new Uint16Array(n.buffer,n.byteOffset,e*e),e,65536,new Int32Array(e*e)),r=new Float32Array(e*e);for(let u=0;u<e*e;u++)r[u]=i[u]*.2-6e3;let o=await Gp(s.splat),a=[];for(let u=0;u<12;u++)a.push(Wp(o.subarray(u*t*t,(u+1)*t*t),t,256,new Uint8Array(t*t)));let l=null,c=null;return s.realm&&(l=Wp(await Gp(s.realm),s.rn,256,new Uint8Array(s.rn*s.rn)),c=(0,Bx.repairRealmMask)(l,s.rn,r,e)),{n:e,h:r,sn:t,planes:a,at:oE(r,e),realm:l,rn:s.rn,realmRepair:c}}function oE(s,e){return(t,n)=>{let i=Math.min(Math.max(t*e-.5,0),e-1),r=Math.min(Math.max(n*e-.5,0),e-1),o=Math.floor(i),a=Math.floor(r),l=Math.min(o+1,e-1),c=Math.min(a+1,e-1),u=i-o,h=r-a,d=s[a*e+o],f=s[a*e+l],p=s[c*e+o],x=s[c*e+l];return(d*(1-u)+f*u)*(1-h)+(p*(1-u)+x*u)*h}}var aE=`
.wm{position:absolute;inset:0;overflow:hidden;background:#0a0908;touch-action:none;user-select:none;-webkit-user-select:none}
.wm canvas{display:block;width:100%;height:100%}
.wm-mk{position:absolute;left:0;top:0;pointer-events:none;will-change:transform}
.wm-mk .ic{pointer-events:auto;cursor:pointer;width:30px;height:30px;margin:-15px 0 0 -15px;display:grid;place-items:center;filter:drop-shadow(0 1px 2px rgba(0,0,0,.9))}
.wm-mk .ic svg{width:24px;height:24px}
.wm-mk .lb{position:absolute;left:16px;top:-10px;white-space:nowrap;font:600 12px/1.2 system-ui,sans-serif;color:#efe7da;text-shadow:0 1px 2px #000,0 0 6px #000;letter-spacing:.02em;transition:opacity .25s}
.wm-mk.sel .ic svg{transform:scale(1.25)}
.wm-mk.sel .lb{color:#ffd98a}
.wm-rg{position:absolute;left:0;top:0;pointer-events:none;transform-origin:0 0;font:400 20px/1 Georgia,serif;letter-spacing:.32em;text-transform:uppercase;color:rgba(240,232,220,.92);text-shadow:0 1px 3px #000,0 0 14px rgba(0,0,0,.8);white-space:nowrap;transition:opacity .4s}
.wm-rg.sea{font-style:italic;text-transform:none;letter-spacing:.12em;color:rgba(190,214,228,.8);font-size:16px}
.wm-rg.ft{font-size:13px;letter-spacing:.14em;text-transform:none;font-style:italic;color:rgba(235,225,205,.85)}
.wm-ui{position:absolute;right:10px;top:10px;display:flex;flex-direction:column;gap:7px;z-index:3}
.wm-ui button,.wm-btn{width:42px;height:42px;border-radius:12px;background:rgba(20,17,15,.86);border:1px solid #3a302a;color:#efe7da;font-size:19px;display:grid;place-items:center;padding:0}
.wm-ui button.on{border-color:#a3342b;color:#ffd98a}
.wm-compass{position:absolute;left:10px;top:10px;width:46px;height:46px;border-radius:23px;background:rgba(20,17,15,.86);border:1px solid #3a302a;z-index:3;display:grid;place-items:center}
.wm-compass svg{width:34px;height:34px;transition:none}
.wm-time{position:absolute;left:62px;top:16px;max-width:calc(100% - 130px);font:12px system-ui;color:#cfc3b3;background:rgba(20,17,15,.75);padding:5px 9px;border-radius:10px;border:1px solid #3a302a;z-index:3}
.wm-card{position:absolute;left:10px;right:10px;bottom:10px;z-index:4;background:rgba(24,20,18,.96);border:1px solid #3a302a;border-radius:14px;padding:10px;display:flex;gap:10px;align-items:center;max-width:560px;margin:0 auto}
.wm-card img{width:64px;height:84px;object-fit:cover;border-radius:8px;flex:none;background:#000}
.wm-card .t{font:400 18px Georgia,serif;color:#efe7da}.wm-card .s{font:12.5px system-ui;color:#9b8f82;margin-top:2px}.wm-card .scale{font:11px/1.35 system-ui;color:#c8b89f;margin-top:5px}.wm-card .structures{font:10.5px/1.3 system-ui;color:#9f9688;margin-top:4px}
.wm-card .b{flex:1;min-width:0}.wm-card .wm-row{display:flex;gap:8px;margin-top:8px}
.wm-card button{background:#a3342b;color:#fff;border:0;border-radius:9px;padding:7px 12px;font:600 13px system-ui}
.wm-card button.g{background:#2a221e;color:#efe7da;border:1px solid #3a302a}
.wm-banner{position:absolute;left:10px;right:62px;top:66px;z-index:4;background:rgba(29,24,16,.95);border:1px solid #5a4a2c;color:#efe7da;border-radius:12px;padding:9px 12px;font:14px system-ui}
.wm-menu{position:absolute;right:60px;top:10px;z-index:5;background:rgba(24,20,18,.97);border:1px solid #3a302a;border-radius:12px;padding:6px;min-width:190px;max-height:70%;overflow:auto}
.wm-menu button{display:block;width:100%;text-align:left;background:none;border:0;color:#efe7da;font:14px system-ui;padding:9px 10px;border-radius:8px}
.wm-menu button:active{background:#2a221e}
.wm-menu .h{font:11px system-ui;letter-spacing:.08em;text-transform:uppercase;color:#9b8f82;padding:6px 10px 2px}
.wm-gl{position:absolute;left:0;top:0;width:26px;height:26px;margin:-13px 0 0 -13px;z-index:2;cursor:pointer;will-change:transform}
.wm-gl i{position:absolute;left:0;top:0;width:22px;height:22px;border-radius:50%;border:2px solid #ffd98a;box-shadow:0 0 12px rgba(255,217,138,.7);animation:wmpulse 2.4s ease-in-out infinite}
.wm-gl span{position:absolute;left:32px;top:4px;white-space:nowrap;font:600 13px system-ui;color:#ffe7b0;text-shadow:0 1px 3px #000,0 0 8px #000}
@keyframes wmpulse{50%{transform:scale(1.35);opacity:.55}}
.wm-cap{position:absolute;left:12px;bottom:12px;z-index:2;max-width:70%;font:12.5px/1.4 system-ui;color:#cfc3b3;background:rgba(20,17,15,.72);border:1px solid #3a302a;border-radius:10px;padding:7px 10px;pointer-events:none}
.wm-cap b{font:400 16px Georgia,serif;color:#efe7da}
.wm-gl.lev i{border-color:#b9d7ff;box-shadow:0 0 12px rgba(160,200,255,.6);animation-duration:3.6s}
.wm-gl.lev span{color:#d6e6ff}
.wm-cap.sea{pointer-events:auto;cursor:pointer}
.wm-flash{position:absolute;inset:0;z-index:2;pointer-events:none;opacity:0;transition:opacity .45s ease-out}
.wm-toast{position:absolute;left:50%;bottom:70px;transform:translateX(-50%);z-index:6;background:rgba(24,20,18,.95);border:1px solid #3a302a;color:#efe7da;font:13px system-ui;padding:8px 12px;border-radius:10px;pointer-events:none;transition:opacity .4s}
.wm-msg{position:absolute;inset:0;display:grid;place-items:center;color:#9b8f82;font:14px system-ui;text-align:center;padding:30px}
.wm-menu .chips{display:flex;flex-wrap:wrap;gap:6px;padding:4px 8px 8px}
.wm-menu .chips button{display:inline-block;width:auto;padding:7px 10px;border:1px solid #3a302a;border-radius:9px;font:13px system-ui}
.wm-menu .chips button.on,.wm-menu button.on{border-color:#a3342b;color:#ffd98a}
.wm-legend{position:absolute;left:10px;bottom:10px;z-index:2;background:rgba(20,17,15,.85);border:1px solid #3a302a;border-radius:10px;padding:7px 9px;font:11.5px/1.5 system-ui;color:#e6dccd;max-width:62%;pointer-events:none}
.wm-legend i{display:inline-block;width:11px;height:11px;border-radius:3px;margin-right:6px;vertical-align:-1px}
.wm-legend .note{font:10.5px/1.3 system-ui;color:#b9ad9e;border-top:1px solid #3a302a;margin-top:5px;padding-top:5px}
.wm-goods{position:absolute;left:0;top:0;pointer-events:none;display:flex;flex-wrap:wrap;justify-content:center;gap:3px;width:200px;margin-left:-100px;transition:opacity .3s}
.wm-goods span{font:600 10.5px/1 system-ui;color:#f3e6c8;background:rgba(40,30,18,.82);border:1px solid rgba(214,170,92,.55);border-radius:8px;padding:3px 6px;white-space:nowrap}
.wm-menu .note{font:11.5px/1.35 system-ui;color:#9b8f82;padding:2px 10px 8px;max-width:230px}
`,lE={city:'<svg viewBox="0 0 24 24"><path d="M3 21V11l4-3 4 3V7l3-4 3 4v4l4 3v7z" fill="#e9dfcf" stroke="#1a1512" stroke-width="1.4"/><path d="M8 21v-4h2v4M14 12h2M14 15h2" stroke="#1a1512" stroke-width="1.3"/></svg>',fort:'<svg viewBox="0 0 24 24"><path d="M3 21V8h3v2h2V8h3v2h2V8h3v2h2V8h3v13z" fill="#cfd3d6" stroke="#1a1512" stroke-width="1.4"/><path d="M10 21v-5a2 2 0 0 1 4 0v5" fill="#1a1512"/></svg>',shrine:'<svg viewBox="0 0 24 24"><path d="M12 2c2 3 4 5 4 8a4 4 0 0 1-8 0c0-3 2-5 4-8z" fill="#f0c37a" stroke="#1a1512" stroke-width="1.3"/><path d="M5 21h14l-2-6H7z" fill="#d9cdb8" stroke="#1a1512" stroke-width="1.3"/></svg>',ruin:'<svg viewBox="0 0 24 24"><path d="M4 21V9h3v12M10 21V5h3v5l-1 2 1 2v7M16 21v-8h3v8M3 21h18" fill="#bdb3a3" stroke="#1a1512" stroke-width="1.4"/></svg>',cave:'<svg viewBox="0 0 24 24"><path d="M2 21c1-9 5-15 10-15s9 6 10 15z" fill="#a89a86" stroke="#1a1512" stroke-width="1.4"/><path d="M8 21c0-5 2-8 4-8s4 3 4 8z" fill="#1a1512"/></svg>',tavern:'<svg viewBox="0 0 24 24"><path d="M5 6h10v14H5z" fill="#d8b26a" stroke="#1a1512" stroke-width="1.4"/><path d="M15 9h2a3 3 0 0 1 0 6h-2" fill="none" stroke="#1a1512" stroke-width="1.6"/><path d="M5 9h10" stroke="#f6f1e6" stroke-width="2"/></svg>',relic:'<svg viewBox="0 0 24 24"><path d="M12 2l7 10-7 10-7-10z" fill="#ffd98a" stroke="#3a2608" stroke-width="1.4"/><path d="M12 6l4 6-4 6-4-6z" fill="#fff6d8"/></svg>',pin:'<svg viewBox="0 0 24 24"><path d="M12 22s-7-7-7-12a7 7 0 0 1 14 0c0 5-7 12-7 12z" fill="#c4473c" stroke="#1a1512" stroke-width="1.4"/><circle cx="12" cy="10" r="2.6" fill="#f6eee2"/></svg>',feature:'<svg viewBox="0 0 24 24"><path d="M12 5l5 7-5 7-5-7z" fill="#cfc3b3" stroke="#1a1512" stroke-width="1.3"/></svg>'};function cE(s){if(s.kind==="relic")return"relic";if(s.kind!=="place")return"pin";let e=(s.type||"").toLowerCase();return/tavern|market|inn/.test(e)?"tavern":/fort|castle|keep|stronghold|house/.test(e)?"fort":/ruin|swallowed|lost/.test(e)?"ruin":/\b(cave|caves|reactor|dungeon|mine|pit|underground)\b/.test(e)?"cave":/shrine|grove|temple|sacred|crossroads|battlefield/.test(e)?"shrine":"city"}var Yp=s=>new A(s[0],s[1],s[2]).normalize(),kr=(s,e,t)=>new de(s[0]+(e[0]-s[0])*t,s[1]+(e[1]-s[1])*t,s[2]+(e[2]-s[2])*t),an=(s,e,t)=>{let n=Math.min(Math.max((t-s)/(e-s),0),1);return n*n*(3-2*n)};var uE="varying vec3 vD; void main(){ vD = normalize(position); vec4 p = projectionMatrix*modelViewMatrix*vec4(position,1.0); gl_Position = p.xyww; }",hE=`
uniform vec3 uTop, uHorizon, uSunDir, uSunCol, uWidow, uEmber; uniform float uNight, uWidowVis, uEmberVis, uDusk;
varying vec3 vD;
float hash(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719)))*43758.5453); }
vec3 moon(vec3 d, vec3 c, vec3 m, float rad, vec3 col, float vis){
  float dm = dot(d, m);
  if (dm < cos(rad*1.02) || vis <= 0.0) return c;
  vec3 q = (d - m*dm)/sin(rad);
  float r = length(q);
  vec3 n = normalize(q - m*sqrt(max(1.0 - r*r, 0.0)));       // the face turned toward us
  float lit = smoothstep(-0.04, 0.12, dot(n, uSunDir));      // the sun lights one side: phases come out of this
  float maria = 0.82 + 0.18*smoothstep(0.4, 0.7, hash(floor(q*7.0 + 3.0)));
  vec3 mc = col*maria*(0.05 + 0.95*lit);
  float edge = smoothstep(1.0, 0.94, r);
  return mix(c, max(c*(1.0 - 0.85*uNight), mc), edge*vis);
}
void main(){
  vec3 d = normalize(vD);
  float h = clamp(d.y, -0.2, 1.0);
  vec3 c = mix(uHorizon, uTop, pow(max(h, 0.0), 0.5));
  c = mix(c, uHorizon*0.7, smoothstep(0.0, -0.2, d.y));
  float sd = max(dot(d, uSunDir), 0.0);
  c += uSunCol*(pow(sd, 1400.0)*3.0 + pow(sd, 14.0)*0.22 + pow(sd, 3.0)*0.08*uDusk);
  vec3 cell = floor(d*260.0);
  float st = step(0.9968, hash(cell))*uNight*smoothstep(0.0, 0.2, d.y);
  c += vec3(st)*(0.5 + 0.5*hash(cell + 1.0))*vec3(0.9 + 0.1*hash(cell + 2.0), 0.95, 1.0);
  float band = exp(-pow(dot(d, normalize(vec3(0.3, 0.55, -0.78)))*4.0, 2.0));     // the band of the sky's own galaxy
  c += vec3(0.05, 0.055, 0.075)*band*uNight*smoothstep(0.0, 0.3, d.y);
  c = moon(d, c, uWidow, 0.034, vec3(0.88, 0.89, 0.92), uWidowVis);
  c = moon(d, c, uEmber, 0.012, vec3(0.86, 0.36, 0.24), uEmberVis);
  c += vec3(0.45, 0.5, 0.62)*pow(max(dot(d, uWidow), 0.0), 260.0)*0.3*uWidowVis*uNight;
  gl_FragColor = vec4(c, 1.0);
}`,dE=`attribute vec3 aNext; attribute float aSide; attribute float aDist;
uniform vec2 uRes; uniform float uWidth, uWorldW, uWorldW2, uLen; varying float vSide; varying float vDist;
void main(){
  vec4 va = viewMatrix*vec4(position, 1.0), vb = viewMatrix*vec4(aNext, 1.0);
  va.xyz *= 0.996; vb.xyz *= 0.996;                       // sit just above the ground
  vec4 a = projectionMatrix*va, b = projectionMatrix*vb;
  vec2 dir = normalize((b.xy/b.w - a.xy/a.w)*uRes + vec2(1e-5, 0.0));
  float worldPx = mix(uWorldW, uWorldW2, clamp(aDist/uLen, 0.0, 1.0))*projectionMatrix[1][1]*uRes.y*0.5/a.w;   // real width, if it has one
  a.xy += vec2(-dir.y, dir.x)*aSide*max(uWidth, worldPx)*2.0/uRes*a.w;
  gl_Position = a; vSide = aSide; vDist = aDist;
}`,fE=`uniform vec3 uCol, uEdge; uniform float uDash, uDashed, uNight; varying float vSide; varying float vDist;
void main(){
  float s = abs(vSide);
  vec3 c = mix(uEdge, uCol, smoothstep(0.8, 0.45, s))*(1.0 - 0.45*uNight);
  float a = smoothstep(1.0, 0.75, s)*0.92;
  if (uDashed > 0.5) a *= smoothstep(0.38, 0.45, fract(vDist/uDash));
  gl_FragColor = vec4(c, a);
}`,pE=`attribute float aAge; attribute float aSize; uniform float uScale; varying float vA;
void main(){ vA = aAge; vec4 mv = modelViewMatrix*vec4(position,1.0); gl_PointSize = aSize*uScale/(-mv.z); gl_Position = projectionMatrix*mv; }`,mE=`uniform vec3 uCol; uniform float uOpacity; varying float vA;
void main(){ vec2 p = gl_PointCoord*2.0-1.0; float r = dot(p,p); if(r>1.0) discard; float a = (1.0-r)*(1.0-r)*sin(vA*3.14159)*uOpacity; gl_FragColor = vec4(uCol, a); }`;function gE(s){let e=s.sn,t=s.planes,n=document.createElement("canvas");n.width=n.height=e;let i=n.getContext("2d"),r=i.createImageData(e,e),o=r.data,a=(1-$a/Es)/2,l=(_,y,v,R)=>{let b=Math.max(0,Math.min(1,v/(e-1))),C=Math.max(0,Math.min(1,R/(e-1))),E=a*(y-1)+b*(y-1)*(1-2*a),w=a*(y-1)+C*(y-1)*(1-2*a),M=Math.floor(E),L=Math.floor(w),H=Math.min(y-1,M+1),F=Math.min(y-1,L+1),V=E-M,k=w-L,B=_[L*y+M]*(1-V)+_[L*y+H]*V,J=_[F*y+M]*(1-V)+_[F*y+H]*V;return B*(1-k)+J*k},c=(_,y,v)=>l(t[_],e,y,v)/255,u={grass:[.4,.48,.24],forest:[.15,.25,.14],farm:[.56,.52,.3],rock:[.45,.42,.38],marsh:[.3,.34,.2],sand:[.78,.7,.52],volcanic:[.13,.11,.1],barrens:[.72,.45,.22],tundra:[.6,.61,.55],ice:[.9,.93,.97],urban:[.5,.36,.3]},h=new Uint8Array(e*e),d=new Uint8Array(e*e),f=s.n,p=(_,y)=>l(s.h,f,_,y),x=$a*1e3/e;for(let _=0;_<e;_++)for(let y=0;y<e;y++){let v=_*e+y,R=p(y,_),b;if(R<0){let C=Math.min(1,-R/1800);b=[.17+(.03-.17)*C,.5+(.1-.5)*C,.5+(.17-.5)*C]}else{b=u.grass.slice();for(let E of["farm","forest","marsh","sand","barrens","tundra","volcanic","rock","urban","ice"]){let w=c(Xp.indexOf(E),y,_);w>0&&(b=b.map((M,L)=>M+(u[E][L]-M)*w))}R>3e3&&(b=b.map((E,w)=>E+(.92-E)*Math.min(1,(R-3e3)/800)));let C=Math.max(.6,Math.min(1.3,1+(p(y-1,_)-p(y+1,_)+p(y,_-1)-p(y,_+1))/x*1.2));b=b.map(E=>E*C)}o[v*4]=Math.min(255,b[0]*255),o[v*4+1]=Math.min(255,b[1]*255),o[v*4+2]=Math.min(255,b[2]*255),o[v*4+3]=255,h[v]=Math.max(0,Math.min(255,Math.round(-R/2e3*255))),d[v]=Math.round(l(t[Xp.indexOf("glow")],e,y,_))}i.putImageData(r,0,0);let g=new Cr(n);g.colorSpace=Fn,g.flipY=!1,g.anisotropy=4;let m=_=>{let y=new Wt(_,e,e,Mi,Xn);return y.magFilter=y.minFilter=xt,y.needsUpdate=!0,y};return{albedo:g,depth:m(h),glow:m(d)}}function xE(s,e){e=e||{};let t=window.MARROW_TERRAIN;if(!t||t.v!==2)return s.innerHTML=`<div class="wm-msg">The map data didn't load.</div>`,{unmount(){}};if(!document.getElementById("wm-css")){let c=document.createElement("style");c.id="wm-css",c.textContent=aE,document.head.appendChild(c)}let n=document.createElement("div");n.className="wm",s.appendChild(n);let i=document.createElement("div");i.className="wm-msg",i.textContent="Loading the map\u2026",n.appendChild(i);let r=null,o=!1,a=[],l={flyTo(c){r?r.flyTo(c):a.push(()=>r.flyTo(c))},globe(...c){r?r.globe(...c):a.push(()=>r.globe(...c))},mode(){return r?r.mode():"map"},view(){return r?r.view():e.view},renderOnce(c){r&&r.renderOnce(c)},setSpatialState(c){r?r.setSpatialState(c):a.push(()=>r.setSpatialState(c))},pause(){r?r.pause():a.push(()=>r.pause())},resume(){r?r.resume():a.push(()=>r.resume())},ready(){return!!r},unmount(){o=!0,r?r.unmount():n.remove()}};return typeof DecompressionStream=="undefined"?(i.textContent="This device is too old to open the map.",l):(qp(t).then(c=>{if(!o){i.remove();try{r=vE(n,t,c,e)}catch(u){console.error(u),n.innerHTML=`<div class="wm-msg">This device can't show the 3D map.</div>`;return}for(let u in r)u in l||(l[u]=r[u]);if(a.forEach(u=>u()),typeof e.onReady=="function")try{e.onReady(l)}catch(u){console.error(u)}}}).catch(c=>{console.error(c),i.textContent="The map data couldn't be read."}),l)}function vE(s,e,t,n){let i=navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4||navigator.deviceMemory&&navigator.deviceMemory<=4||window.matchMedia&&window.matchMedia("(max-width: 700px)").matches&&((navigator.hardwareConcurrency||4)<=6||(navigator.deviceMemory||4)<=6),r=i?1:1.35,o=new ba({antialias:!i,powerPreference:i?"default":"high-performance"});o.setPixelRatio(Math.min(window.devicePixelRatio||1,r)),o.outputColorSpace=vn,s.appendChild(o.domElement);let a=new Hi,l=new Bt(45,1,.5,9e4),c={uSunDir:{value:new A(0,1,0)},uSunCol:{value:new de},uAmbSky:{value:new de},uAmbGround:{value:new de},uMoonDir:{value:new A(0,1,0)},uMoonCol:{value:new de(0,0,0)},uFogCol:{value:new de},uHazeCol:{value:new de},uFogDensity:{value:8e-4},uTime:{value:0},uNight:{value:0}};Object.assign(c,cx());let u=xx(o,t,e,c,i);a.add(u.ocean),a.add(u.mesh);let h=(I,U,q)=>new A((I-.5)*rt,Math.max(0,q)*si,(U-.5)*rt),d=(I,U)=>u.groundY(I,U),f={uTop:{value:new de},uHorizon:c.uFogCol,uSunDir:c.uSunDir,uSunCol:c.uSunCol,uWidow:{value:new A},uEmber:{value:new A},uNight:c.uNight,uWidowVis:{value:1},uEmberVis:{value:1},uDusk:{value:0}},p=new lt(new fi(1e3,48,24),new _t({vertexShader:uE,fragmentShader:hE,uniforms:f,side:Rn,depthWrite:!1}));p.renderOrder=-1,p.frustumCulled=!1,a.add(p);let x=Cx({realm:t.realm,rn:t.rn,sink:e.sink,pins:n.pins||[]}),g=Lx(a,c,{lowPower:i,groundAt:d}),m={x:e.sink[0],y:e.sink[1],r:e.sink[2],floor:d(e.sink[0],e.sink[1])/si},_=null,y=-1,v={fog:new de,amb:new de,sun:new de,top:new de,haze:new de},R=null,b=Nx();s.addEventListener("pointerdown",()=>{Ue.sound&&b.unlock()},!0);let C=[];function E(I,U,q,we,De,ze,ut){let gt=h(I,U,u.heightAt(I,U)+60),cn=new Ke,At=new Float32Array(q*3),It=new Float32Array(q),Ht=new Float32Array(q),Pn=[];for(let jn=0;jn<q;jn++)It[jn]=jn/q,Pn.push({v:.6+Math.random()*.8,dx:(Math.random()-.5)*2,dz:(Math.random()-.5)*2}),Ht[jn]=De*(.6+Math.random()*.8);cn.setAttribute("position",new Ye(At,3)),cn.setAttribute("aAge",new Ye(It,1)),cn.setAttribute("aSize",new Ye(Ht,1));let Mt=new _t({vertexShader:pE,fragmentShader:mE,transparent:!0,depthWrite:!1,uniforms:{uCol:{value:new de(we)},uOpacity:{value:.32},uScale:{value:300}}}),Pt=new Yn(cn,Mt);Pt.frustumCulled=!1,a.add(Pt),C.push({pts:Pt,top:gt,st:Pn,life:ut,rise:ze,x:I,y:U})}e.volcanoes.forEach(([I,U,q])=>E(I,U,46,9077886,2.5+q/1200,5+q/900,14)),E(e.hotWells[0],e.hotWells[1],26,15263456,1.6,3,9);let w=new qt;a.add(w);let M={uRes:{value:new se(1,1)},uDash:{value:6}},L={road:{col:[.93,.8,.55],edge:[.25,.17,.1],w:2.2,dash:0},sea:{col:[.9,.95,1],edge:[.1,.22,.3],w:1.6,dash:1},river:{col:[.86,.95,1],edge:[.08,.2,.28],w:1.3,dash:1},water:{col:[.2,.42,.48],edge:[.12,.26,.3],w:1.3,dash:0,ww:.09,ww2:.32}};function H(){w.children.slice().forEach(U=>{w.remove(U),U.geometry.dispose(),U.material.dispose()}),(e.rivers||[]).map(([U,q])=>({name:U,type:"water",pts:q,water:!0})).concat(n.routes||[]).forEach(U=>{let q=U.water?"water":/sea/.test(U.type)?"sea":/river/.test(U.type)?"river":"road",we=L[q],De=[],ze=(dt,oe)=>h(dt,oe,0).setY(q==="road"?d(dt,oe)+.06:q==="water"?d(dt,oe)+.04:.03),ut=[...U.name].reduce((dt,oe)=>(dt*31+oe.charCodeAt(0))%997,7);for(let dt=0;dt<U.pts.length-1;dt++){let[oe,Ze]=U.pts[dt],[tt,nt]=U.pts[dt+1],Lt=Math.hypot(tt-oe,nt-Ze),Vt=Math.max(2,Math.ceil(Lt/6e-4)),ko=-(nt-Ze)/Lt,Hx=(tt-oe)/Lt;for(let lh=0;lh<Vt;lh++){let ol=lh/Vt,ch=(dt+ol)*Lt*1e3,Qp=q==="road"?.0016*Math.sin(Math.PI*ol)*(.6*Math.sin(ch*.07+ut)+.3*Math.sin(ch*.19+ut*1.7)+.1*Math.sin(ch*.47+ut*2.3)):0;De.push(ze(oe+(tt-oe)*ol+ko*Qp,Ze+(nt-Ze)*ol+Hx*Qp))}}let[gt,cn]=U.pts[U.pts.length-1];De.push(ze(gt,cn));let At=De.length,It=new Float32Array(At*6),Ht=new Float32Array(At*6),Pn=new Float32Array(At*2),Mt=new Float32Array(At*2),Pt=[],jn=0;for(let dt=0;dt<At;dt++){dt&&(jn+=De[dt].distanceTo(De[dt-1]));let oe=De[dt],Ze=dt<At-1?De[dt+1]:oe.clone().multiplyScalar(2).sub(De[dt-1]);for(let tt=0;tt<2;tt++){let nt=dt*2+tt;It.set([oe.x,oe.y,oe.z],nt*3),Ht.set([Ze.x,Ze.y,Ze.z],nt*3),Pn[nt]=tt?1:-1,Mt[nt]=jn}dt<At-1&&Pt.push(dt*2,dt*2+1,dt*2+2,dt*2+1,dt*2+3,dt*2+2)}let An=new Ke;An.setAttribute("position",new Ye(It,3)),An.setAttribute("aNext",new Ye(Ht,3)),An.setAttribute("aSide",new Ye(Pn,1)),An.setAttribute("aDist",new Ye(Mt,1)),An.setIndex(Pt);let Ji=new _t({vertexShader:dE,fragmentShader:fE,transparent:!0,depthWrite:!1,side:Un,uniforms:Object.assign({uCol:{value:new de(...we.col)},uEdge:{value:new de(...we.edge)},uWidth:{value:we.w},uDashed:{value:we.dash},uWorldW:{value:we.ww||0},uWorldW2:{value:we.ww2||0},uLen:{value:jn||1}},M,{uNight:c.uNight})}),Zt=new lt(An,Ji);Zt.frustumCulled=!1,Zt.renderOrder=U.water?1:2,Zt.userData.w=we.w,w.add(Zt)})}H();let F=document.createElement("div");F.style.cssText="position:absolute;inset:0;pointer-events:none",s.appendChild(F);let V=[],k=n.spatialState||null,B=I=>{if(!I||I.schemaVersion!==1||!I.coordinateSystem||I.coordinateSystem.id!=="marrow-frame-km-v1"||I.coordinateSystem.frameWidthKm!==Es||!Array.isArray(I.features)||!Number.isSafeInteger(I.worldTimeMs)||I.worldTimeMs<0||!Number.isSafeInteger(I.lastEventSequence)||I.lastEventSequence<0)throw new Error("The supplied spatial state does not match the map coordinate contract.");if(window.WorldSimulationSpatialState&&typeof window.WorldSimulationSpatialState.validateState=="function"&&window.WorldSimulationSpatialState.validateState(I),k&&(I.worldId!==k.worldId||I.canonRevision!==k.canonRevision))throw new Error("Spatial updates must belong to the mounted world and canon revision.");return I};k&&B(k);let J=new Map((k?k.features:[]).filter(I=>I.layer==="settlement"&&I.geometry&&I.geometry.type==="Point"&&I.validTime&&I.validTime.fromWorldTimeMs<=k.worldTimeMs&&(I.validTime.toWorldTimeMs==null||k.worldTimeMs<I.validTime.toWorldTimeMs)).map(I=>[I.id,I])),O=(n.pins||[]).map(I=>{let U=I.entityId&&J.get(I.entityId);return!U||U.provenance.sourceType!=="canon"||U.status!=="anchor-only"?I:Object.assign({},I,{x:U.geometry.coordinates[0]/Es,y:U.geometry.coordinates[1]/Es})});(e.seas||[]).forEach(([I,U,q])=>O.push({name:I,kind:"sea",x:U,y:q})),(e.labels||[]).forEach(([I,U,q])=>O.push({name:I,kind:"feature",x:U,y:q}));let $=I=>h(I.x,I.y,u.heightAt(I.x,I.y)).add(new A(0,I.kind==="region"?2.5:.15,0)),he=new qt;he.name="simulation-spatial-features",a.add(he);let me=new Map,ce={physical:8632776,settlement:15327183,infrastructure:14135674,sovereignty:12159858,deFactoControl:10324935,claim:14204275,disputed:13732722,historicalBorder:9148062,undergroundJurisdiction:10126269},Ee=I=>JSON.stringify(I);function X(I){I&&(he.remove(I),I.traverse(U=>{U.geometry&&U.geometry.dispose(),U.material&&U.material.dispose()}))}function le(I){let U=I[0]/Es,q=I[1]/Es;return h(U,q,I.length>2?I[2]:u.heightAt(U,q))}function K(I){let U=ce[I.layer]||13157306,q=new qt;q.name=I.id,q.userData.featureId=I.id,q.userData.featureLayer=I.layer,q.userData.featureName=I.name;let we=I.geometry;if(we.type==="Point"){let De=new lt(new fi(I.layer==="settlement"?.72:.48,8,6),new bn({color:U,depthTest:!0}));De.position.copy(le(we.coordinates)),q.add(De)}else(we.type==="LineString"?[we.coordinates]:we.coordinates).forEach((ze,ut)=>{let gt=[];for(let At=0;At<ze.length-1;At++){let It=ze[At],Ht=ze[At+1],Pn=we.type==="LineString"?Math.max(1,Math.min(512,Math.ceil(Math.hypot(Ht[0]-It[0],Ht[1]-It[1])/3))):1;for(let Mt=0;Mt<Pn;Mt++){let Pt=Mt/Pn;gt.push(le([It[0]+(Ht[0]-It[0])*Pt,It[1]+(Ht[1]-It[1])*Pt,It.length>2&&Ht.length>2?It[2]+(Ht[2]-It[2])*Pt:0]))}}ze.length&&gt.push(le(ze[ze.length-1]));let cn=new Sn(new Ke().setFromPoints(gt),new zt({color:U,transparent:!0,opacity:I.layer==="historicalBorder"?.55:.88,depthTest:!0}));cn.frustumCulled=!0,q.add(cn)});return q}function re(I){B(I);let U=new Map;I.features.forEach(q=>{!(q.validTime&&q.validTime.fromWorldTimeMs<=I.worldTimeMs&&(q.validTime.toWorldTimeMs==null||I.worldTimeMs<q.validTime.toWorldTimeMs))||!q.geometry||!["Point","LineString","Polygon"].includes(q.geometry.type)||q.provenance&&q.provenance.sourceType==="canon"&&q.status==="anchor-only"||U.set(q.id,q)});for(let[q,we]of me){let De=U.get(q);(!De||Ee(De)!==we.fingerprint)&&(X(we.object),me.delete(q))}U.forEach((q,we)=>{if(me.has(we))return;let De=K(q);he.add(De),me.set(we,{fingerprint:Ee(q),object:De})}),k=I}k&&re(k),O.forEach(I=>{let U;I.kind==="region"||I.kind==="sea"||I.kind==="feature"&&!I.ref?(U=document.createElement("div"),U.className="wm-rg"+(I.kind==="sea"?" sea":I.kind==="feature"?" ft":""),U.textContent=I.name):(U=document.createElement("div"),U.className="wm-mk",U.innerHTML=`<div class="ic">${lE[I.kind==="feature"?"feature":cE(I)]}</div><div class="lb"></div>`,U.querySelector(".lb").textContent=I.name,U.querySelector(".ic").addEventListener("click",we=>{we.stopPropagation(),Te(q),ee(q.w,90)})),F.appendChild(U);let q={pin:I,w:$(I),el:U,label:U.querySelector&&U.querySelector(".lb")};V.push(q)});let _e=document.createElement("div");_e.className="wm-legend",_e.style.display="none",_e.innerHTML=vx.map((I,U)=>`<div><i style="background:rgb(${Ep[U].map(q=>Math.round(Math.min(1,q)*255)).join(",")})${U>5?";background-image:repeating-linear-gradient(45deg,transparent 0 3px,rgba(0,0,0,.45) 3px 5px)":""}"></i>${I}</div>`).join("")+'<div class="note">Approximate regional control. Edges are not surveyed borders. Unassigned edge and mixed-control cells remain unassigned and unverified.</div>',s.appendChild(_e),V.forEach(I=>{if(I.pin.kind!=="region"||!I.pin.res)return;let U=I.pin.res.replace(/\(.*?\)/g,"").replace(/[—–]\s*rarely\s*[—–]/gi,"").split(/,|;| and /).map(we=>we.split(/\s+(?:which|that|used|exposed|for|from|in)\s+/i)[0].replace(/[—–]/g," ").replace(/^\s*(the|a|an)\s+/i,"").trim()).filter(we=>we&&!/^(which|that|rarely)\b/i.test(we)&&we.split(/\s+/).length<=5).slice(0,6);if(!U.length)return;let q=document.createElement("div");q.className="wm-goods",q.innerHTML=U.map(we=>`<span>${we.charAt(0).toUpperCase()+we.slice(1)}</span>`).join(""),F.appendChild(q),I.goods=q}),V.forEach(I=>{let U=I.pin.kind,q=(I.pin.type||"").toLowerCase();I.prio=U==="region"?9:U==="sea"?8:U==="place"?/capital/.test(q)?7:/city/.test(q)?6:/town|fort|port|stronghold/.test(q)?5:4:U==="relic"?3:2,I.near=U==="place"?/capital/.test(q)?2e3:/city/.test(q)?700:/town|fort|port/.test(q)?450:300:U==="relic"?220:260});let Y=new Za(l,o.domElement);Y.enableDamping=!0,Y.dampingFactor=.09,Y.screenSpacePanning=!1,Y.minDistance=.7,Y.maxDistance=1150,Y.rotateSpeed=.55,Y.zoomSpeed=1.1,Y.panSpeed=.9,Y.touches={ONE:mi.ROTATE,TWO:mi.DOLLY_PAN},Y.mouseButtons={LEFT:_i.ROTATE,MIDDLE:_i.DOLLY,RIGHT:_i.PAN};let Ae=n.view&&n.view.x!=null?n.view:{x:.5,y:.5,dist:900,az:0,polar:.62};Y.target.copy(h(Ae.x,Ae.y,0)),l.position.copy(Y.target).add(new A().setFromSphericalCoords(Math.min(Ae.dist,1150),Ae.polar,Ae.az)),Y.update();let Ce=null;function ee(I,U){let q=Y.target.clone(),we=l.position.clone().sub(Y.target),De=we.length(),ze=U||Math.min(De,140);Ce={from:q,to:new A(I.x,Math.max(0,I.y-.2),I.z),dir:we.normalize(),d0:De,d1:ze,t:0}}let fe=document.createElement("button");fe.className="wm-compass",fe.title="Face north",fe.innerHTML='<svg viewBox="0 0 40 40"><path d="M20 4l6 16h-12z" fill="#c4473c"/><path d="M20 36l-6-16h12z" fill="#e9dfcf"/><text x="20" y="13" text-anchor="middle" font-size="7" fill="#fff" font-family="system-ui" font-weight="700">N</text></svg>',s.appendChild(fe);let N=document.createElement("div");N.className="wm-time",s.appendChild(N);let be=document.createElement("div");be.className="wm-ui",be.innerHTML='<button data-a="in" aria-label="Zoom in">+</button><button data-a="out" aria-label="Zoom out">\u2212</button><button data-a="time" aria-label="Time and season">\u2600</button><button data-a="globe" aria-label="Globe">\u{1F310}</button><button data-a="list" aria-label="Places">\u2630</button><button data-a="layers" aria-label="Layers">\u25CE</button>',s.appendChild(be);let ue=document.createElement("div");if(ue.className="wm-card",ue.style.display="none",s.appendChild(ue),n.placing){let I=document.createElement("div");I.className="wm-banner",I.textContent="Tap the map where "+n.placing+" is.",s.appendChild(I)}let ye=null,Me=()=>{ye&&(ye.remove(),ye=null)},Ue={clouds:!0,labels:!0,routes:!0,borders:!1,goods:!1,sound:!0},ve={mode:"live",hour:"day",season:"summer"},P=[["dawn","Dawn"],["day","Day"],["dusk","Dusk"],["night","Night"]],S=[["spring","Spring"],["summer","Summer"],["autumn","Autumn"],["winter","Winter"]];function W(){return n.worldTime?n.worldTime():Fp()}function ne(I,U){if(U==="day")return .5;if(U==="night")return 0;let q=1312*388+I,we=U==="dawn"?.25:.75;for(let De=0;De<=200;De++){let ze=U==="dawn"?.1+De*.002:.9-De*.002;if(sh(q+ze).sun[1]>.07){we=ze;break}}return we}function ge(){if(ve.fixed!=null)return ve.fixed;if(ve.mode==="live")return W();let I=Rx[ve.season],U=xe==="sea"&&kn?kn.lon/Qe/360:0;return 1312*388+I+ne(I,ve.hour)-U}be.addEventListener("click",I=>{let U=I.target.closest("button");if(!U)return;I.stopPropagation();let q=U.dataset.a;if((q==="in"||q==="out")&&(xe==="globe"?Is(q==="in"?.6:1.7):xe==="sea"?(z=null,q==="out"&&Ge()?ri(.3):Xe(q==="in"?.7:1.4)):q==="out"&&l.position.distanceTo(Y.target)>=Y.maxDistance*.985?ri(.3):ke(q==="in"?.7:1.4)),q==="globe"&&(xe==="globe"?Uo():ri(2.6)),q==="time"){if(ye)return Me();ye=document.createElement("div"),ye.className="wm-menu";let we=(De,ze)=>`<div class="chips">${De.map(([ut,gt])=>`<button data-${ze}="${ut}" class="${ve.mode==="preview"&&ve[ze]===ut?"on":""}">${gt}</button>`).join("")}</div>`;ye.innerHTML=`<div class="h">The world</div><button data-live class="${ve.mode==="live"?"on":""}">\u25CF ${n.worldTime?"Now":"The Stillness"}</button>
        <div class="note">${ih(W())}${n.worldTime?"":". Time hasn't started yet, so the world holds still here."}</div>
        <div class="h">Preview</div><div class="note">Only a look \u2014 the world itself doesn't change.</div>${we(P,"hour")}${we(S,"season")}`,ye.addEventListener("click",De=>{let ze=De.target.closest("button");ze&&(De.stopPropagation(),ze.dataset.live!==void 0&&(ve.mode="live"),ze.dataset.hour&&(ve.mode="preview",ve.hour=ze.dataset.hour),ze.dataset.season&&(ve.mode="preview",ve.season=ze.dataset.season),U.classList.toggle("on",ve.mode==="preview"),Ve(),xe==="globe"&&Li(),Me())}),s.appendChild(ye)}if(q==="layers"){if(ye)return Me();ye=document.createElement("div"),ye.className="wm-menu";let we=(De,ze)=>`<button data-l="${De}">${Ue[De]?"\u2611":"\u2610"} ${ze}</button>`;ye.innerHTML='<div class="h">Show</div>'+we("labels","Names")+we("routes","Roads and sea lanes")+we("borders","Political regions (approx.)")+we("goods","Goods and resources")+we("clouds","Clouds and weather")+we("sound","Weather sounds")+`<div class="note" style="font-size:10.5px;opacity:.65;padding:6px 10px 2px;max-width:230px;line-height:1.3">${Ux}</div>`,ye.addEventListener("click",De=>{let ze=De.target.closest("[data-l]");ze&&(Ue[ze.dataset.l]=!Ue[ze.dataset.l],ze.dataset.l==="sound"&&b.setEnabled(Ue.sound),_e.style.display=Ue.borders&&!Ie?"":"none",Me())}),s.appendChild(ye)}if(q==="list"){if(ye)return Me();ye=document.createElement("div"),ye.className="wm-menu";let we=[["place","Places"],["relic","Relics"],["region","Regions"],["feature","Rivers and landmarks"],["other","Others"]];ye.innerHTML=we.map(([De,ze])=>{let ut=V.filter(gt=>(gt.pin.kind===De||De==="other"&&!["place","relic","region","feature","sea"].includes(gt.pin.kind))&&gt.pin.ref);return ut.length?`<div class="h">${ze}</div>`+ut.sort((gt,cn)=>gt.pin.name.localeCompare(cn.pin.name)).map(gt=>`<button data-i="${V.indexOf(gt)}">${gt.pin.name.replace(/</g,"&lt;")}</button>`).join(""):""}).join(""),ye.addEventListener("click",De=>{let ze=De.target.closest("[data-i]");if(!ze)return;let ut=V[+ze.dataset.i];Me(),xe!=="map"&&$i(ut.pin.x,ut.pin.y),Te(ut),ee(ut.w,ut.pin.kind==="region"?320:90)}),s.appendChild(ye)}}),fe.addEventListener("click",I=>{I.stopPropagation(),ie=0});let ie=null,Ie=null;function Te(I){if(Ie&&Ie.el.classList&&Ie.el.classList.remove("sel"),Ie=I,Me(),!I){ue.style.display="none",_e.style.display=Ue.borders?"":"none";return}_e.style.display="none",I.el.classList&&I.el.classList.add("sel");let U=I.pin.ref;ue.innerHTML=`<img alt="" style="display:none"><div class="b"><div class="t"></div><div class="s"></div><div class="scale" style="display:none"></div><div class="structures" style="display:none"></div><div class="wm-row">${U&&n.onOpen?"<button data-o>Open</button>":""}<button class="g" data-c>Close</button></div></div>`,ue.querySelector(".t").textContent=I.pin.name,ue.querySelector(".s").textContent=I.pin.sub||"";let q=ue.querySelector(".scale");q.textContent=I.pin.scaleSummary?"Scale \xB7 "+I.pin.scaleSummary:"",q.style.display=I.pin.scaleSummary?"":"none";let we=ue.querySelector(".structures");we.textContent=I.pin.structureSummary?"Canon structures \xB7 "+I.pin.structureSummary:"",we.style.display=I.pin.structureSummary?"":"none",ue.style.display="flex";let De=ue.querySelector("[data-o]");De&&(De.onclick=()=>n.onOpen(U)),ue.querySelector("[data-c]").onclick=()=>Te(null),U&&n.portrait&&Promise.resolve(n.portrait(U)).then(ze=>{if(ze&&Ie===I){let ut=ue.querySelector("img");ut.src=ze,ut.style.display="block"}})}let Pe=new Ha,qe=new se,ae=null;o.domElement.addEventListener("pointerdown",I=>{ae={x:I.clientX,y:I.clientY,t:performance.now(),n:(ae&&ae.n?ae.n:0)+1},Me(),Ce=null,ie=null,z=null}),o.domElement.addEventListener("pointerup",I=>{if(!ae)return;if(xe==="sea"){ae=null;return}let U=Math.hypot(I.clientX-ae.x,I.clientY-ae.y),q=performance.now()-ae.t,we=ae;if(ae=null,U>8||q>600||we.n>1)return;let De=o.domElement.getBoundingClientRect();qe.set((I.clientX-De.left)/De.width*2-1,-((I.clientY-De.top)/De.height)*2+1),Pe.setFromCamera(qe,l);let ze=u.hit(Pe.ray);if(n.placing&&ze&&n.onPlace){n.onPlace(+(ze.x/rt+.5).toFixed(4),+(ze.z/rt+.5).toFixed(4));return}Te(null)});let Q={},Fe=I=>{/^(INPUT|TEXTAREA)$/.test((document.activeElement||{}).tagName)||(Q[I.key.toLowerCase()]=!0,["arrowup","arrowdown","arrowleft","arrowright"," "].includes(I.key.toLowerCase())&&I.preventDefault())},He=I=>{Q[I.key.toLowerCase()]=!1};window.addEventListener("keydown",Fe),window.addEventListener("keyup",He);function ke(I){let U=l.position.clone().sub(Y.target),q=Math.min(Y.maxDistance,Math.max(Y.minDistance,U.length()*I));l.position.copy(Y.target).add(U.setLength(q))}let je=null;function it(){let I=s.clientWidth||1,U=s.clientHeight||1;o.setSize(I,U,!1),l.aspect=I/U,l.updateProjectionMatrix(),je&&je.resize(I,U),kt&&(kt.aspect=I/U,kt.updateProjectionMatrix())}let bt=typeof ResizeObserver!="undefined"?new ResizeObserver(it):null;bt?bt.observe(s):window.addEventListener("resize",it),je=nx(o,gE(t),O);let D=je.G,xe="map",te=0,pe=0,Re=document.createElement("div");Re.className="wm-gl",Re.innerHTML="<i></i><span>The Known Lands</span>",Re.style.display="none",s.appendChild(Re);let Le=document.createElement("div");Le.className="wm-cap",Le.style.display="none",Le.innerHTML="<b>Marrow</b><br>About as wide as Jupiter. Everything anyone knows is the marked corner \u2014 the rest is uncharted.",s.appendChild(Le);let Qe=Math.PI/180,St=Pp.map(I=>{let U=I.sea?document.createElement("div"):null;U&&(U.className="wm-gl lev",U.innerHTML="<i></i><span></span>",U.querySelector("span").textContent=I.name,U.style.display="none",s.appendChild(U));let q={def:I,el:U,dir:new A,fwd:new A,lat:0,lon:0,heading:0};return U&&U.addEventListener("click",we=>{we.stopPropagation(),We<6&&Se(q)}),q});function _n(){let I=W(),U=Fp();St.forEach(q=>{let we=wx(q.def,I,U);if(q.heading=we.heading,we.lat==null)return;q.lat=we.lat*Qe,q.lon=we.lon*Qe,Ss(q.lat,q.lon,q.dir);let De=new A(Math.cos(q.lon),0,-Math.sin(q.lon)),ze=Jg(q.lat,q.lon);q.fwd.copy(ze).multiplyScalar(Math.cos(we.heading*Qe)).addScaledVector(De,Math.sin(we.heading*Qe))}),je.setSigns(St.filter(q=>q.def.sign&&q.def.sea).map(q=>({dir:q.dir,kind:q.def.sign,fwd:q.fwd,k:q.def.signK})))}let ht=document.createElement("div");ht.className="wm-flash",s.appendChild(ht);let pn=null;function gi(I){pn&&pn.remove(),pn=document.createElement("div"),pn.className="wm-toast",pn.textContent=I,s.appendChild(pn);let U=pn;setTimeout(()=>{U.style.opacity=0,setTimeout(()=>U.remove(),450)},1800)}function il(){ht.style.transition="none",ht.style.background=c.uNight.value>.5?"#0b0e16":"#8ea3b8",ht.style.opacity=1,ht.getBoundingClientRect(),ht.style.transition="",ht.style.opacity=0}let Si=null,Zn=new zi(-rt/2,rt/2,rt/2,-rt/2,.1,200);Zn.position.set(0,60,0),Zn.up.set(0,0,-1),Zn.lookAt(0,0,0),Zn.updateMatrixWorld();function Li(){let I=(o.capabilities.maxTextureSize||4096)>=4096?2048:1024;Si||(Si=new qn(I,I,{depthBuffer:!0,generateMipmaps:!0,minFilter:on,magFilter:xt}),Si.texture.anisotropy=4);let U={},q=["uSunDir","uSunCol","uAmbSky","uAmbGround","uMoonCol","uFogCol","uHazeCol"];q.forEach(Mt=>{U[Mt]=c[Mt].value.clone()});let we=c.uFogDensity.value,De=c.uNight.value,ze=u.uniforms,ut=ze.uLava.value,gt=ze.uLights.value;c.uFogDensity.value=0;let cn=a.children.map(Mt=>Mt.visible);a.children.forEach(Mt=>{Mt.visible=Mt===u.mesh}),u.update(Zn,4),o.setRenderTarget(Si),o.setClearColor(0,1),o.clear(),o.render(a,Zn);let At=new Uint8Array(4),It=[0,0,0],Ht=0;[[.01,.01],[.5,.005],[.99,.01],[.005,.5],[.995,.5],[.01,.99],[.5,.995],[.99,.99]].forEach(([Mt,Pt])=>{o.readRenderTargetPixels(Si,Math.floor(Mt*I),Math.floor(Pt*I),1,1,At),At[2]>At[0]+10&&(It[0]+=At[0],It[1]+=At[1],It[2]+=At[2],Ht++)}),o.setRenderTarget(null),a.children.forEach((Mt,Pt)=>{Mt.visible=cn[Pt]}),q.forEach(Mt=>c[Mt].value.copy(U[Mt])),c.uFogDensity.value=we,c.uNight.value=De,ze.uLava.value=ut,ze.uLights.value=gt;let Pn=Ht?new de(It[0]/Ht/255,It[1]/Ht/255,It[2]/Ht/255):new de(.03,.1,.18);je.setBaked(Si.texture,Pn)}let Bn=document.createElement("canvas");Bn.className="wm-fade",Bn.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;opacity:0;transition:opacity .55s ease;z-index:1",s.appendChild(Bn);function Cs(I){let U=o.domElement;try{I(),Bn.width=U.width,Bn.height=U.height,Bn.getContext("2d").drawImage(U,0,0),Bn.style.transition="none",Bn.style.opacity=1,Bn.getBoundingClientRect(),Bn.style.transition="",Bn.style.opacity=0}catch{il()}}function Zi(I){F.style.display=I?"none":"",fe.style.display=I?"none":"",Le.style.display=I?"":"none",Re.style.display=I?"":"none",I?(Te(null),Me()):St.forEach(U=>{U.el&&(U.el.style.display="none")}),_e.style.display=!I&&Ue.borders&&!Ie?"":"none",Y.enabled=!I}function ri(I){if(n.placing||xe==="globe")return;if(xe==="sea"){D.lat=kn.lat,D.lon=kn.lon,D.alt=Ts*1.06,D.roll=0,D.anim=null,T.enabled=!1,z=null,Z.style.display="none",Cs(()=>o.render(nn.scene,kt)),xe="globe",te=0,Zi(!0),Ve(),Li(),I&&(D.anim={from:{lat:D.lat,lon:D.lon,alt:D.alt},to:{lat:D.lat,lon:D.lon,alt:I},t:0,dur:1.6});return}let U=Y.target,q=tx(Vf(U.x/rt+.5,U.z/rt+.5));Li(),Cs(()=>o.render(a,l)),D.lat=q.lat,D.lon=q.lon,D.alt=Math.max(Ts,l.position.distanceTo(U)/Yu),D.roll=-Y.getAzimuthalAngle(),D.anim=null,xe="globe",te=0,Zi(!0),I&&(D.anim={from:{lat:D.lat,lon:D.lon,alt:D.alt},to:{lat:D.lat,lon:D.lon,alt:I},t:0,dur:1.6})}function $i(I,U){if(xe==="map")return;if(I==null){let we=ex(Ss(D.lat,D.lon));I=Math.min(.9,Math.max(.1,we.x)),U=Math.min(.9,Math.max(.1,we.y))}xe==="sea"?(T.enabled=!1,z=null,Z.style.display="none",Cs(()=>o.render(nn.scene,kt))):xe==="globe"&&Cs(()=>je.render());let q=xe==="globe"?D.roll:0;xe="map",D.anim=null,Zi(!1),Ve(),Y.target.copy(h(I,U,0)),l.position.copy(Y.target).add(new A().setFromSphericalCoords(Y.maxDistance*.96,.05,-q)),Y.update()}function Is(I){if(!D.anim){if(I<1){let U=Ss(D.lat,D.lon),q=Lo,we=Ki,De=U.angleTo(je.C);St.forEach(ut=>{if(ut.def.sea){let gt=U.angleTo(ut.dir);gt<De&&(De=gt,q=ut.lat,we=ut.lon)}});let ze=Math.min(1,(1-I)*2.4*an(1,.05,D.alt));D.lat+=(q-D.lat)*ze,D.lon+=Gf(we-D.lon)*ze}if(D.alt=Math.min(jg,Math.max(Ts,D.alt*I)),D.alt<=Ts*1.001){let U=Ss(D.lat,D.lon),q=St.find(we=>we.def.sea&&U.angleTo(we.dir)<.012);q?Oe(q):U.angleTo(je.C)<kf*.45?$i():gi("Uncharted \u2014 nothing has been written here yet.")}}}function Uo(){xe==="globe"&&(D.anim={from:{lat:D.lat,lon:D.lon,alt:D.alt},to:{lat:Lo,lon:Ki,alt:Ts},t:0,dur:Math.min(3,1.2+Math.log(D.alt/Ts)*.3),done:()=>$i(.5,.5)})}Re.addEventListener("click",I=>{I.stopPropagation(),We<6&&Uo()});let nn=null,kn=null,kt=null,T=null,z=null,j=new de,Z=document.createElement("div");Z.className="wm-cap sea",Z.style.display="none",s.appendChild(Z),Z.addEventListener("click",I=>{I.stopPropagation();let U=kn&&n.beastRef&&n.beastRef(kn.def.name);U&&n.onOpen&&n.onOpen(U)});function G(){nn||(nn=bx(c,u.uniforms.uNoise.value,p),kt=new Bt(45,l.aspect,.01,9e4),T=new Za(kt,o.domElement),T.enableDamping=!0,T.dampingFactor=.09,T.enablePan=!1,T.rotateSpeed=.5,T.zoomSpeed=1.1,T.touches={ONE:mi.ROTATE,TWO:mi.DOLLY_ROTATE},T.enabled=!1)}function Se(I){xe==="globe"&&(D.anim={from:{lat:D.lat,lon:D.lon,alt:D.alt},to:{lat:I.lat,lon:I.lon,alt:Ts},t:0,dur:Math.min(3,1.2+Math.log(D.alt/Ts)*.3),done:()=>Oe(I)})}function Oe(I){G();let U=I.def;xe="sea",kn=I,D.anim=null,te=0,Zi(!1),F.style.display="none",fe.style.display="none",Y.enabled=!1,T.enabled=!0,Z.innerHTML="<b></b><br><span></span>"+(n.beastRef&&n.onOpen?" <u>Read more</u>":""),Z.querySelector("b").textContent=U.name,Z.querySelector("span").textContent=U.blurb,Z.style.display="",Cs(()=>je.render()),T.minDistance=U.size*.4,T.maxDistance=U.size*40,T.minPolarAngle=.05,T.maxPolarAngle=U.storm?2.4:1.52,T.target.set(0,Math.max(U.y,U.size*.12),0);let q=(220-I.heading)*Qe;z={t:0,d0:T.maxDistance*.95,d1:U.size*2.4,p0:.3,p1:U.storm?1.42:1.2,az:q},kt.position.copy(T.target).add(new A().setFromSphericalCoords(z.d0,z.p0,q)),Ve(),Lp(U,c).then(we=>{kn!==I||Mn||(Dp(we,I.heading),nn.set(we))}).catch(we=>{console.error(we),gi("This leviathan couldn't be loaded.")})}let Ge=()=>xe==="sea"?kt.position.distanceTo(T.target)>=T.maxDistance*.985:l.position.distanceTo(Y.target)>=Y.maxDistance*.985;function Xe(I){let U=kt.position.clone().sub(T.target);kt.position.copy(T.target).add(U.setLength(Math.min(T.maxDistance,Math.max(T.minDistance,U.length()*I))))}s.addEventListener("wheel",I=>{if(I.target.closest&&I.target.closest(".wm-menu,.wm-card"))return;if(xe==="globe"){I.preventDefault(),I.stopImmediatePropagation(),Is(Math.exp(I.deltaY*(I.ctrlKey?.01:.0016)));return}if(xe==="sea"){z=null,I.deltaY>0&&Ge()?++te>=3&&ri():te=0;return}let U=l.position.distanceTo(Y.target);I.deltaY>0&&U>=Y.maxDistance*.985?++te>=3&&ri():te=0},{capture:!0,passive:!1});let Je=new Map,et=0,We=0,vt=I=>I.target.closest&&I.target.closest("button,.wm-menu,.wm-card,.wm-banner"),Tt=()=>{let I=[...Je.values()];return I.length<2?0:Math.hypot(I[0].x-I[1].x,I[0].y-I[1].y)};s.addEventListener("pointerdown",I=>{vt(I)||(Je.set(I.pointerId,{x:I.clientX,y:I.clientY}),et=Tt(),We=0,xe==="globe"&&(D.anim=null))}),s.addEventListener("pointermove",I=>{let U=Je.get(I.pointerId);if(!U)return;let q=I.clientX-U.x,we=I.clientY-U.y;if(U.x=I.clientX,U.y=I.clientY,We+=Math.abs(q)+Math.abs(we),Je.size===2){let De=Tt();et&&De&&(xe==="globe"?Is(et/De):De<et*.985&&Ge()&&(pe+=et/De-1,pe>.12&&(pe=0,ri()))),et=De;return}if(xe==="globe"&&Je.size===1){let De=.85*Math.min(D.alt,1.6)/(s.clientHeight||1);D.lat=Math.max(-1.45,Math.min(1.45,D.lat+we*De)),D.lon-=q*De/Math.max(.2,Math.cos(D.lat))}});let Nt=I=>{Je.delete(I.pointerId),et=Tt()};s.addEventListener("pointerup",Nt),s.addEventListener("pointercancel",Nt),it();let Ot=ge(),wt=0;function Ve(){Ot=ge(),_n();let I=xe==="sea"&&kn?kn:null,U=I?sh(Ot,I.lat/Qe,I.lon/Qe):sh(Ot),q=Yp(U.sun),we=Yp(U.widow),De=Yp(U.ember);wt=Ot;let ze=an(-.12,.2,q.y),ut=an(.32,.02,Math.abs(q.y))*an(-.2,.05,q.y),gt=1-ze;c.uSunDir.value.copy(q),c.uSunCol.value.copy(kr([1,.5,.26],[1,.93,.8],an(0,.45,q.y)).multiplyScalar(ze*1.05)),c.uAmbSky.value.copy(kr([.07,.09,.17],[.5,.58,.72],ze)),c.uAmbGround.value.copy(kr([.04,.04,.07],[.34,.3,.3],ze));let cn=an(-.04,.08,we.y),At=an(-.04,.08,De.y),It=(1-Math.cos(2*Math.PI*U.widowPhase))/2,Ht=(1-Math.cos(2*Math.PI*U.emberPhase))/2,Pn=cn*It*gt,Mt=At*Ht*gt;c.uMoonDir.value.copy(Pn>=Mt*.4?we:De),c.uMoonCol.value.setRGB(.2*Pn+.08*Mt,.23*Pn+.03*Mt,.32*Pn+.02*Mt);let Pt=kr(kr([.04,.05,.09],[.68,.72,.78],ze).toArray(),[.86,.52,.36],ut*.85);c.uFogCol.value.copy(Pt);let jn=kr([.008,.012,.035],[.26,.42,.66],ze);if(f.uTop.value.copy(jn),f.uDusk.value=ut,c.uHazeCol.value.copy(kr(Pt.toArray(),jn.toArray(),.35)),f.uWidow.value.copy(we),f.uEmber.value.copy(De),c.uNight.value=gt,f.uWidowVis.value=cn,f.uEmberVis.value=At,I&&I.def.storm&&(c.uSunCol.value.multiplyScalar(.22),c.uAmbSky.value.lerp(new de(.3,.32,.38).multiplyScalar(.3+.7*ze),.7),c.uFogCol.value.copy(new de(.3,.32,.37).multiplyScalar(.25+.75*ze)),f.uTop.value.copy(c.uFogCol.value).multiplyScalar(.7),c.uHazeCol.value.copy(c.uFogCol.value),f.uWidowVis.value=0,f.uEmberVis.value=0,c.uMoonCol.value.multiplyScalar(.15),f.uDusk.value=0),I&&!I.def.storm){let oe=gt*.9,Ze=(tt,nt,Lt,Vt)=>{tt.r=Math.max(tt.r,nt*oe),tt.g=Math.max(tt.g,Lt*oe),tt.b=Math.max(tt.b,Vt*oe)};Ze(c.uAmbSky.value,.3,.35,.55),Ze(c.uAmbGround.value,.16,.18,.28),Ze(c.uMoonCol.value,.2,.23,.34),c.uMoonDir.value.y<.2&&c.uMoonDir.value.set(-.35,.8,.45).normalize()}j.copy(c.uAmbSky.value);let An=Ax(U.doy),Ji=yx(An),Zt=u.uniforms;Zt.uGrass.value.setRGB(...Ji.grass),Zt.uLeaf.value.setRGB(...Ji.leaf),Zt.uField0.value.setRGB(...Ji.f0),Zt.uField1.value.setRGB(...Ji.f1),Zt.uField2.value.setRGB(...Ji.f2),Zt.uSnowLine.value=An.snowLine,Zt.uLowSnow.value=An.lowSnow,Zt.uPaleSnow.value=An.paleSnow,Zt.uFlood.value=An.flood,Zt.uPackIce.value=An.packIce,Zt.uAsh.value=An.ash,Zt.uLava.value=.55+.75*gt,Zt.uLights.value=an(.35,.8,gt),(!_||Math.abs(Ot-y)>.004)&&(_=x.state(Ot),y=Ot,g.set(_)),Zt.uFloodSpill.value=An.flood*(_.flood?1:.4),v.fog.copy(c.uFogCol.value),v.amb.copy(c.uAmbSky.value),v.sun.copy(c.uSunCol.value),v.top.copy(f.uTop.value),v.haze.copy(c.uHazeCol.value);let dt=[];ve.mode==="preview"?dt.push("Preview",S.find(oe=>oe[0]===ve.season)[1],P.find(oe=>oe[0]===ve.hour)[1]):dt.push(ih(Ot)+(n.worldTime?"":" \xB7 the Stillness")),gt>.5&&cn>.5&&dt.push(It>.9?"the Widow is full":It<.1?"the Widow is dark":"the Widow is up"),gt>.5&&At>.5&&Ht>.15&&dt.push("the Ember too"),N.textContent=dt.join(" \xB7 ")}let sn=new A,mt=performance.now(),mn=0,$n=!0,Mn=!1,ji=0,Ut=0,zn=!1,Di=!1,Tn=!document.hidden,oi=!0,ln={t:0,n:0,max:r};function Fo(I){mn=0,!(!$n||zn||Di||!Tn||!oi)&&(mn=requestAnimationFrame(Fo),jp(I))}function Oo(){mn&&cancelAnimationFrame(mn),mn=0,b.suspend()}function Bo(){!$n||zn||Di||!Tn||!oi||mn||(mt=performance.now(),mn=requestAnimationFrame(Fo))}function Kp(){Tn=!document.hidden,Tn?Bo():Oo()}function Zp(I){I.preventDefault(),Di=!0,Oo()}function $p(){Di=!1,Bo()}document.addEventListener("visibilitychange",Kp);let sl=typeof IntersectionObserver!="undefined"?new IntersectionObserver(I=>{let U=I[0];U&&(oi=U.isIntersecting,oi?Bo():Oo())}):null;sl&&sl.observe(s),o.domElement.addEventListener("webglcontextlost",Zp,!1),o.domElement.addEventListener("webglcontextrestored",$p,!1);function jp(I){let U=Math.min(.1,(I-mt)/1e3);if(mt=I,c.uTime.value+=U,ln.t+=U,ln.n++,ln.t>2){let oe=ln.t/ln.n,Ze=o.getPixelRatio();oe>1/26&&Ze>.75?(o.setPixelRatio(Math.max(.75,Ze-.25)),it()):oe<1/52&&Ze<ln.max&&(o.setPixelRatio(Math.min(ln.max,Ze+.25)),it()),ln.t=0,ln.n=0}if(ji+=U,ji>1&&(ji=0,ve.mode==="live"&&n.worldTime&&(Ve(),xe==="globe"&&++Ut>=20&&(Ut=0,Li()))),xe==="sea"){if((Q["+"]||Q["="]||Q.r)&&Xe(1-U*1.5),Q["-"]||Q.f)if(Ge()){if(pe+=U,pe>.4){pe=0,ri();return}}else Xe(1+U*1.5);if(z){z.t=Math.min(1,z.t+U/2.8);let Ze=z.t<.5?4*z.t**3:1-(-2*z.t+2)**3/2,tt=Math.exp(Math.log(z.d0)+(Math.log(z.d1)-Math.log(z.d0))*Ze);kt.position.copy(T.target).add(new A().setFromSphericalCoords(tt,z.p0+(z.p1-z.p0)*Ze,z.az)),z.t>=1&&(z=null)}T.update(),kt.position.y<.02&&(kt.position.y=.02);let oe=kt.position.distanceTo(T.target);kt.near=Math.max(.004,Math.min(oe*.03,kt.position.y*.6)),kt.far=9e4,kt.updateProjectionMatrix(),c.uFogDensity.value=kn.def.storm?.014:.35/(oe+400),nn.update(U,c.uTime.value,kt,o.domElement.height),b.update(U,null,!1),kn.def.storm&&c.uAmbSky.value.copy(j).multiplyScalar(1+nn.flash*1.4),kn.def.drift&&n.worldTime&&ve.mode==="live"&&(N.textContent=ih(Ot+.025*Math.sin(c.uTime.value*.37)+.008*Math.sin(c.uTime.value*1.9))+" \xB7 the clocks drift here"),o.render(nn.scene,kt);return}if(xe==="globe"){let oe=U*1.1*Math.min(D.alt,1.4);(Q.w||Q.arrowup)&&(D.lat=Math.min(1.45,D.lat+oe)),(Q.s||Q.arrowdown)&&(D.lat=Math.max(-1.45,D.lat-oe)),(Q.d||Q.arrowright)&&(D.lon+=oe/Math.cos(D.lat)),(Q.a||Q.arrowleft)&&(D.lon-=oe/Math.cos(D.lat)),(Q["+"]||Q["="]||Q.r)&&Is(1-U*1.4),(Q["-"]||Q.f)&&Is(1+U*1.4);let Ze=Ot-Math.floor(Ot);je.update(U,Ze,Ot,Ue.clouds),b.update(U,null,!1);let tt=s.clientWidth,nt=s.clientHeight,Lt=D.alt>.045?je.project(je.C,tt,nt):null;Lt?(Re.style.display="",Re.style.transform=`translate(${Lt.x}px,${Lt.y}px)`,Re.style.opacity=an(.045,.12,D.alt)):Re.style.display="none",St.forEach(Vt=>{if(!Vt.el)return;let ko=Ue.labels&&D.alt<.7&&D.alt>.02?je.project(Vt.dir,tt,nt):null;ko?(Vt.el.style.display="",Vt.el.style.transform=`translate(${ko.x}px,${ko.y}px)`,Vt.el.style.opacity=an(.7,.35,D.alt)*an(.02,.05,D.alt)):Vt.el.style.display="none"}),Le.style.opacity=an(.12,.5,D.alt);return}let q=Y.getAzimuthalAngle(),we=(0,No.keyboardPanSpeed)(l.position.distanceTo(Y.target))*U,De=new A(-Math.sin(q),0,-Math.cos(q)),ze=new A(Math.cos(q),0,-Math.sin(q)),ut=new A;if((Q.w||Q.arrowup)&&ut.add(De),(Q.s||Q.arrowdown)&&ut.sub(De),(Q.d||Q.arrowright)&&ut.add(ze),(Q.a||Q.arrowleft)&&ut.sub(ze),ut.lengthSq()&&(ut.setLength(we),Y.target.add(ut),l.position.add(ut)),Q.q||Q.e){let oe=(Q.q?1:-1)*U*1.2,Ze=l.position.clone().sub(Y.target);Ze.applyAxisAngle(new A(0,1,0),oe),l.position.copy(Y.target).add(Ze)}if((Q["+"]||Q["="]||Q.r)&&ke(1-U*1.5),(Q["-"]||Q.f)&&(l.position.distanceTo(Y.target)>=Y.maxDistance*.985?(pe+=U,pe>.4&&(pe=0,ri())):ke(1+U*1.5)),n.placing||(Y.maxPolarAngle=1.45-1.05*an(650,1120,l.position.distanceTo(Y.target))),Ce){Ce.t=Math.min(1,Ce.t+U/1.2);let oe=Ce.t<.5?4*Ce.t**3:1-(-2*Ce.t+2)**3/2;Y.target.lerpVectors(Ce.from,Ce.to,oe),l.position.copy(Y.target).add(Ce.dir.clone().multiplyScalar(Ce.d0+(Ce.d1-Ce.d0)*oe)),Ce.t>=1&&(Ce=null)}if(ie!==null){let oe=Y.getAzimuthalAngle(),Ze=ie-oe;Ze=Math.atan2(Math.sin(Ze),Math.cos(Ze));let tt=Ze*Math.min(1,U*6),nt=l.position.clone().sub(Y.target);nt.applyAxisAngle(new A(0,1,0),tt),l.position.copy(Y.target).add(nt),Math.abs(Ze)<.002&&(ie=null)}let gt=l.position.clone(),cn=Y.target.clone();if(Y.panSpeed=.9*(0,No.panScaleForDistance)(gt.distanceTo(cn)),Y.update(),!Ce&&ie===null){let oe=l.position.clone(),Ze=Y.target.clone(),tt=(0,No.rebaseOrbitCamera)(gt.toArray(),cn.toArray(),oe.toArray(),Ze.toArray());l.position.fromArray(tt.camera),Y.target.fromArray(tt.target)}let At=rt*.56,It=Math.max(-At,Math.min(At,Y.target.x)),Ht=Math.max(-At,Math.min(At,Y.target.z));(It!==Y.target.x||Ht!==Y.target.z)&&(sn.set(It-Y.target.x,0,Ht-Y.target.z),Y.target.add(sn),l.position.add(sn));let Pn=d(Y.target.x/rt+.5,Y.target.z/rt+.5),Mt=d(l.position.x/rt+.5,l.position.z/rt+.5)+.15;l.position.y<Mt&&(l.position.y=Mt),fe.querySelector("svg").style.transform=`rotate(${Y.getAzimuthalAngle()}rad)`;let Pt=l.position.distanceTo(Y.target);Pt<rt*.24&&(kx(),u.requestMaterials());let jn=Math.max(.06,l.position.y-Mt+.15);if(l.near=Math.min(20,Math.max(.02,jn*.3)),l.far=Math.min(9e4,Math.max(3e3,Pt*45)),l.updateProjectionMatrix(),c.uFogDensity.value=.55/(Pt+600),p.position.copy(l.position),w.visible=!0,w.children.forEach(oe=>{oe.visible=oe.renderOrder===1||Ue.routes}),R=g.update(U,l,Y.target,{on:Ue.clouds,weather:x,time:c.uTime.value,pxHigh:o.domElement.height,sink:m,groundY:Mt-.15,whiteout:_?_.events.whiteout*an(.34,.22,Y.target.z/rt+.5):0,onThunder:(oe,Ze)=>b.thunder(Math.hypot(oe-l.position.x,Ze-l.position.z,Math.max(0,l.position.y)/wp))}),b.update(U,R,Ue.clouds&&xe==="map"),R){let oe=R.overcast*.85,Ze=nt=>nt.r*.3+nt.g*.55+nt.b*.15,tt=(nt,Lt)=>{let Vt=Ze(nt);return nt.r+=(Vt-nt.r)*Lt,nt.g+=(Vt-nt.g)*Lt,nt.b+=(Vt-nt.b)*Lt,nt};if(c.uSunCol.value.copy(v.sun).multiplyScalar(1-.55*oe),c.uAmbSky.value.copy(v.amb).multiplyScalar(1-.12*oe).addScalar(R.flash*.25),c.uFogCol.value.copy(tt(v.fog.clone(),oe*.7)).multiplyScalar(1-.18*oe),f.uTop.value.copy(tt(v.top.clone(),oe*.8)).lerp(c.uFogCol.value,oe*.6),c.uHazeCol.value.copy(tt(v.haze.clone(),oe*.7)),R.fogIn>.01){let nt=new de().copy(v.amb).multiplyScalar(.9).add(new de().copy(v.sun).multiplyScalar(.45));nt.lerp(new de(.86,.89,.94).multiplyScalar(.35+.65*Math.min(1,Ze(v.sun)*1.4+.2)),Math.min(1,R.white)),c.uFogCol.value.lerp(nt,R.fogIn*.85),c.uHazeCol.value.lerp(nt,R.fogIn*.85),f.uTop.value.lerp(nt,R.fogIn),c.uFogDensity.value+=(.9-c.uFogDensity.value)*R.fogIn}}else c.uSunCol.value.copy(v.sun),c.uAmbSky.value.copy(v.amb),c.uFogCol.value.copy(v.fog),f.uTop.value.copy(v.top),c.uHazeCol.value.copy(v.haze);C.forEach(oe=>{let Ze=oe.pts.geometry.attributes.position,tt=oe.pts.geometry.attributes.aAge;for(let nt=0;nt<tt.count;nt++){let Lt=tt.array[nt]+U/oe.life;Lt>=1&&(Lt-=1),tt.array[nt]=Lt;let Vt=oe.st[nt];Ze.array[nt*3]=oe.top.x+Vt.dx*(.4+Lt*4)+Lt*9,Ze.array[nt*3+1]=oe.top.y+Lt*oe.rise*Vt.v,Ze.array[nt*3+2]=oe.top.z+Vt.dz*(.4+Lt*4)+Lt*3.5}Ze.needsUpdate=!0,tt.needsUpdate=!0,oe.pts.material.uniforms.uScale.value=o.domElement.height*.9,oe.pts.visible=Ue.clouds}),M.uRes.value.set(o.domElement.width,o.domElement.height),M.uDash.value=Math.max(.6,Pt*.022),w.children.forEach(oe=>{oe.material.uniforms.uWidth.value=oe.userData.w*o.getPixelRatio()*(.8+.4*an(600,60,Pt))}),u.uniforms.uBorders.value+=((Ue.borders?1:0)-u.uniforms.uBorders.value)*Math.min(1,U*5),u.update(l),zr&&(zr.drv.begin(),zr.mind.update(U,{night:c.uNight.value>.5},zr.drv.P),zr.drv.end(U,c.uTime.value)),o.render(a,l);let An=s.clientWidth,Ji=s.clientHeight,Zt=[],dt=[];V.forEach(oe=>{sn.copy(oe.w).project(l);let Ze=sn.z>1||sn.x<-1.3||sn.x>1.3||sn.y<-1.3||sn.y>1.3;if(oe.goods&&(oe.goods.style.display="none"),Ze){oe.el.style.display="none";return}oe.el.style.display="",oe.sx=(sn.x*.5+.5)*An,oe.sy=(-sn.y*.5+.5)*Ji;let tt=oe.pin.kind;if(oe.isText=tt==="region"||tt==="sea"||tt==="feature"&&!oe.pin.ref,oe.isText)oe.want=Ue.labels?tt==="region"?an(150,330,Pt):tt==="sea"?an(140,300,Pt):an(700,420,Pt)*an(30,90,Pt):0,oe.el.style.transform=`translate(${oe.sx}px,${oe.sy}px) translate(-50%,-50%)`;else{oe.el.style.transform=`translate(${oe.sx}px,${oe.sy}px)`;let nt=l.position.distanceTo(oe.w);oe.want=Ue.labels&&(oe===Ie||nt<oe.near)?1:0,oe.el.style.opacity=tt==="feature"?an(800,500,Pt):1}dt.push(oe)}),dt.sort((oe,Ze)=>(Ze===Ie)-(oe===Ie)||Ze.prio-oe.prio),dt.forEach(oe=>{let Ze=oe.want;if(Ze>.05){let tt=oe.pin.name.length*(oe.isText?oe.pin.kind==="region"?13:8:7)+(oe.isText?0:18),nt=oe.isText?22:16,Lt=oe.isText?[oe.sx-tt/2,oe.sy-nt/2,oe.sx+tt/2,oe.sy+nt/2]:[oe.sx-12,oe.sy-12,oe.sx+tt,oe.sy+6];Zt.some(Vt=>Lt[0]<Vt[2]&&Lt[2]>Vt[0]&&Lt[1]<Vt[3]&&Lt[3]>Vt[1])?Ze=oe===Ie?Ze:0:Zt.push(Lt)}if(oe.isText?oe.el.style.opacity=Ze:oe.label&&(oe.label.style.opacity=Ze),oe.goods&&Ue.goods&&oe.pin.kind==="region"){let tt=an(90,200,Pt);tt>.02&&(oe.goods.style.display="",oe.goods.style.opacity=tt,oe.goods.style.transform=`translate(${oe.sx}px,${oe.sy+16}px)`)}})}Ve(),n.view&&n.view.globe&&!n.placing&&(ri(),Object.assign(D,n.view.globe),ht.style.opacity=0,Bn.style.opacity=0),Bo();let rl=!1,ah=0;function kx(){rl||Date.now()<ah||(rl=!0,zx())}function zx(){if(window.MARROW_TERRAIN_HD)return U();let I=document.createElement("script");I.src="map/terrain-hd.js",I.onload=U,I.onerror=()=>{rl=!1,ah=Date.now()+5e3},document.head.appendChild(I);function U(){!$n||!window.MARROW_TERRAIN_HD||qp(window.MARROW_TERRAIN_HD).then(q=>{$n&&(u.setData(q),xe==="globe"&&Li(),V.forEach(we=>{we.w=$(we.pin)}),H())}).catch(()=>{rl=!1,ah=Date.now()+5e3})}}let Ps=Pp.find(I=>I.mapX!=null),zr=null,Jp=Ps?setTimeout(()=>{!$n||Mn||Lp(Ps,c).then(I=>{if(!$n||Mn)return;Dp(I,Ps.heading);let U=h(Ps.mapX,Ps.mapY,0);I.position.set(U.x,Ps.y,U.z),a.add(I),zr={g:I,mind:Qu(Ps),drv:eh(I,Ps)}}).catch(()=>{})},900):0;return{flyTo(I){let U=V.find(q=>q.pin.name===I);U&&(xe!=="map"&&$i(U.pin.x,U.pin.y),Te(U),ee(U.w,90))},globe(I,U,q){xe!=="globe"&&ri(),D.anim=null,I&&(D.alt=I),U!=null&&(D.lat=U),q!=null&&(D.lon=q)},mode(){return xe},view(){if(xe==="globe")return{globe:{lat:D.lat,lon:D.lon,alt:D.alt}};let I=Y.target;return{x:I.x/rt+.5,y:I.z/rt+.5,dist:l.position.distanceTo(I),az:Y.getAzimuthalAngle(),polar:Y.getPolarAngle()}},renderOnce(I){let U=typeof I=="number"?Math.min(.1,I)*1e3:16;mt=performance.now()-U,jp(performance.now()),typeof I=="number"&&(ln.t=0,ln.n=0)},setMoment(I){ve.fixed=I,Ve()},setPreview(I,U){ve.mode=I?"preview":"live",I&&(ve.hour=I),U&&(ve.season=U),Ve(),xe==="globe"&&Li()},look(I,U,q,we,De){Y.target.copy(h(I,U,u.heightAt(I,U))),l.position.copy(Y.target).add(new A().setFromSphericalCoords(q,we==null?.7:we,De||0)),Y.update()},debug(I){u.uniforms.uDebug.value=I},sea(I){let U=St.find(q=>q.def.name===I&&q.def.sea);return U&&Oe(U),!!U},seaView(I,U,q){z=null,kt.position.copy(T.target).add(new A().setFromSphericalCoords(I,U,q)),T.update()},seaReady(){return!!(nn&&nn.beast)},seaAct(I){return nn&&nn.mind&&nn.mind.act(I),nn&&nn.mind?nn.mind.now():null},_inner(){return{scene:a,routes:w,renderer:o,camera:l,seaW:nn,seaCam:kt,seaCtl:T,THREE:bs,globe:je,levs:St,wxSound:b,sky2:g,weather:x,wst:()=>_,wxNow:()=>R}},setLayer(I,U){Ue[I]=U,_e.style.display=Ue.borders&&!Ie?"":"none",I==="borders"&&(u.uniforms.uBorders.value=U?1:0)},setSpatialState(I){re(I)},stats(){return{routes:w.children.length,spatialFeatures:me.size,rverts:w.children.reduce((I,U)=>I+U.geometry.attributes.position.count,0),tiles:u.mesh.geometry.instanceCount,stream:u.stream?{...u.stream}:null,calls:o.info.render.calls,tris:o.info.render.triangles}},pause(){zn=!0,Oo()},resume(){zn=!1,Bo()},unmount(){$n=!1,Mn=!0,Oo();try{g.dispose(),b.dispose()}catch{}Jp&&clearTimeout(Jp),bt?bt.disconnect():window.removeEventListener("resize",it),sl&&sl.disconnect(),document.removeEventListener("visibilitychange",Kp),o.domElement.removeEventListener("webglcontextlost",Zp,!1),o.domElement.removeEventListener("webglcontextrestored",$p,!1),window.removeEventListener("keydown",Fe),window.removeEventListener("keyup",He),Y.dispose(),je.dispose(),u.dispose(),nn&&(T.dispose(),nn.dispose()),Si&&Si.dispose(),a.traverse(I=>{I.geometry&&I.geometry.dispose(),I.material&&(Object.values(I.material.uniforms||{}).forEach(U=>U&&U.value&&U.value.isTexture&&U.value.dispose()),I.material.map&&I.material.map.dispose(),I.material.dispose())}),o.dispose();try{o.forceContextLoss()}catch{}s.remove()}}}return Yx(yE);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
