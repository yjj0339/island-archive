(()=>{var Mh="160";var Op=0,xu=1,zp=2;var ef=1,bh=2,Ki=3,ys=0,Ln=1,vn=2;var ki=0,Sr=1,Gn=2,Mu=3,bu=4,Fp=5,Ds=100,Hp=101,Vp=102,Su=103,wu=104,Gp=200,Wp=201,qp=202,Xp=203,Uc=204,Bc=205,Yp=206,$p=207,Kp=208,Zp=209,Jp=210,Qp=211,jp=212,t0=213,e0=214,n0=0,i0=1,s0=2,wa=3,r0=4,o0=5,a0=6,l0=7,nf=0,c0=1,h0=2,Ni=0,u0=1,d0=2,f0=3,p0=4,m0=5,g0=6;var sf=300,Ar=301,Rr=302,Oc=303,zc=304,el=306,Fc=1e3,Hn=1001,Hc=1002,Qe=1003,Eu=1004;var nc=1005;var ci=1006,y0=1007;var ji=1008;var gs=1009,_0=1010,v0=1011,Sh=1012,rf=1013,fs=1014,ps=1015,Xn=1016,of=1017,af=1018,Ns=1020,x0=1021,bi=1023,M0=1024,b0=1025,Us=1026,Cr=1027,S0=1028,lf=1029,w0=1030,cf=1031,hf=1033,ic=33776,sc=33777,rc=33778,oc=33779,Tu=35840,Au=35841,Ru=35842,Cu=35843,uf=36196,Pu=37492,Lu=37496,Iu=37808,Du=37809,ku=37810,Nu=37811,Uu=37812,Bu=37813,Ou=37814,zu=37815,Fu=37816,Hu=37817,Vu=37818,Gu=37819,Wu=37820,qu=37821,ac=36492,Xu=36494,Yu=36495,E0=36283,$u=36284,Ku=36285,Zu=36286;var Ea=2300,Ta=2301,lc=2302,Ju=2400,Qu=2401,ju=2402;var df=3e3,Bs=3001,T0=3200,A0=3201,ff=0,R0=1,Vn="",De="srgb",hi="srgb-linear",wh="display-p3",nl="display-p3-linear",Aa="linear",ze="srgb",Ra="rec709",Ca="p3";var tr=7680;var td=519,C0=512,P0=513,L0=514,pf=515,I0=516,D0=517,k0=518,N0=519,Vc=35044,Fr=35048;var ed="300 es",Gc=1035,Ji=2e3,Pa=2001,_s=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nd=1234567,wr=Math.PI/180,yo=180/Math.PI;function Qi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function Fn(i,t,e){return Math.max(t,Math.min(e,i))}function Eh(i,t){return(i%t+t)%t}function U0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function B0(i,t,e){return i!==t?(e-i)/(t-i):0}function po(i,t,e){return(1-e)*i+e*t}function O0(i,t,e,n){return po(i,t,1-Math.exp(-e*n))}function z0(i,t=1){return t-Math.abs(Eh(i,t*2)-t)}function F0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function H0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function V0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function G0(i,t){return i+Math.random()*(t-i)}function W0(i){return i*(.5-Math.random())}function q0(i){i!==void 0&&(nd=i);let t=nd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function X0(i){return i*wr}function Y0(i){return i*yo}function Wc(i){return(i&i-1)===0&&i!==0}function $0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function La(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function K0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Di(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Re(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var mf={DEG2RAD:wr,RAD2DEG:yo,generateUUID:Qi,clamp:Fn,euclideanModulo:Eh,mapLinear:U0,inverseLerp:B0,lerp:po,damp:O0,pingpong:z0,smoothstep:F0,smootherstep:H0,randInt:V0,randFloat:G0,randFloatSpread:W0,seededRandom:q0,degToRad:X0,radToDeg:Y0,isPowerOfTwo:Wc,ceilPowerOfTwo:$0,floorPowerOfTwo:La,setQuaternionFromProperEuler:K0,normalize:Re,denormalize:Di},Tt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},le=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],y=s[0],g=s[3],m=s[6],v=s[1],_=s[4],x=s[7],b=s[2],S=s[5],w=s[8];return r[0]=o*y+a*v+l*b,r[3]=o*g+a*_+l*S,r[6]=o*m+a*x+l*w,r[1]=c*y+h*v+u*b,r[4]=c*g+h*_+u*S,r[7]=c*m+h*x+u*w,r[2]=d*y+f*v+p*b,r[5]=d*g+f*_+p*S,r[8]=d*m+f*x+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(cc.makeScale(t,e)),this}rotate(t){return this.premultiply(cc.makeRotation(-t)),this}translate(t,e){return this.premultiply(cc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cc=new le;function gf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Z0(){let i=Ia("canvas");return i.style.display="block",i}var id={};function mo(i){i in id||(id[i]=!0,console.warn(i))}var sd=new le().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),rd=new le().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),qo={[hi]:{transfer:Aa,primaries:Ra,toReference:i=>i,fromReference:i=>i},[De]:{transfer:ze,primaries:Ra,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[nl]:{transfer:Aa,primaries:Ca,toReference:i=>i.applyMatrix3(rd),fromReference:i=>i.applyMatrix3(sd)},[wh]:{transfer:ze,primaries:Ca,toReference:i=>i.convertSRGBToLinear().applyMatrix3(rd),fromReference:i=>i.applyMatrix3(sd).convertLinearToSRGB()}},J0=new Set([hi,nl]),Ce={enabled:!0,_workingColorSpace:hi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!J0.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=qo[t].toReference,s=qo[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return qo[i].primaries},getTransfer:function(i){return i===Vn?Aa:qo[i].transfer}};function Er(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var er,Da=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{er===void 0&&(er=Ia("canvas")),er.width=t.width,er.height=t.height;let n=er.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=er}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ia("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Er(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Er(e[n]/255)*255):e[n]=Er(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Q0=0,ka=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Qi(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(uc(s[o].image)):r.push(uc(s[o]))}else r=uc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function uc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Da.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var j0=0,ui=class i extends _s{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=ci,o=ji,a=bi,l=gs,c=i.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Qi(),this.name="",this.source=new ka(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(mo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Bs?De:Vn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fc:t.x=t.x-Math.floor(t.x);break;case Hn:t.x=t.x<0?0:1;break;case Hc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fc:t.y=t.y-Math.floor(t.y);break;case Hn:t.y=t.y<0?0:1;break;case Hc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return mo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===De?Bs:df}set encoding(t){mo("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Bs?De:Vn}};ui.DEFAULT_IMAGE=null;ui.DEFAULT_MAPPING=sf;ui.DEFAULT_ANISOTROPY=1;var Ve=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,x=(f+1)/2,b=(m+1)/2,S=(h+d)/4,w=(u+y)/4,B=(p+g)/4;return _>x&&_>b?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=w/n):x>b?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=S/s,r=B/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=w/r,s=B/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-y)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qc=class extends _s{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(mo("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Bs?De:Vn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new ui(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ka(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends qc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Na=class extends ui{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xc=class extends ui{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ui=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=y;return}if(u!==y||l!==d||c!==f||h!==p){let g=1-a,m=l*d+c*f+h*p+u*y,v=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let b=Math.sqrt(_),S=Math.atan2(b,m*v);g=Math.sin(g*S)/b,a=Math.sin(a*S)/b}let x=a*v;if(l=l*g+d*x,c=c*g+f*x,h=h*g+p*x,u=u*g+y*x,g===1-a){let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-a*f,t[e+2]=c*p+h*f+a*d-l*u,t[e+3]=h*p-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(od.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(od.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dc.copy(this).projectOnVector(t),this.sub(dc)}reflect(t){return this.sub(dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dc=new L,od=new Ui,ts=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vi):vi.fromBufferAttribute(r,o),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xo.copy(n.boundingBox)),Xo.applyMatrix4(t.matrixWorld),this.union(Xo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(io),Yo.subVectors(this.max,io),nr.subVectors(t.a,io),ir.subVectors(t.b,io),sr.subVectors(t.c,io),ls.subVectors(ir,nr),cs.subVectors(sr,ir),Rs.subVectors(nr,sr);let e=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Rs.z,Rs.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Rs.z,0,-Rs.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Rs.y,Rs.x,0];return!fc(e,nr,ir,sr,Yo)||(e=[1,0,0,0,1,0,0,0,1],!fc(e,nr,ir,sr,Yo))?!1:($o.crossVectors(ls,cs),e=[$o.x,$o.y,$o.z],fc(e,nr,ir,sr,Yo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Wi=[new L,new L,new L,new L,new L,new L,new L,new L],vi=new L,Xo=new ts,nr=new L,ir=new L,sr=new L,ls=new L,cs=new L,Rs=new L,io=new L,Yo=new L,$o=new L,Cs=new L;function fc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Cs.fromArray(i,r);let a=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),l=t.dot(Cs),c=e.dot(Cs),h=n.dot(Cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var tm=new ts,so=new L,pc=new L,es=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;so.subVectors(t,this.center);let e=so.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(so,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(so.copy(t.center).add(pc)),this.expandByPoint(so.copy(t.center).sub(pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},qi=new L,mc=new L,Ko=new L,hs=new L,gc=new L,Zo=new L,yc=new L,_o=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qi.copy(this.origin).addScaledVector(this.direction,e),qi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){mc.copy(t).add(e).multiplyScalar(.5),Ko.copy(e).sub(t).normalize(),hs.copy(this.origin).sub(mc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ko),a=hs.dot(this.direction),l=-hs.dot(Ko),c=hs.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(mc).addScaledVector(Ko,d),f}intersectSphere(t,e){qi.subVectors(t.center,this.origin);let n=qi.dot(this.direction),s=qi.dot(qi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,qi)!==null}intersectTriangle(t,e,n,s,r){gc.subVectors(e,t),Zo.subVectors(n,t),yc.crossVectors(gc,Zo);let o=this.direction.dot(yc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hs.subVectors(this.origin,t);let l=a*this.direction.dot(Zo.crossVectors(hs,Zo));if(l<0)return null;let c=a*this.direction.dot(gc.cross(hs));if(c<0||l+c>o)return null;let h=-a*hs.dot(yc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,d,f,p,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,y,g)}set(t,e,n,s,r,o,a,l,c,h,u,d,f,p,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/rr.setFromMatrixColumn(t,0).length(),r=1/rr.setFromMatrixColumn(t,1).length(),o=1/rr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,y=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,y=c*u;e[0]=d+y*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,y=c*u;e[0]=d-y*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,y=a*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,p=a*l,y=a*c;e[0]=l*h,e[4]=y-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-y*u}else if(t.order==="XZY"){let d=o*l,f=o*c,p=a*l,y=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(em,t,nm)}lookAt(t,e,n){let s=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),us.crossVectors(n,Qn),us.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),us.crossVectors(n,Qn)),us.normalize(),Jo.crossVectors(Qn,us),s[0]=us.x,s[4]=Jo.x,s[8]=Qn.x,s[1]=us.y,s[5]=Jo.y,s[9]=Qn.y,s[2]=us.z,s[6]=Jo.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],y=n[6],g=n[10],m=n[14],v=n[3],_=n[7],x=n[11],b=n[15],S=s[0],w=s[4],B=s[8],M=s[12],A=s[1],X=s[5],j=s[9],z=s[13],I=s[2],H=s[6],Q=s[10],st=s[14],U=s[3],O=s[7],et=s[11],rt=s[15];return r[0]=o*S+a*A+l*I+c*U,r[4]=o*w+a*X+l*H+c*O,r[8]=o*B+a*j+l*Q+c*et,r[12]=o*M+a*z+l*st+c*rt,r[1]=h*S+u*A+d*I+f*U,r[5]=h*w+u*X+d*H+f*O,r[9]=h*B+u*j+d*Q+f*et,r[13]=h*M+u*z+d*st+f*rt,r[2]=p*S+y*A+g*I+m*U,r[6]=p*w+y*X+g*H+m*O,r[10]=p*B+y*j+g*Q+m*et,r[14]=p*M+y*z+g*st+m*rt,r[3]=v*S+_*A+x*I+b*U,r[7]=v*w+_*X+x*H+b*O,r[11]=v*B+_*j+x*Q+b*et,r[15]=v*M+_*z+x*st+b*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],y=t[7],g=t[11],m=t[15];return p*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*f-n*l*f)+y*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+g*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+m*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],y=t[13],g=t[14],m=t[15],v=u*g*c-y*d*c+y*l*f-a*g*f-u*l*m+a*d*m,_=p*d*c-h*g*c-p*l*f+o*g*f+h*l*m-o*d*m,x=h*y*c-p*u*c+p*a*f-o*y*f-h*a*m+o*u*m,b=p*u*l-h*y*l-p*a*d+o*y*d+h*a*g-o*u*g,S=e*v+n*_+s*x+r*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return t[0]=v*w,t[1]=(y*d*r-u*g*r-y*s*f+n*g*f+u*s*m-n*d*m)*w,t[2]=(a*g*r-y*l*r+y*s*c-n*g*c-a*s*m+n*l*m)*w,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*f-n*l*f)*w,t[4]=_*w,t[5]=(h*g*r-p*d*r+p*s*f-e*g*f-h*s*m+e*d*m)*w,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*w,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*w,t[8]=x*w,t[9]=(p*u*r-h*y*r-p*n*f+e*y*f+h*n*m-e*u*m)*w,t[10]=(o*y*r-p*a*r+p*n*c-e*y*c-o*n*m+e*a*m)*w,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*w,t[12]=b*w,t[13]=(h*y*s-p*u*s+p*n*d-e*y*d-h*n*g+e*u*g)*w,t[14]=(p*a*s-o*y*s-p*n*l+e*y*l+o*n*g-e*a*g)*w,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,y=o*h,g=o*u,m=a*u,v=l*c,_=l*h,x=l*u,b=n.x,S=n.y,w=n.z;return s[0]=(1-(y+m))*b,s[1]=(f+x)*b,s[2]=(p-_)*b,s[3]=0,s[4]=(f-x)*S,s[5]=(1-(d+m))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(p+_)*w,s[9]=(g-v)*w,s[10]=(1-(d+y))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=rr.set(s[0],s[1],s[2]).length(),o=rr.set(s[4],s[5],s[6]).length(),a=rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],xi.copy(this);let c=1/r,h=1/o,u=1/a;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,e.setFromRotationMatrix(xi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ji){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,p;if(a===Ji)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Pa)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ji){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,f=(n+s)*h,p,y;if(a===Ji)p=(o+r)*u,y=-2*u;else if(a===Pa)p=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},rr=new L,xi=new ge,em=new L(0,0,0),nm=new L(1,1,1),us=new L,Jo=new L,Qn=new L,ad=new ge,ld=new Ui,Pr=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Fn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Fn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Fn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ad.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ad,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ld.setFromEuler(this),this.setFromQuaternion(ld,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pr.DEFAULT_ORDER="XYZ";var Ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},im=0,cd=new L,or=new Ui,Xi=new ge,Qo=new L,ro=new L,sm=new L,rm=new Ui,hd=new L(1,0,0),ud=new L(0,1,0),dd=new L(0,0,1),om={type:"added"},am={type:"removed"},Mn=class i extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Pr,n=new Ui,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new le}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.multiply(or),this}rotateOnWorldAxis(t,e){return or.setFromAxisAngle(t,e),this.quaternion.premultiply(or),this}rotateX(t){return this.rotateOnAxis(hd,t)}rotateY(t){return this.rotateOnAxis(ud,t)}rotateZ(t){return this.rotateOnAxis(dd,t)}translateOnAxis(t,e){return cd.copy(t).applyQuaternion(this.quaternion),this.position.add(cd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hd,t)}translateY(t){return this.translateOnAxis(ud,t)}translateZ(t){return this.translateOnAxis(dd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qo.copy(t):Qo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(ro,Qo,this.up):Xi.lookAt(Qo,ro,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),or.setFromRotationMatrix(Xi),this.quaternion.premultiply(or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(om)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(am)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,t,sm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,rm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Mn.DEFAULT_UP=new L(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mi=new L,Yi=new L,_c=new L,$i=new L,ar=new L,lr=new L,fd=new L,vc=new L,xc=new L,Mc=new L,jo=!1,ms=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Mi.subVectors(t,e),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Mi.subVectors(s,e),Yi.subVectors(n,e),_c.subVectors(t,e);let o=Mi.dot(Mi),a=Mi.dot(Yi),l=Mi.dot(_c),c=Yi.dot(Yi),h=Yi.dot(_c),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getUV(t,e,n,s,r,o,a,l){return jo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),jo=!0),this.getInterpolation(t,e,n,s,r,o,a,l)}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$i.x),l.addScaledVector(o,$i.y),l.addScaledVector(a,$i.z),l)}static isFrontFacing(t,e,n,s){return Mi.subVectors(n,e),Yi.subVectors(t,e),Mi.cross(Yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),Mi.cross(Yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return jo===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),jo=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ar.subVectors(s,n),lr.subVectors(r,n),vc.subVectors(t,n);let l=ar.dot(vc),c=lr.dot(vc);if(l<=0&&c<=0)return e.copy(n);xc.subVectors(t,s);let h=ar.dot(xc),u=lr.dot(xc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ar,o);Mc.subVectors(t,r);let f=ar.dot(Mc),p=lr.dot(Mc);if(p>=0&&f<=p)return e.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(lr,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return fd.subVectors(r,s),a=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(fd,a);let m=1/(g+y+d);return o=y*m,a=d*m,e.copy(n).addScaledVector(ar,o).addScaledVector(lr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},ta={h:0,s:0,l:0};function bc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ce.workingColorSpace){if(t=Eh(t,1),e=Fn(e,0,1),n=Fn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=bc(o,r,t+1/3),this.g=bc(o,r,t),this.b=bc(o,r,t-1/3)}return Ce.toWorkingColorSpace(this,s),this}setStyle(t,e=De){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let n=yf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Er(t.r),this.g=Er(t.g),this.b=Er(t.b),this}copyLinearToSRGB(t){return this.r=hc(t.r),this.g=hc(t.g),this.b=hc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return Ce.fromWorkingColorSpace(Pn.copy(this),t),Math.round(Fn(Pn.r*255,0,255))*65536+Math.round(Fn(Pn.g*255,0,255))*256+Math.round(Fn(Pn.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.fromWorkingColorSpace(Pn.copy(this),e);let n=Pn.r,s=Pn.g,r=Pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.fromWorkingColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=De){Ce.fromWorkingColorSpace(Pn.copy(this),t);let e=Pn.r,n=Pn.g,s=Pn.b;return t!==De?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ds),this.setHSL(ds.h+t,ds.s+e,ds.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ds),t.getHSL(ta);let n=po(ds.h,ta.h,e),s=po(ds.s,ta.s,e),r=po(ds.l,ta.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new pt;pt.NAMES=yf;var lm=0,Bi=class extends _s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=Sr,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Bc,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=wa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Sr&&(n.blending=this.blending),this.side!==ys&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Uc&&(n.blendSrc=this.blendSrc),this.blendDst!==Bc&&(n.blendDst=this.blendDst),this.blendEquation!==Ds&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wa&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==td&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Si=class extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=nf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var cn=new L,ea=new Tt,$e=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ps,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ea.fromBufferAttribute(this,e),ea.applyMatrix3(t),this.setXY(e,ea.x,ea.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Di(e,this.array)),e}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Di(e,this.array)),e}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Di(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Di(e,this.array)),e}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),s=Re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),s=Re(s,this.array),r=Re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vc&&(t.usage=this.usage),t}};var Ba=class extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Lr=class extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}};var cm=0,li=new ge,Sc=new Mn,cr=new L,jn=new ts,oo=new ts,yn=new L,ke=class i extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gf(t)?Lr:Ba)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,e,n){return li.makeTranslation(t,e,n),this.applyMatrix4(li),this}scale(t,e,n){return li.makeScale(t,e,n),this.applyMatrix4(li),this}lookAt(t){return Sc.lookAt(t),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Kt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];oo.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(jn.min,oo.min),jn.expandByPoint(yn),yn.addVectors(jn.max,oo.max),jn.expandByPoint(yn)):(jn.expandByPoint(oo.min),jn.expandByPoint(oo.max))}jn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(yn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)yn.fromBufferAttribute(a,c),l&&(cr.fromBufferAttribute(t,c),yn.add(cr)),s=Math.max(s,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let A=0;A<a;A++)c[A]=new L,h[A]=new L;let u=new L,d=new L,f=new L,p=new Tt,y=new Tt,g=new Tt,m=new L,v=new L;function _(A,X,j){u.fromArray(s,A*3),d.fromArray(s,X*3),f.fromArray(s,j*3),p.fromArray(o,A*2),y.fromArray(o,X*2),g.fromArray(o,j*2),d.sub(u),f.sub(u),y.sub(p),g.sub(p);let z=1/(y.x*g.y-g.x*y.y);isFinite(z)&&(m.copy(d).multiplyScalar(g.y).addScaledVector(f,-y.y).multiplyScalar(z),v.copy(f).multiplyScalar(y.x).addScaledVector(d,-g.x).multiplyScalar(z),c[A].add(m),c[X].add(m),c[j].add(m),h[A].add(v),h[X].add(v),h[j].add(v))}let x=this.groups;x.length===0&&(x=[{start:0,count:n.length}]);for(let A=0,X=x.length;A<X;++A){let j=x[A],z=j.start,I=j.count;for(let H=z,Q=z+I;H<Q;H+=3)_(n[H+0],n[H+1],n[H+2])}let b=new L,S=new L,w=new L,B=new L;function M(A){w.fromArray(r,A*3),B.copy(w);let X=c[A];b.copy(X),b.sub(w.multiplyScalar(w.dot(X))).normalize(),S.crossVectors(B,X);let z=S.dot(h[A])<0?-1:1;l[A*4]=b.x,l[A*4+1]=b.y,l[A*4+2]=b.z,l[A*4+3]=z}for(let A=0,X=x.length;A<X;++A){let j=x[A],z=j.start,I=j.count;for(let H=z,Q=z+I;H<Q;H+=3)M(n[H+0]),M(n[H+1]),M(n[H+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),y=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yn.fromBufferAttribute(t,e),yn.normalize(),t.setXYZ(e,yn.x,yn.y,yn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new $e(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pd=new ge,Ps=new _o,na=new es,md=new L,hr=new L,ur=new L,dr=new L,wc=new L,ia=new L,sa=new Tt,ra=new Tt,oa=new Tt,gd=new L,yd=new L,_d=new L,aa=new L,la=new L,Lt=class extends Mn{constructor(t=new ke,e=new Si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ia.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(wc.fromBufferAttribute(u,t),o?ia.addScaledVector(wc,h):ia.addScaledVector(wc.sub(e),h))}e.add(ia)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(r),Ps.copy(t.ray).recast(t.near),!(na.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(na,md)===null||Ps.origin.distanceToSquared(md)>(t.far-t.near)**2))&&(pd.copy(r).invert(),Ps.copy(t.ray).applyMatrix4(pd),!(n.boundingBox!==null&&Ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ps)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=o[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let x=v,b=_;x<b;x+=3){let S=a.getX(x),w=a.getX(x+1),B=a.getX(x+2);s=ca(this,m,t,n,c,h,u,S,w,B),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let v=a.getX(g),_=a.getX(g+1),x=a.getX(g+2);s=ca(this,o,t,n,c,h,u,v,_,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=d.length;p<y;p++){let g=d[p],m=o[g.materialIndex],v=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let x=v,b=_;x<b;x+=3){let S=x,w=x+1,B=x+2;s=ca(this,m,t,n,c,h,u,S,w,B),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let v=g,_=g+1,x=g+2;s=ca(this,o,t,n,c,h,u,v,_,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function hm(i,t,e,n,s,r,o,a){let l;if(t.side===Ln?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ys,a),l===null)return null;la.copy(a),la.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(la);return c<e.near||c>e.far?null:{distance:c,point:la.clone(),object:i}}function ca(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,hr),i.getVertexPosition(l,ur),i.getVertexPosition(c,dr);let h=hm(i,t,e,n,hr,ur,dr,aa);if(h){s&&(sa.fromBufferAttribute(s,a),ra.fromBufferAttribute(s,l),oa.fromBufferAttribute(s,c),h.uv=ms.getInterpolation(aa,hr,ur,dr,sa,ra,oa,new Tt)),r&&(sa.fromBufferAttribute(r,a),ra.fromBufferAttribute(r,l),oa.fromBufferAttribute(r,c),h.uv1=ms.getInterpolation(aa,hr,ur,dr,sa,ra,oa,new Tt),h.uv2=h.uv1),o&&(gd.fromBufferAttribute(o,a),yd.fromBufferAttribute(o,l),_d.fromBufferAttribute(o,c),h.normal=ms.getInterpolation(aa,hr,ur,dr,gd,yd,_d,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new L,materialIndex:0};ms.getNormal(hr,ur,dr,u.normal),h.face=u}return h}var Ge=class i extends ke{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function p(y,g,m,v,_,x,b,S,w,B,M){let A=x/w,X=b/B,j=x/2,z=b/2,I=S/2,H=w+1,Q=B+1,st=0,U=0,O=new L;for(let et=0;et<Q;et++){let rt=et*X-z;for(let ot=0;ot<H;ot++){let W=ot*A-j;O[y]=W*v,O[g]=rt*_,O[m]=I,c.push(O.x,O.y,O.z),O[y]=0,O[g]=0,O[m]=S>0?1:-1,h.push(O.x,O.y,O.z),u.push(ot/w),u.push(1-et/B),st+=1}}for(let et=0;et<B;et++)for(let rt=0;rt<w;rt++){let ot=d+rt+H*et,W=d+rt+H*(et+1),it=d+(rt+1)+H*(et+1),ct=d+(rt+1)+H*et;l.push(ot,W,ct),l.push(W,it,ct),U+=6}a.addGroup(f,U,M),f+=U,d+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ir(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function zn(i){let t={};for(let e=0;e<i.length;e++){let n=Ir(i[e]);for(let s in n)t[s]=n[s]}return t}function um(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function _f(i){return i.getRenderTarget()===null?i.outputColorSpace:Ce.workingColorSpace}var Hr={clone:Ir,merge:zn},dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dm,this.fragmentShader=fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ir(t.uniforms),this.uniformsGroups=um(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Oa=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Ji}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_n=class extends Oa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fr=-90,pr=1,Yc=class extends Mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(fr,pr,t,e);s.layers=this.layers,this.add(s);let r=new _n(fr,pr,t,e);r.layers=this.layers,this.add(r);let o=new _n(fr,pr,t,e);o.layers=this.layers,this.add(o);let a=new _n(fr,pr,t,e);a.layers=this.layers,this.add(a);let l=new _n(fr,pr,t,e);l.layers=this.layers,this.add(l);let c=new _n(fr,pr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ji)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},za=class extends ui{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ar,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$c=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(mo("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Bs?De:Vn),this.texture=new za(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ci}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ge(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:Ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:ki});r.uniforms.tEquirect.value=e;let o=new Lt(s,r),a=e.minFilter;return e.minFilter===ji&&(e.minFilter=ci),new Yc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ec=new L,pm=new L,mm=new le,Zi=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ec.subVectors(n,e).cross(pm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ec),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||mm.getNormalMatrix(t),s=this.coplanarPoint(Ec).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ls=new es,ha=new L,vo=class{constructor(t=new Zi,e=new Zi,n=new Zi,s=new Zi,r=new Zi,o=new Zi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ji){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],p=s[9],y=s[10],g=s[11],m=s[12],v=s[13],_=s[14],x=s[15];if(n[0].setComponents(l-r,d-c,g-f,x-m).normalize(),n[1].setComponents(l+r,d+c,g+f,x+m).normalize(),n[2].setComponents(l+o,d+h,g+p,x+v).normalize(),n[3].setComponents(l-o,d-h,g-p,x-v).normalize(),n[4].setComponents(l-a,d-u,g-y,x-_).normalize(),e===Ji)n[5].setComponents(l+a,d+u,g+y,x+_).normalize();else if(e===Pa)n[5].setComponents(a,u,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(t){return Ls.center.set(0,0,0),Ls.radius=.7071067811865476,Ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ha.x=s.normal.x>0?t.max.x:t.min.x,ha.y=s.normal.y>0?t.max.y:t.min.y,ha.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ha)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function vf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gm(i,t){let e=t.isWebGL2,n=new WeakMap;function s(c,h){let u=c.array,d=c.usage,f=u.byteLength,p=i.createBuffer();i.bindBuffer(h,p),i.bufferData(h,u,d),c.onUploadCallback();let y;if(u instanceof Float32Array)y=i.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)y=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)y=i.SHORT;else if(u instanceof Uint32Array)y=i.UNSIGNED_INT;else if(u instanceof Int32Array)y=i.INT;else if(u instanceof Int8Array)y=i.BYTE;else if(u instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:y,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,p=h.updateRanges;if(i.bindBuffer(u,c),f.count===-1&&p.length===0&&i.bufferSubData(u,0,d),p.length!==0){for(let y=0,g=p.length;y<g;y++){let m=p[y];e?i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}f.count!==-1&&(e?i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(i.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var Os=class i extends ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let v=m*d-o;for(let _=0;_<c;_++){let x=_*u-r;p.push(x,-v,0),y.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let _=v+c*m,x=v+c*(m+1),b=v+1+c*(m+1),S=v+1+c*m;f.push(_,x,S),f.push(x,b,S)}this.setIndex(f),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(y,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ym=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_m=`#ifdef USE_ALPHAHASH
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
#endif`,vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mm=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sm=`#ifdef USE_AOMAP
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
#endif`,wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Em=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pm=`#ifdef USE_IRIDESCENCE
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
#endif`,Lm=`#ifdef USE_BUMPMAP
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Fm=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Hm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",$m=`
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
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Km=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sg=`#ifdef USE_GRADIENTMAP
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
}`,rg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cg=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,hg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mg=`PhysicalMaterial material;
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
#endif`,gg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,yg=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,_g=`#if defined( RE_IndirectDiffuse )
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
#endif`,vg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Sg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,wg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ag=`#if defined( USE_POINTS_UV )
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
#endif`,Rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Ig=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Dg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zg=`#ifdef USE_NORMALMAP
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
#endif`,Fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,t1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,n1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,i1=`#ifdef USE_SKINNING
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
#endif`,s1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r1=`#ifdef USE_SKINNING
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
#endif`,o1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,l1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c1=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,h1=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,u1=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,g1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y1=`uniform sampler2D t2D;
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b1=`#include <common>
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
}`,S1=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,w1=`#define DISTANCE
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
}`,E1=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,T1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,A1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R1=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,C1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,P1=`#include <common>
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
}`,L1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,I1=`#define LAMBERT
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
}`,D1=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,k1=`#define MATCAP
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
}`,N1=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,U1=`#define NORMAL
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
}`,B1=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,O1=`#define PHONG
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
}`,z1=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,F1=`#define STANDARD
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
}`,H1=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,V1=`#define TOON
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
}`,G1=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,W1=`uniform float size;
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
}`,q1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,X1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Y1=`uniform vec3 color;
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
}`,$1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,K1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Qt={alphahash_fragment:ym,alphahash_pars_fragment:_m,alphamap_fragment:vm,alphamap_pars_fragment:xm,alphatest_fragment:Mm,alphatest_pars_fragment:bm,aomap_fragment:Sm,aomap_pars_fragment:wm,batching_pars_vertex:Em,batching_vertex:Tm,begin_vertex:Am,beginnormal_vertex:Rm,bsdfs:Cm,iridescence_fragment:Pm,bumpmap_pars_fragment:Lm,clipping_planes_fragment:Im,clipping_planes_pars_fragment:Dm,clipping_planes_pars_vertex:km,clipping_planes_vertex:Nm,color_fragment:Um,color_pars_fragment:Bm,color_pars_vertex:Om,color_vertex:zm,common:Fm,cube_uv_reflection_fragment:Hm,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Gm,displacementmap_vertex:Wm,emissivemap_fragment:qm,emissivemap_pars_fragment:Xm,colorspace_fragment:Ym,colorspace_pars_fragment:$m,envmap_fragment:Km,envmap_common_pars_fragment:Zm,envmap_pars_fragment:Jm,envmap_pars_vertex:Qm,envmap_physical_pars_fragment:hg,envmap_vertex:jm,fog_vertex:tg,fog_pars_vertex:eg,fog_fragment:ng,fog_pars_fragment:ig,gradientmap_pars_fragment:sg,lightmap_fragment:rg,lightmap_pars_fragment:og,lights_lambert_fragment:ag,lights_lambert_pars_fragment:lg,lights_pars_begin:cg,lights_toon_fragment:ug,lights_toon_pars_fragment:dg,lights_phong_fragment:fg,lights_phong_pars_fragment:pg,lights_physical_fragment:mg,lights_physical_pars_fragment:gg,lights_fragment_begin:yg,lights_fragment_maps:_g,lights_fragment_end:vg,logdepthbuf_fragment:xg,logdepthbuf_pars_fragment:Mg,logdepthbuf_pars_vertex:bg,logdepthbuf_vertex:Sg,map_fragment:wg,map_pars_fragment:Eg,map_particle_fragment:Tg,map_particle_pars_fragment:Ag,metalnessmap_fragment:Rg,metalnessmap_pars_fragment:Cg,morphcolor_vertex:Pg,morphnormal_vertex:Lg,morphtarget_pars_vertex:Ig,morphtarget_vertex:Dg,normal_fragment_begin:kg,normal_fragment_maps:Ng,normal_pars_fragment:Ug,normal_pars_vertex:Bg,normal_vertex:Og,normalmap_pars_fragment:zg,clearcoat_normal_fragment_begin:Fg,clearcoat_normal_fragment_maps:Hg,clearcoat_pars_fragment:Vg,iridescence_pars_fragment:Gg,opaque_fragment:Wg,packing:qg,premultiplied_alpha_fragment:Xg,project_vertex:Yg,dithering_fragment:$g,dithering_pars_fragment:Kg,roughnessmap_fragment:Zg,roughnessmap_pars_fragment:Jg,shadowmap_pars_fragment:Qg,shadowmap_pars_vertex:jg,shadowmap_vertex:t1,shadowmask_pars_fragment:e1,skinbase_vertex:n1,skinning_pars_vertex:i1,skinning_vertex:s1,skinnormal_vertex:r1,specularmap_fragment:o1,specularmap_pars_fragment:a1,tonemapping_fragment:l1,tonemapping_pars_fragment:c1,transmission_fragment:h1,transmission_pars_fragment:u1,uv_pars_fragment:d1,uv_pars_vertex:f1,uv_vertex:p1,worldpos_vertex:m1,background_vert:g1,background_frag:y1,backgroundCube_vert:_1,backgroundCube_frag:v1,cube_vert:x1,cube_frag:M1,depth_vert:b1,depth_frag:S1,distanceRGBA_vert:w1,distanceRGBA_frag:E1,equirect_vert:T1,equirect_frag:A1,linedashed_vert:R1,linedashed_frag:C1,meshbasic_vert:P1,meshbasic_frag:L1,meshlambert_vert:I1,meshlambert_frag:D1,meshmatcap_vert:k1,meshmatcap_frag:N1,meshnormal_vert:U1,meshnormal_frag:B1,meshphong_vert:O1,meshphong_frag:z1,meshphysical_vert:F1,meshphysical_frag:H1,meshtoon_vert:V1,meshtoon_frag:G1,points_vert:W1,points_frag:q1,shadow_vert:X1,shadow_frag:Y1,sprite_vert:$1,sprite_frag:K1},ft={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Ii={basic:{uniforms:zn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:zn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new pt(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:zn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:zn([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:zn([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new pt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:zn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:zn([ft.points,ft.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:zn([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:zn([ft.common,ft.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:zn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:zn([ft.sprite,ft.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:zn([ft.common,ft.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:zn([ft.lights,ft.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Ii.physical={uniforms:zn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var ua={r:0,b:0,g:0};function Z1(i,t,e,n,s,r,o){let a=new pt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(g,m){let v=!1,_=m.isScene===!0?m.background:null;_&&_.isTexture&&(_=(m.backgroundBlurriness>0?e:t).get(_)),_===null?y(a,l):_&&_.isColor&&(y(_,1),v=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?n.buffers.color.setClear(0,0,0,1,o):x==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),_&&(_.isCubeTexture||_.mapping===el)?(h===void 0&&(h=new Lt(new Ge(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:Ir(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=Ce.getTransfer(_.colorSpace)!==ze,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Lt(new Os(2,2),new Fe({name:"BackgroundMaterial",uniforms:Ir(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Ce.getTransfer(_.colorSpace)!==ze,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function y(g,m){g.getRGB(ua,_f(i)),n.buffers.color.setClear(ua.r,ua.g,ua.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(g,m=1){a.set(g),l=m,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,y(a,l)},render:p}}function J1(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=g(null),c=l,h=!1;function u(I,H,Q,st,U){let O=!1;if(o){let et=y(st,Q,H);c!==et&&(c=et,f(c.object)),O=m(I,st,Q,U),O&&v(I,st,Q,U)}else{let et=H.wireframe===!0;(c.geometry!==st.id||c.program!==Q.id||c.wireframe!==et)&&(c.geometry=st.id,c.program=Q.id,c.wireframe=et,O=!0)}U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(O||h)&&(h=!1,B(I,H,Q,st),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function f(I){return n.isWebGL2?i.bindVertexArray(I):r.bindVertexArrayOES(I)}function p(I){return n.isWebGL2?i.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function y(I,H,Q){let st=Q.wireframe===!0,U=a[I.id];U===void 0&&(U={},a[I.id]=U);let O=U[H.id];O===void 0&&(O={},U[H.id]=O);let et=O[st];return et===void 0&&(et=g(d()),O[st]=et),et}function g(I){let H=[],Q=[],st=[];for(let U=0;U<s;U++)H[U]=0,Q[U]=0,st[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:Q,attributeDivisors:st,object:I,attributes:{},index:null}}function m(I,H,Q,st){let U=c.attributes,O=H.attributes,et=0,rt=Q.getAttributes();for(let ot in rt)if(rt[ot].location>=0){let it=U[ot],ct=O[ot];if(ct===void 0&&(ot==="instanceMatrix"&&I.instanceMatrix&&(ct=I.instanceMatrix),ot==="instanceColor"&&I.instanceColor&&(ct=I.instanceColor)),it===void 0||it.attribute!==ct||ct&&it.data!==ct.data)return!0;et++}return c.attributesNum!==et||c.index!==st}function v(I,H,Q,st){let U={},O=H.attributes,et=0,rt=Q.getAttributes();for(let ot in rt)if(rt[ot].location>=0){let it=O[ot];it===void 0&&(ot==="instanceMatrix"&&I.instanceMatrix&&(it=I.instanceMatrix),ot==="instanceColor"&&I.instanceColor&&(it=I.instanceColor));let ct={};ct.attribute=it,it&&it.data&&(ct.data=it.data),U[ot]=ct,et++}c.attributes=U,c.attributesNum=et,c.index=st}function _(){let I=c.newAttributes;for(let H=0,Q=I.length;H<Q;H++)I[H]=0}function x(I){b(I,0)}function b(I,H){let Q=c.newAttributes,st=c.enabledAttributes,U=c.attributeDivisors;Q[I]=1,st[I]===0&&(i.enableVertexAttribArray(I),st[I]=1),U[I]!==H&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,H),U[I]=H)}function S(){let I=c.newAttributes,H=c.enabledAttributes;for(let Q=0,st=H.length;Q<st;Q++)H[Q]!==I[Q]&&(i.disableVertexAttribArray(Q),H[Q]=0)}function w(I,H,Q,st,U,O,et){et===!0?i.vertexAttribIPointer(I,H,Q,U,O):i.vertexAttribPointer(I,H,Q,st,U,O)}function B(I,H,Q,st){if(n.isWebGL2===!1&&(I.isInstancedMesh||st.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let U=st.attributes,O=Q.getAttributes(),et=H.defaultAttributeValues;for(let rt in O){let ot=O[rt];if(ot.location>=0){let W=U[rt];if(W===void 0&&(rt==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),rt==="instanceColor"&&I.instanceColor&&(W=I.instanceColor)),W!==void 0){let it=W.normalized,ct=W.itemSize,vt=e.get(W);if(vt===void 0)continue;let mt=vt.buffer,Et=vt.type,It=vt.bytesPerElement,kt=n.isWebGL2===!0&&(Et===i.INT||Et===i.UNSIGNED_INT||W.gpuType===rf);if(W.isInterleavedBufferAttribute){let te=W.data,$=te.stride,sn=W.offset;if(te.isInstancedInterleavedBuffer){for(let Ut=0;Ut<ot.locationSize;Ut++)b(ot.location+Ut,te.meshPerAttribute);I.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Ut=0;Ut<ot.locationSize;Ut++)x(ot.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let Ut=0;Ut<ot.locationSize;Ut++)w(ot.location+Ut,ct/ot.locationSize,Et,it,$*It,(sn+ct/ot.locationSize*Ut)*It,kt)}else{if(W.isInstancedBufferAttribute){for(let te=0;te<ot.locationSize;te++)b(ot.location+te,W.meshPerAttribute);I.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let te=0;te<ot.locationSize;te++)x(ot.location+te);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let te=0;te<ot.locationSize;te++)w(ot.location+te,ct/ot.locationSize,Et,it,ct*It,ct/ot.locationSize*te*It,kt)}}else if(et!==void 0){let it=et[rt];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(ot.location,it);break;case 3:i.vertexAttrib3fv(ot.location,it);break;case 4:i.vertexAttrib4fv(ot.location,it);break;default:i.vertexAttrib1fv(ot.location,it)}}}}S()}function M(){j();for(let I in a){let H=a[I];for(let Q in H){let st=H[Q];for(let U in st)p(st[U].object),delete st[U];delete H[Q]}delete a[I]}}function A(I){if(a[I.id]===void 0)return;let H=a[I.id];for(let Q in H){let st=H[Q];for(let U in st)p(st[U].object),delete st[U];delete H[Q]}delete a[I.id]}function X(I){for(let H in a){let Q=a[H];if(Q[I.id]===void 0)continue;let st=Q[I.id];for(let U in st)p(st[U].object),delete st[U];delete Q[I.id]}}function j(){z(),h=!0,c!==l&&(c=l,f(c.object))}function z(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:j,resetDefaultState:z,dispose:M,releaseStatesOfGeometry:A,releaseStatesOfProgram:X,initAttributes:_,enableAttribute:x,disableUnusedAttributes:S}}function Q1(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,p;if(s)f=i,p="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),p="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[p](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<d;p++)this.render(h[p],u[p]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let p=0;for(let y=0;y<d;y++)p+=u[y];e.update(p,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function j1(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,x=o||t.has("OES_texture_float"),b=_&&x,S=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:y,maxVertexUniforms:g,maxVaryings:m,maxFragmentUniforms:v,vertexTextures:_,floatFragmentTextures:x,floatVertexTextures:b,maxSamples:S}}function ty(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Zi,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,_=v*4,x=m.clippingState||null;l.value=x,x=h(p,d,_,f);for(let b=0;b!==_;++b)x[b]=e[b];m.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let y=u!==null?u.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=f+y*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,x=f;_!==y;++_,x+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function ey(i){let t=new WeakMap;function e(o,a){return a===Oc?o.mapping=Ar:a===zc&&(o.mapping=Rr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Oc||a===zc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new $c(l.height/2);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Dr=class extends Oa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mr=4,vd=[.125,.215,.35,.446,.526,.582],ks=20,Tc=new Dr,xd=new pt,Ac=null,Rc=0,Cc=0,Is=(1+Math.sqrt(5))/2,mr=1/Is,Md=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,Is,mr),new L(0,Is,-mr),new L(mr,0,Is),new L(-mr,0,Is),new L(Is,mr,0),new L(-Is,mr,0)],kr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ac=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ac,Rc,Cc),t.scissorTest=!1,da(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ar||t.mapping===Rr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ac=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ci,minFilter:ci,generateMipmaps:!1,type:Xn,format:bi,colorSpace:hi,depthBuffer:!1},s=bd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ny(r)),this._blurMaterial=iy(r,t,e)}return s}_compileMaterial(t){let e=new Lt(this._lodPlanes[0],t);this._renderer.compile(e,Tc)}_sceneToCubeUV(t,e,n,s){let a=new _n(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(xd),h.toneMapping=Ni,h.autoClear=!1;let f=new Si({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1}),p=new Lt(new Ge,f),y=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,y=!0):(f.color.copy(xd),y=!0);for(let m=0;m<6;m++){let v=m%3;v===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):v===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));let _=this._cubeSize;da(s,v*_,m>2?_:0,_,_),h.setRenderTarget(s),y&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ar||t.mapping===Rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;da(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Tc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Md[(s-1)%Md.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Lt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ks-1),y=r/p,g=isFinite(r)?1+Math.floor(h*y):ks;g>ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ks}`);let m=[],v=0;for(let w=0;w<ks;++w){let B=w/y,M=Math.exp(-B*B/2);m.push(M),w===0?v+=M:w<g&&(v+=2*M)}for(let w=0;w<m.length;w++)m[w]=m[w]/v;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-n;let x=this._sizeLods[s],b=3*x*(s>_-Mr?s-_+Mr:0),S=4*(this._cubeSize-x);da(e,b,S,3*x,2*x),l.setRenderTarget(e),l.render(u,Tc)}};function ny(i){let t=[],e=[],n=[],s=i,r=i-Mr+1+vd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Mr?l=vd[o-i+Mr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,y=3,g=2,m=1,v=new Float32Array(y*p*f),_=new Float32Array(g*p*f),x=new Float32Array(m*p*f);for(let S=0;S<f;S++){let w=S%3*2/3-1,B=S>2?0:-1,M=[w,B,0,w+2/3,B,0,w+2/3,B+1,0,w,B,0,w+2/3,B+1,0,w,B+1,0];v.set(M,y*p*S),_.set(d,g*p*S);let A=[S,S,S,S,S,S];x.set(A,m*p*S)}let b=new ke;b.setAttribute("position",new $e(v,y)),b.setAttribute("uv",new $e(_,g)),b.setAttribute("faceIndex",new $e(x,m)),t.push(b),s>Mr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function bd(i,t,e){let n=new xn(i,t,e);return n.texture.mapping=el,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function da(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function iy(i,t,e){let n=new Float32Array(ks),s=new L(0,1,0);return new Fe({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Th(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Sd(){return new Fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Th(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function wd(){return new Fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Th(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Th(){return`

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
	`}function sy(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Oc||l===zc,h=l===Ar||l===Rr;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new kr(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new kr(i));let d=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ry(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function oy(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let y=d.morphAttributes[p];for(let g=0,m=y.length;g<m;g++)t.remove(y[g])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let p in f){let y=f[p];for(let g=0,m=y.length;g<m;g++)t.update(y[g],i.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,p=u.attributes.position,y=0;if(f!==null){let v=f.array;y=f.version;for(let _=0,x=v.length;_<x;_+=3){let b=v[_+0],S=v[_+1],w=v[_+2];d.push(b,S,S,w,w,b)}}else if(p!==void 0){let v=p.array;y=p.version;for(let _=0,x=v.length/3-1;_<x;_+=3){let b=_+0,S=_+1,w=_+2;d.push(b,S,S,w,w,b)}}else return;let g=new(gf(d)?Lr:Ba)(d,1);g.version=y;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ay(i,t,e,n){let s=n.isWebGL2,r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,p){i.drawElements(r,p,a,f*l),e.update(p,r,1)}function u(f,p,y){if(y===0)return;let g,m;if(s)g=i,m="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[m](r,p,a,f*l,y),e.update(p,r,y)}function d(f,p,y){if(y===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<y;m++)this.render(f[m]/l,p[m]);else{g.multiDrawElementsWEBGL(r,p,0,a,f,0,y);let m=0;for(let v=0;v<y;v++)m+=p[v];e.update(m,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function ly(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cy(i,t){return i[0]-t[0]}function hy(i,t){return Math.abs(t[1])-Math.abs(i[1])}function uy(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new Ve,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,p=f!==void 0?f.length:0,y=r.get(h);if(y===void 0||y.count!==p){let I=function(){j.dispose(),r.delete(h),h.removeEventListener("dispose",I)};y!==void 0&&y.texture.dispose();let v=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,x=h.morphAttributes.color!==void 0,b=h.morphAttributes.position||[],S=h.morphAttributes.normal||[],w=h.morphAttributes.color||[],B=0;v===!0&&(B=1),_===!0&&(B=2),x===!0&&(B=3);let M=h.attributes.position.count*B,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let X=new Float32Array(M*A*4*p),j=new Na(X,M,A,p);j.type=ps,j.needsUpdate=!0;let z=B*4;for(let H=0;H<p;H++){let Q=b[H],st=S[H],U=w[H],O=M*A*4*H;for(let et=0;et<Q.count;et++){let rt=et*z;v===!0&&(o.fromBufferAttribute(Q,et),X[O+rt+0]=o.x,X[O+rt+1]=o.y,X[O+rt+2]=o.z,X[O+rt+3]=0),_===!0&&(o.fromBufferAttribute(st,et),X[O+rt+4]=o.x,X[O+rt+5]=o.y,X[O+rt+6]=o.z,X[O+rt+7]=0),x===!0&&(o.fromBufferAttribute(U,et),X[O+rt+8]=o.x,X[O+rt+9]=o.y,X[O+rt+10]=o.z,X[O+rt+11]=U.itemSize===4?o.w:1)}}y={count:p,texture:j,size:new Tt(M,A)},r.set(h,y),h.addEventListener("dispose",I)}let g=0;for(let v=0;v<d.length;v++)g+=d[v];let m=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",m),u.getUniforms().setValue(i,"morphTargetInfluences",d),u.getUniforms().setValue(i,"morphTargetsTexture",y.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",y.size)}else{let f=d===void 0?0:d.length,p=n[h.id];if(p===void 0||p.length!==f){p=[];for(let _=0;_<f;_++)p[_]=[_,0];n[h.id]=p}for(let _=0;_<f;_++){let x=p[_];x[0]=_,x[1]=d[_]}p.sort(hy);for(let _=0;_<8;_++)_<f&&p[_][1]?(a[_][0]=p[_][0],a[_][1]=p[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(cy);let y=h.morphAttributes.position,g=h.morphAttributes.normal,m=0;for(let _=0;_<8;_++){let x=a[_],b=x[0],S=x[1];b!==Number.MAX_SAFE_INTEGER&&S?(y&&h.getAttribute("morphTarget"+_)!==y[b]&&h.setAttribute("morphTarget"+_,y[b]),g&&h.getAttribute("morphNormal"+_)!==g[b]&&h.setAttribute("morphNormal"+_,g[b]),s[_]=S,m+=S):(y&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),g&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let v=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",v),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:l}}function dy(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Fa=class extends ui{constructor(t,e,n,s,r,o,a,l,c,h){if(h=h!==void 0?h:Us,h!==Us&&h!==Cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Us&&(n=fs),n===void 0&&h===Cr&&(n=Ns),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Qe,this.minFilter=l!==void 0?l:Qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},xf=new ui,Mf=new Fa(1,1);Mf.compareFunction=pf;var bf=new Na,Sf=new Xc,wf=new za,Ed=[],Td=[],Ad=new Float32Array(16),Rd=new Float32Array(9),Cd=new Float32Array(4);function Vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ed[s];if(r===void 0&&(r=new Float32Array(s),Ed[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function dn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function il(i,t){let e=Td[t];e===void 0&&(e=new Int32Array(t),Td[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function fy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2fv(this.addr,t),fn(e,t)}}function my(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;i.uniform3fv(this.addr,t),fn(e,t)}}function gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4fv(this.addr,t),fn(e,t)}}function yy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,n))return;Cd.set(n),i.uniformMatrix2fv(this.addr,!1,Cd),fn(e,n)}}function _y(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,n))return;Rd.set(n),i.uniformMatrix3fv(this.addr,!1,Rd),fn(e,n)}}function vy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(dn(e,n))return;Ad.set(n),i.uniformMatrix4fv(this.addr,!1,Ad),fn(e,n)}}function xy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function My(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2iv(this.addr,t),fn(e,t)}}function by(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3iv(this.addr,t),fn(e,t)}}function Sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4iv(this.addr,t),fn(e,t)}}function wy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ey(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2uiv(this.addr,t),fn(e,t)}}function Ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3uiv(this.addr,t),fn(e,t)}}function Ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4uiv(this.addr,t),fn(e,t)}}function Ry(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Mf:xf;e.setTexture2D(t||r,s)}function Cy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Sf,s)}function Py(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||wf,s)}function Ly(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bf,s)}function Iy(i){switch(i){case 5126:return fy;case 35664:return py;case 35665:return my;case 35666:return gy;case 35674:return yy;case 35675:return _y;case 35676:return vy;case 5124:case 35670:return xy;case 35667:case 35671:return My;case 35668:case 35672:return by;case 35669:case 35673:return Sy;case 5125:return wy;case 36294:return Ey;case 36295:return Ty;case 36296:return Ay;case 35678:case 36198:case 36298:case 36306:case 35682:return Ry;case 35679:case 36299:case 36307:return Cy;case 35680:case 36300:case 36308:case 36293:return Py;case 36289:case 36303:case 36311:case 36292:return Ly}}function Dy(i,t){i.uniform1fv(this.addr,t)}function ky(i,t){let e=Vr(t,this.size,2);i.uniform2fv(this.addr,e)}function Ny(i,t){let e=Vr(t,this.size,3);i.uniform3fv(this.addr,e)}function Uy(i,t){let e=Vr(t,this.size,4);i.uniform4fv(this.addr,e)}function By(i,t){let e=Vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Oy(i,t){let e=Vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function zy(i,t){let e=Vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Fy(i,t){i.uniform1iv(this.addr,t)}function Hy(i,t){i.uniform2iv(this.addr,t)}function Vy(i,t){i.uniform3iv(this.addr,t)}function Gy(i,t){i.uniform4iv(this.addr,t)}function Wy(i,t){i.uniform1uiv(this.addr,t)}function qy(i,t){i.uniform2uiv(this.addr,t)}function Xy(i,t){i.uniform3uiv(this.addr,t)}function Yy(i,t){i.uniform4uiv(this.addr,t)}function $y(i,t,e){let n=this.cache,s=t.length,r=il(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||xf,r[o])}function Ky(i,t,e){let n=this.cache,s=t.length,r=il(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Sf,r[o])}function Zy(i,t,e){let n=this.cache,s=t.length,r=il(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||wf,r[o])}function Jy(i,t,e){let n=this.cache,s=t.length,r=il(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||bf,r[o])}function Qy(i){switch(i){case 5126:return Dy;case 35664:return ky;case 35665:return Ny;case 35666:return Uy;case 35674:return By;case 35675:return Oy;case 35676:return zy;case 5124:case 35670:return Fy;case 35667:case 35671:return Hy;case 35668:case 35672:return Vy;case 35669:case 35673:return Gy;case 5125:return Wy;case 36294:return qy;case 36295:return Xy;case 36296:return Yy;case 35678:case 36198:case 36298:case 36306:case 35682:return $y;case 35679:case 36299:case 36307:return Ky;case 35680:case 36300:case 36308:case 36293:return Zy;case 36289:case 36303:case 36311:case 36292:return Jy}}var Kc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Iy(e.type)}},Zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qy(e.type)}},Jc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Pc=/(\w+)(\])?(\[|\.)?/g;function Pd(i,t){i.seq.push(t),i.map[t.id]=t}function jy(i,t,e){let n=i.name,s=n.length;for(Pc.lastIndex=0;;){let r=Pc.exec(n),o=Pc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pd(e,c===void 0?new Kc(a,i,t):new Zc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Jc(a),Pd(e,u)),e=u}}}var Tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);jy(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Ld(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var t_=37297,e_=0;function n_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function i_(i){let t=Ce.getPrimaries(Ce.workingColorSpace),e=Ce.getPrimaries(i),n;switch(t===e?n="":t===Ca&&e===Ra?n="LinearDisplayP3ToLinearSRGB":t===Ra&&e===Ca&&(n="LinearSRGBToLinearDisplayP3"),i){case hi:case nl:return[n,"LinearTransferOETF"];case De:case wh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Id(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+n_(i.getShaderSource(t),o)}else return s}function s_(i,t){let e=i_(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function r_(i,t){let e;switch(t){case u0:e="Linear";break;case d0:e="Reinhard";break;case f0:e="OptimizedCineon";break;case p0:e="ACESFilmic";break;case g0:e="AgX";break;case m0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function o_(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(br).join(`
`)}function a_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(br).join(`
`)}function l_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function c_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function br(i){return i!==""}function Dd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qc(i){return i.replace(h_,d_)}var u_=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function d_(i,t){let e=Qt[t];if(e===void 0){let n=u_.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qc(e)}var f_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(i){return i.replace(f_,p_)}function p_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ud(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function m_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ef?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===bh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ki&&(t="SHADOWMAP_TYPE_VSM"),t}function g_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ar:case Rr:t="ENVMAP_TYPE_CUBE";break;case el:t="ENVMAP_TYPE_CUBE_UV";break}return t}function y_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Rr:t="ENVMAP_MODE_REFRACTION";break}return t}function __(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nf:t="ENVMAP_BLENDING_MULTIPLY";break;case c0:t="ENVMAP_BLENDING_MIX";break;case h0:t="ENVMAP_BLENDING_ADD";break}return t}function v_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function x_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=m_(e),c=g_(e),h=y_(e),u=__(e),d=v_(e),f=e.isWebGL2?"":o_(e),p=a_(e),y=l_(r),g=s.createProgram(),m,v,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(br).join(`
`),m.length>0&&(m+=`
`),v=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y].filter(br).join(`
`),v.length>0&&(v+=`
`)):(m=[Ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),v=[f,Ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,y,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Ni?r_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,s_("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(br).join(`
`)),o=Qc(o),o=Dd(o,e),o=kd(o,e),a=Qc(a),a=Dd(a,e),a=kd(a,e),o=Nd(o),a=Nd(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let x=_+m+o,b=_+v+a,S=Ld(s,s.VERTEX_SHADER,x),w=Ld(s,s.FRAGMENT_SHADER,b);s.attachShader(g,S),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function B(j){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(g).trim(),I=s.getShaderInfoLog(S).trim(),H=s.getShaderInfoLog(w).trim(),Q=!0,st=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,w);else{let U=Id(s,S,"vertex"),O=Id(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+z+`
`+U+`
`+O)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(I===""||H==="")&&(st=!1);st&&(j.diagnostics={runnable:Q,programLog:z,vertexShader:{log:I,prefix:m},fragmentShader:{log:H,prefix:v}})}s.deleteShader(S),s.deleteShader(w),M=new Tr(s,g),A=c_(s,g)}let M;this.getUniforms=function(){return M===void 0&&B(this),M};let A;this.getAttributes=function(){return A===void 0&&B(this),A};let X=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=s.getProgramParameter(g,t_)),X},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=w,this}var M_=0,jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new th(t),e.set(t,n)),n}},th=class{constructor(t){this.id=M_++,this.code=t,this.usedTimes=0}};function b_(i,t,e,n,s,r,o){let a=new Ua,l=new jc,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return M===0?"uv":`uv${M}`}function g(M,A,X,j,z){let I=j.fog,H=z.geometry,Q=M.isMeshStandardMaterial?j.environment:null,st=(M.isMeshStandardMaterial?e:t).get(M.envMap||Q),U=st&&st.mapping===el?st.image.height:null,O=p[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let et=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,rt=et!==void 0?et.length:0,ot=0;H.morphAttributes.position!==void 0&&(ot=1),H.morphAttributes.normal!==void 0&&(ot=2),H.morphAttributes.color!==void 0&&(ot=3);let W,it,ct,vt;if(O){let Un=Ii[O];W=Un.vertexShader,it=Un.fragmentShader}else W=M.vertexShader,it=M.fragmentShader,l.update(M),ct=l.getVertexShaderID(M),vt=l.getFragmentShaderID(M);let mt=i.getRenderTarget(),Et=z.isInstancedMesh===!0,It=z.isBatchedMesh===!0,kt=!!M.map,te=!!M.matcap,$=!!st,sn=!!M.aoMap,Ut=!!M.lightMap,Yt=!!M.bumpMap,Rt=!!M.normalMap,Xe=!!M.displacementMap,ee=!!M.emissiveMap,P=!!M.metalnessMap,E=!!M.roughnessMap,Z=M.anisotropy>0,ht=M.clearcoat>0,lt=M.iridescence>0,ut=M.sheen>0,Ct=M.transmission>0,_t=Z&&!!M.anisotropyMap,St=ht&&!!M.clearcoatMap,Ft=ht&&!!M.clearcoatNormalMap,ne=ht&&!!M.clearcoatRoughnessMap,at=lt&&!!M.iridescenceMap,Ae=lt&&!!M.iridescenceThicknessMap,he=ut&&!!M.sheenColorMap,qt=ut&&!!M.sheenRoughnessMap,Dt=!!M.specularMap,wt=!!M.specularColorMap,Jt=!!M.specularIntensityMap,Ee=Ct&&!!M.transmissionMap,Ze=Ct&&!!M.thicknessMap,oe=!!M.gradientMap,dt=!!M.alphaMap,N=M.alphaTest>0,gt=!!M.alphaHash,yt=!!M.extensions,Vt=!!H.attributes.uv1,Bt=!!H.attributes.uv2,Ue=!!H.attributes.uv3,Be=Ni;return M.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(Be=i.toneMapping),{isWebGL2:h,shaderID:O,shaderType:M.type,shaderName:M.name,vertexShader:W,fragmentShader:it,defines:M.defines,customVertexShaderID:ct,customFragmentShaderID:vt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:It,instancing:Et,instancingColor:Et&&z.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:mt===null?i.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:hi,map:kt,matcap:te,envMap:$,envMapMode:$&&st.mapping,envMapCubeUVHeight:U,aoMap:sn,lightMap:Ut,bumpMap:Yt,normalMap:Rt,displacementMap:d&&Xe,emissiveMap:ee,normalMapObjectSpace:Rt&&M.normalMapType===R0,normalMapTangentSpace:Rt&&M.normalMapType===ff,metalnessMap:P,roughnessMap:E,anisotropy:Z,anisotropyMap:_t,clearcoat:ht,clearcoatMap:St,clearcoatNormalMap:Ft,clearcoatRoughnessMap:ne,iridescence:lt,iridescenceMap:at,iridescenceThicknessMap:Ae,sheen:ut,sheenColorMap:he,sheenRoughnessMap:qt,specularMap:Dt,specularColorMap:wt,specularIntensityMap:Jt,transmission:Ct,transmissionMap:Ee,thicknessMap:Ze,gradientMap:oe,opaque:M.transparent===!1&&M.blending===Sr,alphaMap:dt,alphaTest:N,alphaHash:gt,combine:M.combine,mapUv:kt&&y(M.map.channel),aoMapUv:sn&&y(M.aoMap.channel),lightMapUv:Ut&&y(M.lightMap.channel),bumpMapUv:Yt&&y(M.bumpMap.channel),normalMapUv:Rt&&y(M.normalMap.channel),displacementMapUv:Xe&&y(M.displacementMap.channel),emissiveMapUv:ee&&y(M.emissiveMap.channel),metalnessMapUv:P&&y(M.metalnessMap.channel),roughnessMapUv:E&&y(M.roughnessMap.channel),anisotropyMapUv:_t&&y(M.anisotropyMap.channel),clearcoatMapUv:St&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:Ft&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:he&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:qt&&y(M.sheenRoughnessMap.channel),specularMapUv:Dt&&y(M.specularMap.channel),specularColorMapUv:wt&&y(M.specularColorMap.channel),specularIntensityMapUv:Jt&&y(M.specularIntensityMap.channel),transmissionMapUv:Ee&&y(M.transmissionMap.channel),thicknessMapUv:Ze&&y(M.thicknessMap.channel),alphaMapUv:dt&&y(M.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Rt||Z),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,vertexUv1s:Vt,vertexUv2s:Bt,vertexUv3s:Ue,pointsUvs:z.isPoints===!0&&!!H.attributes.uv&&(kt||dt),fog:!!I,useFog:M.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:z.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:ot,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&X.length>0,shadowMapType:i.shadowMap.type,toneMapping:Be,useLegacyLights:i._useLegacyLights,decodeVideoTexture:kt&&M.map.isVideoTexture===!0&&Ce.getTransfer(M.map.colorSpace)===ze,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===vn,flipSided:M.side===Ln,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:yt&&M.extensions.derivatives===!0,extensionFragDepth:yt&&M.extensions.fragDepth===!0,extensionDrawBuffers:yt&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:yt&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:yt&&M.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function m(M){let A=[];if(M.shaderID?A.push(M.shaderID):(A.push(M.customVertexShaderID),A.push(M.customFragmentShaderID)),M.defines!==void 0)for(let X in M.defines)A.push(X),A.push(M.defines[X]);return M.isRawShaderMaterial===!1&&(v(A,M),_(A,M),A.push(i.outputColorSpace)),A.push(M.customProgramCacheKey),A.join()}function v(M,A){M.push(A.precision),M.push(A.outputColorSpace),M.push(A.envMapMode),M.push(A.envMapCubeUVHeight),M.push(A.mapUv),M.push(A.alphaMapUv),M.push(A.lightMapUv),M.push(A.aoMapUv),M.push(A.bumpMapUv),M.push(A.normalMapUv),M.push(A.displacementMapUv),M.push(A.emissiveMapUv),M.push(A.metalnessMapUv),M.push(A.roughnessMapUv),M.push(A.anisotropyMapUv),M.push(A.clearcoatMapUv),M.push(A.clearcoatNormalMapUv),M.push(A.clearcoatRoughnessMapUv),M.push(A.iridescenceMapUv),M.push(A.iridescenceThicknessMapUv),M.push(A.sheenColorMapUv),M.push(A.sheenRoughnessMapUv),M.push(A.specularMapUv),M.push(A.specularColorMapUv),M.push(A.specularIntensityMapUv),M.push(A.transmissionMapUv),M.push(A.thicknessMapUv),M.push(A.combine),M.push(A.fogExp2),M.push(A.sizeAttenuation),M.push(A.morphTargetsCount),M.push(A.morphAttributeCount),M.push(A.numDirLights),M.push(A.numPointLights),M.push(A.numSpotLights),M.push(A.numSpotLightMaps),M.push(A.numHemiLights),M.push(A.numRectAreaLights),M.push(A.numDirLightShadows),M.push(A.numPointLightShadows),M.push(A.numSpotLightShadows),M.push(A.numSpotLightShadowsWithMaps),M.push(A.numLightProbes),M.push(A.shadowMapType),M.push(A.toneMapping),M.push(A.numClippingPlanes),M.push(A.numClipIntersection),M.push(A.depthPacking)}function _(M,A){a.disableAll(),A.isWebGL2&&a.enable(0),A.supportsVertexTextures&&a.enable(1),A.instancing&&a.enable(2),A.instancingColor&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),M.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.skinning&&a.enable(4),A.morphTargets&&a.enable(5),A.morphNormals&&a.enable(6),A.morphColors&&a.enable(7),A.premultipliedAlpha&&a.enable(8),A.shadowMapEnabled&&a.enable(9),A.useLegacyLights&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),M.push(a.mask)}function x(M){let A=p[M.type],X;if(A){let j=Ii[A];X=Hr.clone(j.uniforms)}else X=M.uniforms;return X}function b(M,A){let X;for(let j=0,z=c.length;j<z;j++){let I=c[j];if(I.cacheKey===A){X=I,++X.usedTimes;break}}return X===void 0&&(X=new x_(i,A,M,r),c.push(X)),X}function S(M){if(--M.usedTimes===0){let A=c.indexOf(M);c[A]=c[c.length-1],c.pop(),M.destroy()}}function w(M){l.remove(M)}function B(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:x,acquireProgram:b,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:B}}function S_(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function w_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Bd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Od(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,p,y,g){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:y,group:g},i[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=y,m.group=g),t++,m}function a(u,d,f,p,y,g){let m=o(u,d,f,p,y,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function l(u,d,f,p,y,g){let m=o(u,d,f,p,y,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||w_),n.length>1&&n.sort(d||Bd),s.length>1&&s.sort(d||Bd)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function E_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Od,i.set(n,[o])):s>=r.length?(o=new Od,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function T_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new pt};break;case"SpotLight":e={position:new L,direction:new L,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":e={color:new pt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function A_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var R_=0;function C_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function P_(i,t){let e=new T_,n=A_(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new L);let r=new L,o=new ge,a=new ge;function l(h,u){let d=0,f=0,p=0;for(let j=0;j<9;j++)s.probe[j].set(0,0,0);let y=0,g=0,m=0,v=0,_=0,x=0,b=0,S=0,w=0,B=0,M=0;h.sort(C_);let A=u===!0?Math.PI:1;for(let j=0,z=h.length;j<z;j++){let I=h[j],H=I.color,Q=I.intensity,st=I.distance,U=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=H.r*Q*A,f+=H.g*Q*A,p+=H.b*Q*A;else if(I.isLightProbe){for(let O=0;O<9;O++)s.probe[O].addScaledVector(I.sh.coefficients[O],Q);M++}else if(I.isDirectionalLight){let O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity*A),I.castShadow){let et=I.shadow,rt=n.get(I);rt.shadowBias=et.bias,rt.shadowNormalBias=et.normalBias,rt.shadowRadius=et.radius,rt.shadowMapSize=et.mapSize,s.directionalShadow[y]=rt,s.directionalShadowMap[y]=U,s.directionalShadowMatrix[y]=I.shadow.matrix,x++}s.directional[y]=O,y++}else if(I.isSpotLight){let O=e.get(I);O.position.setFromMatrixPosition(I.matrixWorld),O.color.copy(H).multiplyScalar(Q*A),O.distance=st,O.coneCos=Math.cos(I.angle),O.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),O.decay=I.decay,s.spot[m]=O;let et=I.shadow;if(I.map&&(s.spotLightMap[w]=I.map,w++,et.updateMatrices(I),I.castShadow&&B++),s.spotLightMatrix[m]=et.matrix,I.castShadow){let rt=n.get(I);rt.shadowBias=et.bias,rt.shadowNormalBias=et.normalBias,rt.shadowRadius=et.radius,rt.shadowMapSize=et.mapSize,s.spotShadow[m]=rt,s.spotShadowMap[m]=U,S++}m++}else if(I.isRectAreaLight){let O=e.get(I);O.color.copy(H).multiplyScalar(Q),O.halfWidth.set(I.width*.5,0,0),O.halfHeight.set(0,I.height*.5,0),s.rectArea[v]=O,v++}else if(I.isPointLight){let O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity*A),O.distance=I.distance,O.decay=I.decay,I.castShadow){let et=I.shadow,rt=n.get(I);rt.shadowBias=et.bias,rt.shadowNormalBias=et.normalBias,rt.shadowRadius=et.radius,rt.shadowMapSize=et.mapSize,rt.shadowCameraNear=et.camera.near,rt.shadowCameraFar=et.camera.far,s.pointShadow[g]=rt,s.pointShadowMap[g]=U,s.pointShadowMatrix[g]=I.shadow.matrix,b++}s.point[g]=O,g++}else if(I.isHemisphereLight){let O=e.get(I);O.skyColor.copy(I.color).multiplyScalar(Q*A),O.groundColor.copy(I.groundColor).multiplyScalar(Q*A),s.hemi[_]=O,_++}}v>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ft.LTC_FLOAT_1,s.rectAreaLTC2=ft.LTC_FLOAT_2):(s.rectAreaLTC1=ft.LTC_HALF_1,s.rectAreaLTC2=ft.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ft.LTC_FLOAT_1,s.rectAreaLTC2=ft.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ft.LTC_HALF_1,s.rectAreaLTC2=ft.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=p;let X=s.hash;(X.directionalLength!==y||X.pointLength!==g||X.spotLength!==m||X.rectAreaLength!==v||X.hemiLength!==_||X.numDirectionalShadows!==x||X.numPointShadows!==b||X.numSpotShadows!==S||X.numSpotMaps!==w||X.numLightProbes!==M)&&(s.directional.length=y,s.spot.length=m,s.rectArea.length=v,s.point.length=g,s.hemi.length=_,s.directionalShadow.length=x,s.directionalShadowMap.length=x,s.pointShadow.length=b,s.pointShadowMap.length=b,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=x,s.pointShadowMatrix.length=b,s.spotLightMatrix.length=S+w-B,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=M,X.directionalLength=y,X.pointLength=g,X.spotLength=m,X.rectAreaLength=v,X.hemiLength=_,X.numDirectionalShadows=x,X.numPointShadows=b,X.numSpotShadows=S,X.numSpotMaps=w,X.numLightProbes=M,s.version=R_++)}function c(h,u){let d=0,f=0,p=0,y=0,g=0,m=u.matrixWorldInverse;for(let v=0,_=h.length;v<_;v++){let x=h[v];if(x.isDirectionalLight){let b=s.directional[d];b.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),d++}else if(x.isSpotLight){let b=s.spot[p];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let b=s.rectArea[y];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),a.identity(),o.copy(x.matrixWorld),o.premultiply(m),a.extractRotation(o),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),y++}else if(x.isPointLight){let b=s.point[f];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let b=s.hemi[g];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:s}}function zd(i,t){let e=new P_(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(u){n.push(u)}function a(u){s.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function L_(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),l;return a===void 0?(l=new zd(i,t),e.set(r,[l])):o>=a.length?(l=new zd(i,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:n,dispose:s}}var eh=class extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=T0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nh=class extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},I_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D_=`uniform sampler2D shadow_pass;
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
}`;function k_(i,t,e){let n=new vo,s=new Tt,r=new Tt,o=new Ve,a=new eh({depthPacking:A0}),l=new nh,c={},h=e.maxTextureSize,u={[ys]:Ln,[Ln]:ys,[vn]:vn},d=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:I_,fragmentShader:D_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ke;p.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Lt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ef;let m=this.type;this.render=function(S,w,B){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let M=i.getRenderTarget(),A=i.getActiveCubeFace(),X=i.getActiveMipmapLevel(),j=i.state;j.setBlending(ki),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let z=m!==Ki&&this.type===Ki,I=m===Ki&&this.type!==Ki;for(let H=0,Q=S.length;H<Q;H++){let st=S[H],U=st.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let O=U.getFrameExtents();if(s.multiply(O),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,U.mapSize.y=r.y)),U.map===null||z===!0||I===!0){let rt=this.type!==Ki?{minFilter:Qe,magFilter:Qe}:{};U.map!==null&&U.map.dispose(),U.map=new xn(s.x,s.y,rt),U.map.texture.name=st.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let et=U.getViewportCount();for(let rt=0;rt<et;rt++){let ot=U.getViewport(rt);o.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),j.viewport(o),U.updateMatrices(st,rt),n=U.getFrustum(),x(w,B,U.camera,st,this.type)}U.isPointLightShadow!==!0&&this.type===Ki&&v(U,B),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(M,A,X)};function v(S,w){let B=t.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new xn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(w,null,B,d,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(w,null,B,f,y,null)}function _(S,w,B,M){let A=null,X=B.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(X!==void 0)A=X;else if(A=B.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let j=A.uuid,z=w.uuid,I=c[j];I===void 0&&(I={},c[j]=I);let H=I[z];H===void 0&&(H=A.clone(),I[z]=H,w.addEventListener("dispose",b)),A=H}if(A.visible=w.visible,A.wireframe=w.wireframe,M===Ki?A.side=w.shadowSide!==null?w.shadowSide:w.side:A.side=w.shadowSide!==null?w.shadowSide:u[w.side],A.alphaMap=w.alphaMap,A.alphaTest=w.alphaTest,A.map=w.map,A.clipShadows=w.clipShadows,A.clippingPlanes=w.clippingPlanes,A.clipIntersection=w.clipIntersection,A.displacementMap=w.displacementMap,A.displacementScale=w.displacementScale,A.displacementBias=w.displacementBias,A.wireframeLinewidth=w.wireframeLinewidth,A.linewidth=w.linewidth,B.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let j=i.properties.get(A);j.light=B}return A}function x(S,w,B,M,A){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&A===Ki)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,S.matrixWorld);let z=t.update(S),I=S.material;if(Array.isArray(I)){let H=z.groups;for(let Q=0,st=H.length;Q<st;Q++){let U=H[Q],O=I[U.materialIndex];if(O&&O.visible){let et=_(S,O,M,A);S.onBeforeShadow(i,S,w,B,z,et,U),i.renderBufferDirect(B,null,z,et,S,U),S.onAfterShadow(i,S,w,B,z,et,U)}}}else if(I.visible){let H=_(S,I,M,A);S.onBeforeShadow(i,S,w,B,z,H,null),i.renderBufferDirect(B,null,z,H,S,null),S.onAfterShadow(i,S,w,B,z,H,null)}}let j=S.children;for(let z=0,I=j.length;z<I;z++)x(j[z],w,B,M,A)}function b(S){S.target.removeEventListener("dispose",b);for(let B in c){let M=c[B],A=S.target.uuid;A in M&&(M[A].dispose(),delete M[A])}}}function N_(i,t,e){let n=e.isWebGL2;function s(){let N=!1,gt=new Ve,yt=null,Vt=new Ve(0,0,0,0);return{setMask:function(Bt){yt!==Bt&&!N&&(i.colorMask(Bt,Bt,Bt,Bt),yt=Bt)},setLocked:function(Bt){N=Bt},setClear:function(Bt,Ue,Be,mn,Un){Un===!0&&(Bt*=mn,Ue*=mn,Be*=mn),gt.set(Bt,Ue,Be,mn),Vt.equals(gt)===!1&&(i.clearColor(Bt,Ue,Be,mn),Vt.copy(gt))},reset:function(){N=!1,yt=null,Vt.set(-1,0,0,0)}}}function r(){let N=!1,gt=null,yt=null,Vt=null;return{setTest:function(Bt){Bt?It(i.DEPTH_TEST):kt(i.DEPTH_TEST)},setMask:function(Bt){gt!==Bt&&!N&&(i.depthMask(Bt),gt=Bt)},setFunc:function(Bt){if(yt!==Bt){switch(Bt){case n0:i.depthFunc(i.NEVER);break;case i0:i.depthFunc(i.ALWAYS);break;case s0:i.depthFunc(i.LESS);break;case wa:i.depthFunc(i.LEQUAL);break;case r0:i.depthFunc(i.EQUAL);break;case o0:i.depthFunc(i.GEQUAL);break;case a0:i.depthFunc(i.GREATER);break;case l0:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=Bt}},setLocked:function(Bt){N=Bt},setClear:function(Bt){Vt!==Bt&&(i.clearDepth(Bt),Vt=Bt)},reset:function(){N=!1,gt=null,yt=null,Vt=null}}}function o(){let N=!1,gt=null,yt=null,Vt=null,Bt=null,Ue=null,Be=null,mn=null,Un=null;return{setTest:function(Oe){N||(Oe?It(i.STENCIL_TEST):kt(i.STENCIL_TEST))},setMask:function(Oe){gt!==Oe&&!N&&(i.stencilMask(Oe),gt=Oe)},setFunc:function(Oe,Bn,Li){(yt!==Oe||Vt!==Bn||Bt!==Li)&&(i.stencilFunc(Oe,Bn,Li),yt=Oe,Vt=Bn,Bt=Li)},setOp:function(Oe,Bn,Li){(Ue!==Oe||Be!==Bn||mn!==Li)&&(i.stencilOp(Oe,Bn,Li),Ue=Oe,Be=Bn,mn=Li)},setLocked:function(Oe){N=Oe},setClear:function(Oe){Un!==Oe&&(i.clearStencil(Oe),Un=Oe)},reset:function(){N=!1,gt=null,yt=null,Vt=null,Bt=null,Ue=null,Be=null,mn=null,Un=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,d={},f={},p=new WeakMap,y=[],g=null,m=!1,v=null,_=null,x=null,b=null,S=null,w=null,B=null,M=new pt(0,0,0),A=0,X=!1,j=null,z=null,I=null,H=null,Q=null,st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,O=0,et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(et)[1]),U=O>=1):et.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),U=O>=2);let rt=null,ot={},W=i.getParameter(i.SCISSOR_BOX),it=i.getParameter(i.VIEWPORT),ct=new Ve().fromArray(W),vt=new Ve().fromArray(it);function mt(N,gt,yt,Vt){let Bt=new Uint8Array(4),Ue=i.createTexture();i.bindTexture(N,Ue),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<yt;Be++)n&&(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)?i.texImage3D(gt,0,i.RGBA,1,1,Vt,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(gt+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return Ue}let Et={};Et[i.TEXTURE_2D]=mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Et[i.TEXTURE_2D_ARRAY]=mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),It(i.DEPTH_TEST),l.setFunc(wa),ee(!1),P(xu),It(i.CULL_FACE),Rt(ki);function It(N){d[N]!==!0&&(i.enable(N),d[N]=!0)}function kt(N){d[N]!==!1&&(i.disable(N),d[N]=!1)}function te(N,gt){return f[N]!==gt?(i.bindFramebuffer(N,gt),f[N]=gt,n&&(N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=gt),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=gt)),!0):!1}function $(N,gt){let yt=y,Vt=!1;if(N)if(yt=p.get(gt),yt===void 0&&(yt=[],p.set(gt,yt)),N.isWebGLMultipleRenderTargets){let Bt=N.texture;if(yt.length!==Bt.length||yt[0]!==i.COLOR_ATTACHMENT0){for(let Ue=0,Be=Bt.length;Ue<Be;Ue++)yt[Ue]=i.COLOR_ATTACHMENT0+Ue;yt.length=Bt.length,Vt=!0}}else yt[0]!==i.COLOR_ATTACHMENT0&&(yt[0]=i.COLOR_ATTACHMENT0,Vt=!0);else yt[0]!==i.BACK&&(yt[0]=i.BACK,Vt=!0);Vt&&(e.isWebGL2?i.drawBuffers(yt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(yt))}function sn(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let Ut={[Ds]:i.FUNC_ADD,[Hp]:i.FUNC_SUBTRACT,[Vp]:i.FUNC_REVERSE_SUBTRACT};if(n)Ut[Su]=i.MIN,Ut[wu]=i.MAX;else{let N=t.get("EXT_blend_minmax");N!==null&&(Ut[Su]=N.MIN_EXT,Ut[wu]=N.MAX_EXT)}let Yt={[Gp]:i.ZERO,[Wp]:i.ONE,[qp]:i.SRC_COLOR,[Uc]:i.SRC_ALPHA,[Jp]:i.SRC_ALPHA_SATURATE,[Kp]:i.DST_COLOR,[Yp]:i.DST_ALPHA,[Xp]:i.ONE_MINUS_SRC_COLOR,[Bc]:i.ONE_MINUS_SRC_ALPHA,[Zp]:i.ONE_MINUS_DST_COLOR,[$p]:i.ONE_MINUS_DST_ALPHA,[Qp]:i.CONSTANT_COLOR,[jp]:i.ONE_MINUS_CONSTANT_COLOR,[t0]:i.CONSTANT_ALPHA,[e0]:i.ONE_MINUS_CONSTANT_ALPHA};function Rt(N,gt,yt,Vt,Bt,Ue,Be,mn,Un,Oe){if(N===ki){m===!0&&(kt(i.BLEND),m=!1);return}if(m===!1&&(It(i.BLEND),m=!0),N!==Fp){if(N!==v||Oe!==X){if((_!==Ds||S!==Ds)&&(i.blendEquation(i.FUNC_ADD),_=Ds,S=Ds),Oe)switch(N){case Sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gn:i.blendFunc(i.ONE,i.ONE);break;case Mu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Mu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,b=null,w=null,B=null,M.set(0,0,0),A=0,v=N,X=Oe}return}Bt=Bt||gt,Ue=Ue||yt,Be=Be||Vt,(gt!==_||Bt!==S)&&(i.blendEquationSeparate(Ut[gt],Ut[Bt]),_=gt,S=Bt),(yt!==x||Vt!==b||Ue!==w||Be!==B)&&(i.blendFuncSeparate(Yt[yt],Yt[Vt],Yt[Ue],Yt[Be]),x=yt,b=Vt,w=Ue,B=Be),(mn.equals(M)===!1||Un!==A)&&(i.blendColor(mn.r,mn.g,mn.b,Un),M.copy(mn),A=Un),v=N,X=!1}function Xe(N,gt){N.side===vn?kt(i.CULL_FACE):It(i.CULL_FACE);let yt=N.side===Ln;gt&&(yt=!yt),ee(yt),N.blending===Sr&&N.transparent===!1?Rt(ki):Rt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),l.setFunc(N.depthFunc),l.setTest(N.depthTest),l.setMask(N.depthWrite),a.setMask(N.colorWrite);let Vt=N.stencilWrite;c.setTest(Vt),Vt&&(c.setMask(N.stencilWriteMask),c.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),c.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Z(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?It(i.SAMPLE_ALPHA_TO_COVERAGE):kt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ee(N){j!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),j=N)}function P(N){N!==Op?(It(i.CULL_FACE),N!==z&&(N===xu?i.cullFace(i.BACK):N===zp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):kt(i.CULL_FACE),z=N}function E(N){N!==I&&(U&&i.lineWidth(N),I=N)}function Z(N,gt,yt){N?(It(i.POLYGON_OFFSET_FILL),(H!==gt||Q!==yt)&&(i.polygonOffset(gt,yt),H=gt,Q=yt)):kt(i.POLYGON_OFFSET_FILL)}function ht(N){N?It(i.SCISSOR_TEST):kt(i.SCISSOR_TEST)}function lt(N){N===void 0&&(N=i.TEXTURE0+st-1),rt!==N&&(i.activeTexture(N),rt=N)}function ut(N,gt,yt){yt===void 0&&(rt===null?yt=i.TEXTURE0+st-1:yt=rt);let Vt=ot[yt];Vt===void 0&&(Vt={type:void 0,texture:void 0},ot[yt]=Vt),(Vt.type!==N||Vt.texture!==gt)&&(rt!==yt&&(i.activeTexture(yt),rt=yt),i.bindTexture(N,gt||Et[N]),Vt.type=N,Vt.texture=gt)}function Ct(){let N=ot[rt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function _t(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ft(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function he(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function qt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Jt(N){ct.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ct.copy(N))}function Ee(N){vt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),vt.copy(N))}function Ze(N,gt){let yt=u.get(gt);yt===void 0&&(yt=new WeakMap,u.set(gt,yt));let Vt=yt.get(N);Vt===void 0&&(Vt=i.getUniformBlockIndex(gt,N.name),yt.set(N,Vt))}function oe(N,gt){let Vt=u.get(gt).get(N);h.get(gt)!==Vt&&(i.uniformBlockBinding(gt,Vt,N.__bindingPointIndex),h.set(gt,Vt))}function dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},rt=null,ot={},f={},p=new WeakMap,y=[],g=null,m=!1,v=null,_=null,x=null,b=null,S=null,w=null,B=null,M=new pt(0,0,0),A=0,X=!1,j=null,z=null,I=null,H=null,Q=null,ct.set(0,0,i.canvas.width,i.canvas.height),vt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:It,disable:kt,bindFramebuffer:te,drawBuffers:$,useProgram:sn,setBlending:Rt,setMaterial:Xe,setFlipSided:ee,setCullFace:P,setLineWidth:E,setPolygonOffset:Z,setScissorTest:ht,activeTexture:lt,bindTexture:ut,unbindTexture:Ct,compressedTexImage2D:_t,compressedTexImage3D:St,texImage2D:Dt,texImage3D:wt,updateUBOMapping:Ze,uniformBlockBinding:oe,texStorage2D:he,texStorage3D:qt,texSubImage2D:Ft,texSubImage3D:ne,compressedTexSubImage2D:at,compressedTexSubImage3D:Ae,scissor:Jt,viewport:Ee,reset:dt}}function U_(i,t,e,n,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,E){return f?new OffscreenCanvas(P,E):Ia("canvas")}function y(P,E,Z,ht){let lt=1;if((P.width>ht||P.height>ht)&&(lt=ht/Math.max(P.width,P.height)),lt<1||E===!0)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap){let ut=E?La:Math.floor,Ct=ut(lt*P.width),_t=ut(lt*P.height);u===void 0&&(u=p(Ct,_t));let St=Z?p(Ct,_t):u;return St.width=Ct,St.height=_t,St.getContext("2d").drawImage(P,0,0,Ct,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+Ct+"x"+_t+")."),St}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),P;return P}function g(P){return Wc(P.width)&&Wc(P.height)}function m(P){return a?!1:P.wrapS!==Hn||P.wrapT!==Hn||P.minFilter!==Qe&&P.minFilter!==ci}function v(P,E){return P.generateMipmaps&&E&&P.minFilter!==Qe&&P.minFilter!==ci}function _(P){i.generateMipmap(P)}function x(P,E,Z,ht,lt=!1){if(a===!1)return E;if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ut=E;if(E===i.RED&&(Z===i.FLOAT&&(ut=i.R32F),Z===i.HALF_FLOAT&&(ut=i.R16F),Z===i.UNSIGNED_BYTE&&(ut=i.R8)),E===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ut=i.R8UI),Z===i.UNSIGNED_SHORT&&(ut=i.R16UI),Z===i.UNSIGNED_INT&&(ut=i.R32UI),Z===i.BYTE&&(ut=i.R8I),Z===i.SHORT&&(ut=i.R16I),Z===i.INT&&(ut=i.R32I)),E===i.RG&&(Z===i.FLOAT&&(ut=i.RG32F),Z===i.HALF_FLOAT&&(ut=i.RG16F),Z===i.UNSIGNED_BYTE&&(ut=i.RG8)),E===i.RGBA){let Ct=lt?Aa:Ce.getTransfer(ht);Z===i.FLOAT&&(ut=i.RGBA32F),Z===i.HALF_FLOAT&&(ut=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ut=Ct===ze?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function b(P,E,Z){return v(P,Z)===!0||P.isFramebufferTexture&&P.minFilter!==Qe&&P.minFilter!==ci?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function S(P){return P===Qe||P===Eu||P===nc?i.NEAREST:i.LINEAR}function w(P){let E=P.target;E.removeEventListener("dispose",w),M(E),E.isVideoTexture&&h.delete(E)}function B(P){let E=P.target;E.removeEventListener("dispose",B),X(E)}function M(P){let E=n.get(P);if(E.__webglInit===void 0)return;let Z=P.source,ht=d.get(Z);if(ht){let lt=ht[E.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&A(P),Object.keys(ht).length===0&&d.delete(Z)}n.remove(P)}function A(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let Z=P.source,ht=d.get(Z);delete ht[E.__cacheKey],o.memory.textures--}function X(P){let E=P.texture,Z=n.get(P),ht=n.get(E);if(ht.__webglTexture!==void 0&&(i.deleteTexture(ht.__webglTexture),o.memory.textures--),P.depthTexture&&P.depthTexture.dispose(),P.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(Z.__webglFramebuffer[lt]))for(let ut=0;ut<Z.__webglFramebuffer[lt].length;ut++)i.deleteFramebuffer(Z.__webglFramebuffer[lt][ut]);else i.deleteFramebuffer(Z.__webglFramebuffer[lt]);Z.__webglDepthbuffer&&i.deleteRenderbuffer(Z.__webglDepthbuffer[lt])}else{if(Array.isArray(Z.__webglFramebuffer))for(let lt=0;lt<Z.__webglFramebuffer.length;lt++)i.deleteFramebuffer(Z.__webglFramebuffer[lt]);else i.deleteFramebuffer(Z.__webglFramebuffer);if(Z.__webglDepthbuffer&&i.deleteRenderbuffer(Z.__webglDepthbuffer),Z.__webglMultisampledFramebuffer&&i.deleteFramebuffer(Z.__webglMultisampledFramebuffer),Z.__webglColorRenderbuffer)for(let lt=0;lt<Z.__webglColorRenderbuffer.length;lt++)Z.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(Z.__webglColorRenderbuffer[lt]);Z.__webglDepthRenderbuffer&&i.deleteRenderbuffer(Z.__webglDepthRenderbuffer)}if(P.isWebGLMultipleRenderTargets)for(let lt=0,ut=E.length;lt<ut;lt++){let Ct=n.get(E[lt]);Ct.__webglTexture&&(i.deleteTexture(Ct.__webglTexture),o.memory.textures--),n.remove(E[lt])}n.remove(E),n.remove(P)}let j=0;function z(){j=0}function I(){let P=j;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),j+=1,P}function H(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function Q(P,E){let Z=n.get(P);if(P.isVideoTexture&&Xe(P),P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){let ht=P.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ct(Z,P,E);return}}e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+E)}function st(P,E){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){ct(Z,P,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+E)}function U(P,E){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){ct(Z,P,E);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+E)}function O(P,E){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){vt(Z,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+E)}let et={[Fc]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[Hc]:i.MIRRORED_REPEAT},rt={[Qe]:i.NEAREST,[Eu]:i.NEAREST_MIPMAP_NEAREST,[nc]:i.NEAREST_MIPMAP_LINEAR,[ci]:i.LINEAR,[y0]:i.LINEAR_MIPMAP_NEAREST,[ji]:i.LINEAR_MIPMAP_LINEAR},ot={[C0]:i.NEVER,[N0]:i.ALWAYS,[P0]:i.LESS,[pf]:i.LEQUAL,[L0]:i.EQUAL,[k0]:i.GEQUAL,[I0]:i.GREATER,[D0]:i.NOTEQUAL};function W(P,E,Z){if(Z?(i.texParameteri(P,i.TEXTURE_WRAP_S,et[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,et[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,et[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,rt[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,rt[E.minFilter])):(i.texParameteri(P,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(P,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(E.wrapS!==Hn||E.wrapT!==Hn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(P,i.TEXTURE_MAG_FILTER,S(E.magFilter)),i.texParameteri(P,i.TEXTURE_MIN_FILTER,S(E.minFilter)),E.minFilter!==Qe&&E.minFilter!==ci&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ot[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let ht=t.get("EXT_texture_filter_anisotropic");if(E.magFilter===Qe||E.minFilter!==nc&&E.minFilter!==ji||E.type===ps&&t.has("OES_texture_float_linear")===!1||a===!1&&E.type===Xn&&t.has("OES_texture_half_float_linear")===!1)return;(E.anisotropy>1||n.get(E).__currentAnisotropy)&&(i.texParameterf(P,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy)}}function it(P,E){let Z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",w));let ht=E.source,lt=d.get(ht);lt===void 0&&(lt={},d.set(ht,lt));let ut=H(E);if(ut!==P.__cacheKey){lt[ut]===void 0&&(lt[ut]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),lt[ut].usedTimes++;let Ct=lt[P.__cacheKey];Ct!==void 0&&(lt[P.__cacheKey].usedTimes--,Ct.usedTimes===0&&A(E)),P.__cacheKey=ut,P.__webglTexture=lt[ut].texture}return Z}function ct(P,E,Z){let ht=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ht=i.TEXTURE_3D);let lt=it(P,E),ut=E.source;e.bindTexture(ht,P.__webglTexture,i.TEXTURE0+Z);let Ct=n.get(ut);if(ut.version!==Ct.__version||lt===!0){e.activeTexture(i.TEXTURE0+Z);let _t=Ce.getPrimaries(Ce.workingColorSpace),St=E.colorSpace===Vn?null:Ce.getPrimaries(E.colorSpace),Ft=E.colorSpace===Vn||_t===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let ne=m(E)&&g(E.image)===!1,at=y(E.image,ne,!1,s.maxTextureSize);at=ee(E,at);let Ae=g(at)||a,he=r.convert(E.format,E.colorSpace),qt=r.convert(E.type),Dt=x(E.internalFormat,he,qt,E.colorSpace,E.isVideoTexture);W(ht,E,Ae);let wt,Jt=E.mipmaps,Ee=a&&E.isVideoTexture!==!0&&Dt!==uf,Ze=Ct.__version===void 0||lt===!0,oe=b(E,at,Ae);if(E.isDepthTexture)Dt=i.DEPTH_COMPONENT,a?E.type===ps?Dt=i.DEPTH_COMPONENT32F:E.type===fs?Dt=i.DEPTH_COMPONENT24:E.type===Ns?Dt=i.DEPTH24_STENCIL8:Dt=i.DEPTH_COMPONENT16:E.type===ps&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),E.format===Us&&Dt===i.DEPTH_COMPONENT&&E.type!==Sh&&E.type!==fs&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),E.type=fs,qt=r.convert(E.type)),E.format===Cr&&Dt===i.DEPTH_COMPONENT&&(Dt=i.DEPTH_STENCIL,E.type!==Ns&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),E.type=Ns,qt=r.convert(E.type))),Ze&&(Ee?e.texStorage2D(i.TEXTURE_2D,1,Dt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Dt,at.width,at.height,0,he,qt,null));else if(E.isDataTexture)if(Jt.length>0&&Ae){Ee&&Ze&&e.texStorage2D(i.TEXTURE_2D,oe,Dt,Jt[0].width,Jt[0].height);for(let dt=0,N=Jt.length;dt<N;dt++)wt=Jt[dt],Ee?e.texSubImage2D(i.TEXTURE_2D,dt,0,0,wt.width,wt.height,he,qt,wt.data):e.texImage2D(i.TEXTURE_2D,dt,Dt,wt.width,wt.height,0,he,qt,wt.data);E.generateMipmaps=!1}else Ee?(Ze&&e.texStorage2D(i.TEXTURE_2D,oe,Dt,at.width,at.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,he,qt,at.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,at.width,at.height,0,he,qt,at.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ee&&Ze&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,Dt,Jt[0].width,Jt[0].height,at.depth);for(let dt=0,N=Jt.length;dt<N;dt++)wt=Jt[dt],E.format!==bi?he!==null?Ee?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,wt.width,wt.height,at.depth,he,wt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,Dt,wt.width,wt.height,at.depth,0,wt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,wt.width,wt.height,at.depth,he,qt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,Dt,wt.width,wt.height,at.depth,0,he,qt,wt.data)}else{Ee&&Ze&&e.texStorage2D(i.TEXTURE_2D,oe,Dt,Jt[0].width,Jt[0].height);for(let dt=0,N=Jt.length;dt<N;dt++)wt=Jt[dt],E.format!==bi?he!==null?Ee?e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,wt.width,wt.height,he,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,Dt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?e.texSubImage2D(i.TEXTURE_2D,dt,0,0,wt.width,wt.height,he,qt,wt.data):e.texImage2D(i.TEXTURE_2D,dt,Dt,wt.width,wt.height,0,he,qt,wt.data)}else if(E.isDataArrayTexture)Ee?(Ze&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,Dt,at.width,at.height,at.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,he,qt,at.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,at.width,at.height,at.depth,0,he,qt,at.data);else if(E.isData3DTexture)Ee?(Ze&&e.texStorage3D(i.TEXTURE_3D,oe,Dt,at.width,at.height,at.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,he,qt,at.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,at.width,at.height,at.depth,0,he,qt,at.data);else if(E.isFramebufferTexture){if(Ze)if(Ee)e.texStorage2D(i.TEXTURE_2D,oe,Dt,at.width,at.height);else{let dt=at.width,N=at.height;for(let gt=0;gt<oe;gt++)e.texImage2D(i.TEXTURE_2D,gt,Dt,dt,N,0,he,qt,null),dt>>=1,N>>=1}}else if(Jt.length>0&&Ae){Ee&&Ze&&e.texStorage2D(i.TEXTURE_2D,oe,Dt,Jt[0].width,Jt[0].height);for(let dt=0,N=Jt.length;dt<N;dt++)wt=Jt[dt],Ee?e.texSubImage2D(i.TEXTURE_2D,dt,0,0,he,qt,wt):e.texImage2D(i.TEXTURE_2D,dt,Dt,he,qt,wt);E.generateMipmaps=!1}else Ee?(Ze&&e.texStorage2D(i.TEXTURE_2D,oe,Dt,at.width,at.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,he,qt,at)):e.texImage2D(i.TEXTURE_2D,0,Dt,he,qt,at);v(E,Ae)&&_(ht),Ct.__version=ut.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function vt(P,E,Z){if(E.image.length!==6)return;let ht=it(P,E),lt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Z);let ut=n.get(lt);if(lt.version!==ut.__version||ht===!0){e.activeTexture(i.TEXTURE0+Z);let Ct=Ce.getPrimaries(Ce.workingColorSpace),_t=E.colorSpace===Vn?null:Ce.getPrimaries(E.colorSpace),St=E.colorSpace===Vn||Ct===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Ft=E.isCompressedTexture||E.image[0].isCompressedTexture,ne=E.image[0]&&E.image[0].isDataTexture,at=[];for(let dt=0;dt<6;dt++)!Ft&&!ne?at[dt]=y(E.image[dt],!1,!0,s.maxCubemapSize):at[dt]=ne?E.image[dt].image:E.image[dt],at[dt]=ee(E,at[dt]);let Ae=at[0],he=g(Ae)||a,qt=r.convert(E.format,E.colorSpace),Dt=r.convert(E.type),wt=x(E.internalFormat,qt,Dt,E.colorSpace),Jt=a&&E.isVideoTexture!==!0,Ee=ut.__version===void 0||ht===!0,Ze=b(E,Ae,he);W(i.TEXTURE_CUBE_MAP,E,he);let oe;if(Ft){Jt&&Ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,wt,Ae.width,Ae.height);for(let dt=0;dt<6;dt++){oe=at[dt].mipmaps;for(let N=0;N<oe.length;N++){let gt=oe[N];E.format!==bi?qt!==null?Jt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,N,0,0,gt.width,gt.height,qt,gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,N,wt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,N,0,0,gt.width,gt.height,qt,Dt,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,N,wt,gt.width,gt.height,0,qt,Dt,gt.data)}}}else{oe=E.mipmaps,Jt&&Ee&&(oe.length>0&&Ze++,e.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,wt,at[0].width,at[0].height));for(let dt=0;dt<6;dt++)if(ne){Jt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,at[dt].width,at[dt].height,qt,Dt,at[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,wt,at[dt].width,at[dt].height,0,qt,Dt,at[dt].data);for(let N=0;N<oe.length;N++){let yt=oe[N].image[dt].image;Jt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,N+1,0,0,yt.width,yt.height,qt,Dt,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,N+1,wt,yt.width,yt.height,0,qt,Dt,yt.data)}}else{Jt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,qt,Dt,at[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,wt,qt,Dt,at[dt]);for(let N=0;N<oe.length;N++){let gt=oe[N];Jt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,N+1,0,0,qt,Dt,gt.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,N+1,wt,qt,Dt,gt.image[dt])}}}v(E,he)&&_(i.TEXTURE_CUBE_MAP),ut.__version=lt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function mt(P,E,Z,ht,lt,ut){let Ct=r.convert(Z.format,Z.colorSpace),_t=r.convert(Z.type),St=x(Z.internalFormat,Ct,_t,Z.colorSpace);if(!n.get(E).__hasExternalTextures){let ne=Math.max(1,E.width>>ut),at=Math.max(1,E.height>>ut);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,ut,St,ne,at,E.depth,0,Ct,_t,null):e.texImage2D(lt,ut,St,ne,at,0,Ct,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Rt(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,lt,n.get(Z).__webglTexture,0,Yt(E)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,lt,n.get(Z).__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(P,E,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer&&!E.stencilBuffer){let ht=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(Z||Rt(E)){let lt=E.depthTexture;lt&&lt.isDepthTexture&&(lt.type===ps?ht=i.DEPTH_COMPONENT32F:lt.type===fs&&(ht=i.DEPTH_COMPONENT24));let ut=Yt(E);Rt(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,ht,E.width,E.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,ht,E.width,E.height)}else i.renderbufferStorage(i.RENDERBUFFER,ht,E.width,E.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,P)}else if(E.depthBuffer&&E.stencilBuffer){let ht=Yt(E);Z&&Rt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,i.DEPTH24_STENCIL8,E.width,E.height):Rt(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,i.DEPTH24_STENCIL8,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,P)}else{let ht=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let lt=0;lt<ht.length;lt++){let ut=ht[lt],Ct=r.convert(ut.format,ut.colorSpace),_t=r.convert(ut.type),St=x(ut.internalFormat,Ct,_t,ut.colorSpace),Ft=Yt(E);Z&&Rt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,St,E.width,E.height):Rt(E)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft,St,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,St,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Q(E.depthTexture,0);let ht=n.get(E.depthTexture).__webglTexture,lt=Yt(E);if(E.depthTexture.format===Us)Rt(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0);else if(E.depthTexture.format===Cr)Rt(E)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function kt(P){let E=n.get(P),Z=P.isWebGLCubeRenderTarget===!0;if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");It(E.__webglFramebuffer,P)}else if(Z){E.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ht]),E.__webglDepthbuffer[ht]=i.createRenderbuffer(),Et(E.__webglDepthbuffer[ht],P,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer=i.createRenderbuffer(),Et(E.__webglDepthbuffer,P,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(P,E,Z){let ht=n.get(P);E!==void 0&&mt(ht.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&kt(P)}function $(P){let E=P.texture,Z=n.get(P),ht=n.get(E);P.addEventListener("dispose",B),P.isWebGLMultipleRenderTargets!==!0&&(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=E.version,o.memory.textures++);let lt=P.isWebGLCubeRenderTarget===!0,ut=P.isWebGLMultipleRenderTargets===!0,Ct=g(P)||a;if(lt){Z.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(a&&E.mipmaps&&E.mipmaps.length>0){Z.__webglFramebuffer[_t]=[];for(let St=0;St<E.mipmaps.length;St++)Z.__webglFramebuffer[_t][St]=i.createFramebuffer()}else Z.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(a&&E.mipmaps&&E.mipmaps.length>0){Z.__webglFramebuffer=[];for(let _t=0;_t<E.mipmaps.length;_t++)Z.__webglFramebuffer[_t]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(ut)if(s.drawBuffers){let _t=P.texture;for(let St=0,Ft=_t.length;St<Ft;St++){let ne=n.get(_t[St]);ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&P.samples>0&&Rt(P)===!1){let _t=ut?E:[E];Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let St=0;St<_t.length;St++){let Ft=_t[St];Z.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[St]);let ne=r.convert(Ft.format,Ft.colorSpace),at=r.convert(Ft.type),Ae=x(Ft.internalFormat,ne,at,Ft.colorSpace,P.isXRRenderTarget===!0),he=Yt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,he,Ae,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Z.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Et(Z.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),W(i.TEXTURE_CUBE_MAP,E,Ct);for(let _t=0;_t<6;_t++)if(a&&E.mipmaps&&E.mipmaps.length>0)for(let St=0;St<E.mipmaps.length;St++)mt(Z.__webglFramebuffer[_t][St],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,St);else mt(Z.__webglFramebuffer[_t],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);v(E,Ct)&&_(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ut){let _t=P.texture;for(let St=0,Ft=_t.length;St<Ft;St++){let ne=_t[St],at=n.get(ne);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),W(i.TEXTURE_2D,ne,Ct),mt(Z.__webglFramebuffer,P,ne,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,0),v(ne,Ct)&&_(i.TEXTURE_2D)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(a?_t=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(_t,ht.__webglTexture),W(_t,E,Ct),a&&E.mipmaps&&E.mipmaps.length>0)for(let St=0;St<E.mipmaps.length;St++)mt(Z.__webglFramebuffer[St],P,E,i.COLOR_ATTACHMENT0,_t,St);else mt(Z.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,_t,0);v(E,Ct)&&_(_t),e.unbindTexture()}P.depthBuffer&&kt(P)}function sn(P){let E=g(P)||a,Z=P.isWebGLMultipleRenderTargets===!0?P.texture:[P.texture];for(let ht=0,lt=Z.length;ht<lt;ht++){let ut=Z[ht];if(v(ut,E)){let Ct=P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,_t=n.get(ut).__webglTexture;e.bindTexture(Ct,_t),_(Ct),e.unbindTexture()}}}function Ut(P){if(a&&P.samples>0&&Rt(P)===!1){let E=P.isWebGLMultipleRenderTargets?P.texture:[P.texture],Z=P.width,ht=P.height,lt=i.COLOR_BUFFER_BIT,ut=[],Ct=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(P),St=P.isWebGLMultipleRenderTargets===!0;if(St)for(let Ft=0;Ft<E.length;Ft++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Ft=0;Ft<E.length;Ft++){ut.push(i.COLOR_ATTACHMENT0+Ft),P.depthBuffer&&ut.push(Ct);let ne=_t.__ignoreDepthValues!==void 0?_t.__ignoreDepthValues:!1;if(ne===!1&&(P.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),St&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[Ft]),ne===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[Ct]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[Ct])),St){let at=n.get(E[Ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,Z,ht,0,0,Z,ht,lt,i.NEAREST),c&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ut)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let Ft=0;Ft<E.length;Ft++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.RENDERBUFFER,_t.__webglColorRenderbuffer[Ft]);let ne=n.get(E[Ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ft,i.TEXTURE_2D,ne,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}}function Yt(P){return Math.min(s.maxSamples,P.samples)}function Rt(P){let E=n.get(P);return a&&P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Xe(P){let E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function ee(P,E){let Z=P.colorSpace,ht=P.format,lt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||P.format===Gc||Z!==hi&&Z!==Vn&&(Ce.getTransfer(Z)===ze?a===!1?t.has("EXT_sRGB")===!0&&ht===bi?(P.format=Gc,P.minFilter=ci,P.generateMipmaps=!1):E=Da.sRGBToLinear(E):(ht!==bi||lt!==gs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),E}this.allocateTextureUnit=I,this.resetTextureUnits=z,this.setTexture2D=Q,this.setTexture2DArray=st,this.setTexture3D=U,this.setTextureCube=O,this.rebindTextures=te,this.setupRenderTarget=$,this.updateRenderTargetMipmap=sn,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Rt}function B_(i,t,e){let n=e.isWebGL2;function s(r,o=Vn){let a,l=Ce.getTransfer(o);if(r===gs)return i.UNSIGNED_BYTE;if(r===of)return i.UNSIGNED_SHORT_4_4_4_4;if(r===af)return i.UNSIGNED_SHORT_5_5_5_1;if(r===_0)return i.BYTE;if(r===v0)return i.SHORT;if(r===Sh)return i.UNSIGNED_SHORT;if(r===rf)return i.INT;if(r===fs)return i.UNSIGNED_INT;if(r===ps)return i.FLOAT;if(r===Xn)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===x0)return i.ALPHA;if(r===bi)return i.RGBA;if(r===M0)return i.LUMINANCE;if(r===b0)return i.LUMINANCE_ALPHA;if(r===Us)return i.DEPTH_COMPONENT;if(r===Cr)return i.DEPTH_STENCIL;if(r===Gc)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===S0)return i.RED;if(r===lf)return i.RED_INTEGER;if(r===w0)return i.RG;if(r===cf)return i.RG_INTEGER;if(r===hf)return i.RGBA_INTEGER;if(r===ic||r===sc||r===rc||r===oc)if(l===ze)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===ic)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===sc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===rc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===oc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===ic)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===sc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===rc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===oc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Tu||r===Au||r===Ru||r===Cu)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Tu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Au)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ru)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Cu)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===uf)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Pu||r===Lu)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Pu)return l===ze?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Lu)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Iu||r===Du||r===ku||r===Nu||r===Uu||r===Bu||r===Ou||r===zu||r===Fu||r===Hu||r===Vu||r===Gu||r===Wu||r===qu)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Iu)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Du)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ku)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Nu)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Uu)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Bu)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ou)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===zu)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Fu)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Hu)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Vu)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Gu)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Wu)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===qu)return l===ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ac||r===Xu||r===Yu)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===ac)return l===ze?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Xu)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Yu)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===E0||r===$u||r===Ku||r===Zu)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===ac)return a.COMPRESSED_RED_RGTC1_EXT;if(r===$u)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ku)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Zu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ns?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var ih=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},un=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},O_={type:"move"},go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(O_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new un;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},sh=class extends _s{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,y=e.getContextAttributes(),g=null,m=null,v=[],_=[],x=new Tt,b=null,S=new _n;S.layers.enable(1),S.viewport=new Ve;let w=new _n;w.layers.enable(2),w.viewport=new Ve;let B=[S,w],M=new ih;M.layers.enable(1),M.layers.enable(2);let A=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let it=v[W];return it===void 0&&(it=new go,v[W]=it),it.getTargetRaySpace()},this.getControllerGrip=function(W){let it=v[W];return it===void 0&&(it=new go,v[W]=it),it.getGripSpace()},this.getHand=function(W){let it=v[W];return it===void 0&&(it=new go,v[W]=it),it.getHandSpace()};function j(W){let it=_.indexOf(W.inputSource);if(it===-1)return;let ct=v[it];ct!==void 0&&(ct.update(W.inputSource,W.frame,c||o),ct.dispatchEvent({type:W.type,data:W.inputSource}))}function z(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",I);for(let W=0;W<v.length;W++){let it=_[W];it!==null&&(_[W]=null,v[W].disconnect(it))}A=null,X=null,t.setRenderTarget(g),f=null,d=null,u=null,s=null,m=null,ot.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",z),s.addEventListener("inputsourceschange",I),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let it={antialias:s.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),m=new xn(f.framebufferWidth,f.framebufferHeight,{format:bi,type:gs,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let it=null,ct=null,vt=null;y.depth&&(vt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=y.stencil?Cr:Us,ct=y.stencil?Ns:fs);let mt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(mt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),m=new xn(d.textureWidth,d.textureHeight,{format:bi,type:gs,depthTexture:new Fa(d.textureWidth,d.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0});let Et=t.properties.get(m);Et.__ignoreDepthValues=d.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function I(W){for(let it=0;it<W.removed.length;it++){let ct=W.removed[it],vt=_.indexOf(ct);vt>=0&&(_[vt]=null,v[vt].disconnect(ct))}for(let it=0;it<W.added.length;it++){let ct=W.added[it],vt=_.indexOf(ct);if(vt===-1){for(let Et=0;Et<v.length;Et++)if(Et>=_.length){_.push(ct),vt=Et;break}else if(_[Et]===null){_[Et]=ct,vt=Et;break}if(vt===-1)break}let mt=v[vt];mt&&mt.connect(ct)}}let H=new L,Q=new L;function st(W,it,ct){H.setFromMatrixPosition(it.matrixWorld),Q.setFromMatrixPosition(ct.matrixWorld);let vt=H.distanceTo(Q),mt=it.projectionMatrix.elements,Et=ct.projectionMatrix.elements,It=mt[14]/(mt[10]-1),kt=mt[14]/(mt[10]+1),te=(mt[9]+1)/mt[5],$=(mt[9]-1)/mt[5],sn=(mt[8]-1)/mt[0],Ut=(Et[8]+1)/Et[0],Yt=It*sn,Rt=It*Ut,Xe=vt/(-sn+Ut),ee=Xe*-sn;it.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ee),W.translateZ(Xe),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert();let P=It+Xe,E=kt+Xe,Z=Yt-ee,ht=Rt+(vt-ee),lt=te*kt/E*P,ut=$*kt/E*P;W.projectionMatrix.makePerspective(Z,ht,lt,ut,P,E),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}function U(W,it){it===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(it.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;M.near=w.near=S.near=W.near,M.far=w.far=S.far=W.far,(A!==M.near||X!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),A=M.near,X=M.far);let it=W.parent,ct=M.cameras;U(M,it);for(let vt=0;vt<ct.length;vt++)U(ct[vt],it);ct.length===2?st(M,S,w):M.projectionMatrix.copy(S.projectionMatrix),O(W,M,it)};function O(W,it,ct){ct===null?W.matrix.copy(it.matrixWorld):(W.matrix.copy(ct.matrixWorld),W.matrix.invert(),W.matrix.multiply(it.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(it.projectionMatrix),W.projectionMatrixInverse.copy(it.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=yo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)};let et=null;function rt(W,it){if(h=it.getViewerPose(c||o),p=it,h!==null){let ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(m,f.framebuffer),t.setRenderTarget(m));let vt=!1;ct.length!==M.cameras.length&&(M.cameras.length=0,vt=!0);for(let mt=0;mt<ct.length;mt++){let Et=ct[mt],It=null;if(f!==null)It=f.getViewport(Et);else{let te=u.getViewSubImage(d,Et);It=te.viewport,mt===0&&(t.setRenderTargetTextures(m,te.colorTexture,d.ignoreDepthValues?void 0:te.depthStencilTexture),t.setRenderTarget(m))}let kt=B[mt];kt===void 0&&(kt=new _n,kt.layers.enable(mt),kt.viewport=new Ve,B[mt]=kt),kt.matrix.fromArray(Et.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Et.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(It.x,It.y,It.width,It.height),mt===0&&(M.matrix.copy(kt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),vt===!0&&M.cameras.push(kt)}}for(let ct=0;ct<v.length;ct++){let vt=_[ct],mt=v[ct];vt!==null&&mt!==void 0&&mt.update(vt,it,c||o)}et&&et(W,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),p=null}let ot=new vf;ot.setAnimationLoop(rt),this.setAnimationLoop=function(W){et=W},this.dispose=function(){}}};function z_(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,_f(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,_,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,x)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ln&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ln&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m).envMap;if(v&&(g.envMap.value=v,g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap){g.lightMap.value=m.lightMap;let _=i._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=m.lightMapIntensity*_,e(m.lightMap,g.lightMapTransform)}m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),t.get(m).envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ln&&g.clearcoatNormalScale.value.negate())),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function F_(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,_){let x=_.program;n.uniformBlockBinding(v,x)}function c(v,_){let x=s[v.id];x===void 0&&(p(v),x=h(v),s[v.id]=x,v.addEventListener("dispose",g));let b=_.program;n.updateUBOMapping(v,b);let S=t.render.frame;r[v.id]!==S&&(d(v),r[v.id]=S)}function h(v){let _=u();v.__bindingPointIndex=_;let x=i.createBuffer(),b=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=s[v.id],x=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,w=x.length;S<w;S++){let B=Array.isArray(x[S])?x[S]:[x[S]];for(let M=0,A=B.length;M<A;M++){let X=B[M];if(f(X,S,M,b)===!0){let j=X.__offset,z=Array.isArray(X.value)?X.value:[X.value],I=0;for(let H=0;H<z.length;H++){let Q=z[H],st=y(Q);typeof Q=="number"||typeof Q=="boolean"?(X.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,j+I,X.__data)):Q.isMatrix3?(X.__data[0]=Q.elements[0],X.__data[1]=Q.elements[1],X.__data[2]=Q.elements[2],X.__data[3]=0,X.__data[4]=Q.elements[3],X.__data[5]=Q.elements[4],X.__data[6]=Q.elements[5],X.__data[7]=0,X.__data[8]=Q.elements[6],X.__data[9]=Q.elements[7],X.__data[10]=Q.elements[8],X.__data[11]=0):(Q.toArray(X.__data,I),I+=st.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,j,X.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,_,x,b){let S=v.value,w=_+"_"+x;if(b[w]===void 0)return typeof S=="number"||typeof S=="boolean"?b[w]=S:b[w]=S.clone(),!0;{let B=b[w];if(typeof S=="number"||typeof S=="boolean"){if(B!==S)return b[w]=S,!0}else if(B.equals(S)===!1)return B.copy(S),!0}return!1}function p(v){let _=v.uniforms,x=0,b=16;for(let w=0,B=_.length;w<B;w++){let M=Array.isArray(_[w])?_[w]:[_[w]];for(let A=0,X=M.length;A<X;A++){let j=M[A],z=Array.isArray(j.value)?j.value:[j.value];for(let I=0,H=z.length;I<H;I++){let Q=z[I],st=y(Q),U=x%b;U!==0&&b-U<st.boundary&&(x+=b-U),j.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=x,x+=st.storage}}}let S=x%b;return S>0&&(x+=b-S),v.__size=x,v.__cache={},this}function y(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var xo=class{constructor(t={}){let{canvas:e=Z0(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),p=new Int32Array(4),y=null,g=null,m=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=De,this._useLegacyLights=!1,this.toneMapping=Ni,this.toneMappingExposure=1;let _=this,x=!1,b=0,S=0,w=null,B=-1,M=null,A=new Ve,X=new Ve,j=null,z=new pt(0),I=0,H=e.width,Q=e.height,st=1,U=null,O=null,et=new Ve(0,0,H,Q),rt=new Ve(0,0,H,Q),ot=!1,W=new vo,it=!1,ct=!1,vt=null,mt=new ge,Et=new Tt,It=new L,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function te(){return w===null?st:1}let $=n;function sn(C,q){for(let J=0;J<C.length;J++){let tt=C[J],K=e.getContext(tt,q);if(K!==null)return K}return null}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Mh}`),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",N,!1),e.addEventListener("webglcontextcreationerror",gt,!1),$===null){let q=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&q.shift(),$=sn(q,C),$===null)throw sn(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),$.getShaderPrecisionFormat===void 0&&($.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ut,Yt,Rt,Xe,ee,P,E,Z,ht,lt,ut,Ct,_t,St,Ft,ne,at,Ae,he,qt,Dt,wt,Jt,Ee;function Ze(){Ut=new ry($),Yt=new j1($,Ut,t),Ut.init(Yt),wt=new B_($,Ut,Yt),Rt=new N_($,Ut,Yt),Xe=new ly($),ee=new S_,P=new U_($,Ut,Rt,ee,Yt,wt,Xe),E=new ey(_),Z=new sy(_),ht=new gm($,Yt),Jt=new J1($,Ut,ht,Yt),lt=new oy($,ht,Xe,Jt),ut=new dy($,lt,ht,Xe),he=new uy($,Yt,P),ne=new ty(ee),Ct=new b_(_,E,Z,Ut,Yt,Jt,ne),_t=new z_(_,ee),St=new E_,Ft=new L_(Ut,Yt),Ae=new Z1(_,E,Z,Rt,ut,d,l),at=new k_(_,ut,Yt),Ee=new F_($,Xe,Yt,Rt),qt=new Q1($,Ut,Xe,Yt),Dt=new ay($,Ut,Xe,Yt),Xe.programs=Ct.programs,_.capabilities=Yt,_.extensions=Ut,_.properties=ee,_.renderLists=St,_.shadowMap=at,_.state=Rt,_.info=Xe}Ze();let oe=new sh(_,$);this.xr=oe,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let C=Ut.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ut.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(C){C!==void 0&&(st=C,this.setSize(H,Q,!1))},this.getSize=function(C){return C.set(H,Q)},this.setSize=function(C,q,J=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=C,Q=q,e.width=Math.floor(C*st),e.height=Math.floor(q*st),J===!0&&(e.style.width=C+"px",e.style.height=q+"px"),this.setViewport(0,0,C,q)},this.getDrawingBufferSize=function(C){return C.set(H*st,Q*st).floor()},this.setDrawingBufferSize=function(C,q,J){H=C,Q=q,st=J,e.width=Math.floor(C*J),e.height=Math.floor(q*J),this.setViewport(0,0,C,q)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(et)},this.setViewport=function(C,q,J,tt){C.isVector4?et.set(C.x,C.y,C.z,C.w):et.set(C,q,J,tt),Rt.viewport(A.copy(et).multiplyScalar(st).floor())},this.getScissor=function(C){return C.copy(rt)},this.setScissor=function(C,q,J,tt){C.isVector4?rt.set(C.x,C.y,C.z,C.w):rt.set(C,q,J,tt),Rt.scissor(X.copy(rt).multiplyScalar(st).floor())},this.getScissorTest=function(){return ot},this.setScissorTest=function(C){Rt.setScissorTest(ot=C)},this.setOpaqueSort=function(C){U=C},this.setTransparentSort=function(C){O=C},this.getClearColor=function(C){return C.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor.apply(Ae,arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha.apply(Ae,arguments)},this.clear=function(C=!0,q=!0,J=!0){let tt=0;if(C){let K=!1;if(w!==null){let xt=w.texture.format;K=xt===hf||xt===cf||xt===lf}if(K){let xt=w.texture.type,Pt=xt===gs||xt===fs||xt===Sh||xt===Ns||xt===of||xt===af,Ot=Ae.getClearColor(),Wt=Ae.getClearAlpha(),ie=Ot.r,$t=Ot.g,Zt=Ot.b;Pt?(f[0]=ie,f[1]=$t,f[2]=Zt,f[3]=Wt,$.clearBufferuiv($.COLOR,0,f)):(p[0]=ie,p[1]=$t,p[2]=Zt,p[3]=Wt,$.clearBufferiv($.COLOR,0,p))}else tt|=$.COLOR_BUFFER_BIT}q&&(tt|=$.DEPTH_BUFFER_BIT),J&&(tt|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",N,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),St.dispose(),Ft.dispose(),ee.dispose(),E.dispose(),Z.dispose(),ut.dispose(),Jt.dispose(),Ee.dispose(),Ct.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Un),oe.removeEventListener("sessionend",Oe),vt&&(vt.dispose(),vt=null),Bn.stop()};function dt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let C=Xe.autoReset,q=at.enabled,J=at.autoUpdate,tt=at.needsUpdate,K=at.type;Ze(),Xe.autoReset=C,at.enabled=q,at.autoUpdate=J,at.needsUpdate=tt,at.type=K}function gt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function yt(C){let q=C.target;q.removeEventListener("dispose",yt),Vt(q)}function Vt(C){Bt(C),ee.remove(C)}function Bt(C){let q=ee.get(C).programs;q!==void 0&&(q.forEach(function(J){Ct.releaseProgram(J)}),C.isShaderMaterial&&Ct.releaseShaderCache(C))}this.renderBufferDirect=function(C,q,J,tt,K,xt){q===null&&(q=kt);let Pt=K.isMesh&&K.matrixWorld.determinant()<0,Ot=kp(C,q,J,tt,K);Rt.setMaterial(tt,Pt);let Wt=J.index,ie=1;if(tt.wireframe===!0){if(Wt=lt.getWireframeAttribute(J),Wt===void 0)return;ie=2}let $t=J.drawRange,Zt=J.attributes.position,rn=$t.start*ie,Jn=($t.start+$t.count)*ie;xt!==null&&(rn=Math.max(rn,xt.start*ie),Jn=Math.min(Jn,(xt.start+xt.count)*ie)),Wt!==null?(rn=Math.max(rn,0),Jn=Math.min(Jn,Wt.count)):Zt!=null&&(rn=Math.max(rn,0),Jn=Math.min(Jn,Zt.count));let gn=Jn-rn;if(gn<0||gn===1/0)return;Jt.setup(K,tt,Ot,J,Wt);let Gi,Ye=qt;if(Wt!==null&&(Gi=ht.get(Wt),Ye=Dt,Ye.setIndex(Gi)),K.isMesh)tt.wireframe===!0?(Rt.setLineWidth(tt.wireframeLinewidth*te()),Ye.setMode($.LINES)):Ye.setMode($.TRIANGLES);else if(K.isLine){let ae=tt.linewidth;ae===void 0&&(ae=1),Rt.setLineWidth(ae*te()),K.isLineSegments?Ye.setMode($.LINES):K.isLineLoop?Ye.setMode($.LINE_LOOP):Ye.setMode($.LINE_STRIP)}else K.isPoints?Ye.setMode($.POINTS):K.isSprite&&Ye.setMode($.TRIANGLES);if(K.isBatchedMesh)Ye.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else if(K.isInstancedMesh)Ye.renderInstances(rn,gn,K.count);else if(J.isInstancedBufferGeometry){let ae=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ql=Math.min(J.instanceCount,ae);Ye.renderInstances(rn,gn,Ql)}else Ye.render(rn,gn)};function Ue(C,q,J){C.transparent===!0&&C.side===vn&&C.forceSinglePass===!1?(C.side=Ln,C.needsUpdate=!0,Wo(C,q,J),C.side=ys,C.needsUpdate=!0,Wo(C,q,J),C.side=vn):Wo(C,q,J)}this.compile=function(C,q,J=null){J===null&&(J=C),g=Ft.get(J),g.init(),v.push(g),J.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),C!==J&&C.traverseVisible(function(K){K.isLight&&K.layers.test(q.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),g.setupLights(_._useLegacyLights);let tt=new Set;return C.traverse(function(K){let xt=K.material;if(xt)if(Array.isArray(xt))for(let Pt=0;Pt<xt.length;Pt++){let Ot=xt[Pt];Ue(Ot,J,K),tt.add(Ot)}else Ue(xt,J,K),tt.add(xt)}),v.pop(),g=null,tt},this.compileAsync=function(C,q,J=null){let tt=this.compile(C,q,J);return new Promise(K=>{function xt(){if(tt.forEach(function(Pt){ee.get(Pt).currentProgram.isReady()&&tt.delete(Pt)}),tt.size===0){K(C);return}setTimeout(xt,10)}Ut.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Be=null;function mn(C){Be&&Be(C)}function Un(){Bn.stop()}function Oe(){Bn.start()}let Bn=new vf;Bn.setAnimationLoop(mn),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(C){Be=C,oe.setAnimationLoop(C),C===null?Bn.stop():Bn.start()},oe.addEventListener("sessionstart",Un),oe.addEventListener("sessionend",Oe),this.render=function(C,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(q),q=oe.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,q,w),g=Ft.get(C,v.length),g.init(),v.push(g),mt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),W.setFromProjectionMatrix(mt),ct=this.localClippingEnabled,it=ne.init(this.clippingPlanes,ct),y=St.get(C,m.length),y.init(),m.push(y),Li(C,q,0,_.sortObjects),y.finish(),_.sortObjects===!0&&y.sort(U,O),this.info.render.frame++,it===!0&&ne.beginShadows();let J=g.state.shadowsArray;if(at.render(J,C,q),it===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ae.render(y,C),g.setupLights(_._useLegacyLights),q.isArrayCamera){let tt=q.cameras;for(let K=0,xt=tt.length;K<xt;K++){let Pt=tt[K];pu(y,C,Pt,Pt.viewport)}}else pu(y,C,q);w!==null&&(P.updateMultisampleRenderTarget(w),P.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(_,C,q),Jt.resetDefaultState(),B=-1,M=null,v.pop(),v.length>0?g=v[v.length-1]:g=null,m.pop(),m.length>0?y=m[m.length-1]:y=null};function Li(C,q,J,tt){if(C.visible===!1)return;if(C.layers.test(q.layers)){if(C.isGroup)J=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(q);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||W.intersectsSprite(C)){tt&&It.setFromMatrixPosition(C.matrixWorld).applyMatrix4(mt);let Pt=ut.update(C),Ot=C.material;Ot.visible&&y.push(C,Pt,Ot,J,It.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||W.intersectsObject(C))){let Pt=ut.update(C),Ot=C.material;if(tt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),It.copy(C.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),It.copy(Pt.boundingSphere.center)),It.applyMatrix4(C.matrixWorld).applyMatrix4(mt)),Array.isArray(Ot)){let Wt=Pt.groups;for(let ie=0,$t=Wt.length;ie<$t;ie++){let Zt=Wt[ie],rn=Ot[Zt.materialIndex];rn&&rn.visible&&y.push(C,Pt,rn,J,It.z,Zt)}}else Ot.visible&&y.push(C,Pt,Ot,J,It.z,null)}}let xt=C.children;for(let Pt=0,Ot=xt.length;Pt<Ot;Pt++)Li(xt[Pt],q,J,tt)}function pu(C,q,J,tt){let K=C.opaque,xt=C.transmissive,Pt=C.transparent;g.setupLightsView(J),it===!0&&ne.setGlobalState(_.clippingPlanes,J),xt.length>0&&Dp(K,xt,q,J),tt&&Rt.viewport(A.copy(tt)),K.length>0&&Go(K,q,J),xt.length>0&&Go(xt,q,J),Pt.length>0&&Go(Pt,q,J),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Dp(C,q,J,tt){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;let xt=Yt.isWebGL2;vt===null&&(vt=new xn(1,1,{generateMipmaps:!0,type:Ut.has("EXT_color_buffer_half_float")?Xn:gs,minFilter:ji,samples:xt?4:0})),_.getDrawingBufferSize(Et),xt?vt.setSize(Et.x,Et.y):vt.setSize(La(Et.x),La(Et.y));let Pt=_.getRenderTarget();_.setRenderTarget(vt),_.getClearColor(z),I=_.getClearAlpha(),I<1&&_.setClearColor(16777215,.5),_.clear();let Ot=_.toneMapping;_.toneMapping=Ni,Go(C,J,tt),P.updateMultisampleRenderTarget(vt),P.updateRenderTargetMipmap(vt);let Wt=!1;for(let ie=0,$t=q.length;ie<$t;ie++){let Zt=q[ie],rn=Zt.object,Jn=Zt.geometry,gn=Zt.material,Gi=Zt.group;if(gn.side===vn&&rn.layers.test(tt.layers)){let Ye=gn.side;gn.side=Ln,gn.needsUpdate=!0,mu(rn,J,tt,Jn,gn,Gi),gn.side=Ye,gn.needsUpdate=!0,Wt=!0}}Wt===!0&&(P.updateMultisampleRenderTarget(vt),P.updateRenderTargetMipmap(vt)),_.setRenderTarget(Pt),_.setClearColor(z,I),_.toneMapping=Ot}function Go(C,q,J){let tt=q.isScene===!0?q.overrideMaterial:null;for(let K=0,xt=C.length;K<xt;K++){let Pt=C[K],Ot=Pt.object,Wt=Pt.geometry,ie=tt===null?Pt.material:tt,$t=Pt.group;Ot.layers.test(J.layers)&&mu(Ot,q,J,Wt,ie,$t)}}function mu(C,q,J,tt,K,xt){C.onBeforeRender(_,q,J,tt,K,xt),C.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(_,q,J,tt,C,xt),K.transparent===!0&&K.side===vn&&K.forceSinglePass===!1?(K.side=Ln,K.needsUpdate=!0,_.renderBufferDirect(J,q,tt,K,C,xt),K.side=ys,K.needsUpdate=!0,_.renderBufferDirect(J,q,tt,K,C,xt),K.side=vn):_.renderBufferDirect(J,q,tt,K,C,xt),C.onAfterRender(_,q,J,tt,K,xt)}function Wo(C,q,J){q.isScene!==!0&&(q=kt);let tt=ee.get(C),K=g.state.lights,xt=g.state.shadowsArray,Pt=K.state.version,Ot=Ct.getParameters(C,K.state,xt,q,J),Wt=Ct.getProgramCacheKey(Ot),ie=tt.programs;tt.environment=C.isMeshStandardMaterial?q.environment:null,tt.fog=q.fog,tt.envMap=(C.isMeshStandardMaterial?Z:E).get(C.envMap||tt.environment),ie===void 0&&(C.addEventListener("dispose",yt),ie=new Map,tt.programs=ie);let $t=ie.get(Wt);if($t!==void 0){if(tt.currentProgram===$t&&tt.lightsStateVersion===Pt)return yu(C,Ot),$t}else Ot.uniforms=Ct.getUniforms(C),C.onBuild(J,Ot,_),C.onBeforeCompile(Ot,_),$t=Ct.acquireProgram(Ot,Wt),ie.set(Wt,$t),tt.uniforms=Ot.uniforms;let Zt=tt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Zt.clippingPlanes=ne.uniform),yu(C,Ot),tt.needsLights=Up(C),tt.lightsStateVersion=Pt,tt.needsLights&&(Zt.ambientLightColor.value=K.state.ambient,Zt.lightProbe.value=K.state.probe,Zt.directionalLights.value=K.state.directional,Zt.directionalLightShadows.value=K.state.directionalShadow,Zt.spotLights.value=K.state.spot,Zt.spotLightShadows.value=K.state.spotShadow,Zt.rectAreaLights.value=K.state.rectArea,Zt.ltc_1.value=K.state.rectAreaLTC1,Zt.ltc_2.value=K.state.rectAreaLTC2,Zt.pointLights.value=K.state.point,Zt.pointLightShadows.value=K.state.pointShadow,Zt.hemisphereLights.value=K.state.hemi,Zt.directionalShadowMap.value=K.state.directionalShadowMap,Zt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Zt.spotShadowMap.value=K.state.spotShadowMap,Zt.spotLightMatrix.value=K.state.spotLightMatrix,Zt.spotLightMap.value=K.state.spotLightMap,Zt.pointShadowMap.value=K.state.pointShadowMap,Zt.pointShadowMatrix.value=K.state.pointShadowMatrix),tt.currentProgram=$t,tt.uniformsList=null,$t}function gu(C){if(C.uniformsList===null){let q=C.currentProgram.getUniforms();C.uniformsList=Tr.seqWithValue(q.seq,C.uniforms)}return C.uniformsList}function yu(C,q){let J=ee.get(C);J.outputColorSpace=q.outputColorSpace,J.batching=q.batching,J.instancing=q.instancing,J.instancingColor=q.instancingColor,J.skinning=q.skinning,J.morphTargets=q.morphTargets,J.morphNormals=q.morphNormals,J.morphColors=q.morphColors,J.morphTargetsCount=q.morphTargetsCount,J.numClippingPlanes=q.numClippingPlanes,J.numIntersection=q.numClipIntersection,J.vertexAlphas=q.vertexAlphas,J.vertexTangents=q.vertexTangents,J.toneMapping=q.toneMapping}function kp(C,q,J,tt,K){q.isScene!==!0&&(q=kt),P.resetTextureUnits();let xt=q.fog,Pt=tt.isMeshStandardMaterial?q.environment:null,Ot=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:hi,Wt=(tt.isMeshStandardMaterial?Z:E).get(tt.envMap||Pt),ie=tt.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,$t=!!J.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Zt=!!J.morphAttributes.position,rn=!!J.morphAttributes.normal,Jn=!!J.morphAttributes.color,gn=Ni;tt.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(gn=_.toneMapping);let Gi=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ye=Gi!==void 0?Gi.length:0,ae=ee.get(tt),Ql=g.state.lights;if(it===!0&&(ct===!0||C!==M)){let ai=C===M&&tt.id===B;ne.setState(tt,C,ai)}let Je=!1;tt.version===ae.__version?(ae.needsLights&&ae.lightsStateVersion!==Ql.state.version||ae.outputColorSpace!==Ot||K.isBatchedMesh&&ae.batching===!1||!K.isBatchedMesh&&ae.batching===!0||K.isInstancedMesh&&ae.instancing===!1||!K.isInstancedMesh&&ae.instancing===!0||K.isSkinnedMesh&&ae.skinning===!1||!K.isSkinnedMesh&&ae.skinning===!0||K.isInstancedMesh&&ae.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&ae.instancingColor===!1&&K.instanceColor!==null||ae.envMap!==Wt||tt.fog===!0&&ae.fog!==xt||ae.numClippingPlanes!==void 0&&(ae.numClippingPlanes!==ne.numPlanes||ae.numIntersection!==ne.numIntersection)||ae.vertexAlphas!==ie||ae.vertexTangents!==$t||ae.morphTargets!==Zt||ae.morphNormals!==rn||ae.morphColors!==Jn||ae.toneMapping!==gn||Yt.isWebGL2===!0&&ae.morphTargetsCount!==Ye)&&(Je=!0):(Je=!0,ae.__version=tt.version);let Ts=ae.currentProgram;Je===!0&&(Ts=Wo(tt,q,K));let _u=!1,no=!1,jl=!1,Rn=Ts.getUniforms(),As=ae.uniforms;if(Rt.useProgram(Ts.program)&&(_u=!0,no=!0,jl=!0),tt.id!==B&&(B=tt.id,no=!0),_u||M!==C){Rn.setValue($,"projectionMatrix",C.projectionMatrix),Rn.setValue($,"viewMatrix",C.matrixWorldInverse);let ai=Rn.map.cameraPosition;ai!==void 0&&ai.setValue($,It.setFromMatrixPosition(C.matrixWorld)),Yt.logarithmicDepthBuffer&&Rn.setValue($,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Rn.setValue($,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,no=!0,jl=!0)}if(K.isSkinnedMesh){Rn.setOptional($,K,"bindMatrix"),Rn.setOptional($,K,"bindMatrixInverse");let ai=K.skeleton;ai&&(Yt.floatVertexTextures?(ai.boneTexture===null&&ai.computeBoneTexture(),Rn.setValue($,"boneTexture",ai.boneTexture,P)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}K.isBatchedMesh&&(Rn.setOptional($,K,"batchingTexture"),Rn.setValue($,"batchingTexture",K._matricesTexture,P));let tc=J.morphAttributes;if((tc.position!==void 0||tc.normal!==void 0||tc.color!==void 0&&Yt.isWebGL2===!0)&&he.update(K,J,Ts),(no||ae.receiveShadow!==K.receiveShadow)&&(ae.receiveShadow=K.receiveShadow,Rn.setValue($,"receiveShadow",K.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(As.envMap.value=Wt,As.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),no&&(Rn.setValue($,"toneMappingExposure",_.toneMappingExposure),ae.needsLights&&Np(As,jl),xt&&tt.fog===!0&&_t.refreshFogUniforms(As,xt),_t.refreshMaterialUniforms(As,tt,st,Q,vt),Tr.upload($,gu(ae),As,P)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Tr.upload($,gu(ae),As,P),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Rn.setValue($,"center",K.center),Rn.setValue($,"modelViewMatrix",K.modelViewMatrix),Rn.setValue($,"normalMatrix",K.normalMatrix),Rn.setValue($,"modelMatrix",K.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let ai=tt.uniformsGroups;for(let ec=0,Bp=ai.length;ec<Bp;ec++)if(Yt.isWebGL2){let vu=ai[ec];Ee.update(vu,Ts),Ee.bind(vu,Ts)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ts}function Np(C,q){C.ambientLightColor.needsUpdate=q,C.lightProbe.needsUpdate=q,C.directionalLights.needsUpdate=q,C.directionalLightShadows.needsUpdate=q,C.pointLights.needsUpdate=q,C.pointLightShadows.needsUpdate=q,C.spotLights.needsUpdate=q,C.spotLightShadows.needsUpdate=q,C.rectAreaLights.needsUpdate=q,C.hemisphereLights.needsUpdate=q}function Up(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,q,J){ee.get(C.texture).__webglTexture=q,ee.get(C.depthTexture).__webglTexture=J;let tt=ee.get(C);tt.__hasExternalTextures=!0,tt.__hasExternalTextures&&(tt.__autoAllocateDepthBuffer=J===void 0,tt.__autoAllocateDepthBuffer||Ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,q){let J=ee.get(C);J.__webglFramebuffer=q,J.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(C,q=0,J=0){w=C,b=q,S=J;let tt=!0,K=null,xt=!1,Pt=!1;if(C){let Wt=ee.get(C);Wt.__useDefaultFramebuffer!==void 0?(Rt.bindFramebuffer($.FRAMEBUFFER,null),tt=!1):Wt.__webglFramebuffer===void 0?P.setupRenderTarget(C):Wt.__hasExternalTextures&&P.rebindTextures(C,ee.get(C.texture).__webglTexture,ee.get(C.depthTexture).__webglTexture);let ie=C.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(Pt=!0);let $t=ee.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($t[q])?K=$t[q][J]:K=$t[q],xt=!0):Yt.isWebGL2&&C.samples>0&&P.useMultisampledRTT(C)===!1?K=ee.get(C).__webglMultisampledFramebuffer:Array.isArray($t)?K=$t[J]:K=$t,A.copy(C.viewport),X.copy(C.scissor),j=C.scissorTest}else A.copy(et).multiplyScalar(st).floor(),X.copy(rt).multiplyScalar(st).floor(),j=ot;if(Rt.bindFramebuffer($.FRAMEBUFFER,K)&&Yt.drawBuffers&&tt&&Rt.drawBuffers(C,K),Rt.viewport(A),Rt.scissor(X),Rt.setScissorTest(j),xt){let Wt=ee.get(C.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+q,Wt.__webglTexture,J)}else if(Pt){let Wt=ee.get(C.texture),ie=q||0;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,Wt.__webglTexture,J||0,ie)}B=-1},this.readRenderTargetPixels=function(C,q,J,tt,K,xt,Pt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=ee.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ot=Ot[Pt]),Ot){Rt.bindFramebuffer($.FRAMEBUFFER,Ot);try{let Wt=C.texture,ie=Wt.format,$t=Wt.type;if(ie!==bi&&wt.convert(ie)!==$.getParameter($.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Zt=$t===Xn&&(Ut.has("EXT_color_buffer_half_float")||Yt.isWebGL2&&Ut.has("EXT_color_buffer_float"));if($t!==gs&&wt.convert($t)!==$.getParameter($.IMPLEMENTATION_COLOR_READ_TYPE)&&!($t===ps&&(Yt.isWebGL2||Ut.has("OES_texture_float")||Ut.has("WEBGL_color_buffer_float")))&&!Zt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=C.width-tt&&J>=0&&J<=C.height-K&&$.readPixels(q,J,tt,K,wt.convert(ie),wt.convert($t),xt)}finally{let Wt=w!==null?ee.get(w).__webglFramebuffer:null;Rt.bindFramebuffer($.FRAMEBUFFER,Wt)}}},this.copyFramebufferToTexture=function(C,q,J=0){let tt=Math.pow(2,-J),K=Math.floor(q.image.width*tt),xt=Math.floor(q.image.height*tt);P.setTexture2D(q,0),$.copyTexSubImage2D($.TEXTURE_2D,J,0,0,C.x,C.y,K,xt),Rt.unbindTexture()},this.copyTextureToTexture=function(C,q,J,tt=0){let K=q.image.width,xt=q.image.height,Pt=wt.convert(J.format),Ot=wt.convert(J.type);P.setTexture2D(J,0),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,J.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,J.unpackAlignment),q.isDataTexture?$.texSubImage2D($.TEXTURE_2D,tt,C.x,C.y,K,xt,Pt,Ot,q.image.data):q.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,tt,C.x,C.y,q.mipmaps[0].width,q.mipmaps[0].height,Pt,q.mipmaps[0].data):$.texSubImage2D($.TEXTURE_2D,tt,C.x,C.y,Pt,Ot,q.image),tt===0&&J.generateMipmaps&&$.generateMipmap($.TEXTURE_2D),Rt.unbindTexture()},this.copyTextureToTexture3D=function(C,q,J,tt,K=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let xt=C.max.x-C.min.x+1,Pt=C.max.y-C.min.y+1,Ot=C.max.z-C.min.z+1,Wt=wt.convert(tt.format),ie=wt.convert(tt.type),$t;if(tt.isData3DTexture)P.setTexture3D(tt,0),$t=$.TEXTURE_3D;else if(tt.isDataArrayTexture||tt.isCompressedArrayTexture)P.setTexture2DArray(tt,0),$t=$.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,tt.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,tt.unpackAlignment);let Zt=$.getParameter($.UNPACK_ROW_LENGTH),rn=$.getParameter($.UNPACK_IMAGE_HEIGHT),Jn=$.getParameter($.UNPACK_SKIP_PIXELS),gn=$.getParameter($.UNPACK_SKIP_ROWS),Gi=$.getParameter($.UNPACK_SKIP_IMAGES),Ye=J.isCompressedTexture?J.mipmaps[K]:J.image;$.pixelStorei($.UNPACK_ROW_LENGTH,Ye.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ye.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,C.min.x),$.pixelStorei($.UNPACK_SKIP_ROWS,C.min.y),$.pixelStorei($.UNPACK_SKIP_IMAGES,C.min.z),J.isDataTexture||J.isData3DTexture?$.texSubImage3D($t,K,q.x,q.y,q.z,xt,Pt,Ot,Wt,ie,Ye.data):J.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),$.compressedTexSubImage3D($t,K,q.x,q.y,q.z,xt,Pt,Ot,Wt,Ye.data)):$.texSubImage3D($t,K,q.x,q.y,q.z,xt,Pt,Ot,Wt,ie,Ye),$.pixelStorei($.UNPACK_ROW_LENGTH,Zt),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,rn),$.pixelStorei($.UNPACK_SKIP_PIXELS,Jn),$.pixelStorei($.UNPACK_SKIP_ROWS,gn),$.pixelStorei($.UNPACK_SKIP_IMAGES,Gi),K===0&&tt.generateMipmaps&&$.generateMipmap($t),Rt.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),Rt.unbindTexture()},this.resetState=function(){b=0,S=0,w=null,Rt.reset(),Jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===wh?"display-p3":"srgb",e.unpackColorSpace=Ce.workingColorSpace===nl?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===De?Bs:df}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Bs?De:hi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},rh=class extends xo{};rh.prototype.isWebGL1Renderer=!0;var Ha=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new pt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Nr=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},oh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Qi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},On=new L,Va=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyMatrix4(t),this.setXYZ(e,On.x,On.y,On.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.applyNormalMatrix(t),this.setXYZ(e,On.x,On.y,On.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)On.fromBufferAttribute(this,e),On.transformDirection(t),this.setXYZ(e,On.x,On.y,On.z);return this}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Di(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Di(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Di(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Di(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),s=Re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),s=Re(s,this.array),r=Re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new $e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},vs=class extends Bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gr,ao=new L,yr=new L,_r=new L,vr=new Tt,lo=new Tt,Ef=new ge,fa=new L,co=new L,pa=new L,Fd=new Tt,Lc=new Tt,Hd=new Tt,zs=class extends Mn{constructor(t=new vs){if(super(),this.isSprite=!0,this.type="Sprite",gr===void 0){gr=new ke;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new oh(e,5);gr.setIndex([0,1,2,0,2,3]),gr.setAttribute("position",new Va(n,3,0,!1)),gr.setAttribute("uv",new Va(n,2,3,!1))}this.geometry=gr,this.material=t,this.center=new Tt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),yr.setFromMatrixScale(this.matrixWorld),Ef.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),_r.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yr.multiplyScalar(-_r.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ma(fa.set(-.5,-.5,0),_r,o,yr,s,r),ma(co.set(.5,-.5,0),_r,o,yr,s,r),ma(pa.set(.5,.5,0),_r,o,yr,s,r),Fd.set(0,0),Lc.set(1,0),Hd.set(1,1);let a=t.ray.intersectTriangle(fa,co,pa,!1,ao);if(a===null&&(ma(co.set(-.5,.5,0),_r,o,yr,s,r),Lc.set(0,1),a=t.ray.intersectTriangle(fa,pa,co,!1,ao),a===null))return;let l=t.ray.origin.distanceTo(ao);l<t.near||l>t.far||e.push({distance:l,point:ao.clone(),uv:ms.getInterpolation(ao,fa,co,pa,Fd,Lc,Hd,new Tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ma(i,t,e,n,s,r){vr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(lo.x=r*vr.x-s*vr.y,lo.y=s*vr.x+r*vr.y):lo.copy(vr),i.copy(t),i.x+=lo.x,i.y+=lo.y,i.applyMatrix4(Ef)}var Ga=class extends $e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xr=new ge,Vd=new ge,ga=[],Gd=new ts,H_=new ge,ho=new Lt,uo=new es,Wa=class extends Lt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ga(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,H_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ts),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xr),Gd.copy(t.boundingBox).applyMatrix4(xr),this.boundingBox.union(Gd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xr),uo.copy(t.boundingSphere).applyMatrix4(xr),this.boundingSphere.union(uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(n),t.ray.intersectsSphere(uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xr),Vd.multiplyMatrices(n,xr),ho.matrixWorld=Vd,ho.raycast(t,ga);for(let o=0,a=ga.length;o<a;o++){let l=ga[o];l.instanceId=r,l.object=this,e.push(l)}ga.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ga(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var xs=class extends Bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Wd=new L,qd=new L,Xd=new ge,Ic=new _o,ya=new es,ah=class extends Mn{constructor(t=new ke,e=new xs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Wd.fromBufferAttribute(e,s-1),qd.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Wd.distanceTo(qd);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(s),ya.radius+=r,t.ray.intersectsSphere(ya)===!1)return;Xd.copy(s).invert(),Ic.copy(t.ray).applyMatrix4(Xd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new L,h=new L,u=new L,d=new L,f=this.isLineSegments?2:1,p=n.index,g=n.attributes.position;if(p!==null){let m=Math.max(0,o.start),v=Math.min(p.count,o.start+o.count);for(let _=m,x=v-1;_<x;_+=f){let b=p.getX(_),S=p.getX(_+1);if(c.fromBufferAttribute(g,b),h.fromBufferAttribute(g,S),Ic.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let B=t.ray.origin.distanceTo(d);B<t.near||B>t.far||e.push({distance:B,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let m=Math.max(0,o.start),v=Math.min(g.count,o.start+o.count);for(let _=m,x=v-1;_<x;_+=f){if(c.fromBufferAttribute(g,_),h.fromBufferAttribute(g,_+1),Ic.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let S=t.ray.origin.distanceTo(d);S<t.near||S>t.far||e.push({distance:S,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Yd=new L,$d=new L,Fs=class extends ah{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Yd.fromBufferAttribute(e,s),$d.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Yd.distanceTo($d);t.setAttribute("lineDistance",new Kt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Mo=class extends Bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Kd=new ge,lh=new _o,_a=new es,va=new L,Ur=class extends Mn{constructor(t=new ke,e=new Mo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,t.ray.intersectsSphere(_a)===!1)return;Kd.copy(s).invert(),lh.copy(t.ray).applyMatrix4(Kd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=d,y=f;p<y;p++){let g=c.getX(p);va.fromBufferAttribute(u,g),Zd(va,g,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,y=f;p<y;p++)va.fromBufferAttribute(u,p),Zd(va,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zd(i,t,e,n,s,r,o){let a=lh.distanceSqToPoint(i);if(a<e){let l=new L;lh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}var ti=class extends ui{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ei=class i extends ke{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,y=[],g=n/2,m=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(f,2));function v(){let x=new L,b=new L,S=0,w=(e-t)/n;for(let B=0;B<=r;B++){let M=[],A=B/r,X=A*(e-t)+t;for(let j=0;j<=s;j++){let z=j/s,I=z*l+a,H=Math.sin(I),Q=Math.cos(I);b.x=X*H,b.y=-A*n+g,b.z=X*Q,u.push(b.x,b.y,b.z),x.set(H,w,Q).normalize(),d.push(x.x,x.y,x.z),f.push(z,1-A),M.push(p++)}y.push(M)}for(let B=0;B<s;B++)for(let M=0;M<r;M++){let A=y[M][B],X=y[M+1][B],j=y[M+1][B+1],z=y[M][B+1];h.push(A,X,z),h.push(X,j,z),S+=6}c.addGroup(m,S,0),m+=S}function _(x){let b=p,S=new Tt,w=new L,B=0,M=x===!0?t:e,A=x===!0?1:-1;for(let j=1;j<=s;j++)u.push(0,g*A,0),d.push(0,A,0),f.push(.5,.5),p++;let X=p;for(let j=0;j<=s;j++){let I=j/s*l+a,H=Math.cos(I),Q=Math.sin(I);w.x=M*Q,w.y=g*A,w.z=M*H,u.push(w.x,w.y,w.z),d.push(0,A,0),S.x=H*.5+.5,S.y=Q*.5*A+.5,f.push(S.x,S.y),p++}for(let j=0;j<s;j++){let z=b+j,I=X+j;x===!0?h.push(I,I+1,z):h.push(I+1,I,z),B+=3}c.addGroup(m,B,x===!0?1:2),m+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bo=class i extends ei{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qa=class i extends ke{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new L,x=new L,b=new L;for(let S=0;S<e.length;S+=3)f(e[S+0],_),f(e[S+1],x),f(e[S+2],b),l(_,x,b,v)}function l(v,_,x,b){let S=b+1,w=[];for(let B=0;B<=S;B++){w[B]=[];let M=v.clone().lerp(x,B/S),A=_.clone().lerp(x,B/S),X=S-B;for(let j=0;j<=X;j++)j===0&&B===S?w[B][j]=M:w[B][j]=M.clone().lerp(A,j/X)}for(let B=0;B<S;B++)for(let M=0;M<2*(S-B)-1;M++){let A=Math.floor(M/2);M%2===0?(d(w[B][A+1]),d(w[B+1][A]),d(w[B][A])):(d(w[B][A+1]),d(w[B+1][A+1]),d(w[B+1][A]))}}function c(v){let _=new L;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(v),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){let v=new L;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let x=g(v)/2/Math.PI+.5,b=m(v)/Math.PI+.5;o.push(x,1-b)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],x=o[v+2],b=o[v+4],S=Math.max(_,x,b),w=Math.min(_,x,b);S>.9&&w<.1&&(_<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,_){let x=v*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function p(){let v=new L,_=new L,x=new L,b=new L,S=new Tt,w=new Tt,B=new Tt;for(let M=0,A=0;M<r.length;M+=9,A+=6){v.set(r[M+0],r[M+1],r[M+2]),_.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),S.set(o[A+0],o[A+1]),w.set(o[A+2],o[A+3]),B.set(o[A+4],o[A+5]),b.copy(v).add(_).add(x).divideScalar(3);let X=g(b);y(S,A+0,v,X),y(w,A+2,_,X),y(B,A+4,x,X)}}function y(v,_,x,b){b<0&&v.x===1&&(o[_]=v.x-1),x.x===0&&x.z===0&&(o[_]=b/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Xa=class i extends qa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},xa=new L,Ma=new L,Dc=new L,ba=new ms,Ya=class extends ke{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(wr*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},f=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:y,b:g,c:m}=ba;if(y.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),ba.getNormal(Dc),u[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let _=(v+1)%3,x=u[v],b=u[_],S=ba[h[v]],w=ba[h[_]],B=`${x}_${b}`,M=`${b}_${x}`;M in d&&d[M]?(Dc.dot(d[M].normal)<=r&&(f.push(S.x,S.y,S.z),f.push(w.x,w.y,w.z)),d[M]=null):B in d||(d[B]={index0:c[v],index1:c[_],normal:Dc.clone()})}}for(let p in d)if(d[p]){let{index0:y,index1:g}=d[p];xa.fromBufferAttribute(a,y),Ma.fromBufferAttribute(a,g),f.push(xa.x,xa.y,xa.z),f.push(Ma.x,Ma.y,Ma.z)}this.setAttribute("position",new Kt(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var $a=class i extends qa{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var So=class i extends ke{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new L,d=new L,f=[],p=[],y=[],g=[];for(let m=0;m<=n;m++){let v=[],_=m/n,x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let S=b/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+_*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(S+x,1-_),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let _=h[m][v+1],x=h[m][v],b=h[m+1][v],S=h[m+1][v+1];(m!==0||o>0)&&f.push(_,x,S),(m!==n-1||l<Math.PI)&&f.push(x,b,S)}this.setIndex(f),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(y,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ka=class i extends ke{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new L,u=new L,d=new L;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){let y=p/s*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(y),u.y=(t+e*Math.cos(g))*Math.sin(y),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){let y=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,v=(s+1)*f+p;o.push(y,g,v),o.push(g,m,v)}this.setIndex(o),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Pe=class extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ff,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Sa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function V_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Br=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ch=class extends Br{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ju,endingEnd:Ju}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qu:r=t,a=2*e-n;break;case ju:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qu:o=t,l=2*n-e;break;case ju:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),y=p*p,g=y*p,m=-d*g+2*d*y-d*p,v=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*p+1,_=(-1-f)*g+(1.5+f)*y+.5*p,x=f*g-f*y;for(let b=0;b!==a;++b)r[b]=m*o[h+b]+v*o[c+b]+_*o[l+b]+x*o[u+b];return r}},hh=class extends Br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},uh=class extends Br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sa(e,this.TimeBufferType),this.values=Sa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Sa(t.times,Array),values:Sa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new uh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ch(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ea:e=this.InterpolantFactoryMethodDiscrete;break;case Ta:e=this.InterpolantFactoryMethodLinear;break;case lc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return lc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&V_(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===lc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let y=e[u+p];if(y!==e[d+p]||y!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};wi.prototype.TimeBufferType=Float32Array;wi.prototype.ValueBufferType=Float32Array;wi.prototype.DefaultInterpolation=Ta;var Hs=class extends wi{};Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Ea;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var dh=class extends wi{};dh.prototype.ValueTypeName="color";var fh=class extends wi{};fh.prototype.ValueTypeName="number";var ph=class extends Br{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ui.slerpFlat(r,0,o,c-a,o,c,l);return r}},wo=class extends wi{InterpolantFactoryMethodLinear(t){return new ph(this.times,this.values,this.getValueSize(),t)}};wo.prototype.ValueTypeName="quaternion";wo.prototype.DefaultInterpolation=Ta;wo.prototype.InterpolantFactoryMethodSmooth=void 0;var Vs=class extends wi{};Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Ea;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var mh=class extends wi{};mh.prototype.ValueTypeName="vector";var gh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},G_=new gh,yh=class{constructor(t){this.manager=t!==void 0?t:G_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};yh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Or=class extends Mn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Za=class extends Or{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},kc=new ge,Jd=new L,Qd=new L,Ja=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vo,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Jd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jd),Qd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qd),e.updateMatrixWorld(),kc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var jd=new ge,fo=new L,Nc=new L,_h=class extends Ja{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Tt(4,2),this._viewportCount=6,this._viewports=[new Ve(2,1,1,1),new Ve(0,1,1,1),new Ve(3,1,1,1),new Ve(1,1,1,1),new Ve(3,0,1,1),new Ve(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),fo.setFromMatrixPosition(t.matrixWorld),n.position.copy(fo),Nc.copy(n.position),Nc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Nc),n.updateMatrixWorld(),s.makeTranslation(-fo.x,-fo.y,-fo.z),jd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jd)}},zr=class extends Or{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _h}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},vh=class extends Ja{constructor(){super(new Dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qa=class extends Or{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new vh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},ja=class extends Or{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var tl=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=tf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=tf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function tf(){return(typeof performance>"u"?Date:performance).now()}var Ah="\\[\\]\\.:\\/",W_=new RegExp("["+Ah+"]","g"),Rh="[^"+Ah+"]",q_="[^"+Ah.replace("\\.","")+"]",X_=/((?:WC+[\/:])*)/.source.replace("WC",Rh),Y_=/(WCOD+)?/.source.replace("WCOD",q_),$_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),K_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),Z_=new RegExp("^"+X_+Y_+$_+K_+"$"),J_=["material","materials","bones","map"],xh=class{constructor(t,e,n){let s=n||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},He=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(W_,"")}static parseTrackName(t){let e=Z_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);J_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=xh;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mh);function rl(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Q_(i){let t=rl(i),e=new Uint8Array(256);for(let s=0;s<256;s++)e[s]=s;for(let s=255;s>0;s--){let r=Math.floor(t()*(s+1)),o=e[s];e[s]=e[r],e[r]=o}let n=new Uint8Array(512);for(let s=0;s<512;s++)n[s]=e[s&255];return n}var Eo=i=>i*i*i*(i*(i*6-15)+10),Oi=(i,t,e)=>i+(t-i)*e;function sl(i,t,e){switch(i&7){case 0:return t+e;case 1:return-t+e;case 2:return t-e;case 3:return-t-e;case 4:return t;case 5:return-t;case 6:return e;default:return-e}}function $n(i){let t=Q_(i);return function(e,n){let s=Math.floor(e)&255,r=Math.floor(n)&255,o=e-Math.floor(e),a=n-Math.floor(n),l=Eo(o),c=Eo(a),h=t[t[s]+r],u=t[t[s]+r+1],d=t[t[s+1]+r],f=t[t[s+1]+r+1],p=Oi(sl(h,o,a),sl(d,o-1,a),l),y=Oi(sl(u,o,a-1),sl(f,o-1,a-1),l);return Oi(p,y,c)*.7}}function Ms(i,t,e,n){let s=n+i*374761393+t*668265263+e*2147483647;return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967296}function Ch(i){return function(t,e,n){let s=Math.floor(t),r=Math.floor(e),o=Math.floor(n),a=t-s,l=e-r,c=n-o,h=Eo(a),u=Eo(l),d=Eo(c),f=Ms(s,r,o,i),p=Ms(s+1,r,o,i),y=Ms(s,r+1,o,i),g=Ms(s+1,r+1,o,i),m=Ms(s,r,o+1,i),v=Ms(s+1,r,o+1,i),_=Ms(s,r+1,o+1,i),x=Ms(s+1,r+1,o+1,i),b=Oi(f,p,h),S=Oi(y,g,h),w=Oi(m,v,h),B=Oi(_,x,h);return Oi(Oi(b,S,u),Oi(w,B,u),d)}}function In(i,t,e,n=4,s=2,r=.5){let o=1,a=1,l=0,c=0;for(let h=0;h<n;h++)l+=i(t*a,e*a)*o,c+=o,o*=r,a*=s;return l/c}function ol(i,t,e,n=4,s=2.05,r=.52){let o=1,a=1,l=0,c=0;for(let h=0;h<n;h++){let u=1-Math.abs(i(t*a,e*a));u*=u,l+=u*o,c+=o,o*=r,a*=s}return l/c}function di(i,t,e){return i<t?t:i>e?e:i}function bn(i,t,e){let n=di((e-i)/(t-i),0,1);return n*n*(3-2*n)}function bt(i,t,e){let n=e+Math.imul(i,374761393)+Math.imul(t,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}var al=["grass_top","grass_side","dirt","stone","cobble","sand","sandstone_side","sandstone_top","gravel","log_oak_side","log_oak_top","planks_oak","leaves_oak","log_birch_side","log_birch_top","leaves_birch","log_spruce_side","log_spruce_top","leaves_spruce","snow_top","snow_side","ice","bedrock","coal_ore","iron_ore","gold_ore","mossy_cobble","stone_bricks","glowstone","clay","tall_grass","flower_red","flower_yellow","cactus_side","cactus_top","planks_dark","leaves_dark","obsidian","water_top","unknown","glass","planks_birch","planks_spruce","wool_white","wool_red","wool_blue","torch","crafting_top","crafting_side","furnace_top","furnace_side","chest_top","chest_side","bricks","polished_stone","lantern","mossy_bricks","cherry_log_side","cherry_log_top","cherry_leaves","planks_cherry","diamond_ore","wool_yellow","wool_black","deepslate","cobbled_deepslate","deepslate_bricks","polished_deepslate","gold_block","iron_block","coal_block","emerald_ore","emerald_block","lapis_ore","lapis_block","terracotta","wool_green","wool_orange","wool_cyan","wool_purple","wool_pink","moss_block","hay_top","hay_side","bookshelf","cornflower","dead_bush","lily_pad","pumpkin_side","pumpkin_top","pumpkin_face","granite","polished_granite","andesite","polished_andesite","diorite","polished_diorite","wool_lime","wool_brown","smooth_stone","basalt","polished_basalt","tuff","calcite","packed_ice","mud","rail","netherrack","soul_sand","quartz_ore","ancient_debris","blackstone","polished_blackstone","lava","portal","ember_core"],R=Object.fromEntries(al.map((i,t)=>[i,t])),Se=[{id:0,key:"air",name:"\u7A7A\u6C14",solid:!1,opaque:!1,transparent:!0},{id:1,key:"grass",name:"\u8349\u65B9\u5757",top:R.grass_top,side:R.grass_side,bottom:R.dirt,solid:!0,opaque:!0,hardness:.42,particle:7314495},{id:2,key:"dirt",name:"\u6CE5\u571F",top:R.dirt,side:R.dirt,bottom:R.dirt,solid:!0,opaque:!0,hardness:.4,particle:8017462},{id:3,key:"stone",name:"\u77F3\u5934",top:R.stone,side:R.stone,bottom:R.stone,solid:!0,opaque:!0,hardness:1.15,particle:9080208},{id:4,key:"cobblestone",name:"\u5706\u77F3",top:R.cobble,side:R.cobble,bottom:R.cobble,solid:!0,opaque:!0,hardness:1.05,particle:8290949},{id:5,key:"sand",name:"\u6C99\u5B50",top:R.sand,side:R.sand,bottom:R.sand,solid:!0,opaque:!0,hardness:.35,particle:14206867},{id:6,key:"sandstone",name:"\u7802\u5CA9",top:R.sandstone_top,side:R.sandstone_side,bottom:R.sandstone_top,solid:!0,opaque:!0,hardness:.8,particle:13482887},{id:7,key:"gravel",name:"\u6C99\u783E",top:R.gravel,side:R.gravel,bottom:R.gravel,solid:!0,opaque:!0,hardness:.55,particle:9143673},{id:8,key:"oak_log",name:"\u6A61\u6728\u539F\u6728",top:R.log_oak_top,side:R.log_oak_side,bottom:R.log_oak_top,solid:!0,opaque:!0,hardness:.85,particle:8150070},{id:9,key:"oak_planks",name:"\u6A61\u6728\u6728\u677F",top:R.planks_oak,side:R.planks_oak,bottom:R.planks_oak,solid:!0,opaque:!0,hardness:.75,particle:11568462},{id:10,key:"oak_leaves",name:"\u6A61\u6811\u6811\u53F6",top:R.leaves_oak,side:R.leaves_oak,bottom:R.leaves_oak,solid:!0,cutout:!0,cullSame:!0,sway:.3,hardness:.2,particle:5340719},{id:11,key:"water",name:"\u6C34",top:R.water_top,side:R.water_top,bottom:R.water_top,solid:!1,water:!0,transparent:!0},{id:12,key:"snow",name:"\u96EA\u5757",top:R.snow_top,side:R.snow_side,bottom:R.snow_top,solid:!0,opaque:!0,hardness:.4,particle:15266555},{id:13,key:"ice",name:"\u51B0",top:R.ice,side:R.ice,bottom:R.ice,solid:!0,opaque:!0,hardness:.6,particle:11131116},{id:14,key:"bedrock",name:"\u57FA\u5CA9",top:R.bedrock,side:R.bedrock,bottom:R.bedrock,solid:!0,opaque:!0,hardness:999,particle:3882821},{id:15,key:"coal_ore",name:"\u7164\u77FF\u77F3",top:R.coal_ore,side:R.coal_ore,bottom:R.coal_ore,solid:!0,opaque:!0,hardness:1.2,particle:7238263},{id:16,key:"iron_ore",name:"\u94C1\u77FF\u77F3",top:R.iron_ore,side:R.iron_ore,bottom:R.iron_ore,solid:!0,opaque:!0,hardness:1.35,particle:10125940},{id:17,key:"gold_ore",name:"\u91D1\u77FF\u77F3",top:R.gold_ore,side:R.gold_ore,bottom:R.gold_ore,solid:!0,opaque:!0,hardness:1.35,particle:12098133},{id:18,key:"mossy_cobblestone",name:"\u82D4\u77F3",top:R.mossy_cobble,side:R.mossy_cobble,bottom:R.mossy_cobble,solid:!0,opaque:!0,hardness:1,particle:7176026},{id:19,key:"stone_bricks",name:"\u77F3\u7816",top:R.stone_bricks,side:R.stone_bricks,bottom:R.stone_bricks,solid:!0,opaque:!0,hardness:1.1,particle:8685708},{id:20,key:"glowstone",name:"\u8424\u77F3",top:R.glowstone,side:R.glowstone,bottom:R.glowstone,solid:!0,opaque:!0,hardness:.5,emissive:1,light:1,particle:16766074},{id:21,key:"clay",name:"\u9ECF\u571F",top:R.clay,side:R.clay,bottom:R.clay,solid:!0,opaque:!0,hardness:.5,particle:10134956},{id:22,key:"tall_grass",name:"\u9AD8\u8349",top:R.tall_grass,side:R.tall_grass,bottom:R.tall_grass,solid:!1,cross:!0,cutout:!0,sway:1,hardness:.05,particle:7314495},{id:23,key:"flower_red",name:"\u865E\u7F8E\u4EBA",top:R.flower_red,side:R.flower_red,bottom:R.flower_red,solid:!1,cross:!0,cutout:!0,sway:1,hardness:.05,particle:12600111},{id:24,key:"flower_yellow",name:"\u84B2\u516C\u82F1",top:R.flower_yellow,side:R.flower_yellow,bottom:R.flower_yellow,solid:!1,cross:!0,cutout:!0,sway:1,hardness:.05,particle:14861116},{id:25,key:"cactus",name:"\u4ED9\u4EBA\u638C",top:R.cactus_top,side:R.cactus_side,bottom:R.cactus_top,solid:!0,opaque:!0,hardness:.55,particle:5208629},{id:26,key:"birch_log",name:"\u767D\u6866\u539F\u6728",top:R.log_birch_top,side:R.log_birch_side,bottom:R.log_birch_top,solid:!0,opaque:!0,hardness:.85,particle:14078660},{id:27,key:"birch_leaves",name:"\u767D\u6866\u6811\u53F6",top:R.leaves_birch,side:R.leaves_birch,bottom:R.leaves_birch,solid:!0,cutout:!0,cullSame:!0,sway:.3,hardness:.2,particle:8165948},{id:28,key:"spruce_log",name:"\u4E91\u6749\u539F\u6728",top:R.log_spruce_top,side:R.log_spruce_side,bottom:R.log_spruce_top,solid:!0,opaque:!0,hardness:.85,particle:5980716},{id:29,key:"spruce_leaves",name:"\u4E91\u6749\u6811\u53F6",top:R.leaves_spruce,side:R.leaves_spruce,bottom:R.leaves_spruce,solid:!0,cutout:!0,cullSame:!0,sway:.28,hardness:.2,particle:4022322},{id:30,key:"glass",name:"\u73BB\u7483",top:R.glass,side:R.glass,bottom:R.glass,solid:!0,glass:!0,transparent:!0,hardness:.35,particle:13625586},{id:31,key:"birch_planks",name:"\u767D\u6866\u6728\u677F",top:R.planks_birch,side:R.planks_birch,bottom:R.planks_birch,solid:!0,opaque:!0,hardness:.75,particle:13154705},{id:32,key:"spruce_planks",name:"\u4E91\u6749\u6728\u677F",top:R.planks_spruce,side:R.planks_spruce,bottom:R.planks_spruce,solid:!0,opaque:!0,hardness:.75,particle:8215611},{id:33,key:"wool_white",name:"\u767D\u8272\u7F8A\u6BDB",top:R.wool_white,side:R.wool_white,bottom:R.wool_white,solid:!0,opaque:!0,hardness:.4,particle:15527922},{id:34,key:"wool_red",name:"\u7EA2\u8272\u7F8A\u6BDB",top:R.wool_red,side:R.wool_red,bottom:R.wool_red,solid:!0,opaque:!0,hardness:.4,particle:12077642},{id:35,key:"wool_blue",name:"\u84DD\u8272\u7F8A\u6BDB",top:R.wool_blue,side:R.wool_blue,bottom:R.wool_blue,solid:!0,opaque:!0,hardness:.4,particle:4878256},{id:36,key:"torch",name:"\u706B\u628A",top:R.torch,side:R.torch,bottom:R.torch,solid:!1,cross:!0,cutout:!0,emissive:1,light:1,hardness:.05,particle:16761962},{id:37,key:"crafting_table",name:"\u5DE5\u4F5C\u53F0",top:R.crafting_top,side:R.crafting_side,bottom:R.crafting_top,solid:!0,opaque:!0,hardness:.8,particle:11108687,interactive:"crafting"},{id:38,key:"furnace",name:"\u7194\u7089",top:R.furnace_top,side:R.furnace_side,bottom:R.furnace_top,solid:!0,opaque:!0,hardness:1.2,particle:8224900,interactive:"furnace"},{id:39,key:"chest",name:"\u7BB1\u5B50",top:R.chest_top,side:R.chest_side,bottom:R.chest_top,solid:!0,opaque:!0,hardness:.7,particle:10253364,interactive:"chest"},{id:40,key:"obsidian",name:"\u9ED1\u66DC\u77F3",top:R.obsidian,side:R.obsidian,bottom:R.obsidian,solid:!0,opaque:!0,hardness:6.5,particle:3813202},{id:41,key:"bricks",name:"\u7EA2\u7816\u5757",top:R.bricks,side:R.bricks,bottom:R.bricks,solid:!0,opaque:!0,hardness:1.15,particle:10246724},{id:42,key:"polished_stone",name:"\u629B\u5149\u77F3",top:R.polished_stone,side:R.polished_stone,bottom:R.polished_stone,solid:!0,opaque:!0,hardness:1.05,particle:10659498},{id:43,key:"lantern",name:"\u706F\u7B3C",top:R.lantern,side:R.lantern,bottom:R.lantern,solid:!0,opaque:!0,hardness:.5,emissive:1,light:1,particle:16764806},{id:44,key:"mossy_bricks",name:"\u82D4\u77F3\u7816",top:R.mossy_bricks,side:R.mossy_bricks,bottom:R.mossy_bricks,solid:!0,opaque:!0,hardness:1.1,particle:7635036},{id:45,key:"cherry_log",name:"\u6A31\u82B1\u539F\u6728",top:R.cherry_log_top,side:R.cherry_log_side,bottom:R.cherry_log_top,solid:!0,opaque:!0,hardness:.85,particle:8015944},{id:46,key:"cherry_leaves",name:"\u6A31\u82B1\u6811\u53F6",top:R.cherry_leaves,side:R.cherry_leaves,bottom:R.cherry_leaves,solid:!0,cutout:!0,cullSame:!0,sway:.34,hardness:.2,particle:15115192},{id:47,key:"cherry_planks",name:"\u6A31\u82B1\u6728\u677F",top:R.planks_cherry,side:R.planks_cherry,bottom:R.planks_cherry,solid:!0,opaque:!0,hardness:.75,particle:13537182},{id:48,key:"diamond_ore",name:"\u94BB\u77F3\u77FF\u77F3",top:R.diamond_ore,side:R.diamond_ore,bottom:R.diamond_ore,solid:!0,opaque:!0,hardness:2.2,particle:733e4},{id:49,key:"wool_yellow",name:"\u9EC4\u8272\u7F8A\u6BDB",top:R.wool_yellow,side:R.wool_yellow,bottom:R.wool_yellow,solid:!0,opaque:!0,hardness:.4,particle:14204238},{id:50,key:"wool_black",name:"\u9ED1\u8272\u7F8A\u6BDB",top:R.wool_black,side:R.wool_black,bottom:R.wool_black,solid:!0,opaque:!0,hardness:.4,particle:3817285},{id:51,key:"deepslate",name:"\u6DF1\u677F\u5CA9",top:R.deepslate,side:R.deepslate,bottom:R.deepslate,solid:!0,opaque:!0,hardness:1.7,particle:3816514},{id:52,key:"cobbled_deepslate",name:"\u6DF1\u677F\u5CA9\u5706\u77F3",top:R.cobbled_deepslate,side:R.cobbled_deepslate,bottom:R.cobbled_deepslate,solid:!0,opaque:!0,hardness:1.6,particle:4474702},{id:53,key:"deepslate_bricks",name:"\u6DF1\u677F\u5CA9\u7816",top:R.deepslate_bricks,side:R.deepslate_bricks,bottom:R.deepslate_bricks,solid:!0,opaque:!0,hardness:1.65,particle:3948358},{id:54,key:"polished_deepslate",name:"\u629B\u5149\u6DF1\u677F\u5CA9",top:R.polished_deepslate,side:R.polished_deepslate,bottom:R.polished_deepslate,solid:!0,opaque:!0,hardness:1.65,particle:4343116},{id:55,key:"gold_block",name:"\u91D1\u5757",top:R.gold_block,side:R.gold_block,bottom:R.gold_block,solid:!0,opaque:!0,hardness:1.4,particle:14200380},{id:56,key:"iron_block",name:"\u94C1\u5757",top:R.iron_block,side:R.iron_block,bottom:R.iron_block,solid:!0,opaque:!0,hardness:1.4,particle:13159634},{id:57,key:"coal_block",name:"\u7164\u70AD\u5757",top:R.coal_block,side:R.coal_block,bottom:R.coal_block,solid:!0,opaque:!0,hardness:1.3,particle:2895667},{id:58,key:"emerald_ore",name:"\u7EFF\u5B9D\u77F3\u77FF\u77F3",top:R.emerald_ore,side:R.emerald_ore,bottom:R.emerald_ore,solid:!0,opaque:!0,hardness:1.9,particle:5877882},{id:59,key:"emerald_block",name:"\u7EFF\u5B9D\u77F3\u5757",top:R.emerald_block,side:R.emerald_block,bottom:R.emerald_block,solid:!0,opaque:!0,hardness:1.5,particle:3718776},{id:60,key:"lapis_ore",name:"\u9752\u91D1\u77F3\u77FF\u77F3",top:R.lapis_ore,side:R.lapis_ore,bottom:R.lapis_ore,solid:!0,opaque:!0,hardness:1.8,particle:4878256},{id:61,key:"lapis_block",name:"\u9752\u91D1\u77F3\u5757",top:R.lapis_block,side:R.lapis_block,bottom:R.lapis_block,solid:!0,opaque:!0,hardness:1.5,particle:3429542},{id:62,key:"terracotta",name:"\u9676\u74E6",top:R.terracotta,side:R.terracotta,bottom:R.terracotta,solid:!0,opaque:!0,hardness:.85,particle:10902596},{id:63,key:"wool_green",name:"\u7EFF\u8272\u7F8A\u6BDB",top:R.wool_green,side:R.wool_green,bottom:R.wool_green,solid:!0,opaque:!0,hardness:.4,particle:6330942},{id:64,key:"wool_orange",name:"\u6A59\u8272\u7F8A\u6BDB",top:R.wool_orange,side:R.wool_orange,bottom:R.wool_orange,solid:!0,opaque:!0,hardness:.4,particle:14057004},{id:65,key:"wool_cyan",name:"\u9752\u8272\u7F8A\u6BDB",top:R.wool_cyan,side:R.wool_cyan,bottom:R.wool_cyan,solid:!0,opaque:!0,hardness:.4,particle:4758694},{id:66,key:"wool_purple",name:"\u7D2B\u8272\u7F8A\u6BDB",top:R.wool_purple,side:R.wool_purple,bottom:R.wool_purple,solid:!0,opaque:!0,hardness:.4,particle:8407720},{id:67,key:"wool_pink",name:"\u7C89\u8272\u7F8A\u6BDB",top:R.wool_pink,side:R.wool_pink,bottom:R.wool_pink,solid:!0,opaque:!0,hardness:.4,particle:14716072},{id:68,key:"moss_block",name:"\u82D4\u85D3\u5757",top:R.moss_block,side:R.moss_block,bottom:R.moss_block,solid:!0,opaque:!0,hardness:.45,particle:6060600},{id:69,key:"hay_block",name:"\u5E72\u8349\u6346",top:R.hay_top,side:R.hay_side,bottom:R.hay_top,solid:!0,opaque:!0,hardness:.5,particle:12886082},{id:70,key:"bookshelf",name:"\u4E66\u67B6",top:R.bookshelf,side:R.bookshelf,bottom:R.bookshelf,solid:!0,opaque:!0,hardness:.8,particle:9200696},{id:71,key:"cornflower",name:"\u77E2\u8F66\u83CA",top:R.cornflower,side:R.cornflower,bottom:R.cornflower,solid:!1,cross:!0,cutout:!0,sway:1,hardness:.05,particle:5798610},{id:72,key:"dead_bush",name:"\u67AF\u840E\u704C\u6728",top:R.dead_bush,side:R.dead_bush,bottom:R.dead_bush,solid:!1,cross:!0,cutout:!0,sway:.8,hardness:.05,particle:7755834},{id:73,key:"lily_pad",name:"\u7761\u83B2",top:R.lily_pad,side:R.lily_pad,bottom:R.lily_pad,solid:!1,cross:!0,cutout:!0,sway:.4,hardness:.05,particle:5540410},{id:74,key:"pumpkin",name:"\u5357\u74DC",top:R.pumpkin_top,side:R.pumpkin_side,bottom:R.pumpkin_top,solid:!0,opaque:!0,hardness:.9,particle:13005342},{id:75,key:"carved_pumpkin",name:"\u5357\u74DC\u706F",top:R.pumpkin_top,side:R.pumpkin_face,bottom:R.pumpkin_top,solid:!0,opaque:!0,hardness:.9,particle:13005342},{id:76,key:"granite",name:"\u82B1\u5C97\u5CA9",top:R.granite,side:R.granite,bottom:R.granite,solid:!0,opaque:!0,hardness:1.15,particle:9923680},{id:77,key:"polished_granite",name:"\u629B\u5149\u82B1\u5C97\u5CA9",top:R.polished_granite,side:R.polished_granite,bottom:R.polished_granite,solid:!0,opaque:!0,hardness:1.1,particle:10384488},{id:78,key:"andesite",name:"\u5B89\u5C71\u5CA9",top:R.andesite,side:R.andesite,bottom:R.andesite,solid:!0,opaque:!0,hardness:1.2,particle:8422536},{id:79,key:"polished_andesite",name:"\u629B\u5149\u5B89\u5C71\u5CA9",top:R.polished_andesite,side:R.polished_andesite,bottom:R.polished_andesite,solid:!0,opaque:!0,hardness:1.15,particle:9080466},{id:80,key:"diorite",name:"\u95EA\u957F\u5CA9",top:R.diorite,side:R.diorite,bottom:R.diorite,solid:!0,opaque:!0,hardness:1.2,particle:13027530},{id:81,key:"polished_diorite",name:"\u629B\u5149\u95EA\u957F\u5CA9",top:R.polished_diorite,side:R.polished_diorite,bottom:R.polished_diorite,solid:!0,opaque:!0,hardness:1.15,particle:13685460},{id:82,key:"wool_lime",name:"\u9EC4\u7EFF\u8272\u7F8A\u6BDB",top:R.wool_lime,side:R.wool_lime,bottom:R.wool_lime,solid:!0,opaque:!0,hardness:.4,particle:8827962},{id:83,key:"wool_brown",name:"\u68D5\u8272\u7F8A\u6BDB",top:R.wool_brown,side:R.wool_brown,bottom:R.wool_brown,solid:!0,opaque:!0,hardness:.4,particle:7623734},{id:84,key:"smooth_stone",name:"\u5E73\u6ED1\u77F3\u5934",top:R.smooth_stone,side:R.smooth_stone,bottom:R.smooth_stone,solid:!0,opaque:!0,hardness:1.05,particle:11185328},{id:85,key:"basalt",name:"\u7384\u6B66\u5CA9",top:R.basalt,side:R.basalt,bottom:R.basalt,solid:!0,opaque:!0,hardness:1.3,particle:4869204},{id:86,key:"polished_basalt",name:"\u629B\u5149\u7384\u6B66\u5CA9",top:R.polished_basalt,side:R.polished_basalt,bottom:R.polished_basalt,solid:!0,opaque:!0,hardness:1.25,particle:5395548},{id:87,key:"tuff",name:"\u51DD\u7070\u5CA9",top:R.tuff,side:R.tuff,bottom:R.tuff,solid:!0,opaque:!0,hardness:1.1,particle:7238248},{id:88,key:"calcite",name:"\u65B9\u89E3\u77F3",top:R.calcite,side:R.calcite,bottom:R.calcite,solid:!0,opaque:!0,hardness:.9,particle:13684940},{id:89,key:"packed_ice",name:"\u6D6E\u51B0",top:R.packed_ice,side:R.packed_ice,bottom:R.packed_ice,solid:!0,opaque:!0,hardness:.7,particle:10473706},{id:90,key:"mud",name:"\u6CE5\u5DF4",top:R.mud,side:R.mud,bottom:R.mud,solid:!0,opaque:!0,hardness:.5,particle:5916214},{id:91,key:"bed",name:"\u5E8A",top:R.wool_red,side:R.wool_red,bottom:R.planks_oak,solid:!0,opaque:!0,hardness:.35,particle:12077642,interactive:"bed"},{id:92,key:"rail",name:"\u94C1\u8F68",top:R.rail,side:R.rail,bottom:R.rail,solid:!0,opaque:!0,hardness:.55,particle:9071162},{id:93,key:"netherrack",name:"\u5730\u72F1\u5CA9",top:R.netherrack,side:R.netherrack,bottom:R.netherrack,solid:!0,opaque:!0,hardness:.5,particle:8007728},{id:94,key:"soul_sand",name:"\u7075\u9B42\u6C99",top:R.soul_sand,side:R.soul_sand,bottom:R.soul_sand,solid:!0,opaque:!0,hardness:.5,particle:6967360},{id:95,key:"quartz_ore",name:"\u4E0B\u754C\u77F3\u82F1\u77FF",top:R.quartz_ore,side:R.quartz_ore,bottom:R.quartz_ore,solid:!0,opaque:!0,hardness:1.3,particle:13351076},{id:96,key:"ancient_debris",name:"\u8FDC\u53E4\u6B8B\u9AB8",top:R.ancient_debris,side:R.ancient_debris,bottom:R.ancient_debris,solid:!0,opaque:!0,hardness:2.6,particle:6046776},{id:97,key:"blackstone",name:"\u9ED1\u77F3",top:R.blackstone,side:R.blackstone,bottom:R.blackstone,solid:!0,opaque:!0,hardness:1.3,particle:3748410},{id:98,key:"polished_blackstone",name:"\u629B\u5149\u9ED1\u77F3",top:R.polished_blackstone,side:R.polished_blackstone,bottom:R.polished_blackstone,solid:!0,opaque:!0,hardness:1.2,particle:4603978},{id:99,key:"lava",name:"\u7194\u5CA9",top:R.lava,side:R.lava,bottom:R.lava,solid:!1,transparent:!0,emissive:1,light:1,lava:!0,hardness:999,particle:16742950},{id:100,key:"abyss_portal",name:"\u7194\u754C\u4F20\u9001\u95E8",top:R.portal,side:R.portal,bottom:R.portal,solid:!1,transparent:!0,emissive:1,light:1,hardness:999,particle:10116351,interactive:"portal"},{id:101,key:"ember_core",name:"\u7194\u5FC3",top:R.ember_core,side:R.ember_core,bottom:R.ember_core,solid:!0,opaque:!0,emissive:1,light:1,hardness:999,particle:16753210,interactive:"core"}],_2=Se.length;var on=11;function To(i){return i!==0&&Se[i].solid}function Gs(i){if(i===0)return!1;let t=Se[i];return t.solid===!0&&!t.cutout&&!t.cross&&!t.water&&!t.glass}var D=30,Sn=120,je=4,ns=128,Ei=11,de=Ei*ns,S2=Sn/D,j_={grass_top:.86,grass_side:.88,dirt:.92,stone:.82,cobble:.78,sand:.95,sandstone_side:.9,sandstone_top:.93,gravel:.9,log_oak_side:.74,log_oak_top:.7,planks_oak:.62,leaves_oak:.74,log_birch_side:.72,log_birch_top:.68,leaves_birch:.72,log_spruce_side:.76,log_spruce_top:.72,leaves_spruce:.76,snow_top:.52,snow_side:.6,ice:.1,bedrock:.9,coal_ore:.76,iron_ore:.7,gold_ore:.58,mossy_cobble:.82,stone_bricks:.8,glowstone:.4,clay:.7,tall_grass:.8,flower_red:.8,flower_yellow:.8,cactus_side:.78,cactus_top:.78,planks_dark:.62,leaves_dark:.76,obsidian:.2,water_top:.05,unknown:.8,glass:.08,planks_birch:.6,planks_spruce:.62,wool_white:.96,wool_red:.96,wool_blue:.96,torch:.7,crafting_top:.66,crafting_side:.7,furnace_top:.7,furnace_side:.8,chest_top:.6,chest_side:.62,bricks:.88,polished_stone:.42,lantern:.5,mossy_bricks:.86,cherry_log_side:.78,cherry_log_top:.72,cherry_leaves:.76,planks_cherry:.6,diamond_ore:.5,wool_yellow:.96,wool_black:.96,deepslate:.8,cobbled_deepslate:.76,deepslate_bricks:.78,polished_deepslate:.38,gold_block:.22,iron_block:.24,coal_block:.7,emerald_ore:.5,emerald_block:.26,lapis_ore:.55,lapis_block:.36,terracotta:.9,wool_green:.96,wool_orange:.96,wool_cyan:.96,wool_purple:.96,wool_pink:.96,wool_lime:.96,wool_brown:.96,moss_block:.92,hay_top:.94,hay_side:.94,bookshelf:.66,cornflower:.8,dead_bush:.86,lily_pad:.7,pumpkin_side:.86,pumpkin_top:.86,pumpkin_face:.86,granite:.8,polished_granite:.4,andesite:.82,polished_andesite:.44,diorite:.82,polished_diorite:.42,smooth_stone:.36,rail:.42,netherrack:.9,soul_sand:.95,quartz_ore:.72,ancient_debris:.78,blackstone:.62,polished_blackstone:.3,lava:.35,portal:.1,ember_core:.2},tv={ice:.05,gold_ore:.15,obsidian:.2,gold_block:.6,iron_block:.75,emerald_block:.2,lapis_block:.15};function ev(i){return[i>>16&255,i>>8&255,i&255]}function fe(i,t){return[Math.min(255,i[0]*t),Math.min(255,i[1]*t),Math.min(255,i[2]*t)]}function Ws(i,t,e){return[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e]}var kh=class{constructor(t){this.size=D,this.data=new Uint8ClampedArray(D*D*4),this.rand=rl(t),this.noise=rl(t*7919+13),this.ox=Math.floor(this.rand()*1e3)}idx(t,e){return(e*D+t)*4}set(t,e,n,s=255){if(t<0||e<0||t>=D||e>=D)return;let r=this.idx(t,e);this.data[r]=n[0],this.data[r+1]=n[1],this.data[r+2]=n[2],this.data[r+3]=s}get(t,e){let n=this.idx((t+D)%D,(e+D)%D);return[this.data[n],this.data[n+1],this.data[n+2],this.data[n+3]]}fill(t,e=255){for(let n=0;n<D;n++)for(let s=0;s<D;s++)this.set(s,n,t,e)}grain(t,e,n=255){for(let s=0;s<D;s++)for(let r=0;r<D;r++){let o=(this.rand()-.5)*e;this.set(r,s,[t[0]+o,t[1]+o,t[2]+o],n)}}blotch(t,e,n,s,r=255){for(let o=0;o<n;o++){let a=this.rand()*D,l=this.rand()*D,c=s*(.4+this.rand()*.8),h=(this.rand()-.5)*e;for(let u=Math.floor(l-c);u<=l+c;u++)for(let d=Math.floor(a-c);d<=a+c;d++)(d-a)**2+(u-l)**2<=c*c&&this.set(d,u,[t[0]+h,t[1]+h,t[2]+h],r)}}line(t,e,n,s,r,o=255){let a=Math.abs(n-t),l=Math.abs(s-e),c=t<n?1:-1,h=e<s?1:-1,u=a-l,d=0;for(;d++<200&&(this.set(t,e,r,o),!(t===n&&e===s));){let f=u*2;f>-l&&(u-=l,t+=c),f<a&&(u+=a,e+=h)}}rect(t,e,n,s,r,o=255){for(let a=e;a<e+s;a++)for(let l=t;l<t+n;l++)this.set(l,a,r,o)}ellipse(t,e,n,s,r,o=255){for(let a=Math.floor(e-s);a<=e+s;a++)for(let l=Math.floor(t-n);l<=t+n;l++){let c=(l-t)/n,h=(a-e)/s;c*c+h*h<=1&&this.set(l,a,r,o)}}};function nv(i,t){let e=[76,108,50];i.grain(e,22);for(let n=0;n<170;n++){let s=Math.floor(t()*D),r=Math.floor(t()*D),o=t(),a=o>.72?[96,122,56]:o>.38?[64,92,42]:[84,100,46];i.set(s,r,fe(a,.9+t()*.25))}for(let n=0;n<7;n++){let s=Math.floor(t()*D);i.line(s,24,s+(t()>.5?1:0),29,[64,94,42],120)}}function Uh(i,t){let e=ev(8017462);i.grain(e,18),i.blotch([104,76,48],12,14,2.2);for(let n=0;n<26;n++){let s=t()>.5?[142,108,72]:[88,62,40];i.set(Math.floor(t()*D),Math.floor(t()*D),s)}for(let n=0;n<5;n++)i.ellipse(t()*D,t()*D,.9+t(),.7,[150,140,124],190)}function iv(i,t){Uh(i,t);let e=[];for(let n=0;n<D;n++){let s=Math.sin(n*.7+t()*.3)*2+t()*3;e[n]=Math.floor(8+s)}for(let n=0;n<D;n++){let s=e[n];for(let r=0;r<s;r++){let o=Ws([80,116,54],[58,88,40],r/s);i.set(n,r,o)}i.set(n,s,[46,72,34]),t()>.55&&i.set(n,s+1,[58,84,38],160)}}function cl(i,t){let e=[126,128,131];i.grain(e,15),i.blotch([112,114,118],10,11,3);for(let n=0;n<20;n++)i.set(Math.floor(t()*D),Math.floor(t()*D),[148,150,152]);for(let n=0;n<4;n++){let s=t()*D,r=t()*D;for(let o=0;o<6;o++)i.set(Math.floor(s),Math.floor(r),[96,98,101]),s+=(t()-.5)*3.2,r+=(t()-.35)*2.6}}function Ph(i,t,e=!1,n=!1){i.fill(n?[34,36,41]:[62,64,67]);let s=5,r=5;for(let o=0;o<r;o++)for(let a=0;a<s;a++){let l=5+Math.floor(t()*2),c=5+Math.floor(t()*2),h=a*6+Math.floor(t()*2)-1,u=o*6+Math.floor(t()*2)-1,d=n?66+Math.floor(t()*24):118+Math.floor(t()*34),f=n?[d,d+2,d+6]:[d,d+2,d+4];for(let p=0;p<c;p++)for(let y=0;y<l;y++){let m=y===0||p===0||y===l-1||p===c-1?fe(f,.72):p===1?fe(f,1.12):f;i.set(h+y,u+p,m)}}if(e)for(let o=0;o<20;o++){let a=t()*D,l=t()*D,c=2+t()*3;for(let h=Math.floor(l-c);h<=l+c;h++)for(let u=Math.floor(a-c);u<=a+c;u++)(u-a)**2+(h-l)**2<c*c&&t()>.25&&i.set(u,h,Ws([88,118,62],[64,96,46],t()))}}function ll(i,t,e=!1){let n=[198,180,132];i.grain(n,16);for(let s=0;s<90;s++)i.set(Math.floor(t()*D),Math.floor(t()*D),t()>.5?[230,216,172]:[193,175,128]);if(e)for(let s=4;s<D;s+=7)for(let r=0;r<D;r++)t()>.3&&i.set(r,s+Math.floor(t()*2),[188,168,118],150)}function sv(i,t){ll(i,t);for(let e=0;e<D;e++){let n=Math.sin(e*.9)*.5+.5;for(let s=0;s<D;s++){let r=i.get(s,e),o=.92+n*.1;i.set(s,e,[r[0]*o,r[1]*o,r[2]*o])}}for(let e=6;e<D;e+=10)i.line(0,e,D-1,e+(t()>.5?1:0),[172,148,96],130)}function rv(i,t){ll(i,t,!0);for(let e=0;e<3;e++)i.line(0,8+e*7,D-1,8+e*7+(t()>.5?1:0),[190,170,118],90)}function ov(i,t){i.fill([92,88,82]);for(let e=0;e<46;e++){let n=t()*D,s=t()*D,r=1+t()*2.4,o=110+t()*60;i.ellipse(n,s,r,r*(.7+t()*.5),[o,o*.97,o*.9]),i.set(Math.floor(n-r*.3),Math.floor(s-r*.3),[o+22,o+20,o+14])}}function Lh(i,t,e=!1,n=!1){if(n){i.grain([214,210,197],14);for(let r=0;r<15;r++){let o=Math.floor(t()*D),a=Math.floor(t()*D),l=2+Math.floor(t()*4);i.rect(o,a,l,1,[44,42,38],220),t()>.6&&i.rect(o+1,a+1,Math.max(1,l-2),1,[70,66,60],150)}for(let r=0;r<D;r+=7)i.line(r,0,r+1,D-1,[190,186,172],90);return}let s=e?[74,53,37]:[108,79,48];i.grain(s,16);for(let r=0;r<D;r++){if(t()>.62){let o=0;for(;o<D;){let a=2+Math.floor(t()*5);i.rect(r,o,1,a,fe(s,e?.65:.7),200),o+=a+1+Math.floor(t()*3)}}if(t()>.82){let o=t()*D;i.line(r,o,r+1,o+3,fe(s,.55),160)}}for(let r=0;r<5;r++){let o=t()*D,a=t()*D;i.ellipse(o,a,1.6,2.2,fe(s,.6)),i.set(Math.floor(o),Math.floor(a),fe(s,.5))}}function Ih(i,t,e=!1,n=!1){let s=e?[206,198,178]:n?[92,68,46]:[134,101,62],r=14.5,o=14.5;for(let a=0;a<D;a++)for(let l=0;l<D;l++){let c=Math.hypot(l-r,a-o),h=Math.sin(c*1.45+Math.sin(l*.3)*.5)*.5+.5,u=Ws(fe(s,.7),fe(s,1.12),h);i.set(l,a,u)}i.line(r,0,r+1,D-1,fe(s,.5),150),i.line(4,o,26,o-1,fe(s,.55),120);for(let a=0;a<3;a++){let l=6+t()*18,c=6+t()*18;i.line(l,c,l+(t()-.5)*8,c+(t()-.5)*8,fe(s,.45),170)}i.ellipse(r,o,2.2,2.2,fe(s,.55))}function zi(i,t,e){let n=e||[[166,124,74],[156,114,66],[174,132,80],[150,108,62]],s=7;for(let r=0;r<4;r++){let o=n[r%n.length],a=r*s+(r===3?2:0);for(let l=a;l<Math.min(D,a+s);l++)for(let c=0;c<D;c++){let h=(t()-.5)*10,u=Math.sin(l*.8+c*.22+r)*4;i.set(c,l,[o[0]+h+u,o[1]+h+u*.8,o[2]+h+u*.5])}for(let l=0;l<D;l++)i.set(l,a,fe(o,.6));for(let l=4;l<D;l+=11)i.set(l,a+3,fe(o,.7))}for(let r=0;r<D;r+=15)i.line(r,0,r,D-1,[104,72,42],170)}function Ao(i,t,e=!1,n=!1,s=!1){i.data.fill(0);let r=s?[[250,192,212],[242,174,198],[255,208,226],[230,158,184]]:n?[[52,82,46],[40,68,36],[64,96,52],[32,56,30]]:e?[[108,138,60],[90,120,48],[126,150,74],[76,104,42]]:[[72,112,44],[58,94,36],[88,128,52],[48,80,30]];for(let o=0;o<150;o++){let a=t()*D,l=t()*D,c=1.2+t()*2.6,h=r[Math.floor(t()*r.length)];i.ellipse(a,l,c,c*(.7+t()*.6),h,255),i.set(Math.floor(a),Math.floor(l-c*.4),fe(h,1.22),255)}for(let o=0;o<26;o++){let a=t()*D,l=t()*D,c=.8+t()*1.7;for(let h=Math.floor(l-c);h<=l+c;h++)for(let u=Math.floor(a-c);u<=a+c;u++)if((u-a)**2+(h-l)**2<c*c&&u>=0&&h>=0&&u<D&&h<D){let d=i.idx(u,h);i.data[d+3]=0}}for(let o=0;o<D;o++)for(let a=0;a<D;a++){let l=i.idx(a,o);if(i.data[l+3]>0){let c=!1;for(let[h,u]of[[1,0],[-1,0],[0,1],[0,-1]]){let d=a+h,f=o+u;if(d<0||f<0||d>=D||f>=D||i.data[i.idx(d,f)+3]===0){c=!0;break}}if(c){let h=s?.86:.72;i.data[l]*=h,i.data[l+1]*=h,i.data[l+2]*=h}}}}function av(i,t){i.grain([231,240,249],9);for(let e=0;e<40;e++)i.set(Math.floor(t()*D),Math.floor(t()*D),t()>.5?[249,252,255]:[207,221,236]);for(let e=0;e<5;e++){let n=t()*D,s=t()*D;i.set(Math.floor(n),Math.floor(s),[255,255,255]),i.set(Math.floor(n+1),Math.floor(s),[244,250,255])}}function lv(i,t){Uh(i,t);let e=[];for(let n=0;n<D;n++)e[n]=Math.floor(9+Math.sin(n*.55)*2+t()*4);for(let n=0;n<D;n++){for(let s=0;s<e[n];s++){let r=Ws([244,250,255],[218,231,244],s/e[n]);i.set(n,s,r)}i.set(n,e[n],[186,203,220]),i.set(n,e[n]+1,[172,188,205],160)}}function cv(i,t){i.grain([158,210,228],14);for(let e=0;e<6;e++){let n=t()*D,s=t()*D;for(let r=0;r<9;r++)i.set(Math.floor(n),Math.floor(s),[206,238,248],190),n+=(t()-.5)*4,s+=(t()-.5)*5}i.blotch([134,190,212],12,8,3)}function Wr(i,t,e,n){cl(i,t);for(let s=0;s<8;s++){let r=4+t()*22,o=4+t()*22,a=1.4+t()*2.3;i.ellipse(r,o,a,a*(.7+t()*.5),e),i.set(Math.floor(r-a*.3),Math.floor(o-a*.3),n)}}function hv(i,t){i.grain([180,132,62],20);for(let e=0;e<16;e++){let n=t()*D,s=t()*D,r=1.4+t()*2.6;i.ellipse(n,s,r,r,[255,216,120],255),i.ellipse(n,s,r*.55,r*.55,[255,248,208],255)}for(let e=0;e<25;e++)i.set(Math.floor(t()*D),Math.floor(t()*D),[255,236,170])}function uv(i,t){i.grain([152,160,166],9),i.blotch([134,143,150],8,10,3);for(let e=0;e<3;e++){let n=t()*D,s=t()*D;for(let r=0;r<5;r++)i.set(Math.floor(n),Math.floor(s),[126,136,144]),n+=(t()-.5)*3,s+=t()*2}}function dv(i,t){i.fill([52,54,58]);for(let e=0;e<30;e++){let n=52+Math.floor(t()*64);i.ellipse(t()*D,t()*D,1.5+t()*3,1.5+t()*3,[n,n+1,n+3])}for(let e=0;e<16;e++)i.set(Math.floor(t()*D),Math.floor(t()*D),[24,25,28])}function fv(i,t){i.data.fill(0);let e=[[86,132,48],[104,150,58],[70,112,40],[120,164,70]];for(let n=0;n<17;n++){let s=3+t()*24,r=3+t()*12,o=e[Math.floor(t()*e.length)],a=29;for(;a>r;)i.set(Math.floor(s),Math.floor(a),a<r+3?fe(o,1.2):o),s+=(t()-.5)*.9,a-=1}}function Dh(i,t,e,n){i.data.fill(0);let s=14+Math.floor(t()*3);for(let o=12;o<30;o++)i.set(s+(o>24?1:0),o,[72,118,44]);i.ellipse(s-2,23,2.2,1.2,[80,128,48]),i.ellipse(s+2.5,20,2.2,1.1,[92,140,54]);let r=9.5;for(let o=0;o<5;o++){let a=o/5*Math.PI*2+.3,l=s+Math.cos(a)*3.2,c=r+Math.sin(a)*2.6;i.ellipse(l,c,2,1.7,e),i.set(Math.floor(l),Math.floor(c),fe(e,1.25))}i.ellipse(s,r,1.6,1.6,n)}function pv(i,t){let e=[64,108,54];i.grain(e,10);for(let n=2;n<D;n+=6)i.rect(n,0,2,D,[50,92,44]),i.rect(n+2,0,1,D,[78,124,62]);for(let n=0;n<22;n++){let s=2+Math.floor(t()*26),r=Math.floor(t()*D);i.set(s,r,[226,228,204]),i.set(s+1,r,[200,204,180])}}function mv(i,t){i.fill([58,98,48]),i.ellipse(14.5,14.5,12,12,[72,116,56]),i.ellipse(14.5,14.5,7,7,[64,106,50]);for(let e=0;e<8;e++){let n=t()*Math.PI*2,s=3+t()*8;i.set(Math.floor(14.5+Math.cos(n)*s),Math.floor(14.5+Math.sin(n)*s),[214,218,190])}}function Nh(i,t,e=!1){i.fill(e?[32,34,39]:[74,76,79]);let n=14,s=7;for(let r=0;r<D;r+=s){let o=r/s%2===0?0:-7;for(let a=o;a<D;a+=n){let l=e?66+Math.floor(t()*20):118+Math.floor(t()*26),c=[l,l+1,e?l+5:l+3];i.rect(a+1,r+1,n-2,s-2,c);for(let h=a+1;h<a+n-1;h++)i.set(h,r+1,fe(c,1.14)),i.set(h,r+s-2,fe(c,.82))}}}function gv(i,t){i.fill([214,236,246]);let e=[176,212,230];for(let n=0;n<D;n++)i.set(n,0,e),i.set(n,1,[198,226,240]),i.set(n,D-1,e),i.set(n,D-2,[198,226,240]),i.set(0,n,e),i.set(1,n,[198,226,240]),i.set(D-1,n,e),i.set(D-2,n,[198,226,240]);for(let n=0;n<3;n++){let s=4+n*8,r=26-n*6;for(let o=0;o<11;o++)i.set(s+o,r-o,[248,253,255],180-n*26)}i.blotch([204,229,242],7,10,3)}function fi(i,t,e){i.grain(e,9);for(let n=0;n<D;n++)for(let s=0;s<D;s++){let r=s%4<2!=n%4<2?1.06:.94,o=i.get(s,n);i.set(s,n,[o[0]*r,o[1]*r,o[2]*r])}for(let n=0;n<22;n++){let s=Math.floor(t()*D),r=Math.floor(t()*D),o=i.get(s,r);i.set(s,r,fe(o,1.08))}}function yv(i){i.data.fill(0);for(let t=15;t<D;t++)for(let e=12;e<=17;e++){let n=e===12?[96,66,38]:e===17?[66,44,26]:[124,88,48];i.set(e,t,n)}for(let t=14;t<19;t++)for(let e=11;e<=18;e++)i.set(e,t,[96,68,40]);i.ellipse(14.5,9,5.6,7.2,[255,138,44],255),i.ellipse(14.5,8,3.6,5.2,[255,194,84],255),i.ellipse(14.5,7.4,1.7,2.8,[255,247,196],255);for(let t=0;t<8;t++){let e=10+Math.floor(Math.random()*10),n=2+Math.floor(Math.random()*8);i.set(e,n,[255,214,130],170)}}function _v(i,t){zi(i,t);for(let e=0;e<D;e++)i.set(e,0,[92,66,40]),i.set(e,D-1,[92,66,40]),i.set(0,e,[92,66,40]),i.set(D-1,e,[92,66,40]);for(let e of[10,20])for(let n=2;n<D-2;n++)i.set(e,n,[110,80,48],210),i.set(n,e,[110,80,48],210);i.rect(3,3,4,4,[140,104,62]),i.rect(23,23,4,4,[140,104,62]),i.line(5,25,10,20,[74,52,30],220)}function vv(i,t){zi(i,t,[[150,110,66],[140,102,60],[158,116,72],[134,96,56]]);for(let e=2;e<D-2;e++)i.set(e,2,[96,68,42]),i.set(e,D-3,[96,68,42]);for(let[e,n]of[[6,6],[24,6],[6,24],[24,24]])i.set(e,n,[86,88,92]);i.rect(12,12,6,5,[118,84,50]),i.set(14,13,[70,72,76]),i.set(16,14,[70,72,76])}function xv(i,t){cl(i,t),i.ellipse(14.5,14.5,5.4,5.4,[46,46,50]),i.ellipse(14.5,14.5,3.2,3.2,[28,28,32]);for(let e=0;e<18;e++){let n=t()*Math.PI*2;i.set(Math.floor(14.5+Math.cos(n)*6.2),Math.floor(14.5+Math.sin(n)*6.2),[158,158,162])}}function Mv(i,t){cl(i,t);for(let e=20;e<29;e++)for(let n=8;n<=21;n++){let s=e===20||e===28||n===8||n===21;i.set(n,e,s?[58,58,62]:[38,34,32])}for(let e=0;e<8;e++)i.set(10+Math.floor(t()*10),24+Math.floor(t()*4),t()>.4?[214,122,48]:[255,176,82]);for(let e=3;e<27;e+=5)i.set(e,17,[92,94,98])}function bv(i,t){zi(i,t,[[128,92,50],[118,84,46],[136,100,56],[112,78,42]]);let e=[88,92,98];for(let n=0;n<D;n++)i.set(n,0,e),i.set(n,1,e),i.set(n,D-1,e),i.set(n,D-2,e),i.set(0,n,e),i.set(1,n,e),i.set(D-1,n,e),i.set(D-2,n,e);i.rect(12,0,6,D,[104,108,114]),i.rect(13,0,2,D,[150,154,160])}function Sv(i,t){zi(i,t,[[134,98,54],[124,90,48],[142,104,58],[118,84,44]]);for(let e=0;e<D;e++)i.set(e,0,[96,100,106]),i.set(e,1,[96,100,106]),i.set(e,12,[86,90,96]),i.set(e,13,[86,90,96]),i.set(e,D-1,[92,96,102]);i.rect(13,10,4,8,[188,170,96]),i.rect(14,12,2,3,[92,76,40]),i.set(6,5,[80,84,90]),i.set(24,5,[80,84,90])}function wv(i,t){i.fill([204,192,174]);let e=13,n=6;for(let s=-1;s<D;s+=n){let r=Math.floor(s/n)%2===0?0:-7;for(let o=r;o<D;o+=e){let a=.88+t()*.24,l=[Math.min(255,168*a),Math.min(255,82*a),Math.min(255,64*a)];i.rect(o+1,s+1,e-2,n-2,l);for(let c=o+1;c<o+e-1;c++)i.set(c,s+1,fe(l,1.16)),i.set(c,s+n-2,fe(l,.78));t()>.5&&i.set(o+3+Math.floor(t()*6),s+3,fe(l,.7))}}for(let s=0;s<40;s++){let r=Math.floor(t()*D),o=Math.floor(t()*D);i.set(r,o,[196,182,162],180)}}function qr(i,t,e=[156,159,163],n=[172,175,179],s=[136,139,144]){i.grain(e,7),i.blotch(n,6,8,3);for(let r=0;r<4;r++){let o=t()*D,a=t()*D;for(let l=0;l<8;l++)i.set(Math.floor(o),Math.floor(a),n,190),o+=(t()-.5)*4,a+=(t()-.4)*3}for(let r=0;r<26;r++)i.set(Math.floor(t()*D),Math.floor(t()*D),s,170)}function Ev(i,t){i.fill([255,214,138]);for(let n=0;n<70;n++){let s=Math.floor(t()*D),r=Math.floor(t()*D);i.set(s,r,t()>.5?[255,240,198]:[255,188,96])}let e=[62,66,74];for(let n=0;n<D;n++)i.set(n,0,e),i.set(n,1,e),i.set(n,D-1,e),i.set(n,D-2,e),i.set(0,n,e),i.set(1,n,e),i.set(D-1,n,e),i.set(D-2,n,e);for(let n of[12,17]){for(let s=2;s<D-2;s++)i.set(n,s,e,235);for(let s=2;s<D-2;s++)i.set(s,n,e,235)}i.rect(13,13,4,4,[255,252,224])}function Tv(i,t){Nh(i,t);for(let e=0;e<16;e++){let n=t()*D,s=t()*D,r=2+t()*4;for(let o=Math.floor(s-r);o<=s+r;o++)for(let a=Math.floor(n-r);a<=n+r;a++)(a-n)**2+(o-s)**2<r*r&&t()>.22&&i.set(a,o,Ws([92,122,64],[66,98,46],t()))}}function Av(i,t){let e=[112,76,72];i.grain(e,14);for(let n=3;n<D;n+=7){let s=Math.floor(t()*6),r=6+Math.floor(t()*14);for(let o=s;o<s+r;o++)i.set(o,n,[66,44,44],220)}for(let n=0;n<7;n++){let s=t()*D,r=t()*D;i.ellipse(s,r,1.3,2,fe(e,.66))}for(let n=0;n<D;n+=8)i.line(n,0,n+1,D-1,fe(e,.82),120)}function Rv(i,t){let e=[168,124,118],n=14.5,s=14.5;for(let r=0;r<D;r++)for(let o=0;o<D;o++){let a=Math.hypot(o-n,r-s),l=Math.sin(a*1.5+Math.sin(o*.28)*.5)*.5+.5;i.set(o,r,Ws(fe(e,.66),fe(e,1.12),l))}i.line(n,0,n+1,D-1,fe(e,.48),150),i.ellipse(n,s,2.2,2.2,fe(e,.52))}function Cv(i,t){zi(i,t,[[208,150,158],[198,140,148],[216,158,166],[190,132,140]])}function Pv(i,t){Wr(i,t,[70,206,200],[188,255,248]);for(let e=0;e<6;e++){let n=5+t()*20,s=5+t()*20;i.set(Math.floor(n),Math.floor(s),[232,255,252])}}function Lv(i,t){let e=[58,60,66];i.grain(e,13),i.blotch([46,48,54],9,12,3);for(let n=0;n<D;n+=5)i.line(n,0,n+1,D-1,[44,46,52],110);for(let n=0;n<18;n++)i.set(Math.floor(t()*D),Math.floor(t()*D),[82,85,92],190)}function Iv(i,t){qr(i,t,[66,68,74],[86,88,96],[48,50,56]);for(let e=3;e<D-3;e+=9)i.set(e,3,[100,103,110],150),i.set(D-4,e,[52,54,60],150)}function Ro(i,t,e,n,s){i.grain(e,10);for(let r=0;r<D;r++)i.set(r,0,n),i.set(0,r,n),i.set(r,D-1,s),i.set(D-1,r,s);for(let r=2;r<D-2;r++)i.set(14,r,s),i.set(r,14,s),i.set(15,r,n),i.set(r,15,n);for(let[r,o]of[[7,7],[23,7],[7,23],[23,23]])i.set(r,o,n),i.set(r+1,o,s),i.set(r,o+1,s);for(let r=0;r<26;r++)i.set(Math.floor(t()*D),Math.floor(t()*D),t()>.5?n:s,170)}function Dv(i,t){let e=[166,92,68];i.grain(e,12);for(let n=3;n<D;n+=7)for(let s=0;s<D;s++)t()>.25&&i.set(s,n,[142,76,56],160),t()>.55&&i.set(s,n+1,[186,112,84],130);i.blotch([188,118,92],10,8,3);for(let n=0;n<20;n++)i.set(Math.floor(t()*D),Math.floor(t()*D),[124,66,48],180)}function kv(i,t){i.grain([92,122,56],18),i.blotch([68,98,42],16,14,3);for(let e=0;e<34;e++){let n=Math.floor(t()*D),s=Math.floor(t()*D),r=t()>.6?[122,156,74]:t()>.3?[78,110,46]:[146,176,92];i.set(n,s,r),t()>.6&&i.set(n,s-1,r)}for(let e=0;e<6;e++)i.ellipse(t()*D,t()*D,1.2,.9,[92,96,88],190)}function Nv(i,t){i.fill([196,158,62]);for(let e=0;e<120;e++){let n=t()*Math.PI*2,s=t()*15,r=15+Math.cos(n)*s,o=15+Math.sin(n)*s,a=t()>.5?[222,186,86]:[166,128,44];i.set(Math.floor(r),Math.floor(o),a),t()>.6&&i.set(Math.floor(r)+1,Math.floor(o),a)}i.ellipse(15,15,3.4,3.4,[146,110,38]),i.ellipse(15,15,1.6,1.6,[112,84,30]);for(let e of[7,12])for(let n=0;n<Math.PI*2;n+=.18)t()>.45&&i.set(Math.floor(15+Math.cos(n)*e),Math.floor(15+Math.sin(n)*e),[156,120,40],150)}function Uv(i,t){let e=[198,162,66];i.grain(e,16);for(let n=0;n<D;n+=3)for(let s=0;s<D;s++)t()>.4&&i.set(s,n,t()>.5?[224,190,94]:[168,132,46],180);for(let n of[7,22])for(let s=0;s<D;s++)i.set(n,s,[128,96,34]),i.set(n+1,s,[104,76,26])}function Bv(i,t){zi(i,t,[[140,100,58],[130,92,52],[148,108,64],[122,86,48]]);for(let n of[2,13,14,26,27])for(let s=0;s<D;s++)i.set(s,n,[92,64,36]);let e=[[170,66,58],[68,92,152],[192,152,56],[86,130,74],[136,88,146],[206,198,180],[150,96,62]];for(let n of[[3,13],[15,26]]){let s=1;for(;s<D-1;){let r=2+Math.floor(t()*3),o=e[Math.floor(t()*e.length)];i.rect(s,n[0],Math.min(r,D-1-s),n[1]-n[0],o),i.rect(s,n[0],1,n[1]-n[0],fe(o,1.25)),i.rect(s,n[0],Math.min(r,D-1-s),1,fe(o,.72)),i.set(s+1,n[0]+2,fe(o,1.18)),s+=r+1}}}function Ov(i,t){i.data.fill(0);let e=[118,88,54],n=[86,62,36],s=7;for(let r=0;r<s;r++){let o=15+(t()-.5)*4,a=29,l=15+(t()-.5)*24,c=5+t()*12;for(let h=0;h<22&&(i.set(Math.floor(o),Math.floor(a),t()>.5?e:n),o+=(l-o)*.14+(t()-.5)*1.4,a+=(c-a)*.14-.35,!(a<2||o<1||o>D-2));h++);}for(let r=0;r<9;r++)i.set(Math.floor(8+t()*15),Math.floor(4+t()*12),[144,112,72])}function zv(i,t){i.data.fill(0);let e=15,n=15,s=13,r=10;for(let o=0;o<D;o++)for(let a=0;a<D;a++){let l=(a-e)/s,c=(o-n)/r;if(l*l+c*c>1)continue;let h=Math.atan2(o-n,a-e);if(Math.abs(h)<.42)continue;let d=l*l+c*c>.78?[62,102,46]:Ws([86,138,58],[70,118,48],t());i.set(a,o,d)}for(let o=0;o<9;o++){let a=o/9*Math.PI*2+.2;Math.abs(a)<.5||i.line(e,n,e+Math.cos(a)*10,n+Math.sin(a)*7.5,[56,96,42],170)}i.ellipse(e,n,1.8,1.4,[56,96,42])}function Tf(i,t){let e=[198,112,30];i.grain(e,12);for(let n=1;n<D;n+=5)for(let s=0;s<D;s++)i.set(n,s,[158,82,22],180),i.set(n+2,s,[224,142,54],130);for(let n=0;n<3;n++)for(let s=0;s<D;s++)i.set(s,n,[162,86,24],170);for(let n=D-3;n<D;n++)for(let s=0;s<D;s++)i.set(s,n,[150,76,20],170);for(let n=0;n<16;n++)i.set(Math.floor(t()*D),Math.floor(t()*D),[230,150,62],170)}function Fv(i,t){let e=[214,132,42],n=15,s=15;for(let r=0;r<D;r++)for(let o=0;o<D;o++){let a=Math.hypot(o-n,r-s),l=Math.sin(Math.atan2(r-s,o-n)*9)*6;i.set(o,r,fe(e,.92+Math.sin(a*.9+l*.1)*.1))}for(let r=0;r<50;r++)i.set(Math.floor(t()*D),Math.floor(t()*D),[234,158,66],160);i.ellipse(n,s,3.6,3.6,[104,116,44]),i.ellipse(n,s,2.2,2.2,[78,92,34]),i.set(n-1,s-1,[138,152,62])}function Hv(i,t){Tf(i,t);let e=[58,32,16];for(let s of[8,22])for(let r=0;r<5;r++){let o=Math.ceil((r+1)*.75);for(let a=-o+1;a<o;a++)i.set(s+a,10+r,e)}let n=[[8,20],[10,19],[12,20],[15,18],[18,20],[21,19],[23,20]];for(let[s,r]of n)for(let o=0;o<3;o++)for(let a=0;a<5;a++)i.set(s+o,r+a,e);for(let s=9;s<23;s++)i.set(s,23+Math.round(Math.sin(s)*1.2),e);for(let s=9;s<22;s++)t()>.6&&i.set(s,22,[220,140,50],200)}function Gr(i,t,e,n,s){i.grain(e,13),i.blotch(n,11,12,3);for(let r=0;r<26;r++)i.set(Math.floor(t()*D),Math.floor(t()*D),s[Math.floor(t()*s.length)],200);for(let r=0;r<3;r++){let o=t()*D,a=t()*D;for(let l=0;l<5;l++)i.set(Math.floor(o),Math.floor(a),fe(e,.78),180),o+=(t()-.5)*3.4,a+=(t()-.4)*2.4}}function Vv(i,t){i.grain([170,172,176],6);for(let e=0;e<5;e++){let n=2+Math.floor(t()*26);for(let s=2;s<D-2;s++)t()>.35&&i.set(s,n,[184,186,190],150)}for(let e=0;e<18;e++)i.set(Math.floor(t()*D),Math.floor(t()*D),[150,152,156],170)}function Gv(i,t){i.grain([104,96,84],18);for(let e=0;e<26;e++)i.set(Math.floor(t()*D),Math.floor(t()*D),[76,70,62],220);for(let e=2;e<D-2;e+=7)for(let n=1;n<D-1;n++)i.set(n,e,[88,62,38],255),i.set(n,e+1,[70,48,30],255);for(let e of[8,20])for(let n=0;n<D;n++)i.set(e,n,[154,158,166],255),i.set(e+1,n,[206,212,220],255),i.set(e+2,n,[116,120,128],255);for(let e=0;e<D;e+=5)i.set(8,e,[232,236,242],255),i.set(21,e,[232,236,242],255)}function Wv(i,t,e){let n=t%Ei,s=Math.floor(t/Ei),r=n*ns+je,o=s*ns+je;i.imageSmoothingEnabled=!1,i.drawImage(e,r,o,Sn,Sn),i.drawImage(e,0,0,D,1,r,o-je,Sn,je),i.drawImage(e,0,D-1,D,1,r,o+Sn,Sn,je),i.drawImage(e,0,0,1,D,r-je,o,je,Sn),i.drawImage(e,D-1,0,1,D,r+Sn,o,je,Sn),i.drawImage(e,0,0,1,1,r-je,o-je,je,je),i.drawImage(e,D-1,0,1,1,r+Sn,o-je,je,je),i.drawImage(e,0,D-1,1,1,r-je,o+Sn,je,je),i.drawImage(e,D-1,D-1,1,1,r+Sn,o+Sn,je,je)}function qv(i,t){let e=new kh(1e3+t*9176),n=e.rand;switch(i){case"grass_top":nv(e,n);break;case"grass_side":iv(e,n);break;case"dirt":Uh(e,n);break;case"stone":cl(e,n);break;case"cobble":Ph(e,n);break;case"mossy_cobble":Ph(e,n,!0);break;case"sand":ll(e,n);break;case"sandstone_side":sv(e,n);break;case"sandstone_top":rv(e,n);break;case"gravel":ov(e,n);break;case"log_oak_side":Lh(e,n,!1,!1);break;case"log_oak_top":Ih(e,n);break;case"log_birch_side":Lh(e,n,!1,!0);break;case"log_birch_top":Ih(e,n,!0,!1);break;case"log_spruce_side":Lh(e,n,!0,!1);break;case"log_spruce_top":Ih(e,n,!1,!0);break;case"planks_oak":zi(e,n);break;case"planks_dark":zi(e,n,[[132,94,54],[122,86,48],[142,102,58],[114,80,44]]);break;case"planks_birch":zi(e,n,[[200,184,148],[190,174,138],[210,194,158],[182,166,130]]);break;case"planks_spruce":zi(e,n,[[108,78,48],[98,70,42],[118,86,54],[90,64,38]]);break;case"glass":gv(e,n);break;case"wool_white":fi(e,n,[238,242,246]);break;case"wool_red":fi(e,n,[188,70,70]);break;case"wool_blue":fi(e,n,[70,106,170]);break;case"torch":yv(e);break;case"crafting_top":_v(e,n);break;case"crafting_side":vv(e,n);break;case"furnace_top":xv(e,n);break;case"furnace_side":Mv(e,n);break;case"chest_top":bv(e,n);break;case"chest_side":Sv(e,n);break;case"bricks":wv(e,n);break;case"polished_stone":qr(e,n);break;case"lantern":Ev(e,n);break;case"mossy_bricks":Tv(e,n);break;case"cherry_log_side":Av(e,n);break;case"cherry_log_top":Rv(e,n);break;case"cherry_leaves":Ao(e,n,!1,!1,!0);break;case"planks_cherry":Cv(e,n);break;case"diamond_ore":Pv(e,n);break;case"wool_yellow":fi(e,n,[214,186,74]);break;case"wool_black":fi(e,n,[58,62,70]);break;case"deepslate":Lv(e,n);break;case"cobbled_deepslate":Ph(e,n,!1,!0);break;case"deepslate_bricks":Nh(e,n,!0);break;case"polished_deepslate":Iv(e,n);break;case"gold_block":Ro(e,n,[224,178,60],[255,232,150],[168,124,24]);break;case"iron_block":Ro(e,n,[200,202,208],[238,240,244],[132,136,144]);break;case"coal_block":Ro(e,n,[40,42,46],[76,80,88],[20,21,24]);break;case"emerald_ore":Wr(e,n,[46,190,112],[164,255,200]);break;case"emerald_block":Ro(e,n,[56,190,120],[150,244,190],[26,120,74]);break;case"lapis_ore":Wr(e,n,[48,84,176],[122,158,232]);break;case"lapis_block":Ro(e,n,[52,84,166],[110,150,224],[30,52,116]);break;case"terracotta":Dv(e,n);break;case"wool_green":fi(e,n,[96,154,62]);break;case"wool_orange":fi(e,n,[214,126,44]);break;case"wool_cyan":fi(e,n,[72,156,166]);break;case"wool_purple":fi(e,n,[128,74,168]);break;case"wool_pink":fi(e,n,[224,140,168]);break;case"wool_lime":fi(e,n,[134,180,58]);break;case"wool_brown":fi(e,n,[116,84,54]);break;case"moss_block":kv(e,n);break;case"hay_top":Nv(e,n);break;case"hay_side":Uv(e,n);break;case"bookshelf":Bv(e,n);break;case"cornflower":Dh(e,n,[88,122,210],[222,230,250]);break;case"dead_bush":Ov(e,n);break;case"lily_pad":zv(e,n);break;case"pumpkin_side":Tf(e,n);break;case"pumpkin_top":Fv(e,n);break;case"pumpkin_face":Hv(e,n);break;case"granite":Gr(e,n,[151,108,96],[124,86,78],[[186,146,132],[106,74,68],[170,126,114]]);break;case"polished_granite":qr(e,n,[158,116,104],[180,140,128],[124,86,78]);break;case"andesite":Gr(e,n,[128,132,136],[110,114,118],[[152,156,160],[92,96,100],[140,144,148]]);break;case"polished_andesite":qr(e,n,[138,142,146],[160,164,168],[108,112,116]);break;case"diorite":Gr(e,n,[198,200,202],[176,180,182],[[224,226,228],[150,154,158],[210,212,214]]);break;case"polished_diorite":qr(e,n,[208,210,212],[230,232,234],[172,176,178]);break;case"smooth_stone":Vv(e,n);break;case"basalt":Gr(e,n,[72,74,82],[52,54,62],[[96,98,106],[42,44,52],[84,86,94]]);break;case"polished_basalt":qr(e,n,[80,82,92],[106,108,118],[54,56,64]);break;case"tuff":Gr(e,n,[112,116,106],[90,94,86],[[138,142,130],[74,78,70],[124,128,118]]);break;case"calcite":Gr(e,n,[216,216,212],[192,192,188],[[242,242,238],[166,166,162],[228,228,224]]);break;case"packed_ice":{e.grain([148,190,224],9),e.blotch([190,222,246],16,7,3),e.blotch([114,156,196],10,5,2);break}case"mud":{e.grain([86,68,52],22),e.blotch([62,48,36],26,8,2.6),e.blotch([110,90,68],18,6,2.2);break}case"leaves_oak":Ao(e,n);break;case"leaves_birch":Ao(e,n,!0);break;case"leaves_spruce":Ao(e,n,!1,!0);break;case"leaves_dark":Ao(e,n,!1,!0);break;case"snow_top":av(e,n);break;case"snow_side":lv(e,n);break;case"ice":cv(e,n);break;case"bedrock":dv(e,n);break;case"coal_ore":Wr(e,n,[34,35,38],[76,78,82]);break;case"iron_ore":Wr(e,n,[176,138,106],[214,184,150]);break;case"gold_ore":Wr(e,n,[216,178,62],[255,232,140]);break;case"glowstone":hv(e,n);break;case"clay":uv(e,n);break;case"stone_bricks":Nh(e,n);break;case"tall_grass":fv(e,n);break;case"flower_red":Dh(e,n,[196,58,44],[246,214,92]);break;case"flower_yellow":Dh(e,n,[226,196,52],[122,82,30]);break;case"cactus_side":pv(e,n);break;case"cactus_top":mv(e,n);break;case"obsidian":{let c=[36,30,52];e.grain(c,10),e.blotch([68,52,96],14,9,2.5);break}case"water_top":ll(e,n);break;case"rail":Gv(e,n);break;case"netherrack":{let c=[104,40,40];e.grain(c,18);for(let h=0;h<26;h++){let u=Math.floor(n()*D),d=Math.floor(n()*D);e.set(u,d,[70,24,26],200),n()>.5&&e.set(u+1,d,[134,56,50],190)}e.blotch([58,20,22],16,6,2.2);break}case"soul_sand":{e.grain([92,72,56],16),e.blotch([64,48,38],20,7,2.4);for(let[c,h]of[[9,12],[20,20]])e.set(c,h,[40,30,26],230),e.set(c+1,h,[40,30,26],230),e.set(c,h+3,[40,30,26],220),e.set(c+1,h+3,[40,30,26],220);break}case"quartz_ore":{let c=[100,42,42];e.grain(c,16);for(let h=0;h<10;h++){let u=Math.floor(n()*(D-5))+2,d=Math.floor(n()*(D-5))+2;e.set(u,d,[226,216,202],255),e.set(u+1,d,[246,240,230],255),e.set(u,d+1,[210,200,186],255),e.set(u+1,d+1,[234,226,214],255)}break}case"ancient_debris":{e.grain([66,48,42],14);for(let c=0;c<D;c+=6)for(let h=0;h<D;h++)n()>.5&&e.set(h,c+h%3,[112,72,56],200);e.blotch([40,30,26],14,6,2);break}case"blackstone":{e.grain([40,34,40],12);for(let c=0;c<18;c++){let h=Math.floor(n()*D),u=Math.floor(n()*D);e.set(h,u,[66,56,66],200)}e.blotch([26,22,28],16,6,2.4);break}case"polished_blackstone":{e.grain([56,48,58],8);for(let c=3;c<D;c+=6)for(let h=0;h<D;h++)e.set(h,c,[76,66,78],190);e.blotch([38,32,40],10,5,2);break}case"lava":{e.grain([226,92,26],16),e.blotch([255,168,44],30,9,2.8),e.blotch([182,54,16],24,8,2.2);for(let c=0;c<20;c++)e.set(Math.floor(n()*D),Math.floor(n()*D),[255,224,120],220);break}case"portal":{e.grain([82,38,148],22);for(let c=0;c<24;c++){let h=Math.floor(n()*D),u=Math.floor(n()*D);e.set(h,u,[168,104,244],230),e.set(h+1,u,[212,158,255],180)}break}case"ember_core":{e.grain([120,40,18],18);let c=e.size/2;for(let h=0;h<D;h++)for(let u=0;u<D;u++){let d=Math.hypot(u-c+.5,h-c+.5)/c;if(d<1){let f=1-d;e.set(u,h,[255,Math.round(110+140*f),Math.round(30+80*f)],255)}}break}default:{let c=[128,128,128];e.grain(c,12)}}let s=document.createElement("canvas");s.width=D,s.height=D;let r=s.getContext("2d"),o=new ImageData(e.data,D,D);r.putImageData(o,0,0);let a=document.createElement("canvas");a.width=Sn,a.height=Sn;let l=a.getContext("2d");return l.imageSmoothingEnabled=!1,l.drawImage(s,0,0,Sn,Sn),a}function Xv(i,t){let e=i.getImageData(0,0,de,de),n=new ImageData(de,de),s=new ImageData(de,de),r=new Float32Array(de*de);for(let h=0;h<de;h++)for(let u=0;u<de;u++){let d=(h*de+u)*4,f=e.data[d+3]/255;r[h*de+u]=(e.data[d]*.299+e.data[d+1]*.587+e.data[d+2]*.114)/255*f}let o=(h,u)=>{let d=Math.max(0,Math.min(de-1,h)),f=Math.max(0,Math.min(de-1,u));return r[f*de+d]},a=new Float32Array(de*de),l=new Float32Array(de*de);for(let h=0;h<Ei*Ei;h++){let u=al[h]||"unknown",d=j_[u]??.8,f=tv[u]??0,p=h%Ei,y=Math.floor(h/Ei),g=p*ns,m=y*ns;for(let v=0;v<ns;v++)for(let _=0;_<ns;_++){let x=(m+v)*de+(g+_),b=Math.sin(_*12.9898+v*78.233)*43758.5453%1,S=(Math.abs(b)-.5)*.06;a[x]=Math.max(.03,Math.min(1,d+S)),l[x]=f}}let c=2.6;for(let h=0;h<de;h++)for(let u=0;u<de;u++){let d=(h*de+u)*4,f=(o(u+1,h)-o(u-1,h))*c,p=(o(u,h+1)-o(u,h-1))*c,y=-f,g=p,m=1,v=Math.hypot(y,g,m)||1;y/=v,g/=v,m/=v,n.data[d]=(y*.5+.5)*255,n.data[d+1]=(g*.5+.5)*255,n.data[d+2]=(m*.5+.5)*255,n.data[d+3]=255,s.data[d]=0,s.data[d+1]=a[h*de+u]*255,s.data[d+2]=l[h*de+u]*255,s.data[d+3]=255}return{normal:n,surface:s}}function Af(){let i=document.createElement("canvas");i.width=de,i.height=de;let t=i.getContext("2d",{willReadFrequently:!0});t.clearRect(0,0,de,de);let e=[],n=Ei*Ei;for(let u=0;u<n;u++){let d=al[u]||"unknown",f=qv(d,u);e.push(f),Wv(t,u,f)}let{normal:s,surface:r}=Xv(t,e),o=document.createElement("canvas");o.width=de,o.height=de,o.getContext("2d").putImageData(s,0,0);let a=document.createElement("canvas");a.width=de,a.height=de,a.getContext("2d").putImageData(r,0,0);let l=new ti(i);l.colorSpace=De,l.flipY=!1,l.wrapS=l.wrapT=Hn,l.magFilter=Qe,l.minFilter=ji,l.generateMipmaps=!0;let c=new ti(o);c.flipY=!1,c.colorSpace=Vn,c.wrapS=c.wrapT=Hn,c.magFilter=Qe,c.minFilter=ji,c.generateMipmaps=!0;let h=new ti(a);return h.flipY=!1,h.colorSpace=Vn,h.wrapS=h.wrapT=Hn,h.magFilter=Qe,h.minFilter=ji,h.generateMipmaps=!0,{albedo:l,normal:c,surface:h,albedoCanvas:i,tileCanvases:e,uv(u,d,f){let p=u%Ei,y=Math.floor(u/Ei),g=(p*ns+je)/de,m=(y*ns+je)/de,v=Sn/de;return[g+d*v,m+f*v]},tileDataUrl(u){return e[u]?.toDataURL()||""}}}var nt=16,Xt=96,Mt=40,Kn=2e4,ni={x:Kn+64,z:0},is={x:Kn+96,z:0},ye=36,Yv=30,k={AIR:0,GRASS:1,DIRT:2,STONE:3,COBBLE:4,SAND:5,SANDSTONE:6,GRAVEL:7,OAK_LOG:8,OAK_PLANKS:9,OAK_LEAVES:10,WATER:11,SNOW:12,ICE:13,BEDROCK:14,COAL:15,IRON:16,GOLD:17,MOSSY:18,BRICKS:19,GLOWSTONE:20,CLAY:21,TALL_GRASS:22,FLOWER_RED:23,FLOWER_YELLOW:24,CACTUS:25,BIRCH_LOG:26,BIRCH_LEAVES:27,SPRUCE_LOG:28,SPRUCE_LEAVES:29,CHERRY_LOG:45,CHERRY_LEAVES:46,DIAMOND:48,DEEPSLATE:51,COBBLED_DEEPSLATE:52,DEEPSLATE_BRICKS:53,POLISHED_DEEPSLATE:54,GOLD_BLOCK:55,IRON_BLOCK:56,COAL_BLOCK:57,EMERALD:58,EMERALD_BLOCK:59,LAPIS_ORE:60,LAPIS_BLOCK:61,TERRACOTTA:62,MOSS_BLOCK:68,HAY:69,BOOKSHELF:70,CORNFLOWER:71,DEAD_BUSH:72,LILY:73,PUMPKIN:74,GRANITE:76,POLISHED_GRANITE:77,ANDESITE:78,POLISHED_ANDESITE:79,DIORITE:80,POLISHED_DIORITE:81,BASALT:85,POLISHED_BASALT:86,TUFF:87,CALCITE:88,PACKED_ICE:89,MUD:90,GLASS:30,TORCH:36,CRAFTING_TABLE:37,CHEST:39,LANTERN:43,BED:91,OBSIDIAN:40,NETHERRACK:93,SOUL_SAND:94,QUARTZ_ORE:95,ANCIENT_DEBRIS:96,BLACKSTONE:97,POLISHED_BLACKSTONE:98,LAVA:99,PORTAL:100,EMBER_CORE:101},ii={ocean:{name:"\u6D77\u6D0B",color:"#5f8fae"},beach:{name:"\u6D77\u6EE9",color:"#d8c793"},plains:{name:"\u5E73\u539F",color:"#8db45a"},forest:{name:"\u68EE\u6797",color:"#4f7a3a"},desert:{name:"\u6C99\u6F20",color:"#d8b979"},snow:{name:"\u96EA\u539F",color:"#dbe8f2"},mountain:{name:"\u5C71\u5730",color:"#9aa3ab"},cherry:{name:"\u6A31\u82B1\u6797",color:"#e2a6ba"},river:{name:"\u6CB3\u6D41",color:"#5f93b8"},badlands:{name:"\u6076\u5730",color:"#b06a44"},nether:{name:"\u7194\u754C",color:"#7a2a22"}},hl=class{constructor(t=20261130){this.seed=t|0,this.nCont=$n(this.seed),this.nHill=$n(this.seed+11),this.nRidge=$n(this.seed+27),this.nDetail=$n(this.seed+41),this.nMid=$n(this.seed+53),this.nCrag=$n(this.seed+61),this.nFine=$n(this.seed+103),this.nForest=$n(this.seed+69),this.nTemp=$n(this.seed+77),this.nHum=$n(this.seed+91),this.nCave=Ch(this.seed+133),this.nCave2=Ch(this.seed+177),this.nRiver=$n(this.seed+211),this.nCanyon=$n(this.seed+223),this.nMesa=$n(this.seed+239),this._riverCache=new Map,this._heightCache=new Map,this.structureSites=[],this.lootChests=new Map,this.settlementInfo=new Map,this.portal=null,this.citadel={x:is.x+.5,y:ye+2,z:is.z-4.5,conquered:!1},this._netherHeightCache=new Map}registerLootChest(t,e,n,s){this.lootChests.set(`${t},${e},${n}`,s)}heightAt(t,e){if(t>=Kn)return this.netherHeightAt(t,e);let n=`${t},${e}`,s=this._heightCache.get(n);if(s!==void 0)return s;let r=In(this.nCont,t*.0019,e*.0019,4,2,.52),o=In(this.nHill,t*.0105,e*.0105,4,2.05,.5),a=In(this.nMid,t*.027,e*.027,3,2,.48),l=In(this.nDetail,t*.062,e*.062,2,2,.45),c=In(this.nFine,t*.132,e*.132,2,2,.5),h=In(this.nFine,t*.29+31,e*.29-17,2,2,.5),u=ol(this.nRidge,t*.0062,e*.0062,4,2.1,.5),d=ol(this.nCrag,t*.021+7,e*.021-5,3,2,.55),f=bn(-.04,.24,r)*bn(.64,.86,u),p=Mt+1+r*15+o*5.5+a*4.6+l*2.2+c*2.6+h*1.2;p+=Math.pow(f,1.1)*38,p+=f*(d-.5)*13;let y=this.nTemp(t*.0013+17,e*.0013-9),g=this.nHum(t*.0016-41,e*.0016+23),m=bn(.16,.34,-y),v=bn(.11,.17,y)*(1-bn(.035,.06,g));if(p>Mt+1){if(v>.02&&f<.25){let b=Math.sin(t*.052+e*.019)*.66+Math.sin(t*.017-e*.061)*.34,S=Math.sign(b)*Math.pow(Math.abs(b),.8)*5;p+=S*v*bn(Mt+1,Mt+6,p)}if(m>.12&&p>Mt+9){let b=Math.round(p/4.5)*4.5;p=p*(1-m*.55)+(b+m*1.6)*m*.55}let x=bn(.06,-.04,g)*bn(.2,.02,Math.abs(y));x>.05&&f<.15&&(p=Mt+1+(p-Mt-1)*(1-x*.34))}r<-.04?p-=(-.04-r)*80:r<-.01&&(p-=(-.01-r)*18),p<Mt-20&&(p=Mt-20+Math.floor(bt(t,e,91)*4));let _=this.mesaAt(t,e);if(_>.45&&p>Mt+1){let b=Mt+3,S=b+Math.round((p-b)/3)*3;p=p*(1-_*.9)+(S+_*6)*_*.9}if(f<.3&&p>Mt+7){let x=Math.abs(In(this.nCanyon,t*.003,e*.003,3,2,.5));if(x<.03){let b=1-bn(.006,.03,x);p-=b*b*24}}if(p>Mt+3&&p<80){let x=this.riverAt(t,e);if(x>.3){let b=bn(.3,.88,x),S=Mt-2;p=p*(1-b)+(S+(1-b)*7)*b,b>.55&&(p=Math.min(p,Mt-2))}}return p=Math.max(4,Math.min(Xt-8,Math.round(p+(bt(t,e,77)-.5)*.3))),this._heightCache.size>2e5&&this._heightCache.clear(),this._heightCache.set(n,p),p}netherHeightAt(t,e){let n=`${t},${e}`,s=this._netherHeightCache.get(n);if(s!==void 0)return s;let r,o=Math.hypot(t-ni.x,e-ni.z),a=Math.hypot(t-is.x,e-is.z);if(o<11||a<12)r=ye;else{let l=In(this.nHill,t*.019,e*.019,4,2,.5),c=In(this.nDetail,t*.08,e*.08,2,2,.5),h=ol(this.nCrag,t*.026,e*.026,3,2,.5);r=35+l*6+c*1.4+(h-.5)*3;let u=bt(Math.floor(t/9),Math.floor(e/9),733);u>.7&&(r-=4+(u-.7)*22),r=Math.round(Math.max(24,Math.min(45,r)))}return this._netherHeightCache.size>12e4&&this._netherHeightCache.clear(),this._netherHeightCache.set(n,r),r}temperatureAt(t,e){return In(this.nTemp,t*.0013+17,e*.0013-9,3,2,.5)}mesaAt(t,e){let n=this.temperatureAt(t,e),s=this.humidityAt(t,e);return bn(.12,.3,n)*bn(.07,-.04,s)}riverAt(t,e){let n=`${t},${e}`,s=this._riverCache.get(n);if(s!==void 0)return s;let r=Math.abs(In(this.nRiver,t*.0017,e*.0017,4,2,.5)),o=1-bn(.004,.034,r);return this._riverCache.size>16e4&&this._riverCache.clear(),this._riverCache.set(n,o),o}humidityAt(t,e){return In(this.nHum,t*.0016-41,e*.0016+23,3,2,.5)}biomeAt(t,e){if(t>=Kn)return ii.nether;let n=this.heightAt(t,e);if(n<Mt-1)return n>Mt-7&&this.riverAt(t,e)>.6?ii.river:ii.ocean;if(n<=Mt+1)return ii.beach;let s=this.temperatureAt(t,e),r=s-(n-Mt)*.009,o=this.humidityAt(t,e);if(this.mesaAt(t,e)>.44&&n>Mt+2)return ii.badlands;if(n>65||r<-.3)return ii.mountain;if(n>57&&r<-.12)return ii.snow;if(s>.16&&o<.05)return ii.desert;let a=In(this.nForest,t*.006,e*.006,3);return r>.01&&a>.05&&n<62?ii.cherry:o>.04?ii.forest:ii.plains}biomeKeyAt(t,e){let n=this.biomeAt(t,e);for(let s of Object.keys(ii))if(ii[s]===n)return s;return"plains"}findSpawn(){let t={x:8,z:8,score:-1/0};for(let e=0;e<190;e+=6)for(let n=0;n<Math.PI*2;n+=Math.PI/12){let s=Math.round(Math.cos(n)*e),r=Math.round(Math.sin(n)*e),o=this.heightAt(s,r);if(o<Mt+2||o>Mt+12)continue;let a=this.biomeKeyAt(s,r);if(a==="ocean"||a==="desert")continue;let l=0;for(let f=-3;f<=3;f+=3)for(let p=-3;p<=3;p+=3)l+=Math.abs(this.heightAt(s+f,r+p)-o);l=-l*.6;let c=0;for(let f=-18;f<=18;f+=6)for(let p=-18;p<=18;p+=6)c+=Math.max(0,this.heightAt(s+f,r+p)-(Mt+5));let h=99;for(let f=4;f<=40;f+=4){let p=[[s+f,r],[s-f,r],[s,r+f],[s,r-f]];for(let[y,g]of p)this.heightAt(y,g)<Mt&&(h=Math.min(h,f))}if(h>40)continue;let u=0;for(let f=0;f<Math.PI*2;f+=Math.PI/8)for(let p of[44,64,88,112]){let y=this.heightAt(Math.round(s+Math.cos(f)*p),Math.round(r+Math.sin(f)*p));y>Mt+16&&(u+=(y-Mt)*.035)}let d=l*.5-c*1.1+(26-Math.abs(h-16))*.6+u-e*.03;d>t.score&&(t={x:s,z:r,score:d})}return{x:t.x+.5,z:t.z+.5}}generateChunk(t,e){if(t*nt>=Kn)return this.generateNetherChunk(t,e);let n=new Uint8Array(nt*nt*Xt),s=t*nt,r=e*nt,o=(a,l,c)=>a+nt*(c+nt*l);for(let a=0;a<nt;a++)for(let l=0;l<nt;l++){let c=s+l,h=r+a,u=this.heightAt(c,h),d=this.biomeKeyAt(c,h),f=this.temperatureAt(c,h),p=this.humidityAt(c,h),y=this.mesaAt(c,h),g=this.riverAt(c,h),m=Math.max(Math.abs(u-this.heightAt(c+1,h)),Math.abs(u-this.heightAt(c-1,h)),Math.abs(u-this.heightAt(c,h+1)),Math.abs(u-this.heightAt(c,h-1))),v=68+In(this.nFine,c*.026+5,h*.026-3,2)*10+(d==="snow"?-5:0);for(let x=0;x<=u;x++){let b=k.STONE;if(x<=2+(bt(c,h,5)>.55?1:0))b=k.BEDROCK;else if(x===u)if(u<=Mt){let S=bt(c,h,12);b=g>.45?S>.9?k.GRAVEL:k.SAND:u<Mt-3&&S>.72?k.CLAY:u>=Mt&&S>.87?k.GRAVEL:k.SAND}else if(y>.45){let S=bt(c>>3,0,h>>3);b=S>.84?k.TERRACOTTA:S>.52?k.SAND:k.SANDSTONE}else if(u<=Mt+2&&g>.4&&m<=2)b=k.MUD;else if(u===Mt+1&&(this.heightAt(c+1,h)<Mt||this.heightAt(c-1,h)<Mt||this.heightAt(c,h+1)<Mt||this.heightAt(c,h-1)<Mt))b=k.SAND;else if(d==="desert"){let S=bt(c,h,3);b=S>.93?k.TERRACOTTA:S>.35?k.SAND:k.SANDSTONE}else if(m>=5)b=bt(c,h,31)>.82?k.COBBLE:k.STONE;else if(u>=v&&m<=3&&d!=="badlands"&&d!=="desert")b=k.SNOW;else if(u>=v-4&&m>3)b=k.STONE;else if(d==="snow")b=f<-.2&&u>52&&m<=2&&bt(c,h,44)>.8?k.ICE:k.SNOW;else if(d==="mountain"||u>62){let S=bt(c,h,9);b=S>.86?k.GRANITE:S>.74?k.ANDESITE:S>.64?k.COBBLE:k.STONE}else b=k.GRASS;else if(x>u-4)u<=Mt?b=g>.6&&bt(c,h,14)>.5?k.GRAVEL:k.SAND:y>.45?b=k.TERRACOTTA:m>=5?b=k.STONE:d==="desert"?b=k.SAND:(d==="snow"||u>72||u-1,b=k.DIRT);else if(y>.45&&x>u-20){let S=(x+Math.floor(bt(c>>4,0,h>>4)*3))%8;b=S<3?k.TERRACOTTA:S<5?k.SANDSTONE:S<7?k.TERRACOTTA:k.SAND}else{let S=bt(c>>3,(x>>3)*37+11,h>>3);x<17+Math.floor(bt(c,h,61)*9)?b=k.DEEPSLATE:S>.905?b=k.GRANITE:S>.812?b=k.ANDESITE:S>.736&&(b=k.DIORITE);let w=bt(c+x*31,h-x*17,41);if(w>.9993&&x<26?b=k.EMERALD:w>.9985&&x<30?b=k.GLOWSTONE:w>.9965&&x<34?b=k.DIAMOND:w>.991&&x<32?b=k.LAPIS_ORE:w>.994&&x<46?b=k.GOLD:w>.975&&x<60?b=k.IRON:w>.945?b=k.COAL:w>.94&&x<28?b=k.GOLD:bt(c,h+x,19)>.985&&(b=k.GRAVEL),b===k.STONE){let B=bt(c>>3,(x>>2)*13,h>>3);B>.965?b=k.TUFF:B>.941?b=k.BASALT:B>.935&&(b=k.CALCITE)}}n[o(l,x,a)]=b}for(let x=u+1;x<Mt;x++)n[o(l,x,a)]=k.WATER;let _=f<-.16;if(_&&n[o(l,Mt-1,a)]===k.WATER&&(n[o(l,Mt-1,a)]=k.ICE,f<-.24&&n[o(l,Mt-2,a)]===k.WATER&&(n[o(l,Mt-2,a)]=k.PACKED_ICE)),!_&&u<Mt&&Mt-u<=3&&n[o(l,Mt,a)]===k.AIR&&bt(c,h,404)>.993&&(n[o(l,Mt,a)]=k.LILY),u>Mt-4)for(let x=4;x<u-3;x++){let b=this.nCave(c*.055,x*.085,h*.055),S=this.nCave2(c*.035+9,x*.06,h*.035-5);b>.66&&S>.45&&(n[o(l,x,a)]=bt(c,h+x*7,87)>.988?k.GLOWSTONE:k.AIR)}u+1<Xt&&n[o(l,u+1,a)]===k.AIR&&this.decorate(n,c,h,u,d,f,p,o,l,a,m)}if(this.villageChunk&&this.villageChunk.cx===t&&this.villageChunk.cz===e)this.placeSettlement(n,t,e,o,this.villageStyle);else if(bt(t,e,1301)>.958&&!this.nearSpawnChunk(t,e)){let a=t*nt+(nt>>1),l=e*nt+(nt>>1);this.settlementBiomeAt(a,l)&&this.flatEnough(a,l)&&this.placeSettlement(n,t,e,o,null)}return this.placeDungeonSlice(n,t,e,o),n}generateNetherChunk(t,e){let n=new Uint8Array(nt*nt*Xt),s=(a,l,c)=>a+nt*(c+nt*l),r=t*nt,o=e*nt;for(let a=0;a<nt;a++)for(let l=0;l<nt;l++){let c=r+l,h=o+a,u=this.netherHeightAt(c,h);for(let f=0;f<=u&&f<Xt;f++){let p=93;if(f===0)p=14;else if(f>u-3)f===u&&bt(c,h,55)>.88?p=94:bt(c,h,21)>.9&&(p=97);else{let y=bt(c+f*31,h-f*17,71);y>.9972&&f<26?p=96:y>.986?p=95:y>.972&&f<20&&(p=97)}n[s(l,f,a)]=p}for(let f=u+1;f<=Yv&&f<Xt;f++)n[s(l,f,a)]=99;if(!(Math.hypot(c-ni.x,h-ni.z)<14||Math.hypot(c-is.x,h-is.z)<15)){for(let p=66;p<=69;p++)bt(c+p*13,h-p*7,911)>.14&&(n[s(l,p,a)]=p===67&&bt(c+p,h-p,917)>.991?20:93);if(bt((c>>2)*31+(h>>2),0,1201)>.92){for(let p=u+1;p<66;p++)n[s(l,p,a)]=97;n[s(l,66,a)]=20}}}for(let a=0;a<nt;a++)for(let l=0;l<nt;l++){let c=r+l,h=o+a;if(h>=-1&&h<=1&&c>=ni.x-2&&c<=is.x-8){for(let u=ye+1;u<46;u++)n[s(l,u,a)]=0;n[s(l,ye,a)]=98}}return this.stampNetherLandmarks(n,t,e,s),n}stampNetherLandmarks(t,e,n,s){let r=e*nt,o=n*nt,a=(f,p,y,g)=>{let m=f-r,v=y-o;m<0||m>=nt||v<0||v>=nt||p<0||p>=Xt||(t[s(m,p,v)]=g)},l=(f,p,y)=>a(f,p,y,0),c=ni.x,h=ni.z;if(r<=c+9&&r+nt>c-9&&o<=h+9&&o+nt>h-9){for(let f=-7;f<=7;f++)for(let p=-7;p<=7;p++){a(c+f,ye,h+p,f+p&1?97:98);for(let y=ye+1;y<=45;y++)l(c+f,y,h+p)}for(let f=ye;f<=ye+5;f++)a(c-1,f,h,40),a(c+2,f,h,40);for(let f=-1;f<=2;f++)a(c+f,ye,h,40),a(c+f,ye+5,h,40);for(let f=0;f<=1;f++)for(let p=ye+1;p<=ye+4;p++)a(c+f,p,h,100);a(c-3,ye+1,h,43),a(c+4,ye+1,h,43)}let u=is.x,d=is.z;if(r+nt>u-12&&r<u+12&&o+nt>d-12&&o<d+12){for(let f=-11;f<=11;f++)for(let p=-11;p<=11;p++){let y=Math.max(Math.abs(f),Math.abs(p));if(y>=10){if(y<=10&&(Math.abs(f)>=10||Math.abs(p)>=10)){for(let g=ye-2;g<=ye;g++)a(u+f,g,d+p,99);for(let g=ye+1;g<=46;g++)l(u+f,g,d+p)}continue}a(u+f,ye,d+p,f+p&1?97:98);for(let g=ye+1;g<=46;g++)l(u+f,g,d+p);if(y===8&&!(f<=-8&&Math.abs(p)<=1))for(let m=ye+1;m<=ye+7;m++)a(u+f,m,d+p,97);y===8&&!(f+p&1)&&(a(u+f,ye+8,d+p,98),f*3+p*5&3||a(u+f,ye+9,d+p,43))}for(let f=-2;f<=2;f++)for(let p=-7;p<=-3;p++)a(u+f,ye,d+p,98),a(u+f,ye+1,d+p,f+p&1?98:97);for(let f=-2;f<=2;f++)a(u+f,ye+2,d-7,97),Math.abs(f)===2&&a(u+f,ye+3,d-7,20);a(u,ye+2,d-5,101);for(let[f,p]of[[-6,6],[6,6],[-6,-6],[6,-6]])a(u+f,ye+1,d+p,98),a(u+f,ye+2,d+p,43)}}planVillage(t,e){this.spawnChunk={cx:Math.floor(t/nt),cz:Math.floor(e/nt)};let n=null;for(let s=-4;s<=4;s++)for(let r=-4;r<=4;r++){let o=Math.hypot(s,r);if(o<1.8||o>4.4)continue;let a=this.spawnChunk.cx+s,l=this.spawnChunk.cz+r,c=a*nt+(nt>>1),h=l*nt+(nt>>1),u=this.biomeKeyAt(c,h);if(!["plains","cherry","forest","snow","desert","badlands"].includes(u)||!this.flatEnough(c,h))continue;let d=0,f=99,p=0,y=0;for(let m=-4;m<=4;m+=4)for(let v=-4;v<=4;v+=4){let _=this.heightAt(c+m,h+v);f=Math.min(f,_),p=Math.max(p,_),y+=_}d=p-f;let g=(y/9-Mt)*.16-d*1.6-o*.7+(u==="plains"?1.2:0);(!n||g>n.score)&&(n={cx:a,cz:l,biome:u,score:g})}n&&(this.villageChunk={cx:n.cx,cz:n.cz},this.villageStyle=n.biome)}nearSpawnChunk(t,e){return this.spawnChunk?Math.abs(t-this.spawnChunk.cx)<=1&&Math.abs(e-this.spawnChunk.cz)<=1:!1}settlementBiomeAt(t,e){let n=this.biomeKeyAt(t,e);return["plains","cherry","forest","snow","desert","badlands"].includes(n)}flatEnough(t,e){let n=999,s=0;for(let r=-5;r<=5;r+=2.5)for(let o=-5;o<=5;o+=2.5){let a=this.heightAt(Math.round(t+r),Math.round(e+o));if(a<Mt+2)return!1;n=Math.min(n,a),s=Math.max(s,a)}return s-n<=6}placeSettlement(t,e,n,s,r){let o=e*nt,a=n*nt,l=o+(nt>>1),c=a+(nt>>1),h=r||this.biomeKeyAt(l,c),u=h==="snow",d=h==="desert"||h==="badlands",f=0;for(let U=-4;U<=4;U+=4)for(let O=-4;O<=4;O+=4)f+=this.heightAt(l+U,c+O);let p=Math.round(f/9);if(p<Mt+2||p>Xt-12)return;let y=[],g=[],m=(U,O)=>{y.push({x:o+U+.5,y:p+1.001,z:a+O+1.5})},v=(U,O,et)=>{g.push({x:o+U+.5,y:O+.55,z:a+et+.5})},_=(U,O,et,rt)=>{U<0||U>=nt||et<0||et>=nt||O<0||O>=Xt||(t[s(U,O,et)]=rt)},x=(U,O)=>{for(let et=p+1;et<Math.min(Xt,p+12);et++)_(U,et,O,k.AIR)},b=2,S=2,w=13,B=13;for(let U=b;U<=w;U++)for(let O=S;O<=B;O++){let et=this.heightAt(o+U,a+O);x(U,O);for(let ot=et;ot<p;ot++)_(U,ot,O,d?k.SANDSTONE:k.DIRT);let rt=d?bt(o+U,a+O,55)>.5?k.SAND:k.SANDSTONE:u?k.SNOW:k.GRASS;_(U,p,O,rt)}let M=u?k.SNOW:d?k.SANDSTONE:h==="cherry"?k.CHERRY_LOG:k.OAK_PLANKS,A=u?k.SNOW:d?k.SANDSTONE:k.OAK_LOG,X=u?k.SNOW:d?k.SANDSTONE:k.OAK_PLANKS,j=u?k.PACKED_ICE:d?k.TERRACOTTA:k.MOSSY,z=u?k.PACKED_ICE:d?k.SANDSTONE:k.GRAVEL,I=(U,O,et,rt,ot="z",W="common")=>{for(let vt=0;vt<rt;vt++)for(let mt=0;mt<et;mt++){let Et=U+mt,It=O+vt;if(x(Et,It),_(Et,p,It,M),_(Et,p+4,It,X),!(mt===0||mt===et-1||vt===0||vt===rt-1))continue;let te=(mt===0||mt===et-1)&&(vt===0||vt===rt-1);for(let $=1;$<=3;$++){let sn=te?A:bt(Et+$,It,71)>.92?j:M;!te&&$===2&&(mt===0||mt===et-1?vt===rt>>1:mt===et>>1)&&(sn=k.GLASS),_(Et,p+$,It,sn)}}let it=et>>1,ct=rt-1;_(U+it,p+1,O+ct,k.AIR),_(U+it,p+2,O+ct,k.AIR),m(U+it,O+ct),_(U+1,p+1,O+1,k.CHEST),this.registerLootChest(o+U+1,p+1,a+O+1,W),_(U+1,p+1,O+2,k.BOOKSHELF),_(U+et-2,p+1,O+1,k.CRAFTING_TABLE),et>=5&&_(U+et-2,p+1,O+rt-2,k.BED),_(U+1,p+3,O+1,k.TORCH),_(U+it+1,p+1,O+ct,k.LANTERN),v(U+it+1,p+1,O+ct)};for(let U=2;U<=13;U++)_(U,p,7,z);for(let U=2;U<=13;U++)_(8,p,U,z);for(let[U,O]of[[2,7],[12,7],[8,11],[2,12]])_(U,p+1,O,k.COBBLE),_(U,p+2,O,k.LANTERN),v(U,p+2,O);let H=[[8,13,0,1],[8,2,0,-1],[13,7,1,0],[2,7,-1,0]];for(let[U,O,et,rt]of H)for(let ot=1;ot<=3;ot++)for(let W=-1;W<=1;W++){let it=U+et*ot+(et===0?W:0),ct=O+rt*ot+(rt===0?W:0);if(it<0||it>=nt||ct<0||ct>=nt)continue;let vt=this.heightAt(o+it,a+ct),mt=p-ot;if(!(vt>=mt)){_(it,mt,ct,k.COBBLE);for(let Et=mt+1;Et<=p+3;Et++)_(it,Et,ct,k.AIR)}}if(u){for(let ot=0;ot<6;ot++)for(let W=0;W<6;W++)if(x(4+W,3+ot),_(4+W,p,3+ot,k.ICE),W===0||W===5||ot===0||ot===5)for(let ct=1;ct<=3;ct++)_(4+W,p+ct,3+ot,k.SNOW);for(let ot=0;ot<6;ot++)for(let W=0;W<6;W++)_(4+W,p+4,3+ot,k.SNOW);for(let ot=1;ot<5;ot++)for(let W=1;W<5;W++)_(4+W,p+5,3+ot,k.SNOW);_(7,p+1,8,k.AIR),_(7,p+2,8,k.AIR),m(7,8),_(5,p+1,4,k.CHEST),this.registerLootChest(o+4+1,p+1,a+3+1,"igloo"),_(6,p+1,4,k.BED),_(8,p+1,5,k.CRAFTING_TABLE),_(5,p+3,4,k.TORCH),_(9,p+1,9,k.LANTERN),v(9,p+1,9)}else if(d){I(2,2,6,5,"z","outpost"),I(9,3,4,4,"z","outpost");for(let[U,O]of[[4,9],[10,9],[4,12],[10,12]])_(U,p+1,O,k.SANDSTONE),_(U,p+2,O,k.TERRACOTTA),_(U,p+3,O,k.SANDSTONE);_(8,p+1,11,k.CACTUS),_(9,p+1,11,k.CACTUS),_(8,p+2,11,k.CACTUS),_(3,p+1,10,k.PUMPKIN);for(let U=-1;U<=1;U++)for(let O=-1;O<=1;O++)_(10+O,p,7+U,k.SAND),O===0&&U===0?_(10,p+1,7,k.AIR):_(10+O,p+1,7+U,k.SANDSTONE);_(10,p+2,7,k.LANTERN),v(10,p+2,7)}else{I(2,2,6,5,"z","village"),I(9,2,4,4,"z","common");for(let U=-1;U<=1;U++)for(let O=-1;O<=1;O++)O===0&&U===0?(_(9+O,p,9+U,k.WATER),_(9+O,p+1,9+U,k.WATER)):_(9+O,p+1,9+U,k.COBBLE);_(8,p+2,8,k.LANTERN),_(10,p+2,10,k.LANTERN),v(8,p+2,8),v(10,p+2,10);for(let[U,O,et]of[[3,10,k.HAY],[4,10,k.HAY],[5,10,k.PUMPKIN],[3,11,k.CORNFLOWER],[4,11,k.TALL_GRASS],[11,10,k.HAY]])_(U,p+1,O,et)}let Q={x:o+8+.5,y:p+1,z:a+13+.5,slots:[]};for(let U=-2;U<=2;U++)for(let O=0;O<=1;O++)Q.slots.push({x:o+8+U,y:p+1+O,z:a+13});let st=`${l},${c}`;this.settlementInfo.set(st,{y:p,doors:y,lamps:g,gate:Q}),this.structureSites.push({kind:u?"igloo":d?"outpost":"village",x:l,z:c,y:p,doors:y,lamps:g,gate:Q})}planDungeon(t,e){if(this.dungeon)return;let n=null;for(let z=0;z<20;z++){let I=z/20*Math.PI*2+.37;for(let H of[46,54,62,70,78]){let Q=Math.round(t+Math.cos(I)*H),st=Math.round(e+Math.sin(I)*H),U=this.heightAt(Q,st);if(U<Mt+3||U>66)continue;let O=999,et=0;for(let ot=-10;ot<=10;ot+=10)for(let W=-10;W<=10;W+=10){let it=this.heightAt(Q+ot,st+W);O=Math.min(O,it),et=Math.max(et,it)}if(et-O>9)continue;let rt=-Math.abs(U-(Mt+7))*.4-(et-O)*1.5+(H<58?.9:0);(!n||rt>n.score)&&(n={x:Q,z:st,score:rt,baseY:U})}}if(!n)return;let s=n.baseY+1,r=s-9,o=s-19,a=s-31;if(a<8)return;let l=n.x-22,c=n.z-20,h=k.BRICKS,u=k.DEEPSLATE_BRICKS,d=k.POLISHED_DEEPSLATE,f=k.MOSSY,p=k.GLOWSTONE,y=k.CHEST,g=k.LANTERN,m=[{x0:17,x1:26,z0:3,z1:11,y:r,h:5,floor:h,wall:h,ceiling:h},{x0:4,x1:15,z0:3,z1:11,y:r,h:4,floor:h,wall:f,ceiling:h},{x0:4,x1:26,z0:15,z1:26,y:o,h:6,floor:u,wall:u,ceiling:u},{x0:4,x1:16,z0:27,z1:37,y:o,h:6,floor:u,wall:u,ceiling:u},{x0:27,x1:43,z0:14,z1:38,y:a,h:9,floor:d,wall:u,ceiling:u}],v=[{x0:15,x1:18,z0:5,z1:8,y:r,h:3,floor:h},{x0:8,x1:12,z0:26,z1:28,y:o,h:4,floor:u},{x0:19,x1:26,z0:-3,z1:1,y:s,h:5,floor:h}],_=[{axis:"z",x0:21,x1:24,z0:0,z1:6,fromY:s,toY:r,count:7},{axis:"z",x0:21,x1:24,z0:11,z1:15,fromY:r,toY:o,count:5},{axis:"x",x0:24,x1:30,z0:20,z1:23,fromY:o,toY:a,count:7}],x=[{x:8,z:18,y:o,top:o+5,mat:u},{x:20,z:18,y:o,top:o+5,mat:u},{x:8,z:24,y:o,top:o+5,mat:u},{x:20,z:24,y:o,top:o+5,mat:u},{x:31,z:18,y:a,top:a+8,mat:u},{x:39,z:18,y:a,top:a+8,mat:u},{x:31,z:34,y:a,top:a+8,mat:u},{x:39,z:34,y:a,top:a+8,mat:u}],b={x:35,z:27,y:a},S=[],w=(z,I,H,Q)=>S.push([l+z,I,c+H,Q]);for(let[z,I]of[[20,-2],[25,-2],[20,1],[25,1]])w(z,s,I,f);for(let[z,I]of[[20,-2],[25,-2]])w(z,s+1,I,g);w(22,s,0,g);for(let[z,I]of[[15,18],[27,30]])for(let H=z;H<=I;H++)for(let Q=-5;Q<=-3;Q++)for(let st=s;st<=s+8;st++){let U=st===s+8;w(H,st,Q,U?f:st>s+5?d:u)}for(let z=19;z<=26;z++)for(let I=-4;I<=-3;I++)w(z,s+5,I,u),w(z,s+6,I,z===22||z===23?p:f);w(16,s+9,-4,g),w(29,s+9,-4,g),w(19,s+2,-3,g),w(26,s+2,-3,g);for(let z=-20;z<=-6;z++)for(let I=20;I<=25;I++){let H=this.heightAt(l+I,c+z);w(I,H,z,d)}for(let z of[-19,-15,-11])w(18,this.heightAt(l+18,c+z)+1,z,f),w(18,this.heightAt(l+18,c+z)+2,z,g),w(27,this.heightAt(l+27,c+z)+1,z,f),w(27,this.heightAt(l+27,c+z)+2,z,g);for(let[z,I]of[[33,25],[37,25],[33,29],[37,29]])w(z,a,I,d),w(z,a+1,I,g);for(let[z,I,H]of[[21,4,r+3],[24,4,r+3],[18,7,r+3],[6,5,r+2],[13,5,r+2],[6,9,r+2],[13,9,r+2]])w(z,H,I,g);for(let[z,I]of[[7,17],[23,17],[7,24],[23,24],[24,18],[24,24],[7,28],[7,36],[15,28],[15,36],[29,16],[29,36],[41,16],[41,36]])w(z,o+4,I,g);for(let[z,I]of[[29,16],[41,36],[29,36],[41,16]])w(z,a+7,I,p);for(let z=-1;z<=1;z++)for(let I=-1;I<=1;I++)w(35+z,a,27+I,z===0&&I===0?p:d);w(35,a,24,y),w(42,a,37,y),w(5,o,28,y),w(6,r,4,y),w(13,r,4,y),w(13,r,9,y);let B=l+8,M=c-12,A=this.heightAt(B,M);for(let z=-4;z<=5;z++)for(let I=-6;I<=3;I++){for(let H=A;H<=A+6;H++)w(8+z,H,-12+I,0);w(8+z,A-1,-12+I,k.BLACKSTONE)}for(let z=A;z<=A+5;z++)w(7,z,-12,k.OBSIDIAN),w(10,z,-12,k.OBSIDIAN);for(let z=7;z<=10;z++)w(z,A,-12,k.OBSIDIAN),w(z,A+5,-12,k.OBSIDIAN);for(let z=8;z<=9;z++)for(let I=A+1;I<=A+4;I++)w(z,I,-12,k.PORTAL);w(6,A+1,-12,k.LANTERN),w(11,A+1,-12,k.LANTERN),this.portal={x:l+9,y:A+2.5,z:c-11.5,returnPoint:{x:l+9,y:A+1.02,z:c-9},arrival:{x:ni.x+1,y:ye+1.02,z:ni.z+3.6},netherPortal:{x:ni.x+1,y:ye+2.5,z:ni.z+.5},netherStand:{x:ni.x+1,y:ye+1.02,z:ni.z+3.6}};let X=[{x:l+35,y:a,z:c+24,tier:"boss"},{x:l+42,y:a,z:c+37,tier:"boss"},{x:l+5,y:o,z:c+28,tier:"sunken"},{x:l+6,y:r,z:c+4,tier:"vault"},{x:l+13,y:r,z:c+4,tier:"vault"},{x:l+13,y:r,z:c+9,tier:"vault"}];for(let z of X)this.registerLootChest(z.x,z.y,z.z,z.tier);let j=[];for(let z=5;z<=25;z++)j.push([l+z,o,c+16]),j.push([l+z,o,c+25]);for(let z=16;z<=25;z++)j.push([l+5,o,c+z]),j.push([l+25,o,c+z]);this.dungeon={x0:l,z0:c,baseY:s,y2:r,y1:o,y0:a,rooms:m,carves:v,stairs:_,pillars:x,decor:S,rails:j,chests:X,altar:{x:l+b.x+.5,y:a+1,z:c+b.z+.5},boss:{x:l+35.5,y:a+1.05,z:c+27.5,r:17},entrance:{x:l+22.5,y:s,z:c+.5},boat:{x:l+10.5,y:o+.92,z:c+32.5},cart:{x:l+14.5,y:o,z:c+16.5},cleared:!1},this.structureSites.push({kind:"dungeon",x:l+35,z:c+27,y:s,name:"\u6C89\u5CA9\u738B\u5EA7",boss:this.dungeon.boss,entrance:this.dungeon.entrance})}placeDungeonSlice(t,e,n,s){let r=this.dungeon;if(!r)return;let o=e*nt,a=n*nt;if(o+nt<=r.x0-1||o>=r.x0+45||a+nt<=r.z0-16||a>=r.z0+41)return;let l=(c,h,u,d)=>{let f=c-o,p=u-a;f<0||f>=nt||p<0||p>=nt||h<0||h>=Xt||(t[s(f,h,p)]=d)};for(let c of r.rooms){let h=r.x0+c.x0,u=r.x0+c.x1,d=r.z0+c.z0,f=r.z0+c.z1;for(let p=h;p<=u;p++)for(let y=d;y<=f;y++){if(p-o<0||p-o>=nt||y-a<0||y-a>=nt)continue;let g=p===h||p===u||y===d||y===f;for(let m=c.y;m<c.y+c.h;m++)l(p,m,y,g?c.wall:0);l(p,c.y-1,y,c.floor),l(p,c.y+c.h,y,c.ceiling)}}for(let c of r.carves)for(let h=r.x0+c.x0;h<=r.x0+c.x1;h++)for(let u=r.z0+c.z0;u<=r.z0+c.z1;u++)if(!(h-o<0||h-o>=nt||u-a<0||u-a>=nt)){for(let d=c.y;d<c.y+c.h;d++)l(h,d,u,0);l(h,c.y-1,u,c.floor)}for(let c of r.stairs)for(let h=0;h<c.count;h++){let u=Math.round(c.fromY+(c.toY-c.fromY)*(h/Math.max(1,c.count-1)));for(let d=0;d<=(c.axis==="z"?c.x1-c.x0:c.z1-c.z0);d++){let f=c.axis==="z"?r.x0+c.x0+d:r.x0+c.x0+h,p=c.axis==="z"?r.z0+c.z0+h:r.z0+c.z0+d;for(let y=u;y<u+4;y++)l(f,y,p,0);l(f,u-1,p,k.BRICKS)}}for(let c of r.pillars)for(let h=0;h<=1;h++)for(let u=0;u<=1;u++){let d=r.x0+c.x+h,f=r.z0+c.z+u;for(let p=c.y;p<=c.top;p++)l(d,p,f,c.mat);l(d,c.top+1,f,k.GLOWSTONE)}for(let c=5;c<=15;c++)for(let h=28;h<=36;h++){for(let u=r.y1-2;u<=r.y1;u++)l(r.x0+c,u,r.z0+h,k.WATER);l(r.x0+c,r.y1-3,r.z0+h,k.DEEPSLATE_BRICKS)}for(let[c,h,u,d]of r.decor)l(c,h,u,d);for(let[c,h,u]of r.rails)l(c,h,u,92)}decorate(t,e,n,s,r,o,a,l,c,h,u=0){if(r==="ocean"||r==="beach"||s<Mt||u>2)return;let d=bt(e,n,101),f=bt(e,n,202),p=bt(e,n,303),y=c>=3&&c<=nt-4&&h>=3&&h<=nt-4,g=0,m=Math.max(.18,Math.min(1.55,In(this.nForest,e*.015,n*.015,3)*2.4+.72));if(r==="forest"?g=.082*m:r==="cherry"?g=.062*m:r==="plains"?g=.017:r==="snow"?g=.013:r==="mountain"&&(g=.004),y&&d<g&&t[l(c,s,h)]===k.GRASS){let _=this.pickTree(r,o,f);this.placeTree(t,c,h,s,_,p,l);return}if(c>=6&&c<=nt-7&&h>=6&&h<=nt-7&&u<=2&&bt(e,n,707)>.986){let _=bt(e,n,808);if(r==="snow"&&_<.85){this.placeIceSpikes(t,e,n,c,h,f,l);return}if(r==="desert"&&_<.85){this.placeRuin(t,e,n,c,h,f,"sand",l);return}if(r==="mountain"&&_<.8){this.placeDolmen(t,e,n,c,h,f,l);return}if(r==="plains"){if(_<.26){this.placeRuin(t,e,n,c,h,f,"stone",l);return}if(_<.48){this.placeDolmen(t,e,n,c,h,f,l);return}if(_<.74){this.placeWatchtower(t,e,n,c,h,f,l);return}if(_<.88){this.placeWell(t,e,n,c,h,l);return}this.placeMegalith(t,e,n,c,h,f,l);return}if(r==="forest"||r==="cherry"){if(_<.32){this.placeRuin(t,e,n,c,h,f,"stone",l);return}if(_<.52){this.placeWatchtower(t,e,n,c,h,f,l);return}if(_<.74){this.placeFallenLog(t,e,n,c,h,f,l);return}this.placeMegalith(t,e,n,c,h,f,l);return}if(r==="badlands"){this.placeRuin(t,e,n,c,h,f,"sand",l);return}}if(y&&(r==="plains"||r==="mountain")&&u<=1&&d>.9965){let _=1+Math.floor(f*2);for(let x=-_;x<=_;x++)for(let b=-_;b<=_;b++){if(b*b+x*x>_*_+1)continue;let S=c+b,w=h+x;if(S<0||S>=nt||w<0||w>=nt)continue;let B=s+1+(_-Math.max(Math.abs(b),Math.abs(x)));for(let M=s+1;M<=B;M++)t[l(S,M,w)]===k.AIR&&(t[l(S,M,w)]=bt(e+b,n+x+M,33)>.55?k.COBBLE:k.STONE)}return}if(r==="desert"){if(y&&d<.012&&t[l(c,s,h)]===k.SAND){let _=2+Math.floor(f*3);for(let x=1;x<=_;x++)t[l(c,s+x,h)]=k.CACTUS;if(_>1)for(let[x,b]of[[1,0],[-1,0],[0,1],[0,-1]])bt(e+x,n+b,7)>.6&&c+x>=0&&c+x<nt&&h+b>=0&&h+b<nt&&(t[l(c+x,s+1,h+b)]=k.CACTUS)}else d>.982&&t[l(c,s,h)]===k.SAND&&t[l(c,s+1,h)]===k.AIR&&(t[l(c,s+1,h)]=k.DEAD_BUSH);return}if(r==="badlands"){d>.972&&t[l(c,s,h)]===k.TERRACOTTA&&(t[l(c,s+1,h)]=k.DEAD_BUSH);return}if((r==="plains"||r==="forest")&&y&&d>.9972&&t[l(c,s,h)]===k.GRASS&&t[l(c,s+1,h)]===k.AIR){t[l(c,s+1,h)]=k.PUMPKIN;return}t[l(c,s+1,h)]===k.AIR&&t[l(c,s,h)]===k.GRASS&&(r==="forest"&&d>.993&&t[l(c,s+1,h)]===k.AIR&&(t[l(c,s,h)]=k.MOSS_BLOCK),f<.16&&r!=="snow"&&(t[l(c,s+1,h)]=k.TALL_GRASS),p<.005?t[l(c,s+1,h)]=k.CORNFLOWER:p<.018&&(t[l(c,s+1,h)]=f>.5?k.FLOWER_RED:k.FLOWER_YELLOW),r==="mountain"&&s>62&&f<.08&&(t[l(c,s+1,h)]=k.TALL_GRASS))}placeRuin(t,e,n,s,r,o,a,l){let c=2+Math.floor(bt(e,n,11)*2),h=2+Math.floor(bt(e,n,12)*2),u=a==="sand"?k.SANDSTONE:k.COBBLE,d=a==="sand"?k.TERRACOTTA:k.MOSSY,f=a==="sand"?k.SANDSTONE:bt(e,n,13)>.5?k.COBBLE:k.MOSSY;for(let p=-h;p<=h;p++)for(let y=-c;y<=c;y++){let g=s+y,m=r+p;if(g<1||g>=nt-1||m<1||m>=nt-1)continue;let v=this.heightAt(e+y,n+p);if(v+1>=Xt)continue;if(!(Math.abs(y)===c||Math.abs(p)===h)){bt(e+y,n+p,17)>.45&&t[l(g,v,m)]!==k.WATER&&(t[l(g,v,m)]=f);continue}if(bt(e+y,n+p,18)<.28)continue;let b=(Math.abs(y)===c&&Math.abs(p)===h?3:2)+(bt(g+3,m+5,19)>.6?1:0);for(let S=1;S<=b;S++){let w=v+S;if(w>=Xt)break;t[l(g,w,m)]=bt(g*7,m*5+S,20)>.78?d:u}}this.structureSites.push({kind:"ruin",x:e,z:n,style:a})}placeMegalith(t,e,n,s,r,o,a){let l=5+Math.floor(bt(e,n,21)*3);for(let c=0;c<l;c++){let h=c/l*Math.PI*2+o*.8,u=Math.round(Math.cos(h)*3.4),d=Math.round(Math.sin(h)*3.4),f=s+u,p=r+d;if(f<1||f>=nt-1||p<1||p>=nt-1)continue;let y=this.heightAt(e+u,n+d),g=2+Math.floor(bt(f+c*13,p+c*7,22)*3);for(let m=1;m<=g&&!(y+m>=Xt);m++)t[a(f,y+m,p)]=bt(f,p+m,23)>.72?k.MOSSY:k.STONE}this.structureSites.push({kind:"megalith",x:e,z:n})}placeDolmen(t,e,n,s,r,o,a){let l=5+Math.floor(bt(e,n,41)*2),c=this.heightAt(e,n),h=c+5;for(let u=0;u<l;u++){let d=s+u;if(d<0||d>=nt)continue;let f=r,p=this.heightAt(e+u,n);if(u===0||u===l-1)for(let y=Math.min(c,p)+1;y<=h&&!(y>=Xt);y++)t[a(d,y,f)]=bt(d,f+y,42)>.7?k.MOSSY:k.STONE;else h<Xt&&(t[a(d,h,f)]=k.STONE),h+1<Xt&&(t[a(d,h+1,f)]=bt(d,f,43)>.4?k.COBBLE:k.MOSSY),h+2<Xt&&bt(d,f,45)>.72&&(t[a(d,h+2,f)]=k.MOSSY),p+1<c-1&&bt(d,f,44)>.5&&(t[a(d,p+1,f)]=k.COBBLE)}this.structureSites.push({kind:"arch",x:e+(l>>1),z:n})}placeIceSpikes(t,e,n,s,r,o,a){let l=4+Math.floor(bt(e,n,31)*4);for(let c=0;c<l;c++){let h=Math.round((bt(e+c*17,n,32)-.5)*9),u=Math.round((bt(e,n+c*19,33)-.5)*9),d=s+h,f=r+u;if(d<1||d>=nt-1||f<1||f>=nt-1)continue;let p=this.heightAt(e+h,n+u);if(p<Mt)continue;let y=3+Math.floor(bt(d,f,34)*6);for(let g=1;g<=y&&!(p+g>=Xt);g++)t[a(d,p+g,f)]=k.ICE;p+y+1<Xt&&bt(d,f,35)>.3&&(t[a(d,p+y+1,f)]=k.SNOW)}this.structureSites.push({kind:"ice",x:e,z:n})}placeWatchtower(t,e,n,s,r,o,a){let l=this.heightAt(e,n),c=l+8+Math.floor(bt(e,n,61)*4);if(c+2>=Xt)return;let h=2;for(let u=-h;u<=h;u++)for(let d=-h;d<=h;d++){let f=s+d,p=r+u;if(f<0||f>=nt||p<0||p>=nt)continue;let y=this.heightAt(e+d,n+u);if(!(Math.abs(d)===h||Math.abs(u)===h)){for(let m=y+1;m<=c-1;m++)m<Xt&&t[a(f,m,p)]!==k.WATER&&(t[a(f,m,p)]=k.AIR);continue}for(let m=Math.min(l,y)+1;m<=c&&!(m>=Xt);m++){if(m===c){t[a(f,m,p)]=k.OAK_PLANKS;continue}if(d===0&&u===h&&m<=y+3)continue;let v=(m===l+4||m===l+7)&&(d===0&&Math.abs(u)===h||u===0&&Math.abs(d)===h),_=bt(f*3+m,p*5,62)>.72;t[a(f,m,p)]=v?k.AIR:_?k.MOSSY:k.COBBLE}}for(let u=-h-1;u<=h+1;u++)for(let[d,f]of[[u,-h-1],[u,h+1],[-h-1,u],[h+1,u]]){let p=s+d,y=r+f;p<0||p>=nt||y<0||y>=nt||c+1<Xt&&(t[a(p,c+1,y)]=k.COBBLE)}c+2<Xt&&(t[a(s,c+1,r)]=k.GLOWSTONE),this.structureSites.push({kind:"tower",x:e,z:n})}placeWell(t,e,n,s,r,o){if(!(this.heightAt(e,n)+3>=Xt)){for(let l=-2;l<=2;l++)for(let c=-2;c<=2;c++){let h=s+c,u=r+l;if(h<0||h>=nt||u<0||u>=nt)continue;let d=c*c+l*l;if(d>5)continue;let f=this.heightAt(e+c,n+l);d<=1?(t[o(h,f,u)]=k.WATER,f+1<Xt&&(t[o(h,f+1,u)]=k.AIR)):(t[o(h,f,u)]=k.COBBLE,f+1<Xt&&(t[o(h,f+1,u)]=k.COBBLE))}for(let[l,c]of[[-2,-2],[2,-2],[-2,2],[2,2]]){let h=s+l,u=r+c;if(h<0||h>=nt||u<0||u>=nt)continue;let d=this.heightAt(e+l,n+c);d+3<Xt&&(t[o(h,d+3,u)]=k.OAK_PLANKS)}this.structureSites.push({kind:"well",x:e,z:n})}}placeFallenLog(t,e,n,s,r,o,a){let l=3+Math.floor(bt(e,n,51)*3),c=bt(e,n,52)>.5;for(let h=0;h<l;h++){let u=s+(c?h:0),d=r+(c?0:h);if(u<0||u>=nt||d<0||d>=nt)continue;let f=this.heightAt(e+(c?h:0),n+(c?0:h));f+1>=Xt||(t[a(u,f+1,d)]=k.OAK_LOG,bt(u,d,53)>.62&&f+2<Xt&&(t[a(u,f+2,d)]=k.MOSS_BLOCK))}this.structureSites.push({kind:"log",x:e+(c?l>>1:0),z:n+(c?0:l>>1)})}pickTree(t,e,n){return t==="cherry"?"cherry":t==="snow"||t==="mountain"?"spruce":t==="forest"?n<.28?"birch":"oak":t==="plains"&&n<.2?"birch":"oak"}placeTree(t,e,n,s,r,o,a){let l=r==="spruce"?6+Math.floor(o*3):r==="cherry"?5+Math.floor(o*2):4+Math.floor(o*2),c=r==="birch"?k.BIRCH_LOG:r==="spruce"?k.SPRUCE_LOG:r==="cherry"?k.CHERRY_LOG:k.OAK_LOG,h=r==="birch"?k.BIRCH_LEAVES:r==="spruce"?k.SPRUCE_LEAVES:r==="cherry"?k.CHERRY_LEAVES:k.OAK_LEAVES,u=s+l;for(let f=1;f<=l;f++)t[a(e,s+f,n)]=c;let d=(f,p,y)=>{f<0||f>=nt||y<0||y>=nt||p<0||p>=Xt||(t[a(f,p,y)]===k.AIR||t[a(f,p,y)]===k.WATER)&&(t[a(f,p,y)]=h)};if(r==="spruce"){for(let f=0;f<5;f++){let p=u-f,y=Math.max(1,3-Math.floor(f*.6));for(let g=-y;g<=y;g++)for(let m=-y;m<=y;m++)Math.abs(g)+Math.abs(m)>y+1||f===0&&Math.abs(g)+Math.abs(m)>1||d(e+g,p,n+m)}d(e,u+1,n)}else if(r==="cherry"){for(let f=-1;f<=2;f++){let p=u+f,y=f<=0?3:f===1?2:1;for(let g=-y;g<=y;g++)for(let m=-y;m<=y;m++)g*g+m*m>y*y+1||Math.abs(g)===y&&Math.abs(m)===y&&o>.4||d(e+g,p,n+m)}d(e,u+3,n)}else{for(let p=-1;p<=2;p++){let y=u+p,g=p>=1?1:2;for(let m=-g;m<=g;m++)for(let v=-g;v<=g;v++)Math.abs(m)===g&&Math.abs(v)===g&&bt(e+m,n+v+p*13,77)<.55||d(e+m,y,n+v)}d(e,u+2,n)}}biomeLabelAt(t,e){return t>=Kn?"\u7194\u754C":this.biomeAt(Math.floor(t),Math.floor(e)).name}};var Co=[{axis:0,dir:-1,normal:[-1,0,0],corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],shade:.8},{axis:0,dir:1,normal:[1,0,0],corners:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],shade:.86},{axis:1,dir:-1,normal:[0,-1,0],corners:[[1,0,1],[0,0,1],[0,0,0],[1,0,0]],shade:.56},{axis:1,dir:1,normal:[0,1,0],corners:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],shade:1},{axis:2,dir:-1,normal:[0,0,-1],corners:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]],shade:.74},{axis:2,dir:1,normal:[0,0,1],corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],shade:.8}],Bh=[[0,1],[1,1],[1,0],[0,0]],$v=[.46,.64,.82,1],Kv=[Co[0],Co[1],Co[4],Co[5]],Xr=class{constructor(){this.pos=[],this.normal=[],this.uv=[],this.color=[],this.sway=[],this.emissive=[],this.foliage=[],this.index=[],this.count=0}vertex(t,e,n,s,r,o,a,l,c,h,u,d,f,p=0){return this.pos.push(t,e,n),this.normal.push(s,r,o),this.uv.push(a,l),this.color.push(c,h,u),this.sway.push(d),this.emissive.push(f),this.foliage.push(p),this.count++}quadIndices(t){let e=this.count-4;t?this.index.push(e+1,e+2,e+3,e+1,e+3,e):this.index.push(e,e+1,e+2,e,e+2,e+3)}build(){if(this.count===0)return null;let t=new ke;return t.setAttribute("position",new Kt(this.pos,3)),t.setAttribute("normal",new Kt(this.normal,3)),t.setAttribute("uv",new Kt(this.uv,2)),t.setAttribute("color",new Kt(this.color,3)),t.setAttribute("aSway",new Kt(this.sway,1)),t.setAttribute("aEmissive",new Kt(this.emissive,1)),t.setAttribute("aFoliage",new Kt(this.foliage,1)),t.setIndex(new Lr(this.index,1)),t.computeBoundingSphere(),t}};function Zv(i,t){return t.axis===1?t.dir===1?i.top:i.bottom:i.side}function Jv(i,t){let e=i.key;return e==="grass"?t.axis===1?t.dir===1?1:0:.42:e.includes("leaves")?1:i.cross?e==="dead_bush"?.4:1:e==="cactus"?.5:e==="lily_pad"?1:0}function Rf(i,t,e,n,s){let r=new Xr,o=new Xr,a=new Xr,l=new Xr,c=t*nt,h=e*nt,u=(d,f,p)=>d+nt*(p+nt*f);for(let d=0;d<Xt;d++)for(let f=0;f<nt;f++)for(let p=0;p<nt;p++){let y=i[u(p,d,f)];if(y===0)continue;let g=Se[y],m=c+p,v=h+f;if(g.water){let S=n(m,d+1,v),w=S!==on,B=w?.9:1,M=.6;if(w){let A=0;for(;A<10&&n(m,d-1-A,v)===on;)A++;M=Math.min(1,(A+1)/9)}if(w&&!Gs(S)){let A=a.vertex(p,d+B,f+1,0,1,0,0,0,1,1,1,0,M,0);a.vertex(p+1,d+B,f+1,0,1,0,0,0,1,1,1,0,M,0),a.vertex(p+1,d+B,f,0,1,0,0,0,1,1,1,0,M,0),a.vertex(p,d+B,f,0,1,0,0,0,1,1,1,0,M,0),a.index.push(A,A+1,A+2,A,A+2,A+3)}for(let A of Kv){let X=n(m+A.normal[0],d,v+A.normal[2]);if(X===on||Gs(X))continue;let j=a.count;for(let z=0;z<4;z++){let I=A.corners[z],H=I[1]===1?d+B:d;a.vertex(p+I[0],H,f+I[2],A.normal[0],0,A.normal[2],0,0,1,1,1,0,M,0)}a.index.push(j,j+1,j+2,j,j+2,j+3)}continue}if(g.cross){Qv(o,g,p,d,f,m,v,s);continue}let _=g.cutout?o:g.glass?l:r,x=g.key==="grass"||g.key.includes("leaves")||g.cross?.12:.05,b=1-x*.5+bt(m,v,71)*x;for(let S=0;S<6;S++){let w=Co[S],B=m+w.normal[0],M=d+w.normal[1],A=v+w.normal[2],X=n(B,M,A);if(Gs(X)||g.cullSame&&X===y||g.glass&&X===y)continue;g.cutout&&X!==0&&Se[X]?.cutout;let j=Zv(g,w),z=g.emissive?1:0,I=g.sway?g.sway:0,H=[0,0,0,0],Q=w.axis===0?[1,2]:w.axis===1?[0,2]:[0,1];for(let it=0;it<4;it++){let ct=w.corners[it],vt=ct[Q[0]]*2-1,mt=ct[Q[1]]*2-1,Et=[0,0,0];Et[Q[0]]=vt;let It=[0,0,0];It[Q[1]]=mt;let kt=Gs(n(B+Et[0],M+Et[1],A+Et[2]))?1:0,te=Gs(n(B+It[0],M+It[1],A+It[2]))?1:0,$=Gs(n(B+Et[0]+It[0],M+Et[1]+It[1],A+Et[2]+It[2]))?1:0,sn=3-(kt+te+$);kt&&te&&(sn=0),H[it]=$v[sn]}let[st,U]=s.uv(j,0,0),[O,et]=s.uv(j,1,1),rt=_.count;for(let it=0;it<4;it++){let ct=w.corners[it],vt=H[it]*w.shade*b,mt=g.sway?g.sway*ct[1]:0;_.vertex(p+ct[0],d+ct[1],f+ct[2],w.normal[0],w.normal[1],w.normal[2],st+(O-st)*Bh[it][0],U+(et-U)*Bh[it][1],vt,vt,vt,mt,z,Jv(g,w))}let ot=H[0]+H[2]<H[1]+H[3],W=rt;ot?_.index.push(W+1,W+2,W+3,W+1,W+3,W):_.index.push(W,W+1,W+2,W,W+2,W+3)}}return{opaque:r.build(),cutout:o.build(),water:a.build(),glass:l.build()}}function Qv(i,t,e,n,s,r,o,a){let l=t.top,[c,h]=a.uv(l,0,0),[u,d]=a.uv(l,1,1),f=.95,p=.08,y=[[[e+p,n,s+p],[e+1-p,n,s+1-p],[e+1-p,n+f,s+1-p],[e+p,n+f,s+p]],[[e+1-p,n,s+p],[e+p,n,s+1-p],[e+p,n+f,s+1-p],[e+1-p,n+f,s+p]]],g=.92+bt(r,o,87)*.16;for(let m of y){let v=i.count;for(let _=0;_<4;_++){let x=m[_],b=Bh[_],S=(_>=2?1:.72)*g;i.vertex(x[0],x[1],x[2],0,1,0,c+(u-c)*b[0],h+(d-h)*b[1],S,S,S,_>=2?1:0,0,t.key==="dead_bush"?.4:1)}i.index.push(v,v+1,v+2,v,v+2,v+3)}}var Oh=class{constructor(t,e,n){this.cx=t,this.cz=e,this.data=n,this.meshOpaque=null,this.meshCutout=null,this.meshWater=null,this.meshed=!1}idx(t,e,n){return t+nt*(n+nt*e)}},ul=class{constructor(t,e,n,s,r){this.scene=t,this.terrain=e,this.atlas=n,this.materials=s,this.quality=r,this.chunks=new Map,this.group=new un,this.group.name="voxel-world",this.scene.add(this.group),this.radius=r.renderDistance??5,this.stats={meshed:0,data:0},this.waterVisible=!0,this.edits=new Map,this.editBuckets=new Map,this.dirtyChunks=new Set}key(t,e){return t+","+e}getChunk(t,e){return this.chunks.get(this.key(t,e))}getBlock(t,e,n){if(e<0||e>=Xt)return 0;let s=Math.floor(t/nt),r=Math.floor(n/nt),o=this.chunks.get(this.key(s,r));if(!o)return 0;let a=t-s*nt,l=n-r*nt;return o.data[o.idx(a,e,l)]}getSurfaceY(t,e){let n=Math.floor(t/nt),s=Math.floor(e/nt),r=this.chunks.get(this.key(n,s));if(!r)return-1;let o=t-n*nt,a=e-s*nt;for(let l=Xt-1;l>=0;l--)if(r.data[r.idx(o,l,a)]!==0)return l;return-1}getGroundYNear(t,e,n,s=6){let r=Math.floor(t),o=Math.floor(e),a=Math.floor(r/nt),l=Math.floor(o/nt),c=this.chunks.get(this.key(a,l));if(!c)return-1;let h=r-a*nt,u=o-l*nt,d=Math.min(Xt-1,Math.floor(n)),f=Math.max(0,d-s);for(let p=d;p>=f;p--){let y=c.data[c.idx(h,p,u)];if(!(y===0||y===on)&&Se[y]?.solid)return p}return-1}getGroundY(t,e){let n=Math.floor(t/nt),s=Math.floor(e/nt),r=this.chunks.get(this.key(n,s));if(!r)return-1;let o=t-n*nt,a=e-s*nt;for(let l=Xt-1;l>=0;l--){let c=r.data[r.idx(o,l,a)];if(!(c===0||c===on)&&Se[c]?.solid)return l}return-1}isWaterAt(t,e,n){return this.getBlock(Math.floor(t),Math.floor(e),Math.floor(n))===on}setEditRecord(t,e){this.edits.set(t,e);let n=t.split(","),s=Math.floor(Number(n[0])/nt),r=Math.floor(Number(n[2])/nt),o=this.key(s,r),a=this.editBuckets.get(o);a||(a=new Map,this.editBuckets.set(o,a)),a.set(t,e)}loadEdits(t){if(Array.isArray(t))for(let e of t)Array.isArray(e)&&e.length===2&&this.setEditRecord(e[0],e[1])}ensureChunk(t,e){let n=this.key(t,e),s=this.chunks.get(n);return s||(s=new Oh(t,e,this.terrain.generateChunk(t,e)),this.chunks.set(n,s),this.stats.data=this.chunks.size,this.edits.size>0&&this.applyEditsToChunk(s)),s}applyEditsToChunk(t){let e=this.editBuckets.get(this.key(t.cx,t.cz));if(!e)return;let n=t.cx*nt,s=t.cz*nt;for(let[r,o]of e){let a=r.split(","),l=Number(a[0]),c=Number(a[1]),h=Number(a[2]);c<0||c>=Xt||(t.data[t.idx(l-n,c,h-s)]=o)}}canMesh(t){return this.getChunk(t.cx+1,t.cz)&&this.getChunk(t.cx-1,t.cz)&&this.getChunk(t.cx,t.cz+1)&&this.getChunk(t.cx,t.cz-1)}buildMesh(t){if(!this.canMesh(t)||t.meshed)return!1;this.disposeMeshes(t);let{opaque:e,cutout:n,water:s,glass:r}=Rf(t.data,t.cx,t.cz,(l,c,h)=>this.getBlock(l,c,h),this.atlas),o=t.cx*nt,a=t.cz*nt;if(e){let l=new Lt(e,this.materials.opaque);l.position.set(o,0,a),l.castShadow=!0,l.receiveShadow=!0,l.matrixAutoUpdate=!1,l.updateMatrix(),this.group.add(l),t.meshOpaque=l}if(n){let l=new Lt(n,this.materials.cutout);l.position.set(o,0,a),l.castShadow=!0,l.receiveShadow=!0,l.matrixAutoUpdate=!1,l.updateMatrix(),this.group.add(l),t.meshCutout=l}if(r){let l=new Lt(r,this.materials.glass);l.position.set(o,0,a),l.castShadow=!1,l.receiveShadow=!1,l.renderOrder=9,l.matrixAutoUpdate=!1,l.updateMatrix(),this.group.add(l),t.meshGlass=l}if(s){let l=new Lt(s,this.materials.water);l.position.set(o,0,a),l.castShadow=!1,l.receiveShadow=!1,l.renderOrder=10,l.matrixAutoUpdate=!1,l.updateMatrix(),l.visible=this.waterVisible,this.group.add(l),t.meshWater=l}return t.meshed=!0,this.stats.meshed=this.countMeshed(),!0}countMeshed(){let t=0;for(let e of this.chunks.values())e.meshed&&t++;return t}rebuildChunk(t,e){let n=this.getChunk(t,e);n&&(this.disposeMeshes(n),n.meshed=!1,this.buildMesh(n))}disposeMeshes(t){for(let e of["meshOpaque","meshCutout","meshWater","meshGlass"]){let n=t[e];n&&(this.group.remove(n),n.geometry.dispose(),t[e]=null)}t.meshed=!1,this.stats.meshed=this.countMeshed()}setBlock(t,e,n,s,r=!0){if(e<0||e>=Xt)return!1;let o=Math.floor(t/nt),a=Math.floor(n/nt),l=this.getChunk(o,a);if(!l)return!1;let c=t-o*nt,h=n-a*nt;return l.data[l.idx(c,e,h)]===s?!1:(l.data[l.idx(c,e,h)]=s,r&&this.setEditRecord(`${t},${e},${n}`,s),this.dirtyChunks.add(this.key(o,a)),c===0&&this.dirtyChunks.add(this.key(o-1,a)),c===nt-1&&this.dirtyChunks.add(this.key(o+1,a)),h===0&&this.dirtyChunks.add(this.key(o,a-1)),h===nt-1&&this.dirtyChunks.add(this.key(o,a+1)),!0)}flushDirty(){if(this.dirtyChunks.size===0)return!1;let t=new Set,e=!1;for(let n of this.dirtyChunks){let s=this.chunks.get(n);s&&(this.canMesh(s)?(this.rebuildChunk(s.cx,s.cz),e=!0):t.add(n))}return this.dirtyChunks=t,e}setWaterVisible(t){this.waterVisible=t,this.materials.water.visible=t;for(let e of this.chunks.values())e.meshWater&&(e.meshWater.visible=t)}setRadius(t){this.radius=t}loadingProgress(t=this.radius,e=0,n=0){let s=Math.floor(e/nt),r=Math.floor(n/nt),o=0,a=0;for(let l=-t;l<=t;l++)for(let c=-t;c<=t;c++){a++;let h=this.getChunk(s+c,r+l);h&&h.meshed&&o++}return a===0?1:o/a}update(t,e,n=6){let s=Math.floor(t/nt),r=Math.floor(e/nt),o=this.radius,a=performance.now(),l=!1,c=o+1,h=[];for(let d=-c;d<=c;d++)for(let f=-c;f<=c;f++){let p=s+f,y=r+d,g=this.getChunk(p,y),m=Math.max(Math.abs(f),Math.abs(d));g?!g.meshed&&m<=o&&h.push({cx:p,cz:y,dist:m,type:1}):h.push({cx:p,cz:y,dist:m,type:0})}h.sort((d,f)=>d.dist-f.dist);for(let d of h){if(performance.now()-a>n&&l)break;if(d.type===0)this.ensureChunk(d.cx,d.cz),l=!0;else{let f=this.getChunk(d.cx,d.cz);f&&this.canMesh(f)&&(this.buildMesh(f),l=!0)}}let u=o+2;for(let[d,f]of this.chunks)(Math.abs(f.cx-s)>u||Math.abs(f.cz-r)>u)&&(this.disposeMeshes(f),this.chunks.delete(d),this.dirtyChunks.delete(d),this.stats.data=this.chunks.size,l=!0);return this.flushDirty()&&(l=!0),l}dispose(){for(let t of this.chunks.values())this.disposeMeshes(t);this.chunks.clear(),this.dirtyChunks.clear(),this.scene.remove(this.group)}};var jv=`
  float vh21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = vh21(i);
    float b = vh21(i + vec2(1.0, 0.0));
    float c = vh21(i + vec2(0.0, 1.0));
    float d = vh21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }
  float cloudField(vec2 p) {
    float n = 0.0;
    float amp = 0.55;
    for (int i = 0; i < 4; i++) {
      n += vnoise(p) * amp;
      p = p * 2.03 + vec2(17.3, 9.1);
      amp *= 0.5;
    }
    return n;
  }
`;function Cf(){return{uTime:{value:0},uCloudCover:{value:.62},uCloudShadow:{value:1},uSunDir:{value:new L(0,1,0)},uSunColor:{value:new pt(1,1,1)},uSkyTop:{value:new pt(.1,.25,.55)},uSkyHorizon:{value:new pt(.6,.75,.9)},uFogColor:{value:new pt(.65,.75,.88)},uFogDensity:{value:.0042},uNight:{value:0},uWaterEnabled:{value:1},uCamPos:{value:new L},uPixelScale:{value:1},uSeasonTint:{value:new pt(1,1,1)},uSnowCover:{value:0}}}function zh(i,t){i.onBeforeCompile=e=>{e.uniforms.uTime=t.uTime,e.uniforms.uCloudCover=t.uCloudCover,e.uniforms.uCloudShadow=t.uCloudShadow,e.uniforms.uSeasonTint=t.uSeasonTint,e.uniforms.uSnowCover=t.uSnowCover,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
        attribute float aSway;
        attribute float aEmissive;
        attribute float aFoliage;
        uniform float uTime;
        varying vec3 vWPos;
        varying vec3 vWNormal;
        varying float vEmissive;
        varying float vFoliage;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        if (aSway > 0.0001) {
          float phase = uTime * 1.65 + (position.x + position.z) * 0.55;
          transformed.x += sin(phase) * 0.085 * aSway;
          transformed.z += cos(phase * 1.17) * 0.07 * aSway;
          transformed.y += sin(phase * 1.9) * 0.012 * aSway;
        }
        vEmissive = aEmissive;
        vFoliage = aFoliage;
        vWNormal = normalize(mat3(modelMatrix) * normal);`).replace("#include <project_vertex>",`#include <project_vertex>
        vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uTime;
        uniform float uCloudCover;
        uniform float uCloudShadow;
        uniform vec3 uSeasonTint;
        uniform float uSnowCover;
        varying vec3 vWPos;
        varying vec3 vWNormal;
        varying float vEmissive;
        varying float vFoliage;
        ${jv}`).replace("#include <map_fragment>",`#include <map_fragment>
        float vMacro = vnoise(vWPos.xz * 0.031) * 0.62 + vnoise(vWPos.xz * 0.0093 + 17.0) * 0.38;
        diffuseColor.rgb *= mix(0.87, 1.10, vMacro);
        // Seasonal foliage: tint grass, leaves and cross-plant faces, then drift
        // a wind-blown snow blanket across upward-facing surfaces in winter.
        diffuseColor.rgb *= mix(vec3(1.0), uSeasonTint, clamp(vFoliage, 0.0, 1.0));
        if (uSnowCover > 0.001) {
          float up = smoothstep(0.55, 0.92, vWNormal.y);
          float drift = 0.62 + vnoise(vWPos.xz * 0.085 + 3.0) * 0.38;
          float snow = uSnowCover * up * drift;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.93, 0.96, 1.0), clamp(snow, 0.0, 0.95));
        }
        {
          float tint = vnoise(vWPos.xz * 0.105 + 43.0);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.93, 1.00, 0.90), tint * 0.45);
          vec2 cp = vWPos.xz * 0.0075 + vec2(uTime * 0.006, uTime * 0.0035);
          float cl = cloudField(cp);
          float shade = smoothstep(0.46, 0.88, cl) * uCloudCover * uCloudShadow;
          diffuseColor.rgb *= mix(1.0, 0.52, shade * 0.85);
        }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor * mix(0.93, 1.08, vMacro), 0.05, 1.0);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * vEmissive * 2.2;`),i.userData.shader=e},i.customProgramCacheKey=()=>"voxel-aurora-world-v2"}function Pf(i,t){let e={map:i.albedo,normalMap:i.normal,roughnessMap:i.surface,vertexColors:!0,roughness:1,metalness:0,envMapIntensity:.4,dithering:!0},n=new Pe({...e});n.normalScale.set(1.15,1.15),zh(n,t);let s=new Pe({...e,alphaTest:.42,side:vn});s.normalScale.set(.95,.95),s.envMapIntensity=.5,zh(s,t);let r=new Pe({...e,transparent:!0,opacity:.42,depthWrite:!1,side:vn,envMapIntensity:1.4,metalness:.15});return r.normalScale.set(.7,.7),zh(r,t),{opaque:n,cutout:s,glass:r}}function Lf(i){return new Fe({transparent:!0,depthWrite:!0,side:vn,fog:!1,uniforms:{uTime:i.uTime,uSunDir:i.uSunDir,uSunColor:i.uSunColor,uSkyTop:i.uSkyTop,uSkyHorizon:i.uSkyHorizon,uFogColor:i.uFogColor,uFogDensity:i.uFogDensity,uCamPos:i.uCamPos,uNight:i.uNight,uWaterEnabled:i.uWaterEnabled,uReflectMap:{value:null},uReflectMatrix:{value:new ge},uReflectStrength:{value:0}},vertexShader:`
      uniform float uTime;
      attribute float aEmissive;
      varying vec3 vWPos;
      varying vec3 vN;
      varying float vTop;
      varying float vDepth;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        float top = step(0.5, normal.y);
        float w = sin(wp.x * 0.55 + uTime * 1.15) * 0.035
                + sin(wp.z * 0.73 - uTime * 0.9) * 0.03
                + sin((wp.x + wp.z) * 0.33 + uTime * 0.6) * 0.045;
        wp.y += w * top;
        vWPos = wp.xyz;
        vN = normal;
        vTop = top;
        vDepth = aEmissive;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uSkyTop;
      uniform vec3 uSkyHorizon;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform vec3 uCamPos;
      uniform float uNight;
      uniform sampler2D uReflectMap;
      uniform mat4 uReflectMatrix;
      uniform float uReflectStrength;
      varying vec3 vWPos;
      varying vec3 vN;
      varying float vTop;
      varying float vDepth;

      float wHash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }
      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = wHash(i);
        float b = wHash(i + vec2(1.0, 0.0));
        float c = wHash(i + vec2(0.0, 1.0));
        float d = wHash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      void main() {
        vec3 V = normalize(uCamPos - vWPos);
        float t = uTime;
        float ph1 = vWPos.x * 0.55 + t * 1.15;
        float ph2 = vWPos.z * 0.73 - t * 0.9;
        float ph3 = (vWPos.x + vWPos.z) * 0.33 + t * 0.6;
        float ph4 = vWPos.x * 2.1 + vWPos.z * 1.7 + t * 2.2;
        float ph5 = vWPos.x * 4.3 - vWPos.z * 3.7 - t * 3.1;
        float dx = cos(ph1) * 0.035 * 0.55 + cos(ph3) * 0.045 * 0.33
                 + cos(ph4) * 0.012 * 2.1 + cos(ph5) * 0.006 * 4.3;
        float dz = cos(ph2) * 0.03 * 0.73 + cos(ph3) * 0.045 * 0.33
                 + cos(ph4) * 0.012 * 1.7 - cos(ph5) * 0.006 * 3.7;
        vec3 N = normalize(vec3(-dx * 3.0, 1.0, -dz * 3.0));
        if (vTop < 0.5) N = normalize(vN);

        float NdV = max(dot(N, V), 0.0);
        float fres = pow(1.0 - NdV, 5.0);
        fres = mix(0.025, 1.0, fres);

        vec3 R = reflect(-V, N);
        float grad = pow(clamp(1.0 - R.y, 0.0, 1.0), 2.4);
        vec3 sky = mix(uSkyTop, uSkyHorizon, grad);
        sky = mix(sky, vec3(0.055, 0.16, 0.23), 0.30);
        float sd = max(dot(R, uSunDir), 0.0);
        float spec = pow(sd, 1200.0) * 14.0 + pow(sd, 90.0) * 0.35;
        float fresSun = pow(max(dot(N, normalize(uSunDir + V)), 0.0), 300.0) * 2.0;

        vec3 deep = mix(vec3(0.008, 0.042, 0.060), vec3(0.012, 0.045, 0.065), uNight);
        vec3 shallow = mix(vec3(0.035, 0.205, 0.225), vec3(0.015, 0.070, 0.095), uNight);
        float depthF = clamp(vDepth, 0.0, 1.0);
        vec3 body = mix(deep, shallow, clamp(NdV * 0.8 + 0.15, 0.0, 1.0));
        body = mix(body, deep, depthF * 0.55);

        vec3 col = body * 0.92;
        col = mix(col, sky, fres * 0.50);

        // Planar mirror pass: sample the scene rendered from the mirrored camera.
        if (uReflectStrength > 0.01 && vTop > 0.5) {
          vec4 rp = uReflectMatrix * vec4(vWPos, 1.0);
          vec2 ruv = rp.xy / max(rp.w, 0.001) * 0.5 + 0.5;
          ruv += vec2(N.x, N.z) * (0.045 + N.y * 0.025);
          ruv = clamp(ruv, vec2(0.002), vec2(0.998));
          vec3 refl = texture2D(uReflectMap, ruv).rgb;
          float mirror = clamp(fres * uReflectStrength * 0.82 + 0.05, 0.0, 0.86);
          col = mix(col, refl, mirror);
        }

        col += uSunColor * (spec + fresSun) * (1.0 - uNight * 0.7);
        // small sparkles
        float sparkle = pow(max(dot(R, uSunDir), 0.0), 6000.0) * 24.0;
        col += uSunColor * sparkle * (1.0 - uNight);

        // wave-crest foam drifting with the swell
        float crest = (sin(ph1) + sin(ph2) + sin(ph3)) * 0.3333;
        float foamN = vnoise(vWPos.xz * 0.45 + vec2(t * 0.16, -t * 0.12));
        float foam = smoothstep(0.72, 1.02, crest + foamN * 0.18) * 0.34;
        col = mix(col, vec3(0.80, 0.88, 0.93), foam * (0.30 + 0.70 * fres) * (1.0 - uNight * 0.75));

        float dist = length(uCamPos - vWPos);
        float fog = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
        col = mix(col, uFogColor, clamp(fog, 0.0, 0.80));

        float alpha = mix(mix(0.86, 0.975, depthF), 0.995, fres);
        gl_FragColor = vec4(col, alpha);
      }
    `})}function If(i,t){let e=new ke,n=[],s=[],r=[],o=[],a=[],l=[],c=[],h=[{n:[-1,0,0],c:[[-.5,-.5,-.5],[-.5,-.5,.5],[-.5,.5,.5],[-.5,.5,-.5]],tile:i.side,shade:.78},{n:[1,0,0],c:[[.5,-.5,.5],[.5,-.5,-.5],[.5,.5,-.5],[.5,.5,.5]],tile:i.side,shade:.9},{n:[0,-1,0],c:[[.5,-.5,.5],[-.5,-.5,.5],[-.5,-.5,-.5],[.5,-.5,-.5]],tile:i.bottom,shade:.6},{n:[0,1,0],c:[[-.5,.5,.5],[.5,.5,.5],[.5,.5,-.5],[-.5,.5,-.5]],tile:i.top,shade:1},{n:[0,0,-1],c:[[.5,-.5,-.5],[-.5,-.5,-.5],[-.5,.5,-.5],[.5,.5,-.5]],tile:i.side,shade:.72},{n:[0,0,1],c:[[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]],tile:i.side,shade:.84}],u=[[0,1],[1,1],[1,0],[0,0]];return h.forEach(d=>{let[f,p]=t.uv(d.tile,0,0),[y,g]=t.uv(d.tile,1,1),m=n.length/3;for(let v=0;v<4;v++){let _=d.c[v];n.push(_[0],_[1],_[2]),s.push(d.n[0],d.n[1],d.n[2]),r.push(f+(y-f)*u[v][0],p+(g-p)*u[v][1]),o.push(d.shade,d.shade,d.shade),a.push(0),l.push(i.emissive?1:0)}c.push(m,m+1,m+2,m,m+2,m+3)}),e.setAttribute("position",new Kt(n,3)),e.setAttribute("normal",new Kt(s,3)),e.setAttribute("uv",new Kt(r,2)),e.setAttribute("color",new Kt(o,3)),e.setAttribute("aSway",new Kt(a,1)),e.setAttribute("aEmissive",new Kt(l,1)),e.setIndex(c),e}var tx=`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`,ex=`
  varying vec3 vDir;
  uniform vec3 uZenith;
  uniform vec3 uHorizon;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uMoonDir;
  uniform float uTime;
  uniform float uNight;
  uniform float uCloud;
  uniform float uStars;
  uniform float uCamY;
  uniform float uCloudHeight;
  uniform float uFlash;
  uniform float uOvercast;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float hash13(vec3 p3) {
    p3 = fract(p3 * 0.1031);
    p3 += dot(p3, p3.zyx + 31.32);
    return fract((p3.x + p3.y) * p3.z);
  }
  float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }
  float fbm2(vec2 p) {
    float n = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      n += noise2(p) * amp;
      p = rot * p * 2.02 + vec2(11.7, 3.1);
      amp *= 0.5;
    }
    return n;
  }

  void main() {
    vec3 d = normalize(vDir);
    float y = d.y;

    vec3 col = mix(uHorizon, uZenith, pow(clamp(y, 0.0, 1.0), 0.55));
    if (y < 0.0) {
      col = mix(uHorizon, uHorizon * 0.34, clamp(-y * 4.0, 0.0, 1.0));
    }

    float sd = max(dot(d, uSunDir), 0.0);
    float md = max(dot(d, uMoonDir), 0.0);

    // Atmospheric scattering around the sun
    col += uSunColor * pow(sd, 5.0) * 0.020;
    col += uSunColor * pow(sd, 48.0) * 0.100;
    col += uSunColor * pow(sd, 900.0) * 1.2 * (1.0 - uNight * 0.55);

    // Sun disc (HDR so it blooms)
    float sunDisc = smoothstep(0.99955, 0.99985, sd);
    col += uSunColor * sunDisc * 5.0;

    // Moon
    float moonDisc = smoothstep(0.99935, 0.99972, md);
    col += vec3(0.78, 0.86, 1.0) * moonDisc * (2.0 + uNight * 8.0);
    col += vec3(0.42, 0.55, 0.85) * pow(md, 900.0) * 1.6 * uNight;

    // Stars
    if (y > -0.02) {
      vec2 suv = vec2(atan(d.z, d.x) * 30.0, asin(clamp(y, -1.0, 1.0)) * 40.0);
      vec2 cell = floor(suv);
      float h = hash12(cell);
      if (h > 0.972) {
        vec2 f = fract(suv) - 0.5;
        float star = smoothstep(0.20, 0.0, length(f));
        float twinkle = 0.65 + 0.35 * sin(uTime * 2.6 + h * 63.0);
        col += vec3(0.85, 0.92, 1.0) * star * twinkle * (h - 0.972) * 34.0 * uStars;
      }
      // faint galactic band
      float band = pow(abs(dot(d, normalize(vec3(0.35, 0.22, 0.91)))), 10.0);
      col += vec3(0.10, 0.13, 0.22) * band * 0.35 * uStars;
    }

    // Aurora curtains: soft green-violet ribbons that only appear at night.
    if (uStars > 0.04 && y > 0.02) {
      float ang = atan(d.z, d.x);
      float ribbon = exp(-pow((y - (0.26 + sin(ang * 2.0 + uTime * 0.05) * 0.10)) / 0.19, 2.0));
      vec2 ap = vec2(ang * 3.1, y * 4.2);
      float n = fbm2(ap + vec2(uTime * 0.028, uTime * 0.012));
      float curtain = smoothstep(0.46, 0.78, n) * smoothstep(0.02, 0.36, y);
      vec3 aurora = mix(vec3(0.10, 0.95, 0.62), vec3(0.36, 0.45, 1.0), smoothstep(0.32, 0.82, n));
      col += aurora * ribbon * curtain * uStars * 0.72;
    }

    // Clouds: two intersecting planes for a soft volumetric feel
    if (y > 0.012 && uCloud > 0.01) {
      float fadeH = smoothstep(0.012, 0.19, y);
      float t1 = (uCloudHeight - uCamY) / y;
      vec2 p1 = (d.xz * t1) * 0.0016 + vec2(uTime * 0.0022, uTime * 0.0013) + vec2(12.0, 4.0);
      float n1 = fbm2(p1);
      float t2 = (uCloudHeight * 1.42 - uCamY) / y;
      vec2 p2 = (d.xz * t2) * 0.0011 + vec2(-uTime * 0.0011, uTime * 0.0019) + vec2(31.0, 7.0);
      float n2 = fbm2(p2);
      float n = n1 * 0.68 + n2 * 0.32;
      float cover = mix(0.66, 0.30, uCloud);
      float density = smoothstep(cover, cover + 0.16, n);
      float detail = smoothstep(0.46, 0.62, n2);
      density *= fadeH;
      if (density > 0.002) {
        float litAmount = clamp(uSunDir.y * 2.6 + 0.16, 0.0, 1.0);
        vec3 lit = mix(vec3(0.50, 0.56, 0.68), vec3(1.05, 0.98, 0.90), litAmount);
        lit = mix(lit, uSunColor * 1.25, clamp(pow(sd, 4.0) * 0.9, 0.0, 1.0));
        vec3 shade = mix(vec3(0.12, 0.15, 0.23), vec3(0.52, 0.58, 0.68), litAmount);
        vec3 cc = mix(shade, lit, clamp(0.30 + detail * 0.85, 0.0, 1.0));
        // sun silver lining
        cc += uSunColor * pow(sd, 12.0) * 0.30;
        cc *= (1.0 - uNight * 0.84);
        col = mix(col, cc, clamp(density * 1.05, 0.0, 0.97));
      }
    }

    // Overcast dims the dome; lightning bleeds a cool white across the whole sky.
    col *= 1.0 - uOvercast * 0.30;
    col += vec3(0.80, 0.86, 1.0) * uFlash * (0.05 + 0.20 * smoothstep(-0.08, 0.42, y));
    col += uSunColor * uFlash * 0.06 * pow(max(sd, 0.0), 3.0);

    gl_FragColor = vec4(col, 1.0);
  }
`,dl=class{constructor(){this.uniforms={uZenith:{value:new pt(.05,.15,.38)},uHorizon:{value:new pt(.5,.66,.84)},uSunDir:{value:new L(0,1,0)},uSunColor:{value:new pt(1,.9,.78)},uMoonDir:{value:new L(0,-1,0)},uTime:{value:0},uNight:{value:0},uCloud:{value:.62},uStars:{value:0},uCamY:{value:48},uCloudHeight:{value:178},uFlash:{value:0},uOvercast:{value:0}},this.material=new Fe({vertexShader:tx,fragmentShader:ex,uniforms:this.uniforms,side:Ln,depthWrite:!1,depthTest:!0,fog:!1}),this.mesh=new Lt(new So(900,40,24),this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1e3,this.envScene=new Nr,this.envSky=new Lt(new So(64,24,14),this.material),this.envSky.frustumCulled=!1,this.envScene.add(this.envSky),this.pmrem=null,this.envRT=null,this.lastEnvElevation=-999,this.dayZenith=new pt(.018,.062,.2),this.dayHorizon=new pt(.255,.415,.605),this.duskZenith=new pt(.035,.05,.125),this.duskHorizon=new pt(.86,.34,.12),this.nightZenith=new pt(8e-4,.0018,.0052),this.nightHorizon=new pt(.006,.012,.028),this.daySun=new pt(1,.93,.82),this.duskSun=new pt(1,.48,.18),this._tmpA=new pt,this._tmpB=new pt}update({sunDir:t,moonDir:e,time:n,cloudCover:s=.62,cameraY:r=48,flash:o=0,overcast:a=0}){let l=t.y,c=bn(-.05,.28,l),h=Math.exp(-Math.pow((l-.06)/.15,2))*.85,u=1-bn(-.22,.02,l),d=this._tmpA.copy(this.nightZenith).lerp(this.dayZenith,c),f=this._tmpB.copy(this.nightHorizon).lerp(this.dayHorizon,c).lerp(this.duskHorizon,h),p=new pt().copy(this.duskSun).lerp(this.daySun,bn(0,.3,l)),y=this.uniforms;return y.uZenith.value.copy(d),y.uHorizon.value.copy(f),y.uSunDir.value.copy(t),y.uMoonDir.value.copy(e),y.uSunColor.value.copy(p),y.uTime.value=n,y.uNight.value=u,y.uCloud.value=s,y.uStars.value=di(u*(1-s*.85),0,1),y.uCamY.value=r,y.uFlash.value=o,y.uOvercast.value=a,{zenith:d,horizon:f,sunColor:p,nightF:u,dayF:c,duskF:h}}refreshEnvironment(t){this.pmrem||(this.pmrem=new kr(t));let e=this.pmrem.fromScene(this.envScene,.03,.1,240);return this.envRT&&this.envRT.dispose(),this.envRT=e,e.texture}dispose(){this.material.dispose(),this.mesh.geometry.dispose(),this.envSky.geometry.dispose(),this.envRT&&this.envRT.dispose(),this.pmrem&&this.pmrem.dispose()}};var fl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Ti=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},nx=new Dr(-1,1,1,-1,0,1),Fh=class extends ke{constructor(){super(),this.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Kt([0,2,0,0,2,0],2))}},ix=new Fh,Yr=class{constructor(t){this._mesh=new Lt(ix,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,nx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var $r=class extends Ti{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Fe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Hr.clone(t.uniforms),this.material=new Fe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Yr(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Po=class extends Ti{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},pl=class extends Ti{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var ml=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new Tt);this._width=n.width,this._height=n.height,e=new xn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Xn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $r(fl),this.copyPass.material.blending=ki,this.clock=new tl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Po!==void 0&&(o instanceof Po?n=!0:o instanceof pl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Tt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var gl=class extends Ti{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pt}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Df={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Kr=class i extends Ti{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Tt(t.x,t.y):new Tt(256,256),this.clearColor=new pt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new xn(r,o,{type:Xn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new xn(r,o,{type:Xn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new xn(r,o,{type:Xn});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Df;this.highPassUniforms=Hr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Fe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Tt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=fl;this.copyUniforms=Hr.clone(h.uniforms),this.blendMaterial=new Fe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Gn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new pt,this.oldClearAlpha=1,this.basic=new Si,this.fsQuad=new Yr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Tt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Fe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Tt(.5,.5)},direction:{value:new Tt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Fe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Kr.BlurDirectionX=new Tt(1,0);Kr.BlurDirectionY=new Tt(0,1);var sx={uniforms:{tDiffuse:{value:null},uTime:{value:0},uExposure:{value:.96},uVignette:{value:.56},uUnderwater:{value:0},uAspect:{value:16/9},uSunScreen:{value:new Tt(.5,.5)},uSunVis:{value:0},uSunColor:{value:new pt(1,.72,.42)},uSaturation:{value:1.04},uGrain:{value:.028},uWet:{value:0},uDanger:{value:0},uNight:{value:0},uDusk:{value:0},uShaft:{value:1}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uExposure;
    uniform float uVignette;
    uniform float uUnderwater;
    uniform float uAspect;
    uniform vec2 uSunScreen;
    uniform float uSunVis;
    uniform vec3 uSunColor;
    uniform float uSaturation;
    uniform float uGrain;
    uniform float uWet;
    uniform float uDanger;
    uniform float uNight;
    uniform float uDusk;
    uniform float uShaft;
    varying vec2 vUv;

    vec3 aces(vec3 x) {
      return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
    }
    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    void main() {
      vec2 uv = vUv;
      if (uUnderwater > 0.001) {
        uv += vec2(sin(uv.y * 23.0 + uTime * 2.1), cos(uv.x * 17.0 + uTime * 1.7)) * 0.0022 * uUnderwater;
      }
      vec2 dc = uv - 0.5;
      float r2 = dot(dc, dc);
      vec2 ca = dc * r2 * 0.008;
      vec3 col;
      col.r = texture2D(tDiffuse, uv + ca).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - ca).b;

      // Lens haze around the sun (with a static dust/smudge pattern).
      float d = length((uv - uSunScreen) * vec2(uAspect, 1.0));
      float dirt = hash(floor(uv * vec2(190.0, 190.0)));
      float dirtMask = 0.72 + 0.55 * smoothstep(0.72, 0.96, dirt);
      float glow = (exp(-d * 7.0) * 0.030 + exp(-d * 30.0) * 0.060) * dirtMask;
      float streak = exp(-abs(uv.y - uSunScreen.y) * 190.0) * exp(-abs(uv.x - uSunScreen.x) * 2.6) * 0.020;
      col += uSunColor * (glow + streak) * uSunVis;
      // Cool anamorphic streak that only blooms at low sun.
      float blueStreak = exp(-abs(uv.y - uSunScreen.y) * 300.0) * exp(-abs(uv.x - uSunScreen.x) * 1.7);
      col += vec3(0.28, 0.46, 0.92) * blueStreak * uSunVis * uDusk * 0.045;

      // Screen-space crepuscular shafts radiating from the sun
      if (uSunVis > 0.001 && uShaft > 0.01) {
        float jitter = hash(uv * 913.7 + uTime) * 0.5;
        vec2 delta = (uSunScreen - uv) * (0.86 / 18.0);
        vec2 sp = uv + delta * jitter;
        float dec = 0.94;
        vec3 shaft = vec3(0.0);
        for (int i = 0; i < 18; i++) {
          sp += delta;
          vec3 s = texture2D(tDiffuse, clamp(sp, 0.0, 1.0)).rgb;
          float l = max(dot(s, vec3(0.2126, 0.7152, 0.0722)) - 0.85, 0.0);
          float w = exp(-float(i) * 0.085);
          shaft += s * l * dec * w;
          dec *= 0.90;
        }
        col += min(shaft * 0.14, vec3(0.62)) * uSunColor * uSunVis * uShaft * (0.35 + uDusk * 0.65);
      }

      // Exposure and filmic grade
      col *= uExposure;
      float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(lum), col, uSaturation);

      // Atmospheric colour grade: cool moonlit shadows, warm low-sun scattering.
      col += vec3(-0.004, 0.006, 0.016) * uNight;
      col *= mix(vec3(1.03, 1.0, 0.975), vec3(0.90, 0.96, 1.10), uNight * 0.62);
      col = mix(col, col * vec3(1.11, 0.97, 0.86) + vec3(0.018, 0.006, 0.0), uDusk * 0.55);

      // Filmic split-tone: cool lifted shadows, warm highlights.
      float toneK = smoothstep(0.12, 0.72, lum);
      col = mix(col * vec3(0.93, 0.985, 1.075), col * vec3(1.055, 1.008, 0.955), toneK) * 0.55
        + col * 0.45;
      col *= vec3(1.02, 1.0, 0.978);
      col += vec3(-0.002, 0.003, 0.008) * (1.0 - smoothstep(0.0, 0.35, lum));
      col = aces(col);
      col = mix(col, clamp(col * col * (3.0 - 2.0 * col), 0.0, 1.0), 0.16);

      // Underwater tint
      col = mix(col, col * vec3(0.42, 0.76, 0.88) + vec3(0.0, 0.012, 0.028), uUnderwater * 0.85);

      // Rain on the lens: scattered droplets plus thin run-off streaks.
      if (uWet > 0.01) {
        vec2 p = uv * vec2(uAspect, 1.0) * 9.0;
        vec2 cell = floor(p);
        vec2 c = fract(p) - 0.5;
        float h = hash(cell * 1.7 + floor(uTime * 2.0));
        float drop = smoothstep(0.26, 0.02, length(c * vec2(1.0, 1.35))) * step(0.70, h);
        float streak = smoothstep(0.045, 0.0, abs(c.x)) * smoothstep(0.42, 0.0, abs(c.y + (h - 0.5) * 0.7)) * step(0.52, h);
        vec3 refr = texture2D(tDiffuse, clamp(uv + c * 0.024 * drop, 0.0, 1.0)).rgb;
        col = mix(col, refr * 1.04 + 0.015, (drop * 0.55 + streak * 0.22) * uWet);
        col = mix(col, col * vec3(0.86, 0.92, 0.99), uWet * 0.16);
      }

      // Low-health danger pulse hugging the frame edges.
      if (uDanger > 0.01) {
        float edge = smoothstep(0.34, 0.92, length(dc * vec2(1.0, 0.95)));
        float pulse = 0.62 + 0.38 * sin(uTime * 3.6);
        col = mix(col, vec3(0.46, 0.035, 0.05), edge * uDanger * pulse * 0.55);
      }

      float vig = smoothstep(1.02, 0.28, length(dc * vec2(1.0, 0.92)));
      col *= mix(1.0, vig, uVignette);

      float g = hash(uv * vec2(1733.0, 977.0) + fract(uTime) * 73.0) - 0.5;
      col += g * uGrain * 0.5;

      col = pow(clamp(col, 0.0, 1.0), vec3(1.0 / 2.2));
      gl_FragColor = vec4(col, 1.0);
    }
  `},yl=class{constructor(t,e,n){this.renderer=t;let s=t.getDrawingBufferSize(new Tt),r=new xn(s.x,s.y,{type:Xn,samples:4,colorSpace:hi});this.composer=new ml(t,r),this.renderPass=new gl(e,n),this.composer.addPass(this.renderPass),this.bloom=new Kr(new Tt(s.x,s.y),.22,.62,1),this.composer.addPass(this.bloom),this.finalPass=new $r(sx),this.finalPass.renderToScreen=!0,this.composer.addPass(this.finalPass),this.uniforms=this.finalPass.uniforms,this.setSize(window.innerWidth,window.innerHeight,t.getPixelRatio())}setSize(t,e,n){this.width=t,this.height=e,this.composer.setPixelRatio(n),this.composer.setSize(t,e),this.uniforms.uAspect.value=t/e}setQuality(t){this.bloom.strength=t.bloomStrength,this.bloom.radius=t.bloomRadius,this.uniforms.uExposure.value=t.exposure,this.uniforms.uVignette.value=t.vignette,this.uniforms.uGrain.value=t.grain}setUnderwater(t){this.uniforms.uUnderwater.value=t}setWet(t){this.uniforms.uWet.value=t}setDanger(t){this.uniforms.uDanger.value=t}setSun(t,e,n,s){this.uniforms.uSunScreen.value.set(t,e),this.uniforms.uSunVis.value=n,s&&this.uniforms.uSunColor.value.copy(s)}setAtmosphere({night:t=0,dusk:e=0,shafts:n=1}={}){this.uniforms.uNight.value=t,this.uniforms.uDusk.value=e,this.uniforms.uShaft.value=n}render(t){this.composer.render(t)}dispose(){this.composer.dispose(),this.bloom.dispose()}},_l=class{constructor(t,e){this.renderer=t,this.waterY=e,this.enabled=!1,this.frame=0,this.camera=new _n,this.bias=new ge().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),this.matrix=new ge,this._vp=new ge,this.rt=new xn(2,2,{type:Xn,depthBuffer:!0,colorSpace:hi}),this.texture=this.rt.texture}setSize(t,e,n=1){let s=Math.max(2,Math.floor(t*n*.5)),r=Math.max(2,Math.floor(e*n*.5));this.rt.setSize(s,r)}render(t,e,n,s){if(!this.enabled||(this.frame++,this.frame%2!==0))return;let r=this.camera;r.position.set(n.position.x,this.waterY*2-n.position.y,n.position.z),r.rotation.order=n.rotation.order,r.rotation.set(-n.rotation.x,n.rotation.y,-n.rotation.z),r.fov=n.fov,r.aspect=n.aspect,r.near=n.near,r.far=n.far,r.updateProjectionMatrix(),r.updateMatrixWorld(!0),r.matrixWorldInverse.copy(r.matrixWorld).invert(),this._vp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this.matrix.copy(this.bias).multiply(this._vp);let o=s.uniforms;o.uReflectMatrix&&o.uReflectMatrix.value.copy(this.matrix),o.uReflectMap&&(o.uReflectMap.value=this.texture);let a=s.visible,l=t.getRenderTarget(),c=t.shadowMap.autoUpdate;s.visible=!1,t.shadowMap.autoUpdate=!1,t.setRenderTarget(this.rt),t.render(e,r),t.setRenderTarget(l),t.shadowMap.autoUpdate=c,s.visible=a}dispose(){this.rt.dispose()}};var Lo=1e3,ve=i=>Lo+i;var T={stick:100,coal:101,ironIngot:102,goldIngot:103,apple:104,brick:105,diamond:106,porkchop:107,cookedPorkchop:108,beef:109,steak:110,feather:111,chicken:112,cookedChicken:113,dyeRed:114,dyeYellow:115,dyeBlack:116,emerald:117,lapis:118,bone:119,string:120,dyeBlue:121,dyeGreen:122,dyeCyan:123,dyeOrange:124,dyePurple:125,dyePink:126,dyeWhite:127,dyeLime:128,dyeBrown:129,rabbit:130,cookedRabbit:131,leather:132,mutton:133,cookedMutton:134,boat:135,minecart:136,abyssKey:137,abyssCore:138},_e=[ve(9),ve(31),ve(32),ve(47)],vl={[T.stick]:{name:"\u6728\u68CD"},[T.coal]:{name:"\u7164\u70AD"},[T.ironIngot]:{name:"\u94C1\u952D"},[T.goldIngot]:{name:"\u91D1\u952D"},[T.apple]:{name:"\u82F9\u679C",food:4},[T.brick]:{name:"\u7EA2\u7816"},[T.diamond]:{name:"\u94BB\u77F3"},[T.porkchop]:{name:"\u751F\u732A\u8089",food:3},[T.cookedPorkchop]:{name:"\u719F\u732A\u6392",food:8},[T.beef]:{name:"\u751F\u725B\u8089",food:3},[T.steak]:{name:"\u725B\u6392",food:8},[T.feather]:{name:"\u7FBD\u6BDB"},[T.chicken]:{name:"\u751F\u9E21\u8089",food:2},[T.cookedChicken]:{name:"\u719F\u9E21\u8089",food:6},[T.dyeRed]:{name:"\u7EA2\u8272\u67D3\u6599"},[T.dyeYellow]:{name:"\u9EC4\u8272\u67D3\u6599"},[T.dyeBlack]:{name:"\u9ED1\u8272\u67D3\u6599"},[T.emerald]:{name:"\u7EFF\u5B9D\u77F3"},[T.lapis]:{name:"\u9752\u91D1\u77F3"},[T.bone]:{name:"\u9AA8\u5934"},[T.string]:{name:"\u7EBF"},[T.dyeBlue]:{name:"\u84DD\u8272\u67D3\u6599"},[T.dyeGreen]:{name:"\u7EFF\u8272\u67D3\u6599"},[T.dyeCyan]:{name:"\u9752\u8272\u67D3\u6599"},[T.dyeOrange]:{name:"\u6A59\u8272\u67D3\u6599"},[T.dyePurple]:{name:"\u7D2B\u8272\u67D3\u6599"},[T.dyePink]:{name:"\u7C89\u8272\u67D3\u6599"},[T.dyeWhite]:{name:"\u767D\u8272\u67D3\u6599"},[T.dyeLime]:{name:"\u9EC4\u7EFF\u8272\u67D3\u6599"},[T.dyeBrown]:{name:"\u68D5\u8272\u67D3\u6599"},[T.rabbit]:{name:"\u751F\u5154\u8089",food:2},[T.cookedRabbit]:{name:"\u719F\u5154\u8089",food:6},[T.leather]:{name:"\u76AE\u9769"},[T.mutton]:{name:"\u751F\u7F8A\u8089",food:2},[T.cookedMutton]:{name:"\u719F\u7F8A\u8089",food:6},[T.boat]:{name:"\u6A61\u6728\u8239"},[T.minecart]:{name:"\u77FF\u8F66"},[T.abyssKey]:{name:"\u7194\u754C\u4E4B\u94A5"},[T.abyssCore]:{name:"\u7194\u5FC3"}},Ml=[{key:"wood",name:"\u6728",color:"#b3854c",speed:2,dur:60,dmg:0},{key:"stone",name:"\u77F3",color:"#9aa1a9",speed:3.4,dur:132,dmg:1},{key:"iron",name:"\u94C1",color:"#dfe6ee",speed:5.2,dur:251,dmg:2},{key:"diamond",name:"\u94BB\u77F3",color:"#7be3df",speed:7.4,dur:820,dmg:3}],Vh=[{key:"pickaxe",name:"\u9550",baseDmg:2},{key:"axe",name:"\u65A7",baseDmg:3},{key:"shovel",name:"\u94F2",baseDmg:2},{key:"sword",name:"\u5251",baseDmg:4}],Ai=(i,t)=>200+i*10+t,Hh={};Ml.forEach((i,t)=>{Vh.forEach((e,n)=>{Hh[Ai(t,n)]={name:`${i.name}${e.name}`,tool:e.key,speed:i.speed,damage:e.baseDmg+i.dmg,maxDur:i.dur,tier:t+1,color:i.color,keyName:`tier${t}_${e.key}`}})});var kf=new Map;function Te(i){if(i==null)return null;let t=kf.get(i);if(t)return t;if(i>=Lo){let e=Se[i-Lo];if(!e||e.id===0||e.water)return null;t={id:i,name:e.name,block:e.id,max:64,tile:e.side,isBlock:!0}}else if(Hh[i])t={id:i,max:1,...Hh[i]};else if(vl[i])t={id:i,max:64,...vl[i]};else return null;return kf.set(i,t),t}function Io(i){let t=Te(i);return t?t.max:64}function se(i,t=1,e){let n=Te(i);if(!n)return null;let s={id:i,count:Math.min(t,n.max)};return n.maxDur&&(s.dur=e??n.maxDur),s}var xl=class{constructor(t=36){this.size=t,this.slots=new Array(t).fill(null),this.selected=0}get(t){return this.slots[t]||null}set(t,e){this.slots[t]=e&&e.count>0?e:null}count(t){let e=0;for(let n of this.slots)n&&n.id===t&&(e+=n.count);return e}firstEmpty(){return this.slots.findIndex(t=>!t)}add(t,e=1,n){let s=Te(t);if(!s)return e;let r=e;if(s.max>1)for(let o=0;o<this.size&&r>0;o++){let a=this.slots[o];if(a&&a.id===t&&a.count<s.max){let l=Math.min(s.max-a.count,r);a.count+=l,r-=l}}for(let o=0;o<this.size&&r>0;o++)if(!this.slots[o]){let a=Math.min(s.max,r);this.slots[o]=se(t,a,n),r-=a}return r}remove(t,e=1){let n=e;for(let s=0;s<this.size&&n>0;s++){let r=this.slots[s];if(r&&r.id===t){let o=Math.min(r.count,n);r.count-=o,n-=o,r.count<=0&&(this.slots[s]=null)}}return n}removeAt(t,e=1){let n=this.slots[t];if(!n)return null;let s=Math.min(n.count,e);return n.count-=s,n.count<=0&&(this.slots[t]=null),{...n,count:s}}has(t,e=1){return this.count(t)>=e}},V=ve;function ue(i,t,e=1){return{type:"shaped",rows:i,out:t,count:e}}function be(i,t,e=1){return{type:"shapeless",ids:i,out:t,count:e}}var rx=[_e,[V(4)],[T.ironIngot],[T.diamond]],bl=[ue([[V(8)]],V(9),4),ue([[V(26)]],V(31),4),ue([[V(28)]],V(32),4),ue([[_e],[_e]],T.stick,4),ue([[_e,_e],[_e,_e]],V(37),1),ue([[_e,_e,_e],[_e,null,_e],[_e,_e,_e]],V(39),1),ue([[V(4),V(4),V(4)],[V(4),null,V(4)],[V(4),V(4),V(4)]],V(38),1),ue([[V(3),V(3)],[V(3),V(3)]],V(19),4),ue([[V(5),V(5)],[V(5),V(5)]],V(6),4),ue([[V(5),V(5),V(5)],[V(5),null,V(5)],[V(5),V(5),V(5)]],V(30),8),ue([[T.coal],[T.stick]],V(36),4),ue([[V(45)]],V(47),4),ue([[T.brick,T.brick],[T.brick,T.brick]],V(41),1),ue([[V(19),V(19)],[V(19),V(19)]],V(42),4),be([V(41),V(22)],V(44),1),be([T.ironIngot,T.ironIngot,T.ironIngot,V(36)],V(43),1),be([V(23)],T.dyeRed,2),be([V(24)],T.dyeYellow,2),be([T.coal],T.dyeBlack,2),be([V(33),T.dyeRed],V(34),1),be([V(33),T.dyeYellow],V(49),1),be([V(33),T.dyeBlack],V(50),1),ue([[T.goldIngot,T.goldIngot,T.goldIngot],[T.goldIngot,T.goldIngot,T.goldIngot],[T.goldIngot,T.goldIngot,T.goldIngot]],V(55),1),be([V(55)],T.goldIngot,9),ue([[T.ironIngot,T.ironIngot,T.ironIngot],[T.ironIngot,T.ironIngot,T.ironIngot],[T.ironIngot,T.ironIngot,T.ironIngot]],V(56),1),be([V(56)],T.ironIngot,9),ue([[T.coal,T.coal,T.coal],[T.coal,T.coal,T.coal],[T.coal,T.coal,T.coal]],V(57),1),be([V(57)],T.coal,9),ue([[T.emerald,T.emerald,T.emerald],[T.emerald,T.emerald,T.emerald],[T.emerald,T.emerald,T.emerald]],V(59),1),be([V(59)],T.emerald,9),ue([[T.lapis,T.lapis,T.lapis],[T.lapis,T.lapis,T.lapis],[T.lapis,T.lapis,T.lapis]],V(61),1),be([V(61)],T.lapis,9),ue([[V(52),V(52)],[V(52),V(52)]],V(54),4),ue([[V(54),V(54)],[V(54),V(54)]],V(53),4),ue([[V(76),V(76)],[V(76),V(76)]],V(77),4),ue([[V(78),V(78)],[V(78),V(78)]],V(79),4),ue([[V(80),V(80)],[V(80),V(80)]],V(81),4),be([V(71)],T.dyeBlue,2),be([T.lapis],T.dyeBlue,2),be([V(72)],T.dyeBrown,2),be([T.bone],T.dyeWhite,3),be([T.dyeBlue,T.dyeYellow],T.dyeGreen,2),be([T.dyeRed,T.dyeBlue],T.dyePurple,2),be([T.dyeRed,T.dyeWhite],T.dyePink,2),be([T.dyeBlue,T.dyeWhite],T.dyeCyan,2),be([T.dyeRed,T.dyeYellow],T.dyeOrange,2),be([T.dyeGreen,T.dyeWhite],T.dyeLime,2),be([V(33),T.dyeBlue],V(35),1),be([V(33),T.dyeGreen],V(63),1),be([V(33),T.dyeOrange],V(64),1),be([V(33),T.dyeCyan],V(65),1),be([V(33),T.dyePurple],V(66),1),be([V(33),T.dyePink],V(67),1),be([V(33),T.dyeLime],V(82),1),be([V(33),T.dyeBrown],V(83),1),ue([[_e,_e,_e],[T.string,T.string,T.string],[_e,_e,_e]],V(70),1),ue([[V(22),V(22),V(22)],[V(22),V(22),V(22)],[V(22),V(22),V(22)]],V(69),1),ue([[V(42),V(42)],[V(42),V(42)]],V(84),4),be([V(21),T.dyeRed],V(62),1),ue([[V(85),V(85)],[V(85),V(85)]],V(86),4),ue([[V(13),V(13)],[V(13),V(13)]],V(89),4),ue([[V(33),V(33),V(33)],[_e,_e,_e]],V(91),1),ue([[_e,null,_e],[_e,_e,_e]],T.boat,1),ue([[T.ironIngot,null,T.ironIngot],[T.ironIngot,T.ironIngot,T.ironIngot]],T.minecart,1),ue([[T.ironIngot,T.ironIngot,T.ironIngot],[T.ironIngot,T.stick,T.ironIngot]],V(92),8)];Ml.forEach((i,t)=>{let e=rx[t],n=Ai(t,0),s=Ai(t,1),r=Ai(t,2),o=Ai(t,3);bl.push(ue([[e,e,e],[null,T.stick,null],[null,T.stick,null]],n,1),ue([[e,e,null],[e,T.stick,null],[null,T.stick,null]],s,1),ue([[e],[T.stick],[T.stick]],r,1),ue([[e],[e],[T.stick]],o,1))});function Nf(i,t){return t==null?!1:Array.isArray(i)?i.includes(t):i===t}function ox(i,t){let e=3,n=-1,s=3,r=-1;for(let l=0;l<3;l++)for(let c=0;c<3;c++)i[l*3+c]!=null&&(e=Math.min(e,l),n=Math.max(n,l),s=Math.min(s,c),r=Math.max(r,c));if(n<0)return!1;let o=n-e+1,a=r-s+1;if(o!==t.rows.length||a!==t.rows[0].length)return!1;for(let l=0;l<o;l++)for(let c=0;c<a;c++){let h=t.rows[l][c],u=i[(e+l)*3+(s+c)];if(h==null){if(u!=null)return!1}else if(!Nf(h,u))return!1}return!0}function ax(i,t){let e=i.filter(s=>s!=null);if(e.length!==t.ids.length)return!1;let n=new Array(e.length).fill(!1);for(let s of t.ids){let r=e.findIndex((o,a)=>!n[a]&&Nf(s,o));if(r<0)return!1;n[r]=!0}return!0}function Gh(i){let t=i.map(e=>e?e.id:null);for(let e of bl)if(e.type==="shaped"?ox(t,e):ax(t,e))return{recipe:e,out:e.out,count:e.count};return null}function lx(i,t,e){i.lineCap="round",i.strokeStyle="#6d4522",i.lineWidth=5,i.beginPath(),i.moveTo(9,26),i.lineTo(21,12),i.stroke(),i.strokeStyle="#b28148",i.lineWidth=2.5,i.beginPath(),i.moveTo(9,26),i.lineTo(21,12),i.stroke(),i.strokeStyle=e,i.fillStyle=e,i.lineWidth=3,t==="pickaxe"?(i.beginPath(),i.moveTo(13,5),i.quadraticCurveTo(22,6,27,13),i.moveTo(27,5),i.quadraticCurveTo(19,7,13,5),i.stroke(),i.beginPath(),i.moveTo(13,4),i.lineTo(28,4),i.quadraticCurveTo(26,10,22,12),i.lineTo(18,8),i.closePath(),i.fill()):t==="axe"?(i.beginPath(),i.moveTo(17,5),i.lineTo(28,8),i.quadraticCurveTo(28,15,20,16),i.lineTo(17,12),i.closePath(),i.fill(),i.strokeStyle="rgba(255,255,255,0.45)",i.lineWidth=1.4,i.beginPath(),i.moveTo(19,7),i.lineTo(25,9),i.stroke()):t==="shovel"?(i.beginPath(),i.moveTo(18,5),i.lineTo(28,5),i.lineTo(27,13),i.quadraticCurveTo(23,17,19,13),i.closePath(),i.fill(),i.strokeStyle="rgba(255,255,255,0.4)",i.lineWidth=1.3,i.stroke()):(i.save(),i.translate(16,16),i.rotate(Math.PI/4),i.fillRect(-2,-12,4,14),i.fillStyle="#d8b56a",i.fillRect(-5,1,10,2.5),i.fillStyle="#7a4f28",i.fillRect(-1.5,4,3,9),i.restore())}function cx(i,t){if(t===T.boat)i.fillStyle="#8a5f34",i.beginPath(),i.moveTo(4,13),i.lineTo(28,13),i.lineTo(23,24),i.lineTo(9,24),i.closePath(),i.fill(),i.fillStyle="#a97a45",i.fillRect(6,11,20,3),i.fillStyle="#5c3d20",i.beginPath(),i.moveTo(8,14),i.lineTo(24,14),i.lineTo(21,21),i.lineTo(11,21),i.closePath(),i.fill(),i.strokeStyle="#c79a63",i.lineWidth=2,i.beginPath(),i.moveTo(16,14),i.lineTo(16,24),i.stroke();else if(t===T.minecart){i.fillStyle="#8f979f",i.beginPath(),i.moveTo(6,10),i.lineTo(26,10),i.lineTo(23,21),i.lineTo(9,21),i.closePath(),i.fill(),i.fillStyle="#c3cad1",i.fillRect(8,12,16,2),i.fillStyle="#5a5f66",i.fillRect(9,20,14,2);for(let e of[10,22])i.fillStyle="#2c3036",i.beginPath(),i.arc(e,25,2.6,0,Math.PI*2),i.fill(),i.fillStyle="#9aa2ab",i.beginPath(),i.arc(e,25,1.1,0,Math.PI*2),i.fill();i.fillStyle="#d8a640",i.fillRect(13,6,6,4)}else if(t===T.stick)i.strokeStyle="#6d4522",i.lineWidth=5,i.lineCap="round",i.beginPath(),i.moveTo(8,25),i.lineTo(24,8),i.stroke(),i.strokeStyle="#b28148",i.lineWidth=2.5,i.beginPath(),i.moveTo(9,24),i.lineTo(23,9),i.stroke();else if(t===T.coal)i.fillStyle="#2c2f33",i.beginPath(),i.ellipse(16,17,9,7,.2,0,Math.PI*2),i.fill(),i.fillStyle="#17191c",i.beginPath(),i.ellipse(12,14,4,3,0,0,Math.PI*2),i.fill(),i.fillStyle="#4a4e54",i.beginPath(),i.ellipse(20,15,3,2,0,0,Math.PI*2),i.fill(),i.fillStyle="#6a7078",i.beginPath(),i.ellipse(18,20,1.6,1.2,0,0,Math.PI*2),i.fill();else if(t===T.ironIngot||t===T.goldIngot){let e=t===T.goldIngot,n=e?"#e6bb4f":"#c8d0d8",s=e?"#ffe9a3":"#eef4f8",r=e?"#b48a2c":"#9aa4ae";i.fillStyle=n,i.beginPath(),i.moveTo(7,21),i.lineTo(11,12),i.lineTo(25,12),i.lineTo(21,21),i.closePath(),i.fill(),i.fillStyle=s,i.beginPath(),i.moveTo(11,12),i.lineTo(25,12),i.lineTo(23,15),i.lineTo(9,15),i.closePath(),i.fill(),i.fillStyle=r,i.fillRect(8,21,13,2)}else if(t===T.apple)i.fillStyle="#c73b3b",i.beginPath(),i.arc(16,19,9,0,Math.PI*2),i.fill(),i.fillStyle="#e5615a",i.beginPath(),i.arc(13,16,5,Math.PI*1.05,Math.PI*1.9),i.fill(),i.strokeStyle="#6d4522",i.lineWidth=2,i.beginPath(),i.moveTo(16,10),i.lineTo(17,4),i.stroke(),i.fillStyle="#5b9b44",i.beginPath(),i.ellipse(21,6,5,2.4,-.5,0,Math.PI*2),i.fill();else if(t===T.brick)i.fillStyle="#a8563f",i.fillRect(5,10,22,6),i.fillStyle="#bf6a50",i.fillRect(8,18,20,6),i.fillStyle="rgba(255,255,255,0.22)",i.fillRect(5,10,22,1.5),i.fillRect(8,18,20,1.5),i.strokeStyle="#7c3b2a",i.lineWidth=1.2,i.strokeRect(5,10,22,6),i.strokeRect(8,18,20,6);else if(t===T.diamond)i.save(),i.translate(16,17),i.rotate(Math.PI/4),i.fillStyle="#59d9d2",i.fillRect(-7,-7,14,14),i.fillStyle="#a8f5ef",i.beginPath(),i.moveTo(-7,-7),i.lineTo(7,-7),i.lineTo(0,0),i.closePath(),i.fill(),i.fillStyle="#2f9d9a",i.beginPath(),i.moveTo(-7,7),i.lineTo(0,0),i.lineTo(7,7),i.closePath(),i.fill(),i.restore(),i.fillStyle="rgba(255,255,255,0.85)",i.fillRect(12,8,2,2);else if(t===T.leather)i.fillStyle="#a8703f",i.beginPath(),i.moveTo(6,9),i.quadraticCurveTo(10,4,16,6),i.quadraticCurveTo(23,4,26,10),i.lineTo(27,22),i.quadraticCurveTo(22,27,16,25),i.quadraticCurveTo(9,27,5,21),i.closePath(),i.fill(),i.strokeStyle="#d7b184",i.lineWidth=1.2,i.setLineDash([2,2]),i.stroke(),i.setLineDash([]),i.fillStyle="rgba(255,255,255,0.16)",i.beginPath(),i.ellipse(13,13,5,3.5,-.5,0,Math.PI*2),i.fill();else if(t===T.porkchop||t===T.cookedPorkchop||t===T.beef||t===T.steak||t===T.chicken||t===T.cookedChicken||t===T.rabbit||t===T.cookedRabbit||t===T.mutton||t===T.cookedMutton){let e=t===T.cookedPorkchop||t===T.steak||t===T.cookedChicken||t===T.cookedRabbit||t===T.cookedMutton,n=t===T.chicken||t===T.cookedChicken||t===T.rabbit||t===T.cookedRabbit||t===T.mutton||t===T.cookedMutton,s=e?n?"#c58a4a":"#9c5a34":n?"#e7b7a8":"#c9605a",r=e?"#7a4426":"#a44740";i.fillStyle=s,i.beginPath(),i.ellipse(17,17,11,8,-.35,0,Math.PI*2),i.fill(),i.fillStyle=r,i.beginPath(),i.ellipse(20,20,6,4,-.35,0,Math.PI*2),i.fill(),i.strokeStyle=e?"#e2c08c":"#f0d9c8",i.lineWidth=2,i.beginPath(),i.moveTo(7,22),i.quadraticCurveTo(14,24,24,12),i.stroke()}else if(t===T.feather)i.save(),i.translate(16,16),i.rotate(-.6),i.fillStyle="#f4f7fa",i.beginPath(),i.ellipse(0,-2,5.5,13,0,0,Math.PI*2),i.fill(),i.fillStyle="#d5dce3",i.beginPath(),i.ellipse(2,0,2.6,10,0,0,Math.PI*2),i.fill(),i.strokeStyle="#9aa4ae",i.lineWidth=1.4,i.beginPath(),i.moveTo(0,-13),i.lineTo(0,15),i.stroke(),i.restore();else if(t===T.emerald)i.save(),i.translate(16,17),i.rotate(Math.PI/4),i.fillStyle="#3cbe78",i.fillRect(-6.5,-6.5,13,13),i.fillStyle="#9df0c4",i.beginPath(),i.moveTo(-6.5,-6.5),i.lineTo(6.5,-6.5),i.lineTo(0,0),i.closePath(),i.fill(),i.fillStyle="#1d8a52",i.beginPath(),i.moveTo(-6.5,6.5),i.lineTo(0,0),i.lineTo(6.5,6.5),i.closePath(),i.fill(),i.restore(),i.fillStyle="rgba(255,255,255,0.85)",i.fillRect(19,9,2,2);else if(t===T.lapis){i.fillStyle="#3454a6";for(let[e,n,s]of[[11,12,5],[20,10,4],[16,20,6],[24,19,3.5],[8,21,3]])i.beginPath(),i.moveTo(e,n-s),i.lineTo(e+s*.9,n-s*.2),i.lineTo(e+s*.5,n+s),i.lineTo(e-s*.8,n+s*.4),i.closePath(),i.fill();i.fillStyle="#7a9ae0",i.fillRect(15,17,2,2),i.fillRect(20,8,2,2)}else if(t===T.bone){i.save(),i.translate(16,16),i.rotate(-.7),i.fillStyle="#eef0e4",i.fillRect(-3,-10,6,20);for(let[e,n]of[[-3,-10],[3,-10],[-3,10],[3,10]])i.beginPath(),i.arc(e,n,4,0,Math.PI*2),i.fill();i.fillStyle="#c9cdbd",i.fillRect(-1.5,-8,2,16),i.restore()}else if(t===T.string)i.strokeStyle="#eef1f4",i.lineWidth=2.4,i.lineCap="round",i.beginPath(),i.moveTo(7,24),i.bezierCurveTo(22,22,6,16,18,13),i.bezierCurveTo(28,10,14,6,22,5),i.stroke(),i.strokeStyle="#b9c0c8",i.lineWidth=1,i.stroke();else if(t>=T.dyeRed&&t<=T.dyeBrown){let n={[T.dyeRed]:"#c8433f",[T.dyeYellow]:"#e6c341",[T.dyeBlack]:"#35383d",[T.dyeBlue]:"#3b63b8",[T.dyeGreen]:"#4f9a44",[T.dyeCyan]:"#3fa0a8",[T.dyeOrange]:"#dd7a2c",[T.dyePurple]:"#7f4aa8",[T.dyePink]:"#e287a8",[T.dyeWhite]:"#f2f4f6",[T.dyeLime]:"#8cbb3e",[T.dyeBrown]:"#7c5a3a"}[t]||"#c8433f";i.fillStyle=n,i.beginPath(),i.moveTo(7,25),i.quadraticCurveTo(9,13,16,11),i.quadraticCurveTo(23,13,25,25),i.closePath(),i.fill(),i.fillStyle="rgba(255,255,255,0.34)",i.beginPath(),i.ellipse(13,17,3.4,2,-.5,0,Math.PI*2),i.fill()}else if(t===T.abyssKey)i.save(),i.translate(16,16),i.rotate(-.6),i.fillStyle="#3a2c4e",i.fillRect(-2.2,0,4.4,12),i.fillStyle="#5a4670",i.fillRect(-1.2,0,2.4,12),i.fillStyle="#3a2c4e",i.fillRect(-2.2,9,7,2.4),i.fillRect(-2.2,5.6,5.4,2.2),i.beginPath(),i.arc(0,-1.5,6.4,0,Math.PI*2),i.fillStyle="#2a2038",i.fill(),i.beginPath(),i.arc(0,-1.5,4.2,0,Math.PI*2),i.fillStyle="#ff8a3a",i.fill(),i.beginPath(),i.arc(-1.2,-2.8,1.8,0,Math.PI*2),i.fillStyle="#ffe2a0",i.fill(),i.restore();else if(t===T.abyssCore){i.fillStyle="#241c28",i.beginPath(),i.arc(16,16,11,0,Math.PI*2),i.fill();let e=i.createRadialGradient(16,15,1.5,16,16,8.5);e.addColorStop(0,"#fff2b8"),e.addColorStop(.45,"#ff9a3a"),e.addColorStop(1,"#b8321a"),i.fillStyle=e,i.beginPath(),i.arc(16,16,8,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255, 214, 140, 0.85)",i.lineWidth=1.3,i.beginPath(),i.arc(16,16,10.4,0,Math.PI*2),i.stroke()}}function Uf(i){let t=new Map;for(let n=0;n<Se.length;n++){if(n===0)continue;let s=Se[n];if(s.water)continue;let r=i.tileDataUrl(s.side);t.set(Lo+n,{url:r,canvas:null})}let e=(n,s)=>{let r=document.createElement("canvas");r.width=32,r.height=32;let o=r.getContext("2d");o.imageSmoothingEnabled=!1,s(o),t.set(n,{url:r.toDataURL(),canvas:r})};for(let n of Object.keys(vl).map(Number))e(n,s=>cx(s,n));return Ml.forEach((n,s)=>{Vh.forEach((r,o)=>{let a=Ai(s,o);e(a,l=>lx(l,r.key,n.color))})}),t}function Bf(){let i=[];for(let t=1;t<Se.length;t++)Se[t].water||i.push(Lo+t);for(let t of Object.keys(vl).map(Number))i.push(t);return Ml.forEach((t,e)=>{Vh.forEach((n,s)=>i.push(Ai(e,s)))}),i}var Of=[se(Ai(0,0)),se(Ai(0,1)),se(Ai(0,2)),se(Ai(0,3)),se(V(9),16),se(V(36),8),se(V(37),1),se(T.apple,3),se(V(43),6),se(T.diamond,8),se(V(41),10),se(V(47),8),se(V(49),4),se(V(50),4),se(T.steak,2),se(V(53),10),se(V(55),2),se(V(59),2),se(V(62),8),se(V(63),4),se(V(67),4),se(V(69),4),se(V(70),2),se(V(74),2),se(V(77),6),se(T.emerald,4),se(T.dyeBlue,4),se(T.dyeOrange,4),se(T.boat,1),se(T.minecart,1),se(V(92),24)];var pi=[{key:"low",name:"\u6D41\u7545",maxPixelRatio:.8,shadowMap:1024,bloomStrength:.16,bloomRadius:.55,exposure:.82,vignette:.46,grain:.02,envRefresh:!1,reflections:!1,shafts:0},{key:"mid",name:"\u5747\u8861",maxPixelRatio:1,shadowMap:2048,bloomStrength:.2,bloomRadius:.6,exposure:.86,vignette:.52,grain:.024,envRefresh:!0,reflections:!1,shafts:.45},{key:"high",name:"\u9AD8",maxPixelRatio:1.25,shadowMap:2048,bloomStrength:.24,bloomRadius:.66,exposure:.9,vignette:.56,grain:.028,envRefresh:!0,reflections:!0,shafts:.85},{key:"ultra",name:"\u6781\u81F4",maxPixelRatio:1.5,shadowMap:4096,bloomStrength:.28,bloomRadius:.72,exposure:.94,vignette:.6,grain:.03,envRefresh:!0,reflections:!0,shafts:1}],hx={mode:"survival",distance:5,quality:3,time:.62,fov:75,sensitivity:1,cycle:!0,clouds:!0,weather:!0,water:!0,hand:!0,audio:!0,save:!0},Sl=class{constructor(t,e){this.atlas=t,this.cb=e,this.settings=this.loadSettings(),this.selected=0,this.toastTimer=0,this.blockNameTimer=0,this.icons=new Map,this.inventory=null,this.health=20,this.maxHealth=20,this.lastHealth=-1,this.el={loading:document.getElementById("loading"),loadingFill:document.getElementById("loading-fill"),loadingText:document.getElementById("loading-text"),loadingPct:document.getElementById("loading-pct"),loadingTip:document.getElementById("loading-tip"),start:document.getElementById("start-screen"),pause:document.getElementById("pause-screen"),hud:document.getElementById("hud"),fade:document.getElementById("fade"),play:document.getElementById("btn-play"),resume:document.getElementById("btn-resume"),respawn:document.getElementById("btn-respawn"),title:document.getElementById("btn-title"),statsFps:document.getElementById("stat-fps"),statsPos:document.getElementById("stat-pos"),statsBiome:document.getElementById("stat-biome"),statsWeather:document.getElementById("stat-weather"),statsClock:document.getElementById("stat-clock"),statsChunks:document.getElementById("stat-chunks"),statsQuality:document.getElementById("stat-quality"),pauseClock:document.getElementById("pause-clock"),hotbar:document.getElementById("hotbar"),blockName:document.getElementById("block-name"),handMode:document.getElementById("hand-mode"),crosshair:document.getElementById("crosshair"),breakRing:document.getElementById("break-ring"),selectionLabel:document.getElementById("selection-label"),toast:document.getElementById("toast"),tip:document.getElementById("controls-tip"),segQuality:document.getElementById("seg-quality"),segQuality2:document.getElementById("seg-quality2"),segMode:document.getElementById("seg-mode"),segMode2:document.getElementById("seg-mode2"),valMode:document.getElementById("val-mode"),valMode2:document.getElementById("pval-mode"),hunger:document.getElementById("hunger"),hungerText:document.getElementById("hunger-text"),airWrap:document.getElementById("air-wrap"),air:document.getElementById("air"),airText:document.getElementById("air-text"),distance:document.getElementById("set-distance"),distance2:document.getElementById("p-distance"),time:document.getElementById("set-time"),time2:document.getElementById("p-time"),fov:document.getElementById("p-fov"),sens:document.getElementById("p-sens"),valDistance:document.getElementById("val-distance"),valDistance2:document.getElementById("pval-distance"),valQuality:document.getElementById("val-quality"),valQuality2:document.getElementById("pval-quality"),valTime:document.getElementById("val-time"),valTime2:document.getElementById("pval-time"),valFov:document.getElementById("pval-fov"),valSens:document.getElementById("pval-sens"),cycle:document.getElementById("p-cycle"),cloud:document.getElementById("p-cloud"),weatherSwitch:document.getElementById("p-weather"),water:document.getElementById("p-water"),hand:document.getElementById("p-hand"),audio:document.getElementById("p-audio"),save:document.getElementById("p-save"),renew:document.getElementById("btn-renew"),hearts:document.getElementById("hearts"),hpText:document.getElementById("hp-text"),inventory:document.getElementById("inventory-screen"),death:document.getElementById("death-screen"),revive:document.getElementById("btn-revive"),hurt:document.getElementById("hurt-flash")},this.el.selectionLabel.style.left="50%",this.el.selectionLabel.style.top="calc(50% + 34px)",this.initHotbar(),this.bind(),this.syncAll(),this.setTimeLabel(this.settings.time),this.buildHearts(),this.buildHunger(),this.buildAir(),this.setHunger(20,20),this.setAir(300,300),this.setMode(this.settings.mode)}loadSettings(){let t={...hx},e=null;try{e=JSON.parse(localStorage.getItem("voxel-aurora-settings")||"null")}catch{}if(!e||typeof e!="object")return t;let n=(c,h,u)=>Number.isFinite(c)?Math.min(u,Math.max(h,c)):null,s=n(e.distance,3,8);s!=null&&(t.distance=Math.round(s));let r=Number(e.quality);Number.isInteger(r)&&pi[r]&&(t.quality=r),(e.mode==="creative"||e.mode==="survival")&&(t.mode=e.mode);let o=n(e.time,0,1);o!=null&&(t.time=o);let a=n(e.fov,60,105);a!=null&&(t.fov=Math.round(a));let l=n(e.sensitivity,.3,2.2);l!=null&&(t.sensitivity=l);for(let c of["cycle","clouds","weather","water","hand","audio","save"])typeof e[c]=="boolean"&&(t[c]=e[c]);return t}saveSettings(){try{localStorage.setItem("voxel-aurora-settings",JSON.stringify(this.settings))}catch{}}setRangeFill(t){let e=parseFloat(t.min),n=parseFloat(t.max),s=(parseFloat(t.value)-e)/(n-e)*100;t.style.setProperty("--fill",`${s}%`)}syncRange(t,e,n,s){t.value=String(e),this.setRangeFill(t),n&&(n.textContent=s(e))}syncAll(){let t=this.settings;this.syncRange(this.el.distance,t.distance,this.el.valDistance,e=>`${e} \u533A\u5757`),this.syncRange(this.el.distance2,t.distance,this.el.valDistance2,e=>`${e} \u533A\u5757`),this.syncRange(this.el.time,t.time,this.el.valTime,e=>this.timeText(e)),this.syncRange(this.el.time2,t.time,this.el.valTime2,e=>this.timeText(e)),this.syncRange(this.el.fov,t.fov,this.el.valFov,e=>`${e}\xB0`),this.syncRange(this.el.sens,t.sensitivity,this.el.valSens,e=>Number(e).toFixed(2)),this.el.cycle.checked=t.cycle,this.el.cloud.checked=t.clouds,this.el.weatherSwitch&&(this.el.weatherSwitch.checked=t.weather!==!1),this.el.water.checked=t.water,this.el.hand.checked=t.hand,this.el.audio&&(this.el.audio.checked=t.audio),this.el.save&&(this.el.save.checked=t.save),this.applyQualityButtons(t.quality),this.applyModeButtons(t.mode),this.el.statsQuality.textContent=pi[t.quality].name}applyModeButtons(t){for(let n of[this.el.segMode,this.el.segMode2])n&&[...n.querySelectorAll("button")].forEach(s=>{s.classList.toggle("on",s.dataset.mode===t)});let e=t==="creative"?"\u521B\u9020":"\u751F\u5B58";this.el.valMode&&(this.el.valMode.textContent=e),this.el.valMode2&&(this.el.valMode2.textContent=e)}setMode(t){let e=t==="creative"?"creative":"survival";this.settings.mode=e,this.applyModeButtons(e),document.body.classList.toggle("creative-mode",e==="creative"),this.saveSettings()}applyQualityButtons(t){for(let e of[this.el.segQuality,this.el.segQuality2])e&&[...e.querySelectorAll("button")].forEach(n=>n.classList.toggle("on",Number(n.dataset.q)===t));this.el.valQuality.textContent=pi[t].name,this.el.valQuality2&&(this.el.valQuality2.textContent=pi[t].name)}initHotbar(){this.el.hotbar.innerHTML="";for(let t=0;t<9;t++){let e=document.createElement("div");e.className="slot empty",e.innerHTML=`<span class="key">${t+1}</span>`,e.addEventListener("click",()=>this.cb.onSelectBlock?.(t)),this.el.hotbar.appendChild(e)}}setIcons(t){this.icons=t}bindInventory(t){this.inventory=t,this.renderHotbar(this.selected)}renderHotbar(t=this.selected){let e=this.inventory;if(!e)return;this.selected=t;for(let s=0;s<9;s++){let r=this.el.hotbar.children[s];if(!r)continue;let o=e.get(s);if(!o){r.className="slot empty"+(s===t?" on":""),r.innerHTML=`<span class="key">${s+1}</span>`;continue}let a=Te(o.id),l=this.icons.get(o.id),c=a?.maxDur||0,h=o.dur,u=c&&h!=null?Math.max(0,h/c):1,d=u<.2?"crit":u<.5?"low":"";r.className="slot"+(s===t?" on":""),r.innerHTML=`<span class="key">${s+1}</span><div class="ico" style="background-image:url(${l?.url||""})"></div>`+(o.count>1?`<span class="count">${o.count}</span>`:"")+(c&&h!=null&&h<c?`<span class="dur ${d}"><i style="width:${Math.round(u*100)}%"></i></span>`:"")}let n=e.get(t);this.el.handMode.textContent=n?Te(n.id)?.name||"":"\u7A7A\u624B"}buildHearts(){this.el.hearts.innerHTML="";for(let t=0;t<10;t++){let e=document.createElement("span");e.className="heart",this.el.hearts.appendChild(e)}this.setHealth(this.health,this.maxHealth)}buildHunger(){if(this.el.hunger){this.el.hunger.innerHTML="";for(let t=0;t<10;t++){let e=document.createElement("span");e.className="hunger-seg",this.el.hunger.appendChild(e)}}}setHunger(t,e=20){if(!this.el.hunger)return;let n=[...this.el.hunger.children];for(let s=0;s<n.length;s++){let r=t-s*2;n[s].className="hunger-seg"+(r>=2?" full":r>=1?" half":"")}this.el.hungerText&&(this.el.hungerText.textContent=`${Math.max(0,Math.ceil(t))} / ${e}`)}buildAir(){if(this.el.air){this.el.air.innerHTML="";for(let t=0;t<10;t++){let e=document.createElement("span");e.className="air-seg",this.el.air.appendChild(e)}}}setAir(t,e=300){if(!this.el.airWrap||!this.el.air)return;let n=t<e-.5;if(this._airShow!==n&&(this._airShow=n,this.el.airWrap.classList.toggle("show",n)),!n)return;let s=Math.max(0,t),r=[...this.el.air.children],o=t/(e/r.length);for(let a=0;a<r.length;a++)r[a].className="air-seg"+(o>=a+1?" full":"");this.el.airText&&(this.el.airText.textContent=`${Math.ceil(s/20)}s`)}setHealth(t,e=this.maxHealth){this.health=t,this.maxHealth=e;let n=[...this.el.hearts.children];for(let s=0;s<n.length;s++){let r=t-s*2;n[s].className="heart"+(r>=2?" full":r>=1?" half":"")}this.el.hpText&&(this.el.hpText.textContent=`${Math.max(0,Math.ceil(t))} / ${e}`),document.body.classList.toggle("low-health",t>0&&t<=6)}hitMark(){let t=this.el.crosshair;t&&(t.classList.remove("hit"),t.offsetWidth,t.classList.add("hit"),clearTimeout(this._hitTimer),this._hitTimer=setTimeout(()=>t.classList.remove("hit"),150))}showInventory(){this.el.inventory.classList.remove("hidden")}hideInventory(){this.el.inventory.classList.add("hidden")}showDeath(){this.el.death.classList.remove("hidden")}hideDeath(){this.el.death.classList.add("hidden")}flashHurt(){this.el.hurt.classList.add("on"),clearTimeout(this._hurtTimer),this._hurtTimer=setTimeout(()=>this.el.hurt.classList.remove("on"),170)}bind(){let t=this.settings;this.el.play.addEventListener("click",()=>this.cb.onPlay?.()),this.el.resume.addEventListener("click",()=>this.cb.onResume?.()),this.el.respawn.addEventListener("click",()=>this.cb.onRespawn?.()),this.el.title.addEventListener("click",()=>this.cb.onTitle?.()),this.el.renew?.addEventListener("click",()=>this.cb.onRenew?.()),this.el.revive?.addEventListener("click",()=>this.cb.onRespawn?.());for(let s of[this.el.segMode,this.el.segMode2])s&&[...s.querySelectorAll("button")].forEach(r=>{r.addEventListener("click",()=>{let o=r.dataset.mode==="creative"?"creative":"survival";this.setMode(o),this.cb.onMode?.(o)})});let e=s=>{t.distance=s,this.syncRange(this.el.distance,s,this.el.valDistance,r=>`${r} \u533A\u5757`),this.syncRange(this.el.distance2,s,this.el.valDistance2,r=>`${r} \u533A\u5757`),this.cb.onDistance?.(s),this.saveSettings()};this.el.distance.addEventListener("input",s=>e(Number(s.target.value))),this.el.distance2.addEventListener("input",s=>e(Number(s.target.value)));let n=s=>{t.time=s,this.syncRange(this.el.time,s,this.el.valTime,r=>this.timeText(r)),this.syncRange(this.el.time2,s,this.el.valTime2,r=>this.timeText(r)),this.setTimeLabel(s),this.cb.onTime?.(s),this.saveSettings()};this.el.time.addEventListener("input",s=>n(Number(s.target.value))),this.el.time2.addEventListener("input",s=>n(Number(s.target.value))),this.el.fov.addEventListener("input",s=>{t.fov=Number(s.target.value),this.syncRange(this.el.fov,t.fov,this.el.valFov,r=>`${r}\xB0`),this.cb.onFov?.(t.fov),this.saveSettings()}),this.el.sens.addEventListener("input",s=>{t.sensitivity=Number(s.target.value),this.syncRange(this.el.sens,t.sensitivity,this.el.valSens,r=>Number(r).toFixed(2)),this.cb.onSensitivity?.(t.sensitivity),this.saveSettings()}),this.el.cycle.addEventListener("change",s=>{t.cycle=s.target.checked,this.saveSettings(),this.cb.onToggle?.("cycle",t.cycle)}),this.el.cloud.addEventListener("change",s=>{t.clouds=s.target.checked,this.saveSettings(),this.cb.onToggle?.("clouds",t.clouds)}),this.el.weatherSwitch?.addEventListener("change",s=>{t.weather=s.target.checked,this.saveSettings(),this.cb.onToggle?.("weather",t.weather)}),this.el.water.addEventListener("change",s=>{t.water=s.target.checked,this.saveSettings(),this.cb.onToggle?.("water",t.water)}),this.el.hand.addEventListener("change",s=>{t.hand=s.target.checked,this.saveSettings(),this.cb.onToggle?.("hand",t.hand)}),this.el.audio?.addEventListener("change",s=>{t.audio=s.target.checked,this.saveSettings(),this.cb.onToggle?.("audio",t.audio)}),this.el.save?.addEventListener("change",s=>{t.save=s.target.checked,this.saveSettings(),this.cb.onToggle?.("save",t.save)});for(let s of[this.el.segQuality,this.el.segQuality2])s&&[...s.querySelectorAll("button")].forEach(r=>{r.addEventListener("click",()=>{t.quality=Number(r.dataset.q),this.applyQualityButtons(t.quality),this.el.statsQuality.textContent=pi[t.quality].name,this.cb.onQuality?.(t.quality),this.saveSettings()})})}timeText(t){let e=t*24*60,n=Math.floor(e/60)%24,s=Math.floor(e%60),r=String(n).padStart(2,"0"),o=String(s).padStart(2,"0"),a="\u591C\u665A";return t>.22&&t<.31?a="\u6E05\u6668":t>=.31&&t<.68?a="\u767D\u663C":t>=.68&&t<.79&&(a="\u9EC4\u660F"),`${a} ${r}:${o}`}clockText(t){let e=t*24*60,n=Math.floor(e/60)%24,s=Math.floor(e%60);return`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}setTimeLabel(t){let e=this.timeText(t);this.el.valTime&&(this.el.valTime.textContent=e),this.el.valTime2&&(this.el.valTime2.textContent=this.clockText(t)),this.el.statsClock.textContent=this.timeText(t).split(" ")[0]+" "+this.clockText(t),this.el.pauseClock.textContent=this.clockText(t)}setLoading(t,e){let n=Math.round(Math.max(0,Math.min(1,t))*100);this.el.loadingFill.style.width=`${n}%`,this.el.loadingPct.textContent=`${n}%`,e&&(this.el.loadingText.textContent=e)}finishLoading(){this.el.loading.classList.add("fade-out"),setTimeout(()=>this.el.loading.classList.add("hidden"),950)}showStart(){this.el.start.classList.remove("hidden")}hideStart(){this.el.start.classList.add("hidden")}showPause(){this.el.pause.classList.remove("hidden")}hidePause(){this.el.pause.classList.add("hidden")}showHUD(t){this.el.hud.classList.toggle("hidden",!t)}updateStats({fps:t,x:e,y:n,z:s,biome:r,weather:o,chunks:a}){this.el.statsFps.textContent=`${t} FPS`,this.el.statsPos.textContent=`${e} / ${n} / ${s}`,r!==void 0&&(this.el.statsBiome.textContent=r),o!==void 0&&this.el.statsWeather&&(this.el.statsWeather.textContent=o),this.el.statsChunks.textContent=`${a}`,this.el.statsQuality.textContent=pi[this.settings.quality].name}setSelected(t){this.renderHotbar(t);let e=this.inventory?.get(t),n=e?Te(e.id)?.name||"":"\u7A7A\u624B";this.showBlockName(n,!0)}showBlockName(t,e=!0){this.el.blockName.textContent=t,this.el.blockName.classList.add("show"),this.blockNameTimer=e?2.2:0}setBreak(t,e){this.el.breakRing.classList.toggle("active",e),this.el.breakRing.style.setProperty("--p",String(t))}setTargetLabel(t){if(!t){this.el.selectionLabel.style.opacity="0";return}this.el.selectionLabel.textContent=t,this.el.selectionLabel.style.opacity="1"}toast(t,e=2200){this.el.toast.textContent=t,this.el.toast.classList.add("show"),this.toastTimer=e/1e3}toggleTip(){this.el.tip.classList.toggle("hide")}update(t){this.toastTimer>0&&(this.toastTimer-=t,this.toastTimer<=0&&this.el.toast.classList.remove("show")),this.blockNameTimer>0&&(this.blockNameTimer-=t,this.blockNameTimer<=0&&this.el.blockName.classList.remove("show"))}fadeOut(t){this.el.fade.classList.add("on"),setTimeout(t,550)}fadeIn(){this.el.fade.classList.remove("on")}};var wl=1.8,Dn=.3,El=1.64,Tl=class{constructor(){this.keys=new Set,this.locked=!1,this.mouseLeft=!1,this.mouseRight=!1,this.sensitivity=1,this.onKeyDown=null,this.onWheel=null,this.onLockChange=null,this.onMouseMove=null,this.bind()}bind(){document.addEventListener("keydown",t=>{t.repeat||(this.keys.add(t.code),this.onKeyDown&&this.onKeyDown(t.code,t))}),document.addEventListener("keyup",t=>this.keys.delete(t.code)),document.addEventListener("mousemove",t=>{this.locked&&this.onMouseMove&&this.onMouseMove(t.movementX||0,t.movementY||0)}),document.addEventListener("mousedown",t=>{this.locked&&(t.button===0&&(this.mouseLeft=!0),t.button===2&&(this.mouseRight=!0))}),document.addEventListener("mouseup",t=>{t.button===0&&(this.mouseLeft=!1),t.button===2&&(this.mouseRight=!1)}),document.addEventListener("contextmenu",t=>t.preventDefault()),document.addEventListener("wheel",t=>{this.locked&&this.onWheel&&this.onWheel(Math.sign(t.deltaY))},{passive:!0}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement!==null,this.locked||(this.mouseLeft=!1,this.mouseRight=!1),this.onLockChange&&this.onLockChange(this.locked)}),window.addEventListener("blur",()=>{this.keys.clear(),this.mouseLeft=!1,this.mouseRight=!1})}down(t){return this.keys.has(t)}},Al=class{constructor(t){this.world=t,this.position=new L(0,60,0),this.velocity=new L,this.yaw=0,this.pitch=-.05,this.flying=!1,this.onGround=!1,this.inWater=!1,this.walkDistance=0,this.bob=0,this.fallStart=null,this.pendingFallDamage=0,this.stepDistance=0}setPosition(t,e,n){this.position.set(t,e,n),this.velocity.set(0,0,0)}eyePosition(t=new L){return t.set(this.position.x,this.position.y+El+this.bob*.06,this.position.z)}forwardVector(t=new L){let e=Math.cos(this.pitch);return t.set(-Math.sin(this.yaw)*e,Math.sin(this.pitch),-Math.cos(this.yaw)*e),t}update(t,e,n={}){let s=this.world,r=s.getBlock(Math.floor(this.position.x),Math.floor(this.position.y+.25),Math.floor(this.position.z))===on,o=s.getBlock(Math.floor(this.position.x),Math.floor(this.position.y+El),Math.floor(this.position.z))===on;this.inWater=r||o;let a=(e.down("KeyW")?1:0)-(e.down("KeyS")?1:0),l=(e.down("KeyD")?1:0)-(e.down("KeyA")?1:0),c=Math.sin(this.yaw),h=Math.cos(this.yaw),u=-c*a+h*l,d=-h*a-c*l,f=Math.hypot(u,d);f>0&&(u/=f,d/=f);let p=(e.down("ShiftLeft")||e.down("ShiftRight"))&&n.canSprint!==!1,y=e.down("Space"),g=e.down("ControlLeft")||e.down("ControlRight");if(this.flying){let _=p?18:11;this.velocity.x=u*_,this.velocity.z=d*_;let x=0;y&&(x+=_*.8),g&&(x-=_*.8),this.velocity.y=x}else{let _=p?6.6:4.5;g&&(_*=.55),this.velocity.x=u*_,this.velocity.z=d*_,this.inWater?(this.velocity.y-=8*t,y&&(this.velocity.y=Math.max(this.velocity.y,4.2)),this.velocity.y=Math.max(this.velocity.y,-4),g&&(this.velocity.y=Math.min(this.velocity.y,-2.5))):(this.velocity.y-=30*t,y&&this.onGround&&(this.velocity.y=8.6,this.onGround=!1))}let m=this.onGround;this.onGround=!1,this.moveAxis(1,this.velocity.y*t,s),this.moveAxis(0,this.velocity.x*t,s),this.moveAxis(2,this.velocity.z*t,s);let v=Math.hypot(this.velocity.x,this.velocity.z);if(this.onGround&&!this.flying&&(this.walkDistance+=v*t),(this.flying||this.inWater)&&(this.walkDistance=0),m&&!this.onGround&&this.velocity.y<-8?this.landImpact=Math.min(1,-this.velocity.y/18):this.landImpact=(this.landImpact||0)*.8,this.flying||this.inWater)this.fallStart=null;else if(this.onGround){if(this.fallStart!=null){let _=this.fallStart-this.position.y;_>3.2&&(this.pendingFallDamage=Math.max(this.pendingFallDamage,(_-3.2)*1.5))}this.fallStart=this.position.y}else this.fallStart==null&&(this.fallStart=this.position.y);this.position.y<-20&&(this.position.y=80,this.velocity.set(0,0,0),this.fallStart=null,this.pendingFallDamage=0)}moveAxis(t,e,n){if(Math.abs(e)<1e-8)return;this.position.setComponent(t,this.position.getComponent(t)+e);let s=this.position.x-Dn,r=this.position.x+Dn,o=this.position.y,a=this.position.y+wl,l=this.position.z-Dn,c=this.position.z+Dn,h=Math.floor(s+1e-5),u=Math.floor(r-1e-5),d=Math.floor(o+1e-5),f=Math.floor(a-1e-5),p=Math.floor(l+1e-5),y=Math.floor(c-1e-5),g=null;for(let m=d;m<=f;m++)if(!(m<0||m>=Xt))for(let v=p;v<=y;v++)for(let _=h;_<=u;_++){let x=n.getBlock(_,m,v);x===0||x===on||Se[x]?.solid&&(t===0?e>0?g=g===null?_-Dn-1e-4:Math.min(g,_-Dn-1e-4):g=g===null?_+1+Dn+1e-4:Math.max(g,_+1+Dn+1e-4):t===1?e>0?g=g===null?m-wl-1e-4:Math.min(g,m-wl-1e-4):g=g===null?m+1+1e-4:Math.max(g,m+1+1e-4):e>0?g=g===null?v-Dn-1e-4:Math.min(g,v-Dn-1e-4):g=g===null?v+1+Dn+1e-4:Math.max(g,v+1+Dn+1e-4))}g!==null&&(this.position.setComponent(t,g),t===1?(e<0&&(this.onGround=!0),this.velocity.y=0):this.velocity.setComponent(t,0))}intersectsBlock(t,e,n){let s=this.position.x-Dn,r=this.position.x+Dn,o=this.position.y,a=this.position.y+wl,l=this.position.z-Dn,c=this.position.z+Dn;return t+1>s&&t<r&&e+1>o&&e<a&&n+1>l&&n<c}};function zf(i,t,e,n=7){let s=Math.floor(t.x),r=Math.floor(t.y),o=Math.floor(t.z),a=e.x>0?1:-1,l=e.y>0?1:-1,c=e.z>0?1:-1,h=Math.abs(1/(e.x||1e-9)),u=Math.abs(1/(e.y||1e-9)),d=Math.abs(1/(e.z||1e-9)),f=(a>0?s+1-t.x:t.x-s)*h,p=(l>0?r+1-t.y:t.y-r)*u,y=(c>0?o+1-t.z:t.z-o)*d,g=[0,0,0],m=0;for(let v=0;v<512&&!(m>n);v++){let _=i.getBlock(s,r,o);if(_!==0&&_!==on)return{x:s,y:r,z:o,id:_,normal:g.slice(),distance:m};f<p&&f<y?(s+=a,m=f,f+=h,g=[-a,0,0]):p<y?(r+=l,m=p,p+=u,g=[0,-l,0]):(o+=c,m=y,y+=d,g=[0,0,-c])}return null}var Rl=class{constructor(t,e=180){let n=new Ge(1,1,1),s=new Pe({color:16777215,roughness:.92,metalness:0});this.mesh=new Wa(n,s,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.mesh.instanceMatrix.setUsage(Fr),this.mesh.count=e,this.max=e,this.items=[];let r=new ge().makeScale(0,0,0),o=new pt(1,1,1);for(let a=0;a<e;a++)this.mesh.setMatrixAt(a,r),this.mesh.setColorAt(a,o);this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),t.add(this.mesh),this._m=new ge,this._q=new Ui,this._e=new Pr,this._v=new L,this._s=new L}spawn(t,e,n,s,r=18){let o=new pt(s);for(let a=0;a<r;a++)this.items.length>=this.max&&this.items.shift(),this.items.push({pos:new L(t+.15+Math.random()*.7,e+.15+Math.random()*.7,n+.15+Math.random()*.7),vel:new L((Math.random()-.5)*4.2,1.6+Math.random()*3.2,(Math.random()-.5)*4.2),rot:new L(Math.random()*6,Math.random()*6,Math.random()*6),spin:new L((Math.random()-.5)*8,(Math.random()-.5)*8,(Math.random()-.5)*8),life:.7+Math.random()*.6,maxLife:1.3,size:.07+Math.random()*.08,color:o.clone().multiplyScalar(.8+Math.random()*.5)})}update(t){let e=this.items;for(let a=e.length-1;a>=0;a--){let l=e[a];if(l.life-=t,l.life<=0){e.splice(a,1);continue}l.vel.y-=15*t,l.pos.addScaledVector(l.vel,t),l.rot.addScaledVector(l.spin,t)}let n=this._m,s=this._q,r=this._e,o=this._s;for(let a=0;a<this.max;a++){let l=e[a];if(!l)n.makeScale(0,0,0);else{let c=Math.min(1,l.life*3),h=l.size*c;r.set(l.rot.x,l.rot.y,l.rot.z),s.setFromEuler(r),o.set(h,h,h),n.compose(l.pos,s,o),this.mesh.instanceColor&&this.mesh.setColorAt(a,l.color)}this.mesh.setMatrixAt(a,n)}this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}},ux=`
  uniform float uTime;
  uniform float uPixelRatio;
  attribute float aPhase;
  attribute float aSize;
  attribute float aKind;
  varying float vAlpha;
  varying float vKind;
  void main() {
    vec3 p = position;
    float t = uTime;
    p.y += sin(t * 0.34 + aPhase * 6.28) * 1.3;
    p.x += sin(t * 0.22 + aPhase * 11.0) * 0.9;
    p.z += cos(t * 0.26 + aPhase * 8.0) * 0.9;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float twinkle = 0.55 + 0.45 * sin(t * 2.1 + aPhase * 31.0);
    vAlpha = twinkle;
    vKind = aKind;
    gl_PointSize = clamp(aSize * uPixelRatio * (110.0 / max(-mv.z, 1.0)), 1.0, 5.0);
    gl_Position = projectionMatrix * mv;
  }
`,dx=`
  uniform vec3 uDayColor;
  uniform vec3 uNightColor;
  uniform float uNight;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vKind;
  void main() {
    vec2 d = gl_PointCoord - 0.5;
    float r = length(d);
    if (r > 0.5) discard;
    float soft = smoothstep(0.5, 0.0, r);
    vec3 col = mix(uDayColor, uNightColor, uNight);
    float a = soft * uOpacity * vAlpha;
    if (vKind > 0.5) {
      a *= smoothstep(0.28, 0.78, uNight);
    } else {
      a *= 0.02 + 0.22 * (1.0 - smoothstep(0.15, 0.55, uNight));
    }
    gl_FragColor = vec4(col, a);
  }
`,Cl=class{constructor(t,e,n=200,s=42){let r=new Float32Array(n*3),o=new Float32Array(n),a=new Float32Array(n),l=new Float32Array(n);for(let h=0;h<n;h++){let u=Math.random()<.45?1:0;r[h*3]=(Math.random()-.5)*s*2,r[h*3+1]=1+Math.random()*(u>.5?7:22),r[h*3+2]=(Math.random()-.5)*s*2,o[h]=Math.random(),a[h]=u>.5?1.4+Math.random()*2.4:.6+Math.random()*1.1,l[h]=u}let c=new ke;c.setAttribute("position",new $e(r,3)),c.setAttribute("aPhase",new $e(o,1)),c.setAttribute("aSize",new $e(a,1)),c.setAttribute("aKind",new $e(l,1)),this.material=new Fe({vertexShader:ux,fragmentShader:dx,uniforms:{uTime:{value:0},uPixelRatio:{value:1},uNight:{value:0},uOpacity:{value:.42},uDayColor:{value:new pt(1,.92,.75)},uNightColor:{value:new pt(.68,1,.42)}},transparent:!0,depthWrite:!1,blending:Gn}),this.points=new Ur(c,this.material),this.points.position.set(e.x,e.y,e.z),this.points.frustumCulled=!1,t.add(this.points)}update(t,e,n){this.material.uniforms.uTime.value=t,this.material.uniforms.uNight.value=e,this.material.uniforms.uPixelRatio.value=n}};function fx(){let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,31);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(220,240,255,0.55)"),e.addColorStop(1,"rgba(200,230,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64);let n=new ti(i);return n.colorSpace=De,n}var px=`
  uniform float uTime;
  varying vec2 vUv;

  float h21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = h21(i);
    float b = h21(i + vec2(1.0, 0.0));
    float c = h21(i + vec2(0.0, 1.0));
    float d = h21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  void main() {
    vec2 p = vec2(vUv.x * 11.0, vUv.y * 7.0 - uTime * 1.9);
    float n = noise(p) * 0.62 + noise(p * 2.3 + 7.0) * 0.38;
    float edge = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
    float stream = smoothstep(0.34, 0.72, n);
    float fade = smoothstep(0.0, 0.06, vUv.y) * (1.0 - vUv.y * 0.22);
    vec3 col = mix(vec3(0.48, 0.78, 0.98), vec3(0.95, 0.99, 1.0), n);
    float a = edge * fade * (0.16 + stream * 0.55);
    gl_FragColor = vec4(col, a);
  }
`,mx=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ff=new Pe({color:5012284,roughness:.94,flatShading:!0}),Hf=new Pe({color:4155956,roughness:.95,flatShading:!0}),gx=new Pe({color:6966323,roughness:1,flatShading:!0}),Vf=new Pe({color:5857383,roughness:.95,flatShading:!0}),Gf=new Pe({color:4475473,roughness:1,flatShading:!0}),yx=new Pe({color:4288570,roughness:1}),_x=new Pe({color:5980202,roughness:.95}),vx=new Pe({color:10482943,emissive:5495039,emissiveIntensity:1.6,roughness:.25,metalness:.1,transparent:!0,opacity:.92});function xx(i,{radius:t,depth:e,trees:n=0,crystals:s=0,waterfalls:r=0,beacon:o=!1,waterfallAngle:a=null,mists:l}){let c=new un,h=new Lt(new ei(t,t*.9,1.5,11),Ff);h.position.y=0;let u=new Lt(new ei(t*1.01,t*.96,.55,11),Hf);u.position.y=.55;let d=new Lt(new ei(t*.9,t*.7,2.2,11),gx);d.position.y=-1.85;let f=new Lt(new bo(t*.76,e,9),i.chance(.5)?Vf:Gf);f.rotation.x=Math.PI,f.position.y=-2.9-e/2,c.add(h,u,d,f);for(let _=0;_<Math.max(3,Math.round(t*.45));_++){let x=i.range(0,Math.PI*2),b=t*i.range(.55,.86),S=i.range(1.6,5.5),w=new Lt(new ei(.055,.03,S,4),yx);w.position.set(Math.cos(x)*b,-2.8-S/2,Math.sin(x)*b),c.add(w)}for(let _=0;_<n;_++){let x=i.range(0,Math.PI*2),b=t*i.range(.1,.55),S=new un,w=i.range(2.4,4.2),B=new Lt(new ei(.1,.17,w,5),_x);B.position.y=w/2,S.add(B);for(let M=0;M<2;M++){let A=new Lt(new bo(1.15-M*.28,1.9,7),M===0?Hf:Ff);A.position.y=w+M*1.05,S.add(A)}S.position.set(Math.cos(x)*b,.75,Math.sin(x)*b),c.add(S)}let p=[],y=[];for(let _=0;_<s;_++){let x=i.range(0,Math.PI*2),b=t*i.range(.25,.7),S=i.range(1.4,3.4),w=new Lt(new $a(S*.32,0),vx);w.position.set(Math.cos(x)*b,1.4+S*.5,Math.sin(x)*b),w.scale.y=1.9,w.rotation.y=i.range(0,Math.PI),c.add(w),p.push(w);let B=new zs(new vs({map:l,color:9431807,transparent:!0,opacity:.34,depthWrite:!1,blending:Gn}));B.scale.set(5.5,5.5,1),B.position.copy(w.position),c.add(B),y.push(B)}let g=[];for(let _=0;_<r;_++){let x=_===0&&a!=null?a:i.range(0,Math.PI*2),b=e+48,S=new Fe({uniforms:{uTime:{value:0}},vertexShader:mx,fragmentShader:px,transparent:!0,depthWrite:!1,side:vn}),w=new Lt(new Os(4.8,b,1,1),S);w.position.set(Math.cos(x)*t*.88,-1-b/2,Math.sin(x)*t*.88),w.rotation.y=Math.PI/2-x,c.add(w),g.push(w);let B=new zs(new vs({map:l,color:14150911,transparent:!0,opacity:.3,depthWrite:!1,blending:Gn}));B.scale.set(9,7,1),B.position.set(Math.cos(x)*t*.9,-b+2,Math.sin(x)*t*.9),c.add(B)}let m=[];if(o){let _=new Si({color:9430783,transparent:!0,opacity:.16,depthWrite:!1,blending:Gn,side:vn}),x=new Lt(new ei(1.4,4.6,78,14,1,!0),_);x.position.y=40,c.add(x);let b=_.clone();b.color.setHex(14220287),b.opacity=.42;let S=new Lt(new ei(.45,1,92,8,1,!0),b);S.position.y=47,c.add(S);let w=new Si({color:10481919,transparent:!0,opacity:.5,depthWrite:!1,blending:Gn}),B=[];for(let M=0;M<2;M++){let A=new Lt(new Ka(t*(.5+M*.18),.22,8,40),w);A.rotation.x=Math.PI/2,A.position.y=4+M*5,c.add(A),B.push(A)}m.push({beamMat:_,coreMat:b,rings:B,ringMat:w})}let v=[];for(let _=0;_<4;_++){let x=new Lt(new Xa(i.range(.5,1.3),0),i.chance(.5)?Vf:Gf);c.add(x),v.push({mesh:x,radius:t*i.range(1.25,1.9),speed:i.range(.08,.22)*(i.chance(.5)?1:-1),phase:i.range(0,Math.PI*2),y:i.range(-5,4)})}return{group:c,crystals:p,glows:y,falls:g,orbit:v,beacon:m}}function Mx(i){let t=i>>>0;return{next(){return t=t*1664525+1013904223>>>0,t/4294967296},range(e,n){return e+this.next()*(n-e)},chance(e){return this.next()<e}}}function Wf(i,{origin:t,yaw:e,terrain:n,seaLevel:s}){let r=Mx(712367),o=-Math.sin(e),a=-Math.cos(e),l=Math.cos(e),c=-Math.sin(e),h=fx(),u=new un;u.name="floating-islands",i.add(u);let d=[{f:82,s:2,radius:16.5,depth:19,trees:4,crystals:3,waterfalls:2,lift:46,beacon:!0},{f:62,s:-45,radius:8.4,depth:12,trees:2,crystals:2,waterfalls:1,lift:54},{f:112,s:34,radius:10.5,depth:14,trees:3,crystals:2,waterfalls:1,lift:48}],f=[],p=Math.atan2(-a,-o);for(let g of d){let m=t.x+o*g.f+l*g.s,v=t.z+a*g.f+c*g.s,_=n.heightAt(Math.floor(m),Math.floor(v)),x=Math.max(s+30,_+g.lift),b=xx(r,{...g,waterfallAngle:p});b.group.position.set(m,x,v),u.add(b.group),f.push({...b,baseY:x,phase:r.range(0,Math.PI*2)})}function y(g,m,v){for(let _ of f){_.group.position.y=_.baseY+Math.sin(g*.32+_.phase)*.75,_.group.rotation.y+=m*.008;for(let x of _.crystals)x.material.emissiveIntensity=1.15+Math.sin(g*1.9+_.phase)*.45+v*.9;for(let x=0;x<_.glows.length;x++){let b=_.glows[x];b.material.opacity=.2+v*.42+Math.sin(g*2.4+x+_.phase)*.05}for(let x of _.beacon){let b=.5+.5*Math.sin(g*1.3+_.phase);x.beamMat.opacity=.08+v*.16+b*.03,x.coreMat.opacity=.26+v*.32+b*.05,x.ringMat.opacity=.28+v*.36;for(let S=0;S<x.rings.length;S++)x.rings[S].rotation.z+=m*(.28+S*.16)}for(let x of _.falls)x.material.uniforms.uTime.value=g;for(let x of _.orbit){let b=g*x.speed+x.phase;x.mesh.position.set(Math.cos(b)*x.radius,x.y+Math.sin(b*1.7)*.8,Math.sin(b)*x.radius),x.mesh.rotation.y=b*2}}}return{group:u,islands:f,update:y}}var Pl=class{constructor(t,e,n={}){this.inv=t,this.icons=e,this.cb=n,this.craft=new Array(9).fill(null),this.cursor=null,this.open=!1,this.hover=null,this.el={screen:document.getElementById("inventory-screen"),craftGrid:document.getElementById("craft-grid"),craftResult:document.getElementById("craft-result"),hint:document.getElementById("recipe-hint"),grid:document.getElementById("inv-grid"),hotbar:document.getElementById("inv-hotbar"),cursor:document.getElementById("cursor-item"),tooltip:document.getElementById("item-tooltip"),close:document.getElementById("inv-close"),recipeList:document.getElementById("recipe-list"),body:document.querySelector(".inv-body"),creativeGrid:document.getElementById("creative-grid")},this.mode="survival",this.build(),this.bind(),this.buildRecipes(),this.buildCreativePalette()}setMode(t){this.mode=t==="creative"?"creative":"survival",this.el.body&&this.el.body.classList.toggle("creative",this.mode==="creative"),this.open&&this.render()}buildCreativePalette(){if(this.el.creativeGrid){this.el.creativeGrid.innerHTML="";for(let t of Bf()){let e=this.icons.get(t),n=document.createElement("div");n.className="slot",n.dataset.item=String(t),n.innerHTML=`<div class="ico" style="background-image:url(${e?.url||""})"></div>`,this.el.creativeGrid.appendChild(n)}}}addCreative(t,e=!1){let n=Te(t);if(!n)return;let s=e?1:Math.max(1,n.max),r=this.inv.add(t,s);this.changed(),this.el.hint.textContent=r>0?"\u80CC\u5305\u5DF2\u6EE1":`\u5DF2\u653E\u5165 ${n.name}${s>1?` \xD7 ${s}`:""}`}build(){let t=e=>{let n=document.createElement("div");return n.className="slot empty",Object.entries(e).forEach(([s,r])=>n.setAttribute(s,String(r))),n};this.el.grid.innerHTML="";for(let e=9;e<36;e++)this.el.grid.appendChild(t({"data-inv":e}));this.el.hotbar.innerHTML="";for(let e=0;e<9;e++)this.el.hotbar.appendChild(t({"data-inv":e}));this.el.craftGrid.innerHTML="";for(let e=0;e<9;e++)this.el.craftGrid.appendChild(t({"data-craft":e}));this.el.screen.addEventListener("mousemove",e=>{this.el.cursor.style.left=`${e.clientX}px`,this.el.cursor.style.top=`${e.clientY}px`,this.el.tooltip.style.left=`${e.clientX}px`,this.el.tooltip.style.top=`${e.clientY}px`}),this.el.screen.addEventListener("mousedown",e=>e.preventDefault())}bind(){this.el.close.addEventListener("click",()=>this.cb.onClose?.());let t=e=>{let n=e.target.closest(".slot");if(!n)return;if(e.preventDefault(),e.stopPropagation(),n===this.el.craftResult){this.takeResult(e.shiftKey);return}let s=n.getAttribute("data-inv"),r=n.getAttribute("data-craft"),o=s!=null?{type:"inv",index:Number(s)}:{type:"craft",index:Number(r)};this.clickSlot(o,e.button===2,e.shiftKey)};this.el.creativeGrid&&(this.el.creativeGrid.addEventListener("mousedown",e=>{let n=e.target.closest(".slot");n&&(e.preventDefault(),e.stopPropagation(),this.addCreative(Number(n.dataset.item),e.button===2))}),this.el.creativeGrid.addEventListener("contextmenu",e=>e.preventDefault()),this.el.creativeGrid.addEventListener("mouseover",e=>{let n=e.target.closest(".slot");n&&this.showTooltip(se(Number(n.dataset.item),1))}),this.el.creativeGrid.addEventListener("mouseleave",()=>this.hideTooltip()));for(let e of[this.el.grid,this.el.hotbar,this.el.craftGrid,this.el.craftResult])e.addEventListener("mousedown",t),e.addEventListener("contextmenu",n=>n.preventDefault()),e.addEventListener("mouseover",n=>{let s=n.target.closest(".slot");if(!s)return;let r=s.getAttribute("data-inv"),o=s.getAttribute("data-craft"),a=null;s===this.el.craftResult?a=this.resultPreview():r!=null?a=this.inv.get(Number(r)):o!=null&&(a=this.craft[Number(o)]),this.showTooltip(a)}),e.addEventListener("mouseleave",()=>this.hideTooltip())}buildRecipes(){let t=this.el.recipeList;if(t){t.innerHTML="",this.recipeRows=[];for(let e of bl){let n=Te(e.out);if(!n)continue;let s=this.icons.get(e.out),r=document.createElement("button");r.type="button",r.className="recipe-item",r.innerHTML=`<div class="rico" style="background-image:url(${s?.url||""})"></div><div class="rtext"><b>${n.name}</b><span>${e.count>1?`\xD7 ${e.count}`:"\u5355\u4E2A"}</span></div>`,r.addEventListener("mousedown",o=>{o.preventDefault(),o.stopPropagation(),this.autoFill(e)}),t.appendChild(r),this.recipeRows.push({row:r,recipe:e})}}}resolveId(t,e){if(Array.isArray(t)){let n=t[0],s=-1;for(let r of t){let o=e.has(r)?e.get(r):this.inv.count(r);o>s&&(s=o,n=r)}return n}return t}plan(t){let e=new Map,n=[],s=new Map,r=o=>{let a=this.resolveId(o,s),l=s.has(a)?s.get(a):this.inv.count(a);return s.set(a,Math.max(0,l-1)),e.set(a,(e.get(a)||0)+1),a};return t.type==="shaped"?t.rows.forEach((o,a)=>{o.forEach((l,c)=>{l!=null&&n.push([a*3+c,r(l)])})}):t.ids.forEach((o,a)=>{n.push([a,r(o)])}),{needs:e,placements:n}}hasMaterials(t){let{needs:e}=this.plan(t);for(let[n,s]of e)if(this.inv.count(n)<s)return!1;return!0}autoFill(t){if(this.craft.some(r=>r)){this.el.hint.textContent="\u8BF7\u5148\u6E05\u7A7A\u5408\u6210\u683C\u4E2D\u7684\u7269\u54C1";return}let{needs:e,placements:n}=this.plan(t),s=[];for(let[r,o]of e){let a=this.inv.count(r);a<o&&s.push(`${Te(r)?.name||"\u6750\u6599"} \xD7${o-a}`)}if(s.length){this.el.hint.textContent=`\u6750\u6599\u4E0D\u8DB3\uFF1A${s.join("\u3001")}`;return}for(let[r,o]of e)this.inv.remove(r,o);for(let[r,o]of n)this.craft[r]=se(o,1);this.changed(),this.el.hint.textContent=`\u5DF2\u6446\u653E\uFF1A${Te(t.out)?.name||"\u914D\u65B9"}`}refreshRecipes(){if(this.recipeRows)for(let{row:t,recipe:e}of this.recipeRows)t.classList.toggle("ready",this.hasMaterials(e))}getStack(t){return t.type==="inv"?this.inv.get(t.index):this.craft[t.index]}setStack(t,e){t.type==="inv"?this.inv.set(t.index,e):this.craft[t.index]=e}clickSlot(t,e,n){if(n){this.quickMove(t),this.changed();return}let s=this.getStack(t);if(e){if(this.cursor)if(s)s.id===this.cursor.id&&s.count<Io(s.id)&&(s.count+=1,this.cursor.count-=1,this.cursor.count<=0&&(this.cursor=null));else{let r={...this.cursor,count:1};this.cursor.count-=1,this.setStack(t,r),this.cursor.count<=0&&(this.cursor=null)}else if(s){let r=Math.ceil(s.count/2);this.cursor={...s,count:r},s.count-=r,s.count<=0&&this.setStack(t,null)}this.changed();return}if(!this.cursor)s&&(this.cursor=s,this.setStack(t,null));else if(!s)this.setStack(t,this.cursor),this.cursor=null;else if(s.id===this.cursor.id&&Io(s.id)>1){let r=Io(s.id),o=Math.min(r-s.count,this.cursor.count);if(o>0)s.count+=o,this.cursor.count-=o,this.cursor.count<=0&&(this.cursor=null);else{let a=this.cursor;this.cursor=s,this.setStack(t,a)}}else{let r=this.cursor;this.cursor=s,this.setStack(t,r)}this.changed()}quickMove(t){if(t.type==="craft"){let l=this.craft[t.index];if(!l)return;let c=this.inv.add(l.id,l.count,l.dur);this.craft[t.index]=c>0?{...l,count:c}:null;return}let e=this.inv.get(t.index);if(!e)return;let n=t.index<9,s=n?9:0,r=n?36:9,o=Te(e.id),a=e.count;if(o.max>1)for(let l=s;l<r&&a>0;l++){let c=this.inv.get(l);if(c&&c.id===e.id&&c.count<o.max){let h=Math.min(o.max-c.count,a);c.count+=h,a-=h}}for(let l=s;l<r&&a>0;l++)if(!this.inv.get(l)){let c=Math.min(o.max,a);this.inv.set(l,se(e.id,c,e.dur)),a-=c}a<=0?this.inv.set(t.index,null):e.count=a}resultPreview(){let t=Gh(this.craft);return t?se(t.out,t.count):null}consumeCraft(){for(let t=0;t<9;t++){let e=this.craft[t];e&&(e.count-=1,e.count<=0&&(this.craft[t]=null))}}takeResult(t){let e=Gh(this.craft);if(!e)return;let n=0,s=t?64:1;for(;n<s;){let r=this.resultPreview();if(!r||this.cursor&&(this.cursor.id!==r.id||this.cursor.count+r.count>Io(r.id))||(this.cursor?this.cursor.count+=r.count:this.cursor=r,this.consumeCraft(),n++,!t))break}n>0&&this.cb.onCraft?.(e.out,e.count*n),this.changed()}changed(){this.render(),this.cb.onChange?.()}renderStack(t,e){if(!e){t.className="slot empty",t.innerHTML="";return}let n=Te(e.id),s=this.icons.get(e.id),r=n?.maxDur||0,o=r&&e.dur!=null?Math.max(0,e.dur/r):1,a=o<.2?"crit":o<.5?"low":"";t.className="slot",t.innerHTML=`<div class="ico" style="background-image:url(${s?.url||""})"></div>`+(e.count>1?`<span class="count">${e.count}</span>`:"")+(r&&e.dur!=null&&e.dur<r?`<span class="dur ${a}"><i style="width:${Math.round(o*100)}%"></i></span>`:"")}render(){for(let e=0;e<9;e++){let n=this.el.hotbar.children[e],s=this.el.grid.children[e];this.renderStack(n,this.inv.get(e)),this.renderStack(s,this.inv.get(e+9))}for(let e=9;e<27;e++)this.renderStack(this.el.grid.children[e],this.inv.get(e+9));for(let e=0;e<9;e++)this.renderStack(this.el.craftGrid.children[e],this.craft[e]);let t=this.resultPreview();if(this.renderStack(this.el.craftResult,t),this.el.craftResult.classList.add("result"),this.el.craftResult.classList.toggle("ready",!!t),this.el.hint.textContent=t?`${Te(t.id)?.name||"\u7269\u54C1"} \xD7 ${t.count}`:"\u628A\u6750\u6599\u6446\u8FDB\u5DE6\u4FA7\u683C\u5B50",this.refreshRecipes(),this.cursor){let e=this.icons.get(this.cursor.id);this.el.cursor.classList.add("show"),this.el.cursor.style.backgroundImage=`url(${e?.url||""})`,this.el.cursor.innerHTML=this.cursor.count>1?`<span class="count">${this.cursor.count}</span>`:""}else this.el.cursor.classList.remove("show"),this.el.cursor.innerHTML=""}showTooltip(t){if(!t){this.hideTooltip();return}let e=Te(t.id);if(!e)return;let n="";e.tool?n=`\u653B\u51FB ${e.damage} \xB7 \u8010\u4E45 ${t.dur??e.maxDur}/${e.maxDur}`:e.food?n=`\u98DF\u7528\u56DE\u590D ${e.food/2} \u9897\u5FC3`:e.isBlock?n="\u65B9\u5757 \xB7 \u53EF\u653E\u7F6E":n="\u6750\u6599",this.el.tooltip.innerHTML=`${e.name}<small>${n}</small>`,this.el.tooltip.classList.add("show")}hideTooltip(){this.el.tooltip.classList.remove("show")}show(){this.open=!0,this.el.screen.classList.remove("hidden"),this.render()}hide(){this.open=!1,this.el.screen.classList.add("hidden"),this.hideTooltip()}collectLeftovers(){let t=[],e=n=>{if(!n)return;let s=this.inv.add(n.id,n.count,n.dur);s>0&&t.push({...n,count:s})};for(let n=0;n<9;n++)e(this.craft[n]),this.craft[n]=null;return e(this.cursor),this.cursor=null,this.render(),t}};var Ll=class{constructor(){this.ctx=null,this.master=null,this.enabled=!0,this.noiseBuffer=null,this.lastStep=0}ensure(){if(!this.enabled)return null;if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return null;try{this.ctx=new t,this.master=this.ctx.createGain(),this.master.gain.value=.28,this.master.connect(this.ctx.destination)}catch{return null}}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}setEnabled(t){this.enabled=t,!t&&this.ctx&&this.ctx.suspend().catch(()=>{}),t&&this.ensure()}noiseBufferFor(t){if(this.noiseBuffer)return this.noiseBuffer;let e=Math.floor(t.sampleRate*.5),n=t.createBuffer(1,e,t.sampleRate),s=n.getChannelData(0);for(let r=0;r<e;r++)s[r]=Math.random()*2-1;return this.noiseBuffer=n,n}noise({dur:t=.12,freq:e=520,q:n=1.1,gain:s=.2,type:r="bandpass",slide:o=0}={}){let a=this.ensure();if(!a)return;let l=a.createBufferSource();l.buffer=this.noiseBufferFor(a),l.playbackRate.value=1;let c=a.createBiquadFilter();c.type=r,c.frequency.setValueAtTime(e,a.currentTime),o&&c.frequency.exponentialRampToValueAtTime(Math.max(60,e+o),a.currentTime+t),c.Q.value=n;let h=a.createGain();h.gain.setValueAtTime(s,a.currentTime),h.gain.exponentialRampToValueAtTime(8e-4,a.currentTime+t),l.connect(c),c.connect(h),h.connect(this.master),l.start(),l.stop(a.currentTime+t+.02)}tone({freq:t=440,dur:e=.12,gain:n=.12,type:s="sine",to:r=null,delay:o=0}={}){let a=this.ensure();if(!a)return;let l=a.currentTime+o,c=a.createOscillator();c.type=s,c.frequency.setValueAtTime(t,l),r&&c.frequency.exponentialRampToValueAtTime(Math.max(30,r),l+e);let h=a.createGain();h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(n,l+.012),h.gain.exponentialRampToValueAtTime(8e-4,l+e),c.connect(h),h.connect(this.master),c.start(l),c.stop(l+e+.02)}step(){if(!this.enabled)return;let t=performance.now();t-this.lastStep<300||(this.lastStep=t,this.noise({dur:.075,freq:380+Math.random()*160,q:.9,gain:.1}))}breakBlock(){this.noise({dur:.18,freq:620,q:.8,gain:.24,slide:-320}),this.tone({freq:130,to:70,dur:.1,gain:.07,type:"triangle"})}place(){this.noise({dur:.08,freq:420,q:1.4,gain:.16}),this.tone({freq:220,to:140,dur:.08,gain:.05,type:"triangle"})}pickup(){this.tone({freq:760,to:1040,dur:.09,gain:.06,type:"triangle"})}craft(){this.tone({freq:520,dur:.09,gain:.06,type:"triangle"}),this.tone({freq:780,dur:.1,gain:.05,type:"triangle",delay:.06})}hurt(){this.tone({freq:260,to:90,dur:.28,gain:.16,type:"sawtooth"}),this.noise({dur:.14,freq:300,gain:.1})}hit(){this.noise({dur:.06,freq:900,q:1.6,gain:.14})}mobHurt(){this.tone({freq:190,to:120,dur:.16,gain:.1,type:"square"})}eat(){this.noise({dur:.12,freq:520,q:2.2,gain:.12}),this.noise({dur:.12,freq:380,q:2.2,gain:.1})}zombie(){this.tone({freq:96,to:62,dur:.7,gain:.075,type:"sawtooth"}),this.noise({dur:.5,freq:180,q:1.6,gain:.05})}splash(){this.noise({dur:.3,freq:700,q:.6,gain:.14,slide:-400})}setRain(t){let e=Math.max(0,Math.min(1,t))*.11,n=this.ensure();if(n&&!(Math.abs(e-(this._rainLevel||0))<.006)){if(this._rainLevel=e,!this.rainNodes){let s=n.createBufferSource();s.buffer=this.noiseBufferFor(n),s.loop=!0;let r=n.createBiquadFilter();r.type="highpass",r.frequency.value=460;let o=n.createBiquadFilter();o.type="lowpass",o.frequency.value=2600;let a=n.createGain();a.gain.value=0,s.connect(r),r.connect(o),o.connect(a),a.connect(this.master),s.start(),this.rainNodes={src:s,gain:a}}this.rainNodes.gain.gain.setTargetAtTime(e,n.currentTime,.5)}}explosion(){this.noise({dur:.9,freq:340,q:.6,gain:.34,slide:-260,type:"lowpass"}),this.tone({freq:70,to:26,dur:.7,gain:.22,type:"sine"}),this.noise({dur:.24,freq:1600,q:.8,gain:.12,slide:-900})}thunder(){this.noise({dur:2.2,freq:190,q:.5,gain:.3,type:"lowpass"}),this.tone({freq:62,to:30,dur:1.8,gain:.1,type:"sine"}),this.noise({dur:.35,freq:900,q:.7,gain:.1,slide:-600})}};var bx=new L(0,0,1),Sx=new L,qf={pig:{hp:10,speed:1.5,height:1,hostile:!1,damage:0,body:14654112,accent:13601424,drop:T.porkchop,dropCount:2},sheep:{hp:12,speed:1.4,height:1.15,hostile:!1,damage:0,body:15527922,accent:13620441,drop:ve(33),dropCount:1},cow:{hp:14,speed:1.25,height:1.4,hostile:!1,damage:0,body:7166536,accent:4996656,drop:T.beef,dropCount:2},chicken:{hp:6,speed:1.7,height:.72,hostile:!1,damage:0,body:16118505,accent:14459962,drop:T.chicken,dropCount:1,drop2:T.feather},rabbit:{hp:6,speed:1.85,height:.8,hostile:!1,damage:0,body:12165508,accent:9270620,drop:T.rabbit,dropCount:1},camel:{hp:16,speed:1.45,height:2.05,hostile:!1,damage:0,body:13214559,accent:11108931,drop:T.leather,dropCount:2},goat:{hp:10,speed:1.98,height:1.12,hostile:!1,damage:0,skittish:!0,body:14209732,accent:9407102,drop:T.mutton,dropCount:2},fox:{hp:8,speed:2.75,height:.85,hostile:!1,damage:0,skittish:!0,body:13926716,accent:4862758,drop:T.rabbit,dropCount:1},bat:{hp:4,speed:3.1,height:.5,hostile:!1,damage:0,flyer:!0,body:3813944,accent:2367268,drop:null},wolf:{hp:16,speed:2.65,height:1,hostile:!0,damage:2,pack:!0,body:9080212,accent:6119784,drop:T.bone,dropCount:1},creeper:{hp:16,speed:1.75,height:1.7,hostile:!0,damage:0,exploder:!0,body:6134872,accent:4487745,drop:ve(15),dropCount:1},zombie:{hp:20,speed:2.35,height:1.95,hostile:!0,damage:2,body:5077578,accent:3429426,drop:T.coal,dropCount:1},skeleton:{hp:18,speed:1.95,height:1.92,hostile:!0,ranged:!0,damage:3,body:14672858,accent:11844786,drop:T.coal,dropCount:1,drop2:T.bone,drop2Count:2},spider:{hp:14,speed:3.05,height:.95,hostile:!0,damage:2,leaper:!0,body:3881284,accent:2433835,drop:T.coal,dropCount:1,drop2:T.string,drop2Count:2},villager:{hp:20,speed:.95,height:1.9,hostile:!1,damage:0,protected:!0,body:7296312,accent:4864038,drop:null},titan:{hp:180,speed:1.75,height:3.35,hostile:!0,damage:5,boss:!0,body:7040886,accent:4474701,drop:T.emerald,dropCount:12,body2:9146262},ember:{hp:14,speed:1.55,height:.95,hostile:!0,ranged:!0,damage:2,nether:!0,body:16747066,accent:9185808,drop:T.coal,dropCount:1},magma:{hp:20,speed:2.05,height:1.05,hostile:!0,damage:3,leaper:!0,nether:!0,body:14178846,accent:7218192,drop:T.coal,dropCount:2},witherSkeleton:{hp:26,speed:2.1,height:2.1,hostile:!0,damage:4,nether:!0,fireproof:!0,body:3750979,accent:2303274,drop:T.coal,dropCount:2,drop2:T.bone,drop2Count:2}};function G(i,t,e,n,s,r,o,a=.92){let l=new Ge(i,t,e),c=new Pe({color:n,roughness:a,metalness:0}),h=new Lt(l,c);return h.position.set(s,r,o),h.castShadow=!0,h.receiveShadow=!0,h}function wx(i){let t=qf[i],e=new un,n=[],s=[],r=[];if(i==="pig"){e.add(G(.86,.62,1.15,t.body,0,.72,0)),e.add(G(.56,.5,.52,t.body,0,.82,.78)),e.add(G(.3,.2,.16,14258069,0,.78,1.08)),e.add(G(.1,.1,.05,5978684,-.16,.92,1.04)),e.add(G(.1,.1,.05,5978684,.16,.92,1.04)),e.add(G(.08,.08,.05,2891552,-.18,1.04,1.03)),e.add(G(.08,.08,.05,2891552,.18,1.04,1.03));for(let[o,a]of[[-.28,.36],[.28,.36],[-.28,-.36],[.28,-.36]])n.push(G(.19,.5,.19,t.accent,o,.25,a))}else if(i==="sheep"){e.add(G(.94,.78,1.18,t.body,0,.82,0,1)),e.add(G(.88,.2,1.1,16054008,0,1.05,0,1)),e.add(G(.5,.5,.55,3947062,0,.92,.78)),e.add(G(.14,.12,.05,2105117,-.14,.98,1.04)),e.add(G(.14,.12,.05,2105117,.14,.98,1.04)),e.add(G(.52,.18,.5,15001835,0,1.22,.2));for(let[o,a]of[[-.28,.36],[.28,.36],[-.28,-.36],[.28,-.36]])n.push(G(.18,.5,.18,4867905,o,.25,a))}else if(i==="titan"){e.add(G(2,1.7,1.35,t.body,0,2.05,0,1)),e.add(G(.85,.72,.8,t.body2||t.body,0,3.28,.1,.95)),e.add(G(.5,.12,.05,16756810,-.2,3.34,.51,.4)),e.add(G(.5,.12,.05,16756810,.2,3.34,.51,.4));let o=new Pe({color:16747056,emissive:16738834,emissiveIntensity:2.4,roughness:.35,metalness:.2}),a=new Lt(new Ge(.62,.62,.22),o);a.position.set(0,2.1,.72),a.name="core",e.add(a);let l=new zr(16742954,22,16,2);l.position.set(0,2.2,.5),l.name="aura",e.add(l);for(let[c,h]of[[-.62,.32],[.62,.32],[-.62,-.32],[.62,-.32]])n.push(G(.52,1.3,.58,t.accent,c,.65,h,.95));for(let c of[-1,1]){let h=G(.55,2.1,.62,t.body2||t.body,c*1.32,2,.05,.95);s.push(h),e.add(h),e.add(G(.72,.62,.78,t.accent,c*1.32,.82,.05,.9)),e.add(G(.28,.42,.3,16756810,c*1.32,1.58,.34,.5))}for(let c=-1;c<=1;c++)e.add(G(.3,.34,.2,t.accent,c*.55,2.62,.7,.9))}else if(i==="cow"){e.add(G(.94,.78,1.5,t.body,0,.86,0)),e.add(G(.62,.56,.54,t.body,0,.98,1)),e.add(G(.3,.18,.22,13086107,0,1.16,1.22)),e.add(G(.09,.09,.04,2366488,-.18,1.06,1.28)),e.add(G(.09,.09,.04,2366488,.18,1.06,1.28)),e.add(G(.1,.1,.28,15131349,-.3,1.24,1)),e.add(G(.1,.1,.28,15131349,.3,1.24,1)),e.add(G(.66,.62,.4,5719606,-.36,.92,-.2)),e.add(G(.4,.18,.5,4141607,.2,1.2,-.3));for(let[o,a]of[[-.3,.5],[.3,.5],[-.3,-.5],[.3,-.5]])n.push(G(.2,.52,.2,t.accent,o,.26,a))}else if(i==="chicken"){e.add(G(.44,.42,.52,t.body,0,.44,0,1)),e.add(G(.3,.3,.3,t.body,0,.68,.28)),e.add(G(.12,.09,.16,14459962,0,.66,.48)),e.add(G(.07,.07,.03,2366488,-.08,.73,.43)),e.add(G(.07,.07,.03,2366488,.08,.73,.43)),e.add(G(.16,.2,.1,13777199,0,.84,.26));let o=G(.06,.24,.4,15131349,-.25,.48,.02),a=G(.06,.24,.4,15131349,.25,.48,.02);r.push(o,a),e.add(o,a),n.push(G(.06,.24,.06,14459962,-.12,.12,.02)),n.push(G(.06,.24,.06,14459962,.12,.12,.02))}else if(i==="rabbit"){e.add(G(.36,.32,.56,t.body,0,.3,0,1)),e.add(G(.3,.28,.3,t.body,0,.44,.38,1)),e.add(G(.09,.3,.07,t.body,-.09,.72,.3,1)),e.add(G(.09,.3,.07,t.body,.09,.72,.3,1)),e.add(G(.07,.1,.03,14260890,-.09,.76,.27,1)),e.add(G(.07,.1,.03,14260890,.09,.76,.27,1)),e.add(G(.05,.05,.03,2760736,-.08,.5,.53)),e.add(G(.05,.05,.03,2760736,.08,.5,.53)),e.add(G(.1,.08,.06,13281696,0,.42,.55)),e.add(G(.12,.12,.1,15262424,0,.36,-.3,1));for(let[o,a]of[[-.12,.18],[.12,.18],[-.12,-.18],[.12,-.18]])n.push(G(.1,.17,.1,t.accent,o,.085,a))}else if(i==="camel"){e.add(G(.82,.62,1.4,t.body,0,1.3,-.05)),e.add(G(.56,.34,.62,t.body,0,1.72,-.22)),e.add(G(.48,.26,.44,t.body,0,1.68,.34)),e.add(G(.3,.8,.34,t.body,0,1.25,.66)),e.add(G(.36,.32,.5,t.body,0,1.82,.86)),e.add(G(.26,.18,.22,12160080,0,1.74,1.1)),e.add(G(.07,.07,.04,3155228,-.16,1.88,1.09)),e.add(G(.07,.07,.04,3155228,.16,1.88,1.09)),e.add(G(.09,.12,.06,9071164,-.2,2,.68)),e.add(G(.09,.12,.06,9071164,.2,2,.68)),e.add(G(.12,.4,.12,10254917,0,1.25,-.78));for(let[o,a]of[[-.3,.46],[.3,.46],[-.3,-.5],[.3,-.5]])n.push(G(.17,1.06,.17,t.accent,o,.53,a))}else if(i==="goat"){e.add(G(.52,.46,.92,t.body,0,.78,-.02)),e.add(G(.4,.2,.34,t.body,0,1,.2)),e.add(G(.34,.34,.4,t.body,0,.98,.48)),e.add(G(.22,.16,.2,12893616,0,.92,.7)),e.add(G(.06,.06,.03,2367258,-.1,1.02,.68)),e.add(G(.06,.06,.03,2367258,.1,1.02,.68)),e.add(G(.09,.09,.05,2761758,0,.88,.77));let o=G(.08,.3,.09,7300696,-.13,1.24,.4);o.rotation.z=.5,e.add(o);let a=G(.08,.3,.09,7300696,.13,1.24,.4);a.rotation.z=-.5,e.add(a),e.add(G(.1,.16,.08,12103842,0,.8,.64));for(let[l,c]of[[-.16,.3],[.16,.3],[-.16,-.32],[.16,-.32]])n.push(G(.1,.48,.1,t.accent,l,.24,c))}else if(i==="fox"){e.add(G(.7,.44,1,t.body,0,.52,-.05,.95)),e.add(G(.34,.3,.22,15787222,0,.48,.46,.95)),e.add(G(.44,.38,.42,t.body,0,.68,.58,.95)),e.add(G(.24,.16,.26,15325380,0,.62,.86,.95)),e.add(G(.09,.07,.05,2366488,0,.64,.99)),e.add(G(.08,.08,.03,2366488,-.14,.76,.78)),e.add(G(.08,.08,.03,2366488,.14,.76,.78)),e.add(G(.13,.22,.07,5913122,-.14,.94,.56)),e.add(G(.13,.22,.07,5913122,.14,.94,.56)),e.add(G(.24,.24,.6,t.body,0,.58,-.78,.95)),e.add(G(.2,.2,.2,15787222,0,.58,-1.1,.95));for(let[o,a]of[[-.2,.3],[.2,.3],[-.2,-.34],[.2,-.34]])n.push(G(.14,.34,.14,t.accent,o,.17,a))}else if(i==="wolf"){e.add(G(.52,.5,1.1,t.body,0,.66,0,.95)),e.add(G(.46,.44,.5,t.body,0,.82,.66,.95)),e.add(G(.28,.24,.34,t.accent,0,.74,.98,.95)),e.add(G(.1,.08,.05,2039068,0,.76,1.16)),e.add(G(.08,.08,.03,14209990,-.13,.9,.82)),e.add(G(.08,.08,.03,14209990,.13,.9,.82)),e.add(G(.1,.16,.06,t.accent,-.14,1.06,.62)),e.add(G(.1,.16,.06,t.accent,.14,1.06,.62)),e.add(G(.16,.16,.5,t.accent,0,.74,-.72,.95));for(let[o,a]of[[-.17,.34],[.17,.34],[-.17,-.34],[.17,-.34]])n.push(G(.12,.42,.12,t.accent,o,.21,a))}else if(i==="creeper"){e.add(G(.56,.85,.34,t.body,0,.72,0,1)),e.add(G(.5,.5,.5,t.body,0,1.36,0,1)),e.add(G(.14,.14,.03,1911325,-.14,1.45,.26)),e.add(G(.14,.14,.03,1911325,.14,1.45,.26)),e.add(G(.16,.22,.03,1911325,0,1.28,.26)),e.add(G(.2,.08,.03,1911325,0,1.2,.26));for(let[o,a]of[[-.16,.16],[.16,.16],[-.16,-.16],[.16,-.16]])n.push(G(.2,.3,.2,t.accent,o,.15,a))}else if(i==="bat"){e.add(G(.26,.22,.34,t.body,0,.36,0,1)),e.add(G(.2,.18,.18,t.accent,0,.4,.22,1)),e.add(G(.06,.12,.05,t.accent,-.06,.54,.2,1)),e.add(G(.06,.12,.05,t.accent,.06,.54,.2,1)),e.add(G(.04,.04,.02,13650506,-.05,.42,.31)),e.add(G(.04,.04,.02,13650506,.05,.42,.31));for(let o of[-1,1]){let a=G(.5,.02,.28,5917266,o*.36,.4,-.02,1);r.push(a),e.add(a)}}else if(i==="spider"){e.add(G(.72,.52,.9,t.body,0,.56,-.1)),e.add(G(.46,.42,.46,t.accent,0,.58,.5)),e.add(G(.1,.08,.04,13650506,-.13,.66,.73)),e.add(G(.1,.08,.04,13650506,.13,.66,.73));for(let o=0;o<4;o++){let a=.32-o*.2;for(let l of[-1,1]){let c=G(.5,.08,.08,2894387,l*.55,.42,a);c.rotation.z=l*(.5+o*.12),e.add(c)}}}else if(i==="skeleton"){e.add(G(.5,.72,.3,t.body,0,1.14,0)),e.add(G(.46,.46,.46,t.accent,0,1.66,0)),e.add(G(.13,.1,.04,1449239,-.12,1.72,.24)),e.add(G(.13,.1,.04,1449239,.12,1.72,.24));for(let a of[-.32,.32]){let l=G(.13,.62,.13,t.body,a,1.38,.26);l.rotation.x=-1.3,s.push(l),e.add(l)}for(let a of[-.15,.15])n.push(G(.16,.66,.16,t.accent,a,.34,0));let o=G(.06,.5,.06,8017448,.34,1.2,.62);o.rotation.z=.5,e.add(o),e.add(G(.02,.46,.02,14209730,.2,1.2,.62))}else if(i==="zombie"){e.add(G(.58,.72,.32,4156314,0,1.16,0)),e.add(G(.5,.5,.5,t.body,0,1.7,0)),e.add(G(.12,.1,.04,1845784,-.13,1.76,.26)),e.add(G(.12,.1,.04,1845784,.13,1.76,.26));for(let o of[-.36,.36]){let a=G(.17,.62,.17,t.accent,o,1.42,.28);a.rotation.x=-1.35,s.push(a),e.add(a)}for(let o of[-.16,.16])n.push(G(.2,.66,.2,3099762,o,.35,0))}else if(i==="villager"){e.add(G(.6,.86,.38,t.body,0,1.08,0,.95)),e.add(G(.52,.4,.34,t.accent,0,.62,0,.95)),e.add(G(.5,.3,.3,4157327,0,1.28,.04,.9)),e.add(G(.48,.48,.46,13148284,0,1.68,0,.9)),e.add(G(.16,.22,.16,12160363,0,1.63,.27,.9)),e.add(G(.1,.08,.04,2760472,-.12,1.74,.22)),e.add(G(.1,.08,.04,2760472,.12,1.74,.22)),e.add(G(.62,.16,.34,6048307,0,1.16,.06));for(let o of[-.3,.3]){let a=G(.15,.46,.15,t.body,o,1.18,.08);a.rotation.x=-.55,e.add(a)}for(let o of[-.14,.14])n.push(G(.18,.44,.18,t.accent,o,.22,0))}else if(i==="ember"){e.add(G(.62,.62,.62,t.body,0,1.05,0,.4)),e.add(G(.42,.42,.42,16769184,0,1.06,0,.25));for(let o=0;o<6;o++){let a=o/6*Math.PI*2,l=G(.12,.34,.12,t.accent,Math.cos(a)*.42,1.05+Math.sin(a)*.42,.02,.5);l.rotation.z=a,e.add(l)}e.add(G(.08,.08,.04,2755846,-.12,1.14,.32)),e.add(G(.08,.08,.04,2755846,.12,1.14,.32));for(let o of[-.24,.24])n.push(G(.12,.24,.12,t.accent,o,.34,0))}else if(i==="magma"){e.add(G(.92,.66,.92,t.body,0,.62,0,.75)),e.add(G(.72,.14,.72,16761962,0,.96,0,.35)),e.add(G(.24,.24,.06,16756810,-.18,.66,.47,.3)),e.add(G(.24,.24,.06,16756810,.18,.66,.47,.3)),e.add(G(.1,.1,.04,2755846,-.2,.72,.5)),e.add(G(.1,.1,.04,2755846,.2,.72,.5));for(let[o,a]of[[-.3,.28],[.3,.28],[-.3,-.28],[.3,-.28]])n.push(G(.18,.26,.18,t.accent,o,.13,a,.8))}else if(i==="witherSkeleton"){e.add(G(.48,.72,.28,t.body,0,1.18,0)),e.add(G(.46,.46,.46,t.accent,0,1.72,0)),e.add(G(.12,.1,.04,16738858,-.12,1.78,.24)),e.add(G(.12,.1,.04,16738858,.12,1.78,.24));for(let a of[-.32,.32]){let l=G(.12,.62,.12,t.body,a,1.4,.22);l.rotation.x=-1.1,s.push(l),e.add(l)}for(let a of[-.15,.15])n.push(G(.15,.7,.15,t.accent,a,.35,0));let o=G(.1,1.15,.16,9410724,.42,1.5,.55,.35);o.rotation.z=-.35,e.add(o),e.add(G(.34,.1,.12,5913120,.3,1.2,.55))}return n.forEach(o=>e.add(o)),{group:e,legs:n,arms:s,wings:r}}var Wh=class{constructor(t,e,n,s,r,o){this.scene=t,this.world=e,this.type=n,this.def=qf[n],this.hp=this.def.hp,this.maxHp=this.def.hp,this.position=new L(s,r,o),this.velocity=new L,this.yaw=Math.random()*Math.PI*2,this.targetYaw=this.yaw,this.walkPhase=Math.random()*10,this.wanderTimer=1+Math.random()*3,this.herdTarget=null,this.attackTimer=0,this.hurtTimer=0,this.soundTimer=2+Math.random()*6,this.shootTimer=1.2+Math.random(),this.jumpTimer=0,this.pendingDamage=0,this.wantShoot=!1,this.onGround=!1,this.fuse=0,this.dead=!1,this.home=null,this.sleeping=!1,this.homeWait=0,this.panic=!1,this.burning=!1,this.burnTick=0,this.slamTimer=2.4,this.slamWindup=0,this.slamHit=!1,this.spawnGuard=!1,this.phase2=!1,this.phase3=!1,this.core=null;let a=wx(n);this.group=a.group,this.legs=a.legs,this.arms=a.arms,this.wings=a.wings||[],this.hurtMats=[],this.group.traverse(l=>{l.isMesh&&l.material&&l.material.emissive&&this.hurtMats.push(l.material)}),this.core=this.group.getObjectByName("core"),this.anchor=this.position.clone(),this.group.position.copy(this.position),this.group.rotation.y=this.yaw,t.add(this.group)}updateBoss(t,e,n){if(this.spawnGuard){let d=this.world.getGroundYNear(this.position.x,this.position.z,this.position.y+2,12);if(d<0){this.group.position.copy(this.position),this.group.rotation.y=this.yaw;return}this.position.y=d+1.001,this.velocity.set(0,0,0),this.group.position.copy(this.position),this.spawnGuard=!1}let s=e.x-this.position.x,r=e.z-this.position.z,o=Math.hypot(s,r);this.attackTimer=Math.max(0,this.attackTimer-t),!this.phase2&&this.hp<this.maxHp*.6&&(this.phase2=!0,this.slamTimer=.4,this.summonCb?.(this.position.x,this.position.y,this.position.z),this.bossPhaseCb?.(2),n?.zombie?.()),!this.phase3&&this.hp<this.maxHp*.3&&(this.phase3=!0,this.slamTimer=.2,this.bossPhaseCb?.(3),n?.zombie?.()),this.yaw=Math.atan2(s,r),this.group.rotation.y=this.yaw;let a=this.def.speed*(1+(this.phase2?.22:0)+(this.phase3?.2:0));o>3.4&&(this.tryMove(0,s/(o||1)*a*t),this.tryMove(2,r/(o||1)*a*t),this.walkPhase+=t*(2.4+a*.7)),this.velocity.y-=24*t,this.position.y+=this.velocity.y*t;let l=this.world.getGroundYNear(this.position.x,this.position.z,this.position.y,7);l>=0&&this.position.y<l+1.001?(this.position.y=l+1.001,this.velocity.y=0,this.onGround=!0):this.onGround=!1,this.group.position.copy(this.position);let c=Math.sin(this.walkPhase)*.42;this.legs.forEach((d,f)=>{d.rotation.x=(f%2===0?c:-c)*(o>3.4?1:.2)});let h=this.slamWindup>0?1-this.slamWindup/.8:0,u=performance.now()*.001;if(this.arms.forEach((d,f)=>{d.rotation.x=-.45-h*1.9+Math.sin(u*1.6+f)*.05}),this.core){let d=1.8+Math.sin(u*5.5)*.8+(h>0?4.5:0)+this.phase3*1.5;this.core.material.emissiveIntensity=d}if(this.slamTimer-=t,this.slamWindup>0){if(this.slamWindup-=t,this.slamWindup<=0&&!this.slamHit){this.slamHit=!0;let d=this.phase3?6.6:this.phase2?5.9:5.2;this.shockCb?.(this.position.x,this.position.y,this.position.z,d),o<d+.6&&(this.pendingDamage=this.def.damage),this.slamTimer=this.phase3?2:this.phase2?2.5:3.1}}else o<6.8&&this.slamTimer<=0&&(this.slamWindup=.8,this.slamHit=!1)}tryMove(t,e){if(Math.abs(e)<1e-6)return!1;let n=this.position,s=t===0?n.x+e:n.x,r=t===2?n.z+e:n.z,o=.34,a=Math.floor(n.y+.2),l=Math.floor(n.y+this.def.height-.2);for(let c of[a,l])if(To(this.world.getBlock(Math.floor(s-o),c,Math.floor(r-o)))||To(this.world.getBlock(Math.floor(s+o),c,Math.floor(r-o)))||To(this.world.getBlock(Math.floor(s-o),c,Math.floor(r+o)))||To(this.world.getBlock(Math.floor(s+o),c,Math.floor(r+o))))return!1;return n.setComponent(t,n.getComponent(t)+e),!0}updateFlyer(t,e,n,s,r){let o=performance.now()*.001,a=this.position,l,c,h;if(n<6.5)l=a.x-s/(n||1)*10,h=a.z-r/(n||1)*10,c=a.y+2.4;else{let v=o*.7+this.walkPhase;l=this.anchor.x+Math.cos(v)*4.2,h=this.anchor.z+Math.sin(v)*4.2,c=this.anchor.y+1.4+Math.sin(o*1.6+this.walkPhase)*1.4}let u=l-a.x,d=c-a.y,f=h-a.z,p=Math.hypot(u,d,f)||1,y=this.def.speed;a.x+=u/p*y*t,a.y+=d/p*y*t,a.z+=f/p*y*t;let g=this.world.getGroundY(Math.floor(a.x),Math.floor(a.z));g>=0&&a.y<g+1.1&&g-a.y<4&&(a.y=g+1.1),Math.abs(u)+Math.abs(f)>.01&&(this.yaw=Math.atan2(u,f)),this.group.position.copy(a),this.group.rotation.y=this.yaw,this.walkPhase+=t*9;let m=Math.sin(this.walkPhase)*.85;this.wings.forEach((v,_)=>{v.rotation.z=(_===0?-1:1)*m})}update(t,e,n,s){let r=this.def.hostile,o=n<.23||n>.79,a=e.x-this.position.x,l=e.z-this.position.z,c=Math.hypot(a,l);if(this.attackTimer=Math.max(0,this.attackTimer-t),this.hurtTimer=Math.max(0,this.hurtTimer-t),this.burning=!1,(this.type==="zombie"||this.type==="skeleton")&&n>.23&&n<.79){let S=this.world.getSurfaceY(Math.floor(this.position.x),Math.floor(this.position.z));if(S>=0&&this.position.y>=S-.35&&(this.burning=!0,this.hp-=t*2.6,this.burnTick-=t,this.burnTick<=0&&(this.burnTick=.17,this.burnCb?.(this.position.x,this.position.y+this.def.height*.55,this.position.z)),this.hp<=0)){this.dead=!0;return}}let h=performance.now()*.001,u=0,d=0,f=0;if(this.hurtTimer>0){let b=Math.min(1,this.hurtTimer*2.4);u=.72*b,d=.09*b,f=.05*b}this.burning&&(u=Math.max(u,.55+Math.sin(h*22)*.18),d=Math.max(d,.2+Math.sin(h*17)*.06),f=Math.max(f,.03));for(let b of this.hurtMats)b.emissive.setRGB(u,d,f);if(this.def.flyer){this.updateFlyer(t,e,c,a,l);return}if(this.def.boss){this.updateBoss(t,e,s);return}if(this.type==="villager"&&this.home)if(o||this.panic){if(this.sleeping)return;this.homeWait+=t;let S=Math.hypot(this.home.x-this.position.x,this.home.z-this.position.z),w=this.panic?6.5:4,B=this.panic?6:12;if(S<w||this.homeWait>B){this.sleeping=!0,this.position.set(this.home.x,this.home.y,this.home.z),this.group.position.copy(this.position),this.group.visible=!1;return}}else this.sleeping&&(this.sleeping=!1,this.homeWait=0,this.group.visible=!0,this.position.set(this.home.x,this.home.y,this.home.z));let p=this.def.speed,y=r&&c<20;if(this.def.exploder)if(c<2.8&&Math.abs(e.y-this.position.y)<3){if(this.fuse+=t,p=0,this.targetYaw=Math.atan2(a,l),this.group.scale.setScalar(1+Math.sin(this.fuse*26)*.07),this.fuse>1.35){this.explodeCb?.(this.position.x,this.position.y+.6,this.position.z,3.2),this.dead=!0;return}}else this.fuse=Math.max(0,this.fuse-t*.5),this.group.scale.setScalar(1);if(this.hurtTimer>0&&!r)this.targetYaw=Math.atan2(-a,-l),p*=1.5;else if(this.type==="villager"&&(o||this.panic)&&this.home)this.targetYaw=Math.atan2(this.home.x-this.position.x,this.home.z-this.position.z),p=this.def.speed*(this.panic?2.7:2);else if(this.type==="villager"&&c<5.5&&Math.abs(e.y-this.position.y)<3)this.targetYaw=Math.atan2(a,l),p=c<2.6?0:p*.3;else if(this.def.skittish&&c<11)this.targetYaw=Math.atan2(-a,-l),p=c<5?p*1.25:p*.75;else if(y)this.targetYaw=Math.atan2(a,l),c>1.3?p*=1:p=.2;else if(this.wanderTimer-=t,this.wanderTimer<=0&&(this.wanderTimer=2+Math.random()*5,Math.random()<.35?p=0:this.targetYaw=Math.random()*Math.PI*2),this.herdTarget&&p>.1){let b=this.herdTarget.x-this.position.x,S=this.herdTarget.z-this.position.z;Math.hypot(b,S)>2.6&&(this.targetYaw=Math.atan2(b,S))}this.hurtTimer>.05&&r&&(p*=.55),r&&this.def.ranged&&(c<16&&c>3.1?(this.targetYaw=Math.atan2(a,l),p=c>7?p*.55:0,this.shootTimer-=t,this.shootTimer<=0&&this.onGround&&(this.shootTimer=1.7+Math.random()*1,this.wantShoot=!0)):c<=3.1&&(this.targetYaw=Math.atan2(-a,-l),p=this.def.speed*.7)),r&&this.def.leaper&&(this.jumpTimer=Math.max(0,this.jumpTimer-t),this.onGround&&c>2&&c<7&&this.jumpTimer<=0&&(this.jumpTimer=2.2,this.velocity.y=6.6,this.velocity.x+=a/(c||1)*3.2,this.velocity.z+=l/(c||1)*3.2));let g=this.targetYaw-this.yaw;for(;g>Math.PI;)g-=Math.PI*2;for(;g<-Math.PI;)g+=Math.PI*2;this.yaw+=g*Math.min(1,t*5),this.group.rotation.y=this.yaw;let m=Math.sin(this.yaw)*p,v=Math.cos(this.yaw)*p;if(p>.01){let b=this.tryMove(0,m*t),S=this.tryMove(2,v*t);!b&&!S&&(y&&this.onGround?this.velocity.y=7.2:this.targetYaw+=Math.PI*(.5+Math.random())),this.walkPhase+=t*(4+p*2.4)}if(Math.abs(this.velocity.x)>.02||Math.abs(this.velocity.z)>.02){this.tryMove(0,this.velocity.x*t),this.tryMove(2,this.velocity.z*t);let b=Math.pow(.015,t);this.velocity.x*=b,this.velocity.z*=b}this.velocity.y-=24*t,this.position.y+=this.velocity.y*t;let _=this.world.getGroundYNear(this.position.x,this.position.z,this.position.y,7);_>=0&&this.position.y<_+1.001?(this.position.y=_+1.001,this.velocity.y=0,this.onGround=!0):this.onGround=!1,this.group.position.copy(this.position);let x=Math.sin(this.walkPhase)*.55;if(this.legs.forEach((b,S)=>{b.rotation.x=(S%2===0?x:-x)*(p>.1?1:.15)}),this.arms.length&&this.arms.forEach((b,S)=>{b.rotation.x=-1.35+Math.sin(this.walkPhase*1.6+S)*.12}),this.type==="rabbit"&&p>.1&&this.onGround&&(this.group.position.y=this.position.y+Math.abs(Math.sin(this.walkPhase*1.8))*.16),this.wings.length&&this.type==="chicken"){let b=this.onGround?.05:.7+Math.sin(performance.now()*.022)*.25;this.wings.forEach((S,w)=>{S.rotation.z=(w===0?-1:1)*b})}r&&this.def.damage>0&&c<1.45&&Math.abs(e.y-this.position.y)<2.2&&this.attackTimer<=0&&(this.attackTimer=1.35,this.pendingDamage=this.def.damage)}dispose(){this.scene.remove(this.group),this.group.traverse(t=>{t.isMesh&&(t.geometry.dispose(),Array.isArray(t.material)?t.material.forEach(e=>e.dispose()):t.material.dispose())})}},Il=class{constructor(t,e,n={}){this.scene=t,this.world=e,this.mobs=[],this.cb=n,this.spawnTimer=2,this.herdTimer=0,this.zombieSoundTimer=4,this.projectiles=[],this.boss=null,this.arrowGeo=new Ge(.07,.07,.6),this.arrowMat=new Pe({color:9071162,roughness:.8,metalness:0}),this.emberMat=new Pe({color:16751172,emissive:16734736,emissiveIntensity:1.6,roughness:.5,metalness:0})}clear(){for(let t of this.mobs)t.dispose();this.mobs.length=0,this.boss=null;for(let t of this.projectiles)this.scene.remove(t.mesh);this.projectiles.length=0}spawnBoss(t){if(this.boss)return this.boss;let e=this.spawn("titan",t);return e.spawnGuard=!0,e.shockCb=(n,s,r,o)=>this.cb.onBossShock?.(n,s,r,o),e.summonCb=(n,s,r)=>this.cb.onBossSummon?.(n,s,r),e.bossPhaseCb=n=>this.cb.onBossPhase?.(n),this.boss=e,e}surfaceSpawn(t,e,n,s){for(let r=0;r<12;r++){let o=Math.random()*Math.PI*2,a=n+Math.random()*(s-n),l=Math.floor(t+Math.cos(o)*a),c=Math.floor(e+Math.sin(o)*a),h=this.world.getSurfaceY(l,c);if(h<0||h>90)continue;let u=this.world.getBlock(l,h,c);if(!(u!==1&&u!==2&&u!==5&&u!==12&&u!==90)&&!(this.world.getBlock(l,h+1,c)!==0||this.world.getBlock(l,h+2,c)!==0))return{x:l+.5,y:h+1.02,z:c+.5}}return null}netherSpawn(t,e,n,s,r){for(let o=0;o<16;o++){let a=Math.random()*Math.PI*2,l=s+Math.random()*(r-s),c=Math.floor(t+Math.cos(a)*l),h=Math.floor(e+Math.sin(a)*l),u=this.world.getGroundYNear(c,h,n+3,12);if(u<0)continue;let d=this.world.getBlock(c,u,h);if(!(d!==93&&d!==94&&d!==97&&d!==98)&&!(this.world.getBlock(c,u+1,h)!==0||this.world.getBlock(c,u+2,h)!==0))return{x:c+.5,y:u+1.02,z:h+.5}}return null}spawn(t,e){let n=new Wh(this.scene,this.world,t,e.x,e.y,e.z);return n.explodeCb=(s,r,o,a)=>this.cb.onExplode?.(s,r,o,a),n.burnCb=(s,r,o)=>this.cb.onBurn?.(s,r,o),this.mobs.push(n),n}ensureVillagers(t,e=3){let n=this.mobs.filter(o=>o.type==="villager"&&Math.hypot(o.position.x-t.x,o.position.z-t.z)<28).length;if(n>=Math.min(2,e))return;let s=Array.isArray(t.doors)?t.doors:[],r=Number.isFinite(t.y)?t.y+1.02:null;for(let o=n;o<e;o++){let a=s.length?s[o%s.length]:null,l,c,h;if(a&&r!==null)l=Math.floor(a.x+(o%2===0?-1.6:1.6)),c=Math.floor(a.z+2.2),h=r-1.02;else{let d=Math.random()*Math.PI*2,f=2.5+Math.random()*4.5;if(l=Math.floor(t.x+Math.cos(d)*f),c=Math.floor(t.z+Math.sin(d)*f),h=this.world.getSurfaceY(l,c),h<0||h>92)continue}let u=this.spawn("villager",{x:l+.5,y:r!==null?r:h+1.02,z:c+.5});a&&(u.home=a)}}panicVillagers(){for(let t of this.mobs)t.type==="villager"&&(t.panic=!0,t.homeWait=0)}calmVillagers(){for(let t of this.mobs)t.type==="villager"&&(t.panic=!1)}clearRaid(){for(let t=this.mobs.length-1;t>=0;t--){let e=this.mobs[t];e.raid&&(e.dispose(),this.mobs.splice(t,1))}}spawnArrow(t,e){let n=t.position.x,s=t.position.y+t.def.height*.72,r=t.position.z,o=e.x,a=e.y+1.15,l=e.z,c=o-n,h=a-s,u=l-r,d=Math.hypot(c,h,u)||1,f=18,p=new Lt(this.arrowGeo,t.type==="ember"?this.emberMat:this.arrowMat);p.position.set(n,s,r),p.castShadow=!1,this.scene.add(p);let y=new L(c/d,h/d,u/d);p.quaternion.setFromUnitVectors(new L(0,0,1),y),this.projectiles.push({mesh:p,v:y.multiplyScalar(f),life:4.5,dmg:t.def.damage||3}),this.cb.audio?.mobHurt?.()}updateProjectiles(t,e){for(let n=this.projectiles.length-1;n>=0;n--){let s=this.projectiles[n];s.life-=t,s.v.y-=5.5*t,s.mesh.position.addScaledVector(s.v,t);let r=Sx.copy(s.v).normalize();s.mesh.quaternion.setFromUnitVectors(bx,r);let o=s.mesh.position,a=Math.hypot(o.x-e.x,o.y-(e.y+1.1),o.z-e.z)<.85,l=this.world.getBlock(Math.floor(o.x),Math.floor(o.y),Math.floor(o.z));a&&this.cb.onPlayerDamage?.(s.dmg||3,o),(a||s.life<=0||l!==0&&l!==11)&&(this.scene.remove(s.mesh),this.projectiles.splice(n,1))}}update(t,e,n,s){let r=n<.23||n>.79;for(let c=this.mobs.length-1;c>=0;c--){let h=this.mobs[c];if(h.update(t,e,n,this.cb.audio),h.dead){h.def.boss&&(this.cb.onBossDeath?.(h),this.boss===h&&(this.boss=null)),h.dispose(),this.mobs.splice(c,1);continue}if(h.wantShoot&&(h.wantShoot=!1,this.spawnArrow(h,e)),h.pendingDamage){let u=h.pendingDamage;h.pendingDamage=0,this.cb.onPlayerDamage?.(u,h.position)}}if(this.updateProjectiles(t,e),this.herdTimer-=t,this.herdTimer<=0){this.herdTimer=1.6;let c=this.mobs.filter(h=>!h.def.hostile&&h.type!=="bat");for(let h of c){let u=null,d=11;for(let f of c){if(f===h||f.type!==h.type)continue;let p=Math.hypot(f.position.x-h.position.x,f.position.z-h.position.z);p<d&&(d=p,u=f)}h.herdTarget=u?u.position:null}}for(let c=this.mobs.length-1;c>=0;c--){let h=this.mobs[c];Math.hypot(h.position.x-e.x,h.position.z-e.z)>72&&(h.dispose(),this.mobs.splice(c,1))}if(!s||(this.spawnTimer-=t,this.spawnTimer>0))return;this.spawnTimer=2.2;let o=this.mobs.filter(c=>!c.def.hostile).length,a=this.mobs.filter(c=>c.def.hostile).length;if(e.x>=Kn){if(a<6&&Math.random()<.85){let c=this.netherSpawn(e.x,e.z,e.y,12,28);if(c){let h=Math.random(),u=h<.42?"ember":h<.74?"magma":"witherSkeleton";if(this.spawn(u,c),Math.random()<.35){let d=this.netherSpawn(c.x,c.z,c.y,2,6);d&&this.spawn(u,d)}}}return}if(o<8&&Math.random()<.6){let c=this.surfaceSpawn(e.x,e.z,16,34);if(c){let h=this.cb.biomeAt?this.cb.biomeAt(c.x,c.z):"",d={desert:[["rabbit",.55],["camel",.35],["fox",.1]],badlands:[["rabbit",.55],["camel",.35],["fox",.1]],snow:[["rabbit",.45],["goat",.35],["sheep",.2]],mountain:[["goat",.6],["fox",.25],["rabbit",.15]],cherry:[["sheep",.3],["chicken",.28],["fox",.22],["pig",.2]],forest:[["pig",.26],["sheep",.26],["cow",.2],["fox",.16],["chicken",.12]],plains:[["pig",.3],["sheep",.3],["cow",.24],["chicken",.16]]}[h]||[["pig",.3],["sheep",.3],["cow",.24],["chicken",.16]],f=Math.random(),p=d[d.length-1][0];for(let[y,g]of d)if(f-=g,f<=0){p=y;break}if(this.spawn(p,c),p!=="fox"&&Math.random()<.45){let y=Math.random()<.4?2:1;for(let g=0;g<y&&!(this.mobs.filter(v=>!v.def.hostile).length>=10);g++){let m=this.surfaceSpawn(c.x+(Math.random()-.5)*6,c.z+(Math.random()-.5)*6,.5,3);m&&this.spawn(p,m)}}}}if(this.mobs.filter(c=>c.type==="bat").length<3&&Math.random()<.2){let c=this.world.getSurfaceY(Math.floor(e.x),Math.floor(e.z)),h=c>=0&&e.y<c-4;for(let u=0;u<8;u++){let d=Math.floor(e.x+(Math.random()-.5)*26),f=Math.floor(e.z+(Math.random()-.5)*26),p=Math.floor(e.y+(h?(Math.random()-.5)*7:3+Math.random()*5));if(!(p<=4||p>=92)&&!(this.world.getBlock(d,p,f)!==0||this.world.getBlock(d,p+1,f)!==0)){this.spawn("bat",{x:d+.5,y:p+.4,z:f+.5});break}}}if(r&&a<8&&Math.random()<.75){let c=this.surfaceSpawn(e.x,e.z,14,30);if(c){let h=Math.random(),u=this.cb.biomeAt?this.cb.biomeAt(c.x,c.z):"";if(h<(u==="snow"||u==="mountain"?.32:.16)){this.spawn("wolf",c);let f=1+(Math.random()<.5?1:0);for(let p=0;p<f;p++){let y=this.surfaceSpawn(c.x+(Math.random()-.5)*5,c.z+(Math.random()-.5)*5,.4,3);y&&this.spawn("wolf",y)}}else h<.3?this.spawn("creeper",c):this.spawn(h<.52?"zombie":h<.78?"skeleton":"spider",c);this.cb.audio?.zombie()}}this.zombieSoundTimer-=t,r&&this.zombieSoundTimer<=0&&(this.zombieSoundTimer=6+Math.random()*8,this.cb.audio?.zombie())}rayAABB(t,e,n,s){let r=0,o=s;for(let a of["x","y","z"]){let l=t[a],c=e[a],h=n.min[a],u=n.max[a];if(Math.abs(c)<1e-7){if(l<h||l>u)return-1}else{let d=(h-l)/c,f=(u-l)/c;if(d>f){let p=d;d=f,f=p}if(r=Math.max(r,d),o=Math.min(o,f),r>o)return-1}}return r}findHit(t,e,n,s=null){let r=s!=null?Math.min(n,s+.05):n,o=null,a=1/0;for(let l of this.mobs){let c=l.def.height,h={min:{x:l.position.x-.52,y:l.position.y,z:l.position.z-.52},max:{x:l.position.x+.52,y:l.position.y+c,z:l.position.z+.52}},u=this.rayAABB(t,e,h,r);u>=0&&u<a&&(a=u,o=l)}return o}hasMobInFront(t,e,n,s=null){return this.findHit(t,e,n,s)!==null}tryHit(t,e,n,s,r=null){let o=this.findHit(t,e,n,r);if(!o||o.def.protected)return null;o.hp-=s,o.hurtTimer=.9;let a=o.def.boss?.6:5.5;if(o.velocity.x=e.x*a,o.velocity.z=e.z*a,o.velocity.y=o.def.boss?0:3.4,this.cb.audio?.mobHurt(),!o.def.hostile)for(let l of this.mobs)l!==o&&l.type===o.type&&!l.def.hostile&&Math.hypot(l.position.x-o.position.x,l.position.z-o.position.z)<6&&(l.hurtTimer=Math.max(l.hurtTimer,.7));return o.hp<=0&&(o.def.drop!=null&&this.cb.onLoot?.(o.def.drop,o.def.dropCount||1),o.def.drop2&&this.cb.onLoot?.(o.def.drop2,o.def.drop2Count||1),this.cb.onKill?.(o.position.x,o.position.y+o.def.height*.5,o.position.z,o.def.body),o.dispose(),this.mobs.splice(this.mobs.indexOf(o),1)),o}nearestInfo(){return this.mobs.length}};var Xf=46,Dl=4,kl=class{constructor(t,e,n){this.canvas=t,this.ctx=t.getContext("2d"),this.terrain=e,this.world=n,this.size=t.width,this.timer=0,this.image=this.ctx.createImageData(this.size,this.size),this.biomeColors={ocean:[78,132,168],beach:[216,200,150],plains:[128,170,92],forest:[78,122,62],desert:[214,184,116],snow:[222,234,244],mountain:[150,158,166],cherry:[222,154,178],river:[74,138,174],badlands:[176,106,68]}}sampleColor(t,e){let n=this.terrain.heightAt(Math.floor(t),Math.floor(e));if(n<Mt){let c=Math.min(1,(Mt-n)/14),h=74-c*40,u=138-c*54,d=176-c*40;return[h,u,d]}let s=this.terrain.biomeKeyAt(Math.floor(t),Math.floor(e)),r=this.biomeColors[s]||this.biomeColors.plains,a=.72+Math.max(0,Math.min(1,(n-Mt)/46))*.55-(n>Mt+34?.16:0),l=n>68?Math.min(.55,(n-68)*.03):0;return[r[0]*a*(1-l)+236*l,r[1]*a*(1-l)+242*l,r[2]*a*(1-l)+250*l]}render(t){let e=this.image.data,n=t.x,s=t.z,r=Xf*2/this.size;for(let a=0;a<this.size;a+=Dl)for(let l=0;l<this.size;l+=Dl){let c=n+(l-this.size/2)*r,h=s+(a-this.size/2)*r,u=this.sampleColor(c,h);for(let d=0;d<Dl;d++)for(let f=0;f<Dl;f++){let p=((a+d)*this.size+(l+f))*4;e[p]=u[0],e[p+1]=u[1],e[p+2]=u[2],e[p+3]=255}}let o=this.ctx;o.putImageData(this.image,0,0),o.strokeStyle="rgba(255,255,255,0.22)",o.lineWidth=1;for(let a of[.32,.64,.95])o.beginPath(),o.arc(this.size/2,this.size/2,this.size/2*a,0,Math.PI*2),o.stroke();o.strokeStyle="rgba(255,255,255,0.38)",o.beginPath(),o.moveTo(this.size/2,4),o.lineTo(this.size/2,this.size-4),o.moveTo(4,this.size/2),o.lineTo(this.size-4,this.size/2),o.stroke()}drawEntities(t,e,n){let s=this.ctx,r=this.size/2,o=this.size/(Xf*2);if(e)for(let a of e.mobs){let l=(a.position.x-t.x)*o,c=(a.position.z-t.z)*o;Math.hypot(l,c)>r-2||(s.beginPath(),s.fillStyle=a.def.hostile?"rgba(226, 84, 88, 0.95)":"rgba(246, 226, 132, 0.92)",s.arc(r+l,r+c,a.def.hostile?2.4:2,0,Math.PI*2),s.fill())}s.save(),s.translate(r,r),s.rotate(-n),s.beginPath(),s.moveTo(0,-7),s.lineTo(5.4,5.4),s.lineTo(0,2.6),s.lineTo(-5.4,5.4),s.closePath(),s.fillStyle="rgba(255, 255, 255, 0.97)",s.strokeStyle="rgba(36, 86, 140, 0.9)",s.lineWidth=1.4,s.fill(),s.stroke(),s.restore()}update(t,e,n,s,r){this.timer-=t,!(this.timer>0)&&(this.timer=.45,this.render(e.position),this.drawEntities(e.position,n,s),this.label&&(this.label.textContent=`${r||"\u672A\u77E5"} \xB7 ${Math.floor(e.position.y)}m`))}};var ss={clear:{cloud:.42,fog:0,dark:0,wet:0,label:"\u6674\u6717",min:140,max:260},cloudy:{cloud:.78,fog:.0025,dark:.14,wet:0,label:"\u591A\u4E91",min:90,max:170},fog:{cloud:.88,fog:.034,dark:.2,wet:0,label:"\u6D53\u96FE",min:50,max:95},rain:{cloud:.94,fog:.0075,dark:.32,wet:1,label:"\u964D\u96E8",min:70,max:140},storm:{cloud:1,fog:.016,dark:.52,wet:1,label:"\u96F7\u66B4",min:55,max:110}},Yf={clear:[["cloudy",.56],["clear",.32],["fog",.12]],cloudy:[["clear",.3],["rain",.44],["fog",.14],["cloudy",.12]],fog:[["cloudy",.52],["clear",.28],["fog",.2]],rain:[["cloudy",.36],["storm",.34],["rain",.3]],storm:[["rain",.6],["cloudy",.4]]},qh=1900,Xh=2600,We=27;function Ex(){let i=document.createElement("canvas");i.width=i.height=32;let t=i.getContext("2d"),e=t.createRadialGradient(16,16,0,16,16,15);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(245,250,255,0.85)"),e.addColorStop(1,"rgba(230,242,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,32);let n=new ti(i);return n.colorSpace=De,n}function wn(i,t){return i+Math.random()*(t-i)}var Nl=class{constructor(t,{onThunder:e}={}){this.onThunder=e||null,this.state="clear",this.timer=wn(ss.clear.min,ss.clear.max),this.forced=!1,this.forcedKind=null,this.wet=0,this.cloud=ss.clear.cloud,this.fog=0,this.dark=0,this.flash=0,this.strikeTimer=0,this.intensity=0,this.kind="rain",this.label="\u6674\u6717",this.wind=2,this._lightFade=1,this.rainDrops=[];let n=new Float32Array(qh*6);for(let l=0;l<qh;l++)this.rainDrops.push({x:wn(-We,We),z:wn(-We,We),y:wn(-14,20),len:wn(.45,.95),speed:wn(26,38)});let s=new ke;s.setAttribute("position",new $e(n,3)),s.attributes.position.setUsage(Fr),this.rainMat=new xs({color:12178664,transparent:!0,opacity:0,depthWrite:!1,fog:!0}),this.rain=new Fs(s,this.rainMat),this.rain.frustumCulled=!1,this.rain.visible=!1,this.rain.renderOrder=4,t.add(this.rain),this.snowData=[];let r=new Float32Array(Xh*3);for(let l=0;l<Xh;l++){let c=0,h=0;do c=wn(-We,We),h=wn(-We,We);while(c*c+h*h<30);this.snowData.push({x:c,z:h,y:wn(-12,20),speed:wn(1.4,2.9),phase:Math.random()*6.28,sway:wn(.5,1.6)})}let o=new ke;o.setAttribute("position",new $e(r,3)),o.attributes.position.setUsage(Fr),this.snowMat=new Mo({color:15923199,size:.15,map:Ex(),transparent:!0,opacity:0,depthWrite:!1,sizeAttenuation:!0,alphaTest:.02,fog:!0}),this.snow=new Ur(o,this.snowMat),this.snow.frustumCulled=!1,this.snow.visible=!1,this.snow.renderOrder=4,t.add(this.snow),this.boltSegments=78;let a=new ke;a.setAttribute("position",new $e(new Float32Array(this.boltSegments*6),3)),a.attributes.position.setUsage(Fr),this.boltMat=new xs({color:15267071,transparent:!0,opacity:0,depthWrite:!1,fog:!1,blending:Gn}),this.bolt=new Fs(a,this.boltMat),this.bolt.frustumCulled=!1,this.bolt.visible=!1,this.bolt.renderOrder=3,t.add(this.bolt),this.boltTimer=0,this.boltPending=!1,this.dust=0}pickNext(){let t=Yf[this.state]||Yf.clear,e=Math.random();for(let[n,s]of t)if(e-=s,e<=0)return n;return t[0][0]}setState(t,e=!1){if(ss[t]&&(this.state=t,this.timer=wn(ss[t].min,ss[t].max),t==="storm"&&(this.strikeTimer=wn(1.5,4)),e)){let n=ss[t];this.wet=n.wet,this.cloud=n.cloud,this.fog=n.fog,this.dark=n.dark}}setWeather(t,e=!1){ss[t]&&(this.forced=e,this.forcedKind=null,this.setState(t,!0))}setSnow(t=!1){this.setWeather("rain",t),this.forcedKind="snow"}strike(){this.flash=1,this.boltPending=!0,this.onThunder&&this.onThunder()}_placeBolt(t,e){let n=24+Math.random()*26,s=new L;t.getWorldDirection(s);let r=Math.atan2(s.z,s.x)+(Math.random()-.5)*.9,o=t.position.x+Math.cos(r)*n,a=t.position.z+Math.sin(r)*n,l=e.heightAt(Math.floor(o),Math.floor(a)),c=t.position.y+52+Math.random()*18,h=this.boltSegments,u=this.bolt.geometry.attributes.position.array;for(let d=0;d<3;d++){let f=(d-1)*.42+(Math.random()-.5)*.2,p=(d-1)*.42+(Math.random()-.5)*.2,y=o+f,g=c,m=a+p;for(let v=0;v<h/3;v++){let _=(v+1)/(h/3),x=c-(c-l)*_,b=(1-_)*2.4,S=o+f+(Math.random()-.5)*b,w=a+p+(Math.random()-.5)*b,B=(d*(h/3)+v)*6;u[B]=y,u[B+1]=g,u[B+2]=m,u[B+3]=S,u[B+4]=x,u[B+5]=w,y=S,g=x,m=w}}this.bolt.geometry.attributes.position.needsUpdate=!0,this.boltMat.opacity=1.15,this.bolt.visible=!0,this.bolt.position.set(0,0,0)}update(t,e,n,{cloudsOn:s=!0,night:r=0,playing:o=!0}={}){this.forced||(this.timer-=t,this.timer<=0&&this.setState(this.pickNext()));let a=ss[this.state],l=Math.min(1,t*.3);this.wet+=(a.wet-this.wet)*Math.min(1,t*.42),this.cloud+=(a.cloud-this.cloud)*l,this.fog+=(a.fog-this.fog)*l,this.dark+=(a.dark-this.dark)*l,this.wet=Math.max(0,Math.min(1,this.wet)),this.state==="storm"&&this.wet>.55&&(this.strikeTimer-=t,this.strikeTimer<=0&&(this.strike(),this.strikeTimer=wn(5,12))),this.flash=Math.max(0,this.flash-t*5.6),this.boltPending&&(this.boltPending=!1,this._placeBolt(e,n)),this.bolt.visible&&(this.boltMat.opacity-=t*7.5,this.boltMat.opacity<=.02&&(this.bolt.visible=!1,this.boltMat.opacity=0));let c=e.position.x,h=e.position.z,u=n.biomeKeyAt(Math.floor(c),Math.floor(h)),d=n.temperatureAt(Math.floor(c),Math.floor(h)),f=e.position.y>74;this.kind=this.forcedKind||(u==="snow"||u==="mountain"&&d<-.12||f&&d<-.2?"snow":"rain");let p=this.wet;this.intensity=p,this.wind=2.2+this.dark*4,this._lightFade=1-r*.55;let y=this.kind==="rain"&&p>.02,g=this.kind==="snow"&&p>.02;return this.rain.visible=y,this.snow.visible=g,y&&(this.rainMat.opacity=.56*p*(.55+this._lightFade*.45),this._updateRain(t,e)),g&&(this.snowMat.opacity=Math.min(1,.9*p)*(.62+this._lightFade*.38),this._updateSnow(t,e)),this.label=p>.12?this.kind==="snow"?"\u964D\u96EA":this.state==="storm"?"\u96F7\u66B4":"\u964D\u96E8":a.label,this.dust=u==="desert"&&p>.3?(p-.3)/.7:0,this.dust>.4&&this.kind==="rain"&&(this.label="\u6C99\u66B4"),{label:this.label,wet:p,kind:this.kind,cloud:s?Math.max(this.cloud,0):0,fog:this.fog+this.dust*.011,dust:this.dust,dark:this.dark,flash:this.flash}}_updateRain(t,e){let n=this.rain.geometry.attributes.position.array,s=this.wind;for(let r=0;r<qh;r++){let o=this.rainDrops[r];o.y-=o.speed*t,o.x+=s*t,o.y<-14&&(o.y+=34,o.x=wn(-We,We),o.z=wn(-We,We)),o.x>We?o.x-=We*2:o.x<-We&&(o.x+=We*2);let a=r*6,l=s/o.speed*o.len;n[a]=o.x,n[a+1]=o.y,n[a+2]=o.z,n[a+3]=o.x-l,n[a+4]=o.y+o.len,n[a+5]=o.z}this.rain.geometry.attributes.position.needsUpdate=!0,this.rain.position.copy(e.position)}_updateSnow(t,e){let n=this.snow.geometry.attributes.position.array,s=this.wind*.35,r=performance.now()*.001;for(let o=0;o<Xh;o++){let a=this.snowData[o];if(a.y-=a.speed*t,a.x+=(Math.sin(r*.8+a.phase)*a.sway+s)*t,a.y<-12){a.y+=32;do a.x=wn(-We,We),a.z=wn(-We,We);while(a.x*a.x+a.z*a.z<30)}a.x>We?a.x-=We*2:a.x<-We&&(a.x+=We*2);let l=o*3;n[l]=a.x,n[l+1]=a.y,n[l+2]=a.z+Math.sin(r*.5+a.phase)*.4}this.snow.geometry.attributes.position.needsUpdate=!0,this.snow.position.copy(e.position)}};var Ul=[{key:"spring",name:"\u6625\u5B63",short:"\u6625",tint:[.82,1.08,.8],snow:0,particle:16767208,hint:"\u65B0\u7EFF\u4E0E\u82B1\u96E8 \xB7 \u6811\u53F6\u6CDB\u51FA\u84DD\u7EFF"},{key:"summer",name:"\u590F\u5B63",short:"\u590F",tint:[1.02,1.03,.84],snow:0,particle:16773296,hint:"\u6D53\u836B\u4E0E\u8749\u9E23 \xB7 \u690D\u88AB\u8F6C\u4E3A\u6696\u9EC4\u7EFF"},{key:"autumn",name:"\u79CB\u5B63",short:"\u79CB",tint:[1.22,.74,.36],snow:0,particle:16754770,hint:"\u91D1\u53F6\u98D8\u843D \xB7 \u6811\u51A0\u67D3\u6210\u6A59\u7EA2"},{key:"winter",name:"\u51AC\u5B63",short:"\u51AC",tint:[.72,.78,.88],snow:.92,particle:14216447,hint:"\u96EA\u7EBF\u5357\u79FB \xB7 \u5730\u8868\u8986\u4E0A\u767D\u96EA"}],Tx=105;function Yh(i,t,e){return i+(t-i)*e}function $f(i){return i*i*(3-2*i)}var Bl=class{constructor(t,{length:e=Tx,index:n=0}={}){this.uniforms=t,this.length=e,this.index=n,this.t=0,this._apply(n,0)}get season(){return Ul[this.index]}_apply(t,e){let n=Ul[t],s=Ul[(t+1)%4],r=$f(Math.min(1,Math.max(0,(e-.78)/.22))),o=new pt(Yh(n.tint[0],s.tint[0],r),Yh(n.tint[1],s.tint[1],r),Yh(n.tint[2],s.tint[2],r));this.uniforms.uSeasonTint.value.copy(o);let a=n.key==="winter"?Math.min(1,Math.max(0,(e-.05)/.25))*(e>.78?1-$f((e-.78)/.22):1)*n.snow:0;this.uniforms.uSnowCover.value=a,this.tint=o,this.particle=n.particle,this.snow=a}update(t,e=!0){if(!e)return!1;this.t+=t/this.length;let n=!1;for(;this.t>=1;)this.t-=1,this.index=(this.index+1)%4,n=!0;return this._apply(this.index,this.t),n}setSeason(t,e=0){return this.index=(t%4+4)%4,this.t=Math.min(.999,Math.max(0,e)),this._apply(this.index,this.t),this.season}get progress(){return this.t}get label(){return this.season.name}get key(){return this.season.key}get hint(){return this.season.hint}get snowAmount(){return this.snow}get count(){return Ul.length}};var Ol=new L,GM=new L;function zl(i){return new Pe({color:i,roughness:.78,metalness:.02})}function Ax(){let i=new un,t=zl(10119740),e=zl(7227944),n=zl(8148014),s=new Lt(new Ge(1.35,.42,2.5),t);s.position.y=.16,i.add(s);let r=new Lt(new Ge(1.05,.16,2.1),e);r.position.y=-.04,i.add(r);for(let l of[-1,1]){let c=new Lt(new Ge(.14,.32,2.45),e);c.position.set(l*.68,.45,0),i.add(c);let h=new Lt(new Ge(.14,.28,.5),t);h.position.set(l*.55,.42,1.24),h.rotation.y=l*.22,i.add(h)}for(let l of[-1,1]){let c=new Lt(new Ge(1.3,.34,.14),e);c.position.set(0,.42,l*1.2),i.add(c)}let o=new Lt(new Ge(1.1,.12,1.2),n);o.position.y=.34,i.add(o);let a=new Lt(new Ge(.1,.08,2.2),zl(12159572));return a.position.set(.45,.5,-.2),a.rotation.z=.32,i.add(a),i.traverse(l=>{l.isMesh&&(l.castShadow=!0,l.receiveShadow=!0)}),i}function Rx(){let i=new un,t=new Pe({color:9278620,roughness:.42,metalness:.65}),e=new Pe({color:4935766,roughness:.6,metalness:.4}),n=new Lt(new Ge(1.15,.6,1.5),t);n.position.y=.42,i.add(n);let s=new Lt(new Ge(1.25,.12,1.6),e);s.position.y=.74,i.add(s);let r=new Lt(new Ge(.95,.1,1.3),e);r.position.y=.7,i.add(r);for(let[o,a]of[[-.46,-.5],[.46,-.5],[-.46,.5],[.46,.5]]){let l=new Lt(new ei(.2,.2,.12,12),e);l.rotation.z=Math.PI/2,l.position.set(o,.2,a),i.add(l)}return i.traverse(o=>{o.isMesh&&(o.castShadow=!0,o.receiveShadow=!0)}),i}var Fl=class{constructor(t,e,n={}){this.scene=t,this.world=e,this.cb=n,this.list=[],this.riding=null}waterSurfaceAt(t,e,n){let s=Math.floor(t),r=Math.floor(e);for(let o=Math.min(95,Math.floor(n));o>Math.floor(n)-40;o--)if(!(o<0||o>95)&&this.world.getBlock(s,o,r)===on&&this.world.getBlock(s,o+1,r)!==on)return o+.92;return null}spawnBoat(t,e,n){let s=Ax();s.position.set(t,n,e),this.scene.add(s);let r={kind:"boat",group:s,pos:new L(t,n,e),yaw:Math.random()*Math.PI*2,speed:0,roll:0};return this.list.push(r),r}spawnCart(t,e,n){let s=Rx();s.position.set(t,n+.1,e),this.scene.add(s);let r={x:Math.floor(t),z:Math.floor(e),y:n},o={kind:"cart",group:s,pos:new L(t,n+.1,e),yaw:0,speed:1.8,cell:r,target:null};return this._pickCartTarget(o,null),this.list.push(o),o}_railAt(t,e,n){return this.world.getBlock(t,e,n)===92}_pickCartTarget(t,e){let n=t.cell,s=[{dx:1,dz:0},{dx:-1,dz:0},{dx:0,dz:1},{dx:0,dz:-1}],r=null,o=-1/0;for(let a of s){let l=n.x+a.dx,c=n.z+a.dz;if(!this._railAt(l,n.y,c))continue;let h=Math.atan2(a.dx,a.dz),u=1;if(e!=null){let d=Math.abs(h-e);d=Math.min(d,Math.PI*2-d),u=Math.cos(d)+(d>2.2?-2:0)}u>o&&(o=u,r={x:l,z:c,y:n.y})}return t.target=r,r}findNear(t,e,n=4.2){let s=null,r=1/0;for(let o of this.list){Ol.copy(o.pos).sub(t);let a=Ol.length();a>n||a<.01||(Ol.normalize(),!(Ol.dot(e)<.62)&&a<r&&(r=a,s=o))}return s}mount(t,e){this.riding=t,t.rider=!0,this.cb.onMount?.(t),e.velocity.set(0,0,0),e.position.set(t.pos.x,t.pos.y+.55,t.pos.z)}dismount(t){let e=this.riding;if(!e)return!1;let n=Math.cos(e.yaw),s=-Math.sin(e.yaw),r=e.pos.x+n*1.35,o=e.pos.z+s*1.35;return t.position.set(r,e.pos.y+.9,o),t.velocity.set(0,0,0),this.riding=null,e.rider=!1,this.cb.onDismount?.(e),!0}update(t,e,n){for(let s of this.list)s.kind==="boat"?this._updateBoat(s,t,s===this.riding?e:null,s===this.riding?n:null):this._updateCart(s,t,s===this.riding?e:null,s===this.riding?n:null);if(this.riding){let s=this.riding;e.position.set(s.pos.x,s.pos.y+(s.kind==="boat"?.55:.95),s.pos.z),e.velocity.set(0,0,0),e.onGround=!0,e.yaw=s.yaw}}_updateBoat(t,e,n,s){let r=this.waterSurfaceAt(t.pos.x,t.pos.z,t.pos.y+2);r!=null&&(t.pos.y+=(r-t.pos.y)*Math.min(1,e*4.5));let o=new L(Math.sin(t.yaw),0,Math.cos(t.yaw)),a=0,l=0;n&&s&&(s.down("KeyW")&&(a+=1),s.down("KeyS")&&(a-=.6),s.down("KeyA")&&(l-=1),s.down("KeyD")&&(l+=1));let c=4.6;t.speed+=a*e*3.4,t.speed*=Math.pow(.32,e),t.speed=Math.max(-1.8,Math.min(c,t.speed)),t.yaw+=l*e*1.55*(.45+Math.min(1,Math.abs(t.speed)/2.5)),t.pos.addScaledVector(o,t.speed*e);let h=t.pos.x+o.x*.9,u=t.pos.z+o.z*.9,d=this.world.getBlock(Math.floor(h),Math.floor(t.pos.y),Math.floor(u));d!==0&&d!==on&&(t.pos.x-=o.x*t.speed*e,t.pos.z-=o.z*t.speed*e,t.speed*=.4),t.roll=mf.lerp(t.roll,l*.12*Math.min(1,Math.abs(t.speed)/2),Math.min(1,e*4));let f=Math.sin(performance.now()*.001*1.7+t.pos.x*.3)*.045;t.group.position.set(t.pos.x,t.pos.y+f,t.pos.z),t.group.rotation.set(Math.sin(performance.now()*.001*1.2)*.02,t.yaw,t.roll)}_updateCart(t,e,n,s){let r=0;n&&s&&(s.down("KeyW")&&(r=1),s.down("KeyS")&&(r=-1));let o=r>0?9.5:r<0?1.4:3.4;if(t.speed+=(o-t.speed)*Math.min(1,e*(r?1.1:.5)),t.target||this._pickCartTarget(t,t.yaw),t.target){let c=t.target.x+.5,h=t.target.z+.5,u=c-t.pos.x,d=h-t.pos.z,f=Math.hypot(u,d);t.yaw=Math.atan2(u,d);let p=Math.min(f,t.speed*e);f>.001&&(t.pos.x+=u/f*p,t.pos.z+=d/f*p),f<.22&&(t.cell={...t.target},this._pickCartTarget(t,t.yaw))}else t.speed*=Math.pow(.15,e);let a=t.cell.y;t.pos.y+=(a+.1-t.pos.y)*Math.min(1,e*8),t.group.position.copy(t.pos),t.group.rotation.y=t.yaw;let l=t.group.children;for(let c of l)c.geometry?.type==="CylinderGeometry"&&(c.rotation.x-=t.speed*e*2.6)}};var ru=document.getElementById("game-canvas"),nn=new xo({canvas:ru,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance"});nn.setSize(window.innerWidth,window.innerHeight,!1);nn.outputColorSpace=De;nn.toneMapping=Ni;nn.shadowMap.enabled=!0;nn.shadowMap.type=bh;nn.shadowMap.autoUpdate=!0;var xe=new Nr;xe.fog=new Ha(10335436,.0048);var jt=new _n(75,window.innerWidth/window.innerHeight,.06,1600);jt.rotation.order="YXZ";xe.add(jt);var gi=Af(),Jl=Uf(gi),ou=Math.min(8,nn.capabilities.getMaxAnisotropy());gi.albedo.anisotropy=ou;gi.normal.anisotropy=ou;gi.surface.anisotropy=ou;var en=Cf(),si=new Bl(en),Ht=new hl(20261130),Ie=Ht.findSpawn();Ht.planVillage(Ie.x,Ie.z);Ht.planDungeon(Ie.x,Ie.z);var re=new Tl,ce=null,Y=null,yi=null,Tn=null,Me=null,os=null,Ys=null,Zn=null,Qr=null,an=null,Ho=null,pn=null,as=null,Wn=null,Gt=null,Es=null,me=null,Ne=null,au=null,Ci=null,Yl=null,Le=null,ri={active:!1,mob:null},Pi=null,tn={label:"\u6674\u6717",wet:0,kind:"rain",cloud:0,fog:0,dust:0,dark:0,flash:0},Xl=null,oi=20,Vi=20,mi=20,Zs=20,$h=0,Hl=0,we="survival",$l=0,Xs=0,Do=0,Ks=!1,Kf=!1,Oo=0,Kh=!1,Zh=0,up=!1,Ss=null,su=[],lu="voxel-aurora-save-v2",Fo=new Set,kn=pi[3],Ke={x:Ie.x,y:Mt+6,z:Ie.z},Js=0,At="loading",qe=.71,An=0,pe=0,rs=0,qs="",Vl=0,dp=0,Uo=!1,En=0,Gl=0,ws=300,Jh=300,Wl=0,_i=!0,Zf=-100,Jf=0,Qf=0,Qh=60,jf=performance.now(),ko=0,Nn=0,tp=0,Nt=null,ql="",Ri=new L,Fi=new L,Cx=new L,ep=new L,bs=new L(0,1,0),jh=new L(0,-1,0),Px=new pt(.46,.52,.58),Lx=new pt(.8,.66,.46),np=-1,ip=document.getElementById("weather-flash"),F=new Sl(gi,{onPlay:()=>Tp(),onResume:()=>Zx(),onRespawn:()=>Jx(),onTitle:()=>{F.fadeOut(()=>window.location.reload())},onRenew:()=>Xx(),onSelectBlock:i=>cu(i),onDistance:i=>{ce&&ce.setRadius(i)},onTime:i=>{qe=i,_i=!0},onFov:i=>{jt.fov=i,jt.updateProjectionMatrix()},onSensitivity:i=>{re.sensitivity=i},onQuality:i=>Rp(i),onMode:i=>du(i),onToggle:(i,t)=>{i==="clouds"&&(en.uCloudCover.value=t?.62:0,Tn&&(Tn.uniforms.uCloud.value=t?.62:0)),i==="weather"&&Ci&&(t?Ci.forced=!1:Ci.setWeather("clear",!0)),i==="water"&&ce&&ce.setWaterVisible(t),i==="hand"&&ln(),i==="audio"&&me&&me.setEnabled(t),i==="save"&&t&&eo()}});kn=pi[F.settings.quality];qe=F.settings.time;we=F.settings.mode==="creative"?"creative":"survival";re.sensitivity=F.settings.sensitivity;jt.fov=F.settings.fov;jt.updateProjectionMatrix();try{let i=new URLSearchParams(window.location.search);if(i.has("q")){let e=Number(i.get("q"));e>=0&&e<pi.length&&(F.settings.quality=e)}if(i.has("dist")){let e=Number(i.get("dist"));e>=3&&e<=8&&(F.settings.distance=e)}if(i.has("time")){let e=Number(i.get("time"));e>=0&&e<=1&&(F.settings.time=e)}let t=i.get("weather");t&&["clear","cloudy","fog","rain","storm","snow"].includes(t)&&(Xl=t),F.syncAll(),kn=pi[F.settings.quality],qe=F.settings.time}catch{}Tn=new dl;xe.add(Tn.mesh);Me=new Qa(16773853,3);Me.castShadow=!0;Me.shadow.mapSize.set(kn.shadowMap,kn.shadowMap);Me.shadow.camera.near=.5;Me.shadow.camera.far=320;Me.shadow.camera.left=-44;Me.shadow.camera.right=44;Me.shadow.camera.top=44;Me.shadow.camera.bottom=-44;Me.shadow.bias=-4e-4;Me.shadow.normalBias=.045;Me.shadow.radius=2.5;Me.shadow.camera.updateProjectionMatrix();xe.add(Me);xe.add(Me.target);os=new Za(10339583,4864295,.4);xe.add(os);Ys=new ja(10466512,.04);xe.add(Ys);var Vo=Pf(gi,en);Vo.water=Lf(en);en.uCloudCover.value=F.settings.clouds?.62:0;Tn.uniforms.uCloud.value=en.uCloudCover.value;ce=new ul(xe,Ht,gi,Vo,{...kn,renderDistance:F.settings.distance});ce.setWaterVisible(F.settings.water);Y=new Al(ce);Y.setPosition(Ie.x,Ht.heightAt(Math.floor(Ie.x),Math.floor(Ie.z))+2,Ie.z);Y.yaw=0;Js=Dx();Y.yaw=Js;Y.pitch=.02;we==="creative"&&(Y.flying=!0);Zn=new Rl(xe,160);Qr=new Cl(xe,new L(Ie.x,Y.position.y,Ie.z),300,46);me=new Ll;me.setEnabled(F.settings.audio);Gt=new xl(36);Of.forEach((i,t)=>{i&&Gt.set(t,{...i})});F.setIcons(Jl);F.bindInventory(Gt);F.setHealth(oi,Vi);F.setHunger(mi,Zs);F.setMode(we);Es=new Pl(Gt,Jl,{onChange:()=>{F.renderHotbar(pe),ln(),hn()},onCraft:()=>me.craft(),onClose:()=>Zl()});Ne=new Il(xe,ce,{audio:me,biomeAt:(i,t)=>Ht.biomeKeyAt(Math.floor(i),Math.floor(t)),onExplode:(i,t,e,n)=>wp(i,t,e,n),onPlayerDamage:(i,t)=>$s(i,!1,t),onBurn:(i,t,e)=>{Zn.spawn(i-.5,t,e-.5,2762532,1),Math.random()<.45&&Zn.spawn(i-.5,t+.2,e-.5,16747066,1)},onKill:(i,t,e,n)=>Zn.spawn(i-.5,t-.5,e-.5,n||9062986,10),onLoot:(i,t)=>{Gt.add(i,t)===0?(me.pickup(),F.toast(`\u83B7\u5F97 ${Te(i)?.name||"\u7269\u54C1"}${t>1?` \xD7 ${t}`:""}`)):F.toast("\u80CC\u5305\u5DF2\u6EE1\uFF0C\u6389\u843D\u7269\u6D88\u5931\u4E86"),F.renderHotbar(pe),hn()},onBossShock:(i,t,e,n)=>{for(let r=0;r<18;r++){let o=r/18*Math.PI*2;Zn.spawn(i+Math.cos(o)*n*.78,t-.6,e+Math.sin(o)*n*.78,12167562,2)}Math.hypot(Y.position.x-i,Y.position.z-e)<n+3&&(Nn=Math.max(Nn,.85),me.explosion?.())},onBossSummon:(i,t,e)=>{for(let n=0;n<2;n++){let s=n===0?.8:-2.2;Ne.spawn("zombie",{x:i+Math.cos(s)*3.4,y:t+.2,z:e+Math.sin(s)*3.4})}F.toast("\u6C89\u5CA9\u5B88\u671B\u8005\u53EC\u6765\u4E86\u4E24\u540D\u5B88\u536B",2600)},onBossPhase:i=>{F.toast(i>=3?"\u5B88\u671B\u8005\u8FDB\u5165\u72C2\u66B4 \xB7 \u64BC\u5730\u8303\u56F4\u6269\u5927":"\u5B88\u671B\u8005\u8FDB\u5165\u7B2C\u4E8C\u9636\u6BB5 \xB7 \u64BC\u5730\u66F4\u9891\u7E41",3e3),Nn=Math.max(Nn,.55)},onBossDeath:i=>{ri.active=!1,ri.mob=null,zo(!1),Ht.dungeon&&(Ht.dungeon.cleared=!0),Gt.add(T.diamond,6),Gt.add(T.goldIngot,6),Gt.add(T.abyssKey,1),F.renderHotbar(pe),F.toast("\u6C89\u5CA9\u5B88\u671B\u8005\u5DF2\u88AB\u51FB\u8D25 \xB7 \u83B7\u5F97\u94BB\u77F3 \xD76 / \u91D1\u952D \xD76 / \u7194\u754C\u4E4B\u94A5",5e3),Zn.spawn(i.position.x,i.position.y+1.8,i.position.z,16761962,26),me.chime?.(),hn()}});for(let i=0;i<8;i++){let t=new zr(16756838,0,9,2);t.visible=!1,xe.add(t),su.push(t)}Le=new Fl(xe,ce,{onMount:i=>{F.toast(i.kind==="boat"?"\u4E0A\u8239 \xB7 W \u5212\u884C / A\xB7D \u8F6C\u5411 / \u53F3\u952E\u6216 Shift \u4E0B\u8239":"\u4E0A\u77FF\u8F66 \xB7 W \u52A0\u901F / Shift \u6216\u53F3\u952E\u4E0B\u8F66",3e3)},onDismount:()=>F.toast("\u5DF2\u79BB\u5F00\u8F7D\u5177")});if(Ht.dungeon){let i=Ht.dungeon;Le.spawnBoat(i.boat.x,i.boat.z,i.boat.y),Le.spawnCart(i.cart.x,i.cart.z,i.cart.y)}var Ix=(()=>{let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,31);e.addColorStop(0,"rgba(255, 226, 168, 0.95)"),e.addColorStop(.4,"rgba(255, 186, 96, 0.45)"),e.addColorStop(1,"rgba(255, 150, 60, 0)"),t.fillStyle=e,t.fillRect(0,0,64,64);let n=new ti(i);return n.colorSpace=De,n})(),Kl=[];for(let i=0;i<14;i++){let t=new zs(new vs({map:Ix,color:16761978,transparent:!0,opacity:0,depthWrite:!1,blending:Gn}));t.scale.set(3.6,3.6,1),t.visible=!1,xe.add(t),Kl.push(t)}var tu=0;Ci=new Nl(xe,{onThunder:()=>{me&&me.thunder()}});Xl==="snow"?Ci.setSnow(!0):Xl&&Ci.setWeather(Xl,!0);u2();au=new kl(document.getElementById("minimap-canvas"),Ht,ce);au.label=document.getElementById("mm-label");Yl=Wf(xe,{origin:{x:Ie.x,z:Ie.z},yaw:Js,terrain:Ht,seaLevel:Mt});var Hi=new Fs(new Ya(new Ge(1.004,1.004,1.004)),new xs({color:16773330,transparent:!0,opacity:.6}));Hi.visible=!1;xe.add(Hi);Ho=new Pe({map:gi.albedo,normalMap:gi.normal,roughnessMap:gi.surface,roughness:1,metalness:0,envMapIntensity:1,alphaTest:.42,side:vn,fog:!1,emissive:16777215,emissiveMap:gi.albedo,emissiveIntensity:.22});Ho.normalScale.set(.8,.8);Ho.depthTest=!1;Ho.depthWrite=!1;var jr=new un;jt.add(jr);as=new Si({transparent:!0,alphaTest:.06,depthTest:!1,depthWrite:!1,fog:!1});pn=new Lt(new Os(.22,.22),as);pn.position.set(.55,-.46,-.8);pn.rotation.set(.08,-.35,.05);pn.renderOrder=51;pn.visible=!1;jr.add(pn);function ln(){if(!jr)return;let i=Gt?Gt.get(pe):null,t=i?Te(i.id):null,e=F.settings.hand&&At==="playing";if(an&&(jr.remove(an),an.geometry.dispose(),an=null),t&&t.isBlock){Wn&&(Wn.dispose(),Wn=null),as.map=null,as.needsUpdate=!0;let n=Se[t.block];an=new Lt(If(n,gi),Ho),an.scale.setScalar(.195),an.position.set(.58,-.46,-.82),an.rotation.set(.14,-.72,.12),an.renderOrder=50,an.visible=e,jr.add(an),pn.visible=!1}else if(t){let n=Jl.get(t.id);Wn&&Wn.dispose(),Wn=n?.canvas?new ti(n.canvas):null,Wn&&(Wn.colorSpace=De,Wn.magFilter=Qe,Wn.minFilter=Qe),as.map=Wn,as.needsUpdate=!0,pn.visible=e&&!!Wn}else Wn&&(Wn.dispose(),Wn=null),as.map=null,as.needsUpdate=!0,pn.visible=!1}ln();yi=new yl(nn,xe,jt);Pi=new _l(nn,Mt);Pi.setSize(window.innerWidth,window.innerHeight,nn.getPixelRatio());Vo.water.uniforms.uReflectMap.value=Pi.texture;Rp(F.settings.quality,!0);yi.setSize(window.innerWidth,window.innerHeight,nn.getPixelRatio());en.uPixelScale.value=nn.getPixelRatio();re.onMouseMove=(i,t)=>{if(At!=="playing")return;let e=.0022*re.sensitivity;Y.yaw-=i*e,Y.pitch-=t*e,Y.pitch=di(Y.pitch,-1.545,1.545)};re.onLockChange=i=>{At==="inventory"||At==="dead"||At==="dialog"||(i?(At==="paused"||At==="menu")&&fu():At==="playing"&&Ap())};re.onKeyDown=(i,t)=>{if(i==="KeyE"){if(At==="playing"){hu();return}if(At==="inventory"){Zl();return}}if(i==="Escape"&&At==="inventory"){Zl();return}if(i==="Escape"&&At==="dialog"){pp();return}if(At==="playing"||At==="paused"){if((i==="ShiftLeft"||i==="ShiftRight")&&Le&&Le.riding){Le.dismount(Y);return}if(i==="KeyH"&&F.toggleTip(),i==="KeyF"&&At==="playing"&&(we!=="creative"?F.toast("\u751F\u5B58\u6A21\u5F0F\u4E0D\u80FD\u98DE\u884C"):(Y.flying=!Y.flying,Y.velocity.y=0,F.toast(Y.flying?"\u98DE\u884C\u6A21\u5F0F \xB7 \u5DF2\u5F00\u542F":"\u98DE\u884C\u6A21\u5F0F \xB7 \u5DF2\u5173\u95ED"))),i==="BracketLeft"&&(qe=(qe+.985)%1,_i=!0),i==="BracketRight"&&(qe=(qe+.015)%1,_i=!0),i.startsWith("Digit")){let e=Number(i.slice(5))-1;e>=0&&e<9&&cu(e)}i==="Escape"&&At==="playing"&&!re.locked&&Ap()}};re.onWheel=i=>{At==="playing"&&cu((pe+i+9)%9)};ru.addEventListener("click",()=>{At==="playing"&&!re.locked&&to()});document.addEventListener("mousedown",i=>{i.button===1&&(At!=="playing"||!re.locked||(i.preventDefault(),Yx()))});window.addEventListener("resize",Cp);Cp();function to(){try{let i=ru.requestPointerLock?.();i&&typeof i.catch=="function"&&i.catch(()=>{})}catch{}}function Dx(){let i={yaw:0,score:-1/0},t=Ht.heightAt(Math.floor(Ie.x),Math.floor(Ie.z));for(let e=0;e<24;e++){let n=e/24*Math.PI*2,s=0,r=0;for(let a of[16,28,40,56,72]){let l=Math.floor(Ie.x+Math.cos(n)*a),c=Math.floor(Ie.z+Math.sin(n)*a),h=Ht.heightAt(l,c);h<Mt&&(s+=1),h>Mt+14&&(r+=(h-Mt)*.02)}let o=r*1.8+(s>0?.6:0)-Math.abs(s-1)*.12;o>i.score&&(i={yaw:Math.atan2(-Math.cos(n),-Math.sin(n)),score:o})}return i.yaw}function cu(i){pe=(i%9+9)%9,F.setSelected(pe),ln()}function hu(){if(At==="playing"){At="inventory",re.keys.clear(),re.mouseLeft=!1,re.mouseRight=!1,Es.setMode(we),F.showInventory(),Es.show(),Hi&&(Hi.visible=!1);try{document.exitPointerLock?.()}catch{}}}function Zl(){if(At!=="inventory")return;Es.collectLeftovers().length&&F.toast("\u80CC\u5305\u5DF2\u6EE1\uFF0C\u90E8\u5206\u6750\u6599\u9057\u5931\u4E86"),Es.hide(),F.hideInventory(),At="playing",F.renderHotbar(pe),ln(),hn(),to()}var sp={common:[{id:T.apple,min:1,max:3,w:16},{id:T.coal,min:2,max:6,w:18},{id:T.stick,min:2,max:5,w:12},{id:ve(36),min:1,max:4,w:10},{id:T.ironIngot,min:1,max:2,w:12},{id:T.leather,min:1,max:2,w:8},{id:T.emerald,min:1,max:1,w:9},{id:T.cookedPorkchop,min:1,max:2,w:8},{id:T.goldIngot,min:1,max:1,w:4}],village:[{id:T.emerald,min:2,max:4,w:18},{id:T.ironIngot,min:2,max:4,w:16},{id:T.goldIngot,min:1,max:3,w:12},{id:T.lapis,min:1,max:3,w:10},{id:T.diamond,min:1,max:1,w:8},{id:T.cookedPorkchop,min:2,max:3,w:10},{id:ve(70),min:1,max:2,w:8},{id:T.apple,min:2,max:4,w:10},{id:ve(59),min:1,max:1,w:3}],igloo:[{id:T.leather,min:2,max:4,w:18},{id:T.ironIngot,min:1,max:3,w:14},{id:T.emerald,min:2,max:3,w:14},{id:T.cookedMutton,min:2,max:3,w:12},{id:T.diamond,min:1,max:1,w:8},{id:ve(89),min:2,max:6,w:10},{id:T.bone,min:1,max:3,w:8},{id:T.goldIngot,min:1,max:2,w:6}],outpost:[{id:T.lapis,min:2,max:4,w:16},{id:T.goldIngot,min:2,max:4,w:16},{id:T.emerald,min:2,max:4,w:14},{id:T.ironIngot,min:2,max:5,w:12},{id:T.diamond,min:1,max:2,w:8},{id:ve(62),min:2,max:6,w:10},{id:T.cookedMutton,min:2,max:3,w:8},{id:ve(55),min:1,max:1,w:3}]},eu=[{pay:{id:T.coal,count:6},get:{id:T.emerald,count:1}},{pay:{id:T.emerald,count:8},get:{id:T.diamond,count:1}},{pay:{id:T.stick,count:12},get:{id:T.ironIngot,count:2}},{pay:{id:T.emerald,count:3},get:{id:T.cookedPorkchop,count:3}},{pay:{id:T.ironIngot,count:3},get:{id:T.goldIngot,count:1}},{pay:{id:T.lapis,count:4},get:{id:T.emerald,count:2}}],qn={screen:document.getElementById("village-screen"),kicker:document.getElementById("village-kicker"),title:document.getElementById("village-title"),sub:document.getElementById("village-sub"),body:document.getElementById("village-body"),foot:document.getElementById("village-foot")};document.getElementById("village-close")?.addEventListener("click",()=>pp());function fp(){if(At!=="playing")return!1;At="dialog",re.keys.clear(),re.mouseLeft=!1,re.mouseRight=!1,Hi&&(Hi.visible=!1);try{document.exitPointerLock?.()}catch{}return qn.screen.classList.remove("hidden"),!0}function pp(){At==="dialog"&&(qn.screen.classList.add("hidden"),qn.body.innerHTML="",At="playing",F.renderHotbar(pe),ln(),hn(),to())}function mp(i){return Jl.get(i)?.url||""}function kx(i,t){let e=document.createElement("div");e.className="village-item";let n=document.createElement("img");n.alt="",n.src=mp(i);let s=document.createElement("span");s.className="vg-name",s.textContent=Te(i)?.name||"\u7269\u54C1";let r=document.createElement("span");return r.className="vg-count",r.textContent=`\xD7${t}`,e.append(n,s,r),e}function rp(i){let t=document.createElement("div");t.className="trade-side";let e=document.createElement("img");e.alt="",e.src=mp(i.id);let n=document.createElement("div"),s=document.createElement("div");s.className="t-name",s.textContent=Te(i.id)?.name||"\u7269\u54C1";let r=document.createElement("div");return r.className="t-count",r.textContent=`${i.count} \u4E2A`,n.append(s,r),t.append(e,n),t}function Nx(i){let t=sp[i]||sp.common,e=t.reduce((r,o)=>r+o.w,0),n=2+Math.floor(Math.random()*2),s=new Map;for(let r=0;r<n;r++){let o=Math.random()*e,a=t[t.length-1];for(let c of t)if(o-=c.w,o<=0){a=c;break}let l=a.min+Math.floor(Math.random()*(a.max-a.min+1));s.set(a.id,(s.get(a.id)||0)+l)}return[...s.entries()].map(([r,o])=>({id:r,count:o}))}var Ux={common:"\u6751\u5E84\u6728\u7BB1",village:"\u6751\u5E84\u5B9D\u7BB1",igloo:"\u96EA\u5C4B\u50A8\u85CF",outpost:"\u54E8\u7AD9\u8865\u7ED9"};function gp(i,t){if(Fo.has(i)){F.toast("\u7BB1\u5E95\u53EA\u5269\u7070\u5C18 \xB7 \u5DF2\u7ECF\u641C\u522E\u8FC7\u4E86"),En=1;return}let e=Nx(t);Fo.add(i);let n=0;for(let r of e)Gt.add(r.id,r.count)>0&&n++;if(me.pickup(),F.renderHotbar(pe),ln(),hn(),En=1,!fp())return;qn.kicker.textContent="VILLAGE CACHE",qn.title.textContent=Ux[t]||"\u6751\u5E84\u5B9D\u7BB1",qn.sub.textContent=n?"\u7BB1\u5B50\u91CC\u585E\u6EE1\u4E86\u65C5\u4EBA\u7559\u4E0B\u7684\u7269\u8D44\u2014\u2014\u80CC\u5305\u592A\u6EE1\uFF0C\u6709\u51E0\u6837\u53EA\u80FD\u7559\u5728\u539F\u5730\u3002":"\u7BB1\u5B50\u91CC\u585E\u6EE1\u4E86\u65C5\u4EBA\u7559\u4E0B\u7684\u7269\u8D44\uFF0C\u4F60\u5168\u90E8\u6536\u8FDB\u4E86\u80CC\u5305\u3002",qn.body.innerHTML="";let s=document.createElement("div");s.className="village-loot";for(let r of e)s.append(kx(r.id,r.count));qn.body.append(s),qn.foot.textContent="ESC \u5173\u95ED \xB7 \u6BCF\u4E2A\u7BB1\u5B50\u53EA\u80FD\u641C\u522E\u4E00\u6B21"}function Bx(i){let e=Math.abs(Math.floor(i.position.x*31+i.position.z*17))%eu.length;return[0,1,2].map(n=>eu[(e+n*2)%eu.length])}function yp(i){qn.kicker.textContent="VILLAGER TRADE",qn.title.textContent="\u6751\u6C11\u4EA4\u6613",qn.sub.textContent="\u6751\u6C11\u628A\u8D27\u7269\u644A\u5728\u5E03\u4E0A\uFF0C\u7B49\u4F60\u5F00\u53E3\u3002\u7528\u91C7\u96C6\u6765\u7684\u6750\u6599\u6362\u53D6\u7A00\u7F55\u7269\u8D44\u3002",qn.body.innerHTML="";for(let t of Bx(i)){let e=document.createElement("div");e.className="trade-row";let n=document.createElement("span");n.className="trade-arrow",n.textContent="\u203A",e.append(rp(t.pay),n,rp(t.get));let s=document.createElement("button");s.className="btn primary",s.textContent="\u4EA4\u6613",s.disabled=!Gt.has(t.pay.id,t.pay.count),s.addEventListener("click",()=>Ox(t,i)),e.append(s),qn.body.append(e)}qn.foot.textContent="ESC \u5173\u95ED \xB7 \u79FB\u52A8\u7AEF\u53EF\u76F4\u63A5\u70B9\u6309\u4EA4\u6613"}function Ox(i,t){if(!Gt.has(i.pay.id,i.pay.count)){F.toast("\u6750\u6599\u4E0D\u8DB3");return}Gt.remove(i.pay.id,i.pay.count),Gt.add(i.get.id,i.get.count)>0&&F.toast("\u80CC\u5305\u5DF2\u6EE1\uFF0C\u90E8\u5206\u8D27\u7269\u6CA1\u80FD\u5E26\u8D70"),me.craft(),F.toast(`\u4EA4\u6613\u8FBE\u6210 \xB7 ${Te(i.get.id)?.name||"\u7269\u54C1"} \xD7 ${i.get.count}`),F.renderHotbar(pe),ln(),hn(),yp(t)}function _p(i){fp()&&yp(i)}function zx(i){if(tu-=i,tu>0)return;tu=.45;let t=Tn.uniforms.uNight.value,e=null,n=92;for(let r of Ht.structureSites){if(!r.lamps||!r.lamps.length)continue;let o=Math.hypot(r.x-Y.position.x,r.z-Y.position.z);o<n&&(n=o,e=r)}let s=!!e&&t>.18;for(let r=0;r<Kl.length;r++){let o=Kl[r];if(!s||r>=e.lamps.length){o.visible=!1;continue}let a=e.lamps[r],l=.84+Math.sin(An*7.5+r*1.7)*.1+Math.sin(An*19.3+r)*.06;o.visible=!0,o.position.set(a.x,a.y,a.z),o.scale.setScalar(3.1+l*.9),o.material.opacity=Math.min(1,t*1.3)*.58*l*(1-n/150)}}var Zr={root:document.getElementById("raid-banner"),wave:document.getElementById("raid-wave"),count:document.getElementById("raid-count")},zt={active:!1,wave:0,total:3,site:null,nextWave:0,triggerTimer:0,fleeTimer:0,cooldown:0,nightDone:!1},Bo={root:document.getElementById("boss-bar"),fill:document.getElementById("boss-fill"),phase:document.getElementById("boss-phase")};function zo(i){Bo.root?.classList.toggle("hidden",!i)}function Fx(){let i=Ht.dungeon;if(!i)return;if(!ri.active&&!i.cleared&&At==="playing"){let n=Math.hypot(Y.position.x-i.boss.x,Y.position.z-i.boss.z),s=Y.position.y<i.entrance.y-4;if(n<i.boss.r&&s){let r=Ne.spawnBoss({x:i.boss.x,y:i.boss.y,z:i.boss.z});r&&(ri.active=!0,ri.mob=r,zo(!0),Nn=Math.max(Nn,.7),F.toast("\u6C89\u5CA9\u5B88\u671B\u8005\u82CF\u9192 \xB7 \u51FB\u8D25\u5B83\u53D6\u51FA\u738B\u5EA7\u4E0B\u7684\u5B9D\u85CF",4200),me.explosion?.())}}if(!ri.active)return;let t=ri.mob;if(!t||t.dead||!Ne.mobs.includes(t)){ri.active=!1,ri.mob=null,zo(!1);return}let e=Math.hypot(Y.position.x-t.position.x,Y.position.z-t.position.z);zo(e<58),Bo.fill&&(Bo.fill.style.width=`${Math.max(0,t.hp/t.maxHp*100).toFixed(1)}%`),Bo.phase&&(Bo.phase.textContent=t.phase3?"\u72C2\u66B4":t.phase2?"\u7B2C\u4E8C\u9636\u6BB5":"\u7B2C\u4E00\u9636\u6BB5")}function vp(i=44){let t=null,e=i;for(let n of Ht.structureSites){if(n.kind!=="village"&&n.kind!=="igloo"&&n.kind!=="outpost")continue;let s=Math.hypot(n.x-Y.position.x,n.z-Y.position.z);s<e&&(e=s,t=n)}return t}function Hx(i=9){let t=null,e=i;for(let n of Ht.structureSites){if(!n.gate)continue;let s=Math.hypot(Y.position.x-n.gate.x,Y.position.z-n.gate.z);s<e&&Math.abs(Y.position.y-n.gate.y)<7&&(e=s,t=n)}return t}function xp(){let i=Hx(9);if(!i||!i.gate)return!1;let e=i.gate.slots.filter(r=>{let o=ce.getBlock(r.x,r.y,r.z);return o===0||!Se[o]?.solid});if(!e.length)return F.toast("\u6751\u53E3\u8DEF\u969C\u5DF2\u7ECF\u67B6\u597D\u4E86"),!0;if(_e.reduce((r,o)=>r+Gt.count(o),0)<8)return F.toast("\u8BBE\u969C\u9700\u8981 8 \u5757\u6728\u677F"),!0;let s=8;for(let r of _e){if(s<=0)break;let o=Math.min(Gt.count(r),s);o>0&&(Gt.remove(r,o),s-=o)}for(let r of e)ce.setBlock(r.x,r.y,r.z,9),Zn.spawn(r.x,r.y,r.z,11568462,4);return me.place(),F.toast(zt.active?"\u6751\u53E3\u8DEF\u969C\u5DF2\u67B6\u8D77 \xB7 \u6321\u4F4F\u88AD\u51FB\u8005\uFF01":"\u6751\u53E3\u8DEF\u969C\u5DF2\u67B6\u597D"),F.renderHotbar(pe),ln(),hn(),!0}function Vx(){Zr.root?.classList.remove("hidden")}function uu(){Zr.root?.classList.add("hidden")}function Mp(i){Zr.wave&&(Zr.wave.textContent=`\u7B2C ${zt.wave} / ${zt.total} \u6CE2`),Zr.count&&(Zr.count.textContent=`\u5269\u4F59 ${i}`)}function bp(i){zt.wave=i;let t=zt.site,e=2+i,n=t.gate?Math.atan2(t.gate.z-t.z,t.gate.x-t.x):Math.random()*Math.PI*2,s=0,r=0;for(;s<e&&r<e*4;){r++;let o=n+(Math.random()-.5)*.9,a=11+Math.random()*9,l=Math.floor(t.x+Math.cos(o)*a),c=Math.floor(t.z+Math.sin(o)*a),h=ce.getSurfaceY(l,c);if(h<0||h<=Mt)continue;let u=i>=2&&s%4===0?"creeper":s%3===0?"skeleton":"zombie",d=Ne.spawn(u,{x:l+.5,y:h+1.02,z:c+.5});d.raid=!0,d.hp=Math.round(d.hp*1.35),d.maxHp=d.hp,s++}zt.nextWave=6,Mp(s),F.toast(`\u7B2C ${i} \u6CE2 \xB7 ${s} \u540D\u88AD\u51FB\u8005\u903C\u8FD1\u6751\u5E84`,3e3),me.zombie?.()}function Sp(i=vp(48)){return!i||zt.active?!1:(zt.active=!0,zt.wave=1,zt.site=i,zt.fleeTimer=0,zt.nightDone=!0,Ne.panicVillagers(),Vx(),bp(1),F.toast("\u6751\u5E84\u88AD\u51FB \xB7 \u6751\u6C11\u5DF2\u8EB2\u8FDB\u5C4B\uFF0C\u6751\u53E3\u53EF\u6301\u6728\u677F\u53F3\u952E\u8BBE\u969C",4200),!0)}function op(i,t=90){uu(),Ne.clearRaid(),Ne.calmVillagers(),zt.active=!1,zt.site=null,zt.cooldown=t,i&&F.toast(i,3200)}function Gx(){uu(),Ne.calmVillagers(),zt.active=!1,zt.site=null,zt.cooldown=150,Gt.add(T.emerald,8)===0?(F.toast("\u88AD\u51FB\u5DF2\u88AB\u51FB\u9000 \xB7 \u6751\u6C11\u5949\u4E0A 8 \u679A\u7EFF\u5B9D\u77F3",4200),me.chime?.()):F.toast("\u88AD\u51FB\u5DF2\u88AB\u51FB\u9000 \xB7 \u80CC\u5305\u5DF2\u6EE1\uFF0C\u5956\u52B1\u6563\u843D\u5728\u5730",4200),hn()}function Wx(i){if(!(qe<.23||qe>.74)){zt.nightDone=!1,zt.active&&op("\u5929\u4EAE\u4E86\uFF0C\u88AD\u51FB\u8005\u9000\u53BB",60);return}if(zt.active){let e=Ne.mobs.filter(s=>s.raid).length;Mp(e);let n=Math.hypot(Y.position.x-zt.site.x,Y.position.z-zt.site.z);if(zt.fleeTimer=n>70?zt.fleeTimer+i:0,zt.fleeTimer>10){op("\u4F60\u79BB\u5F00\u4E86\u6751\u5E84\uFF0C\u88AD\u51FB\u8005\u6563\u53BB");return}e===0&&(zt.wave>=zt.total?Gx():(zt.nextWave-=i,zt.nextWave<=0&&bp(zt.wave+1)));return}zt.cooldown=Math.max(0,zt.cooldown-i),!(zt.nightDone||zt.cooldown>0)&&(zt.triggerTimer+=i,!(zt.triggerTimer<7)&&(zt.triggerTimer=0,vp(40)&&Math.random()<.4&&Sp()))}function Qs(i){oi=di(i,0,Vi),F.setHealth(oi,Vi)}function js(i){mi=di(i,0,Zs),F.setHunger(mi,Zs)}function du(i){we=i==="creative"?"creative":"survival",F.settings.mode!==we&&F.setMode(we),Es&&Es.setMode(we),Y&&(Y.flying=we==="creative",Y.velocity.y=0,Y.pendingFallDamage=0,Y.fallStart=null),we==="creative"&&js(Zs),At==="playing"&&F.toast(we==="creative"?"\u521B\u9020\u6A21\u5F0F \xB7 \u98DE\u884C / \u65E0\u9650\u65B9\u5757 / \u79D2\u7834":"\u751F\u5B58\u6A21\u5F0F \xB7 \u751F\u547D\u4E0E\u9965\u997F",2600)}function $s(i,t=!1,e=null){if(!(At!=="playing"||we==="creative")&&!(!t&&$l>0)){if($l=.55,Xs=0,Qs(oi-i),F.flashHurt(),me.hurt(),e&&Number.isFinite(e.x)){let n=Y.position.x-e.x,s=Y.position.z-e.z,r=Math.hypot(n,s);r>.001&&(Y.velocity.x+=n/r*4.4,Y.velocity.z+=s/r*4.4),Y.velocity.y=Math.max(Y.velocity.y,2.6),Nn=Math.min(.8,Nn+.32)}oi<=0&&qx()}}function wp(i,t,e,n=3.2){let s=Math.ceil(n),r=Math.floor(i),o=Math.floor(t),a=Math.floor(e);for(let c=-s;c<=s;c++)for(let h=-s;h<=s;h++)for(let u=-s;u<=s;u++){let d=Math.hypot(u,c*1.15,h);if(d>n)continue;let f=r+u,p=o+c,y=a+h;if(p<=2)continue;let g=ce.getBlock(f,p,y);g===0||g===14||g===11||d>n*.8&&Math.random()<.5||ce.setBlock(f,p,y,0)}Zn.spawn(i-.5,t-.5,e-.5,7039586,26),Zn.spawn(i-.5,t,e-.5,3486767,14),me.explosion(),Nn=Math.min(.9,Nn+.75);let l=Math.hypot(Y.position.x-i,Y.position.z-e);if(l<n+2.2){let c=1-Math.min(1,l/(n+2.2));$s(Math.round(8*c+2),!0);let h=7*c,u=(Y.position.x-i)/(l||1),d=(Y.position.z-e)/(l||1);Y.velocity.x+=u*h,Y.velocity.z+=d*h,Y.velocity.y+=3.2*c}}function qx(){At="dead",zt.active&&(uu(),Ne.clearRaid(),zt.active=!1,zt.site=null,zt.cooldown=90),re.keys.clear(),re.mouseLeft=!1,re.mouseRight=!1;try{document.exitPointerLock?.()}catch{}an&&(an.visible=!1),pn&&(pn.visible=!1),F.showHUD(!1),F.showDeath(),eo()}function Xx(){if(window.confirm("\u786E\u5B9A\u6E05\u7A7A\u5F53\u524D\u5B58\u6863\u5E76\u91CD\u65B0\u751F\u6210\u4E16\u754C\uFF1F")){up=!0;try{localStorage.removeItem(lu)}catch{}window.location.reload()}}function Yx(){if(!Nt)return;let i=ve(Nt.id);Gt.add(i,1)===0?(me.pickup(),F.toast(`\u5DF2\u53D6\u5F97 ${Se[Nt.id].name}`),F.renderHotbar(pe),ln(),hn()):F.toast("\u80CC\u5305\u5DF2\u6EE1")}var $x=[{input:ve(5),output:ve(30),name:"\u73BB\u7483"},{input:ve(21),output:T.brick,name:"\u7EA2\u7816"},{input:ve(3),output:ve(84),name:"\u5E73\u6ED1\u77F3\u5934"},{input:ve(90),output:ve(2),name:"\u6CE5\u571F"},{input:ve(89),output:ve(13),name:"\u51B0"},{input:ve(25),output:T.dyeGreen,name:"\u7EFF\u8272\u67D3\u6599"},{input:T.porkchop,output:T.cookedPorkchop,name:"\u719F\u732A\u6392"},{input:T.beef,output:T.steak,name:"\u725B\u6392"},{input:T.chicken,output:T.cookedChicken,name:"\u719F\u9E21\u8089"},{input:T.rabbit,output:T.cookedRabbit,name:"\u719F\u5154\u8089"},{input:T.mutton,output:T.cookedMutton,name:"\u719F\u7F8A\u8089"},{input:ve(16),output:T.ironIngot,name:"\u94C1\u952D"},{input:ve(17),output:T.goldIngot,name:"\u91D1\u952D"}];function Kx(){if(!Gt.has(T.coal,1)){F.toast("\u7194\u7089\u9700\u8981\u7164\u70AD\u4F5C\u4E3A\u71C3\u6599");return}for(let i of $x){if(!Gt.has(i.input,1))continue;if(Gt.remove(i.input,1),Gt.remove(T.coal,1),Gt.add(i.output,1)>0){Gt.add(i.input,1),Gt.add(T.coal,1),F.toast("\u80CC\u5305\u5DF2\u6EE1\uFF0C\u65E0\u6CD5\u7194\u70BC");return}me.craft(),F.toast(`\u7194\u70BC\u5B8C\u6210 \xB7 ${i.name}`),F.renderHotbar(pe),ln(),hn();return}F.toast("\u7194\u7089\u9700\u8981 \u6C99\u5B50 / \u9ECF\u571F / \u77F3\u5934 / \u4ED9\u4EBA\u638C / \u77FF\u77F3 / \u751F\u8089")}function Ep(i){if(!(qe<.23||qe>.79)){F.toast("\u53EA\u80FD\u5728\u591C\u665A\u7761\u89C9");return}Ke={x:i.x+.5,y:i.y+1.02,z:i.z+.5},F.toast("\u6B63\u5728\u5165\u7761\u2026",1200),F.fadeOut(()=>{qe=.27,_i=!0,Qs(Vi),we==="survival"&&js(Zs),setTimeout(()=>F.fadeIn(),380),F.toast("\u4E00\u89C9\u7761\u5230\u5929\u4EAE \xB7 \u91CD\u751F\u70B9\u5DF2\u8BBE\u4E3A\u5E8A\u8FB9",2800),hn()})}function fu(){At="playing",F.hideStart(),F.hidePause(),F.hideDeath(),F.showHUD(!0),F.fadeIn(),re.keys.clear(),Ss&&(Y.setPosition(Ss.x,Ss.y,Ss.z),Y.yaw=Ss.yaw??Js,Y.pitch=Ss.pitch??.02,Ss=null),ln(),Qs(oi),jt.fov=F.settings.fov,jt.updateProjectionMatrix(),Oo=12,F.toast("E \u80CC\u5305 \xB7 \u5DE6\u952E\u6316\u6398 / \u653B\u51FB \xB7 \u53F3\u952E\u653E\u7F6E / \u4F7F\u7528 \xB7 F \u98DE\u884C",3600)}function Tp(){fu(),to()}function Zx(){fu(),to()}function Ap(){At==="playing"&&(At="paused",F.showPause(),F.showHUD(!1),re.keys.clear(),re.mouseLeft=!1,re.mouseRight=!1,an&&(an.visible=!1),pn&&(pn.visible=!1),eo(),F.setTimeLabel(qe),F.syncRange(F.el.time,qe,F.el.valTime,i=>F.timeText(i)),F.syncRange(F.el.time2,qe,F.el.valTime2,i=>F.timeText(i)),F.settings.distance!==F.el.distance.value&&F.syncAll())}function Jx(){Y.setPosition(Ke.x,Ke.y,Ke.z),Y.velocity.set(0,0,0),Y.yaw=Js,Y.pitch=.02,Y.flying=!1,Y.pendingFallDamage=0,Y.fallStart=null,Qs(Vi),js(Zs),we==="creative"&&(Y.flying=!0),F.hideDeath(),ln(),At==="dead"&&(At="playing",F.showHUD(!0),to()),F.toast("\u5DF2\u8FD4\u56DE\u51FA\u751F\u70B9 \xB7 \u751F\u547D\u5DF2\u6062\u590D")}function Rp(i,t=!1){kn=pi[i];let e=window.devicePixelRatio||1,n=Math.min(e,kn.maxPixelRatio);nn.setPixelRatio(n),nn.setSize(window.innerWidth,window.innerHeight,!1),yi.setSize(window.innerWidth,window.innerHeight,n),yi.setQuality(kn),en.uPixelScale.value=n,Me&&(Me.shadow.mapSize.set(kn.shadowMap,kn.shadowMap),Me.shadow.map&&(Me.shadow.map.dispose(),Me.shadow.map=null)),_i=!0,Pi&&(Pi.enabled=!!kn.reflections,Pi.setSize(window.innerWidth,window.innerHeight,n),Vo.water.uniforms.uReflectStrength.value=kn.reflections?1:0),F.el.statsQuality.textContent=kn.name,t||F.toast(`\u753B\u8D28\u9884\u8BBE \xB7 ${kn.name}`,1600)}function Cp(){let i=window.innerWidth,t=window.innerHeight;jt.aspect=i/t,jt.updateProjectionMatrix(),nn.setSize(i,t,!1),yi.setSize(i,t,nn.getPixelRatio()),Pi&&Pi.setSize(i,t,nn.getPixelRatio());let e=di(jt.aspect/1.55,.5,1);jr.scale.setScalar(e)}function Qx(){let i=Math.floor(Ie.x),t=Math.floor(Ie.z),e=null;for(let n=0;n<=10&&!e;n++)for(let s=-n;s<=n;s++){for(let r=-n;r<=n;r++){if(Math.max(Math.abs(r),Math.abs(s))!==n)continue;let o=i+r,a=t+s,l=Ht.heightAt(o,a);if(l<Mt)continue;let c=ce.getBlock(o,l+1,a),h=ce.getBlock(o,l+2,a);if(Se[c]?.solid||Se[h]?.solid)continue;let d=!1;for(let f=-4;f<=4&&!d;f++)for(let p=-4;p<=4&&!d;p++)for(let y=1;y<=7;y++){let g=ce.getBlock(o+f,l+y,a+p);if(g===8||g===10||g===26||g===27||g===28||g===29){d=!0;break}}if(!d){e={x:o+.5,y:l+1.02,z:a+.5};break}}if(e)break}Ke=e||{x:Ie.x,y:Ht.heightAt(i,t)+1.02,z:Ie.z},Y.setPosition(Ke.x,Ke.y,Ke.z),Y.yaw=Js,Qr.points.position.set(Ke.x,Ke.y,Ke.z),_i=!0}function No(i){let t=At==="playing"&&Y&&Y.position.x>=Kn,e=(qe-.25)*Math.PI*2;bs.set(Math.cos(e)*.92,Math.sin(e),Math.cos(e)*.38).normalize(),jh.copy(bs).negate(),tn=Ci.update(i,jt,Ht,{cloudsOn:F.settings.clouds,night:Tn.uniforms.uNight.value,playing:At==="playing"}),ip&&(ip.style.opacity=String(tn.flash*.14)),Math.abs(tn.dark-np)>.08&&(np=tn.dark,_i=!0),me&&me.setRain(At==="playing"?tn.wet*(tn.kind==="snow"?.35:1):0);let n=Tn.update({sunDir:bs,moonDir:jh,time:An,cloudCover:F.settings.clouds?tn.cloud:0,cameraY:jt.position.y,flash:tn.flash,overcast:tn.dark}),s=bs.y,r=n.nightF,o=s<.015,a=o?jh:bs,l=At==="playing"?Y.position:Ke;Me.target.position.set(Math.round(l.x),Math.round(l.y),Math.round(l.z)),Me.position.copy(Me.target.position).addScaledVector(a,120),Me.target.updateMatrixWorld(),o?(Me.color.setRGB(.46,.62,1),Me.intensity=.6*di(-s*4+.4,.2,1)):(Me.color.copy(n.sunColor),Me.intensity=2.6*di((s+.05)/.3,.1,1));let c=tn.dark;Me.intensity*=1-c*.74,Me.intensity+=tn.flash*.6,os.color.copy(n.horizon),os.groundColor.setRGB(.26,.2,.14),os.intensity=(.19+n.dayF*.24)*(1-c*.32)+tn.flash*.7,Ys.intensity=.048+n.dayF*.032+tn.flash*.22,t?(Me.color.setRGB(1,.42,.2),Me.intensity=.55,os.color.setRGB(.52,.16,.1),os.groundColor.setRGB(.24,.07,.04),os.intensity=.55,Ys.color.setRGB(.55,.2,.12),Ys.intensity=.3):Ys.color.setHex(10466512);let u=ce.getBlock(Math.floor(jt.position.x),Math.floor(jt.position.y),Math.floor(jt.position.z))===on?1:0;ko+=(u-ko)*Math.min(1,i*5);let d=n.horizon;ko>.01?(xe.fog.color.setRGB(.01,.075,.095),xe.fog.density=.0036+ko*.046):(xe.fog.color.copy(d).multiplyScalar(.82-c*.12).lerp(Px,c*.55),tn.dust>0&&xe.fog.color.lerp(Lx,tn.dust*.8),xe.fog.color.r+=tn.flash*.16,xe.fog.color.g+=tn.flash*.18,xe.fog.color.b+=tn.flash*.2,xe.fog.density=.0022+tn.fog),yi.setUnderwater(ko),Tn.mesh.visible=!t,t&&(xe.fog.color.setRGB(.24,.075,.045),xe.fog.density=.012),en.uSunDir.value.copy(bs),en.uSunColor.value.copy(n.sunColor),en.uSkyTop.value.copy(n.zenith),en.uSkyHorizon.value.copy(n.horizon),en.uFogColor.value.copy(xe.fog.color),en.uFogDensity.value=xe.fog.density,en.uNight.value=r,en.uCamPos.value.copy(jt.position),en.uTime.value=An;let p=Cx.copy(jt.position).addScaledVector(bs,600).clone().project(jt);jt.getWorldDirection(Fi);let y=di(Fi.dot(bs),0,1),g=s>-.03&&p.z<1?Math.pow(y,3)*(1-c*.9):0;yi.setSun(p.x*.5+.5,p.y*.5+.5,g,n.sunColor),yi.setAtmosphere({night:n.nightF,dusk:n.duskF,shafts:kn.shafts??1}),kn.envRefresh&&_i&&At!=="loading"&&An-Zf>.4&&(xe.environment=Tn.refreshEnvironment(nn),Zf=An,_i=!1)}function ap(i){tp+=i*.055;let t=Js+Math.sin(tp)*.55,e=-Math.sin(t),n=-Math.cos(t),s=Ke.x-e*15.5,r=Ke.z-n*15.5,o=Ht.heightAt(Math.round(s),Math.round(r)),a=Math.max(Ke.y+6.2,o+3.2);jt.position.set(s,a,r),jt.lookAt(Ke.x+e*9,Ke.y+2,Ke.z+n*9),jt.fov=F.settings.fov+2,jt.updateProjectionMatrix()}function jx(i){let t=Math.hypot(Y.velocity.x,Y.velocity.z),e=Y.onGround?Math.min(t/6,1):0;Y.bob=Math.sin(Y.walkDistance*2.3)*.045*e;let n=Math.cos(Y.walkDistance*1.15)*.016*e;if(Y.eyePosition(Ri),jt.position.copy(Ri),ep.set(Math.cos(Y.yaw),0,-Math.sin(Y.yaw)),jt.position.addScaledVector(ep,n),jt.position.y+=Y.bob,Y.landImpact&&(jt.position.y-=Y.landImpact*.16),Nn>.001){let o=Nn*Nn;jt.position.x+=Math.sin(An*61)*o*.16,jt.position.y+=Math.sin(An*47+1.7)*o*.2,jt.position.z+=Math.cos(An*53+.6)*o*.16}jt.rotation.set(Y.pitch,Y.yaw,Math.sin(An*37)*Nn*.012);let s=(re.down("ShiftLeft")||re.down("ShiftRight"))&&t>3.2&&!Y.flying,r=F.settings.fov+(s?4.5:0)+(Y.flying?2:0);jt.fov+=(r-jt.fov)*Math.min(1,i*7),jt.updateProjectionMatrix()}function lp(i){let t=At==="playing"&&F.settings.hand;if(an&&(an.visible=t),pn&&(pn.visible=t&&!!as.map&&!an),!t)return;En=Math.max(0,En-i*4.2);let e=Math.sin(En*Math.PI),n=Math.hypot(Y.velocity.x,Y.velocity.z),s=Y.onGround?Math.min(n/6,1):0,r=Math.sin(Y.walkDistance*2.3);an&&(an.position.set(.58+r*.01*s,-.46+Math.abs(r)*.015*s-e*.13,-.82+e*.06),an.rotation.set(.14+e*.85,-.72+r*.04*s,.12-e*.22)),pn&&pn.visible&&(pn.position.set(.55+r*.01*s-e*.05,-.46+Math.abs(r)*.014*s-e*.14,-.8+e*.08),pn.rotation.set(.08+e*.55,-.35+r*.03*s,.05-e*.2))}var t2=new Set(["stone","cobblestone","coal_ore","iron_ore","gold_ore","mossy_cobblestone","stone_bricks","glowstone","furnace","obsidian","ice","clay","bedrock","bricks","polished_stone","lantern","mossy_bricks","diamond_ore","deepslate","cobbled_deepslate","deepslate_bricks","polished_deepslate","gold_block","iron_block","coal_block","emerald_ore","emerald_block","lapis_ore","lapis_block","terracotta","granite","polished_granite","andesite","polished_andesite","diorite","polished_diorite","smooth_stone"]),e2=new Set(["oak_log","birch_log","spruce_log","cherry_log","oak_planks","birch_planks","spruce_planks","cherry_planks","crafting_table","chest","oak_leaves","birch_leaves","spruce_leaves","cherry_leaves","bookshelf","pumpkin","carved_pumpkin","hay_block"]),n2=new Set(["dirt","grass","sand","gravel","snow","clay","sandstone","moss_block"]);function i2(i,t){if(!i||!i.tool)return 1;let e=t.key;return i.tool==="pickaxe"&&t2.has(e)||i.tool==="axe"&&e2.has(e)||i.tool==="shovel"&&n2.has(e)?i.speed:i.tool==="sword"&&(e.includes("leaves")||e==="tall_grass"||e.includes("flower"))?i.speed*.7:1}function s2(i){return we==="creative"?1e3:i&&i.tool?i.damage:1}function r2(){if(we==="creative")return;let i=Gt.get(pe),t=i?Te(i.id):null;!t||!t.maxDur||i.dur==null||(i.dur-=1,i.dur<=0&&(Gt.set(pe,null),F.toast(`${t.name} \u5DF2\u635F\u574F`)))}function o2(i){return i===1?ve(2):i===3?ve(4):i===15?T.coal:i===48?T.diamond:i===51?ve(52):i===58?T.emerald:i===60?T.lapis:i===72?T.stick:i===16||i===17?ve(i):i===10||i===27||i===29||i===46?null:ve(i)}function a2(){let i=[];for(let e=0;e<36;e++){let n=Gt.get(e);n&&(i.push(n),Gt.set(e,null))}let t=[];for(let e of i){let n=Te(e.id);if(!n||n.max<=1){t.push(e);continue}let s=e.count;for(let r of t){if(r.id!==e.id||r.count>=n.max)continue;let o=Math.min(n.max-r.count,s);if(r.count+=o,s-=o,s<=0)break}for(;s>0;){let r=Math.min(n.max,s);t.push(se(e.id,r,e.dur)),s-=r}}t.sort((e,n)=>{let s=Te(e.id),r=Te(n.id),o=s?.tool?0:s?.isBlock?1:2,a=r?.tool?0:r?.isBlock?1:2;return o-a||e.id-n.id});for(let e=0;e<t.length&&e<36;e++)Gt.set(e,t[e]);F.renderHotbar(pe),ln(),me.craft(),F.toast("\u7BB1\u5B50 \xB7 \u80CC\u5305\u5DF2\u6574\u7406"),hn()}function cp(i,t,e){if(ce.setBlock(i.x,i.y,i.z,0),Zn.spawn(i.x,i.y,i.z,t.particle||8952234,18),me.breakBlock(),e){let n=o2(i.id);n!=null&&(Gt.add(n,1)===0?me.pickup():F.toast("\u80CC\u5305\u5DF2\u6EE1\uFF0C\u6389\u843D\u7269\u6D88\u5931\u4E86")),r2()}F.renderHotbar(pe),ln(),hn(),En=1}function Jr(i){i&&(Y.setPosition(i.x,i.y,i.z),Y.velocity.set(0,0,0),Y.flying=!1,_i=!0,hn())}function Pp(){let i=Ht.portal;if(!i){F.toast("\u4F20\u9001\u95E8\u5C1A\u672A\u6210\u5F62");return}if(Y.position.x>=Kn){Jr(i.returnPoint),F.toast("\u7A7F\u8FC7\u7194\u754C\u4E4B\u95E8 \xB7 \u8FD4\u56DE\u4E3B\u4E16\u754C",2800);return}if(!Ks){if(!Gt.has(T.abyssKey,1)){F.toast("\u4F20\u9001\u95E8\u88AB\u9ED1\u8272\u5C01\u5370\u9501\u4F4F \xB7 \u51FB\u8D25\u6C89\u5CA9\u5B88\u671B\u8005\u53D6\u5F97\u7194\u754C\u4E4B\u94A5",3800);return}we!=="creative"&&Gt.remove(T.abyssKey,1),Ks=!0,F.renderHotbar(pe),ln(),F.toast("\u7194\u754C\u4E4B\u94A5\u5D4C\u5165\u5C01\u5370 \xB7 \u7194\u754C\u5F00\u542F\u4E86",3200),me.chime?.()}Jr(i.arrival),F.toast("\u5DF2\u8FDB\u5165\u7194\u754C \xB7 \u6CBF\u9ED1\u77F3\u5927\u9053\u524D\u5F80\u7194\u5FC3\u5821\u5792",3200)}function Lp(){let i=Ht.citadel;if(!i)return;if(i.conquered){F.toast("\u7194\u5FC3\u5DF2\u88AB\u53D6\u8D70");return}if(Gt.add(T.abyssCore,1)>0){F.toast("\u80CC\u5305\u5DF2\u6EE1 \xB7 \u65E0\u6CD5\u53D6\u4E0B\u7194\u5FC3");return}i.conquered=!0,ce.setBlock(Math.floor(i.x),Math.floor(i.y),Math.floor(i.z),0),Zn.spawn(i.x,i.y,i.z,16756810,26),F.toast("\u7194\u5FC3\u5DF2\u53D6\u51FA \xB7 \u7194\u754C\u5821\u5792\u88AB\u653B\u514B",4200),F.renderHotbar(pe),me.chime?.(),hn()}function l2(i){if(Vl=Math.max(0,Vl-i),Le&&Le.riding){Hi.visible=!1,F.setTargetLabel(null),Nt=null,ql="",re.mouseRight&&!Uo&&Le.dismount(Y),Kf=re.mouseLeft,Uo=re.mouseRight;return}if(Y.eyePosition(Ri),Y.forwardVector(Fi),Nt=zf(ce,Ri,Fi,6.4),Nt){Hi.visible=!0,Hi.position.set(Nt.x+.5,Nt.y+.5,Nt.z+.5);let r=`${Nt.x},${Nt.y},${Nt.z}`;r!==ql&&(ql=r,F.setTargetLabel(Se[Nt.id]?.name||"\u65B9\u5757"))}else Hi.visible=!1,ql="",F.setTargetLabel(null);let t=Gt.get(pe),e=t?Te(t.id):null;Gl=Math.max(0,Gl-i);let n=!1,s=!Y.onGround&&Y.velocity.y<-1.1;if(re.mouseLeft)if(Gl<=0){let r=Math.round(s2(e)*(s?1.5:1)),o=Ne.tryHit(Ri,Fi,4.4,r,Nt?Nt.distance:null);o&&(Gl=.52,En=1,n=!0,qs="",rs=0,F.setBreak(0,!1),F.hitMark(),me.hit(),s&&Zn.spawn(o.position.x-.5,o.position.y+o.def.height*.5,o.position.z-.5,16769162,8))}else Ne.hasMobInFront(Ri,Fi,4.4,Nt?Nt.distance:null)&&(n=!0);if(re.mouseLeft&&Nt&&!n){let r=Se[Nt.id];if(we==="creative")Vl<=0&&(cp(Nt,r,!1),Vl=.12),qs="",rs=0,F.setBreak(0,!1);else{let o=`${Nt.x},${Nt.y},${Nt.z}`;qs!==o&&(qs=o,rs=0);let a=Math.max(.06,Math.min(r.hardness??.7,2.4));rs+=i/a*1.35*i2(e,r),F.setBreak(Math.min(1,rs),!0),rs>=1&&((r.hardness??1)<900&&cp(Nt,r,!0),rs=0,qs="")}}else qs&&(qs="",rs=0),F.setBreak(0,!1);if(Kf=re.mouseLeft,re.mouseRight&&!Uo){let r=Le?Le.findNear(Ri,Fi,4.6):null,o=Ne.findHit(Ri,Fi,4.5,Nt?Nt.distance:null);if(r)Le.mount(r,Y),En=1;else if(o&&o.type==="villager")_p(o),En=1;else if(e?.block&&_e.includes(e.block)&&xp())En=1;else if(e?.id===T.boat){let a=Nt?Nt.x+.5:Ri.x+Fi.x*6,l=Nt?Nt.z+.5:Ri.z+Fi.z*6,c=Nt?Nt.y+22:Ri.y+4,h=Le?Le.waterSurfaceAt(a,l,c):null;h!=null?(Le.spawnBoat(a,l,h),we!=="creative"&&Gt.removeAt(pe,1),F.renderHotbar(pe),ln(),me.place(),En=1,F.toast("\u6A61\u6728\u8239\u5DF2\u4E0B\u6C34 \xB7 \u53F3\u952E\u767B\u8239",2600),hn()):F.toast("\u8239\u53EA\u80FD\u653E\u5728\u6C34\u9762\u4E0A")}else if(e?.id===T.minecart)Nt&&Nt.id===92?(Le.spawnCart(Nt.x+.5,Nt.z+.5,Nt.y),we!=="creative"&&Gt.removeAt(pe,1),F.renderHotbar(pe),ln(),me.place(),En=1,F.toast("\u77FF\u8F66\u5DF2\u653E\u4E0A\u94C1\u8F68 \xB7 \u53F3\u952E\u4E58\u5750",2600),hn()):F.toast("\u77FF\u8F66\u9700\u8981\u653E\u5728\u94C1\u8F68\u4E0A");else if(e?.food)we==="creative"?F.toast("\u521B\u9020\u6A21\u5F0F\u65E0\u9700\u8FDB\u98DF"):mi>=Zs?F.toast("\u5E76\u4E0D\u89C9\u5F97\u997F"):(js(mi+e.food),Gt.removeAt(pe,1),me.eat(),En=1,Xs=0,F.toast(`\u98DF\u7528 ${e.name} \xB7 \u9965\u997F +${e.food}`),F.renderHotbar(pe),ln(),hn());else if(Nt){let a=Se[Nt.id];if(a.interactive==="crafting")hu(),F.toast("\u5DE5\u4F5C\u53F0 \xB7 3\xD73 \u5408\u6210\u5DF2\u6253\u5F00");else if(a.interactive==="furnace")Kx(),En=1;else if(a.interactive==="chest"){let l=`${Nt.x},${Nt.y},${Nt.z}`,c=Ht.lootChests.get(l);c?gp(l,c):a2()}else if(a.interactive==="bed")Ep(Nt);else if(a.interactive==="portal")Pp(),En=1;else if(a.interactive==="core")Lp(),En=1;else if(e?.isBlock){let l=Nt.x+Nt.normal[0],c=Nt.y+Nt.normal[1],h=Nt.z+Nt.normal[2],u=ce.getBlock(l,c,h);(u===0||u===on||!Se[u]?.solid)&&!Y.intersectsBlock(l,c,h)&&(ce.setBlock(l,c,h,e.block),Zn.spawn(l,c,h,Se[e.block].particle||8952234,6),we!=="creative"&&Gt.removeAt(pe,1),me.place(),En=1,F.renderHotbar(pe),ln(),hn())}}}Uo=re.mouseRight}function c2(i){if(Zh-=i,Zh>0)return;Zh=.55;let t=Math.floor(Y.position.x),e=Math.floor(Y.position.y),n=Math.floor(Y.position.z),s=[],r=10;for(let o=-6;o<=6;o++)for(let a=-r;a<=r;a++)for(let l=-r;l<=r;l++){let c=ce.getBlock(t+l,e+o,n+a);if(!Se[c]?.light)continue;let h=l*l+o*o+a*a;s.push({x:t+l+.5,y:e+o+.62,z:n+a+.5,d:h,id:c})}s.sort((o,a)=>o.d-a.d);for(let o=0;o<su.length;o++){let a=su[o],l=s[o];if(l){a.position.set(l.x,l.y,l.z),a.color.setHex(l.id===20?16764794:l.id===43?16769716:16756838);let c=.92+Math.sin(An*9.3+o*2.1)*.05+Math.sin(An*23.7+o)*.03;a.intensity=5.5*c,a.visible=!0}else a.intensity=0,a.visible=!1}}function h2(){return{v:2,dayTime:qe,selected:pe,health:oi,hunger:mi,mode:we,spawnPoint:Ke,player:{x:Y.position.x,y:Y.position.y,z:Y.position.z,yaw:Y.yaw,pitch:Y.pitch},inventory:Gt.slots,lootOpened:[...Fo],dimension:{unlocked:Ks,citadel:!!Ht.citadel?.conquered},edits:[...ce.edits.entries()]}}function eo(){if(!(up||!F.settings.save))try{localStorage.setItem(lu,JSON.stringify(h2())),Kh=!1}catch{Kh||(Kh=!0,F?.toast("\u5B58\u6863\u5931\u8D25\uFF1A\u672C\u5730\u5B58\u50A8\u7A7A\u95F4\u5DF2\u6EE1",5e3))}}function hn(){Oo=2.5}function u2(){if(!F.settings.save)return;let i=null;try{i=JSON.parse(localStorage.getItem(lu)||"null")}catch{return}if(!i||i.v!==2)return;if(Array.isArray(i.inventory)&&i.inventory.forEach((e,n)=>{let s=e?Te(e.id):null;if(!s||n>=36)return;let r={id:e.id,count:Math.max(1,Math.min(Number(e.count)||1,s.max))};if(s.maxDur){let o=Number(e.dur);r.dur=Number.isFinite(o)?Math.max(1,Math.min(o,s.maxDur)):s.maxDur}Gt.set(n,r)}),Array.isArray(i.lootOpened))for(let e of i.lootOpened)typeof e=="string"&&Fo.add(e);i.dimension&&(Ks=!!i.dimension.unlocked,Ht.citadel&&(Ht.citadel.conquered=!!i.dimension.citadel)),ce.loadEdits(i.edits),typeof i.dayTime=="number"&&Number.isFinite(i.dayTime)&&(qe=Math.min(1,Math.max(0,i.dayTime))),typeof i.health=="number"&&Number.isFinite(i.health)&&Qs(i.health>0?i.health:Vi),typeof i.hunger=="number"&&Number.isFinite(i.hunger)&&js(i.hunger),(i.mode==="creative"||i.mode==="survival")&&du(i.mode);let t=i.spawnPoint;if(t&&Number.isFinite(t.x)&&Number.isFinite(t.y)&&Number.isFinite(t.z)&&(Ke={x:t.x,y:t.y,z:t.z}),typeof i.selected=="number"&&(pe=(i.selected%9+9)%9),i.player){let e=i.player.x-Ie.x,n=i.player.z-Ie.z;(Math.hypot(e,n)<56||i.player.x>=Kn)&&(Ss=i.player)}F.renderHotbar(pe),F.setHealth(oi,Vi)}function d2(i,t){let e=performance.now();if(Qh+=(1e3/Math.max(1,t)-Qh)*.08,e-Jf<240)return;Jf=e;let n=Ht.biomeLabelAt(Y.position.x,Y.position.z);F.updateStats({fps:Math.round(Math.min(Qh,240)),x:Math.floor(Y.position.x),y:Math.floor(Y.position.y),z:Math.floor(Y.position.z),biome:n,weather:tn.label,chunks:ce.stats.meshed}),e-Qf>1e3&&(F.setTimeLabel(qe),Qf=e);let s=document.getElementById("stat-season");s&&(s.textContent=si.label)}var f2={village:"\u6751\u5E84",igloo:"\u96EA\u5C4B",outpost:"\u6C99\u6F20\u54E8\u7AD9",ruin:"\u9057\u8FF9",tower:"\u77AD\u671B\u5854",well:"\u53E4\u4E95",megalith:"\u5DE8\u77F3\u9635",arch:"\u77F3\u62F1\u95E8",ice:"\u51B0\u5C16\u67F1",log:"\u5012\u6728"},hp=new Set,nu=0,iu=0;function p2(i){if(nu-=i,nu>0)return;nu=1.6;let t=null;for(let e of Ht.structureSites){let n=`${e.kind}:${Math.round(e.x/4)},${Math.round(e.z/4)}`,s=Math.hypot(e.x-Y.position.x,e.z-Y.position.z);s<46&&(e.kind==="village"||e.kind==="igloo"||e.kind==="outpost")&&Ne.ensureVillagers(e,e.kind==="village"?3:2),!hp.has(n)&&(s>34||(hp.add(n),(!t||s<t.d)&&(t={site:e,d:s})))}if(t){let e=f2[t.site.kind]||"\u9057\u8FF9";F.toast(`\u53D1\u73B0 ${e} \xB7 \u8DDD\u79BB ${Math.round(t.d)} \u7C73`,2600),me.chime?.()}}function m2(i){if(iu-=i,iu>0)return;iu=1.1;let t=Ht.biomeKeyAt(Math.floor(Y.position.x),Math.floor(Y.position.z)),e=Qr.material.uniforms;t==="desert"||t==="badlands"?e.uDayColor.value.setRGB(1,.8,.52):t==="snow"||t==="mountain"?e.uDayColor.value.setRGB(.8,.9,1):t==="cherry"?e.uDayColor.value.setRGB(1,.76,.86):t==="forest"?e.uDayColor.value.setRGB(.76,1,.68):t==="ocean"||t==="river"?e.uDayColor.value.setRGB(.72,.92,1):e.uDayColor.value.setRGB(1,.92,.75),e.uDayColor.value.lerp(si.tint,.2)}function Ip(i){requestAnimationFrame(Ip),dp++;let t=i-jf,e=Math.min(.05,Math.max(.001,t/1e3));if(jf=i,An+=e,At!=="paused"&&F.settings.cycle&&(qe=(qe+e/600)%1),At==="playing"&&si.update(e,!0)&&F.toast(`\u5B63\u8282\u66F4\u66FF \xB7 ${si.label} \u2014 ${si.hint}`,4200),At==="loading"){ce.update(Ie.x,Ie.z,30);let n=ce.loadingProgress(F.settings.distance,Ie.x,Ie.z);F.setLoading(n,n<.35?"\u6B63\u5728\u96D5\u523B\u5927\u5730\u2026":n<.75?"\u6B63\u5728\u7F16\u7EC7\u5149\u5F71\u4E0E\u68EE\u6797\u2026":"\u6B63\u5728\u6821\u51C6\u5927\u6C14\u6563\u5C04\u2026"),ap(e),No(e),n>=.999&&(Qx(),At="menu",F.finishLoading(),setTimeout(()=>{At==="menu"&&F.showStart()},900))}else if(At==="menu")ce.update(Ke.x,Ke.z,4),ap(e),No(e),Qr.update(An,Tn.uniforms.uNight.value,nn.getPixelRatio()),F.update(e);else if(At==="paused")No(e),F.update(e);else if(At==="inventory"||At==="dead"||At==="dialog")No(e),lp(e),F.update(e);else{if(Le&&Le.riding)Le.update(e,Y,re);else{if(Y.update(e,re,{canSprint:we==="creative"||mi>6}),Y.pendingFallDamage>.5){let s=Y.pendingFallDamage;Y.pendingFallDamage=0,we==="survival"&&$s(s,!0)}Le&&Le.update(e,Y,re)}if($l=Math.max(0,$l-e),Nn=Math.max(0,Nn-e*2.4),we==="survival"){let s=re.down("ShiftLeft")||re.down("ShiftRight");$h+=e*(s?2.2:1),$h>32&&($h=0,mi>0&&js(mi-1)),mi<=0?(Hl+=e,Hl>4&&(Hl=0,$s(1,!0))):Hl=0,oi<Vi&&mi>=18?(Xs+=e,Xs>7&&(Xs=0,Qs(oi+1))):oi>=Vi&&(Xs=0)}else Xs=0;let n=ce.getBlock(Math.floor(Y.position.x),Math.floor(Y.position.y+El),Math.floor(Y.position.z))===on;if(we==="survival"?n?(ws=Math.max(0,ws-e*20),ws<=0&&(Wl+=e,Wl>1.1&&(Wl=0,$s(2,!0)))):(ws=Math.min(Jh,ws+e*48),Wl=0):ws=Jh,F.setAir(ws,Jh),we==="survival"){let s=Math.floor(Y.position.x),r=Math.floor(Y.position.y),o=Math.floor(Y.position.z);ce.getBlock(s,r,o)===99||ce.getBlock(s,r+1,o)===99||ce.getBlock(s,r-1,o)===99?(Do+=e,Do>=.6&&(Do=0,$s(1,!0))):Do=0}else Do=0;jx(e),l2(e),ce.update(Y.position.x,Y.position.z,6),No(e),lp(e),Ne.update(e,Y.position,qe,At==="playing"),Fx(),zx(e),Wx(e),c2(e),au.update(e,Y,Ne,Y.yaw,Ht.biomeLabelAt(Y.position.x,Y.position.z)),p2(e),m2(e),Y.onGround&&Math.hypot(Y.velocity.x,Y.velocity.z)>1.2&&me.step(),Zn.update(e),Qr.points.position.set(Y.position.x,Y.position.y,Y.position.z),Qr.update(An,Tn.uniforms.uNight.value,nn.getPixelRatio()),d2(e,t),F.update(e),Oo-=e,Oo<=0&&(Oo=20,F.settings.save&&eo())}Yl&&Yl.update(An,e,Tn?Tn.uniforms.uNight.value:0),Tn&&Tn.mesh.position.copy(jt.position),en.uTime.value=An,yi&&(yi.setWet(At==="playing"?tn.wet*(tn.kind==="snow"?.5:1):0),yi.setDanger(At==="playing"?di((7-oi)/7,0,1):0)),At!=="loading"&&(Pi&&Pi.render(nn,xe,jt,Vo.water),yi.render(e))}F.setLoading(0,"\u6B63\u5728\u96D5\u523B\u5927\u5730\u2026");requestAnimationFrame(Ip);window.__voxel={get state(){return At},get player(){return Y},get world(){return ce},get terrain(){return Ht},get structures(){return Ht.structureSites},get camera(){return jt},get sunLight(){return Me},get renderer(){return nn},get scene(){return xe},get sky(){return Tn},get hemi(){return os},get ambient(){return Ys},get inventory(){return Gt},get inventoryUI(){return Es},get mobs(){return Ne},get ui(){return F},get input(){return re},get health(){return oi},get hunger(){return mi},get air(){return ws},get landmarks(){return Yl},get reflection(){return Pi},get dayTime(){return qe},get selected(){return pe},get target(){return Nt},get lootChests(){return Ht.lootChests},get openedLoot(){return[...Fo]},lootAt:(i,t,e)=>gp(`${i},${t},${e}`,Ht.lootChests.get(`${i},${t},${e}`)||"common"),get villagerCount(){return Ne.mobs.filter(i=>i.type==="villager").length},get villagersInfo(){return Ne.mobs.filter(i=>i.type==="villager").map(i=>({x:+i.position.x.toFixed(1),y:+i.position.y.toFixed(1),z:+i.position.z.toFixed(1),home:i.home?{x:i.home.x,z:i.home.z}:null,sleeping:i.sleeping,visible:i.group.visible}))},get sleepyVillagers(){return Ne.mobs.filter(i=>i.type==="villager"&&i.sleeping).length},get villageGlowCount(){return Kl.filter(i=>i.visible).length},get raid(){return{active:zt.active,wave:zt.wave,left:Ne.mobs.filter(i=>i.raid).length,cooldown:+zt.cooldown.toFixed(1),nightDone:zt.nightDone,banner:!document.getElementById("raid-banner").classList.contains("hidden")}},startRaid:()=>Sp(),raidSkipWave:()=>{zt.active&&(zt.nextWave=0)},get panicVillagers(){return Ne.mobs.filter(i=>i.type==="villager"&&i.panic).length},get gateInfo(){let i=Ht.structureSites.find(t=>t.gate);return i?{x:i.gate.x,y:i.gate.y,z:i.gate.z,built:i.gate.slots.filter(t=>{let e=ce.getBlock(t.x,t.y,t.z);return e!==0&&Se[e]?.solid}).length,total:i.gate.slots.length}:null},barricade:()=>xp(),raidKillAll:()=>{let i=0;for(let t of Ne.mobs)t.raid&&(t.hp=0,t.dead=!0,i++);return i},tradeNearestVillager:()=>{let i=Ne.mobs.find(t=>t.type==="villager");return i&&_p(i),!!i},get seasonInfo(){return{index:si.index,key:si.key,label:si.label,progress:+si.progress.toFixed(3),snow:+si.snow.toFixed(3),snowUniform:+en.uSnowCover.value.toFixed(3),tintUniform:[+en.uSeasonTint.value.r.toFixed(3),+en.uSeasonTint.value.g.toFixed(3),+en.uSeasonTint.value.b.toFixed(3)]}},setSeason:(i,t=0)=>{let e=si.setSeason(i,t);return F.toast(`\u5B63\u8282\u5DF2\u5207\u6362 \xB7 ${e.name} \u2014 ${e.hint}`,2600),e.name},advanceSeason:()=>{let i=si.setSeason(si.index+1,0);return F.toast(`\u5B63\u8282\u5DF2\u5207\u6362 \xB7 ${i.name} \u2014 ${i.hint}`,2600),i.name},get dungeonInfo(){let i=Ht.dungeon;return i?{entrance:i.entrance,boss:i.boss,y0:i.y0,y1:i.y1,y2:i.y2,cleared:i.cleared,chests:i.chests.length,boat:i.boat,cart:i.cart}:null},gotoDungeon:(i="entrance")=>{let t=Ht.dungeon;if(!t)return null;let e;return i==="arena"?e={x:t.boss.x,y:t.y0+1.1,z:t.boss.z-7}:i==="cistern"?e={x:t.boat.x,y:t.y1+2.2,z:t.boat.z-3}:i==="rail"?e={x:t.cart.x+1.5,y:t.y1+1,z:t.cart.z}:e={x:t.entrance.x,y:t.entrance.y+1,z:t.entrance.z},Y.setPosition(e.x,e.y,e.z),Y.velocity.set(0,0,0),Y.flying=!1,_i=!0,e},spawnDungeonBoss:()=>{let i=Ht.dungeon;if(!i)return null;let t=Ne.spawnBoss({x:i.boss.x,y:i.boss.y,z:i.boss.z});return ri.active=!0,ri.mob=t,zo(!0),{hp:t.hp,max:t.maxHp}},get bossFight(){let i=Ne.boss;return i?{active:ri.active,hp:i.hp,max:i.maxHp,phase:i.phase3?3:i.phase2?2:1,z:+i.position.z.toFixed(1)}:{active:ri.active,hp:0,max:0,phase:0}},get vehiclesInfo(){return Le.list.map(i=>({kind:i.kind,x:+i.pos.x.toFixed(2),y:+i.pos.y.toFixed(2),z:+i.pos.z.toFixed(2),speed:+(i.speed||0).toFixed(2),rider:!!i.rider}))},vehicles:Le,mountVehicle:i=>{let t=Le.list.find(e=>e.kind===i);return t?(Le.mount(t,Y),!0):!1},dismount:()=>Le.dismount(Y),get riding(){return Le.riding?Le.riding.kind:null},get breakProgress(){return rs},get prevRight(){return Uo},get frames(){return dp},selectSlot:i=>{pe=(i%9+9)%9,F.renderHotbar(pe),ln()},get mode(){return we},get spawnPoint(){return{...Ke}},setMode:i=>du(i),setHunger:i=>js(i),sleepAt:(i,t,e)=>Ep({x:i,y:t,z:e}),explodeAt:(i,t,e,n)=>wp(i,t,e,n),get weather(){return Ci},setWeather:(i,t=!0)=>{i==="snow"?Ci.setSnow(t):Ci.setWeather(i,t)},strike:()=>Ci.strike(),enter:()=>Tp(),setTime:i=>{qe=i,_i=!0},give:(i,t=1)=>Gt.add(i,t),heal:()=>Qs(Vi),damage:(i=2)=>$s(i,!0),openInventory:()=>hu(),closeInventory:()=>Zl(),save:()=>eo(),get portalInfo(){let i=Ht.portal;return i?{x:i.x,y:i.y,z:i.z,returnPoint:i.returnPoint,arrival:i.arrival,netherStand:i.netherStand,unlocked:Ks}:null},get dimension(){return{unlocked:Ks,inNether:Y.position.x>=Kn,citadelConquered:!!Ht.citadel?.conquered,player:{x:+Y.position.x.toFixed(1),y:+Y.position.y.toFixed(1),z:+Y.position.z.toFixed(1)}}},get bossKey(){return Gt.count(T.abyssKey)},get citadelInfo(){let i=Ht.citadel;return i?{x:i.x,y:i.y,z:i.z,conquered:i.conquered}:null},gotoPortal:()=>{let i=Ht.portal;if(!i)return null;let t=Y.position.x>=Kn?i.netherStand:i.returnPoint;return Jr(t),t},enterDimension:()=>{let i=Ht.portal;return i?(Ks=!0,Jr(i.arrival),F.toast("\u5DF2\u8FDB\u5165\u7194\u754C \xB7 \u6CBF\u9ED1\u77F3\u5927\u9053\u524D\u5F80\u7194\u5FC3\u5821\u5792",3200),i.arrival):null},exitDimension:()=>{let i=Ht.portal;return i?(Jr(i.returnPoint),i.returnPoint):null},gotoCitadel:()=>{let i=Ht.citadel;if(!i)return null;let t={x:i.x,y:37.02,z:i.z+4};return Jr(t),t},usePortal:()=>{Pp()},takeCore:()=>{Lp()},itemDef:Te};window.addEventListener("beforeunload",()=>eo());})();
